import React from 'react';
import { L, W, SC, R, Motes } from '../kelir/art';
import { SKamarH } from '../kelir/scenes';

// Adegan "Jangan Diselesaikan": dinding/langit polos bercahaya, siluet gelap, perancah bambu + terpal.
export type Opt = Record<string, any>;
const INK = '#0b0705';
const GY = 1106; // garis tanah

// ---------- langit ----------
export const Sky: React.FC<{ id: string; night?: boolean; sx?: number }> = ({ id, night, sx = 700 }) => (<g>
  <defs>
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{night ? <><stop offset="0" stopColor="#0c1220" /><stop offset="0.6" stopColor="#1c2840" /><stop offset="1" stopColor="#34476a" /></> : <><stop offset="0" stopColor="#3e1a0a" /><stop offset="0.45" stopColor="#b9561a" /><stop offset="0.8" stopColor="#ee9a3c" /><stop offset="1" stopColor="#f6c470" /></>}</linearGradient>
    <radialGradient id={id + 's'} cx="50%" cy="50%" r="50%"><stop offset="0" stopColor={night ? '#cfe0ff' : '#fff0c0'} stopOpacity={night ? 0.8 : 0.9} /><stop offset="1" stopColor={night ? '#7e9cd6' : '#ffb050'} stopOpacity="0" /></radialGradient>
  </defs>
  <rect width={W} height={SC} fill={`url(#${id})`} />
  <circle cx={sx} cy={night ? 360 : 880} r={night ? 110 : 330} fill={`url(#${id}s)`} />
  {night && <circle cx={sx} cy={360} r={46} fill="#e6eeff" opacity={0.9} />}
</g>);

// rumah-rumah kecil jauh (kabur)
export const Kampung: React.FC<{ y: number; col: string; op?: number; seed?: number }> = ({ y, col, op = 0.55, seed = 1 }) => (<g fill={col} opacity={op} filter="url(#jblur)">
  {Array.from({ length: 9 }, (_, i) => { const x = i * 140 - 40 + R(i, seed) * 40, w = 90 + R(i, seed + 3) * 70, h = 50 + R(i, seed + 5) * 50; return <g key={i}><rect x={x} y={y - h} width={w} height={h} /><polygon points={`${x - 12},${y - h} ${x + w / 2},${y - h - 42 - R(i, 9) * 18} ${x + w + 12},${y - h}`} /></g>; })}
</g>);


// ---------- dekor berlapis (pohon, rumah samping bergenteng, atap & tiang di depan) ----------
const Genteng: React.FC<{ pts: string; x0: number; x1: number; y0: number; y1: number; col: string; n?: number }> = ({ pts, x0, x1, y0, y1, col, n = 6 }) => (<g><polygon points={pts} fill={col} />{Array.from({ length: n }, (_, i) => <line key={i} x1={x0} x2={x1} y1={y0 + ((y1 - y0) * (i + 1)) / (n + 1)} y2={y0 + ((y1 - y0) * (i + 1)) / (n + 1)} stroke="#000" strokeOpacity={0.35} strokeWidth={3} />)}</g>);
export const Pohon: React.FC<{ x: number; y: number; h?: number; col?: string; t: number }> = ({ x, y, h = 560, col = INK, t }) => { const sw = Math.sin(t * 0.8 + x) * 6; return (<g><path d={`M ${x} ${y} Q ${x + 30} ${y - h / 2} ${x + 14 + sw} ${y - h}`} stroke={col} strokeWidth={16} fill="none" strokeLinecap="round" />{[-70, -38, -8, 26, 62].map((a, i) => <path key={i} d={`M ${x + 14 + sw} ${y - h} Q ${x + 14 + sw + a * 2.2} ${y - h - 70 + Math.abs(a) * 0.5} ${x + 14 + sw + a * 3.4} ${y - h + 40 + Math.abs(a)}`} stroke={col} strokeWidth={9} fill="none" strokeLinecap="round" />)}</g>); };
export const Dekor: React.FC<{ t: number; night?: boolean; pohon?: number; kanan?: boolean; kiri?: boolean; atap?: 'kiri' | 'kanan' | 'none'; tiang?: number }> = ({ t, night, pohon, kanan = true, kiri = false, atap = 'kiri', tiang }) => {
  const c1 = night ? '#05070c' : '#2a1206', c2 = night ? '#03040a' : INK;
  return (<g>
    <L k="back">
      {pohon !== undefined && <Pohon x={pohon} y={GY} h={520} col={night ? '#05070c' : '#33170a'} t={t} />}
      {kanan && <g><rect x={900} y={GY - 300} width={260} height={300} fill={c1} /><Genteng pts={`870,${GY - 300} 1030,${GY - 400} 1190,${GY - 300}`} x0={900} x1={1160} y0={GY - 400} y1={GY - 300} col={c1} /><rect x={960} y={GY - 220} width={70} height={90} fill="#ffcf7a" opacity={night ? 0.2 : 0.75} /></g>}
      {kiri && <g><rect x={-60} y={GY - 260} width={230} height={260} fill={c1} /><Genteng pts={`-90,${GY - 260} 55,${GY - 350} 200,${GY - 260}`} x0={-60} x1={170} y0={GY - 350} y1={GY - 260} col={c1} /></g>}
    </L>
    <L k="near">
      <g filter="url(#jblur2)">{atap === 'kiri' && <g><Genteng pts="-80,-20 -80,420 470,-20" x0={-80} x1={470} y0={-20} y1={420} col={c2} n={7} /></g>}
      {atap === 'kanan' && <g><Genteng pts="1160,-20 1160,420 610,-20" x0={610} x1={1160} y0={-20} y1={420} col={c2} n={7} /></g>}
      {tiang !== undefined && <g><rect x={tiang} y={-20} width={22} height={SC + 40} fill={c2} /><rect x={tiang - 90} y={260} width={200} height={10} fill={c2} /><line x1={tiang - 90} y1={265} x2={tiang - 600} y2={330} stroke={c2} strokeWidth={3} /></g>}</g>
      <defs><filter id="jblur2"><feGaussianBlur stdDeviation="5" /></filter></defs>
    </L>
  </g>);
};

