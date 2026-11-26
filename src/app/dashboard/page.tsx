'use client';

import React, { useState, useMemo } from 'react';
import {
  Wallet as WalletIcon,
  TrendingUp,
  TrendingDown,
  PieChart as PieIcon,
  Plus,
  Send,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Circle,
  AlertTriangle,
  Calendar,
  ChevronRight,
  ExternalLink,
  ArrowUpRight,
  ArrowDownLeft,
  Clock,
  Filter,
} from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line,
  CartesianGrid,
  Legend,
} from 'recharts';
import { useFinance } from '@/context/FinanceContext';
import { useAuth } from '@/context/AuthContext';
import { TopNavbar } from '@/components/dashboard/TopNavbar';
import { AddTransactionModal } from '@/components/dashboard/AddTransactionModal';
import { TelegramSimulatorModal } from '@/components/dashboard/TelegramSimulatorModal';
import { PlanUpgradeModal } from '@/components/dashboard/PlanUpgradeModal';
import Link from 'next/link';
import { FilterPeriod } from '@/lib/types';

export default function DashboardOverviewPage() {
  const { profile } = useAuth();
  const {
    wallets,
    categories,
    budgets,
    transactions,
    aiLogs,
    totalBalance,
    monthlyIncome,
    monthlyExpense,
    monthlyBudgetRemaining,
    isAiAdvisorActive,
  } = useFinance();

  const [period, setPeriod] = useState<FilterPeriod>('month');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showTelegramModal, setShowTelegramModal] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  // Date formatting
  const todayDateStr = useMemo(() => {
    const d = new Date();
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const months = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    return `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
  }, []);

  // Filtered transactions based on period
  const filteredTransactions = useMemo(() => {
    const now = new Date();
    return transactions.filter((t) => {
      const txDate = new Date(t.date);
      if (period === 'today') {
        return t.date === now.toISOString().split('T')[0];
      }
      if (period === 'week') {
        const sevenDaysAgo = new Date(now.getTime() - 7 * 86400000);
        return txDate >= sevenDaysAgo;
      }
      if (period === 'month') {
        const curMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
        return t.date.startsWith(curMonth);
      }
      if (period === 'year') {
        return t.date.startsWith(`${now.getFullYear()}`);
      }
      return true;
    });
  }, [transactions, period]);

  // Dynamic stats based on period
  const periodIncome = useMemo(() => {
    return filteredTransactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + Number(t.amount), 0);
  }, [filteredTransactions]);

  const periodExpense = useMemo(() => {
    return filteredTransactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + Number(t.amount), 0);
  }, [filteredTransactions]);

  // Pie Chart Data: Expense breakdown by category
  const pieData = useMemo(() => {
    const categoryTotals: { [id: string]: number } = {};
    filteredTransactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        const catId = t.category_id || 'cat_lain';
        categoryTotals[catId] = (categoryTotals[catId] || 0) + Number(t.amount);
      });

    const data = Object.keys(categoryTotals).map((catId) => {
      const cat = categories.find((c) => c.id === catId);
      return {
        name: cat ? `${cat.emoji} ${cat.name}` : '📦 Lain-lain',
        value: categoryTotals[catId],
        color: cat?.color || '#64748B',
      };
    });

    if (data.length === 0) {
      return [{ name: 'Belum ada pengeluaran', value: 1, color: '#334155' }];
    }
    return data;
  }, [filteredTransactions, categories]);

  // Bar Chart Data: 6 Months comparison
  const barData = useMemo(() => {
    const months = ['Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep'];
    // Realistic simulation data ending in current month
    return [
      { month: 'Apr', pemasukan: 5500000, pengeluaran: 3800000 },
      { month: 'Mei', pemasukan: 6000000, pengeluaran: 4100000 },
      { month: 'Jun', pemasukan: 5800000, pengeluaran: 3600000 },
      { month: 'Jul', pemasukan: 6200000, pengeluaran: 4500000 },
      { month: 'Agu', pemasukan: 6000000, pengeluaran: 3900000 },
      { month: 'Sep', pemasukan: monthlyIncome || 6500000, pengeluaran: monthlyExpense || 2250000 },
    ];
  }, [monthlyIncome, monthlyExpense]);

  // Trend Line Data: Daily expenses this month
  const trendData = useMemo(() => {
    const daysMap: { [day: string]: number } = {};
    for (let i = 1; i <= 25; i++) {
      daysMap[String(i)] = 0;
    }

    filteredTransactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        const day = String(parseInt(t.date.split('-')[2] || '1', 10));
        if (daysMap[day] !== undefined) {
          daysMap[day] += Number(t.amount);
        }
      });

    return Object.keys(daysMap).map((d) => ({
      day: `Tgl ${d}`,
      pengeluaran: daysMap[d],
    }));
  }, [filteredTransactions]);

  // Recent 10 Transactions
  const recentTransactions = useMemo(() => {
    return [...transactions]
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      .slice(0, 10);
  }, [transactions]);

  // Onboarding tasks checklist
  const onboardingSteps = [
    { id: 1, text: 'Hubungkan akun dengan bot Telegram', done: profile?.telegram_connected },
    { id: 2, text: 'Daftarkan minimal 1 dompet / rekening', done: wallets.length > 0 },
    { id: 3, text: 'Atur budget bulanan pertamamu', done: budgets.length > 0 },
    { id: 4, text: 'Catat transaksi pertamamu via Telegram / Web', done: transactions.length > 0 },
  ];

  const completedSteps = onboardingSteps.filter((s) => s.done).length;

  return (
    <div className="min-h-screen bg-[#0A0F1E] pb-12">
      <TopNavbar
        title={`Halo, ${profile?.full_name?.split(' ')[0] || 'Budi'}! 👋`}
        subtitle={todayDateStr}
        onOpenAddModal={() => setShowAddModal(true)}
        onOpenTelegramSimulator={() => setShowTelegramModal(true)}
        onOpenUpgradeModal={() => setShowUpgradeModal(true)}
      />

      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-6 space-y-6">
        {/* Header Greeting on Mobile */}
        <div className="lg:hidden flex items-center justify-between">
          <div>
            <h1 className="text-xl font-extrabold text-white">
              Halo, {profile?.full_name?.split(' ')[0] || 'Budi'}! 👋
            </h1>
            <p className="text-xs text-slate-400">{todayDateStr}</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="p-2.5 rounded-xl bg-electric-600 text-white font-bold text-xs shadow-glow-blue"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {/* AI Financial Advisor Alert Banner (Real-time trigger) */}
        {aiLogs.length > 0 && (
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-purple-950/60 via-slate-900 to-indigo-950/60 border border-purple-500/40 shadow-xl relative overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400 shrink-0 shadow-sm mt-0.5">
                <Sparkles className="w-5 h-5 text-purple-300 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-purple-300 uppercase tracking-wider">
                    AI Financial Advisor · Gemini
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                  <span className="text-[10px] text-slate-400">Insight Otomatis</span>
                </div>
                <p className="text-sm font-semibold text-white mt-0.5">
                  {aiLogs[0].message}
                </p>
                <p className="text-xs text-slate-300 mt-1">
                  💡 <span className="text-purple-200 font-medium">Saran:</span> {aiLogs[0].recommendation}
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowTelegramModal(true)}
              className="px-3.5 py-2 rounded-xl bg-purple-600/30 hover:bg-purple-600/50 border border-purple-500/50 text-purple-200 text-xs font-bold flex items-center gap-1.5 shrink-0 transition-colors"
            >
              <span>Tanya Advisor</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Filter Period Bar */}
        <div className="flex items-center justify-between flex-wrap gap-3 pb-1">
          <div className="flex items-center gap-1.5 bg-[#0F172A] border border-slate-800 p-1 rounded-xl text-xs">
            <button
              onClick={() => setPeriod('today')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                period === 'today' ? 'bg-electric-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              Hari Ini
            </button>
            <button
              onClick={() => setPeriod('week')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                period === 'week' ? 'bg-electric-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              7 Hari
            </button>
            <button
              onClick={() => setPeriod('month')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                period === 'month' ? 'bg-electric-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              Bulan Ini
            </button>
            <button
              onClick={() => setPeriod('year')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                period === 'year' ? 'bg-electric-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              Tahun Ini
            </button>
          </div>

          <div className="text-xs text-slate-400 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span>Mode: {period === 'month' ? 'September 2026' : period}</span>
          </div>
        </div>

        {/* 4 Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Saldo Total */}
          <div className="glass-card rounded-2xl p-5 border border-slate-800 hover:border-electric-500/40 transition-all hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400">Saldo Total</span>
              <div className="w-9 h-9 rounded-xl bg-electric-500/10 border border-electric-500/20 flex items-center justify-center text-electric-400">
                <WalletIcon className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3">
              <h3 className="text-2xl font-black text-white tracking-tight">
                Rp{totalBalance.toLocaleString('id-ID')}
              </h3>
              <p className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
                <span className="text-electric-400 font-semibold">{wallets.length} dompet aktif</span>
                <span>(BCA, GoPay, Tunai)</span>
              </p>
            </div>
          </div>

          {/* Card 2: Pemasukan */}
          <div className="glass-card rounded-2xl p-5 border border-slate-800 hover:border-emerald-500/40 transition-all hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400">Pemasukan</span>
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <TrendingUp className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3">
              <h3 className="text-2xl font-black text-emerald-400 tracking-tight">
                +Rp{periodIncome.toLocaleString('id-ID')}
              </h3>
              <p className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
                <span className="text-emerald-400 font-semibold">↑ 8.3%</span>
                <span>vs bulan lalu</span>
              </p>
            </div>
          </div>

          {/* Card 3: Pengeluaran */}
          <div className="glass-card rounded-2xl p-5 border border-slate-800 hover:border-coral-500/40 transition-all hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400">Pengeluaran</span>
              <div className="w-9 h-9 rounded-xl bg-coral-500/10 border border-coral-500/20 flex items-center justify-center text-coral-400">
                <TrendingDown className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3">
              <h3 className="text-2xl font-black text-coral-400 tracking-tight">
                -Rp{periodExpense.toLocaleString('id-ID')}
              </h3>
              <p className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
                <span className="text-emerald-400 font-semibold">↓ 12%</span>
                <span>pengeluaran lebih hemat</span>
              </p>
            </div>
          </div>

          {/* Card 4: Budget Tersisa */}
          <div className="glass-card rounded-2xl p-5 border border-slate-800 hover:border-amber-500/40 transition-all hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400">Budget Tersisa</span>
              <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                <PieIcon className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3">
              <h3 className="text-2xl font-black text-amber-400 tracking-tight">
                Rp{monthlyBudgetRemaining.toLocaleString('id-ID')}
              </h3>
              <p className="text-[11px] text-slate-400 mt-1">
                <span>Dari total </span>
                <span className="text-slate-300 font-semibold">
                  Rp{budgets.reduce((acc, b) => acc + b.amount, 0).toLocaleString('id-ID')}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Charts Grid: 3 Interactive Visualizations */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chart 1: Pie Chart Pengeluaran Per Kategori */}
          <div className="glass-panel rounded-2xl p-5 border border-slate-800 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h3 className="text-sm font-bold text-white">Pengeluaran per Kategori</h3>
                <p className="text-xs text-slate-400">Proporsi alokasi dana bulan ini</p>
              </div>
              <PieIcon className="w-4 h-4 text-electric-400" />
            </div>

            <div className="h-56 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="#0A0F1E" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                    formatter={(val: any) => [`Rp${Number(val).toLocaleString('id-ID')}`, 'Jumlah']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 gap-2 mt-2 pt-3 border-t border-slate-800 text-[11px]">
              {pieData.slice(0, 4).map((item, idx) => (
                <div key={idx} className="flex items-center gap-1.5 truncate">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                  <span className="truncate text-slate-300">{item.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Chart 2: Bar Chart 6 Bulan Terakhir */}
          <div className="glass-panel rounded-2xl p-5 border border-slate-800 flex flex-col justify-between lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-white">Cashflow 6 Bulan Terakhir</h3>
                <p className="text-xs text-slate-400">Perbandingan Pemasukan vs Pengeluaran</p>
              </div>
              <div className="flex items-center gap-4 text-xs font-semibold">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  Pemasukan
                </span>
                <span className="flex items-center gap-1.5 text-coral-400">
                  <span className="w-2.5 h-2.5 rounded-full bg-coral-500" />
                  Pengeluaran
                </span>
              </div>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} barGap={6}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
                  <XAxis dataKey="month" stroke="#64748B" fontSize={11} tickLine={false} />
                  <YAxis
                    stroke="#64748B"
                    fontSize={10}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v) => `${(v / 1000000).toFixed(1)}M`}
                  />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                    formatter={(val: any) => [`Rp${Number(val).toLocaleString('id-ID')}`, '']}
                  />
                  <Bar dataKey="pemasukan" fill="#10B981" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="pengeluaran" fill="#EF4444" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Daily Expense Trend Line */}
        <div className="glass-panel rounded-2xl p-5 border border-slate-800">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-bold text-white">Trend Pengeluaran Harian Bulan Ini</h3>
              <p className="text-xs text-slate-400">Pantau fluktuasi belanja setiap tanggal</p>
            </div>
            <span className="text-xs font-bold text-electric-400 bg-electric-500/10 px-2.5 py-1 rounded-lg border border-electric-500/20">
              September 2026
            </span>
          </div>

          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
                <XAxis dataKey="day" stroke="#64748B" fontSize={10} tickLine={false} interval={2} />
                <YAxis
                  stroke="#64748B"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `${v / 1000}k`}
                />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                  formatter={(val: any) => [`Rp${Number(val).toLocaleString('id-ID')}`, 'Pengeluaran']}
                />
                <Line
                  type="monotone"
                  dataKey="pengeluaran"
                  stroke="#3B82F6"
                  strokeWidth={2.5}
                  dot={{ r: 3, fill: '#3B82F6' }}
                  activeDot={{ r: 6, fill: '#60A5FA' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 2-Column Section: Budget Progress & 10 Recent Transactions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Budget Progress Bars */}
          <div className="glass-panel rounded-2xl p-5 border border-slate-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="text-sm font-bold text-white">Status Budget Bulan Ini</h3>
                  <p className="text-xs text-slate-400">Peringatan otomatis saat limit mendekat</p>
                </div>
                <Link
                  href="/dashboard/budget"
                  className="text-xs font-semibold text-electric-400 hover:text-electric-300 flex items-center gap-1"
                >
                  <span>Atur</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="space-y-4 mt-4">
                {budgets.map((b) => {
                  const pct = b.percentage || 0;
                  const isWarning = pct >= 80 && pct < 100;
                  const isExceeded = pct >= 100;

                  return (
                    <div key={b.id} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-white flex items-center gap-1.5">
                          <span>{b.category?.emoji || '🎯'}</span>
                          <span>{b.category?.name}</span>
                        </span>
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`font-bold ${
                              isExceeded ? 'text-coral-400' : isWarning ? 'text-amber-400' : 'text-emerald-400'
                            }`}
                          >
                            {pct}%
                          </span>
                          <span className="text-[11px] text-slate-400">
                            (Sisa Rp{(b.remaining || 0).toLocaleString('id-ID')})
                          </span>
                        </div>
                      </div>

                      {/* Visual progress bar */}
                      <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            isExceeded
                              ? 'bg-coral-500 shadow-glow-coral'
                              : isWarning
                              ? 'bg-amber-500'
                              : 'bg-emerald-500'
                          }`}
                          style={{ width: `${Math.min(100, pct)}%` }}
                        />
                      </div>

                      {isExceeded && (
                        <p className="text-[10px] text-coral-400 font-semibold flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3" />
                          Budget kategori ini sudah habis!
                        </p>
                      )}
                      {isWarning && (
                        <p className="text-[10px] text-amber-400 font-semibold flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3" />
                          Hati-hati, sudah mencapai &gt;80% alokasi.
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800/80 mt-5">
              <Link
                href="/dashboard/budget"
                className="w-full py-2 rounded-xl bg-slate-800/60 hover:bg-slate-800 text-xs font-semibold text-slate-300 flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Lihat Analisis Budget Lengkap</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* List 10 Transaksi Terbaru */}
          <div className="glass-panel rounded-2xl p-5 border border-slate-800 lg:col-span-2 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-bold text-white">10 Transaksi Terbaru</h3>
                  <p className="text-xs text-slate-400">Tercatat via Telegram Bot & Web</p>
                </div>
                <Link
                  href="/dashboard/transactions"
                  className="text-xs font-semibold text-electric-400 hover:text-electric-300 flex items-center gap-1"
                >
                  <span>Lihat Semua</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {recentTransactions.length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs">
                  Belum ada transaksi. Mulai ketik di bot Telegram atau tombol Catat Transaksi!
                </div>
              ) : (
                <div className="divide-y divide-slate-800/60">
                  {recentTransactions.map((tx) => {
                    const cat = categories.find((c) => c.id === tx.category_id);
                    const wal = wallets.find((w) => w.id === tx.wallet_id);
                    const isIncome = tx.type === 'income';
                    const isTransfer = tx.type === 'transfer';

                    return (
                      <div
                        key={tx.id}
                        className="py-3 flex items-center justify-between hover:bg-slate-800/30 px-2 rounded-xl transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm ${
                              isIncome
                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                : isTransfer
                                ? 'bg-electric-500/10 text-electric-400 border border-electric-500/20'
                                : 'bg-coral-500/10 text-coral-400 border border-coral-500/20'
                            }`}
                          >
                            {cat?.emoji || (isTransfer ? '🔄' : '💸')}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-white">
                                {tx.notes || (isIncome ? 'Pemasukan' : 'Pengeluaran')}
                              </span>
                              {tx.source === 'telegram' && (
                                <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-electric-500/20 text-electric-400 border border-electric-500/30">
                                  Telegram
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-slate-400 flex items-center gap-2 mt-0.5">
                              <span>{wal?.name || 'Dompet'}</span>
                              <span>•</span>
                              <span>{tx.date}</span>
                            </p>
                          </div>
                        </div>

                        <div className="text-right">
                          <span
                            className={`text-xs font-extrabold ${
                              isIncome ? 'text-emerald-400' : isTransfer ? 'text-electric-400' : 'text-slate-100'
                            }`}
                          >
                            {isIncome ? '+' : isTransfer ? '' : '-'}Rp{tx.amount.toLocaleString('id-ID')}
                          </span>
                          <p className="text-[10px] text-slate-500">
                            {cat?.name || (isTransfer ? 'Transfer' : 'Lain-lain')}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-slate-800/80 mt-4 flex items-center justify-between text-xs text-slate-400">
              <span>Menampilkan 10 transaksi teranyar</span>
              <button
                onClick={() => setShowAddModal(true)}
                className="text-electric-400 hover:text-electric-300 font-semibold"
              >
                + Tambah Baru
              </button>
            </div>
          </div>
        </div>

        {/* Onboarding Checklist for New Users */}
        <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-900 to-[#0F172A] border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <h3 className="text-sm font-bold text-white">
                Checklist Memulai Kasva ({completedSteps} dari {onboardingSteps.length} selesai)
              </h3>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Selesaikan panduan awal untuk memaksimalkan pelacakan keuangan otomatis.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3">
              {onboardingSteps.map((step) => (
                <div key={step.id} className="flex items-center gap-2 text-xs">
                  {step.done ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  ) : (
                    <Circle className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                  )}
                  <span className={step.done ? 'text-slate-300 line-through' : 'text-slate-200'}>
                    {step.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <Link
            href="/dashboard/settings"
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition-colors shrink-0"
          >
            Buka Pengaturan Bot & Akun →
          </Link>
        </div>
      </div>

      {/* Global Modals */}
      <AddTransactionModal isOpen={showAddModal} onClose={() => setShowAddModal(false)} />
      <TelegramSimulatorModal isOpen={showTelegramModal} onClose={() => setShowTelegramModal(false)} />
      <PlanUpgradeModal isOpen={showUpgradeModal} onClose={() => setShowUpgradeModal(false)} />
    </div>
  );
}
