import React from 'react';
import { sn, cs, cl, sm, mix, rad, R, uid, angin as anginT } from '../visual/alat';
import { Lengan, GESTUR, selesaikanLg, type Lg, type Pose } from '../visual/gestur';
import { Pendar } from '../visual/cahaya';
import { HITAM, mulus } from './alam';
import { Pemukul } from './pos';

// TOKOH BARU untuk "Kentongan Tiga Kali". Kerangka langkah dan lengan disalin dari tokoh Kedung part 3 ke file baru ini
// (file lama tidak diubah), lalu bentuk, pakaian, kepala dan barang bawaannya digambar ulang:
//  - Darto: pemuda kurus, rambut pendek belah samping, kemeja lengan pendek berkerah, celana panjang, sandal; merokok.
//  - Pak Rusman: lima puluhan, peci hitam, kumis tebal, jaket, celana panjang, badan agak gempal.
//  - Lelaki tua: bungkuk, kurus kering, ikat kepala kain, rambut putih jarang, baju lurik bergaris, celana komprang,
//    memegang pemukul kentongan.
//  - Penjaga lama (kenangan tiga puluh tahun lalu): kupluk, sarung diselempangkan, bersarung.
//  - Warga: handuk di leher, kaos oblong.
// Satuan: tinggi orang dewasa ±1000 pada s = 1, (x, y) = titik di antara kaki di tanah, menghadap kanan (dir -1 = kiri).

type Pt = [number, number];
export type JenisK = 'darto' | 'rusman' | 'lelaki' | 'penjaga' | 'warga';
const maju = (a: Pt, l: number, sudut: number): Pt => [a[0] + l * Math.sin(rad(sudut)), a[1] + l * Math.cos(rad(sudut))];

const PAHA = 250, BETIS = 236, ANGKLE = 24, AYUN = 20;
/** satu siklus langkah (dua tapak) dalam satuan tokoh */
export const SIKLUS = 2 * 2 * (PAHA + BETIS) * Math.sin(rad(AYUN));
const kaki = (u: number, henti: number, lari = 0) => {
  const x = ((u % 1) + 1) % 1, a = (AYUN + 16 * lari) * (1 - henti);
  if (x < 0.5) { const v = x / 0.5; return { paha: a - 2 * a * v, lutut: 4 + 6 * Math.sin(Math.PI * v) * (1 - henti), tapak: 0, napak: true }; }
  const v = (x - 0.5) / 0.5; return { paha: -a + 2 * a * sm(v), lutut: (4 + (50 + 50 * lari) * Math.sin(Math.PI * v)) * (1 - henti) + 4 * henti, tapak: 16 * Math.sin(Math.PI * v) * (1 - henti), napak: false };
};

const BENTUK: Record<JenisK, { tf: number; lebar: number; perut: number; kepala: number; bawah: 'panjang' | 'komprang' | 'sarung'; lengan: 'panjang' | 'pendek'; kurus: number }> = {
  darto: { tf: 1.0, lebar: 0.88, perut: 0, kepala: 0.97, bawah: 'panjang', lengan: 'pendek', kurus: 0.86 },
  rusman: { tf: 0.97, lebar: 1.08, perut: 0.45, kepala: 1.0, bawah: 'panjang', lengan: 'panjang', kurus: 1.02 },
  lelaki: { tf: 0.93, lebar: 0.8, perut: 0, kepala: 0.95, bawah: 'komprang', lengan: 'panjang', kurus: 0.72 },
  penjaga: { tf: 0.99, lebar: 0.96, perut: 0.1, kepala: 1, bawah: 'sarung', lengan: 'panjang', kurus: 0.92 },
  warga: { tf: 0.98, lebar: 1.02, perut: 0.25, kepala: 1, bawah: 'komprang', lengan: 'pendek', kurus: 1 },
};