// bata
const Bata: React.FC<{ x: number; y: number; w: number; h: number; col?: string; seed?: number }> = ({ x, y, w, h, col = INK, seed = 1 }) => {
  const rows = Math.ceil(h / 30);
  return (<g><rect x={x} y={y} width={w} height={h} fill={col} />{Array.from({ length: rows }, (_, r) => <g key={r}><line x1={x} y1={y + r * 30} x2={x + w} y2={y + r * 30} stroke="#3a2412" strokeWidth={2.5} opacity={0.65} />{Array.from({ length: Math.ceil(w / 80) }, (_, c) => <line key={c} x1={x + c * 80 + (r % 2) * 40} y1={y + r * 30} x2={x + c * 80 + (r % 2) * 40} y2={y + r * 30 + 30} stroke="#3a2412" strokeWidth={2} opacity={0.5} />)}</g>)}</g>);
};

// perancah bambu + terpal
const Perancah: React.FC<{ x: number; y: number; w?: number; h?: number; t: number; terpal?: boolean }> = ({ x, y, w = 260, h = 520, t, terpal = true }) => {
  const lv = [0.28, 0.58, 0.9];
  return (<g stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round">
    {[0, 1, 2].map((i) => <line key={i} x1={x + (w / 2) * i} y1={y} x2={x + (w / 2) * i} y2={y - h} />)}
    {lv.map((a, i) => <line key={i} x1={x - 24} y1={y - h * a} x2={x + w + 24} y2={y - h * a} />)}
    <line x1={x} y1={y} x2={x + w / 2} y2={y - h * 0.58} strokeWidth={7} /><line x1={x + w} y1={y} x2={x + w / 2} y2={y - h * 0.58} strokeWidth={7} />
    {terpal && <path d={`M ${x + w / 2} ${y - h * 0.9} L ${x + w + 150} ${y - h * 0.86 + Math.sin(t * 1.1) * 5} L ${x + w + 140} ${y - h * 0.5 + Math.sin(t * 1.4 + 1) * 9} Q ${x + w * 0.9} ${y - h * 0.42 + Math.sin(t * 0.9) * 6} ${x + w / 2} ${y - h * 0.55} Z`} fill="#14100a" stroke="none" opacity={0.88} />}
  </g>);
};

