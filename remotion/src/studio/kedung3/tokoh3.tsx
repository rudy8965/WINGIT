import React from 'react';
import { sn, cs, cl, sm, mix, rad, R, angin as anginT } from '../visual/alat';
import { Lengan, Tangan, selesaikanLg, GESTUR, type Lg, type Pose } from '../visual/gestur';
import { Api, Pendar } from '../visual/cahaya';
import { HITAM, halus } from './alam3';

// TOKOH BARU untuk "Kedung part 3". Disalin dari kedung/tokoh.tsx (part 1) lalu digambar ulang menjadi versi baru:
//  - Jaka: rambut pendek berdiri dengan poni acak, kemeja lengan panjang digulung, celana panjang, kaki telanjang.
//  - Udin: rambut cepak ikal tanpa kupluk, kaos dalam basah, celana komprang; bisa basah menetes dan beruban (pagi hari).
//  - Ayah Jaka: tua bungkuk, kepala botak di atas dengan uban tipis di samping, jenggot jarang, baju lurik, sarung,
//    membawa lampu minyak kaleng bertangkai kawat dengan semprong kaca kecil.
//  - Warga: kupluk dan handuk di leher, baju lusuh.
//  - Anak J (Jaka kecil, poni) dan anak U (Udin kecil, kepala gundul berjambul), ibu (rambut panjang terurai, kebaya)
//    untuk adegan kenangan.
// File part 1 tidak diubah.
// Satuan: tinggi orang dewasa ±1000 pada s = 1, (x, y) = titik di antara kaki di tanah, menghadap kanan (dir -1 = kiri).

type Pt = [number, number];
export type Jenis = 'jaka' | 'udin' | 'ayah' | 'warga' | 'anakJ' | 'anakU' | 'ibu';
const maju = (a: Pt, l: number, sudut: number): Pt => [a[0] + l * Math.sin(rad(sudut)), a[1] + l * Math.cos(rad(sudut))];

const PAHA = 250, BETIS = 236, ANGKLE = 24, AYUN = 20;
/** satu siklus langkah (dua tapak) dalam satuan tokoh */
export const SIKLUS = 2 * 2 * (PAHA + BETIS) * Math.sin(rad(AYUN));
const kaki = (u: number, henti: number) => {
  const x = ((u % 1) + 1) % 1, a = AYUN * (1 - henti);
  if (x < 0.5) { const v = x / 0.5; return { paha: a - 2 * a * v, lutut: 4 + 6 * Math.sin(Math.PI * v) * (1 - henti), tapak: 0, napak: true }; }
  const v = (x - 0.5) / 0.5; return { paha: -a + 2 * a * sm(v), lutut: (4 + 50 * Math.sin(Math.PI * v)) * (1 - henti) + 4 * henti, tapak: 16 * Math.sin(Math.PI * v) * (1 - henti), napak: false };
};

const BENTUK: Record<Jenis, { tf: number; lebar: number; perut: number; kepala: number; bawah: 'celana' | 'panjang' | 'komprang' | 'sarung' | 'jarik'; lengan: 'panjang' | 'pendek'; kurus: number }> = {
  jaka: { tf: 1.02, lebar: 0.9, perut: 0, kepala: 0.98, bawah: 'panjang', lengan: 'panjang', kurus: 0.88 },
  udin: { tf: 0.96, lebar: 1.16, perut: 0.6, kepala: 1.04, bawah: 'komprang', lengan: 'pendek', kurus: 1.08 },
  ayah: { tf: 0.95, lebar: 0.86, perut: 0.1, kepala: 0.97, bawah: 'sarung', lengan: 'panjang', kurus: 0.8 },
  warga: { tf: 1, lebar: 1.02, perut: 0.2, kepala: 1, bawah: 'komprang', lengan: 'panjang', kurus: 1 },
  anakJ: { tf: 0.56, lebar: 0.92, perut: 0.2, kepala: 1.35, bawah: 'celana', lengan: 'pendek', kurus: 0.88 },
  anakU: { tf: 0.54, lebar: 1.08, perut: 0.5, kepala: 1.38, bawah: 'celana', lengan: 'pendek', kurus: 1 },
  ibu: { tf: 0.93, lebar: 0.86, perut: 0, kepala: 0.95, bawah: 'jarik', lengan: 'panjang', kurus: 0.8 },
};

export type OrangP = {
  x: number; y: number; s?: number; t: number; dir?: 1 | -1; jenis: Jenis;
  /** jarak tempuh (satuan layar) untuk fase langkah */
  jarak?: number;
  /** 0 berjalan .. 1 berdiri */
  henti?: number;
  /** 0 berdiri .. 1 duduk (tinggi dudukan ±260 satuan) */
  duduk?: number;
  /** tambah tinggi dudukan (kursi) dalam satuan tokoh */
  kursi?: number;
  /** derajat badan condong ke depan (tambahan) */
  condong?: number;
  /** 0..1 menoleh ke belakang (wajah menjauh) */
  noleh?: number;
  /** derajat kepala menunduk (+) / menengadah (-) (tambahan) */
  angguk?: number;
  /** pose lengan dan kepala (dari jalankanGestur); bawaan diam */
  pose?: Pose;
  /** benda di tangan dekat (A) */
  bawa?: 'joran' | 'obor' | 'gelas' | 'gelang' | 'lampu' | null;
  /** joran: sudut mutlak (0 bawah, 90 depan, 180 atas), lentur 0..1, tali ke titik layar */
  joran?: { sudut: number; lentur?: number; tali?: Pt | null; panjang?: number };
  /** kepis di pinggang (Udin), caping (warga) */
  kepis?: boolean; caping?: boolean; gendong?: boolean;
  c?: string; seed?: number; gemetar?: number;
  /** mata tampak berkilat (shot sedang) */
  mata?: string | null;
  /** pendar obor (0 = tanpa pendar) */
  pendar?: number;
  /** 0..1 basah menetes (rambut dan baju) */
  basah?: number;
  /** 0..1 rambut memutih (helai rambut digambar putih kelabu) */
  uban?: number;
};

