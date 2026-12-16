import React from 'react';
import { sn, cs, cl, sm, mix, rad, R, uid, angin as anginT } from '../visual/alat';
import { Lengan, Tangan, selesaikanLg, GESTUR, type Lg, type Pose } from '../visual/gestur';
import { Api, Pendar } from '../visual/cahaya';
import { HITAM, halus } from './alam';

// TOKOH BARU untuk video "Sumur di Belakang Surau". Rangka disalin dari tokoh video Kedung lalu diubah di file baru ini;
// file lama tidak disentuh. Tokoh:
//  - Sekar: gadis belasan tahun, kerudung panjang berkibar, baju kurung, rok panjang, kitab di dekapan.
//  - Nenek: bungkuk, selendang tipis di atas sanggul uban, kebaya, jarik, teplok di tangan.
//  - Kakek: kurus, peci, sarung (warga pagi hari).
//  - Warga: peci atau caping, baju lusuh, celana komprang.
//  - Anak kecil, dan Ibu Sekar (kenangan: kerudung, jarik, membawa timba).
//  - Perempuan sumur: rambut panjang basah menutup wajah, baju panjang basah, jari panjang pucat.
//  - Tangan pucat menggenggam tali timba (close-up pembuka).
// Satuan: tinggi orang dewasa ±1000 pada s = 1, (x, y) = titik di antara kaki di tanah, menghadap kanan (dir -1 = kiri).

type Pt = [number, number];
export type Jenis = 'sekar' | 'nenek' | 'kakek' | 'warga' | 'anak' | 'ibu';
const PEREMPUAN = new Set<Jenis>(['sekar', 'nenek', 'ibu']);
const maju = (a: Pt, l: number, sudut: number): Pt => [a[0] + l * Math.sin(rad(sudut)), a[1] + l * Math.cos(rad(sudut))];

const PAHA = 250, BETIS = 236, ANGKLE = 24, AYUN = 20;
/** satu siklus langkah (dua tapak) dalam satuan tokoh */
export const SIKLUS = 2 * 2 * (PAHA + BETIS) * Math.sin(rad(AYUN));
const kaki = (u: number, henti: number) => {
  const x = ((u % 1) + 1) % 1, a = AYUN * (1 - henti);
  if (x < 0.5) { const v = x / 0.5; return { paha: a - 2 * a * v, lutut: 4 + 6 * Math.sin(Math.PI * v) * (1 - henti), tapak: 0, napak: true }; }
  const v = (x - 0.5) / 0.5; return { paha: -a + 2 * a * sm(v), lutut: (4 + 50 * Math.sin(Math.PI * v)) * (1 - henti) + 4 * henti, tapak: 16 * Math.sin(Math.PI * v) * (1 - henti), napak: false };
};

const BENTUK: Record<Jenis, { tf: number; lebar: number; perut: number; kepala: number; bawah: 'celana' | 'komprang' | 'sarung' | 'jarik'; lengan: 'panjang' | 'pendek'; kurus: number }> = {
  sekar: { tf: 0.84, lebar: 0.84, perut: 0, kepala: 1.05, bawah: 'jarik', lengan: 'panjang', kurus: 0.78 },
  nenek: { tf: 0.86, lebar: 0.86, perut: 0.1, kepala: 0.95, bawah: 'jarik', lengan: 'panjang', kurus: 0.72 },
  kakek: { tf: 0.95, lebar: 0.86, perut: 0.1, kepala: 0.98, bawah: 'sarung', lengan: 'panjang', kurus: 0.8 },
  warga: { tf: 1, lebar: 1.02, perut: 0.2, kepala: 1, bawah: 'komprang', lengan: 'panjang', kurus: 1 },
  anak: { tf: 0.6, lebar: 0.95, perut: 0.3, kepala: 1.35, bawah: 'celana', lengan: 'pendek', kurus: 0.9 },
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
  /** benda di tangan dekat (A): teplok menyala, kitab, timba, sapu lidi */
  bawa?: 'teplok' | 'kitab' | 'timba' | 'sapu' | null;
  caping?: boolean; gendong?: boolean;
  /** warna garis tipis di kitab */
  warnaBawa?: string;
  c?: string; seed?: number; gemetar?: number;
  /** mata tampak berkilat (shot sedang) */
  mata?: string | null;
  /** pendar obor (0 = tanpa pendar) */
  pendar?: number;
};

/** pose nenek mengangkat teplok setinggi dada di depan */
export const POSE_TEPLOK: Pose = { A: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.5, 0.3], ga: 175 }, B: { b: -4, s: 14, g: 4, h: 'santai' }, angguk: 6, miring: 0, condong: 0 };
/** Sekar mendekap kitab di dada */
export const POSE_KITAB: Pose = { A: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.3, 0.34], ga: 210 }, B: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.26, 0.38], ga: 215 }, angguk: 6, miring: 0, condong: 0 };

