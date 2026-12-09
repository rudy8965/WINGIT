import React from 'react';
import { staticFile } from 'remotion';
// Desa Sebelum Magrib V2 — dasar visual baru (16:9). Tidak mengimpor adegan video lain.
export const W = 1920, H = 1080;
export const sn = Math.sin;
export const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const sm = (u: number) => { const x = cl(u); return x * x * (3 - 2 * x); };
export const mixc = (a: number, b: number, u: number) => a + (b - a) * u;
export const R = (a: number, b = 0) => { const x = Math.sin(a * 127.1 + b * 311.7 + 11.3) * 43758.5453; return x - Math.floor(x); };

// ---- kamera: z (zoom), fx/fy (titik fokus), cx/cy (geser), fd (kedalaman yang tajam), rk (kuat blur luar fokus)
export type CamState = { z: number; fx: number; fy: number; cx: number; cy: number; fd: number; rk: number; t: number };
export const CamCtx = React.createContext<CamState>({ z: 1, fx: 960, fy: 540, cx: 0, cy: 0, fd: 1, rk: 0, t: 0 });
// d: kedalaman lapisan. 0.2 sangat jauh, 1 tengah, 1.6 depan. Lapisan jauh bergeser dan membesar lebih sedikit (paralaks).
export const Layer: React.FC<{ d: number; children?: React.ReactNode }> = ({ d, children }) => {
  const c = React.useContext(CamCtx);
  const sl = 1 + (c.z - 1) * d, k = sl / c.z, tx = c.fx + (c.cx * (1 - d)) / c.z - k * c.fx, ty = c.fy + (c.cy * (1 - d)) / c.z - k * c.fy;
  const b = c.rk > 0 ? Math.min(14, Math.abs(d - c.fd) * c.rk) : 0;
  return <g transform={`translate(${tx} ${ty}) scale(${k})`} style={b > 0.5 ? { filter: `blur(${b.toFixed(1)}px)` } : undefined}>{children}</g>;
};

export const Defs: React.FC = () => (<defs>
  <pattern id="vgr" width="256" height="256" patternUnits="userSpaceOnUse"><image href={staticFile('kgrain.png')} width="256" height="256" /></pattern>
  <radialGradient id="vvig" cx="50%" cy="46%" r="78%"><stop offset="0.5" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#010208" stopOpacity="0.82" /></radialGradient>
  <linearGradient id="vfade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#010208" stopOpacity="0" /><stop offset="1" stopColor="#010208" stopOpacity="0.88" /></linearGradient>
  <radialGradient id="vwarm" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#fff1c0" stopOpacity="0.95" /><stop offset="0.28" stopColor="#ffc462" stopOpacity="0.5" /><stop offset="1" stopColor="#ff9a30" stopOpacity="0" /></radialGradient>
  <radialGradient id="vcold" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#d6e4ff" stopOpacity="0.8" /><stop offset="0.4" stopColor="#7c9cdc" stopOpacity="0.28" /><stop offset="1" stopColor="#7c9cdc" stopOpacity="0" /></radialGradient>
  <filter id="vrim" x="-20%" y="-10%" width="140%" height="120%"><feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0.88  0 0 0 0 0.93  0 0 0 0 1  0 0 0 1 0" result="w" /><feOffset in="w" dx="-3" dy="3" result="o" /><feComposite in="w" in2="o" operator="out" result="e" /><feGaussianBlur in="e" stdDeviation="1.1" result="e1" /><feGaussianBlur in="e" stdDeviation="3.5" result="e2" /><feColorMatrix in="e2" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.45 0" result="e3" /><feMerge><feMergeNode in="e3" /><feMergeNode in="e1" /></feMerge></filter>
</defs>);
export const Finish: React.FC = () => (<g><rect width={W} height={H} fill="url(#vgr)" opacity={0.8} /><rect width={W} height={H} fill="url(#vvig)" /><rect y={H - 250} width={W} height={250} fill="url(#vfade)" /></g>);

