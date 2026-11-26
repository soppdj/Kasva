import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { token } = await req.json();

    if (!token || typeof token !== 'string') {
      return NextResponse.json({ ok: false, error: 'Token bot tidak boleh kosong' }, { status: 400 });
    }

    // Call Telegram getMe API
    const response = await fetch(`https://api.telegram.org/bot${token}/getMe`, {
      method: 'GET',
    });

    const data = await response.json();

    if (!data.ok) {
      return NextResponse.json({
        ok: false,
        error: data.description || 'Token bot Telegram tidak valid.',
      }, { status: 400 });
    }

    return NextResponse.json({
      ok: true,
      bot: {
        id: data.result.id,
        first_name: data.result.first_name,
        username: data.result.username,
      },
    });
  } catch (err: any) {
    return NextResponse.json({
      ok: false,
      error: err.message || 'Gagal menghubungi server Telegram.',
    }, { status: 500 });
  }
}
