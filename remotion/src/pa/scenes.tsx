import React from 'react';
import { SarangLaba, Lentera, DindingBilik, JendelaBesar, LampuGantung, BaleBale, KainGantung, RakToples, Karung, LampuTeplok, Tikar, LantaiPerspektif, CahayaJendela } from '../kelir/semua';
import { Perancah as _P, Sumur, Gentong, JemuranBambu, Lumbung, PagarBambu, PohonPisang, Keranjang, KursiRotan, TiangListrik } from '../kelir/aset';
import { L, W, SC, R, Motes, Grass, Stalk } from '../kelir/art';
import { SKamarH } from '../kelir/scenes';
import { Sky, Kampung, Dekor, Pohon, JSCENES } from '../js/scenes';

// Adegan "Panggil Aki": kampung pinggir hutan, rumah ujung (kayu tua), halaman berjejak, hutan bambu.
export type Opt = Record<string, any>;
const INK = '#0b0705';
const GY = 1106;
const BLUR = <defs><clipPath id="pkc"><rect x={640} y={400} width={540} height={720} /></clipPath><filter id="pblur"><feGaussianBlur stdDeviation="3.5" /></filter><filter id="pblur2"><feGaussianBlur stdDeviation="6" /></filter></defs>;


// rumpun bambu ramping beruas dengan jumbai daun kecil di ujung
const Grove: React.FC<{ n: number; seed: number; w: [number, number]; col: string; op: number; blur?: string; top: [number, number]; bot: number; t: number }> = ({ n, seed, w, col, op, blur, top, bot, t }) => (
  <g opacity={op} filter={blur}>{Array.from({ length: n }, (_, i) => { const x = -40 + (i + R(seed, i) * 0.8) * ((W + 80) / n), ww = w[0] * 0.7 + R(seed, i + 3) * (w[1] - w[0]) * 0.6, tp = top[0] + R(seed, i + 5) * (top[1] - top[0]), sw = Math.sin(t * 0.4 + i * 1.3) * 0.35 + (R(seed, i + 8) - 0.5) * 2;
    return <g key={i} transform={`rotate(${sw} ${x} ${bot})`}><Stalk x={x} w={ww} top={tp} bot={bot} col={col} i={seed + i} sway={0} leaves={false} />
      {[0, 1, 2].map((j) => { const y = tp + 30 + j * 70, d = (i + j) % 2 ? -1 : 1; return <g key={j}>{[0, 1, 2].map((k) => <path key={k} d={`M ${x} ${y} Q ${x + d * (40 + k * 22)} ${y - 4 + k * 14} ${x + d * (70 + k * 26)} ${y + 40 + k * 24}`} stroke={col} strokeWidth={5} fill="none" strokeLinecap="round" />)}</g>; })}</g>; })}</g>
);

