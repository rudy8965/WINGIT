import React from 'react';
import { uid, sn, R } from '../sareupna/alat';
// Alat gambar "Kuburan di Belakang Rumah" (Pak Sastro). Utilitas filter (lapis kabur, siluet bertepi cahaya, bayangan, kabut)
// dipakai ulang tanpa diubah; palet, api, lampu, senter dan semua benda di folder ini dibuat baru untuk video ini.
export { R, sn, cs, cl, sm, mix, uid, Lapis, Bayangan, BayangTanah, BayangDinding, Kabut, KainLayar, Pendar, TepiCahaya } from '../sareupna/alat';
export const HITAM = '#090403';
export const W = 1080, H = 1920;

export type PalS = { langit: [string, string, string, string]; sumber: string; sinar: string; kabut: string; lapis: [string, string, string, string]; tanah: string };
export const PK: Record<'malam' | 'larut' | 'pagi' | 'kilas' | 'senja', PalS> = {
  /** malam kebun: langit merah tembaga gelap, bulan sabit pucat, lampu minyak jadi satu-satunya cahaya hangat */
  malam: { langit: ['#07040a', '#1e0c12', '#4a1a14', '#8a3a1e'], sumber: '#efd6a8', sinar: '#d27a3a', kabut: '#7e3c24', lapis: ['#46200f', '#2a1209', '#150805', '#050201'], tanah: '#1a0b06' },
  /** larut: lebih pekat, kabut rendah */
  larut: { langit: ['#050207', '#160a0e', '#3a1510', '#70301a'], sumber: '#e8cc9a', sinar: '#b0603a', kabut: '#6a301c', lapis: ['#3a1a0e', '#221008', '#100604', '#030101'], tanah: '#130805' },
  /** pagi cerah di halaman (anak-anak tumbuh sehat) */
  pagi: { langit: ['#40241a', '#94502a', '#e0904a', '#fac884'], sumber: '#fff4d6', sinar: '#ffd290', kabut: '#f4be86', lapis: ['#9c5a32', '#66341c', '#34180c', '#110704'], tanah: '#44220f' },
  /** kilas balik: sepia pudar, kabur di tepi */
  kilas: { langit: ['#2a1a12', '#5e3a22', '#a06a3c', '#d6a46a'], sumber: '#f6e2b8', sinar: '#e0aa6a', kabut: '#c48c58', lapis: ['#7a5034', '#4e301c', '#28180c', '#0e0805'], tanah: '#33200f' },
  /** senja (perjalanan ke dukun) */
  senja: { langit: ['#1c0e14', '#5a2218', '#b0502a', '#f09a52'], sumber: '#fff0c8', sinar: '#ffb46a', kabut: '#e0885a', lapis: ['#82401f', '#521f10', '#2a0f07', '#0c0403'], tanah: '#2e1308' },
};
/** denyut nyala api kecil: tak beraturan, sesekali meredup */
export const kedip = (t: number, seed = 0) => 0.92 + 0.05 * sn(t * 8.7 + seed) + 0.035 * sn(t * 19.3 + seed * 1.7) + 0.025 * sn(t * 41 + seed * 2.3) - 0.08 * Math.max(0, sn(t * 1.9 + seed) - 0.88) * 8;

/** Lidah api lampu minyak: empat lapis (merah tua, jingga, kuning, inti pucat) dengan pangkal biru, ujung meliuk, kadang memecah.
 *  Bukan lingkaran. (x, y) = sumbu, h = tinggi, angin = condong. */
