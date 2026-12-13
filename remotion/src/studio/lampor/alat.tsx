import React from 'react';
import { uid, sn, R } from '../sareupna/alat';
// Alat gambar "Lampor". Utilitas filter (lapis kabur, siluet bertepi cahaya, bayangan) dipakai ulang tanpa diubah;
// palet, api, lampu dan semua benda di folder ini dibuat baru untuk video ini.
export { R, sn, cs, cl, sm, mix, uid, Lapis, Bayangan, BayangTanah, BayangDinding, Kabut, KainLayar, Pendar, TepiCahaya } from '../sareupna/alat';
export const HITAM = '#0a0504';
export const W = 1080, H = 1920;

export type PalL = { langit: [string, string, string, string]; sumber: string; sinar: string; kabut: string; lapis: [string, string, string, string]; air: string; tanah: string };
export const PL: Record<'subuh' | 'pagi' | 'malam' | 'larut', PalL> = {
  /** fajar berkabut: matahari baru muncul di balik gunung, jingga pucat */
  subuh: { langit: ['#2a1820', '#6e3424', '#c8682e', '#f2a65a'], sumber: '#fff1c8', sinar: '#ffc07a', kabut: '#f0aa70', lapis: ['#8e4a2c', '#5a2a16', '#2e140a', '#0e0604'], air: '#f0a060', tanah: '#3a1a0e' },
  /** pagi: cahaya lebih tinggi dan hangat */
  pagi: { langit: ['#3a2018', '#8a4424', '#dc8440', '#f8c07a'], sumber: '#fff6da', sinar: '#ffd08e', kabut: '#f6bb82', lapis: ['#9a5630', '#62301a', '#32160b', '#100604'], air: '#f6b070', tanah: '#40200f' },
  /** malam: langit merah gelap, bulan pucat jauh; cahaya hangat dari obor dan teplok */
  malam: { langit: ['#0a0508', '#261016', '#5a2418', '#a04a24'], sumber: '#f2dcb0', sinar: '#d07a3e', kabut: '#8a4428', lapis: ['#4a2214', '#2c140b', '#160906', '#050201'], air: '#7a3c22', tanah: '#1c0c06' },
  /** tengah malam: lebih pekat, kabut tebal */
  larut: { langit: ['#060308', '#1a0c10', '#4a1c16', '#8a3a20'], sumber: '#ecd0a2', sinar: '#b0623a', kabut: '#7a3a22', lapis: ['#3c1a10', '#24100a', '#120705', '#040101'], air: '#5a2a18', tanah: '#140805' },
};
export const API = '#ffb050';
/** nyala api: denyut tak beraturan 0.8..1.08 */
export const denyut = (t: number, seed = 0) => 0.93 + 0.05 * sn(t * 9.3 + seed) + 0.03 * sn(t * 21.7 + seed * 1.3) + 0.02 * sn(t * 43 + seed * 2) - 0.07 * Math.max(0, sn(t * 1.7 + seed) - 0.9) * 10;

/** Lidah api asli: tiga lapis (merah jingga luar, kuning tengah, inti pucat), ujung bergoyang, lidah kecil memecah, bara kecil naik.
 *  (x, y) = pangkal api, h = tinggi, angin = condong ke samping. Tidak pernah berupa lingkaran. */
export const Api: React.FC<{ x: number; y: number; h?: number; t: number; seed?: number; angin?: number; op?: number; bara?: boolean }> = ({ x, y, h = 60, t, seed = 0, angin = 0, op = 1, bara = true }) => {
  const id = uid(), k = denyut(t, seed), hh = h * k;
  const lidah = (sk: number, w: number, ph: number) => { const tip = angin * hh * sk * 0.5 + hh * sk * 0.16 * sn(t * 7.1 + ph + seed) + hh * sk * 0.07 * sn(t * 17 + ph);
    const ww = w * (0.92 + 0.08 * sn(t * 11 + ph)), Hh = hh * sk;
    return `M ${-ww} 0 C ${-ww * 1.15} ${-Hh * 0.35} ${-ww * 0.55 + tip * 0.3} ${-Hh * 0.62} ${tip * 0.55 - ww * 0.18} ${-Hh * 0.8} C ${tip * 0.8} ${-Hh * 0.9} ${tip} ${-Hh * 0.97} ${tip} ${-Hh} C ${tip + ww * 0.12} ${-Hh * 0.86} ${ww * 0.5 + tip * 0.5} ${-Hh * 0.66} ${ww * 0.78 + tip * 0.2} ${-Hh * 0.42} C ${ww * 1.08} ${-Hh * 0.22} ${ww * 0.9} ${Hh * 0.08} 0 ${Hh * 0.1} C ${-ww * 0.5} ${Hh * 0.1} ${-ww * 0.9} ${Hh * 0.06} ${-ww} 0 Z`; };
  const w0 = h * 0.24;
  const pecah = [0, 1, 2].map((i) => { const ph = (t * (1.3 + i * 0.37) + R(i, seed)) % 1, xx = (R(i, seed + 4) - 0.5) * w0 * 1.2 + angin * hh * 0.4 * ph, yy = -hh * (0.75 + ph * 0.55);
    return <path key={i} d={`M ${xx - 4 * (1 - ph)} ${yy} Q ${xx} ${yy - 14 * (1 - ph)} ${xx + 4 * (1 - ph)} ${yy} Q ${xx} ${yy + 6} ${xx - 4 * (1 - ph)} ${yy} Z`} fill="#ff8a30" opacity={(1 - ph) * 0.8} />; });
  return (<g transform={`translate(${x} ${y})`} opacity={op}>
    <defs><filter id={id} x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation={Math.max(0.6, h * 0.02)} /></filter></defs>
    <g filter={`url(#${id})`}>
      <path d={lidah(1, w0, 0)} fill="#e0501c" opacity={0.92} />
      <path d={lidah(0.86, w0 * 0.78, 1.7)} fill="#ff8f2c" />
      <path d={lidah(0.66, w0 * 0.55, 3.1)} fill="#ffc455" />
      <path d={lidah(0.4, w0 * 0.32, 4.4)} fill="#fff0c0" />
      <path d={`M ${-w0 * 0.25} ${h * 0.02} Q 0 ${-h * 0.12} ${w0 * 0.25} ${h * 0.02} Z`} fill="#7a90c8" opacity={0.5} />
      {pecah}
    </g>
    {bara && [0, 1, 2, 3].map((i) => { const ph = (t * (0.45 + R(i, seed + 7) * 0.3) + R(i, seed + 8)) % 1; return <circle key={i} cx={(R(i, seed + 9) - 0.5) * w0 * 2 + angin * h * 1.2 * ph + 6 * sn(t * 3 + i)} cy={-hh - ph * h * 1.6} r={1.6 + R(i, 3) * 1.4} fill="#ffb060" opacity={(1 - ph) * 0.9} />; })}
  </g>);
};

