import React from 'react';
import { rnd } from '../taliref/fig';
import { Beringin, Bamboo, Fence, Lamp, Birds, Fireflies, House } from './Scene';

export type Theme = 'sawah' | 'hutan' | 'makam';
type P = { cx: number; z: number; gy: number; t: number };
const vis = (cx: number, z: number, p: number, step: number, f: (i: number, x: number) => React.ReactNode) => { const sp = 1200 / z, lo = Math.floor((cx * p - sp) / step), hi = Math.ceil((cx * p + sp) / step), o: React.ReactNode[] = []; for (let i = lo; i <= hi; i++) o.push(f(i, i * step)); return o; };
const L = (cx: number, p: number, ch: React.ReactNode) => <g transform={`translate(${cx * (1 - p)} 0)`}>{ch}</g>;
const Fog: React.FC<{ cx: number; y: number; h: number; col: string; op: number; t: number; sp?: number }> = ({ cx, y, h, col, op, t, sp = 1 }) => (<g opacity={op}>{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={cx - 1200 + i * 800 + Math.sin(t * 0.15 * sp + i) * 120} cy={y + i * 8} rx={620} ry={h} fill={col} />)}</g>);

const Dangau: React.FC<{ x: number; y: number; s?: number; col: string; lit?: boolean }> = ({ x, y, s = 1, col, lit }) => (<g transform={`translate(${x} ${y}) scale(${s})`}>
  {[-60, 60].map((p) => <rect key={p} x={p - 5} y={-100} width={10} height={100} fill={col} />)}<rect x={-80} y={-110} width={160} height={10} fill={col} />
  <path d="M-110 -118 L0 -200 L110 -118 Z" fill={col} />{lit && <rect x={-40} y={-170} width={28} height={30} fill="#ffcf7a" opacity={0.0} />}
  <rect x={-8} y={-110} width={6} height={110} fill={col} transform="rotate(14 0 0)" /></g>);