/** posisi api obor di layar untuk tokoh yang memegang obor dengan pose bawaan obor (dipakai untuk sumber cahaya adegan) */
export const titikObor = (x: number, y: number, s: number, dir: 1 | -1 = 1): Pt => [x + dir * 250 * s, y - 1080 * s];

/** pose bawaan memegang obor tinggi di depan */
export const POSE_OBOR: Pose = { A: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.46, 0.06], ga: 160 }, B: { b: -6, s: 12, g: 4, h: 'santai' }, angguk: 4, miring: 0, condong: 2 };
/** memegang joran dengan dua tangan di depan perut */
export const POSE_JORAN: Pose = { A: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.42, 0.5], ga: 150 }, B: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.3, 0.62], ga: 150 }, angguk: 6, miring: 0, condong: 4 };

export const Orang3: React.FC<OrangP> = ({ x, y, s = 1, t, dir = 1, jenis, jarak = 0, henti = 1, duduk = 0, kursi = 0, condong = 0, noleh = 0, angguk = 0, pose, bawa = null, joran, kepis = false, caping = false, gendong = false, c = HITAM, seed = 0, gemetar = 0, mata = null, pendar = 1, basah = 0, uban = 0 }) => {
  const B0 = BENTUK[jenis], tf = B0.tf, pz = pose ?? GESTUR.diam, du = sm(cl(duduk));
  const fase = jarak / (SIKLUS * s * tf), kA = kaki(fase, henti), kB = kaki(fase + 0.5, henti);
  const tinggiK = (k: ReturnType<typeof kaki>) => PAHA * cs(rad(k.paha)) + BETIS * cs(rad(k.paha - k.lutut)) + ANGKLE;
  const hipBerdiri = -(Math.max(kA.napak ? tinggiK(kA) : 0, kB.napak ? tinggiK(kB) : 0) || tinggiK(kA));
  const hipDuduk = -(BETIS + ANGKLE + kursi);
  const hip: Pt = [mix(0, -PAHA * 0.92, du), mix(hipBerdiri, hipDuduk, du)];
  const cond = 5 + 3 * (1 - henti) + 1.2 * sn(t * 1.5 + seed) + condong + pz.condong + (jenis === 'ayah' ? 10 : 0) + du * 4;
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
    if (B0.bawah === 'celana') { const bw = maju(lu, 30, paha - lutut); celana = <path d={`M ${hip[0] + np[0] * 66} ${hip[1] + np[1] * 66} L ${lu[0] + np[0] * 48} ${lu[1] + np[1] * 48} L ${bw[0] + nb[0] * 44} ${bw[1] + nb[1] * 44} L ${bw[0] - nb[0] * 42} ${bw[1] - nb[1] * 42} L ${lu[0] - np[0] * 46} ${lu[1] - np[1] * 46} L ${hip[0] - np[0] * 64} ${hip[1] - np[1] * 64} Z`} fill={c} />; }
    if (B0.bawah === 'panjang') { const bw = maju(lu, BETIS * 0.92, paha - lutut); celana = <g><path d={`M ${hip[0] + np[0] * 64} ${hip[1] + np[1] * 64} L ${lu[0] + np[0] * 46} ${lu[1] + np[1] * 46} L ${bw[0] + nb[0] * 40} ${bw[1] + nb[1] * 40} L ${bw[0] - nb[0] * 38} ${bw[1] - nb[1] * 38} L ${lu[0] - np[0] * 44} ${lu[1] - np[1] * 44} L ${hip[0] - np[0] * 62} ${hip[1] - np[1] * 62} Z`} fill={c} />
      <path d={`M ${bw[0] - nb[0] * 38} ${bw[1] - nb[1] * 38} L ${bw[0] + nb[0] * 40} ${bw[1] + nb[1] * 40}`} stroke={c} strokeWidth={14} /></g>; }
    if (B0.bawah === 'komprang') { const bw = maju(lu, BETIS * 0.5, paha - lutut); celana = <g><path d={`M ${hip[0] + np[0] * 70} ${hip[1] + np[1] * 70} L ${lu[0] + np[0] * 54} ${lu[1] + np[1] * 54} L ${bw[0] + nb[0] * 58} ${bw[1] + nb[1] * 58} L ${bw[0] - nb[0] * 56} ${bw[1] - nb[1] * 56} L ${lu[0] - np[0] * 50} ${lu[1] - np[1] * 50} L ${hip[0] - np[0] * 66} ${hip[1] - np[1] * 66} Z`} fill={c} />
      <path d={`M ${bw[0] - nb[0] * 52} ${bw[1] - nb[1] * 52} q ${6 * sn(t * 3 + (depan ? 0 : 2))} 10 ${-8} 18`} stroke={c} strokeWidth={8} fill="none" /></g>; }
    return <g key={depan ? 'a' : 'b'}><path d={betis} fill={c} /><path d={telapak} fill={c} /><path d={pahaG} fill={c} />{celana}</g>;
  };
  // sarung/jarik: satu kain dari pinggang sampai mata kaki membungkus kedua kaki, mengikuti langkah, ujung berayun
  const kain = () => {
    if (B0.bawah !== 'sarung' && B0.bawah !== 'jarik') return null;
    const panjang = B0.bawah === 'jarik' ? 0.95 : 0.88, kiri = Math.min(KA.an[0], KB.an[0], KA.lu[0], KB.lu[0]) - 46, kanan = Math.max(KA.an[0], KB.an[0], KA.lu[0], KB.lu[0]) + 46;
    const yb = mix(-ANGKLE - 40, -ANGKLE - 30, du), sw = 10 * sn(t * 2.2 + seed) + 6 * anginT(t, seed), ya = hip[1] - 30, lebarAtas = 82;
    if (du > 0.5) { // duduk: kain menutup paha lalu jatuh dari lutut
      const lu = KA.lu; return <path d={`M ${hip[0] - lebarAtas} ${ya} L ${hip[0] + 60} ${ya - 10} L ${lu[0] + 56} ${lu[1] - 44} Q ${lu[0] + 70} ${lu[1] + 10} ${lu[0] + 50 + sw * 0.3} ${mix(lu[1], yb, panjang) } L ${lu[0] - 60} ${mix(lu[1], yb, panjang) + 6} L ${lu[0] - 70} ${lu[1] + 46} L ${hip[0] - lebarAtas} ${hip[1] + 60} Z`} fill={c} />;
    }
    return <g><path d={`M ${hip[0] - lebarAtas} ${ya} L ${hip[0] + lebarAtas} ${ya} Q ${kanan + 20} ${mix(ya, yb, 0.5)} ${kanan + sw} ${yb} Q ${(kiri + kanan) / 2} ${yb + 14} ${kiri + sw * 0.6} ${yb + 4} Q ${kiri - 18} ${mix(ya, yb, 0.5)} ${hip[0] - lebarAtas} ${ya} Z`} fill={c} />
      {/* lipatan kain di depan */}
      <path d={`M ${hip[0] + 30} ${ya + 40} Q ${hip[0] + 50 + sw} ${mix(ya, yb, 0.6)} ${hip[0] + 40 + sw} ${yb}`} stroke="#000" strokeOpacity={0.25} strokeWidth={6} fill="none" /></g>;
  };
  // badan
  const L = B0.lebar, P = B0.perut;
  const badan: Pt[] = jenis === 'ibu'
    ? [[-60, 60], [70, 60], [66, -60], [62, -170], [60, -250], [36, -300], [-10, -312], [-54, -292], [-70, -210], [-66, -100]]
    : [[-64 * L, 40], [62 * L + 40 * P, 40], [72 * L + 60 * P, -80], [80 * L + 30 * P, -190], [70 * L, -270], [40 * L, -312], [-10, -322], [-58 * L, -300], [-80 * L, -220], [-76 * L, -110]];
  const bahuA = tb([18 * L, -292]), bahuB = tb([-10 * L, -300]), leher = tb([22, -322]);
  // pose lengan
  const atas = 184, bawahL = 170, napas = 1.2 * sn(t * 1.6 + seed);
  const gm = (lg: Lg, k: number): Lg => gemetar ? { ...lg, g: lg.g + gemetar * 5 * sn(t * 31 + k), s: lg.s + gemetar * 3 * sn(t * 27 + k) } : lg;
  const lgA = gm(pz.A, 1), lgB = gm(pz.B, 2);
  const A2 = selesaikanLg(lgA, atas, bawahL), sikuA = maju(bahuA, atas, A2.b), pgA = maju(sikuA, bawahL, A2.b + A2.s), a3A = A2.b + A2.s + A2.g;
  const genggamA = maju(pgA, 42, a3A);
  // kepala
  const ang = pz.angguk + angguk + 1.5 * sn(t * 0.8 + seed) + napas * 0.5 + (jenis === 'ayah' ? 8 : 0);
  const kz = B0.kepala, kpX = leher[0] + 16, kpY = leher[1] - 74 * kz;
  const u = sm(cl(noleh)), f = mix(1, -0.3, u);
  const profil: Pt[] = jenis === 'ibu' || jenis === 'anakJ' || jenis === 'anakU'
    ? [[0, -76], [32, -70], [52, -48], [58, -20], [66, 2], [58, 10], [58, 22], [55, 30], [56, 40], [42, 56], [20, 66], [-8, 58], [-36, 42], [-56, 16], [-60, -18], [-50, -56], [-26, -74]]
    : [[0, -80], [34, -74], [56, -52], [60, -26], [76, 0], [62, 10], [62, 20], [57, 28], [60, 40], [48, 58], [24, 72], [-8, 62], [-38, 46], [-58, 18], [-62, -18], [-52, -58], [-28, -78]];
  // menoleh: sisi wajah berubah jadi bulatan belakang kepala (tidak mengempis)
  const belakang = (b: number) => 58 * Math.sqrt(cl(1 - ((b + 6) / 80) ** 2)) + 4;
  const kepalaD = halus(profil.map(([a, b]) => [a >= 0 ? mix(a, belakang(b), u) : a * mix(1, 1.03, u), b] as Pt));
  const aw = anginT(t, seed + 3);
  const ub = cl(uban), wr = ub > 0.01 ? '#cfcac0' : c;
  const rambut = () => {
    if (jenis === 'jaka') return <g>
      {/* rambut pendek berdiri, poni acak menutup dahi */}
      <path d={halus([[-64, -8], [-66, -58], [-40, -92], [6, -100], [46, -82], [58, -54], [36, -58], [8, -72], [-34, -60], [-54, -20]])} fill={c} />
      {/* jambul pendek tersapu ke belakang (segitiga runcing tak beraturan, bukan mahkota) */}
      {Array.from({ length: 9 }, (_, i) => { const a = -160 + i * 15, r0 = 84, l = 16 + 14 * R(i, seed + 9), sw = 3 * sn(t * 1.7 + i * 0.8) + 4 * aw, bx = Math.cos(rad(a)) * r0 * 0.72, by = Math.sin(rad(a)) * r0 * 0.92 - 16, ux = Math.cos(rad(a - 35)), uy = Math.sin(rad(a - 35)); return <path key={i} d={`M ${bx - 9 * uy} ${by + 9 * ux} L ${bx + ux * l - 10 + sw} ${by + uy * l - 4} L ${bx + 9 * uy} ${by - 9 * ux} Z`} fill={c} />; })}
      {Array.from({ length: 5 }, (_, i) => <path key={`p${i}`} d={`M ${10 + i * 9} -78 q ${12 + 3 * sn(t * 2 + i)} ${16 + i * 3} ${6 + i * 2} ${34 + i * 5}`} stroke={c} strokeWidth={7} fill="none" strokeLinecap="round" />)}
    </g>;
    if (jenis === 'udin') return <g>
      {/* rambut cepak ikal: tudung rapat dengan bintil-bintil ikal, memutih saat uban */}
      <path d="M -66 -14 C -72 -72 -42 -100 0 -102 C 44 -102 66 -76 60 -40 C 30 -52 -24 -46 -66 -14 Z" fill={c} />
      {Array.from({ length: 26 }, (_, i) => { const a = -178 + (i % 13) * 13, rr = i < 13 ? 92 : 76, cx = Math.cos(rad(a)) * rr * 0.72, cy = Math.sin(rad(a)) * rr - 14; return <path key={i} d={`M ${cx - 7} ${cy + 3} q 3 -10 8 -7 q 5 4 -1 8`} stroke={wr} strokeWidth={ub > 0.01 ? 2.5 : 6} fill="none" opacity={ub > 0.01 ? 0.4 + 0.6 * ub : 1} />; })}
      {ub > 0.01 && Array.from({ length: 14 }, (_, i) => { const a = -170 + i * 12; return <path key={`u${i}`} d={`M ${Math.cos(rad(a)) * 60} ${Math.sin(rad(a)) * 82 - 12} q ${6 * sn(t * 1.4 + i) + 8 * aw} -14 ${10 + 6 * aw} -28`} stroke={wr} strokeWidth={3} fill="none" opacity={ub} />; })}
    </g>;
    if (jenis === 'ayah') return <g>
      {/* kepala botak di atas, uban tipis menjuntai di samping dan tengkuk */}
      {Array.from({ length: 12 }, (_, i) => { const y0 = -54 + i * 8, sw = 4 * sn(t * 1.3 + i) + 6 * aw; return <path key={i} d={`M ${-58 + i * 0.5} ${y0} q ${-14 + sw} 8 ${-20 + sw} ${20}`} stroke="#bdb6aa" strokeWidth={4} fill="none" strokeLinecap="round" />; })}
      {Array.from({ length: 6 }, (_, i) => <path key={`a${i}`} d={`M ${-20 + i * 10} -82 q ${8 + 4 * sn(t * 1.6 + i) + 6 * aw} -14 ${14} -6`} stroke="#bdb6aa" strokeWidth={2} fill="none" opacity={0.8} />)}
      <path d="M -60 -36 q -6 -10 0 -24" stroke="#bdb6aa" strokeWidth={5} fill="none" />
    </g>;
    if (jenis === 'warga') return <g><path d="M -68 -18 C -72 -84 -36 -110 4 -110 C 48 -110 70 -80 64 -40 L -68 -18 Z" fill={c} /><path d="M -70 -20 C -20 -40 30 -46 66 -38" stroke={c} strokeWidth={14} fill="none" /></g>;
    if (jenis === 'anakJ') return <g><path d={halus([[-58, -6], [-60, -50], [-30, -78], [16, -80], [52, -56], [56, -30], [30, -40], [-10, -48], [-44, -24]])} fill={c} />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${12 + i * 8} -70 q ${8 + 2 * sn(t * 2 + i)} 14 ${2 + i} ${30 + i * 2}`} stroke={c} strokeWidth={7} fill="none" strokeLinecap="round" />)}</g>;
    if (jenis === 'anakU') return <g><path d="M -14 -76 q 10 -30 30 -24 q -16 6 -14 26" fill={c} /><path d="M -2 -78 q 4 -22 20 -26" stroke={c} strokeWidth={5} fill="none" /></g>;
    // ibu: rambut panjang terurai sampai punggung, bergoyang
    return <g><path d={halus([[-62, 0], [-58, -56], [-24, -84], [24, -82], [50, -60], [20, -62], [-20, -52], [-50, -20]])} fill={c} />
      {Array.from({ length: 10 }, (_, i) => { const sw = 10 * sn(t * 1.2 + i * 0.6) + 16 * aw; return <path key={i} d={`M ${-60 + i * 3} ${-40 + i * 4} C ${-80 + i * 2} 40 ${-96 + sw * 0.5} 160 ${-90 + sw} ${260 + 20 * R(i, seed)}`} stroke={c} strokeWidth={12 - i * 0.6} fill="none" strokeLinecap="round" />; })}</g>;
  };
  const kumis = jenis === 'ayah' && u < 0.5 ? <g>{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${(30 + i * 4) * f} ${44 + i * 3} q ${4 * f} ${14 + 2 * sn(t * 1.5 + i)} ${2 * f} ${26 + i * 2}`} stroke="#bdb6aa" strokeWidth={2.5} fill="none" />)}</g> : null;
  // joran
  let joranG: React.ReactNode = null;
  if (bawa === 'joran' && joran) {
    const pj = joran.panjang ?? 1500, lt = joran.lentur ?? 0.1, pangkal = maju(genggamA, -260, joran.sudut), ujung = maju(genggamA, pj, joran.sudut + lt * 30);
    const kend = maju(genggamA, pj * 0.55, joran.sudut + lt * 8);
    let tali: React.ReactNode = null;
    if (joran.tali) { const tx = (joran.tali[0] - x) / (s * dir * tf), ty = (joran.tali[1] - y) / (s * tf); tali = <path d={`M ${ujung[0]} ${ujung[1]} Q ${(ujung[0] + tx) / 2} ${Math.max(ujung[1], ty) + 30 * (1 - lt)} ${tx} ${ty}`} stroke={c} strokeWidth={2.2 / (s * tf) * 0.9 + 1} fill="none" opacity={0.85} />; }
    joranG = <g><path d={`M ${pangkal[0]} ${pangkal[1]} Q ${kend[0]} ${kend[1]} ${ujung[0]} ${ujung[1]}`} stroke={c} strokeWidth={10} fill="none" strokeLinecap="round" />
      {[0.2, 0.4, 0.6].map((q) => { const p = maju(genggamA, pj * q - 260 * (1 - q), joran.sudut + lt * 12 * q); return <circle key={q} cx={p[0]} cy={p[1]} r={7} fill={c} />; })}
      {tali}</g>;
  }
  let oborG: React.ReactNode = null, oborPendar: React.ReactNode = null;
  if (bawa === 'obor') {
    const atasO = maju(genggamA, 200, 170), bawahO = maju(genggamA, -160, 170);
    oborG = <g><path d={`M ${bawahO[0]} ${bawahO[1]} L ${atasO[0]} ${atasO[1]}`} stroke={c} strokeWidth={14} strokeLinecap="round" />
      <path d={`M ${atasO[0] - 14} ${atasO[1] + 6} L ${atasO[0] + 14} ${atasO[1] + 6} L ${atasO[0] + 12} ${atasO[1] - 30} L ${atasO[0] - 12} ${atasO[1] - 30} Z`} fill={c} />
      <Api x={atasO[0]} y={atasO[1] - 26} h={90} t={t} seed={seed + 7} angin={-0.3 + 0.2 * aw} /></g>;
    if (pendar > 0) oborPendar = <Pendar x={atasO[0]} y={atasO[1] - 60} r={700 * pendar} c="#ffa24c" t={t} seed={seed} />;
  }
  let lampuG: React.ReactNode = null, lampuPendar: React.ReactNode = null;
  if (bawa === 'lampu') {
    // lampu minyak kaleng tergantung di tangan (tangkai kawat), berayun sedikit
    const ay2 = 8 * sn(t * 2.1 + seed), gx = genggamA[0], gy = genggamA[1];
    lampuG = <g transform={`translate(${gx} ${gy}) rotate(${ay2})`}>
      <path d="M 0 0 L -22 70 M 0 0 L 22 70" stroke={c} strokeWidth={3} fill="none" />
      <path d="M -40 70 L 40 70 L 46 130 L -46 130 Z" fill={c} />
      <path d="M -40 74 L 40 74" stroke="#ffd8a0" strokeOpacity={0.3} strokeWidth={3} />
      <path d="M -16 70 Q -24 30 -12 6 L 12 6 Q 24 30 16 70 Z" fill="#ffe8c0" opacity={0.25} stroke={c} strokeWidth={3} />
      <Api x={0} y={62} h={46} t={t} seed={seed + 9} angin={0.15 * aw} />
    </g>;
    if (pendar > 0) lampuPendar = <Pendar x={gx} y={gy + 40} r={760 * pendar} c="#ffae5c" t={t} seed={seed} />;
  }
  const basahG = basah > 0 ? <g opacity={basah}>{[0, 1, 2, 3].map((i) => { const ty = ((t * 130 + i * 53 + seed * 17) % 170); const p = tb([-50 + i * 34, 30]); return <ellipse key={i} cx={p[0]} cy={p[1] + ty} rx={4} ry={8} fill={c} opacity={cl(1 - ty / 170)} />; })}</g> : null;
  const gelas = bawa === 'gelas' ? <g transform={`rotate(${a3A}) translate(0 52)`}><path d="M -22 -40 L 22 -40 L 18 22 L -18 22 Z" fill={c} /><path d="M -20 -30 L 20 -30" stroke="#ffd8a0" strokeOpacity={0.25} strokeWidth={3} /></g> : bawa === 'gelang' ? <g transform="translate(0 70)"><ellipse cx={0} cy={0} rx={26} ry={9} fill="none" stroke={c} strokeWidth={7} />{[0, 1, 2].map((i) => <path key={i} d={`M ${-10 + i * 10} 4 q ${4 * sn(t * 1.5 + i)} 50 ${-6 + 3 * i} ${90 + 20 * i}`} stroke={c} strokeWidth={2.4} fill="none" />)}</g> : null;
  const kepisG = kepis ? (() => { const p = tb([-70, -20]); return <g><path d={`M ${p[0]} ${p[1] - 20} L ${p[0] - 30} ${p[1] + 60}`} stroke={c} strokeWidth={4} /><path d={`M ${p[0] - 70} ${p[1] + 50} Q ${p[0] - 30} ${p[1] + 40} ${p[0] + 10} ${p[1] + 50} L ${p[0] + 0} ${p[1] + 150} Q ${p[0] - 30} ${p[1] + 170} ${p[0] - 60} ${p[1] + 150} Z`} fill={c} /></g>; })() : null;
  // ibu menggendong anak dengan selendang
  const gendongG = gendong ? (() => { const p = tb([70, -210]); return <g><ellipse cx={p[0] + 30} cy={p[1] + 20} rx={70} ry={92} fill={c} /><circle cx={p[0] + 60} cy={p[1] - 80} r={44} fill={c} /><path d={`M ${tb([-40, -310])[0]} ${tb([-40, -310])[1]} Q ${p[0] + 80} ${p[1] - 20} ${p[0] + 40} ${p[1] + 110}`} stroke={c} strokeWidth={24} fill="none" /></g>; })() : null;
  return (<g transform={`translate(${x} ${y}) scale(${s * dir * tf} ${s * tf})`}>
    {oborPendar}
    {lampuPendar}
    <Lengan x={bahuB[0]} y={bahuB[1]} lg={lgB} atas={atas} bawah={bawahL} ptangan={84} lebar={46 * B0.kurus} c={c} t={t} seed={seed + 3} lengan={B0.lengan} kurus={B0.kurus} />
    {kakiGb(KB, false)}
    {kakiGb(KA, true)}
    {kain()}
    {kepisG}
    <path d={halus(badan.map((p) => tb(p)))} fill={c} />
    {/* ujung baju berkibar di pinggang */}
    <path d={`M ${tb([-66 * L, 30])[0]} ${tb([-66 * L, 30])[1]} q ${-14 + 6 * sn(t * 2.4 + seed) - 8 * aw} 18 ${-26 + 8 * sn(t * 2.4 + seed) - 8 * aw} 22 L ${tb([-36, 40])[0]} ${tb([-36, 40])[1]} Z`} fill={c} />
    {jenis === 'ayah' && Array.from({ length: 4 }, (_, i) => <path key={`lr${i}`} d={`M ${tb([-60, -250 + i * 60])[0]} ${tb([-60, -250 + i * 60])[1]} L ${tb([70, -250 + i * 60])[0]} ${tb([70, -250 + i * 60])[1]}`} stroke="#000" strokeOpacity={0.25} strokeWidth={4} />)}
    {jenis === 'ibu' && <path d={`M ${tb([-60, 50])[0]} ${tb([-60, 50])[1]} Q ${tb([0, 90])[0]} ${tb([0, 90])[1] + 8 * sn(t * 2 + seed)} ${tb([74, 50])[0]} ${tb([74, 50])[1]} L ${tb([66, 0])[0]} ${tb([66, 0])[1]} L ${tb([-60, 0])[0]} ${tb([-60, 0])[1]} Z`} fill={c} />}
    {gendongG}
    {/* leher dan kepala */}
    <path d={`M ${leher[0] - 28} ${leher[1] + 20} L ${kpX - 20} ${kpY + 44 * kz} L ${kpX + 22} ${kpY + 54 * kz} L ${leher[0] + 28} ${leher[1] + 16} Z`} fill={c} />
    <g transform={`translate(${kpX} ${kpY}) rotate(${ang + 3}) scale(${kz})`}>
      <path d={kepalaD} fill={c} />
      {kumis}
      {caping ? <g><path d={`M -150 -40 Q -60 -60 0 -150 Q 60 -60 150 -40 Q 0 -30 -150 -40 Z`} fill={c} transform={`rotate(${2 * sn(t * 1.1 + seed)} 0 -80)`} /><path d="M -120 -42 Q 0 -54 120 -42" stroke="#000" strokeOpacity={0.3} strokeWidth={4} fill="none" /></g> : rambut()}
      <ellipse cx={mix(-8, 52, u)} cy={-4} rx={mix(10, 7, u)} ry={16} fill={c} />
      {mata && u < 0.4 && <g opacity={1 - u * 2.5}><circle cx={40 * f} cy={-18} r={4.5} fill={mata} /><path d={`M ${28 * f} -32 q ${10 * f} -6 ${22 * f} 0`} stroke={mata} strokeWidth={2.5} fill="none" opacity={0.6} /></g>}
    </g>
    {joranG}
    {oborG}
    {lampuG}
    {basahG}
    <Lengan x={bahuA[0]} y={bahuA[1]} lg={lgA} atas={atas} bawah={bawahL} ptangan={86} lebar={50 * B0.kurus} c={c} t={t} seed={seed + 1} lengan={B0.lengan} kurus={B0.kurus} bawa={gelas} />
  </g>);
};

