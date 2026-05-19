import { NextResponse } from 'next/server';

function jitter(base, pct) {
  const v = base * (1 + (Math.random() - 0.5) * pct);
  return Math.round(v);
}

export async function GET() {
  return NextResponse.json({
    mrr: jitter(48200, 0.06),
    mrrDelta: 8.4,
    activeUsers: jitter(2840, 0.04),
    usersDelta: 3.1,
    conversion: 24.6,
    conversionDelta: 1.7,
    churn: 2.3,
    churnDelta: -0.4,
  });
}