// ---------- 1. rumah besar (siang/sore/malam) ----------
export const SJRumah: React.FC<{ t: number; o: Opt }> = ({ t, o }) => { const n = !!o.night, nm = n ? '#06080e' : INK, lit = n ? 0.25 : 1; return (<g>
  <defs><filter id="jblur"><feGaussianBlur stdDeviation="3.5" /></filter></defs>
  <L k="far"><Sky id="jsk" night={n} sx={n ? 280 : 700} /><Kampung y={GY - 20} col={n ? '#0a0f1a' : '#7a3a12'} op={0.6} /></L>
  <L k="back"><Kampung y={GY} col={n ? '#05070c' : '#3a1a08'} op={0.85} seed={4} /></L>
  <rect y={GY} width={W} height={SC - GY} fill={n ? '#05070b' : '#1a0c04'} />
  <g transform={`translate(${o.rx ?? 0} 0)`}>
    {/* badan rumah dua lantai + atap */}
    <rect x={330} y={760} width={540} height={GY - 760} fill={nm} /><rect x={370} y={520} width={460} height={240} fill={nm} />
    <polygon points="340,520 600,360 860,520" fill={nm} /><polygon points="300,760 600,650 900,760" fill={nm} opacity={0.0} />
    {/* jendela atas menyala */}
    {[430, 540, 650].map((wx) => <g key={wx}><rect x={wx} y={580} width={80} height={110} fill="#ffcf7a" opacity={0.9 * lit} /><line x1={wx + 40} y1={580} x2={wx + 40} y2={690} stroke={nm} strokeWidth={6} /><line x1={wx} y1={635} x2={wx + 80} y2={635} stroke={nm} strokeWidth={6} /></g>)}
    {/* toko lantai bawah: rak toples bercahaya */}
    <rect x={380} y={830} width={440} height={220} fill="#f0b45a" opacity={0.85 * lit} />
    {[0, 1, 2].map((r) => Array.from({ length: 9 }, (_, i) => <rect key={`${r}${i}`} x={392 + i * 47} y={850 + r * 62 + (R(i, r) * 8)} width={26 + R(i, r + 2) * 10} height={40 - R(i, r) * 6} fill={nm} opacity={0.85} />))}
    {[0, 1, 2].map((r) => <rect key={r} x={380} y={896 + r * 62} width={440} height={6} fill={nm} />)}
    <rect x={370} y={1040} width={460} height={14} fill={nm} />
    {o.papan && <g><rect x={598} y={900} width={6} height={200} fill={nm} /><rect x={520} y={880} width={160} height={70} fill="#d8c8a0" /><text x={600} y={930} textAnchor="middle" fontFamily="Alegreya, sans-serif" fontSize={36} fill="#3a2412">DIJUAL</text></g>}
  </g>
  <Dekor t={t} night={n} pohon={1010} kanan={false} atap="kanan" />
  {!o.nop && <Perancah x={130} y={GY} w={220} h={560} t={t} />}
  <Bata x={0} y={GY - 70} w={140} h={70} />
  <L k="near"><Motes t={t} n={10} y0={300} y1={1000} /></L>
</g>); };

// ---------- 2. toko berpendar ----------
export const SJToko: React.FC<{ t: number; o: Opt }> = ({ t, o }) => { const empty = o.kosong; return (<g>
  <defs><linearGradient id="jtw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffcf7a" /><stop offset="1" stopColor="#d98a30" /></linearGradient><radialGradient id="jtg" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#fff3c4" stopOpacity="0.9" /><stop offset="1" stopColor="#ffb040" stopOpacity="0" /></radialGradient></defs>
  <rect width={W} height={SC} fill="#0d0805" />
  <rect x={0} y={150} width={W} height={900} fill="url(#jtw)" opacity={empty ? 0.5 : 1} />
  {[0, 1, 2, 3, 4].map((r) => <g key={r}><rect x={0} y={250 + r * 175} width={W} height={12} fill={INK} />{!empty && Array.from({ length: 13 }, (_, i) => { const h = 50 + R(i, r) * 50; return <g key={i}><rect x={i * 85 + 10} y={250 + r * 175 - h} width={48 + R(i, r + 3) * 18} height={h} fill={INK} /><rect x={i * 85 + 18} y={250 + r * 175 - h - 12} width={30} height={12} fill={INK} /></g>; })}</g>)}
  {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={i * 280 - 10} y={150} width={12} height={900} fill={INK} />)}
  <rect y={1040} width={W} height={SC - 1040} fill={INK} /><rect x={0} y={1000} width={W} height={46} fill="#150c06" />
  {[200, 600, 960].map((lx) => <g key={lx}><line x1={lx} y1={150} x2={lx} y2={240} stroke={INK} strokeWidth={3} /><circle cx={lx} cy={250} r={90} fill="url(#jtg)" opacity={0.7 + 0.08 * Math.sin(t * 5 + lx)} style={{ mixBlendMode: 'screen' }} /><circle cx={lx} cy={246} r={11} fill="#fff7d8" /></g>)}
  <Motes t={t} n={10} y0={200} y1={900} />
</g>); };

