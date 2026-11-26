'use client';

import React, { useState, useMemo } from 'react';
import {
  FileBarChart2,
  Download,
  Calendar,
  PieChart as PieIcon,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownLeft,
  FileSpreadsheet,
  FileText,
  Lock,
  Sparkles,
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
  CartesianGrid,
} from 'recharts';
import { useFinance } from '@/context/FinanceContext';
import { useAuth } from '@/context/AuthContext';
import { TopNavbar } from '@/components/dashboard/TopNavbar';
import { AddTransactionModal } from '@/components/dashboard/AddTransactionModal';
import { TelegramSimulatorModal } from '@/components/dashboard/TelegramSimulatorModal';
import { PlanUpgradeModal } from '@/components/dashboard/PlanUpgradeModal';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

export default function ReportsPage() {
  const { profile } = useAuth();
  const {
    transactions,
    categories,
    wallets,
    monthlyIncome,
    monthlyExpense,
    canExportPdf,
  } = useFinance();

  const [showAddModal, setShowAddModal] = useState(false);
  const [showTelegramModal, setShowTelegramModal] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState('2026-09');

  const plan = profile?.plan || 'free';

  // Current month transactions
  const monthTransactions = useMemo(() => {
    return transactions.filter((t) => t.date.startsWith(selectedMonth));
  }, [transactions, selectedMonth]);

  // Breakdown by Category
  const categoryBreakdown = useMemo(() => {
    const expenseTxs = monthTransactions.filter((t) => t.type === 'expense');
    const totalExp = expenseTxs.reduce((s, t) => s + Number(t.amount), 0);

    const map: { [id: string]: number } = {};
    expenseTxs.forEach((t) => {
      const cId = t.category_id || 'cat_lain';
      map[cId] = (map[cId] || 0) + Number(t.amount);
    });

    return Object.keys(map)
      .map((cId) => {
        const cat = categories.find((c) => c.id === cId);
        const amount = map[cId];
        const percentage = totalExp > 0 ? Math.round((amount / totalExp) * 100) : 0;
        return {
          id: cId,
          name: cat?.name || 'Lain-lain',
          emoji: cat?.emoji || '📦',
          color: cat?.color || '#64748B',
          amount,
          percentage,
        };
      })
      .sort((a, b) => b.amount - a.amount);
  }, [monthTransactions, categories]);

  // Net Savings
  const netSavings = monthlyIncome - monthlyExpense;
  const savingsRate = monthlyIncome > 0 ? Math.round((netSavings / monthlyIncome) * 100) : 0;

  // Comparison vs Last Month (August 2026)
  const lastMonthIncome = 6000000;
  const lastMonthExpense = 3900000;
  const incomeDiffPct = Math.round(((monthlyIncome - lastMonthIncome) / lastMonthIncome) * 100);
  const expenseDiffPct = Math.round(((monthlyExpense - lastMonthExpense) / lastMonthExpense) * 100);

  // Export to Excel
  const handleExportExcel = () => {
    const dataToExport = monthTransactions.map((t) => {
      const cat = categories.find((c) => c.id === t.category_id);
      const wal = wallets.find((w) => w.id === t.wallet_id);
      return {
        Tanggal: t.date,
        Tipe: t.type === 'income' ? 'Pemasukan' : t.type === 'expense' ? 'Pengeluaran' : 'Transfer',
        Nominal: t.amount,
        Kategori: cat?.name || '-',
        Dompet: wal?.name || '-',
        Catatan: t.notes,
        Sumber: t.source === 'telegram' ? 'Telegram Bot' : 'Web App',
      };
    });

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, `Laporan_${selectedMonth}`);
    XLSX.writeFile(workbook, `Kasva_Laporan_Keuangan_${selectedMonth}.xlsx`);
  };

  // Export to Formatted PDF
  const handleExportPDF = () => {
    if (!canExportPdf) {
      setShowUpgradeModal(true);
      return;
    }

    try {
      const doc = new jsPDF();

      // Header Branding
      doc.setFillColor(10, 15, 30);
      doc.rect(0, 0, 210, 40, 'F');

      doc.setTextColor(255, 255, 255);
      doc.setFontSize(22);
      doc.setFont('helvetica', 'bold');
      doc.text('Kasva Financial Report', 14, 20);

      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(148, 163, 184);
      doc.text(`Periode: ${selectedMonth} | Pemilik: ${profile?.full_name || 'Budi Santoso'} (${profile?.email})`, 14, 28);
      doc.text(`Generated automatically by Kasva SaaS Platform`, 14, 34);

      // Financial Summary Box
      doc.setTextColor(15, 23, 42);
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text('Ringkasan Keuangan Bulanan', 14, 52);

      const summaryData = [
        ['Total Pemasukan', `Rp${monthlyIncome.toLocaleString('id-ID')}`],
        ['Total Pengeluaran', `Rp${monthlyExpense.toLocaleString('id-ID')}`],
        ['Selisih Bersih (Net Savings)', `Rp${netSavings.toLocaleString('id-ID')} (${savingsRate}%)`],
      ];

      (doc as any).autoTable({
        startY: 56,
        head: [['Indikator', 'Jumlah']],
        body: summaryData,
        theme: 'striped',
        headStyles: { fillColor: [59, 130, 246] },
      });

      // Category Breakdown Table
      const catStartY = (doc as any).lastAutoTable.finalY + 12;
      doc.text('Rincian Pengeluaran per Kategori', 14, catStartY);

      const categoryData = categoryBreakdown.map((c) => [
        c.name,
        `Rp${c.amount.toLocaleString('id-ID')}`,
        `${c.percentage}%`,
      ]);

      (doc as any).autoTable({
        startY: catStartY + 4,
        head: [['Kategori', 'Nominal', 'Proporsi']],
        body: categoryData,
        theme: 'grid',
        headStyles: { fillColor: [15, 23, 42] },
      });

      // Transactions Table
      const txStartY = (doc as any).lastAutoTable.finalY + 12;
      doc.text('Daftar Transaksi Bulan Ini', 14, txStartY);

      const txTableData = monthTransactions.map((t) => [
        t.date,
        t.type === 'income' ? 'Pemasukan' : t.type === 'expense' ? 'Pengeluaran' : 'Transfer',
        t.notes,
        `Rp${t.amount.toLocaleString('id-ID')}`,
        t.source,
      ]);

      (doc as any).autoTable({
        startY: txStartY + 4,
        head: [['Tanggal', 'Tipe', 'Catatan', 'Nominal', 'Platform']],
        body: txTableData,
        theme: 'striped',
        headStyles: { fillColor: [51, 65, 85] },
      });

      doc.save(`Kasva_Laporan_${selectedMonth}.pdf`);
    } catch (err) {
      console.error('Error generating PDF:', err);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0F1E] pb-12">
      <TopNavbar
        title="Laporan Keuangan"
        subtitle="Analisa mendalam arus kas dan ekspor dokumen profesional"
        onOpenAddModal={() => setShowAddModal(true)}
        onOpenTelegramSimulator={() => setShowTelegramModal(true)}
        onOpenUpgradeModal={() => setShowUpgradeModal(true)}
      />

      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-6 space-y-6">
        {/* Top Control Bar with Month Selector and Export CTAs */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 glass-panel p-4 rounded-2xl border border-slate-800">
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-electric-400" />
            <div>
              <span className="text-xs text-slate-400 font-semibold block">Pilih Bulan Laporan</span>
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="bg-[#0A0F1E] border border-slate-700 rounded-xl px-3 py-1.5 text-xs font-bold text-white mt-1 focus:outline-none focus:border-electric-500"
              >
                <option value="2026-09">September 2026 (Bulan Ini)</option>
                <option value="2026-08">Agustus 2026</option>
                <option value="2026-07">Juli 2026</option>
                <option value="2026-06">Juni 2026</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            {/* Export Excel Button */}
            <button
              onClick={handleExportExcel}
              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold transition-colors"
            >
              <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
              <span>Export Excel (.xlsx)</span>
            </button>

            {/* Export PDF Button (Pro lock check) */}
            <button
              onClick={handleExportPDF}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                canExportPdf
                  ? 'bg-electric-600 hover:bg-electric-500 text-white shadow-glow-blue'
                  : 'bg-slate-800/60 hover:bg-slate-800 text-slate-400 border border-slate-700'
              }`}
            >
              {canExportPdf ? (
                <FileText className="w-4 h-4 text-white" />
              ) : (
                <Lock className="w-4 h-4 text-amber-400" />
              )}
              <span>Export PDF (.pdf)</span>
              {!canExportPdf && (
                <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-500/20 text-amber-300">
                  Pro
                </span>
              )}
            </button>
          </div>
        </div>

        {/* 3 Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="glass-card rounded-2xl p-5 border border-slate-800">
            <span className="text-xs text-slate-400 font-medium">Pemasukan Bulan Ini</span>
            <h3 className="text-2xl font-black text-emerald-400 mt-1">
              +Rp{monthlyIncome.toLocaleString('id-ID')}
            </h3>
            <p className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
              <span className={incomeDiffPct >= 0 ? 'text-emerald-400' : 'text-coral-400'}>
                {incomeDiffPct >= 0 ? `↑ +${incomeDiffPct}%` : `↓ ${incomeDiffPct}%`}
              </span>
              <span>vs Agustus (Rp{lastMonthIncome.toLocaleString('id-ID')})</span>
            </p>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-slate-800">
            <span className="text-xs text-slate-400 font-medium">Pengeluaran Bulan Ini</span>
            <h3 className="text-2xl font-black text-coral-400 mt-1">
              -Rp{monthlyExpense.toLocaleString('id-ID')}
            </h3>
            <p className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
              <span className="text-emerald-400">
                ↓ {Math.abs(expenseDiffPct)}% lebih hemat
              </span>
              <span>vs Agustus (Rp{lastMonthExpense.toLocaleString('id-ID')})</span>
            </p>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-slate-800">
            <span className="text-xs text-slate-400 font-medium">Tabungan Bersih (Cash Flow)</span>
            <h3 className="text-2xl font-black text-electric-400 mt-1">
              Rp{netSavings.toLocaleString('id-ID')}
            </h3>
            <p className="text-[11px] text-slate-400 mt-1">
              Tingkat tabungan: <strong className="text-white">{savingsRate}%</strong> dari pemasukan
            </p>
          </div>
        </div>

        {/* Breakdown by Category Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chart View */}
          <div className="glass-panel rounded-2xl p-5 border border-slate-800 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-bold text-white">Visualisasi Distribusi Belanja</h3>
              <p className="text-xs text-slate-400">Komposisi pengeluaran per kategori</p>
            </div>

            <div className="h-60 w-full flex items-center justify-center my-2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryBreakdown.map((c) => ({ name: c.name, value: c.amount, color: c.color }))}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {categoryBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="#0A0F1E" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                    formatter={(val: any) => [`Rp${Number(val).toLocaleString('id-ID')}`, 'Pengeluaran']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="text-[11px] text-slate-400 text-center">
              Total {categoryBreakdown.length} kategori pengeluaran aktif
            </div>
          </div>

          {/* Breakdown Table */}
          <div className="glass-panel rounded-2xl p-5 border border-slate-800 lg:col-span-2 space-y-4">
            <div>
              <h3 className="text-sm font-bold text-white">Rincian Persentase per Kategori</h3>
              <p className="text-xs text-slate-400">Urutan pengeluaran dari nominal terbesar</p>
            </div>

            <div className="space-y-3.5">
              {categoryBreakdown.map((cat) => (
                <div key={cat.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-white flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: cat.color }} />
                      <span>{cat.emoji}</span>
                      <span>{cat.name}</span>
                    </span>
                    <div className="flex items-center gap-2 font-mono">
                      <span className="font-bold text-white">Rp{cat.amount.toLocaleString('id-ID')}</span>
                      <span className="text-slate-400 text-[11px]">({cat.percentage}%)</span>
                    </div>
                  </div>

                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${cat.percentage}%`,
                        backgroundColor: cat.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Global Modals */}
      <AddTransactionModal isOpen={showAddModal} onClose={() => setShowAddModal(false)} />
      <TelegramSimulatorModal isOpen={showTelegramModal} onClose={() => setShowTelegramModal(false)} />
      <PlanUpgradeModal isOpen={showUpgradeModal} onClose={() => setShowUpgradeModal(false)} />
    </div>
  );
}
