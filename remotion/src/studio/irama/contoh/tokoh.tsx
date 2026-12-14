import React from 'react';
import { sn, cs, cl, sm, mix, rad, R, angin as anginT } from '../../visual/alat';
import { Lengan, Tangan, selesaikanLg, type Lg } from '../../visual/gestur';
import { Petromaks, HITAM } from './kali';

// Tokoh BARU untuk contoh ritme dan gerak kamera:
//  - Kang Ujang: petani 40-an, badan tegap agak bungkuk, rambut pendek kaku, kaos lusuh, celana komprang sebetis, kaki telanjang,
//    cangkul di bahu kiri dan petromaks di tangan kanan.
//  - Perempuan di jembatan: kurus, rambut hitam panjang menutupi wajah, kebaya lusuh, jarik basah, kepala sedikit miring.
// Satuan: tinggi orang 1000 pada s = 1, (x, y) = titik di antara kaki, menghadap kanan (dir -1 = kiri).

type Pt = [number, number];
export const halus = (pts: Pt[], tutup = true) => {
  const n = pts.length, g = (i: number) => pts[tutup ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < (tutup ? n : n - 1); i++) { const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2); d += ` C ${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`; }
  return d + (tutup ? ' Z' : '');
};
/** tepi rambut cepak: helai pendek rapat tegak lurus kontur, disampel dari titik-titik kontur (urut) */
const tepiRambut = (pts: Pt[], n: number, pj: number, tebal: number, c: string, t: number, seed: number) => {
  const L: number[] = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const tot = L[L.length - 1] || 1;
  return Array.from({ length: n }, (_, k) => {
    const d = (tot * (k + 0.5)) / n; let i = 1; while (i < L.length - 1 && L[i] < d) i++;
    const u = (d - L[i - 1]) / (L[i] - L[i - 1] || 1), a = pts[i - 1], b = pts[i], x = mix(a[0], b[0], u), y = mix(a[1], b[1], u);
    const tx = b[0] - a[0], ty = b[1] - a[1], tl = Math.hypot(tx, ty) || 1, nx = ty / tl, ny = -tx / tl, l = pj * (0.6 + 0.8 * R(k, seed)), w = 0.25 * sn(t * 1.3 + k);
    return <path key={k} d={`M ${x - tx / tl * tebal} ${y - ty / tl * tebal} L ${x + (nx + w * tx / tl) * l} ${y + (ny + w * ty / tl) * l} L ${x + tx / tl * tebal} ${y + ty / tl * tebal} Z`} fill={c} />;
  });
};
const maju = (a: Pt, l: number, sudut: number): Pt => [a[0] + l * Math.sin(rad(sudut)), a[1] + l * Math.cos(rad(sudut))];

const PAHA = 252, BETIS = 238, ANGKLE = 24, AYUN = 21; // ayun paha maksimum (derajat)
/** satu langkah penuh (dua tapak) dalam satuan tokoh */
export const SIKLUS_UJANG = 2 * 2 * (PAHA + BETIS) * Math.sin(rad(AYUN));

/** sudut paha dan tekuk lutut untuk fase u (0..1) satu kaki; u < 0,5 = menapak (paha bergerak lurus dari depan ke belakang) */
const kaki = (u: number, henti: number) => {
  const x = ((u % 1) + 1) % 1, a = AYUN * (1 - henti);
  if (x < 0.5) { const v = x / 0.5; return { paha: a - 2 * a * v, lutut: 4 + 6 * Math.sin(Math.PI * v) * (1 - henti), tapak: 0, napak: true }; }
  const v = (x - 0.5) / 0.5; return { paha: -a + 2 * a * sm(v), lutut: (4 + 52 * Math.sin(Math.PI * v)) * (1 - henti) + 4 * henti, tapak: 18 * Math.sin(Math.PI * v) * (1 - henti), napak: false };
};

export type UjangP = {
  x: number; y: number; s?: number; t: number; dir?: 1 | -1;
  /** jarak yang sudah ditempuh (satuan layar) untuk fase langkah; tapak menapak tidak meluncur */
  jarak?: number;
  /** 0 berjalan, 1 berdiri diam */
  henti?: number;
  /** 0..1 kepala menoleh ke belakang */
  noleh?: number;
  /** pegangan petromaks dilepas (0..1) */
  lepas?: number;
  c?: string; seed?: number; lampu?: boolean; padam?: number;
};

