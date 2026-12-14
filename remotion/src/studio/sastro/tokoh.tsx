import React from 'react';
import { R, sn } from '../sareupna/alat';
import { HITAM } from './alat';
const angin = (t: number, seed = 0, kuat = 1) => kuat * (0.6 * sn(t * 0.8 + seed) + 0.3 * sn(t * 1.9 + seed * 1.7) + 0.1 * sn(t * 4.1 + seed * 3.1));

// Tokoh baru "Kuburan di Belakang Rumah": Pak Sastro, Wawan (anak sulung), Ibu, dukun tua, anak-anak di ruang bawah tanah,
// dan anak kampung. Rangka langkah (kaki menapak tanpa tergelincir, siklus jalan/lari dari pose kunci) disalin dari mesin
// tokoh Lampor; kepala, rambut, busana, proporsi dan tokohnya semua baru. Menghadap kanan, dibalik dengan dir.
// Satuan: tinggi orang dewasa = 1000 pada s = 1.
export type Jenis = 'sastro' | 'wawan' | 'ibu' | 'dukun' | 'bocah' | 'anakDesa';
export type SosokP = {
  x: number; y: number; s?: number; t: number; dir?: 1 | -1; jenis: Jenis;
  gerak?: 'diam' | 'jalan' | 'lari'; laju?: number;
  /** 0 = menghadap dir, 0.5 = menghadap kamera, 1 = menghadap ke belakang */
  noleh?: number;
  /** angguk kepala (derajat, negatif = menengadah) */
  angguk?: number; condong?: number;
  /** lengan depan (A) dan belakang (B): [sudut bahu, tekuk siku] derajat (0 = lurus ke bawah, + = ke depan) */
  lenganA?: [number, number]; lenganB?: [number, number];
  /** 0 = berdiri, 1 = duduk di bangku (boleh di antaranya untuk bangkit) */
  duduk?: number; angin?: number; seed?: number;
  /** ibu: 0..1 wujud asli mulai tampak (rambut terurai, jari memanjang) */
  ubah?: number;
  /** mulut terbuka (siluet besar) 0..1 */
  mulut?: number;
  /** mata menyipit 0..1 (hanya terlihat di ukuran besar) */
  sipit?: number;
  /** benda di tangan (digambar di pergelangan, sumbu y searah lengan bawah) */
  bawaA?: React.ReactNode; bawaB?: React.ReactNode; warna?: string;
  /** jarak tempuh di layar (px). Bila diisi, fase langkah dihitung dari jarak sehingga kaki yang menapak tidak tergelincir;
   *  set harus menggeser x tokoh sejauh jarak yang sama. */
  jarak?: number;
  /** fase siklus langkah langsung (1 = satu siklus dua langkah), dipakai bila jarak tidak cocok (mis. berlari menjauh) */
  fase?: number;
  /** pengali panjang langkah (bawaan 1); langkah pendek = kaki lebih cepat untuk kecepatan yang sama */
  pjLangkah?: number;
  /** 1 = melangkah penuh, 0 = berdiri (untuk berhenti pelan) */
  langkah?: number;
};

type Prop = { r: number; kc: number; bahu: number; pinggul: number; paha: number; betis: number; lenAtas: number; lenBawah: number; tbKaki: number; tbLengan: number; dada: number };
const PROP: Record<Jenis, Prop> = {
  sastro: { r: 64, kc: -918, bahu: -826, pinggul: -512, paha: 252, betis: 238, lenAtas: 194, lenBawah: 184, tbKaki: 54, tbLengan: 42, dada: 86 },
  wawan: { r: 58, kc: -936, bahu: -846, pinggul: -530, paha: 266, betis: 252, lenAtas: 200, lenBawah: 190, tbKaki: 40, tbLengan: 31, dada: 64 },
  ibu: { r: 56, kc: -930, bahu: -842, pinggul: -528, paha: 258, betis: 244, lenAtas: 196, lenBawah: 186, tbKaki: 38, tbLengan: 28, dada: 60 },
  dukun: { r: 60, kc: -898, bahu: -812, pinggul: -506, paha: 248, betis: 236, lenAtas: 190, lenBawah: 180, tbKaki: 38, tbLengan: 29, dada: 58 },
  bocah: { r: 76, kc: -900, bahu: -784, pinggul: -480, paha: 228, betis: 210, lenAtas: 164, lenBawah: 156, tbKaki: 40, tbLengan: 30, dada: 56 },
  anakDesa: { r: 78, kc: -900, bahu: -780, pinggul: -478, paha: 230, betis: 210, lenAtas: 166, lenBawah: 158, tbKaki: 46, tbLengan: 36, dada: 62 },
};
const rad = (d: number) => (d * Math.PI) / 180;
type P = [number, number];
const add = (a: P, l: number, ang: number): P => [a[0] + l * Math.sin(ang), a[1] + l * Math.cos(ang)];
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const cl01 = (v: number) => Math.min(1, Math.max(0, v));
const smt = (v: number) => { const x = cl01(v); return x * x * (3 - 2 * x); };
/** gaya langkah (dalam panjang kaki): S = jarak tempuh kaki selama menapak, beta = porsi siklus kaki menapak,
 *  H = tinggi pinggul, bob = naik-turun pinggul, angkat = tinggi angkat kaki ayun */
/** kurva Hermite melalui titik [v, nilai] (v naik), tangen Catmull-Rom */
const kurva = (pts: number[][], v: number) => { let i = 0; while (i < pts.length - 2 && v > pts[i + 1][0]) i++;
  const tg = (k: number) => { const a = pts[Math.max(0, k - 1)], b = pts[Math.min(pts.length - 1, k + 1)]; return (b[1] - a[1]) / Math.max(1e-6, b[0] - a[0]); };
  const [v0, y0] = pts[i], [v1, y1] = pts[i + 1], h = v1 - v0, x = Math.min(1, Math.max(0, (v - v0) / h)), m0 = tg(i) * h, m1 = tg(i + 1) * h;
  return (2 * x ** 3 - 3 * x ** 2 + 1) * y0 + (x ** 3 - 2 * x ** 2 + x) * m0 + (-2 * x ** 3 + 3 * x ** 2) * y1 + (x ** 3 - x ** 2) * m1; };
