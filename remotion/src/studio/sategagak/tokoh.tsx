import React from 'react';
import { sn, cs, cl, sm, mix, rad, R, uid, angin as anginT } from '../visual/alat';
import { Lengan, Tangan, selesaikanLg, GESTUR, type Lg, type Pose } from '../visual/gestur';
import { HITAM, halus } from './alam';

// TOKOH BARU untuk video "Sate Gagak" (salinan mesin tokoh kedung yang diubah di file baru ini; file lama tidak disentuh).
//  - Apa: lelaki tua kurus kering, ubun-ubun botak, rambut uban tipis, kaos oblong longgar, sarung. Bisa jongkok seperti gagak.
//  - Emak: perempuan paruh baya, kerudung menutup kepala dan bahu, kebaya, samping (jarik).
//  - Yanto: pemuda, rambut cepak berdiri, kaos, celana pendek, ketapel.
//  - Warga dan Tua (warung): kupluk/caping, peci, sarung.
// Satuan: tinggi orang dewasa ±1000 pada s = 1, (x, y) = titik di antara kaki di tanah, menghadap kanan (dir -1 = kiri).

type Pt = [number, number];
export type Jenis = 'apa' | 'emak' | 'yanto' | 'warga' | 'tua';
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
  apa: { tf: 0.95, lebar: 0.78, perut: 0, kepala: 0.97, bawah: 'sarung', lengan: 'pendek', kurus: 0.66 },
  emak: { tf: 0.9, lebar: 0.88, perut: 0.05, kepala: 0.96, bawah: 'jarik', lengan: 'panjang', kurus: 0.82 },
  yanto: { tf: 1, lebar: 0.96, perut: 0, kepala: 1, bawah: 'celana', lengan: 'pendek', kurus: 0.95 },
  warga: { tf: 1, lebar: 1.04, perut: 0.25, kepala: 1, bawah: 'komprang', lengan: 'panjang', kurus: 1 },
  tua: { tf: 0.96, lebar: 0.92, perut: 0.35, kepala: 1, bawah: 'sarung', lengan: 'panjang', kurus: 0.9 },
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
  /** 0..1 jongkok (pinggul dekat tumit, badan membungkuk ke depan) */
  jongkok?: number;
  /** derajat badan condong ke depan (tambahan) */
  condong?: number;
  /** 0..1 menoleh ke belakang (wajah menjauh) */
  noleh?: number;
  /** derajat kepala menunduk (+) / menengadah (-) (tambahan) */
  angguk?: number;
  /** pose lengan dan kepala (dari jalankanGestur); bawaan diam */
  pose?: Pose;
  /** benda di tangan dekat (A) */
  bawa?: 'ketapel' | 'kipas' | 'sate' | 'tusuk' | 'batu' | 'gelas' | 'daging' | null;
  caping?: boolean;
  c?: string; seed?: number; gemetar?: number;
  /** mata tampak berkilat (shot sedang) */
  mata?: string | null;
};

/** pose memegang ketapel terentang: tangan depan lurus ke sasaran, tangan belakang menarik karet ke pipi */
export const POSE_KETAPEL: Pose = { A: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.92, -0.18], ga: 180 }, B: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.16, -0.12], ga: 110 }, angguk: -6, miring: 0, condong: -2 };
/** mengipas anglo: tangan depan rendah mengayun, tangan belakang di lutut */
export const POSE_KIPAS: Pose = { A: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.5, 0.5], ga: 120 }, B: { b: 0, s: 0, g: 0, h: 'santai', ke: [0.3, 0.6], ga: 60 }, angguk: 14, miring: 0, condong: 6 };
/** jongkok seperti gagak: kedua tangan bertumpu di depan lutut */
export const POSE_GAGAK: Pose = { A: { b: 0, s: 0, g: 0, h: 'santai', ke: [0.2, 0.5], ga: 10 }, B: { b: 0, s: 0, g: 0, h: 'santai', ke: [0.12, 0.52], ga: 10 }, angguk: -8, miring: 0, condong: 0 };
/** makan dengan lahap: tangan ke mulut */
export const POSE_MAKAN: Pose = { A: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.32, -0.08], ga: 200 }, B: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.36, 0.3], ga: 130 }, angguk: 10, miring: 0, condong: 10 };

