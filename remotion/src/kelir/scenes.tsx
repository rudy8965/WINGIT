import React from 'react';
import { Fig } from '../taliref/fig';
import { L, W, H, SC, R, Finish, Grove, Grass, Motes, Beringin, Rumah, Lampu, Bale, Rak, Kotak, Bangku, PintuKusen, AtapDalam, LantaiDalam, DindingAnyam, Retak, Lubang, Serpih, Telapak, Tulisan } from './art';

export type Opt = Record<string, any>;
import { TPalu, TLampu, TGagang, TTanah } from './tutup';
export type CastItem = { k: 'wiryo' | 'duduk' | 'nenek' | 'hantu' | 'tidur'; x: number; y: number; s?: number; [key: string]: any };
const INK = '#050302';

// ---------- tokoh ----------
export const Wiryo: React.FC<{ x: number; y: number; s?: number; dir?: number; t: number; torch?: boolean; lantern?: boolean; walk?: number; fear?: number }> = ({ x, y, s = 1.3, dir = 1, t, torch, lantern, walk = 0, fear = 0 }) => (<g transform={`translate(${x} ${y})`}>
  <Fig x={0} y={0} s={s} dir={dir} t={t} calm={0.5} walk={walk} stride={0.8} col={INK} hat="peci" beard face="old" fear={fear} rim={0} head={Math.sin(t * 0.53 + 1.1) * 2.2 + Math.sin(t * 0.21) * 1.5} />
  {torch && <g transform={`translate(${dir * 70 * s} ${-150 * s})`}><rect x={-6} y={-8} width={12} height={34} rx={3} fill={INK} /><path d={`M${dir * 6} -4 L${dir * 360} -50 L${dir * 360} 60 Z`} fill="#ffe9a8" opacity={0.28} style={{ mixBlendMode: 'screen' }} /><circle cx={dir * 6} cy={-4} r={20} fill="#fff0c0" opacity={0.9} /></g>}
  {lantern && <g transform={`translate(${dir * 58 * s} ${-110 * s})`}><circle cx={0} cy={0} r={70} fill="url(#kglow)" /><rect x={-9} y={-12} width={18} height={26} rx={3} fill="#ffcf7a" opacity={0.9} /><rect x={-11} y={-14} width={22} height={4} fill={INK} /><rect x={-11} y={12} width={22} height={4} fill={INK} /><path d="M-9 -12V14M9 -12V14M0 -12V14" stroke={INK} strokeWidth={1.4} /></g>}
</g>);

export const Duduk: React.FC<{ x: number; y: number; s?: number; flip?: boolean; lean?: number; t?: number }> = ({ x, y, s = 1.12, flip, lean = 0, t = 0 }) => { const br = Math.sin(t * 1.3); return (<g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} fill={INK}>
  <rect x={-92} y={0} width={190} height={22} rx={5} /><rect x={-76} y={20} width={14} height={146} /><rect x={66} y={20} width={14} height={146} /><rect x={-76} y={96} width={156} height={8} />
  <g stroke={INK} strokeLinecap="round" strokeLinejoin="round" fill="none"><path d="M34 -28 L-160 -34" strokeWidth={56} /><path d="M-160 -34 L-176 134" strokeWidth={42} /><path d="M20 -30 L-150 -22 L-160 128" strokeWidth={34} opacity={0.9} /></g>
  <path d="M-216 156 Q-214 126 -188 124 L-150 126 Q-146 150 -150 160 Z" />
  <g transform={`rotate(${-3 + lean + br * 0.6} 10 -10) translate(0 ${br * 1.2})`}>
    <path d="M60 -6 Q70 -90 56 -160 Q50 -218 30 -252 Q8 -270 -14 -258 Q-38 -240 -40 -190 Q-48 -110 -40 -10 Z" />
    <path d="M-24 -262 Q-30 -240 -22 -228 L12 -230 Q18 -250 14 -266 Z" />
    <path d="M-9 -272 L-7 -292 L8 -292 L11 -270 Z" />
    <g transform={`rotate(${Math.sin(t * 0.5 + 1.2) * 2.4 + Math.sin(t * 0.19) * 1.2} -4 -282)`}><g transform="translate(-4 -286) scale(1.16) translate(4 290)"><ellipse cx={-4} cy={-326} rx={27} ry={33} /><path d="M-28 -332 L-44 -318 L-28 -312 Z" /><path d="M-26 -308 Q-24 -284 -4 -280 Q16 -288 20 -310 Z" />
    <path d="M-32 -346 L-30 -374 Q-4 -386 22 -374 L24 -346 Q-4 -354 -32 -346 Z" /></g></g>
    <g stroke={INK} strokeLinecap="round" strokeLinejoin="round" fill="none"><path d="M24 -238 L8 -146 L-110 -62" strokeWidth={26} /></g><ellipse cx={-122} cy={-56} rx={19} ry={13} />
  </g></g>); };