const GAYA = { jalan: { S: 0.56, beta: 0.62, H: 0.962, bob: 0.012, angkat: 0.1 }, lari: { S: 0.8, beta: 0.36, H: 0.95, bob: 0.028, angkat: 0.32 } };
/** jarak layar satu siklus (dua langkah) pada skala s, untuk menyelaraskan geser x set dengan langkah */
/** SIKLUS LARI standar animasi, satu kaki, q dari saat mendarat (0):
 *  kontak (ujung telapak menyentuh, lutut sedikit tekuk, kaki hampir di bawah pinggul) → turun (badan terendah, telapak rata)
 *  → tolak (kaki lurus di belakang, ujung kaki menolak) → MELAYANG (kedua kaki di udara) → tumit menendang ke pantat
 *  → lutut terdorong tinggi ke depan → betis menjulur → kontak lagi. th = sudut paha dari tegak (+ ke depan), fl = tekuk lutut,
 *  fw = sudut telapak terhadap tanah (+ ujung naik). Semua derajat. Ujung kaki selalu menunjuk ke arah lari. */
const TAPAK_LARI = 0.32;
const KUNCI_LARI = { q: [0, 0.1, 0.32, 0.45, 0.6, 0.76, 0.9],
  th: [24, 6, -30, -22, 22, 62, 46], fl: [22, 44, 12, 90, 128, 108, 46], fw: [-8, 0, -52, -118, -112, -58, -8] };
/** SIKLUS JALAN standar: kontak tumit (ujung kaki naik) → turun (telapak rata, lutut menyerap) → passing (kaki tumpu lurus di
 *  bawah badan, badan tertinggi) → tumit naik → ujung kaki menolak → kaki ayun: lutut maju, telapak terangkat sedikit → menjulur → kontak. */
const TAPAK_JALAN = 0.6;
const KUNCI_JALAN = { q: [0, 0.1, 0.3, 0.5, 0.6, 0.7, 0.8, 0.92],
  th: [24, 19, 1, -15, -18, -6, 14, 26], fl: [3, 16, 3, 7, 26, 42, 34, 10], fw: [15, 0, 0, -10, -30, -20, -4, 9] };
const kunciSiklus = (arr: number[], q: number, K: { q: number[] } = KUNCI_LARI) => { const Q = K.q, n = Q.length, pts: number[][] = [];
  for (let k = -2; k < n + 2; k++) { const i = ((k % n) + n) % n, w = Math.floor(k / n); pts.push([Q[i] + w, arr[i]]); }
  return kurva(pts, ((q % 1) + 1) % 1); };
const putar = (v: P, deg: number): P => { const a = rad(-deg); return [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)]; };
/** pose satu kaki lari relatif pinggul (0,0); toe = titik bawah ujung telapak */
const poseLari = (pr: { paha: number; betis: number }, q: number, lk = 1) => {
  const th = rad(kunciSiklus(KUNCI_LARI.th, q) * lk), fl = rad(kunciSiklus(KUNCI_LARI.fl, q) * lk + 6 * (1 - lk));
  const qq = ((q % 1) + 1) % 1; let fw = kunciSiklus(KUNCI_LARI.fw, q) * lk; if (qq < TAPAK_LARI) fw = Math.min(0, fw);
  const lut = add([0, 0], pr.paha, th), tm = add(lut, pr.betis, th - fl), t2 = putar([64, 24], fw);
  return { lut, tm, paha: th, fw, toe: [tm[0] + t2[0], tm[1] + t2[1]] as P }; };
const LTEL = 86; // panjang alas telapak (tumit ke ujung)
const poseJalan = (pr: { paha: number; betis: number }, q: number, lk = 1) => {
  const th = rad(kunciSiklus(KUNCI_JALAN.th, q, KUNCI_JALAN) * lk), fl = rad(kunciSiklus(KUNCI_JALAN.fl, q, KUNCI_JALAN) * lk + 3 * (1 - lk));
  const fw = kunciSiklus(KUNCI_JALAN.fw, q, KUNCI_JALAN) * lk;
  const lut = add([0, 0], pr.paha, th), tm = add(lut, pr.betis, th - fl), hb = putar([-22, 24], fw), tb = putar([64, 24], fw);
  const heel: P = [tm[0] + hb[0], tm[1] + hb[1]], toe: P = [tm[0] + tb[0], tm[1] + tb[1]];
  // titik tumpu: tumit saat ujung kaki naik, ujung kaki saat tumit naik; 'vh' = letak tumit bila telapak rata (untuk mengunci di tanah)
  const yTumpu = fw >= 0 ? heel[1] : toe[1], vh = fw >= 0 ? heel[0] : toe[0] - LTEL;
  return { lut, tm, paha: th, fw, yTumpu, vh }; };
const panjangJalan = (pr: { paha: number; betis: number }) => (poseJalan(pr, 0).vh - poseJalan(pr, 0.5).vh) / 0.5;
const panjangLari = (pr: { paha: number; betis: number }) => (poseLari(pr, 0).toe[0] - poseLari(pr, TAPAK_LARI).toe[0]) / TAPAK_LARI;
export const siklusLangkah = (jenis: Jenis, gerak: 'jalan' | 'lari', s: number, pj = 1) => { const pr = PROP[jenis], G = GAYA[gerak];
  return gerak === 'lari' ? panjangLari(pr) * s : panjangJalan(pr) * s; };

