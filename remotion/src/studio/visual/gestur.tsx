import React from 'react';
import { sn, cl, sm, mix, rad, R } from './alat';

/**
 * GESTUR TOKOH (dipakai mulai video sesudah Pak Sastro).
 *
 * Masalah lama: tokoh hampir selalu berdiri dengan lengan lurus ke bawah, jadi adegan dialog terasa diam.
 * Alat ini bisa dipakai oleh rangka tokoh baru mana pun (tokohnya tetap dibuat baru tiap video):
 *  - Lengan: lengan tiga ruas (bahu, siku, pergelangan) + Tangan dengan 7 bentuk telapak dan jari.
 *  - GESTUR: 18 pose siap pakai (tunjuk, larang, tanya, dada, tutup mulut, pegang kepala, peluk diri, kaget, doa, ...).
 *  - jalankanGestur(): urutan gestur per detik, perpindahan halus 0,45 detik, napas, dan gerak kecil saat bicara
 *    (tangan berdenyut seirama suku kata, kepala mengangguk di tekanan kata).
 * Aturan pakai: tiap kalimat dialog minimal satu gestur yang sesuai isi kalimat, pendengar ikut bereaksi (angguk, menoleh,
 * tangan berubah), tidak ada tokoh yang diam total lebih dari 2 detik.
 *
 * Satuan: tinggi orang dewasa 1000, tokoh menghadap kanan (+x). Sudut 0 = lurus ke bawah, 90 = mendatar ke depan, 180 = ke atas.
 */
export type Bentuk = 'santai' | 'terbuka' | 'tunjuk' | 'kepal' | 'cakar' | 'genggam' | 'tangkup';
/** satu lengan: b = sudut bahu, s = tekuk siku (positif = lengan bawah naik ke depan), g = tekuk pergelangan, h = bentuk tangan */
export type Lg = { b: number; s: number; g: number; h: Bentuk;
  /** bila diisi: posisi pergelangan relatif bahu [maju, turun] dalam satuan panjang lengan (lengan atas + bawah); b dan s
   *  dihitung otomatis (IK dua ruas), cocok untuk gestur yang menyentuh badan (dada, mulut, kepala, pinggang) */
  ke?: [number, number];
  /** arah tangan mutlak (derajat, 0 = ke bawah, 180 = ke atas) dipakai bila ke diisi; bawaan mengikuti lengan bawah + g */
  ga?: number;
  /** arah tekuk siku untuk IK: 1 = siku ke bawah/depan (bawaan), -1 = siku ke belakang/luar (bertolak pinggang) */
  siku?: 1 | -1 };
/** A = lengan dekat kamera (di depan badan), B = lengan jauh (di belakang badan) */
export type Pose = { A: Lg; B: Lg; angguk: number; miring: number; condong: number };

const L = (b: number, s: number, g = 0, h: Bentuk = 'santai'): Lg => ({ b, s, g, h });
/** lengan dengan sasaran pergelangan (IK): ke = [maju, turun] dari bahu dalam panjang lengan, ga = arah tangan mutlak */
const K = (x: number, y: number, ga: number, h: Bentuk = 'santai', siku: 1 | -1 = 1): Lg => ({ b: 0, s: 0, g: 0, h, ke: [x, y], ga, siku });
const P = (A: Lg, B: Lg, angguk = 0, miring = 0, condong = 0): Pose => ({ A, B, angguk, miring, condong });

