import React from 'react';
import { rnd } from '../taliref/fig';

// Latar desa berlapis (parallax + perspektif udara: makin jauh makin terang/kabur). Koordinat dunia; gy = garis tanah.
const COL = { far: '#8a5a30', mid2: '#6a4020', mid: '#46280f', near: '#150c07' };

export const House: React.FC<{ x: number; y: number; s?: number; col: string; t: number; seed?: number; lit?: boolean; smoke?: boolean }> = ({ x, y, s = 1, col, t, seed = 0, lit = true, smoke = false }) => {
  const fl = 0.8 + 0.2 * Math.sin(t * 7 + seed * 3) * Math.sin(t * 3.1 + seed);
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-120} y={-120} width={240} height={120} fill={col} />
    {[-100, 100].map((px) => <rect key={px} x={px - 5} y={-128} width={10} height={128} fill={col} />)}
    <path d="M-175 -118 Q-150 -112 -128 -150 L-70 -230 L70 -230 L128 -150 Q150 -112 175 -118 L150 -128 L-150 -128 Z" fill={col} />
    <path d="M-92 -222 L-50 -290 Q0 -300 50 -290 L92 -222 Z" fill={col} />
    <path d="M-20 -292 L0 -322 L20 -292 Z" fill={col} />
    {lit && <g><rect x={-80} y={-92} width={36} height={44} fill="#ffcf7a" opacity={0.92 * fl} /><rect x={44} y={-92} width={36} height={44} fill="#ffcf7a" opacity={0.85 * fl} />
      <path d="M-20 0 L-20 -78 Q0 -92 20 -78 L20 0 Z" fill="#ffb454" opacity={0.7 * fl} />
      <rect x={-62} y={-92} width={2} height={44} fill={col} /><rect x={-80} y={-70} width={36} height={2} fill={col} /><rect x={62} y={-92} width={2} height={44} fill={col} /><rect x={44} y={-70} width={36} height={2} fill={col} />
      <ellipse cx={0} cy={-40} rx={150} ry={70} fill="#ffb454" opacity={0.08 * fl} /></g>}
    {smoke && <g fill="none" stroke="#f1d8a8" strokeWidth={9} strokeLinecap="round" opacity={0.18}>{[0, 1, 2].map((i) => { const k = (t * 0.2 + i / 3) % 1; return <path key={i} d={`M30 ${-300 - k * 20} q${20 * Math.sin(t + i)} -40 0 -80`} opacity={Math.sin(k * Math.PI)} transform={`translate(0 ${-k * 120})`} />; })}</g>}
  </g>);
};

export const Beringin: React.FC<{ x: number; y: number; s?: number; col: string; t: number; seed?: number }> = ({ x, y, s = 1, col, t, seed = 0 }) => (<g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-46 0 Q-30 -60 -26 -170 Q-20 -250 -10 -300 L18 -300 Q30 -230 30 -150 Q34 -50 56 0 Z" fill={col} />
  {Array.from({ length: 9 }, (_, i) => { const px = -90 + i * 24 + rnd(i + seed) * 10, ln = 130 + rnd(i + seed + 4) * 120, sw = Math.sin(t * 0.8 + i * 1.3 + seed) * 4; return <path key={i} d={`M${px} -300 Q${px + sw} ${-300 + ln * 0.5} ${px + sw * 1.6} ${-300 + ln}`} stroke={col} strokeWidth={3 + rnd(i) * 2} fill="none" />; })}
  {[[-120, -330, 90], [-40, -390, 105], [60, -380, 100], [140, -330, 88], [0, -320, 95], [-170, -300, 60], [190, -300, 62]].map(([cx, cy, r], i) => <circle key={i} cx={cx + Math.sin(t * 0.5 + i) * 2} cy={cy} r={r} fill={col} />)}
</g>);

export const Bamboo: React.FC<{ x: number; y: number; s?: number; col: string; t: number; seed?: number; n?: number }> = ({ x, y, s = 1, col, t, seed = 0, n = 7 }) => (<g transform={`translate(${x} ${y}) scale(${s})`}>
  {Array.from({ length: n }, (_, i) => { const h = 380 + rnd(i + seed) * 260, bx = (i - n / 2) * 20 + rnd(i + seed + 2) * 14, lean = (rnd(i + seed + 7) - 0.5) * 70 + Math.sin(t * 0.7 + i + seed) * 6;
    return <g key={i}><path d={`M${bx - 5} 0 Q${bx + lean * 0.3} ${-h * 0.5} ${bx + lean - 3} ${-h} L${bx + lean + 3} ${-h} Q${bx + lean * 0.3 + 5} ${-h * 0.5} ${bx + 5} 0 Z`} fill={col} />
      {[0.35, 0.55, 0.75, 0.9].map((k, j) => { const lx = bx + lean * k * k, ly = -h * k, d = j % 2 ? 1 : -1, sw = Math.sin(t * 1.4 + i + j) * 5; return <path key={j} d={`M${lx} ${ly} q${d * 40} ${-14 + sw} ${d * 74} ${14 + sw} q${-d * 40} ${-4} ${-d * 74} ${-10}`} fill={col} />; })}</g>; })}</g>);