// ---------- 3. tembok bata tinggi + sore ----------
export const SJBata: React.FC<{ t: number; o: Opt }> = ({ t, o }) => (<g>
  <defs><filter id="jblur"><feGaussianBlur stdDeviation="3.5" /></filter></defs>
  <L k="far"><Sky id="jsk2" /></L>
  <L k="back"><Kampung y={GY - 380} col="#5a2a0e" op={0.55} seed={6} /></L>
  <Bata x={-20} y={o.top ?? 380} w={W + 40} h={GY - (o.top ?? 380)} col="#0f0a06" />
  <rect y={GY} width={W} height={SC - GY} fill="#120804" />
  <Perancah x={760} y={GY} w={240} h={760} t={t} terpal={false} />
</g>);

// ---------- 4. kerangka rumah: atap miring, genteng n baris, bata setengah ----------
export const SJRangka: React.FC<{ t: number; o: Opt }> = ({ t, o }) => { const rows = o.rows ?? 2, bata = o.bata ?? 0.5, jadi = !!o.jadi, night = !!o.night; const nm = night ? '#05070c' : INK; return (<g>
  <defs><filter id="jblur"><feGaussianBlur stdDeviation="3.5" /></filter></defs>
  <L k="far"><Sky id="jsk3" night={night} sx={night ? 300 : 640} /><Kampung y={GY - 10} col={night ? '#0a0f1a' : '#7a3a12'} op={0.5} seed={7} /></L>
  <rect y={GY} width={W} height={SC - GY} fill={night ? '#05070b' : '#1a0c04'} />
  {/* dinding bata baru setinggi bata */}
  <Bata x={140} y={GY - 340 * bata} w={800} h={340 * bata} col={nm} />
  {/* kerangka atap */}
  <g fill="none" stroke={nm} strokeWidth={14} strokeLinecap="round">
    <line x1={100} y1={GY - 340} x2={540} y2={GY - 700} /><line x1={980} y1={GY - 340} x2={540} y2={GY - 700} />
    {Array.from({ length: 9 }, (_, i) => <line key={i} x1={140 + i * 100} y1={GY - 340 + (i < 4 ? -(i * 0) : 0)} x2={540} y2={GY - 700} strokeWidth={6} opacity={0.0} />)}
    {Array.from({ length: 6 }, (_, i) => <line key={'k' + i} x1={120 + i * 58} y1={GY - 342 - i * 59} x2={120 + i * 58 + 5} y2={GY - 342 - i * 59 + 0} strokeWidth={0.1} />)}
    <line x1={540} y1={GY - 700} x2={540} y2={GY - 340} strokeWidth={9} />
    {[0.25, 0.5, 0.75].map((a, i) => <g key={i}><line x1={100 + 440 * a} y1={GY - 340 - 360 * a} x2={980 - 440 * a} y2={GY - 340 - 360 * a} strokeWidth={7} /></g>)}
  </g>
  {/* genteng: n baris dari bawah */}
  {Array.from({ length: rows }, (_, r) => { const a = r * 0.09, b = (r + 1) * 0.09; return <g key={r}><polygon points={`${100 + 440 * a},${GY - 340 - 360 * a} ${100 + 440 * b},${GY - 340 - 360 * b} ${540},${GY - 340 - 360 * b} ${540},${GY - 340 - 360 * a}`} fill={nm} /><polygon points={`${980 - 440 * a},${GY - 340 - 360 * a} ${980 - 440 * b},${GY - 340 - 360 * b} ${540},${GY - 340 - 360 * b} ${540},${GY - 340 - 360 * a}`} fill={nm} /></g>; })}
  {jadi && <g><polygon points={`100,${GY - 340} 540,${GY - 700} 980,${GY - 340}`} fill={nm} /><rect x={140} y={GY - 340} width={800} height={340} fill={nm} /><rect x={450} y={GY - 270} width={150} height={270} fill="#3a2412" /></g>}
  {!jadi && <rect x={440} y={GY - 260} width={150} height={260} fill="#ffcf7a" opacity={night ? 0.12 : 0.55} />}
  <Perancah x={20} y={GY} w={200} h={520} t={t} />
  <Motes t={t} n={8} y0={300} y1={1000} />
</g>); };

