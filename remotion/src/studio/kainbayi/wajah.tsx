import React from 'react';
import { sn, cl, mix, R, uid, kedip } from '../visual/alat';
import { kibar } from '../angin';
import { HITAM, halus } from './alam';

/**
 * WAJAH CLOSE-UP BARU (profil samping) untuk "Kain Bayi Jangan Dibiarkan di Luar Saat Maghrib".
 * Dilukis dengan satu sumber cahaya hangat: sisi wajah yang menghadap lampu/matahari diterangi gradasi kulit, sisi lain
 * tenggelam ke gelap, garis tepi cahaya di kontur. Detail: mata dengan kelopak, iris dan titik cahaya, alis, cuping hidung,
 * bibir, telinga, keriput (Bu Aminah), bulu halus/jambang (Arman), helai rambut yang bergerak angin, kerudung berlipat (Bu Siti).
 * Tidak memakai oval putih sebagai wajah.
 * (x, y) = tengah kepala, s = skala (s = 1: tinggi kepala sekitar 380 px). Menghadap kanan; dir = -1 membalik.
 */
export type JenisWajah = 'aminah' | 'rani' | 'siti' | 'arman';
type Pt = [number, number];
export type WajahP = {
  x: number; y: number; s?: number; t: number; jenis: JenisWajah; dir?: 1 | -1;
  /** posisi lampu relatif kepala dalam satuan kepala (mis. [300, -100] = di depan atas) */
  lampu?: Pt; warnaLampu?: string; terang?: number;
  /** 0..1 mulut membuka (bicara), senyum 0..1, mata 0..1 (1 terbuka lebar/terbelalak, 0.5 biasa, 0 terpejam) */
  mulut?: number; senyum?: number; mata?: number; lirik?: number;
  /** wajah pucat ketakutan */
  pucat?: number; angguk?: number; angin?: number; seed?: number; kedipan?: boolean;
};

const profil = (j: JenisWajah, m: number, sy: number): Pt[] => {
  const tua = j === 'aminah', pr = j === 'arman', gm = j === 'siti';
  const hd = tua ? 10 : 0, rahang = pr ? 8 : gm ? 10 : 0;
  return [
    [-20, -178], [40, -162], [80, -128], [100, -86], [104, -54], [96, -36], [104, -18],
    [124 + hd, 22], [140 + hd, 44], [134 + hd * 0.6, 54], [114, 62], [112, 66],
    [tua ? 114 : 122, 80 + sy], [110, 88 + m * 0.4], [tua ? 112 : 120, 98 + m], [104, 112 + m], [110 + rahang * 0.4, 136 + m], [96 + rahang, 160 + m],
    [60, 168 + m * 0.6 + rahang], [30, 166 + rahang], [44, 200], [50, 260], [-70, 260], [-66, 190], [-92, 130], [-128, 50], [-136, -30], [-110, -120], [-70, -164],
  ];
};