export const Nenek: React.FC<{ x: number; y: number; s?: number; swing?: number; turn?: number; point?: boolean; t: number }> = ({ x, y, s = 1, swing = 0, turn = 0, point, t }) => (<g transform={`translate(${x} ${y + Math.sin(t * 1.4) * 1.6}) scale(${s} ${s * (1 + Math.sin(t * 1.4) * 0.004)})`} fill={INK}>
  <path d="M-70 -230 Q-96 -100 -116 0 L116 0 Q94 -100 74 -230 Z" /><path d="M-100 -60 q40 12 80 0 t80 0 t60 0" stroke="#2a1c10" strokeWidth={2.4} fill="none" opacity={0.7} />
  <path d="M-62 -230 Q-84 -330 -54 -402 Q-10 -444 40 -422 Q74 -382 72 -300 L72 -230 Z" />
  <path d="M-62 -300 q40 20 80 0 M-50 -340 q36 14 80 0" stroke="#2a1c10" strokeWidth={2} fill="none" opacity={0.6} />
  {turn < 0.5 ? <g transform={`rotate(${Math.sin(t * 0.6 + 0.5) * 1.8} -10 -420)`}><ellipse cx={-10} cy={-452} rx={34} ry={38} /><circle cx={-26} cy={-486} r={26} /><path d={`M-40 -440 q-10 ${50 + Math.sin(t * 1.3) * 3} -4 110`} stroke={INK} strokeWidth={8} fill="none" /></g>
   : <g transform={`translate(${6 + (1 - turn) * 0} 0)`}><ellipse cx={0} cy={-452} rx={38} ry={44} fill="#2a2016" /><ellipse cx={0} cy={-446} rx={30} ry={38} fill="#d9c9a4" /><ellipse cx={-12} cy={-454} rx={9} ry={12} fill={INK} /><ellipse cx={13} cy={-454} rx={9} ry={12} fill={INK} /><path d="M-16 -420 Q0 -402 18 -420 Q0 -410 -16 -420Z" fill={INK} stroke={INK} strokeWidth={4} />{Array.from({ length: 6 }, (_, i) => <rect key={i} x={-14 + i * 5.4} y={-424} width={3.4} height={6} fill="#efe6c8" />)}<path d="M-6 -440 L-10 -426 M12 -440 L16 -428" stroke="#6a5a40" strokeWidth={1.6} opacity={0.6} /><path d="M-30 -470 Q-36 -440 -30 -420" stroke={INK} strokeWidth={5} fill="none" /></g>}
  {point ? <path d="M30 -380 L180 -430 L190 -412 L36 -356 Z" /> : <g transform={`rotate(${-52 + swing * 112} 30 -392)`}><path d="M20 -404 L108 -436 L116 -416 L28 -380 Z" /><rect x={108} y={-530} width={11} height={118} /><rect x={90} y={-552} width={48} height={26} rx={3} /><rect x={90} y={-552} width={48} height={5} fill="#6a5a50" opacity={0.5} /></g>}
  {point && <g><ellipse cx={192} cy={-420} rx={14} ry={10} /><rect x={196} y={-424} width={40} height={7} rx={3} /></g>}
</g>);

export const Hantu: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (<g transform={`translate(${x} ${y}) scale(${s * 0.84} ${s * 1.18}) rotate(${Math.sin(t * 0.5) * 1.2} 0 0)`} fill={INK}>
  <path d="M-60 -260 Q-84 -120 -96 0 L96 0 Q84 -120 60 -260 Z" /><path d="M-50 -260 Q-60 -340 -34 -392 L34 -392 Q60 -340 50 -260 Z" />
  <g transform="rotate(14 0 -400)"><ellipse cx={0} cy={-426} rx={32} ry={40} />{Array.from({ length: 26 }, (_, i) => { const x0 = (i - 13) * 2.8, L = 200 + R(i, 2) * 140; return <path key={i} d={`M${x0} -440 q${(R(i) - 0.5) * 40 + Math.sin(t * 0.8 + i) * 4} ${L * 0.5} ${(R(i, 3) - 0.5) * 50} ${L}`} stroke={INK} strokeWidth={3.6} fill="none" />; })}</g>
  <path d="M-52 -340 Q-110 -200 -96 -70 L-84 -70 Q-92 -200 -42 -330 Z" /><path d="M52 -340 Q110 -200 96 -70 L84 -70 Q92 -200 42 -330 Z" />
  <g stroke="#bfae88" strokeWidth={2.6} fill="none" opacity={0.3}><path d="M-60 -260 Q-84 -120 -96 0" /><path d="M60 -260 Q84 -120 96 0" /></g></g>);