// ---------- 5. dinding polos (untuk close-up) ----------
export const SJPolos: React.FC<{ t: number; o: Opt }> = ({ t, o }) => { const cool = !!o.cool, gx = o.gx ?? 0.55; return (<g>
  <defs><radialGradient id="jpw" cx={gx} cy="0.4" r="0.95"><stop offset="0" stopColor={cool ? '#33425a' : '#f4b050'} /><stop offset="0.45" stopColor={cool ? '#1e2736' : '#c06a22'} /><stop offset="1" stopColor={cool ? '#0a0d14' : '#3a1a08'} /></radialGradient></defs>
  <rect width={W} height={SC} fill="url(#jpw)" />
  {o.pita && <><rect y={820} width={W} height={286} fill={cool ? '#05070b' : '#7a4416'} opacity={0.28} /><rect y={818} width={W} height={3} fill="#000" opacity={0.4} /></>}
  <rect y={GY} width={W} height={SC - GY} fill={cool ? '#05070b' : '#120804'} />
  <Motes t={t} n={6} y0={200} y1={900} />
</g>); };

// ---------- 6. bingkai foto / cermin besar ----------
export const SJBingkai: React.FC<{ t: number; o: Opt }> = ({ t, o }) => (<g>
  <defs><radialGradient id="jbw" cx="0.5" cy="0.45" r="0.9"><stop offset="0" stopColor="#d89442" /><stop offset="0.6" stopColor="#8a4a16" /><stop offset="1" stopColor="#2a1206" /></radialGradient><linearGradient id="jbi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c8803a" /><stop offset="1" stopColor="#7a4416" /></linearGradient></defs>
  <rect width={W} height={SC} fill="url(#jbw)" />
  <line x1={540} y1={0} x2={380} y2={280} stroke="#1a0c04" strokeWidth={3} /><line x1={540} y1={0} x2={700} y2={280} stroke="#1a0c04" strokeWidth={3} />
  <rect x={300} y={280} width={480} height={640} fill="#120a06" /><rect x={326} y={306} width={428} height={588} fill="url(#jbi)" />
  {/* isi foto: rumah kecil + pria berdiri memegang palu */}
  <polygon points="360,640 540,540 720,640" fill="#2a1608" /><rect x={400} y={640} width={280} height={170} fill="#2a1608" /><rect x={500} y={720} width={60} height={90} fill="#c8803a" opacity={0.5} />
  <rect x={326} y={810} width={428} height={84} fill="#3a1c08" opacity={0.6} />
  <g fill="#120a06"><ellipse cx={460} cy={690} rx={20} ry={24} /><rect x={440} y={712} width={40} height={110} rx={10} /><rect x={470} y={720} width={10} height={90} rx={4} transform="rotate(-10 475 720)" /><rect x={474} y={668} width={8} height={72} transform="rotate(25 474 700)" /><rect x={485} y={640} width={34} height={16} fill="#8a8882" transform="rotate(25 480 650)" /></g>
  <Motes t={t} n={8} y0={200} y1={900} />
</g>);

// ---------- 7. jalan kampung sore ----------
export const SJJalan: React.FC<{ t: number; o: Opt }> = ({ t, o }) => (<g>
  <defs><filter id="jblur"><feGaussianBlur stdDeviation="3.5" /></filter></defs>
  <L k="far"><Sky id="jsk4" night={!!o.night} sx={o.night ? 760 : 560} /><Kampung y={GY - 30} col={o.night ? '#0a0f1a' : '#7a3a12'} op={0.55} seed={2} /></L>
  <L k="back"><Kampung y={GY} col={o.night ? '#05070c' : '#3a1a08'} op={0.9} seed={8} />{o.rumahKecil && <g fill={INK}><rect x={720} y={GY - 180} width={190} height={180} /><polygon points={`700,${GY - 180} 815,${GY - 260} 930,${GY - 180}`} /><rect x={790} y={GY - 110} width={50} height={110} fill="#c8803a" opacity={0.55} /></g>}</L>
  <rect y={GY} width={W} height={SC - GY} fill={o.night ? '#05070b' : '#1a0c04'} />
  <Dekor t={t} night={!!o.night} pohon={120} kanan={!o.rumahKecil} kiri atap="kanan" tiang={820} />
  <L k="near"><Motes t={t} n={10} y0={400} y1={1000} /></L>
</g>);

