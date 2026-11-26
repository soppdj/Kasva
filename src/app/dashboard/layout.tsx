'use client';

import React, { useState } from 'react';
import { Sidebar } from '@/components/dashboard/Sidebar';
import { TelegramSimulatorModal } from '@/components/dashboard/TelegramSimulatorModal';
import { AddTransactionModal } from '@/components/dashboard/AddTransactionModal';
import { PlanUpgradeModal } from '@/components/dashboard/PlanUpgradeModal';
import { Send, Plus, Sparkles } from 'lucide-react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showTelegramModal, setShowTelegramModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  return (
    <div className="min-h-screen bg-[#0A0F1E] text-slate-100 flex">
      {/* Sidebar */}
      <Sidebar
        onOpenTelegramSimulator={() => setShowTelegramModal(true)}
        onOpenUpgradeModal={() => setShowUpgradeModal(true)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64 pt-16 lg:pt-0 pb-16 lg:pb-0">
        <main className="flex-1">
          {children}
        </main>
      </div>

      {/* Floating Fast Action Widgets for Testers & Users */}
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-3">
        <button
          onClick={() => setShowTelegramModal(true)}
          className="group relative flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-gradient-to-r from-electric-600 to-emerald-600 text-white font-bold text-xs shadow-glow-blue hover:shadow-glow-emerald transition-all hover:scale-105 active:scale-95"
          title="Buka Telegram Bot Simulator"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
          </span>
          <Send className="w-4 h-4 text-white" />
          <span className="hidden sm:inline">Tes Telegram Bot</span>
          <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-black bg-white/20 text-white">
            AI
          </span>
        </button>
      </div>

      {/* Global Modals */}
      <TelegramSimulatorModal
        isOpen={showTelegramModal}
        onClose={() => setShowTelegramModal(false)}
      />

      <AddTransactionModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
      />

      <PlanUpgradeModal
        isOpen={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
      />
    </div>
  );
}