export const Scarecrow: React.FC<{ x: number; y: number; s?: number; col: string; t: number }> = ({ x, y, s = 1, col, t }) => (<g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t * 1.1 + x) * 2} 0 0)`}>
  <rect x={-3} y={-150} width={6} height={150} fill={col} /><rect x={-50} y={-120} width={100} height={5} fill={col} /><circle cx={0} cy={-160} r={14} fill={col} /><path d="M-26 -172 L26 -172 L0 -206 Z" fill={col} />
  <path d={`M-14 -118 L14 -118 L20 -60 L-20 -60 Z`} fill={col} /><path d={`M-50 -118 q-6 ${22 + Math.sin(t * 2) * 4} 4 40`} stroke={col} strokeWidth={3} fill="none" /></g>);
const Stalks: React.FC<{ x: number; y: number; t: number; col: string; n?: number }> = ({ x, y, t, col, n = 5 }) => (<g stroke={col} strokeWidth={2.5} fill="none" strokeLinecap="round">{Array.from({ length: n }, (_, i) => { const sw = Math.sin(t * 1.3 + x * 0.02 + i) * 8, h = 70 + rnd(i + x) * 40; return <path key={i} d={`M${x + i * 5} ${y} q${10 + sw * 0.5} ${-h * 0.5} ${28 + sw} ${-h}`} />; })}</g>);

export const Nisan: React.FC<{ x: number; y: number; s?: number; col: string; kind: number }> = ({ x, y, s = 1, col, kind }) => (<g transform={`translate(${x} ${y}) scale(${s})`}>
  {kind === 0 && <path d="M-26 0 L-26 -80 Q0 -112 26 -80 L26 0 Z" fill={col} />}
  {kind === 1 && <g><rect x={-8} y={-130} width={16} height={130} fill={col} /><rect x={-34} y={-104} width={68} height={14} fill={col} /></g>}
  {kind === 2 && <path d="M-22 0 L-22 -70 L0 -112 L22 -70 L22 0 Z" fill={col} />}
  {kind === 3 && <g><rect x={-60} y={-26} width={120} height={26} fill={col} /><rect x={-40} y={-50} width={80} height={24} fill={col} /></g>}</g>);
const Cungkup: React.FC<{ x: number; y: number; s?: number; col: string }> = ({ x, y, s = 1, col }) => (<g transform={`translate(${x} ${y}) scale(${s})`}>
  {[-70, 70].map((p) => <rect key={p} x={p - 5} y={-120} width={10} height={120} fill={col} />)}<rect x={-80} y={-26} width={160} height={26} fill={col} />
  <path d="M-110 -118 L-60 -190 L60 -190 L110 -118 Z" fill={col} /><path d="M-50 -190 L0 -240 L50 -190 Z" fill={col} /></g>);
const Branch = (x: number, y: number, a: number, len: number, d: number, seed: number, t: number, col: string, out: React.ReactNode[]) => {
  if (d === 0) return; const sw = Math.sin(t * 0.6 + seed + d) * 0.012 * (5 - d), x2 = x + Math.cos(a + sw) * len, y2 = y + Math.sin(a + sw) * len;
  out.push(<line key={out.length} x1={x} y1={y} x2={x2} y2={y2} stroke={col} strokeWidth={d * 3.2} strokeLinecap="round" />);
  const n = d > 2 ? 2 : 2; for (let k = 0; k < n; k++) Branch(x2, y2, a + (k ? 0.5 : -0.55) + (rnd(seed + d * 3 + k) - 0.5) * 0.5, len * (0.72 + rnd(seed + d + k) * 0.1), d - 1, seed + k * 7 + d, t, col, out);
};
export const DeadTree: React.FC<{ x: number; y: number; s?: number; col: string; t: number; seed?: number }> = ({ x, y, s = 1, col, t, seed = 0 }) => { const o: React.ReactNode[] = []; Branch(0, 0, -Math.PI / 2 + (rnd(seed) - 0.5) * 0.2, 120, 6, seed, t, col, o); return <g transform={`translate(${x} ${y}) scale(${s})`}>{o}</g>; };
export const Crow: React.FC<{ x: number; y: number; col: string; t: number; s?: number }> = ({ x, y, col, t, s = 1 }) => (<g transform={`translate(${x} ${y}) scale(${s})`} fill={col}><ellipse cx={0} cy={-14} rx={20} ry={12} /><circle cx={16} cy={-26} r={9} /><path d="M24 -27 L38 -24 L24 -21 Z" /><path d={`M-14 -20 L-34 ${-16 + Math.sin(t * 0.7 + x) * 1} L-14 -8 Z`} /></g>);
const Candle: React.FC<{ x: number; y: number; t: number; col: string }> = ({ x, y, t, col }) => { const f = 0.8 + 0.2 * Math.sin(t * 11 + x) * Math.sin(t * 5.3); return (<g transform={`translate(${x} ${y})`}><circle cx={0} cy={-26} r={46} fill="url(#lampg)" opacity={0.5 * f} /><rect x={-5} y={-20} width={10} height={20} fill={col} /><path d={`M0 ${-24 - 6 * f} q5 8 0 14 q-5 -6 0 -14Z`} fill="#ffcf7a" /></g>); };
const Trunk: React.FC<{ x: number; y: number; w: number; h: number; col: string; t: number; seed: number }> = ({ x, y, w, h, col, t, seed }) => (<g>
  <path d={`M${x - w} ${y} Q${x - w * 0.5} ${y - h * 0.5} ${x - w * 0.4} ${y - h} L${x + w * 0.4} ${y - h} Q${x + w * 0.5} ${y - h * 0.5} ${x + w * 1.2} ${y} Z`} fill={col} />
  {[0.5, 0.75, 1].map((k, i) => { const dir = i % 2 ? 1 : -1; return <path key={i} d={`M${x} ${y - h * k} q${dir * 90} ${-30 + Math.sin(t * 0.5 + seed + i) * 4} ${dir * 150} ${-60}`} stroke={col} strokeWidth={w * 0.35} fill="none" strokeLinecap="round" />; })}
  {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M${x - w * 0.8 + i * w * 0.5} ${y - h * 0.9} q${Math.sin(t * 0.9 + i + seed) * 6} 120 ${Math.sin(t * 0.9 + i) * 8} ${160 + rnd(seed + i) * 120}`} stroke={col} strokeWidth={3} fill="none" />)}</g>);
