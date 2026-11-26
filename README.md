# Kasva — Catat Keuangan Semudah Chat

> **Tagline**: Catat keuangan semudah chat — langsung dari Telegram kamu  
> **Deskripsi**: Kasva adalah aplikasi manajemen keuangan pribadi by FatherLab yang terintegrasi dengan Telegram Bot dan dilengkapi **AI Financial Advisor berbasis Google Gemini**.

---

## ⚡ Fitur Utama

### 1. Web App Dashboard Fintech Premium
- **Overview Dashboard (`/dashboard`)**:
  - 4 Stats Card: Saldo Total, Pemasukan Bulan Ini, Pengeluaran Bulan Ini, Budget Tersisa.
  - 3 Grafik Interaktif: Donut Chart per kategori, Bar Chart komparasi cashflow 6 bulan, Trend Line harian.
  - Budget Progress Bar dengan alert otomatis saat mendekati limit (80%) atau habis (100%).
  - Riwayat 10 transaksi teranyar dengan penanda sumber Telegram vs Web.
  - Onboarding checklist interaktif untuk pengguna baru.
- **Transaksi (`/dashboard/transactions`)**:
  - Filter lengkap (Periode, Kategori, Dompet, Tipe transaksi).
  - Pencarian instan (search bar).
  - Modal pencatatan Pemasukan, Pengeluaran, dan Transfer antar dompet.
  - Lampiran foto struk belanja.
  - Ekspor data transaksi ke **Excel (.xlsx)**.
- **Budgeting Bulanan (`/dashboard/budget`)**:
  - Atur alokasi dana per kategori.
  - Visualisasi progress bar dinamis (`safe`, `warning`, `exceeded`).
  - Riwayat performa budget bulan-bulan sebelumnya.
- **Laporan Keuangan (`/dashboard/reports`)**:
  - Ringkasan komprehensif, net savings, dan rasio tabungan.
  - Komparasi bulan ini vs bulan lalu.
  - Ekspor **Excel (.xlsx)** dan **PDF berformat rapi (.pdf)** menggunakan `jspdf` & `jspdf-autotable`.
- **Multi Wallet (`/dashboard/wallets`)**:
  - Kelola rekening bank (BCA, Mandiri), e-wallet (GoPay, OVO), dan uang tunai.
  - Total kekayaan bersih (*net worth*).
  - Transfer saldo antar dompet instan.
- **Pengaturan & Integrasi (`/dashboard/settings`)**:
  - **Tab Profil**: Nama, email, foto, mata uang utama (IDR).
  - **Tab Telegram Bot**: Panduan 4 langkah `@BotFather`, input token bot, dan tombol **Test Koneksi** dengan live status.
  - **Tab Reminder**: Toggle jadwal pengingat, frekuensi (1x, 2x, 3x sehari), time picker, dan preview pesan Telegram.
  - **Tab Kategori**: Kelola kategori default dan buat kategori kustom dengan emoji & pemilih warna.

### 2. Integrasi Telegram Bot & Natural Language
- Input transaksi natural dalam bahasa Indonesia:
  - *"beli bakso 15rb"* → tercatat otomatis sebagai pengeluaran makanan.
  - *"kopi kenangan 28k"* → tercatat sebagai pengeluaran makanan.
  - *"grab ke kantor 22.000"* → tercatat sebagai pengeluaran transportasi.
  - *"gajian 6.5jt"* → tercatat otomatis sebagai pemasukan gaji.
- Format balasan bot rapi dengan emoji, nama dompet, sisa saldo, dan progress bar visual budget (`[████████░░]`).
- Perintah instan bot:
  - `/saldo` — Cek saldo semua dompet.
  - `/hari ini` — Rekap transaksi hari ini.
  - `/minggu ini` — Rekap 7 hari terakhir.
  - `/bulan ini` — Rekap bulan berjalan & breakdown kategori.
  - `/budget` — Status pemakaian budget bulan ini.
  - `/laporan` — Link langsung ke laporan web app.
  - `/bantuan` — Daftar bantuan perintah bot.
- **Telegram Bot Live Simulator**:
  - Tersedia di dashboard melalui modal interaktif yang dapat diuji langsung di browser tanpa perlu akun Telegram riil!

### 3. AI Financial Advisor (Gemini)
- Berjalan otomatis secara proaktif mengevaluasi kebiasaan belanja pengguna:
  1. **Trigger 1**: Pengeluaran kategori melonjak > 50% dibanding minggu lalu.
  2. **Trigger 2**: Total pengeluaran bulan ini melampaui > 80% dari total pemasukan.
  3. **Trigger 3**: Pengeluaran tunggal besar yang menghabiskan > 20% budget kategori sekaligus.
- Memberikan analisa personal dan rekomendasi actionable.

---

## 💎 Tingkat Langganan (Subscription Plans)

