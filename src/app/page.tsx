'use client';

import React from 'react';
import Link from 'next/link';
import {
  Sparkles,
  ArrowRight,
  Star,
  CheckCircle2,
  XCircle,
  Bot,
  PieChart,
  Brain,
  Shield,
  Zap,
  TrendingUp,
  MessageSquare,
  FileSpreadsheet,
  FileText,
  Clock,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import { LandingNavbar } from '@/components/landing/LandingNavbar';
import { InteractiveDashboardPreview } from '@/components/landing/InteractiveDashboardPreview';
import { LogoBar } from '@/components/landing/LogoBar';
import { PricingSection } from '@/components/landing/PricingSection';
import { FaqSection } from '@/components/landing/FaqSection';

export default function LandingPage() {
  const avatars = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=128&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=128&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=128&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=128&q=80',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=128&q=80',
  ];

  return (
    <div className="min-h-screen bg-[#0A0F1E] text-slate-100 selection:bg-electric-500 selection:text-white relative overflow-x-hidden font-sans">
      {/* Subtle Noise Texture Overlay */}
      <div className="noise-overlay" />

      {/* Floating Animated Orbs in Background (30-40s loop) */}
      <div className="fixed top-20 left-10 w-96 h-96 rounded-full bg-electric-600/15 blur-[120px] pointer-events-none animate-orb-float-1" />
      <div className="fixed bottom-20 right-10 w-96 h-96 rounded-full bg-emerald-500/10 blur-[130px] pointer-events-none animate-orb-float-2" />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-indigo-600/10 blur-[160px] pointer-events-none" />

      {/* 1. NAVBAR */}
      <LandingNavbar />

      {/* 2. HERO SECTION */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden mesh-gradient-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          {/* Pre-headline Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-electric-500/15 to-emerald-500/15 border border-electric-500/30 text-electric-300 text-xs sm:text-sm font-bold shadow-sm mb-6 animate-pulse-subtle">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>Catat keuangan langsung dari Telegram</span>
          </div>

          {/* Headline H1 (text-5xl to text-7xl) */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight max-w-5xl mx-auto leading-[1.15]">
            Gaji habis sebelum akhir bulan? Sudah saatnya kamu tahu{' '}
            <span className="bg-gradient-to-r from-electric-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">
              ke mana uangmu pergi.
            </span>
          </h1>

          {/* Sub-headline */}
          <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto mt-6 leading-relaxed">
            <strong className="text-white">Kasva</strong> mencatat setiap pengeluaranmu langsung dari chat Telegram. Cukup ketik <span className="text-electric-300 font-semibold">&apos;beli kopi 20rb&apos;</span> — sisanya kami yang urus.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <Link
              href="/auth/register"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-electric-600 hover:bg-electric-500 text-white font-extrabold text-base shadow-glow-blue transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
            >
              <span>Mulai Gratis Sekarang</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href="#demo"
              className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-slate-700/80 font-bold text-base transition-all hover:border-slate-600 flex items-center justify-center gap-2"
            >
              <span>Lihat cara kerjanya →</span>
            </a>
          </div>

          {/* Micro-copy */}
          <p className="text-xs text-slate-400 mt-4 font-medium">
            Gratis selamanya · Tidak perlu kartu kredit · Setup 2 menit
          </p>

          {/* Social Proof */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 pt-6 border-t border-slate-800/60 max-w-md mx-auto">
            <div className="flex -space-x-2.5">
              {avatars.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt="User"
                  className="w-8 h-8 rounded-full border-2 border-[#0A0F1E] object-cover"
                />
              ))}
            </div>
            <div className="text-left text-xs">
              <div className="flex items-center gap-1 text-amber-400 font-bold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
                <span className="text-white ml-1">4.9/5</span>
              </div>
              <p className="text-slate-400 mt-0.5">
                Dipakai <strong className="text-slate-200">2.000+ pengguna aktif</strong> di Indonesia
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE DASHBOARD PREVIEW */}
      <InteractiveDashboardPreview />

      {/* 4. LOGO BAR MARQUEE */}
      <LogoBar />

      {/* 5. PROBLEM SECTION (Dark & Serious mood) */}
      <section className="py-24 bg-[#070B16] relative border-b border-slate-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-coral-400">
              Masalah Finansial Kita Bersama
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white mt-2 tracking-tight">
              Kamu bukan boros. Kamu cuma tidak tahu.
            </h2>
            <p className="text-base text-slate-400 mt-3">
              Kebanyakan orang gagal mengatur keuangan bukan karena kurang niat, tapi karena tools yang ada saat ini terlalu rumit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Pain Point 1 */}
            <div className="p-7 rounded-3xl bg-[#0F172A]/80 border border-slate-800/80 hover:border-coral-500/40 transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-coral-500/10 text-coral-400 flex items-center justify-center text-xl mb-5 border border-coral-500/20">
                  ❌
                </div>
                <h3 className="text-lg font-bold text-white leading-snug">
                  &quot;Buka aplikasi keuangan? Nanti dulu deh...&quot;
                </h3>
                <p className="text-xs text-slate-400 mt-3 leading-relaxed">
                  Aplikasi konvensional yang ribet bikin orang malas mencatat setiap kali jajan. Ditunda sampai malam, akhirnya lupa dan tidak tercatat sama sekali.
                </p>
              </div>
            </div>

            {/* Pain Point 2 */}
            <div className="p-7 rounded-3xl bg-[#0F172A]/80 border border-slate-800/80 hover:border-coral-500/40 transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-coral-500/10 text-coral-400 flex items-center justify-center text-xl mb-5 border border-coral-500/20">
                  ❌
                </div>
                <h3 className="text-lg font-bold text-white leading-snug">
                  &quot;Kok uangnya habis ya? Padahal kayak tidak beli apa-apa.&quot;
                </h3>
                <p className="text-xs text-slate-400 mt-3 leading-relaxed">
                  Pengeluaran kecil yang sering tidak disadari — kopi, ojek online, jajan sore — kalau dijumlahkan tanpa sadar bisa mencapai jutaan rupiah per bulan.
                </p>
              </div>
            </div>

            {/* Pain Point 3 */}
            <div className="p-7 rounded-3xl bg-[#0F172A]/80 border border-slate-800/80 hover:border-coral-500/40 transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-coral-500/10 text-coral-400 flex items-center justify-center text-xl mb-5 border border-coral-500/20">
                  ❌
                </div>
                <h3 className="text-lg font-bold text-white leading-snug">
                  &quot;Udah niat bikin budget, tapi seminggu lupa.&quot;
                </h3>
                <p className="text-xs text-slate-400 mt-3 leading-relaxed">
                  Budget bulanan yang tidak dipantau secara real-time sama saja dengan tidak ada budget. Tiba-tiba di pertengahan bulan saldo rekening sudah menipis.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SOLUTION TRANSITION */}
      <section className="py-24 bg-gradient-to-b from-[#070B16] via-[#0A0F1E] to-[#0A0F1E] text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-lg sm:text-2xl font-medium text-slate-300 max-w-2xl mx-auto leading-relaxed">
            &quot;Bagaimana kalau mencatat keuangan semudah kirim pesan ke teman?&quot;
          </p>
          <div className="mt-8">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 block mb-2">
              The Modern Solution
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              Introducing <span className="bg-gradient-to-r from-electric-400 to-emerald-400 bg-clip-text text-transparent">Kasva</span>
            </h2>
          </div>
        </div>
      </section>

      {/* 7. FITUR SECTION (3 Alternating Cards) */}
      <section id="fitur" className="py-20 bg-[#0A0F1E] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-electric-500/10 border border-electric-500/30 text-electric-400 text-xs font-bold uppercase tracking-wider mb-3">
              <span>Fitur Unggulan</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Semua yang kamu butuhkan untuk kendalikan keuangan
            </h2>
            <p className="text-base text-slate-400 mt-3">
              Dibangun khusus untuk kecepatan, kepraktisan, dan analisa yang cerdas.
            </p>
          </div>

          {/* Fitur 1: Catat via Telegram (Visual: Mockup Chat Telegram) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-electric-500/20 text-electric-400 border border-electric-500/40">
                Favorit pengguna
              </span>
              <h3 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                Catat pengeluaran tanpa buka aplikasi
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Cukup ketik di Telegram seperti biasa. Kasva mengerti bahasa natural kamu dan langsung mencatat transaksi dengan rapi, menghitung saldo, dan mengingatkan batas budget.
              </p>
              <div className="space-y-2.5 pt-2 text-xs sm:text-sm text-slate-200">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Tidak perlu buka aplikasi atau isi formulir panjang</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Mendukung bahasa natural Indonesia (&apos;beli bensin 25k&apos;, &apos;gajian 5jt&apos;)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Reply instan dengan detail lengkap &amp; visual progress bar budget</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl p-6 bg-[#090D1A] border border-slate-800 shadow-2xl space-y-3 font-sans max-w-md mx-auto">
                <div className="flex items-center gap-2.5 pb-3 border-b border-slate-800">
                  <div className="w-8 h-8 rounded-full bg-electric-600 flex items-center justify-center text-white">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-white">Kasva Bot</h5>
                    <span className="text-[10px] text-emerald-400">online</span>
                  </div>
                </div>

                <div className="flex justify-end">
                  <div className="bg-electric-600 text-white rounded-2xl rounded-tr-sm px-4 py-2 text-xs">
                    beli bakso 15rb
                  </div>
                </div>

                <div className="flex justify-start">
                  <div className="bg-[#18233D] text-slate-100 rounded-2xl rounded-tl-sm p-3.5 border border-slate-700/60 text-xs space-y-1.5 leading-relaxed">
                    <p className="text-slate-400 text-[10px]">📅 Jumat, 25 Sep 2026 — 12:45</p>
                    <p className="font-bold text-coral-400">💸 Pengeluaran tercatat!</p>
                    <div className="text-slate-300 font-mono text-[11px] space-y-0.5">
                      <p>├ Nominal : Rp15.000</p>
                      <p>├ Kategori : 🍜 Makanan</p>
                      <p>├ Dompet : 👛 Bank BCA</p>
                      <p>├ Catatan : beli bakso 15rb</p>
                      <p>└ Saldo : Rp4.235.000</p>
                    </div>
                    <div className="pt-1.5 border-t border-slate-700/60 text-[10px]">
                      <p className="font-semibold text-white">📊 Budget Makanan bulan ini:</p>
                      <p className="font-mono text-emerald-400">[███████░░░] 68% — sisa Rp192.000</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Fitur 2: Dashboard Lengkap (Visual: Mockup Dashboard) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 lg:order-2 space-y-5">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                Data-driven
              </span>
              <h3 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                Dashboard yang benar-benar kamu mengerti
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Semua data keuanganmu tersaji dalam visual yang jelas — bukan tabel membingungkan, tapi grafik interaktif dan angka yang langsung bisa dibaca dalam hitungan detik.
              </p>
              <div className="space-y-2.5 pt-2 text-xs sm:text-sm text-slate-200">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Chart interaktif pie, bar cashflow 6 bulan, &amp; trend line harian</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Filter periode lengkap: hari ini, mingguan, bulanan, tahunan</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Export laporan rapi ke format Excel (.xlsx) dan PDF</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 lg:order-1">
              <div className="glass-panel rounded-3xl p-5 border border-slate-800 shadow-2xl max-w-md mx-auto space-y-3">
                <div className="flex items-center justify-between text-xs pb-2 border-b border-slate-800">
                  <span className="font-bold text-white">Ringkasan Keuangan</span>
                  <span className="text-electric-400 font-semibold">September 2026</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-[10px] text-slate-400">Pemasukan</span>
                    <p className="font-black text-emerald-400 mt-0.5">+Rp6.500.000</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-[10px] text-slate-400">Pengeluaran</span>
                    <p className="font-black text-coral-400 mt-0.5">-Rp2.250.000</p>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1.5 text-[11px]">
                  <div className="flex justify-between">
                    <span>🍜 Makanan</span>
                    <span className="text-slate-300 font-mono">Rp470.000 (78%)</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 rounded-full" style={{ width: '78%' }} />
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1.5 text-[11px]">
                  <div className="flex justify-between">
                    <span>🚗 Transport</span>
                    <span className="text-slate-300 font-mono">Rp208.000 (52%)</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: '52%' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Fitur 3: AI Advisor (Visual: Mockup Chat Advisor) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-500/20 text-purple-300 border border-purple-500/40">
                Powered by AI
              </span>
              <h3 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                Financial Advisor pribadi yang selalu jaga keuanganmu
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                AI berbasis Google Gemini kami memantau pola pengeluaranmu secara pintar dan mengingatkan sebelum kamu kebablasan — langsung via Telegram, tepat saat kamu paling butuh.
              </p>
              <div className="space-y-2.5 pt-2 text-xs sm:text-sm text-slate-200">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Analisa personal otomatis berdasarkan riwayat transaksimu</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Saran yang actionable (langkah nyata untuk berhemat)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Notifikasi real-time saat terjadi lonjakan belanja tidak wajar</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl p-6 bg-gradient-to-b from-purple-950/40 to-[#0F172A] border border-purple-500/40 shadow-2xl max-w-md mx-auto space-y-3 font-sans">
                <div className="flex items-center gap-2.5 pb-2 border-b border-purple-500/30">
                  <Sparkles className="w-5 h-5 text-purple-400" />
                  <span className="text-xs font-bold text-white uppercase tracking-wider">
                    Kasva AI Advisor
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#090D1A] border border-purple-500/30 text-xs text-slate-100 space-y-2 leading-relaxed">
                  <p className="font-bold text-purple-300">🤖 Financial Advisor</p>
                  <p>
                    Hei Budi! Pengeluaran kopi &amp; jajan kamu minggu ini naik <strong>65%</strong> dibanding minggu lalu (Rp185.000 vs Rp112.000).
                  </p>
                  <p className="text-slate-300 pt-1 border-t border-slate-800">
                    💡 <strong className="text-amber-300">Saran:</strong> Coba seduh kopi sendiri di kantor selama sisa hari kerja ini untuk menghemat hingga Rp450.000 sampai akhir bulan.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS (Masonry Grid 3 Columns) */}
      <section className="py-24 bg-[#070B16] border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-electric-400">
              Kisah Nyata Pengguna
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white mt-2 tracking-tight">
              Mereka sudah buktikan sendiri
            </h2>
            <p className="text-base text-slate-400 mt-3">
              2.000+ pengguna aktif sudah berhasil mengendalikan keuangan mereka dengan Kasva.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Featured Testimonial (Large) */}
            <div className="p-7 rounded-3xl bg-gradient-to-b from-electric-950/40 to-[#0F172A] border border-electric-500/40 shadow-xl flex flex-col justify-between md:row-span-2">
              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-medium">
                  &quot;Udah 3 tahun pakai berbagai aplikasi keuangan tapi selalu berhenti setelah seminggu karena ribet harus buka aplikasi dan pilih menu bertingkat. Sejak pakai Kasva, aku akhirnya bisa konsisten karena tinggal chat di Telegram. Bulan pertama langsung ketahuan aku buang Rp800rb cuma untuk jajan kopi!&quot;
                </p>
              </div>

              <div className="flex items-center gap-3 pt-6 mt-6 border-t border-slate-800">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=128&q=80"
                  alt="Reza"
                  className="w-11 h-11 rounded-full object-cover border border-slate-700"
                />
                <div>
                  <h4 className="text-sm font-bold text-white">Reza Pratama, 28 tahun</h4>
                  <p className="text-xs text-slate-400">Software Engineer · Jakarta</p>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="p-6 rounded-3xl bg-[#0F172A] border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  &quot;AI Advisor-nya yang bikin beda dari app lain. Dia ingetin aku waktu mau over budget tanpa harus aku pantau sendiri setiap hari. Super membantu!&quot;
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 mt-4 border-t border-slate-800/80">
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=128&q=80"
                  alt="Sari"
                  className="w-9 h-9 rounded-full object-cover border border-slate-700"
                />
                <div>
                  <h4 className="text-xs font-bold text-white">Sari Wulandari, 25 tahun</h4>
                  <p className="text-[11px] text-slate-400">Marketing Staff · Surabaya</p>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="p-6 rounded-3xl bg-[#0F172A] border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  &quot;Anak kos wajib punya ini. Uang bulanan dari orang tua jadi lebih terencana dan tidak pernah defisit lagi di minggu terakhir bulan.&quot;
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 mt-4 border-t border-slate-800/80">
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=128&q=80"
                  alt="Dimas"
                  className="w-9 h-9 rounded-full object-cover border border-slate-700"
                />
                <div>
                  <h4 className="text-xs font-bold text-white">Dimas Ramadhan, 21 tahun</h4>
                  <p className="text-[11px] text-slate-400">Mahasiswa · Bandung</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. PRICING SECTION */}
      <PricingSection />

      {/* 10. FAQ SECTION */}
      <FaqSection />

      {/* 11. FINAL CTA SECTION (Animated Mesh Gradient Electric Blue & Emerald) */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-r from-electric-900 via-slate-900 to-emerald-950 border-t border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Mulai kendalikan keuanganmu hari ini.
          </h2>
          <p className="text-base sm:text-lg text-slate-200 mt-4 max-w-xl mx-auto">
            Gratis selamanya. Setup 2 menit. Tidak perlu kartu kredit.
          </p>

          <div className="mt-10">
            <Link
              href="/auth/register"
              className="inline-flex items-center gap-2 px-9 py-4 rounded-2xl bg-white hover:bg-slate-100 text-slate-950 font-black text-base shadow-2xl transition-all hover:scale-105 active:scale-95"
            >
              <span>Mulai Sekarang — Gratis</span>
              <ArrowRight className="w-4 h-4 text-slate-950" />
            </Link>
          </div>
        </div>
      </section>

      {/* 12. FOOTER (Dark 4-Column Layout) */}
      <footer className="bg-[#050811] border-t border-slate-900 py-16 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Col 1: Brand & Tagline */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <img
                src="/logo.png"
                alt="Kasva"
                className="w-8 h-8 object-contain rounded-lg drop-shadow-[0_0_8px_rgba(20,184,166,0.3)]"
              />
              <div>
                <span className="font-extrabold text-lg tracking-tight text-white block leading-tight">
                  Kasva
                </span>
                <span className="text-[10px] text-emerald-400 font-semibold block">by FatherLab</span>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Catat keuangan semudah chat — langsung dari Telegram kamu. Dilengkapi AI Financial Advisor berbasis Gemini.
            </p>
            <div className="pt-2 text-[11px] text-slate-500">
              © 2026 Kasva by FatherLab. All rights reserved.
            </div>
          </div>

          {/* Col 2: Produk */}
          <div className="space-y-3">
            <h5 className="font-bold text-white text-xs uppercase tracking-wider">Produk</h5>
            <ul className="space-y-2">
              <li><a href="#fitur" className="hover:text-white transition-colors">Telegram Bot Chat</a></li>
              <li><a href="#demo" className="hover:text-white transition-colors">Web App Dashboard</a></li>
              <li><a href="#fitur" className="hover:text-white transition-colors">AI Financial Advisor</a></li>
              <li><a href="#harga" className="hover:text-white transition-colors">Harga &amp; Paket</a></li>
            </ul>
          </div>

          {/* Col 3: Perusahaan */}
          <div className="space-y-3">
            <h5 className="font-bold text-white text-xs uppercase tracking-wider">Perusahaan</h5>
            <ul className="space-y-2">
              <li><Link href="/about" className="hover:text-white transition-colors">Tentang Kami</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Blog Keuangan</Link></li>
              <li><Link href="/careers" className="hover:text-white transition-colors">Karir</Link></li>
              <li><a href="mailto:support@kasva.com" className="hover:text-white transition-colors">Kontak Support</a></li>
            </ul>
          </div>

          {/* Col 4: Legal & Keamanan */}
          <div className="space-y-3">
            <h5 className="font-bold text-white text-xs uppercase tracking-wider">Legal</h5>
            <ul className="space-y-2">
              <li><Link href="/privacy" className="hover:text-white transition-colors">Kebijakan Privasi</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Syarat &amp; Ketentuan</Link></li>
              <li><Link href="/security" className="hover:text-white transition-colors">Keamanan Data</Link></li>
              <li><span className="text-emerald-400 font-semibold">Status Sistem: Normal 100%</span></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