// ---------- rumah ujung (kayu tua, teras, pintu bergembok, bangku) ----------
export const RumahUjung: React.FC<{ x: number; y: number; s?: number; night?: boolean; lit?: boolean; buka?: number; retak?: number; gembok?: boolean; bangku?: 'tegak' | 'jatuh' | 'none'; t?: number; col?: string }> = ({ x, y, s = 1, night, lit, buka = 0, retak = 0, gembok = true, bangku = 'tegak', t = 0, col }) => {
  const c = col ?? (night ? '#05070c' : INK), door = night ? '#0e1220' : '#2a1608', win = lit ? '#ffcf7a' : night ? '#121a2c' : '#3a1c0a';
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <polygon points="-360,-318 0,-540 360,-318" fill={c} />
    {Array.from({ length: 6 }, (_, i) => <line key={i} x1={-340 + i * 18} y1={-318 - i * 34} x2={340 - i * 18} y2={-318 - i * 34} stroke="#000" strokeOpacity={0.35} strokeWidth={3} />)}
    <rect x={-290} y={-330} width={580} height={330} fill={c} />
    {Array.from({ length: 16 }, (_, i) => <line key={i} x1={-290 + i * 36.5} y1={-330} x2={-290 + i * 36.5} y2={0} stroke="#000" strokeOpacity={0.4} strokeWidth={3} />)}
    {[-205, 125].map((wx) => <g key={wx}><rect x={wx} y={-250} width={80} height={86} fill={win} />{[1, 2].map((k) => <line key={k} x1={wx + k * 27} y1={-250} x2={wx + k * 27} y2={-164} stroke={c} strokeWidth={5} />)}</g>)}
    {/* pintu */}
    <rect x={-52} y={-262} width={104} height={262} fill="#000" />
    <g style={{ transformOrigin: '-52px 0' }} transform={`translate(-52 0) scale(${1 - buka * 0.7} 1) translate(52 0)`}>
      <rect x={-52} y={-262} width={104} height={262} fill={door} />
      {[-26, 0, 26].map((px) => <line key={px} x1={px} y1={-262} x2={px} y2={0} stroke="#000" strokeOpacity={0.55} strokeWidth={3} />)}
      <line x1={-52} y1={-130} x2={52} y2={-130} stroke="#000" strokeOpacity={0.5} strokeWidth={5} />
      {retak > 0 && <path d={`M -10 0 L -4 ${-50 * retak - 20} L -16 ${-100 * retak - 30} L -2 ${-170 * retak - 30} L -12 ${-262 * retak}`} stroke="#000" strokeWidth={6} fill="none" />}
      {gembok && buka < 0.2 && <g><rect x={30} y={-128} width={14} height={26} rx={3} fill={night ? '#7f8aa0' : '#8a7a5c'} /><path d="M 33 -128 q 4 -14 8 0" stroke={night ? '#7f8aa0' : '#8a7a5c'} strokeWidth={3} fill="none" /></g>}
    </g>
    {/* teras */}
    <rect x={-310} y={0} width={620} height={18} fill={c} />
    {[-290, 290].map((px) => <rect key={px} x={px - 8} y={-300} width={16} height={300} fill={c} />)}
    {bangku === 'tegak' && <g fill={c}><rect x={150} y={-70} width={110} height={12} /><rect x={158} y={-58} width={9} height={58} /><rect x={243} y={-58} width={9} height={58} /></g>}
    {bangku === 'jatuh' && <g fill={c} transform="translate(210 0) rotate(-78)"><rect x={-55} y={-12} width={110} height={12} /><rect x={-47} y={0} width={9} height={58} /><rect x={38} y={0} width={9} height={58} /></g>}
  </g>);
};

const Rumput: React.FC<{ y: number; rebah?: number; seed?: number; x0?: number; x1?: number }> = ({ y, rebah = 0, seed = 3, x0 = 0, x1 = W }) => (<g>{Array.from({ length: 70 }, (_, i) => { const x = x0 + R(seed, i) * (x1 - x0), h = 60 + R(seed, i + 40) * 80, lean = (R(seed, i + 2) - 0.5) * 20 + rebah * (90 + R(seed, i + 3) * 60); return <path key={i} d={`M${x} ${y + R(seed, i + 9) * 10} q${lean * 0.3} ${-h * (1 - rebah * 0.6)} ${lean} ${-h * (1 - rebah * 0.85)}`} stroke="#0a0705" strokeWidth={3} fill="none" />; })}</g>);


// isi halaman kampung: benda-benda hidup di sekitar rumah (warna ikut malam/siang)
const Isi: React.FC<{ n: boolean; t: number; v: 'rumah' | 'kampung' | 'halaman' }> = ({ n, t, v }) => { const c = n ? '#0a1220' : '#0e0703';
  if (v === 'kampung') return (<g><Lumbung x={170} y={GY + 10} s={0.55} col={c} /><PagarBambu x={30} y={GY + 20} s={0.8} col={c} n={6} /><PohonPisang x={960} y={GY + 20} s={0.9} col={c} t={t} /><Gentong x={380} y={GY + 40} s={0.7} col={c} /></g>);
  if (v === 'rumah') return (<g><Sumur x={130} y={GY + 30} s={0.7} col={c} /><PohonPisang x={70} y={GY + 20} s={0.8} col={c} t={t} /><PagarBambu x={560} y={GY + 30} s={0.8} col={c} n={9} /><JemuranBambu x={700} y={GY + 40} s={0.6} col={c} t={t} /><Gentong x={960} y={GY + 40} s={0.7} col={c} /><KursiRotan x={1010} y={GY + 40} s={0.5} col={c} /></g>);
  return (<g><Lumbung x={170} y={760} s={0.5} col={c} /><PagarBambu x={560} y={780} s={0.8} col={c} n={10} /><TiangListrik x={960} y={800} s={0.55} col={c} /><Sumur x={80} y={800} s={0.5} col={c} /></g>); };

