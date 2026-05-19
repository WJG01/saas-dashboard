'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import KpiCard from '@/components/KpiCard';
import RevenueChart from '@/components/RevenueChart';
import CuteAgent from '@/components/CuteAgent';

export default function DashboardClient({ email }) {
  const router = useRouter();
  const [metrics, setMetrics] = useState(null);
  const [revenue, setRevenue] = useState(null);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      fetch('/api/metrics').then((r) => r.json()),
      fetch('/api/revenue').then((r) => r.json()),
    ]).then(([m, r]) => {
      if (cancelled) return;
      setMetrics(m);
      setRevenue(r);
    });
    return () => { cancelled = true; };
  }, []);

  async function logout() {
    await fetch('/api/login', { method: 'DELETE' });
    router.push('/login');
  }

  const name = email.split('@')[0];

  return (
    <div className="shell">
      <aside className="side">
        <div className="brand">
          <div className="brand-dot" />
          <div className="brand-name">Nimbus</div>
        </div>
        <nav className="nav">
          <a className="active" href="#">Overview</a>
          <a href="#">Customers</a>
          <a href="#">Invoices</a>
          <a href="#">Integrations</a>
          <a href="#">Settings</a>
        </nav>
        <div className="side-foot">v0.1 · demo build</div>
      </aside>

      <main className="main">
        <div className="topbar">
          <h2>Welcome back, {name}</h2>
          <div>
            <span className="user-chip">
              <span className="avatar" />
              {email}
            </span>
            <button className="logout" onClick={logout}>Sign out</button>
          </div>
        </div>

        <div className="kpis">
          {metrics ? (
            <>
              <KpiCard label="MRR" value={`$${metrics.mrr.toLocaleString()}`} delta={metrics.mrrDelta} />
              <KpiCard label="Active users" value={metrics.activeUsers.toLocaleString()} delta={metrics.usersDelta} />
              <KpiCard label="Trial conversions" value={`${metrics.conversion}%`} delta={metrics.conversionDelta} />
              <KpiCard label="Churn" value={`${metrics.churn}%`} delta={metrics.churnDelta} invert />
            </>
          ) : (
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="card"><div className="skeleton" style={{ height: 64 }} /></div>
            ))
          )}
        </div>

        <div className="card chart-card">
          <div className="chart-head">
            <h3>Revenue · last 30 days</h3>
            <span className="chip">USD</span>
          </div>
          {revenue ? (
            <RevenueChart data={revenue.points} />
          ) : (
            <div className="skeleton" style={{ height: 240 }} />
          )}
        </div>

        <CuteAgent userName={name} />
      </main>
    </div>
  );
}
