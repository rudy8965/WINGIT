import React from 'react';
import { R, sn, uid, HITAM, Pendar } from './alat';

// Benda dan tubuh untuk shot dekat "Layangan Sareupna": tangan (anak, ibu, jari panjang si perempuan), wajah perempuan
// yang digambar detail (bukan oval putih), korek api. (x, y) = pergelangan/pusat, rot = derajat.

type Jari = { a: number; tekuk: number };
/** Tangan siluet dari pergelangan menghadap ke atas (sumbu -y). jari: 4 jari + ibu jari, tekuk 0..1. panjang = faktor jari. */
export const Tangan: React.FC<{ x: number; y: number; s?: number; rot?: number; tekuk?: number[]; panjang?: number; kurus?: number; kuku?: boolean; c?: string; flip?: boolean; lengan?: number; t?: number }> = ({ x, y, s = 1, rot = 0, tekuk = [0.2, 0.2, 0.2, 0.2, 0.2], panjang = 1, kurus = 1, kuku = false, c = HITAM, flip = false, lengan = 400, t = 0 }) => {
  const jari: Jari[] = [{ a: -0.32, tekuk: tekuk[0] }, { a: -0.1, tekuk: tekuk[1] }, { a: 0.1, tekuk: tekuk[2] }, { a: 0.3, tekuk: tekuk[3] }];
  const pj = [0.92, 1.0, 0.96, 0.8], lebar = 22 * kurus;
  const ruas = (x0: number, y0: number, ang: number, L: number, w: number, k: string): [React.ReactNode, number, number] => { const x1 = x0 + Math.sin(ang) * L, y1 = y0 - Math.cos(ang) * L;
    return [<g key={k}><line x1={x0} y1={y0} x2={x1} y2={y1} stroke={c} strokeWidth={w} strokeLinecap="round" /></g>, x1, y1]; };
  const el: React.ReactNode[] = [];
  jari.forEach((j, i) => { const bx = -46 + i * 30, by = -150, L = 80 * pj[i] * panjang, gem = 0.9 * sn(t * 1.3 + i) * 0.03;
    let a = j.a + gem, xx = bx, yy = by;
    for (let k = 0; k < 3; k++) { const [n, nx, ny] = ruas(xx, yy, a, L * [0.5, 0.32, 0.26][k] * (k === 0 ? 1.1 : 1), lebar * [1, 0.88, 0.75][k], `${i}-${k}`); el.push(n); xx = nx; yy = ny; a += j.tekuk * [0.7, 1.1, 0.9][k]; }
    if (kuku) el.push(<path key={'k' + i} d={`M ${xx - 6} ${yy} L ${xx + Math.sin(a) * 34} ${yy - Math.cos(a) * 34} L ${xx + 6} ${yy} Z`} fill={c} />); });
  // ibu jari
  { let a = -1.0 - tekuk[4] * 0.4, xx = -56, yy = -70; for (let k = 0; k < 2; k++) { const [n, nx, ny] = ruas(xx, yy, a, 52 * panjang, lebar * (1.15 - k * 0.2), 'i' + k); el.push(n); xx = nx; yy = ny; a += 0.4 + tekuk[4] * 0.8; } if (kuku) el.push(<path key="ki" d={`M ${xx - 6} ${yy} L ${xx + Math.sin(a) * 28} ${yy - Math.cos(a) * 28} L ${xx + 6} ${yy} Z`} fill={c} />); }
  return (<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}>
    <path d={`M -40 ${lengan} L -42 0 C -70 -40 -70 -120 -58 -160 L 50 -164 C 64 -120 60 -40 40 0 L 38 ${lengan} Z`} fill={c} transform={`scale(${kurus} 1)`} />
    {el}
  </g>);
};

/** batang korek api menyala */
export const Korek: React.FC<{ x: number; y: number; s?: number; t: number; rot?: number }> = ({ x, y, s = 1, t, rot = 0 }) => { const id = uid(), h = 46 * (0.9 + 0.1 * sn(t * 13)), sw = 3 * sn(t * 7);
  return (<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><defs><radialGradient id={id} cx="50%" cy="80%" r="70%"><stop offset="0" stopColor="#fffbe6" /><stop offset="0.4" stopColor="#ffd060" /><stop offset="1" stopColor="#e05a10" stopOpacity="0.7" /></radialGradient></defs>
    <Pendar x={0} y={-150} r={220} c="#ffb454" op={0.8} />
    <rect x={-5} y={-130} width={10} height={150} fill="#c8a070" /><ellipse cx={0} cy={-132} rx={8} ry={10} fill="#2a1008" />
    <path d={`M 0 -130 C -12 -140 ${-8 + sw} ${-130 - h * 0.6} ${sw} ${-130 - h} C ${9 + sw} ${-130 - h * 0.6} 12 -140 0 -130 Z`} fill={`url(#${id})`} /></g>); };

