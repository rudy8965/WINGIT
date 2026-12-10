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
export const Sky: React.FC<{ mood: Mood; sx?: number; sy?: number; r?: number; h?: number; id?: string; lapis?: boolean }> = ({ mood, sx = 700, sy = 900, r = 700, h = 1500, id = 'sk', lapis = true }) => {
  const p = PAL[mood];
  return (<g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{p.stops.map(([o, c], i) => <stop key={i} offset={o} stopColor={c} />)}</linearGradient>
    <radialGradient id={id + 'g'} cx="50%" cy="50%" r="50%"><stop offset="0" stopColor={p.glow} stopOpacity="0.95" /><stop offset="0.25" stopColor={p.mid} stopOpacity="0.55" /><stop offset="1" stopColor={p.mid} stopOpacity="0" /></radialGradient></defs>
    <rect x={-400} y={-300} width={W + 800} height={h + 300} fill={`url(#${id})`} /><circle cx={sx} cy={sy} r={r} fill={`url(#${id}g)`} />
    {lapis && <Jauh mood={mood} />}</g>);
};
/** lapisan jauh: dua punggung bukit berkabut, deretan pohon, dusun kecil dengan jendela menyala, pita kabut */
export const Jauh: React.FC<{ mood: Mood }> = ({ mood }) => {
  const p = PAL[mood], night = mood === 'malam', haze = night ? '#2a3550' : mood === 'siang' ? '#a89878' : mood === 'dalam' ? '#9a6a30' : '#b25a22';
  const trees = Array.from({ length: 34 }, (_, i) => { const x = -60 + i * 36 + 14 * R(i, 1), y = 872 - 10 * sn(i * 0.7) - 6 * R(i, 2), h = 26 + 22 * R(i, 3); return <g key={i}><rect x={x - 1.2} y={y - h * 0.3} width={2.4} height={h * 0.5} fill={p.mid2} /><ellipse cx={x} cy={y - h * 0.55} rx={9 + 5 * R(i, 4)} ry={h * 0.55} fill={p.mid2} /></g>; });
  return (<g>
    <Ridge seed={31} y={820} amp={70} col={haze} step={170} x0={-800} x1={W + 1000} op={night ? 0.35 : 0.42} />
    <Ridge seed={33} y={880} amp={55} col={haze} step={140} x0={-800} x1={W + 1000} op={night ? 0.5 : 0.55} />
    <g opacity={0.8}>{trees}</g>
    {[120, 190, 250, 610, 680, 760, 930].map((x, i) => <Rumah key={i} x={x + 10 * R(i, 5)} y={880 + 6 * R(i, 6)} s={0.2} col={p.mid2} lit={night ? 1 : mood === 'dalam' ? 0 : 0.5} seed={i + 40} />)}
    <rect x={-400} y={850} width={W + 800} height={90} fill={haze} opacity={night ? 0.12 : 0.16} style={{ mixBlendMode: 'screen' }} />
  </g>);
};
/** pohon besar di tepi bingkai (lapisan depan) */
export const PohonDepan: React.FC<{ x: number; y: number; s?: number; col: string; flip?: boolean; seed?: number }> = ({ x, y, s = 1, col, flip, seed = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} fill={col}>
    <path d="M -26 0 Q -20 -240 -10 -480 L 12 -480 Q 22 -240 30 0 Z" /><path d="M 0 -300 Q 70 -340 130 -420 L 138 -412 Q 80 -340 8 -270 Z" /><path d="M -2 -380 Q -70 -420 -120 -500 L -112 -508 Q -60 -440 4 -350 Z" />
    {[[0, -560, 150, 100], [-110, -500, 100, 76], [120, -480, 110, 80], [60, -640, 90, 66], [-60, -620, 86, 62]].map(([cx, cy, rx, ry], i) => <ellipse key={i} cx={cx + 6 * R(seed + i, 1)} cy={cy} rx={rx} ry={ry} />)}
  </g>);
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
  <g style={{ filter: 'brightness(0.32) contrast(1.15)' }}><Tokoh {...PRE[topi ? 'petugas' : 'warga']} x={x} y={y} s={s * 0.19} dir={dir} t={t} sit={pose === 'duduk'} walk={pose === 'jalan' ? 1 : 0} /></g>
);

/** Lampu minyak (pelita) bergaya nyata: api bentuk tetesan dengan inti putih-kuning, sumbu, kaca cerobong, tabung minyak, nyala bergoyang dan berkedip tak beraturan. glow: jari-jari cahaya sekitar */
export const LampuMinyak: React.FC<{ x: number; y: number; s?: number; t: number; id: string; glow?: number; gantung?: boolean }> = ({ x, y, s = 1, t, id, glow = 520, gantung }) => {
  const f = 0.86 + 0.07 * sn(t * 11.3) + 0.05 * sn(t * 23.7 + 1.3) + 0.03 * sn(t * 41 + 4), sway = 3.2 * sn(t * 3.1) + 1.6 * sn(t * 7.7 + 2), hgt = 44 * (0.92 + 0.12 * sn(t * 9 + 0.5) + 0.05 * sn(t * 19));
  const flame = `M 0 0 C -10 -8 -10 ${-hgt * 0.55} ${sway * 0.4} ${-hgt} C ${10 + sway * 0.2} ${-hgt * 0.55} 10 -8 0 0 Z`;
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <radialGradient id={id + 'l'} cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#ffe9b0" stopOpacity="0.95" /><stop offset="0.18" stopColor="#ffbe5a" stopOpacity="0.55" /><stop offset="0.5" stopColor="#ff9030" stopOpacity="0.16" /><stop offset="1" stopColor="#ff7a20" stopOpacity="0" /></radialGradient>
      <radialGradient id={id + 'f'} cx="50%" cy="78%" r="70%"><stop offset="0" stopColor="#fffdf0" /><stop offset="0.35" stopColor="#ffe48a" /><stop offset="0.75" stopColor="#ff9f2e" /><stop offset="1" stopColor="#e8601a" stopOpacity="0.85" /></radialGradient>
      <filter id={id + 'b'} x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="1.4" /></filter>
    </defs>
    <circle cx={0} cy={-hgt * 0.45} r={glow * (0.94 + 0.06 * f)} fill={`url(#${id}l)`} opacity={f} />
    {/* tabung minyak */}
    <path d="M -34 40 Q -44 14 -22 8 L 22 8 Q 44 14 34 40 Z" fill="#0a0503" /><path d="M -18 8 L 18 8 L 14 0 L -14 0 Z" fill="#150a05" />
    <ellipse cx={-14} cy={22} rx={6} ry={9} fill="#ffcf80" opacity={0.18 * f} />
    {/* kaca cerobong */}
    <path d="M -16 0 Q -22 -34 -12 -62 Q -8 -92 -4 -96 L 4 -96 Q 8 -92 12 -62 Q 22 -34 16 0 Z" fill="#ffe0a0" opacity={0.13 + 0.05 * f} stroke="#ffe0a0" strokeOpacity={0.35} strokeWidth={1.4} />
    <rect x={-1.6} y={-4} width={3.2} height={7} fill="#1a0d06" />
    <ellipse cx={0} cy={-5} rx={5} ry={3.2} fill="#6f8fff" opacity={0.55} />
    <g filter={`url(#${id}b)`}><path d={flame} fill={`url(#${id}f)`} transform="translate(0 -3)" /></g>
    {gantung && <rect x={-1.5} y={-420} width={3} height={324} fill="#0a0503" />}
  </g>);
};
