'use client';

import React, { useState, useMemo } from 'react';
import {
  Receipt,
  Plus,
  Search,
  Filter,
  ArrowDownLeft,
  ArrowUpRight,
  ArrowRightLeft,
  Trash2,
  Calendar,
  Wallet as WalletIcon,
  Tag,
  Download,
  AlertCircle,
  X,
  FileImage,
} from 'lucide-react';
import { useFinance } from '@/context/FinanceContext';
import { TopNavbar } from '@/components/dashboard/TopNavbar';
import { AddTransactionModal } from '@/components/dashboard/AddTransactionModal';
import { TelegramSimulatorModal } from '@/components/dashboard/TelegramSimulatorModal';
import { PlanUpgradeModal } from '@/components/dashboard/PlanUpgradeModal';
import { FilterPeriod, TransactionType } from '@/lib/types';
import * as XLSX from 'xlsx';

export default function TransactionsPage() {
  const {
    transactions,
    categories,
    wallets,
    deleteTransaction,
    canAddTransaction,
  } = useFinance();

  const [showAddModal, setShowAddModal] = useState(false);
  const [showTelegramModal, setShowTelegramModal] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  // Filters state
  const [searchQuery, setSearchQuery] = useState('');
  const [period, setPeriod] = useState<FilterPeriod>('month');
  const [typeFilter, setTypeFilter] = useState<'all' | TransactionType>('all');
  const [walletFilter, setWalletFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [customStartDate, setCustomStartDate] = useState('');
  const [customEndDate, setCustomEndDate] = useState('');

  // Selected receipt preview
  const [previewReceipt, setPreviewReceipt] = useState<string | null>(null);

  // Filtered transactions
  const filteredList = useMemo(() => {
    const now = new Date();
    return transactions.filter((tx) => {
      // 1. Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesNote = tx.notes.toLowerCase().includes(q);
        const matchesAmount = tx.amount.toString().includes(q);
        const cat = categories.find((c) => c.id === tx.category_id);
        const matchesCategory = cat?.name.toLowerCase().includes(q);
        if (!matchesNote && !matchesAmount && !matchesCategory) return false;
      }

      // 2. Type Filter
      if (typeFilter !== 'all' && tx.type !== typeFilter) return false;

      // 3. Wallet Filter
      if (walletFilter !== 'all') {
        if (tx.wallet_id !== walletFilter && tx.to_wallet_id !== walletFilter) return false;
      }

      // 4. Category Filter
      if (categoryFilter !== 'all' && tx.category_id !== categoryFilter) return false;

      // 5. Period Filter
      const txDate = new Date(tx.date);
      if (period === 'today') {
        return tx.date === now.toISOString().split('T')[0];
      }
      if (period === 'week') {
        const sevenDaysAgo = new Date(now.getTime() - 7 * 86400000);
        return txDate >= sevenDaysAgo;
      }
      if (period === 'month') {
        const curMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
        return tx.date.startsWith(curMonth);
      }
      if (period === 'year') {
        return tx.date.startsWith(`${now.getFullYear()}`);
      }
      if (period === 'custom') {
        if (customStartDate && tx.date < customStartDate) return false;
        if (customEndDate && tx.date > customEndDate) return false;
      }

      return true;
    });
  }, [
    transactions,
    searchQuery,
    typeFilter,
    walletFilter,
    categoryFilter,
    period,
    customStartDate,
    customEndDate,
    categories,
  ]);

  // Aggregate stats of filtered transactions
  const totalIncome = useMemo(() => {
    return filteredList
      .filter((t) => t.type === 'income')
      .reduce((s, t) => s + Number(t.amount), 0);
  }, [filteredList]);

  const totalExpense = useMemo(() => {
    return filteredList
      .filter((t) => t.type === 'expense')
      .reduce((s, t) => s + Number(t.amount), 0);
  }, [filteredList]);

  // Export filtered transactions to Excel
  const handleExportExcel = () => {
    const dataToExport = filteredList.map((t) => {
      const cat = categories.find((c) => c.id === t.category_id);
      const wal = wallets.find((w) => w.id === t.wallet_id);
      const toWal = wallets.find((w) => w.id === t.to_wallet_id);

      return {
        Tanggal: t.date,
        Tipe: t.type === 'income' ? 'Pemasukan' : t.type === 'expense' ? 'Pengeluaran' : 'Transfer',
        Nominal: t.amount,
        Kategori: cat?.name || (t.type === 'transfer' ? 'Transfer' : '-'),
        Dompet: wal?.name || '-',
        'Ke Dompet': toWal?.name || '-',
        Catatan: t.notes,
        Sumber: t.source === 'telegram' ? 'Telegram Bot' : 'Web App',
      };
    });

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Transaksi');
    XLSX.writeFile(workbook, `Kasva_Transaksi_${new Date().toISOString().split('T')[0]}.xlsx`);
  };

  return (
    <div className="min-h-screen bg-[#0A0F1E] pb-12">
      <TopNavbar
        title="Daftar Transaksi"
        subtitle="Kelola dan pantau semua riwayat transaksi keuanganmu"
        onOpenAddModal={() => setShowAddModal(true)}
        onOpenTelegramSimulator={() => setShowTelegramModal(true)}
        onOpenUpgradeModal={() => setShowUpgradeModal(true)}
      />

      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-6 space-y-6">
        {/* Top Summary Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="glass-card rounded-2xl p-4 border border-slate-800">
            <span className="text-xs text-slate-400 font-medium">Total Transaksi Ditampilkan</span>
            <h4 className="text-xl font-black text-white mt-1">{filteredList.length} transaksi</h4>
          </div>
          <div className="glass-card rounded-2xl p-4 border border-slate-800">
            <span className="text-xs text-slate-400 font-medium">Pemasukan (Filter)</span>
            <h4 className="text-xl font-black text-emerald-400 mt-1">
              +Rp{totalIncome.toLocaleString('id-ID')}
            </h4>
          </div>
          <div className="glass-card rounded-2xl p-4 border border-slate-800">
            <span className="text-xs text-slate-400 font-medium">Pengeluaran (Filter)</span>
            <h4 className="text-xl font-black text-coral-400 mt-1">
              -Rp{totalExpense.toLocaleString('id-ID')}
            </h4>
          </div>
        </div>

        {/* Filter & Search Controls */}
        <div className="glass-panel rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            {/* Search Input */}
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari transaksi, catatan, nominal..."
                className="w-full bg-[#0A0F1E] border border-slate-700/80 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-electric-500"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              <button
                onClick={handleExportExcel}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-colors"
                title="Download Excel"
              >
                <Download className="w-3.5 h-3.5 text-emerald-400" />
                <span>Export Excel</span>
              </button>

              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-electric-600 hover:bg-electric-500 text-white text-xs font-bold shadow-glow-blue transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>Catat Transaksi</span>
              </button>
            </div>
          </div>

          {/* Filter Dropdowns & Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 border-t border-slate-800/80">
            {/* Period */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">Periode</label>
              <select
                value={period}
                onChange={(e) => setPeriod(e.target.value as FilterPeriod)}
                className="w-full bg-[#0A0F1E] border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-electric-500"
              >
                <option value="today">Hari Ini</option>
                <option value="week">7 Hari Terakhir</option>
                <option value="month">Bulan Ini</option>
                <option value="year">Tahun Ini</option>
                <option value="custom">Kustom Tanggal</option>
              </select>
            </div>

            {/* Type */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">Tipe Transaksi</label>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as any)}
                className="w-full bg-[#0A0F1E] border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-electric-500"
              >
                <option value="all">Semua Tipe</option>
                <option value="expense">Pengeluaran Saja</option>
                <option value="income">Pemasukan Saja</option>
                <option value="transfer">Transfer Saja</option>
              </select>
            </div>

            {/* Wallet */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">Dompet</label>
              <select
                value={walletFilter}
                onChange={(e) => setWalletFilter(e.target.value)}
                className="w-full bg-[#0A0F1E] border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-electric-500"
              >
                <option value="all">Semua Dompet</option>
                {wallets.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.icon} {w.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Category */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">Kategori</label>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full bg-[#0A0F1E] border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-electric-500"
              >
                <option value="all">Semua Kategori</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.emoji} {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Custom Date Range if selected */}
          {period === 'custom' && (
            <div className="flex items-center gap-3 pt-2">
              <input
                type="date"
                value={customStartDate}
                onChange={(e) => setCustomStartDate(e.target.value)}
                className="bg-[#0A0F1E] border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white"
                placeholder="Dari Tanggal"
              />
              <span className="text-slate-400 text-xs">sampai</span>
              <input
                type="date"
                value={customEndDate}
                onChange={(e) => setCustomEndDate(e.target.value)}
                className="bg-[#0A0F1E] border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white"
                placeholder="Sampai Tanggal"
              />
            </div>
          )}
        </div>

        {/* Transactions Table / List */}
        <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden">
          {filteredList.length === 0 ? (
            <div className="py-16 px-4 text-center">
              <div className="w-14 h-14 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-slate-400 mx-auto mb-3">
                <Receipt className="w-7 h-7 text-slate-400" />
              </div>
              <h4 className="text-base font-bold text-white">Tidak ada transaksi ditemukan</h4>
              <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1 mb-4">
                Coba sesuaikan kata kunci pencarian, filter periode, atau catat transaksi pertamamu sekarang.
              </p>
              <button
                onClick={() => setShowAddModal(true)}
                className="px-4 py-2 rounded-xl bg-electric-600 hover:bg-electric-500 text-white font-bold text-xs shadow-glow-blue transition-all"
              >
                + Tambah Transaksi
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 bg-[#0A0F1E]/60 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    <th className="py-3 px-4">Tanggal & Waktu</th>
                    <th className="py-3 px-4">Deskripsi / Catatan</th>
                    <th className="py-3 px-4">Kategori</th>
                    <th className="py-3 px-4">Dompet</th>
                    <th className="py-3 px-4">Sumber</th>
                    <th className="py-3 px-4 text-right">Nominal</th>
                    <th className="py-3 px-4 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-xs">
                  {filteredList.map((tx) => {
                    const cat = categories.find((c) => c.id === tx.category_id);
                    const wal = wallets.find((w) => w.id === tx.wallet_id);
                    const toWal = wallets.find((w) => w.id === tx.to_wallet_id);
                    const isIncome = tx.type === 'income';
                    const isTransfer = tx.type === 'transfer';

                    return (
                      <tr key={tx.id} className="hover:bg-slate-800/30 transition-colors">
                        {/* Date */}
                        <td className="py-3 px-4 text-slate-300 font-medium whitespace-nowrap">
                          {tx.date}
                        </td>

                        {/* Description */}
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-white">
                              {tx.notes || (isIncome ? 'Pemasukan' : 'Pengeluaran')}
                            </span>
                            {tx.receipt_url && (
                              <button
                                onClick={() => setPreviewReceipt(tx.receipt_url || null)}
                                title="Lihat Foto Struk"
                                className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-electric-400"
                              >
                                <FileImage className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </td>

                        {/* Category */}
                        <td className="py-3 px-4 whitespace-nowrap">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-200 text-[11px] font-medium">
                            <span>{cat?.emoji || (isTransfer ? '🔄' : '📦')}</span>
                            <span>{cat?.name || (isTransfer ? 'Transfer Dompet' : 'Lain-lain')}</span>
                          </span>
                        </td>

                        {/* Wallet */}
                        <td className="py-3 px-4 whitespace-nowrap text-slate-300">
                          {isTransfer ? (
                            <span className="flex items-center gap-1 text-[11px]">
                              <span>{wal?.icon} {wal?.name}</span>
                              <ArrowRightLeft className="w-3 h-3 text-electric-400" />
                              <span>{toWal?.icon} {toWal?.name}</span>
                            </span>
                          ) : (
                            <span className="flex items-center gap-1.5">
                              <span>{wal?.icon}</span>
                              <span>{wal?.name}</span>
                            </span>
                          )}
                        </td>

                        {/* Source */}
                        <td className="py-3 px-4 whitespace-nowrap">
                          {tx.source === 'telegram' ? (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-electric-500/20 text-electric-300 border border-electric-500/40">
                              Telegram Bot
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-800 text-slate-400 border border-slate-700">
                              Web Dashboard
                            </span>
                          )}
                        </td>

                        {/* Amount */}
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <span
                            className={`font-black text-sm ${
                              isIncome
                                ? 'text-emerald-400'
                                : isTransfer
                                ? 'text-electric-400'
                                : 'text-slate-100'
                            }`}
                          >
                            {isIncome ? '+' : isTransfer ? '' : '-'}Rp{tx.amount.toLocaleString('id-ID')}
                          </span>
                        </td>

                        {/* Actions */}
                        <td className="py-3 px-4 text-center whitespace-nowrap">
                          <button
                            onClick={() => deleteTransaction(tx.id)}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-coral-400 hover:bg-coral-500/10 transition-colors"
                            title="Hapus Transaksi"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Receipt Modal Preview */}
      {previewReceipt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#0F172A] border border-slate-700 rounded-2xl p-5 max-w-sm w-full space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-white">Foto Struk Belanja</h4>
              <button
                onClick={() => setPreviewReceipt(null)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="w-full h-64 bg-slate-900 rounded-xl flex items-center justify-center border border-slate-800 text-xs text-slate-400 text-center p-4">
              [Preview Foto Struk Transaksi Terlampir]
            </div>
          </div>
        </div>
      )}

      {/* Global Modals */}
      <AddTransactionModal isOpen={showAddModal} onClose={() => setShowAddModal(false)} />
      <TelegramSimulatorModal isOpen={showTelegramModal} onClose={() => setShowTelegramModal(false)} />
      <PlanUpgradeModal isOpen={showUpgradeModal} onClose={() => setShowUpgradeModal(false)} />
    </div>
  );
}