export const GESTUR = {
  /** berdiri biasa, lengan tergantung, sedikit menekuk */
  diam: P(L(6, 10, 4), L(-4, 12, 4)),
  /** tangan bertaut di depan perut */
  tunggu: P(K(0.24, 0.62, 40, 'tangkup'), K(0.2, 0.64, 40, 'tangkup'), 6),
  /** menunjuk ke depan setinggi mata */
  tunjuk: P(L(84, 6, -4, 'tunjuk'), L(0, 14, 4), -4, 0, 4),
  /** menunjuk ke depan atas (ke kejauhan, ke pohon, ke luar jendela) */
  tunjukJauh: P(L(118, 2, -6, 'tunjuk'), L(-6, 10, 4), -10, 0, 2),
  /** telunjuk mengacung di depan dada: "dengar!", "jangan!" */
  ancam: P(K(0.42, 0.12, 150, 'tunjuk'), L(4, 20, 4), 8, 4, 6),
  /** telapak terbuka menghadap lawan bicara: "jangan", "berhenti" */
  larang: P(L(72, 18, 78, 'terbuka'), L(6, 18, 6), 4, 0, -4),
  /** kedua telapak terbuka ke atas: "kenapa?", bertanya */
  tanya: P(K(0.5, 0.42, 112, 'terbuka'), K(0.44, 0.46, 112, 'terbuka'), -8, 8, 2),
  /** satu tangan terbuka menjelaskan */
  jelaskan: P(K(0.52, 0.34, 120, 'terbuka'), L(2, 14, 4), 4, 0, 4),
  /** tangan di dada (sedih, bersumpah, kaget kecil) */
  dada: P(K(0.34, 0.34, 196, 'terbuka'), L(2, 14, 4), 10, 0, 0),
  /** menutup mulut dengan tangan (takut, kaget menahan) */
  tutupMulut: P(K(0.38, -0.06, 188, 'terbuka'), K(0.3, 0.44, 120, 'genggam'), 8, -4, -2),
  /** memegang kepala (bingung, pusing, cemas) */
  pegangKepala: P(K(0.16, -0.5, 236, 'terbuka'), L(4, 18, 4), 16, 6, 8),
  /** kedua lengan memeluk badan (kedinginan, takut) */
  pelukDiri: P(K(0.36, 0.3, 226, 'genggam'), K(0.32, 0.36, 220, 'genggam'), 14, 0, 8),
  /** mundur kaget, lengan terangkat menutupi wajah */
  kaget: P(K(0.42, -0.1, 160, 'terbuka'), K(0.4, 0.06, 150, 'terbuka'), -14, -6, -14),
  /** meraih ke depan (minta tolong, menggapai) */
  raih: P(L(96, 14, -10, 'cakar'), L(70, 24, -6, 'terbuka'), -2, 0, 14),
  /** tangan tertangkup di depan dada: doa, memohon */
  doa: P(K(0.4, 0.26, 165, 'tangkup'), K(0.36, 0.28, 165, 'tangkup'), 16, 0, 6),
  /** menyeka mata / wajah (menangis) */
  seka: P(K(0.38, -0.14, 192, 'santai'), L(4, 18, 4), 18, 8, 6),
  /** bertolak pinggang (marah, tegas) */
  pinggang: P(K(-0.02, 0.72, 20, 'kepal', -1), K(-0.04, 0.74, 20, 'kepal', -1), -4, 0, -4),
  /** lengan terulur kaku dengan jari mencakar (sosok gaib) */
  cakar: P(L(78, 8, 8, 'cakar'), L(64, 12, 10, 'cakar'), 10, 12, 10),
} satisfies Record<string, Pose>;
export type NamaGestur = keyof typeof GESTUR;

