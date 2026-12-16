import React from 'react';
import { W, H, R, sn, cl, mix, uid, kedip, angin as anginT, rad } from '../visual/alat';
import { Api, Pendar } from '../visual/cahaya';
import { HITAM, TEPI, mulus } from './alam';

// POS RONDA BARU untuk "Kentongan Tiga Kali": pos beratap seng di tepi jalan Desa Wonokerto, bale-bale bambu,
// dinding belakang anyaman bambu setengah tinggi, kentongan kayu nangka tergantung di balok depan dengan pemukulnya,
// lampu minyak (lentera kaca) tergantung di paku tiang kanan dan menjadi satu-satunya sumber cahaya hangat.
// Benda kecil: termos, gelas kopi, jam beker, korek api, rokok, asap. Semua digambar baru di file ini.

type Pt = [number, number];

/** tata letak pos di dunia 1080 x 1920 (dipakai semua shot di pos) */
export const POS = {
  tanah: 1640,
  kiri: 96, kanan: 660,
  bale: 1530, baleKiri: 120, baleKanan: 620,
  atap: 1086, bubung: 960,
  /** paku lampu di tiang kanan */
  paku: [676, 1128] as Pt,
  /** gantungan kentongan di balok depan */
  kentongan: [560, 1100] as Pt,
};
/** titik api lampu minyak bila tidak berayun */
export const API_POS: Pt = [POS.paku[0], POS.paku[1] + 124 * 0.9];

/** lampu minyak lentera: kait kawat, tudung seng, kaca bundar (semprong), tangki minyak. (x, y) = kait.
 *  ayun = derajat ayunan; padam 0..1; api di dalam kaca. Mengembalikan pendar lebar bila pendar > 0. */
export const LampuLentera: React.FC<{ x: number; y: number; s?: number; t: number; ayun?: number; padam?: number; pendar?: number; c?: string; seed?: number }> =
  ({ x, y, s = 1, t, ayun = 0, padam = 0, pendar = 1, c = HITAM, seed = 0 }) => {
  const id = uid('ll'), nyala = cl(1 - padam), k = kedip(t, seed);
  // titik api di layar (ikut berayun)
  const [fx, fy] = titikApi(x, y, s, ayun, 124), [bx, by] = titikApi(x, y, s, ayun, 152);
  return (<g>
    {pendar > 0 && nyala > 0 && <Pendar x={fx} y={fy - 10 * s} r={900 * s * pendar} c="#ffa24c" t={t} seed={seed} op={nyala} />}
    <g transform={`translate(${x} ${y}) rotate(${ayun}) scale(${s})`}>
      <defs><radialGradient id={id}><stop offset="0" stopColor="#fff4d0" stopOpacity={0.85 * nyala} /><stop offset="0.5" stopColor="#ffb860" stopOpacity={0.4 * nyala} /><stop offset="1" stopColor="#ffb860" stopOpacity={0.05} /></radialGradient></defs>
      {/* kait dan tangkai kawat */}
      <path d="M 0 -6 q 12 -16 0 -26 q -10 -6 -14 6" stroke={c} strokeWidth={4} fill="none" />
      <path d="M 0 0 L 0 30 M -36 70 Q -40 20 0 30 Q 40 20 36 70" stroke={c} strokeWidth={4} fill="none" />
      {/* tudung seng berlubang */}
      <path d="M -40 70 L 40 70 L 30 52 L -30 52 Z" fill={c} />
      {[-20, 0, 20].map((d) => <circle key={d} cx={d} cy={62} r={3} fill="#ffb060" opacity={0.6 * nyala} />)}
      {/* kaca semprong bundar dengan api */}
      <path d="M -28 74 C -46 100 -46 140 -26 164 L 26 164 C 46 140 46 100 28 74 Z" fill={`url(#${id})`} stroke={c} strokeWidth={3} />
      <path d="M -24 82 C -36 104 -36 138 -22 156" stroke="#fffbe8" strokeOpacity={0.5} strokeWidth={3} fill="none" />
      {/* jeruji kawat pelindung */}
      {[-30, 0, 30].map((d) => <path key={d} d={`M ${d * 0.7} 72 Q ${d * 1.5} 118 ${d * 0.7} 166`} stroke={c} strokeWidth={3} fill="none" />)}
      {/* tangki minyak dan kunci sumbu */}
      <path d="M -40 164 L 40 164 L 46 206 Q 0 216 -46 206 Z" fill={c} />
      <path d="M -40 170 L 40 170" stroke={TEPI} strokeOpacity={0.35 * nyala} strokeWidth={2} />
      <rect x={38} y={176} width={14} height={8} fill={c} />
    </g>
    {nyala > 0.02 && <g opacity={nyala}><Api x={bx} y={by} h={46 * s * (0.6 + 0.4 * nyala)} t={t} seed={seed + 3} angin={-0.02 * ayun} /></g>}
    {nyala > 0 && <Pendar x={fx} y={fy} r={90 * s} c="#fff0c0" t={t} seed={seed + 1} op={0.7 * nyala * k} />}
  </g>);
};
/** posisi api lentera di layar untuk ayunan tertentu */
export const titikApi = (x: number, y: number, s = 1, ayun = 0, l = 124): Pt => [x - Math.sin(rad(ayun)) * l * s, y + Math.cos(rad(ayun)) * l * s];