export type OrangKP = {
  x: number; y: number; s?: number; t: number; dir?: 1 | -1; jenis: JenisK;
  /** jarak tempuh (satuan layar) untuk fase langkah */
  jarak?: number;
  /** 0 berjalan .. 1 berdiri */
  henti?: number;
  /** 0..1 berlari (langkah lebar, badan condong) */
  lari?: number;
  /** 0 berdiri .. 1 duduk (tinggi dudukan ±260 satuan) */
  duduk?: number;
  /** tambah tinggi dudukan dalam satuan tokoh */
  kursi?: number;
  condong?: number;
  /** 0..1 menoleh ke belakang (wajah menjauh) */
  noleh?: number;
  angguk?: number;
  pose?: Pose;
  bawa?: 'rokok' | 'pemukul' | 'sarung' | null;
  /** sudut pemukul di genggaman (derajat) */
  sudutPemukul?: number;
  c?: string; seed?: number; gemetar?: number;
  /** kilau mata (shot sedang) */
  mata?: string | null;
  /** 0..1 garis lurik tampak (baju lelaki tua) */
  lurik?: number;
  /** warna garis lurik */
  warnaLurik?: string;
};

/** ayunan lengan saat berjalan / berlari, dari jarak tempuh */
export const poseLangkah = (jarak: number, s: number, lari = 0, dasar: Pose = GESTUR.diam): Pose => {
  const u = (jarak / (SIKLUS * (1 + 0.8 * lari) * s)) * Math.PI * 2, a = 18 + 50 * lari;
  const lg = (lg0: Lg, k: number): Lg => ({ ...selesaikanLg(lg0, 0.52, 0.48), b: (selesaikanLg(lg0, 0.52, 0.48).b) + k * a * Math.sin(u), s: 12 + 70 * lari + (k > 0 ? 10 : 0) * Math.max(0, Math.sin(u)), h: lari > 0.5 ? 'kepal' : lg0.h });
  return { ...dasar, A: lg(dasar.A, -1), B: lg(dasar.B, 1), condong: dasar.condong + 6 * lari };
};
/** pose memegang pemukul di depan dada */
export const POSE_PEMUKUL: Pose = { A: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.38, 0.34], ga: 130 }, B: { b: -2, s: 14, g: 4, h: 'santai' }, angguk: 6, miring: 0, condong: 2 };
/** pose merokok: rokok di jari dekat mulut */
export const POSE_ROKOK: Pose = { A: { b: 0, s: 0, g: 0, h: 'santai', ke: [0.3, -0.12], ga: 200 }, B: { b: 0, s: 0, g: 0, h: 'santai', ke: [0.2, 0.52], ga: 70 }, angguk: 2, miring: 0, condong: 2 };

