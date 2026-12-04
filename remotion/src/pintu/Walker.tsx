import React from 'react';
const R = Math.PI / 180;
const pt = (x: number, y: number, a: number, L: number): [number, number] => [x - L * Math.sin(a * R), y + L * Math.cos(a * R)]; // a>0 = ke depan (arah kiri)
const line = (p: [number, number][], w: number, c: string) => <polyline points={p.map(q => q.join(',')).join(' ')} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;

// Siluet orang berjalan tampak samping, menghadap kiri. Origin = telapak kaki (tanah). Tinggi ±520.
export const Walker: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; lantern?: boolean; flip?: boolean; lean?: number; fl?: number; cap?: boolean }> = ({ x, y, s = 1, t, c = '#0a0705', lantern = true, flip, lean = 4, fl = 1, cap = true }) => {
  const p = t * Math.PI * 2, bob = Math.abs(Math.sin(p)) * 6;
  const hip: [number, number] = [0, -250 + bob], sh: [number, number] = [10 - lean, -430 + bob];
  const leg = (ph: number) => { const a = 26 * Math.sin(p + ph), bend = Math.max(0, Math.sin(p + ph + 1.4)) * 40; const k = pt(hip[0], hip[1], a, 130), an = pt(k[0], k[1], a - bend + 6, 125); return { k, an, a }; };
  const L1 = leg(0), L2 = leg(Math.PI);
  const sw = 22 * Math.sin(p);
  const e1 = pt(sh[0], sh[1], 28, 95), h1 = pt(e1[0], e1[1], 78, 90); // lengan depan memegang lampu
  const e2 = pt(sh[0], sh[1], -sw, 95), h2 = pt(e2[0], e2[1], -sw + 12, 90);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {line([hip, L2.k, L2.an], 40, c)}<ellipse cx={L2.an[0] - 20} cy={L2.an[1] + 4} rx={32} ry={12} fill={c} />
      {line([sh, e2, h2], 30, c)}
      <path d={`M${sh[0] + 34} ${sh[1] - 8} Q${sh[0] + 52} ${sh[1] + 130} ${hip[0] + 44} ${hip[1] + 24} L${hip[0] - 46} ${hip[1] + 28} Q${sh[0] - 56} ${sh[1] + 120} ${sh[0] - 38} ${sh[1] - 10} Q${sh[0]} ${sh[1] - 34} ${sh[0] + 34} ${sh[1] - 8} Z`} fill={c} />
      <rect x={sh[0] - 14} y={sh[1] - 52} width={30} height={46} rx={10} fill={c} />
      <ellipse cx={sh[0] - 2} cy={sh[1] - 88} rx={36} ry={44} fill={c} /><path d={`M${sh[0] - 36} ${sh[1] - 84} l-14 14 l12 6 Z`} fill={c} />
      {cap ? <path d={`M${sh[0] - 42} ${sh[1] - 100} Q${sh[0] - 4} ${sh[1] - 150} ${sh[0] + 38} ${sh[1] - 100} L${sh[0] + 38} ${sh[1] - 88} L${sh[0] - 54} ${sh[1] - 94} Z`} fill={c} /> : <path d={`M${sh[0] - 38} ${sh[1] - 92} Q${sh[0] - 6} ${sh[1] - 142} ${sh[0] + 36} ${sh[1] - 98} Q${sh[0] + 10} ${sh[1] - 110} ${sh[0] - 38} ${sh[1] - 92} Z`} fill={c} />}
      {line([hip, L1.k, L1.an], 44, c)}<ellipse cx={L1.an[0] - 20} cy={L1.an[1] + 4} rx={34} ry={13} fill={c} />
      {line([sh, e1, h1], 32, c)}
      {lantern && <g transform={`translate(${h1[0]} ${h1[1]})`}><defs><radialGradient id="wl"><stop offset="0" stopColor="#ffc060" stopOpacity="0.95" /><stop offset="0.25" stopColor="#f09030" stopOpacity="0.45" /><stop offset="1" stopColor="#f09030" stopOpacity="0" /></radialGradient></defs>
        <circle cy={44} r={160 * fl} fill="url(#wl)" /><path d="M0 -4 v18" stroke={c} strokeWidth={5} /><rect x={-14} y={14} width={28} height={44} rx={5} fill="#ffcf7a" /><rect x={-17} y={10} width={34} height={7} fill="#0a0705" /><rect x={-17} y={56} width={34} height={7} fill="#0a0705" /></g>}
    </g>
  );
};
