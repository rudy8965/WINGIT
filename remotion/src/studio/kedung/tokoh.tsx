import React from 'react';
import { sn, cs, cl, sm, mix, rad, R, angin as anginT } from '../visual/alat';
import { Lengan, Tangan, selesaikanLg, GESTUR, type Lg, type Pose } from '../visual/gestur';
import { Api, Pendar } from '../visual/cahaya';
import { HITAM, halus } from './alam';

// TOKOH BARU untuk video "Kedung: Mayat yang Selalu Kembali". Semua digambar baru di file ini.
//  - Jaka: pemuda kurus, rambut agak gondrong sampai tengkuk, kaos, celana selutut, kaki telanjang, joran bambu.
//  - Udin: gempal berperut, kupluk rajut, kaos, celana komprang, kepis bambu di pinggang.
//  - Ayah (Pak Darsa): kurus agak bungkuk, peci, kumis, kemeja, sarung sampai mata kaki.
//  - Warga: caping atau kupluk, baju lusuh, celana komprang, obor bambu.
//  - Anak (Jaka kecil) dan Ibu (kebaya, jarik, rambut disanggul) untuk adegan kenangan.
//  - Perempuan basah: rambut panjang basah menutup wajah, kebaya basah menempel, jarik menetes.
// Satuan: tinggi orang dewasa ±1000 pada s = 1, (x, y) = titik di antara kaki di tanah, menghadap kanan (dir -1 = kiri).

type Pt = [number, number];
export type Jenis = 'jaka' | 'udin' | 'ayah' | 'warga' | 'anak' | 'ibu';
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
  jaka: { tf: 1, lebar: 0.92, perut: 0, kepala: 1, bawah: 'celana', lengan: 'pendek', kurus: 0.9 },
  udin: { tf: 0.95, lebar: 1.28, perut: 1, kepala: 1.06, bawah: 'komprang', lengan: 'pendek', kurus: 1.15 },
  ayah: { tf: 0.97, lebar: 0.88, perut: 0.15, kepala: 0.98, bawah: 'sarung', lengan: 'panjang', kurus: 0.85 },
  warga: { tf: 1, lebar: 1.02, perut: 0.2, kepala: 1, bawah: 'komprang', lengan: 'panjang', kurus: 1 },
  anak: { tf: 0.58, lebar: 0.95, perut: 0.3, kepala: 1.35, bawah: 'celana', lengan: 'pendek', kurus: 0.9 },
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
  bawa?: 'joran' | 'obor' | 'gelas' | 'gelang' | null;
  /** joran: sudut mutlak (0 bawah, 90 depan, 180 atas), lentur 0..1, tali ke titik layar */
  joran?: { sudut: number; lentur?: number; tali?: Pt | null; panjang?: number };
  /** kepis di pinggang (Udin), caping (warga) */
  kepis?: boolean; caping?: boolean; gendong?: boolean;
  c?: string; seed?: number; gemetar?: number;
  /** mata tampak berkilat (shot sedang) */
  mata?: string | null;
  /** pendar obor (0 = tanpa pendar) */
  pendar?: number;
};

/** posisi api obor di layar untuk tokoh yang memegang obor dengan pose bawaan obor (dipakai untuk sumber cahaya adegan) */
export const titikObor = (x: number, y: number, s: number, dir: 1 | -1 = 1): Pt => [x + dir * 250 * s, y - 1080 * s];

/** pose bawaan memegang obor tinggi di depan */
export const POSE_OBOR: Pose = { A: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.46, 0.06], ga: 160 }, B: { b: -6, s: 12, g: 4, h: 'santai' }, angguk: 4, miring: 0, condong: 2 };
/** memegang joran dengan dua tangan di depan perut */
export const POSE_JORAN: Pose = { A: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.42, 0.5], ga: 150 }, B: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.3, 0.62], ga: 150 }, angguk: 6, miring: 0, condong: 4 };