export const Nyala: React.FC<{ x: number; y: number; h?: number; t: number; seed?: number; angin?: number; op?: number; asap?: boolean }> = ({ x, y, h = 50, t, seed = 0, angin = 0, op = 1, asap = true }) => {
  const id = uid(), k = kedip(t, seed), hh = h * k;
  const lidah = (sk: number, w: number, ph: number) => {
    const tip = angin * hh * sk * 0.55 + hh * sk * 0.13 * sn(t * 6.3 + ph + seed) + hh * sk * 0.06 * sn(t * 15.7 + ph * 2), Hh = hh * sk, ww = w * (0.9 + 0.1 * sn(t * 9.1 + ph));
    return `M ${-ww} 0 C ${-ww * 1.2} ${-Hh * 0.3} ${-ww * 0.5 + tip * 0.25} ${-Hh * 0.6} ${tip * 0.5 - ww * 0.15} ${-Hh * 0.82} Q ${tip * 0.9} ${-Hh * 0.95} ${tip} ${-Hh} Q ${tip + ww * 0.25} ${-Hh * 0.8} ${ww * 0.7 + tip * 0.25} ${-Hh * 0.45} C ${ww * 1.15} ${-Hh * 0.2} ${ww * 0.85} ${Hh * 0.1} 0 ${Hh * 0.12} C ${-ww * 0.55} ${Hh * 0.12} ${-ww * 0.9} ${Hh * 0.06} ${-ww} 0 Z`;
  };
  const w0 = h * 0.22;
  return (<g transform={`translate(${x} ${y})`} opacity={op}>
    <defs><filter id={id} x="-120%" y="-120%" width="340%" height="340%"><feGaussianBlur stdDeviation={Math.max(0.5, h * 0.018)} /></filter></defs>
    {asap && [0, 1, 2].map((i) => { const ph = (t * 0.22 + R(i, seed + 3)) % 1, xx = angin * h * 2 * ph + 10 * sn(t * 1.3 + i * 2) * ph;
      return <path key={i} d={`M ${xx - 6} ${-hh - ph * h * 3} q ${8 + 6 * sn(t + i)} ${-h * 0.4} 0 ${-h * 0.8}`} stroke="#2a1a14" strokeWidth={4 + ph * 10} strokeOpacity={0.25 * (1 - ph)} fill="none" strokeLinecap="round" />; })}
    <g filter={`url(#${id})`}>
      <path d={lidah(1, w0, 0)} fill="#c8401a" opacity={0.9} />
      <path d={lidah(0.88, w0 * 0.8, 1.3)} fill="#f07a26" />
      <path d={lidah(0.68, w0 * 0.58, 2.6)} fill="#ffbe4e" />
      <path d={lidah(0.42, w0 * 0.34, 3.9)} fill="#fff2c6" />
      <path d={`M ${-w0 * 0.3} ${h * 0.03} Q 0 ${-h * 0.14} ${w0 * 0.3} ${h * 0.03} Z`} fill="#6c84c4" opacity={0.55} />
    </g>
  </g>);
};

/** Pendar cahaya hangat (gradasi, dibaurkan screen), ikut berkedip bersama api */
export const Sinar: React.FC<{ x: number; y: number; r: number; t?: number; seed?: number; c?: string; op?: number }> = ({ x, y, r, t = 0, seed = 0, c = '#ff9a48', op = 1 }) => {
  const id = uid(), k = kedip(t, seed);
  return (<g style={{ mixBlendMode: 'screen' }} opacity={op * (0.8 + 0.2 * k)}><defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={0.7} /><stop offset="0.22" stopColor={c} stopOpacity={0.3} /><stop offset="0.6" stopColor={c} stopOpacity={0.07} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs>
    <circle cx={x} cy={y} r={r * (0.97 + 0.03 * k)} fill={`url(#${id})`} /></g>);
};