export const Orang: React.FC<OrangP> = ({ x, y, s = 1, t, dir = 1, jenis, jarak = 0, henti = 1, duduk = 0, kursi = 0, condong = 0, noleh = 0, angguk = 0, pose, bawa = null, caping = false, jongkok = 0, c = HITAM, seed = 0, gemetar = 0, mata = null }) => {
  const B0 = BENTUK[jenis], tf = B0.tf, pz = pose ?? GESTUR.diam, du = sm(cl(duduk)), jk = sm(cl(jongkok)), tuaB = jenis === 'apa' || jenis === 'tua';
  const fase = jarak / (SIKLUS * s * tf), kA = kaki(fase, henti), kB = kaki(fase + 0.5, henti);
  const tinggiK = (k: ReturnType<typeof kaki>) => PAHA * cs(rad(k.paha)) + BETIS * cs(rad(k.paha - k.lutut)) + ANGKLE;
  const hipBerdiri = -(Math.max(kA.napak ? tinggiK(kA) : 0, kB.napak ? tinggiK(kB) : 0) || tinggiK(kA));
  const hipDuduk = -(BETIS + ANGKLE + kursi);
  const hip0: Pt = [mix(0, -PAHA * 0.92, du), mix(hipBerdiri, hipDuduk, du)];
  // jongkok: paha naik ke depan (±140°), betis turun ke tumit; pinggul turun dekat tumit
  const hipJ: Pt = [-(PAHA * sn(rad(140)) + BETIS * sn(rad(-12))) + 20, -(ANGKLE + PAHA * cs(rad(140)) + BETIS * cs(rad(-12)))];
  const hip: Pt = [mix(hip0[0], hipJ[0], jk), mix(hip0[1], hipJ[1], jk)];
  const cond = 5 + 3 * (1 - henti) + 1.2 * sn(t * 1.5 + seed) + condong + pz.condong + (tuaB ? 6 : 0) + du * 4 + jk * 20;
  const tb = (p: Pt): Pt => { const r = rad(cond), dx = p[0], dy = p[1]; return [hip[0] + dx * Math.cos(r) - dy * Math.sin(r), hip[1] + dx * Math.sin(r) + dy * Math.cos(r)]; };
  const kakiK = (k: ReturnType<typeof kaki>, depan: boolean) => {
    const paha = mix(mix(k.paha, 88 + (depan ? 0 : -4), du), 140 + (depan ? 0 : -8), jk), lutut = mix(mix(k.lutut, 88 + (depan ? 0 : -6), du), 152 + (depan ? 0 : -6), jk), tapak = mix(k.tapak, 0, Math.max(du, jk));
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
    if (du > 0.5 || jk > 0.5) { // duduk: kain menutup paha lalu jatuh dari lutut
      const lu = KA.lu; return <path d={`M ${hip[0] - lebarAtas} ${ya} L ${hip[0] + 60} ${ya - 10} L ${lu[0] + 56} ${lu[1] - 44} Q ${lu[0] + 70} ${lu[1] + 10} ${lu[0] + 50 + sw * 0.3} ${mix(lu[1], yb, panjang) } L ${lu[0] - 60} ${mix(lu[1], yb, panjang) + 6} L ${lu[0] - 70} ${lu[1] + 46} L ${hip[0] - lebarAtas} ${hip[1] + 60} Z`} fill={c} />;
    }
    return <g><path d={`M ${hip[0] - lebarAtas} ${ya} L ${hip[0] + lebarAtas} ${ya} Q ${kanan + 20} ${mix(ya, yb, 0.5)} ${kanan + sw} ${yb} Q ${(kiri + kanan) / 2} ${yb + 14} ${kiri + sw * 0.6} ${yb + 4} Q ${kiri - 18} ${mix(ya, yb, 0.5)} ${hip[0] - lebarAtas} ${ya} Z`} fill={c} />
      {/* lipatan kain di depan */}
      <path d={`M ${hip[0] + 30} ${ya + 40} Q ${hip[0] + 50 + sw} ${mix(ya, yb, 0.6)} ${hip[0] + 40 + sw} ${yb}`} stroke="#000" strokeOpacity={0.25} strokeWidth={6} fill="none" /></g>;
  };
  // badan
  const L = B0.lebar, P = B0.perut;
  const badan: Pt[] = jenis === 'emak'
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
  const ang = pz.angguk + angguk + 1.5 * sn(t * 0.8 + seed) + napas * 0.5 + (tuaB ? 5 : 0) - jk * 20;
  const kz = B0.kepala, kpX = leher[0] + 16, kpY = leher[1] - 74 * kz;
  const u = sm(cl(noleh)), f = mix(1, -0.3, u);
  const profil: Pt[] = jenis === 'emak'
    ? [[0, -76], [32, -70], [52, -48], [58, -20], [66, 2], [58, 10], [58, 22], [55, 30], [56, 40], [42, 56], [20, 66], [-8, 58], [-36, 42], [-56, 16], [-60, -18], [-50, -56], [-26, -74]]
    : [[0, -80], [34, -74], [56, -52], [60, -26], [76, 0], [62, 10], [62, 20], [57, 28], [60, 40], [48, 58], [24, 72], [-8, 62], [-38, 46], [-58, 18], [-62, -18], [-52, -58], [-28, -78]];
  // menoleh: sisi wajah berubah jadi bulatan belakang kepala (tidak mengempis)
  const belakang = (b: number) => 58 * Math.sqrt(cl(1 - ((b + 6) / 80) ** 2)) + 4;
  const kepalaD = halus(profil.map(([a, b]) => [a >= 0 ? mix(a, belakang(b), u) : a * mix(1, 1.03, u), b] as Pt));
  const aw = anginT(t, seed + 3);
  const rambut = () => {
    if (jenis === 'apa') return <g>
      {/* kepala botak di ubun-ubun, rambut tipis beruban jarang di samping dan tengkuk, beberapa helai berdiri tertiup angin */}
      {Array.from({ length: 9 }, (_, i) => { const a0: Pt = [-58 + i * 3, -30 + i * 7], sw = 5 * sn(t * 1.4 + i) + 8 * aw; return <path key={i} d={`M ${a0[0]} ${a0[1]} q ${-12} ${10} ${-10 + sw} ${22}`} stroke={c} strokeWidth={5} strokeLinecap="round" fill="none" />; })}
      {Array.from({ length: 5 }, (_, i) => <path key={`h${i}`} d={`M ${-30 + i * 14} ${-78 + Math.abs(i - 2) * 2} q ${6 + 8 * aw + 3 * sn(t * 2.2 + i)} ${-16} ${14 + 10 * aw} ${-26}`} stroke={c} strokeWidth={2.4} fill="none" />)}
      {/* tulang pipi menonjol dan rahang cekung */}
      <path d="M 44 22 q -14 -6 -20 6" stroke="#000" strokeOpacity={0.35} strokeWidth={4} fill="none" />
    </g>;
    if (jenis === 'yanto') return <g>
      <path d={halus([[-66, -8], [-64, -64], [-34, -92], [16, -94], [50, -74], [56, -56], [20, -66], [-24, -56], [-54, -20]])} fill={c} />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-46 + i * 11} ${-86 + Math.abs(i - 4) * 2} l ${4 + 4 * aw + 1.5 * sn(t * 2.6 + i)} -14`} stroke={c} strokeWidth={6} strokeLinecap="round" />)}
    </g>;
    if (jenis === 'emak') {
      // kerudung kain menutup kepala dan bahu, ujungnya berkibar pelan di belakang
      const ek = 10 * sn(t * 1.3 + seed) + 22 * aw;
      return <g>
        <path d={halus([[-70, 30], [-74, -50], [-40, -92], [16, -96], [56, -74], [70, -40], [66, -10], [52, -50], [10, -70], [-26, -58], [-44, -20], [-40, 40], [-50, 140], [-80 - ek * 0.3, 260], [-110 - ek * 0.6, 250], [-100 - ek * 0.2, 120]])} fill={c} />
        <path d={`M -60 -40 Q -100 40 ${-140 - ek} ${120}`} stroke="#000" strokeOpacity={0.3} strokeWidth={4} fill="none" />
      </g>;
    }
    if (jenis === 'tua') return <g>
      <path d="M -62 -40 L -58 -108 Q 0 -120 52 -102 L 52 -46 Q -4 -56 -62 -40 Z" fill={c} />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-60 + i} ${-30 + i * 9} l -10 6`} stroke={c} strokeWidth={6} />)}
    </g>;
    return caping ? <path d={`M -150 -34 L 6 -130 L 150 -34 Q 0 -44 -150 -34 Z`} fill={c} transform={`rotate(${-4 + 2 * sn(t * 0.9 + seed)})`} /> : <path d="M -68 -18 C -72 -84 -36 -108 4 -108 C 48 -108 70 -80 64 -40 L -68 -18 Z" fill={c} />;
  };
  const kumis = jenis === 'tua' && u < 0.5 ? <path d={`M ${50 * f} 18 q ${18 * f} 2 ${26 * f} 16 q ${-14 * f} -2 ${-28 * f} -6 Z`} fill={c} /> : null;
  // benda di tangan dekat (digambar di bingkai tangan: sumbu +y = arah jari)
  const benda = bawa === 'ketapel' ? <g transform="translate(0 40)"><path d="M -6 60 L -4 0 M -4 0 L -30 -60 M -4 0 L 26 -58" stroke={c} strokeWidth={11} strokeLinecap="round" fill="none" /><path d="M -30 -60 Q -2 -20 26 -58" stroke={c} strokeWidth={3} fill="none" /></g>
    : bawa === 'kipas' ? <g transform={`translate(0 50) rotate(${30 * sn(t * 9 + seed)})`}><path d="M 0 0 L -50 90 Q 0 120 50 90 Z" fill={c} /><path d="M 0 0 L 0 -26" stroke={c} strokeWidth={8} /></g>
    : bawa === 'sate' ? <g transform="translate(0 30) rotate(-70)">{[0, 1, 2].map((i) => <g key={i} transform={`translate(${i * 8} ${i * 10})`}><path d="M 0 0 L 0 230" stroke={c} strokeWidth={4} />{[0, 1, 2, 3].map((j) => <ellipse key={j} cx={0} cy={110 + j * 30} rx={11} ry={13} fill={c} />)}</g>)}</g>
    : bawa === 'tusuk' ? <g transform="translate(0 30) rotate(-80)">{[0, 1, 2].map((i) => <path key={i} d={`M ${i * 7} ${i * 8} L ${i * 7 - 4} ${220 + i * 6}`} stroke={c} strokeWidth={4} />)}</g>
    : bawa === 'batu' ? <ellipse cx={0} cy={56} rx={16} ry={13} fill={c} />
    : bawa === 'gelas' ? <g transform={`rotate(${a3A}) translate(0 52)`}><path d="M -22 -40 L 22 -40 L 18 22 L -18 22 Z" fill={c} /></g>
    : bawa === 'daging' ? <path d="M -20 40 Q -34 80 -10 110 Q 20 120 30 90 Q 34 54 10 40 Z" fill={c} /> : null;
  return (<g transform={`translate(${x} ${y}) scale(${s * dir * tf} ${s * tf})`}>
    <Lengan x={bahuB[0]} y={bahuB[1]} lg={lgB} atas={atas} bawah={bawahL} ptangan={84} lebar={46 * B0.kurus} c={c} t={t} seed={seed + 3} lengan={B0.lengan} kurus={B0.kurus} />
    {kakiGb(KB, false)}
    {kakiGb(KA, true)}
    {kain()}
    <path d={halus(badan.map((p) => tb(p)))} fill={c} />
    {/* ujung baju berkibar di pinggang */}
    <path d={`M ${tb([-66 * L, 30])[0]} ${tb([-66 * L, 30])[1]} q ${-14 + 6 * sn(t * 2.4 + seed) - 8 * aw} 18 ${-26 + 8 * sn(t * 2.4 + seed) - 8 * aw} 22 L ${tb([-36, 40])[0]} ${tb([-36, 40])[1]} Z`} fill={c} />
    {jenis === 'tua' && <path d={`M ${leher[0] - 10} ${leher[1] + 6} l 34 26 l -6 -34 Z`} fill={c} />}
    {jenis === 'emak' && <path d={`M ${tb([-60, 50])[0]} ${tb([-60, 50])[1]} Q ${tb([0, 90])[0]} ${tb([0, 90])[1] + 8 * sn(t * 2 + seed)} ${tb([74, 50])[0]} ${tb([74, 50])[1]} L ${tb([66, 0])[0]} ${tb([66, 0])[1]} L ${tb([-60, 0])[0]} ${tb([-60, 0])[1]} Z`} fill={c} />}
    {/* leher dan kepala */}
    <path d={`M ${leher[0] - 28} ${leher[1] + 20} L ${kpX - 20} ${kpY + 44 * kz} L ${kpX + 22} ${kpY + 54 * kz} L ${leher[0] + 28} ${leher[1] + 16} Z`} fill={c} />
    <g transform={`translate(${kpX} ${kpY}) rotate(${ang + 3}) scale(${kz})`}>
      <path d={kepalaD} fill={c} />
      {kumis}
      {rambut()}
      <ellipse cx={mix(-8, 52, u)} cy={-4} rx={mix(10, 7, u)} ry={16} fill={c} />
      {mata && u < 0.4 && <g opacity={1 - u * 2.5}><circle cx={40 * f} cy={-18} r={4.5} fill={mata} /><path d={`M ${28 * f} -32 q ${10 * f} -6 ${22 * f} 0`} stroke={mata} strokeWidth={2.5} fill="none" opacity={0.6} /></g>}
    </g>
    <Lengan x={bahuA[0]} y={bahuA[1]} lg={lgA} atas={atas} bawah={bawahL} ptangan={86} lebar={50 * B0.kurus} c={c} t={t} seed={seed + 1} lengan={B0.lengan} kurus={B0.kurus} bawa={benda} />
  </g>);
};