/** Kang Ujang dari samping, berjalan dengan petromaks dan cangkul */
export const Ujang: React.FC<UjangP> = ({ x, y, s = 1, t, dir = 1, jarak = 0, henti = 0, noleh = 0, lepas = 0, c = HITAM, seed = 0, lampu = true, padam = 0 }) => {
  const fase = jarak / (SIKLUS_UJANG * s), kA = kaki(fase, henti), kB = kaki(fase + 0.5, henti);
  // pinggul setinggi kaki yang menapak (bob alami)
  const tinggi = (k: ReturnType<typeof kaki>) => PAHA * cs(rad(k.paha)) + BETIS * cs(rad(k.paha - k.lutut)) + ANGKLE;
  const hipY = -(Math.max(kA.napak ? tinggi(kA) : 0, kB.napak ? tinggi(kB) : 0) || tinggi(kA));
  const hip: Pt = [0, hipY], cond = 6 + 3 * (1 - henti) + 1.2 * sn(t * 1.5 + seed);
  const tb = (p: Pt): Pt => { const r = rad(cond), dx = p[0], dy = p[1]; return [hip[0] + dx * Math.cos(r) - dy * Math.sin(r), hip[1] + dx * Math.sin(r) + dy * Math.cos(r)]; };
  const kakiGb = (k: ReturnType<typeof kaki>, depan: boolean) => {
    const lu = maju(hip, PAHA, k.paha), an = maju(lu, BETIS, k.paha - k.lutut), arah = k.tapak;
    const jariK = maju(an, 110, 90 - arah + (k.napak ? 0 : 0)), tumit = maju(an, 30, -90 - arah);
    // celana komprang: lebar di paha, mengembang di bawah lutut, berhenti sebetis
    const bw = maju(lu, BETIS * 0.45, k.paha - k.lutut), n1 = (a: number): Pt => [cs(rad(a)) * 1, -sn(rad(a)) * 1];
    const np = n1(k.paha), nb = n1(k.paha - k.lutut);
    const celana = `M ${hip[0] + np[0] * 62} ${hip[1] + np[1] * 62} L ${lu[0] + np[0] * 50} ${lu[1] + np[1] * 50} L ${bw[0] + nb[0] * 56} ${bw[1] + nb[1] * 56} L ${bw[0] - nb[0] * 54} ${bw[1] - nb[1] * 54} L ${lu[0] - np[0] * 46} ${lu[1] - np[1] * 46} L ${hip[0] - np[0] * 60} ${hip[1] - np[1] * 60} Z`;
    const betis = `M ${lu[0] + nb[0] * 30} ${lu[1] + nb[1] * 30} L ${an[0] + nb[0] * 16} ${an[1] + nb[1] * 16} L ${an[0] - nb[0] * 18} ${an[1] - nb[1] * 18} L ${lu[0] - nb[0] * 32} ${lu[1] - nb[1] * 32} Z`;
    const kakiT = `M ${tumit[0]} ${tumit[1] - 18} Q ${an[0]} ${an[1] - 30} ${an[0] + 30} ${an[1] - 10} L ${jariK[0]} ${jariK[1] - 12} Q ${jariK[0] + 14} ${jariK[1]} ${jariK[0]} ${jariK[1] + 8} L ${tumit[0]} ${tumit[1] + 6} Z`;
    return <g opacity={depan ? 1 : 1}><path d={betis} fill={c} /><path d={kakiT} fill={c} /><path d={celana} fill={c} />
      {/* lipatan kain celana berkibar sedikit */}
      <path d={`M ${bw[0] - nb[0] * 50} ${bw[1] - nb[1] * 50} q ${6 * sn(t * 3 + (depan ? 0 : 2))} 10 ${-8} 18`} stroke={c} strokeWidth={8} fill="none" /></g>;
  };
  // badan: kaos longgar
  const badan: Pt[] = [[-64, 40], [62, 40], [72, -80], [80, -190], [70, -270], [40, -312], [-10, -322], [-58, -300], [-80, -220], [-76, -110]];
  const bahuA = tb([18, -292]), bahuB = tb([-10, -300]), leher = tb([24, -320]);
  // kepala
  const mengangguk = 2 * sn(fase * Math.PI * 4) * (1 - henti) + 1.5 * sn(t * 0.8 + seed);
  const kpX = leher[0] + 18, kpY = leher[1] - 78;
  // lengan kanan (dekat kamera) memegang petromaks, berayun kecil saat jalan
  const ay = 7 * sn(fase * Math.PI * 2) * (1 - henti);
  const lgA: Lg = { b: 26 + ay, s: 38 - lepas * 10, g: -40, h: lepas > 0.5 ? 'terbuka' : 'genggam' };
  const lgB: Lg = { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.3, 0.22], ga: 130, siku: 1 };
  // posisi genggaman tangan A untuk menggantung petromaks
  const A2 = selesaikanLg(lgA, 186, 172), siku = maju(bahuA, 186, A2.b), pg = maju(siku, 172, A2.b + A2.s), genggam = maju(pg, 40, A2.b + A2.s + A2.g);
  const ayunLampu = -10 * sn(fase * Math.PI * 2 - 0.9) * (1 - henti) + 3 * sn(t * 1.7 + seed) * henti;
  // cangkul: gagang dari genggaman kiri melewati bahu ke belakang, mata cangkul di ujung belakang
  const B2 = selesaikanLg(lgB, 186, 172), sikuB = maju(bahuB, 186, B2.b), pgB = maju(sikuB, 172, B2.b + B2.s);
  // gagang cangkul: dari genggaman di depan dada, lewat atas bahu, ke belakang; mata cangkul menggantung di ujung belakang
  const gx0 = pgB[0] + 30, gy0 = pgB[1] + 10, bx = bahuB[0] - 6, by = bahuB[1] - 34, dl = Math.hypot(bx - gx0, by - gy0) || 1;
  const gx1 = gx0 + ((bx - gx0) / dl) * 560, gy1 = gy0 + ((by - gy0) / dl) * 560;
  const kepalaD = (noleh: number) => {
    // profil menghadap kanan; noleh membalik wajah ke belakang (tampak dari belakang-samping)
    const u = cl(noleh), f = mix(1, -0.35, u);
    const P: Pt[] = [[0, -78], [34, -72], [56, -50], [62, -22], [74, 2], [62, 10], [62, 22], [58, 30], [60, 42], [46, 58], [22, 70], [-8, 60], [-36, 44], [-58, 18], [-62, -18], [-50, -58], [-26, -76]];
    return halus(P.map(([a, b]) => [a >= 0 ? a * f : a * mix(1, 1.05, u), b] as Pt));
  };
  return (<g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
    {/* cangkul di belakang badan */}
    <path d={`M ${gx0} ${gy0} L ${gx1} ${gy1}`} stroke={c} strokeWidth={13} />
    <path d={`M ${gx1 - 10} ${gy1 - 6} L ${gx1 - 22} ${gy1 + 110} Q ${gx1 + 4} ${gy1 + 124} ${gx1 + 34} ${gy1 + 112} L ${gx1 + 14} ${gy1 + 2} Z`} fill={c} />
    <Lengan x={bahuB[0]} y={bahuB[1]} lg={lgB} atas={186} bawah={172} ptangan={88} lebar={50} c={c} t={t} seed={seed + 3} lengan="pendek" />
    {kakiGb(kB, false)}
    <path d={halus(badan.map((p) => tb(p)))} fill={c} />
    {/* ujung kaos yang berkibar di pinggang */}
    <path d={`M ${tb([-70, 30])[0]} ${tb([-70, 30])[1]} q ${-14 + 6 * sn(t * 2.4 + seed)} 18 ${-26 + 8 * sn(t * 2.4 + seed)} 22 L ${tb([-40, 40])[0]} ${tb([-40, 40])[1]} Z`} fill={c} />
    {kakiGb(kA, true)}
    {/* leher dan kepala */}
    <path d={`M ${leher[0] - 30} ${leher[1] + 20} L ${kpX - 22} ${kpY + 46} L ${kpX + 22} ${kpY + 56} L ${leher[0] + 30} ${leher[1] + 16} Z`} fill={c} />
    <g transform={`translate(${kpX} ${kpY}) rotate(${mengangguk + 3})`}>
      <path d={kepalaD(noleh)} fill={c} />
      {/* rambut cepak: tonjolan bulat kecil rapat di ubun-ubun dan belakang kepala */}
      {Array.from({ length: 13 }, (_, i) => { const a = -168 + i * 13, bx = Math.cos(rad(a)) * 60 - 4, by = Math.sin(rad(a)) * 72 - 8; return <circle key={i} cx={bx} cy={by} r={5 + 2.5 * R(i, seed)} fill={c} />; })}
      {/* telinga */}
      <ellipse cx={mix(-8, 18, noleh)} cy={-6} rx={11} ry={17} fill={c} />
    </g>
    {/* petromaks tergantung di genggaman (lampu digambar di luar skala tokoh supaya pendarnya utuh) */}
    {lampu && lepas < 0.99 && <g transform={`translate(${genggam[0]} ${genggam[1]}) scale(0.6)`}><Petromaks x={0} y={-6} t={t} ayun={ayunLampu} c={c} seed={seed} padam={padam} /></g>}
    <Lengan x={bahuA[0]} y={bahuA[1]} lg={lgA} atas={186} bawah={172} ptangan={86} lebar={52} c={c} t={t} seed={seed + 1} lengan="pendek" />
  </g>);
};
/** posisi kaos lampu petromaks Ujang dalam ruang layar (untuk pusat cahaya adegan) */
export const lampuUjang = (x: number, y: number, s: number, dir: 1 | -1 = 1): Pt => [x + dir * 230 * s, y - 330 * s];