export const OrangK: React.FC<OrangKP> = ({ x, y, s = 1, t, dir = 1, jenis, jarak = 0, henti = 1, lari = 0, duduk = 0, kursi = 0, condong = 0, noleh = 0, angguk = 0, pose, bawa = null, sudutPemukul = -70, c = HITAM, seed = 0, gemetar = 0, mata = null, lurik = 1, warnaLurik = '#6a5440' }) => {
  const B0 = BENTUK[jenis], tf = B0.tf, pz = pose ?? GESTUR.diam, du = sm(cl(duduk));
  const fase = jarak / (SIKLUS * (1 + 0.8 * lari) * s * tf), kA = kaki(fase, henti, lari), kB = kaki(fase + 0.5, henti, lari);
  const tinggiK = (k: ReturnType<typeof kaki>) => PAHA * cs(rad(k.paha)) + BETIS * cs(rad(k.paha - k.lutut)) + ANGKLE;
  const hipBerdiri = -(Math.max(kA.napak ? tinggiK(kA) : 0, kB.napak ? tinggiK(kB) : 0) || tinggiK(kA));
  const hipDuduk = -(BETIS + ANGKLE + kursi);
  const hip: Pt = [mix(0, -PAHA * 0.92, du), mix(hipBerdiri, hipDuduk, du)];
  const cond = 5 + 3 * (1 - henti) + 1.2 * sn(t * 1.5 + seed) + condong + pz.condong + (jenis === 'lelaki' ? 14 : 0) + 12 * lari + du * 4;
  const tb = (p: Pt): Pt => { const r = rad(cond), dx = p[0], dy = p[1]; return [hip[0] + dx * Math.cos(r) - dy * Math.sin(r), hip[1] + dx * Math.sin(r) + dy * Math.cos(r)]; };
  const kakiK = (k: ReturnType<typeof kaki>, depan: boolean) => {
    const paha = mix(k.paha, 88 + (depan ? 0 : -4), du), lutut = mix(k.lutut, 88 + (depan ? 0 : -6), du), tapak = mix(k.tapak, 0, du);
    const lu = maju(hip, PAHA, paha), an = maju(lu, BETIS, paha - lutut);
    return { lu, an, paha, lutut, tapak };
  };
  const KA = kakiK(kA, true), KB = kakiK(kB, false);
  const n1 = (a: number): Pt => [cs(rad(a)), -sn(rad(a))];
  const kakiGb = (K: ReturnType<typeof kakiK>, depan: boolean) => {
    const { lu, an, paha, lutut, tapak } = K, np = n1(paha), nb = n1(paha - lutut);
    const jari = maju(an, 104, 90 - tapak), tumit = maju(an, 28, -90 - tapak);
    const betis = `M ${lu[0] + nb[0] * 30} ${lu[1] + nb[1] * 30} Q ${lu[0] + nb[0] * 40 - 10} ${(lu[1] + an[1]) / 2} ${an[0] + nb[0] * 14} ${an[1] + nb[1] * 14} L ${an[0] - nb[0] * 16} ${an[1] - nb[1] * 16} L ${lu[0] - nb[0] * 30} ${lu[1] - nb[1] * 30} Z`;
    const telapak = `M ${tumit[0]} ${tumit[1] - 16} Q ${an[0]} ${an[1] - 28} ${an[0] + 28} ${an[1] - 10} L ${jari[0]} ${jari[1] - 10} Q ${jari[0] + 12} ${jari[1]} ${jari[0]} ${jari[1] + 7} L ${tumit[0]} ${tumit[1] + 6} Z`;
    const pahaG = `M ${hip[0] + np[0] * 58} ${hip[1] + np[1] * 58} L ${lu[0] + np[0] * 40} ${lu[1] + np[1] * 40} L ${lu[0] - np[0] * 38} ${lu[1] - np[1] * 38} L ${hip[0] - np[0] * 58} ${hip[1] - np[1] * 58} Z`;
    let celana: React.ReactNode = null;
    if (B0.bawah === 'panjang') { const bw = maju(lu, BETIS * 0.92, paha - lutut); celana = <g><path d={`M ${hip[0] + np[0] * 64} ${hip[1] + np[1] * 64} L ${lu[0] + np[0] * 46} ${lu[1] + np[1] * 46} L ${bw[0] + nb[0] * 40} ${bw[1] + nb[1] * 40} L ${bw[0] - nb[0] * 38} ${bw[1] - nb[1] * 38} L ${lu[0] - np[0] * 44} ${lu[1] - np[1] * 44} L ${hip[0] - np[0] * 62} ${hip[1] - np[1] * 62} Z`} fill={c} />
      <path d={`M ${bw[0] - nb[0] * 38} ${bw[1] - nb[1] * 38} L ${bw[0] + nb[0] * 40} ${bw[1] + nb[1] * 40}`} stroke={c} strokeWidth={14} /></g>; }
    if (B0.bawah === 'komprang') { const bw = maju(lu, BETIS * 0.5, paha - lutut); celana = <g><path d={`M ${hip[0] + np[0] * 70} ${hip[1] + np[1] * 70} L ${lu[0] + np[0] * 54} ${lu[1] + np[1] * 54} L ${bw[0] + nb[0] * 58} ${bw[1] + nb[1] * 58} L ${bw[0] - nb[0] * 56} ${bw[1] - nb[1] * 56} L ${lu[0] - np[0] * 50} ${lu[1] - np[1] * 50} L ${hip[0] - np[0] * 66} ${hip[1] - np[1] * 66} Z`} fill={c} />
      <path d={`M ${bw[0] - nb[0] * 52} ${bw[1] - nb[1] * 52} q ${6 * sn(t * 3 + (depan ? 0 : 2))} 10 ${-8} 18`} stroke={c} strokeWidth={8} fill="none" /></g>; }
    return <g key={depan ? 'a' : 'b'}><path d={betis} fill={c} /><path d={telapak} fill={c} /><path d={pahaG} fill={c} />{celana}</g>;
  };
  // sarung: satu kain dari pinggang sampai mata kaki membungkus kedua kaki, mengikuti langkah, ujung berayun
  const kain = () => {
    if (B0.bawah !== 'sarung') return null;
    const panjang = 0.88, kiri = Math.min(KA.an[0], KB.an[0], KA.lu[0], KB.lu[0]) - 46, kanan = Math.max(KA.an[0], KB.an[0], KA.lu[0], KB.lu[0]) + 46;
    const yb = mix(-ANGKLE - 40, -ANGKLE - 30, du), sw = 10 * sn(t * 2.2 + seed) + 6 * anginT(t, seed), ya = hip[1] - 30, lebarAtas = 82;
    if (du > 0.5) { // duduk: kain menutup paha lalu jatuh dari lutut
      const lu = KA.lu; return <path d={`M ${hip[0] - lebarAtas} ${ya} L ${hip[0] + 60} ${ya - 10} L ${lu[0] + 56} ${lu[1] - 44} Q ${lu[0] + 70} ${lu[1] + 10} ${lu[0] + 50 + sw * 0.3} ${mix(lu[1], yb, panjang) } L ${lu[0] - 60} ${mix(lu[1], yb, panjang) + 6} L ${lu[0] - 70} ${lu[1] + 46} L ${hip[0] - lebarAtas} ${hip[1] + 60} Z`} fill={c} />;
    }
    return <g><path d={`M ${hip[0] - lebarAtas} ${ya} L ${hip[0] + lebarAtas} ${ya} Q ${kanan + 20} ${mix(ya, yb, 0.5)} ${kanan + sw} ${yb} Q ${(kiri + kanan) / 2} ${yb + 14} ${kiri + sw * 0.6} ${yb + 4} Q ${kiri - 18} ${mix(ya, yb, 0.5)} ${hip[0] - lebarAtas} ${ya} Z`} fill={c} />
      {/* lipatan kain di depan */}
      <path d={`M ${hip[0] + 30} ${ya + 40} Q ${hip[0] + 50 + sw} ${mix(ya, yb, 0.6)} ${hip[0] + 40 + sw} ${yb}`} stroke="#000" strokeOpacity={0.25} strokeWidth={6} fill="none" /></g>;
  };
  // badan
  const L = B0.lebar, P = B0.perut, id = uid('ok');
  const badan: Pt[] = [[-64 * L, 40], [62 * L + 40 * P, 40], [72 * L + 60 * P, -80], [80 * L + 30 * P, -190], [70 * L, -270], [40 * L, -312], [-10, -322], [-58 * L, -300], [-80 * L, -220], [-76 * L, -110]];
  const bahuA = tb([18 * L, -292]), bahuB = tb([-10 * L, -300]), leher = tb([22, -322]);
  const atas = 184, bawahL = 170, napas = 1.2 * sn(t * 1.6 + seed);
  const gm = (lg: Lg, k: number): Lg => gemetar ? { ...lg, g: lg.g + gemetar * 5 * sn(t * 31 + k), s: lg.s + gemetar * 3 * sn(t * 27 + k) } : lg;
  const lgA = gm(pz.A, 1), lgB = gm(pz.B, 2);
  // kepala
  const ang = pz.angguk + angguk + 1.5 * sn(t * 0.8 + seed) + napas * 0.5 + (jenis === 'lelaki' ? 12 : 0) + gemetar * 2 * sn(t * 23);
  const kz = B0.kepala, kpX = leher[0] + 16, kpY = leher[1] - 74 * kz;
  const u = sm(cl(noleh)), f = mix(1, -0.3, u);
  // profil laki-laki; lelaki tua: pipi cekung, dagu dan hidung menonjol
  const profil: Pt[] = jenis === 'lelaki'
    ? [[0, -80], [34, -74], [54, -50], [56, -26], [74, 4], [58, 12], [56, 22], [52, 30], [58, 44], [52, 62], [30, 74], [-8, 62], [-38, 46], [-56, 18], [-60, -18], [-50, -58], [-28, -78]]
    : [[0, -80], [34, -74], [56, -52], [60, -26], [74, 0], [62, 10], [62, 20], [57, 28], [60, 40], [48, 58], [24, 70], [-8, 62], [-38, 46], [-58, 18], [-62, -18], [-52, -58], [-28, -78]];
  const belakang = (b: number) => 58 * Math.sqrt(cl(1 - ((b + 6) / 80) ** 2)) + 4;
  const kepalaD = mulus(profil.map(([a, b]) => [a >= 0 ? mix(a, belakang(b), u) : a * mix(1, 1.03, u), b] as Pt));
  const aw = anginT(t, seed + 3);
  const rambut = () => {
    if (jenis === 'darto') return <g>
      {/* rambut pendek belah samping, sedikit bergelombang di atas dahi */}
      <path d={mulus([[-64, -6], [-66, -60], [-36, -94], [14, -98], [50, -78], [60, -50], [44, -56], [20, -70], [-10, -68], [-46, -46], [-56, -14]])} fill={c} />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-30 + i * 14} -90 q ${18 + 3 * sn(t * 1.8 + i) + 5 * aw} ${-6} ${30 + 4 * aw} ${6 + i}`} stroke={c} strokeWidth={8} fill="none" strokeLinecap="round" />)}
      <path d="M -60 -10 L -64 26 L -54 30 Z" fill={c} />
    </g>;
    if (jenis === 'rusman') return <g>
      {/* peci hitam: kotak membulat sedikit miring ke belakang, rambut tipis di pelipis, cambang beruban */}
      <path d="M -62 -46 L -58 -112 Q 0 -124 56 -108 L 58 -50 Q 0 -60 -62 -46 Z" fill={c} />
      <path d="M -60 -48 Q 0 -58 58 -52" stroke="#000" strokeWidth={6} fill="none" />
      <path d="M -60 -20 Q -66 -40 -60 -48 L -40 -46 Q -46 -30 -40 -10 Z" fill={c} />
      {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${-56 + i * 4} ${-40 + i * 7} q -6 6 -4 14`} stroke="#b8b0a4" strokeWidth={2} fill="none" opacity={0.6} />)}
    </g>;
    if (jenis === 'lelaki') return <g>
      {/* ikat kepala kain terikat di belakang dengan ujung kain berkibar pelan, rambut putih jarang di bawahnya */}
      {Array.from({ length: 14 }, (_, i) => { const y0 = -44 + i * 6, sw = 5 * sn(t * 1.2 + i) + 7 * aw; return <path key={`h${i}`} d={`M ${-56 + i * 0.6} ${y0} q ${-14 + sw} 10 ${-22 + sw} ${24 + 6 * R(i, seed)}`} stroke="#c8c2b6" strokeWidth={2.5} fill="none" strokeLinecap="round" opacity={0.85} />; })}
      <path d="M -66 -36 Q -70 -86 -30 -102 Q 20 -112 56 -84 L 58 -62 Q 0 -78 -60 -30 Z" fill={c} />
      <path d="M -64 -40 Q 0 -86 56 -66" stroke="#000" strokeOpacity={0.5} strokeWidth={4} fill="none" />
      <path d={`M -64 -56 q -26 ${-6 + 4 * sn(t * 1.6)} ${-48 + 6 * aw} ${10 + 6 * sn(t * 1.3)} l 6 12 q 20 -6 40 -6 Z`} fill={c} />
      <path d={`M -62 -48 q -20 ${14 + 4 * sn(t * 1.4 + 1)} ${-36 + 6 * aw} ${34} l 8 6 q 12 -18 30 -30 Z`} fill={c} />
    </g>;
    if (jenis === 'penjaga') return <g>
      {/* kupluk rajut dengan lipatan tepi */}
      <path d="M -66 -30 C -72 -92 -30 -116 6 -114 C 48 -112 68 -84 62 -40 Q 0 -54 -66 -30 Z" fill={c} />
      <path d="M -68 -32 Q 0 -58 64 -42" stroke={c} strokeWidth={14} fill="none" />
    </g>;
    return <g><path d="M -66 -18 C -70 -80 -36 -104 4 -104 C 46 -104 66 -78 62 -40 L -66 -18 Z" fill={c} /></g>;
  };
  const kumis = jenis === 'rusman' && u < 0.5 ? <path d={`M ${50 * f} 22 Q ${66 * f} 26 ${64 * f} 40 Q ${56 * f} 34 ${46 * f} 34 Z`} fill={c} /> : null;
  const janggut = jenis === 'lelaki' && u < 0.6 ? <g>{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${(34 + i * 3) * f} ${56 + i * 2} q ${3 * f} ${8 + 2 * sn(t * 1.5 + i)} ${-2 * f} ${16 + i}`} stroke="#c8c2b6" strokeWidth={2} fill="none" opacity={0.7} />)}</g> : null;
  // barang bawaan di tangan dekat (A)
  let bawaA: React.ReactNode = null;
  if (bawa === 'pemukul') bawaA = <Pemukul x={0} y={46} s={1} sudut={sudutPemukul} c={c} tepi={0.6} />;
  if (bawa === 'rokok') bawaA = <g transform="translate(14 70) rotate(-70)"><rect x={-3} y={0} width={7} height={56} fill="#e8dccc" opacity={0.9} /><rect x={-3} y={50} width={7} height={8} fill="#ff6a28" />
    <Pendar x={0} y={56} r={46} c="#ff7a30" t={t} seed={seed + 4} op={0.8} /></g>;
  if (bawa === 'sarung') bawaA = <path d="M -30 40 L 40 50 L 46 120 Q 0 132 -40 118 Z" fill={c} />;
  // lurik: garis-garis tegak tipis di baju lelaki tua
  const lurikG = jenis === 'lelaki' && lurik > 0 ? <g clipPath={`url(#${id}b)`} opacity={lurik}>
    {Array.from({ length: 16 }, (_, i) => { const xx = -96 + i * 12, p0 = tb([xx, 40]), p1 = tb([xx, -330]); return <path key={i} d={`M ${p0[0]} ${p0[1]} L ${p1[0]} ${p1[1]}`} stroke={i % 3 === 0 ? '#8a6a48' : warnaLurik} strokeWidth={i % 3 === 0 ? 5 : 3} opacity={i % 3 === 0 ? 0.55 : 0.35} />; })}
  </g> : null;
  // sarung diselempangkan dari bahu ke pinggang (penjaga lama)
  const selempang = jenis === 'penjaga' ? (() => { const a = tb([60, -300]), b2 = tb([-70, 10]); return <path d={`M ${a[0] - 30} ${a[1]} L ${a[0] + 36} ${a[1] + 10} L ${b2[0] + 40} ${b2[1] + 16} Q ${b2[0] - 20} ${b2[1] + 40 + 6 * sn(t * 2)} ${b2[0] - 50} ${b2[1] + 4} Z`} fill={c} />; })() : null;
  // handuk di leher (warga)
  const handuk = jenis === 'warga' ? (() => { const a = tb([40, -300]); return <path d={`M ${a[0] - 50} ${a[1] - 10} Q ${a[0] + 10} ${a[1] + 30} ${a[0] + 40} ${a[1] - 6} L ${a[0] + 46} ${a[1] + 90 + 6 * sn(t * 2 + seed)} L ${a[0] + 20} ${a[1] + 92} L ${a[0] + 16} ${a[1] + 20} Z`} fill={c} />; })() : null;
  // kerah kemeja (Darto) / kerah jaket (Rusman)
  const kerah = jenis === 'darto' || jenis === 'rusman' ? (() => { const a = tb([30, -316]), b2 = tb([-30, -310]); return <path d={`M ${b2[0]} ${b2[1]} L ${a[0] + 20} ${a[1] + 6} L ${a[0] + 6} ${a[1] + 40} Z`} fill={c} />; })() : null;
  return (<g transform={`translate(${x} ${y}) scale(${s * dir * tf} ${s * tf})`}>
    <defs><clipPath id={id + 'b'}><path d={mulus(badan.map((p) => tb(p)))} /></clipPath></defs>
    <Lengan x={bahuB[0]} y={bahuB[1]} lg={lgB} atas={atas} bawah={bawahL} ptangan={84} lebar={46 * B0.kurus} c={c} t={t} seed={seed + 3} lengan={B0.lengan} kurus={B0.kurus} />
    {kakiGb(KB, false)}
    {kakiGb(KA, true)}
    {kain()}
    <path d={mulus(badan.map((p) => tb(p)))} fill={c} />
    {lurikG}
    {/* ujung baju berkibar di pinggang */}
    <path d={`M ${tb([-66 * L, 30])[0]} ${tb([-66 * L, 30])[1]} q ${-14 + 6 * sn(t * 2.4 + seed) - 8 * aw} 18 ${-26 + 8 * sn(t * 2.4 + seed) - 8 * aw} 22 L ${tb([-36, 40])[0]} ${tb([-36, 40])[1]} Z`} fill={c} />
    {selempang}{handuk}{kerah}
    {/* leher dan kepala */}
    <path d={`M ${leher[0] - (jenis === 'lelaki' ? 20 : 28)} ${leher[1] + 20} L ${kpX - 18} ${kpY + 44 * kz} L ${kpX + 20} ${kpY + 54 * kz} L ${leher[0] + (jenis === 'lelaki' ? 18 : 28)} ${leher[1] + 16} Z`} fill={c} />
    <g transform={`translate(${kpX} ${kpY}) rotate(${ang + 3}) scale(${kz})`}>
      <path d={kepalaD} fill={c} />
      {kumis}{janggut}
      {rambut()}
      <ellipse cx={mix(-8, 52, u)} cy={-4} rx={mix(10, 7, u)} ry={16} fill={c} />
      {mata && u < 0.4 && <g opacity={1 - u * 2.5}><path d={`M ${34 * f} -20 q ${6 * f} -4 ${12 * f} 0 q ${-6 * f} 4 ${-12 * f} 0 Z`} fill={mata} /><path d={`M ${28 * f} -32 q ${10 * f} -6 ${22 * f} 0`} stroke={mata} strokeWidth={2.5} fill="none" opacity={0.6} /></g>}
    </g>
    <Lengan x={bahuA[0]} y={bahuA[1]} lg={lgA} atas={atas} bawah={bawahL} ptangan={86} lebar={50 * B0.kurus} c={c} t={t} seed={seed + 1} lengan={B0.lengan} kurus={B0.kurus} bawa={bawaA} />
  </g>);
};
