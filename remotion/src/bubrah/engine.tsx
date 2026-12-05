import React from 'react';
import { W } from '../jono/lib';
import { rnd, clamp, sm, mix, INK, Fig, Palm, Banana } from '../taliref/fig';
import { RoomDeco } from './decor';
import { BambuShadow, Gedhek } from './Kelir';
import { GhostFig, FaceScary, HoleScary, FeetPale, WallHole, Flames, KidGhost } from './ghosts';
import { useT, FL, V, flick, Cam, Sky, Halo, Planks, Floor, Shadow, Stars, Moon, Strand, HairMass, Door, Clock, Bulb, Arcs, headPos, Bed, Window } from '../sisir/parts';
import timings from './timings.json';

export type TT = { k: number; start: number; end: number; text: string; speech: number[] };
export const T = timings as TT[];
export type Cast = { w: string; x: number | [number, number]; d?: number; pose?: 'stand' | 'sit' | 'kneel'; o?: number; vis?: [number, number?]; hold?: string; arm?: string; l?: number; s?: number; mv?: [number, number]; y?: number; head?: number };
export type Prop = (string | number)[];
export type Shot = { r: [number, number]; bg: string; m: string; c?: Cast[]; p?: Prop[]; z?: [number, number]; o?: [number, number]; hard?: boolean };
export const SPK: Record<number, string> = { 27: 'ningsih', 34: 'wiryo', 41: 'ningsih', 44: 'ningsih' };
export const PAL: Record<string, any> = {
  dusk: { a: '#2b1409', b: '#b3601f', c: '#f0b25a', w1: '#7b4a22', w2: '#6a3d1b', fl: '#4a2c14', ink: '#150c07', g1: '#1d0e06', g2: '#070302', hl1: '#5a2c10', hl2: '#2a1308', lamp: 0.8 },
  day: { a: '#8e9195', b: '#b7b8b3', c: '#cdcbc2', w1: '#8a7a60', w2: '#7a6a52', fl: '#5a4a38', ink: '#26282b', g1: '#4a4c47', g2: '#2b2d2a', hl1: '#7d8079', hl2: '#5f625b', lamp: 0 },
  night: { a: '#04070f', b: '#0f1e3a', c: '#22406a', w1: '#1f2b44', w2: '#18233a', fl: '#121a2c', ink: '#05070d', g1: '#0a1224', g2: '#03050a', hl1: '#0a1426', hl2: '#070d1a', moon: 1, lamp: 1 },
  rain: { a: '#04060a', b: '#09111a', c: '#122030', w1: '#1a2434', w2: '#141c2a', fl: '#0e1420', ink: '#040508', g1: '#08101a', g2: '#020407', hl1: '#08101a', hl2: '#050a12', rain: 1, lamp: 1 },
  warm: { a: '#3a2412', b: '#6a4222', c: '#8a5a2c', w1: '#7b4a22', w2: '#6a3d1b', fl: '#4a2c14', ink: '#150c07', g1: '#1d0e06', g2: '#070302', hl1: '#5a2c10', hl2: '#2a1308', lamp: 1 },
  dark: { a: '#030304', b: '#08090d', c: '#0e1016', w1: '#1d1812', w2: '#17130e', fl: '#0e0b08', ink: '#020202', g1: '#05060a', g2: '#020203', hl1: '#05060a', hl2: '#030407', lamp: 0, torch: 1 },
  fire: { a: '#2a0c04', b: '#a8420f', c: '#f28a2a', w1: '#7b3a14', w2: '#5a2a0e', fl: '#3a1a0a', ink: '#100502', g1: '#2a1006', g2: '#0a0402', hl1: '#5a1e08', hl2: '#2a0c04', lamp: 1 },
};
const sA = (k: number) => { const i = Math.min(T.length - 1, Math.max(0, Math.floor(k))), f = k - Math.floor(k); return T[i].start + f * (T[i].end - T[i].start); }, sB = (k: number) => T[Math.min(T.length - 1, Math.max(0, Math.floor(k)))].end;

// ── latar luar ──
export const Ruin: React.FC<{ P: any; t: number; k: string; glow?: number; light?: number }> = ({ P, t, k, glow = 0, light = 0 }) => (<g>
  <Sky k={k} a={P.a} b={P.b} c={P.c} />{P.moon && <g><Stars t={t} n={34} /><Moon k={k} x={190} y={250} r={60} /></g>}
  <path d={`M-420 ${FL - 280} Q200 ${FL - 420} 420 ${FL - 300} T820 ${FL - 340} T1500 ${FL - 280} V${FL} H-420 Z`} fill={P.hl1} /><path d={`M-420 ${FL - 150} Q300 ${FL - 260} 600 ${FL - 170} T1500 ${FL - 200} V${FL} H-420 Z`} fill={P.hl2} />
  <g transform={`translate(430 ${FL - 8})`}><path d="M-330 0 L-330 -290 L330 -290 L330 0 Z" fill={P.ink} /><path d="M-390 -290 L-220 -390 L-120 -450 L-30 -440 L40 -470 L130 -452 L220 -390 L390 -290 Z" fill={P.ink} />{[[-200, -420, 50], [60, -462, 44], [200, -400, 40]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={P.a} opacity={0.9} />)}<path d="M-170 -450 L-80 -540 L90 -540 L160 -450 Z" fill={P.ink} />
    {[-230, 60].map(wx => <g key={wx}><rect x={wx} y={-230} width={110} height={120} fill={glow > 0 && wx === 60 ? '#e8b565' : '#0a0604'} opacity={glow > 0 && wx === 60 ? 0.35 + 0.5 * glow * flick(t, 2) : 1} /><path d={`M${wx} -230 l110 120 M${wx + 110} -230 l-110 120`} stroke={P.ink} strokeWidth={9} /></g>)}
    <rect x={-100} y={-230} width={130} height={230} fill="#0a0604" stroke="#2a190c" strokeWidth={5} /><rect x={-48} y={-110} width={26} height={22} rx={3} fill="#8a5a2a" /></g>
  <g transform={`translate(900 ${FL})`}><path d="M-34 0 Q-30 -300 -60 -460 L60 -460 Q30 -300 36 0 Z" fill={P.ink} />{[0, 1, 2, 3, 4, 5, 6].map(i => <ellipse key={i} cx={-210 + i * 70} cy={-560 + Math.abs(i - 3) * 40 + rnd(i) * 30} rx={130} ry={86} fill={P.ink} />)}
    {Array.from({ length: 16 }, (_, i) => <Strand key={i} x={-300 + i * 40} y={-500 + Math.abs(i - 8) * 14} len={260 + rnd(i + 3) * 200} t={t} seed={i} col={P.ink} w={4} sway={14} op={1} />)}</g>
  <rect x={-420} y={FL} width={1920} height={300} fill={P.g1} />{Array.from({ length: 96 }, (_, i) => { const x = rnd(i + 2) * 1920 - 420, h = 70 + rnd(i + 9) * 150; return <path key={i} d={`M${x} ${FL + 40 + rnd(i) * 80} q${8 * Math.sin(t * 1.1 + i)} ${-h * 0.5} ${Math.sin(t * 0.9 + i) * 16 + (rnd(i + 4) - 0.5) * 30} ${-h}`} stroke={P.ink} strokeWidth={5} fill="none" />; })}</g>);
