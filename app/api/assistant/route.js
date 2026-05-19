import { NextResponse } from 'next/server';

const REPLIES = {
  summary: [
    "Today: MRR is trending up ~8%, churn dipped 0.4 points. Solid week.",
    "Your active users are climbing steadily — keep the onboarding emails warm.",
    "Quick read: revenue chart is up and to the right. No red flags right now.",
  ],
  tip: [
    "Try a 'why we're different' line on the pricing page — small wins compound.",
    "Tag your top 10 customers and check in personally this week.",
    "Annual plans with a 2-month discount usually beat monthly + coupon.",
  ],
  cheer: [
    "You're doing great. Truly. Even the dashboard is glowing about it ✨",
    "Building a SaaS is hard. You showed up today. That counts a lot.",
    "Tiny progress is still progress. I'm cheering for you!",
  ],
  default: [
    "I'm just a demo, but I love that you said hi.",
    "Hmm, I don't have an answer for that yet — try Summary, Tip, or Cheer.",
  ],
};

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

export async function POST(req) {
  const { prompt = '', user = '' } = await req.json().catch(() => ({}));
  await new Promise((r) => setTimeout(r, 350 + Math.random() * 400));
  const key = REPLIES[prompt] ? prompt : 'default';
  let reply = pick(REPLIES[key]);
  if (user && key !== 'default') reply = `${user}, ${reply.charAt(0).toLowerCase()}${reply.slice(1)}`;
  return NextResponse.json({ reply });
}
