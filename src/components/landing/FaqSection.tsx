'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Apakah bot Telegram-nya bisa digunakan gratis?',
      a: 'Ya, 100% gratis! Paket Free Kasva memberikan akses penuh ke Telegram Bot untuk mencatat pemasukan dan pengeluaran secara natural dengan kuota hingga 50 transaksi per bulan tanpa perlu kartu kredit.',
    },
    {
      q: 'Bagaimana cara menghubungkan bot Telegram?',
      a: 'Sangat mudah dan hanya memakan waktu 2 menit: Buka Telegram → cari @BotFather → ketik /newbot → beri nama bot kamu → salin token yang diberikan → lalu tempelkan ke tab Pengaturan Telegram di dashboard Kasva.',
    },
    {
      q: 'Apakah data keuangan saya aman?',
      a: 'Sangat aman. Kasva menggunakan database Supabase dengan enkripsi standar enterprise dan Row Level Security (RLS). Kami tidak pernah membagikan data keuangan pribadimu kepada pihak ketiga.',
    },
    {
      q: 'Apa bedanya Free dan Pro?',
      a: 'Paket Free dibatasi 50 transaksi/bulan, 3 wallet, 5 kategori budget, dan tanpa AI. Sedangkan paket Pro memberikan kuota transaksi unlimited, dompet unlimited, export PDF rapi, jadwal reminder kustom, serta AI Financial Advisor berbasis Gemini yang aktif memantau keuanganmu.',
    },
    {
      q: 'Apakah bisa digunakan tanpa Telegram?',
      a: 'Bisa! Kamu bisa mencatat dan memantau seluruh transaksi, saldo dompet, dan budget langsung dari web app dashboard Kasva kapan saja dari laptop maupun browser smartphone kamu.',
    },
    {
      q: 'Bisakah saya export semua data saya?',
      a: 'Tentu bisa. Kamu dapat mengunduh seluruh riwayat transaksimu ke format Excel (.xlsx) untuk semua pengguna, dan ke format PDF laporan keuangan yang formatted rapi untuk pengguna paket Pro.',
    },
    {
      q: 'Bagaimana cara kerja AI Financial Advisor?',
      a: 'AI Financial Advisor berbasis Google Gemini kami menganalisa pola pengeluaran secara otomatis. AI akan langsung memberi peringatan jika ada kategori yang naik lebih dari 50% dibanding minggu lalu, pengeluaran melebihi 80% dari gaji, atau pengeluaran tunggal yang menghabiskan 20% budget kategori sekaligus.',
    },
  ];

  return (
    <section id="faq" className="py-24 bg-[#0A0F1E] border-t border-slate-800/80 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-electric-500/10 border border-electric-500/30 text-electric-400 text-xs font-bold uppercase tracking-wider mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Paling Sering Ditanyakan</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Pertanyaan Umum (FAQ)
          </h2>
          <p className="text-base text-slate-400 mt-3">
            Punya pertanyaan seputar Kasva? Temukan jawabannya di bawah ini.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="glass-panel rounded-2xl border border-slate-800 overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-white hover:text-electric-400 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-electric-400' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/60 animate-in fade-in duration-200">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