export const Fence: React.FC<{ x0: number; x1: number; y: number; col: string }> = ({ x0, x1, y, col }) => (<g fill={col}>
  <rect x={x0} y={y - 70} width={x1 - x0} height={5} /><rect x={x0} y={y - 38} width={x1 - x0} height={5} />
  {Array.from({ length: Math.ceil((x1 - x0) / 34) }, (_, i) => <path key={i} d={`M${x0 + i * 34} ${y} L${x0 + i * 34} ${y - 92 - rnd(i) * 14} L${x0 + i * 34 + 14} ${y - 100 - rnd(i) * 14} L${x0 + i * 34 + 14} ${y} Z`} />)}</g>);

export const Lamp: React.FC<{ x: number; y: number; t: number; col: string }> = ({ x, y, t, col }) => { const fl = 0.85 + 0.15 * Math.sin(t * 9) * Math.sin(t * 4.3);
  return (<g transform={`translate(${x} ${y})`}><rect x={-4} y={-220} width={8} height={220} fill={col} /><path d="M-14 -220 L14 -220 L10 -262 L-10 -262 Z" fill={col} />
    <path d="M-8 -226 L8 -226 L6 -256 L-6 -256 Z" fill="#ffcf7a" opacity={fl} /><circle cx={0} cy={-240} r={150} fill="url(#lampg)" opacity={0.55 * fl} /></g>); };

export const Birds: React.FC<{ t: number; x: number; y: number; col: string }> = ({ t, x, y, col }) => (<g stroke={col} strokeWidth={3} fill="none" strokeLinecap="round">
  {Array.from({ length: 6 }, (_, i) => { const bx = x + ((t * 40 + i * 70) % 500) - 100, by = y + Math.sin(i * 2.1) * 40 + (i % 3) * 22, fl = Math.sin(t * 7 + i * 1.7) * 9;
    return <path key={i} d={`M${bx - 16} ${by - fl} Q${bx - 6} ${by - 6} ${bx} ${by} Q${bx + 6} ${by - 6} ${bx + 16} ${by - fl}`} />; })}</g>);

export const Fireflies: React.FC<{ t: number; cx: number; y: number; n?: number }> = ({ t, cx, y, n = 22 }) => (<g>
  {Array.from({ length: n }, (_, i) => { const px = cx - 700 + rnd(i + 11) * 1400 + Math.sin(t * 0.6 + i) * 30, py = y - 40 - rnd(i + 3) * 240 + Math.cos(t * 0.8 + i * 1.7) * 18, a = Math.max(0, Math.sin(t * 1.6 + i * 2.3));
    return <g key={i} opacity={a}><circle cx={px} cy={py} r={9} fill="#e8f28a" opacity={0.25} /><circle cx={px} cy={py} r={2.4} fill="#f6ffb0" /></g>; })}</g>);

/** Latar lengkap. c = {x,z} dari <Cam>. W,H = ukuran layar (untuk langit di ruang layar, gambar di luar Cam). */
export const Sky: React.FC<{ W: number; H: number; t: number }> = ({ W, H, t }) => (<g>
  <defs><linearGradient id="skg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1d0f12" /><stop offset=".35" stopColor="#6b3a22" /><stop offset=".7" stopColor="#d98d44" /><stop offset="1" stopColor="#f2c070" /></linearGradient>
    <radialGradient id="moong"><stop offset="0" stopColor="#fff0c4" stopOpacity=".9" /><stop offset=".4" stopColor="#f6c277" stopOpacity=".35" /><stop offset="1" stopColor="#f6c277" stopOpacity="0" /></radialGradient>
    <radialGradient id="lampg"><stop offset="0" stopColor="#ffcf7a" stopOpacity=".9" /><stop offset="1" stopColor="#ffb454" stopOpacity="0" /></radialGradient></defs>
  <rect width={W} height={H} fill="url(#skg)" />
  {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={rnd(i) * W} cy={rnd(i + 50) * H * 0.4} r={0.8 + rnd(i + 9) * 1.4} fill="#ffe9c0" opacity={(0.25 + rnd(i + 3) * 0.5) * (0.6 + 0.4 * Math.sin(t * 1.5 + i))} />)}
  <circle cx={W * 0.74} cy={H * 0.3} r={300} fill="url(#moong)" /><circle cx={W * 0.74} cy={H * 0.3} r={58} fill="#fff1c8" />
  {[[0.2, 0.18, 220], [0.5, 0.26, 300], [0.85, 0.14, 200]].map(([a, b, w], i) => <ellipse key={i} cx={((a * W + t * 8 * (i + 1)) % (W + 400)) - 200} cy={b * H} rx={w} ry={16} fill="#2a1410" opacity={0.35} />)}