/** Profil close-up laki-laki (bahu dan kepala menghadap kanan) dengan tepi cahaya hangat. (x, y) = pangkal hidung.
 *  jenis jaka / ayah / udin. lebar wajah ±600 px pada s = 1. */
export const ProfilDekat3: React.FC<{ x: number; y: number; s?: number; t: number; jenis: 'jaka' | 'ayah' | 'udin'; c?: string; tepi?: string; seed?: number;
  /** 0..1 mata terbelalak */ belalak?: number; /** -1 melirik ke belakang .. 1 ke depan */ lirik?: number; /** 0..1 mulut membuka */ mulut?: number;
  /** 0..1 air mata */ tangis?: number; /** derajat menunduk */ tunduk?: number; /** 0..1 tepi cahaya */ terang?: number; keringat?: number; dir?: 1 | -1; /** 0..1 rambut putih (Udin pagi) */ uban?: number; /** 0..1 mata kosong (iris pudar) */ kosong?: number }> =
  ({ x, y, s = 1, t, jenis, c = HITAM, tepi = '#ffc27a', seed = 0, belalak = 0, lirik = 0.6, mulut = 0, tangis = 0, tunduk = 0, terang = 1, keringat = 0, dir = 1, uban = 0, kosong = 0 }) => {
  const nap = 5 * sn(t * 1.7 + seed), kd = ((t + 1.1 + seed) % 4.4) < 0.12 && belalak < 0.5 ? 1 : 0, bl = cl(belalak), mo = cl(mulut);
  const tua = jenis === 'ayah' ? 1 : 0, gem = jenis === 'udin' ? 1 : 0;
  const P: Pt[] = [[-60, -560], [120, -548], [240, -460], [292, -320], [296, -210], [324, -160], [400, -50], [378, -4], [330, 8], [336 + 6 * mo, 56], [318 - 4 * mo, 90 + 20 * mo], [326, 124 + 30 * mo], [304, 170 + 36 * mo], [262 + 20 * gem, 236 + 36 * mo], [196 + 30 * gem, 274 + 30 * mo], [120 + 30 * gem, 280 + 20 * mo], [60, 330], [40, 520], [-160, 560], [-200, 300], [-300, 120], [-380, -100], [-360, -350], [-240, -500]];
  const gar = halus(P.slice(3, 16), false), K = cl(terang);
  return (<g transform={`translate(${x} ${y + nap}) scale(${s * dir} ${s}) rotate(${tunduk})`}>
    <path d={halus([[-720, 980], [-620, 560], [-320, 470], [60, 440], [320, 520], [520, 640], [580, 980]])} fill={c} />
    {jenis === 'ayah' && <path d="M 40 450 L 140 560 L 60 640 Z M -20 455 L -120 590 L -40 640 Z" fill={c} stroke={tepi} strokeOpacity={0.25 * K} strokeWidth={3} />}
    <path d={halus(P)} fill={c} />
    {/* rambut / tutup kepala */}
    {jenis === 'jaka' && <g>
      {/* rambut pendek berdiri dan poni acak jatuh ke dahi */}
      <path d={halus([[-370, -120], [-390, -380], [-250, -560], [-30, -620], [180, -580], [300, -440], [250, -380], [110, -450], [-80, -440], [-220, -330], [-280, -110]])} fill={c} />
      {Array.from({ length: 22 }, (_, i) => { const a = -178 + i * 6.5 + 6 * R(i, seed + 30), x0 = Math.cos(rad(a)) * 290 - 70, y0 = Math.sin(rad(a)) * 320 - 270, l = 50 + 90 * R(i, seed + 31), sw = 14 * sn(t * 1.5 + i * 0.7) + 14 * anginT(t, seed), ab = rad(a - 25);
        return <path key={i} d={`M ${x0 + 14} ${y0 + 10} Q ${x0 + Math.cos(ab) * l * 0.5} ${y0 + Math.sin(ab) * l * 0.5} ${x0 + Math.cos(ab) * l + sw} ${y0 + Math.sin(ab) * l - 10} L ${x0 - 14} ${y0 - 6} Z`} fill={c} />; })}
      {Array.from({ length: 7 }, (_, i) => { const x0 = 60 + i * 30, y0 = -520 + i * 10; return <path key={`p${i}`} d={`M ${x0} ${y0} q ${36 + 8 * sn(t * 1.6 + i)} ${70} ${20 + i * 4} ${150 + 20 * R(i, seed + 4)}`} stroke={c} strokeWidth={18} fill="none" strokeLinecap="round" />; })}
      {Array.from({ length: 12 }, (_, i) => { const x0 = -300 + i * 44; return <path key={`h${i}`} d={`M ${x0} ${-540 + Math.abs(x0) * 0.1} q ${-6 + 20 * R(i, seed + 6)} -40 ${-20} -60`} stroke={tepi} strokeOpacity={0.4 * K} strokeWidth={3} fill="none" />; })}
    </g>}
    {jenis === 'udin' && <g>
      {/* rambut cepak ikal; uban: bintil ikal memutih */}
      <path d="M -390 -160 C -410 -460 -200 -630 40 -620 C 250 -610 320 -470 290 -380 L 260 -360 C 110 -410 -160 -370 -390 -160 Z" fill={c} />
      {Array.from({ length: 60 }, (_, i) => { const u = R(i, seed + 20), v = R(i, seed + 21), a = mix(-175, -10, u), rr = mix(330, 420, v), cx = Math.cos(rad(a)) * rr * 0.92 - 40, cy = Math.sin(rad(a)) * rr * 1.05 - 230;
        return <path key={i} d={`M ${cx - 16} ${cy + 4} q 6 -22 18 -14 q 12 8 -2 18`} stroke={uban > 0.01 ? '#e0dcd4' : c} strokeWidth={uban > 0.01 ? 2 : 9} fill={uban > 0.01 ? '#9a958c' : c} opacity={uban > 0.01 ? 0.4 + 0.5 * uban : 1} />; })}
      {uban > 0.01 && Array.from({ length: 30 }, (_, i) => { const a = mix(-170, -20, i / 29), x0 = Math.cos(rad(a)) * 380 - 40, y0 = Math.sin(rad(a)) * 430 - 230, sw = 10 * sn(t * 1.2 + i) + 16 * anginT(t, seed); return <path key={`u${i}`} d={`M ${x0} ${y0} q ${sw} -30 ${20 + sw} -60`} stroke="#ece8e0" strokeWidth={3} fill="none" opacity={0.7 * uban} />; })}
    </g>}
    {jenis === 'ayah' && <g>
      {/* kepala botak berkilat, uban tipis di samping dan tengkuk, jenggot jarang */}
      <path d="M -330 -360 Q -120 -660 220 -560" stroke={tepi} strokeOpacity={0.5 * K} strokeWidth={8} fill="none" />
      <ellipse cx={60} cy={-520} rx={90} ry={26} fill="#fff0d0" opacity={0.14 * K} transform="rotate(-14 60 -520)" />
      {Array.from({ length: 26 }, (_, i) => { const y0 = -380 + i * 16, sw = 8 * sn(t * 1.1 + i) + 10 * anginT(t, seed); return <path key={i} d={`M ${-340 + i * 2} ${y0} q ${-40 + sw} ${30} ${-60 + sw} ${70 + 10 * R(i, seed)}`} stroke="#c8c0b4" strokeWidth={4} fill="none" opacity={0.85} />; })}
      {Array.from({ length: 22 }, (_, i) => { const x0 = 120 + i * 9, y0 = 160 + 50 * R(i, seed + 2); return <path key={`j${i}`} d={`M ${x0} ${y0} q ${4} ${40 + 6 * sn(t * 1.3 + i)} ${-6} ${80 + 30 * R(i, seed + 3)}`} stroke="#c8c0b4" strokeWidth={3} fill="none" opacity={0.7} />; })}
    </g>}
    {/* telinga */}
    <path d="M -130 -170 C -200 -200 -220 -60 -150 -20 C -120 -10 -100 -60 -110 -110 Z" fill={c} stroke={tepi} strokeOpacity={0.35 * K} strokeWidth={3} />
    {/* tepi cahaya di dahi, hidung, bibir, dagu */}
    <path d={gar} stroke={tepi} strokeWidth={10} strokeOpacity={0.85 * K} fill="none" strokeLinecap="round" />
    <path d={gar} stroke="#fff0d0" strokeWidth={3} strokeOpacity={0.6 * K} fill="none" />
    {/* alis, mata */}
    <path d={`M 150 ${-254 - 14 * bl} Q 210 ${-284 - 18 * bl + 14 * tua} 272 ${-246 - 10 * bl}`} stroke={tepi} strokeWidth={7} strokeOpacity={0.6 * K} fill="none" />
    {!kd ? <g><path d={`M 188 -190 Q 232 ${-212 - 16 * bl} 270 -186 Q 236 ${-166 + 8 * bl} 190 -184 Z`} fill="#e8d4b8" opacity={0.85 * K + 0.1} />
      <circle cx={mix(204, 250, (lirik + 1) / 2)} cy={-189} r={mix(11, 8, bl)} fill={c} opacity={1 - 0.75 * cl(kosong)} /><circle cx={mix(207, 253, (lirik + 1) / 2)} cy={-193} r={3} fill="#fff" /></g>
      : <path d="M 188 -188 Q 232 -178 270 -186" stroke={tepi} strokeWidth={4} fill="none" opacity={0.6 * K} />}
    {[0, 1, 2].slice(0, 1 + 2 * tua).map((i) => <path key={i} d={`M ${180 - i * 4} ${-176 + i * 14} q -26 4 -40 ${12 + i * 6}`} stroke={tepi} strokeWidth={2.5} strokeOpacity={0.35 * K} fill="none" />)}
    {tua > 0 && [0, 1, 2].map((i) => <path key={`dh${i}`} d={`M ${170 + i * 10} ${-380 + i * 30} q 50 -10 100 6`} stroke={tepi} strokeWidth={2.5} strokeOpacity={0.3 * K} fill="none" />)}
    <path d="M 260 -40 Q 230 20 250 80" stroke={tepi} strokeWidth={3} strokeOpacity={0.3 * K} fill="none" />
    {/* mulut terbuka */}
    {mo > 0.05 && <path d={`M 318 ${70 + 6 * mo} Q 300 ${96 + 26 * mo} 322 ${118 + 34 * mo}`} stroke="#0a0302" strokeWidth={10 * mo} fill="none" />}
    {/* air mata mengalir dari sudut mata */}
    {tangis > 0 && [0, 1].map((i) => { const ty = ((t * (50 + i * 20) + i * 80) % 260); return <g key={`am${i}`} opacity={tangis}><path d={`M 200 -176 Q 196 ${-176 + ty * 0.5} 206 ${-176 + ty}`} stroke="#fff0d8" strokeWidth={4} strokeOpacity={0.5} fill="none" /><ellipse cx={206} cy={-176 + ty} rx={6} ry={9} fill="#fff4e0" opacity={0.75} /></g>; })}
    {keringat > 0 && [0, 1].map((i) => { const ty = ((t * (40 + i * 25) + i * 60) % 220); return <ellipse key={`k${i}`} cx={230 + i * 30} cy={-300 + ty} rx={5} ry={8} fill="#ffe8c8" opacity={0.55 * keringat * cl(1 - ty / 220)} />; })}
    {/* jambang / kerut leher */}
    {jenis !== 'jaka' && Array.from({ length: 30 }, (_, i) => <circle key={`j${i}`} cx={mix(60, 300, R(i, seed + 3))} cy={mix(150, 260, R(i, seed + 5)) - 40 * R(i, seed + 3)} r={2.2} fill={tepi} opacity={0.2 * K} />)}
    <path d={`M 100 ${300 + 12 * cl(sn(t * 0.9 + seed) * 3 - 2)} q 16 26 0 52`} stroke={tepi} strokeWidth={5} strokeOpacity={0.5 * K} fill="none" />
  </g>);
};