export const Wajah: React.FC<{ t: number; sml: number }> = ({ t, sml }) => (<g>
  <rect width={W} height={SC} fill="#1a0e06" /><rect width={W} height={SC} fill="url(#kwallW)" opacity={0.45} />
  <circle cx={540} cy={170} r={86} fill={INK} /><path d="M470 130 L610 210" stroke="#7a5a30" strokeWidth={6} />
  <path d="M-40 1290 Q-120 700 200 330 Q540 80 880 330 Q1180 700 1120 1290 Z" fill={INK} />
  {Array.from({ length: 40 }, (_, i) => <path key={i} d={`M${200 + R(i) * 680} 200 q${(R(i, 2) - 0.5) * 120} 500 ${(R(i, 3) - 0.5) * 240} 1000`} stroke="#14090a" strokeWidth={5} fill="none" opacity={0.6} />)}
  <defs><radialGradient id="kface" cx="50%" cy="42%" r="62%"><stop offset="0" stopColor="#efe2bd" /><stop offset="0.6" stopColor="#bfae88" /><stop offset="1" stopColor="#5a4a30" /></radialGradient></defs>
  <path d="M540 330 Q330 350 318 640 Q320 900 440 1040 Q540 1130 640 1040 Q760 900 762 640 Q750 350 540 330 Z" fill="url(#kface)" />
  <ellipse cx={398} cy={820} rx={50} ry={90} fill="#3a2a18" opacity={0.28} /><ellipse cx={682} cy={820} rx={50} ry={90} fill="#3a2a18" opacity={0.28} />
  <path d="M470 490 Q540 470 612 490" stroke="#2a1c0e" strokeWidth={5} fill="none" opacity={0.55} />
  {[[434, 650], [646, 650]].map(([cx, cy], i) => <g key={i}><ellipse cx={cx} cy={cy} rx={64} ry={50} fill="#0a0604" /><ellipse cx={cx} cy={cy + 30} rx={58} ry={24} fill="#2a1c0e" opacity={0.5} /><path d={`M${cx} ${cy + 46} q${i ? 8 : -8} 120 ${i ? 4 : -4} 190`} stroke="#050302" strokeWidth={9} fill="none" opacity={0.85} /></g>)}
  <path d="M540 690 L516 820 Q540 842 564 820 Z" fill="#7a6644" opacity={0.6} /><path d="M520 842 q20 14 40 0" stroke="#050302" strokeWidth={5} fill="none" />
  <g transform={`translate(540 940)`}><path d={`M-160 0 Q0 ${70 + sml * 130} 160 0 Q0 ${40 + sml * 60} -160 0 Z`} fill="#050302" />{Array.from({ length: 13 }, (_, i) => { const x = -140 + i * 23, y = 2 + (70 + sml * 130) * (1 - Math.pow((x / 160), 2)) * 0.5; return <rect key={i} x={x} y={y - 4 - sml * 6} width={13} height={8 + sml * 10 + (i % 3) * 3} fill="#e8dcc0" opacity={0.95} />; })}<path d="M-160 0 Q-176 -16 -190 -34 M160 0 Q176 -16 190 -34" stroke="#050302" strokeWidth={7} fill="none" /></g>
  <path d="M540 520 L520 700 Q540 730 560 700 Z" fill="#8a7650" opacity={0.35} /><path d="M360 600 Q380 760 430 900 M720 600 Q700 760 650 900" stroke="#3a2a18" strokeWidth={14} opacity={0.18} fill="none" />
  <path d="M470 440 Q540 420 610 440 M455 470 Q540 448 625 470" stroke="#2a1c0e" strokeWidth={3} fill="none" opacity={0.5} />
  {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${330 + R(i, 7) * 420} 330 q${(R(i, 8) - 0.5) * 90} 300 ${(R(i, 9) - 0.5) * 140} ${520 + R(i) * 300}`} stroke="#0a0505" strokeWidth={3 + R(i, 5) * 3} fill="none" opacity={0.4} />)}
  <path d="M380 940 Q400 1020 470 1070 M700 940 Q680 1020 610 1070" stroke="#2a1c0e" strokeWidth={4} fill="none" opacity={0.5} />
  <circle cx={430} cy={604} r={5} fill="#050302" opacity={0.6} /><circle cx={650} cy={604} r={5} fill="#050302" opacity={0.6} />
  <g stroke="#2a1c0e" fill="none" opacity={0.6}><path d="M380 520 l-14 60 l16 40 M700 540 l16 50 l-12 50 M470 1010 l-10 40 M630 1000 l14 50" strokeWidth={3} /></g>
</g>);

// ---------- adegan ----------
const Langit: React.FC<{ k: 'D' | 'M' | 'N'; t: number; sun?: boolean; moon?: boolean }> = ({ k, t, sun, moon }) => (<g><rect width={W} height={SC} fill={`url(#ksky${k})`} />
  {sun && <g><circle cx={820} cy={760} r={190} fill="#ffe0a0" opacity={0.35} /><circle cx={820} cy={760} r={74} fill="#ffe9bc" /></g>}
  {moon && <g><circle cx={200} cy={250} r={150} fill="#ffe0a0" opacity={0.18} /><circle cx={200} cy={250} r={58} fill="#f6e2b0" /><circle cx={182} cy={236} r={10} fill="#d8c08a" opacity={0.6} /></g>}
  {Array.from({ length: k === 'N' ? 40 : 0 }, (_, i) => <circle key={i} cx={R(i, 2) * W} cy={R(i, 3) * 700} r={1.2 + R(i) * 1.6} fill="#fff1d0" opacity={0.3 + 0.4 * Math.abs(Math.sin(t * 0.7 + i))} />)}</g>);
const Bukit: React.FC<{ y: number; col: string; op?: number; seed: number }> = ({ y, col, op = 1, seed }) => (<path d={`M0 ${SC} L0 ${y} ${Array.from({ length: 13 }, (_, i) => `L${i * 90} ${y - 30 - R(seed, i) * 90}`).join(' ')} L${W} ${y} L${W} ${SC} Z`} fill={col} opacity={op} />);
const Tanah: React.FC<{ y: number; seed?: number }> = ({ y, seed = 1 }) => (<g><rect y={y} width={W} height={SC - y} fill="#0c0905" /><ellipse cx={540} cy={y + 4} rx={620} ry={28} fill="#e6dcc4" opacity={0.2} /><L k="near"><Grass y={y} seed={seed} /></L></g>);

export const SDesa: React.FC<{ t: number; o: Opt }> = ({ t, o }) => (<g><L k="far"><Langit k="D" t={t} sun />
  <Bukit y={880} col="#7a5424" op={0.55} seed={3} /><Grove n={20} seed={5} w={[14, 22]} col="#6a4a24" op={0.45} blur="url(#kb7)" top={[300, 460]} bot={960} t={t} /><rect y={760} width={W} height={260} fill="url(#kfog)" opacity={0.7} /></L>
  <L k="back"><Bukit y={1000} col="#3a2410" op={0.8} seed={9} />
  {[[120, 1010, 0.34], [920, 1004, 0.3], [700, 1020, 0.26]].map(([x, y, s], i) => <Rumah key={i} x={x} y={y} s={s} col="#2a1a0c" jadi />)}</L>
  <Rumah x={420} y={1090} s={o.big ? 1.0 : 0.62} col="#0b0805" t={t} /><Beringin x={880} y={1130} s={1.1} /><Tanah y={1120} /><L k="near"><Motes t={t} n={16} y0={300} y1={1000} /></L></g>);
export const SRumahLuar: React.FC<{ t: number; o: Opt }> = ({ t, o }) => (<g><L k="far"><Langit k={o.night ? 'N' : 'D'} t={t} sun={!o.night} moon={o.night} />
  <Bukit y={900} col={o.night ? '#2a1a0c' : '#7a5424'} op={0.5} seed={4} /><rect y={800} width={W} height={260} fill="url(#kfog)" opacity={0.5} /></L>
  <Rumah x={o.hx ?? 540} y={1150} s={o.s ?? 1.5} col="#0b0805" lit={o.lit} rubble={o.rubble} roof={o.roof ?? 0} t={t} tambah={o.tambah ?? 0} />
  <Beringin x={1010} y={1180} s={0.9} /><Tanah y={1150} seed={2} /><L k="near"><Motes t={t} n={14} y0={300} y1={1000} /></L></g>);
export const SHalaman: React.FC<{ t: number; o: Opt }> = ({ t, o }) => (<g><L k="far"><Langit k="N" t={t} moon />
  <Grove n={18} seed={21} w={[14, 22]} col="#3a2814" op={0.5} blur="url(#kb7)" top={[250, 420]} bot={1100} t={t} /><rect y={760} width={W} height={300} fill="url(#kfog)" opacity={0.6} /></L>
  <Rumah x={300} y={1100} s={0.7} col="#0b0805" lit={o.lit} /><Beringin x={820} y={1160} s={1.2} /><Tanah y={1140} seed={4} />
  <L k="near"><rect y={980} width={W} height={200} fill="url(#kfog)" opacity={0.55} /><Motes t={t} n={20} y0={300} y1={1000} /></L></g>);
export const SPintu: React.FC<{ t: number; o: Opt }> = ({ t, o }) => (<g><L k="far"><rect width={W} height={SC} fill="#2a1a0c" /><rect width={W} height={SC} fill="url(#kweave)" opacity={0.8} />
  {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 92} y={0} width={4} height={SC} fill="#000" opacity={0.35} />)}</L>
  <rect x={190} y={190} width={700} height={1000} fill="#140b05" /><rect x={230} y={230} width={620} height={920} fill="#1e1209" />
  <g stroke="#3a2412" strokeWidth={6} fill="none"><rect x={260} y={260} width={560} height={380} /><rect x={260} y={680} width={560} height={440} /></g>
  <path d="M540 190 V1190" stroke="#050302" strokeWidth={10} />
  <g transform={`translate(540 190)`}><rect x={-20} y={0} width={40} height={1000} fill="#ffcf7a" opacity={Math.min(0.95, (o.open ?? 0) * 1.6)} /></g>
  <circle cx={500} cy={720} r={20} fill="#8a6a3a" opacity={0.7} /><circle cx={580} cy={720} r={20} fill="#8a6a3a" opacity={0.7} />
  <Retak cx={820} cy={300} k={0.5} n={7} /></g>);
