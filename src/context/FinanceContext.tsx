'use client';

import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  Wallet,
  Category,
  Budget,
  Transaction,
  AIAdviceLog,
  FilterPeriod,
  TransactionType,
} from '@/lib/types';
import {
  INITIAL_WALLETS,
  INITIAL_CATEGORIES,
  INITIAL_BUDGETS,
  INITIAL_TRANSACTIONS,
  INITIAL_AI_LOGS,
  currentMonthStr,
} from '@/lib/mockData';
import { useAuth } from './AuthContext';
import { supabase, isSupabaseConfigured } from '@/lib/supabase/client';

interface AddTransactionInput {
  type: TransactionType;
  amount: number;
  wallet_id: string;
  to_wallet_id?: string;
  category_id?: string;
  date: string;
  notes: string;
  source?: 'web' | 'telegram';
  receipt_url?: string;
}

interface TelegramReplyResult {
  replyText: string;
  type: 'expense' | 'income' | 'command' | 'unknown' | 'error';
  transaction?: Transaction;
  aiAdvisorAlert?: string;
}

interface FinanceContextType {
  wallets: Wallet[];
  categories: Category[];
  budgets: Budget[];
  transactions: Transaction[];
  aiLogs: AIAdviceLog[];
  // Plan limits check
  canAddTransaction: boolean;
  canAddWallet: boolean;
  canAddBudget: boolean;
  isAiAdvisorActive: boolean;
  canExportPdf: boolean;
  // CRUD actions
  addTransaction: (data: AddTransactionInput) => Promise<{ success: boolean; error?: string; transaction?: Transaction }>;
  deleteTransaction: (id: string) => Promise<void>;
  addWallet: (name: string, icon: string, balance: number, color?: string) => Promise<{ success: boolean; error?: string }>;
  updateWallet: (id: string, name: string, icon: string, balance: number, color?: string) => Promise<void>;
  deleteWallet: (id: string) => Promise<{ success: boolean; error?: string }>;
  transferWallet: (fromWalletId: string, toWalletId: string, amount: number, notes?: string) => Promise<{ success: boolean; error?: string }>;
  addCategory: (name: string, emoji: string, color: string, type: 'income' | 'expense' | 'both') => Promise<{ success: boolean; error?: string }>;
  deleteCategory: (id: string) => Promise<void>;
  setBudget: (categoryId: string, amount: number, month?: string) => Promise<{ success: boolean; error?: string }>;
  deleteBudget: (id: string) => Promise<void>;
  // Telegram Bot simulation and parser
  processTelegramMessage: (message: string) => Promise<TelegramReplyResult>;
  triggerAiAnalysis: (customNote?: string) => Promise<AIAdviceLog | null>;
  // Stats
  totalBalance: number;
  monthlyIncome: number;
  monthlyExpense: number;
  monthlyBudgetRemaining: number;
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export const FinanceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { profile } = useAuth();

  const [wallets, setWallets] = useState<Wallet[]>(INITIAL_WALLETS);
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [budgets, setBudgets] = useState<Budget[]>(INITIAL_BUDGETS);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [aiLogs, setAiLogs] = useState<AIAdviceLog[]>(INITIAL_AI_LOGS);

  // Load from local storage if available
  useEffect(() => {
    try {
      const savedWallets = localStorage.getItem('kasva_wallets');
      const savedCategories = localStorage.getItem('kasva_categories');
      const savedBudgets = localStorage.getItem('kasva_budgets');
      const savedTransactions = localStorage.getItem('kasva_transactions');
      const savedAiLogs = localStorage.getItem('kasva_ailogs');

      if (savedWallets) setWallets(JSON.parse(savedWallets));
      if (savedCategories) setCategories(JSON.parse(savedCategories));
      if (savedBudgets) setBudgets(JSON.parse(savedBudgets));
      if (savedTransactions) setTransactions(JSON.parse(savedTransactions));
      if (savedAiLogs) setAiLogs(JSON.parse(savedAiLogs));
    } catch (e) {
      console.warn('Storage read warning', e);
    }
  }, []);

  // Save changes to localStorage
  const saveAll = (
    newW = wallets,
    newC = categories,
    newB = budgets,
    newT = transactions,
    newA = aiLogs
  ) => {
    try {
      localStorage.setItem('kasva_wallets', JSON.stringify(newW));
      localStorage.setItem('kasva_categories', JSON.stringify(newC));
      localStorage.setItem('kasva_budgets', JSON.stringify(newB));
      localStorage.setItem('kasva_transactions', JSON.stringify(newT));
      localStorage.setItem('kasva_ailogs', JSON.stringify(newA));
    } catch (e) {
      console.warn('Storage save warning', e);
    }
  };