export const Orang: React.FC<OrangP> = ({ x, y, s = 1, t, dir = 1, jenis, jarak = 0, henti = 1, duduk = 0, kursi = 0, condong = 0, noleh = 0, angguk = 0, pose, bawa = null, caping = false, gendong = false, warnaBawa = '#e8e0cc', c = HITAM, seed = 0, gemetar = 0, mata = null, pendar = 1 }) => {
  const B0 = BENTUK[jenis], tf = B0.tf, pz = pose ?? GESTUR.diam, du = sm(cl(duduk));
  const fase = jarak / (SIKLUS * s * tf), kA = kaki(fase, henti), kB = kaki(fase + 0.5, henti);
  const tinggiK = (k: ReturnType<typeof kaki>) => PAHA * cs(rad(k.paha)) + BETIS * cs(rad(k.paha - k.lutut)) + ANGKLE;
  const hipBerdiri = -(Math.max(kA.napak ? tinggiK(kA) : 0, kB.napak ? tinggiK(kB) : 0) || tinggiK(kA));
  const hipDuduk = -(BETIS + ANGKLE + kursi);
  const hip: Pt = [mix(0, -PAHA * 0.92, du), mix(hipBerdiri, hipDuduk, du)];
  const cond = 5 + 3 * (1 - henti) + 1.2 * sn(t * 1.5 + seed) + condong + pz.condong + (jenis === 'nenek' ? 16 : jenis === 'kakek' ? 6 : 0) + du * 4;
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
  const badan: Pt[] = PEREMPUAN.has(jenis)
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
  const ang = pz.angguk + angguk + 1.5 * sn(t * 0.8 + seed) + napas * 0.5 + (jenis === 'nenek' ? 10 : jenis === 'kakek' ? 5 : 0);
  const kz = B0.kepala, kpX = leher[0] + 16, kpY = leher[1] - 74 * kz;
  const u = sm(cl(noleh)), f = mix(1, -0.3, u);
  const profil: Pt[] = PEREMPUAN.has(jenis) || jenis === 'anak'
    ? [[0, -76], [32, -70], [52, -48], [58, -20], [66, 2], [58, 10], [58, 22], [55, 30], [56, 40], [42, 56], [20, 66], [-8, 58], [-36, 42], [-56, 16], [-60, -18], [-50, -56], [-26, -74]]
    : [[0, -80], [34, -74], [56, -52], [60, -26], [76, 0], [62, 10], [62, 20], [57, 28], [60, 40], [48, 58], [24, 72], [-8, 62], [-38, 46], [-58, 18], [-62, -18], [-52, -58], [-28, -78]];
  // menoleh: sisi wajah berubah jadi bulatan belakang kepala (tidak mengempis)
  const belakang = (b: number) => 58 * Math.sqrt(cl(1 - ((b + 6) / 80) ** 2)) + 4;
  const kepalaD = halus(profil.map(([a, b]) => [a >= 0 ? mix(a, belakang(b), u) : a * mix(1, 1.03, u), b] as Pt));
  const aw = anginT(t, seed + 3);
  const kain2 = (n: number, pj: number, x0: number) => Array.from({ length: n }, (_, i) => { const sw = 8 * sn(t * 1.3 + i * 0.6 + seed) + 12 * aw * (0.4 + i / n); return <path key={i} d={`M ${x0 - i * 4} ${-30 + i * 10} Q ${x0 - 30 - i * 6} ${pj * 0.5} ${x0 - 40 - i * 4 + sw} ${pj + i * 8}`} stroke={c} strokeWidth={10} fill="none" strokeLinecap="round" />; });
  const rambut = () => {
    // Sekar dan ibu: kerudung menutup kepala, jatuh ke bahu dan punggung, ujungnya berkibar pelan
    if (jenis === 'sekar' || jenis === 'ibu') { const pj = jenis === 'sekar' ? 300 : 260, sw = 10 * sn(t * 1.1 + seed) + 16 * aw; return <g>
      <path d={halus([[64, 10], [56, -60], [26, -94], [-20, -100], [-64, -76], [-80, -20], [-92, 80], [-110 + sw * 0.4, pj * 0.7], [-60 + sw, pj], [10 + sw * 0.6, pj * 0.92], [40, pj * 0.5], [56, 120], [48, 70], [36, 40]])} fill={c} />
      {/* tepi kain di dahi dan pipi, lalu menjuntai menutup dada */}
      <path d="M 58 -40 Q 70 -10 62 30 L 70 34 Q 80 -14 64 -54 Z" fill={c} />
      <path d={halus([[60, 30], [76, 90], [86 + sw * 0.2, 190], [60 + sw * 0.3, jenis === 'sekar' ? 270 : 230], [-20, 250], [-40, 120], [0, 60]])} fill={c} />
      {kain2(3, pj, -84)}
    </g>; }
    // nenek: selendang tipis di atas sanggul uban, beberapa helai lepas
    if (jenis === 'nenek') return <g>
      <ellipse cx={-74} cy={-30} rx={36} ry={30} fill={c} />
      <path d={halus([[60, -36], [40, -84], [-10, -102], [-70, -78], [-100, -30], [-116, 60], [-130 + 10 * aw, 200], [-80 + 14 * aw, 230], [-60, 90], [-40, -20], [10, -50]])} fill={c} />
      {kain2(2, 210, -112)}
      {[0, 1, 2].map((i) => <path key={i} d={`M ${44 + i * 4} ${-60 + i * 10} q ${16 + 6 * sn(t * 1.4 + i)} 20 ${8 + 4 * aw} ${46 + i * 10}`} stroke={c} strokeWidth={3} fill="none" />)}
    </g>;
    // kakek: peci beludru, rambut pendek di tengkuk
    if (jenis === 'kakek') return <g>
      <path d="M -62 -40 L -58 -108 Q 0 -120 52 -102 L 52 -46 Q -4 -56 -62 -40 Z" fill={c} />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-60 + i} ${-30 + i * 9} l -10 6`} stroke={c} strokeWidth={6} />)}
    </g>;
    // warga: peci atau caping
    if (jenis === 'warga') return caping ? <path d={`M -150 -34 L 6 -130 L 150 -34 Q 0 -44 -150 -34 Z`} fill={c} transform={`rotate(${-4 + 2 * sn(t * 0.9 + seed)})`} /> : <path d="M -66 -36 L -62 -100 Q 0 -112 56 -96 L 56 -44 Q -4 -54 -66 -36 Z" fill={c} />;
    // anak: rambut pendek jabrik
    return <g>{Array.from({ length: 12 }, (_, i) => { const a = -170 + i * 14; return <path key={i} d={`M ${Math.cos(rad(a)) * 56} ${Math.sin(rad(a)) * 70 - 8} l ${Math.cos(rad(a)) * 14} ${Math.sin(rad(a)) * 16}`} stroke={c} strokeWidth={8} strokeLinecap="round" />; })}</g>;
  };
  const kumis = jenis === 'kakek' && u < 0.5 ? <path d={`M ${50 * f} 18 q ${18 * f} 2 ${26 * f} 16 q ${-14 * f} -2 ${-28 * f} -6 Z`} fill={c} /> : null;
  // teplok di tangan dekat: digantung dari pegangan kawat, api berkedip, pendar menerangi sekitar
  let teplokG: React.ReactNode = null, teplokPendar: React.ReactNode = null, bawaA: React.ReactNode = null;
  if (bawa === 'teplok') {
    const ay2 = 3 * sn(t * 1.6 + seed);
    bawaA = <g transform={`rotate(${a3A + ay2}) translate(0 40)`}>
      <path d="M -22 -40 Q 0 -70 22 -40" stroke={c} strokeWidth={4} fill="none" />
      <path d="M -14 -36 C -14 -24 -24 -16 -24 -2 C -24 8 -16 12 -16 16 L 16 16 C 16 12 24 8 24 -2 C 24 -16 14 -24 14 -36 Z" fill="#ffb060" opacity={0.25} stroke="#fff0d0" strokeOpacity={0.4} strokeWidth={1.5} />
      <Api x={0} y={8} h={22} t={t} seed={seed + 7} angin={0.2 * aw} />
      <path d="M -26 16 L 26 16 L 22 44 Q 0 52 -22 44 Z" fill={c} />
      <path d="M -24 22 L -20 42" stroke="#ffc27a" strokeWidth={3} opacity={0.6} />
    </g>;
    if (pendar > 0) { const tp = maju(genggamA, 30, a3A); teplokPendar = <Pendar x={tp[0]} y={tp[1] + 30} r={680 * pendar} c="#ffa24c" t={t} seed={seed} />; }
  }
  if (bawa === 'kitab') bawaA = <g transform={`rotate(${a3A}) translate(0 20) rotate(-70)`}><rect x={-40} y={-56} width={80} height={112} rx={6} fill={c} /><path d="M -34 -50 L -34 50" stroke={warnaBawa} strokeOpacity={0.35} strokeWidth={3} /><rect x={-30} y={-20} width={60} height={30} fill="none" stroke={warnaBawa} strokeOpacity={0.3} strokeWidth={2} /></g>;
  if (bawa === 'timba') bawaA = <g transform={`rotate(${a3A + 2 * sn(t * 1.4 + seed)}) translate(0 24)`}><path d="M -40 30 Q 0 -10 40 30" stroke={c} strokeWidth={4} fill="none" /><path d="M -44 30 L 44 30 L 36 110 L -36 110 Z" fill={c} /><path d="M -42 54 L 42 54 M -38 88 L 38 88" stroke="#3a2a1a" strokeWidth={4} /></g>;
  if (bawa === 'sapu') bawaA = <g transform={`rotate(${a3A}) translate(0 10)`}><path d="M 0 -200 L 0 260" stroke={c} strokeWidth={8} />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M 0 240 l ${-50 + i * 7 + 6 * sn(t + i)} 140`} stroke={c} strokeWidth={3} />)}</g>;
  // ibu menggendong anak dengan selendang
  const gendongG = gendong ? (() => { const p = tb([70, -210]); return <g><ellipse cx={p[0] + 30} cy={p[1] + 20} rx={70} ry={92} fill={c} /><circle cx={p[0] + 60} cy={p[1] - 80} r={44} fill={c} /><path d={`M ${tb([-40, -310])[0]} ${tb([-40, -310])[1]} Q ${p[0] + 80} ${p[1] - 20} ${p[0] + 40} ${p[1] + 110}`} stroke={c} strokeWidth={24} fill="none" /></g>; })() : null;
  return (<g transform={`translate(${x} ${y}) scale(${s * dir * tf} ${s * tf})`}>
    {teplokPendar}
    <Lengan x={bahuB[0]} y={bahuB[1]} lg={lgB} atas={atas} bawah={bawahL} ptangan={84} lebar={46 * B0.kurus} c={c} t={t} seed={seed + 3} lengan={B0.lengan} kurus={B0.kurus} />
    {kakiGb(KB, false)}
    {kakiGb(KA, true)}
    {kain()}
        <path d={halus(badan.map((p) => tb(p)))} fill={c} />
    {/* ujung baju berkibar di pinggang */}
    <path d={`M ${tb([-66 * L, 30])[0]} ${tb([-66 * L, 30])[1]} q ${-14 + 6 * sn(t * 2.4 + seed) - 8 * aw} 18 ${-26 + 8 * sn(t * 2.4 + seed) - 8 * aw} 22 L ${tb([-36, 40])[0]} ${tb([-36, 40])[1]} Z`} fill={c} />
    {jenis === 'kakek' && <path d={`M ${leher[0] - 10} ${leher[1] + 6} l 34 26 l -6 -34 Z`} fill={c} />}
    {PEREMPUAN.has(jenis) && <path d={`M ${tb([-60, 50])[0]} ${tb([-60, 50])[1]} Q ${tb([0, 90])[0]} ${tb([0, 90])[1] + 8 * sn(t * 2 + seed)} ${tb([74, 50])[0]} ${tb([74, 50])[1]} L ${tb([66, 0])[0]} ${tb([66, 0])[1]} L ${tb([-60, 0])[0]} ${tb([-60, 0])[1]} Z`} fill={c} />}
    {gendongG}
    {/* leher dan kepala */}
    <path d={`M ${leher[0] - 28} ${leher[1] + 20} L ${kpX - 20} ${kpY + 44 * kz} L ${kpX + 22} ${kpY + 54 * kz} L ${leher[0] + 28} ${leher[1] + 16} Z`} fill={c} />
    <g transform={`translate(${kpX} ${kpY}) rotate(${ang + 3}) scale(${kz})`}>
      <path d={kepalaD} fill={c} />
      {kumis}
      {rambut()}
      <ellipse cx={mix(-8, 52, u)} cy={-4} rx={mix(10, 7, u)} ry={16} fill={c} />
      {mata && u < 0.4 && <g opacity={1 - u * 2.5}><circle cx={40 * f} cy={-18} r={4.5} fill={mata} /><path d={`M ${28 * f} -32 q ${10 * f} -6 ${22 * f} 0`} stroke={mata} strokeWidth={2.5} fill="none" opacity={0.6} /></g>}
    </g>
    {teplokG}
    <Lengan x={bahuA[0]} y={bahuA[1]} lg={lgA} atas={atas} bawah={bawahL} ptangan={86} lebar={50 * B0.kurus} c={c} t={t} seed={seed + 1} lengan={B0.lengan} kurus={B0.kurus} bawa={bawaA} />
  </g>);
};