// ---------- 1. kampung senja/malam dengan hutan bambu di kanan ----------
export const SPKampung: React.FC<{ t: number; o: Opt }> = ({ t, o }) => { const n = !!o.night; return (<g>
  {BLUR}
  <L k="far"><Sky id="psk1" night={n} sx={n ? 300 : 360} /><Kampung y={GY - 30} col={n ? '#0a0f1a' : '#7a3a12'} op={0.55} seed={4} /></L>
  <L k="back"><Kampung y={GY} col={n ? '#05070c' : '#3a1a08'} op={0.9} seed={11} /><g clipPath="url(#pkc)"><Grove n={7} seed={7} w={[14, 24]} col={n ? '#04060a' : '#120a05'} op={0.95} top={[640, 800]} bot={GY} t={t} /></g><RumahUjung x={o.rx ?? 800} y={GY} s={o.rs ?? 0.5} night={n} lit={n && o.lit} t={t} /></L>
  <rect y={GY} width={W} height={SC - GY} fill={n ? '#05070b' : '#1a0c04'} />
  <L k="back"><Isi n={n} t={t} v="kampung" /></L>
  <Dekor t={t} night={n} pohon={110} kanan={false} atap="kiri" tiang={o.tiang} />
  <L k="near"><Rumput y={GY + 80} seed={5} /><Motes t={t} n={10} y0={400} y1={1000} /></L>
</g>); };

// ---------- 2. rumah ujung dari depan ----------
export const SPRumah: React.FC<{ t: number; o: Opt }> = ({ t, o }) => { const n = !!o.night, fj = !!o.fajar; return (<g>
  {BLUR}
  <L k="far"><Sky id="psk2" night={n} sx={n ? 760 : 500} />{fj && <rect width={W} height={SC} fill="#9aa8c0" opacity={0.35} />}<Grove n={11} seed={3} w={[18, 36]} col={n ? '#080c14' : '#2a1208'} op={0.8} blur="url(#pblur)" top={[300, 520]} bot={GY} t={t} /></L>
  <L k="back"><Grove n={8} seed={9} w={[20, 40]} col={n ? '#04060a' : '#120a05'} op={0.95} top={[260, 480]} bot={GY} t={t} /><RumahUjung x={540} y={GY} s={o.s ?? 1.25} night={n} lit={n && o.lit} buka={o.buka ?? 0} retak={o.retak ?? 0} gembok={o.gembok ?? true} bangku={o.bangku ?? 'tegak'} t={t} /></L>
  <rect y={GY} width={W} height={SC - GY} fill={n ? '#05070b' : '#1a0c04'} />
  <L k="back"><Isi n={n} t={t} v="rumah" /></L>
  {o.cahaya && <ellipse cx={540} cy={GY + 8} rx={260} ry={34} fill="#ffcf7a" opacity={0.18} />}
  <L k="near"><Rumput y={GY + 100} rebah={o.rebah ?? 0} seed={2} x0={o.rebah ? 380 : 0} x1={o.rebah ? 720 : W} /><Motes t={t} n={8} y0={400} y1={1000} /></L>
</g>); };