const Village: React.FC<{ P: any; t: number; k: string; far?: number }> = ({ P, t, k, far = 0 }) => (<g><Sky k={k} a={P.a} b={P.b} c={P.c} />{P.moon && <g><Stars t={t} n={30} /><Moon k={k} x={850} y={250} r={56} /></g>}
  <path d={`M-420 ${FL - 260} Q300 ${FL - 380} 600 ${FL - 280} T1500 ${FL - 300} V${FL} H-420 Z`} fill={P.hl1} />
  {[[-300, 0.7], [-60, 0.85], [120, 0.8], [330, 0.65], [760, 0.75], [1180, 0.8], [1400, 0.7]].map(([x, s], i) => <g key={i} transform={`translate(${x} ${FL - 40}) scale(${s})`}><path d="M-120 0 V-170 H120 V0 Z" fill={P.ink} /><path d="M-150 -170 L-70 -250 H70 L150 -170 Z" fill={P.ink} /><rect x={-30} y={-110} width={60} height={50} fill="#f0b45c" opacity={P.lamp * 0.8 * flick(t + i)} /></g>)}
  {far > 0 && <g transform={`translate(940 ${FL - 20}) scale(0.5)`}><path d="M-330 0 V-290 H330 V0 Z" fill={P.ink} /><path d="M-390 -290 L-120 -450 H120 L390 -290 Z" fill={P.ink} /></g>}
  <Palm x={90} y={FL} s={1.4} t={t} col={P.ink} /><Palm x={1000} y={FL} s={1.2} t={t + 1} col={P.ink} /><rect x={-420} y={FL} width={1920} height={300} fill={P.g1} /><path d={`M300 ${FL + 300} L470 ${FL} L560 ${FL} L760 ${FL + 300} Z`} fill={P.g2} opacity={0.8} /></g>);
const Yard: React.FC<{ P: any; t: number; k: string; ghost?: number }> = ({ P, t, k, ghost = 0 }) => (<g><Sky k={k} a={P.a} b={P.b} c={P.c} /><Stars t={t} n={26} /><Moon k={k} x={820} y={220} r={52} />
  <g transform={`translate(1000 ${FL})`}><path d="M-30 0 Q-26 -280 -50 -420 L50 -420 Q26 -280 30 0 Z" fill={P.ink} />{[0, 1, 2, 3, 4].map(i => <ellipse key={i} cx={-130 + i * 60} cy={-500 + Math.abs(i - 2) * 40} rx={120} ry={80} fill={P.ink} />)}</g>
  <rect x={-420} y={FL} width={1920} height={300} fill={P.g1} /><rect x={-420} y={FL + 12} width={1920} height={4} fill="#000" opacity={0.4} /><Halo k={`y${k}`} x={170} y={FL - 100} r={420} col="#ffd48a" o={0.45} />
  <path d={`M-420 ${FL + 60} L-420 0 L330 0 L330 ${FL + 60} Z`} fill={P.ink} /><rect x={40} y={620} width={190} height={FL - 620} fill="#e6b56a" opacity={0.88 * flick(t)} /><rect x={36} y={612} width={198} height={10} fill={P.ink} />
  {ghost > 0 && <rect x={0} y={0} width={0} height={0} />}</g>);
// ── latar dalam ──
const Room: React.FC<{ P: any; t: number; k: string; win?: boolean; lamp?: number; dark?: boolean }> = ({ P, t, k, win = true, lamp = 1, dark }) => (<g><Planks c1={P.w1} c2={P.w2} seed={3} /><Floor k={k} c1={P.fl} c2="#060403" /><rect x={-420} y={FL - 10} width={1920} height={14} fill="#120a05" />
  {win && <Window k={k} x={80} y={300} w={230} h={330} t={t} col={P.moon ? '#1b2c4e' : P.rain ? '#101c2a' : '#7a6a50'} moon={!!P.moon} />}
  {lamp > 0 && !dark && <g><Halo k={`rm${k}`} x={640} y={330} r={620} col="#ffca70" o={0.55 * lamp} /><Bulb k={k} x={640} y={290} t={t} on={lamp} r={540} /></g>}</g>);
const Hall: React.FC<{ P: any; t: number; k: string; open?: number; lock?: boolean; lampo?: number }> = ({ P, t, k, open = 0, lock = true, lampo = 0.5 }) => (<g><Planks c1={P.w1} c2={P.w2} seed={7} /><Floor k={k} c1={P.fl} c2="#030202" /><rect x={-420} y={FL - 10} width={1920} height={14} fill="#0a0604" />
  <Door k={k} x={640} y={430} w={300} h={FL - 430} open={open} col="#3a2210" back="#cfe0ff" glow={0.5} />
  {lock && <g><rect x={800} y={760} width={22} height={50} fill="#4a3a28" /><rect x={790} y={800} width={44} height={56} rx={6} fill="#6a4a2a" stroke="#2a1a0a" strokeWidth={3} /><path d="M798 800 v-26 q14 -22 28 0 v26" fill="none" stroke="#5a4a38" strokeWidth={7} /></g>}
  {lampo > 0 && <Halo k={`hl${k}`} x={300} y={420} r={420} col="#ffd48a" o={lampo * 0.5} />}</g>);

