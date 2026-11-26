'use client';

import React, { useState } from 'react';
import {
  X,
  Plus,
  ArrowRightLeft,
  ArrowDownLeft,
  ArrowUpRight,
  Upload,
  Calendar,
  Wallet as WalletIcon,
  Tag,
  AlertCircle,
  FileText,
} from 'lucide-react';
import { useFinance } from '@/context/FinanceContext';
import { TransactionType } from '@/lib/types';

interface AddTransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddTransactionModal: React.FC<AddTransactionModalProps> = ({
  isOpen,
  onClose,
}) => {
  const {
    wallets,
    categories,
    addTransaction,
    transferWallet,
    canAddTransaction,
  } = useFinance();

  const [type, setType] = useState<TransactionType>('expense');
  const [amountStr, setAmountStr] = useState('');
  const [walletId, setWalletId] = useState(wallets[0]?.id || '');
  const [toWalletId, setToWalletId] = useState(wallets[1]?.id || wallets[0]?.id || '');
  const [categoryId, setCategoryId] = useState(categories[0]?.id || '');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receiptName, setReceiptName] = useState('');

  if (!isOpen) return null;

  const rawAmount = parseInt(amountStr.replace(/\D/g, ''), 10) || 0;

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '');
    setAmountStr(val ? parseInt(val, 10).toLocaleString('id-ID') : '');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (rawAmount <= 0) {
      setErrorMsg('Nominal transaksi harus lebih dari 0.');
      return;
    }

    if (!walletId) {
      setErrorMsg('Pilih dompet yang digunakan.');
      return;
    }

    setIsSubmitting(true);

    try {
      if (type === 'transfer') {
        if (walletId === toWalletId) {
          setErrorMsg('Dompet asal dan tujuan tidak boleh sama.');
          setIsSubmitting(false);
          return;
        }
        const res = await transferWallet(walletId, toWalletId, rawAmount, notes || 'Transfer antar dompet');
        if (!res.success) {
          setErrorMsg(res.error || 'Gagal melakukan transfer.');
          setIsSubmitting(false);
          return;
        }
      } else {
        const res = await addTransaction({
          type,
          amount: rawAmount,
          wallet_id: walletId,
          category_id: categoryId,
          date,
          notes: notes || (type === 'income' ? 'Pemasukan' : 'Pengeluaran'),
          source: 'web',
          receipt_url: receiptName ? 'https://example.com/receipt-mock.jpg' : undefined,
        });

        if (!res.success) {
          setErrorMsg(res.error || 'Gagal menyimpan transaksi.');
          setIsSubmitting(false);
          return;
        }
      }

      onClose();
      // Reset form
      setAmountStr('');
      setNotes('');
      setReceiptName('');
    } catch (err: any) {
      setErrorMsg(err.message || 'Terjadi kesalahan sistem.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredCategories = categories.filter((c) => {
    if (type === 'expense') return c.type === 'expense' || c.type === 'both';
    if (type === 'income') return c.type === 'income' || c.type === 'both';
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-[#0F172A] border border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-[#131D36] border-b border-slate-700/80 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-electric-500/20 text-electric-400 flex items-center justify-center font-bold">
              <Plus className="w-4 h-4" />
            </div>
            <h2 className="text-base font-bold text-white">Catat Transaksi Baru</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
          {!canAddTransaction && (
            <div className="p-3 rounded-xl bg-coral-500/10 border border-coral-500/30 flex items-start gap-2.5 text-coral-300 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                Kamu telah mencapai kuota 50 transaksi bulan ini untuk Free Plan. Silakan upgrade ke Pro untuk transaksi unlimited.
              </span>
            </div>
          )}

          {errorMsg && (
            <div className="p-3 rounded-xl bg-coral-500/10 border border-coral-500/30 flex items-center gap-2 text-coral-300 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Type Selector Tabs */}
          <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#0A0F1E] rounded-xl border border-slate-800">
            <button
              type="button"
              onClick={() => { setType('expense'); }}
              className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                type === 'expense'
                  ? 'bg-coral-500/20 text-coral-400 border border-coral-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <ArrowDownLeft className="w-3.5 h-3.5" />
              <span>Pengeluaran</span>
            </button>
            <button
              type="button"
              onClick={() => { setType('income'); }}
              className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                type === 'income'
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span>Pemasukan</span>
            </button>
            <button
              type="button"
              onClick={() => { setType('transfer'); }}
              className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                type === 'transfer'
                  ? 'bg-electric-500/20 text-electric-400 border border-electric-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <ArrowRightLeft className="w-3.5 h-3.5" />
              <span>Transfer</span>
            </button>
          </div>

          {/* Nominal Input */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Nominal (Rp)
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400">
                Rp
              </span>
              <input
                type="text"
                value={amountStr}
                onChange={handleAmountChange}
                placeholder="0"
                className="w-full bg-[#0A0F1E] border border-slate-700 rounded-xl pl-11 pr-4 py-2.5 text-lg font-bold text-white focus:outline-none focus:border-electric-500 transition-colors"
                required
              />
            </div>
          </div>

          {/* Wallet Selector */}
          {type === 'transfer' ? (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Dari Dompet
                </label>
                <select
                  value={walletId}
                  onChange={(e) => setWalletId(e.target.value)}
                  className="w-full bg-[#0A0F1E] border border-slate-700 rounded-xl px-3 py-2.5 text-xs font-medium text-white focus:outline-none focus:border-electric-500"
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
                  className="w-full bg-[#0A0F1E] border border-slate-700 rounded-xl px-3 py-2.5 text-xs font-medium text-white focus:outline-none focus:border-electric-500"
                >
                  {wallets.map((w) => (
                    <option key={w.id} value={w.id}>
                      {w.icon} {w.name} (Rp{w.balance.toLocaleString('id-ID')})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Pilih Dompet
                </label>
                <select
                  value={walletId}
                  onChange={(e) => setWalletId(e.target.value)}
                  className="w-full bg-[#0A0F1E] border border-slate-700 rounded-xl px-3 py-2.5 text-xs font-medium text-white focus:outline-none focus:border-electric-500"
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
                  Kategori
                </label>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="w-full bg-[#0A0F1E] border border-slate-700 rounded-xl px-3 py-2.5 text-xs font-medium text-white focus:outline-none focus:border-electric-500"
                >
                  {filteredCategories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.emoji} {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* Date Picker */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Tanggal Transaksi
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-[#0A0F1E] border border-slate-700 rounded-xl px-3.5 py-2 text-xs font-medium text-white focus:outline-none focus:border-electric-500"
              required
            />
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Catatan / Keterangan
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Contoh: Makan siang bareng tim, Bensin motor, dll..."
              className="w-full bg-[#0A0F1E] border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-electric-500"
            />
          </div>

          {/* Receipt Attachment Mockup */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Lampiran Foto Struk (Opsional)
            </label>
            <div className="relative border border-dashed border-slate-700 hover:border-electric-500/50 rounded-xl p-3 bg-[#0A0F1E]/50 flex items-center justify-between text-xs transition-colors">
              <div className="flex items-center gap-2 text-slate-400">
                <Upload className="w-4 h-4 text-electric-400" />
                <span className="truncate max-w-[200px]">
                  {receiptName || 'Unggah struk belanja (JPG, PNG)'}
                </span>
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) setReceiptName(file.name);
                }}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
              <span className="px-2 py-1 rounded bg-slate-800 text-[10px] text-slate-300 font-semibold">
                Browse
              </span>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting || !canAddTransaction}
              className="w-full py-2.5 rounded-xl bg-electric-600 hover:bg-electric-500 disabled:opacity-50 text-white font-bold text-sm shadow-glow-blue transition-all"
            >
              {isSubmitting ? 'Menyimpan...' : 'Simpan Transaksi'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