export const WajahDekat: React.FC<WajahP> = ({ x, y, s = 1, t, jenis, dir = 1, lampu = [320, -120], warnaLampu = '#ffc888', terang = 1, mulut = 0, senyum = 0, mata = 0.5, lirik = 0, pucat = 0, angguk = 0, angin: ang = 0.2, seed = 0, kedipan = true }) => {
  const id = uid('wd'), k = kedip(t, seed), m = mulut * 22, tua = jenis === 'aminah', pr = jenis === 'arman';
  const kp = kedipan ? (Math.pow(Math.max(0, sn(t * 0.9 + seed * 3)), 60) > 0.5 ? 0.1 : 1) : 1;
  const buka = cl(mata * kp);
  const pts = profil(jenis, m, -senyum * 4), d = halus(pts);
  const kulit = pucat > 0 ? mix3('#e2a878', '#c8c0b0', pucat) : tua ? '#d49a6c' : '#e0a676';
  const kulitGelap = pucat > 0 ? mix3('#3a1a10', '#2a2826', pucat) : '#2a120a';
  const ke = (u: number, j = 0) => kibar(t, u, ang, seed + j);
  const [lx, ly] = lampu;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * dir} ${s}) rotate(${angguk})`}>
      <defs>
        <clipPath id={id + 'c'}><path d={d} /></clipPath>
        <radialGradient id={id + 'g'} cx={lx} cy={ly} r={520} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={warnaLampu} /><stop offset="0.35" stopColor={kulit} /><stop offset="0.68" stopColor={mix3(kulit, kulitGelap, 0.75)} /><stop offset="1" stopColor={kulitGelap} />
        </radialGradient>
        <filter id={id + 'b'} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={6} /></filter>
        <filter id={id + 'b2'} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={2} /></filter>
        <filter id={id + 'n'} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency={0.9} numOctaves={2} seed={seed + 3} /><feColorMatrix values="0 0 0 0 0.2  0 0 0 0 0.1  0 0 0 0 0.05  0 0 0 0.5 0" /></filter>
      </defs>
      {/* bahu dan baju */}
      <path d={halus(jenis === 'arman' ? [[-260, 420], [-180, 230], [-40, 200], [80, 210], [200, 260], [300, 420]] : [[-240, 420], [-170, 240], [-40, 210], [70, 216], [180, 270], [280, 420]])} fill={HITAM} />
      {pr && <path d="M 40 214 L 96 270 L 70 300 L 30 236 Z" fill="#1c0e0a" />}
      {!pr && jenis !== 'siti' && <path d="M 20 214 Q 60 260 110 250" stroke="#3a2014" strokeWidth={6} fill="none" />}
      {/* rambut belakang (di belakang kepala) */}
      {(jenis === 'rani') && <path d={`M -120 -90 Q ${-190 + 8 * ke(0.5)} 20 ${-170 + 14 * ke(0.9)} 180 Q ${-150 + 16 * ke(1.2)} 250 ${-120 + 14 * ke(1.4)} 300 L -90 260 Q -110 120 -90 -40 Z`} fill="#0a0504" />}
      {/* kepala */}
      <path d={d} fill={kulitGelap} />
      <g clipPath={`url(#${id + 'c'})`}>
        <rect x={-300} y={-300} width={600} height={600} fill={`url(#${id + 'g'})`} opacity={terang * (0.88 + 0.12 * k)} />
        <rect x={-300} y={-300} width={600} height={600} filter={`url(#${id + 'n'})`} opacity={0.5} />
        {/* bayangan rongga mata, pipi, bawah dagu (cahaya dari depan atas) */}
        <ellipse cx={80} cy={-30} rx={30} ry={22} fill="#2a1008" opacity={tua ? 0.6 : 0.4} filter={`url(#${id + 'b'})`} />
        <ellipse cx={50} cy={60} rx={tua ? 40 : 30} ry={50} fill="#2a1008" opacity={tua ? 0.45 : 0.22} filter={`url(#${id + 'b'})`} />
        <ellipse cx={60} cy={176} rx={80} ry={30} fill="#1a0804" opacity={0.7} filter={`url(#${id + 'b'})`} />
        <path d="M -60 -200 L -60 300 L -300 300 L -300 -200 Z" fill={kulitGelap} opacity={0.55} filter={`url(#${id + 'b'})`} />
        {/* pipi merona tipis */}
        {!tua && !pucat && <ellipse cx={70} cy={40} rx={34} ry={22} fill="#e07a60" opacity={0.18} filter={`url(#${id + 'b'})`} />}
        {/* keriput */}
        {tua && <g fill="none" stroke="#3a1608" strokeLinecap="round">
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${30 + i * 4} ${-118 + i * 14} Q ${60 + i * 6} ${-126 + i * 14} ${90 - i * 2} ${-112 + i * 13}`} strokeWidth={3} opacity={0.55} />)}
          {[0, 1, 2, 3].map((i) => <path key={'k' + i} d={`M 62 ${-34 + i * 5} q ${-18} ${-6 + i * 6} ${-34} ${-10 + i * 10}`} strokeWidth={2.4} opacity={0.6} />)}
          <path d="M 108 52 Q 92 80 98 118" strokeWidth={4} opacity={0.7} />
          <path d="M 70 -12 Q 84 -4 96 -10" strokeWidth={3} opacity={0.6} />
          <path d="M 64 -6 Q 82 8 98 0" strokeWidth={2} opacity={0.4} />
          <path d="M 104 120 Q 80 150 50 152" strokeWidth={3} opacity={0.5} />
          {[0, 1, 2].map((i) => <path key={'l' + i} d={`M ${30 + i * 8} 180 Q ${40 + i * 6} 210 ${36 + i * 6} 250`} strokeWidth={3} opacity={0.5} />)}
          {[0, 1, 2, 3, 4, 5].map((i) => <circle key={'b' + i} cx={10 + R(i, 3) * 80} cy={-120 + R(i, 4) * 160} r={2 + 3 * R(i, 5)} fill="#5a2a14" stroke="none" opacity={0.5} />)}
        </g>}
        {/* sorot tipis di bawah keriput (timbul) */}
        {tua && <path d="M 110 54 Q 94 82 100 120" stroke="#ffd8a8" strokeOpacity={0.25} strokeWidth={2} fill="none" transform="translate(4 0)" />}
        {/* jambang dan bulu halus */}
        {pr && Array.from({ length: 90 }, (_, i) => <circle key={i} cx={40 + R(i, 7) * 70} cy={70 + R(i, 8) * 90 + m * R(i, 9)} r={1.6} fill="#1a0a06" opacity={0.6} />)}
      </g>
      {/* mata */}
      <g>
        <path d={`M 66 -32 Q 82 ${-40 - 6 * buka} 98 -32 Q 84 ${-26 + 4 * buka} 68 -28 Z`} fill="#140806" />
        {buka > 0.15 && <g>
          <path d={`M 70 -31 Q 82 ${-36 - 7 * buka} 96 -32 Q 84 ${-28 + 3 * buka} 70 -30 Z`} fill={pucat > 0.5 ? '#d8d0c4' : '#e8d4bc'} opacity={0.85} />
          <ellipse cx={86 + 4 * lirik} cy={-32} rx={5 + 2 * buka} ry={6 * buka + 2} fill="#1a0a04" />
          <circle cx={88 + 4 * lirik} cy={-35} r={1.8} fill="#fff4d8" opacity={0.9} />
        </g>}
        <path d={`M 64 ${-33} Q 82 ${-42 - 8 * buka} 100 -31`} stroke="#0a0302" strokeWidth={4} fill="none" strokeLinecap="round" />
        {!pr && [0, 1, 2, 3].map((i) => <path key={i} d={`M ${86 + i * 3} ${-38 - 6 * buka + i} l ${5} ${-5 + i}`} stroke="#0a0302" strokeWidth={1.6} />)}
        <path d={`M 52 ${-58 - 4 * buka} Q 76 ${-68 - 4 * buka} ${pr ? 102 : 98} ${-54 - 2 * buka}`} stroke={jenis === 'aminah' ? '#7a6a5a' : '#120604'} strokeWidth={pr ? 9 : 5} fill="none" strokeLinecap="round" />
      </g>
      {/* cuping hidung, bibir */}
      <path d="M 112 50 Q 120 46 126 52" stroke="#3a1408" strokeWidth={4} fill="none" />
      <path d={`M ${tua ? 112 : 118} ${82 - senyum * 3} Q 108 ${88 + m * 0.4} ${100 + 0} ${86 - senyum * 6}`} stroke="#4a1a10" strokeWidth={3.5} fill="none" />
      {m > 2 && <path d={`M 112 ${84} Q 106 ${88 + m * 0.6} 112 ${92 + m}`} fill="#1a0604" />}
      {!tua && <path d={`M 112 ${78} Q 120 ${80} 120 ${84}`} stroke={pucat > 0.5 ? '#9a8a80' : '#b0544a'} strokeWidth={4} fill="none" opacity={0.6} />}
      {/* garis tepi cahaya di kontur wajah depan */}
      <clipPath id={id + 'f'}><rect x={30} y={-260} width={300} height={440} /></clipPath>
      <g clipPath={`url(#${id + 'c'})`}><g clipPath={`url(#${id + 'f'})`}>
        <path d={d} fill="none" stroke={warnaLampu} strokeWidth={10} opacity={0.6 * terang * k} filter={`url(#${id + 'b2'})`} />
      </g></g>
      {/* rambut / kerudung */}
      <RambutDekat jenis={jenis} t={t} ke={ke} />
      {/* telinga (di atas rambut yang diselipkan ke belakang telinga) */}
      {jenis !== 'siti' && <g>      <path d="M -40 -40 C -70 -50 -78 0 -60 30 C -50 44 -34 40 -32 24" fill={kulitGelap} stroke="#1a0804" strokeWidth={3} />
      <path d="M -46 -22 C -60 -18 -58 10 -46 18" stroke="#c88a60" strokeOpacity={0.35} strokeWidth={3} fill="none" /></g>}
    </g>
  );
};

const RambutDekat: React.FC<{ jenis: JenisWajah; t: number; ke: (u: number, j?: number) => number }> = ({ jenis, t, ke }) => {
  if (jenis === 'aminah') return (<g>
    <path d={halus([[82, -136], [52, -178], [-20, -198], [-100, -180], [-148, -114], [-152, -24], [-130, 56], [-98, 108], [-72, 82], [-70, 34], [-78, -18], [-56, -58], [-14, -82], [34, -110], [68, -124]])} fill="#2a2420" />
    {/* sanggul */}
    <path d={halus([[-128, -30], [-196, -40], [-226, 10], [-200, 70], [-140, 72], [-112, 30]])} fill="#2a2420" />
    {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${-100 + i * 12} ${-170 + Math.abs(i - 6) * 4} Q ${-120 + i * 6} ${-110 + i * 3} ${-150 + i * 2} ${-40 + i * 2}`} stroke="#d8ccbc" strokeOpacity={0.35 + 0.2 * R(i, 2)} strokeWidth={2} fill="none" />)}
    {Array.from({ length: 8 }, (_, i) => <path key={'s' + i} d={`M ${-150 - i * 8} ${-20 + i * 8} q ${-30} ${10} ${-40} ${40}`} stroke="#cfc2b0" strokeOpacity={0.35} strokeWidth={2} fill="none" />)}
    {[0, 1, 2].map((i) => <path key={'l' + i} d={`M ${40 + i * 10} ${-150 + i * 6} Q ${50 + i * 6 + 8 * ke(0.3, i)} ${-100} ${30 + i * 8 + 14 * ke(0.8, i)} ${-50 + i * 10}`} stroke="#ddd0c0" strokeOpacity={0.6} strokeWidth={1.6} fill="none" />)}
    <path d="M -210 -20 L -250 -70" stroke="#1a1410" strokeWidth={6} />
  </g>);
  if (jenis === 'rani') return (<g>
    <path d={halus([[96, -118], [70, -170], [-10, -204], [-100, -186], [-150, -118], [-156, -20], [-134, 60], [-100, 112], [-72, 84], [-70, 36], [-80, -16], [-58, -58], [-10, -88], [40, -114], [80, -112]])} fill="#0a0504" />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${-90 + i * 16} ${-176 + Math.abs(i - 5) * 3} Q ${-100 + i * 10} ${-120} ${-130 + i * 4} ${-60 + i * 3}`} stroke="#3a2418" strokeOpacity={0.5} strokeWidth={2} fill="none" />)}
    {/* helai lepas di dahi dan pipi, berayun */}
    {[0, 1, 2, 3].map((i) => <path key={'l' + i} d={`M ${50 + i * 10} ${-150 + i * 4} Q ${86 + i * 4 + 8 * ke(0.3, i)} ${-90 + i * 6} ${70 + i * 4 + 14 * ke(0.8, i)} ${-20 + i * 14}`} stroke="#0a0504" strokeWidth={2.4} fill="none" />)}
    <circle cx={-140} cy={-60} r={16} fill="#3a1a10" />
  </g>);
  if (jenis === 'siti') return (<g>
    <path d={halus([[-40, -222], [64, -204], [112, -150], [116, -104], [100, -96], [64, -116], [24, -96], [6, -20], [20, 90], [64, 170], [120, 196], [170, 250], [200, 330], [-290 + 14 * ke(1.2), 340], [-260 + 10 * ke(1), 200], [-196, 40], [-176, -120], [-110, -204]])} fill="#2a1a20" />
    {/* lipatan kain kerudung */}
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${-150 + i * 20} ${-170 + i * 10} Q ${-170 + i * 24} ${40 + i * 10} ${-200 + i * 40} ${300}`} stroke="#5a3a40" strokeOpacity={0.5} strokeWidth={4} fill="none" />)}
    <path d="M 108 -104 Q 70 -122 26 -96 Q 4 -20 22 90 Q 60 170 120 196" stroke="#e0b0a0" strokeOpacity={0.35} strokeWidth={4} fill="none" />
        <circle cx={60} cy={160} r={7} fill="#c8a050" opacity={0.7} />
  </g>);
  return (<g>
    <path d={halus([[98, -128], [64, -184], [-20, -206], [-110, -184], [-152, -110], [-150, -20], [-128, 50], [-96, 70], [-76, 30], [-62, -20], [-24, -40], [-14, 10], [0, -40], [-4, -80], [40, -112], [86, -116]])} fill="#0c0604" />
    {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M ${-100 + i * 12} ${-180 + Math.abs(i - 8) * 2} l ${8 + 3 * ke(0.2, i)} ${-14}`} stroke="#0c0604" strokeWidth={5} strokeLinecap="round" />)}
  </g>);
};