  // Plan limits calculation
  const plan = profile?.plan || 'free';
  const isProOrLifetime = plan === 'pro' || plan === 'lifetime';

  const currentMonth = currentMonthStr();
  const currentMonthTransactions = useMemo(() => {
    return transactions.filter(t => t.date.startsWith(currentMonth));
  }, [transactions, currentMonth]);

  const canAddTransaction = isProOrLifetime || currentMonthTransactions.length < 50;
  const canAddWallet = isProOrLifetime || wallets.length < 3;
  const canAddBudget = isProOrLifetime || budgets.length < 5;
  const isAiAdvisorActive = isProOrLifetime;
  const canExportPdf = isProOrLifetime;

  // Enriched Budgets with spent, remaining, percentage, status
  const enrichedBudgets = useMemo(() => {
    return budgets.map(b => {
      const category = categories.find(c => c.id === b.category_id);
      const spent = transactions
        .filter(t => t.type === 'expense' && t.category_id === b.category_id && t.date.startsWith(b.month))
        .reduce((sum, t) => sum + Number(t.amount), 0);

      const remaining = Math.max(0, b.amount - spent);
      const percentage = b.amount > 0 ? Math.min(100, Math.round((spent / b.amount) * 100)) : 0;
      let status: 'safe' | 'warning' | 'exceeded' = 'safe';
      if (percentage >= 100) status = 'exceeded';
      else if (percentage >= 80) status = 'warning';

      return {
        ...b,
        category,
        spent,
        remaining,
        percentage,
        status,
      };
    });
  }, [budgets, categories, transactions]);

  // High-level statistics
  const totalBalance = useMemo(() => {
    return wallets.reduce((acc, w) => acc + Number(w.balance), 0);
  }, [wallets]);

