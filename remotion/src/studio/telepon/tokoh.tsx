import React from 'react';
import { sn, cs, cl, sm, mix, rad, R } from '../visual/alat';
import { Lengan, selesaikanLg, GESTUR, type Lg, type Pose } from '../visual/gestur';
import { Api, Pendar } from '../visual/cahaya';
import { hembus, kibar } from '../angin';
import { HITAM, halus } from './alam';

// TOKOH BARU untuk video "Kedung 2: Telepon dari Jaka". Rangka dan gambar baru di file ini:
//  - Udin: gempal, rambut cepak, kaos oblong, celana pendek selutut, sarung diselempangkan di bahu (ujungnya berkibar).
//  - Jaka: kurus, rambut gondrong basah menempel di tengkuk, kemeja lusuh basah terbuka, celana panjang digulung, kaki telanjang.
//  - Warga: kupluk atau ikat kepala, baju lengan panjang, sarung, obor bambu.
//  - Hantu (ibu Jaka di kedung): kebaya basah menempel, jarik sampai mata kaki, rambut sangat panjang menutup wajah;
//    angkat 0..1 mengangkat kepala, rambut tersibak, wajah pucat kecil tampak.
//  - Kembar: tiga perempuan berwajah sama di kenangan (kebaya kering, rambut disanggul longgar).
// Satuan: tinggi ±1000 pada s = 1, (x, y) = titik di antara kaki di tanah, menghadap kanan (dir -1 = kiri).

type Pt = [number, number];
export type Jenis = 'udin' | 'jaka' | 'warga' | 'hantu' | 'kembar';
const maju = (a: Pt, l: number, sudut: number): Pt => [a[0] + l * Math.sin(rad(sudut)), a[1] + l * Math.cos(rad(sudut))];
const PAHA = 252, BETIS = 238, TAPAK = 22, AYUN = 21;
export const LANGKAH = 2 * 2 * (PAHA + BETIS) * Math.sin(rad(AYUN));

const BENTUK: Record<Jenis, { lebar: number; perut: number; kepala: number; kurus: number; bawah: 'pendek' | 'panjang' | 'sarung' | 'jarik'; lengan: 'panjang' | 'pendek' }> = {
  udin: { lebar: 1.25, perut: 0.9, kepala: 1.08, kurus: 1.18, bawah: 'pendek', lengan: 'pendek' },
  jaka: { lebar: 0.9, perut: 0, kepala: 1, kurus: 0.86, bawah: 'panjang', lengan: 'panjang' },
  warga: { lebar: 1.02, perut: 0.2, kepala: 1, kurus: 1, bawah: 'sarung', lengan: 'panjang' },
  hantu: { lebar: 0.84, perut: 0, kepala: 0.94, kurus: 0.74, bawah: 'jarik', lengan: 'panjang' },
  kembar: { lebar: 0.86, perut: 0, kepala: 0.95, kurus: 0.8, bawah: 'jarik', lengan: 'panjang' },
};

export type SosokP = {
  x: number; y: number; s?: number; t: number; dir?: 1 | -1; jenis: Jenis;
  /** jarak tempuh (px layar) untuk fase langkah; henti 0 = berjalan, 1 = berdiri */
  jarak?: number; henti?: number;
  /** 0 berdiri .. 1 duduk di batu (tinggi dudukan `kursi` satuan tokoh, bawaan 230) */
  duduk?: number; kursi?: number;
  /** 0..1 berlutut */
  lutut?: number;
  /** derajat badan condong (+ ke depan) */
  condong?: number;
  /** 0..1 menoleh ke belakang (wajah menjauh dari kamera) */
  noleh?: number;
  /** derajat kepala menunduk (+) */
  angguk?: number;
  pose?: Pose;
  bawa?: 'senter' | 'obor' | 'hp' | null;
  /** sudut mutlak senter (derajat layar, 0 kanan, 90 bawah) bila bawa senter; bila kosong mengikuti tangan */
  senterArah?: number;
  /** hantu: 0 menunduk (rambut menutup wajah) .. 1 mengangkat kepala */
  angkat?: number;
  /** pakaian basah meneteskan air */
  basah?: number;
  /** wajah kecil berwarna untuk tokoh sedang (MS); bila kosong siluet */
  wajah?: React.ReactNode;
  c?: string; seed?: number; gemetar?: number; pendar?: number;
  /** pengali hembus angin pada rambut dan kain */
  angin?: number;
  /** goyang bahu menangis 0..1 */
  isak?: number;
  /** tertawa: kepala terdongak berguncang 0..1 */
  tawa?: number;
};

