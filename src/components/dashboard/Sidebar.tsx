'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Receipt,
  PieChart,
  FileBarChart2,
  Wallet as WalletIcon,
  Settings,
  LogOut,
  Sparkles,
  Crown,
  ChevronRight,
  Menu,
  X,
  Send,
  Zap,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { SubscriptionPlan } from '@/lib/types';

interface SidebarProps {
  onOpenTelegramSimulator?: () => void;
  onOpenUpgradeModal?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onOpenTelegramSimulator, onOpenUpgradeModal }) => {
  const pathname = usePathname();
  const router = useRouter();
  const { profile, logout, switchPlan } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showPlanMenu, setShowPlanMenu] = useState(false);

  const plan = profile?.plan || 'free';

  const navItems = [
    { label: 'Beranda', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Transaksi', href: '/dashboard/transactions', icon: Receipt },
    { label: 'Budget', href: '/dashboard/budget', icon: PieChart },
    { label: 'Laporan', href: '/dashboard/reports', icon: FileBarChart2 },
    { label: 'Dompet / Wallet', href: '/dashboard/wallets', icon: WalletIcon },
    { label: 'Pengaturan', href: '/dashboard/settings', icon: Settings },
  ];

  const handleLogout = async () => {
    await logout();
    router.push('/auth/login');
  };

  const getPlanBadge = (p: SubscriptionPlan) => {
    switch (p) {
      case 'lifetime':
        return { label: 'Lifetime VIP', color: 'bg-purple-500/20 text-purple-300 border-purple-500/40' };
      case 'pro':
        return { label: 'Pro Member', color: 'bg-electric-500/20 text-electric-300 border-electric-500/40' };
      default:
        return { label: 'Free Plan', color: 'bg-slate-700/50 text-slate-300 border-slate-600' };
    }
  };

  const planBadge = getPlanBadge(plan);

  return (
    <>
      {/* Mobile Menu Trigger Bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-[#0A0F1E]/90 backdrop-blur-md border-b border-white/10 z-40 px-4 flex items-center justify-between">
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <img
            src="/logo.png"
            alt="Kasva"
            className="w-8 h-8 object-contain rounded-lg drop-shadow-[0_0_8px_rgba(20,184,166,0.3)]"
          />
          <div>
            <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              Kasva
            </span>
            <span className="block text-[9px] text-emerald-400 font-semibold tracking-wider">by FatherLab</span>
          </div>
        </Link>
        <div className="flex items-center gap-2">
          {onOpenTelegramSimulator && (
            <button
              onClick={onOpenTelegramSimulator}
              className="p-2 rounded-lg bg-electric-500/20 text-electric-400 border border-electric-500/30 text-xs font-semibold flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Bot Test</span>
            </button>
          )}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-lg bg-slate-800 text-slate-200 border border-slate-700"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Backdrop for Mobile */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/70 backdrop-blur-sm z-40 transition-opacity"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-[#0F172A] border-r border-slate-800 flex flex-col justify-between transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Top Header & Branding */}
        <div>
          <div className="p-6 border-b border-slate-800/80 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 group">
              <img
                src="/logo.png"
                alt="Kasva"
                className="w-10 h-10 object-contain rounded-xl drop-shadow-[0_0_12px_rgba(20,184,166,0.3)] group-hover:scale-105 transition-transform"
              />
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-xl tracking-tight text-white">
                    Kasva
                  </span>
                </div>
                <p className="text-[11px] text-emerald-400 font-semibold tracking-wider">by FatherLab</p>
              </div>
            </Link>
          </div>

          {/* Navigation Menu */}
          <nav className="p-4 space-y-1.5">
            <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Menu Utama
            </div>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all duration-150 ${
                    isActive
                      ? 'bg-electric-600 text-white shadow-glow-blue font-semibold'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span className="flex-1">{item.label}</span>
                  {isActive && <ChevronRight className="w-3.5 h-3.5 text-white/70" />}
                </Link>
              );
            })}
          </nav>

          {/* Telegram Bot Live Interactive Simulator Button */}
          <div className="px-4 mt-2">
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenTelegramSimulator?.();
              }}
              className="w-full flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-electric-950/60 via-slate-900 to-emerald-950/60 border border-electric-500/30 hover:border-electric-400 transition-all text-left group"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-electric-500/20 border border-electric-500/30 flex items-center justify-center text-electric-400 group-hover:bg-electric-500 group-hover:text-white transition-colors">
                  <Send className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white flex items-center gap-1.5">
                    Telegram Simulator
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  </div>
                  <p className="text-[10px] text-slate-400">Uji chat natural bot & AI</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
            </button>
          </div>
        </div>

        {/* Bottom User Profile & Plan Switcher */}
        <div className="p-4 border-t border-slate-800/80 bg-[#0A0F1E]/50">
          {/* Plan Badge & Switcher */}
          <div className="relative mb-3">
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/60">
              <div className="flex items-center gap-2">
                <Crown className={`w-4 h-4 ${plan === 'free' ? 'text-slate-400' : 'text-amber-400'}`} />
                <div>
                  <span className={`inline-block px-2 py-0.5 rounded-md text-[11px] font-bold border ${planBadge.color}`}>
                    {planBadge.label}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setShowPlanMenu(!showPlanMenu)}
                className="text-[11px] font-semibold text-electric-400 hover:text-electric-300 underline"
                title="Ganti plan untuk menguji pembatasan Free vs Pro"
              >
                Ubah Plan
              </button>
            </div>

            {/* Plan switcher popup for tester */}
            {showPlanMenu && (
              <div className="absolute bottom-full left-0 right-0 mb-2 p-2 rounded-xl bg-slate-900 border border-slate-700 shadow-2xl z-50 text-xs space-y-1">
                <div className="px-2 py-1 text-[10px] uppercase font-bold text-slate-400">
                  Simulasi Level Langganan:
                </div>
                <button
                  onClick={() => { switchPlan('free'); setShowPlanMenu(false); }}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg flex items-center justify-between ${
                    plan === 'free' ? 'bg-slate-800 text-white font-bold' : 'text-slate-300 hover:bg-slate-800/50'
                  }`}
                >
                  <span>Free Plan (Batas 50 tx, 3 wallet)</span>
                  {plan === 'free' && '✓'}
                </button>
                <button
                  onClick={() => { switchPlan('pro'); setShowPlanMenu(false); }}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg flex items-center justify-between ${
                    plan === 'pro' ? 'bg-electric-600/30 text-electric-300 font-bold' : 'text-slate-300 hover:bg-slate-800/50'
                  }`}
                >
                  <span>Pro Plan (Rp29k/bln)</span>
                  {plan === 'pro' && '✓'}
                </button>
                <button
                  onClick={() => { switchPlan('lifetime'); setShowPlanMenu(false); }}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg flex items-center justify-between ${
                    plan === 'lifetime' ? 'bg-purple-600/30 text-purple-300 font-bold' : 'text-slate-300 hover:bg-slate-800/50'
                  }`}
                >
                  <span>Lifetime VIP (Rp299k)</span>
                  {plan === 'lifetime' && '✓'}
                </button>
              </div>
            )}
          </div>

          {/* User info & Logout */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={profile?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=128&q=80'}
                alt={profile?.full_name || 'User'}
                className="w-9 h-9 rounded-full object-cover border border-slate-700 shrink-0"
              />
              <div className="truncate">
                <p className="text-xs font-semibold text-white truncate">
                  {profile?.full_name || 'Budi Santoso'}
                </p>
                <p className="text-[11px] text-slate-400 truncate">
                  {profile?.email || 'budi@example.com'}
                </p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              title="Keluar"
              className="p-1.5 rounded-lg text-slate-400 hover:text-coral-400 hover:bg-coral-500/10 transition-colors shrink-0"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