export const SKamarH: React.FC<{ t: number; o: Opt }> = ({ t, o }) => { const fl = 0.94 + 0.06 * Math.sin(t * 6.1) * Math.sin(t * 2.3), cf = 1 + 0.1 * Math.sin(t * 15) * Math.sin(t * 6.7), on = !!o.lampu; const bx = 700, by = 470; return (<g>
  <defs><radialGradient id="khw" cx={bx / W} cy={by / SC} r="0.85"><stop offset="0" stopColor="#f9bf5c" /><stop offset="0.3" stopColor="#e09a3c" /><stop offset="0.65" stopColor="#a8601e" /><stop offset="1" stopColor="#4a2208" /></radialGradient>
  <radialGradient id="khn" cx="0.72" cy="0.42" r="0.9"><stop offset="0" stopColor="#2f3a4c" /><stop offset="0.5" stopColor="#1a212d" /><stop offset="1" stopColor="#0b0e14" /></radialGradient>
  <radialGradient id="khg" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#fff3c4" stopOpacity="0.95" /><stop offset="0.25" stopColor="#ffd27a" stopOpacity="0.55" /><stop offset="1" stopColor="#ffb040" stopOpacity="0" /></radialGradient>
  <linearGradient id="khm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b8c8e0" stopOpacity="0.5" /><stop offset="1" stopColor="#b8c8e0" stopOpacity="0" /></linearGradient></defs>
  <rect width={W} height={SC} fill={on ? 'url(#khw)' : 'url(#khn)'} />
  {/* pita bawah dinding */}
  <rect y={860} width={W} height={246} fill={on ? '#7a4416' : '#05070b'} opacity={on ? 0.28 : 0.35} /><rect y={858} width={W} height={3} fill={on ? '#3a1c08' : '#030406'} opacity={0.6} />
  {/* jendela berkisi */}
  <g><rect x={760} y={520} width={190} height={230} fill={on ? '#c98a3a' : '#9db4d3'} opacity={on ? 0.35 : 0.75} />{Array.from({ length: 8 }, (_, i) => <rect key={i} x={760} y={528 + i * 28} width={190} height={13} fill={on ? '#7a4416' : '#2a3446'} opacity={0.9} />)}<rect x={752} y={512} width={206} height={10} fill="#0c0805" /><rect x={752} y={750} width={206} height={10} fill="#0c0805" /><rect x={752} y={512} width={10} height={248} fill="#0c0805" /><rect x={948} y={512} width={10} height={248} fill="#0c0805" /></g>
  {!on && <polygon points="760,750 950,750 1180,1106 610,1106" fill="url(#khm)" opacity={0.35} />}
  {/* foto kecil berbingkai */}
  <g><line x1={560} y1={470} x2={585} y2={540} stroke="#1a0c04" strokeWidth={2} /><line x1={640} y1={470} x2={615} y2={540} stroke="#1a0c04" strokeWidth={2} /><rect x={540} y={540} width={100} height={130} fill="#120a06" /><rect x={550} y={550} width={80} height={110} fill={on ? '#a8743a' : '#3a4558'} opacity={0.8} /><ellipse cx={590} cy={592} rx={14} ry={17} fill="#120a06" opacity={0.7} /><path d="M 562 660 C 566 624 614 624 618 660 Z" fill="#120a06" opacity={0.7} /></g>
  {/* pintu papan dengan palang diagonal */}
  <g><rect x={60} y={560} width={270} height={546} fill={on ? '#2a1608' : '#07090d'} />{[0, 1, 2, 3, 4].map((i) => <line key={i} x1={60 + (i + 1) * 45} y1={560} x2={60 + (i + 1) * 45} y2={1106} stroke="#000" strokeWidth={3} opacity={0.5} />)}<line x1={80} y1={1086} x2={310} y2={580} stroke="#000" strokeWidth={10} opacity={0.55} /><rect x={50} y={550} width={290} height={14} fill="#0a0604" /><rect x={50} y={550} width={14} height={556} fill="#0a0604" /><rect x={326} y={550} width={14} height={556} fill="#0a0604" />{o.doorLit && <rect x={150} y={1100} width={120} height={6} fill="#ffcf7a" opacity={0.7} />}</g>
  {on && <g><rect x={bx - 2} y={0} width={4} height={by - 60} fill="#1a0c04" /><circle cx={bx} cy={by} r={230 * fl} fill="url(#khg)" /><ellipse cx={bx} cy={by - 8} rx={26} ry={34} fill="#fff6d0" /><rect x={bx - 14} y={by - 62} width={28} height={30} fill="#1a0c04" /></g>}
  <rect y={1106} width={W} height={SC - 1106} fill="#120804" />
  {o.dipan && <g transform={`translate(${o.baleX ?? 640} 1140)`}><rect x={-(o.baleW ?? 700) / 2} y={-132} width={o.baleW ?? 700} height={30} rx={5} fill="#1a2438" /><rect x={-(o.baleW ?? 700) / 2} y={-134} width={o.baleW ?? 700} height={4} fill="#4a5c82" opacity={0.8} />{[-(o.baleW ?? 700) / 2 + 14, (o.baleW ?? 700) / 2 - 34].map((px) => <rect key={px} x={px} y={-102} width={22} height={102} fill="#0a1020" />)}<rect x={-(o.baleW ?? 700) / 2 + 10} y={-58} width={(o.baleW ?? 700) - 20} height={9} fill="#0a1020" /><ellipse cx={-(o.baleW ?? 700) / 2 + 90} cy={-150} rx={64} ry={24} fill="#2e3d60" /><rect x={-(o.baleW ?? 700) / 2 + 20} y={-120} width={(o.baleW ?? 700) - 40} height={10} fill="#26344f" /></g>}{o.bale && <Bale x={o.baleX ?? 770} y={1140} w={o.baleW ?? 560} mound={o.mound} />}{o.kotak && <g><Kotak x={90} y={1150} s={1} /><Kotak x={210} y={1160} s={0.8} /></g>}
  {/* lilin di meja kecil saat lampu mati */}
  {!on && <g><rect x={452} y={1060} width={60} height={46} fill="#07090d" /><rect x={444} y={1052} width={76} height={10} fill="#07090d" /><rect x={476} y={1010} width={10} height={42} fill="#cfc4a8" /><ellipse cx={481} cy={1000} rx={6 * cf} ry={13 * cf} fill="#ffcf7a" /><circle cx={481} cy={1002} r={150 * cf} fill="url(#kglow)" opacity={0.55} style={{ mixBlendMode: 'screen' }} /></g>}</g>); };
