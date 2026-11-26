import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { userName, monthlyIncome, monthlyExpense, categorySpents, customQuestion } = await req.json();

    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey) {
      // Call Google Gemini API
      const prompt = `Kamu adalah AI Financial Advisor pintar dari aplikasi Kasva untuk pengguna di Indonesia.
Nama pengguna: ${userName || 'Teman'}
Pemasukan bulan ini: Rp${(monthlyIncome || 0).toLocaleString('id-ID')}
Pengeluaran bulan ini: Rp${(monthlyExpense || 0).toLocaleString('id-ID')}
Rincian per kategori: ${JSON.stringify(categorySpents || {})}
Pertanyaan khusus: ${customQuestion || 'Berikan analisa kesehatan keuangan bulan ini dan rekomendasi penghematan.'}

Berikan respon singkat, bersahabat, namun sangat tajam dan actionable dalam format berikut:
🤖 Financial Advisor
Hei [nama]! [analisa ringkas 2-3 kalimat]

💡 Saran: [1-2 langkah spesifik dan actionable]`;

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 300,
          },
        }),
      });

      const data = await response.json();
      const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text;

      if (aiText) {
        return NextResponse.json({ ok: true, advice: aiText });
      }
    }

    // Default intelligent rule-based fallback
    const expRatio = monthlyIncome > 0 ? (monthlyExpense / monthlyIncome) : 0.5;
    const ratioPct = Math.round(expRatio * 100);

    let advice = `🤖 Financial Advisor\nHei ${userName || 'Teman'}! Total pengeluaranmu bulan ini sudah mencapai ${ratioPct}% dari pemasukan.\n\n💡 Saran: Prioritaskan pos pengeluaran primer dan simpan minimal 20% langsung ke dompet tabungan saat awal bulan.`;

    return NextResponse.json({ ok: true, advice });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}
