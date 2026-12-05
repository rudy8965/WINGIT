import React from 'react';
import { W, rnd, clamp, sm, mix, ik } from '../jono/lib';

export const INK = '#150c07';
type V = [number, number];

// Siluet tokoh profil (menghadap +x; dir=-1 membalik). Koordinat lokal: kaki di (0,0), tinggi dewasa ≈ 330.
// Setiap tokoh punya ciri pembeda: peci, sanggul, udeng (ikat kepala), kain panjang.
export type FigProps = {
  x: number; y: number; s?: number; dir?: number; t?: number; walk?: number; stride?: number;
  pose?: 'stand' | 'kneel' | 'sit'; lean?: number; head?: number;
  hat?: 'peci' | 'udeng' | 'caping' | 'none'; bun?: boolean; skirt?: 'none' | 'kain' | 'long';
  armF?: V; armB?: V; talk?: number;
  /** gerak hidup (opsional, mundur-kompatibel): gait natural, bukaan mulut 0..1, rambut, kecepatan dunia (px/dtk) */
  gait?: 'natural'; mouth?: number; hair?: 'long' | 'short' | 'cepak' | 'belah' | 'gondrong' | 'bun' | 'braid' | 'tail' | 'bob' | 'nenek' | 'ghost'; vel?: number; woman?: boolean; build?: number; face?: 'man' | 'old' | 'kid'; outfit?: 'jaket'; pack?: boolean; shoes?: boolean; fear?: number; alive?: number; calm?: number; hands?: boolean; rim?: number; rimCol?: string;
  holdF?: (h: V) => React.ReactNode; col?: string; beard?: boolean;
};