/** Lampu minyak (senthir): kaleng bekas berleher, sumbu kain, tutup kawat; api kecil berkedip. (x,y) = alas kaleng */
export const Senthir: React.FC<{ x: number; y: number; s?: number; t: number; seed?: number; angin?: number; c?: string; tangkai?: boolean }> = ({ x, y, s = 1, t, seed = 0, angin = 0, c = HITAM, tangkai = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -34 0 L -30 -60 C -30 -70 -20 -74 -10 -76 L -8 -92 L 8 -92 L 10 -76 C 20 -74 30 -70 30 -60 L 34 0 Z" fill={c} />
    <path d="M -34 -20 L 34 -20" stroke="#3a2418" strokeWidth={3} opacity={0.6} />
    <path d="M -4 -92 L -3 -102 L 3 -102 L 4 -92 Z" fill="#1a0e08" />
    {tangkai && <path d="M 30 -50 C 62 -50 62 -10 32 -8" stroke={c} strokeWidth={7} fill="none" />}
    <Nyala x={0} y={-102} h={46} t={t} seed={seed} angin={angin} />
  </g>);

/** Senter tua berbadan logam bergerigi, kepala lebar, bohlam kuning hangat; sinar kerucut berdebu ke arah sudut (derajat, 0 = kanan).
 *  (x,y) = pangkal pegangan. Sinar digambar terpisah dengan SorotSenter agar bisa di belakang/di depan benda. */
export const Senter: React.FC<{ x: number; y: number; s?: number; rot?: number; t: number; c?: string; nyala?: number }> = ({ x, y, s = 1, rot = 0, t, c = HITAM, nyala = 1 }) => {
  const id = uid(), k = 0.96 + 0.04 * sn(t * 13) * sn(t * 3.1);
  return (<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <defs><radialGradient id={id}><stop offset="0" stopColor="#fffbe8" /><stop offset="0.35" stopColor="#ffe6a0" /><stop offset="1" stopColor="#ffb050" stopOpacity={0.2} /></radialGradient></defs>
    <rect x={0} y={-16} width={130} height={32} rx={8} fill={c} />
    {[20, 40, 60, 80, 100].map((u) => <rect key={u} x={u} y={-18} width={8} height={36} rx={2} fill={c} />)}
    <path d="M 130 -16 L 170 -34 L 182 -34 L 182 34 L 170 34 L 130 16 Z" fill={c} />
    <rect x={56} y={-24} width={18} height={10} rx={3} fill="#2a1a10" />
    <ellipse cx={183} cy={0} rx={7} ry={32} fill={`url(#${id})`} opacity={nyala * k} />
  </g>);
};
/** Sinar senter: kerucut hangat berbintik debu melayang. (x,y) = kaca senter, sudut derajat, panjang L. */
export const SorotSenter: React.FC<{ x: number; y: number; sudut: number; L?: number; lebar?: number; t: number; op?: number }> = ({ x, y, sudut, L = 1400, lebar = 26, t, op = 1 }) => {
  const id = uid(), a = (lebar * Math.PI) / 180, k = 0.95 + 0.05 * sn(t * 13) * sn(t * 3.1);
  const p1 = [x + L * Math.cos((sudut * Math.PI) / 180 - a / 2), y + L * Math.sin((sudut * Math.PI) / 180 - a / 2)], p2 = [x + L * Math.cos((sudut * Math.PI) / 180 + a / 2), y + L * Math.sin((sudut * Math.PI) / 180 + a / 2)];
  return (<g style={{ mixBlendMode: 'screen' }} opacity={op * k}>
    <defs><radialGradient id={id} cx={x} cy={y} r={L} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#ffe8b0" stopOpacity={0.55} /><stop offset="0.35" stopColor="#ffc878" stopOpacity={0.22} /><stop offset="1" stopColor="#ff9a48" stopOpacity={0} /></radialGradient>
      <filter id={id + 'b'} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={10} /></filter></defs>
    <path d={`M ${x} ${y - 10} L ${p1[0]} ${p1[1]} L ${p2[0]} ${p2[1]} L ${x} ${y + 10} Z`} fill={`url(#${id})`} filter={`url(#${id}b)`} />
    {Array.from({ length: 26 }, (_, i) => { const u = (R(i, 4) + t * 0.02 * (0.5 + R(i, 5))) % 1, v = R(i, 6) - 0.5, d = 80 + u * L * 0.8, ang = (sudut * Math.PI) / 180 + v * a * 0.8;
      return <circle key={i} cx={x + d * Math.cos(ang) + 6 * sn(t * 0.7 + i)} cy={y + d * Math.sin(ang) + 6 * sn(t * 0.5 + i * 2)} r={1.4 + R(i, 7) * 2} fill="#ffe6b0" opacity={0.5 * (1 - u)} />; })}
  </g>);
};

/** Tungku tanah dapur: dua lubang, bara merah berdenyut, api kecil menjilat panci */
export const Tungku: React.FC<{ x: number; y: number; s?: number; t: number; c?: string }> = ({ x, y, s = 1, t, c = HITAM }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -200 0 L -190 -150 C -120 -170 120 -170 190 -150 L 200 0 Z" fill={c} />
    {[-90, 90].map((dx, i) => <g key={i}><path d={`M ${dx - 50} -10 L ${dx - 44} -90 Q ${dx} -120 ${dx + 44} -90 L ${dx + 50} -10 Z`} fill="#2a0c04" />
      <path d={`M ${dx - 40} -14 Q ${dx} -40 ${dx + 40} -14 Z`} fill="#ff6a20" opacity={0.6 + 0.3 * kedip(t, i)} />
      <Nyala x={dx - 10} y={-20} h={46} t={t} seed={i + 3} asap={false} /><Nyala x={dx + 14} y={-18} h={34} t={t} seed={i + 7} asap={false} />
      <path d={`M ${dx - 70} -150 L ${dx - 60} -230 C ${dx - 30} -244 ${dx + 30} -244 ${dx + 60} -230 L ${dx + 70} -150 Z`} fill={c} /></g>)}
  </g>);
