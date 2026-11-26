'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, X, Sparkles, Zap, Crown, ShieldCheck, ArrowRight } from 'lucide-react';

export const PricingSection: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const proPrice = billingCycle === 'monthly' ? 'Rp29.000' : 'Rp23.200';
  const proPeriod = billingCycle === 'monthly' ? '/bulan' : '/bulan (Rp278k/thn)';

  return (
    <section id="harga" className="py-24 relative overflow-hidden bg-[#0A0F1E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-electric-500/10 border border-electric-500/30 text-electric-400 text-xs font-bold uppercase tracking-wider mb-3">
            <span>Paket & Harga Transparan</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Mulai gratis. Upgrade kalau sudah ketagihan.
          </h2>
          <p className="text-base text-slate-400 mt-3">
            Pilih paket yang paling pas untuk mengatur cash flow pribadimu tanpa biaya tersembunyi.
          </p>

          {/* Billing Toggle (Hemat 20% untuk tahunan) */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-electric-600 text-white shadow-glow-blue'
                  : 'text-slate-400 hover:text-white bg-slate-900 border border-slate-800'
              }`}
            >
              Bayar Bulanan
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                billingCycle === 'yearly'
                  ? 'bg-electric-600 text-white shadow-glow-blue'
                  : 'text-slate-400 hover:text-white bg-slate-900 border border-slate-800'
              }`}
            >
              <span>Bayar Tahunan</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                Hemat 20%
              </span>
            </button>
          </div>
        </div>

        {/* 3 Pricing Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {/* FREE PLAN */}
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 flex flex-col justify-between hover:border-slate-700 transition-all">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Free
                </span>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                  Gratis Selamanya
                </span>
              </div>
              <h3 className="text-3xl font-black text-white">Rp0</h3>
              <p className="text-xs text-slate-400 mt-2 mb-6">
                Untuk kamu yang baru mulai belajar disiplin mencatat pengeluaran.
              </p>

              <div className="space-y-3 text-xs text-slate-300 border-t border-slate-800/80 pt-6">
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Dashboard web app lengkap</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Telegram Bot basic (catat transaksi & commands)</span>
                </div>
                <div className="flex items-center gap-2.5 text-slate-400">
                  <span className="w-4 h-4 text-center font-bold shrink-0">•</span>
                  <span>Maksimal 50 transaksi / bulan</span>
                </div>
                <div className="flex items-center gap-2.5 text-slate-400">
                  <span className="w-4 h-4 text-center font-bold shrink-0">•</span>
                  <span>Maksimal 3 wallet / dompet</span>
                </div>
                <div className="flex items-center gap-2.5 text-slate-400">
                  <span className="w-4 h-4 text-center font-bold shrink-0">•</span>
                  <span>Maksimal 5 budget kategori</span>
                </div>
                <div className="flex items-center gap-2.5 text-slate-500 line-through">
                  <X className="w-4 h-4 text-slate-600 shrink-0" />
                  <span>Tanpa AI Financial Advisor</span>
                </div>
                <div className="flex items-center gap-2.5 text-slate-400">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Export Excel saja (.xlsx)</span>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <Link
                href="/auth/register"
                className="w-full py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center border border-slate-700 transition-colors"
              >
                Mulai Gratis Sekarang
              </Link>
            </div>
          </div>

          {/* PRO PLAN (HIGHLIGHTED) */}
          <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-b from-electric-950/70 via-[#0F172A] to-[#0A0F1E] border-2 border-electric-500 shadow-glow-blue relative flex flex-col justify-between">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-electric-500 to-emerald-500 text-white font-extrabold text-[11px] uppercase tracking-wider shadow-lg flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Rekomendasi Utama</span>
            </div>

            <div>
              <div className="flex items-center justify-between mb-4 mt-2">
                <span className="text-xs font-bold uppercase tracking-wider text-electric-400 flex items-center gap-1">
                  <Zap className="w-4 h-4 text-electric-400" />
                  Pro
                </span>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-electric-500/20 text-electric-300 border border-electric-500/40">
                  Paling Hemat
                </span>
              </div>
              <div className="flex items-baseline gap-1.5">
                <h3 className="text-4xl font-black text-white">{proPrice}</h3>
                <span className="text-xs text-slate-400">{proPeriod}</span>
              </div>
              <p className="text-xs text-slate-300 mt-2 mb-6">
                Untuk karyawan dan profesional yang ingin punya financial advisor pribadi di saku.
              </p>

              <div className="space-y-3 text-xs text-slate-200 border-t border-slate-800/80 pt-6">
                <div className="flex items-center gap-2.5 font-bold text-white">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Semua fitur Free</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Unlimited transaksi & riwayat</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Unlimited wallet & kategori kustom</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-purple-400 shrink-0" />
                  <span className="text-purple-300 font-bold">AI Financial Advisor aktif otomatis</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Reminder Telegram custom (jam & frekuensi)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Export Excel dan PDF formatted rapi</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Laporan bulanan detail & analitik</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Prioritas support cepat</span>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <Link
                href="/auth/register"
                className="w-full py-3.5 rounded-2xl bg-electric-600 hover:bg-electric-500 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-glow-blue transition-all active:scale-95"
              >
                <span>Coba Pro Gratis 14 Hari</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* LIFETIME PLAN */}
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-purple-500/30 bg-gradient-to-b from-purple-950/20 to-[#0A0F1E] flex flex-col justify-between hover:border-purple-500/50 transition-all">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-purple-400 flex items-center gap-1">
                  <Crown className="w-4 h-4 text-amber-400" />
                  Lifetime VIP
                </span>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40">
                  Bayar Sekali
                </span>
              </div>
              <div className="flex items-baseline gap-1.5">
                <h3 className="text-4xl font-black text-white">Rp299.000</h3>
                <span className="text-xs text-slate-400">sekali seumur hidup</span>
              </div>
              <p className="text-xs text-slate-300 mt-2 mb-6">
                Investasi sekali, gunakan Kasva selamanya tanpa tagihan bulanan atau perpanjangan.
              </p>

              <div className="space-y-3 text-xs text-slate-200 border-t border-slate-800/80 pt-6">
                <div className="flex items-center gap-2.5 font-bold text-white">
                  <Crown className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Semua fitur Pro selamanya</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Tidak perlu bayar bulanan lagi</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Early access setiap fitur & bot baru</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Garansi kepuasan & support prioritas VIP</span>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <Link
                href="/auth/register"
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs flex items-center justify-center transition-all shadow-md"
              >
                Ambil Akses Lifetime
              </Link>
            </div>
          </div>
        </div>

        {/* Note */}
        <div className="mt-8 text-center text-xs text-slate-400">
          * Payment gateway akan segera hadir — daftar sekarang dan dapatkan akses gratis lebih lama.
        </div>
      </div>
    </section>
  );
};
