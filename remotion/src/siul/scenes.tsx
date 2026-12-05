import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { W } from '../jono/lib';
import amp from './amp.json';
import { rnd, clamp, sm, mix, INK, Fig, Bg, Ground, Banana, Palm, Stamp } from '../taliref/fig';

const useT = () => { const f = useCurrentFrame(), { fps } = useVideoConfig(); return f / fps; };
type V = [number, number]; type P = { g?: number };
const FL = 1190, DK = '#060302';
const A = (s: number) => (amp as number[])[Math.min(amp.length - 1, Math.max(0, Math.round(s * 60)))] || 0;
const Cam: React.FC<{ z?: number; ox?: number; oy?: number; dx?: number; dy?: number; children: React.ReactNode }> = ({ z = 1, ox = 540, oy = 900, dx = 0, dy = 0, children }) => (<g transform={`translate(${ox} ${oy}) scale(${z}) translate(${-ox + dx} ${-oy + dy})`}>{children}</g>);
const flick = (t: number, k = 1) => 1 + (Math.sin(t * 13.1) * 0.035 + Math.sin(t * 31.7) * 0.025) * k;

// ───────── bahan bersama ─────────
const Note: React.FC<{ x: number; y: number; s?: number; r?: number; col?: string; op?: number }> = ({ x, y, s = 1, r = 0, col = '#f3c97a', op = 1 }) => (<g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={op}><ellipse cx={0} cy={0} rx={11} ry={8} transform="rotate(-20)" fill={col} /><path d="M9 -2 L9 -42 Q24 -34 22 -18" stroke={col} strokeWidth={4} fill="none" strokeLinecap="round" /></g>);
// rangkaian nada yang terbang dari a ke b
const Notes: React.FC<{ a: V; b: V; t: number; t0: number; t1: number; n?: number; col?: string; s?: number }> = ({ a, b, t, t0, t1, n = 5, col, s = 1 }) => {
  if (t < t0 || t > t1 + 2.6) return null;
  return (<g>{Array.from({ length: n }, (_, i) => { const k = (t - t0 - i * 0.42) / 2.4; if (k < 0 || k > 1 || t - i * 0.42 > t1 + 0.5) return null;
    return <Note key={i} x={mix(a[0], b[0], k) + Math.sin(k * 9 + i) * 14} y={mix(a[1], b[1], k) - Math.sin(k * Math.PI) * 60 + Math.sin(k * 11 + i * 2) * 10} s={s * (0.7 + 0.5 * k)} r={Math.sin(k * 8 + i) * 16} col={col} op={Math.sin(k * Math.PI)} />; })}</g>);
};
// gelombang siulan tipis yang menjalar dari a ke b
const Wave: React.FC<{ a: V; b: V; t: number; t0: number; dur?: number; amp?: number; col?: string; w?: number }> = ({ a, b, t, t0, dur = 2.2, amp = 18, col = '#f6e8c0', w = 4 }) => {
  const k = (t - t0) / dur; if (k < 0 || k > 1.25) return null; const head = clamp(k, 0, 1), tail = clamp(k - 0.35, 0, 1);
  const pts = Array.from({ length: 40 }, (_, i) => { const u = mix(tail, head, i / 39); return [mix(a[0], b[0], u), mix(a[1], b[1], u) + Math.sin(u * 30 - t * 9) * amp * Math.sin(Math.PI * clamp((i / 39), 0, 1))] as V; });
  return <polyline points={pts.map(p => p.join(',')).join(' ')} fill="none" stroke={col} strokeWidth={w} strokeLinecap="round" opacity={0.85 * (1 - clamp(k - 1, 0, 1) * 4)} />;
};
const Night: React.FC<{ t: number; fk?: number; moon?: boolean; gx?: number }> = ({ t, fk = 1, moon = true, gx = 760 }) => (<g>
  <Bg gx={gx} gy={560} gr={820} top="#140a05" mid="#85501f" bot="#c0843f" glow={flick(t, fk)} />
  {moon && <g><circle cx={850} cy={310} r={170} fill="#ffe3a8" opacity={0.16} /><circle cx={850} cy={310} r={62} fill="#f8e2ac" opacity={0.92} /></g>}</g>);