// ── tokoh ──
const Person: React.FC<{ c: Cast; t: number; gt: number; P: any; cur: number; torchK: string; fear?: number; bg?: string }> = ({ c, t, gt, P, cur, torchK, fear = 0, bg }) => {
  if (c.vis && (gt < sA(c.vis[0]) || (c.vis[1] !== undefined && gt >= sA(c.vis[1])))) return null;
  const [r0, r1] = c.mv ? [sA(c.mv[0]), sA(c.mv[1])] : [0, 1];
  const u = Array.isArray(c.x) ? sm(gt, r0, r1) : 0;
  return <PersonI c={c} t={t} gt={gt} P={P} cur={cur} torchK={torchK} u={u} fear={fear} bg={bg} />;
};
const PersonI: React.FC<{ c: Cast; t: number; gt: number; P: any; cur: number; torchK: string; u: number; fear?: number; bg?: string }> = ({ c, t, gt, P, cur, torchK, u, fear = 0, bg }) => {
  const x = Array.isArray(c.x) ? mix(c.x[0], c.x[1], u) : c.x, mvg = Array.isArray(c.x) && u > 0.01 && u < 0.99 ? 1 : 0;
  const d = c.d ?? 1, y = c.y ?? FL + 8, w = c.w, pale = !c.l && (w === 'ghost' || w === 'ningsih' || w === 'sari'), s = c.s ?? (w === 'sari' ? 0.62 : w === 'wiryo' ? 0.98 : 1.04);
  const col = pale ? '#d8d2c2' : P.ink, spk = SPK[cur] === w && gt < T[cur].speech[1] + 0.3 && gt > T[cur].speech[0] - 0.1, pose = c.pose ?? 'stand';
  const hp = headPos(x, y, s, d, pose), a = c.arm;
  let armF: V | undefined, armB: V | undefined;
  if (a === 'cover') { armF = [22, -302]; armB = [10, -296]; } else if (a === 'point') armF = [120, -262]; else if (a === 'up') { armF = [30, -360]; armB = [16, -350]; } else if (a === 'reach') armF = [64, -186]; else if (a === 'ears') { armF = [10, -318]; armB = [-6, -312]; }
  let holdF: ((h: V) => React.ReactNode) | undefined;
  const h = c.hold;
  if (h === 'torch') { armF = [66, -214]; holdF = hh => (<g><rect x={hh[0] - 4} y={hh[1] - 10} width={34} height={14} fill="#2a2a2a" /><circle cx={hh[0] + 32} cy={hh[1] - 3} r={9} fill="#fff7d6" /></g>); }
  if (h === 'phone') { armF = [58, -236]; holdF = hh => (<g><rect x={hh[0] - 8} y={hh[1] - 30} width={26} height={44} rx={4} fill="#cfe0ff" opacity={0.95} /></g>); }
  if (h === 'bag') { armF = [16, -110]; holdF = hh => <rect x={hh[0] - 24} y={hh[1] - 4} width={60} height={64} rx={8} fill={P.ink} />; }
  if (h === 'paper') { armF = [58, -226]; armB = [48, -226]; holdF = hh => <rect x={hh[0] - 18} y={hh[1] - 34} width={44} height={48} fill="#e9dcc0" />; }
  if (h === 'hammer') { const k0 = [177, 178, 179, 176, 182].map(sA).find(q => gt >= q - 0.1 && gt < q + 0.7) ?? -9, p = clamp((gt - k0) / 0.6, 0, 1), sw = k0 > -9 ? Math.sin(p * Math.PI) : 0; armF = [mix(70, 20, sw), mix(-230, -390, sw)]; holdF = hh => <g><rect x={hh[0] - 4} y={hh[1] - 34} width={10} height={60} fill="#3a2a1a" /><rect x={hh[0] - 18} y={hh[1] - 44} width={40} height={22} fill="#1a1a1a" /></g>; }
  const wlk = mvg ? 0.85 : 0;
  return (<g opacity={c.o ?? 1}><Shadow x={x} y={y + 6} rx={80 * s} o={pale ? 0.2 : 0.4} />
    {c.w === 'torch' ? null : null}
    {(w === 'ghost' || w === 'ningsih') && <Halo k={`gp${torchK}`} x={x} y={y - 200} r={300} col="#cfe0ff" o={0.18} />}
    {!c.l && (w === 'ghost' || w === 'ningsih' || w === 'sari') ? (w === 'sari' ? <KidGhost x={x} y={y + 8} s={s} t={t} k={`${w}${torchK}`} /> : <GhostFig x={x} y={y + 8} s={s * 0.95} t={t} v={w === 'ningsih' ? 'ningsih' : bg === 'apt' ? 'back' : bg === 'yard' ? 'tall' : undefined} reach={a === 'point' || a === 'reach'} k={`${w}${torchK}`} tilt={d * 2} />) :
    <Fig x={x} y={y} s={s} dir={d} t={t + x * 0.01} alive={1} hands rim={P.rim} rimCol={P.rimCol} walk={wlk} stride={0.8} pose={pose} col={col} talk={spk ? 1 : 0} head={c.head ?? 0} hat={w === 'wiryo' ? 'peci' : 'none'} beard={w === 'wiryo'} fear={w === 'ardi' ? fear : 0} {...(w === 'ardi' ? { outfit: 'jaket' as const, shoes: true } : {})} face={w === 'ardi' ? 'man' : w === 'wiryo' ? 'old' : w === 'vil' ? 'man' : undefined} {...(w === 'ardi' ? { hair: 'belah' as const } : w === 'vil' ? { hair: 'cepak' as const, build: 1.2 } : w === 'wiryo' ? { build: 1.05 } : {})} {...(w === 'ibu' ? { woman: true, hair: 'bun' as const, build: 1.12 } : w === 'ningsih' ? { woman: true, hair: 'braid' as const, build: 0.88 } : w === 'sari' ? { woman: true, hair: 'tail' as const, build: 0.8 } : { bun: false })} skirt={w === 'wiryo' ? 'kain' : (w === 'ghost' || w === 'ningsih' || w === 'ibu') ? 'long' : w === 'sari' ? 'kain' : 'none'} lean={w === 'wiryo' ? 5 : 0} armF={armF} armB={armB} holdF={holdF} />}
    {h === 'torch' && <TorchCone x={x + 98 * s * d} y={y - 217 * s} d={d} k={torchK} />}</g>);
};
const TorchCone: React.FC<{ x: number; y: number; d: number; k: string }> = ({ x, y, d, k }) => (<g><defs><linearGradient id={`tc${k}`} x1={d > 0 ? 0 : 1} y1="0" x2={d > 0 ? 1 : 0} y2="0"><stop offset="0" stopColor="#fff2c0" stopOpacity="0.8" /><stop offset="1" stopColor="#fff2c0" stopOpacity="0" /></linearGradient></defs>
  <path d={`M${x} ${y} L${x + d * 760} ${y - 190} L${x + d * 760} ${y + 330} Z`} fill={`url(#tc${k})`} opacity={0.72} /></g>);