  const monthlyIncome = useMemo(() => {
    return currentMonthTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + Number(t.amount), 0);
  }, [currentMonthTransactions]);

  const monthlyExpense = useMemo(() => {
    return currentMonthTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + Number(t.amount), 0);
  }, [currentMonthTransactions]);

  const monthlyBudgetRemaining = useMemo(() => {
    const totalAllocated = enrichedBudgets.reduce((acc, b) => acc + Number(b.amount), 0);
    const totalSpentInBudget = enrichedBudgets.reduce((acc, b) => acc + Number(b.spent || 0), 0);
    return Math.max(0, totalAllocated - totalSpentInBudget);
  }, [enrichedBudgets]);

  // Check AI Advisor Triggers
  const checkAdvisorTriggers = async (newTx: Transaction, updatedTxs: Transaction[]) => {
    if (!isAiAdvisorActive) return null;

    let triggerFound: 'surge_50_percent' | 'expense_over_80_percent_income' | 'large_single_expense' | null = null;
    let message = '';
    let recommendation = '';

    const cat = categories.find(c => c.id === newTx.category_id);
    const catName = cat?.name || 'Kategori ini';

    // Trigger 3: Pengeluaran besar (lebih dari 20% budget kategori sekaligus)
    if (newTx.type === 'expense' && newTx.category_id) {
      const budget = budgets.find(b => b.category_id === newTx.category_id && b.month === currentMonthStr());
      if (budget && budget.amount > 0) {
        const ratio = newTx.amount / budget.amount;
        if (ratio >= 0.2) {
          triggerFound = 'large_single_expense';
          const pct = Math.round(ratio * 100);
          message = `Kamu baru saja mencatat pengeluaran Rp${newTx.amount.toLocaleString('id-ID')} (${pct}% dari total budget ${catName} bulan ini).`;
          recommendation = `Pertimbangkan untuk menahan pengeluaran di kategori ${catName} dalam 5-7 hari ke depan agar sisa budget Rp${Math.max(0, budget.amount - newTx.amount).toLocaleString('id-ID')} cukup sampai akhir bulan.`;
        }
      }
    }

    // Trigger 2: Total pengeluaran sudah melewati 80% dari total pemasukan bulan ini
    if (!triggerFound && newTx.type === 'expense') {
      const monthExpenses = updatedTxs
        .filter(t => t.type === 'expense' && t.date.startsWith(currentMonthStr()))
        .reduce((sum, t) => sum + t.amount, 0);
      const monthIncomes = updatedTxs
        .filter(t => t.type === 'income' && t.date.startsWith(currentMonthStr()))
        .reduce((sum, t) => sum + t.amount, 0);

      if (monthIncomes > 0 && (monthExpenses / monthIncomes) >= 0.8) {
        triggerFound = 'expense_over_80_percent_income';
        const expPct = Math.round((monthExpenses / monthIncomes) * 100);
        message = `Total pengeluaranmu bulan ini sudah mencapai ${expPct}% dari total pemasukan (Rp${monthExpenses.toLocaleString('id-ID')} dari Rp${monthIncomes.toLocaleString('id-ID')}).`;
        recommendation = `Aktifkan mode hemat. Prioritaskan hanya kebutuhan pokok (tagihan & pangan) dan tunda pembelian barang tersier hingga awal bulan depan.`;
      }
    }

    // Trigger 1: Pengeluaran di satu kategori naik lebih dari 50% dibanding minggu lalu
    if (!triggerFound && newTx.type === 'expense' && newTx.category_id) {
      const nowMs = Date.now();
      const sevenDaysMs = 7 * 24 * 3600 * 1000;
      const thisWeekExpense = updatedTxs
        .filter(t => t.type === 'expense' && t.category_id === newTx.category_id && (nowMs - new Date(t.date).getTime()) <= sevenDaysMs)
        .reduce((sum, t) => sum + t.amount, 0);
      const lastWeekExpense = updatedTxs
        .filter(t => t.type === 'expense' && t.category_id === newTx.category_id && (nowMs - new Date(t.date).getTime()) > sevenDaysMs && (nowMs - new Date(t.date).getTime()) <= 2 * sevenDaysMs)
        .reduce((sum, t) => sum + t.amount, 0);

      if (lastWeekExpense > 100000 && (thisWeekExpense - lastWeekExpense) / lastWeekExpense >= 0.5) {
        triggerFound = 'surge_50_percent';
        const surgePct = Math.round(((thisWeekExpense - lastWeekExpense) / lastWeekExpense) * 100);
        message = `Pengeluaran ${catName} kamu naik ${surgePct}% dibanding minggu lalu (Rp${thisWeekExpense.toLocaleString('id-ID')} vs Rp${lastWeekExpense.toLocaleString('id-ID')}).`;
        recommendation = `Cek kembali rincian transaksi jajan atau transportasi. Buat batasan harian agar kenaikan ini tidak menggerus alokasi tabunganmu.`;
      }
    }

    if (triggerFound && message && recommendation) {
      const newLog: AIAdviceLog = {
        id: `adv_${Date.now()}`,
        user_id: profile?.id || 'usr_budi_01',
        trigger_type: triggerFound,
        message,
        recommendation,
        created_at: new Date().toISOString(),
      };
      const updatedLogs = [newLog, ...aiLogs];
      setAiLogs(updatedLogs);
      saveAll(wallets, categories, budgets, updatedTxs, updatedLogs);
      return `\n\n🤖 Financial Advisor\nHei ${profile?.full_name?.split(' ')[0] || 'Teman'}! ${message}\n\n💡 Saran: ${recommendation}`;
    }

    return null;
  };

  // Add Transaction
  const addTransaction = async (data: AddTransactionInput): Promise<{ success: boolean; error?: string; transaction?: Transaction }> => {
    if (!canAddTransaction) {
      return {
        success: false,
        error: 'Batas 50 transaksi/bulan untuk Free Plan telah tercapai. Upgrade ke Pro untuk unlimited transaksi!',
      };
    }

    const newTx: Transaction = {
      id: `tx_${Date.now()}`,
      user_id: profile?.id || 'usr_budi_01',
      wallet_id: data.wallet_id,
      to_wallet_id: data.to_wallet_id || null,
      category_id: data.category_id || null,
      type: data.type,
      amount: Number(data.amount),
      date: data.date,
      notes: data.notes,
      source: data.source || 'web',
      receipt_url: data.receipt_url,
      created_at: new Date().toISOString(),
    };

    // Update wallet balances
    const updatedWallets = wallets.map(w => {
      if (data.type === 'income' && w.id === data.wallet_id) {
        return { ...w, balance: Number(w.balance) + Number(data.amount) };
      }
      if (data.type === 'expense' && w.id === data.wallet_id) {
        return { ...w, balance: Number(w.balance) - Number(data.amount) };
      }
      if (data.type === 'transfer') {
        if (w.id === data.wallet_id) return { ...w, balance: Number(w.balance) - Number(data.amount) };
        if (w.id === data.to_wallet_id) return { ...w, balance: Number(w.balance) + Number(data.amount) };
      }
      return w;
    });

    const updatedTransactions = [newTx, ...transactions];
    setWallets(updatedWallets);
    setTransactions(updatedTransactions);
    saveAll(updatedWallets, categories, budgets, updatedTransactions, aiLogs);

    // Run AI Financial Advisor check
    await checkAdvisorTriggers(newTx, updatedTransactions);

    return { success: true, transaction: newTx };
  };

  // Delete Transaction
  const deleteTransaction = async (id: string) => {
    const tx = transactions.find(t => t.id === id);
    if (!tx) return;

    // Revert wallet balances
    const updatedWallets = wallets.map(w => {
      if (tx.type === 'income' && w.id === tx.wallet_id) {
        return { ...w, balance: Number(w.balance) - Number(tx.amount) };
      }
      if (tx.type === 'expense' && w.id === tx.wallet_id) {
        return { ...w, balance: Number(w.balance) + Number(tx.amount) };
      }
      if (tx.type === 'transfer') {
        if (w.id === tx.wallet_id) return { ...w, balance: Number(w.balance) + Number(tx.amount) };
        if (w.id === tx.to_wallet_id) return { ...w, balance: Number(w.balance) - Number(tx.amount) };
      }
      return w;
    });

    const updatedTransactions = transactions.filter(t => t.id !== id);
    setWallets(updatedWallets);
    setTransactions(updatedTransactions);
    saveAll(updatedWallets, categories, budgets, updatedTransactions, aiLogs);
  };

  // Add Wallet
  const addWallet = async (name: string, icon: string, balance: number, color = '#3B82F6'): Promise<{ success: boolean; error?: string }> => {
    if (!canAddWallet) {
      return { success: false, error: 'Free Plan hanya mendukung maksimal 3 dompet. Upgrade ke Pro untuk unlimited wallet!' };
    }

    const newW: Wallet = {
      id: `wal_${Date.now()}`,
      user_id: profile?.id || 'usr_budi_01',
      name,
      icon,
      color,
      balance: Number(balance) || 0,
      is_default: wallets.length === 0,
      created_at: new Date().toISOString(),
    };

    const updated = [...wallets, newW];
    setWallets(updated);
    saveAll(updated, categories, budgets, transactions, aiLogs);
    return { success: true };
  };

  const updateWallet = async (id: string, name: string, icon: string, balance: number, color?: string) => {
    const updated = wallets.map(w => (w.id === id ? { ...w, name, icon, balance: Number(balance), color: color || w.color } : w));
    setWallets(updated);
    saveAll(updated, categories, budgets, transactions, aiLogs);
  };

  const deleteWallet = async (id: string): Promise<{ success: boolean; error?: string }> => {
    if (wallets.length <= 1) {
      return { success: false, error: 'Minimal harus ada 1 dompet aktif.' };
    }
    const updated = wallets.filter(w => w.id !== id);
    setWallets(updated);
    saveAll(updated, categories, budgets, transactions, aiLogs);
    return { success: true };
  };

  const transferWallet = async (fromWalletId: string, toWalletId: string, amount: number, notes = 'Transfer antar wallet') => {
    if (fromWalletId === toWalletId) {
      return { success: false, error: 'Dompet asal dan tujuan tidak boleh sama.' };
    }
    const fromW = wallets.find(w => w.id === fromWalletId);
    if (!fromW || fromW.balance < amount) {
      return { success: false, error: 'Saldo dompet asal tidak mencukupi.' };
    }

    return await addTransaction({
      type: 'transfer',
      amount,
      wallet_id: fromWalletId,
      to_wallet_id: toWalletId,
      date: new Date().toISOString().split('T')[0],
      notes,
    });
  };

  // Add Category
  const addCategory = async (name: string, emoji: string, color: string, type: 'income' | 'expense' | 'both'): Promise<{ success: boolean; error?: string }> => {
    const newCat: Category = {
      id: `cat_${Date.now()}`,
      user_id: profile?.id || 'usr_budi_01',
      name,
      emoji,
      color,
      type,
      is_system: false,
      created_at: new Date().toISOString(),
    };
    const updated = [...categories, newCat];
    setCategories(updated);
    saveAll(wallets, updated, budgets, transactions, aiLogs);
    return { success: true };
  };

  const deleteCategory = async (id: string) => {
    const updated = categories.filter(c => c.id !== id || c.is_system);
    setCategories(updated);
    saveAll(wallets, updated, budgets, transactions, aiLogs);
  };

  // Set Budget
  const setBudget = async (categoryId: string, amount: number, month = currentMonthStr()): Promise<{ success: boolean; error?: string }> => {
    const existing = budgets.find(b => b.category_id === categoryId && b.month === month);
    if (!existing && !canAddBudget) {
      return { success: false, error: 'Free Plan hanya mendukung maksimal 5 kategori budget. Upgrade ke Pro untuk unlimited budget!' };
    }

    let updated: Budget[];
    if (existing) {
      updated = budgets.map(b => (b.id === existing.id ? { ...b, amount: Number(amount) } : b));
    } else {
      const newB: Budget = {
        id: `bud_${Date.now()}`,
        user_id: profile?.id || 'usr_budi_01',
        category_id: categoryId,
        amount: Number(amount),
        month,
        created_at: new Date().toISOString(),
      };
      updated = [...budgets, newB];
    }
    setBudgets(updated);
    saveAll(wallets, categories, updated, transactions, aiLogs);
    return { success: true };
  };

  const deleteBudget = async (id: string) => {
    const updated = budgets.filter(b => b.id !== id);
    setBudgets(updated);
    saveAll(wallets, categories, updated, transactions, aiLogs);
  };

  // Trigger AI advisor manual request
  const triggerAiAnalysis = async (customNote?: string): Promise<AIAdviceLog | null> => {
    const totalExp = monthlyExpense;
    const totalInc = monthlyIncome;
    const topExpCategory = enrichedBudgets.sort((a, b) => (b.spent || 0) - (a.spent || 0))[0];

    const message = `Bulan ini kamu sudah membelanjakan Rp${totalExp.toLocaleString('id-ID')} (${Math.round((totalExp / (totalInc || 1)) * 100)}% dari pendapatan). Kategori tertinggi adalah ${topExpCategory?.category?.name || 'Makanan'} sebesar Rp${(topExpCategory?.spent || 0).toLocaleString('id-ID')}.`;
    const recommendation = `Sisihkan 20% langsung saat menerima pemasukan untuk dana darurat. Batasi pengeluaran non-primer di sisa hari bulan ini agar cash flow tetap positif.`;

    const newLog: AIAdviceLog = {
      id: `adv_${Date.now()}`,
      user_id: profile?.id || 'usr_budi_01',
      trigger_type: 'manual',
      message: customNote ? `${customNote} - ${message}` : message,
      recommendation,
      created_at: new Date().toISOString(),
    };

    const updated = [newLog, ...aiLogs];
    setAiLogs(updated);
    saveAll(wallets, categories, budgets, transactions, updated);
    return newLog;
  };

  // Natural Language Telegram Parser & Command Processor
  const processTelegramMessage = async (rawMessage: string): Promise<TelegramReplyResult> => {
    const msg = rawMessage.trim();
    const lower = msg.toLowerCase();
    const now = new Date();
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    
    const dayName = days[now.getDay()];
    const dateStr = `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
    const timeStr = `${String(now.getHours()).padStart(2, '0')}.${String(now.getMinutes()).padStart(2, '0')}`;
    const headerDate = `📅 ${dayName}, ${dateStr} — ${timeStr}`;

    const defaultWallet = wallets.find(w => w.is_default) || wallets[0] || { id: 'wal_default', name: 'Dompet Utama', balance: 0 };

    // COMMAND: /bantuan
    if (lower === '/bantuan' || lower === '/help') {
      return {
        type: 'command',
        replyText: `🤖 **Daftar Perintah Kasva Bot:**\n\n` +
          `• \`/saldo\` — Cek saldo semua dompetmu\n` +
          `• \`/hari ini\` — Rekap transaksi hari ini\n` +
          `• \`/minggu ini\` — Rekap transaksi 7 hari terakhir\n` +
          `• \`/bulan ini\` — Rekap bulan berjalan & breakdown\n` +
          `• \`/budget\` — Status pemakaian budget bulan ini\n` +
          `• \`/laporan\` — Link langsung ke laporan web app\n` +
          `• \`/bantuan\` — Bantuan ini\n\n` +
          `💬 **Catat Transaksi Natural:**\n` +
          `Cukup ketik kalimat biasa, contoh:\n` +
          `• *"beli bakso 15rb"*\n` +
          `• *"kopi kenangan 28k"*\n` +
          `• *"grab ke kantor 22.000"*\n` +
          `• *"gajian 6.5jt"*\n` +
          `• *"freelance web 2jt"*`,
      };
    }

    // COMMAND: /saldo
    if (lower === '/saldo') {
      const walletList = wallets.map(w => `├ ${w.icon} ${w.name} : Rp${w.balance.toLocaleString('id-ID')}`).join('\n');
      const total = wallets.reduce((acc, w) => acc + w.balance, 0);
      return {
        type: 'command',
        replyText: `${headerDate}\n\n👛 **Saldo Dompet Kamu:**\n${walletList}\n└ 💰 **Total Saldo** : Rp${total.toLocaleString('id-ID')}`,
      };
    }

    // COMMAND: /hari ini
    if (lower === '/hari ini' || lower === '/hariini') {
      const todayStr = now.toISOString().split('T')[0];
      const todayTxs = transactions.filter(t => t.date === todayStr);
      const inc = todayTxs.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
      const exp = todayTxs.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

      const txList = todayTxs.length > 0
        ? todayTxs.map(t => `• ${t.type === 'income' ? '🟢 +' : '🔴 -'} Rp${t.amount.toLocaleString('id-ID')} (${t.notes})`).join('\n')
        : 'Belum ada transaksi hari ini.';

      return {
        type: 'command',
        replyText: `${headerDate}\n\n📊 **Rekap Transaksi Hari Ini:**\n💰 Pemasukan: Rp${inc.toLocaleString('id-ID')}\n💸 Pengeluaran: Rp${exp.toLocaleString('id-ID')}\n\n**Rincian:**\n${txList}`,
      };
    }

    // COMMAND: /minggu ini
    if (lower === '/minggu ini' || lower === '/mingguini') {
      const sevenDaysAgo = new Date(Date.now() - 7 * 86400000);
      const weekTxs = transactions.filter(t => new Date(t.date) >= sevenDaysAgo);
      const exp = weekTxs.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
      const inc = weekTxs.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);

      return {
        type: 'command',
        replyText: `${headerDate}\n\n📊 **Rekap 7 Hari Terakhir:**\n• Total Pengeluaran : Rp${exp.toLocaleString('id-ID')}\n• Total Pemasukan : Rp${inc.toLocaleString('id-ID')}\n• Jumlah Transaksi : ${weekTxs.length} transaksi`,
      };
    }

    // COMMAND: /bulan ini
    if (lower === '/bulan ini' || lower === '/bulanini') {
      const monthExp = monthlyExpense;
      const monthInc = monthlyIncome;

      const topCategories = categories
        .filter(c => c.type === 'expense')
        .map(c => {
          const total = currentMonthTransactions.filter(t => t.category_id === c.id).reduce((s, t) => s + t.amount, 0);
          return { ...c, total };
        })
        .filter(c => c.total > 0)
        .sort((a, b) => b.total - a.total);

      const catBreakdown = topCategories.map(c => `• ${c.emoji} ${c.name} : Rp${c.total.toLocaleString('id-ID')}`).join('\n');

      return {
        type: 'command',
        replyText: `${headerDate}\n\n📊 **Rekap Bulan Ini (${months[now.getMonth()]}):**\n💰 Pemasukan : Rp${monthInc.toLocaleString('id-ID')}\n💸 Pengeluaran : Rp${monthExp.toLocaleString('id-ID')}\n🎯 Selisih : Rp${(monthInc - monthExp).toLocaleString('id-ID')}\n\n**Breakdown Kategori:**\n${catBreakdown || 'Belum ada pengeluaran.'}`,
      };
    }

    // COMMAND: /budget
    if (lower === '/budget') {
      const budgetLines = enrichedBudgets.map(b => {
        const pct = b.percentage || 0;
        const barFilled = Math.min(10, Math.floor(pct / 10));
        const barEmpty = 10 - barFilled;
        const bar = '█'.repeat(barFilled) + '░'.repeat(barEmpty);
        const icon = pct >= 100 ? '⚠️ HABIS' : pct >= 80 ? '⚡ HAMPIR HABIS' : '✅ AMAN';
        return `${b.category?.emoji} **${b.category?.name}** [${bar}] ${pct}%\n   Sisa: Rp${(b.remaining || 0).toLocaleString('id-ID')} (${icon})`;
      }).join('\n\n');

      return {
        type: 'command',
        replyText: `${headerDate}\n\n🎯 **Status Budget Bulan Ini:**\n\n${budgetLines || 'Belum ada budget yang diatur.'}`,
      };
    }

    // COMMAND: /laporan
    if (lower === '/laporan') {
      return {
        type: 'command',
        replyText: `${headerDate}\n\n📈 **Laporan Keuangan Kasva:**\nBuka dashboard lengkap dan visual di:\n🔗 https://kasva.app/dashboard/reports\n\nKamu bisa melihat analisa grafik dan export ke PDF atau Excel!`,
      };
    }

    // ==========================================
    // NATURAL LANGUAGE TRANSACTION PARSING
    // ==========================================
    // Pattern to parse nominal: 15rb, 15k, 25.000, 25000, 5jt, 1.5jt, 1,5jt, etc.
    const nominalRegex = /(?:rp\s*)?(\d+(?:[.,]\d+)?)\s*(rb|k|ribu|jt|juta)?\b/i;
    const match = lower.match(nominalRegex);

    if (!match) {
      return {
        type: 'unknown',
        replyText: `Maaf, aku belum paham transaksimu. 🤔\n\nContoh yang bisa kamu ketik:\n• *"beli bakso 15rb"*\n• *"gajian 6jt"*\n• *"kopi 25k"*\n\nAtau ketik \`/bantuan\` untuk melihat perintah lainnya.`,
      };
    }

    const rawNum = match[1].replace(',', '.');
    const multiplierUnit = (match[2] || '').toLowerCase();
    let numVal = parseFloat(rawNum);

    if (multiplierUnit === 'rb' || multiplierUnit === 'k' || multiplierUnit === 'ribu') {
      numVal = numVal * 1000;
    } else if (multiplierUnit === 'jt' || multiplierUnit === 'juta') {
      numVal = numVal * 1000000;
    } else if (numVal < 1000 && !multiplierUnit) {
      // If user types "25" without "rb", in Indonesian context it often means 25.000
      if (numVal <= 100) numVal = numVal * 1000;
    }

    const amount = Math.round(numVal);
    if (isNaN(amount) || amount <= 0) {
      return {
        type: 'error',
        replyText: `Nominal tidak valid. Silakan coba lagi dengan format seperti *"beli makan 25rb"*.`,
      };
    }

    // Determine type: Income or Expense
    const incomeKeywords = ['gaji', 'gajian', 'pemasukan', 'transfer masuk', 'freelance', 'bonus', 'dapat uang', 'jual', 'cair', 'pendapatan', 'dividen', 'terima uang'];
    const isIncome = incomeKeywords.some(kw => lower.includes(kw));

    // Category detection heuristic
    let chosenCategory = categories.find(c => c.id === (isIncome ? 'cat_gaji' : 'cat_makanan'));

    if (isIncome) {
      if (lower.includes('freelance') || lower.includes('proyek') || lower.includes('side job')) {
        chosenCategory = categories.find(c => c.name.toLowerCase().includes('freelance')) || chosenCategory;
      }
    } else {
      if (lower.includes('kopi') || lower.includes('makan') || lower.includes('bakso') || lower.includes('nasi') || lower.includes('jajan') || lower.includes('snack') || lower.includes('resto') || lower.includes('minum')) {
        chosenCategory = categories.find(c => c.name.toLowerCase().includes('makan')) || chosenCategory;
      } else if (lower.includes('grab') || lower.includes('gojek') || lower.includes('ojol') || lower.includes('bensin') || lower.includes('tol') || lower.includes('parkir') || lower.includes('mrt') || lower.includes('kereta')) {
        chosenCategory = categories.find(c => c.name.toLowerCase().includes('transport')) || chosenCategory;
      } else if (lower.includes('game') || lower.includes('steam') || lower.includes('netflix') || lower.includes('bioskop') || lower.includes('nonton') || lower.includes('spotify') || lower.includes('karaoke')) {
        chosenCategory = categories.find(c => c.name.toLowerCase().includes('hiburan')) || chosenCategory;
      } else if (lower.includes('listrik') || lower.includes('pln') || lower.includes('air') || lower.includes('wifi') || lower.includes('indihome') || lower.includes('tagihan') || lower.includes('kontrakan') || lower.includes('kost') || lower.includes('pulsa') || lower.includes('paket data')) {
        chosenCategory = categories.find(c => c.name.toLowerCase().includes('tagihan')) || chosenCategory;
      } else if (lower.includes('obat') || lower.includes('dokter') || lower.includes('apotek') || lower.includes('vitamin') || lower.includes('klinik') || lower.includes('rs') || lower.includes('bpjs')) {
        chosenCategory = categories.find(c => c.name.toLowerCase().includes('kesehatan')) || chosenCategory;
      } else if (lower.includes('baju') || lower.includes('sepatu') || lower.includes('belanja') || lower.includes('shopee') || lower.includes('tokopedia') || lower.includes('mall')) {
        chosenCategory = categories.find(c => c.name.toLowerCase().includes('belanja')) || chosenCategory;
      } else if (lower.includes('buku') || lower.includes('kursus') || lower.includes('kuliah') || lower.includes('spp') || lower.includes('seminar')) {
        chosenCategory = categories.find(c => c.name.toLowerCase().includes('pendidikan')) || chosenCategory;
      }
    }

    // Determine target wallet if user explicitly specifies (e.g. "pakai gopay", "via bca", "cash")
    let targetWallet = defaultWallet;
    for (const w of wallets) {
      if (lower.includes(w.name.toLowerCase())) {
        targetWallet = w;
        break;
      }
    }

    // Add transaction to store
    const result = await addTransaction({
      type: isIncome ? 'income' : 'expense',
      amount,
      wallet_id: targetWallet.id,
      category_id: chosenCategory?.id,
      date: now.toISOString().split('T')[0],
      notes: msg,
      source: 'telegram',
    });

    if (!result.success) {
      return {
        type: 'error',
        replyText: `⚠️ Gagal mencatat: ${result.error}`,
      };
    }

    const newBalance = isIncome ? targetWallet.balance + amount : targetWallet.balance - amount;

    if (isIncome) {
      // Income Reply Format
      const reply = `${headerDate}\n\n` +
        `💰 **Pemasukan tercatat!**\n` +
        `├ Nominal : Rp${amount.toLocaleString('id-ID')}\n` +
        `├ Kategori : 💼 ${chosenCategory?.name || 'Pemasukan'}\n` +
        `├ Dompet : 👛 ${targetWallet.name}\n` +
        `└ Saldo baru : Rp${newBalance.toLocaleString('id-ID')}\n\n` +
        `💪 Semangat terus! Jangan lupa sisihkan untuk tabungan ya.`;

      return {
        type: 'income',
        replyText: reply,
        transaction: result.transaction,
      };
    } else {
      // Expense Reply Format
      const budget = enrichedBudgets.find(b => b.category_id === chosenCategory?.id && b.month === currentMonthStr());
      let budgetInfo = '';

      if (budget && budget.amount > 0) {
        const newSpent = (budget.spent || 0) + amount;
        const newPct = Math.min(100, Math.round((newSpent / budget.amount) * 100));
        const newRemaining = Math.max(0, budget.amount - newSpent);
        const barFilled = Math.min(10, Math.floor(newPct / 10));
        const barEmpty = 10 - barFilled;
        const bar = '█'.repeat(barFilled) + '░'.repeat(barEmpty);

        let motivation = '';
        if (newPct >= 100) {
          motivation = '\n⚠️ Budget kategori ini sudah habis!';
        } else if (newPct >= 80) {
          motivation = '\n⚡ Hati-hati, budget kategori ini sudah terpakai lebih dari 80%!';
        }

        budgetInfo = `\n\n📊 **Budget ${chosenCategory?.name} bulan ini:**\n[${bar}] ${newPct}% — sisa Rp${newRemaining.toLocaleString('id-ID')}${motivation}`;
      }

      // Check for AI Advisor alert
      let advisorSnippet = '';
      if (isAiAdvisorActive) {
        // Trigger check
        const advisorResponse = await checkAdvisorTriggers(result.transaction!, [result.transaction!, ...transactions]);
        if (advisorResponse) {
          advisorSnippet = advisorResponse;
        }
      }

      const reply = `${headerDate}\n\n` +
        `💸 **Pengeluaran tercatat!**\n` +
        `├ Nominal : Rp${amount.toLocaleString('id-ID')}\n` +
        `├ Kategori : ${chosenCategory?.emoji || '🍜'} ${chosenCategory?.name || 'Pengeluaran'}\n` +
        `├ Dompet : 👛 ${targetWallet.name}\n` +
        `├ Catatan : ${msg}\n` +
        `└ Saldo : Rp${newBalance.toLocaleString('id-ID')}` +
        budgetInfo +
        advisorSnippet;

      return {
        type: 'expense',
        replyText: reply,
        transaction: result.transaction,
        aiAdvisorAlert: advisorSnippet,
      };
    }
  };

  return (
    <FinanceContext.Provider
      value={{
        wallets,
        categories,
        budgets: enrichedBudgets,
        transactions,
        aiLogs,
        canAddTransaction,
        canAddWallet,
        canAddBudget,
        isAiAdvisorActive,
        canExportPdf,
        addTransaction,
        deleteTransaction,
        addWallet,
        updateWallet,
        deleteWallet,
        transferWallet,
        addCategory,
        deleteCategory,
        setBudget,
        deleteBudget,
        processTelegramMessage,
        triggerAiAnalysis,
        totalBalance,
        monthlyIncome,
        monthlyExpense,
        monthlyBudgetRemaining,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
};