/** ubah lengan bersasaran (ke) menjadi sudut b, s, g untuk panjang lengan tertentu (IK dua ruas) */
export const selesaikanLg = (lg: Lg, atas: number, bawah: number): Lg => {
  if (!lg.ke) return lg;
  const Lt = atas + bawah, tx = lg.ke[0] * Lt, ty = lg.ke[1] * Lt, d = cl(Math.hypot(tx, ty), Math.abs(atas - bawah) + Lt * 0.01, Lt * 0.995);
  const th = (Math.atan2(tx, ty) * 180) / Math.PI, al = (Math.acos(cl((atas * atas + d * d - bawah * bawah) / (2 * atas * d), -1, 1)) * 180) / Math.PI;
  const b = th - (lg.siku ?? 1) * al, ex = atas * Math.sin(rad(b)), ey = atas * Math.cos(rad(b));
  const fa = (Math.atan2(tx - ex, ty - ey) * 180) / Math.PI, s = ((fa - b + 540) % 360) - 180, ga = lg.ga ?? fa;
  return { b, s, g: ((ga - fa + 540) % 360) - 180, h: lg.h };
};
const campurLg = (a: Lg, b: Lg, u: number): Lg => ({ b: mix(a.b, b.b, u), s: mix(a.s, b.s, u), g: mix(a.g, b.g, u), h: u < 0.5 ? a.h : b.h, ke: a.ke && b.ke ? [mix(a.ke[0], b.ke[0], u), mix(a.ke[1], b.ke[1], u)] : u < 0.5 ? a.ke : b.ke, ga: a.ga !== undefined && b.ga !== undefined ? mix(a.ga, b.ga, u) : u < 0.5 ? a.ga : b.ga, siku: u < 0.5 ? a.siku : b.siku });
/** semua lengan bersasaran diubah ke sudut (perbandingan lengan atas : bawah = 0,52 : 0,48) supaya bisa dibaurkan */
export const sudutPose = (p: Pose): Pose => ({ ...p, A: selesaikanLg(p.A, 0.52, 0.48), B: selesaikanLg(p.B, 0.52, 0.48) });
export const campurPose = (a: Pose, b: Pose, u: number): Pose => ({ A: campurLg(a.A, b.A, u), B: campurLg(a.B, b.B, u), angguk: mix(a.angguk, b.angguk, u), miring: mix(a.miring, b.miring, u), condong: mix(a.condong, b.condong, u) });

/**
 * Jalankan urutan gestur. urut = [[detik mulai, gestur], ...] (detik relatif shot, naik).
 * bicara = rentang [mulai, akhir] (detik) ketika tokoh berbicara: tangan aktif berdenyut kecil, kepala mengangguk di tekanan kata.
 * Selalu ada napas dan goyang kecil, jadi tokoh tidak pernah diam total.
 */
export const jalankanGestur = (urut: [number, NamaGestur | Pose][], t: number, opsi: { bicara?: [number, number][]; seed?: number; transisi?: number; gemetar?: number } = {}): Pose => {
  const tr = opsi.transisi ?? 0.45, seed = opsi.seed ?? 0, ambil = (g: NamaGestur | Pose) => sudutPose(typeof g === 'string' ? GESTUR[g] : g);
  let i = 0; while (i < urut.length - 1 && t >= urut[i + 1][0]) i++;
  let p = ambil(urut[i][1]);
  if (i > 0) { const u = sm((t - urut[i][0]) / tr); p = campurPose(ambil(urut[i - 1][1]), p, u); }
  // napas: bahu naik turun, kepala ikut
  const napas = sn(t * 1.6 + seed), q = { ...p, A: { ...p.A }, B: { ...p.B } };
  q.A.b += 1.5 * napas; q.B.b += 1.2 * napas; q.angguk += 1.2 * sn(t * 0.7 + seed * 2) + 0.8 * napas;
  q.miring += 1.5 * sn(t * 0.45 + seed);
  // bicara: denyut seirama suku kata (±4 Hz) dengan tekanan tiap ±1,1 detik
  const aktif = (opsi.bicara ?? []).reduce((a, [m, s]) => Math.max(a, cl((t - m) / 0.25) * cl((s - t) / 0.25)), 0);
  if (aktif > 0) {
    const suku = Math.max(0, sn(t * 25 + seed)) * (0.5 + 0.5 * Math.max(0, sn(t * 5.3 + seed * 3)));
    const tekan = Math.pow(Math.max(0, sn(t * 5.7 + seed * 1.3)), 6);
    q.A.s += aktif * (5 * suku + 10 * tekan); q.A.g += aktif * 8 * tekan; q.A.b += aktif * 4 * tekan;
    q.angguk += aktif * (2.5 * suku + 7 * tekan);
  }
  if (opsi.gemetar) { const g = opsi.gemetar; q.A.g += g * 4 * sn(t * 31 + seed); q.B.g += g * 4 * sn(t * 29 + seed + 1); q.A.s += g * 2 * sn(t * 23 + seed); }
  return q;
};
/** buka-tutup mulut saat bicara (0..1), untuk tokoh yang punya mulut */
export const mulutBicara = (t: number, rentang: [number, number][] = [], seed = 0) => {
  const a = rentang.reduce((m, [x, y]) => Math.max(m, cl((t - x) / 0.12) * cl((y - t) / 0.12)), 0);
  return a * cl(0.35 + 0.65 * Math.max(0, sn(t * 21 + seed)) * (0.6 + 0.4 * sn(t * 6.1 + seed)));
};