// ── kartu dekat ──
const Letter: React.FC<{ n: number; t: number }> = ({ n, t }) => (<g><Sky k="lt" a="#1a0e06" b="#2a190c" c="#3a2410" /><Halo k="lt" x={540} y={620} r={780} col="#ffca70" o={0.5} />
  <g transform="translate(540 640) rotate(-1.5)"><rect x={-340} y={-480} width={680} height={920} fill="#e8d8b4" /><rect x={-340} y={-480} width={680} height={920} fill="#8a6a3a" opacity={0.18} />
    {Array.from({ length: 18 }, (_, i) => { const on = clamp(n * 18 - i, 0, 1); if (on <= 0) return null; const y = -400 + i * 46; return <path key={i} d={`M-270 ${y} ` + Array.from({ length: 14 }, (_, j) => `q${rnd(i * 14 + j) * 10} ${-10 + rnd(i + j) * 20} ${on * 38} ${rnd(j + i * 3) * 6 - 3}`).join(' ')} stroke="#2a1a0c" strokeWidth={3} fill="none" opacity={0.85} />; })}</g></g>);
const Photo: React.FC<{ P: any; t: number; back: number; baby?: boolean; neck?: boolean; k: string }> = ({ P, t, back, baby, neck, k }) => { const sx = Math.abs(Math.cos(back * Math.PI)), isBack = back > 0.5; return (<g><Sky k={k} a="#1a0e06" b="#2a190c" c="#3a2410" /><Halo k={`ph${k}`} x={540} y={620} r={760} col="#ffca70" o={0.45} />
  <g transform={`translate(540 640) scale(${sx} 1) rotate(-3)`}><rect x={-340} y={-300} width={680} height={600} fill="#d9c9a0" /><rect x={-310} y={-270} width={620} height={540} fill={isBack ? '#cdbb90' : '#a89468'} />
    {!isBack && !baby && <g transform="translate(0 250)"><Fig x={-140} y={0} s={0.7} dir={1} col="#2a1a0c" skirt="long" bun /><Fig x={120} y={0} s={0.7} dir={-1} col="#2a1a0c" skirt="long" /><Fig x={-10} y={0} s={0.42} dir={1} col="#2a1a0c" />{neck && <circle cx={-6} cy={-110} r={26} fill="none" stroke="#ffd48a" strokeWidth={4} opacity={0.5 + 0.5 * Math.sin(t * 5)} />}</g>}
    {!isBack && baby && <g transform="translate(0 40)"><ellipse cx={0} cy={0} rx={150} ry={100} fill="#5a4026" /><circle cx={0} cy={-70} r={56} fill="#2a1a0c" /></g>}
    {isBack && <text x={0} y={20} textAnchor="middle" fontFamily="Crimson" fontSize={baby ? 64 : 50} fill="#3a2410">{baby ? 'Jaga anakku.' : 'Ardi dan Sari, 1998.'}</text>}
  </g></g>); };
const PhoneScr: React.FC<{ kind: number; t: number; k: string }> = ({ kind, t, k }) => (<g><Sky k={k} a="#04060a" b="#080c14" c="#0c121c" /><Halo k={`pn${k}`} x={540} y={620} r={700} col="#9db8ff" o={0.35} />
  <rect x={250} y={150} width={580} height={1020} rx={60} fill="#06080c" stroke="#222a36" strokeWidth={8} /><rect x={272} y={178} width={536} height={964} rx={44} fill="#0e1622" />
  {kind === 1 && <g><rect x={290} y={220} width={500} height={64} rx={14} fill="#1c2a40" /><text x={310} y={262} fontFamily="Crimson" fontSize={30} fill="#cfe0ff">Nomor tidak dikenal</text><rect x={300} y={330} width={460} height={190} rx={26} fill="#233656" /><text x={326} y={392} fontFamily="Crimson" fontSize={34} fill="#e8f0ff">Ardi... kenapa kamu</text><text x={326} y={440} fontFamily="Crimson" fontSize={34} fill="#e8f0ff">meninggalkan Ibu lagi?</text></g>}
  {kind === 2 && <g><rect x={296} y={240} width={488} height={600} rx={20} fill="#0a0e18" /><rect x={296} y={640} width={488} height={200} fill="#060810" /><g transform="translate(540 860)"><path d="M-170 -60 q150 -40 340 0 v50 h-340 Z" fill="#1a2234" /><ellipse cx={-110} cy={-80} rx={46} ry={30} fill="#222c44" /></g><g transform="translate(700 840)"><Fig x={0} y={0} s={0.7} dir={-1} col="#d8d2c2" skirt="long" /><HairMass x={-4} y={-250} len={230} t={t} n={16} spread={40} col="#0a0706" w={4} sway={8} seed={3} op={1} /></g></g>}
  {kind === 3 && <g><text x={540} y={420} textAnchor="middle" fontFamily="Crimson" fontSize={32} fill="#e8f0ff">Rumah boleh ditinggalkan,</text><text x={540} y={470} textAnchor="middle" fontFamily="Crimson" fontSize={32} fill="#e8f0ff">tetapi penghuninya tidak</text><text x={540} y={520} textAnchor="middle" fontFamily="Crimson" fontSize={32} fill="#e8f0ff">selalu ikut pergi.</text></g>}
  <Arcs x={540} y={140} t={t} n={3} spd={0.6} col="#cfe0ff" o={0.3} /></g>);
const Hole: React.FC<{ t: number; k: string; doll: number; cloth: number }> = ({ t, k, doll, cloth }) => (<g><Sky k={k} a="#0a0806" b="#14100c" c="#1a1510" />
  {Array.from({ length: 144 }, (_, i) => <rect key={i} x={((i % 18) - 4) * 108 - 10 + rnd(i) * 8} y={(Math.floor(i / 18)) * 190} width={104} height={186} fill={rnd(i + 4) > 0.5 ? '#2a2620' : '#24201a'} stroke="#0a0806" strokeWidth={4} />)}
  <HoleScary t={t} k={k} doll={doll} cloth={cloth} flick={flick(t, 2)} /></g>);