/** Perempuan sumur berdiri (tampak depan sedikit miring): rambut panjang basah menutup wajah, baju panjang basah menempel sampai
 *  mata kaki, air menetes. (x, y) = kaki, tinggi ±1000 pada s = 1. angkat 0..1 = kedua lengan terangkat menggapai.
 *  condong = badan merunduk ke depan (derajat), untuk jarak dekat pakai WajahSumur. */
export const PerempuanSumur: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; seed?: number; miring?: number; tetes?: boolean; angkat?: number; kilap?: string; condong?: number; dir?: 1 | -1 }> = ({ x, y, s = 1, t, c = HITAM, seed = 0, miring = 6, tetes = true, angkat = 0, kilap = '#5a6a62', condong = 0, dir = 1 }) => {
  const g = 4 * sn(t * 0.7 + seed), a = anginT(t, seed) * 0.3, mr = miring + 1.2 * sn(t * 0.5 + seed);
  // gumpalan rambut depan: tiap gumpalan meruncing, panjang berbeda, ujung bergoyang pelan
  const gumpal = Array.from({ length: 9 }, (_, i) => {
    const u = i / 8, x0 = mix(-46, 46, u), y0 = -58 - 66 * Math.sqrt(Math.max(0, 1 - (x0 / 52) ** 2)) + 6, xb = mix(-74, 74, u) * (0.88 + 0.2 * R(i, seed + 3)), pj = 330 + 150 * R(i, seed + 7) + 70 * Math.sin(u * Math.PI);
    const sw = (a * 8 + 4 * sn(t * 0.8 + i * 0.9)) * (0.4 + u * 0.6), lb = 13 + 8 * R(i, seed + 5);
    return { x0, y0, xb, pj, sw, lb };
  });
  return (<g transform={`translate(${x} ${y}) scale(${s * dir} ${s}) rotate(${condong} 0 -500)`} fill={c}>
    {/* baju panjang basah menempel di kaki sampai mata kaki, ujung bawah sobek */}
    <path d={halus([[-66, -500], [64, -500], [72, -260], [80 + a * 4, -24], [60, 4], [-54, 4], [-76 + a * 3, -26], [-74, -280]])} />
    <path d="M -10 -480 Q 0 -260 -6 -10 M 30 -470 Q 40 -250 34 -14" stroke={kilap} strokeOpacity={0.35} strokeWidth={4} fill="none" />
    <path d="M -46 0 l -26 6 l 30 4 Z M 40 0 l 30 6 l -32 4 Z M -60 -20 l -10 30 l 16 -10 Z M 20 -10 l 6 28 l 10 -24 Z" />
    {tetes && [0, 1, 2, 3].map((i) => { const ty = ((t * 140 + i * 47 + seed * 13) % 160); return <ellipse key={i} cx={-50 + i * 33} cy={6 + ty} rx={3.5} ry={7} opacity={cl(1 - ty / 160)} />; })}
    {/* badan baju panjang basah: bahu turun, pinggang ramping */}
    <path d={halus([[-74, -470], [-20, -440], [76, -478], [70, -560], [62, -640], [92, -740], [104, -776], [40, -808], [-40, -808], [-104, -776], [-94, -740], [-64, -640], [-70, -560]])} />
    <path d="M -64 -640 Q 0 -620 62 -640" stroke={kilap} strokeOpacity={0.3} strokeWidth={4} fill="none" />
    {/* leher */}
    <path d="M -20 -800 L -16 -846 L 18 -846 L 22 -800 Z" />
    {/* lengan lurus tergantung terpisah dari pinggang, jari panjang kurus */}
    {[-1, 1].map((d) => <g key={d}><path d={halus([[d * 96, -780], [d * 112, -700], [d * 104 + g * 0.3, -520 - angkat * 200], [d * 86 + g * 0.3, -506 - angkat * 200], [d * 86, -690], [d * 80, -760]])} />
      <g transform={`translate(${d * 96 + g * 0.3} ${-512 - angkat * 200}) rotate(${d * -6})`}><Tangan h="santai" p={110} c={c} t={t} seed={seed + d} kurus={0.6} /></g></g>)}
    {/* kepala miring, rambut basah menjuntai berat menutup wajah, gumpalan meruncing */}
    <g transform={`translate(0 -846) rotate(${mr})`}>
      {/* rambut belakang di balik bahu */}
      <path d={halus([[-48, -40], [48, -40], [62, 120], [56, 240], [-56, 240], [-62, 120]])} />
      <ellipse cx={0} cy={-58} rx={52} ry={66} />
      {gumpal.map((k, i) => <g key={i}>
        <path d={`M ${k.x0 - k.lb * 0.6} ${k.y0} C ${k.x0 * 1.35 - k.lb} ${k.y0 + 90} ${k.xb - k.lb * 0.7} 120 ${k.xb * 0.85 + k.sw} ${k.pj} C ${k.xb + k.lb * 0.6} 120 ${k.x0 * 1.35 + k.lb} ${k.y0 + 90} ${k.x0 + k.lb * 0.6} ${k.y0} Z`} />
        <path d={`M ${k.x0} ${k.y0 + 4} C ${k.x0 * 1.35} ${k.y0 + 90} ${k.xb} 120 ${k.xb * 0.85 + k.sw} ${k.pj - 20}`} stroke={kilap} strokeOpacity={0.4} strokeWidth={2.2} fill="none" />
      </g>)}
      {/* helai lepas di tepi */}
      {[-1, 1].map((d) => [0, 1, 2].map((j) => <path key={`${d}${j}`} d={`M ${d * (36 + 6 * j)} -96 C ${d * (70 + 8 * j)} 0 ${d * (86 + 6 * j) + g} 180 ${d * (80 + 12 * j) + g * 1.5} ${300 + 40 * j}`} stroke={c} strokeWidth={3} fill="none" />))}
      {tetes && gumpal.filter((_, i) => i % 2 === 0).map((k, i) => { const ty = ((t * 120 + i * 61) % 180); return <ellipse key={`t${i}`} cx={k.xb * 0.85 + k.sw} cy={k.pj + 10 + ty} rx={3} ry={6.5} opacity={cl(1 - ty / 180)} />; })}
    </g>
  </g>);
};