export const SKamar: React.FC<{ t: number; o: Opt }> = ({ t, o }) => (<g><L k="far"><DindingAnyam /><AtapDalam /></L>
  <PintuKusen x={150} y={300} w={430} h={806} open={o.open ?? 0.4} lit={o.doorLit ?? true} t={t} />
  <LantaiDalam y={1106} />{(o.doorLit ?? true) && <polygon points="150,1106 580,1106 800,1290 -60,1290" fill="url(#kbeam)" />}
  {o.dipan && <g transform={`translate(${o.baleX ?? 640} 1140)`}><rect x={-(o.baleW ?? 700) / 2} y={-132} width={o.baleW ?? 700} height={30} rx={5} fill="#1a2438" /><rect x={-(o.baleW ?? 700) / 2} y={-134} width={o.baleW ?? 700} height={4} fill="#4a5c82" opacity={0.8} />{[-(o.baleW ?? 700) / 2 + 14, (o.baleW ?? 700) / 2 - 34].map((px) => <rect key={px} x={px} y={-102} width={22} height={102} fill="#0a1020" />)}<rect x={-(o.baleW ?? 700) / 2 + 10} y={-58} width={(o.baleW ?? 700) - 20} height={9} fill="#0a1020" /><ellipse cx={-(o.baleW ?? 700) / 2 + 90} cy={-150} rx={64} ry={24} fill="#2e3d60" /><rect x={-(o.baleW ?? 700) / 2 + 20} y={-120} width={(o.baleW ?? 700) - 40} height={10} fill="#26344f" /></g>}{o.bale && <Bale x={o.baleX ?? 770} y={1140} w={o.baleW ?? 560} mound={o.mound} />}{o.rak && <Rak x={o.rakX ?? 930} y={1130} s={1.2} />}{o.kotak && <L k="near"><Kotak x={90} y={1150} s={1} /><Kotak x={210} y={1160} s={0.8} /></L>}
  {o.lampu && <Lampu x={o.lampuX ?? 940} y={1130} t={t} on s={0.9} />}{o.bangku && <Bangku x={760} y={1130} />}
  {o.retak && <Retak cx={820} cy={560} k={0.6} n={8} />}</g>);