| Fitur | Free Plan (Rp0) | Pro Plan (Rp29.000/bln) | Lifetime VIP (Rp299.000) |
|---|---|---|---|
| **Transaksi per Bulan** | Maksimal 50 transaksi | **Unlimited** | **Unlimited** |
| **Multi Wallet** | Maksimal 3 dompet | **Unlimited** | **Unlimited** |
| **Budget Kategori** | Maksimal 5 kategori | **Unlimited** | **Unlimited** |
| **Telegram Bot & Commands** | Ya | Ya | Ya |
| **AI Financial Advisor (Gemini)** | ❌ Nonaktif | **✅ Aktif Otomatis** | **✅ Aktif Otomatis** |
| **Reminder Harian Telegram** | 1x Default | **Kustom Jam & Frekuensi** | **Kustom Jam & Frekuensi** |
| **Export Data** | Excel (.xlsx) | **Excel (.xlsx) + PDF (.pdf)** | **Excel (.xlsx) + PDF (.pdf)** |
| **Masa Berlaku** | Selamanya | Bulanan / Tahunan | **Sekali Bayar Seumur Hidup** |

*Catatan: Tersedia **Plan Switcher** di bagian bawah sidebar dashboard untuk menguji perbedaan limitasi Free vs Pro secara instan.*

---

## 🗄️ Database & Skema Supabase

Skema PostgreSQL lengkap didefinisikan di:
- [`supabase/migrations/001_initial_schema.sql`](./supabase/migrations/001_initial_schema.sql)
- [`supabase/schema.sql`](./supabase/schema.sql)

### Tabel yang Tersedia:
1. `profiles`: Data akun, paket langganan, token Telegram bot, dan preferensi reminder.
2. `wallets`: Rekening dan dompet digital dengan saldo dan status dompet utama.
3. `categories`: Kategori default dan custom dengan emoji dan warna unik.
4. `budgets`: Alokasi anggaran bulanan per kategori per periode `YYYY-MM`.
5. `transactions`: Riwayat transaksi (income, expense, transfer) dengan relasi wallet dan kategori.
6. `ai_advice_logs`: Log analisa dan saran keuangan dari Gemini AI Advisor.

### Fitur Keamanan & Trigger:
- **Row Level Security (RLS)** diaktifkan pada seluruh tabel.
- **Trigger `on_auth_user_created`**: Otomatis membuatkan profil dan dompet awal (Cash, BCA, GoPay) saat user mendaftar.
- **Trigger `trg_update_wallet_balance`**: Menyesuaikan saldo dompet otomatis saat transaksi ditambah atau dihapus.

---

## 🚀 Panduan Menjalankan Proyek Secara Lokal

### Prasyarat:
- Node.js versi 18+ (direkomendasikan v20+)
- npm / yarn / pnpm

### 1. Clone & Masuk ke Folder Proyek:
```bash
cd kasva
```

### 2. Konfigurasi Environment Variable:
Salin file `.env.example` menjadi `.env.local`:
```bash
cp .env.example .env.local
```
Isi variabel berikut:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# Opsional untuk bot riil
TELEGRAM_BOT_TOKEN=
TELEGRAM_WEBHOOK_SECRET=

# Opsional untuk Gemini AI
GEMINI_API_KEY=
```
*(Catatan: Kasva dilengkapi sistem penyimpanan lokal dan demo mode otomatis sehingga aplikasi tetap berfungsi penuh 100% meskipun kredensial cloud belum diisi).*

### 3. Jalankan Server Development:
```bash
npm run dev
```
Buka browser di [http://localhost:3000](http://localhost:3000).

---

## 📱 Panduan Uji Coba Cepat (Tester Guide)

1. **Uji Landing Page**:
   - Buka `/` untuk melihat hero section, mesh gradient, interactive dashboard preview, pricing switcher, dan FAQ accordion.
2. **Uji Otentikasi**:
   - Buka `/auth/login`, klik tombol **Autofill Demo** (*budi.santoso@gmail.com*), lalu klik **Masuk ke Akun**.
3. **Uji Simulasi Telegram Bot**:
   - Di dashboard, klik tombol hijau mengambang **Tes Telegram Bot** di sudut kanan bawah.
   - Ketik pesan natural seperti:
     - `"beli bakso 15rb"`
     - `"kopi kenangan 28k"`
     - `"gajian 6.5jt"`
     - `"/saldo"`
     - `"/budget"`
   - Perhatikan saldo dashboard dan progress budget terupdate secara instan!
4. **Uji Pembatasan Plan (Free vs Pro)**:
   - Klik **Ubah Plan** di bagian bawah sidebar kiri untuk beralih antara Free, Pro, dan Lifetime.
   - Pada Free Plan, fitur Export PDF dan AI Advisor akan dikunci, dan kuota transaksi dibatasi 50 transaksi.
   - Pada Pro Plan, semua fitur terbuka penuh.
5. **Uji Ekspor Laporan**:
   - Buka `/dashboard/reports`, coba klik **Export Excel (.xlsx)** dan **Export PDF (.pdf)**.