/** Ujang dilihat dari belakang bahu kanan (dekat kamera), kepala menoleh pelan ke kamera. (x, y) = pangkal leher. */
export const UjangBahu: React.FC<{ x: number; y: number; s?: number; t: number; noleh: number; c?: string; tepi?: string; seed?: number }> = ({ x, y, s = 1, t, noleh, c = HITAM, tepi = '#ffc27a', seed = 0 }) => {
  const u = sm(cl(noleh)), nap = 3 * sn(t * 1.4 + seed);
  // kepala belakang (u=0) ke profil menoleh ke kanan layar (u=1): titik sama banyak, dibaurkan
  const BLK: Pt[] = [[0, -300], [120, -270], [190, -180], [205, -60], [196, 40], [170, 110], [120, 150], [60, 168], [0, 172], [-60, 168], [-120, 150], [-170, 110], [-196, 40], [-205, -60], [-190, -180], [-120, -270]];
  const PRF: Pt[] = [[0, -300], [120, -275], [196, -190], [214, -80], [260, 0], [222, 40], [226, 80], [208, 118], [160, 170], [70, 168], [0, 172], [-60, 166], [-120, 148], [-170, 106], [-196, 30], [-150, -230]];
  const kp = BLK.map((p, i) => [mix(p[0], PRF[i][0], u), mix(p[1], PRF[i][1], u)] as Pt);
  return (<g transform={`translate(${x} ${y + nap}) scale(${s})`}>
    {/* bahu dan punggung: kaos lusuh dengan jahitan bahu */}
    <path d={halus([[-560, 700], [-520, 260], [-380, 140], [-160, 90], [0, 80], [170, 96], [380, 150], [540, 280], [600, 700]])} fill={c} />
    <path d="M -380 150 Q -300 300 -330 520" stroke={tepi} strokeOpacity={0.12} strokeWidth={4} fill="none" />
    {/* leher */}
    <path d="M -110 120 L -100 -20 L 110 -20 L 120 120 Z" fill={c} />
    <g transform={`rotate(${mix(0, -8, u)})`}>
      <path d={halus(kp)} fill={c} />
      {/* rambut cepak: helai pendek rapat di sepanjang kontur atas kepala */}
      {tepiRambut(kp.slice(13).concat(kp.slice(0, 4)), 70, 16, 5, c, t, seed)}
      {/* telinga bergeser saat menoleh */}
      <ellipse cx={mix(208, 40, u)} cy={-40} rx={mix(26, 40, u)} ry={62} fill={c} />
      {/* tepi cahaya di kontur wajah yang mulai tampak */}
      {u > 0.2 && <path d={halus(PRF.slice(2, 10).map((p) => [mix(BLK[2][0], p[0], u) + 2, p[1]] as Pt), false)} stroke={tepi} strokeWidth={5} strokeOpacity={0.75 * cl((u - 0.2) * 2)} fill="none" />}
      {/* mata melotot di profil */}
      {u > 0.6 && <g opacity={cl((u - 0.6) * 3)}><path d="M 150 -70 q 26 -14 44 4" stroke={tepi} strokeWidth={3} fill="none" opacity={0.7} /><circle cx={176} cy={-60} r={6} fill="#ffe8c8" /></g>}
    </g>
  </g>);
};

