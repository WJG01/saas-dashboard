import { NextResponse } from 'next/server';

export async function POST(req) {
  const { email, password } = await req.json().catch(() => ({}));
  if (!email || !password) {
    return NextResponse.json({ error: 'Email and password required.' }, { status: 400 });
  }
  if (password.length < 4) {
    return NextResponse.json({ error: 'Password is too short.' }, { status: 400 });
  }
  const res = NextResponse.json({ ok: true, user: { email } });
  res.cookies.set('nimbus_session', encodeURIComponent(email), {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set('nimbus_session', '', { path: '/', maxAge: 0 });
  return res;
}