const HouseL: React.FC<{ t: number; fk?: number; door?: boolean }> = ({ t, fk = 1, door = true }) => (<g>
  <path d={`M-30 560 L-30 ${FL} L440 ${FL} L440 560 Z`} fill={INK} /><path d="M-40 560 L40 450 L480 450 L520 560 Z" fill={INK} />
  <rect x={90} y={700} width={170} height={150} fill="#e8b565" opacity={0.92 * flick(t, fk)} />{[132, 175, 218].map(x => <rect key={x} x={x - 4} y={700} width={8} height={150} fill={INK} />)}
  {door && <rect x={290} y={800} width={110} height={FL - 800} fill="#d99a4c" opacity={0.9 * flick(t, fk)} />}
  <line x1={470} y1={560} x2={470} y2={650} stroke={INK} strokeWidth={4} /><circle cx={470} cy={670} r={80 * flick(t, fk)} fill="#ffe0a4" opacity={0.3} /><path d="M452 650 Q470 626 488 650 L482 684 L458 684 Z" fill="#fbe7b3" /></g>);
const Garden: React.FC<{ t: number; n?: number }> = ({ t, n = 3 }) => (<g>
  <Palm x={620} y={FL} s={1.2} t={t} /><Banana x={760} y={FL} s={1.35} t={t} /><Banana x={900} y={FL} s={1.7} t={t + 1} /><Banana x={1030} y={FL} s={1.25} t={t + 2} />{n > 3 && <Banana x={560} y={FL} s={1.0} t={t + 3} />}</g>);
const Boy: React.FC<Partial<React.ComponentProps<typeof Fig>> & { x: number; t: number }> = p => <Fig y={FL + 8} s={1.14} {...p} />;
const Eyes: React.FC<{ x: number; y: number; o: number; s?: number }> = ({ x, y, o, s = 1 }) => (<g opacity={o}><circle cx={x} cy={y} r={46 * s} fill="#ffe9b8" opacity={0.18} />{[-14, 14].map(d => <ellipse key={d} cx={x + d * s} cy={y} rx={6 * s} ry={4 * s} fill="#fff1c8" />)}</g>);

// sosok hitam: tinggi, rambut panjang, jubah compang-camping
const Shade: React.FC<{ x: number; y: number; s: number; t: number; turn?: number; mouth?: boolean }> = ({ x, y, s, t, turn = 0, mouth = false }) => {
  const sw = Math.sin(t * 0.9) * 3, tw = 1 - 0.16 * turn;
  return (<g transform={`translate(${x} ${y}) scale(${s})`} fill={DK} stroke="none">
    <path d={`M${-34 * tw} -300 Q${-52 * tw} -170 ${-64 + sw} 0 L${-40 + sw} -10 L${-28 + sw} 6 L${-8 + sw} -8 L${6 + sw} 4 L${26 + sw} -10 L${46 + sw} 2 L${64 + sw} 0 Q${52 * tw} -170 ${34 * tw} -300 Q0 -330 ${-34 * tw} -300 Z`} />
    <path d={`M${-36 * tw} -292 Q${-58} -200 ${-54 + Math.sin(t * 1.2) * 4} -86`} stroke={DK} strokeWidth={15} fill="none" strokeLinecap="round" /><path d={`M${36 * tw} -292 Q${58} -200 ${54 + Math.sin(t * 1.2 + 1) * 4} -86`} stroke={DK} strokeWidth={15} fill="none" strokeLinecap="round" />
    <rect x={-10} y={-338} width={20} height={44} />
    <g transform={`translate(0 -350) scale(${1 - turn} 1)`}><ellipse rx={28} ry={36} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-26 + i * 6.5} -6 q${Math.sin(t * 1.4 + i) * 6} 50 ${Math.sin(t * 1.1 + i * 2) * 5} 96`} stroke={DK} strokeWidth={6} fill="none" strokeLinecap="round" />)}</g>
    <g transform={`translate(0 -350) scale(${turn} 1)`}><ellipse cx={-4} rx={24} ry={34} /><path d="M-22 -4 L-42 8 L-24 14 Z" />{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${6 + i * 5} -22 q${24 + Math.sin(t * 1.4 + i) * 5} 40 ${30} 96`} stroke={DK} strokeWidth={6} fill="none" strokeLinecap="round" />)}
      {turn > 0.85 && <g><circle cx={-10} cy={-6} r={9} fill="#ffe9b8" opacity={0.22} /><circle cx={-10} cy={-6} r={3.4} fill="#fff1c8" /></g>}</g>
  </g>);
};