/** close-up profil Ujang (menghadap kanan), disinari petromaks dari bawah depan. lirik 0..1 = mata melirik ke belakang. */
export const UjangDekat: React.FC<{ x: number; y: number; s?: number; t: number; lirik?: number; napas?: number; c?: string; tepi?: string; seed?: number }> = ({ x, y, s = 1, t, lirik = 0, napas = 1, c = HITAM, tepi = '#ffc27a', seed = 0 }) => {
  const nap = 6 * sn(t * 1.9 + seed) * napas, kedip = ((t + 1.3) % 4.2) < 0.12 ? 1 : 0, l = cl(lirik);
  const P: Pt[] = [[-60, -560], [120, -540], [250, -440], [300, -300], [300, -200], [330, -150], [400, -40], [380, 0], [330, 10], [340, 60], [320, 96], [330, 130], [310, 170], [270, 236], [200, 270], [120, 270], [60, 330], [40, 520], [-160, 560], [-200, 300], [-300, 120], [-380, -100], [-360, -350], [-240, -500]];
  return (<g transform={`translate(${x} ${y + nap}) scale(${s})`}>
    {/* bahu */}
    <path d={halus([[-700, 900], [-600, 560], [-300, 470], [60, 440], [300, 520], [500, 640], [560, 900]])} fill={c} />
    <path d={halus(P)} fill={c} />
    {/* rambut cepak di kontur atas kepala: helai pendek rapat yang bergerak sedikit, tepinya tidak rata */}
    {tepiRambut(P.slice(21).concat(P.slice(0, 3)), 90, 20, 6, c, t, seed)}
    {/* telinga */}
    <path d="M -130 -170 C -200 -200 -220 -60 -150 -20 C -120 -10 -100 -60 -110 -110 Z" fill={c} stroke={tepi} strokeOpacity={0.35} strokeWidth={3} />
    {/* tepi cahaya hangat dari bawah depan: dahi, hidung, bibir, dagu */}
    <path d={halus(P.slice(3, 16), false)} stroke={tepi} strokeWidth={9} strokeOpacity={0.85} fill="none" strokeLinecap="round" />
    <path d={halus(P.slice(3, 16), false)} stroke="#fff0d0" strokeWidth={3} strokeOpacity={0.6} fill="none" />
    {/* alis berkerut, rongga mata, bola mata melirik ke belakang (kiri) */}
    <path d={`M 150 -250 Q 210 -${276 - 10 * l} 270 -240`} stroke={tepi} strokeWidth={6} strokeOpacity={0.55} fill="none" />
    {!kedip && <g><path d="M 190 -190 Q 232 -210 268 -186 Q 236 -170 192 -184 Z" fill="#e8d0b0" opacity={0.85} /><circle cx={mix(248, 204, l)} cy={-189} r={10} fill={c} /><circle cx={mix(251, 207, l)} cy={-193} r={3} fill="#fff" /></g>}
    {kedip ? <path d="M 190 -188 Q 232 -178 268 -186" stroke={tepi} strokeWidth={4} fill="none" opacity={0.6} /> : null}
    {/* kerut di sudut mata dan pipi, keringat dingin */}
    {[0, 1, 2].map((i) => <path key={i} d={`M ${180 - i * 4} ${-176 + i * 14} q -26 4 -40 ${12 + i * 6}`} stroke={tepi} strokeWidth={2.5} strokeOpacity={0.35} fill="none" />)}
    <path d="M 260 -40 Q 230 20 250 80" stroke={tepi} strokeWidth={3} strokeOpacity={0.3} fill="none" />
    {[0, 1].map((i) => { const ty = ((t * (40 + i * 25) + i * 60) % 220); return <ellipse key={i} cx={230 + i * 30} cy={-300 + ty} rx={5} ry={8} fill="#ffe8c8" opacity={0.55 * cl(1 - ty / 220)} />; })}
    {/* jambang kasar di rahang */}
    {Array.from({ length: 36 }, (_, i) => { const u = R(i, seed + 3), v = R(i, seed + 5); return <circle key={`j${i}`} cx={mix(60, 300, u)} cy={mix(150, 260, v) - 40 * u} r={2.2} fill={tepi} opacity={0.22} />; })}
    {/* jakun bergerak saat menelan ludah */}
    <path d={`M 100 ${300 + 14 * cl(sn(t * 0.9 + seed) * 3 - 2)} q 16 26 0 52`} stroke={tepi} strokeWidth={5} strokeOpacity={0.5} fill="none" />
  </g>);
};