/** Perempuan basah berdiri (tampak depan sedikit miring): rambut panjang basah menutup wajah, kebaya basah menempel, jarik menetes.


/** Orang terbaring telentang (wajah ke atas) di dipan, badan berselimut sarung. (x, y) = pinggul di permukaan kasur.
 *  bangun 0 = telentang .. 1 = duduk tegak. Kepala di kiri (dir 1) dan sedikit bergerak. */
export const Berbaring: React.FC<{ x: number; y: number; s?: number; t: number; jenis?: Jenis; bangun?: number; noleh?: number; c?: string; seed?: number; dir?: 1 | -1; selimut?: string }> = ({ x, y, s = 1, t, jenis = 'apa', bangun = 0, noleh = 0, c = HITAM, seed = 0, dir = 1, selimut }) => {
  const id = uid('bb'), b = cl(bangun), napas = 4 * sn(t * 1.4 + seed);
  // badan atas (Orang duduk) diputar di pinggul: -84° = telentang, 0° = duduk
  const sud = mix(-84, 0, sm(b)), hipX = -250 * 0.95 * 0.92, hipY = -(236 + 24) * 0.95;
  return (<g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
    <defs><clipPath id={id}><rect x={-1400} y={-2400} width={2800} height={2400 + hipY - 50} /></clipPath></defs>
    <g transform={`translate(${-hipX} ${-hipY}) rotate(${sud} ${hipX} ${hipY})`}>
      <g clipPath={`url(#${id})`}><Orang x={0} y={0} s={1} t={t} jenis={jenis} duduk={1} dir={1} noleh={noleh} angguk={-10 * (1 - b) + 3 * sn(t * 0.7 + seed)} pose={GESTUR.diam} c={c} seed={seed} /></g>
    </g>
    {/* kaki terjulur di bawah sarung/selimut, naik turun pelan karena napas */}
    <path d={halus([[-150, 12], [-150, -70 - napas * 0.4], [-60, -100 - napas * 0.3], [200, -100], [460, -80], [560, -60], [600, -20], [580, 14], [200, 20]])} fill={selimut ?? c} />
    <path d="M 120 -80 q 30 40 20 92 M 330 -78 q 24 40 14 90" stroke="#000" strokeOpacity={0.3} strokeWidth={6} fill="none" />
    {/* telapak kaki menyembul */}
    <path d="M 590 -40 q 40 -40 34 -80 q 20 10 16 60 Z" fill={c} />
  </g>);
};