// 1. Mbah bercerita: jangan bersiul malam hari, lewat tengah malam
const Clock: React.FC<{ x: number; y: number; r: number; t: number; o: number }> = ({ x, y, r, t, o }) => (<g opacity={o}><circle cx={x} cy={y} r={r} fill="#e8c07a" stroke={INK} strokeWidth={10} />
  {Array.from({ length: 12 }, (_, i) => <line key={i} x1={x + Math.sin(i * Math.PI / 6) * r * 0.82} y1={y - Math.cos(i * Math.PI / 6) * r * 0.82} x2={x + Math.sin(i * Math.PI / 6) * r * 0.94} y2={y - Math.cos(i * Math.PI / 6) * r * 0.94} stroke={INK} strokeWidth={5} />)}
  <line x1={x} y1={y} x2={x + 6} y2={y - r * 0.5} stroke={INK} strokeWidth={9} strokeLinecap="round" /><line x1={x} y1={y} x2={x} y2={y - r * 0.76} stroke={INK} strokeWidth={6} strokeLinecap="round" />
  <line x1={x} y1={y + 10} x2={x + Math.sin(t * Math.PI / 30 * 6) * r * 0.8} y2={y - Math.cos(t * Math.PI / 30 * 6) * r * 0.8} stroke="#8a3a1a" strokeWidth={3} /></g>);
export const C1: React.FC<P> = ({ g = 0 }) => { const t = useT(), tk = A(g + t), a1 = t >= 2.15 && t < 5.85, a2 = t >= 5.85;
  const arm: V = a1 ? [58 + Math.sin(t * 6) * 8, -330 + Math.sin(t * 4) * 8] : a2 ? [mix(60, 150, sm(t, 5.85, 6.6)), mix(-330, -250, sm(t, 5.85, 6.6))] : [44, -120];
  return (<Cam z={1 + t * 0.006} ox={520} oy={900}><Bg gx={420} gy={620} gr={760} top="#150a05" mid="#80501f" bot="#b9803f" glow={flick(t)} />
    {Array.from({ length: 13 }, (_, i) => <rect key={i} x={i * 84} y={0} width={4} height={FL} fill="#000" opacity={0.1} />)}
    <line x1={300} y1={0} x2={300} y2={430} stroke={INK} strokeWidth={4} /><circle cx={300} cy={470} r={110 * flick(t)} fill="#ffe0a4" opacity={0.32} /><path d="M278 430 Q300 396 322 430 L314 480 L286 480 Z" fill="#fbe7b3" />
    <Clock x={830} y={560} r={95} t={t} o={sm(t, 5.7, 6.5)} /><Ground y={FL} />
    <rect x={160} y={1110} width={580} height={28} fill={INK} /><rect x={190} y={1136} width={22} height={70} fill={INK} /><rect x={690} y={1136} width={22} height={70} fill={INK} />
    <Fig x={450} y={1118} s={1.6} dir={1} t={t} pose="sit" hat="udeng" beard talk={tk} head={a1 ? Math.sin(t * 3) * 3 : 0} armF={arm} armB={[26, -90]} /></Cam>); };

