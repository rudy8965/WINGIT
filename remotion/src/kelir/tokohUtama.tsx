import React from 'react';
import { TokohBaru, TokohBaruP, Busana } from './tokohBaru';
import { TokohKertas, TokohKertasP } from './tokohKertas';
import { rotP, cl } from './gerak';

// TOKOH UTAMA WINGIT: RAKA (desain WINGIT sendiri, gaya siluet kelir).
// Ciri yang langsung dikenali dari siluetnya:
//  1) iket kepala dengan ujung runcing di depan dan dua ekor kain panjang yang berkibar (makin cepat makin mendatar),
//  2) lampu teplok di tangan, api kecil yang berkedip dan menerangi sekitar,
//  3) sarung diselempangkan, gulungannya menonjol di pinggang belakang.
// Memakai rig <TokohBaru> (jalan, lari, duduk, lesehan, jongkok, tidur, perpindahan halus).
type P = [number, number];
type B = Omit<TokohBaruP, 'x' | 'y'> & { x: number; y: number; /** lampu teplok menyala (default ya) */ teplok?: boolean };
const K = '#120a06';

/** pita kain meruncing dari titik a mengikuti lengkung a->c->e, lebar w0 ke w1 */
const pita = (a: P, c: P, e: P, w0: number, w1: number) => {
  const N = 10, L: P[] = [], R: P[] = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N, x = (1 - u) * (1 - u) * a[0] + 2 * u * (1 - u) * c[0] + u * u * e[0], y = (1 - u) * (1 - u) * a[1] + 2 * u * (1 - u) * c[1] + u * u * e[1];
    const tx = 2 * (1 - u) * (c[0] - a[0]) + 2 * u * (e[0] - c[0]), ty = 2 * (1 - u) * (c[1] - a[1]) + 2 * u * (e[1] - c[1]), d = Math.hypot(tx, ty) || 1;
    const w = (w0 + (w1 - w0) * u) / 2; L.push([x - (ty / d) * w, y + (tx / d) * w]); R.push([x + (ty / d) * w, y - (tx / d) * w]);
  }
  const tip = R[N], tip2: P = [e[0] + (e[0] - c[0]) * 0.06, e[1] + (e[1] - c[1]) * 0.06]; // ujung sedikit bercabang
  return `M ${L.map((q) => q.join(' ')).join(' L ')} L ${tip2[0]} ${tip2[1]} L ${tip[0]} ${tip[1]} L ${R.slice().reverse().map((q) => q.join(' ')).join(' L ')} Z`;
};

export const Iket: React.FC<{ b: Busana }> = ({ b }) => {
  // arah ekor di dunia: menggantung saat diam, makin mendatar ke belakang saat jalan/lari, rebah di tanah saat berbaring
  const v = cl(b.spd / 600), base = 74 - 28 * v - 32 * b.run; // kain iket kaku: saat diam pun ekornya sedikit mencuat ke belakang
  const th = base + (172 - base) * b.baring;
  const putar = -(b.rot + b.kepala); // dari dunia ke bingkai kepala
  const knot: P = [-60, -936];
  const ekor = (len: number, fase: number, w0: number) => {
    const kib = (3 + 9 * v + 10 * b.run) * (1 - b.baring), om = 5 + 5 * v + 6 * b.run;
    const ang = (th + kib * Math.sin(b.t * om + fase)) * Math.PI / 180;
    const d: P = [-Math.cos(ang), Math.sin(ang)], n: P = [-d[1], d[0]];
    const wv = kib * 1.6 * Math.sin(b.t * om * 1.3 + fase + 1.2);
    const sag = len * 0.22 * (1 - v) * (1 - b.run) * (1 - b.baring); // kain melengkung turun karena berat sendiri
    const cW: P = [knot[0] + d[0] * len * 0.5 + n[0] * wv - sag * 0.5, knot[1] + d[1] * len * 0.5 + n[1] * wv + sag];
    const eW: P = [knot[0] + d[0] * len - n[0] * wv * 0.6, knot[1] + d[1] * len - n[1] * wv * 0.6];
    return <path d={pita(knot, rotP(cW, putar, knot), rotP(eW, putar, knot), w0, 7)} fill={K} />;
  };
  return <g transform={`rotate(${b.kepala} 0 -840)`}>
    {ekor(240, 0, 28)}{ekor(185, 1.9, 22)}
    {/* ikatan kain melingkar kepala, ujung runcing tegak di depan, simpul di belakang */}
    <path d="M 64 -938 C 60 -976 32 -998 2 -998 C -32 -998 -56 -976 -58 -948 L -54 -926 C -22 -942 28 -948 64 -930 Z" fill={K} />
    <path d="M 22 -990 L 44 -1036 L 62 -968 Z" fill={K} />
    <circle cx={knot[0]} cy={knot[1]} r={19} fill={K} />
  </g>;
};