// ── latar bergantian ──
const Bg: React.FC<{ sh: Shot; P: any; t: number; gt: number; k: string }> = ({ sh, P, t, gt, k }) => {
  const pr = (n: string) => sh.p?.find(q => q[0] === n), has = (n: string) => !!pr(n);
  const ev = (n: string): number[] => (pr(n) || []).slice(1) as number[];
  const dimK = pr('dim'), dim = dimK ? sm(gt, sA(dimK[1] as number), sA(dimK[1] as number) + 0.25) : 0;
  const op = pr('open'), openA = op ? (op[2] as number) * sm(gt, sA(op[1] as number), sA(op[1] as number) + 1.4) : 0;
  const lampOn = has('nolamp') ? 0 : 1 - dim;
  switch (sh.bg) {
    case 'house': return (<g><Ruin P={P} t={t} k={k} glow={has('glow') ? 1 : 0} />{has('rubble') && <g><path d={`M80 ${FL - 520} L400 ${FL - 420} L460 ${FL - 200} L440 ${FL - 300} L120 ${FL - 300} Z`} fill={P.c} opacity={0.92} /><rect x={90} y={FL - 280} width={700} height={290} fill={P.c} opacity={0.95} />{Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${120 + rnd(i) * 640} ${FL + 6} l${20 + rnd(i + 2) * 50} ${-30 - rnd(i + 5) * 60} l${30 + rnd(i + 8) * 30} ${30 + rnd(i + 9) * 20} Z`} fill={P.ink} />)}</g>}</g>);
    case 'village': return <Village P={P} t={t} k={k} far={has('far') ? 1 : 0} />;
    case 'yard': return <Yard P={P} t={t} k={k} />;
    case 'room': return (<g><Room P={P} t={t} k={k} lamp={lampOn} dark={sh.m === 'dark'} win={!has('nowin')} />
      {has('bed') && <g><Bed x={420} y={FL + 10} k={k} /></g>}
      {has('table') && <g><rect x={300} y={FL - 260} width={520} height={26} fill="#2a170a" /><rect x={330} y={FL - 234} width={24} height={234} fill="#1a0e07" /><rect x={766} y={FL - 234} width={24} height={234} fill="#1a0e07" />{[0, 1, 2].map(i => <ellipse key={i} cx={420 + i * 130} cy={FL - 270} rx={46} ry={12} fill="#cfc2a0" />)}{[0, 1, 2].map(i => <g key={i} opacity={0.4}><path d={`M${420 + i * 130} ${FL - 285} q${10 * Math.sin(t * 2 + i)} -40 0 -80`} stroke="#fff" strokeWidth={4} fill="none" /></g>)}</g>}
      {has('cabinet') && <g><rect x={640} y={FL - 560} width={300} height={560} fill="#2e1a0c" /><rect x={650} y={FL - 548} width={136} height={536} fill="#3a2210" /><rect x={794} y={FL - 548} width={136} height={536} fill="#3a2210" /></g>}
      {has('shelf') && <g><rect x={120} y={500} width={420} height={16} fill="#2a170a" /><rect x={120} y={760} width={420} height={16} fill="#2a170a" />{[0, 1, 2, 3].map(i => <rect key={i} x={150 + i * 90} y={420 + rnd(i) * 20} width={50} height={80} fill="#4a3a28" />)}</g>}
      {has('box') && <g><rect x={420} y={FL - 60} width={180} height={64} fill="#6a4426" /><rect x={420} y={FL - 60} width={180} height={12} fill="#8a5a30" /></g>}
      {has('mist') && <rect x={-420} y={FL - 120} width={1920} height={160} fill="#cfe0ff" opacity={0.08} />}</g>);
    case 'door': return (<g><Planks c1={P.w1} c2={P.w2} seed={5} /><Floor k={k} c1={P.fl} c2="#060403" /><rect x={-420} y={FL - 10} width={1920} height={14} fill="#120a05" />
      <Door k={k} x={400} y={420} w={300} h={FL - 420} open={openA} back={has('outside') ? '#0a1224' : '#ffd9a0'} glow={has('outside') ? 1 : 0.9} /><Clock x={550} y={310} min={0} hr={0} r={44} col="#c9bfa0" />
      {lampOn > 0 && <Halo k={`dl${k}`} x={550} y={260} r={560} col="#ffd48a" o={0.45 * lampOn} />}
      {ev('brak').map((q, i) => { const a = sA(q), kk = (gt - a) / 0.5; return kk > 0 && kk < 1 ? <rect x={-420} key={i} width={1920} height={1400} fill="#fff2cf" opacity={0.25 * (1 - kk)} /> : null; })}</g>);
    case 'hall': return <Hall P={P} t={t} k={k} open={openA} lock={!has('nolock')} lampo={has('nolamp') ? 0 : 0.5} />;
    case 'backroom': { const hk = pr('hole'), hole = hk ? sm(gt, sA(hk[1] as number), sA(hk[1] as number) + 0.5) : 0, ck = pr('crack'), cr = ck ? sm(gt, sA(ck[1] as number), sA(ck[2] as number)) : 0;
      return (<g><Planks c1={P.w1} c2={P.w2} seed={9} /><Floor k={k} c1={P.fl} c2="#030202" /><rect x={360} y={470} width={420} height={640} fill="#17140f" opacity={0.9} />
        {cr > 0 && Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${560 + (rnd(i) - 0.5) * 80} ${760 + (rnd(i + 2) - 0.5) * 80} l${(rnd(i + 3) - 0.5) * 300 * cr} ${(rnd(i + 5) - 0.5) * 360 * cr}`} stroke="#000" strokeWidth={4} opacity={0.8} />)}
        {pr('jejak') && Array.from({ length: 44 }, (_, i) => { const j = pr('jejak')!, r = clamp((gt - sA(j[1] as number)) / Math.max(0.1, sA(j[2] as number) - sA(j[1] as number)) * 44 - i, 0, 1); if (r <= 0) return null; const x = 380 + rnd(i * 3) * 380, y = 520 + rnd(i * 5 + 1) * 520, rot = (rnd(i + 7) - 0.5) * 70; return <g key={i} transform={`translate(${x} ${y}) rotate(${rot}) scale(${0.8 + rnd(i + 2) * 0.5})`} opacity={0.75 * r}><ellipse cx={0} cy={0} rx={22} ry={26} fill="#0a0806" />{[-18, -8, 3, 14].map((fx, q) => <rect key={q} x={fx - 3.5} y={-58 + Math.abs(q - 1.5) * 7} width={7} height={34} rx={3.5} fill="#0a0806" />)}<rect x={-36} y={-18} width={26} height={8} rx={4} transform="rotate(-35 -26 -14)" fill="#0a0806" /></g>; })}
        {pr('tulis') && (() => { const j = pr('tulis')!, r = clamp((gt - sA(j[1] as number)) / Math.max(0.1, sA(j[2] as number) - sA(j[1] as number)), 0, 1); return <g opacity={Math.min(1, r * 4)}>{['SATU ORANG SUDAH', 'MENJADI BAGIAN', 'DARI RUMAH INI.'].map((l, q) => <text key={q} x={570} y={650 + q * 52} textAnchor="middle" fontFamily="Crimson, serif" fontWeight={700} fontSize={36} fill="#f2c28a" opacity={clamp(r * 3 - q, 0, 1)} style={{ filter: 'blur(0.6px)' }}>{l}</text>)}</g>; })()}
        {hole > 0 && <WallHole x={560} y={760} s={hole} t={t} />}
        {ev('hit').map((q, i) => { const kk = (gt - sA(q) - 0.25) / 0.6; return kk > 0 && kk < 1 ? <g key={i}>{Array.from({ length: 8 }, (_, j) => <circle key={j} cx={560 + (rnd(j + i) - 0.5) * 240 * kk} cy={760 + (rnd(j + 3) - 0.3) * 200 * kk + 80 * kk * kk} r={5 * (1 - kk)} fill="#8a8070" />)}</g> : null; })}
        <Door k={k} x={90} y={430} w={230} h={FL - 430} open={0.5} back="#1a1e2a" glow={0.9} col="#2a1a0c" /></g>); }
    case 'wiryo': return (<g><Sky k={k} a={P.a} b={P.b} c={P.c} /><Palm x={960} y={FL} s={1.6} t={t} col={P.ink} /><Banana x={80} y={FL} s={1.5} t={t} col={P.ink} /><Planks x={180} y={560} w={740} h={FL - 560} c1="#6a5a40" c2="#5a4a34" seed={11} pw={90} />
      <path d="M130 560 L260 440 H840 L960 560 Z" fill={P.ink} /><rect x={420} y={700} width={220} height={FL - 700} fill="#241608" /><rect x={470} y={640} width={120} height={90} fill="#e8b565" opacity={P.lamp * 0.7} /><rect x={-420} y={FL} width={1920} height={300} fill={P.g1} />
      <rect x={180} y={FL - 100} width={300} height={22} fill="#2a1a0c" /><rect x={200} y={FL - 78} width={16} height={78} fill="#1a0e07" /><rect x={440} y={FL - 78} width={16} height={78} fill="#1a0e07" /></g>);
    case 'city': return (<g><Sky k={k} a="#04060c" b="#0a1020" c="#1a2440" />{Array.from({ length: 15 }, (_, i) => { const x = (i - 3) * 130 - 10, h = 400 + rnd(i) * 520; return <g key={i}><rect x={x} y={FL - h} width={118} height={h} fill="#05070d" />{Array.from({ length: 14 }, (_, j) => <rect key={j} x={x + 14 + (j % 3) * 34} y={FL - h + 30 + Math.floor(j / 3) * 70} width={20} height={34} fill="#e8c070" opacity={rnd(i * 20 + j) > 0.6 ? 0.8 : 0.05} />)}</g>; })}<rect x={-420} y={FL} width={1920} height={300} fill="#070a12" /><Halo k={`cy${k}`} x={200} y={FL - 200} r={420} col="#ffd48a" o={0.4} /><rect x={196} y={FL - 420} width={10} height={420} fill="#05070d" /></g>);
    case 'apt': return (<g><Planks c1="#243044" c2="#1c2638" seed={13} /><Floor k={k} c1="#141a28" c2="#04060a" /><Window k={k} x={720} y={300} w={260} h={420} t={t} col="#2a3a60" moon /><Halo k={`ap${k}`} x={850} y={500} r={460} col="#9db8ff" o={0.22} />
      <Bed x={120} y={FL + 10} k={k} /><path d={`M150 ${FL - 128} q150 -56 360 -36 l0 44 h-360 Z`} fill="#0a0e18" /><ellipse cx={170} cy={FL - 156} rx={46} ry={34} fill="#0a0e18" /></g>);
    case 'fire': return (<g><Sky k={k} a={P.a} b={P.b} c={P.c} /><Halo k={`fr${k}`} x={540} y={FL - 280} r={900} col="#ffb050" o={0.8 * flick(t, 3)} /><rect x={-420} y={FL} width={1920} height={300} fill={P.g1} />
      <g transform={`translate(540 ${FL})`}><path d="M-330 0 V-290 H330 V0 Z" fill={P.ink} /><path d="M-390 -290 L-120 -450 H120 L390 -290 Z" fill={P.ink} /><Flames t={t} x0={-330} x1={330} y={-10} n={13} hmax={330} /><Flames t={t + 3} x0={-330} x1={330} y={-10} n={9} hmax={200} /></g></g>);
    case 'letter': { const a = pr('lines')!; return <Letter n={clamp((gt - sA(a[1] as number)) / Math.max(0.1, sB(a[2] as number) - sA(a[1] as number)), 0, 1) * (a[4] as number - (a[3] as number)) + (a[3] as number)} t={t} />; }
    case 'photo': { const f = pr('flip'); return <Photo P={P} t={t} k={k} back={f ? sm(gt, sA(f[1] as number), sA(f[1] as number) + 0.6) : has('back') ? 1 : 0} baby={has('baby')} neck={has('neck')} />; }
    case 'phone': return <PhoneScr kind={(pr('chat') || [0, 1])[1] as number} t={t} k={k} />;
    case 'hole': return <Hole t={t} k={k} doll={has('nodoll') ? 0 : 1} cloth={has('nocloth') ? 0 : 0.9} />;
    case 'face': { const f = pr('face')!, p = sm(gt, sA(f[1] as number), sA(f[1] as number) + (f[2] as number)), sml = sm(gt, sA((f[3] ?? 999) as number), sA((f[3] ?? 999) as number) + 1);
      return (<g><Sky k={k} a="#04060c" b="#0a1020" c="#121c34" /><Halo k={`fc${k}`} x={540} y={620} r={700} col="#cfe0ff" o={0.22} /><FaceScary t={t} p={p} sml={sml} k={k} /></g>); }
    case 'tree': return (<g><Sky k={k} a={P.a} b={P.b} c={P.c} /><rect x={-420} y={FL} width={1920} height={300} fill={P.g1} /><g transform={`translate(560 ${FL})`}><path d="M-60 0 Q-50 -300 -90 -520 L90 -520 Q50 -300 70 0 Z" fill={P.ink} />{[0, 1, 2, 3, 4, 5].map(i => <ellipse key={i} cx={-300 + i * 120} cy={-620 + Math.abs(i - 2.5) * 50} rx={190} ry={120} fill={P.ink} />)}{Array.from({ length: 22 }, (_, i) => <Strand key={i} x={-380 + i * 36} y={-540 + Math.abs(i - 11) * 10} len={300 + rnd(i) * 220} t={t} seed={i} col={P.ink} w={5} sway={14} op={1} />)}</g></g>);
    default: return <Sky k={k} a={P.a} b={P.b} c={P.c} />;
  }
};
export const ShotView: React.FC<{ sh: Shot; i: number; g: number; durS: number; wide?: boolean }> = ({ sh, i, g, durS, wide }) => {
  const t = useT(), gt = g + t, P = PAL[sh.m] || PAL.night, k = 's' + i;
  let cur = T.findIndex((c, j) => gt >= c.start && (gt < c.end || j === T.length - 1)); cur = Math.max(0, cur);
  const z = mix(sh.z?.[0] ?? 1.02, sh.z?.[1] ?? 1.08, clamp(t / Math.max(1, durS), 0, 1)), o = sh.o || [540, 760];
  const pr = (n: string) => sh.p?.find(q => q[0] === n);
  const shk = pr('shake'), sk = shk && gt >= sA(shk[1] as number) && gt < sA((shk[2] ?? (shk[1] as number) + 1) as number) ? 1 : 0;
  const fl = pr('flick'), fk = fl && gt >= sA(fl[1] as number) ? (Math.sin(gt * 40) > 0.1 ? 0.35 : 1) : 1;
  const vs = (sh.p?.filter(q => q[0] === 'voice') || []).filter(q => gt >= sA(q[4] as number) && gt < sA((q[5] ?? (q[4] as number) + 1) as number));
  const ns = (sh.p?.filter(q => q[0] === 'notes') || []).filter(q => gt >= sA(q[3] as number) && gt < sA((q[4] ?? (q[3] as number) + 1) as number));
  const dark = sh.m === 'dark' || sh.m === 'night' || sh.m === 'rain';
  const dimK = pr('dim'), dm = dimK ? sm(gt, sA(dimK[1] as number), sA(dimK[1] as number) + 0.25) : 0;
  const bl = pr('blink'), bk = bl ? clamp(1 - Math.abs((gt - sA(bl[1] as number) - 0.5) / 0.35), 0, 1) : 0;
  return (<g opacity={fk}><Cam z={z} ox={o[0]} oy={o[1]} dx={sk * Math.sin(t * 70) * 9} dy={sk * Math.cos(t * 83) * 6}>
    {wide && ['letter', 'photo', 'phone', 'face', 'hole'].includes(sh.bg) ? <g transform="translate(0 130)"><Bg sh={sh} P={P} t={t} gt={gt} k={k} /></g> : <Bg sh={sh} P={P} t={t} gt={gt} k={k} />}
    {['room', 'hall', 'backroom', 'door'].includes(sh.bg) && <RoomDeco bg={sh.bg} t={t} wide={!!wide} seed={i} />}
    {['room', 'hall', 'backroom', 'door'].includes(sh.bg) && <Gedhek o={0.09} />}
    {['village', 'yard', 'house', 'room', 'door', 'backroom', 'hall', 'wiryo'].includes(sh.bg) && <BambuShadow t={t} seed={i} o={['day', 'dusk', 'warm'].includes(sh.m) ? 0.34 : 0.17} />}
    {['room', 'hall', 'backroom', 'door', 'wiryo'].includes(sh.bg) && sh.c?.filter(c0 => c0.w === 'wiryo').map((c0, j) => { const c: Cast = Array.isArray(c0.x) && !c0.mv ? { ...c0, mv: [sh.r[0], sh.r[1] + 1] } : c0; return <g key={'sh' + j} opacity={0.18} filter="url(#kelirBlur)" transform="translate(-170 -330) scale(1.38)"><Person c={c} t={t} gt={gt} P={P} cur={cur} torchK={k + 'z' + j} /></g>; })}
    {sh.c?.map((c0, j) => { const c: Cast = Array.isArray(c0.x) && !c0.mv ? { ...c0, mv: [sh.r[0], sh.r[1] + 1] } : c0; return <Person key={j} c={c} t={t} gt={gt} P={P} cur={cur} torchK={k + j} fear={ghostFactor(sh, gt)} bg={sh.bg} />; })}
    {vs.map((q, j) => <Arcs key={j} x={q[1] as number} y={q[2] as number} t={t} dir={q[3] as number} n={4} spd={0.7} amp={1.4} col="#fff0c4" />)}
    {ns.map((q, j) => <g key={j}>{Array.from({ length: 5 }, (_, n) => { const kk = ((t * 0.4 + n / 5) % 1); return <g key={n} transform={`translate(${(q[1] as number) + Math.sin(kk * 9 + n) * 30} ${(q[2] as number) - kk * 360}) rotate(${Math.sin(kk * 8 + n) * 16})`} opacity={Math.sin(kk * Math.PI) * 0.8}><ellipse cx={0} cy={0} rx={13} ry={9} fill="#f6e8c0" /><rect x={9} y={-44} width={4} height={44} fill="#f6e8c0" /></g>; })}</g>)}
    {(sh.p?.filter(q => q[0] === 'palu') || []).map((q, i) => { const a0 = sA(q[3] as number), b0 = sA(q[4] as number); if (gt < a0 || gt > b0) return null; const ph = ((gt - a0) * 1.5) % 1, sw = ph < 0.55 ? -62 + (ph / 0.55) * 140 : 78 - ((ph - 0.55) / 0.45) * 140; return <g key={i} transform={`translate(${q[1]} ${q[2]}) rotate(${sw})`}><rect x={-4} y={-120} width={8} height={126} rx={3} fill="#2a1a0c" /><rect x={-30} y={-138} width={60} height={26} rx={3} fill="#15120f" /><rect x={-30} y={-138} width={60} height={5} fill="#5a5a60" opacity={0.6} /></g>; })}
    {(pr('tok') || []).slice(1).map((q, i) => { const a = sA(q as number) + 0.05, kk = (gt - a) / 0.7, tp = sh.bg === 'hall' ? [790, 800] : [550, 760]; return kk > 0 && kk < 1 ? <g key={i}><Arcs x={tp[0] + 150} y={tp[1]} t={kk} n={2} spd={1} col="#fff0c4" amp={1.1} o={0.7} /><Arcs x={tp[0] - 150} y={tp[1]} t={kk} dir={-1} n={2} spd={1} col="#fff0c4" amp={1.1} o={0.7} /></g> : null; })}
    {(pr('brak') || []).slice(1).map((q, i) => { const kk = (gt - sA(q as number)) / 0.5; return kk > 0 && kk < 1 ? <rect x={-420} key={i} width={1920} height={1400} fill="#fff2cf" opacity={0.25 * (1 - kk)} /> : null; })}
    {pr('feet') && gt >= sA(pr('feet')![1] as number) && gt < sA(pr('feet')![2] as number) && <g opacity={sm(gt, sA(pr('feet')![1] as number), sA(pr('feet')![1] as number) + 0.6) * (1 - sm(gt, sA(pr('feet')![2] as number) - 0.9, sA(pr('feet')![2] as number)))}><FeetPale x={790} y={FL - 70} t={t} /></g>}
    {has2(sh, 'mist') && <g><rect x={-420} y={FL - 200} width={1920} height={260} fill="#cfe0ff" opacity={0.07} /></g>}
    </Cam>
    {dm > 0 && <rect x={-420} width={1920} height={1400} fill="#010103" opacity={0.86 * dm} />}
    {dark && !sh.c?.some(c => c.hold === 'torch') && null}
    {P.rain && Array.from({ length: 130 }, (_, n) => { const x = (rnd(n) * 2100 + t * 160) % 2000 - 460, y = ((rnd(n + 5) * 1500 + t * 1400 * (0.8 + rnd(n + 9) * 0.5)) % 1500) - 60; return <line key={n} x1={x} y1={y} x2={x - 14} y2={y + 46} stroke="#9fb4cc" strokeWidth={2} opacity={0.35} />; })}
    {bk > 0 && <g><rect x={-420} width={1920} height={700 * bk} fill="#000" /><rect x={-420} y={1400 - 700 * bk} width={1920} height={700 * bk} fill="#000" /></g>}
  </g>);
};
const has2 = (sh: Shot, n: string) => !!sh.p?.find(q => q[0] === n);

