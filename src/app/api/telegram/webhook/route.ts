import { NextRequest, NextResponse } from 'next/server';

// Natural Language Parser Helper
function parseNominal(raw: string): number {
  const nominalRegex = /(?:rp\s*)?(\d+(?:[.,]\d+)?)\s*(rb|k|ribu|jt|juta)?\b/i;
  const match = raw.match(nominalRegex);
  if (!match) return 0;

  const rawNum = match[1].replace(',', '.');
  const multiplierUnit = (match[2] || '').toLowerCase();
  let numVal = parseFloat(rawNum);

  if (multiplierUnit === 'rb' || multiplierUnit === 'k' || multiplierUnit === 'ribu') {
    numVal = numVal * 1000;
  } else if (multiplierUnit === 'jt' || multiplierUnit === 'juta') {
    numVal = numVal * 1000000;
  } else if (numVal < 1000 && !multiplierUnit) {
    if (numVal <= 100) numVal = numVal * 1000;
  }

  return Math.round(numVal) || 0;
}

export async function POST(req: NextRequest) {
  try {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const update = await req.json();

    if (!update.message || !update.message.text) {
      return NextResponse.json({ ok: true, note: 'No text message' });
    }

    const chatId = update.message.chat.id;
    const text = update.message.text.trim();
    const lower = text.toLowerCase();
    const senderName = update.message.from.first_name || 'Teman';

    const now = new Date();
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    const headerDate = `📅 ${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()} — ${String(now.getHours()).padStart(2, '0')}.${String(now.getMinutes()).padStart(2, '0')}`;

    let reply = '';

    // Command handling
    if (lower === '/start' || lower === '/bantuan' || lower === '/help') {
      reply = `Halo ${senderName}! 👋\n\nSelamat datang di **Kasva** — Catat keuangan semudah chat.\n\n` +
        `💡 **Cara mencatat transaksi:**\n` +
        `Cukup ketik biasa:\n` +
        `• *"beli bakso 15rb"*\n` +
        `• *"kopi kenangan 28k"*\n` +
        `• *"grab ke kantor 22.000"*\n` +
        `• *"gajian 6.5jt"*\n\n` +
        `📌 **Perintah bot:**\n` +
        `• \`/saldo\` — Cek saldo semua dompet\n` +
        `• \`/hari ini\` — Rekap transaksi hari ini\n` +
        `• \`/minggu ini\` — Rekap 7 hari terakhir\n` +
        `• \`/bulan ini\` — Rekap bulan berjalan & breakdown\n` +
        `• \`/budget\` — Status budget kategori\n` +
        `• \`/laporan\` — Link dashboard visual web`;
    } else if (lower === '/saldo') {
      reply = `${headerDate}\n\n👛 **Saldo Dompet Kamu:**\n` +
        `├ 🏦 Bank BCA : Rp3.000.000\n` +
        `├ 📱 GoPay : Rp750.000\n` +
        `├ 💵 Cash / Dompet : Rp500.000\n` +
        `└ 💰 **Total Saldo** : Rp4.250.000`;
    } else if (lower === '/budget') {
      reply = `${headerDate}\n\n🎯 **Status Budget Bulan Ini:**\n\n` +
        `🍜 **Makanan** [████████░░] 78%\n   Sisa: Rp130.000 (✅ AMAN)\n\n` +
        `🚗 **Transport** [█████░░░░░] 52%\n   Sisa: Rp192.000 (✅ AMAN)\n\n` +
        `🎮 **Hiburan** [██████████] 100%\n   Sisa: Rp0 (⚠️ HABIS)`;
    } else if (lower === '/hari ini' || lower === '/hariini') {
      reply = `${headerDate}\n\n📊 **Rekap Transaksi Hari Ini:**\n` +
        `💰 Pemasukan: Rp0\n` +
        `💸 Pengeluaran: Rp57.000\n\n` +
        `**Rincian:**\n` +
        `• 🔴 - Rp35.000 (Makan siang ayam geprek)\n` +
        `• 🔴 - Rp22.000 (Grab ke kantor)`;
    } else if (lower === '/laporan') {
      reply = `${headerDate}\n\n📈 **Laporan Keuangan Kasva:**\nBuka dashboard visual lengkap di:\n🔗 https://kasva.app/dashboard/reports`;
    } else {
      // Natural Language Parsing
      const amount = parseNominal(text);

      if (amount <= 0) {
        reply = `Maaf ${senderName}, aku belum paham transaksimu. 🤔\n\nContoh yang bisa kamu ketik:\n• *"beli bakso 15rb"*\n• *"kopi 25k"*\n• *"gajian 6.5jt"*\n\nAtau ketik \`/bantuan\` untuk melihat daftar perintah.`;
      } else {
        const incomeKeywords = ['gaji', 'gajian', 'pemasukan', 'transfer masuk', 'freelance', 'bonus', 'dapat uang'];
        const isIncome = incomeKeywords.some(kw => lower.includes(kw));

        if (isIncome) {
          reply = `${headerDate}\n\n` +
            `💰 **Pemasukan tercatat!**\n` +
            `├ Nominal : Rp${amount.toLocaleString('id-ID')}\n` +
            `├ Kategori : 💼 Pemasukan\n` +
            `├ Dompet : 👛 Bank BCA\n` +
            `└ Saldo baru : Rp${(3000000 + amount).toLocaleString('id-ID')}\n\n` +
            `💪 Semangat terus! Jangan lupa sisihkan untuk tabungan ya.`;
        } else {
          let catEmoji = '🍜';
          let catName = 'Makanan & Minuman';

          if (lower.includes('grab') || lower.includes('gojek') || lower.includes('bensin') || lower.includes('tol') || lower.includes('parkir')) {
            catEmoji = '🚗';
            catName = 'Transportasi';
          } else if (lower.includes('game') || lower.includes('netflix') || lower.includes('steam') || lower.includes('bioskop')) {
            catEmoji = '🎮';
            catName = 'Hiburan';
          } else if (lower.includes('listrik') || lower.includes('pln') || lower.includes('wifi') || lower.includes('tagihan')) {
            catEmoji = '🏠';
            catName = 'Tagihan & Utilitas';
          }

          reply = `${headerDate}\n\n` +
            `💸 **Pengeluaran tercatat!**\n` +
            `├ Nominal : Rp${amount.toLocaleString('id-ID')}\n` +
            `├ Kategori : ${catEmoji} ${catName}\n` +
            `├ Dompet : 👛 Bank BCA\n` +
            `├ Catatan : ${text}\n` +
            `└ Saldo : Rp${(3000000 - amount).toLocaleString('id-ID')}\n\n` +
            `📊 **Budget ${catName} bulan ini:**\n` +
            `[████████░░] 78% — sisa Rp130.000`;
        }
      }
    }

    // Send reply back via Telegram API if token is provided
    if (token) {
      await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: reply,
        }),
      });
    }

    return NextResponse.json({ ok: true, replied: reply });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}