export const Orang: React.FC<OrangP> = ({ x, y, s = 1, t, dir = 1, jenis, jarak = 0, henti = 1, duduk = 0, kursi = 0, condong = 0, noleh = 0, angguk = 0, pose, bawa = null, joran, kepis = false, caping = false, gendong = false, c = HITAM, seed = 0, gemetar = 0, mata = null, pendar = 1 }) => {
  const B0 = BENTUK[jenis], tf = B0.tf, pz = pose ?? GESTUR.diam, du = sm(cl(duduk));
  const fase = jarak / (SIKLUS * s * tf), kA = kaki(fase, henti), kB = kaki(fase + 0.5, henti);
  const tinggiK = (k: ReturnType<typeof kaki>) => PAHA * cs(rad(k.paha)) + BETIS * cs(rad(k.paha - k.lutut)) + ANGKLE;
  const hipBerdiri = -(Math.max(kA.napak ? tinggiK(kA) : 0, kB.napak ? tinggiK(kB) : 0) || tinggiK(kA));
  const hipDuduk = -(BETIS + ANGKLE + kursi);
  const hip: Pt = [mix(0, -PAHA * 0.92, du), mix(hipBerdiri, hipDuduk, du)];
  const cond = 5 + 3 * (1 - henti) + 1.2 * sn(t * 1.5 + seed) + condong + pz.condong + (jenis === 'ayah' ? 5 : 0) + du * 4;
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
  const ang = pz.angguk + angguk + 1.5 * sn(t * 0.8 + seed) + napas * 0.5 + (jenis === 'ayah' ? 4 : 0);
  const kz = B0.kepala, kpX = leher[0] + 16, kpY = leher[1] - 74 * kz;
  const u = sm(cl(noleh)), f = mix(1, -0.3, u);
  const profil: Pt[] = jenis === 'ibu' || jenis === 'anak'
    ? [[0, -76], [32, -70], [52, -48], [58, -20], [66, 2], [58, 10], [58, 22], [55, 30], [56, 40], [42, 56], [20, 66], [-8, 58], [-36, 42], [-56, 16], [-60, -18], [-50, -56], [-26, -74]]
    : [[0, -80], [34, -74], [56, -52], [60, -26], [76, 0], [62, 10], [62, 20], [57, 28], [60, 40], [48, 58], [24, 72], [-8, 62], [-38, 46], [-58, 18], [-62, -18], [-52, -58], [-28, -78]];
  // menoleh: sisi wajah berubah jadi bulatan belakang kepala (tidak mengempis)
  const belakang = (b: number) => 58 * Math.sqrt(cl(1 - ((b + 6) / 80) ** 2)) + 4;
  const kepalaD = halus(profil.map(([a, b]) => [a >= 0 ? mix(a, belakang(b), u) : a * mix(1, 1.03, u), b] as Pt));
  const aw = anginT(t, seed + 3);
  const rambut = () => {
    if (jenis === 'jaka') return <g>
      <path d={halus([[-66, -10], [-62, -60], [-30, -90], [20, -90], [52, -66], [40, -56], [6, -66], [-30, -50], [-50, -6]])} fill={c} />
      {Array.from({ length: 11 }, (_, i) => { const a0: Pt = [-62 + i * 2, -40 + i * 8], pj = 50 + 30 * R(i, seed + 5), sw = 10 * sn(t * 1.6 + i * 0.7) + 14 * aw; return <path key={i} d={`M ${a0[0]} ${a0[1]} Q ${a0[0] - 18} ${a0[1] + pj * 0.6} ${a0[0] - 14 + sw} ${a0[1] + pj}`} stroke={c} strokeWidth={9 - i * 0.3} strokeLinecap="round" fill="none" />; })}
      {Array.from({ length: 6 }, (_, i) => <path key={`p${i}`} d={`M ${-20 + i * 12} -82 q ${10 + 4 * sn(t * 2 + i)} -8 ${18} ${4}`} stroke={c} strokeWidth={6} fill="none" strokeLinecap="round" />)}
      <path d={`M 40 -64 q ${14 + 3 * sn(t * 1.8)} 18 8 40`} stroke={c} strokeWidth={8} fill="none" strokeLinecap="round" />
    </g>;
    if (jenis === 'udin') return <g>
      <path d="M -70 -16 C -76 -80 -40 -112 4 -112 C 50 -112 74 -80 66 -36 L 60 -30 C 20 -44 -30 -40 -70 -16 Z" fill={c} />
      <path d="M -72 -12 C -30 -38 24 -44 64 -32" stroke={c} strokeWidth={14} fill="none" />
      <circle cx={-6} cy={-116} r={9} fill={c} />
    </g>;
    if (jenis === 'ayah') return <g>
      {/* peci hitam beludru: silinder rendah bertepi rata, condong sedikit ke belakang */}
      <path d="M -62 -40 L -58 -108 Q 0 -120 52 -102 L 52 -46 Q -4 -56 -62 -40 Z" fill={c} />
      <path d="M -58 -108 Q 0 -122 52 -102" stroke="#000" strokeOpacity={0.3} strokeWidth={4} fill="none" />
      {/* rambut pendek di tengkuk */}
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-60 + i} ${-30 + i * 9} l -10 6`} stroke={c} strokeWidth={6} />)}
    </g>;
    if (jenis === 'warga') return caping ? <path d={`M -150 -34 L 6 -130 L 150 -34 Q 0 -44 -150 -34 Z`} fill={c} transform={`rotate(${-4 + 2 * sn(t * 0.9 + seed)})`} /> : <path d="M -68 -18 C -72 -84 -36 -108 4 -108 C 48 -108 70 -80 64 -40 L -68 -18 Z" fill={c} />;
    if (jenis === 'anak') return <g>{Array.from({ length: 12 }, (_, i) => { const a = -170 + i * 14; return <path key={i} d={`M ${Math.cos(rad(a)) * 56} ${Math.sin(rad(a)) * 70 - 8} l ${Math.cos(rad(a)) * 14} ${Math.sin(rad(a)) * 16}`} stroke={c} strokeWidth={8} strokeLinecap="round" />; })}</g>;
    // ibu: rambut disanggul
    return <g><path d={halus([[-62, 0], [-58, -56], [-24, -84], [24, -82], [50, -60], [20, -62], [-20, -52], [-50, -20]])} fill={c} /><ellipse cx={-80} cy={-22} rx={34} ry={30} fill={c} /><path d="M -92 -48 l 40 -16" stroke={c} strokeWidth={4} /></g>;
  };
  const kumis = jenis === 'ayah' && u < 0.5 ? <path d={`M ${50 * f} 18 q ${18 * f} 2 ${26 * f} 16 q ${-14 * f} -2 ${-28 * f} -6 Z`} fill={c} /> : null;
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
  const gelas = bawa === 'gelas' ? <g transform={`rotate(${a3A}) translate(0 52)`}><path d="M -22 -40 L 22 -40 L 18 22 L -18 22 Z" fill={c} /><path d="M -20 -30 L 20 -30" stroke="#ffd8a0" strokeOpacity={0.25} strokeWidth={3} /></g> : bawa === 'gelang' ? <g transform="translate(0 70)"><ellipse cx={0} cy={0} rx={26} ry={9} fill="none" stroke={c} strokeWidth={7} />{[0, 1, 2].map((i) => <path key={i} d={`M ${-10 + i * 10} 4 q ${4 * sn(t * 1.5 + i)} 50 ${-6 + 3 * i} ${90 + 20 * i}`} stroke={c} strokeWidth={2.4} fill="none" />)}</g> : null;
  const kepisG = kepis ? (() => { const p = tb([-70, -20]); return <g><path d={`M ${p[0]} ${p[1] - 20} L ${p[0] - 30} ${p[1] + 60}`} stroke={c} strokeWidth={4} /><path d={`M ${p[0] - 70} ${p[1] + 50} Q ${p[0] - 30} ${p[1] + 40} ${p[0] + 10} ${p[1] + 50} L ${p[0] + 0} ${p[1] + 150} Q ${p[0] - 30} ${p[1] + 170} ${p[0] - 60} ${p[1] + 150} Z`} fill={c} /></g>; })() : null;
  // ibu menggendong anak dengan selendang
  const gendongG = gendong ? (() => { const p = tb([70, -210]); return <g><ellipse cx={p[0] + 30} cy={p[1] + 20} rx={70} ry={92} fill={c} /><circle cx={p[0] + 60} cy={p[1] - 80} r={44} fill={c} /><path d={`M ${tb([-40, -310])[0]} ${tb([-40, -310])[1]} Q ${p[0] + 80} ${p[1] - 20} ${p[0] + 40} ${p[1] + 110}`} stroke={c} strokeWidth={24} fill="none" /></g>; })() : null;
  return (<g transform={`translate(${x} ${y}) scale(${s * dir * tf} ${s * tf})`}>
    {oborPendar}
    <Lengan x={bahuB[0]} y={bahuB[1]} lg={lgB} atas={atas} bawah={bawahL} ptangan={84} lebar={46 * B0.kurus} c={c} t={t} seed={seed + 3} lengan={B0.lengan} kurus={B0.kurus} />
    {kakiGb(KB, false)}
    {kakiGb(KA, true)}
    {kain()}
    {kepisG}
    <path d={halus(badan.map((p) => tb(p)))} fill={c} />
    {/* ujung baju berkibar di pinggang */}
    <path d={`M ${tb([-66 * L, 30])[0]} ${tb([-66 * L, 30])[1]} q ${-14 + 6 * sn(t * 2.4 + seed) - 8 * aw} 18 ${-26 + 8 * sn(t * 2.4 + seed) - 8 * aw} 22 L ${tb([-36, 40])[0]} ${tb([-36, 40])[1]} Z`} fill={c} />
    {jenis === 'ayah' && <path d={`M ${leher[0] - 10} ${leher[1] + 6} l 34 26 l -6 -34 Z`} fill={c} />}
    {jenis === 'ibu' && <path d={`M ${tb([-60, 50])[0]} ${tb([-60, 50])[1]} Q ${tb([0, 90])[0]} ${tb([0, 90])[1] + 8 * sn(t * 2 + seed)} ${tb([74, 50])[0]} ${tb([74, 50])[1]} L ${tb([66, 0])[0]} ${tb([66, 0])[1]} L ${tb([-60, 0])[0]} ${tb([-60, 0])[1]} Z`} fill={c} />}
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
    {joranG}
    {oborG}
    <Lengan x={bahuA[0]} y={bahuA[1]} lg={lgA} atas={atas} bawah={bawahL} ptangan={86} lebar={50 * B0.kurus} c={c} t={t} seed={seed + 1} lengan={B0.lengan} kurus={B0.kurus} bawa={gelas} />
  </g>);
};

/** Perempuan basah berdiri (tampak depan sedikit miring): rambut panjang basah menutup wajah, kebaya basah menempel, jarik menetes.
 *  (x, y) = kaki, tinggi ±1000 pada s = 1. wajahTampak 0..1 = rambut tersibak (untuk jarak dekat pakai WajahBasah). */
export const PerempuanBasah: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; seed?: number; miring?: number; tetes?: boolean; angkat?: number; senyum?: number; kilap?: string }> = ({ x, y, s = 1, t, c = HITAM, seed = 0, miring = 6, tetes = true, angkat = 0, kilap = '#6a5a52' }) => {
  const g = 4 * sn(t * 0.7 + seed), a = anginT(t, seed) * 0.3, mr = miring + 1.2 * sn(t * 0.5 + seed);
  // gumpalan rambut depan: tiap gumpalan meruncing, panjang berbeda, ujung bergoyang pelan
  const gumpal = Array.from({ length: 9 }, (_, i) => {
    const u = i / 8, x0 = mix(-46, 46, u), y0 = -58 - 66 * Math.sqrt(Math.max(0, 1 - (x0 / 52) ** 2)) + 6, xb = mix(-74, 74, u) * (0.88 + 0.2 * R(i, seed + 3)), pj = 330 + 150 * R(i, seed + 7) + 70 * Math.sin(u * Math.PI);
    const sw = (a * 8 + 4 * sn(t * 0.8 + i * 0.9)) * (0.4 + u * 0.6), lb = 13 + 8 * R(i, seed + 5);
    return { x0, y0, xb, pj, sw, lb };
  });
  return (<g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
    {/* jarik basah menempel di kaki, ujung bawah sedikit melebar */}
    <path d={halus([[-66, -500], [64, -500], [72, -260], [80 + a * 4, -24], [60, 4], [-54, 4], [-76 + a * 3, -26], [-74, -280]])} />
    <path d="M -10 -480 Q 0 -260 -6 -10 M 30 -470 Q 40 -250 34 -14" stroke={kilap} strokeOpacity={0.35} strokeWidth={4} fill="none" />
    <path d="M -46 0 l -26 6 l 30 4 Z M 40 0 l 30 6 l -32 4 Z" />
    {tetes && [0, 1, 2, 3].map((i) => { const ty = ((t * 140 + i * 47 + seed * 13) % 160); return <ellipse key={i} cx={-50 + i * 33} cy={6 + ty} rx={3.5} ry={7} opacity={cl(1 - ty / 160)} />; })}
    {/* kebaya basah: bahu lebar turun, pinggang ramping, ujung kebaya meruncing ke depan */}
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

/** sosok terbungkus kain (mayat) terbaring: (x, y) = tengah bawah, panjang ±1000 pada s = 1; kaki dan rambut basah menjulur */
export const Jenazah: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; seed?: number; buka?: number }> = ({ x, y, s = 1, t, c = HITAM, seed = 0, buka = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
    <path d={halus([[-500, 0], [-470, -70], [-300, -110], [-100, -96], [120, -130], [300, -120], [460, -80], [500, 0]])} />
    {/* lipatan kain */}
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-300 + i * 180} -100 q 20 50 0 96`} stroke="#000" strokeOpacity={0.3} strokeWidth={6} fill="none" />)}
    {/* rambut basah menjuntai dari ujung kepala ke batu */}
    {Array.from({ length: 12 }, (_, i) => <path key={`r${i}`} d={`M ${470 + i * 3} ${-70 + i * 6} q ${40 + 10 * sn(t + i)} 30 ${60 + 20 * R(i, seed)} ${80 + 30 * R(i, seed + 1)}`} stroke={c} strokeWidth={5} fill="none" />)}
    {/* tangan pucat terkulai keluar dari kain bila dibuka */}
    {buka > 0 && <g opacity={buka}><path d="M 120 -40 q 30 40 20 90" stroke={c} strokeWidth={22} fill="none" strokeLinecap="round" /></g>}
  </g>);