type Pt = [number, number];
const maju = (a: Pt, l: number, sudut: number): Pt => [a[0] + l * Math.sin(rad(sudut)), a[1] + l * Math.cos(rad(sudut))];

/**
 * Tangan dengan jari. Digambar dalam ruang lokal: pergelangan di (0,0), tangan mengarah ke +y. p = panjang tangan.
 * Semua bentuk diisi warna siluet; jari berupa garis tebal berujung bulat sehingga terbaca jelas sebagai siluet.
 */
export const Tangan: React.FC<{ h: Bentuk; p?: number; c: string; t?: number; seed?: number; kurus?: number }> = ({ h, p = 100, c, t = 0, seed = 0, kurus = 1 }) => {
  const lb = p * 0.42 * kurus, tj = p * 0.1 * kurus; // lebar telapak, tebal jari
  const telapak = `M ${-lb / 2} 0 C ${-lb * 0.62} ${p * 0.2} ${-lb * 0.58} ${p * 0.42} ${-lb * 0.46} ${p * 0.5} L ${lb * 0.46} ${p * 0.5} C ${lb * 0.6} ${p * 0.4} ${lb * 0.6} ${p * 0.2} ${lb / 2} 0 Z`;
  const jari = (x0: number, pj: number, tekuk: number[], i: number, tebal = tj) => {
    let pt: Pt = [x0, p * 0.48], ang = (x0 / lb) * 22; const pts: Pt[] = [pt];
    tekuk.forEach((k, j) => { ang += k; pt = maju(pt, pj * [0.45, 0.32, 0.23][j], -ang); pts.push(pt); });
    return <path key={i} d={`M ${pts.map((q) => q.join(' ')).join(' L ')}`} stroke={c} strokeWidth={tebal * (1 - 0.0 * i)} strokeLinecap="round" strokeLinejoin="round" fill="none" />;
  };
  const xs = [-0.36, -0.12, 0.12, 0.34].map((v) => v * lb), pj = [0.44, 0.52, 0.5, 0.4].map((v) => v * p);
  const gk = (j: number) => 2 * sn(t * 1.3 + seed + j); // jari tak pernah kaku total
  const jempol = (a: number, pjj: number, tekuk: number) => { const b0: Pt = [lb * 0.48, p * 0.14], b1 = maju(b0, pjj * 0.55, -a), b2 = maju(b1, pjj * 0.45, -a - tekuk); return <path d={`M ${b0.join(' ')} L ${b1.join(' ')} L ${b2.join(' ')}`} stroke={c} strokeWidth={tj * 1.15} strokeLinecap="round" strokeLinejoin="round" fill="none" />; };
  const isi = (() => {
    switch (h) {
      case 'terbuka': return <g>{xs.map((x, i) => jari(x, pj[i], [-6 + (i - 1.5) * 7 + gk(i), 4, 3], i))}{jempol(-62, p * 0.42, 14)}</g>;
      case 'tunjuk': return <g>{jari(xs[0], pj[0] * 1.05, [0, 2, 2], 0)}{[1, 2, 3].map((i) => jari(xs[i], pj[i], [70, 80, 50], i))}{jempol(-30, p * 0.34, 40)}</g>;
      case 'kepal': return <g>{xs.map((x, i) => jari(x, pj[i], [76, 88, 60], i, tj * 1.1))}{jempol(-10, p * 0.34, 60)}</g>;
      case 'genggam': return <g>{xs.map((x, i) => jari(x, pj[i], [55, 60, 40], i))}{jempol(-20, p * 0.36, 30)}</g>;
      case 'cakar': return <g>{xs.map((x, i) => jari(x, pj[i] * 1.35, [-14 + (i - 1.5) * 10 + gk(i) * 2, 34, 30], i, tj * 0.8))}{jempol(-70, p * 0.5, 40)}</g>;
      case 'tangkup': return <g>{xs.map((x, i) => jari(x, pj[i], [-4 + gk(i) * 0.5, 6, 4], i))}{jempol(-14, p * 0.38, 8)}</g>;
      default: return <g>{xs.map((x, i) => jari(x, pj[i], [18 + 4 * i + gk(i), 24, 14], i))}{jempol(-26, p * 0.36, 20)}</g>;
    }
  })();
  return <g><path d={telapak} fill={c} />{isi}</g>;
};