const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix3 = (a: string, b: string, u: number) => { const A = hx(a), B = hx(b); return '#' + A.map((v, i) => Math.round(mix(v, B[i], cl(u))).toString(16).padStart(2, '0')).join(''); };

/** bayi tidur di gendongan selendang, close-up. (x, y) = tengah wajah bayi */
export const BayiDekat: React.FC<{ x: number; y: number; s?: number; t: number; lampu?: Pt; seed?: number }> = ({ x, y, s = 1, t, lampu = [260, -160], seed = 0 }) => {
  const id = uid('bd'), napas = sn(t * 2.2 + seed);
  const d = halus([[-80, -60], [-20, -110], [60, -96], [104, -50], [112, -10], [126, 8], [110, 18], [114, 34], [102, 52], [60, 72], [0, 66], [-60, 40], [-96, -10]]);
  return (<g transform={`translate(${x} ${y}) scale(${s}) rotate(${2 * napas})`}>
    <defs>
      <clipPath id={id + 'c'}><path d={d} /></clipPath>
      <radialGradient id={id + 'g'} cx={lampu[0]} cy={lampu[1]} r={420} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#ffd4a0" /><stop offset="0.4" stopColor="#e8aa80" /><stop offset="1" stopColor="#3a160c" /></radialGradient>
      <filter id={id + 'b'}><feGaussianBlur stdDeviation={5} /></filter>
    </defs>
    {/* selendang batik membungkus */}
    <path d={halus([[-260, 300], [-220, 40], [-140, -40], [-90, 70], [40, 110], [180, 90], [240, 200], [260, 320]])} fill="#3a1a12" />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${-220 + i * 60} ${120 + 20 * R(i, 1)} q 20 -16 40 0 q -20 16 -40 0`} stroke="#c8905a" strokeOpacity={0.35} strokeWidth={3} fill="none" />)}
    <path d={d} fill="#3a160c" />
    <g clipPath={`url(#${id + 'c'})`}><rect x={-200} y={-200} width={400} height={400} fill={`url(#${id + 'g'})`} />
      <ellipse cx={40} cy={30} rx={30} ry={20} fill="#e07a60" opacity={0.25} filter={`url(#${id + 'b'})`} /></g>
    {/* topi kecil */}
    <path d={halus([[-100, -20], [-80, -100], [0, -140], [80, -116], [98, -70], [40, -90], [-40, -70]])} fill="#e8dcc4" opacity={0.92} />
    {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={-60 + i * 26} cy={-100 + Math.abs(i - 3) * 6} r={4} fill="#c88a70" opacity={0.6} />)}
    {/* mata terpejam, bulu mata */}
    <path d="M 62 -14 Q 76 -6 90 -14" stroke="#2a0e06" strokeWidth={3} fill="none" />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${70 + i * 7} -9 l 2 6`} stroke="#2a0e06" strokeWidth={1.4} />)}
    <path d="M 104 30 Q 98 34 104 38" stroke="#7a3020" strokeWidth={3} fill="none" />
    <path d="M -20 -20 C -40 -24 -44 4 -28 14" stroke="#5a2414" strokeWidth={3} fill="none" />
    {/* tangan kecil mengepal di dekat pipi */}
    <path d={halus([[30, 80], [70, 60], [96, 74], [86, 100], [50, 104]])} fill="#c8805a" />
  </g>);
};
