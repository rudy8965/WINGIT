import React from 'react';
import { Tokoh } from '../kelir/tokoh';
import { PRE } from '../v2/cast';
export const W = 1080, H = 1920;
export const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const sm = (u: number) => { const x = cl(u); return x * x * (3 - 2 * x); };
export const mix = (a: number, b: number, u: number) => a + (b - a) * u;
export const R = (a: number, b = 0) => { const x = Math.sin(a * 127.1 + b * 311.7 + 11.3) * 43758.5453; return x - Math.floor(x); };
export const sn = Math.sin;
export type Mood = 'senja' | 'siang' | 'dalam' | 'malam';
export const PAL: Record<Mood, { stops: [number, string][]; top: string; mid: string; low: string; glow: string; far: string; mid2: string; near: string; ink: string; kabut: string }> = {
  senja: { stops: [[0, '#1E0A03'], [0.17, '#3E1606'], [0.34, '#963C12'], [0.52, '#C4581C'], [0.68, '#823410'], [0.84, '#341508'], [1, '#0C0502']], top: '#3E1606', mid: '#C4581C', low: '#823410', glow: '#FF872D', far: '#6a2c0e', mid2: '#481C08', near: '#261006', ink: '#0C0502', kabut: '#481C08' },
  siang: { stops: [[0, '#463E32'], [0.22, '#82765F'], [0.45, '#CDBE9B'], [0.62, '#B9AC91'], [0.82, '#3C3226'], [1, '#0E0B08']], top: '#82765F', mid: '#CDBE9B', low: '#B9AC91', glow: '#E8DDBA', far: '#7a6e58', mid2: '#3C3226', near: '#1c150f', ink: '#0E0B08', kabut: '#555544' },
  dalam: { stops: [[0, '#5A3714'], [0.2, '#A06428'], [0.4, '#CD9142'], [0.6, '#C08036'], [0.8, '#1C0D05'], [1, '#080402']], top: '#A06428', mid: '#CD9142', low: '#C08036', glow: '#FFBE5A', far: '#7a4418', mid2: '#1C0D05', near: '#080402', ink: '#080402', kabut: '#5A3714' },
  malam: { stops: [[0, '#0D0B0A'], [0.2, '#282421'], [0.4, '#38342F'], [0.6, '#2C2928'], [0.8, '#16130F'], [1, '#060504']], top: '#282421', mid: '#38342F', low: '#2C2928', glow: '#3C4B64', far: '#2C2928', mid2: '#16130F', near: '#060504', ink: '#060504', kabut: '#3C4B64' },
};
export const Sky: React.FC<{ mood: Mood; sx?: number; sy?: number; r?: number; h?: number; id?: string }> = ({ mood, sx = 700, sy = 900, r = 700, h = 1500, id = 'sk' }) => {
  const p = PAL[mood];
  return (<g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{p.stops.map(([o, c], i) => <stop key={i} offset={o} stopColor={c} />)}</linearGradient>
    <radialGradient id={id + 'g'} cx="50%" cy="50%" r="50%"><stop offset="0" stopColor={p.glow} stopOpacity="0.95" /><stop offset="0.25" stopColor={p.mid} stopOpacity="0.55" /><stop offset="1" stopColor={p.mid} stopOpacity="0" /></radialGradient></defs>
    <rect x={-400} y={-300} width={W + 800} height={h + 300} fill={`url(#${id})`} /><circle cx={sx} cy={sy} r={r} fill={`url(#${id}g)`} /></g>);
};
/** punggung bukit halus */
export const Ridge: React.FC<{ seed: number; y: number; amp: number; col: string; x0?: number; x1?: number; step?: number; op?: number }> = ({ seed, y, amp, col, x0 = -500, x1 = W + 500, step = 140, op = 1 }) => {
  const pts: [number, number][] = []; for (let x = x0; x <= x1 + step; x += step) pts.push([x, y - amp * (0.25 + 0.75 * R(seed + x / step, 3)) - amp * 0.4 * sn(x / 260 + seed)]);
  let d = `M ${x0} 2300 L ${pts[0][0]} ${pts[0][1]}`; for (let i = 1; i < pts.length; i++) { const [px, py] = pts[i - 1], [qx, qy] = pts[i]; d += ` Q ${px} ${py} ${(px + qx) / 2} ${(py + qy) / 2}`; }
  return <path d={d + ` L ${x1 + step} 2300 Z`} fill={col} opacity={op} />;
};
/** rumah panggung siluet. y = dasar tiang. lit: 0..1 jendela menyala */
export const Rumah: React.FC<{ x: number; y: number; s?: number; col: string; lit?: number; glow?: string; flip?: boolean; seed?: number; asap?: number; t?: number }> = ({ x, y, s = 1, col, lit = 0, glow = '#ffd58a', flip, seed = 1, asap = 0, t = 0 }) => {
  const fl = lit * (0.88 + 0.12 * sn(t * 6 + seed * 3));
  return (<g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {lit > 0 && <><defs><radialGradient id={`rg${seed}`} cx="50%" cy="50%" r="50%"><stop offset="0" stopColor={glow} stopOpacity="0.5" /><stop offset="1" stopColor={glow} stopOpacity="0" /></radialGradient></defs><ellipse cx={0} cy={-170} rx={230} ry={180} fill={`url(#rg${seed})`} opacity={fl} /></>}
    <g fill={col}>{[-108, -66, -22, 22, 66, 108].map((a) => <rect key={a} x={a - 4} y={-92} width={8} height={92} />)}<rect x={-132} y={-102} width={264} height={12} />
      <rect x={-122} y={-232} width={244} height={132} /><path d="M -158 -226 L 0 -326 L 158 -226 L 138 -220 L 0 -296 L -138 -220 Z" /><rect x={-4} y={-338} width={8} height={30} opacity={0} />
      <path d="M -122 -102 L -140 -92 L -140 -86 L -122 -90 Z" /></g>
    {[-72, 28].map((a, i) => <rect key={i} x={a} y={-196} width={44} height={50} fill={glow} opacity={fl} />)}<rect x={86} y={-200} width={34} height={98} fill={glow} opacity={fl * 0.8} />
    {asap > 0 && <path d={`M 40 -318 Q ${28 + 14 * sn(t * 0.9 + seed)} -380 44 -440 Q ${64 + 12 * sn(t * 0.7)} -500 40 -560`} fill="none" stroke={col} strokeWidth={14} opacity={0.35 * asap} strokeLinecap="round" />}
  </g>);
};
export const Rumput: React.FC<{ x0: number; x1: number; y: number; col: string; seed?: number; h?: number }> = ({ x0, x1, y, col, seed = 1, h = 40 }) => (<g stroke={col} strokeWidth={2.4} fill="none" strokeLinecap="round">{Array.from({ length: Math.round((x1 - x0) / 14) }, (_, i) => { const x = x0 + i * 14 + R(i, seed) * 10, hh = h * (0.5 + R(i, seed + 3)); return <path key={i} d={`M ${x} ${y} Q ${x + 4} ${y - hh * 0.6} ${x + (R(i, seed + 5) - 0.5) * 16} ${y - hh}`} />; })}</g>);
/** orang siluet kecil */
export const Orang: React.FC<{ x: number; y: number; s?: number; col: string; dir?: 1 | -1; pose?: 'berdiri' | 'duduk' | 'jalan'; t?: number; pucat?: boolean; topi?: boolean; who?: string }> = ({ x, y, s = 1, dir = 1, pose = 'berdiri', t = 0, topi }) => (
  <Tokoh {...PRE[topi ? 'petugas' : 'warga']} x={x} y={y} s={s * 0.19} dir={dir} t={t} sit={pose === 'duduk'} walk={pose === 'jalan' ? 1 : 0} />
);