const teplokAyun = (b: Busana) => { const v = cl(b.spd / 600); return (b.jalan ? -5 * v - 8 * b.run + 7 * b.lag : 0) + 2.2 * Math.sin(b.t * 1.7); };
const kedip = (t: number) => 1 + 0.12 * Math.sin(t * 23) + 0.08 * Math.sin(t * 37 + 1) + 0.05 * Math.sin(t * 61 + 2);
/** cahaya teplok: digambar DI BELAKANG badan supaya siluet tetap pekat */
export const TeplokCahaya: React.FC<{ b: Busana }> = ({ b }) => { const f = kedip(b.t);
  return <g transform={`translate(${b.h1[0]} ${b.h1[1] + 26}) rotate(${-b.rot + teplokAyun(b)})`}>
    <defs><radialGradient id="tplkGlow"><stop offset="0" stopColor="#ffd27a" stopOpacity="0.85" /><stop offset="0.35" stopColor="#ffb04a" stopOpacity="0.35" /><stop offset="1" stopColor="#ff9a2a" stopOpacity="0" /></radialGradient></defs>
    <circle cx={0} cy={74} r={230 * (0.96 + 0.04 * f)} fill="url(#tplkGlow)" opacity={0.75 * (0.9 + 0.1 * f)} style={{ mixBlendMode: 'screen' }} /></g>; };
export const Teplok: React.FC<{ b: Busana }> = ({ b }) => {
  const v = cl(b.spd / 600);
  const ayun = teplokAyun(b), f = kedip(b.t);
  const lean = (b.jalan ? 10 * v + 18 * b.run : 0) + 4 * Math.sin(b.t * 9 + 0.5); // api condong ke belakang saat berjalan
  const fy = 84, fh = 30 * f;
  return <g transform={`translate(${b.h1[0]} ${b.h1[1] + 26}) rotate(${-b.rot + ayun})`}>
    <path d="M -10 0 C -16 12 -16 24 -10 32 M 10 0 C 16 12 16 24 10 32" fill="none" stroke={K} strokeWidth={4} />
    <rect x={-16} y={30} width={32} height={9} rx={2} fill={K} />
    <path d="M -10 39 C -24 54 -24 86 -14 100 L 14 100 C 24 86 24 54 10 39 Z" fill="#f4c27a" opacity={0.28} stroke={K} strokeWidth={3} />
    <g transform={`rotate(${-lean} 0 ${fy})`}>
      <path d={`M 0 ${fy - fh} C 8 ${fy - fh * 0.55} 9 ${fy - 6} 0 ${fy + 2} C -9 ${fy - 6} -8 ${fy - fh * 0.55} 0 ${fy - fh} Z`} fill="#ffc35a" />
      <path d={`M 0 ${fy - fh * 0.55} C 4 ${fy - fh * 0.3} 4 ${fy - 4} 0 ${fy} C -4 ${fy - 4} -4 ${fy - fh * 0.3} 0 ${fy - fh * 0.55} Z`} fill="#fff1c8" />
    </g>
    <path d="M -24 100 L 24 100 C 30 112 28 128 18 132 L -18 132 C -28 128 -30 112 -24 100 Z" fill={K} />
  </g>;
};

/** pakaian khas Raka: sarung selempang dengan gulungan di pinggang belakang, iket berekor, teplok */
const pakaianRaka = (teplok: boolean) => (b: Busana) => <g>
  <path d="M -42 -806 C -10 -760 24 -680 46 -606" fill="none" stroke={K} strokeWidth={26} strokeLinecap="round" />
  <ellipse cx={-70} cy={-640} rx={30} ry={48} fill={K} transform={`rotate(${-8 + 3 * b.lag} -70 -640)`} />
  <Iket b={b} />
  {teplok && <Teplok b={b} />}
</g>;

/** Raka, pemuda kampung (sekitar 24 tahun): iket kepala berekor, sarung diselempangkan, membawa lampu teplok. */
export const Raka = ({ teplok = true, ...p }: B) => <TokohBaru rim={false} polos umur={24} tall={1.03} fat={0.95} rambut="pendek" menenteng={teplok} arm={teplok ? [16, 30] : [4, 10]} pakaian={pakaianRaka(teplok)} belakang={teplok ? (b: Busana) => <TeplokCahaya b={b} /> : undefined} {...p} />;
Raka.base = { tall: 1.03 };

/** Raka versi wayang kertas (gaya potongan kertas di balik kelir) */
export const RakaKertas = (p: Omit<TokohKertasP, 'x' | 'y'> & { x: number; y: number }) => <TokohKertas bentuk="raka" umur={24} sarung arm={[34, 10]} {...p} />;
RakaKertas.base = { tall: 1.03 };

export const TOKOH_UTAMA = { Raka, RakaKertas };