// 2. siulan mengundang sesuatu yang tidak boleh dilihat
export const C2: React.FC<P> = () => { const t = useT();
  return (<Cam z={1 + t * 0.012} ox={700} oy={800}><Night t={t} /><Ground y={FL} /><Garden t={t} /><HouseL t={t} door={false} />
    <Wave a={[262, 780]} b={[900, 640]} t={t} t0={0.8} dur={3} amp={22} /><Wave a={[262, 780]} b={[900, 640]} t={t} t0={3.4} dur={3} amp={26} />
    <Eyes x={900} y={690} o={sm(t, 4.6, 5.4) * (t > 6.4 && t < 6.6 ? 0.1 : 1)} s={1.1} /></Cam>); };

// 3. pemuda yang tidak percaya
export const C3: React.FC<P> = () => { const t = useT(); const wave = Math.sin(t * 7) * 22, hs = t > 0.8 && t < 3.6;
  return (<Cam z={1.02} ox={560} oy={900}><Night t={t} /><Ground y={FL} /><Garden t={t} /><HouseL t={t} />
    <Boy x={560} t={t} dir={1} head={hs ? Math.sin(t * 6) * 9 : 0} armF={t > 3.4 ? [96 + wave, -190] : [34, -170]} armB={[20, -160]} lean={t > 3.4 ? -3 : 0} /></Cam>); };

// 4. sengaja bersiul untuk membuktikan
export const C4: React.FC<P> = () => { const t = useT();
  return (<Cam z={1 + t * 0.004} ox={560} oy={900}><Night t={t} /><Ground y={FL} /><Garden t={t} /><HouseL t={t} /><Stamp text="SUATU MALAM" t={t} />
    <Boy x={600} t={t} dir={1} head={-4 + Math.sin(t * 2) * 2} lean={-2} armF={[88 + Math.sin(t * 2.4) * 16, -176 + Math.sin(t * 2.4) * 10]} armB={[18, -160]} />
    <Notes a={[640, 880]} b={[900, 620]} t={t} t0={1.0} t1={6.5} n={6} /></Cam>); };

// 5. awalnya tidak terjadi apa-apa
export const C5: React.FC<P> = () => { const t = useT();
  return (<Cam z={1.01} ox={560} oy={900}><Night t={t} fk={0.5} /><Ground y={FL} /><Garden t={t * 0.5} /><HouseL t={t} fk={0.5} />
    <Boy x={600} t={t} dir={1} head={Math.sin(t * 1.4) * 14} armF={t > 2.4 ? [60, -214] : undefined} armB={t > 2.4 ? [56, -208] : undefined} /></Cam>); };

// 6. siulan dari kebun belakang
export const C6: React.FC<P> = () => { const t = useT(), st = sm(t, 3.5, 3.9);
  return (<Cam z={1 + st * 0.03} ox={700} oy={900}><Night t={t} /><Ground y={FL} /><Garden t={t} /><HouseL t={t} /><Stamp text="BEBERAPA MENIT KEMUDIAN" t={t} />
    <Eyes x={900} y={690} o={sm(t, 4.6, 5.2) * 0.85} s={0.9} />
    <Wave a={[980, 760]} b={[660, 830]} t={t} t0={3.2} dur={2.2} amp={20} /><Wave a={[980, 760]} b={[660, 830]} t={t} t0={5.0} dur={2.2} amp={20} />
    <Boy x={560} t={t} dir={1} lean={-st * 7} head={st * -10} armF={st > 0.5 ? [40, -230] : [60, -214]} armB={st > 0.5 ? [30, -200] : [56, -208]} /></Cam>); };

// 7. kembali bersiul
export const C7: React.FC<P> = () => { const t = useT();
  return (<Cam z={1.02} ox={600} oy={900}><Night t={t} /><Ground y={FL} /><Garden t={t} /><HouseL t={t} />
    <Boy x={600} t={t} dir={1} lean={5} head={2} armF={[84 + Math.sin(t * 2.4) * 12, -176]} armB={[18, -160]} /><Notes a={[648, 872]} b={[920, 700]} t={t} t0={0.3} t1={2.6} n={5} /></Cam>); };