/** Obor bambu: batang bambu beruas, tempurung sabut di atas, api besar. (x,y) = ujung bawah batang, bisa dipegang dengan rot */
export const Obor: React.FC<{ x: number; y: number; s?: number; t: number; seed?: number; rot?: number; angin?: number; panjang?: number; c?: string }> = ({ x, y, s = 1, t, seed = 0, rot = 0, angin = 0.15, panjang = 300, c = HITAM }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d={`M -9 0 L -11 ${-panjang} L 11 ${-panjang} L 9 0 Z`} fill={c} />
    {[0.25, 0.55, 0.82].map((u, i) => <rect key={i} x={-12} y={-panjang * u - 3} width={24} height={6} rx={2} fill={c} />)}
    <path d={`M -18 ${-panjang} L -22 ${-panjang - 30} C -10 ${-panjang - 38} 10 ${-panjang - 38} 22 ${-panjang - 30} L 18 ${-panjang} Z`} fill={c} />
    <g transform={`rotate(${-rot})`}><Api x={Math.sin((rot * Math.PI) / 180) * (panjang + 30)} y={-Math.cos((rot * Math.PI) / 180) * (panjang + 30)} h={86} t={t} seed={seed} angin={angin} /></g>
  </g>);

/** Lampu teplok dinding: tatakan seng, tabung minyak, semprong kaca bening dengan api kecil di dalam, pemantul bundar */
export const Teplok: React.FC<{ x: number; y: number; s?: number; t: number; seed?: number; padam?: number; c?: string; pantul?: boolean }> = ({ x, y, s = 1, t, seed = 0, padam = 0, c = HITAM, pantul = true }) => {
  const id = uid();
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    {pantul && <circle cx={0} cy={-70} r={62} fill={c} />}
    {pantul && <circle cx={0} cy={-70} r={52} fill="#2a1408" opacity={0.7 * (1 - padam)} />}
    <path d="M -6 60 L 6 60 L 6 -10 L -6 -10 Z" fill={c} />
    <path d="M -34 60 C -40 30 -30 14 0 12 C 30 14 40 30 34 60 Z" fill={c} />
    <rect x={-12} y={0} width={24} height={14} fill={c} />
    {/* semprong kaca: bentuk bohlam memanjang, tepi tipis, kaca agak berasap di atas */}
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a1a12" stopOpacity={0.85} /><stop offset="0.35" stopColor="#ffcf8a" stopOpacity={0.18 * (1 - padam)} /><stop offset="1" stopColor="#ffcf8a" stopOpacity={0.08} /></linearGradient></defs>
    <path d="M -10 0 C -12 -14 -30 -24 -30 -52 C -30 -80 -12 -86 -12 -104 L 12 -104 C 12 -86 30 -80 30 -52 C 30 -24 12 -14 10 0 Z" fill={`url(#${id})`} stroke={c} strokeWidth={3} />
    {padam < 0.99 && <Api x={0} y={-14} h={40} t={t} seed={seed} op={1 - padam} bara={false} />}
  </g>);
};

/** Pendar hangat besar untuk api (gradasi, dibaurkan screen) */
export const Cahaya: React.FC<{ x: number; y: number; r: number; t?: number; seed?: number; c?: string; op?: number }> = ({ x, y, r, t = 0, seed = 0, c = '#ff9a48', op = 1 }) => {
  const id = uid(), k = denyut(t, seed);
  return (<g style={{ mixBlendMode: 'screen' }} opacity={op * (0.82 + 0.18 * k)}><defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={0.75} /><stop offset="0.25" stopColor={c} stopOpacity={0.32} /><stop offset="0.6" stopColor={c} stopOpacity={0.08} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs>
    <circle cx={x} cy={y} r={r * (0.97 + 0.03 * k)} fill={`url(#${id})`} /></g>);
};