const Canopy: React.FC<{ x: number; y: number; s: number; col: string }> = ({ x, y, s, col }) => (<g fill={col}>{[[-90, 0, 80], [0, -40, 100], [90, -5, 85], [40, 30, 70], [-50, 35, 65]].map(([a, b, r], i) => <circle key={i} cx={x + a * s} cy={y + b * s} r={r * s} />)}</g>);

const SKY: Record<Theme, [string, string, string, string]> = { sawah: ['#3a2048', '#d86a5a', '#ffc078', '#fff0c0'], hutan: ['#04121a', '#12303a', '#3c6a62', '#d8fff0'], makam: ['#0d0716', '#2c2040', '#7a5e82', '#f4ecd8'] };
export const Sky2: React.FC<{ W: number; H: number; t: number; theme: Theme }> = ({ W, H, t, theme }) => { const [a, b, c, m] = SKY[theme]; const sun = theme === 'sawah';
  return (<g><defs><linearGradient id="s2g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset=".5" stopColor={b} /><stop offset="1" stopColor={c} /></linearGradient>
    <radialGradient id="s2m"><stop offset="0" stopColor={m} stopOpacity=".9" /><stop offset=".4" stopColor={m} stopOpacity=".25" /><stop offset="1" stopColor={m} stopOpacity="0" /></radialGradient>
    <radialGradient id="lampg"><stop offset="0" stopColor="#ffcf7a" stopOpacity=".9" /><stop offset="1" stopColor="#ffb454" stopOpacity="0" /></radialGradient></defs>
    <rect width={W} height={H} fill="url(#s2g)" />
    {!sun && Array.from({ length: 55 }, (_, i) => <circle key={i} cx={rnd(i) * W} cy={rnd(i + 50) * H * 0.45} r={0.8 + rnd(i + 9) * 1.5} fill="#f2ecff" opacity={(0.2 + rnd(i + 3) * 0.5) * (0.6 + 0.4 * Math.sin(t * 1.5 + i))} />)}
    <circle cx={W * (sun ? 0.68 : 0.72)} cy={H * (sun ? 0.5 : 0.28)} r={sun ? 420 : 330} fill="url(#s2m)" /><circle cx={W * (sun ? 0.68 : 0.72)} cy={H * (sun ? 0.5 : 0.28)} r={sun ? 96 : 54} fill={sun ? '#fff2c8' : m} />
    {[[0.2, 0.2, 240], [0.55, 0.12, 320], [0.85, 0.24, 220]].map(([x, y, w], i) => <ellipse key={i} cx={((x * W + t * 6 * (i + 1)) % (W + 500)) - 250} cy={y * H} rx={w} ry={18} fill={sun ? '#a04a52' : '#0a0612'} opacity={0.4} />)}</g>); };

