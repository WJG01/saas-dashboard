import { NextResponse } from 'next/server';

export async function GET() {
  const days = 30;
  const now = new Date();
  let base = 1200;
  const points = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    base += (Math.random() - 0.42) * 90;
    base = Math.max(800, base);
    points.push({
      label: `${d.getMonth() + 1}/${d.getDate()}`,
      value: Math.round(base + Math.sin(i / 3) * 120 + 600),
    });
  }
  return NextResponse.json({ points });
}
