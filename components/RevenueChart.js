'use client';

export default function RevenueChart({ data }) {
  const W = 720;
  const H = 240;
  const padL = 36, padR = 12, padT = 14, padB = 26;

  const xs = data.map((_, i) => i);
  const ys = data.map((d) => d.value);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const rangeY = Math.max(1, maxY - minY);

  const x = (i) => padL + (i / (data.length - 1)) * (W - padL - padR);
  const y = (v) => padT + (1 - (v - minY) / rangeY) * (H - padT - padB);

  const linePath = data.map((d, i) => `${i === 0 ? 'M' : 'L'} ${x(i).toFixed(1)} ${y(d.value).toFixed(1)}`).join(' ');
  const areaPath = `${linePath} L ${x(data.length - 1).toFixed(1)} ${H - padB} L ${x(0).toFixed(1)} ${H - padB} Z`;

  const yTicks = 4;
  const tickVals = Array.from({ length: yTicks + 1 }, (_, i) => minY + (rangeY * i) / yTicks);
  const xTickEvery = Math.ceil(data.length / 6);

  return (
    <div className="chart">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7c5cff" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#7c5cff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7c5cff" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>

        {tickVals.map((tv, i) => {
          const yy = y(tv);
          return (
            <g key={i}>
              <line className="grid" x1={padL} y1={yy} x2={W - padR} y2={yy} />
              <text className="axis" x={8} y={yy + 3}>${Math.round(tv).toLocaleString()}</text>
            </g>
          );
        })}

        {data.map((d, i) =>
          i % xTickEvery === 0 ? (
            <text key={i} className="axis" x={x(i)} y={H - 8} textAnchor="middle">{d.label}</text>
          ) : null
        )}

        <path className="area" d={areaPath} />
        <path className="line" d={linePath} />
        {data.map((d, i) => (
          i === data.length - 1 ? <circle key={i} className="dot" cx={x(i)} cy={y(d.value)} r="4" /> : null
        ))}
      </svg>
    </div>
  );
}