export const SLorong: React.FC<{ t: number; o: Opt }> = ({ t, o }) => (<g><L k="far"><rect width={W} height={SC} fill="#1a0e06" />
  <polygon points="0,0 1080,0 700,520 380,520" fill="#2a1608" /><polygon points="0,0 380,520 380,860 0,1290" fill="#4a2a10" /><polygon points="1080,0 700,520 700,860 1080,1290" fill="#3a200c" /><polygon points="0,1290 380,860 700,860 1080,1290" fill="url(#kflr)" />
  <rect x={380} y={520} width={320} height={340} fill="#e9a850" opacity={o.end ?? 0.7} /></L>
  {Array.from({ length: 9 }, (_, i) => { const q = (i + 1) / 10; return <g key={i}><line x1={380 * q} y1={520 * q} x2={1080 - 380 * q} y2={520 * q} stroke="#0a0502" strokeWidth={14 * (1 - q) + 3} opacity={0.75} /><line x1={380 * q} y1={1290 - 430 * q} x2={700 + (1 - q) * 380} y2={1290 - 430 * q} stroke="#0a0502" strokeWidth={3} opacity={0.5} /></g>; })}
  {[[0.12, 0.34], [0.45, 0.62], [0.74, 0.86]].map(([a, b], i) => <g key={i}><polygon points={`${380 * a},${520 * a + 40} ${380 * b},${520 * b + 40} ${380 * b},${860 * b + 120} ${380 * a},${860 * a + 100}`} fill="#0c0603" opacity={0.55} /><polygon points={`${1080 - 380 * a},${520 * a + 40} ${1080 - 380 * b},${520 * b + 40} ${1080 - 380 * b},${860 * b + 120} ${1080 - 380 * a},${860 * a + 100}`} fill="#0c0603" opacity={0.55} /></g>)}
  <circle cx={540} cy={690} r={300} fill="url(#kglow)" opacity={0.6} style={{ mixBlendMode: 'screen' }} /><path d="M380 860 L700 860 L1000 1290 L80 1290 Z" fill="#e9a850" opacity={0.12 * (o.end ?? 0.7)} />
  <rect x={0} y={0} width={W} height={SC} fill="#050302" opacity={0.18} />
  <g opacity={0.5} stroke="#000" strokeWidth={4}>{[0.2, 0.5, 0.8].map((q) => <line key={q} x1={380 * q} y1={520 + 340 * q} x2={0} y2={q * 1290} />)}</g>
  <L k="near">{[[60, 300, 160, 700], [900, 330, 150, 640]].map(([x, y, w, h], i) => <PintuKusen key={i} x={x} y={y} w={w} h={h} open={0.1} lit={false} />)}</L>
  <rect x={0} y={0} width={W} height={SC} fill="url(#kweave)" opacity={0.5} /><L k="near"><Motes t={t} n={14} y0={300} y1={1100} /></L></g>);