/** kentongan kayu: batang kayu berlubang dengan celah memanjang, ujung atas berukir kepala sederhana, tali ijuk.
 *  (x, y) = titik gantung tali. ayun = derajat; getar 0..1 setelah dipukul. */
export const Kentongan: React.FC<{ x: number; y: number; s?: number; t: number; ayun?: number; getar?: number; c?: string; lx?: number; ly?: number; detail?: number }> =
  ({ x, y, s = 1, t, ayun = 0, getar = 0, c = HITAM, lx = 676, ly = 1240, detail = 1 }) => {
  const id = uid('kt'), gx = getar * 3 * sn(t * 70), sisi = Math.sign(lx - x) || 1;
  return (<g transform={`translate(${x + gx} ${y}) rotate(${ayun}) scale(${s})`}>
    <defs><linearGradient id={id} x1={sisi > 0 ? 1 : 0} x2={sisi > 0 ? 0 : 1} y1="0" y2="0"><stop offset="0" stopColor="#6a4026" /><stop offset="0.35" stopColor="#2e1a10" /><stop offset="1" stopColor={c} /></linearGradient></defs>
    {/* tali ijuk */}
    <path d="M -6 0 Q -10 30 -14 54 M 6 0 Q 10 30 14 54" stroke={c} strokeWidth={5} fill="none" />
    <path d="M -22 54 Q 0 44 22 54 L 20 66 Q 0 58 -20 66 Z" fill={c} />
    {/* kepala berukir */}
    <path d="M -34 70 Q -40 52 -20 46 L 20 46 Q 40 52 34 70 Z" fill={`url(#${id})`} />
    {/* badan kayu */}
    <path d="M -46 70 C -50 140 -50 230 -46 300 Q 0 312 46 300 C 50 230 50 140 46 70 Q 0 62 -46 70 Z" fill={`url(#${id})`} />
    {detail > 0 && <g>
      {/* serat kayu */}
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-38 + i * 15} 76 q ${4 * (R(i, 2) - 0.5)} 110 ${-2 + 4 * R(i, 3)} 222`} stroke="#000" strokeOpacity={0.3} strokeWidth={2} fill="none" />)}
      {/* celah memanjang di depan */}
      <path d="M -8 110 Q -12 190 -8 270 L 8 270 Q 12 190 8 110 Z" fill="#040201" />
      {/* tepi cahaya lampu */}
      <path d={sisi > 0 ? 'M 44 76 C 48 150 48 230 44 296' : 'M -44 76 C -48 150 -48 230 -44 296'} stroke={TEPI} strokeOpacity={0.7} strokeWidth={4} fill="none" />
      {/* cincin rotan pengikat */}
      {[86, 284].map((yy) => <path key={yy} d={`M -48 ${yy} Q 0 ${yy + 10} 48 ${yy}`} stroke={c} strokeWidth={8} fill="none" />)}
    </g>}
  </g>);
};

/** pemukul kentongan: kayu bulat panjang dengan kepala membulat. (x, y) = genggaman; sudut 0 = mengarah ke bawah */
export const Pemukul: React.FC<{ x: number; y: number; s?: number; sudut?: number; c?: string; tepi?: number }> = ({ x, y, s = 1, sudut = 0, c = HITAM, tepi = 0.5 }) => (
  <g transform={`translate(${x} ${y}) rotate(${sudut}) scale(${s})`}>
    <path d="M -9 -40 L 9 -40 L 11 160 Q 22 170 20 200 Q 0 222 -20 200 Q -22 170 -11 160 Z" fill={c} />
    <path d="M 9 -36 L 11 160 Q 22 170 20 200" stroke={TEPI} strokeOpacity={tepi} strokeWidth={3} fill="none" />
  </g>
);

/** termos, gelas kopi, jam beker di bale-bale */
export const Termos: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = HITAM }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}><path d="M -22 0 L -22 -110 Q -22 -124 -10 -126 L 10 -126 Q 22 -124 22 -110 L 22 0 Z" /><rect x={-14} y={-142} width={28} height={18} /><path d="M 22 -100 q 16 20 0 60" stroke={c} strokeWidth={6} fill="none" /><path d="M -22 -90 L 22 -90" stroke={TEPI} strokeOpacity={0.25} strokeWidth={2} /></g>
);
export const GelasKopi: React.FC<{ x: number; y: number; s?: number; c?: string; t: number; uap?: boolean }> = ({ x, y, s = 1, c = HITAM, t, uap = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -20 0 L -24 -56 L 24 -56 L 20 0 Z" fill={c} /><path d="M -24 -56 L 24 -56" stroke={TEPI} strokeOpacity={0.5} strokeWidth={2} />
    {uap && [0, 1].map((i) => { const u = ((t * 0.4 + i * 0.5) % 1); return <path key={i} d={`M ${-6 + i * 10} ${-60 - u * 60} q ${10 * sn(t * 2 + i)} -14 0 -28`} stroke="#d8c8b8" strokeWidth={3} fill="none" opacity={0.3 * (1 - u)} />; })}
  </g>
);
/** jam beker: (x, y) = bawah; jam dan menit dalam jam */
export const JamBeker: React.FC<{ x: number; y: number; s?: number; c?: string; jam?: number; menit?: number; lit?: number; t: number }> = ({ x, y, s = 1, c = HITAM, jam = 2, menit = 0, lit = 1, t }) => {
  const id = uid('jb'), aJ = (jam % 12 + menit / 60) * 30, aM = menit * 6, aD = (t * 6) % 360;
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><radialGradient id={id} cx="0.62" cy="0.35"><stop offset="0" stopColor="#f4dcae" /><stop offset="0.7" stopColor="#b88a58" /><stop offset="1" stopColor="#4a2c18" /></radialGradient></defs>
    <path d="M -70 0 L -50 -30 M 70 0 L 50 -30" stroke={c} strokeWidth={10} />
    <circle cx={-56} cy={-178} r={30} fill={c} /><circle cx={56} cy={-178} r={30} fill={c} /><path d="M -10 -190 L 0 -206 L 10 -190" stroke={c} strokeWidth={6} fill="none" />
    <circle cx={0} cy={-110} r={96} fill={c} />
    <circle cx={0} cy={-110} r={80} fill={`url(#${id})`} opacity={0.55 + 0.45 * lit} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${Math.sin(rad(i * 30)) * 66} ${-110 - Math.cos(rad(i * 30)) * 66} L ${Math.sin(rad(i * 30)) * 74} ${-110 - Math.cos(rad(i * 30)) * 74}`} stroke="#1a0c06" strokeWidth={i % 3 ? 3 : 6} />)}
    <path d={`M 0 -110 L ${Math.sin(rad(aJ)) * 40} ${-110 - Math.cos(rad(aJ)) * 40}`} stroke="#1a0c06" strokeWidth={9} strokeLinecap="round" />
    <path d={`M 0 -110 L ${Math.sin(rad(aM)) * 62} ${-110 - Math.cos(rad(aM)) * 62}`} stroke="#1a0c06" strokeWidth={6} strokeLinecap="round" />
    <path d={`M 0 -110 L ${Math.sin(rad(aD)) * 66} ${-110 - Math.cos(rad(aD)) * 66}`} stroke="#7a1a10" strokeWidth={2} />
    <circle cx={0} cy={-110} r={6} fill="#1a0c06" />
    <path d="M -60 -150 Q -30 -180 20 -186" stroke="#fff8e0" strokeOpacity={0.4} strokeWidth={4} fill="none" />
  </g>);
};
/** asap rokok mengepul ke atas, tertiup angin pelan */
export const AsapRokok: React.FC<{ x: number; y: number; s?: number; t: number; op?: number; seed?: number }> = ({ x, y, s = 1, t, op = 0.5, seed = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" strokeLinecap="round">
    {Array.from({ length: 5 }, (_, i) => { const u = ((t * 0.35 + i / 5 + seed * 0.1) % 1), dx = 40 * u * u + 18 * sn(t * 1.3 + i * 1.7) * u + 20 * anginT(t, seed) * u;
      return <path key={i} d={`M ${dx * 0.3} ${-u * 260} q ${14 + dx * 0.3} -30 ${dx * 0.6} -60 q ${-18} -26 ${dx * 0.2} -50`} stroke="#d8ccc4" strokeWidth={6 + 16 * u} opacity={op * (1 - u) * 0.5} />; })}
  </g>
);
/** ngengat mengitari lampu */
export const Ngengat: React.FC<{ x: number; y: number; t: number; n?: number; r?: number; c?: string }> = ({ x, y, t, n = 4, r = 90, c = HITAM }) => (
  <g fill={c}>{Array.from({ length: n }, (_, i) => { const a = t * (2.2 + i * 0.7) + i * 2, px = x + Math.cos(a) * r * (0.6 + 0.4 * R(i, 1)), py = y + Math.sin(a * 1.3) * r * 0.6, f = sn(t * 40 + i); return <path key={i} d={`M ${px} ${py} l ${-8} ${-6 * f} l 2 8 Z M ${px} ${py} l 8 ${-6 * f} l -2 8 Z`} />; })}</g>
);

/** Pos ronda utuh: atap seng, empat tiang, dinding belakang anyaman setengah tinggi, bale-bale, papan nama.
 *  Kentongan, lampu dan tokoh digambar di luar komponen ini (supaya bisa di depan/belakang). L = titik api. */
export const PosRonda: React.FC<{ t: number; L: Pt; c?: string; dinding?: boolean; benda?: boolean; jam?: [number, number]; seed?: number; tepiOp?: number }> =
  ({ t, L, c = HITAM, dinding = true, benda = true, jam = [1, 40], seed = 0, tepiOp = 1 }) => {
  const id = uid('pr'), { tanah, kiri, kanan, bale, baleKiri, baleKanan, atap, bubung } = POS;
  return (<g>
    <defs>
      <radialGradient id={id} cx={L[0]} cy={L[1]} r={620} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#c88a52" /><stop offset="0.45" stopColor="#5a3420" /><stop offset="1" stopColor="#140a06" /></radialGradient>
      <pattern id={id + 'a'} width={36} height={36} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width={36} height={36} fill="none" /><rect width={18} height={36} fill="#000" opacity={0.28} /></pattern>
    </defs>
    {/* dinding belakang anyaman bambu (gedek), disinari lampu */}
    {dinding && <g>
      <rect x={kiri + 10} y={atap + 40} width={kanan - kiri - 20} height={bale - atap - 40} fill={`url(#${id})`} />
      <rect x={kiri + 10} y={atap + 40} width={kanan - kiri - 20} height={bale - atap - 40} fill={`url(#${id}a)`} />
      {/* poster ronda yang sobek di dinding */}
      <g transform={`rotate(-3 ${kiri + 150} ${atap + 170})`}><path d={`M ${kiri + 90} ${atap + 110} L ${kiri + 220} ${atap + 104} L ${kiri + 216} ${atap + 226} L ${kiri + 150} ${atap + 220} L ${kiri + 92} ${atap + 234} Z`} fill="#d8c09a" opacity={0.45} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${kiri + 104} ${atap + 130 + i * 22} L ${kiri + 200 - 20 * (i % 2)} ${atap + 128 + i * 22}`} stroke="#3a2214" strokeWidth={5} opacity={0.6} />)}</g>
    </g>}
    {/* atap seng bergelombang, berkarat, sedikit miring */}
    <path d={`M ${kiri - 70} ${atap + 18} L ${kiri - 20} ${bubung} L ${kanan + 20} ${bubung - 10} L ${kanan + 80} ${atap + 6} Z`} fill={c} />
    {Array.from({ length: 22 }, (_, i) => { const x0 = kiri - 60 + i * 34; return <path key={i} d={`M ${x0} ${atap + 16 - i * 0.5} L ${x0 + 46} ${bubung + 4 - i * 0.45}`} stroke={TEPI} strokeOpacity={0.12 * tepiOp} strokeWidth={3} />; })}
    <path d={`M ${kiri - 70} ${atap + 18} L ${kanan + 80} ${atap + 6}`} stroke={TEPI} strokeOpacity={0.55 * tepiOp} strokeWidth={4} />
    {/* balok depan */}
    <rect x={kiri - 20} y={atap + 14} width={kanan - kiri + 60} height={26} fill={c} />
    {/* papan nama POS RONDA */}
    <g transform={`rotate(${0.8 * sn(t * 1.1 + seed)} ${(kiri + kanan) / 2} ${atap + 40})`}>
      <rect x={(kiri + kanan) / 2 - 130} y={atap + 40} width={260} height={54} fill="#140a06" stroke={c} strokeWidth={6} />
      <text x={(kiri + kanan) / 2} y={atap + 80} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={30} letterSpacing={3} fill="#c8a070" opacity={0.8}>POS RONDA</text>
    </g>
    {/* tiang */}
    {[kiri, kanan].map((px, i) => <g key={i}><rect x={px - 13} y={atap + 20} width={26} height={tanah - atap - 20} fill={c} />
      <path d={`M ${px + (i ? -13 : 13)} ${atap + 30} L ${px + (i ? -13 : 13)} ${tanah}`} stroke={TEPI} strokeOpacity={(i ? 0.25 : 0.6) * tepiOp} strokeWidth={3} />
      <rect x={px - 24} y={tanah - 20} width={48} height={20} fill={c} /></g>)}
    {/* bale-bale bambu */}
    <rect x={baleKiri} y={bale} width={baleKanan - baleKiri} height={22} fill={c} />
    {Array.from({ length: 14 }, (_, i) => <path key={`b${i}`} d={`M ${baleKiri + 10 + i * 36} ${bale + 2} L ${baleKiri + 26 + i * 36} ${bale + 2}`} stroke={TEPI} strokeOpacity={0.28 * tepiOp} strokeWidth={3} />)}
    <path d={`M ${baleKiri} ${bale} L ${baleKanan} ${bale}`} stroke={TEPI} strokeOpacity={0.5 * tepiOp} strokeWidth={3} />
    {[baleKiri + 20, baleKanan - 20, (baleKiri + baleKanan) / 2].map((px, i) => <rect key={`k${i}`} x={px - 9} y={bale + 20} width={18} height={tanah - bale - 20} fill={c} />)}
    <rect x={baleKiri} y={bale + 70} width={baleKanan - baleKiri} height={10} fill={c} />
    {benda && <g>
      <Termos x={baleKiri + 70} y={bale} s={0.55} c={c} />
      <GelasKopi x={baleKiri + 130} y={bale} s={0.55} c={c} t={t} />
      <JamBeker x={baleKanan - 70} y={bale} s={0.28} c={c} jam={jam[0]} menit={jam[1]} lit={0.6} t={t} />
    </g>}
  </g>);
};

/** tanah di sekitar pos: halaman tanah, batu, rumput, bayangan pos menjauhi lampu */
export const TanahPos: React.FC<{ t: number; L: Pt; c?: string; y?: number }> = ({ t, L, c = '#160e0a', y = POS.tanah }) => {
  const id = uid('tp');
  return (<g>
    <defs><radialGradient id={id} cx={L[0]} cy={y} r={700} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#5a3a26" /><stop offset="0.5" stopColor={c} /><stop offset="1" stopColor="#060403" /></radialGradient></defs>
    <rect x={-400} y={y - 6} width={W + 800} height={H - y + 600} fill={`url(#${id})`} />
    {Array.from({ length: 24 }, (_, i) => { const px = -100 + R(i, 7) * 1300, py = y + 20 + R(i, 8) * 260; return <ellipse key={i} cx={px} cy={py} rx={6 + 14 * R(i, 9)} ry={3 + 5 * R(i, 10)} fill="#060302" opacity={0.7} />; })}
  </g>);
};

/** korek api kayu menyala di antara jari: kepala korek memijar dan api kecil (tanpa bunyi derak) */
export const KorekApi: React.FC<{ x: number; y: number; s?: number; t: number; nyala?: number; seed?: number }> = ({ x, y, s = 1, t, nyala = 1, seed = 0 }) => (
  <g>
    <g transform={`translate(${x} ${y}) rotate(-20) scale(${s})`}><rect x={-4} y={0} width={8} height={120} fill="#3a2414" /><ellipse cx={0} cy={0} rx={7} ry={10} fill="#2a0c06" /></g>
    {nyala > 0 && <g opacity={cl(nyala)}><Api x={x} y={y} h={70 * s * nyala} t={t} seed={seed} angin={0.15} /><Pendar x={x} y={y - 30 * s} r={420 * s} c="#ffb058" t={t} seed={seed} op={nyala} /></g>}
  </g>
);