const langkahKaki = (u: number, henti: number) => {
  const x = ((u % 1) + 1) % 1, a = AYUN * (1 - henti);
  if (x < 0.5) { const v = x / 0.5; return { paha: a - 2 * a * v, lutut: 4 + 6 * Math.sin(Math.PI * v) * (1 - henti), tapak: 0 }; }
  const v = (x - 0.5) / 0.5; return { paha: -a + 2 * a * sm(v), lutut: (4 + 52 * Math.sin(Math.PI * v)) * (1 - henti) + 4 * henti, tapak: 18 * Math.sin(Math.PI * v) * (1 - henti) };
};

/** hitung titik-titik rangka (ruang tokoh, sebelum skala), dipakai untuk menggambar dan untuk mencari titik tangan/kepala */
export const rangka = (p: SosokP) => {
  const { t, jenis, jarak = 0, henti = 1, duduk = 0, kursi = 230, lutut = 0, condong = 0, pose, seed = 0, isak = 0, tawa = 0 } = p;
  const s = p.s ?? 1, B0 = BENTUK[jenis], pz = pose ?? GESTUR.diam, du = sm(cl(duduk)), lu = sm(cl(lutut));
  const fase = jarak / (LANGKAH * s), kA = langkahKaki(fase, henti), kB = langkahKaki(fase + 0.5, henti);
  const tinggi = (k: { paha: number; lutut: number }) => PAHA * cs(rad(k.paha)) + BETIS * cs(rad(k.paha - k.lutut)) + TAPAK;
  let hip: Pt = [0, -Math.max(tinggi(kA), tinggi(kB))];
  hip = [mix(hip[0], -PAHA * 0.85, du), mix(hip[1], -(kursi + TAPAK), du)];
  hip = [mix(hip[0], -20, lu), mix(hip[1], -(PAHA + 30), lu)];
  const cond = 4 + 3 * (1 - henti) + 1.2 * sn(t * 1.5 + seed) + condong + pz.condong + du * 6 + isak * 6 * Math.abs(sn(t * 7)) + lu * 4;
  const tb = (q: Pt): Pt => { const r = rad(cond); return [hip[0] + q[0] * Math.cos(r) - q[1] * Math.sin(r), hip[1] + q[0] * Math.sin(r) + q[1] * Math.cos(r)]; };
  const kakiK = (k: ReturnType<typeof langkahKaki>, depan: boolean) => {
    let paha = k.paha, lut = k.lutut, tap = k.tapak;
    paha = mix(paha, 86 + (depan ? 4 : -2), du); lut = mix(lut, 96 + (depan ? 0 : -8), du); tap = mix(tap, 0, du);
    paha = mix(paha, depan ? 4 : -6, lu); lut = mix(lut, depan ? 92 : 98, lu); tap = mix(tap, depan ? -70 : -80, lu);
    const l = maju(hip, PAHA, paha), a = maju(l, BETIS, paha - lut);
    return { l, a, paha, lut, tap };
  };
  const KA = kakiK(kA, true), KB = kakiK(kB, false);
  const L = B0.lebar, gs = isak * 10 * Math.max(0, sn(t * 9)) + tawa * 8 * Math.abs(sn(t * 14));
  const bahuA = tb([20 * L, -296 - gs]), bahuB = tb([-8 * L, -304 - gs]), leher = tb([24, -326 - gs]);
  const atas = 186, bawahL = 172;
  const A2 = selesaikanLg(pz.A, atas, bawahL), sikuA = maju(bahuA, atas, A2.b), pgA = maju(sikuA, bawahL, A2.b + A2.s), a3A = A2.b + A2.s + A2.g;
  const B2 = selesaikanLg(pz.B, atas, bawahL), sikuB = maju(bahuB, atas, B2.b), pgB = maju(sikuB, bawahL, B2.b + B2.s), a3B = B2.b + B2.s + B2.g;
  const ang = pz.angguk + (p.angguk ?? 0) + 1.4 * sn(t * 0.8 + seed) + 0.6 * sn(t * 1.6 + seed) - tawa * 24 + isak * 10;
  const kz = B0.kepala, kepala: Pt = [leher[0] + 16 + 6 * sn(rad(ang)), leher[1] - 76 * kz];
  return { hip, cond, tb, KA, KB, bahuA, bahuB, leher, sikuA, pgA, a3A, sikuB, pgB, a3B, ang, kepala, kz, A2, B2, atas, bawahL, L };
};

/** titik layar dari titik ruang tokoh */
export const keLayar = (p: SosokP, q: Pt): Pt => { const s = p.s ?? 1, d = p.dir ?? 1; return [p.x + q[0] * s * d, p.y + q[1] * s]; };
/** titik genggaman tangan dekat (A) di layar */
export const titikTangan = (p: SosokP): Pt => { const r = rangka(p); return keLayar(p, maju(r.pgA, 44, r.a3A)); };
/** titik tengah kepala di layar */
export const titikKepala = (p: SosokP): Pt => keLayar(p, rangka(p).kepala);