const Lemari: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (<g transform={`translate(${x} ${y}) scale(${s})`}>
  <rect x={-130} y={-470} width={260} height={440} fill="#070402" /><rect x={-146} y={-492} width={292} height={28} fill="#050302" /><rect x={-138} y={-508} width={276} height={18} fill="#070402" /><path d="M-60 -508 Q0 -548 60 -508 Z" fill="#050302" />
  <rect x={-116} y={-440} width={106} height={330} fill="#0d0805" stroke="#3a2412" strokeWidth={3} /><rect x={10} y={-440} width={106} height={330} fill="#0d0805" stroke="#3a2412" strokeWidth={3} />
  <rect x={-98} y={-420} width={70} height={130} fill="none" stroke="#2a1a0c" strokeWidth={3} /><rect x={28} y={-420} width={70} height={130} fill="none" stroke="#2a1a0c" strokeWidth={3} /><rect x={-98} y={-270} width={70} height={140} fill="none" stroke="#2a1a0c" strokeWidth={3} /><rect x={28} y={-270} width={70} height={140} fill="none" stroke="#2a1a0c" strokeWidth={3} />
  <path d="M-63 -400 q-18 30 0 60 q18 -30 0 -60 M63 -400 q-18 30 0 60 q18 -30 0 -60" stroke="#3a2412" strokeWidth={2.5} fill="none" />
  <circle cx={-18} cy={-270} r={7} fill="#7a5a30" /><circle cx={18} cy={-270} r={7} fill="#7a5a30" /><rect x={-118} y={-110} width={236} height={78} fill="#050302" /><rect x={-122} y={-30} width={22} height={30} fill="#050302" /><rect x={100} y={-30} width={22} height={30} fill="#050302" />
  <rect x={124} y={-470} width={6} height={440} fill="#4a2e14" opacity={0.5} /></g>);
export const SBelakang: React.FC<{ t: number; o: Opt }> = ({ t, o }) => { const hit = 0.5 + 0.5 * Math.sin(t * 1.1); return (<g><L k="far"><defs><radialGradient id="khw2" cx="0.55" cy="0.4" r="0.9"><stop offset="0" stopColor="#e9a64c" /><stop offset="0.4" stopColor="#b8691f" /><stop offset="1" stopColor="#3a1a07" /></radialGradient></defs><rect width={W} height={SC} fill="url(#khw2)" /></L><LantaiDalam y={1106} />
  <PintuKusen x={40} y={420} w={200} h={686} open={0.2} lit={false} />
  {o.furn && <Lemari x={o.retak != null ? 1000 : 860} y={1112} s={o.retak != null ? 0.9 : 1.12} />}
  {o.kotak && <L k="near"><Kotak x={900} y={1160} s={1.1} /><Kotak x={760} y={1170} s={0.8} /></L>}
  {o.retak != null && <Retak cx={o.cx ?? 560} cy={o.cy ?? 760} k={o.retak} n={11} />}{o.lubang && <Lubang cx={o.cx ?? 560} cy={o.cy ?? 760} s={o.lubang} />}
  {o.hit && <Serpih cx={o.cx ?? 560} cy={o.cy ?? 760} dy={hit * 24} n={o.hit} />}{o.jejak != null && <Telapak n={44} seed={7} reveal={o.jejak} />}{o.tulisan != null && <Tulisan reveal={o.tulisan} />}</g>); };
export const SPagi: React.FC<{ t: number; o: Opt }> = ({ t, o }) => (<g><L k="far"><rect width={W} height={SC} fill="#f0d9a4" /><rect width={W} height={SC} fill="url(#kskyD)" opacity={0.55} />
  <Grove n={24} seed={31} w={[14, 24]} col="#9a6e34" op={0.4} blur="url(#kb7)" top={[0, 120]} bot={1060} t={t} /><rect y={700} width={W} height={400} fill="url(#kfog)" /></L>
  <Rumah x={540} y={1130} s={0.78} col="#2a2218" t={t} /><Tanah y={1120} seed={6} /><L k="near"><Motes t={t} n={10} /></L></g>);
export const SBambuMalam: React.FC<{ t: number; o: Opt }> = ({ t }) => (<g><L k="far"><rect width={W} height={SC} fill="url(#kskyM)" />
  <Grove n={26} seed={11} w={[16, 26]} col="#6e6454" op={0.5} blur="url(#kb7)" top={[-40, 120]} bot={1130} t={t} /><rect y={780} width={W} height={300} fill="url(#kfog)" /></L><L k="back">
  <Grove n={15} seed={41} w={[30, 46]} col="#3a3228" op={0.78} blur="url(#kb2)" top={[-80, 60]} bot={1160} t={t} /><rect y={900} width={W} height={260} fill="url(#kfog)" opacity={0.7} /></L>
  <Tanah y={1120} /><L k="near"><Grove n={6} seed={77} w={[44, 70]} col="#0d0a07" op={1} top={[-100, 0]} bot={1240} t={t} /><Motes t={t} n={26} /></L></g>);