/** Profil close-up laki-laki (bahu dan kepala menghadap kanan) dengan tepi cahaya hangat. (x, y) = pangkal hidung.
 *  jenis jaka / ayah / udin. lebar wajah ±600 px pada s = 1. */
export const ProfilDekat: React.FC<{ x: number; y: number; s?: number; t: number; jenis: 'jaka' | 'ayah' | 'udin'; c?: string; tepi?: string; seed?: number;
  /** 0..1 mata terbelalak */ belalak?: number; /** -1 melirik ke belakang .. 1 ke depan */ lirik?: number; /** 0..1 mulut membuka */ mulut?: number;
  /** 0..1 air mata */ tangis?: number; /** derajat menunduk */ tunduk?: number; /** 0..1 tepi cahaya */ terang?: number; keringat?: number; dir?: 1 | -1 }> =
  ({ x, y, s = 1, t, jenis, c = HITAM, tepi = '#ffc27a', seed = 0, belalak = 0, lirik = 0.6, mulut = 0, tangis = 0, tunduk = 0, terang = 1, keringat = 0, dir = 1 }) => {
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
      <path d={halus([[-380, -60], [-400, -330], [-260, -540], [-40, -610], [170, -590], [290, -470], [250, -430], [120, -500], [-60, -480], [-200, -330], [-260, -80]])} fill={c} />
      {Array.from({ length: 22 }, (_, i) => { const x0 = -380 + i * 10, y0 = -300 + i * 22, pj = 160 + 120 * R(i, seed), sw = 26 * sn(t * 1.3 + i * 0.6) + 20 * anginT(t, seed); return <path key={i} d={`M ${x0} ${y0} Q ${x0 - 50} ${y0 + pj * 0.6} ${x0 - 30 + sw} ${y0 + pj}`} stroke={c} strokeWidth={14 - i * 0.3} fill="none" strokeLinecap="round" />; })}
      {Array.from({ length: 9 }, (_, i) => { const x0 = 120 + i * 18, y0 = -560 + i * 22; return <path key={`d${i}`} d={`M ${x0} ${y0} q ${40 + 10 * sn(t * 1.6 + i)} ${60} ${30} ${150 + 20 * R(i, seed + 4)}`} stroke={c} strokeWidth={10} fill="none" strokeLinecap="round" />; })}
      {Array.from({ length: 14 }, (_, i) => { const x0 = -320 + i * 40; return <path key={`h${i}`} d={`M ${x0} ${-560 + Math.abs(x0) * 0.1} q ${-10 + 20 * R(i, seed + 6)} -34 ${-24} -40`} stroke={tepi} strokeOpacity={0.35 * K} strokeWidth={3} fill="none" />; })}
    </g>}
    {jenis === 'udin' && <g>
      <path d="M -400 -180 C -420 -480 -200 -660 40 -650 C 260 -640 330 -480 300 -380 L 270 -360 C 120 -420 -160 -380 -400 -180 Z" fill={c} />
      {Array.from({ length: 18 }, (_, i) => <path key={i} d={`M ${-380 + i * 36} ${-200 - 180 * Math.sin((i / 17) * Math.PI)} l 0 -60`} stroke={tepi} strokeOpacity={0.12 * K} strokeWidth={6} />)}
      <path d="M -400 -180 C -160 -380 120 -420 270 -360" stroke={tepi} strokeOpacity={0.4 * K} strokeWidth={5} fill="none" />
    </g>}
    {jenis === 'ayah' && <g>
      <path d="M -360 -300 L -340 -680 Q 0 -740 300 -640 L 290 -430 Q -40 -480 -360 -300 Z" fill={c} />
      <path d="M -340 -680 Q 0 -740 300 -640" stroke={tepi} strokeOpacity={0.45 * K} strokeWidth={5} fill="none" />
      {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M ${-370 + i * 4} ${-280 + i * 18} l -30 10`} stroke="#8a7a6a" strokeOpacity={0.6} strokeWidth={4} />)}
      {/* kumis */}
      <path d={`M 300 58 Q 360 66 372 110 Q 330 96 290 104 Z`} fill={c} stroke={tepi} strokeOpacity={0.35 * K} strokeWidth={3} />
    </g>}
    {/* telinga */}
    <path d="M -130 -170 C -200 -200 -220 -60 -150 -20 C -120 -10 -100 -60 -110 -110 Z" fill={c} stroke={tepi} strokeOpacity={0.35 * K} strokeWidth={3} />
    {/* tepi cahaya di dahi, hidung, bibir, dagu */}
    <path d={gar} stroke={tepi} strokeWidth={10} strokeOpacity={0.85 * K} fill="none" strokeLinecap="round" />
    <path d={gar} stroke="#fff0d0" strokeWidth={3} strokeOpacity={0.6 * K} fill="none" />
    {/* alis, mata */}
    <path d={`M 150 ${-254 - 14 * bl} Q 210 ${-284 - 18 * bl + 14 * tua} 272 ${-246 - 10 * bl}`} stroke={tepi} strokeWidth={7} strokeOpacity={0.6 * K} fill="none" />
    {!kd ? <g><path d={`M 188 -190 Q 232 ${-212 - 16 * bl} 270 -186 Q 236 ${-166 + 8 * bl} 190 -184 Z`} fill="#e8d4b8" opacity={0.85 * K + 0.1} />
      <circle cx={mix(204, 250, (lirik + 1) / 2)} cy={-189} r={mix(11, 8, bl)} fill={c} /><circle cx={mix(207, 253, (lirik + 1) / 2)} cy={-193} r={3} fill="#fff" /></g>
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
