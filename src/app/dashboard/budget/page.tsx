'use client';

import React, { useState, useMemo } from 'react';
import {
  PieChart as PieIcon,
  Plus,
  AlertTriangle,
  CheckCircle2,
  TrendingDown,
  Calendar,
  Sparkles,
  Trash2,
  Edit2,
  History,
  X,
} from 'lucide-react';
import { useFinance } from '@/context/FinanceContext';
import { TopNavbar } from '@/components/dashboard/TopNavbar';
import { AddTransactionModal } from '@/components/dashboard/AddTransactionModal';
import { TelegramSimulatorModal } from '@/components/dashboard/TelegramSimulatorModal';
import { PlanUpgradeModal } from '@/components/dashboard/PlanUpgradeModal';

export default function BudgetPage() {
  const {
    budgets,
    categories,
    setBudget,
    deleteBudget,
    canAddBudget,
  } = useFinance();

  const [showAddModal, setShowAddModal] = useState(false);
  const [showTelegramModal, setShowTelegramModal] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  // Budget Edit / Add Modal state
  const [editingBudgetModal, setEditingBudgetModal] = useState(false);
  const [selectedCategoryId, setSelectedCategoryId] = useState('');
  const [budgetAmountStr, setBudgetAmountStr] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Total allocated vs total spent
  const totalAllocated = useMemo(() => {
    return budgets.reduce((acc, b) => acc + Number(b.amount), 0);
  }, [budgets]);

  const totalSpent = useMemo(() => {
    return budgets.reduce((acc, b) => acc + Number(b.spent || 0), 0);
  }, [budgets]);

  const totalRemaining = Math.max(0, totalAllocated - totalSpent);
  const overallPercentage = totalAllocated > 0 ? Math.round((totalSpent / totalAllocated) * 100) : 0;

  // Open modal to add or edit budget
  const handleOpenSetBudget = (categoryId?: string, currentAmount?: number) => {
    setSelectedCategoryId(categoryId || categories[0]?.id || '');
    setBudgetAmountStr(currentAmount ? currentAmount.toLocaleString('id-ID') : '');
    setErrorMsg('');
    setEditingBudgetModal(true);
  };

  const handleSaveBudget = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const raw = parseInt(budgetAmountStr.replace(/\D/g, ''), 10) || 0;
    if (raw <= 0) {
      setErrorMsg('Nominal budget harus lebih dari 0.');
      return;
    }

    const res = await setBudget(selectedCategoryId, raw);
    if (!res.success) {
      setErrorMsg(res.error || 'Gagal menyimpan budget.');
      return;
    }

    setEditingBudgetModal(false);
    setBudgetAmountStr('');
  };

  // Previous months historical simulation data
  const historicalBudgets = [
    { month: 'Agustus 2026', totalBudget: 2500000, totalSpent: 2350000, percentage: 94, status: 'Aman' },
    { month: 'Juli 2026', totalBudget: 2500000, totalSpent: 2650000, percentage: 106, status: 'Over Budget' },
    { month: 'Juni 2026', totalBudget: 2200000, totalSpent: 1980000, percentage: 90, status: 'Aman' },
    { month: 'Mei 2026', totalBudget: 2200000, totalSpent: 2150000, percentage: 97, status: 'Aman' },
  ];

  return (
    <div className="min-h-screen bg-[#0A0F1E] pb-12">
      <TopNavbar
        title="Alokasi Budget Bulanan"
        subtitle="Tetapkan batas pengeluaran per kategori agar tidak boros"
        onOpenAddModal={() => setShowAddModal(true)}
        onOpenTelegramSimulator={() => setShowTelegramModal(true)}
        onOpenUpgradeModal={() => setShowUpgradeModal(true)}
      />

      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-6 space-y-6">
        {/* Top Aggregated Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="glass-card rounded-2xl p-5 border border-slate-800">
            <span className="text-xs text-slate-400 font-medium">Total Anggaran (Bulan Ini)</span>
            <h3 className="text-2xl font-black text-white mt-1">
              Rp{totalAllocated.toLocaleString('id-ID')}
            </h3>
            <p className="text-[11px] text-slate-400 mt-1">
              Untuk {budgets.length} kategori aktif
            </p>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-slate-800">
            <span className="text-xs text-slate-400 font-medium">Total Terpakai</span>
            <h3 className="text-2xl font-black text-coral-400 mt-1">
              Rp{totalSpent.toLocaleString('id-ID')}
            </h3>
            <p className="text-[11px] text-slate-400 mt-1">
              {overallPercentage}% dari total alokasi
            </p>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-slate-800">
            <span className="text-xs text-slate-400 font-medium">Sisa Budget Tersedia</span>
            <h3 className="text-2xl font-black text-emerald-400 mt-1">
              Rp{totalRemaining.toLocaleString('id-ID')}
            </h3>
            <p className="text-[11px] text-slate-400 mt-1">
              {100 - overallPercentage}% dana tersisa
            </p>
          </div>
        </div>

        {/* Action Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white">Monitoring Budget Per Kategori</h2>
            <p className="text-xs text-slate-400">
              Sistem akan memberi alert otomatis di Telegram saat menyentuh 80% dan 100%
            </p>
          </div>

          <button
            onClick={() => handleOpenSetBudget()}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-electric-600 hover:bg-electric-500 text-white text-xs font-bold shadow-glow-blue transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Set Budget Kategori</span>
          </button>
        </div>

        {/* Category Budget Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {budgets.map((b) => {
            const pct = b.percentage || 0;
            const isWarning = pct >= 80 && pct < 100;
            const isExceeded = pct >= 100;

            return (
              <div
                key={b.id}
                className={`glass-panel rounded-2xl p-5 border transition-all ${
                  isExceeded
                    ? 'border-coral-500/40 bg-coral-950/10'
                    : isWarning
                    ? 'border-amber-500/40 bg-amber-950/10'
                    : 'border-slate-800'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-center text-2xl shadow-sm">
                      {b.category?.emoji || '🎯'}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">{b.category?.name}</h4>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Alokasi: <span className="text-slate-200 font-semibold">Rp{b.amount.toLocaleString('id-ID')}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleOpenSetBudget(b.category_id, b.amount)}
                      title="Edit Budget"
                      className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => deleteBudget(b.id)}
                      title="Hapus Budget"
                      className="p-1.5 rounded-lg text-slate-500 hover:text-coral-400 hover:bg-coral-500/10 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Progress Info */}
                <div className="mt-5 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">
                      Terpakai: <span className="font-bold text-slate-200">Rp{(b.spent || 0).toLocaleString('id-ID')}</span>
                    </span>
                    <span
                      className={`font-black ${
                        isExceeded ? 'text-coral-400' : isWarning ? 'text-amber-400' : 'text-emerald-400'
                      }`}
                    >
                      {pct}%
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden">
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

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[11px] text-slate-400">
                      Sisa: <strong className="text-white">Rp{(b.remaining || 0).toLocaleString('id-ID')}</strong>
                    </span>

                    {isExceeded ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-coral-400 bg-coral-500/10 px-2 py-0.5 rounded-md border border-coral-500/20">
                        <AlertTriangle className="w-3 h-3" />
                        Budget Habis (100%)
                      </span>
                    ) : isWarning ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/20">
                        <AlertTriangle className="w-3 h-3" />
                        Hampir Habis (&gt;80%)
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
                        <CheckCircle2 className="w-3 h-3" />
                        Status Aman
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Historical Usage Section */}
        <div className="glass-panel rounded-2xl p-6 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2.5">
            <History className="w-5 h-5 text-electric-400" />
            <div>
              <h3 className="text-base font-bold text-white">Riwayat Penggunaan Budget Bulan Sebelumnya</h3>
              <p className="text-xs text-slate-400">Evaluasi performa disiplin keuanganmu dari waktu ke waktu</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  <th className="py-2.5 px-3">Bulan</th>
                  <th className="py-2.5 px-3">Total Anggaran</th>
                  <th className="py-2.5 px-3">Total Realisasi</th>
                  <th className="py-2.5 px-3">% Terpakai</th>
                  <th className="py-2.5 px-3">Status Akhir</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {historicalBudgets.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-800/20">
                    <td className="py-3 px-3 font-semibold text-white">{item.month}</td>
                    <td className="py-3 px-3 text-slate-300">Rp{item.totalBudget.toLocaleString('id-ID')}</td>
                    <td className="py-3 px-3 text-slate-300">Rp{item.totalSpent.toLocaleString('id-ID')}</td>
                    <td className="py-3 px-3 font-bold text-slate-200">{item.percentage}%</td>
                    <td className="py-3 px-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                          item.percentage > 100
                            ? 'bg-coral-500/10 text-coral-400 border-coral-500/30'
                            : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Set Budget Modal */}
      {editingBudgetModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#0F172A] border border-slate-700 rounded-2xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Atur Budget Bulanan</h3>
              <button
                onClick={() => setEditingBudgetModal(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-coral-500/10 border border-coral-500/30 text-coral-300 text-xs">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSaveBudget} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Pilih Kategori
                </label>
                <select
                  value={selectedCategoryId}
                  onChange={(e) => setSelectedCategoryId(e.target.value)}
                  className="w-full bg-[#0A0F1E] border border-slate-700 rounded-xl px-3 py-2.5 text-xs font-medium text-white focus:outline-none focus:border-electric-500"
                >
                  {categories
                    .filter((c) => c.type === 'expense' || c.type === 'both')
                    .map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.emoji} {c.name}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Nominal Budget (Rp / Bulan)
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400">
                    Rp
                  </span>
                  <input
                    type="text"
                    value={budgetAmountStr}
                    onChange={(e) => {
                      const v = e.target.value.replace(/\D/g, '');
                      setBudgetAmountStr(v ? parseInt(v, 10).toLocaleString('id-ID') : '');
                    }}
                    placeholder="Contoh: 500.000"
                    className="w-full bg-[#0A0F1E] border border-slate-700 rounded-xl pl-11 pr-4 py-2.5 text-base font-bold text-white focus:outline-none focus:border-electric-500"
                    required
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-electric-600 hover:bg-electric-500 text-white font-bold text-xs shadow-glow-blue transition-all"
                >
                  Simpan Alokasi Budget
                </button>
              </div>
            </form>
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