export const SAtas: React.FC<{ t: number; o: Opt }> = ({ t, o }) => { const tr = o.trail ?? 0, wk = o.walk ?? 0, n = 14, wx = 380 + 260 * wk, wy2 = 1180 - 880 * wk; return (<g><rect width={W} height={SC} fill="#3a2210" />
  {Array.from({ length: 12 }, (_, i) => <g key={i}><rect x={i * 90} y={0} width={90} height={SC} fill={i % 2 ? '#40260f' : '#34200d'} /><line x1={i * 90} y1={0} x2={i * 90} y2={SC} stroke="#150a04" strokeWidth={5} />{Array.from({ length: 5 }, (_, q) => <line key={q} x1={i * 90 + 14 + q * 15} y1={R(i, q) * SC} x2={i * 90 + 16 + q * 15} y2={R(i, q) * SC + 90 + R(q, i) * 160} stroke="#27160a" strokeWidth={2} opacity={0.6} />)}<line x1={i * 90} y1={300 + R(i, 9) * 700} x2={i * 90 + 90} y2={300 + R(i, 9) * 700} stroke="#150a04" strokeWidth={4} /></g>)}
  <circle cx={540} cy={620} r={620} fill="url(#kglow)" opacity={0.55} style={{ mixBlendMode: 'screen' }} /><rect width={100} height={SC} fill="#140a04" /><rect x={W - 100} width={100} height={SC} fill="#140a04" /><rect x={96} width={8} height={SC} fill="#7a5028" opacity={0.6} /><rect x={W - 104} width={8} height={SC} fill="#7a5028" opacity={0.6} />
  {Array.from({ length: n }, (_, i) => { const q = i / (n - 1), px = 330 + q * 300 + (i % 2 ? 36 : -36) + Math.sin(q * 5) * 40, py = 1230 - q * 840; return i < Math.floor(n * tr) ? <ellipse key={i} cx={px} cy={py} rx={22} ry={46} transform={`rotate(${(i % 2 ? 8 : -8)} ${px} ${py})`} fill="#0a0604" opacity={0.85} /> : null; })}
  {o.walk != null && (() => { const sw = Math.sin(t * 6), bob = Math.abs(Math.sin(t * 6)) * 3; return <g transform={`translate(${wx} ${wy2}) scale(2.3)`}>
    <path d="M 44 -44 L -150 -430 L 250 -430 Z" fill="#ffe9a8" opacity={0.2} style={{ mixBlendMode: 'screen' }} />
    <ellipse cx={14} cy={10} rx={66} ry={44} fill="#000" opacity={0.35} />
    <ellipse cx={-14} cy={44 + sw * 16} rx={13} ry={22} fill={INK} /><ellipse cx={14} cy={44 - sw * 16} rx={13} ry={22} fill={INK} />
    <ellipse cx={-62} cy={4 - sw * 16} rx={12} ry={32} fill={INK} transform={`rotate(${-sw * 6} -62 4)`} />
    <path d={`M -64 ${-4 - bob} Q -66 -34 -32 -38 L 32 -38 Q 66 -34 64 ${-4 - bob} Q 62 28 34 34 L -34 34 Q -62 28 -64 ${-4 - bob} Z`} fill={INK} />
    <path d="M 0 -34 L 0 30" stroke="#1c1008" strokeWidth={3} opacity={0.8} /><path d="M -60 -10 Q -30 -40 0 -36 Q 30 -40 60 -10" fill="none" stroke="#ffd596" strokeWidth={2.2} opacity={0.45} />
    <path d="M 40 -20 L 56 -50 L 60 -66" fill="none" stroke={INK} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />
    <ellipse cx={0} cy={-4 - bob} rx={22} ry={25} fill="#120b05" /><path d={`M -22 ${-10 - bob} Q 0 ${-34 - bob} 22 ${-10 - bob}`} fill="none" stroke="#ffd596" strokeWidth={2.4} opacity={0.55} />
    <rect x={-18} y={-22 - bob} width={36} height={20} rx={9} fill="#050302" />
    <circle cx={60} cy={-72} r={12} fill="#fff0c0" /><circle cx={60} cy={-72} r={64} fill="url(#kglow)" opacity={0.5} style={{ mixBlendMode: 'screen' }} /></g>; })()}
  <Motes t={t} n={12} /></g>); };
export const SWajah: React.FC<{ t: number; o: Opt }> = ({ t, o }) => <Wajah t={t} sml={o.sml ?? 0.5} />;

export const SCENES: Record<string, React.FC<{ t: number; o: Opt }>> = { desa: SDesa, luar: SRumahLuar, halaman: SHalaman, pintu: SPintu, kamar: SKamarH, kamarh: SKamarH, lorong: SLorong, belakang: SBelakang, pagi: SPagi, bambu: SBambuMalam, wajah: SWajah, atas: SAtas, tpalu: TPalu, tlampu: TLampu, tgagang: TGagang, ttanah: TTanah };
