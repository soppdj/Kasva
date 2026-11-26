'use client';

import React, { useState, useMemo } from 'react';
import {
  Wallet as WalletIcon,
  Plus,
  ArrowRightLeft,
  Trash2,
  Edit2,
  CheckCircle2,
  CreditCard,
  Building,
  Smartphone,
  Coins,
  X,
  AlertCircle,
} from 'lucide-react';
import { useFinance } from '@/context/FinanceContext';
import { TopNavbar } from '@/components/dashboard/TopNavbar';
import { AddTransactionModal } from '@/components/dashboard/AddTransactionModal';
import { TelegramSimulatorModal } from '@/components/dashboard/TelegramSimulatorModal';
import { PlanUpgradeModal } from '@/components/dashboard/PlanUpgradeModal';

export default function WalletsPage() {
  const {
    wallets,
    totalBalance,
    addWallet,
    updateWallet,
    deleteWallet,
    transferWallet,
    canAddWallet,
  } = useFinance();

  const [showAddModal, setShowAddModal] = useState(false);
  const [showTelegramModal, setShowTelegramModal] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  // New Wallet Modal
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [walletName, setWalletName] = useState('');
  const [walletIcon, setWalletIcon] = useState('🏦');
  const [walletColor, setWalletColor] = useState('#3B82F6');
  const [walletInitialBalance, setWalletInitialBalance] = useState('');
  const [walletError, setWalletError] = useState('');

  // Transfer Modal
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [fromWalletId, setFromWalletId] = useState(wallets[0]?.id || '');
  const [toWalletId, setToWalletId] = useState(wallets[1]?.id || wallets[0]?.id || '');
  const [transferAmountStr, setTransferAmountStr] = useState('');
  const [transferNotes, setTransferNotes] = useState('');
  const [transferError, setTransferError] = useState('');

  const iconsList = ['💵', '🏦', '📱', '👛', '💳', '🪙', '💰', '💎'];
  const colorsList = ['#3B82F6', '#10B981', '#06B6D4', '#8B5CF6', '#EC4899', '#F59E0B', '#64748B'];

  const handleCreateWallet = async (e: React.FormEvent) => {
    e.preventDefault();
    setWalletError('');

    if (!walletName.trim()) {
      setWalletError('Nama dompet wajib diisi.');
      return;
    }

    const initBal = parseInt(walletInitialBalance.replace(/\D/g, ''), 10) || 0;
    const res = await addWallet(walletName.trim(), walletIcon, initBal, walletColor);

    if (!res.success) {
      setWalletError(res.error || 'Gagal menambahkan dompet.');
      return;
    }

    setShowWalletModal(false);
    setWalletName('');
    setWalletInitialBalance('');
  };

  const handleExecuteTransfer = async (e: React.FormEvent) => {
    e.preventDefault();
    setTransferError('');

    const amt = parseInt(transferAmountStr.replace(/\D/g, ''), 10) || 0;
    if (amt <= 0) {
      setTransferError('Nominal transfer harus lebih dari 0.');
      return;
    }

    const res = await transferWallet(fromWalletId, toWalletId, amt, transferNotes || 'Transfer antar dompet');
    if (!res.success) {
      setTransferError(res.error || 'Gagal transfer dana.');
      return;
    }

    setShowTransferModal(false);
    setTransferAmountStr('');
    setTransferNotes('');
  };

  return (
    <div className="min-h-screen bg-[#0A0F1E] pb-12">
      <TopNavbar
        title="Multi Wallet & Rekening"
        subtitle="Kelola rekening bank, e-wallet, dan uang tunai secara terpusat"
        onOpenAddModal={() => setShowAddModal(true)}
        onOpenTelegramSimulator={() => setShowTelegramModal(true)}
        onOpenUpgradeModal={() => setShowUpgradeModal(true)}
      />

      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-6 space-y-6">
        {/* Total Net Worth Banner */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-800 bg-gradient-to-r from-electric-950/40 via-[#0F172A] to-emerald-950/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-bold text-electric-400 uppercase tracking-wider">
              Total Kekayaan Bersih (Net Worth)
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mt-1 tracking-tight">
              Rp{totalBalance.toLocaleString('id-ID')}
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Akumulasi saldo dari {wallets.length} dompet aktif
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setFromWalletId(wallets[0]?.id || '');
                setToWalletId(wallets[1]?.id || wallets[0]?.id || '');
                setShowTransferModal(true);
              }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs transition-colors"
            >
              <ArrowRightLeft className="w-4 h-4 text-electric-400" />
              <span>Transfer Antar Dompet</span>
            </button>

            <button
              onClick={() => setShowWalletModal(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-electric-600 hover:bg-electric-500 text-white font-bold text-xs shadow-glow-blue transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Dompet</span>
            </button>
          </div>
        </div>

        {/* Wallets Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {wallets.map((w) => (
            <div
              key={w.id}
              className="glass-panel rounded-2xl p-5 border border-slate-800 hover:border-slate-700 relative overflow-hidden flex flex-col justify-between group transition-all"
            >
              <div
                className="absolute top-0 right-0 w-32 h-32 rounded-full blur-2xl opacity-10 pointer-events-none"
                style={{ backgroundColor: w.color }}
              />

              <div>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-md border border-white/10"
                      style={{ backgroundColor: `${w.color}25` }}
                    >
                      {w.icon}
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-white flex items-center gap-1.5">
                        {w.name}
                        {w.is_default && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-electric-500/20 text-electric-300 border border-electric-500/40">
                            Utama
                          </span>
                        )}
                      </h4>
                      <p className="text-[11px] text-slate-400">Dompet Kasva</p>
                    </div>
                  </div>

                  <button
                    onClick={async () => {
                      const res = await deleteWallet(w.id);
                      if (!res.success) alert(res.error);
                    }}
                    title="Hapus Dompet"
                    className="p-1.5 rounded-lg text-slate-500 hover:text-coral-400 hover:bg-coral-500/10 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-6">
                  <span className="text-xs text-slate-400 font-medium">Saldo Dompet</span>
                  <h3 className="text-2xl font-black text-white mt-0.5">
                    Rp{w.balance.toLocaleString('id-ID')}
                  </h3>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800/80 mt-5 flex items-center justify-between text-xs">
                <span className="text-slate-400 text-[11px]">Terhubung bot Telegram</span>
                <button
                  onClick={() => {
                    setFromWalletId(w.id);
                    setShowTransferModal(true);
                  }}
                  className="text-electric-400 hover:text-electric-300 font-semibold flex items-center gap-1"
                >
                  <ArrowRightLeft className="w-3.5 h-3.5" />
                  <span>Transfer Dari Sini</span>
                </button>
              </div>
            </div>
          ))}

          {/* Add Wallet Card Placeholder */}
          <button
            onClick={() => setShowWalletModal(true)}
            className="rounded-2xl border-2 border-dashed border-slate-800 hover:border-electric-500/50 p-6 flex flex-col items-center justify-center text-center gap-3 transition-colors group min-h-[200px]"
          >
            <div className="w-12 h-12 rounded-2xl bg-slate-800/60 group-hover:bg-electric-500/20 text-slate-400 group-hover:text-electric-400 flex items-center justify-center transition-colors">
              <Plus className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white group-hover:text-electric-300">
                Tambah Dompet Baru
              </h4>
              <p className="text-xs text-slate-400 mt-1 max-w-[200px]">
                {canAddWallet ? 'BCA, Mandiri, GoPay, OVO, ShopeePay, dll' : 'Batas 3 wallet tercapai (Free)'}
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* Add Wallet Modal */}
      {showWalletModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#0F172A] border border-slate-700 rounded-2xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Tambah Dompet / Rekening</h3>
              <button onClick={() => setShowWalletModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {!canAddWallet && (
              <div className="p-3 rounded-xl bg-coral-500/10 border border-coral-500/30 text-coral-300 text-xs">
                Free plan maksimal 3 dompet. Upgrade ke Pro untuk unlimited wallet!
              </div>
            )}

            {walletError && (
              <div className="p-3 rounded-xl bg-coral-500/10 border border-coral-500/30 text-coral-300 text-xs">
                {walletError}
              </div>
            )}

            <form onSubmit={handleCreateWallet} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Nama Dompet / Bank
                </label>
                <input
                  type="text"
                  value={walletName}
                  onChange={(e) => setWalletName(e.target.value)}
                  placeholder="Contoh: Mandiri, OVO, ShopeePay..."
                  className="w-full bg-[#0A0F1E] border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-electric-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Pilih Ikon Emoji
                </label>
                <div className="flex items-center gap-2">
                  {iconsList.map((ic) => (
                    <button
                      key={ic}
                      type="button"
                      onClick={() => setWalletIcon(ic)}
                      className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg border ${
                        walletIcon === ic
                          ? 'border-electric-500 bg-electric-500/20'
                          : 'border-slate-800 bg-[#0A0F1E] hover:border-slate-700'
                      }`}
                    >
                      {ic}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Pilih Warna Kartu
                </label>
                <div className="flex items-center gap-2">
                  {colorsList.map((cl) => (
                    <button
                      key={cl}
                      type="button"
                      onClick={() => setWalletColor(cl)}
                      className={`w-7 h-7 rounded-full border-2 ${
                        walletColor === cl ? 'border-white scale-110' : 'border-transparent'
                      }`}
                      style={{ backgroundColor: cl }}
                    />
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Saldo Awal (Rp)
                </label>
                <input
                  type="text"
                  value={walletInitialBalance}
                  onChange={(e) => {
                    const v = e.target.value.replace(/\D/g, '');
                    setWalletInitialBalance(v ? parseInt(v, 10).toLocaleString('id-ID') : '');
                  }}
                  placeholder="0"
                  className="w-full bg-[#0A0F1E] border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-bold text-white focus:outline-none focus:border-electric-500"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={!canAddWallet}
                  className="w-full py-2.5 rounded-xl bg-electric-600 hover:bg-electric-500 disabled:opacity-50 text-white font-bold text-xs shadow-glow-blue transition-all"
                >
                  Simpan Dompet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Transfer Between Wallets Modal */}
      {showTransferModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#0F172A] border border-slate-700 rounded-2xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Transfer Antar Dompet</h3>
              <button onClick={() => setShowTransferModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {transferError && (
              <div className="p-3 rounded-xl bg-coral-500/10 border border-coral-500/30 text-coral-300 text-xs">
                {transferError}
              </div>
            )}

            <form onSubmit={handleExecuteTransfer} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Dari Dompet
                  </label>
                  <select
                    value={fromWalletId}
                    onChange={(e) => setFromWalletId(e.target.value)}
                    className="w-full bg-[#0A0F1E] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                  >
                    {wallets.map((w) => (
                      <option key={w.id} value={w.id}>
                        {w.icon} {w.name} (Rp{w.balance.toLocaleString('id-ID')})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Ke Dompet
                  </label>
                  <select
                    value={toWalletId}
                    onChange={(e) => setToWalletId(e.target.value)}
                    className="w-full bg-[#0A0F1E] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                  >
                    {wallets.map((w) => (
                      <option key={w.id} value={w.id}>
                        {w.icon} {w.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Nominal Transfer (Rp)
                </label>
                <input
                  type="text"
                  value={transferAmountStr}
                  onChange={(e) => {
                    const v = e.target.value.replace(/\D/g, '');
                    setTransferAmountStr(v ? parseInt(v, 10).toLocaleString('id-ID') : '');
                  }}
                  placeholder="0"
                  className="w-full bg-[#0A0F1E] border border-slate-700 rounded-xl px-3.5 py-2.5 text-base font-bold text-white focus:outline-none focus:border-electric-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Catatan Transfer
                </label>
                <input
                  type="text"
                  value={transferNotes}
                  onChange={(e) => setTransferNotes(e.target.value)}
                  placeholder="Contoh: Top-up saldo GoPay dari BCA"
                  className="w-full bg-[#0A0F1E] border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-electric-500"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-electric-600 hover:bg-electric-500 text-white font-bold text-xs shadow-glow-blue transition-all"
                >
                  Eksekusi Transfer Sekarang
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