export const ProfilDekat: React.FC<{ x: number; y: number; s?: number; t: number; jenis: 'apa' | 'yanto' | 'emak'; /** 0..1 mata gagak: hitam berkilat tanpa putih, tatapan kosong */ gagak?: number; c?: string; tepi?: string; seed?: number;
  /** 0..1 mata terbelalak */ belalak?: number; /** -1 melirik ke belakang .. 1 ke depan */ lirik?: number; /** 0..1 mulut membuka */ mulut?: number;
  /** 0..1 air mata */ tangis?: number; /** derajat menunduk */ tunduk?: number; /** 0..1 tepi cahaya */ terang?: number; keringat?: number; dir?: 1 | -1 }> =
  ({ x, y, s = 1, t, jenis, c = HITAM, tepi = '#ffc27a', seed = 0, belalak = 0, lirik = 0.6, mulut = 0, tangis = 0, tunduk = 0, terang = 1, keringat = 0, dir = 1, gagak = 0 }) => {
  const nap = 5 * sn(t * 1.7 + seed), kd = ((t + 1.1 + seed) % 4.4) < 0.12 && belalak < 0.5 ? 1 : 0, bl = cl(belalak), mo = cl(mulut);
  const tua = jenis === 'apa' ? 1 : jenis === 'emak' ? 0.6 : 0, gem = 0, gk = cl(gagak);
  const P: Pt[] = [[-60, -560], [120, -548], [240, -460], [292, -320], [296, -210], [324, -160], [400, -50], [378, -4], [330, 8], [336 + 6 * mo, 56], [318 - 4 * mo, 90 + 20 * mo], [326, 124 + 30 * mo], [304, 170 + 36 * mo], [262 + 20 * gem, 236 + 36 * mo], [196 + 30 * gem, 274 + 30 * mo], [120 + 30 * gem, 280 + 20 * mo], [60, 330], [40, 520], [-160, 560], [-200, 300], [-300, 120], [-380, -100], [-360, -350], [-240, -500]];
  const gar = halus(P.slice(3, 16), false), K = cl(terang);
  return (<g transform={`translate(${x} ${y + nap}) scale(${s * dir} ${s}) rotate(${tunduk})`}>
    <path d={halus([[-720, 980], [-620, 560], [-320, 470], [60, 440], [320, 520], [520, 640], [580, 980]])} fill={c} />
    <path d={halus(P)} fill={c} />
    {/* rambut / tutup kepala */}
    {jenis === 'apa' && <g>
      {/* ubun-ubun botak berkilat, rambut uban tipis jarang di belakang dan tengkuk, helai berdiri tertiup angin */}
      <path d="M -60 -560 Q 140 -610 270 -470" stroke={tepi} strokeOpacity={0.5 * K} strokeWidth={6} fill="none" />
      {Array.from({ length: 26 }, (_, i) => { const x0 = -380 + i * 9 + 6 * R(i, seed), y0 = -420 + i * 20, pj = 60 + 60 * R(i, seed + 2), sw = 14 * sn(t * 1.2 + i * 0.7) + 18 * anginT(t, seed); return <path key={i} d={`M ${x0} ${y0} q ${-40} ${pj * 0.4} ${-30 + sw} ${pj}`} stroke="#9a8c80" strokeOpacity={0.55} strokeWidth={3 + 2 * R(i, seed + 5)} fill="none" strokeLinecap="round" />; })}
      {Array.from({ length: 7 }, (_, i) => <path key={`b${i}`} d={`M ${-200 + i * 50} ${-560 + Math.abs(i - 3) * 8} q ${20 + 30 * anginT(t, seed + i)} -40 ${40 + 12 * sn(t * 2 + i)} -80`} stroke="#b0a294" strokeOpacity={0.45} strokeWidth={2.2} fill="none" />)}
      {/* pelipis cekung, tulang pipi menonjol, kerut dahi dan leher kendur */}
      <path d="M 120 -330 Q 60 -250 110 -150" stroke="#000" strokeOpacity={0.45} strokeWidth={14} fill="none" />
      <path d="M 220 -20 Q 150 30 120 120" stroke={tepi} strokeOpacity={0.3 * K} strokeWidth={4} fill="none" />
      <path d="M 200 10 Q 160 60 170 130" stroke="#000" strokeOpacity={0.5} strokeWidth={12} fill="none" />
      {[0, 1, 2, 3].map((i) => <path key={`l${i}`} d={`M ${-40 + i * 30} ${360 + i * 10} q 40 20 70 70`} stroke={tepi} strokeOpacity={0.22 * K} strokeWidth={3} fill="none" />)}
    </g>}
    {jenis === 'yanto' && <g>
      <path d={halus([[-380, -80], [-392, -330], [-250, -530], [-30, -590], [180, -560], [290, -460], [260, -420], [130, -480], [-50, -470], [-200, -320], [-260, -100]])} fill={c} />
      {Array.from({ length: 24 }, (_, i) => { const x0 = -360 + i * 26, y0 = -470 - 90 * Math.sin((i / 23) * Math.PI); return <path key={i} d={`M ${x0} ${y0} l ${10 + 10 * anginT(t, seed + i) + 4 * sn(t * 2.4 + i)} -38`} stroke={c} strokeWidth={12} strokeLinecap="round" />; })}
      {Array.from({ length: 12 }, (_, i) => <path key={`h${i}`} d={`M ${-300 + i * 44} ${-520 + Math.abs(i - 6) * 10} l 8 -30`} stroke={tepi} strokeOpacity={0.3 * K} strokeWidth={3} />)}
    </g>}
    {jenis === 'emak' && (() => { const ek = 30 * sn(t * 1.1 + seed) + 50 * anginT(t, seed); return <g>
      {/* kerudung menutup kepala, telinga dan leher; ujungnya jatuh ke bahu dan berkibar */}
      <path d={halus([[-430, 600], [-440, 200], [-420, -200], [-300, -520], [-60, -640], [170, -610], [300, -480], [310, -380], [250, -300], [200, -420], [60, -500], [-120, -470], [-170, -300], [-140, -60], [-60, 160], [30, 360], [-80 - ek, 700], [-380 - ek, 760]])} fill={c} />
      <path d="M 300 -480 Q 260 -400 250 -300" stroke={tepi} strokeOpacity={0.55 * K} strokeWidth={6} fill="none" />
      <path d="M -300 -520 Q -60 -660 170 -610" stroke={tepi} strokeOpacity={0.4 * K} strokeWidth={5} fill="none" />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${-260 + i * 60} ${-300 + i * 40} Q ${-200 + i * 50 - ek * 0.3} ${200} ${-240 + i * 40 - ek * 0.6} ${620}`} stroke={tepi} strokeOpacity={0.22 * K} strokeWidth={4} fill="none" />)}
      <path d={`M -170 -300 Q -150 -60 -60 160 Q 0 300 30 360`} stroke={tepi} strokeOpacity={0.45 * K} strokeWidth={5} fill="none" />
    </g>; })()}
    {/* telinga */}
    {jenis !== 'emak' && <path d="M -130 -170 C -200 -200 -220 -60 -150 -20 C -120 -10 -100 -60 -110 -110 Z" fill={c} stroke={tepi} strokeOpacity={0.35 * K} strokeWidth={3} />}
    {/* tepi cahaya di dahi, hidung, bibir, dagu */}
    <path d={gar} stroke={tepi} strokeWidth={10} strokeOpacity={0.85 * K} fill="none" strokeLinecap="round" />
    <path d={gar} stroke="#fff0d0" strokeWidth={3} strokeOpacity={0.6 * K} fill="none" />
    {/* alis, mata */}
    <path d={`M 150 ${-254 - 14 * bl} Q 210 ${-284 - 18 * bl + 14 * tua} 272 ${-246 - 10 * bl}`} stroke={tepi} strokeWidth={7} strokeOpacity={0.6 * K} fill="none" />
    {gk > 0.5 ? <g><path d="M 180 -192 Q 230 -236 280 -186 Q 234 -150 182 -182 Z" fill="#050202" stroke={tepi} strokeOpacity={0.5 * K} strokeWidth={4} /><circle cx={244} cy={-204} r={7} fill="#f0e8e0" opacity={0.85} /><circle cx={226} cy={-190} r={3} fill="#f0e8e0" opacity={0.4} /></g>
      : !kd ? <g><path d={`M 188 -190 Q 232 ${-212 - 16 * bl} 270 -186 Q 236 ${-166 + 8 * bl} 190 -184 Z`} fill="#e8d4b8" opacity={0.85 * K + 0.1} />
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
    {jenis === 'apa' && Array.from({ length: 30 }, (_, i) => <circle key={`j${i}`} cx={mix(60, 300, R(i, seed + 3))} cy={mix(150, 260, R(i, seed + 5)) - 40 * R(i, seed + 3)} r={2.2} fill={tepi} opacity={0.2 * K} />)}
    <path d={`M 100 ${300 + 12 * cl(sn(t * 0.9 + seed) * 3 - 2)} q 16 26 0 52`} stroke={tepi} strokeWidth={5} strokeOpacity={0.5 * K} fill="none" />
  </g>);
};