// kehadiran hantu (0..1) pada waktu t untuk shot sh: naik halus saat muncul, turun saat hilang; untuk efek horor di Cine
export const ghostFactor = (sh: Shot, t: number) => {
  let g = sh.bg === 'face' ? 1 : 0;
  for (const c of sh.c ?? []) if (!c.l && (c.w === 'ghost' || c.w === 'ningsih' || c.w === 'sari')) {
    const a = c.vis ? sA(c.vis[0]) : T[sh.r[0]].start, b = c.vis && c.vis[1] != null ? sA(c.vis[1]) : T[Math.min(T.length - 1, sh.r[1])].end;
    g = Math.max(g, Math.min(1, Math.max(0, (t - a) / 0.6)) * Math.min(1, Math.max(0, (b - t) / 0.5)));
  }
  return g;
};

PAL.dark.rim = 0.75; PAL.dark.rimCol = '#a8c0f0'; PAL.night.rim = 0.5; PAL.night.rimCol = '#9fb4e8'; PAL.rain.rim = 0.55; PAL.rain.rimCol = '#9fb4e8';

// Palet kelir: dinding terang (jadi amber bercahaya setelah gradasi), tanah dan tokoh gelap pekat.
Object.assign(PAL.dusk, { a: '#b07838', b: '#e0a85e', c: '#f4c47e', w1: '#d49a54', w2: '#c58c48', fl: '#5a3a1c', ink: '#0a0604', g1: '#2a190c', g2: '#120a05', rim: 0.2, rimCol: '#ffd08a' });
Object.assign(PAL.warm, { a: '#b07838', b: '#e0a85e', c: '#f4c47e', w1: '#d49a54', w2: '#c58c48', fl: '#5a3a1c', ink: '#0a0604', g1: '#2a190c', g2: '#120a05', rim: 0.2, rimCol: '#ffd08a' });
Object.assign(PAL.day, { a: '#d8d3c4', b: '#e6e1d2', c: '#efe9da', w1: '#cfc6b0', w2: '#c2b9a2', fl: '#6a5d48', ink: '#0c0a08', g1: '#3a3228', g2: '#1a1612', rim: 0.15, rimCol: '#fff0d0' });
Object.assign(PAL.night, { a: '#3a2a1a', b: '#6a4a2a', c: '#8a6038', w1: '#9a6a38', w2: '#8a5c30', fl: '#2a1c10', ink: '#060403', g1: '#1a110a', g2: '#0a0603', rim: 0.2, rimCol: '#ffc880' });
Object.assign(PAL.rain, { a: '#2a1e12', b: '#4a3420', c: '#6a4a2a', w1: '#7a5430', w2: '#6a4828', fl: '#20150c', ink: '#050302', g1: '#140d07', g2: '#080503', rim: 0.2, rimCol: '#ffc880' });
Object.assign(PAL.dark, { a: '#2a1c10', b: '#44301c', c: '#5e4426', w1: '#6a4a2a', w2: '#5a3e22', fl: '#1a1109', ink: '#030201', g1: '#0e0904', g2: '#060402', rim: 0.25, rimCol: '#ffc880' });