/**
 * Tangan pucat menggenggam tali timba (close-up pembuka, dan tangan dari sumur). Digambar detail, bukan siluet:
 * kulit pucat kehijauan, buku jari keriput, urat kebiruan, kuku panjang kotor, lengan baju basah, air menetes.
 * Tali ijuk tegak melintasi layar di x. (x, y) = titik genggam, s = 1: tangan ±700 px. tarik = geser naik tangan dan tali (px),
 * lampu = sisi cahaya hangat (-1 kiri, 1 kanan), jari 0..1 = seberapa erat menggenggam (0 terbuka, 1 erat).
 */
export const TanganPucat: React.FC<{ x: number; y: number; s?: number; t: number; tarik?: number; lampu?: -1 | 1; jari?: number; seed?: number; terang?: number; tali?: boolean; dari?: 'bawah' | 'atas' }> = ({ x, y, s = 1, t, tarik = 0, lampu = -1, jari = 1, seed = 0, terang = 1, tali = true, dari = 'bawah' }) => {
  const id = uid('tp'), K = cl(terang), gm = cl(jari), gem = 1.4 * sn(t * 19 + seed) * gm;
  const kulit = '#c6c6b6', kulitT = '#6a6c62', sorot = '#ffe0b4', urat = '#3e5466', kuku = '#3a2c1c';
  const putar = dari === 'atas' ? 180 : 0;
  // jari: empat ruas bertumpuk melintang di depan tali, buku jari di kiri, ujung melengkung turun di kanan
  const jariD = (i: number) => { const y0 = -126 + i * 62 + gem, pj = mix(240, 176, gm) - i * 8, lek = mix(10, 40, gm);
    return { buku: [-78, y0] as Pt, ujung: [-78 + pj, y0 + lek] as Pt, y0, pj, lek }; };
  return (<g transform={`translate(${x} ${y - tarik}) scale(${s * -lampu} ${s}) rotate(${putar})`}>
    <defs>
      <linearGradient id={id} x1="-280" y1="-220" x2="120" y2="300" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#e4dcc8" /><stop offset="0.3" stopColor={kulit} /><stop offset="0.7" stopColor={kulitT} /><stop offset="1" stopColor="#1a1e1a" /></linearGradient>
      <linearGradient id={id + 't'} x1="-40" y1="0" x2="40" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#6a4a2a" /><stop offset="0.35" stopColor="#4a3018" /><stop offset="1" stopColor="#140a04" /></linearGradient>
      <filter id={id + 'b'} x="-900" y="-1400" width="1800" height="2800" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation={12} /></filter>
      <filter id={id + 'n'} x="-900" y="-1400" width="1800" height="2800" filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves={2} seed={seed + 3} /><feColorMatrix type="matrix" values="0 0 0 0 0.1  0 0 0 0 0.12  0 0 0 0 0.1  0 0 0 2.2 -1.2" /><feComposite in2="SourceGraphic" operator="in" /></filter>
    </defs>
    {/* tali ijuk: anyaman serat berpilin, ikut tertarik */}
    {tali && <g>
      <rect x={-34} y={-1500} width={68} height={3000} fill={`url(#${id}t)`} />
      {Array.from({ length: 70 }, (_, i) => { const yy = -1500 + i * 44 + (tarik % 44); return <path key={i} d={`M -34 ${yy} Q 0 ${yy + 10} 34 ${yy + 30}`} stroke="#0a0602" strokeWidth={4} fill="none" opacity={0.7} />; })}
      {Array.from({ length: 70 }, (_, i) => { const yy = -1500 + i * 44 + (tarik % 44); return <path key={`s${i}`} d={`M -30 ${yy + 6} Q -10 ${yy + 12} 6 ${yy + 22}`} stroke={sorot} strokeWidth={2} fill="none" opacity={0.35 * K} />; })}
      {Array.from({ length: 40 }, (_, i) => { const yy = -1500 + R(i, seed + 2) * 3000 + (tarik % 300); const sx = R(i, seed + 5) < 0.5 ? -34 : 34; return <path key={`f${i}`} d={`M ${sx} ${yy} l ${sx > 0 ? 12 : -12} ${6 + 8 * R(i, seed)}`} stroke="#2a1a0a" strokeWidth={1.5} />; })}
      {/* tetes air jatuh menyusuri tali */}
      {[0, 1, 2].map((i) => { const u = ((t * 0.9 + i / 3) % 1); return <ellipse key={`tt${i}`} cx={-4 + i * 6} cy={-900 + 1900 * u} rx={5} ry={9} fill="#e0ece4" opacity={0.6 * K} />; })}
    </g>}
    {/* lengan baju basah dari kiri bawah */}
    <path d={`M -820 1100 L -470 400 Q -380 250 -282 180 L -186 280 Q -280 400 -360 580 L -560 1100 Z`} fill="#141816" />
    {[0, 1, 2].map((i) => <path key={`lb${i}`} d={`M ${-780 + i * 80} 1100 Q ${-560 + i * 60} 600 ${-360 + i * 40} ${250 + i * 30}`} stroke="#2e3632" strokeWidth={5} fill="none" opacity={0.7} />)}
    <path d="M -900 1100 L -520 380 Q -420 220 -300 160" stroke={sorot} strokeWidth={4} fill="none" opacity={0.3 * K} />
    {[0, 1].map((i) => { const u = ((t * 1.2 + i * 0.5) % 1); return <ellipse key={`tl${i}`} cx={-430 + i * 70} cy={420 + 600 * u * u} rx={5} ry={10} fill="#d8e4dc" opacity={0.6 * (1 - u)} />; })}
    {/* pergelangan dan punggung tangan */}
    <path d={halus([[-290, 190], [-250, 60], [-196, -110], [-110, -170], [-66, -140], [-60, 110], [-80, 170], [-170, 260], [-230, 300]])} fill={`url(#${id})`} />
    <path d={halus([[-290, 190], [-250, 60], [-196, -110], [-110, -170], [-66, -140], [-60, 110], [-80, 170], [-170, 260], [-230, 300]])} fill={kulit} filter={`url(#${id}n)`} opacity={0.5} />
    {/* urat dan tulang tendon */}
    {[0, 1, 2, 3].map((i) => <path key={`td${i}`} d={`M ${-250 + i * 18} ${200 - i * 30} Q ${-160 + i * 10} ${40 - i * 40} ${-90} ${-130 + i * 68}`} stroke={kulitT} strokeWidth={8} fill="none" opacity={0.55} />)}
    {[0, 1, 2].map((i) => <path key={`ur${i}`} d={`M ${-270 + i * 30} ${230 - i * 20} q ${40 + 10 * i} -80 ${70 - 10 * i} -150 t ${50} -110`} stroke={urat} strokeWidth={4} fill="none" opacity={0.6} />)}
    {/* kepalan: punggung tangan dan empat jari menyatu, membungkus tali; ujung jari menonjol di kanan tali */}
    {(() => { const tip = (i: number) => { const J = jariD(i); return J.ujung; };
      const pts: Pt[] = [[-230, 300], [-290, 190], [-250, 60], [-200, -100], [-120, -176], [-40, -182 + gem], [30, -174 + gem]];
      [0, 1, 2, 3].forEach((i) => { const [ux, uy] = tip(i); pts.push([ux + 10, uy - 18], [ux + 18, uy + 6], [ux + 2, uy + 22]); });
      pts.push([30, 150], [-60, 196], [-150, 262]);
      const d = halus(pts);
      return <g>
        <path d={d} fill={`url(#${id})`} stroke="#0c0e0c" strokeWidth={3} />
        <path d={d} fill={kulit} filter={`url(#${id}n)`} opacity={0.45} />
        {/* sorot hangat di tepi atas kepalan */}
        <path d={`M -250 60 L -200 -100 Q -150 -170 -40 -182 Q 10 -180 30 -174`} stroke={sorot} strokeWidth={4} fill="none" opacity={0.5 * K} />
        {/* bayang bawah kepalan */}
        <path d="M -200 220 Q -60 200 40 120 L 60 180 Q -60 260 -210 300 Z" fill="#050605" opacity={0.5} filter={`url(#${id}b)`} />
        {/* bayang di balik buku jari */}
        <path d="M -110 -160 L -70 -150 L -66 130 L -110 150 Z" fill="#0a0c0a" opacity={0.3} filter={`url(#${id}b)`} />
        {[0, 1, 2, 3].map((i) => { const J = jariD(i), [ux, uy] = J.ujung, y0 = J.y0;
          return <g key={`j${i}`}>
            {/* sela antar jari */}
            {i > 0 && <path d={`M -86 ${y0 - 34} Q ${-10} ${y0 - 30} ${ux + 4} ${uy - 26}`} stroke="#141812" strokeWidth={4} fill="none" opacity={0.8} />}
            {/* buku jari menonjol dan keriput */}
            {[0, 1, 2].map((k) => <path key={k} d={`M ${-58 + k * 8} ${y0 - 20} q -5 18 2 36`} stroke="#2a3028" strokeWidth={2.2} fill="none" opacity={0.7} />)}
            {[0, 1].map((k) => <path key={`r${k}`} d={`M ${ux - 46 + k * 8} ${uy - 20} q -4 16 2 30`} stroke="#2a3028" strokeWidth={2} fill="none" opacity={0.6} />)}
            {/* kuku panjang kotor melengkung turun */}
            <path d={`M ${ux + 4} ${uy - 6} Q ${ux + 34} ${uy + 6} ${ux + 22} ${uy + 44 + 10 * (1 - gm)} Q ${ux + 10} ${uy + 24} ${ux - 2} ${uy + 18} Z`} fill={kuku} stroke="#120a04" strokeWidth={2} />
            <path d={`M ${ux + 8} ${uy} Q ${ux + 26} ${uy + 10} ${ux + 20} ${uy + 32}`} stroke="#c8b890" strokeWidth={1.5} fill="none" opacity={0.5 * K} />
          </g>; })}
      </g>; })()}
    {/* ibu jari dari bawah menekan tali */}
    <path d="M -120 170 C -60 200 20 196 52 176 Q 66 170 60 150 C 30 150 -30 150 -90 120 Z" fill={`url(#${id})`} stroke="#0c0e0c" strokeWidth={3} />
    <path d="M 46 176 Q 78 172 74 150 Q 64 154 50 152 Z" fill={kuku} />
    {/* air menetes dari buku jari */}
    {[0, 1, 2].map((i) => { const per = 0.9 + 0.4 * i, u = ((t + i * 0.37) % per) / per; return <ellipse key={`tb${i}`} cx={40 + i * 14} cy={-130 + i * 70 + 26 + 300 * u * u} rx={4} ry={8} fill="#e4eee8" opacity={0.7 * K * (1 - u)} />; })}
    {/* kilap basah titik-titik */}
    {Array.from({ length: 22 }, (_, i) => <ellipse key={`k${i}`} cx={mix(-260, 120, R(i, seed + 9))} cy={mix(-180, 260, R(i, seed + 10))} rx={2 + 3 * R(i, seed + 11)} ry={1.5 + 2 * R(i, seed + 12)} fill="#f4faf4" opacity={0.5 * K * R(i, seed + 13)} />)}
  </g>);
};