// 8. suara membalas, lebih dekat
export const C8: React.FC<P> = () => { const t = useT(), back = sm(t, 1.4, 2.0) * 30 + sm(t, 3.8, 4.4) * 30;
  return (<Cam z={1 + t * 0.006} ox={700} oy={900}><Night t={t} /><Ground y={FL} /><Garden t={t} /><HouseL t={t} />
    <Wave a={[1000, 780]} b={[700, 840]} t={t} t0={1.4} dur={1.8} amp={16} /><Wave a={[820, 820]} b={[600, 860]} t={t} t0={3.8} dur={1.8} amp={26} w={5} /><Eyes x={830} y={740} o={sm(t, 4.0, 4.6)} s={1.1} />
    <Boy x={600 - back} t={t} dir={1} lean={-back / 6} armF={[44, -226]} armB={[30, -204]} /></Cam>); };

// 9. mencoba berhenti: tangan menutup mulut
export const C9: React.FC<P> = () => { const t = useT(), h = sm(t, 0.1, 0.6);
  return (<Cam z={1.04} ox={600} oy={900}><Night t={t} /><Ground y={FL} /><Garden t={t} /><HouseL t={t} />
    <Wave a={[980, 780]} b={[700, 840]} t={t} t0={0.2} dur={1.8} amp={20} />
    <Boy x={580} t={t} dir={1} head={Math.sin(t * 9) * 5} armF={[mix(60, 28, h), mix(-214, -296, h)]} armB={[26, -170]} /></Cam>); };

// 10. suara makin keras, lalu memanggil namanya
export const C10: React.FC<P> = ({ g = 0 }) => { const t = useT(), call = t >= 5.4, cl = sm(t, 0.5, 1.2) * (1 - sm(t, 5.4, 6.4));
  const shake = (t < 5.4 ? 1 : 0.3) * Math.sin(t * 61) * 2;
  return (<Cam z={1 + t * 0.008} ox={620} oy={900} dx={shake}><Night t={t} fk={t < 5.4 ? 3 : 1.5} /><Ground y={FL} /><Garden t={t} /><HouseL t={t} fk={t < 5.4 ? 3 : 1.5} />
    {!call && [0.2, 1.2, 2.2, 3.2, 4.2].map((t0, i) => <Wave key={i} a={[1000, 760]} b={[640, 850]} t={t} t0={t0} dur={1.6} amp={20 + i * 8} w={4 + i} />)}
    {call && <g>{[0, 1, 2].map(i => { const k = ((t - 5.6) * 0.7 + i / 3) % 1; return <circle key={i} cx={940} cy={720} r={30 + k * 360} fill="none" stroke="#f6e8c0" strokeWidth={4} opacity={(1 - k) * 0.5} />; })}</g>}
    <Boy x={580} t={t} dir={1} lean={-4 * cl} head={call ? -8 : Math.sin(t * 9) * 5} armF={cl > 0.1 ? [mix(60, 4, cl), mix(-214, -318, cl)] : [60, -214]} armB={cl > 0.1 ? [mix(56, -4, cl), mix(-208, -322, cl)] : [56, -208]} /></Cam>); };

// 11. mengambil senter, berjalan ke kebun
const Beam: React.FC<{ o: V; ang: number; len?: number; op?: number }> = ({ o, ang, len = 520, op = 0.32 }) => (<g><defs><linearGradient id="bm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff1c8" stopOpacity={op} /><stop offset="1" stopColor="#fff1c8" stopOpacity="0" /></linearGradient></defs>
  <g transform={`translate(${o[0]} ${o[1]}) rotate(${ang})`}><path d={`M0 -8 L${len} ${-len * 0.22} L${len} ${len * 0.22} L0 8 Z`} fill="url(#bm)" /></g></g>);