/** Wajah perempuan di bawah bambu, tampak depan, digambar detail: kulit pucat keabuan bertekstur, pipi cekung,
 *  rongga mata dalam dengan bola mata hitam penuh, keriput, bibir pecah, helai rambut basah menjuntai. cahaya hangat dari kanan. */
export const WajahPerempuan: React.FC<{ x: number; y: number; s?: number; t: number; miring?: number; buka?: number }> = ({ x, y, s = 1, t, miring = 0, buka = 0.3 }) => {
  const id = uid(), aw = sn(t * 0.6) * 6 + sn(t * 1.4) * 3;
  const kepala = 'M 0 -430 C 170 -430 250 -300 250 -120 C 250 20 230 130 190 230 C 150 330 90 400 0 412 C -90 400 -150 330 -190 230 C -230 130 -250 20 -250 -120 C -250 -300 -170 -430 0 -430 Z';
  // rambut depan: banyak helai tipis tak beraturan dari belahan tengah, menutup pelipis, pipi dan sebagian mata
  const rambutDepan: React.ReactNode[] = [];
  for (let i = 0; i < 56; i++) { const side = i % 2 ? 1 : -1, u = R(i, 1), x0 = side * (110 + u * 150), sw = aw * (0.6 + R(i, 3)) + 4 * sn(t * 1.1 + i * 0.7);
    const masuk = side * -(R(i, 4) < 0.14 ? 50 + R(i, 6) * 80 : 0), L = 300 + R(i, 7) * 700, ujung = x0 * 1.08 + masuk + sw * 1.8;
    rambutDepan.push(<path key={i} d={`M ${side * 14} -405 C ${x0 * 0.9} -400 ${x0 * 1.05 + masuk * 0.5} ${-150 + L * 0.2} ${x0 + masuk + sw} ${L * 0.45} S ${ujung + 8 * sn(i)} ${L * 0.8} ${ujung} ${L}`} stroke="#050201" strokeWidth={2 + R(i, 2) * 7} strokeLinecap="round" fill="none" opacity={0.75 + 0.25 * R(i, 9)} />); }
  return (<g transform={`translate(${x} ${y}) rotate(${miring}) scale(${s})`}>
    <defs>
      <radialGradient id={id + 'k'} cx="62%" cy="40%" r="70%"><stop offset="0" stopColor="#b9ad9a" /><stop offset="0.4" stopColor="#8a7e6c" /><stop offset="0.75" stopColor="#4a4038" /><stop offset="1" stopColor="#1e1814" /></radialGradient>
      <radialGradient id={id + 'p'} cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#1a120c" stopOpacity={0.75} /><stop offset="1" stopColor="#1a120c" stopOpacity={0} /></radialGradient>
      <radialGradient id={id + 'm'} cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#000" /><stop offset="0.62" stopColor="#0d0806" /><stop offset="0.85" stopColor="#2c2018" stopOpacity={0.8} /><stop offset="1" stopColor="#3a2c22" stopOpacity={0} /></radialGradient>
      <linearGradient id={id + 'r'} x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#ffb468" stopOpacity={0.55} /><stop offset="0.35" stopColor="#ffb468" stopOpacity={0} /></linearGradient>
      <filter id={id + 'n'} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={3} seed={5} /><feColorMatrix type="matrix" values="0 0 0 0 0.25  0 0 0 0 0.2  0 0 0 0 0.16  0 0 0 1.6 -0.55" /><feComposite in2="SourceGraphic" operator="in" /></filter>
      <filter id={id + 'b'} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2" /></filter>
      <clipPath id={id + 'c'}><path d={kepala} /></clipPath>
    </defs>
    {/* rambut belakang */}
    <path d="M -300 -380 C -380 0 -420 500 -360 900 L 360 900 C 420 500 380 0 300 -380 C 220 -520 -220 -520 -300 -380 Z" fill="#050201" />
    {/* leher dan kerah kebaya */}
    <path d="M -78 340 C -84 440 -92 540 -104 620 L 104 620 C 92 540 84 440 78 340 Z" fill="#2c241e" /><path d="M -78 340 C -84 440 -92 540 -104 620 L 104 620 C 92 540 84 440 78 340 Z" fill={`url(#${id}r)`} />
    <path d="M -40 420 C -30 470 -36 520 -44 580 M 30 400 C 38 460 34 520 42 590" stroke="#14100c" strokeWidth={6} fill="none" opacity={0.7} />
    <path d="M -420 900 L -300 600 L -120 560 L 0 760 L 120 560 L 300 600 L 420 900 Z" fill="#0a0604" /><path d="M -120 560 L 0 760 L 120 560" stroke="#3a2a1e" strokeWidth={6} fill="none" />
    {/* kulit */}
    <path d={kepala} fill={`url(#${id}k)`} />
    <g clipPath={`url(#${id}c)`}>
      <rect x={-260} y={-440} width={520} height={860} filter={`url(#${id}n)`} opacity={0.65} style={{ mixBlendMode: 'multiply' }} />
      {/* pipi cekung dan pelipis */}
      <ellipse cx={-150} cy={110} rx={90} ry={140} fill={`url(#${id}p)`} /><ellipse cx={150} cy={110} rx={80} ry={140} fill={`url(#${id}p)`} opacity={0.75} />
      <ellipse cx={-215} cy={-150} rx={50} ry={110} fill={`url(#${id}p)`} /><ellipse cx={215} cy={-150} rx={50} ry={110} fill={`url(#${id}p)`} opacity={0.6} />
      {/* rongga mata dan mata hitam penuh */}
      {[-1, 1].map((sd) => <g key={sd} transform={`translate(${sd * 100} -70)`}>
        <ellipse cx={0} cy={0} rx={112} ry={92} fill={`url(#${id}m)`} />
        <path d={`M ${-62} 2 C -40 -36 40 -38 62 -2 C 40 30 -40 32 -62 2 Z`} fill="#020101" />
        <ellipse cx={sd * 14 + 12} cy={-10} rx={7} ry={5} fill="#ffcf98" opacity={0.75} />
        {[0, 1, 2].map((k) => <path key={k} d={`M ${-74 - k * 8} ${36 + k * 16} C ${-30} ${56 + k * 20} ${30} ${56 + k * 20} ${74 + k * 8} ${34 + k * 16}`} stroke="#2e231c" strokeWidth={3} fill="none" opacity={0.7 - k * 0.15} />)}
        <path d={`M ${-80} -52 C -30 -84 40 -86 84 -52`} stroke="#2a1f18" strokeWidth={5} fill="none" opacity={0.8} />
      </g>)}
      {/* keriput dahi dan retak kulit */}
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M ${-150 + k * 6} ${-250 + k * 34} C -60 ${-268 + k * 34 + 10 * sn(k)} 60 ${-262 + k * 34} ${150 - k * 6} ${-248 + k * 34}`} stroke="#3a2e24" strokeWidth={3.2} fill="none" opacity={0.55} />)}
      <path d="M 40 -380 L 54 -320 L 44 -296 L 66 -240" stroke="#2a1f18" strokeWidth={3} fill="none" opacity={0.7} />
      <path d="M -190 40 L -170 80 L -182 120 L -160 170" stroke="#2a1f18" strokeWidth={2.6} fill="none" opacity={0.6} />
      {/* hidung */}
      <path d="M -14 -40 C -18 40 -30 90 -46 120 C -30 136 30 136 46 120 C 30 90 18 40 14 -40" stroke="#3e3128" strokeWidth={4} fill="none" opacity={0.6} />
      <ellipse cx={-26} cy={124} rx={14} ry={8} fill="#0e0907" /><ellipse cx={26} cy={124} rx={14} ry={8} fill="#0e0907" />
      <path d="M -70 150 C -60 200 -40 220 -20 230 M 70 150 C 60 200 40 220 20 230" stroke="#3a2e24" strokeWidth={3} fill="none" opacity={0.6} />
      {/* bibir pecah, mulut sedikit terbuka */}
      <path d={`M -78 254 C -40 236 40 236 78 254 C 40 ${266 + buka * 40} -40 ${266 + buka * 40} -78 254 Z`} fill="#3a2422" />
      <path d={`M -64 256 C -30 ${258 + buka * 36} 30 ${258 + buka * 36} 64 256 C 30 ${262 + buka * 20} -30 ${262 + buka * 20} -64 256 Z`} fill="#040202" />
      {[-48, -26, -6, 16, 38, 56].map((px, k) => <path key={k} d={`M ${px} ${240 + (k % 2) * 4} l ${2 + (k % 3)} 14`} stroke="#1e1210" strokeWidth={2.4} opacity={0.8} />)}
      <path d="M -70 300 C -30 320 30 320 70 300" stroke="#2a1f18" strokeWidth={3} fill="none" opacity={0.5} />
      {/* sisi kanan disinari jingga */}
      <path d={kepala} fill={`url(#${id}r)`} />
      <rect x={-260} y={-440} width={520} height={860} fill="#2a1c14" opacity={0.12} />
      <ellipse cx={-120} cy={360} rx={260} ry={120} fill="#0a0605" opacity={0.55} filter={`url(#${id}b)`} />
      <path d="M -200 0 C -160 -20 -110 -10 -80 20 M 200 0 C 160 -20 110 -10 80 20" stroke="#cfc2ab" strokeWidth={5} fill="none" opacity={0.25} />
    </g>
    {/* rambut depan menjuntai menutupi sebagian wajah */}
    <g filter={`url(#${id}b)`}>{rambutDepan}</g>
    <path d="M -262 -150 C -270 -380 -160 -470 0 -470 C 160 -470 270 -380 262 -150 C 230 -300 120 -360 12 -330 L 0 -300 L -12 -330 C -120 -360 -230 -300 -262 -150 Z" fill="#050201" />
  </g>);
};
