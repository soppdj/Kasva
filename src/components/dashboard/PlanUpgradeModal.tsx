'use client';

import React from 'react';
import { X, Check, Zap, Crown, Sparkles, ShieldCheck } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { SubscriptionPlan } from '@/lib/types';

interface PlanUpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PlanUpgradeModal: React.FC<PlanUpgradeModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { profile, switchPlan } = useAuth();
  if (!isOpen) return null;

  const currentPlan = profile?.plan || 'free';

  const handleSelectPlan = (plan: SubscriptionPlan) => {
    switchPlan(plan);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-4xl bg-[#0F172A] border border-slate-700 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="px-6 py-5 bg-[#131D36] border-b border-slate-700/80 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <h2 className="text-lg font-bold text-white">Pilih Paket Langganan Kasva</h2>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Tingkatkan kendali keuanganmu tanpa batasan. Ganti paket kapan saja.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Pricing Cards */}
        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* FREE PLAN */}
          <div
            className={`rounded-2xl p-5 border flex flex-col justify-between ${
              currentPlan === 'free'
                ? 'bg-slate-900 border-electric-500/50 shadow-md ring-1 ring-electric-500/30'
                : 'bg-[#0A0F1E] border-slate-800'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Free
                </span>
                {currentPlan === 'free' && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                    Aktif Saat Ini
                  </span>
                )}
              </div>
              <h3 className="text-2xl font-black text-white">Gratis</h3>
              <p className="text-xs text-slate-400 mt-1 mb-4">
                Cocok untuk mencoba dan mencatat kebutuhan sehari-hari.
              </p>

              <div className="space-y-2.5 text-xs text-slate-300 border-t border-slate-800 pt-4">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Dashboard web app lengkap</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Telegram Bot basic & commands</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <span className="w-4 h-4 text-center font-bold shrink-0">•</span>
                  <span>Maksimal 50 transaksi / bulan</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <span className="w-4 h-4 text-center font-bold shrink-0">•</span>
                  <span>Maksimal 3 dompet / wallet</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <span className="w-4 h-4 text-center font-bold shrink-0">•</span>
                  <span>Maksimal 5 budget kategori</span>
                </div>
                <div className="flex items-center gap-2 text-slate-500 line-through">
                  <X className="w-4 h-4 text-slate-600 shrink-0" />
                  <span>AI Financial Advisor</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Export Excel saja (.xlsx)</span>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <button
                onClick={() => handleSelectPlan('free')}
                disabled={currentPlan === 'free'}
                className="w-full py-2.5 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-slate-200 font-semibold text-xs transition-colors disabled:opacity-40"
              >
                {currentPlan === 'free' ? 'Paket Aktif' : 'Pilih Free'}
              </button>
            </div>
          </div>

          {/* PRO PLAN */}
          <div
            className={`rounded-2xl p-5 border relative flex flex-col justify-between ${
              currentPlan === 'pro'
                ? 'bg-gradient-to-b from-electric-950/60 to-[#0F172A] border-electric-500 shadow-glow-blue ring-1 ring-electric-500'
                : 'bg-gradient-to-b from-electric-950/30 to-[#0A0F1E] border-electric-500/40'
            }`}
          >
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-gradient-to-r from-electric-500 to-emerald-500 text-white font-extrabold text-[10px] uppercase tracking-wider shadow-md">
              Paling Populer
            </div>

            <div>
              <div className="flex items-center justify-between mb-3 mt-1">
                <span className="text-xs font-bold uppercase tracking-wider text-electric-400 flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-electric-400" />
                  Pro
                </span>
                {currentPlan === 'pro' && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-electric-500/20 text-electric-300 border border-electric-500/40">
                    Aktif Saat Ini
                  </span>
                )}
              </div>
              <div className="flex items-baseline gap-1">
                <h3 className="text-2xl font-black text-white">Rp29.000</h3>
                <span className="text-xs text-slate-400">/bulan</span>
              </div>
              <p className="text-xs text-slate-300 mt-1 mb-4">
                Untuk kamu yang ingin keuangan terkontrol penuh dengan bantuan AI.
              </p>

              <div className="space-y-2.5 text-xs text-slate-200 border-t border-slate-800 pt-4">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="font-semibold text-white">Semua fitur Free</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Unlimited transaksi & riwayat</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Unlimited wallet & kategori custom</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-400 shrink-0" />
                  <span className="text-purple-300 font-semibold">AI Financial Advisor aktif</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Reminder Telegram custom jam & frekuensi</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Export Excel & PDF formatted</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Laporan bulanan detail & analitik</span>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <button
                onClick={() => handleSelectPlan('pro')}
                disabled={currentPlan === 'pro'}
                className="w-full py-2.5 rounded-xl bg-electric-600 hover:bg-electric-500 text-white font-bold text-xs shadow-glow-blue transition-all disabled:opacity-40"
              >
                {currentPlan === 'pro' ? 'Paket Aktif' : 'Pilih Pro (Rp29.000/bln)'}
              </button>
            </div>
          </div>

          {/* LIFETIME PLAN */}
          <div
            className={`rounded-2xl p-5 border flex flex-col justify-between ${
              currentPlan === 'lifetime'
                ? 'bg-gradient-to-b from-purple-950/60 to-[#0F172A] border-purple-500 shadow-xl ring-1 ring-purple-500'
                : 'bg-gradient-to-b from-purple-950/20 to-[#0A0F1E] border-purple-500/30'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-purple-400 flex items-center gap-1">
                  <Crown className="w-3.5 h-3.5 text-amber-400" />
                  Lifetime
                </span>
                {currentPlan === 'lifetime' && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40">
                    Aktif Saat Ini
                  </span>
                )}
              </div>
              <div className="flex items-baseline gap-1">
                <h3 className="text-2xl font-black text-white">Rp299.000</h3>
                <span className="text-xs text-slate-400">sekali bayar</span>
              </div>
              <p className="text-xs text-slate-300 mt-1 mb-4">
                Bayar satu kali, nikmati fitur Pro selamanya tanpa tagihan bulanan.
              </p>

              <div className="space-y-2.5 text-xs text-slate-200 border-t border-slate-800 pt-4">
                <div className="flex items-center gap-2">
                  <Crown className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="font-semibold text-white">Semua fitur Pro selamanya</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Tidak perlu bayar bulanan lagi</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Early access setiap fitur baru</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Garansi kepuasan 30 hari</span>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <button
                onClick={() => handleSelectPlan('lifetime')}
                disabled={currentPlan === 'lifetime'}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs shadow-md transition-all disabled:opacity-40"
              >
                {currentPlan === 'lifetime' ? 'Paket Aktif' : 'Pilih Lifetime (Rp299.000)'}
              </button>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="px-6 py-3 bg-[#0A0F1E] border-t border-slate-800 text-center text-[11px] text-slate-400">
          Payment gateway akan segera hadir — klik paket untuk langsung beralih level akses pada demo ini.
        </div>
      </div>
    </div>
  );
};