// ---- elemen dasar
export const Bintang: React.FC<{ t: number; n?: number; h?: number; k?: number }> = ({ t, n = 60, h = 460, k = 1 }) => (<g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={-200 + R(i, 1) * (W + 400)} cy={R(i, 2) * h} r={0.9 + R(i, 3) * 1.6} fill="#e4ecff" opacity={k * (0.2 + 0.55 * R(i, 4) * (0.65 + 0.35 * sn(t * 1.7 + i)))} />)}</g>);
export const Bulan: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 56 }) => (<g><circle cx={x} cy={y} r={r * 3.2} fill="url(#vcold)" opacity={0.3} /><circle cx={x} cy={y} r={r} fill="#c4d0ea" opacity={0.85} /><circle cx={x - r * 0.3} cy={y - r * 0.2} r={r * 0.22} fill="#a2b0d0" opacity={0.5} /></g>);
export const Punggung: React.FC<{ seed: number; y: number; amp: number; col: string; step?: number; x0?: number; x1?: number }> = ({ seed, y, amp, col, step = 110, x0 = -400, x1 = W + 400 }) => {
  const pts: [number, number][] = []; for (let x = x0; x <= x1 + step; x += step) pts.push([x, y - amp * (0.3 + 0.7 * R(seed + x / step, 3)) - amp * 0.35 * sn(x / 300 + seed)]);
  let d = `M ${x0} ${H + 200} L ${pts[0][0]} ${pts[0][1]}`; for (let i = 1; i < pts.length; i++) { const [px, py] = pts[i - 1], [qx, qy] = pts[i]; d += ` Q ${px} ${py} ${(px + qx) / 2} ${(py + qy) / 2}`; }
  return <path d={d + ` L ${x1 + step} ${H + 200} Z`} fill={col} />;
};
export const Bambu: React.FC<{ x: number; y: number; s?: number; col: string; seed?: number; t?: number }> = ({ x, y, s = 1, col, seed = 1, t = 0 }) => (<g transform={`translate(${x} ${y}) scale(${s})`}>{[0, 1, 2, 3, 4].map((i) => { const h = 520 + R(seed, i) * 260, lean = (R(seed, i + 9) - 0.5) * 70 + 8 * sn(t * 0.7 + i + seed); return (<g key={i}><path d={`M ${i * 22 - 44} 0 Q ${i * 22 - 44 + lean * 0.3} ${-h * 0.5} ${i * 22 - 44 + lean} ${-h}`} stroke={col} strokeWidth={9 - i * 0.6} fill="none" />{[0.3, 0.52, 0.74, 0.9].map((u, j) => <g key={j}><ellipse cx={i * 22 - 44 + lean * u} cy={-h * u} rx={34} ry={4} fill={col} transform={`rotate(${(j % 2 ? 24 : -24) + 6 * sn(t + j + i)} ${i * 22 - 44 + lean * u} ${-h * u})`} /></g>)}</g>); })}</g>);
export const Awan: React.FC<{ t: number; y: number; col: string; op?: number; sp?: number }> = ({ t, y, col, op = 0.5, sp = 6 }) => (<g opacity={op}>{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={((R(i, 1) * 2400 + t * sp * (0.6 + R(i, 2))) % 2800) - 400} cy={y + R(i, 3) * 80} rx={220 + R(i, 4) * 160} ry={16 + R(i, 5) * 12} fill={col} />)}</g>);
export const Kabut: React.FC<{ t: number; k?: number; y?: number }> = ({ t, k = 1, y = 700 }) => { const d1 = (t * 16) % 3840, d2 = (t * 7) % 3840; return (<g style={{ mixBlendMode: 'screen' }}><g opacity={0.2 * k}><image href={staticFile('kkabut.png')} x={-d2} y={y - 80} width={3840} height={520} /><image href={staticFile('kkabut.png')} x={-d2 + 3840} y={y - 80} width={3840} height={520} /></g><g opacity={0.3 * k}><image href={staticFile('kkabut.png')} x={-d1} y={y + 110} width={3840} height={520} /><image href={staticFile('kkabut.png')} x={-d1 + 3840} y={y + 110} width={3840} height={520} /></g></g>); };
export const Api: React.FC<{ x: number; y: number; s?: number; t: number; i?: number }> = ({ x, y, s = 1, t, i = 0 }) => { const f = 0.85 + 0.15 * sn(t * 11 + i * 3) * sn(t * 4.3 + i); return (<g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={0} cy={-10} rx={130 * f} ry={110 * f} fill="url(#vwarm)" opacity={0.8} /><path d={`M 0 0 Q ${-14 * f} ${-26} ${-4 * f} ${-52 * f} Q 4 ${-34} ${12 * f} ${-14} Q 14 ${-4} 0 0 Z`} fill="#ffb347" /><path d={`M 0 0 Q ${-7} ${-14} ${-1} ${-30 * f} Q 5 ${-14} 0 0 Z`} fill="#fff4c4" /></g>); };
// orang siluet gaya baru: badan berkain, kepala bulat; pucat = wajah kapur
export const Orang: React.FC<{ x: number; y: number; s?: number; col?: string; duduk?: boolean; pucat?: boolean; dir?: 1 | -1; kopiah?: boolean; kipas?: boolean; t?: number; i?: number; rim?: boolean; ibu?: boolean }> = ({ x, y, s = 1, col = '#04050a', duduk, pucat, dir = 1, kopiah, kipas, t = 0, i = 0, rim, ibu }) => {
  const hy = duduk ? -112 : -166, body = (<g fill={col}>{duduk ? <g><ellipse cx={0} cy={hy} rx={15} ry={18} /><path d="M -21 -94 Q -27 -56 -22 -34 L 42 -30 L 44 0 L 22 0 L 18 -22 L -24 -22 L -22 0 L -36 0 L -38 -62 Z" /></g> : <g><ellipse cx={0} cy={hy} rx={15} ry={18} /><path d={ibu ? 'M -22 -146 Q -30 -90 -26 -50 L -30 0 L 30 0 L 26 -50 Q 30 -90 22 -146 Z' : 'M -20 -146 Q -26 -90 -20 -66 L -18 0 L -4 0 L 0 -60 L 4 0 L 18 0 L 20 -66 Q 26 -90 20 -146 Z'} /></g>}{kopiah && <path d={`M -15 ${hy - 6} L -13 ${hy - 24} L 13 ${hy - 24} L 15 ${hy - 6} Z`} />}{kipas && <g transform={`translate(26 ${hy + 40}) rotate(${-30 + 22 * sn(t * 4 + i)})`}><path d="M 0 0 L -4 -34 Q 0 -44 4 -34 Z" /></g>}</g>);
  return (<g transform={`translate(${x} ${y}) scale(${dir * s} ${s})`}>{rim && <g filter="url(#vrim)">{body}</g>}{body}{pucat && <ellipse cx={3} cy={hy} rx={10.5} ry={13.5} fill="#cfd3dc" opacity={0.78} />}</g>);
};
export const Bocah: React.FC<{ x: number; y: number; s?: number; t: number; i?: number; col?: string; pucat?: boolean }> = ({ x, y, s = 1, t, i = 0, col = '#04050a', pucat }) => { const b = Math.abs(sn(t * 5 + i * 2)) * 14 * s; return (<g transform={`translate(${x + 40 * sn(t * 0.8 + i)} ${y - b}) scale(${s})`} fill={col}><ellipse cx={0} cy={-84} rx={12} ry={14} /><path d="M -13 -70 L 13 -70 L 15 -30 L 5 -30 L 3 0 L -3 0 L -5 -30 L -15 -30 Z" /><path d={`M -13 -66 L -34 ${-86 + 20 * sn(t * 6 + i)}`} stroke={col} strokeWidth={6} /><path d={`M 13 -66 L 34 ${-86 - 20 * sn(t * 6 + i)}`} stroke={col} strokeWidth={6} />{pucat && <ellipse cx={2} cy={-84} rx={9} ry={11} fill="#cfd3dc" opacity={0.75} />}</g>); };
// rumah panggung: tiang, lantai tinggi, dinding anyaman, atap pelana, jendela (tirai + siluet)
export const Panggung: React.FC<{ x: number; y: number; s?: number; col?: string; lit?: number; t?: number; seed?: number; siluet?: boolean; tirai?: boolean; lbr?: number }> = ({ x, y, s = 1, col = '#05070d', lit = 1, t = 0, seed = 1, siluet, tirai = true, lbr = 300 }) => {
  const fl = (i: number) => lit * (0.86 + 0.12 * sn(t * 7 + i * 2 + seed) * sn(t * 2.9 + i));
  const hw = lbr / 2;
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <g fill={col}>{[-hw + 16, -hw * 0.33, hw * 0.33, hw - 16].map((px, i) => <rect key={i} x={px - 7} y={-110} width={14} height={110} />)}
      <rect x={-hw - 14} y={-122} width={lbr + 28} height={14} /><rect x={-hw} y={-300} width={lbr} height={180} />
      <path d={`M ${-hw - 50} -296 L 0 ${-300 - hw * 0.62} L ${hw + 50} -296 Z`} /><rect x={-hw - 56} y={-300} width={lbr + 112} height={9} />
      <rect x={-18} y={-110} width={36} height={8} /><path d={`M ${hw * 0.55} -110 L ${hw * 0.9} -110 L ${hw * 0.9} 0 L ${hw * 0.78} 0 Z`} opacity={0.0} /></g>
    {Array.from({ length: Math.round(lbr / 30) }, (_, i) => <line key={i} x1={-hw + 15 + i * 30} y1={-298} x2={-hw + 15 + i * 30} y2={-122} stroke="#000" strokeOpacity={0.45} strokeWidth={2} />)}
    {lit > 0 && <g>{[-hw * 0.5, hw * 0.5].map((wx, i) => <g key={i}><rect x={wx - 36} y={-262} width={72} height={78} fill="#ffc660" opacity={0.9 * fl(i)} />{siluet && <g opacity={0.92}><ellipse cx={wx - 8 + 6 * sn(t * 0.6 + i)} cy={-222} rx={11} ry={14} fill="#1a0e06" /><path d={`M ${wx - 26} -184 Q ${wx - 22} -214 ${wx - 8} -210 Q ${wx + 10} -214 ${wx + 14} -184 Z`} fill="#1a0e06" /></g>}{tirai && <g fill="#7a3c1c" opacity={0.7}><path d={`M ${wx - 36} -262 Q ${wx - 22} -230 ${wx - 36} -184 L ${wx - 36} -262 Z`} /><path d={`M ${wx + 36} -262 Q ${wx + 22} -230 ${wx + 36} -184 L ${wx + 36} -262 Z`} /></g>}<g stroke={col} strokeWidth={5}><line x1={wx} y1={-262} x2={wx} y2={-184} /><line x1={wx - 36} y1={-223} x2={wx + 36} y2={-223} /></g></g>)}
      <ellipse cx={0} cy={-190} rx={hw * 1.4} ry={130} fill="url(#vwarm)" opacity={0.3 * lit} /></g>}
  </g>);
};