export const Sosok: React.FC<SosokP> = (p) => {
  const { x, y, t, dir = 1, jenis, henti = 1, noleh = 0, bawa = null, c = HITAM, seed = 0, gemetar = 0, pendar = 1, basah = 0, angkat = 0, angin = 1, wajah } = p;
  const s = p.s ?? 1, B0 = BENTUK[jenis], r = rangka(p), { hip, tb, KA, KB, leher, L } = r, du = sm(cl(p.duduk ?? 0));
  const aw = hembus(t, x, 0.25 * angin, seed + 3);
  const n1 = (a: number): Pt => [cs(rad(a)), -sn(rad(a))];
  // kaki
  const kakiGb = (K: typeof KA, depan: boolean) => {
    const { l, a, paha, lut, tap } = K, np = n1(paha), nb = n1(paha - lut);
    const jari = maju(a, 100, 90 - tap), tumit = maju(a, 26, -90 - tap);
    const betis = `M ${l[0] + nb[0] * 30} ${l[1] + nb[1] * 30} Q ${l[0] + nb[0] * 38 - 8} ${(l[1] + a[1]) / 2} ${a[0] + nb[0] * 13} ${a[1] + nb[1] * 13} L ${a[0] - nb[0] * 15} ${a[1] - nb[1] * 15} L ${l[0] - nb[0] * 28} ${l[1] - nb[1] * 28} Z`;
    const telapak = `M ${tumit[0]} ${tumit[1] - 15} Q ${a[0]} ${a[1] - 26} ${a[0] + 26} ${a[1] - 9} L ${jari[0]} ${jari[1] - 9} Q ${jari[0] + 11} ${jari[1]} ${jari[0]} ${jari[1] + 6} L ${tumit[0]} ${tumit[1] + 5} Z`;
    const pahaG = `M ${hip[0] + np[0] * 56} ${hip[1] + np[1] * 56} L ${l[0] + np[0] * 38} ${l[1] + np[1] * 38} L ${l[0] - np[0] * 36} ${l[1] - np[1] * 36} L ${hip[0] - np[0] * 56} ${hip[1] - np[1] * 56} Z`;
    let baju: React.ReactNode = null;
    if (B0.bawah === 'pendek') { const bw = maju(l, 40, paha - lut); baju = <path d={`M ${hip[0] + np[0] * 74} ${hip[1] + np[1] * 74} L ${l[0] + np[0] * 52} ${l[1] + np[1] * 52} L ${bw[0] + nb[0] * 46} ${bw[1] + nb[1] * 46} L ${bw[0] - nb[0] * 44} ${bw[1] - nb[1] * 44} L ${l[0] - np[0] * 50} ${l[1] - np[1] * 50} L ${hip[0] - np[0] * 70} ${hip[1] - np[1] * 70} Z`} fill={c} />; }
    if (B0.bawah === 'panjang') { const bw = maju(l, BETIS * 0.72, paha - lut); baju = <g><path d={`M ${hip[0] + np[0] * 62} ${hip[1] + np[1] * 62} L ${l[0] + np[0] * 44} ${l[1] + np[1] * 44} L ${bw[0] + nb[0] * 32} ${bw[1] + nb[1] * 32} L ${bw[0] - nb[0] * 30} ${bw[1] - nb[1] * 30} L ${l[0] - np[0] * 42} ${l[1] - np[1] * 42} L ${hip[0] - np[0] * 60} ${hip[1] - np[1] * 60} Z`} fill={c} />
      <path d={`M ${bw[0] + nb[0] * 36} ${bw[1] + nb[1] * 36} L ${bw[0] - nb[0] * 34} ${bw[1] - nb[1] * 34}`} stroke={c} strokeWidth={22} />
      {basah > 0 && <path d={`M ${bw[0] - nb[0] * 20} ${bw[1] - nb[1] * 20} q ${3 * sn(t * 2)} 20 0 ${30 + 10 * sn(t * 3 + (depan ? 0 : 1))}`} stroke={c} strokeWidth={4} fill="none" />}</g>; }
    return <g key={depan ? 'a' : 'b'}><path d={betis} fill={c} /><path d={telapak} fill={c} /><path d={pahaG} fill={c} />{baju}</g>;
  };
  // sarung (warga) / jarik (hantu, kembar): satu kain membungkus kedua kaki, ujung berayun
  const kain = () => {
    if (B0.bawah !== 'sarung' && B0.bawah !== 'jarik') return null;
    const kiri = Math.min(KA.a[0], KB.a[0], KA.l[0], KB.l[0]) - 44, kanan = Math.max(KA.a[0], KB.a[0], KA.l[0], KB.l[0]) + 44;
    const yb = B0.bawah === 'jarik' ? -TAPAK - 8 : -TAPAK - 70, sw = 8 * sn(t * 2 + seed) + 10 * aw, ya = hip[1] - 40, la = 80;
    if (du > 0.5) { const l = KA.l; return <path d={`M ${hip[0] - la} ${ya} L ${hip[0] + 60} ${ya - 10} L ${l[0] + 54} ${l[1] - 44} Q ${l[0] + 70} ${l[1] + 10} ${l[0] + 50 + sw * 0.3} ${l[1] + 200} L ${l[0] - 60} ${l[1] + 206} L ${l[0] - 70} ${l[1] + 46} L ${hip[0] - la} ${hip[1] + 60} Z`} fill={c} />; }
    return <g><path d={`M ${hip[0] - la} ${ya} L ${hip[0] + la} ${ya} Q ${kanan + 16} ${mix(ya, yb, 0.5)} ${kanan + sw} ${yb} Q ${(kiri + kanan) / 2} ${yb + 12} ${kiri + sw * 0.6} ${yb + 4} Q ${kiri - 14} ${mix(ya, yb, 0.5)} ${hip[0] - la} ${ya} Z`} fill={c} />
      <path d={`M ${hip[0] + 26} ${ya + 40} Q ${hip[0] + 46 + sw} ${mix(ya, yb, 0.6)} ${hip[0] + 36 + sw} ${yb}`} stroke="#000" strokeOpacity={0.3} strokeWidth={6} fill="none" />
      {basah > 0 && <path d={`M ${kiri + 10} ${yb} q ${-6 + 4 * sn(t * 2)} 18 ${-2} ${36}`} stroke={c} strokeWidth={6} fill="none" />}</g>;
  };
  // badan
  const P = B0.perut;
  const badan: Pt[] = (jenis === 'hantu' || jenis === 'kembar')
    ? [[-58, 56], [66, 56], [60, -70], [64, -180], [58, -258], [34, -300], [-10, -314], [-52, -294], [-66, -206], [-62, -96]]
    : [[-64 * L, 40], [62 * L + 44 * P, 40], [72 * L + 66 * P, -84], [80 * L + 32 * P, -196], [70 * L, -272], [40 * L, -314], [-10, -324], [-58 * L, -302], [-80 * L, -222], [-76 * L, -112]];
  const lgA = gemetar ? { ...r.A2, g: r.A2.g + gemetar * 5 * sn(t * 31 + 1), s: r.A2.s + gemetar * 3 * sn(t * 27) } : r.A2;
  const lgB = gemetar ? { ...r.B2, g: r.B2.g + gemetar * 5 * sn(t * 29 + 2) } : r.B2;
  // kepala
  const u = sm(cl(noleh)), kz = r.kz, kp = r.kepala;
  const profil: Pt[] = (jenis === 'hantu' || jenis === 'kembar')
    ? [[0, -74], [30, -68], [50, -48], [56, -20], [64, 2], [56, 10], [56, 22], [53, 30], [54, 40], [40, 56], [18, 64], [-8, 58], [-34, 42], [-54, 16], [-58, -18], [-48, -56], [-24, -72]]
    : jenis === 'udin'
      ? [[0, -80], [38, -74], [60, -50], [64, -24], [78, 0], [66, 12], [66, 22], [61, 30], [64, 42], [52, 62], [26, 76], [-10, 70], [-44, 50], [-64, 20], [-66, -18], [-56, -58], [-30, -78]]
      : [[0, -80], [32, -74], [54, -52], [58, -26], [74, -2], [60, 10], [60, 20], [55, 28], [58, 40], [44, 58], [20, 70], [-8, 60], [-38, 44], [-58, 16], [-62, -18], [-52, -58], [-28, -78]];
  const belakang = (b: number) => 58 * Math.sqrt(cl(1 - ((b + 6) / 80) ** 2)) + 4;
  const kepalaD = halus(profil.map(([a, b]) => [a >= 0 ? mix(a, belakang(b), u) : a * mix(1, 1.04, u), b] as Pt));
  const ang = (p.jenis === 'hantu' ? mix(52, 4, sm(cl(angkat))) : 0) + r.ang;
  const rambut = () => {
    if (jenis === 'udin') return <g>
      {Array.from({ length: 16 }, (_, i) => { const a = -165 + i * 9.5, rr = 80; return <path key={i} d={`M ${Math.cos(rad(a)) * rr * 0.92} ${Math.sin(rad(a)) * rr - 2} l ${Math.cos(rad(a)) * 9} ${Math.sin(rad(a)) * 11}`} stroke={c} strokeWidth={6} strokeLinecap="round" />; })}
      <path d="M 52 -8 q 8 -2 10 10" stroke={c} strokeWidth={6} fill="none" />
    </g>;
    if (jenis === 'jaka') return <g>
      <path d={halus([[-66, 0], [-64, -60], [-30, -92], [22, -92], [56, -66], [44, -50], [10, -64], [-26, -48], [-50, 0]])} fill={c} />
      {Array.from({ length: 12 }, (_, i) => { const a0: Pt = [-64 + i * 2, -44 + i * 8], pj = (basah > 0 ? 70 : 54) + 34 * R(i, seed + 5), sw = (basah > 0 ? 3 : 9) * sn(t * 1.5 + i * 0.7) + (basah > 0 ? 3 : 12) * aw; return <path key={i} d={`M ${a0[0]} ${a0[1]} Q ${a0[0] - 12} ${a0[1] + pj * 0.6} ${a0[0] - 6 + sw} ${a0[1] + pj}`} stroke={c} strokeWidth={8 - i * 0.3} strokeLinecap="round" fill="none" />; })}
      {Array.from({ length: 5 }, (_, i) => <path key={`d${i}`} d={`M ${18 + i * 7} -74 q ${12 + 3 * sn(t * 1.2 + i)} 24 ${8 + i * 2} ${50 + i * 6}`} stroke={c} strokeWidth={6} fill="none" strokeLinecap="round" />)}
    </g>;
    if (jenis === 'warga') return R(seed, 3) < 0.5 ? <path d="M -68 -18 C -72 -86 -36 -110 4 -110 C 48 -110 70 -82 64 -42 L -68 -18 Z" fill={c} /> : <g><path d="M -64 -30 C -70 -80 -36 -100 6 -100 C 46 -100 66 -78 62 -50 L -64 -30 Z" fill={c} /><path d={`M -60 -40 l -40 ${10 + 8 * sn(t * 3 + seed)} l 6 18 Z`} fill={c} /></g>;
    if (jenis === 'kembar') return <g><path d={halus([[-60, 0], [-56, -56], [-24, -82], [24, -80], [48, -58], [18, -60], [-20, -50], [-48, -18]])} fill={c} /><ellipse cx={-74} cy={-8} rx={36} ry={34} fill={c} /><path d={`M -90 20 q -6 60 ${4 + 6 * sn(t + seed)} 120`} stroke={c} strokeWidth={14} fill="none" strokeLinecap="round" /></g>;
    return null;
  };
  // rambut hantu: sangat panjang, jatuh ke depan menutup wajah saat menunduk; helai basah bergoyang pelan
  const rambutHantu = (depan: boolean) => {
    if (jenis !== 'hantu') return null;
    // rambut basah jatuh mengikuti gravitasi dunia (bukan arah kepala): arah bawah dalam ruang kepala = (sin a, cos a)
    const ak = sm(cl(angkat)), ga = rad(ang), gx = Math.sin(ga), gy = Math.cos(ga);
    return <g>{Array.from({ length: depan ? 20 : 14 }, (_, i) => {
      const v = i / (depan ? 19 : 13), a0: Pt = depan ? [mix(-24, 58, v), -74 + Math.abs(v - 0.5) * 34] : [mix(-64, 10, v), -50 + v * 30];
      const pj = (depan ? mix(400, 320, ak) : 540) + 120 * R(i, seed + (depan ? 9 : 4)), sw = (4 + 8 * angin) * sn(t * 0.9 + i * 0.6) + 12 * aw * angin;
      // saat kepala terangkat rambut depan tersibak ke kiri-kanan wajah
      const sib = depan ? ak * (v < 0.5 ? -1 : 1) * (40 + 40 * Math.abs(v - 0.5)) : 0, mx = depan ? (v - 0.5) * 20 : 0;
      const e: Pt = [a0[0] + gx * pj + sw + sib + mx, a0[1] + gy * pj], c1: Pt = [a0[0] + sib * 0.9 + gx * pj * 0.2, a0[1] + gy * pj * 0.25 + 10], c2: Pt = [a0[0] + gx * pj * 0.6 + sib + sw * 0.5, a0[1] + gy * pj * 0.6];
      return <path key={i} d={`M ${a0[0]} ${a0[1]} C ${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${e[0]} ${e[1]}`} stroke={c} strokeWidth={depan ? 7 + 4 * R(i, 2) : 12} fill="none" strokeLinecap="round" />;
    })}</g>;
  };
  // sarung diselempang Udin: melintang dari bahu ke pinggang, ujung menjuntai berkibar
  const selempang = jenis === 'udin' ? (() => { const a = tb([40 * L, -300]), b = tb([-70 * L, -60]), e = tb([-96 * L, 10]); const k = kibar(t, 1, 0.25 * angin, seed); return <g>
    <path d={`M ${a[0] - 26} ${a[1] - 10} L ${a[0] + 22} ${a[1] + 10} L ${b[0] + 30} ${b[1] + 20} L ${b[0] - 26} ${b[1] - 14} Z`} fill={c} />
    <path d={`M ${b[0] - 26} ${b[1] - 10} Q ${e[0] - 30 + 16 * k} ${e[1] + 40} ${e[0] - 50 + 26 * k} ${e[1] + 150} L ${e[0] + 10 + 20 * k} ${e[1] + 140} Q ${e[0] + 20} ${e[1] + 40} ${b[0] + 30} ${b[1] + 20} Z`} fill={c} />
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${e[0] - 46 + i * 12 + 26 * k} ${e[1] + 148} l ${2 * sn(t * 3 + i)} 14`} stroke={c} strokeWidth={3} />)}
  </g>; })() : null;
  // kemeja Jaka terbuka: ujung depan menjuntai basah
  const kemeja = jenis === 'jaka' ? (() => { const a = tb([66 * L, -40]), b = tb([-60 * L, 40]); return <g><path d={`M ${a[0]} ${a[1]} l ${8 + 4 * sn(t * 1.4)} 70 l -22 -4 Z`} fill={c} /><path d={`M ${b[0]} ${b[1]} l ${-10 + 3 * sn(t)} 40 l 20 -2 Z`} fill={c} /></g>; })() : null;
  // benda di tangan
  const g = maju(r.pgA, 44, r.a3A);
  let benda: React.ReactNode = null, cahaya: React.ReactNode = null;
  if (bawa === 'obor') {
    const ao = maju(g, 200, 170), bo = maju(g, -160, 170);
    benda = <g><path d={`M ${bo[0]} ${bo[1]} L ${ao[0]} ${ao[1]}`} stroke={c} strokeWidth={14} strokeLinecap="round" /><path d={`M ${ao[0] - 14} ${ao[1] + 6} L ${ao[0] + 14} ${ao[1] + 6} L ${ao[0] + 12} ${ao[1] - 30} L ${ao[0] - 12} ${ao[1] - 30} Z`} fill={c} />
      <Api x={ao[0]} y={ao[1] - 26} h={90} t={t} seed={seed + 7} angin={-0.25 * dir + 0.15 * aw} /></g>;
    if (pendar > 0) cahaya = <Pendar x={ao[0]} y={ao[1] - 60} r={680 * pendar} c="#ffa24c" t={t} seed={seed} />;
  } else if (bawa === 'senter') {
    const ar = p.senterArah !== undefined ? (dir === 1 ? p.senterArah : 180 - p.senterArah) : 90 - r.a3A;
    benda = <g transform={`translate(${g[0]} ${g[1]}) rotate(${ar})`}><path d="M -110 -15 L -30 -15 L -8 -26 L 18 -26 L 18 26 L -8 26 L -30 15 L -110 15 Q -120 0 -110 -15 Z" fill={c} /><ellipse cx={18} cy={0} rx={5} ry={22} fill="#fff6d8" /></g>;
  } else if (bawa === 'hp') {
    benda = <g transform={`translate(${g[0]} ${g[1]}) rotate(${-r.a3A})`}><rect x={-20} y={-6} width={40} height={74} rx={6} fill={c} /><rect x={-15} y={0} width={30} height={60} rx={3} fill="#8ab4e0" opacity={0.6} /></g>;
  }
  const lengB = <Lengan x={r.bahuB[0]} y={r.bahuB[1]} lg={lgB} atas={r.atas} bawah={r.bawahL} ptangan={82} lebar={46 * B0.kurus} c={c} t={t} seed={seed + 3} lengan={B0.lengan} kurus={B0.kurus} />;
  const lengA = <Lengan x={r.bahuA[0]} y={r.bahuA[1]} lg={lgA} atas={r.atas} bawah={r.bawahL} ptangan={86} lebar={48 * B0.kurus} c={c} t={t} seed={seed + 1} lengan={B0.lengan} kurus={B0.kurus} />;
  return (<g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
    {cahaya}
    {rambutHantu(false)}
    {lengB}
    {kakiGb(KB, false)}
    {kakiGb(KA, true)}
    {kain()}
    <path d={halus(badan.map((q) => tb(q)))} fill={c} />
    {/* ujung baju berkibar di pinggang belakang */}
    <path d={`M ${tb([-66 * L, 30])[0]} ${tb([-66 * L, 30])[1]} q ${-12 + 5 * sn(t * 2.2 + seed) - 8 * aw} 18 ${-24 + 7 * sn(t * 2.2 + seed) - 8 * aw} 20 L ${tb([-34, 40])[0]} ${tb([-34, 40])[1]} Z`} fill={c} />
    {kemeja}
    {selempang}
    <path d={`M ${leher[0] - 30} ${leher[1] + 34} L ${leher[0] + 26} ${leher[1] + 30} L ${kp[0] + 12} ${kp[1] + 40} L ${kp[0] - 36} ${kp[1] + 40} Z`} fill={c} />
    <g transform={`translate(${kp[0]} ${kp[1]}) rotate(${ang}) scale(${r.kz})`}>
      <path d={kepalaD} fill={c} />
      {u < 0.6 && rambut()}
      {u >= 0.6 && <g>{rambut()}<path d={kepalaD} fill={c} /></g>}
      {wajah && u < 0.4 && <g opacity={1 - u * 2.5}>{wajah}</g>}
      {rambutHantu(true)}
    </g>
    {lengA}
    {benda}
    {basah > 0 && Array.from({ length: 4 }, (_, i) => { const per = 0.9 + 0.5 * R(i, seed), uu = ((t + per * R(i, seed + 1) * 2) % per) / per, gx = mix(-40, 60, R(i, seed + 2)), gy0 = -60 + 40 * R(i, 4);
      return <ellipse key={`t${i}`} cx={gx} cy={gy0 + 260 * uu * uu} rx={3} ry={4 + 6 * uu} fill="#ece4d6" opacity={0.7 * basah * (1 - uu * 0.6)} />; })}
    {gemetar > 0 && null}
  </g>);
};

/** sosok dari depan/belakang (simetris), untuk shot dari belakang tokoh atau POV hantu: kepala, bahu, lengan, kaki */
export const SosokDepan: React.FC<{ x: number; y: number; s?: number; t: number; jenis: Jenis; c?: string; seed?: number; belakang?: boolean; noleh?: number; condong?: number; lenganA?: number; lenganB?: number; tekukA?: number; tekukB?: number; basah?: number; tangis?: number; tinggiKursi?: number; duduk?: number; bawaA?: React.ReactNode }> = ({ x, y, s = 1, t, jenis, c = HITAM, seed = 0, belakang = false, noleh = 0, condong = 0, lenganA = 6, lenganB = 6, tekukA = 6, tekukB = 6, basah = 0, tangis = 0, duduk = 0, bawaA }) => {
  const B0 = BENTUK[jenis], L = B0.lebar, du = sm(cl(duduk)), aw = hembus(t, x, 0.25, seed);
  const napas = 3 * sn(t * 1.6 + seed) + tangis * 9 * Math.max(0, sn(t * 8)), hy = mix(-500, -250, du);
  const bahu = hy - 300 - napas, kp: Pt = [noleh * 18 + 3 * sn(t * 0.7 + seed), bahu - 100 * B0.kepala];
  const lengan = (sisi: 1 | -1, a: number, tk: number, bawa?: React.ReactNode) => { const b: Pt = [sisi * 80 * L, bahu + 20], siku = maju(b, 180, sisi * a), pg = maju(siku, 170, sisi * (a + tk)), ang = sisi * (a + tk);
    return <g><path d={`M ${b[0]} ${b[1]} L ${siku[0]} ${siku[1]}`} stroke={c} strokeWidth={50 * B0.kurus} strokeLinecap="round" fill="none" /><path d={`M ${siku[0]} ${siku[1]} L ${pg[0]} ${pg[1]}`} stroke={c} strokeWidth={40 * B0.kurus} strokeLinecap="round" fill="none" />
      <g transform={`translate(${pg[0]} ${pg[1]}) rotate(${-ang})`}><ellipse cx={0} cy={34} rx={22} ry={40} fill={c} />{bawa}</g></g>; };
  return (<g transform={`translate(${x} ${y}) scale(${s}) rotate(${condong} 0 ${hy})`} fill={c}>
    {jenis === 'hantu' && <path d={`M -70 ${bahu - 120} Q -110 ${bahu + 200} ${-90 + 20 * aw} ${bahu + 460} L ${90 + 20 * aw} ${bahu + 460} Q 110 ${bahu + 200} 70 ${bahu - 120} Z`} />}
    {du < 0.5 ? <g>
      <path d={`M ${-70 * L} ${hy} L ${-60 * L} -20 L ${-20} -20 L -8 ${hy + 60} L 8 ${hy + 60} L 20 -20 L ${60 * L} -20 L ${70 * L} ${hy} Z`} />
      <ellipse cx={-48 * L} cy={-10} rx={40} ry={16} /><ellipse cx={48 * L} cy={-10} rx={40} ry={16} />
      {(B0.bawah === 'sarung' || B0.bawah === 'jarik') && <path d={`M ${-82 * L} ${hy - 20} L ${82 * L} ${hy - 20} Q ${96 * L + 10 * aw} ${-200} ${84 * L + 14 * aw} -24 L ${-84 * L + 14 * aw} -24 Q ${-96 * L + 10 * aw} -200 ${-82 * L} ${hy - 20} Z`} />}
    </g> : <g><path d={`M ${-150 * L} ${hy + 30} Q 0 ${hy + 60} ${150 * L} ${hy + 30} L ${130 * L} ${hy - 20} L ${-130 * L} ${hy - 20} Z`} /><ellipse cx={-110 * L} cy={hy + 26} rx={50} ry={30} /><ellipse cx={110 * L} cy={hy + 26} rx={50} ry={30} /></g>}
    <path d={halus([[-86 * L, hy + 20], [86 * L, hy + 20], [96 * L + 20 * B0.perut, hy - 120], [100 * L, bahu + 40], [70 * L, bahu - 6], [0, bahu - 18], [-70 * L, bahu - 6], [-100 * L, bahu + 40], [-96 * L - 20 * B0.perut, hy - 120]])} />
    {lengan(-1, lenganB, tekukB)}{lengan(1, lenganA, tekukA, bawaA)}
    {jenis === 'udin' && <path d={`M ${70 * L} ${bahu - 4} L ${-80 * L} ${hy + 10} L ${-60 * L} ${hy + 40} L ${90 * L} ${bahu + 30} Z`} />}
    <rect x={-26} y={bahu - 40} width={52} height={50} />
    <g transform={`translate(${kp[0]} ${kp[1]})`}>
      <ellipse cx={0} cy={0} rx={62 * B0.kepala} ry={78 * B0.kepala} />
      <ellipse cx={-62 * B0.kepala} cy={6} rx={12} ry={20} /><ellipse cx={62 * B0.kepala} cy={6} rx={12} ry={20} />
      {jenis === 'jaka' && Array.from({ length: 14 }, (_, i) => { const xx = -60 + i * 9; return <path key={i} d={`M ${xx} -20 q ${belakang ? 0 : -4} ${50 + 20 * R(i, 3)} ${(basah ? 1 : 4) * sn(t * 1.3 + i) + aw * 4} ${86 + 30 * R(i, 4)}`} stroke={c} strokeWidth={9} fill="none" strokeLinecap="round" />; })}
      {jenis === 'udin' && <path d="M -64 -10 C -66 -80 -30 -100 0 -100 C 30 -100 66 -80 64 -10 Z" />}
      {jenis === 'hantu' && Array.from({ length: 20 }, (_, i) => { const xx = -64 + i * 6.7; return <path key={i} d={`M ${xx} -70 q ${-6 + 12 * R(i, 5)} 200 ${(xx * 0.4) + 10 * sn(t * 0.8 + i) + 12 * aw} ${380 + 60 * R(i, 6)}`} stroke={c} strokeWidth={8} fill="none" strokeLinecap="round" />; })}
    </g>
    {basah > 0 && Array.from({ length: 5 }, (_, i) => { const per = 0.9 + 0.5 * R(i, seed), uu = ((t + per * R(i, seed + 1) * 2) % per) / per; return <ellipse key={`t${i}`} cx={-80 + 160 * R(i, 7)} cy={hy + 20 + 300 * uu * uu} rx={3} ry={4 + 6 * uu} fill="#ece4d6" opacity={0.7 * basah * (1 - uu * 0.6)} />; })}
  </g>);
};

export const POSE_SENTER: Pose = { A: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.6, 0.3], ga: 100 }, B: { b: -4, s: 14, g: 4, h: 'santai' }, angguk: 2, miring: 0, condong: 4 };
export const POSE_SENTER_TINGGI: Pose = { A: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.7, 0.05], ga: 110 }, B: { b: -4, s: 14, g: 4, h: 'santai' }, angguk: -2, miring: 0, condong: 2 };
export const POSE_OBOR: Pose = { A: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.46, 0.06], ga: 160 }, B: { b: -6, s: 12, g: 4, h: 'santai' }, angguk: 4, miring: 0, condong: 2 };
export const POSE_TELEPON: Pose = { A: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.22, -0.32], ga: 200 }, B: { b: 2, s: 20, g: 4, h: 'santai' }, angguk: 6, miring: 0, condong: 4 };
export const POSE_PANGGIL: Pose = { A: { b: 0, s: 0, g: 0, h: 'terbuka', ke: [0.36, -0.12], ga: 170 }, B: { b: 0, s: 0, g: 0, h: 'santai', ke: [0.3, 0.1], ga: 150 }, angguk: -8, miring: 0, condong: 0 };
export const POSE_PELUK_LUTUT: Pose = { A: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.62, 0.42], ga: 120 }, B: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.56, 0.46], ga: 120 }, angguk: 14, miring: 0, condong: 14 };
export const POSE_TERTAWA: Pose = { A: { b: 0, s: 0, g: 0, h: 'kepal', ke: [0.3, 0.42], ga: 60 }, B: { b: 10, s: 30, g: 0, h: 'terbuka' }, angguk: -16, miring: 0, condong: -10 };
export type { Lg };