/**
 * Lengan tiga ruas dari titik bahu (x, y). arah = 1 tokoh menghadap kanan, -1 menghadap kiri. Mengembalikan gambar lengan,
 * siku dan tangan. lebar = tebal lengan atas; lengan bawah meruncing ke pergelangan. bawa = benda di genggaman (ruang tangan).
 */
export const Lengan: React.FC<{ x: number; y: number; lg: Lg; atas?: number; bawah?: number; ptangan?: number; lebar?: number; c: string; t?: number; seed?: number; lengan?: 'panjang' | 'pendek'; kain?: string; bawa?: React.ReactNode; kurus?: number }> = ({ x, y, lg, atas = 190, bawah = 175, ptangan = 92, lebar = 46, c, t = 0, seed = 0, lengan = 'panjang', kain, bawa, kurus = 1 }) => {
  lg = selesaikanLg(lg, atas, bawah);
  const b0: Pt = [x, y], a1 = lg.b, s1 = maju(b0, atas, a1), a2 = a1 + lg.s, w1 = maju(s1, bawah, a2), a3 = a2 + lg.g;
  const tebal = (u: number) => lebar * mix(1, 0.52, u) * kurus;
  // tepi lengan sebagai poligon halus
  const n = (a: number): Pt => [Math.cos(rad(a)), -Math.sin(rad(a))];
  const seg = (p: Pt, q: Pt, w0: number, w2: number, a: number) => { const m = n(a); return `M ${p[0] + m[0] * w0 / 2} ${p[1] + m[1] * w0 / 2} L ${q[0] + m[0] * w2 / 2} ${q[1] + m[1] * w2 / 2} L ${q[0] - m[0] * w2 / 2} ${q[1] - m[1] * w2 / 2} L ${p[0] - m[0] * w0 / 2} ${p[1] - m[1] * w0 / 2} Z`; };
  const lengKain = kain ?? c;
  return (<g>
    <path d={seg(b0, s1, tebal(0), tebal(0.5), a1)} fill={lengan === 'panjang' ? lengKain : c} />
    <circle cx={b0[0]} cy={b0[1]} r={tebal(0) * 0.6} fill={lengan === 'panjang' ? lengKain : c} />
    <circle cx={s1[0]} cy={s1[1]} r={tebal(0.5) / 2} fill={lengan === 'panjang' ? lengKain : c} />
    <path d={seg(s1, w1, tebal(0.5), tebal(1), a2)} fill={c} />
    {lengan === 'panjang' && (() => { const m = maju(s1, bawah * 0.7, a2), k = n(a2); const w = tebal(0.85) * 1.25; return <path d={`M ${s1[0] + k[0] * tebal(0.5) * 0.55} ${s1[1] + k[1] * tebal(0.5) * 0.55} L ${m[0] + k[0] * w / 2} ${m[1] + k[1] * w / 2} Q ${m[0]} ${m[1] + 4 * sn(t * 2 + seed)} ${m[0] - k[0] * w / 2} ${m[1] - k[1] * w / 2} L ${s1[0] - k[0] * tebal(0.5) * 0.55} ${s1[1] - k[1] * tebal(0.5) * 0.55} Z`} fill={lengKain} />; })()}
    <g transform={`translate(${w1[0]} ${w1[1]}) rotate(${-a3})`}>
      <Tangan h={lg.h} p={ptangan} c={c} t={t} seed={seed + R(seed, 2) * 9} kurus={kurus} />
      {bawa}
    </g>
  </g>);
};