// ---------- 8. warung kecil dengan bangku ----------
export const SJWarung: React.FC<{ t: number; o: Opt }> = ({ t, o }) => (<g>
  <defs><filter id="jblur"><feGaussianBlur stdDeviation="3.5" /></filter></defs>
  <L k="far"><Sky id="jsk5" /><Kampung y={GY - 20} col="#7a3a12" op={0.5} seed={3} /></L>
  <rect y={GY} width={W} height={SC - GY} fill="#1a0c04" />
  <Dekor t={t} pohon={80} kanan={false} kiri atap="kiri" tiang={40} />
  <g fill={INK}><rect x={560} y={GY - 300} width={440} height={300} /><polygon points={`520,${GY - 300} 780,${GY - 400} 1040,${GY - 300}`} /><rect x={620} y={GY - 230} width={300} height={90} fill="#f0b45a" opacity={0.85} /><rect x={170} y={GY - 100} width={340} height={22} /><rect x={190} y={GY - 78} width={18} height={78} /><rect x={470} y={GY - 78} width={18} height={78} /></g>
  <Motes t={t} n={8} y0={300} y1={1000} />
</g>);

// ---------- 9. gelap ----------
export const SJGelap: React.FC<{ t: number; o: Opt }> = ({ t, o }) => (<g><rect width={W} height={SC} fill="#030304" />{o.garis && <rect x={W / 2 - 60} y={820} width={120} height={4} fill="#ffcf7a" opacity={0.7} />}</g>);


// ---------- pintu belakang + tangan memegang pelita ----------
export const SJPintu: React.FC<{ t: number; o: Opt }> = ({ t, o }) => { const fl = 0.85 + 0.1 * Math.sin(t * 13) + 0.05 * Math.sin(t * 23), sh = o.palu ? Math.sin(t * 7) * 2.5 : 0; return (<g>
  <defs><linearGradient id="jpt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c2638" /><stop offset="1" stopColor="#0a0e18" /></linearGradient><radialGradient id="jpg" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffcf7a" stopOpacity="0.9" /><stop offset="1" stopColor="#ffcf7a" stopOpacity="0" /></radialGradient></defs>
  <rect width={W} height={SC} fill="url(#jpt)" />
  <circle cx={250} cy={1130} r={640} fill="url(#jpg)" opacity={0.5 * fl} />
  <g transform={`translate(${sh} 0)`}>
    <rect x={330} y={300} width={420} height={800} fill="#05070c" /><rect x={354} y={324} width={372} height={776} fill="#0c1220" />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <line key={i} x1={354 + i * 46.5} y1={324} x2={354 + i * 46.5} y2={1100} stroke="#05070c" strokeWidth={3} />)}
    <line x1={354} y1={1000} x2={726} y2={440} stroke="#05070c" strokeWidth={14} />
    <rect x={380} y={300} width={320} height={6} fill="#ffcf7a" opacity={o.garis ? 0.6 : 0} />
  </g>
  <rect y={1100} width={W} height={SC - 1100} fill="#05070b" />
  {/* tangan + pelita dari kiri bawah */}
  <g transform="translate(40 -330)">
    <path d="M -60 1500 Q 90 1400 190 1190 L 240 1210 Q 150 1440 40 1620 Z" fill="#050302" />
    <ellipse cx={218} cy={1198} rx={30} ry={22} fill="#050302" />
    <line x1={218} y1={1196} x2={220} y2={1250} stroke="#050302" strokeWidth={5} />
    <rect x={198} y={1246} width={44} height={70} rx={8} fill="#ffcf7a" opacity={0.95 * fl} /><rect x={194} y={1240} width={52} height={10} fill="#050302" /><rect x={194} y={1312} width={52} height={10} fill="#050302" />
    <circle cx={220} cy={1280} r={150} fill="url(#jpg)" opacity={0.85 * fl} style={{ mixBlendMode: 'screen' }} />
  </g>
  <Motes t={t} n={10} y0={300} y1={1200} />
</g>); };

export const JSCENES: Record<string, React.FC<{ t: number; o: Opt }>> = { jrumah: SJRumah, jtoko: SJToko, jbata: SJBata, jrangka: SJRangka, jpolos: SJPolos, jbingkai: SJBingkai, jjalan: SJJalan, jwarung: SJWarung, jgelap: SJGelap, jpintu: SJPintu, kamar: SKamarH as any };
