'use client';

import React, { useState } from 'react';
import {
  Settings,
  User,
  Send,
  Bell,
  Tags,
  CheckCircle2,
  AlertCircle,
  Copy,
  ExternalLink,
  Save,
  Plus,
  Trash2,
  Clock,
  Sparkles,
  Bot,
  RefreshCw,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useFinance } from '@/context/FinanceContext';
import { TopNavbar } from '@/components/dashboard/TopNavbar';
import { AddTransactionModal } from '@/components/dashboard/AddTransactionModal';
import { TelegramSimulatorModal } from '@/components/dashboard/TelegramSimulatorModal';
import { PlanUpgradeModal } from '@/components/dashboard/PlanUpgradeModal';

export default function SettingsPage() {
  const { profile, updateProfile } = useAuth();
  const {
    categories,
    addCategory,
    deleteCategory,
    canExportPdf,
  } = useFinance();

  const [activeTab, setActiveTab] = useState<'profile' | 'telegram' | 'reminder' | 'categories'>('profile');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showTelegramModal, setShowTelegramModal] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  // Tab 1: Profile State
  const [fullName, setFullName] = useState(profile?.full_name || 'Budi Santoso');
  const [avatarUrl, setAvatarUrl] = useState(profile?.avatar_url || '');
  const [currency, setCurrency] = useState(profile?.currency || 'IDR');
  const [profileSaved, setProfileSaved] = useState(false);

  // Tab 2: Telegram Bot State
  const [botToken, setBotToken] = useState(profile?.telegram_bot_token || '');
  const [botUsername, setBotUsername] = useState(profile?.telegram_bot_username || 'kasva_budi_bot');
  const [testStatus, setTestStatus] = useState<'idle' | 'testing' | 'success' | 'failed'>('idle');
  const [testResultMsg, setTestResultMsg] = useState('');

  // Tab 3: Reminder State
  const [reminderEnabled, setReminderEnabled] = useState(profile?.reminder_enabled ?? true);
  const [reminderFreq, setReminderFreq] = useState<'1x' | '2x' | '3x'>(profile?.reminder_frequency || '2x');
  const [reminderTimes, setReminderTimes] = useState<string[]>(profile?.reminder_times || ['12:30', '20:00']);
  const [reminderSaved, setReminderSaved] = useState(false);

  // Tab 4: Category Management State
  const [newCatName, setNewCatName] = useState('');
  const [newCatEmoji, setNewCatEmoji] = useState('☕');
  const [newCatColor, setNewCatColor] = useState('#3B82F6');
  const [newCatType, setNewCatType] = useState<'expense' | 'income'>('expense');

  const emojiList = ['☕', '🛒', '🍔', '✈️', '🎬', '🏋️', '🐱', '💻', '🎁', '⚡', '🏖️', '🎧'];
  const colorList = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#06B6D4', '#64748B'];

  // Handle Save Profile
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfile({
      full_name: fullName,
      avatar_url: avatarUrl,
      currency,
    });
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 3000);
  };

  // Handle Test Telegram Connection
  const handleTestTelegram = async () => {
    if (!botToken.trim()) {
      setTestStatus('failed');
      setTestResultMsg('Token bot belum diisi.');
      return;
    }

    setTestStatus('testing');
    setTestResultMsg('Sedang memverifikasi token ke API Telegram...');

    // Simulate API connection verification
    setTimeout(async () => {
      if (botToken.length < 15) {
        setTestStatus('failed');
        setTestResultMsg('Token bot tidak valid. Format token harus menyerupai 123456789:ABCdef...');
      } else {
        setTestStatus('success');
        setTestResultMsg('🟢 Koneksi berhasil! Bot siap menerima input transaksi dan mengirim reminder.');
        await updateProfile({
          telegram_bot_token: botToken,
          telegram_bot_username: botUsername,
          telegram_connected: true,
        });
      }
    }, 1200);
  };

  // Handle Save Reminder
  const handleSaveReminder = async () => {
    await updateProfile({
      reminder_enabled: reminderEnabled,
      reminder_frequency: reminderFreq,
      reminder_times: reminderTimes,
    });
    setReminderSaved(true);
    setTimeout(() => setReminderSaved(false), 3000);
  };

  // Handle Add Category
  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;

    await addCategory(newCatName.trim(), newCatEmoji, newCatColor, newCatType);
    setNewCatName('');
  };

  return (
    <div className="min-h-screen bg-[#0A0F1E] pb-12">
      <TopNavbar
        title="Pengaturan Akun & Integrasi"
        subtitle="Kelola preferensi akun, bot Telegram, notifikasi reminder, dan kategori"
        onOpenAddModal={() => setShowAddModal(true)}
        onOpenTelegramSimulator={() => setShowTelegramModal(true)}
        onOpenUpgradeModal={() => setShowUpgradeModal(true)}
      />

      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-6 space-y-6">
        {/* Navigation Tabs */}
        <div className="flex items-center gap-1 sm:gap-2 p-1.5 bg-[#0F172A] rounded-2xl border border-slate-800 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all ${
              activeTab === 'profile'
                ? 'bg-electric-600 text-white shadow-glow-blue'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Profil User</span>
          </button>

          <button
            onClick={() => setActiveTab('telegram')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all ${
              activeTab === 'telegram'
                ? 'bg-electric-600 text-white shadow-glow-blue'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Send className="w-4 h-4" />
            <span>Telegram Bot</span>
            {profile?.telegram_connected ? (
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
            ) : (
              <span className="w-2 h-2 rounded-full bg-amber-400" />
            )}
          </button>

          <button
            onClick={() => setActiveTab('reminder')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all ${
              activeTab === 'reminder'
                ? 'bg-electric-600 text-white shadow-glow-blue'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Bell className="w-4 h-4" />
            <span>Jadwal Reminder</span>
          </button>

          <button
            onClick={() => setActiveTab('categories')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all ${
              activeTab === 'categories'
                ? 'bg-electric-600 text-white shadow-glow-blue'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Tags className="w-4 h-4" />
            <span>Kelola Kategori</span>
          </button>
        </div>

        {/* TAB 1: PROFIL */}
        {activeTab === 'profile' && (
          <div className="glass-panel rounded-2xl p-6 border border-slate-800 max-w-2xl space-y-6">
            <div>
              <h3 className="text-base font-bold text-white">Informasi Profil Pengguna</h3>
              <p className="text-xs text-slate-400">Atur identitas akun dan mata uang utama laporan</p>
            </div>

            {profileSaved && (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-2 text-emerald-300 text-xs">
                <CheckCircle2 className="w-4 h-4" />
                <span>Perubahan profil berhasil disimpan!</span>
              </div>
            )}

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div className="flex items-center gap-4 pb-2">
                <img
                  src={avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80'}
                  alt="Avatar"
                  className="w-16 h-16 rounded-full object-cover border-2 border-slate-700"
                />
                <div className="space-y-1">
                  <span className="text-xs font-semibold text-white block">Foto Profil</span>
                  <input
                    type="text"
                    value={avatarUrl}
                    onChange={(e) => setAvatarUrl(e.target.value)}
                    placeholder="URL gambar avatar (HTTPS)..."
                    className="w-full sm:w-80 bg-[#0A0F1E] border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Nama Lengkap</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-[#0A0F1E] border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-electric-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Email Akun</label>
                <input
                  type="email"
                  value={profile?.email || 'budi.santoso@gmail.com'}
                  disabled
                  className="w-full bg-[#0A0F1E]/50 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-400 cursor-not-allowed"
                />
                <span className="text-[10px] text-slate-500 mt-1 block">Email terhubung dengan sistem otentikasi.</span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Mata Uang Default</label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="w-full bg-[#0A0F1E] border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-electric-500"
                >
                  <option value="IDR">IDR — Rupiah Indonesia (Rp)</option>
                  <option value="USD">USD — US Dollar ($)</option>
                  <option value="SGD">SGD — Singapore Dollar (S$)</option>
                </select>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-electric-600 hover:bg-electric-500 text-white font-bold text-xs shadow-glow-blue transition-all"
                >
                  <Save className="w-4 h-4" />
                  <span>Simpan Perubahan</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TAB 2: TELEGRAM BOT */}
        {activeTab === 'telegram' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left: Token Input & Connection Status */}
            <div className="glass-panel rounded-2xl p-6 border border-slate-800 space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <Send className="w-4 h-4 text-electric-400" />
                    <span>Konfigurasi Bot Telegram</span>
                  </h3>
                  <p className="text-xs text-slate-400">Masukkan API Token Bot yang kamu dapatkan dari @BotFather</p>
                </div>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold border flex items-center gap-1.5 ${
                    profile?.telegram_connected
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                      : 'bg-coral-500/10 text-coral-400 border-coral-500/30'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${profile?.telegram_connected ? 'bg-emerald-400 animate-pulse' : 'bg-coral-400'}`} />
                  {profile?.telegram_connected ? 'Terhubung' : 'Tidak Terhubung'}
                </span>
              </div>

              {testResultMsg && (
                <div
                  className={`p-3 rounded-xl border text-xs leading-relaxed ${
                    testStatus === 'success'
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                      : testStatus === 'failed'
                      ? 'bg-coral-500/10 border-coral-500/30 text-coral-300'
                      : 'bg-electric-500/10 border-electric-500/30 text-electric-300'
                  }`}
                >
                  {testResultMsg}
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Telegram Bot Token
                  </label>
                  <input
                    type="password"
                    value={botToken}
                    onChange={(e) => setBotToken(e.target.value)}
                    placeholder="Contoh: 7182938472:AAFlw9-xKlpoqwe810293jsd819"
                    className="w-full bg-[#0A0F1E] border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white font-mono focus:outline-none focus:border-electric-500"
                  />
                  <p className="text-[11px] text-slate-400 mt-1">
                    Token ini rahasia dan disimpan aman untuk memproses pesan bot kamu.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Username Bot Telegram
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400">@</span>
                    <input
                      type="text"
                      value={botUsername}
                      onChange={(e) => setBotUsername(e.target.value)}
                      placeholder="nama_bot_kamu"
                      className="w-full bg-[#0A0F1E] border border-slate-700 rounded-xl pl-8 pr-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-electric-500"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    onClick={handleTestTelegram}
                    disabled={testStatus === 'testing'}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-electric-600 hover:bg-electric-500 text-white font-bold text-xs shadow-glow-blue transition-all disabled:opacity-50"
                  >
                    {testStatus === 'testing' ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Menguji Koneksi...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Test Koneksi Bot</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => setShowTelegramModal(true)}
                    className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs transition-colors"
                  >
                    Buka Simulator
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Step-by-Step Guide for @BotFather */}
            <div className="glass-panel rounded-2xl p-6 border border-slate-800 space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Bot className="w-5 h-5 text-electric-400" />
                <span>Panduan Step-by-Step Cara Buat Bot Telegram</span>
              </h3>
              <p className="text-xs text-slate-400">
                Hanya butuh 2 menit untuk membuat bot Telegram pribadi gratis:
              </p>

              <div className="space-y-3 mt-2 text-xs">
                <div className="p-3.5 rounded-xl bg-[#0A0F1E] border border-slate-800 flex items-start gap-3">
                  <span className="w-6 h-6 rounded-lg bg-electric-500/20 text-electric-400 font-bold flex items-center justify-center shrink-0">
                    1
                  </span>
                  <div>
                    <h5 className="font-bold text-white">Buka Telegram & Cari @BotFather</h5>
                    <p className="text-slate-400 mt-0.5">
                      Buka aplikasi Telegram kamu, ketik <strong className="text-electric-400">@BotFather</strong> di pencarian, lalu klik Start.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#0A0F1E] border border-slate-800 flex items-start gap-3">
                  <span className="w-6 h-6 rounded-lg bg-electric-500/20 text-electric-400 font-bold flex items-center justify-center shrink-0">
                    2
                  </span>
                  <div>
                    <h5 className="font-bold text-white">Ketik Perintah /newbot</h5>
                    <p className="text-slate-400 mt-0.5">
                      Kirim pesan <code className="bg-slate-800 px-1.5 py-0.5 rounded text-electric-300 font-mono">/newbot</code> ke @BotFather untuk membuat bot baru.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#0A0F1E] border border-slate-800 flex items-start gap-3">
                  <span className="w-6 h-6 rounded-lg bg-electric-500/20 text-electric-400 font-bold flex items-center justify-center shrink-0">
                    3
                  </span>
                  <div>
                    <h5 className="font-bold text-white">Beri Nama dan Username Bot Kamu</h5>
                    <p className="text-slate-400 mt-0.5">
                      Masukkan nama tampilan (misal: <em>Kasva Budi</em>), lalu username unik yang berakhiran <code className="bg-slate-800 px-1.5 py-0.5 rounded text-electric-300 font-mono">bot</code> (misal: <em>budi_kasva_bot</em>).
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#0A0F1E] border border-slate-800 flex items-start gap-3">
                  <span className="w-6 h-6 rounded-lg bg-electric-500/20 text-electric-400 font-bold flex items-center justify-center shrink-0">
                    4
                  </span>
                  <div>
                    <h5 className="font-bold text-white">Copy Token & Paste ke Kolom di Kiri</h5>
                    <p className="text-slate-400 mt-0.5">
                      @BotFather akan memberikan pesan berisi HTTP API token. Copy token tersebut lalu paste ke form di samping kiri dan klik <strong>Test Koneksi</strong>.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: REMINDER */}
        {activeTab === 'reminder' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Setting Form */}
            <div className="glass-panel rounded-2xl p-6 border border-slate-800 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-white">Pengingat Harian (Telegram Reminder)</h3>
                  <p className="text-xs text-slate-400">Atur jadwal pengingat otomatis agar pencatatan tidak terlewat</p>
                </div>

                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={reminderEnabled}
                    onChange={(e) => setReminderEnabled(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-electric-600" />
                </label>
              </div>

              {reminderSaved && (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-2 text-emerald-300 text-xs">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Pengaturan jadwal reminder berhasil disimpan!</span>
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Frekuensi Pengingat
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['1x', '2x', '3x'] as const).map((freq) => (
                      <button
                        key={freq}
                        type="button"
                        onClick={() => {
                          setReminderFreq(freq);
                          if (freq === '1x') setReminderTimes(['20:00']);
                          if (freq === '2x') setReminderTimes(['12:30', '20:00']);
                          if (freq === '3x') setReminderTimes(['09:00', '14:00', '21:00']);
                        }}
                        className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                          reminderFreq === freq
                            ? 'bg-electric-500/20 text-electric-300 border-electric-500/50'
                            : 'bg-[#0A0F1E] border-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        {freq} Sehari
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Waktu Pengingat (Time Picker)
                  </label>
                  <div className="space-y-2">
                    {reminderTimes.map((time, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-slate-400 w-20">
                          Waktu #{idx + 1}:
                        </span>
                        <input
                          type="time"
                          value={time}
                          onChange={(e) => {
                            const newTimes = [...reminderTimes];
                            newTimes[idx] = e.target.value;
                            setReminderTimes(newTimes);
                          }}
                          className="bg-[#0A0F1E] border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={handleSaveReminder}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-electric-600 hover:bg-electric-500 text-white font-bold text-xs shadow-glow-blue transition-all"
                  >
                    <Save className="w-4 h-4" />
                    <span>Simpan Preferensi Reminder</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Preview Box */}
            <div className="glass-panel rounded-2xl p-6 border border-slate-800 space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-amber-400" />
                <span>Preview Pesan Reminder di Telegram</span>
              </h3>
              <p className="text-xs text-slate-400">
                Pesan ini akan otomatis dikirimkan ke Telegram kamu pada jam yang ditentukan:
              </p>

              <div className="p-4 rounded-2xl bg-[#090D1A] border border-slate-700/80 text-xs sm:text-sm font-sans leading-relaxed text-slate-100 shadow-lg space-y-2">
                <p className="font-bold text-amber-400">⏰ Reminder Keuangan!</p>
                <p>
                  Jangan lupa catat pengeluaran hari ini ya 📝<br />
                  Pencatatan rutin = keuangan lebih terkontrol 💪
                </p>
                <p className="text-electric-400 font-semibold pt-1">
                  Ketik transaksimu sekarang!
                </p>
                <div className="text-[10px] text-slate-500 text-right pt-2 border-t border-slate-800">
                  Kasva Bot · Otomatis
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: KATEGORI */}
        {activeTab === 'categories' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Category List */}
            <div className="glass-panel rounded-2xl p-6 border border-slate-800 lg:col-span-2 space-y-4">
              <div>
                <h3 className="text-base font-bold text-white">Daftar Kategori Transaksi</h3>
                <p className="text-xs text-slate-400">Kategori sistem default dan kategori kustom buatanmu</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {categories.map((cat) => (
                  <div
                    key={cat.id}
                    className="p-3 rounded-xl bg-[#0A0F1E] border border-slate-800 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center text-lg border border-white/10"
                        style={{ backgroundColor: `${cat.color}25` }}
                      >
                        {cat.emoji}
                      </div>
                      <div>
                        <h5 className="text-xs font-bold text-white">{cat.name}</h5>
                        <span className="text-[10px] text-slate-400">
                          {cat.type === 'expense' ? 'Pengeluaran' : cat.type === 'income' ? 'Pemasukan' : 'Keduanya'}
                        </span>
                      </div>
                    </div>

                    {!cat.is_system && (
                      <button
                        onClick={() => deleteCategory(cat.id)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-coral-400 hover:bg-coral-500/10 transition-colors"
                        title="Hapus Kategori"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Add Custom Category Form */}
            <div className="glass-panel rounded-2xl p-6 border border-slate-800 space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Plus className="w-4 h-4 text-electric-400" />
                <span>Tambah Kategori Custom</span>
              </h3>
              <p className="text-xs text-slate-400">Buat kategori spesifik sesuai gaya hidupmu</p>

              <form onSubmit={handleAddCategory} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Nama Kategori</label>
                  <input
                    type="text"
                    value={newCatName}
                    onChange={(e) => setNewCatName(e.target.value)}
                    placeholder="Contoh: Kopi & Nongkrong, Skincare..."
                    className="w-full bg-[#0A0F1E] border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-electric-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Tipe Kategori</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setNewCatType('expense')}
                      className={`py-1.5 px-3 rounded-lg text-xs font-bold border ${
                        newCatType === 'expense'
                          ? 'bg-coral-500/20 text-coral-300 border-coral-500/40'
                          : 'bg-[#0A0F1E] text-slate-400 border-slate-800'
                      }`}
                    >
                      Pengeluaran
                    </button>
                    <button
                      type="button"
                      onClick={() => setNewCatType('income')}
                      className={`py-1.5 px-3 rounded-lg text-xs font-bold border ${
                        newCatType === 'income'
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                          : 'bg-[#0A0F1E] text-slate-400 border-slate-800'
                      }`}
                    >
                      Pemasukan
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Pilih Emoji</label>
                  <div className="flex flex-wrap gap-1.5">
                    {emojiList.map((em) => (
                      <button
                        key={em}
                        type="button"
                        onClick={() => setNewCatEmoji(em)}
                        className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm border ${
                          newCatEmoji === em
                            ? 'border-electric-500 bg-electric-500/20'
                            : 'border-slate-800 bg-[#0A0F1E]'
                        }`}
                      >
                        {em}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Pilih Warna</label>
                  <div className="flex items-center gap-2">
                    {colorList.map((col) => (
                      <button
                        key={col}
                        type="button"
                        onClick={() => setNewCatColor(col)}
                        className={`w-6 h-6 rounded-full border-2 ${
                          newCatColor === col ? 'border-white scale-110' : 'border-transparent'
                        }`}
                        style={{ backgroundColor: col }}
                      />
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-electric-600 hover:bg-electric-500 text-white font-bold text-xs shadow-glow-blue transition-all"
                  >
                    Tambah Kategori
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>

      {/* Global Modals */}
      <AddTransactionModal isOpen={showAddModal} onClose={() => setShowAddModal(false)} />
      <TelegramSimulatorModal isOpen={showTelegramModal} onClose={() => setShowTelegramModal(false)} />
      <PlanUpgradeModal isOpen={showUpgradeModal} onClose={() => setShowUpgradeModal(false)} />
    </div>
  );
}