/** perempuan berdiri di jembatan: rambut hitam panjang menutup wajah, kebaya, jarik; kepala miring, rambut dan kain bergoyang pelan */
export const Perempuan: React.FC<{ x: number; y: number; s?: number; t: number; dir?: 1 | -1; c?: string; seed?: number; miring?: number }> = ({ x, y, s = 1, t, dir = -1, c = HITAM, seed = 0, miring = 9 }) => {
  const a = anginT(t, seed) * 0.6, g = 6 * sn(t * 0.9 + seed);
  return (<g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`} fill={c}>
    {/* jarik panjang sampai mata kaki, bagian bawah basah meneteskan air */}
    <path d={halus([[-70, -520], [64, -520], [80, -260], [86 + a * 6, -20], [70 + a * 8, 2], [-60 + a * 4, 2], [-78 + a * 3, -30], [-80, -280]])} />
    {[0, 1, 2].map((i) => { const ty = (t * 120 + i * 50) % 140; return <ellipse key={i} cx={-40 + i * 40} cy={10 + ty} rx={3} ry={6} opacity={cl(1 - ty / 140)} />; })}
    {/* kebaya: badan kurus, bahu turun */}
    <path d={halus([[-74, -500], [70, -500], [76, -640], [60, -760], [20, -800], [-30, -800], [-70, -760], [-84, -640]])} />
    {/* lengan lurus tergantung, jari panjang */}
    {[-1, 1].map((d) => <g key={d}><path d={`M ${d * 62} -770 L ${d * 76 + g * 0.3} -480 L ${d * 60 + g * 0.3} -478 L ${d * 44} -760 Z`} />
      <g transform={`translate(${d * 68 + g * 0.3} -482) rotate(${d * -4})`}><Tangan h="santai" p={96} c={c} t={t} seed={seed + d} kurus={0.7} /></g></g>)}
    {/* kepala miring dan rambut panjang menjuntai di depan wajah sampai pinggang */}
    <g transform={`translate(0 -830) rotate(${miring + 1.5 * sn(t * 0.6 + seed)})`}>
      <ellipse cx={4} cy={-60} rx={58} ry={76} />
      {Array.from({ length: 26 }, (_, i) => { const u = i / 25, x0 = mix(-58, 62, u), pj = 300 + 160 * R(i, seed + 7) + 80 * Math.sin(u * Math.PI), sw = (a * 18 + 6 * sn(t * 1.1 + i * 0.7)) * (0.5 + u); return <path key={i} d={`M ${x0} -120 C ${x0 + 10} ${-20} ${x0 + sw * 0.5} ${pj * 0.5} ${x0 + sw} ${pj}`} stroke={c} strokeWidth={6 + 6 * R(i, seed + 9)} fill="none" strokeLinecap="round" />; })}
    </g>
  </g>);
};

/** ECU tangan Ujang melepas pegangan petromaks. buka 0 menggenggam .. 1 terbuka; lampu ikut turun (jatuh) */
export const TanganLepas: React.FC<{ x: number; y: number; s?: number; t: number; buka: number; jatuh: number; c?: string; tepi?: string }> = ({ x, y, s = 1, t, buka, jatuh, c = HITAM, tepi = '#ffc27a' }) => {
  const g = 3 * sn(t * 37) + 2 * sn(t * 53);
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* lengan bawah masuk dari kiri atas */}
    <path d={`M -700 -520 L -60 -70 L -10 40 L -700 -330 Z`} fill={c} />
    <path d="M -700 -520 L -60 -70" stroke={tepi} strokeOpacity={0.5} strokeWidth={6} />
    {/* urat di punggung tangan */}
    <g transform={`translate(${g} ${g * 0.5}) rotate(-40)`}>
      <Tangan h={buka > 0.4 ? 'terbuka' : buka > 0.15 ? 'tangkup' : 'genggam'} p={420} c={c} t={t} seed={4} />
      <path d="M -40 40 q 10 80 -6 150 M 20 30 q 18 90 10 160" stroke={tepi} strokeOpacity={0.3} strokeWidth={5} fill="none" />
    </g>
    {/* petromaks utuh tergantung di pegangan, lepas dan jatuh menjauh */}
    <Petromaks x={70 + jatuh * 50} y={120 + jatuh * jatuh * 1700} s={2.2} t={t} ayun={jatuh * 28 + 3 * sn(t * 3)} c={c} />
  </g>);
};