export const Fig: React.FC<FigProps> = (p) => (<g><g transform="translate(-4 -5)" opacity={p.rim ?? 0.32}><FigBody {...p} col={p.rimCol ?? '#f0b46a'} /></g><FigBody {...p} /></g>);
// rambut: beberapa helai berbentuk lancip melengkung (gelombang merambat + terdorong kecepatan v) + volume mahkota
const lock = (x: number, y: number, len: number, w: number, ph: number, t: number, v: number, bob: number, a0: number, prof?: (k: number) => number) => {
  const n = 9, pts: V[] = [[x, y]], ws: number[] = [w]; let a = a0 + Math.max(-0.35, Math.min(1.0, v * 0.0017)), px = x, py = y;
  for (let i = 1; i <= n; i++) { const k = i / n; a += Math.sin(t * 1.7 - k * 3.2 + ph) * 0.10 * k + Math.sin(t * 4.3 - k * 5 + ph * 2) * 0.035 * k - bob * 0.0035 * k + (Math.PI / 2 - a) * 0.10; px += Math.cos(a) * len / n; py += Math.sin(a) * len / n; pts.push([px, py]); ws.push(prof ? w * prof(k) : w * Math.pow(1 - k, 0.75) * (1 + 0.28 * Math.sin(k * Math.PI)) + 0.6); }
  const Ls: V[] = [], Rs: V[] = [];
  pts.forEach((q, i) => { const p0 = pts[Math.max(0, i - 1)], p1 = pts[Math.min(n, i + 1)], dx = p1[0] - p0[0], dy = p1[1] - p0[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d; Ls.push([q[0] + nx * ws[i] / 2, q[1] + ny * ws[i] / 2]); Rs.push([q[0] - nx * ws[i] / 2, q[1] - ny * ws[i] / 2]); });
  const sm = (P: V[]) => P.map((q, i) => i === 0 ? `M${q[0]} ${q[1]}` : `Q${P[i - 1][0]} ${P[i - 1][1]} ${(P[i - 1][0] + q[0]) / 2} ${(P[i - 1][1] + q[1]) / 2}`).join(' ');
  const Rr = [...Rs].reverse();
  const c = pts.map((q, i) => (i ? `L${q[0]} ${q[1]}` : `M${q[0]} ${q[1]}`)).join(' ');
  return { c, d: `${sm(Ls)} L${Ls[n][0]} ${Ls[n][1]} L${Rr[0][0]} ${Rr[0][1]} ${Rr.slice(1).map((q, i) => `Q${Rr[i][0]} ${Rr[i][1]} ${(Rr[i][0] + q[0]) / 2} ${(Rr[i][1] + q[1]) / 2}`).join(' ')} Z`, end: pts[n], wEnd: ws[n] };
};
const Hair: React.FC<{ x: number; y: number; t: number; v: number; long: boolean; col: string; bob: number; scale?: number }> = ({ x, y, t, v, long, col, bob, scale }) => {
  const k = scale ?? (long ? 1 : 0.42), a0 = Math.PI * 0.53;
  const L = [lock(x - 2, y + 14, 168 * k, 40, 0, t, v, bob, a0), lock(x + 8, y + 24, 128 * k, 30, 1.7, t, v * 0.9, bob, a0 - 0.1), lock(x - 10, y + 6, 146 * k, 24, 3.1, t, v * 1.1, bob, a0 + 0.1)];
  return <g fill={col}>
    <ellipse cx={x + 10} cy={y - 2} rx={26} ry={30} />
    {L.map((q, i) => <path key={i} d={q.d} />)}
    {L.map((q, i) => <path key={'c' + i} d={q.c} fill="none" stroke="#f0b46a" strokeWidth={1.6} opacity={0.22} strokeLinecap="round" />)}
  </g>;
};
// sanggul Jawa: konde bulat + simpul, tusuk konde, anak rambut tipis di tengkuk
const Bun: React.FC<{ x: number; y: number; t: number; v: number; col: string; small?: boolean }> = ({ x, y, t, v, col, small }) => {
  const w = Math.max(-1, Math.min(1, v * 0.004));
  return <g transform={small ? `translate(${x + 6} ${y + 16}) scale(0.62) translate(${-x} ${-y})` : undefined}>
    <ellipse cx={x} cy={y + 2} rx={21} ry={19} fill={col} /><ellipse cx={x - 10} cy={y + 12} rx={12} ry={10} fill={col} />
    <path d={`M${x + 12} ${y - 14} Q${x + 14} ${y - 6} ${x + 8} ${y + 4} Q${x} ${y + 2} ${x + 6} ${y - 12} Z`} fill={col} />
    <path d={`M${x - 26} ${y - 14} L${x - 6} ${y - 2}`} stroke="#f0b46a" strokeWidth={2.4} opacity={0.6} strokeLinecap="round" /><circle cx={x - 27} cy={y - 15} r={3} fill="#f0b46a" opacity={0.7} />
    <path d={`M${x - 5} ${y - 12} Q${x - 12} ${y - 2} ${x - 8} ${y + 8}`} stroke="#f0b46a" strokeWidth={1.5} fill="none" opacity={0.28} />
    {[0, 1, 2].map((i) => <path key={i} d={`M${x + 4 - i * 3} ${y + 22 + i * 2} q${-6 - w * 20 + Math.sin(t * 2.2 + i) * 3} ${10} ${-12 - w * 34 + Math.sin(t * 3 + i * 2) * 4} ${22 + i * 4}`} stroke={col} strokeWidth={2.4} fill="none" strokeLinecap="round" />)}
  </g>;
};
// kepang: rantai elips berselang-seling yang berayun seperti bandul
const Braid: React.FC<{ x: number; y: number; t: number; v: number; col: string; bob: number }> = ({ x, y, t, v, col, bob }) => {
  let a = Math.PI * 0.56 + Math.max(-0.2, Math.min(0.9, v * 0.0016)), px = x, py = y; const o: React.ReactNode[] = [];
  for (let i = 0; i < 13; i++) { const k = i / 13; a += Math.sin(t * 2.0 - k * 3 + 1) * 0.045 - bob * 0.003 * k + (Math.PI / 2 - a) * 0.08; px += Math.cos(a) * 13; py += Math.sin(a) * 13;
    const r = 11 - k * 5; o.push(<ellipse key={i} cx={px + (i % 2 ? 3 : -3)} cy={py} rx={r} ry={9 - k * 2} fill={col} transform={`rotate(${(a * 180) / Math.PI - 90} ${px} ${py})`} />); }
  return <g><ellipse cx={x + 6} cy={y - 10} rx={24} ry={28} fill={col} />{o}<circle cx={px} cy={py + 8} r={5} fill="#c84a4a" opacity={0.85} /><path d={`M${px} ${py + 8} l-4 18 M${px} ${py + 8} l5 16`} stroke={col} strokeWidth={4} /></g>;
};
// kucir: ekor kuda dari mahkota belakang
const Tail: React.FC<{ x: number; y: number; t: number; v: number; col: string; bob: number }> = ({ x, y, t, v, col, bob }) => {
  const pf = (k: number) => 0.42 + 0.78 * Math.sin(Math.PI * Math.min(1, k * 0.92)), q = lock(x + 2, y + 2, 104, 30, 0.8, t, v, bob, Math.PI * 0.93, pf), q2 = lock(x + 4, y + 8, 78, 20, 2.4, t, v * 1.1, bob, Math.PI * 0.85, pf);
  return <g fill={col}><ellipse cx={x + 20} cy={y + 14} rx={23} ry={27} /><path d={q.d} /><circle cx={q.end[0]} cy={q.end[1]} r={q.wEnd / 2} /><path d={q2.d} /><circle cx={q2.end[0]} cy={q2.end[1]} r={q2.wEnd / 2} />
    <path d={q.c} fill="none" stroke="#f0b46a" strokeWidth={1.5} opacity={0.22} /><ellipse cx={x + 1} cy={y + 2} rx={8} ry={11} /><rect x={x - 3} y={y - 6} width={8} height={16} rx={3} fill="#c84a4a" opacity={0.85} /></g>;
};
// rambut sebahu (bob) berayun
const Bob: React.FC<{ x: number; y: number; t: number; v: number; col: string }> = ({ x, y, t, v, col }) => { const sw = Math.sin(t * 1.8) * 2 + Math.max(-6, Math.min(10, v * 0.02));
  return <path fill={col} d={`M${x + 14} ${y - 27} Q${x - 30} ${y - 36} ${x - 32} ${y + 6} Q${x - 34 - sw} ${y + 32} ${x - 22 - sw * 1.4} ${y + 40} Q${x - 4} ${y + 44} ${x + 2} ${y + 30} L${x + 6} ${y + 6} Z`} />; };
// hantu: helai panjang menutupi wajah
const GhostFront: React.FC<{ x: number; y: number; t: number; col: string }> = ({ x, y, t, col }) => (<g fill={col}>
  {[0, 1, 2, 3, 4].map((i) => { const q = lock(x + 20 - i * 7, y - 26 + (i % 2) * 3, 200 - i * 14, 15, i * 1.3, t, 0, 0, Math.PI * 0.5 + (i - 2) * 0.03); return <g key={i}><path d={q.d} /><path d={q.c} fill="none" stroke="#f0b46a" strokeWidth={1.2} opacity={0.18} /></g>; })}</g>);
const Seg: React.FC<{ a: V; b: V; w1: number; w2: number; col: string }> = ({ a, b, w1, w2, col }) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  return <path d={`M${a[0] + nx * w1 / 2} ${a[1] + ny * w1 / 2} L${b[0] + nx * w2 / 2} ${b[1] + ny * w2 / 2} L${b[0] - nx * w2 / 2} ${b[1] - ny * w2 / 2} L${a[0] - nx * w1 / 2} ${a[1] - ny * w1 / 2} Z`} fill={col} />;
};
const Joint: React.FC<{ p: V; r: number; col: string }> = ({ p, r, col }) => <circle cx={p[0]} cy={p[1]} r={r} fill={col} />;

