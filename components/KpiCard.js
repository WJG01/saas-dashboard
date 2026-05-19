export default function KpiCard({ label, value, delta, invert = false }) {
  const positive = invert ? delta < 0 : delta > 0;
  const arrow = delta > 0 ? '▲' : delta < 0 ? '▼' : '·';
  return (
    <div className="card">
      <div className="kpi-label">{label}</div>
      <div className="kpi-value">{value}</div>
      <div className={`kpi-delta ${positive ? 'up' : 'down'}`}>
        {arrow} {Math.abs(delta)}% vs last month
      </div>
    </div>
  );
}