export const C11: React.FC<P> = () => { const t = useT(), take = sm(t, 0.7, 1.5), go = sm(t, 1.8, 5.4), x = mix(520, 900, go);
  const tab: V = [330, 1100];
  return (<Cam z={1.02} ox={600} oy={900}><Night t={t} /><Ground y={FL} /><Garden t={t} /><HouseL t={t} />
    <rect x={300} y={1100} width={110} height={14} fill={INK} /><rect x={310} y={1112} width={12} height={80} fill={INK} /><rect x={388} y={1112} width={12} height={80} fill={INK} />
    {take < 0.5 && <rect x={340} y={1084} width={46} height={16} rx={5} fill="#3a2410" />}
    {take >= 0.5 && go > 0 && <Beam o={[x + 108, 1020]} ang={4} len={460} op={0.3 * go} />}
    <Boy x={t < 1.8 ? mix(380, 520, sm(t, 0, 0.8)) : x} t={t} dir={1} walk={go > 0 && go < 1 ? 1.6 : 0} stride={0.9} lean={take > 0 && take < 1 ? 10 : 2}
      armF={take < 1 ? [mix(40, 110, sm(t, 0.5, 1.0)), mix(-170, -108, sm(t, 0.5, 1.0))] : go > 0 && go < 1 ? undefined : [86, -190]}
      holdF={take >= 0.5 ? (h => <rect x={h[0] - 4} y={h[1] - 6} width={54} height={16} rx={6} fill="#c9a050" />) : undefined} /></Cam>); };

// 12. sosok hitam membelakangi + pertanyaan
export const C12: React.FC<P> = () => { const t = useT(), ask = t >= 6.0, bx = t < 2.5 ? mix(260, 450, sm(t, 0, 2.5)) : 450;
  return (<Cam z={1 + t * 0.006} ox={700} oy={900}><Night t={t} moon={false} /><Ground y={FL} /><Palm x={620} y={FL} s={1.2} t={t} /><Banana x={900} y={FL} s={1.8} t={t} /><Banana x={1040} y={FL} s={1.3} t={t + 2} /><Banana x={720} y={FL} s={1.1} t={t + 1} />
    <Beam o={[bx + 106, 1018]} ang={-6} len={520} op={0.42} /><Shade x={860} y={FL + 6} s={1.5} t={t} />
    <Boy x={bx} t={t} dir={1} walk={t < 2.5 ? 1.5 : 0} stride={0.85} lean={ask ? 6 : 3} talk={ask ? A(68.46 + t) : 0} armF={t < 2.5 ? undefined : [90, -196 + Math.sin(t * 2) * 3]} armB={ask ? [28, -300] : undefined}
      holdF={h => <rect x={h[0] - 4} y={h[1] - 6} width={54} height={16} rx={6} fill="#c9a050" />} /></Cam>); };

// 13. sosok tidak menjawab: dekat
export const C13: React.FC<P> = () => { const t = useT();
  return (<Cam z={1 + t * 0.015} ox={540} oy={800}><Night t={t} moon={false} gx={540} /><Ground y={FL} /><Banana x={160} y={FL} s={1.8} t={t} /><Banana x={950} y={FL} s={2} t={t + 1} />
    <g transform={`translate(${Math.sin(t * 40) * 2.5} 0)`}><Beam o={[-40, 1100]} ang={-18} len={900} op={0.4} /></g><Shade x={560} y={FL + 6} s={2.1} t={t} /></Cam>); };

// 14. kepalanya perlahan menoleh
export const C14: React.FC<P> = () => { const t = useT(), turn = sm(t, 0.6, 3.8);
  return (<Cam z={1.06 + t * 0.012} ox={540} oy={760}><Night t={t} moon={false} gx={540} /><Ground y={FL} /><Banana x={160} y={FL} s={1.8} t={t} /><Banana x={950} y={FL} s={2} t={t + 1} />
    <Beam o={[-40, 1100]} ang={-18} len={900} op={0.35} /><Shade x={560} y={FL + 6} s={2.1} t={t} turn={turn} /></Cam>); };