export const World2: React.FC<P & { theme: Theme }> = ({ cx, z, gy, t, theme }) => {
  if (theme === 'sawah') return (<g>
    {L(cx, 0.12, <path d={`M${cx * 0.12 - 1800} ${gy - 60} Q${cx * 0.12 - 1200} ${gy - 330} ${cx * 0.12 - 700} ${gy - 120} Q${cx * 0.12 - 200} ${gy - 420} ${cx * 0.12 + 400} ${gy - 140} Q${cx * 0.12 + 900} ${gy - 300} ${cx * 0.12 + 1800} ${gy - 80} L${cx * 0.12 + 1800} ${gy + 80} L${cx * 0.12 - 1800} ${gy + 80} Z`} fill="#a85a62" opacity={0.7} />)}
    {L(cx, 0.28, <g>{vis(cx, z, 0.28, 360, (i, x) => rnd(i + 2) > 0.45 ? <g key={i} transform={`translate(${x} ${gy - 20})`}><rect x={-4} y={-170} width={8} height={170} fill="#7a3a3a" /><path d="M0 -170 q-60 -10 -70 30 M0 -170 q60 -10 70 30 M0 -170 q-30 -40 -64 -34 M0 -170 q30 -40 64 -34" stroke="#7a3a3a" strokeWidth={6} fill="none" /></g> : <House key={i} x={x} y={gy - 20} s={0.4} col="#7a3a3a" t={t} seed={i} lit={false} />)}</g>)}
    {L(cx, 0.55, <g>{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${cx * 0.55 - 1800} ${gy - 120 + k * 26} ${vis(cx, z, 0.55, 140, (i, x) => `Q${x + 70} ${gy - 140 + k * 26 + Math.sin(i * 1.7 + k) * 10} ${x + 140} ${gy - 120 + k * 26}`).join(' ')} L${cx * 0.55 + 1800} ${gy + 100} L${cx * 0.55 - 1800} ${gy + 100} Z`} fill={k % 2 ? '#6a5a1e' : '#8a7424'} opacity={0.9} />)}
      {vis(cx, z, 0.55, 520, (i, x) => rnd(i + 5) > 0.3 ? <Dangau key={i} x={x} y={gy - 30} s={0.9} col="#3a2410" /> : <Scarecrow key={i} x={x} y={gy - 20} s={0.8} col="#3a2410" t={t} />)}</g>)}
    <rect x={cx - 2400} y={gy - 80} width={4800} height={100} fill="#ffd08a" opacity={0.2} />
    <rect x={cx - 2400} y={gy} width={4800} height={600} fill="#1c1008" /><rect x={cx - 2400} y={gy} width={4800} height={4} fill="#e0a762" opacity={0.45} />
    {vis(cx, z, 1, 90, (i, x) => <Stalks key={i} x={x} y={gy + 4} t={t} col="#2a1a0c" n={4} />)}
    {vis(cx, z, 1, 900, (i, x) => <g key={i}><Palm2 x={x + 200} y={gy + 6} t={t} /></g>)}
    <Birds t={t} x={cx - 600} y={gy - 520} col="#2a1410" /></g>);
  if (theme === 'hutan') return (<g>
    {L(cx, 0.15, <g>{vis(cx, z, 0.15, 90, (i, x) => <Trunk key={i} x={x} y={gy} w={10 + rnd(i) * 8} h={330 + rnd(i + 1) * 260} col="#2e5650" t={t} seed={i} />)}</g>)}
    <Fog cx={cx} y={gy - 80} h={90} col="#9fd8c8" op={0.28} t={t} />
    {L(cx, 0.35, <g>{vis(cx, z, 0.35, 260, (i, x) => <g key={i}><Trunk x={x} y={gy} w={18 + rnd(i + 3) * 10} h={420 + rnd(i + 2) * 200} col="#1f423e" t={t} seed={i + 4} /><Canopy x={x} y={gy - 520 - rnd(i) * 80} s={1.2} col="#1f423e" /></g>)}</g>)}
    <Fog cx={cx} y={gy - 40} h={110} col="#bff0de" op={0.3} t={t} sp={1.5} />
    {L(cx, 0.62, <g>{vis(cx, z, 0.62, 520, (i, x) => rnd(i + 8) > 0.4 ? <Trunk key={i} x={x} y={gy} w={34} h={560} col="#132c2a" t={t} seed={i + 9} /> : <Bamboo key={i} x={x} y={gy} s={0.9} col="#132c2a" t={t} seed={i} n={8} />)}</g>)}
    <rect x={cx - 2400} y={gy} width={4800} height={600} fill="#0a1816" /><rect x={cx - 2400} y={gy} width={4800} height={4} fill="#7fd0b8" opacity={0.35} />
    <Fog cx={cx} y={gy - 10} h={50} col="#d8fff0" op={0.18} t={t} sp={2} />
    {vis(cx, z, 1, 160, (i, x) => rnd(i + 20) > 0.5 ? <g key={i} transform={`translate(${x} ${gy + 6})`}><path d="M-3 0 L-3 -22 L3 -22 L3 0Z" fill="#0a1816" /><path d="M-16 -22 Q0 -46 16 -22 Z" fill="#0a1816" /><circle cx={0} cy={-30} r={22} fill="url(#lampg)" opacity={0.18 + 0.1 * Math.sin(t * 2 + i)} /></g> : null)}
    <Fireflies t={t} cx={cx} y={gy} n={30} /></g>);
  return (<g>
    {L(cx, 0.15, <g><path d={`M${cx * 0.15 - 1800} ${gy - 80} Q${cx * 0.15 - 900} ${gy - 260} ${cx * 0.15} ${gy - 100} T${cx * 0.15 + 1800} ${gy - 120} L${cx * 0.15 + 1800} ${gy + 80} L${cx * 0.15 - 1800} ${gy + 80} Z`} fill="#4a3a58" opacity={0.8} />{vis(cx, z, 0.15, 520, (i, x) => <DeadTree key={i} x={x} y={gy - 90} s={0.9} col="#3a2c48" t={t} seed={i + 2} />)}</g>)}
    <Fog cx={cx} y={gy - 70} h={80} col="#c8b8d8" op={0.25} t={t} />
    {L(cx, 0.4, <g>{vis(cx, z, 0.4, 300, (i, x) => rnd(i + 6) > 0.8 ? <Cungkup key={i} x={x} y={gy - 8} s={1} col="#35283f" /> : <Nisan key={i} x={x + rnd(i) * 40} y={gy - 8} s={0.9 + rnd(i + 3) * 0.3} col="#35283f" kind={Math.floor(rnd(i + 1) * 4)} />)}</g>)}
    <Fog cx={cx} y={gy - 30} h={90} col="#d8c8e8" op={0.28} t={t} sp={1.6} />
    {L(cx, 0.7, <g>{vis(cx, z, 0.7, 380, (i, x) => <g key={i}><Nisan x={x} y={gy - 4} s={1.3} col="#271c30" kind={Math.floor(rnd(i + 4) * 4)} />{rnd(i + 9) > 0.55 && <Crow x={x + 4} y={gy - 150} col="#0d0816" t={t} />}</g>)}</g>)}
    <rect x={cx - 2400} y={gy} width={4800} height={600} fill="#120c18" /><rect x={cx - 2400} y={gy} width={4800} height={4} fill="#b8a0d0" opacity={0.35} />
    {vis(cx, z, 1, 900, (i, x) => <g key={i}><DeadTree x={x + 380} y={gy + 8} s={1.5} col="#241a2c" t={t} seed={i + 5} /></g>)}
    {vis(cx, z, 1, 300, (i, x) => rnd(i + 30) > 0.5 ? <Candle key={i} x={x} y={gy + 4} t={t} col="#c8b898" /> : null)}
    <Fog cx={cx} y={gy + 4} h={36} col="#e0d0f0" op={0.2} t={t} sp={2} /></g>);
};
const Palm2: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (<g transform={`translate(${x} ${y})`}><path d="M-9 0 Q-30 -200 0 -400 L14 -400 Q-8 -200 12 0 Z" fill="#2e1a0c" />
  {Array.from({ length: 8 }, (_, i) => { const a = (-165 + i * 21 + Math.sin(t * 0.9 + i) * 3) * Math.PI / 180; return <path key={i} d={`M6 -400 Q${6 + Math.cos(a) * 110} ${-420 + Math.sin(a) * 60} ${6 + Math.cos(a) * 200} ${-400 + Math.sin(a) * 90 + 60}`} stroke="#2e1a0c" strokeWidth={7} fill="none" strokeLinecap="round" />; })}</g>);
