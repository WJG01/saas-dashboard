'use client';

import { useEffect, useRef, useState } from 'react';

const TIPS = [
  "Psst — your MRR is up. Nice work!",
  "Tip: trial conversions love a follow-up email on day 3.",
  "Need a hand? Tap me and ask anything.",
  "Churn ticked down this week. Keep it going!",
  "Looks like a great day to ship something tiny.",
];

export default function CuteAgent({ userName }) {
  const [open, setOpen] = useState(false);
  const [bubble, setBubble] = useState(null);
  const [msg, setMsg] = useState(`Hi ${userName || 'there'}! I'm Nimi 👀 your dashboard buddy.`);
  const [thinking, setThinking] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    const show = () => {
      const tip = TIPS[Math.floor(Math.random() * TIPS.length)];
      setBubble(tip);
      timerRef.current = setTimeout(() => setBubble(null), 4500);
    };
    const initial = setTimeout(show, 1500);
    const loop = setInterval(show, 14000);
    return () => {
      clearTimeout(initial);
      clearInterval(loop);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function askAgent(prompt) {
    setThinking(true);
    setMsg('Thinking…');
    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, user: userName }),
      });
      const data = await res.json();
      setMsg(data.reply);
    } catch {
      setMsg("Hmm, I couldn't reach my brain. Try again?");
    } finally {
      setThinking(false);
    }
  }

  return (
    <div className="agent-root">
      {bubble && !open && (
        <div className="agent-bubble">
          {bubble}
          <span className="tail" />
        </div>
      )}

      {open && (
        <div className="agent-panel" role="dialog" aria-label="Nimi assistant">
          <h4>Nimi · your assistant</h4>
          <div className="sub">Ask for a summary, a tip, or some encouragement.</div>
          <div className="agent-msg">{msg}</div>
          <div className="agent-row">
            <button className="btn secondary" disabled={thinking} onClick={() => askAgent('summary')}>Summary</button>
            <button className="btn secondary" disabled={thinking} onClick={() => askAgent('tip')}>Tip</button>
            <button className="btn" disabled={thinking} onClick={() => askAgent('cheer')}>Cheer me up</button>
          </div>
        </div>
      )}

      <button
        className="agent"
        aria-label={open ? 'Close assistant' : 'Open assistant'}
        onClick={() => { setOpen((v) => !v); setBubble(null); }}
      >
        <span className="sparkle s1" />
        <span className="sparkle s2" />
        <span className="sparkle s3" />
        <span className="mouth" />
      </button>
    </div>
  );
}