/** Kepala profil. n = cos(π·noleh): 1 = hidung ke kanan, -1 = ke kiri, 0 = menghadap kamera (tanpa hidung). */
/** Kepala profil. n = cos(π·noleh): 1 = hidung ke kanan, -1 = ke kiri, 0 = menghadap kamera (tanpa hidung). */
const Kepala: React.FC<{ r: number; n: number; jenis: Jenis; t: number; aw: number; seed: number; c: string; sipit: number; ubah: number; mulut: number }> = ({ r, n, jenis, t, aw, seed, c, sipit, ubah, mulut }) => {
  const sg = n >= 0 ? 1 : -1, m = Math.abs(n), X = (v: number) => sg * v;
  const E = (base: number, more: number) => X(base * (0.5 + 0.5 * m) + more * m);
  const bel = -sg, tua = jenis === 'dukun', kecil = jenis === 'bocah' || jenis === 'anakDesa';
  // profil: dahi, pangkal hidung, hidung (Sastro pesek lebar, Wawan mancung tipis, dukun bengkok), bibir, dagu
  const hd = jenis === 'sastro' ? 0.4 : jenis === 'dukun' ? 0.5 : jenis === 'wawan' ? 0.36 : kecil ? 0.22 : 0.3;
  const rah = mulut * r * 0.25, dg = jenis === 'sastro' ? 1.08 : tua ? 0.86 : 1;
  const wajah = `M ${X(r * 0.1)} ${-r * 1.0} C ${E(r * 0.6, 0)} ${-r * 1.0} ${E(r * 0.86, r * 0.03)} ${-r * 0.66} ${E(r * 0.9, r * 0.06)} ${-r * 0.32}
    C ${E(r * 0.93, r * 0.16)} ${-r * 0.12} ${E(r * 0.97, r * hd)} ${r * 0.1} ${E(r * 0.96, r * (hd - 0.06))} ${r * 0.18} L ${E(r * 0.94, r * 0.05)} ${r * 0.27}
    L ${E(r * 0.96, r * 0.12)} ${r * 0.36} L ${E(r * 0.92, r * 0.04)} ${r * 0.44 + rah * 0.5} L ${E(r * 0.95, r * 0.1)} ${r * 0.54 + rah}
    C ${E(r * 0.93 * dg, r * 0.1)} ${r * 0.76 + rah} ${E(r * 0.7 * dg, r * 0.05)} ${r * 0.9 * dg + rah} ${X(r * 0.36)} ${r * 0.95 * dg + rah} L ${X(-r * 0.14)} ${r * 0.86} Z`;
  const el: React.ReactNode[] = [], dep: React.ReactNode[] = [];
  if (jenis === 'sastro') {
    // rambut ikal pendek tebal, jambang turun ke rahang; kumis tebal melengkung
    for (let i = 0; i < 11; i++) { const a = -3.0 + i * 0.36, x0 = Math.cos(a) * r, y0 = Math.sin(a) * r, w = aw * 3 + 1.5 * sn(t * 2.1 + i);
      el.push(<circle key={i} cx={x0 * 1.02 + bel * 5 + w} cy={y0 * 1.02 - 6} r={r * (0.26 + 0.06 * R(i, seed))} fill={c} />); }
    el.push(<path key="jb" d={`M ${X(-r * 0.1)} ${-r * 0.5} L ${X(r * 0.32)} ${-r * 0.5} L ${X(r * 0.2)} ${r * 0.5} L ${X(-r * 0.1)} ${r * 0.4} Z`} fill={c} />);
    dep.push(<path key="km" d={`M ${E(r * 0.92, r * 0.16)} ${r * 0.3} C ${E(r * 0.98, r * 0.26)} ${r * 0.42} ${E(r * 0.8, r * 0.2)} ${r * 0.5} ${E(r * 0.62, r * 0.08)} ${r * 0.46} L ${E(r * 0.7, r * 0.1)} ${r * 0.32} Z`} fill={c} opacity={m > 0.2 ? 1 : 0} />);
  } else if (jenis === 'wawan') {
    // rambut tebal belah samping, poni panjang jatuh ke dahi dan ikut bergoyang
    const sw = aw * 8 + 3 * sn(t * 1.7 + seed);
    el.push(<path key="rb" d={`M ${X(-r * 1.08)} ${r * 0.1} C ${X(-r * 1.3)} ${-r * 1.2} ${X(r * 0.2)} ${-r * 1.5} ${X(r * 0.92)} ${-r * 0.88} L ${X(r * 1.08) + sw} ${-r * 0.42} L ${X(r * 0.74) + sw * 0.6} ${-r * 0.6} L ${X(r * 0.8) + sw} ${-r * 0.2} L ${X(r * 0.42)} ${-r * 0.62} C ${X(-r * 0.1)} ${-r * 0.55} ${X(-r * 0.6)} ${-r * 0.3} ${X(-r * 0.8)} ${r * 0.2} Z`} fill={c} />);
    for (let i = 0; i < 5; i++) el.push(<path key={'h' + i} d={`M ${X(-r * (0.2 + i * 0.22))} ${-r * 1.08} q ${X(-r * 0.3) + sw * 0.3} ${-r * 0.18} ${X(-r * 0.5) + sw * 0.5} ${r * 0.08}`} stroke={c} strokeWidth={r * 0.12} fill="none" strokeLinecap="round" />);
  } else if (jenis === 'ibu') {
    // sanggul konde bulat di tengkuk dengan tusuk konde; saat wujud asli muncul, sanggul lepas dan rambut terurai panjang
    const sw = aw * 16 + 5 * sn(t * 0.7 + seed), u = ubah;
    if (u < 0.95) { el.push(<ellipse key="kd" cx={X(-r * 0.9)} cy={-r * 0.05} rx={r * 0.5 * (1 - u * 0.5)} ry={r * 0.42 * (1 - u * 0.5)} fill={c} />);
      el.push(<path key="ts" d={`M ${X(-r * 1.4)} ${-r * 0.45} L ${X(-r * 0.4)} ${r * 0.3}`} stroke={c} strokeWidth={r * 0.06} />); }
    el.push(<path key="ra" d={`M ${X(-r * 1.0)} ${r * 0.2} C ${X(-r * 1.25)} ${-r * 1.1} ${X(r * 0.3)} ${-r * 1.4} ${X(r * 0.9)} ${-r * 0.7} C ${X(r * 0.3)} ${-r * 0.86} ${X(-r * 0.4)} ${-r * 0.7} ${X(-r * 0.7)} ${r * 0.1} Z`} fill={c} />);
    if (u > 0) { const pj = r * (2 + u * 7);
      for (let i = 0; i < 9; i++) { const x0 = X(-r * (0.3 + i * 0.1)), s2 = sw * (1 + i * 0.1) + 10 * sn(t * 1.3 + i * 1.7) * u;
        el.push(<path key={'u' + i} d={`M ${x0} ${-r * 0.8} C ${x0 + bel * r * 0.6 + s2 * 0.3} ${pj * 0.3} ${x0 + bel * r * 0.4 + s2 * 0.7} ${pj * 0.7} ${x0 + bel * r * 0.2 + s2} ${pj * (0.8 + 0.3 * R(i, seed))}`} stroke={c} strokeWidth={r * (0.12 + 0.1 * R(i, 3))} fill="none" strokeLinecap="round" opacity={Math.min(1, u * 2)} />); } }
  } else if (jenis === 'dukun') {
    // rambut gimbal panjang terikat kain di dahi (ujung kain berkibar), jenggot runcing panjang
    const sw = aw * 12 + 4 * sn(t * 0.8 + seed);
    for (let i = 0; i < 7; i++) { const x0 = X(-r * (0.2 + i * 0.15)), L = r * (2.2 + R(i, seed + 4) * 1.4);
      el.push(<path key={'g' + i} d={`M ${x0} ${-r * 0.7} C ${x0 + bel * r * 0.5} ${L * 0.3} ${x0 + bel * r * 0.4 + sw * 0.5} ${L * 0.7} ${x0 + bel * r * 0.3 + sw} ${L}`} stroke={c} strokeWidth={r * 0.2} fill="none" strokeLinecap="round" />); }
    el.push(<circle key="tk" cx={X(-r * 0.1)} cy={-r * 0.35} r={r * 1.04} fill={c} />);
    el.push(<path key="ik" d={`M ${X(-r * 1.0)} ${-r * 0.62} L ${X(-r * 1.4) + sw} ${-r * 0.9} L ${X(-r * 1.9) + sw * 1.5} ${-r * 0.5} L ${X(-r * 1.3) + sw} ${-r * 0.4} L ${X(-r * 1.8) + sw * 1.6} ${-r * 0.05} L ${X(-r * 0.95)} ${-r * 0.4} Z`} fill={c} />);
    dep.push(<path key="jg" d={`M ${E(r * 0.9, r * 0.1)} ${r * 0.56} C ${E(r * 0.9, r * 0.12)} ${r * 1.1} ${X(r * 0.6) + aw * 5} ${r * 1.7} ${X(r * 0.45) + aw * 10} ${r * 2.3} L ${X(r * 0.25) + aw * 7} ${r * 1.5} L ${X(r * 0.05)} ${r * 0.8} Z`} fill={c} opacity={m > 0.2 ? 1 : 0} />);
  } else if (jenis === 'bocah') {
    // rambut panjang kusut tak terurus, ujung tak rata, menjuntai ke bahu dan menutup sebagian wajah
    const sw = aw * 6 + 3 * sn(t * 0.9 + seed);
    for (let i = 0; i < 12; i++) { const a = -3.1 + i * 0.3, x0 = Math.cos(a) * r * 0.9, L = r * (0.9 + R(i, seed + 2) * 1.1);
      el.push(<path key={i} d={`M ${x0} ${-r * 0.6} C ${x0 * 1.3} ${-r * 0.2} ${x0 * 1.25 + sw * 0.5} ${L * 0.5} ${x0 * 1.2 + sw} ${L}`} stroke={c} strokeWidth={r * (0.16 + 0.08 * R(i, seed))} fill="none" strokeLinecap="round" />); }
    el.push(<ellipse key="m" cx={X(-r * 0.1)} cy={-r * 0.4} rx={r * 1.12} ry={r * 0.95} fill={c} />);
    dep.push(<path key="d" d={`M ${X(r * 0.2)} ${-r * 0.95} C ${X(r * 0.85)} ${-r * 0.7} ${X(r * 0.9) + sw * 0.4} ${-r * 0.1} ${X(r * 0.75) + sw} ${r * 0.4}`} stroke={c} strokeWidth={r * 0.14} fill="none" strokeLinecap="round" opacity={m > 0.2 ? 1 : 0} />);
  } else {
    // anak kampung: rambut cepak
    el.push(<path key="cp" d={`M ${X(-r * 1.02)} ${-r * 0.1} C ${X(-r * 1.1)} ${-r * 1.18} ${X(r * 0.4)} ${-r * 1.3} ${X(r * 0.92)} ${-r * 0.62} L ${X(r * 0.6)} ${-r * 0.7} C ${X(0)} ${-r * 0.8} ${X(-r * 0.6)} ${-r * 0.6} ${X(-r * 0.8)} ${r * 0.0} Z`} fill={c} />);
  }
  return (<g>
    {el}
    <circle cx={X(-r * 0.06) * m} cy={-r * 0.12} r={r} fill={c} />
    <path d={wajah} fill={c} />
    {m > 0.3 && <path d={`M ${X(-r * 0.12)} ${-r * 0.2} C ${X(-r * 0.3)} ${-r * 0.3} ${X(-r * 0.34)} ${r * 0.12} ${X(-r * 0.12)} ${r * 0.08}`} stroke="#000" strokeOpacity={0.35} strokeWidth={r * 0.06} fill="none" />}
    {m > 0.3 && <path d={`M ${E(r * 0.6, r * 0.06)} ${-r * 0.3} L ${E(r * 0.82, r * 0.06)} ${-r * (0.3 + 0.05 * (1 - sipit))}`} stroke="#3a2418" strokeWidth={r * (0.05 - 0.025 * sipit)} strokeLinecap="round" strokeOpacity={0.6} />}
    {dep}
  </g>);
};
export const Sosok: React.FC<SosokP> = (p) => {
  const { x, y, s = 1, t, dir = 1, jenis, gerak = 'diam', laju = 1, noleh = 0, seed = 0, warna = HITAM } = p, duduk = cl01(p.duduk ?? 0);
  const pr = PROP[jenis], c = warna;
  const lari = gerak === 'lari', jalan = gerak === 'jalan', bergerak = lari || jalan;
  const aw = angin(t, seed + 2, p.angin ?? 1) - (bergerak ? (lari ? 0.9 : 0.3) * (p.langkah ?? 1) : 0);
  const nafas = 5 * sn(t * 1.6 + seed);
  // ── siklus langkah: kaki menapak bergerak mundur lurus di tanah (tidak tergelincir), kaki ayun melengkung ke depan;
  // lutut dari IK dua ruas, tumit menapak lalu jinjit saat jalan, ujung kaki saja saat lari; pinggul naik-turun.
  const legL = pr.paha + pr.betis, G = GAYA[lari ? 'lari' : 'jalan'], lk = bergerak ? cl01(p.langkah ?? 1) : 0;
  const S = G.S * legL * (p.pjLangkah ?? 1) * lk, beta = G.beta;
  const u = p.fase ?? (p.jarak !== undefined ? p.jarak / Math.max(1e-3, s) / Math.max(1, lari ? panjangLari(pr) : panjangJalan(pr)) : t * (lari ? 1.4 : 0.95) * laju) + R(seed, 9) * 0.37;
  const ph = u * Math.PI * 2;
  const tapak = (v: number) => { // kaki di fase menapak v 0..1: kembalikan pergelangan dan sudut telapak (derajat, + = ujung naik)
    const heel = S / 2 - S * v; let ang: number, piv: P, rel: P;
    if (lari) { ang = (-10 - 34 * smt((v - 0.45) / 0.55)) * lk; piv = [heel + 82, 0]; rel = [-62, -24]; }
    else if (v < 0.14) { ang = 16 * (1 - v / 0.14) * lk; piv = [heel, 0]; rel = [20, -24]; }
    else { ang = -34 * smt((v - 0.66) / 0.34) * lk; piv = [heel + 82, 0]; rel = [-62, -24]; }
    const a = rad(-ang); return { A: [piv[0] + rel[0] * Math.cos(a) - rel[1] * Math.sin(a), piv[1] + rel[0] * Math.sin(a) + rel[1] * Math.cos(a)] as P, ang };
  };
  const kakiPada = (uu: number) => { const q = ((uu % 1) + 1) % 1;
    if (q < beta) return { ...tapak(q / beta), naik: 0 };
    const v = (q - beta) / (1 - beta), a0 = tapak(1), a1 = tapak(0), e = lari ? Math.pow(smt(v), 1.25) : smt(v);
    const naik = G.angkat * legL * lk * Math.sin(Math.PI * Math.pow(v, lari ? 0.7 : 0.9));
    return { A: [mx(a0.A[0], a1.A[0], e), mx(a0.A[1], a1.A[1], v) - naik] as P, ang: mx(a0.ang, a1.ang + (lari ? 0 : 6 * lk), smt(v)) + (lari ? -10 * Math.sin(Math.PI * v) * lk : 0), naik };
  };
  // tinggi pinggul: jalan paling tinggi saat kaki menapak di tengah, lari paling rendah saat menapak dan melayang di antara langkah
  const hipH = 24 + legL * (mx(0.99, G.H, lk) + (lari ? -1 : 1) * G.bob * lk * Math.cos(4 * Math.PI * (u - beta / 2)));
  const hip: P = [0, pr.pinggul], tanah = pr.pinggul + hipH;
  const ik = (A0: P): { lut: P; tm: P; paha: number } => { const A: P = [A0[0], tanah + A0[1]], dx = A[0] - hip[0], dy = A[1] - hip[1];
    const dd = Math.min(Math.max(Math.hypot(dx, dy), Math.abs(pr.paha - pr.betis) + 1), (pr.paha + pr.betis) * 0.999), phi = Math.atan2(dx, dy);
    const al = Math.acos(Math.min(1, Math.max(-1, (pr.paha ** 2 + dd ** 2 - pr.betis ** 2) / (2 * pr.paha * dd)))), ang = phi + al, lut = add(hip, pr.paha, ang);
    return { lut, tm: add(lut, pr.betis, Math.atan2(A[0] - lut[0], A[1] - lut[1])), paha: ang }; };
  let aD: number, aB: number, lD: P, lB: P, tD: P, tB: P, fD = 0, fB = 0, bob: number, dxb = 0;
  if (lari) {
    const PD = poseLari(pr, u, lk), PB = poseLari(pr, u + 0.5, lk), T = TAPAK_LARI, h0 = pr.pinggul;
    const sh = (q: P): P => [hip[0] + q[0], hip[1] + q[1]];
    aD = PD.paha; aB = PB.paha; lD = sh(PD.lut); lB = sh(PB.lut); tD = sh(PD.tm); tB = sh(PB.tm); fD = PD.fw; fB = PB.fw;
    const qa = ((u % 1) + 1) % 1;
    // kaki yang menapak: ujung telapak dikunci di tanah dan bergerak mundur lurus (tidak meluncur); badan sedikit maju-mundur
    const tapakDi = (P: ReturnType<typeof poseLari>, q: number) => { const a = poseLari(pr, 0, lk).toe[0], b = poseLari(pr, T, lk).toe[0];
      dxb = mx(a, b, q / T) - P.toe[0]; return -(h0 + P.toe[1]); };
    const yKontak = -(h0 + poseLari(pr, 0, lk).toe[1]), yTolak = -(h0 + poseLari(pr, T, lk).toe[1]);
    const layang = (x: number) => mx(yTolak, yKontak, x) - 0.075 * legL * lk * 4 * x * (1 - x);
    if (qa < T) bob = tapakDi(PD, qa);
    else if (qa < 0.5) bob = layang((qa - T) / (0.5 - T));
    else if (qa < 0.5 + T) bob = tapakDi(PB, qa - 0.5);
    else bob = layang((qa - 0.5 - T) / (0.5 - T));
  } else if (jalan) {
    const PD = poseJalan(pr, u, lk), PB = poseJalan(pr, u + 0.5, lk), h0 = pr.pinggul, T = TAPAK_JALAN;
    const sh = (q: P): P => [hip[0] + q[0], hip[1] + q[1]];
    aD = PD.paha; aB = PB.paha; lD = sh(PD.lut); lB = sh(PB.lut); tD = sh(PD.tm); tB = sh(PB.tm); fD = PD.fw; fB = PB.fw;
    const qa = ((u % 1) + 1) % 1, qb = (qa + 0.5) % 1;
    // tinggi badan: kaki yang menapak menyentuh tanah (saat dua kaki menapak, ambil yang terendah)
    let yMax = -1e9; if (qa < T) yMax = Math.max(yMax, PD.yTumpu); if (qb < T) yMax = Math.max(yMax, PB.yTumpu); bob = -(h0 + yMax);
    // telapak tumpu utama dikunci di tanah: bergerak mundur lurus, badan maju sedikit tidak rata seperti aslinya
    const a = poseJalan(pr, 0, lk).vh, b = poseJalan(pr, 0.5, lk).vh;
    dxb = qa < 0.5 ? mx(a, b, qa / 0.5) - PD.vh : mx(a, b, qb / 0.5) - PB.vh;
  } else if (bergerak) {
    // lari: kaki ayun memakai sudut kunci seperti lari sungguhan — setelah ujung kaki menolak, tumit menendang ke belakang
    // mendekati pantat, lutut lalu terdorong tinggi ke depan, betis menjulur meraih tanah, lalu mendarat di ujung telapak.
    const sendi = (uu: number) => { const q = ((uu % 1) + 1) % 1, K = kakiPada(uu);
      if (!lari || q < beta) { const j = ik(K.A); return { ...j, ang: K.ang }; }
      const v = (q - beta) / (1 - beta), j0 = ik(tapak(1).A), j1 = ik(tapak(0).A), a0 = tapak(1).ang, a1 = tapak(0).ang;
      const betisA = (j: { lut: P; tm: P }) => Math.atan2(j.tm[0] - j.lut[0], j.tm[1] - j.lut[1]);
      const b0 = betisA(j0), b1 = betisA(j1), d = (x: number) => (x * Math.PI) / 180, kk = lk;
      const th = kurva([[0, j0.paha], [0.18, mx(j0.paha, d(-6), kk)], [0.42, mx(j0.paha, d(40), kk)], [0.65, mx(j1.paha, d(70), kk)], [0.85, mx(j1.paha, d(44), kk)], [1, j1.paha]], v);
      const fl = kurva([[0, j0.paha - b0], [0.18, mx(j0.paha - b0, d(128), kk)], [0.42, mx(j0.paha - b0, d(135), kk)], [0.65, mx(j1.paha - b1, d(95), kk)], [0.85, mx(j1.paha - b1, d(28), kk)], [1, j1.paha - b1]], v);
      const pf = kurva([[0, (b0 * 180) / Math.PI - a0], [0.18, 42], [0.42, 30], [0.65, 14], [0.85, 4], [1, (b1 * 180) / Math.PI - a1]], v);
      const lut = add(hip, pr.paha, th), tm = add(lut, pr.betis, th - fl); return { lut, tm, paha: th, ang: ((th - fl) * 180) / Math.PI - pf }; };
    const jD = sendi(u), jB = sendi(u + 0.5);
    aD = jD.paha; aB = jB.paha; lD = jD.lut; lB = jB.lut; tD = jD.tm; tB = jB.tm; fD = jD.ang; fB = jB.ang; bob = -tanah;
  } else {
    aD = 0.05; aB = -0.04; let bD = 0.05, bB = 0.05;
    if (duduk > 0) { const e = smt(duduk); aD = mx(aD, 1.52, e); aB = mx(aB, 1.45, e); bD = mx(bD, 1.6, e); bB = mx(bB, 1.48, e); }
    lD = add(hip, pr.paha, aD); lB = add(hip, pr.paha, aB); tD = add(lD, pr.betis, aD - bD); tB = add(lB, pr.betis, aB - bB);
    bob = -(Math.max(tD[1], tB[1]) + 24);
  }
  const cond = rad((p.condong ?? (jenis === 'dukun' ? 14 : 0)) + (lari ? 9 + 1.5 * Math.cos(4 * Math.PI * u) : jalan ? -1.5 + 0.5 * Math.cos(4 * Math.PI * u) : 0) * (bergerak ? lk : 1));
  const atas = (q: P): P => { const dx = q[0], dy = q[1] - hip[1]; return [hip[0] + dx * Math.cos(cond) - dy * Math.sin(cond), hip[1] + dx * Math.sin(cond) + dy * Math.cos(cond)]; };
  // saat berjalan badan tegak: leher dan kepala tepat di atas pinggul, dada tidak membusung ke depan
  const tegak = jalan && bergerak && !lari ? lk : 0;
  const bahu = atas([2 - 6 * tegak, pr.bahu + 26 + nafas * 0.4]), leher = atas([12 - 12 * tegak, pr.bahu - 30]), kc = atas([20 - 18 * tegak, pr.kc]);
  // lengan berayun berlawanan dengan kaki di sisi yang sama, sedikit terlambat; siku menekuk saat ke depan, ±90° saat lari
  const lenganLari = (uu: number): number[] => { // lengan berlawanan dengan kakinya, siku menekuk ±90°
    const c = -Math.cos(2 * Math.PI * (uu - 0.78)), a = Math.sign(c) * Math.pow(Math.abs(c), 0.5) * 0.8 * lk; return [a - 0.08, 1.75 + 0.15 * Math.max(0, a) / 0.8 - 0.55 * Math.max(0, -a) / 0.8]; };
  const lenganJalan = (uu: number): number[] => { if (lari) return lenganLari(uu);
    if (jalan) { const a = -Math.cos(2 * Math.PI * (uu - 0.97)) * 0.46 * lk; return [a, 0.14 + 0.42 * Math.max(0, a) / 0.46]; } // simetris depan-belakang
    const a = -Math.cos(2 * Math.PI * (uu - 0.04)) * (lari ? 0.75 : 0.42) * lk;
    return [a + (lari ? 0.02 : 0.02), lari ? 1.5 - 0.3 * Math.max(0, a) / 0.75 : 0.16 + 0.5 * Math.max(0, a)]; };
  const lA = p.lenganA ? [rad(p.lenganA[0]), rad(p.lenganA[1])] : bergerak ? lenganJalan(u) : [0.16 + 0.04 * sn(t * 1.1 + seed), 0.22];
  const lBl = p.lenganB ? [rad(p.lenganB[0]), rad(p.lenganB[1])] : bergerak ? lenganJalan(u + 0.5) : [-0.12 + 0.04 * sn(t * 1.3 + seed), 0.18];
  const lengan = ([a, e]: number[]) => { const el = add(bahu, pr.lenAtas, a + cond * 0.3), wr = add(el, pr.lenBawah, a + e + cond * 0.3); return { el, wr }; };
  const LA = lengan(lA), LB = lengan(lBl);
  const tbL = pr.tbLengan;
  /** potongan kertas: ruas meruncing dengan sendi bulat */
  const ruas = (a: P, b: P, w0: number, w1: number, k: string) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
    return <g key={k}><path d={`M ${a[0] + nx * w0 / 2} ${a[1] + ny * w0 / 2} L ${b[0] + nx * w1 / 2} ${b[1] + ny * w1 / 2} L ${b[0] - nx * w1 / 2} ${b[1] - ny * w1 / 2} L ${a[0] - nx * w0 / 2} ${a[1] - ny * w0 / 2} Z`} fill={c} /><circle cx={a[0]} cy={a[1]} r={w0 / 2} fill={c} /><circle cx={b[0]} cy={b[1]} r={w1 / 2} fill={c} /></g>; };
  const kaki = (lut: P, tm: P, k: string, fa = 0) => <g key={k}>{ruas(hip, lut, pr.tbKaki * 1.35, pr.tbKaki * 0.95, k + 'p')}{ruas(lut, tm, pr.tbKaki * 0.95, pr.tbKaki * 0.62, k + 'b')}
    <path transform={`rotate(${-fa} ${tm[0]} ${tm[1]})`} d={`M ${tm[0] - 20} ${tm[1] - 14} C ${tm[0] + 10} ${tm[1] - 18} ${tm[0] + 50} ${tm[1] - 4} ${tm[0] + 66} ${tm[1] + 14} L ${tm[0] + 64} ${tm[1] + 24} L ${tm[0] - 22} ${tm[1] + 24} Z`} fill={c} /></g>;
  const tangan = (L: { el: P; wr: P }, k: string, isi?: React.ReactNode) => { const ang = (Math.atan2(L.wr[0] - L.el[0], L.wr[1] - L.el[1]) * 180) / Math.PI;
    return <g key={k}><g transform={`translate(${L.wr[0]} ${L.wr[1]}) rotate(${-ang})`}>
      {(jenis === 'ibu' && (p.ubah ?? 0) > 0.3) || jenis === 'dukun' ? [0, 1, 2, 3].map((i) => <path key={i} d={`M ${-6 + i * 4} 0 q ${4 + i * 2} ${(34 + i * 3) * (1 + (p.ubah ?? 0) * 0.8)} ${-2 + i * 6} ${(66 + i * 5) * (1 + (p.ubah ?? 0) * 0.8)}`} stroke={c} strokeWidth={jenis === 'dukun' ? 8 : 6} strokeLinecap="round" fill="none" />)
        : <path d={`M ${-tbL * 0.5} -4 C ${-tbL * 0.7} ${tbL * 0.9} ${tbL * 0.6} ${tbL * 1.3} ${tbL * 0.55} 0 Z`} fill={c} />}
      {isi}</g></g>; };
  const lenganG = (L: { el: P; wr: P }, k: string, isi?: React.ReactNode, lengan2 = 1) => <g key={k}>{ruas(bahu, L.el, tbL * 1.25 * lengan2, tbL * 0.95, k + 'a')}{ruas(L.el, L.wr, tbL * 0.95, tbL * 0.72, k + 'b')}{tangan(L, k + 't', isi)}</g>;
  // badan
  const d = pr.dada, pgY = pr.pinggul;
  const torso = (lb: number, k: string, perut = 1) => { const P0 = atas([-d * 0.82, pr.bahu + 22]), P1 = atas([d * 0.7, pr.bahu + 14]), dd = atas([d * 1.05 * perut, mx(pr.bahu, pgY, 0.38)]), wt = atas([d * 0.82, mx(pr.bahu, pgY, 0.72)]), h1 = atas([lb, pgY + 10]), h0 = atas([-lb * 1.05, pgY + 16]), pb = atas([-d * 1.0, mx(pr.bahu, pgY, 0.45)]), lw = atas([-d * 0.78, mx(pr.bahu, pgY, 0.75)]);
    return <path key={k} d={`M ${P0[0]} ${P0[1]} C ${P0[0] + 30} ${P0[1] - 34} ${P1[0] - 20} ${P1[1] - 30} ${P1[0]} ${P1[1]} C ${dd[0]} ${dd[1] - 40} ${dd[0] + 4} ${dd[1] + 30} ${wt[0]} ${wt[1]} C ${wt[0] + 10} ${wt[1] + 30} ${h1[0]} ${h1[1] - 30} ${h1[0]} ${h1[1]} L ${h0[0]} ${h0[1]} C ${h0[0] - 6} ${h0[1] - 40} ${lw[0] - 6} ${lw[1] + 20} ${lw[0]} ${lw[1]} C ${pb[0] - 12} ${pb[1]} ${P0[0] - 16} ${P0[1] + 50} ${P0[0]} ${P0[1]} Z`} fill={c} />; };
  const xs = [lD[0], lB[0], tD[0], tB[0]], dep = Math.min(Math.max(...xs) + 40, 185), blk = Math.max(Math.min(...xs) - 40, -185); // kain mengikuti langkah tanpa mengembang berlebihan
  const sw = aw * 14 + (bergerak ? (-(lari ? 26 : 10) + (lari ? 12 : 7) * sn(ph * 2 - 0.8)) * lk : 0);
  const kain = (hemY: number, sw2: number, k: string, lw = 72) => { const w0 = atas([lw, pgY - 30]), w1 = atas([-lw * 1.05, pgY - 22]);
    return <path key={k} d={`M ${w1[0]} ${w1[1]} L ${w0[0]} ${w0[1]} C ${w0[0] + 28} ${w0[1] + 120} ${Math.max(dep, 62) + sw2} ${hemY - 170} ${Math.max(dep, 58) + sw2 * 1.4} ${hemY} L ${Math.min(blk, -62) + sw2 * 1.6} ${hemY + 6} C ${Math.min(blk, -66) + sw2} ${hemY - 170} ${w1[0] - 26} ${w1[1] + 120} ${w1[0]} ${w1[1]} Z`} fill={c} />; };
  const badan: React.ReactNode[] = [];
  const celana = (pj: number, k: string) => <g key={k}>{ruas(hip, add(hip, pr.paha * pj, aB), pr.tbKaki * 1.9, pr.tbKaki * 1.7, k + 'b')}{ruas(hip, add(hip, pr.paha * pj, aD), pr.tbKaki * 1.9, pr.tbKaki * 1.7, k + 'd')}</g>;
  const kalung = (k: string) => { // kalung manik dukun
    const pts = Array.from({ length: 9 }, (_, i) => atas([mx(-d * 0.5, d * 0.7, i / 8), pr.bahu + 30 + 60 * Math.sin((Math.PI * i) / 8)]));
    return <g key={k}>{pts.map((q, i) => <circle key={i} cx={q[0]} cy={q[1]} r={9} fill={c} />)}</g>; };
  const handuk = (k: string) => { // handuk kecil tersampir di bahu Sastro, ujungnya bergoyang
    const a0 = atas([-d * 0.6, pr.bahu + 6]), a1 = atas([d * 0.5, pr.bahu + 2]), e0 = atas([d * 0.75 + sw * 0.5, pr.bahu + 150]), e1 = atas([-d * 0.95 + sw, pr.bahu + 170]);
    return <path key={k} d={`M ${a0[0]} ${a0[1]} L ${a1[0]} ${a1[1]} L ${e0[0]} ${e0[1]} L ${e0[0] - 26} ${e0[1] + 6} L ${a1[0] - 30} ${a1[1] + 40} L ${a0[0] + 10} ${a0[1] + 50} L ${e1[0]} ${e1[1]} L ${e1[0] - 20} ${e1[1] - 10} Z`} fill={c} />; };
  const selendang = (k: string) => { // selendang Ibu dari bahu menjuntai ke belakang
    const a0 = atas([-d * 0.5, pr.bahu + 10]), e = atas([-d * 1.3 + sw * 2, mx(pr.bahu, pgY, 1.2)]), e2 = atas([-d * 0.9 + sw * 2.4, mx(pr.bahu, pgY, 1.35)]);
    return <path key={k} d={`M ${a0[0]} ${a0[1]} C ${a0[0] - 30} ${a0[1] + 120} ${e[0]} ${e[1] - 80} ${e[0]} ${e[1]} L ${e2[0]} ${e2[1]} C ${e2[0] + 10} ${e2[1] - 100} ${a0[0] + 20} ${a0[1] + 150} ${a0[0] + 30} ${a0[1]} Z`} fill={c} />; };
  const kumal = (k: string) => { // baju lusuh panjang anak-anak bawah tanah, ujung bawah sobek-sobek
    const ka = atas([-d * 0.9, pr.bahu + 20]), kn = atas([d * 0.8, pr.bahu + 16]), hem = pgY + 150, pts: string[] = [];
    for (let i = 0; i <= 7; i++) { const u2 = i / 7; pts.push(`${mx(d * 1.05 + sw * 0.6, -d * 1.1 + sw, u2)} ${hem + 30 * R(i, seed + 5) - 10 + 4 * sn(t * 1.2 + i)}`); }
    return <path key={k} d={`M ${ka[0]} ${ka[1]} L ${kn[0]} ${kn[1]} C ${d} ${pgY * 0.7} ${d * 1.05} ${pgY} ${pts[0]} L ${pts.slice(1).join(' L ')} C ${-d * 1.05} ${pgY} ${-d} ${pgY * 0.7} ${ka[0]} ${ka[1]} Z`} fill={c} />; };
  if (jenis === 'sastro') { badan.push(torso(d * 1.0, 'tb', 1.15)); badan.push(celana(1.0, 'cl')); badan.push(kain(pgY + 230, sw * 0.5, 'sr', 78)); badan.push(handuk('hd')); }
  else if (jenis === 'wawan') { badan.push(torso(d * 0.92, 'tb')); badan.push(celana(1.0, 'cl'));
    const k0 = atas([d * 0.3, pr.bahu + 2]), k1 = atas([d * 0.9, pr.bahu + 40]); badan.push(<path key="kr" d={`M ${k0[0]} ${k0[1]} L ${k1[0]} ${k1[1]} L ${k0[0] + 8} ${k1[1] - 8} Z`} fill={c} />); }
  else if (jenis === 'ibu') { badan.push(torso(d * 1.0, 'tb', 1.05)); badan.push(kain(-2, sw * 0.7, 'kn', 66)); badan.push(selendang('sl')); }
  else if (jenis === 'dukun') { badan.push(torso(d * 0.9, 'tb', 0.9)); badan.push(kain(duduk > 0.5 ? pgY + 220 : -30, sw * 0.5, 'kn', 70)); badan.push(kalung('kl')); }
  else if (jenis === 'bocah') { badan.push(torso(d * 0.95, 'tb')); badan.push(kumal('km')); }
  else { badan.push(torso(d * 0.95, 'tb')); badan.push(celana(0.5, 'cl')); }
  const nn = Math.max(-1, Math.min(1, Math.cos(Math.PI * noleh) + 0.035 * sn(t * 0.8 + seed * 2.1)));
  const angguk = (p.angguk ?? 0) + 3.4 * (1 - 0.6 * tegak) * sn(t * 1.25 + seed * 1.3) + 1.6 * sn(t * 2.9 + seed) + (bergerak ? (lari ? 3 : 1.6) * lk * Math.cos(4 * Math.PI * u + 0.6) + (lari ? 2 : 8) * lk : 0);
  const lengBaju = jenis === 'ibu' || jenis === 'dukun' ? 1.12 : 1;
  return (<g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
    <g transform={`translate(${dxb} ${bob})`}>
      {lenganG(LB, 'lb', p.bawaB, lengBaju)}
      {kaki(lB, tB, 'kb', fB)}{kaki(lD, tD, 'kd', fD)}
      {badan}
      {ruas(leher, atas([18, pr.kc + pr.r * 0.6]), pr.r * 0.62, pr.r * 0.55, 'lh')}
      <g transform={`translate(${kc[0]} ${kc[1]}) rotate(${angguk + (cond * 180) / Math.PI * 0.5})`}><Kepala r={pr.r} n={nn} jenis={jenis} t={t} aw={aw} seed={seed} c={c} sipit={p.sipit ?? 0} ubah={p.ubah ?? 0} mulut={p.mulut ?? 0} /></g>
      {lenganG(LA, 'la', p.bawaA, lengBaju)}
    </g>
  </g>);
};