// 15. dari mulutnya keluar siulan yang sama
export const C15: React.FC<P> = () => { const t = useT();
  return (<Cam z={1 + t * 0.004} ox={620} oy={900}><Night t={t} moon={false} /><Ground y={FL} /><Palm x={1000} y={FL} s={1.2} t={t} /><Banana x={1040} y={FL} s={1.5} t={t + 2} /><Banana x={420} y={FL} s={1.2} t={t + 1} />
    <Shade x={800} y={FL + 6} s={1.5} t={t} turn={1} />
    <Notes a={[744, 706]} b={[360, 880]} t={t} t0={0.6} t1={5.6} n={6} s={1.1} />
    <Beam o={[inch(t), 1020]} ang={-4} len={380} op={0.25} />
    <Boy x={300} t={t} dir={1} lean={-5} head={-6 + Math.sin(t * 12) * 1.5} armF={[90 + Math.sin(t * 17) * 3, -196 + Math.sin(t * 15) * 3]} armB={[24, -170]} holdF={h => <rect x={h[0] - 4} y={h[1] - 6} width={54} height={16} rx={6} fill="#c9a050" />} /></Cam>); };
const inch = (t: number) => 410 + Math.sin(t * 15) * 1.5;

// 16. berlari pulang, bercerita pada ibu
export const C16: React.FC<P> = () => { const t = useT(), run = clamp((t - 0.1) / 2.5, 0, 1), x = mix(980, 470, run);
  return (<Cam z={1.02} ox={600} oy={900}><Night t={t} /><Ground y={FL} /><Garden t={t} /><HouseL t={t} />
    <Fig x={340} y={FL + 8} s={1.14} dir={1} t={t} bun skirt="long" head={run >= 1 ? 4 : 0} armF={run >= 1 ? [60 + Math.sin(t * 3) * 6, -210] : undefined} />
    <Boy x={x} t={t} dir={-1} walk={run > 0 && run < 1 ? 3.4 : 0} stride={1.5} lean={run < 1 ? 14 : 0} armF={run >= 1 ? [90 + Math.sin(t * 6) * 24, -230 + Math.sin(t * 5) * 20] : undefined} armB={run >= 1 ? [70 + Math.sin(t * 6 + 1) * 24, -210] : undefined} talk={run >= 1 ? A(91.35 + t) : 0} /></Cam>); };

// 17. ibu pucat dan bertanya
export const C17: React.FC<P> = ({ g = 0 }) => { const t = useT(), ask = t >= 3.0, chest = sm(t, 0.6, 1.3) * (1 - sm(t, 2.6, 3.0)), pale = sm(t, 0.6, 1.8);
  return (<g><Cam z={1.1} ox={540} oy={900}><Night t={t} fk={1 + pale} gx={540} /><Ground y={FL} /><HouseL t={t} fk={1 - pale * 0.4} />
    <Fig x={430} y={FL + 8} s={1.4} dir={1} t={t} bun skirt="long" lean={ask ? 8 : -5 * chest} head={ask ? 0 : -6 * chest} talk={ask ? A(g + t) : 0}
      armF={ask ? [mix(80, 118, sm(t, 3, 3.6)), mix(-190, -250, sm(t, 3, 3.6))] : [mix(40, 10, chest), mix(-120, -236, chest)]} armB={[18, -140]} />
    <Boy x={640} t={t} dir={-1} s={1.4} lean={ask ? 0 : 3} head={4} armF={[40, -150]} /></Cam>
    <rect width={W} height={1300} fill="#7a8892" opacity={pale * 0.1} /></g>); };

// 18. pemuda mengangguk
export const C18: React.FC<P> = () => { const t = useT(), nod = Math.sin(clamp(t / 1.6, 0, 1) * Math.PI * 2.5) * 12 * (1 - sm(t, 1.4, 2.0));
  return (<Cam z={1.1} ox={540} oy={900}><Night t={t} gx={540} /><Ground y={FL} /><HouseL t={t} />
    <Fig x={430} y={FL + 8} s={1.4} dir={1} t={t} bun skirt="long" lean={8} armF={[118, -250]} armB={[18, -140]} />
    <Boy x={640} t={t} dir={-1} s={1.4} head={nod + 4} lean={nod * 0.3} armF={[40, -150]} /></Cam>); };

