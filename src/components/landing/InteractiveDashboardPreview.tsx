'use client';

import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Receipt,
  PieChart,
  FileBarChart2,
  Wallet as WalletIcon,
  Settings,
  Sparkles,
  Bot,
  Send,
  CheckCheck,
  TrendingUp,
  TrendingDown,
  ChevronRight,
  AlertTriangle,
} from 'lucide-react';
import Link from 'next/link';

export const InteractiveDashboardPreview: React.FC = () => {
  const [activeMenu, setActiveMenu] = useState('Beranda');
  const [statsCount, setStatsCount] = useState({
    balance: 0,
    income: 0,
    expense: 0,
    remaining: 0,
  });

  // Animated Count-Up on Mount
  useEffect(() => {
    const target = {
      balance: 4250000,
      income: 6500000,
      expense: 2250000,
      remaining: 850000,
    };

    let start = 0;
    const duration = 1200;
    const steps = 30;
    const stepTime = duration / steps;

    const timer = setInterval(() => {
      start++;
      const factor = start / steps;
      setStatsCount({
        balance: Math.round(target.balance * factor),
        income: Math.round(target.income * factor),
        expense: Math.round(target.expense * factor),
        remaining: Math.round(target.remaining * factor),
      });

      if (start >= steps) {
        clearInterval(timer);
        setStatsCount(target);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  const menuList = [
    { label: 'Beranda', icon: LayoutDashboard },
    { label: 'Transaksi', icon: Receipt },
    { label: 'Budget', icon: PieChart },
    { label: 'Laporan', icon: FileBarChart2 },
    { label: 'Wallet', icon: WalletIcon },
    { label: 'Settings', icon: Settings },
  ];

  return (
    <div id="demo" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-electric-500/10 border border-electric-500/30 text-electric-400 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Demo</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Lihat Kasva Beraksi
          </h2>
          <p className="text-base text-slate-400 mt-3">
            Explore dashboard lengkapnya — tanpa perlu daftar dulu. Rasakan betapa mulusnya pencatatan via Telegram.
          </p>
        </div>

        {/* 3D Browser Mockup Frame */}
        <div className="relative mx-auto rounded-3xl p-1 bg-gradient-to-b from-electric-500/30 via-slate-700/20 to-emerald-500/30 shadow-[0_20px_70px_-15px_rgba(0,0,0,0.8)] backdrop-blur-2xl">
          <div className="bg-[#0A0F1E] rounded-[22px] border border-slate-800 overflow-hidden shadow-2xl">
            {/* Browser Chrome Header */}
            <div className="px-4 py-3 bg-[#0F172A] border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#EF4444] inline-block" />
                <span className="w-3 h-3 rounded-full bg-[#F59E0B] inline-block" />
                <span className="w-3 h-3 rounded-full bg-[#10B981] inline-block" />
              </div>

              {/* Fake URL Bar */}
              <div className="px-5 py-1 rounded-lg bg-[#0A0F1E] border border-slate-700/80 text-[11px] font-mono text-slate-400 flex items-center gap-1.5 shadow-inner">
                <span className="text-emerald-400 font-bold">🔒</span>
                <span>app.kasva.com/dashboard</span>
              </div>

              {/* Live Preview Badge */}
              <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-[11px] font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Live Preview</span>
              </div>
            </div>

            {/* Dashboard Mockup Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">
              {/* Fake Sidebar (3 Cols) */}
              <div className="hidden md:flex lg:col-span-3 bg-[#0F172A]/70 border-r border-slate-800/80 p-4 flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2.5 px-2 py-3 border-b border-slate-800/60 mb-3">
                    <img
                      src="/logo.png"
                      alt="Kasva"
                      className="w-8 h-8 object-contain rounded-lg drop-shadow-[0_0_8px_rgba(20,184,166,0.3)]"
                    />
                    <div>
                      <span className="font-extrabold text-sm text-white">Kasva</span>
                      <p className="text-[10px] text-emerald-400 font-semibold">by FatherLab</p>
                    </div>
                  </div>

                  <div className="space-y-1">
                    {menuList.map((m) => {
                      const Icon = m.icon;
                      const isActive = activeMenu === m.label;
                      return (
                        <button
                          key={m.label}
                          onClick={() => setActiveMenu(m.label)}
                          className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                            isActive
                              ? 'bg-electric-600 text-white shadow-glow-blue'
                              : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          <span>{m.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Profile Widget */}
                <div className="p-2.5 rounded-xl bg-slate-800/50 border border-slate-700/60 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-electric-500/20 text-electric-300 font-bold flex items-center justify-center text-xs border border-electric-500/40">
                    BS
                  </div>
                  <div className="truncate">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-white truncate">Budi Santoso</span>
                      <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-electric-500/30 text-electric-300">
                        Pro
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400 truncate">budi@example.com</p>
                  </div>
                </div>
              </div>

              {/* Fake Dashboard Body (6 Cols) */}
              <div className="lg:col-span-6 p-4 sm:p-5 space-y-4 bg-[#0A0F1E] border-r border-slate-800/80">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold text-white">Halo, Budi! 👋</h3>
                    <p className="text-[11px] text-slate-400">Jumat, 25 September 2026</p>
                  </div>
                  <span className="text-[10px] text-slate-400 bg-slate-800/80 px-2 py-1 rounded-md border border-slate-700">
                    Bulan Ini (Sep)
                  </span>
                </div>

                {/* 4 Stats Cards */}
                <div className="grid grid-cols-2 gap-2.5">
                  {/* Card 1: Saldo */}
                  <div className="p-3 rounded-xl bg-[#0F172A] border border-slate-800 hover:border-electric-500/40 transition-all hover:-translate-y-0.5">
                    <span className="text-[10px] font-semibold text-slate-400">💰 Saldo Total</span>
                    <h4 className="text-base font-black text-electric-400 mt-0.5">
                      Rp{statsCount.balance.toLocaleString('id-ID')}
                    </h4>
                  </div>
                  {/* Card 2: Pemasukan */}
                  <div className="p-3 rounded-xl bg-[#0F172A] border border-slate-800 hover:border-emerald-500/40 transition-all hover:-translate-y-0.5">
                    <span className="text-[10px] font-semibold text-slate-400">📈 Pemasukan</span>
                    <h4 className="text-base font-black text-emerald-400 mt-0.5">
                      +Rp{statsCount.income.toLocaleString('id-ID')}
                    </h4>
                  </div>
                  {/* Card 3: Pengeluaran */}
                  <div className="p-3 rounded-xl bg-[#0F172A] border border-slate-800 hover:border-coral-500/40 transition-all hover:-translate-y-0.5">
                    <span className="text-[10px] font-semibold text-slate-400">📉 Pengeluaran</span>
                    <h4 className="text-base font-black text-coral-400 mt-0.5">
                      -Rp{statsCount.expense.toLocaleString('id-ID')}
                    </h4>
                  </div>
                  {/* Card 4: Budget Tersisa */}
                  <div className="p-3 rounded-xl bg-[#0F172A] border border-slate-800 hover:border-amber-500/40 transition-all hover:-translate-y-0.5">
                    <span className="text-[10px] font-semibold text-slate-400">🎯 Budget Tersisa</span>
                    <h4 className="text-base font-black text-amber-400 mt-0.5">
                      Rp{statsCount.remaining.toLocaleString('id-ID')}
                    </h4>
                  </div>
                </div>

                {/* Pie Category Breakdown Mini View */}
                <div className="p-3 rounded-xl bg-[#0F172A] border border-slate-800">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-bold text-white">Distribusi Pengeluaran</span>
                    <span className="text-[10px] text-slate-400">4 Kategori Teratas</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    <div className="flex items-center justify-between p-1.5 rounded-lg bg-slate-900/60">
                      <span>🍜 Makanan</span>
                      <strong className="text-amber-400">40%</strong>
                    </div>
                    <div className="flex items-center justify-between p-1.5 rounded-lg bg-slate-900/60">
                      <span>🚗 Transport</span>
                      <strong className="text-electric-400">25%</strong>
                    </div>
                    <div className="flex items-center justify-between p-1.5 rounded-lg bg-slate-900/60">
                      <span>🎮 Hiburan</span>
                      <strong className="text-purple-400">20%</strong>
                    </div>
                    <div className="flex items-center justify-between p-1.5 rounded-lg bg-slate-900/60">
                      <span>🏠 Tagihan</span>
                      <strong className="text-coral-400">15%</strong>
                    </div>
                  </div>
                </div>

                {/* 5 Recent Transactions */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold text-white px-1">
                    <span>5 Transaksi Terakhir</span>
                    <span className="text-[10px] text-slate-400 font-normal">Real-time</span>
                  </div>

                  <div className="space-y-1 text-xs">
                    <div className="flex items-center justify-between p-2 rounded-xl bg-[#0F172A] border border-slate-800/80">
                      <span className="flex items-center gap-2 text-slate-200">
                        <span>🍜</span> Makan siang ayam geprek
                      </span>
                      <div className="text-right">
                        <strong className="text-slate-100 block">-Rp35.000</strong>
                        <span className="text-[9px] text-slate-500">2 jam lalu</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-xl bg-[#0F172A] border border-slate-800/80">
                      <span className="flex items-center gap-2 text-slate-200">
                        <span>🚗</span> Grab ke kantor
                      </span>
                      <div className="text-right">
                        <strong className="text-slate-100 block">-Rp22.000</strong>
                        <span className="text-[9px] text-slate-500">5 jam lalu</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-xl bg-[#0F172A] border border-slate-800/80">
                      <span className="flex items-center gap-2 text-slate-200">
                        <span>☕</span> Kopi Kenangan
                      </span>
                      <div className="text-right">
                        <strong className="text-slate-100 block">-Rp28.000</strong>
                        <span className="text-[9px] text-slate-500">kemarin</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-xl bg-[#0F172A] border border-slate-800/80">
                      <span className="flex items-center gap-2 text-slate-200">
                        <span>💊</span> Vitamin C apotek
                      </span>
                      <div className="text-right">
                        <strong className="text-slate-100 block">-Rp45.000</strong>
                        <span className="text-[9px] text-slate-500">kemarin</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-xl bg-[#0F172A] border border-slate-800/80">
                      <span className="flex items-center gap-2 text-slate-200">
                        <span>🎮</span> Netflix bulanan
                      </span>
                      <div className="text-right">
                        <strong className="text-slate-100 block">-Rp54.000</strong>
                        <span className="text-[9px] text-slate-500">2 hari lalu</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Budget Progress Bars */}
                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between text-xs font-bold text-white px-1">
                    <span>Progress Budget</span>
                    <span className="text-[10px] text-slate-400 font-normal">Pantau limit</span>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span>🍜 Makanan</span>
                        <span className="text-amber-400 font-bold">78% dari Rp600.000</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-amber-500 rounded-full" style={{ width: '78%' }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span>🚗 Transport</span>
                        <span className="text-emerald-400 font-bold">52% dari Rp400.000</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: '52%' }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span>🎮 Hiburan</span>
                        <span className="text-coral-400 font-bold">100% ⚠️ HABIS</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-coral-500 rounded-full" style={{ width: '100%' }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side: Telegram Bot Live Preview (3 Cols) */}
              <div className="lg:col-span-3 bg-[#090D1A] p-4 flex flex-col justify-between border-t lg:border-t-0 border-slate-800">
                <div>
                  {/* Telegram Header */}
                  <div className="flex items-center gap-2.5 pb-3 border-b border-slate-800">
                    <div className="w-8 h-8 rounded-full bg-electric-600 flex items-center justify-center text-white">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-white">Kasva Bot</h5>
                      <span className="text-[10px] text-emerald-400 block">bot terverifikasi</span>
                    </div>
                  </div>

                  {/* Messages Flow */}
                  <div className="space-y-3 mt-4 text-xs font-sans">
                    {/* User message */}
                    <div className="flex justify-end">
                      <div className="bg-electric-600 text-white rounded-2xl rounded-tr-sm px-3.5 py-2 max-w-[90%] shadow-md">
                        kopi 25rb
                      </div>
                    </div>

                    {/* Bot reply */}
                    <div className="flex justify-start">
                      <div className="bg-[#18233D] text-slate-100 rounded-2xl rounded-tl-sm p-3 border border-slate-700/60 max-w-[95%] shadow-md space-y-1.5 text-[11px] leading-relaxed">
                        <p className="text-slate-400 text-[10px]">
                          📅 Jumat, 25 Sep 2026 — 14:15
                        </p>
                        <p className="font-bold text-coral-400">💸 Pengeluaran tercatat!</p>
                        <div className="text-slate-300 font-mono text-[10px] space-y-0.5">
                          <p>├ Nominal : Rp25.000</p>
                          <p>├ Kategori : 🍜 Makanan</p>
                          <p>├ Dompet : 👛 Bank BCA</p>
                          <p>├ Catatan : kopi 25rb</p>
                          <p>└ Saldo : Rp4.225.000</p>
                        </div>
                        <div className="pt-1 border-t border-slate-700/60 text-[10px]">
                          <p className="font-semibold text-white">📊 Budget Makanan bulan ini:</p>
                          <p className="font-mono text-amber-400">[████████░░] 82% — sisa Rp108.000</p>
                          <p className="text-[10px] text-amber-300">⚡ Hati-hati, sudah mencapai &gt;80% budget!</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom CTA to Try Dashboard */}
                <div className="pt-4 border-t border-slate-800/80 mt-4">
                  <Link
                    href="/dashboard"
                    className="w-full py-2.5 rounded-xl bg-electric-600 hover:bg-electric-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-glow-blue transition-all"
                  >
                    <span>Masuk ke Dashboard Asli</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