/** Cangkul: gagang kayu panjang, mata besi lebar tegak lurus di ujung (sumbu y searah lengan bawah) */
export const Cangkul: React.FC<{ c?: string; pj?: number; rot?: number }> = ({ c = HITAM, pj = 520, rot = 0 }) => <g transform={`rotate(${rot})`}><path d={`M -7 -60 L -8 ${pj} L 8 ${pj} L 7 -60 Z`} fill={c} /><path d={`M -12 ${pj - 10} L 96 ${pj - 26} L 104 ${pj + 120} L 0 ${pj + 110} Z`} fill={c} /></g>;
/** Sekop tanah */
export const Sekop: React.FC<{ c?: string; pj?: number }> = ({ c = HITAM, pj = 460 }) => <g><path d={`M -6 -40 L -6 ${pj} L 6 ${pj} L 6 -40 Z`} fill={c} /><path d="M -22 -40 L 22 -40 L 16 -70 L -16 -70 Z" fill={c} /><path d={`M -40 ${pj} L 40 ${pj} L 34 ${pj + 120} Q 0 ${pj + 150} -34 ${pj + 120} Z`} fill={c} /></g>;
/** Linggis besi untuk mencongkel papan */
export const Linggis: React.FC<{ c?: string; pj?: number }> = ({ c = HITAM, pj = 360 }) => <g><path d={`M -5 -60 L -5 ${pj} L 5 ${pj} L 5 -60 Z`} fill={c} /><path d={`M -5 ${pj} Q -4 ${pj + 40} 26 ${pj + 46} L 26 ${pj + 36} Q 6 ${pj + 30} 5 ${pj} Z`} fill={c} /></g>;