const FigBody: React.FC<FigProps> = ({ x, y, s = 1, dir = 1, t = 0, walk = 0, stride = 1, pose = 'stand', lean = 0, head = 0, hat = 'none', bun = false, skirt = 'none', armF, armB, holdF, col = INK, beard = false, talk = 0, gait, mouth, hair, vel, woman, build = 1, face, outfit, pack, shoes, fear = 0, alive = 0, calm = 0, hands }) => {
  const nat = gait === 'natural', vl = (vel ?? 0) * dir, E = (x: number) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
  const ph = t * walk * Math.PI * 2, br = Math.sin(t * 1.8) * 1.6 * (1 - calm), up = pose === 'kneel' ? 100 : pose === 'sit' ? 92 : 0;
  const bob = walk ? (nat ? -(0.5 - 0.5 * Math.cos(2 * ph + 0.5)) * 9 : -Math.abs(Math.sin(ph)) * 10) : 0, hsw = walk ? (nat ? Math.sin(ph - 0.6) * 3 : 0) : (Math.sin(t * 0.9 + x * 0.01) * 2.5 + alive * Math.sin(t * 0.43 + x * 0.02) * 4) * (1 - calm);
  const hip: V = [0, -156 + up + bob], sh: V = [2, -262 + up + bob + br * 0.4];
  const sway = walk ? Math.sin(nat ? ph - 0.35 : ph) * 42 * stride : Math.sin(t * 1.3) * 3 * (1 - calm);
  const defF: V = [sh[0] + 8 - sway, sh[1] + 122 - Math.abs(sway) * (nat ? 0.28 : 0.1)], defB: V = [sh[0] - 6 + sway, sh[1] + 122 - (nat ? Math.abs(sway) * 0.28 : 0)];
  const trm = fear * 2.4 * Math.sin(t * 41), tf: V = armF ? [armF[0] + Math.sin(t * 1.9) * (2.5 + alive * 2) * (1 - calm) + trm, armF[1] + Math.cos(t * 2.3) * (2.5 + alive * 2) * (1 - calm)] : (fear ? [defF[0] - fear * 26, defF[1] - fear * 40 + trm] : defF), tb: V = armB ? [armB[0] + Math.sin(t * 1.7 + 1) * 2 * (1 - calm), armB[1] + Math.cos(t * 2.1) * 2 * (1 - calm) + trm] : (fear ? [defB[0] - fear * 20, defB[1] - fear * 44 - trm] : defB);
  const eF = ik(sh, tf, 68, 66, 1), eB = ik(sh, tb, 68, 66, 1);
  // kaki
  // langkah natural: tumpu (kaki bergeser ke belakang linear) + ayun (ease, angkat) + tumit-ujung kaki
  const stp = (u: number): [number, number, number] => { u = ((u % 1) + 1) % 1; const st = 0.58;
    if (u < st) { const k = u / st; return [1 - 2 * k, 7 * E((k - 0.6) / 0.4), k < 0.2 ? -12 * (1 - k / 0.2) : k > 0.6 ? 30 * E((k - 0.6) / 0.4) : 0]; }
    const k = (u - st) / (1 - st); return [-1 + 2 * E(k), Math.sin(Math.PI * Math.min(1, k * 1.08)) * 28, 30 * (1 - E(k * 1.4)) - 10 * E((k - 0.6) / 0.4)]; };
  const sa = stp(ph / (Math.PI * 2)), sb = stp(ph / (Math.PI * 2) + 0.5);
  const fa: V = nat && walk ? [stride * 48 * sa[0] + 10, -sa[1] * Math.min(1, stride)] : [stride * 48 * Math.sin(ph) + 10, -(walk ? 26 : 0) * Math.max(0, Math.cos(ph))], fb: V = nat && walk ? [stride * 48 * sb[0] - 8, -sb[1] * Math.min(1, stride)] : [stride * 48 * Math.sin(ph + Math.PI) - 8, -(walk ? 26 : 0) * Math.max(0, Math.cos(ph + Math.PI))];
  const rA = nat && walk ? sa[2] * Math.min(1, stride) : 0, rB = nat && walk ? sb[2] * Math.min(1, stride) : 0;
  const kA = ik(hip, fa, 78, 78, -1), kB = ik(hip, fb, 78, 78, -1);
  const sk = (vel !== undefined || nat) ? Math.max(-26, Math.min(26, -vl * 0.07)) + (nat && walk ? Math.sin(ph - 0.9) * 6 : 0) : 0;
  const legs = pose === 'stand' ? (<g>
    <Seg a={hip} b={kB} w1={38} w2={28} col={col} /><Seg a={kB} b={fb} w1={26} w2={20} col={col} /><path transform={`rotate(${rB} ${fb[0]} ${fb[1]})`} d={`M${fb[0] - 10} ${fb[1]} L${fb[0] + 34} ${fb[1]} L${fb[0] + 32} ${fb[1] + 2} L${fb[0] - 10} ${fb[1] + 2} Z`} fill={col} />
    <Seg a={hip} b={kA} w1={40} w2={29} col={col} /><Seg a={kA} b={fa} w1={27} w2={20} col={col} /><path transform={`rotate(${rA} ${fa[0]} ${fa[1]})`} d={`M${fa[0] - 10} ${fa[1] - 2} Q${fa[0] + 40} ${fa[1] - 8} ${fa[0] + 42} ${fa[1] + 2} L${fa[0] - 10} ${fa[1] + 2} Z`} fill={col} />
    {shoes && pose === 'stand' && [[fa, rA], [fb, rB]].map(([f, r], i) => <g key={'sh' + i} transform={`rotate(${r as number} ${(f as V)[0]} ${(f as V)[1]})`}><path d={`M${(f as V)[0] - 12} ${(f as V)[1] - 12} L${(f as V)[0] + 6} ${(f as V)[1] - 12} Q${(f as V)[0] + 40} ${(f as V)[1] - 12} ${(f as V)[0] + 46} ${(f as V)[1] + 4} L${(f as V)[0] - 14} ${(f as V)[1] + 4} Z`} fill={col} /><path d={`M${(f as V)[0] - 14} ${(f as V)[1] + 1} L${(f as V)[0] + 46} ${(f as V)[1] + 1}`} stroke="#f0b46a" strokeWidth={2} opacity={0.3} /><path d={`M${(f as V)[0] - 11} ${(f as V)[1] - 12} L${(f as V)[0] + 8} ${(f as V)[1] - 12}`} stroke="#f0b46a" strokeWidth={1.6} opacity={0.3} /></g>)}
    {skirt !== 'none' && woman && <path transform={`scale(${build} 1)`} d={`M-27 ${hip[1] - 14} L29 ${hip[1] - 14} Q37 ${(hip[1] - 30) / 2} ${(skirt === 'long' ? 40 : 35) + sk} -26 Q${sk * 0.6} -18 ${(skirt === 'long' ? -40 : -35) + sk} -26 Q-37 ${(hip[1] - 30) / 2} -27 ${hip[1] - 14} Z`} fill={col} />}
    {skirt !== 'none' && !woman && <path d={`M-30 ${hip[1] - 12} L30 ${hip[1] - 12} Q${46 + Math.sin(t * 1.5 + 1) * 3} ${(hip[1] + 0) / 2} ${(skirt === 'long' ? 52 : 44) + sk} -34 L${(skirt === 'long' ? -52 : -44) + sk} -34 Q-46 ${(hip[1] + 0) / 2} -30 ${hip[1] - 12} Z`} fill={col} />}
  </g>) : pose === 'kneel' ? (<g><path d="M-52 0 Q-62 -30 -24 -48 L46 -44 Q76 -26 64 0 Z" fill={col} /><rect x={-30} y={hip[1] - 6} width={60} height={58} rx={22} fill={col} /></g>)
    : (<g><path d="M-70 0 Q-84 -28 -40 -56 L50 -56 Q90 -34 72 0 Q30 8 -30 4 Z" fill={col} /><rect x={-30} y={hip[1] - 6} width={60} height={58} rx={22} fill={col} /></g>);
  const hx = 4, hy = -312 + up + bob + br * 0.5;
  const arm = (e: V, tg: V, k: number) => (<g><Seg a={sh} b={e} w1={32 - k} w2={23 - k} col={col} /><Joint p={e} r={10.5 - k / 2} col={col} /><Seg a={e} b={tg} w1={23 - k} w2={16 - k} col={col} />{hands ? <g transform={`translate(${tg[0] + 3} ${tg[1] + 2})`}><ellipse cx={0} cy={4} rx={9} ry={11} fill={col} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-6 + i * 4} 10 q${1 + Math.sin(t * 0.8 + i + x) * 1.2} ${9 + fear * 3} ${-1 + i * 0.6 - fear * 3} ${15 + (i === 1 || i === 2 ? 3 : 0) - fear * 4}`} stroke={col} strokeWidth={4.2} strokeLinecap="round" fill="none" />)}<path d={`M${-8} 4 q${-9} 6 ${-7 - fear * 2} 14`} stroke={col} strokeWidth={4.6} strokeLinecap="round" fill="none" /></g> : <ellipse cx={tg[0] + 4} cy={tg[1] + 6} rx={11} ry={14} fill={col} />}</g>);
  return (<g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
    {legs}
    <g transform={`translate(${hsw} 0) rotate(${lean + (walk ? 3 : 0) - fear * 6} ${hip[0]} ${hip[1]})`}>
      {pack && <g><path d={`M-24 ${sh[1] + 16} Q-62 ${sh[1] + 30} -58 ${hip[1] - 16} Q-56 ${hip[1] + 6} -26 ${hip[1] + 2} Z`} fill={col} /><path d={`M-34 ${sh[1] + 36} Q-52 ${sh[1] + 62} -46 ${hip[1] - 34}`} stroke="#f0b46a" strokeWidth={2} fill="none" opacity={0.28} /><path d={`M-18 ${sh[1] + 6} Q4 ${sh[1] + 30} 6 ${sh[1] + 66}`} stroke="#f0b46a" strokeWidth={3} fill="none" opacity={0.22} /></g>}
      {arm(eB, tb, woman ? 7 : 3)}
      {woman ? <path transform={`scale(${build} 1)`} d={`M-21 ${sh[1] + 14} Q-25 ${sh[1] + 60} -17 ${hip[1] - 54} Q-28 ${hip[1] - 20} -27 ${hip[1] + 8} L27 ${hip[1] + 8} Q27 ${hip[1] - 20} 18 ${hip[1] - 54} Q35 ${sh[1] + 58} 21 ${sh[1] + 12} Q0 ${sh[1] - 12} -21 ${sh[1] + 14} Z`} fill={col} /> : <path transform={`scale(${build} 1)`} d={`M-24 ${sh[1] + 14} Q-36 ${(sh[1] + hip[1]) / 2} -26 ${hip[1] + 8} L26 ${hip[1] + 8} Q36 ${(sh[1] + hip[1]) / 2 - 8} 24 ${sh[1] + 12} Q0 ${sh[1] - 14} -24 ${sh[1] + 14} Z`} fill={col} />}
      {outfit === 'jaket' && !woman && <g><path d={`M-26 ${hip[1] - 4} L26 ${hip[1] - 4} L36 ${hip[1] + 26} L-36 ${hip[1] + 26} Z`} fill={col} /><path d={`M-4 ${sh[1] - 16} L20 ${sh[1] - 8} L10 ${sh[1] + 12} Z`} fill={col} /><path d={`M-10 ${sh[1] - 14} L-16 ${sh[1] + 6} L6 ${sh[1] + 14}`} fill="none" stroke="#f0b46a" strokeWidth={1.8} opacity={0.3} /><path d={`M8 ${sh[1] + 14} L6 ${hip[1] + 24}`} stroke="#f0b46a" strokeWidth={2} opacity={0.26} /><path d={`M-30 ${hip[1] + 24} L32 ${hip[1] + 24}`} stroke="#f0b46a" strokeWidth={2} opacity={0.22} /></g>}
      <rect x={woman ? -2 : -6} y={hy + 20} width={woman ? 16 : 22} height={30} rx={8} fill={col} />
      <g transform={`rotate(${head + (1 - calm) * alive * (Math.sin(t * 0.37 + x) * 3.2 + Math.max(0, Math.sin(t * 0.5 + x * 0.3) - 0.6) * 12) + fear * 7 + Math.sin(t * 0.7 + x) * 1.3 * (1 - calm) + trm * 0.4 + talk * (Math.sin(t * 13) * 2.6 - 1.6) - (mouth ?? 0) * 2.4 - (nat && walk ? bob * 0.12 : 0)} ${hx} ${hy + 22})`}>
        {(hair === 'bun' || hair === 'nenek') && <Bun x={hx - 20} y={hy - 4} t={t} v={vl} col={col} small={hair === 'nenek'} />}
        {hair === 'braid' && <Braid x={hx - 14} y={hy + 2} t={t} v={vl} col={col} bob={bob} />}
        {hair === 'tail' && <Tail x={hx - 20} y={hy - 14} t={t} v={vl} col={col} bob={bob} />}
        {hair === 'bob' && <Bob x={hx} y={hy} t={t} v={vl} col={col} />}
        {(hair === 'long' || hair === 'short' || hair === 'ghost') && <Hair x={hx - 16} y={hy - 8} t={t} v={vl} long={hair !== 'short'} col={col} bob={bob} />}
        {face && !woman ? <g><ellipse cx={hx - 1} cy={hy - 2} rx={face === 'kid' ? 24 : 21} ry={face === 'kid' ? 27 : 25} fill={col} />
          <path d={face === 'kid'
            ? `M${hx + 8} ${hy - 25} Q${hx + 24} ${hy - 18} ${hx + 24} ${hy - 4} Q${hx + 24} ${hy + 2} ${hx + 27} ${hy + 6} Q${hx + 29} ${hy + 9} ${hx + 25} ${hy + 10} Q${hx + 27} ${hy + 14} ${hx + 24} ${hy + 16} Q${hx + 25} ${hy + 20} ${hx + 21} ${hy + 23} Q${hx + 20} ${hy + 29} ${hx + 12} ${hy + 30} Q${hx} ${hy + 30} ${hx - 8} ${hy + 22} L${hx - 10} ${hy - 6} Z`
            : `M${hx + 10} ${hy - 26} Q${hx + 20} ${hy - 20} ${hx + 22} ${hy - 11} Q${hx + 25} ${hy - 5} ${hx + 22} ${hy - 1} Q${hx + 24} ${hy + 3} ${hx + (face === 'old' ? 35 : 33)} ${hy + 10} Q${hx + 28} ${hy + 12} ${hx + 24} ${hy + 12} Q${hx + 27} ${hy + 16} ${hx + 24} ${hy + 18} Q${hx + 25} ${hy + 22} ${hx + 22} ${hy + 24} Q${hx + 25} ${hy + 31} ${hx + 16} ${hy + 33} Q${hx + 4} ${hy + 35} ${hx - 8} ${hy + 24} L${hx - 10} ${hy - 6} Z`} fill={col} /></g> : woman ? <g><ellipse cx={hx - 2} cy={hy - 2} rx={21} ry={25} fill={col} />
          <path d={`M${hx + 10} ${hy - 22} Q${hx + 20} ${hy - 16} ${hx + 20} ${hy - 7} Q${hx + 20} ${hy - 2} ${hx + 22} ${hy + 1} Q${hx + 27} ${hy + 5} ${hx + 31} ${hy + 8} Q${hx + 27} ${hy + 10} ${hx + 23} ${hy + 10} Q${hx + 25} ${hy + 13} ${hx + 24} ${hy + 15} Q${hx + 22} ${hy + 16} ${hx + 22} ${hy + 17} Q${hx + 24} ${hy + 20} ${hx + 21} ${hy + 23} Q${hx + 22} ${hy + 27} ${hx + 17} ${hy + 31} Q${hx + 6} ${hy + 33} ${hx - 6} ${hy + 24} L${hx - 10} ${hy - 6} Z`} fill={col} /></g> : <g><ellipse cx={hx} cy={hy} rx={23} ry={27} fill={col} />
        <path d={`M${hx + 18} ${hy - 6} Q${hx + 34} ${hy - 2} ${hx + 26} ${hy + 8} L${hx + 22} ${hy + 14} Z`} fill={col} /></g>}
        {mouth !== undefined && <g><path d={`M${hx + 21} ${hy + 11} L${hx + 33} ${hy + 10} L${hx + 27} ${hy + 11 + mouth * 10} Z`} fill="#f0b46a" opacity={0.55 * Math.min(1, mouth * 3)} />
          <g transform={`rotate(${mouth * 17} ${hx + 2} ${hy + 10})`}><ellipse cx={hx + 12} cy={hy + 19} rx={14} ry={8.5} fill={col} /></g></g>}
        {hair === 'ghost' && <GhostFront x={hx} y={hy} t={t} col={col} />}
        {hair === 'cepak' && <path d={`M${hx - 21} ${hy - 12} Q${hx - 22} ${hy - 33} ${hx + 2} ${hy - 33} Q${hx + 24} ${hy - 32} ${hx + 24} ${hy - 14} Z`} fill={col} />}
        {hair === 'belah' && <path d={`M${hx - 22} ${hy - 8} Q${hx - 22} ${hy - 36} ${hx - 2} ${hy - 40} Q${hx + 22} ${hy - 44} ${hx + 32} ${hy - 22} Q${hx + 26} ${hy - 26} ${hx + 18} ${hy - 22} Z`} fill={col} />}
        {hair === 'gondrong' && <Hair x={hx - 16} y={hy - 8} t={t} v={vl} long scale={0.62} col={col} bob={bob} />}
        {hat === 'caping' && <path d={`M${hx - 52} ${hy - 14} Q${hx} ${hy - 76} ${hx + 52} ${hy - 14} Q${hx} ${hy - 22} ${hx - 52} ${hy - 14} Z`} fill={col} />}
        {beard && <path d={`M${hx + 8} ${hy + 12} Q${hx + 26} ${hy + 20} ${hx + 18} ${hy + 46} Q${hx + 2} ${hy + 30} ${hx + 8} ${hy + 12} Z`} fill={col} />}
        {hat === 'peci' && <path d={`M${hx - 22} ${hy - 20} L${hx - 18} ${hy - 44} L${hx + 24} ${hy - 44} L${hx + 25} ${hy - 20} Z`} fill={col} />}
        {hat === 'udeng' && <g><path d={`M${hx - 24} ${hy - 14} Q${hx - 22} ${hy - 44} ${hx + 6} ${hy - 44} Q${hx + 28} ${hy - 42} ${hx + 26} ${hy - 16} Z`} fill={col} /><path d={`M${hx - 24} ${hy - 30} q-16 -6 -20 10 q8 8 22 4 Z`} fill={col} /></g>}
        {bun && <circle cx={hx - 24} cy={hy - 4} r={17} fill={col} />}
      </g>
      {arm(eF, tf, woman ? 4 : 0)}
      {holdF && holdF(tf)}
    </g>
  </g>);
};

// ───────── latar bersama ─────────
export const Bg: React.FC<{ gx?: number; gy?: number; gr?: number; top?: string; mid?: string; bot?: string; glow?: number; h?: number }> = ({ gx = 540, gy = 700, gr = 760, top = '#2a170a', mid = '#a8662a', bot = '#dca35c', glow = 1, h = 1300 }) => (<g>
  <defs><linearGradient id="bgv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="0.55" stopColor={mid} /><stop offset="1" stopColor={bot} /></linearGradient>
    <radialGradient id="bgg"><stop offset="0" stopColor="#ffe0a4" stopOpacity={0.95 * glow} /><stop offset="0.45" stopColor="#f3ad5e" stopOpacity={0.4 * glow} /><stop offset="1" stopColor="#f3ad5e" stopOpacity="0" /></radialGradient></defs>
  <rect width={W} height={h} fill="url(#bgv)" /><circle cx={gx} cy={gy} r={gr} fill="url(#bgg)" /></g>);

export const Ground: React.FC<{ y: number; top?: string; bot?: string }> = ({ y, top = '#2a190c', bot = '#0b0604' }) => (<g>
  <defs><linearGradient id="grd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bot} /></linearGradient></defs>
  <rect y={y} width={W} height={1400 - y} fill="url(#grd)" /><rect y={y} width={W} height={5} fill="#e0a762" opacity={0.35} /></g>);

export const Banana: React.FC<{ x: number; y: number; s?: number; t: number; col?: string }> = ({ x, y, s = 1, t, col = INK }) => (<g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-12 0 Q-18 -220 -8 -430 L10 -430 Q18 -220 12 0 Z" fill={col} />
  {[-150, -118, -86, -52, -20, 14, 44, 70, 100].map((a, i) => { const ang = ((a + Math.sin(t * 0.8 + i) * 4.5) * Math.PI) / 180, L = 300 + rnd(i) * 80, tx = Math.cos(ang) * L, ty = -430 + Math.sin(ang) * L * 0.55 + (Math.abs(Math.cos(ang)) * L) * 0.25, mx = tx * 0.5, my = -430 + (ty + 430) * 0.2 - 40;
    return <g key={i}><path d={`M0 -430 Q${mx} ${my - 26} ${tx} ${ty} Q${mx} ${my + 26} 0 -430 Z`} fill={col} /><path d={`M0 -430 Q${mx} ${my} ${tx} ${ty}`} stroke="#6a4020" strokeWidth={2} fill="none" opacity={0.45} /></g>; })}</g>);

export const Palm: React.FC<{ x: number; y: number; s?: number; t: number; col?: string }> = ({ x, y, s = 1, t, col = INK }) => (<g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-10 0 Q-30 -240 0 -520 L16 -520 Q-6 -240 14 0 Z" fill={col} />
  {Array.from({ length: 9 }, (_, i) => { const a = (-170 + i * 22 + Math.sin(t * 0.9 + i) * 3.5) * Math.PI / 180, L = 230; const tx = 8 + Math.cos(a) * L, ty = -520 + Math.sin(a) * L * 0.7 + 60;
    return <g key={i}><path d={`M8 -520 Q${8 + Math.cos(a) * L * 0.5} ${-520 + Math.sin(a) * L * 0.55 - 20} ${tx} ${ty}`} stroke={col} strokeWidth={6} fill="none" />
      {Array.from({ length: 9 }, (_, j) => { const k = (j + 1) / 10, px = 8 + (tx - 8) * k, py = -520 + (ty + 520) * k - Math.sin(k * Math.PI) * 24; return <path key={j} d={`M${px} ${py} l${Math.sign(Math.cos(a)) * 10} 30`} stroke={col} strokeWidth={4} fill="none" strokeLinecap="round" />; })}</g>; })}</g>);

export const Steam: React.FC<{ x: number; y: number; t: number; n?: number; op?: number; h?: number }> = ({ x, y, t, n = 3, op = 0.3, h = 160 }) => (<g opacity={op} fill="none" stroke="#f1d8a8" strokeWidth={5} strokeLinecap="round">
  {Array.from({ length: n }, (_, i) => { const k = ((t * 0.35 + i / n) % 1), hh = h * k; return <path key={i} d={`M${x + (i - 1) * 22} ${y} q${14 * Math.sin(t * 2 + i)} ${-hh * 0.4} ${-6} ${-hh * 0.6} q${-14 * Math.cos(t * 2 + i)} ${-hh * 0.3} ${4} ${-hh * 0.4}`} opacity={Math.sin(k * Math.PI)} />; })}</g>);

export const Stamp: React.FC<{ text: string; t: number; t0?: number; x?: number; y?: number }> = ({ text, t, t0 = 0.4, x = 70, y = 365 }) => {
  const n = clamp(Math.floor((t - t0) / 0.07), 0, text.length);
  return <text x={x} y={y} fill="#e6c590" opacity={0.78} fontFamily="Crimson" fontSize={31} letterSpacing={6}>{text.slice(0, n)}</text>;
};
export { rnd, clamp, sm, mix };

export const Motes: React.FC<{ t: number }> = ({ t }) => (<g>{Array.from({ length: 46 }, (_, i) => { const sp = 6 + rnd(i + 3) * 12, y = ((rnd(i + 9) * 1250 - t * sp) % 1250 + 1250) % 1250, xx = rnd(i) * W + Math.sin(t * 0.25 + i) * 40;
  return <circle key={i} cx={xx} cy={y} r={1.4 + rnd(i + 5) * 3} fill="#ffe3b0" opacity={(0.12 + rnd(i + 7) * 0.25) * (0.6 + 0.4 * Math.sin(t * 1.3 + i))} />; })}</g>);
