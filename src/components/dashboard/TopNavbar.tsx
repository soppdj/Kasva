'use client';

import React from 'react';
import { Plus, Send, Sparkles, CheckCircle2, AlertCircle, ArrowUpRight } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

interface TopNavbarProps {
  title: string;
  subtitle?: string;
  onOpenAddModal: () => void;
  onOpenTelegramSimulator: () => void;
  onOpenUpgradeModal?: () => void;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({
  title,
  subtitle,
  onOpenAddModal,
  onOpenTelegramSimulator,
  onOpenUpgradeModal,
}) => {
  const { profile } = useAuth();
  const isConnected = profile?.telegram_connected;
  const plan = profile?.plan || 'free';

  return (
    <header className="hidden lg:flex items-center justify-between px-8 py-5 border-b border-slate-800/80 bg-[#0A0F1E]/80 backdrop-blur-md sticky top-0 z-30">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
          {title}
        </h1>
        {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-3">
        {/* Telegram Bot Status Badge */}
        <div
          className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border ${
            isConnected
              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
              : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
          }`}
        >
          <span className={`w-2 h-2 rounded-full ${isConnected ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
          <span>{isConnected ? `@${profile?.telegram_bot_username || 'kasva_bot'} (Aktif)` : 'Telegram Belum Konek'}</span>
        </div>

        {/* Telegram Bot Simulator Trigger */}
        <button
          onClick={onOpenTelegramSimulator}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all hover:border-electric-500/50"
        >
          <Send className="w-3.5 h-3.5 text-electric-400" />
          <span>Simulasi Chat Bot</span>
        </button>

        {/* Upgrade Banner Button if on free plan */}
        {plan === 'free' && (
          <button
            onClick={onOpenUpgradeModal}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/40 text-amber-300 hover:brightness-110 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Upgrade Pro</span>
            <ArrowUpRight className="w-3 h-3 text-amber-400" />
          </button>
        )}

        {/* Add Transaction Button */}
        <button
          onClick={onOpenAddModal}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-electric-600 hover:bg-electric-500 text-white shadow-glow-blue transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Catat Transaksi</span>
        </button>
      </div>
    </header>
  );
};