</g>);

export const Village: React.FC<{ cx: number; z: number; gy: number; t: number }> = ({ cx, z, gy, t }) => {
  const span = 1100 / z; const vis = (k: number, p: number, step: number, f: (i: number, x: number) => React.ReactNode) => { const lo = Math.floor((cx * p - span) / step), hi = Math.ceil((cx * p + span) / step); const o: React.ReactNode[] = []; for (let i = lo; i <= hi; i++) o.push(f(i, i * step)); return o; };
  const L = (p: number, ch: React.ReactNode) => <g transform={`translate(${cx * (1 - p)} 0)`}>{ch}</g>;
  return (<g>
    {L(0.15, <g><path d={`M${cx * 0.15 - 1600} ${gy - 120} ${vis(0, 0.15, 260, (i, x) => `L${x} ${gy - 260 - rnd(i + 3) * 190} L${x + 130} ${gy - 130 - rnd(i + 8) * 90}`).join('')} L${cx * 0.15 + 1600} ${gy - 100} L${cx * 0.15 + 1600} ${gy + 100} L${cx * 0.15 - 1600} ${gy + 100} Z`} fill="#a8683a" opacity={0.55} /></g>)}
    {L(0.3, <g>{vis(0, 0.3, 430, (i, x) => rnd(i + 20) > 0.35 ? <House key={i} x={x} y={gy - 10} s={0.45} col={COL.far} t={t} seed={i} lit={rnd(i + 5) > 0.4} /> : <Beringin key={i} x={x} y={gy - 10} s={0.5} col={COL.far} t={t} seed={i} />)}</g>)}
    <rect x={cx - 2200} y={gy - 60} width={4400} height={140} fill="#f2c070" opacity={0.18} />
    {L(0.55, <g>{vis(0, 0.55, 560, (i, x) => { const r = rnd(i + 40); return r < 0.4 ? <House key={i} x={x} y={gy - 4} s={0.78} col={COL.mid2} t={t} seed={i + 9} smoke={r < 0.2} /> : r < 0.7 ? <Beringin key={i} x={x} y={gy - 4} s={0.8} col={COL.mid2} t={t} seed={i} /> : <Bamboo key={i} x={x} y={gy - 4} s={0.8} col={COL.mid2} t={t} seed={i} />; })}</g>)}
    <rect x={cx - 2200} y={gy - 30} width={4400} height={90} fill="#d98d44" opacity={0.16} />
  </g>);
};
export const Near: React.FC<{ cx: number; z: number; gy: number; t: number }> = ({ cx, z, gy, t }) => {
  const span = 1100 / z, lo = Math.floor((cx - span) / 700), hi = Math.ceil((cx + span) / 700);
  return (<g>
    <rect x={cx - 2200} y={gy} width={4400} height={600} fill={COL.near} /><rect x={cx - 2200} y={gy} width={4400} height={4} fill="#e0a762" opacity={0.4} />
    <path d={`M${cx - 2200} ${gy + 90} Q${cx} ${gy + 50} ${cx + 2200} ${gy + 90} L${cx + 2200} ${gy + 130} L${cx - 2200} ${gy + 130} Z`} fill="#2a190c" opacity={0.6} />
    {Array.from({ length: hi - lo + 1 }, (_, k) => { const i = lo + k, x = i * 700, r = rnd(i + 70); return (<g key={i}>
      <Fence x0={x - 260} x1={x + 40} y={gy + 6} col="#2e1a0c" />
      {r < 0.5 ? <Beringin x={x + 340} y={gy + 8} s={0.95} col="#3a2110" t={t} seed={i} /> : <Bamboo x={x + 340} y={gy + 8} s={1} col="#3a2110" t={t} seed={i} n={9} />}
      {i % 2 === 0 && <Lamp x={x + 130} y={gy + 6} t={t} col="#2e1a0c" />}</g>); })}
    {Array.from({ length: 70 }, (_, i) => { const gx = cx - 1100 + rnd(i) * 2200; return <path key={i} d={`M${gx} ${gy + 4} q${-8 + Math.sin(t * 1.5 + i) * 4} -26 ${-14 + Math.sin(t * 1.5 + i) * 6} -${34 + rnd(i + 2) * 22} q10 22 ${14 + Math.sin(t * 1.5 + i) * 6} ${34 + rnd(i + 2) * 22} Z`} fill={COL.near} />; })}
  </g>);
};