// jejak harimau di tanah basah: bantalan 3-lobus + 4 jari, bibir tanah terangkat, air menggenang memantulkan langit
const Jejak: React.FC<{ x: number; y: number; s: number; rot: number; n: boolean; t: number }> = ({ x, y, s, rot, n, t }) => { const wa = n ? '#4a6296' : '#c88a4a', rim = n ? '#1c2640' : '#6a3a18'; return (<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
  <ellipse cx={0} cy={4} rx={118} ry={96} fill="#000" opacity={0.28} />
  <g>{[[-62, -70, -18], [-22, -96, -4], [22, -96, 4], [62, -70, 18]].map(([cx, cy, r], i) => <g key={i} transform={`translate(${cx} ${cy}) rotate(${r})`}><ellipse rx={28} ry={34} fill={rim} /><ellipse rx={22} ry={28} fill="#050403" /><ellipse cx={-6} cy={-8} rx={9} ry={11} fill={wa} opacity={0.55} /></g>)}</g>
  <path d="M -82 10 C -96 -34 -40 -60 0 -56 C 40 -60 96 -34 82 10 C 78 34 52 58 26 52 C 14 62 -14 62 -26 52 C -52 58 -78 34 -82 10 Z" fill={rim} />
  <path d="M -72 10 C -84 -26 -36 -50 0 -46 C 36 -50 84 -26 72 10 C 68 30 46 48 24 42 C 12 52 -12 52 -24 42 C -46 48 -68 30 -72 10 Z" fill="#050403" />
  <path d="M -48 6 C -52 -18 -18 -34 4 -30 C 30 -34 52 -16 44 8 C 36 24 12 30 -8 28 C -30 30 -44 22 -48 6 Z" fill={wa} opacity={0.5} /><path d="M -30 -6 q 22 -14 54 -2" stroke="#fff" strokeOpacity={0.35} strokeWidth={3} fill="none" />
  <ellipse cx={4} cy={6} rx={30 + 6 * Math.sin(t * 2)} ry={12 + 2 * Math.sin(t * 2)} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={2} />
</g>); };
// ---------- 3. halaman tanah basah dengan jejak ----------
export const SPHalaman: React.FC<{ t: number; o: Opt }> = ({ t, o }) => { const n = !!o.night, jj = o.jejak ?? 7; return (<g>
  <defs><linearGradient id="pgt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={n ? '#0e1424' : '#3a1c0c'} /><stop offset="1" stopColor={n ? '#03050a' : '#0a0502'} /></linearGradient></defs>
  <rect width={W} height={SC} fill="url(#pgt)" />
  <rect y={700} width={W} height={SC - 700} fill={n ? '#06090f' : '#1a0c05'} />
  <ellipse cx={540} cy={1000} rx={500} ry={160} fill={n ? '#2a3a60' : '#6a3a18'} opacity={0.35} />
  {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${60 + R(i, 2) * 960} ${740 + R(i, 3) * 520} q ${20 + R(i, 4) * 30} 8 ${40 + R(i, 5) * 40} -4 q 20 12 40 6`} stroke="#000" strokeOpacity={0.35} strokeWidth={3} fill="none" />)}
  {Array.from({ length: 5 }, (_, i) => <ellipse key={i} cx={120 + R(i, 7) * 840} cy={860 + R(i, 8) * 360} rx={60 + R(i, 9) * 90} ry={16 + R(i, 10) * 22} fill={n ? '#34466e' : '#8a5a30'} opacity={0.28} />)}
  {Array.from({ length: 11 }, (_, i) => <ellipse key={i} cx={60 + R(i, 11) * 960} cy={780 + R(i, 12) * 480} rx={10 + R(i, 13) * 16} ry={6 + R(i, 14) * 8} fill="#050403" opacity={0.7} />)}
  {Array.from({ length: jj }, (_, i) => { const k = jj <= 1 ? 1 : i / (jj - 1), x = 200 + k * 440 + (i % 2 ? 70 : -70), y = 800 + k * 340, sc = 0.26 + k * 0.8, hero = i === jj - 1; return <Jejak key={i} x={hero ? 640 : x} y={hero ? 1150 : y} s={hero ? 1.25 : sc} rot={(o.arah ?? 0) + (i % 2 ? 8 : -6)} n={n} t={t} />; })}
  <path d="M 70 1250 C 110 1190 130 1150 120 1110 M 100 1250 C 130 1200 170 1170 190 1140 M 960 1260 C 930 1200 910 1160 930 1120" stroke={n ? '#0a1a10' : '#1c1008'} strokeWidth={6} fill="none" strokeLinecap="round" />
  <L k="back"><Isi n={n} t={t} v="halaman" /></L>
  <L k="near"><Motes t={t} n={8} y0={500} y1={1300} /></L>
</g>); };

// ---------- 4. hutan bambu (dengan maung putih / sesaji) ----------
export const SPHutan: React.FC<{ t: number; o: Opt }> = ({ t, o }) => { const n = o.night ?? true; return (<g>
  {BLUR}
  <L k="far"><rect width={W} height={SC} fill={n ? '#0b1220' : '#2a1208'} /><circle cx={720} cy={420} r={320} fill="#9fb8ff" opacity={0.18} /><Grove n={14} seed={2} w={[14, 26]} col="#0a1020" op={0.7} blur="url(#pblur2)" top={[0, 120]} bot={SC} t={t} /></L>
  <L k="back"><Grove n={10} seed={6} w={[18, 34]} col="#05080f" op={0.95} blur="url(#pblur)" top={[0, 100]} bot={SC} t={t} />
    {o.putih && <g opacity={0.9}><ellipse cx={560} cy={1000} rx={300} ry={160} fill="#cfe0ff" opacity={0.18} /></g>}
    {o.sesaji && <g><Pohon x={300} y={1100} h={780} col="#04060a" t={t} /><rect x={240} y={1090} width={120} height={14} fill="#05080f" /><circle cx={260} cy={1070} r={14} fill="#ffcf7a" opacity={0.8} /><circle cx={340} cy={1070} r={10} fill="#ffcf7a" opacity={0.6} /><path d="M 300 1060 q 10 -50 -6 -100 q 16 -40 4 -90" stroke="#9fb0cc" strokeWidth={4} fill="none" opacity={0.45} /></g>}</L>
  <rect y={1100} width={W} height={SC - 1100} fill="#03050a" />
  <L k="near"><Grove n={5} seed={12} w={[34, 60]} col="#020306" op={1} top={[0, 60]} bot={SC} t={t} /><Motes t={t} n={10} y0={300} y1={1100} /></L>
</g>); };

// ---------- 5. jendela dari dalam (ketukan, wajah di balik kaca) ----------
export const SPJendela: React.FC<{ t: number; o: Opt }> = ({ t, o }) => { const fl = 0.85 + 0.1 * Math.sin(t * 13) + 0.05 * Math.sin(t * 23), gm = (o.gemetar ? Math.sin(t * 28) * 2.5 : 0); return (<g>
  <defs><linearGradient id="pjw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a2438" /><stop offset="1" stopColor="#080c16" /></linearGradient><radialGradient id="pjg" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffcf7a" stopOpacity="0.9" /><stop offset="1" stopColor="#ffcf7a" stopOpacity="0" /></radialGradient></defs>
  <rect width={W} height={SC} fill="url(#pjw)" />
  <rect x={200} y={300} width={680} height={760} fill="#06090f" />
  <rect x={226} y={326} width={628} height={708} fill={o.lampu ? '#2a2216' : '#0c1424'} />
  {o.lampu && <circle cx={620} cy={720} r={420} fill="url(#pjg)" opacity={0.8 * fl} />}
  <g transform={`translate(${gm} 0)`}>
    {o.muka && <g><ellipse cx={560} cy={650} rx={86} ry={106} fill="#020101" /><rect x={470} y={528} width={180} height={52} rx={12} fill="#020101" /><path d="M 380 1040 Q 380 800 500 770 L 620 770 Q 740 800 740 1040 Z" fill="#020101" /><rect x={525} y={740} width={70} height={50} fill="#020101" /></g>}
    {o.jari && <path d={`M 880 ${620 + Math.sin(t * 9) * 6} Q 700 ${640} 640 ${700 + Math.sin(t * 9 + 1) * 8}`} stroke="#020101" strokeWidth={38} strokeLinecap="round" fill="none" />}
  </g>
  {[540].map((x) => <line key={x} x1={x} y1={326} x2={x} y2={1034} stroke="#06090f" strokeWidth={14} />)}<line x1={226} y1={680} x2={854} y2={680} stroke="#06090f" strokeWidth={14} />
  <rect y={1100} width={W} height={SC - 1100} fill="#05070b" />
  <Motes t={t} n={8} y0={300} y1={1100} />
</g>); };

// ---------- 6. pintu dari dekat (cakaran, retak, gembok, buka ke gelap) ----------
export const SPPintu: React.FC<{ t: number; o: Opt }> = ({ t, o }) => { const cak = o.cakar ?? 0, buka = o.buka ?? 0, fj = o.pagi, gm = o.getar ? Math.sin(t * 30) * 2.5 : 0, rot = o.sudut ?? 0, wall = fj ? '#5a3a22' : '#141b2c', frame = fj ? '#2a180c' : '#080b14', hi = fj ? '#a06a3a' : '#3a4a6a'; return (<g transform={`rotate(${rot} 540 700)`}>
  <defs><linearGradient id="ppw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={fj ? '#6a4630' : '#1c2638'} /><stop offset="1" stopColor={fj ? '#1a0e08' : '#0a0e18'} /></linearGradient><linearGradient id="ppd" x1="0" x2="1"><stop offset="0" stopColor={fj ? '#4a2c16' : '#0c1220'} /><stop offset="1" stopColor={fj ? '#2a180c' : '#080c16'} /></linearGradient></defs>
  <rect x={-200} y={-200} width={W + 400} height={SC + 400} fill="url(#ppw)" />
  {Array.from({ length: 26 }, (_, i) => <g key={i}><rect x={-200 + i * 66} y={-200} width={64} height={SC + 400} fill={wall} opacity={0.55 + 0.25 * R(i, 3)} /><line x1={-200 + i * 66} y1={-200} x2={-200 + i * 66} y2={SC + 200} stroke="#000" strokeOpacity={0.5} strokeWidth={3} />{[0, 1, 2].map((k) => <path key={k} d={`M ${-190 + i * 66 + R(i, k) * 40} ${200 + k * 420 + R(i, k + 5) * 200} q 3 40 -2 90`} stroke="#000" strokeOpacity={0.25} strokeWidth={2} fill="none" />)}</g>)}
  <rect x={200} y={236} width={680} height={56} fill={frame} /><rect x={200} y={236} width={680} height={6} fill={hi} opacity={0.4} /><rect x={244} y={292} width={40} height={852} fill={frame} /><rect x={796} y={292} width={40} height={852} fill={frame} /><rect x={244} y={292} width={4} height={852} fill={hi} opacity={0.35} /><rect x={796} y={292} width={4} height={852} fill={hi} opacity={0.3} />
  <rect x={260} y={280} width={560} height={864} fill="#04060a" />
  <g transform={`translate(${gm} 0)`}><g transform={`translate(284 0) scale(${1 - buka * 0.8} 1) translate(-284 0)`}>
    <rect x={284} y={304} width={512} height={836} fill={o.dalam ? '#14101a' : 'url(#ppd)'} />
    {Array.from({ length: 6 }, (_, i) => <g key={i}><rect x={284 + i * 85} y={304} width={85} height={836} fill={i % 2 ? '#000' : '#fff'} opacity={0.05} /><line x1={284 + (i + 1) * 85} y1={304} x2={284 + (i + 1) * 85} y2={1140} stroke="#000" strokeOpacity={0.7} strokeWidth={4} />{[0, 1, 2, 3].map((k) => <path key={k} d={`M ${300 + i * 85 + R(i, k) * 50} ${340 + k * 200 + R(k, i) * 80} q 10 30 0 70`} stroke="#000" strokeOpacity={0.3} strokeWidth={2} fill="none" />)}</g>)}
    {[430, 760, 1010].map((yy, i) => <g key={i}><rect x={284} y={yy} width={512} height={34} fill={frame} opacity={0.9} /><rect x={284} y={yy} width={512} height={3} fill={hi} opacity={0.3} />{[310, 540, 770].map((xx) => <circle key={xx} cx={xx} cy={yy + 17} r={5} fill="#050505" stroke={hi} strokeWidth={1} strokeOpacity={0.4} />)}</g>)}
    {[430, 1010].map((yy) => <path key={yy} d={`M 284 ${yy - 6} L 330 ${yy + 8} L 284 ${yy + 40} Z`} fill="#1a1c24" />)}
    {o.dalam && <rect x={284} y={760} width={512} height={30} fill="#050308" />}
    {!o.gembok && <g><circle cx={740} cy={700} r={20} fill="none" stroke="#6a6c78" strokeWidth={6} /><circle cx={740} cy={700} r={6} fill="#6a6c78" /></g>}
    {Array.from({ length: Math.round(cak * 8) }, (_, i) => <g key={i} stroke="#a8aab4" strokeOpacity={0.6} strokeWidth={5} fill="none"><path d={`M ${330 + i * 52} 1100 L ${340 + i * 52 + (i % 3) * 6} ${1100 - 260 - i * 40}`} /><path d={`M ${338 + i * 52} 1100 L ${348 + i * 52 + (i % 3) * 6} ${1100 - 240 - i * 40}`} strokeWidth={2.5} strokeOpacity={0.4} /></g>)}
    {o.retak && <path d="M 540 1140 L 520 950 L 560 780 L 510 600 L 550 420 L 530 304" stroke="#000" strokeWidth={9} fill="none" />}
    {(o.gembok ?? false) && buka < 0.2 && <g><rect x={700} y={660} width={40} height={64} rx={8} fill="#8a8c98" /><rect x={700} y={660} width={40} height={10} rx={4} fill="#c8cad4" opacity={0.5} /><path d="M 708 660 q 12 -40 24 0" stroke="#8a8c98" strokeWidth={8} fill="none" /><path d="M 720 688 l 0 12" stroke="#000" strokeWidth={5} /></g>}
  </g></g>
  {o.dalam && <rect x={290} y={1128} width={500} height={10} fill="#ffb060" opacity={0.18 + 0.05 * Math.sin(t * 7)} />}
  <rect x={200} y={1144} width={680} height={44} fill={fj ? '#3a2a1c' : '#0e121c'} /><rect x={200} y={1144} width={680} height={5} fill={hi} opacity={0.25} /><rect x={150} y={1188} width={780} height={40} fill={fj ? '#2a1e14' : '#0a0e16'} />
  <rect y={1228} width={W} height={SC - 1228} fill="#05070b" />
  <path d="M 150 1228 C 200 1190 260 1200 300 1228 Z M 760 1228 C 810 1180 880 1200 930 1228 Z" fill="#0a1a10" opacity={0.7} />
  <g transform="translate(300 1190)" fill="#05070b"><path d="M 0 0 C 10 -14 50 -14 60 0 Z M 80 0 C 90 -14 130 -14 140 0 Z" /></g>
  <SarangLaba x={800} y={250} s={1.1} /><Lentera x={110} y={640} s={0.9} t={t} col="#05070b" />
  {!fj && <CahayaJendela x={20} y={0} w={170} h={1000} op={0.1} />}
  <Motes t={t} n={10} y0={300} y1={1100} />
</g>); };

// ---------- 7. lorong rumah ujung, pintu kamar belakang di ujung ----------
export const SPLorong: React.FC<{ t: number; o: Opt }> = ({ t, o }) => { const buka = o.buka ?? 1, wv = o.papan ? Math.sin(t * 2) * 1 : 0; return (<g>
  <rect width={W} height={SC} fill="#07080d" />
  <polygon points={`0,0 ${W},0 740,520 340,520`} fill="#0d1020" /><polygon points={`0,${SC} ${W},${SC} 740,1020 340,1020`} fill="#0a0c14" />
  <polygon points="0,0 340,520 340,1020 0,1500" fill="#10142a" /><polygon points={`${W},0 740,520 740,1020 ${W},1500`} fill="#0b0f20" />
  <rect x={340} y={520} width={400} height={500} fill="#020204" />
  {buka > 0 && <rect x={420} y={560} width={240 * buka} height={440} fill="#000" />}
  {Array.from({ length: 9 }, (_, i) => { const k = i / 9, y = 1020 + (SC - 1020) * k * k + 0, hh = Math.sin(t * 1.5 - i * 0.7) * (o.papan ? 10 : 0) * (1 - k); return <line key={i} x1={340 - 340 * k * k} y1={y + hh} x2={740 + 340 * k * k} y2={y + hh} stroke="#02030a" strokeWidth={4 + k * 8} />; })}
  <rect x={0} y={1500} width={W} height={400} fill="#05070b" />
  {[[40,300],[40,760]].map(([a,b],i)=><g key={i}><rect x={a+60} y={b} width={150} height={190} fill="#050610" /><rect x={a+72} y={b+12} width={126} height={166} fill="#1a1e34" /></g>)}
  <g transform="translate(900 1180)"><Keranjang x={0} y={260} s={0.9} col="#03040a" /></g><PagarBambu x={-20} y={1500} s={0.3} col="#03040a" n={1} />
  <line x1={540} y1={0} x2={540} y2={260} stroke="#03040a" strokeWidth={4} /><rect x={510} y={260} width={60} height={70} rx={8} fill="#03040a" /><circle cx={540} cy={300} r={90} fill="#ffcf7a" opacity={0.10} />
  <Motes t={t} n={6} y0={300} y1={1300} />
</g>); };

// ---------- 8. foto lama kakek / makam ----------
export const SPFoto: React.FC<{ t: number; o: Opt }> = ({ t, o }) => (<g>
  <defs><linearGradient id="pfw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a2410" /><stop offset="1" stopColor="#120a05" /></linearGradient></defs>
  <rect width={W} height={SC} fill="url(#pfw)" />
  <rect x={290} y={380} width={500} height={640} fill="#050302" /><rect x={320} y={410} width={440} height={580} fill="#bfa77a" opacity={0.8} />
  <ellipse cx={540} cy={640} rx={90} ry={110} fill="#1a1008" /><rect x={450} y={740} width={180} height={250} rx={30} fill="#1a1008" /><rect x={460} y={510} width={160} height={50} rx={20} fill="#0a0604" />
  <Motes t={t} n={8} y0={300} y1={1100} />
</g>);
export const SPMakam: React.FC<{ t: number; o: Opt }> = ({ t, o }) => (<g>
  {BLUR}
  <L k="far"><Sky id="psk3" night sx={420} /></L>
  <L k="back"><Grove n={7} seed={4} w={[16, 28]} col="#04060a" op={0.9} blur="url(#pblur)" top={[300, 560]} bot={GY} t={t} />{[200, 420, 650, 860].map((x, i) => <g key={x} fill="#05070c"><rect x={x - 24} y={GY - 100 - i * 6} width={48} height={100 + i * 6} rx={20} /><rect x={x - 40} y={GY - 8} width={80} height={14} /></g>)}</L>
  <rect y={GY} width={W} height={SC - GY} fill="#04060a" />
  <L k="near"><Rumput y={GY + 120} seed={4} /><Motes t={t} n={8} y0={500} y1={1100} /></L>
</g>);

// ---------- 9. rumah panggung Abah ----------
export const SPAbah: React.FC<{ t: number; o: Opt }> = ({ t, o }) => (<g>
  {BLUR}
  <L k="far"><Sky id="psk4" /><Kampung y={GY - 30} col="#7a3a12" op={0.5} seed={6} /></L>
  <L k="back"><Grove n={7} seed={10} w={[16, 30]} col="#120a05" op={0.9} top={[400, 600]} bot={GY} t={t} />
    <g fill={INK}><polygon points="260,640 540,470 820,640" />{[310, 480, 600, 770].map((x) => <rect key={x} x={x - 8} y={780} width={16} height={330} />)}<rect x={290} y={640} width={500} height={140} />
    <rect x={500} y={680} width={100} height={100} fill="#f0b45a" opacity={0.9} /><rect x={250} y={770} width={580} height={18} /><line x1={600} y1={790} x2={700} y2={1106} stroke={INK} strokeWidth={8} />{[0, 1, 2, 3, 4].map((i) => <line key={i} x1={610 + i * 20} y1={810 + i * 60} x2={660 + i * 20} y2={810 + i * 60} stroke={INK} strokeWidth={6} />)}</g></L>
  <rect y={GY} width={W} height={SC - GY} fill="#1a0c04" />
  <Dekor t={t} pohon={90} kanan={false} atap="kiri" tiang={900} />
  <L k="near"><Motes t={t} n={10} y0={400} y1={1000} /></L>
</g>);


// ---------- BALAI: ruang/teras kampung hangat untuk dialog & close-up (pengganti latar polos) ----------
export const SPBalai: React.FC<{ t: number; o: Opt }> = ({ t, o }) => { const n = !!o.cool; const c = n ? '#07090f' : '#1a0c04'; return (<g>
  <rect width={W} height={SC} fill={n ? '#141a2a' : '#7a3a14'} />
  <DindingBilik h={880} col={n ? '#141a28' : '#4a2410'} />
  <L k="far"><JendelaBesar x={800} y={760} s={1.1} col={c} w={300} h={440} cahaya={n ? '#7f94c8' : '#ffc070'} t={t} /><CahayaJendela x={700} y={330} w={200} h={700} op={n ? 0.1 : 0.22} /></L>
  <rect y={880} width={W} height={SC - 880} fill={n ? '#0a0d16' : '#2a1608'} /><LantaiPerspektif y={880} h={SC - 880} w={W} col={n ? '#0c1018' : '#341c0a'} garis={12} />
  <L k="back"><RakToples x={60} y={600} s={0.55} col={c} baris={3} lebar={460} seed={5} /><KainGantung x={230} y={90} s={0.8} t={t} col={n ? '#3a4560' : '#8a5a30'} h={330} /><LampuGantung x={540} y={0} s={1} t={t} col={c} /><BaleBale x={300} y={1000} s={1.15} col={c} /><Karung x={110} y={1000} s={0.9} col={c} /><Karung x={170} y={1010} s={0.7} col={c} /><Tikar x={620} y={1110} s={1} col={n ? '#1c2230' : '#4a2a12'} w={380} /></L>
  <L k="near"><LampuTeplok x={930} y={1070} s={0.9} t={t} col={c} /><Motes t={t} n={10} y0={300} y1={1000} /></L>
</g>); };

export const PSCENES: Record<string, React.FC<{ t: number; o: Opt }>> = { pkampung: SPKampung, prumah: SPRumah, phalaman: SPHalaman, phutan: SPHutan, pjendela: SPJendela, ppintu: SPPintu, plorong: SPLorong, pfoto: SPFoto, pmakam: SPMakam, pabah: SPAbah, kamar: SKamarH, jwarung: JSCENES.jwarung, jpolos: SPBalai, jgelap: JSCENES.jgelap };