/** Profil close-up (bahu dan kepala menghadap kanan) dengan tepi cahaya hangat. (x, y) = pangkal hidung.
 *  jenis sekar (kerudung, muda) / nenek (selendang, keriput, uban) / kakek (peci, kumis). lebar wajah ±600 px pada s = 1. */
export const ProfilDekat: React.FC<{ x: number; y: number; s?: number; t: number; jenis: 'sekar' | 'nenek' | 'kakek'; c?: string; tepi?: string; seed?: number;
  /** 0..1 mata terbelalak */ belalak?: number; /** -1 melirik ke belakang .. 1 ke depan */ lirik?: number; /** 0..1 mulut membuka */ mulut?: number;
  /** 0..1 air mata */ tangis?: number; /** derajat menunduk */ tunduk?: number; /** 0..1 tepi cahaya */ terang?: number; keringat?: number; dir?: 1 | -1; napasTahan?: number; /** 0..1 mata terpejam rapat */ pejam?: number }> =
  ({ x, y, s = 1, t, jenis, c = HITAM, tepi = '#ffc27a', seed = 0, belalak = 0, lirik = 0.6, mulut = 0, tangis = 0, tunduk = 0, terang = 1, keringat = 0, dir = 1, napasTahan = 0, pejam = 0 }) => {
  const nap = 5 * sn(t * 1.7 + seed) * (1 - cl(napasTahan)) + 1.2 * sn(t * 23) * cl(napasTahan), kd = pejam > 0.5 || (((t + 1.1 + seed) % 4.4) < 0.12 && belalak < 0.5) ? 1 : 0, bl = cl(belalak), mo = cl(mulut);
  const tua = jenis === 'sekar' ? 0 : 1, pr = jenis === 'kakek' ? 0 : 1, aw = anginT(t, seed);
  const P: Pt[] = [[-60, -560], [120, -548], [240, -460], [292, -320], [296, -210], [324 - 14 * pr, -160], [400 - 40 * pr, -50], [378 - 30 * pr, -4], [330 - 14 * pr, 8], [336 + 6 * mo - 10 * pr, 56], [318 - 4 * mo - 8 * pr, 90 + 20 * mo], [326 - 10 * pr, 124 + 30 * mo], [304 - 14 * pr, 170 + 36 * mo], [262 - 10 * pr, 236 + 36 * mo], [196, 274 + 30 * mo], [120, 280 + 20 * mo], [60, 330], [40, 520], [-160, 560], [-200, 300], [-300, 120], [-380, -100], [-360, -350], [-240, -500]];
  const gar = halus(P.slice(3, 16), false), K = cl(terang);
  return (<g transform={`translate(${x} ${y + nap}) scale(${s * dir} ${s}) rotate(${tunduk})`}>
    <path d={halus([[-720, 980], [-620, 560], [-320, 470], [60, 440], [320, 520], [520, 640], [580, 980]])} fill={c} />
    <path d={halus(P)} fill={c} />
    {/* kerudung Sekar: menutup kepala, membingkai dahi dan pipi, jatuh menutup leher dan bahu, ujungnya berkibar */}
    {jenis !== 'kakek' && <g>
      <path d={halus([[250, -470], [180, -600], [-20, -660], [-260, -600], [-420, -400], [-470, -100], [-520 + 20 * aw, 300], [-620 + 30 * aw, 700], [-740 + 40 * aw, 1000], [560, 1000], [420, 600], [200, 470], [100, 360], [40, 160], [-10, -60], [40, -260], [140, -400], [230, -420]])} fill={c} />
      <path d="M 250 -470 Q 190 -440 140 -400 Q 40 -260 -10 -60 Q 40 160 100 360" stroke={tepi} strokeWidth={6} strokeOpacity={0.5 * K} fill="none" />
      <path d="M 250 -470 Q 180 -600 -20 -660 Q -260 -600 -420 -400" stroke={tepi} strokeWidth={8} strokeOpacity={0.55 * K} fill="none" />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${-300 + i * 90} ${-500 + i * 60} Q ${-380 + i * 70 + 20 * aw} ${200 + i * 60} ${-460 + i * 80 + 30 * aw} ${900}`} stroke="#000" strokeOpacity={0.35} strokeWidth={8} fill="none" />)}
      {jenis === 'nenek' && Array.from({ length: 5 }, (_, i) => <path key={`u${i}`} d={`M ${200 + i * 8} ${-440 + i * 10} q ${30 + 10 * sn(t * 1.3 + i)} 40 ${10} ${110 + i * 16}`} stroke="#d8d0c0" strokeWidth={2} fill="none" opacity={0.55 * K} />)}
    </g>}
    {jenis === 'kakek' && <g>
      <path d="M -360 -300 L -340 -680 Q 0 -740 300 -640 L 290 -430 Q -40 -480 -360 -300 Z" fill={c} />
      <path d="M -340 -680 Q 0 -740 300 -640" stroke={tepi} strokeOpacity={0.45 * K} strokeWidth={5} fill="none" />
      {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M ${-370 + i * 4} ${-280 + i * 18} l -30 10`} stroke="#8a7a6a" strokeOpacity={0.6} strokeWidth={4} />)}
      <path d={`M 300 58 Q 360 66 372 110 Q 330 96 290 104 Z`} fill={c} stroke={tepi} strokeOpacity={0.35 * K} strokeWidth={3} />
      <path d="M -130 -170 C -200 -200 -220 -60 -150 -20 C -120 -10 -100 -60 -110 -110 Z" fill={c} stroke={tepi} strokeOpacity={0.35 * K} strokeWidth={3} />
    </g>}
    {/* tepi cahaya di dahi, hidung, bibir, dagu */}
    <path d={gar} stroke={tepi} strokeWidth={10} strokeOpacity={0.85 * K} fill="none" strokeLinecap="round" />
    <path d={gar} stroke="#fff0d0" strokeWidth={3} strokeOpacity={0.6 * K} fill="none" />
    {/* alis, mata */}
    <path d={`M 150 ${-254 - 14 * bl} Q 210 ${-284 - 18 * bl + 14 * tua} 272 ${-246 - 10 * bl}`} stroke={tepi} strokeWidth={jenis === 'sekar' ? 5 : 7} strokeOpacity={0.6 * K} fill="none" />
    {!kd ? <g><path d={`M 188 -190 Q 232 ${-212 - 16 * bl} 270 -186 Q 236 ${-166 + 8 * bl} 190 -184 Z`} fill="#e8d4b8" opacity={0.85 * K + 0.1} />
      <circle cx={mix(196, 252, (lirik + 1) / 2)} cy={-189} r={mix(11, 8, bl)} fill={c} /><circle cx={mix(199, 255, (lirik + 1) / 2)} cy={-193} r={3} fill="#fff" /></g>
      : <g><path d="M 188 -188 Q 232 -178 270 -186" stroke={tepi} strokeWidth={4} fill="none" opacity={0.6 * K} />
        {pejam > 0.5 && [0, 1, 2].map((i) => <path key={`pj${i}`} d={`M ${200 + i * 26} ${-200 - i * 3} q 10 -10 20 -12`} stroke={tepi} strokeWidth={2.5} fill="none" opacity={0.45 * K} />)}</g>}
    {jenis === 'sekar' && [0, 1, 2, 3].map((i) => <path key={`bl${i}`} d={`M ${262 - i * 16} ${-196 + i} l ${8 - i} -12`} stroke={c} strokeWidth={3} />)}
    {[0, 1, 2].slice(0, 1 + 2 * tua).map((i) => <path key={i} d={`M ${180 - i * 4} ${-176 + i * 14} q -26 4 -40 ${12 + i * 6}`} stroke={tepi} strokeWidth={2.5} strokeOpacity={0.35 * K} fill="none" />)}
    {tua > 0 && [0, 1, 2].map((i) => <path key={`dh${i}`} d={`M ${170 + i * 10} ${-380 + i * 30} q 50 -10 100 6`} stroke={tepi} strokeWidth={2.5} strokeOpacity={0.3 * K} fill="none" />)}
    {tua > 0 && [0, 1, 2].map((i) => <path key={`pp${i}`} d={`M ${230 + i * 12} ${40 + i * 50} q -30 30 -20 70`} stroke={tepi} strokeWidth={2.5} strokeOpacity={0.3 * K} fill="none" />)}
    <path d="M 260 -40 Q 230 20 250 80" stroke={tepi} strokeWidth={3} strokeOpacity={0.3 * K} fill="none" />
    {mo > 0.05 && <path d={`M ${318 - 10 * pr} ${70 + 6 * mo} Q ${300 - 10 * pr} ${96 + 26 * mo} ${322 - 10 * pr} ${118 + 34 * mo}`} stroke="#0a0302" strokeWidth={10 * mo} fill="none" />}
    {tangis > 0 && [0, 1].map((i) => { const ty = ((t * (50 + i * 20) + i * 80) % 260); return <g key={`am${i}`} opacity={tangis}><path d={`M 200 -176 Q 196 ${-176 + ty * 0.5} 206 ${-176 + ty}`} stroke="#fff0d8" strokeWidth={4} strokeOpacity={0.5} fill="none" /><ellipse cx={206} cy={-176 + ty} rx={6} ry={9} fill="#fff4e0" opacity={0.75} /></g>; })}
    {keringat > 0 && [0, 1, 2].map((i) => { const ty = ((t * (30 + i * 18) + i * 60) % 220); return <ellipse key={`k${i}`} cx={200 + i * 30} cy={-330 + ty + i * 20} rx={5} ry={8} fill="#ffe8c8" opacity={0.6 * keringat * cl(1 - ty / 220)} />; })}
  </g>);
};
