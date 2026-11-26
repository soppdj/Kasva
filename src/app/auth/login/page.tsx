'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Lock,
  Mail,
  AlertCircle,
  Eye,
  EyeOff,
  RefreshCw,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function LoginPage() {
  const router = useRouter();
  const { login, loginWithGoogle } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email || !password) {
      setErrorMsg('Harap isi email dan password.');
      return;
    }

    setLoading(true);
    try {
      const res = await login(email, password);
      if (res.success) {
        router.push('/dashboard');
      } else {
        setErrorMsg(res.error || 'Email atau password tidak sesuai.');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Terjadi kesalahan saat masuk.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    setGoogleLoading(true);
    try {
      await loginWithGoogle();
      router.push('/dashboard');
    } catch (err: any) {
      setErrorMsg(err.message || 'Gagal login via Google.');
    } finally {
      setGoogleLoading(false);
    }
  };

  // Fast demo autofill for testing
  const handleDemoFill = () => {
    setEmail('budi.santoso@gmail.com');
    setPassword('demo12345');
  };

  return (
    <div className="min-h-screen bg-[#0A0F1E] flex flex-col lg:flex-row">
      {/* Kiri (40%) — Branding Panel (Hidden on mobile) */}
      <div className="hidden lg:flex lg:w-[40%] bg-gradient-to-br from-[#070B16] via-[#0D152A] to-[#131D3B] p-12 flex-col justify-between relative overflow-hidden border-r border-slate-800">
        {/* Subtle Ambient Orbs */}
        <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-electric-500/10 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-72 h-72 rounded-full bg-emerald-500/10 blur-[100px] pointer-events-none" />

        {/* Top Branding */}
        <div className="relative z-10">
          <Link href="/" className="inline-flex items-center gap-3 group">
            <img
              src="/logo.png"
              alt="Kasva"
              className="w-10 h-10 object-contain rounded-xl drop-shadow-[0_0_12px_rgba(20,184,166,0.3)] group-hover:scale-105 transition-transform"
            />
            <div>
              <span className="font-extrabold text-2xl tracking-tight text-white">
                Kasva
              </span>
              <span className="block text-xs font-bold text-emerald-400 tracking-wider">
                by FatherLab
              </span>
            </div>
          </Link>

          <div className="mt-14 space-y-4">
            <h2 className="text-3xl font-extrabold text-white tracking-tight leading-snug">
              Keuanganmu.<br />
              <span className="bg-gradient-to-r from-electric-400 to-emerald-400 bg-clip-text text-transparent">
                Terkontrol.
              </span>
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed max-w-sm">
              Satu-satunya platform keuangan pribadi yang terintegrasi dengan Telegram Bot dan AI Advisor berbasis Google Gemini.
            </p>
          </div>

          {/* 3 Benefit Singkat */}
          <div className="space-y-4 mt-10 text-xs sm:text-sm text-slate-200">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <span>Catat transaksi semudah kirim chat di Telegram</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <span>AI Advisor otomatis menjaga kamu dari over budget</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <span>Visual dashboard multi-wallet &amp; export laporan rapi</span>
            </div>
          </div>
        </div>

        {/* Mini Testimonial */}
        <div className="relative z-10 p-5 rounded-2xl bg-[#0F172A]/70 border border-slate-800 backdrop-blur-md">
          <p className="text-xs text-slate-300 leading-relaxed italic">
            &quot;Kasva bikin aku bisa konsisten catat keuangan tiap hari. Nggak ada alasan lupa lagi karena bot Telegram selalu standby.&quot;
          </p>
          <div className="flex items-center gap-2.5 mt-3 pt-3 border-t border-slate-800">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=128&q=80"
              alt="Reza"
              className="w-8 h-8 rounded-full object-cover border border-slate-700"
            />
            <div>
              <p className="text-xs font-bold text-white">Reza Pratama</p>
              <p className="text-[10px] text-slate-400">Software Engineer Jakarta</p>
            </div>
          </div>
        </div>
      </div>

      {/* Kanan (60%) — Form Panel (Full width on mobile) */}
      <div className="flex-1 bg-[#0F172A] flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-20 relative">
        <div className="max-w-md w-full mx-auto space-y-8">
          {/* Mobile Top Logo */}
          <div className="lg:hidden text-center mb-4">
            <Link href="/" className="inline-flex items-center gap-2">
              <img
                src="/logo.png"
                alt="Kasva"
                className="w-9 h-9 object-contain rounded-xl drop-shadow-[0_0_8px_rgba(20,184,166,0.3)]"
              />
              <div className="text-left">
                <span className="font-extrabold text-xl text-white block leading-tight">Kasva</span>
                <span className="text-[10px] font-semibold text-emerald-400 block">by FatherLab</span>
              </div>
            </Link>
          </div>

          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Selamat datang kembali 👋
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1.5">
              Masuk ke akun Kasva kamu untuk memantau keuanganmu
            </p>
          </div>

          {/* Quick Demo Credentials Autofill Banner */}
          <div className="p-3.5 rounded-xl bg-electric-950/40 border border-electric-500/30 flex items-center justify-between text-xs">
            <div className="space-y-0.5">
              <span className="font-bold text-electric-300">Akun Demo Pengujian:</span>
              <p className="text-[11px] text-slate-400">budi.santoso@gmail.com</p>
            </div>
            <button
              type="button"
              onClick={handleDemoFill}
              className="px-2.5 py-1 rounded-lg bg-electric-600/30 hover:bg-electric-600/50 text-electric-300 font-bold text-[11px] transition-colors"
            >
              Autofill Demo
            </button>
          </div>

          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-coral-500/10 border border-coral-500/30 flex items-center gap-2.5 text-coral-300 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Google OAuth Button */}
          <div>
            <button
              type="button"
              onClick={handleGoogleAuth}
              disabled={googleLoading}
              className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl bg-[#0A0F1E] hover:bg-slate-900 border border-slate-700 hover:border-slate-600 text-slate-200 text-xs sm:text-sm font-bold transition-all shadow-sm active:scale-95 disabled:opacity-50"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.66v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.15z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.24v3.15C3.26 21.36 7.33 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.24C.45 8.15 0 9.92 0 12s.45 3.85 1.24 5.42l4.04-3.15z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.24 6.58l4.04 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                />
              </svg>
              <span>{googleLoading ? 'Menghubungkan...' : 'Masuk dengan Google'}</span>
            </button>

            {/* Divider "atau" */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-800" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-[#0F172A] px-3 text-slate-500 font-bold tracking-wider">
                  atau dengan email
                </span>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Alamat Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="w-full bg-[#0A0F1E] border border-slate-700/80 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-electric-500 focus:ring-1 focus:ring-electric-500 shadow-sm transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-slate-300">
                  Kata Sandi
                </label>
                <a href="#" className="text-[11px] font-semibold text-electric-400 hover:text-electric-300">
                  Lupa sandi?
                </a>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#0A0F1E] border border-slate-700/80 rounded-xl pl-10 pr-10 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-electric-500 focus:ring-1 focus:ring-electric-500 shadow-sm transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-electric-600 hover:bg-electric-500 disabled:opacity-50 text-white font-bold text-sm shadow-glow-blue flex items-center justify-center gap-2 transition-all active:scale-95"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Sedang Masuk...</span>
                  </>
                ) : (
                  <>
                    <span>Masuk ke Akun</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Bottom link to Register */}
          <p className="text-center text-xs text-slate-400">
            Belum punya akun Kasva?{' '}
            <Link
              href="/auth/register"
              className="font-bold text-electric-400 hover:text-electric-300 underline ml-1"
            >
              Daftar gratis di sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