// 19–23. dalam rumah: ibu berbisik, siulan dari kamar
export const C19: React.FC<P> = ({ g = 0 }) => { const t = useT(), G = g + t;
  const turn = sm(t, 8.0, 9.0), push = sm(t, 7.5, 18), slit = G < 115.4 ? 0.5 : G < 117.9 ? 1 : G < 120.5 ? 2.2 : G < 123.3 ? 3.2 : 4, open = G < 120.5 ? 6 : G < 123.3 ? 12 : 22 + sm(G, 123.3, 125) * 36;
  const burst = G >= 117.9 && G < 120.5, rec = burst ? Math.sin(clamp((G - 117.9) / 0.5, 0, 1) * Math.PI) * 6 : 0, shake = burst ? Math.sin(t * 70) * 3.5 : 0;
  const fade = sm(G, 124.3, 125.5), notes = G >= 108.6;
  return (<g><Cam z={1 + push * 0.28} ox={840} oy={760} dx={shake}><Bg gx={420} gy={700} gr={760} top="#120905" mid="#6c421b" bot="#a56e34" glow={flick(t)} />
    {Array.from({ length: 13 }, (_, i) => <rect key={i} x={i * 84} y={0} width={4} height={FL} fill="#000" opacity={0.1} />)}
    <line x1={420} y1={0} x2={420} y2={340} stroke={INK} strokeWidth={4} /><circle cx={420} cy={390} r={120 * flick(t, G > 115 ? 2.5 : 1)} fill="#ffe0a4" opacity={0.3} /><path d="M398 346 Q420 312 442 346 L434 396 L406 396 Z" fill="#fbe7b3" /><Ground y={FL} />
    <rect x={770} y={420} width={160} height={FL - 420} fill={INK} stroke="#2a180b" strokeWidth={8} />
    <rect x={850 - open / 2} y={430} width={open} height={FL - 440} fill="#f3c97a" opacity={0.28 + slit * 0.14} /><rect x={850 - open / 2 - 18} y={430} width={open + 36} height={FL - 440} fill="#f3c97a" opacity={0.08 * slit} />
    {notes && <Notes a={[850, 880]} b={[560, 700]} t={G} t0={108.6} t1={G < 117.9 ? 113 : 123} n={G < 117.9 ? 3 : 7} s={1.1} />}
    {burst && <Wave a={[850, 900]} b={[200, 760]} t={G} t0={117.9} dur={2.4} amp={36} w={7} />}
    {G >= 120.5 && G < 123.3 && [0, 1, 2].map(i => { const k = ((G - 120.5) * 0.8 + i / 3) % 1; return <ellipse key={i} cx={850} cy={820} rx={30 + k * 220} ry={60 + k * 300} fill="none" stroke="#f6e8c0" strokeWidth={4} opacity={(1 - k) * 0.5} />; })}
    <Fig x={mix(380, 400, turn) - rec} y={FL + 8} s={1.35} dir={1} t={t} bun skirt="long" lean={G < 112.3 ? mix(2, 12, sm(t, 0.4, 1.2)) : 4 - rec} head={G < 112.3 ? 0 : -6 * turn} talk={G >= 106.9 && G < 111.7 ? A(G) : 0}
      armF={G < 112.3 ? [mix(40, 72, sm(t, 0.4, 1.2)), mix(-150, -300, sm(t, 0.4, 1.2))] : [50, -190]} armB={[16, -150]} />
    <Fig x={mix(560, 580, turn) - rec} y={FL + 8} s={1.35} dir={1 - 2 * (1 - turn)} t={t} lean={-rec} head={G >= 112.3 ? 6 : 0} armF={[30, -150]} /></Cam>
    <rect width={W} height={1300} fill="#000" opacity={fade} /></g>); };

export const SCENES: React.FC<P>[] = [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12, C13, C14, C15, C16, C17, C18, C19];
export const SPAN: [number, number][] = [[0, 9.5], [9.5, 16.54], [16.54, 22.34], [22.34, 30.37], [30.37, 33.62], [33.62, 40.97], [40.97, 43.85], [43.85, 50.19], [50.19, 52.32], [52.32, 62.93], [62.93, 68.46], [68.46, 78.3], [78.3, 80.65], [80.65, 85.17], [85.17, 91.35], [91.35, 96.03], [96.03, 102.47], [102.47, 104.59], [104.59, 126.68]];
