import React from 'react';
import { sn, cl, mix, R, uid, kedip } from '../visual/alat';
import { WajahSeram, campurWarna } from '../visual/wajah';
import { Tangan } from '../visual/gestur';
import { hembus } from '../angin';

// WAJAH CLOSE-UP BARU untuk video "Kedung 2: Telepon dari Jaka". Dilukis dengan cahaya satu sisi (lampu cempor atau senter),
// sisi lain tenggelam ke gelap. Tidak pernah oval putih polos.
//  - WajahLaki: Udin (bulat, pipi tembam, rambut cepak, alis tebal, bulu halus di dagu), Jaka (tirus, pucat, rambut gondrong
//    basah menempel di dahi, mata cekung berkaca), Ayah Jaka (tua, kumis, keriput, rambut tipis basah, di bawah air).
//  - Profil: kepala tampak samping dengan detail (mata, hidung, bibir, telinga, rambut), untuk shot profil dan bisikan.
//  - IbuJaka / IbuUdin: wajah perempuan dari alat WajahSeram (rambut, kerudung dan air dibuat baru di sini).
//  - TanganAir: tangan pucat dari dalam air mencengkeram pergelangan kaki.

type Pt = [number, number];
const halus = (pts: Pt[], tutup = true) => {
  const n = pts.length, g = (i: number) => pts[tutup ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < (tutup ? n : n - 1); i++) { const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2); d += ` C ${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`; }
  return d + (tutup ? ' Z' : '');
};

export type WajahLakiP = {
  x: number; y: number; s?: number; t: number; jenis: 'udin' | 'jaka' | 'ayah'; seed?: number;
  /** sisi datang cahaya: -1 kiri, 1 kanan */
  lampu?: -1 | 1;
  /** lirikan -1 (ke arah lampu) .. 1 */
  lirik?: number; lirikY?: number;
  mulut?: number; kaget?: number; sedih?: number; senyum?: number; marah?: number;
  basah?: number; pucat?: number; keringat?: number; terang?: number;
  /** warna cahaya kunci (cempor oranye, senter kuning pucat) */
  cahaya?: string;
  kedipan?: boolean;
  /** 0..1 mata terpejam */
  pejam?: number;
  /** di bawah air: warna kehijauan, rambut melayang */
  bawahAir?: number;
  baju?: string;
};

export const WajahLaki: React.FC<WajahLakiP> = ({ x, y, s = 1, t, jenis, seed = 0, lampu = -1, lirik = 0, lirikY = 0, mulut = 0, kaget = 0, sedih = 0, senyum = 0, marah = 0, basah = 0, pucat = 0, keringat = 0, terang = 1, cahaya = '#ffcf90', kedipan = true, pejam = 0, bawahAir = 0, baju = '#120806' }) => {
  const id = uid('wl'), k = kedip(t, seed), tua = jenis === 'ayah' ? 1 : 0, ud = jenis === 'udin' ? 1 : 0, jk = jenis === 'jaka' ? 1 : 0;
  const pc = cl(pucat + bawahAir * 0.5);
  const kulit = campurWarna(campurWarna(ud ? '#c88858' : '#c8946a', '#b8b8a8', pc), '#8aa098', bawahAir * 0.6);
  const kulitG = campurWarna(campurWarna('#7a3e1e', '#4e5048', pc), '#2a3a38', bawahAir * 0.6);
  const gelap = campurWarna('#180804', '#0c1010', bawahAir * 0.7), sorot = campurWarna(cahaya, '#e8f0e0', bawahAir * 0.6), lipat = campurWarna('#3a1406', '#1a2220', pc);
  const K = (v: number) => v * terang;
  // bentuk kepala per tokoh (wajah 3/4 menghadap ke arah lampu, di ruang gambar lampu di kiri)
  const lb = ud ? 1.12 : jk ? 0.92 : 0.98, pipi = ud ? 40 : jk ? -30 : -14;
  const muka: Pt[] = [[-60, -420], [110, -405], [222 * lb, -320], [262 * lb, -170], [276 * lb, -40], [262 * lb + pipi * 0.4, 80], [230 * lb + pipi * 0.6, 200], [176 * lb, 320], [90, 410], [-20, 448], [-120, 420], [-196 * lb, 330], [-236 * lb - pipi * 0.4, 200], [-268 * lb - pipi * 0.3, 70], [-290 * lb, -40], [-280 * lb, -180], [-246 * lb, -310], [-170, -392]];
  const mataD: Pt = [-140, -40], mataJ: Pt = [112, -34];
  const kd = kedipan ? (((t + R(seed, 4) * 3) % 4.1) < 0.13 ? 1 : 0) : 0;
  const buka = cl(1 - Math.max(kd, pejam)) * (0.62 + 0.38 * kaget - 0.1 * marah), lx = lirik * 14, ly = lirikY * 8;
  const alisNaik = 22 * kaget + 10 * sedih - 16 * marah, alisDalam = 26 * sedih - 20 * marah;
  const mo = cl(mulut), my = 262, lm = 190 + 40 * senyum + 30 * mo;
  const mata = (c: Pt, jauh: boolean) => {
    const rx = jauh ? 42 : 48, ry = 26 * buka, sisi = jauh ? 1 : -1;
    const bola = `M ${c[0] - rx} ${c[1]} Q ${c[0] - 4} ${c[1] - ry * 2} ${c[0] + rx} ${c[1] - 2} Q ${c[0]} ${c[1] + ry * 1.1} ${c[0] - rx} ${c[1]} Z`;
    return (<g>
      <clipPath id={`${id}m${sisi}`}><path d={bola} /></clipPath>
      <path d={bola} fill={campurWarna('#c8a888', '#e0dccc', pc)} opacity={jauh ? 0.3 : 0.95} />
      <g clipPath={`url(#${id}m${sisi})`}>
        <circle cx={c[0] + lx - 4} cy={c[1] - ry * 0.45 + ly} r={18} fill={campurWarna('#2a1408', '#2a2a22', pc)} opacity={jauh ? 0.6 : 1} />
        <circle cx={c[0] + lx - 4} cy={c[1] - ry * 0.45 + ly} r={8 - 2 * kaget} fill="#030101" />
        {sedih > 0 && <path d={`M ${c[0] - rx} ${c[1] + ry * 0.6} Q ${c[0]} ${c[1] + ry * 0.2} ${c[0] + rx} ${c[1] + ry * 0.6} L ${c[0] + rx} ${c[1] + 20} L ${c[0] - rx} ${c[1] + 20} Z`} fill="#fff4e0" opacity={0.35 * sedih * (jauh ? 0.4 : 1)} />}
        <rect x={c[0] - rx} y={c[1] - ry * 2.2} width={rx * 2} height={ry * 1.2} fill="#100502" opacity={0.6} />
        {[0, 1].map((i) => <path key={i} d={`M ${c[0] + sisi * rx} ${c[1] - 4 + i * 7} q ${-sisi * 16} -3 ${-sisi * 26} ${2 + i * 4}`} stroke="#8a2a1a" strokeWidth={1.5} opacity={0.25 + 0.4 * (sedih + pc * 0.5)} fill="none" />)}
      </g>
      {buka > 0.15 && <circle cx={c[0] + lx - 10} cy={c[1] - ry * 0.65 + ly} r={jauh ? 3 : 5} fill="#fff6e0" opacity={(jauh ? 0.6 : 0.95) * (0.8 + 0.2 * k)} />}
      {buka > 0.15 && sedih > 0.3 && !jauh && <circle cx={c[0] + 14} cy={c[1] + ry * 0.4} r={4} fill="#fff8ea" opacity={0.7 * sedih} />}
      <path d={`M ${c[0] - rx - 8} ${c[1] + 3} Q ${c[0] - 6} ${c[1] - ry * 2.2 - 8} ${c[0] + rx + 6} ${c[1] - 2}`} stroke="#0c0401" strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d={`M ${c[0] - rx - 6} ${c[1] - 16 - 6 * kaget} Q ${c[0] - 4} ${c[1] - 56 - 12 * tua - 10 * kaget} ${c[0] + rx + 10} ${c[1] - 20}`} stroke={lipat} strokeWidth={3} fill="none" opacity={0.6} />
      <path d={`M ${c[0] - rx + 6} ${c[1] + 8} Q ${c[0]} ${c[1] + ry * 1.1 + 8} ${c[0] + rx - 4} ${c[1] + 3}`} stroke="#6a2814" strokeWidth={3 + 3 * sedih} fill="none" opacity={jauh ? 0.3 : 0.75} />
      {!jauh && [0, 1].slice(0, 1 + Math.round(tua + jk * 0.6)).map((i) => <path key={i} d={`M ${c[0] - rx + 4 + i * 8} ${c[1] + 26 + i * 15} Q ${c[0] + 4} ${c[1] + 52 + i * 16} ${c[0] + rx - 6} ${c[1] + 22 + i * 12}`} stroke={lipat} strokeWidth={2.2} fill="none" opacity={0.5 - i * 0.12} />)}
      {!jauh && tua > 0 && [0, 1, 2].map((i) => <path key={`k${i}`} d={`M ${c[0] - rx - 10} ${c[1] - 4 + i * 11} q -20 ${-4 + i * 5} -40 ${-10 + i * 9}`} stroke={lipat} strokeWidth={2} fill="none" opacity={0.5} />)}
    </g>);
  };
  // alis: helai-helai rapat
  const alis = (c: Pt, jauh: boolean) => Array.from({ length: ud ? 22 : 16 }, (_, i) => { const n = ud ? 21 : 15, u = i / n, bx = c[0] - 70 + u * 146, naik = alisNaik + (jauh ? -1 : 1) * 0 + alisDalam * (jauh ? (1 - u) : u) * 0.9;
    const by = c[1] - 74 - 20 * Math.sin(u * Math.PI) - naik * (0.6 + 0.4 * Math.sin(u * Math.PI)); return <path key={i} d={`M ${bx} ${by + 7} l ${11 + 3 * R(i, 3)} ${-7 - 3 * R(i, 4)}`} stroke={tua ? '#5a5048' : '#0c0604'} strokeWidth={ud ? 4 : 3} opacity={jauh ? 0.6 : 0.9} strokeLinecap="round" />; });
  const ak = hembus(t, x, 0.2, seed);
  // rambut di atas dahi
  const rambut = () => {
    const warna = tua ? '#3a342e' : '#0a0604';
    if (ud) return <g>
      <path d={halus([[-300, -200], [-250, -400], [-60, -470], [140, -460], [262, -350], [286, -200], [250, -290], [120, -370], [-60, -380], [-230, -320]])} fill={warna} />
      {Array.from({ length: 60 }, (_, i) => { const u = i / 59, bx = mix(-260, 260, u) + 8 * R(i, 5), by = -380 - 60 * Math.sin(u * Math.PI) + 30 * R(i, 6); return <path key={i} d={`M ${bx} ${by} l ${-3 + 6 * R(i, 7)} ${-16 - 10 * R(i, 8)}`} stroke={i % 3 ? warna : campurWarna('#3a2618', cahaya, 0.3)} strokeWidth={3} strokeLinecap="round" opacity={0.9} />; })}
    </g>;
    if (jk) return <g>
      <path d={halus([[-310, -140], [-270, -420], [-60, -500], [160, -490], [290, -360], [310, -150], [250, -260], [140, -330], [-40, -350], [-230, -270]])} fill={warna} />
      {Array.from({ length: 22 }, (_, g) => { const v = g / 21, bx = mix(-250, 230, v) + 14 * R(g, seed + 11), tepi = Math.abs(v - 0.45) * 2, pj = mix(140, 300, R(g, seed + 12)) * (0.7 + 0.9 * tepi), ke = (v - 0.45) * 90 * (0.4 + tepi), sw = (basah ? 2 : 8) * sn(t * 0.9 + g) + (basah ? 2 : 10) * ak, y0 = -420 + 60 * tepi;
        return <g key={g}>
          <path d={`M ${bx - 14} ${y0 - 20} C ${bx - 10} ${y0 + pj * 0.35} ${bx + ke * 0.6 + sw} ${y0 + pj * 0.7} ${bx + ke + sw} ${y0 + pj} L ${bx + ke + sw + 10} ${y0 + pj - 8} C ${bx + ke * 0.6 + 18} ${y0 + pj * 0.6} ${bx + 16} ${y0 + pj * 0.3} ${bx + 18} ${y0 - 20} Z`} fill={warna} />
          {[0, 1, 2].map((h) => <path key={h} d={`M ${bx - 8 + h * 8} ${y0} C ${bx - 6 + h * 8} ${y0 + pj * 0.4} ${bx + ke * 0.6 + sw + h * 3} ${y0 + pj * 0.75} ${bx + ke + sw + h * 4} ${y0 + pj + 6}`} stroke={h === 1 && bx < 40 ? campurWarna('#2a160c', cahaya, 0.35) : warna} strokeWidth={2.5 + 1.5 * R(h, g)} fill="none" strokeLinecap="round" />)}
        </g>; })}
      {basah > 0 && Array.from({ length: 6 }, (_, i) => <circle key={i} cx={mix(-200, 160, R(i, 21))} cy={mix(-200, -40, R(i, 22))} r={4} fill="#fff8e8" opacity={0.6 * basah} />)}
    </g>;
    // ayah: rambut tipis basah menempel, sebagian melayang di air
    return <g>
      <path d={halus([[-290, -200], [-240, -400], [-40, -460], [160, -440], [270, -320], [280, -180], [220, -300], [60, -380], [-120, -380], [-250, -300]])} fill={warna} opacity={0.85} />
      {Array.from({ length: 30 }, (_, i) => { const bx = mix(-280, 270, i / 29), y0 = -380 - 60 * Math.sin((i / 29) * Math.PI), fl = bawahAir * (30 + 20 * R(i, 3)), a = bx * 0.5; return <path key={i} d={`M ${bx} ${y0} C ${bx + a * 0.2} ${y0 - 60 * bawahAir} ${bx + a * 0.5 + fl * sn(t * 0.8 + i)} ${y0 - 120 * bawahAir} ${bx + a * 0.8 + fl * 1.5 * sn(t * 0.6 + i * 0.7)} ${y0 - (40 + 160 * R(i, 4)) * bawahAir - 10}`} stroke={warna} strokeWidth={3 + 2 * R(i, 5)} fill="none" opacity={0.8} strokeLinecap="round" />; })}
    </g>;
  };
  return (<g transform={`translate(${x} ${y}) scale(${s * -lampu} ${s})`}>
    <defs>
      <clipPath id={`${id}c`}><path d={halus(muka)} /></clipPath>
      <linearGradient id={`${id}bg`} x1="-300" y1="-60" x2="260" y2="40" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={gelap} stopOpacity={0} /><stop offset="0.4" stopColor={gelap} stopOpacity={0.14} /><stop offset="0.58" stopColor={gelap} stopOpacity={0.7} /><stop offset="0.75" stopColor={gelap} stopOpacity={0.93} /><stop offset="1" stopColor={gelap} stopOpacity={0.99} /></linearGradient>
      <radialGradient id={`${id}kc`} cx="-330" cy="-180" r="720" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={sorot} stopOpacity={K(0.55) * (0.85 + 0.15 * k)} /><stop offset="0.45" stopColor={sorot} stopOpacity={K(0.16)} /><stop offset="1" stopColor={sorot} stopOpacity={0} /></radialGradient>
      <filter id={`${id}b`} x={-900} y={-900} width={1800} height={2400} filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation={28} /></filter>
      <filter id={`${id}b2`} x={-900} y={-900} width={1800} height={2400} filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation={12} /></filter>
      <filter id={`${id}n`} x="-400" y="-500" width="800" height="1000" filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves={2} seed={seed + 5} /><feColorMatrix type="matrix" values="0 0 0 0 0.1  0 0 0 0 0.05  0 0 0 0 0.02  0 0 0 2.2 -1.2" /></filter>
      <filter id={`${id}n2`} x="-400" y="-500" width="800" height="1000" filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves={4} seed={seed + 8} /><feColorMatrix type="matrix" values="0 0 0 0 0.16  0 0 0 0 0.07  0 0 0 0 0.03  0 0 0 2 -1.15" /></filter>
    </defs>
    {/* bahu dan leher */}
    <path d={ud ? `M -680 1200 C -640 820 -460 690 -250 640 L -220 400 L 240 390 L 260 630 C 480 680 640 800 700 1200 Z` : `M -620 1200 C -560 860 -380 770 -200 720 L -170 400 L 180 390 L 210 710 C 400 760 580 860 640 1200 Z`} fill={baju} />
    {jk > 0 && <path d="M -120 720 L 0 900 L 110 715" stroke={campurWarna('#2a1a10', cahaya, 0.25)} strokeWidth={8} fill="none" />}
    {ud > 0 && <path d="M -600 1100 C -400 860 -100 820 300 760 L 360 840 C -40 900 -360 960 -560 1200 Z" fill="#1e0e08" />}
    <path d="M -620 1200 C -560 860 -380 770 -200 720" stroke={sorot} strokeOpacity={K(0.3)} strokeWidth={5} fill="none" />
    <clipPath id={`${id}lh`}><path d={ud ? `M -250 240 C -240 440 -250 560 -270 660 L 280 650 C 260 560 250 440 260 230 Z` : `M -180 240 C -160 480 -180 620 -210 730 L 224 716 C 196 620 180 480 200 230 Z`} /></clipPath>
    <g clipPath={`url(#${id}lh)`}>
      <rect x={-300} y={200} width={600} height={600} fill={kulitG} />
      <path d="M -150 450 C -110 580 -40 670 30 740" stroke={sorot} strokeWidth={14} fill="none" opacity={K(0.25)} filter={`url(#${id}b2)`} />
      <rect x={-300} y={200} width={600} height={600} fill={`url(#${id}bg)`} opacity={0.8} />
      <ellipse cx={20} cy={420} rx={260} ry={110} fill="#050201" opacity={0.75} filter={`url(#${id}b)`} />
      {jk + tua > 0 && <path d="M -110 470 C -80 580 -30 650 20 720 M 140 470 C 110 580 70 650 30 720" stroke="#0a0402" strokeWidth={6} fill="none" opacity={0.45} />}
    </g>
    {/* massa kepala di belakang wajah: tengkorak dan rambut belakang (gelap, tepi cahaya di sisi lampu) */}
    <path d={halus(ud ? [[-300, -60], [-330, -240], [-240, -440], [-40, -510], [200, -490], [316, -360], [330, -160], [300, -60], [0, 0]] : jk ? [[-320, 140], [-340, -200], [-260, -450], [-40, -530], [200, -510], [320, -370], [340, -100], [320, 200], [270, 330], [-240, 320]] : [[-300, -40], [-320, -230], [-230, -420], [-40, -490], [190, -470], [306, -340], [320, -140], [290, -40], [0, 20]])} fill={tua ? '#1a1612' : '#080404'} />
    {jk > 0 && Array.from({ length: 34 }, (_, i) => { const v = i / 33, a = mix(-200, 20, v) * Math.PI / 180, bx = Math.cos(a) * 340, by = Math.sin(a) * 480 - 60, pj = 120 + 160 * R(i, seed + 61), sw = (basah ? 3 : 10) * sn(t * 0.8 + i) + (basah ? 2 : 12) * ak;
      return <path key={`jr${i}`} d={`M ${bx * 0.85} ${by * 0.85} Q ${bx * 1.05 + sw} ${by + pj * 0.5} ${bx * 1.02 + sw * 1.5 + (bx < 0 ? -10 : 10)} ${by + pj}`} stroke="#080404" strokeWidth={14 + 10 * R(i, 62)} fill="none" strokeLinecap="round" />; })}
    <path d={halus(ud || tua ? [[-300, -60], [-330, -240], [-240, -440], [-40, -510], [200, -490]] : [[-340, 160], [-360, -200], [-270, -460], [-40, -540], [210, -520]], false)} stroke={sorot} strokeWidth={6} fill="none" opacity={K(0.35)} filter={`url(#${id}b2)`} />
    {/* telinga di sisi lampu */}
    <path d="M -284 -90 C -340 -110 -350 -10 -320 50 C -300 90 -272 70 -262 40 Z" fill={kulit} />
    <path d="M -300 -60 C -326 -40 -320 10 -296 30" stroke={kulitG} strokeWidth={6} fill="none" />
    <g clipPath={`url(#${id}c)`}>
      <rect x={-400} y={-500} width={800} height={1000} fill={kulit} />
      <rect x={-400} y={-500} width={800} height={1000} fill={`url(#${id}kc)`} />
      <rect x={-400} y={-500} width={800} height={1000} filter={`url(#${id}n2)`} opacity={0.3 + 0.3 * tua} />
      <rect x={-400} y={-500} width={800} height={1000} filter={`url(#${id}n)`} opacity={0.4} />
      {(ud || tua) > 0 && Array.from({ length: 140 }, (_, i) => { const a = R(i, seed + 31), b = R(i, seed + 32), px = mix(-220, 200, a), py = mix(240, 440, b); return (py > 220 + Math.abs(px) * 0.4) ? <circle key={i} cx={px} cy={py} r={1.6} fill="#1a0a04" opacity={0.45} /> : null; })}
      <g filter={`url(#${id}b)`} fill={gelap}>
        <ellipse cx={mataD[0] + 6} cy={mataD[1] - 6} rx={92} ry={62 + 18 * (jk + tua + pc)} opacity={0.75 + 0.2 * jk} />
        <ellipse cx={mataJ[0]} cy={mataJ[1] - 6} rx={90} ry={60 + 16 * jk} opacity={0.9} />
        <ellipse cx={-258} cy={-220} rx={60} ry={110} opacity={0.4} />
        {jk + tua > 0 && <path d="M -260 100 Q -190 210 -126 130 Q -170 80 -262 50 Z" opacity={0.6} />}
        <path d="M -40 320 Q -40 370 -10 380 Q -60 390 -120 360 Z" opacity={0.6} />
        <path d="M -200 330 Q -60 460 120 370 L 200 520 L -220 520 Z" opacity={0.6} />
      </g>
      <rect x={-400} y={-500} width={800} height={1000} fill={`url(#${id}bg)`} />
      <path d="M -50 -100 L -40 150 L 30 200 L 300 300 L 300 -10 L 190 10 L 60 30 Z" fill={gelap} opacity={0.72} filter={`url(#${id}b)`} />
      <path d="M 20 20 L 150 10 L 60 110 Z" fill={kulit} opacity={K(0.45)} filter={`url(#${id}b)`} />
      <g fill={sorot} filter={`url(#${id}b)`}>
        <ellipse cx={-140} cy={-290} rx={110} ry={56} opacity={K(0.38)} />
        <ellipse cx={-214} cy={20} rx={54} ry={40} opacity={K(0.5)} />
        <ellipse cx={-80} cy={400} rx={56} ry={24} opacity={K(0.3)} />
      </g>
      <path d="M -54 -130 Q -60 -10 -90 100" stroke={sorot} strokeWidth={9} fill="none" opacity={K(0.5)} filter={`url(#${id}b2)`} />
      {tua > 0 && Array.from({ length: 4 }, (_, i) => <path key={i} d={`M ${-220 + i * 14} ${-300 + i * 30} q 140 -20 280 6`} stroke={lipat} strokeWidth={2.6} fill="none" opacity={0.5} />)}
      {(tua + jk) > 0 && <path d="M -150 110 Q -205 220 -168 330" stroke={lipat} strokeWidth={5} fill="none" opacity={0.65} />}
      {senyum > 0 && <path d="M -170 230 q -30 40 -10 80" stroke={lipat} strokeWidth={4} fill="none" opacity={0.6 * senyum} />}
      {marah > 0 && [0, 1].map((i) => <path key={i} d={`M ${-30 + i * 24} -150 q 2 30 -2 60`} stroke={lipat} strokeWidth={3.5} fill="none" opacity={0.7 * marah} />)}
      {kaget > 0 && [0, 1, 2].map((i) => <path key={i} d={`M -220 ${-260 - i * 24} q 200 -20 380 4`} stroke={lipat} strokeWidth={2.4} fill="none" opacity={0.45 * kaget} />)}
      <path d={halus(muka)} stroke={sorot} strokeWidth={14} fill="none" opacity={K(0.5)} filter={`url(#${id}b2)`} transform="translate(-4 0)" />
    </g>
    {alis(mataD, false)}{alis(mataJ, true)}
    {mata(mataD, false)}{mata(mataJ, true)}
    {/* air mata mengalir */}
    {sedih > 0.4 && <g>
      <path d={`M ${mataD[0] + 20} ${mataD[1] + 30} q -6 ${80 + 40 * sedih} -14 ${160 + 60 * sedih}`} stroke="#fff4dc" strokeWidth={5} fill="none" opacity={0.55 * sedih} />
      <ellipse cx={mataD[0] + 6} cy={mataD[1] + 196 + 60 * sedih} rx={6} ry={9} fill="#fff6e4" opacity={0.7 * sedih} />
    </g>}
    {/* hidung */}
    <path d={`M -110 ${150 - 10 * ud} C -126 ${186 - 6 * ud} -86 ${196} -60 ${178}`} stroke="#1a0702" strokeWidth={6} fill="none" opacity={0.85} />
    <path d="M 0 164 C 16 180 40 174 36 150" stroke="#0a0302" strokeWidth={5} fill="none" opacity={0.7} />
    <ellipse cx={-68} cy={176} rx={17 + 4 * ud} ry={7} fill="#070201" /><ellipse cx={8} cy={176} rx={12} ry={6} fill="#050201" />
    {/* mulut */}
    {tua > 0 && Array.from({ length: 40 }, (_, i) => { const u = i / 39, bx = mix(-180, 60, u), by = my - 40 - 22 * Math.sin(u * Math.PI); return <path key={`km${i}`} d={`M ${bx} ${by} l ${(u - 0.45) * 14} ${18 + 8 * R(i, 9)}`} stroke={i % 4 ? '#1a1410' : '#6a625a'} strokeWidth={4} strokeLinecap="round" />; })}
    <path d={`M ${-40 - lm / 2} ${my - senyum * 18} Q -40 ${my - 8 - 8 * mo} ${-40 + lm / 2} ${my - senyum * 26} Q -40 ${my + 14 + 80 * mo + senyum * 6} ${-40 - lm / 2} ${my - senyum * 18} Z`} fill="#0a0201" />
    {mo > 0.2 && Array.from({ length: 8 }, (_, i) => { const gx = -40 - lm / 2 + 34 + i * (lm - 68) / 7; return <rect key={i} x={gx - 9} y={my - 4} width={18} height={12 + 8 * mo} rx={3} fill={campurWarna('#c8b090', '#b0b4a4', pc)} opacity={i > 4 ? 0.35 : 0.85} />; })}
    <path d={`M ${-40 - lm / 2} ${my - senyum * 18} Q -40 ${my - 12 - 8 * mo} ${-40 + lm / 2} ${my - senyum * 26}`} stroke={campurWarna('#5a2414', '#4a3a36', pc)} strokeWidth={8} fill="none" />
    <path d={`M ${-30 - lm / 2} ${my + 10} Q -40 ${my + 26 + 80 * mo} ${-50 + lm / 2} ${my + 4 - senyum * 20}`} stroke={campurWarna('#7a3a24', '#5a4a44', pc)} strokeWidth={9} fill="none" opacity={0.85} />
    <path d={`M ${-20 - lm / 2} ${my + 16 + 40 * mo} Q -60 ${my + 30 + 80 * mo} -80 ${my + 22 + 70 * mo}`} stroke={sorot} strokeWidth={4} fill="none" opacity={K(0.4)} />
    {/* keringat dan tetes air di wajah */}
    {(keringat + basah) > 0 && Array.from({ length: 9 }, (_, i) => { const px = mix(-250, 120, R(i, seed + 41)), py0 = mix(-330, 260, R(i, seed + 42)), per = 2.5 + 2 * R(i, 43), u = ((t / per + R(i, 44)) % 1), py = py0 + 60 * u * u;
      return <g key={i} opacity={(keringat + basah) * 0.9}><ellipse cx={px} cy={py} rx={5} ry={7 + 3 * u} fill={campurWarna('#a86a40', '#c8c0b0', pc)} /><circle cx={px - 2} cy={py - 3} r={2.2} fill="#fffaf0" /></g>; })}
    {rambut()}
    {bawahAir > 0 && <g opacity={bawahAir}>{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M -600 ${-500 + i * 130} ${Array.from({ length: 8 }, (_, j) => `q 75 ${18 * sn(t * 1.2 + i + j)} 150 0`).join(' ')}`} stroke="#c8e0d8" strokeWidth={3} fill="none" opacity={0.18} />)}</g>}
  </g>);
};

/**
 * kepala tampak samping (profil) dengan detail, menghadap kanan (dir -1 kiri). (x, y) = tengah kepala, s = 1: tinggi kepala 600.
 * Cahaya dari depan wajah (lampu di sisi wajah) atau dari belakang (rim).
 */
export const Profil: React.FC<{ x: number; y: number; s?: number; t: number; jenis: 'udin' | 'jaka'; dir?: 1 | -1; seed?: number; mulut?: number; kaget?: number; senyum?: number; terang?: number; cahaya?: string; dariDepan?: boolean; basah?: number; mata?: number; angguk?: number; hp?: boolean; menjerit?: number }> = ({ x, y, s = 1, t, jenis, dir = 1, seed = 0, mulut = 0, kaget = 0, senyum = 0, terang = 1, cahaya = '#ffd090', dariDepan = true, basah = 0, mata = 1, angguk = 0, hp = false, menjerit = 0 }) => {
  const id = uid('pf'), ud = jenis === 'udin' ? 1 : 0, mo = cl(mulut + menjerit), k = kedip(t, seed);
  const kulit = ud ? '#c08050' : '#b8987a', gelap = '#120604';
  const kd = ((t + R(seed, 4) * 3) % 4.3) < 0.12 ? 0 : 1;
  const tepi: Pt[] = [[-160, -300], [20, -330], [150, -270], [200, -150], [212, -60], [250, 20], [270, 50], [236, 70], [238, 110], [226, 128], [240, 150 + 16 * mo], [222, 170 + 30 * mo], [212, 200 + 40 * mo], [210, 236 + 50 * mo], [170, 290 + 40 * mo], [90, 300 + 30 * mo], [40, 290], [0, 360], [-140, 380], [-200, 200], [-230, 0], [-220, -170]];
  const sorot = cahaya, gaun = ud ? '#1e0e08' : '#140a08';
  return (<g transform={`translate(${x} ${y}) scale(${s * dir} ${s}) rotate(${angguk})`}>
    <defs>
      <clipPath id={`${id}c`}><path d={halus(tepi)} /></clipPath>
      <linearGradient id={`${id}g`} x1={dariDepan ? 260 : -240} y1="0" x2={dariDepan ? -200 : 240} y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={gelap} stopOpacity={0} /><stop offset="0.45" stopColor={gelap} stopOpacity={0.5} /><stop offset="1" stopColor={gelap} stopOpacity={0.97} /></linearGradient>
      <filter id={`${id}b`} x={-600} y={-600} width={1200} height={1400} filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation={18} /></filter>
      <filter id={`${id}n`} x="-300" y="-400" width="700" height="900" filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves={2} seed={seed + 3} /><feColorMatrix type="matrix" values="0 0 0 0 0.1  0 0 0 0 0.05  0 0 0 0 0.02  0 0 0 2 -1.1" /></filter>
    </defs>
    {/* leher dan bahu */}
    <path d={`M -150 300 C -140 420 -180 520 -240 620 L 200 640 C 150 560 110 440 110 300 Z`} fill="#3a1a0c" />
    <path d={`M -150 300 C -140 420 -180 520 -240 620 L 200 640 C 150 560 110 440 110 300 Z`} fill={`url(#${id}g)`} />
    <path d={`M -500 900 C -460 680 -320 600 -220 580 L 220 600 C 360 640 500 720 540 900 Z`} fill={gaun} />
    {ud > 0 && <path d="M -440 900 C -300 700 -60 640 260 620 L 300 690 C -20 700 -260 760 -380 900 Z" fill="#2a140a" />}
    <path d={halus(tepi)} fill={kulit} />
    <g clipPath={`url(#${id}c)`}>
      <rect x={-300} y={-400} width={700} height={900} filter={`url(#${id}n)`} opacity={0.4} />
      <rect x={-300} y={-400} width={700} height={900} fill={`url(#${id}g)`} />
      <ellipse cx={110} cy={-30} rx={70} ry={50} fill={gelap} opacity={0.6} filter={`url(#${id}b)`} />
      <ellipse cx={120} cy={150} rx={80} ry={40} fill={gelap} opacity={0.35} filter={`url(#${id}b)`} />
      {dariDepan && <ellipse cx={210} cy={-120} rx={50} ry={110} fill={sorot} opacity={0.4 * terang * (0.85 + 0.15 * k)} filter={`url(#${id}b)`} />}
      {dariDepan && <ellipse cx={230} cy={60} rx={30} ry={30} fill={sorot} opacity={0.45 * terang} filter={`url(#${id}b)`} />}
      <path d={halus(tepi)} stroke={sorot} strokeWidth={12} fill="none" opacity={0.6 * terang} transform={`translate(${dariDepan ? 4 : -4} 0)`} filter={`url(#${id}b)`} />
    </g>
    {/* telinga */}
    <path d="M -70 -40 C -120 -60 -130 40 -100 90 C -80 110 -54 90 -50 60 Z" fill={kulit} /><path d="M -84 -20 C -104 0 -100 50 -82 66" stroke="#4a1e0a" strokeWidth={6} fill="none" />
    <path d="M -70 -40 C -120 -60 -130 40 -100 90 C -80 110 -54 90 -50 60 Z" fill={gelap} opacity={dariDepan ? 0.55 : 0.2} />
    {/* mata */}
    <path d={`M 140 -30 Q 170 ${-44 - 10 * kaget} 186 -24 Q 166 -14 140 -30 Z`} fill="#d8c0a0" opacity={kd * mata} />
    <circle cx={170 + 4 * kaget} cy={-28} r={8} fill="#0a0402" opacity={kd * mata} />
    <circle cx={173} cy={-31} r={2.5} fill="#fff6e0" opacity={kd * mata} />
    <path d={`M 134 -28 Q 166 ${-52 - 12 * kaget} 192 -22`} stroke="#0a0402" strokeWidth={6} fill="none" />
    <path d={`M 120 ${-82 - 16 * kaget} Q 160 ${-100 - 20 * kaget} 200 ${-80 - 14 * kaget}`} stroke="#0a0402" strokeWidth={ud ? 12 : 9} fill="none" strokeLinecap="round" />
    {/* lubang hidung, bibir */}
    <path d="M 236 92 q -14 8 -26 0" stroke="#2a0c04" strokeWidth={5} fill="none" />
    <path d={`M 238 ${142 + 8 * mo} q -20 ${4 + 16 * mo - 6 * senyum} -46 ${-2 - 10 * senyum}`} stroke="#3a1008" strokeWidth={6} fill="none" />
    {mo > 0.05 && <ellipse cx={226} cy={158 + 18 * mo} rx={14 + 10 * menjerit} ry={8 + 30 * mo} fill="#080101" />}
    {senyum > 0 && <path d="M 194 140 q -12 -8 -14 -22" stroke="#3a1008" strokeWidth={4} fill="none" opacity={senyum} />}
    {/* rambut */}
    {ud ? <g><path d={halus([[-230, -40], [-200, -260], [0, -350], [150, -300], [190, -200], [120, -250], [-40, -270], [-150, -180], [-180, -10]])} fill="#0a0604" />
      {Array.from({ length: 26 }, (_, i) => { const a = -200 + i * 5.6, rr = 300; return <path key={i} d={`M ${Math.cos((a * Math.PI) / 180) * rr * 0.76} ${Math.sin((a * Math.PI) / 180) * rr * 0.9 - 40} l ${Math.cos((a * Math.PI) / 180) * 12} ${Math.sin((a * Math.PI) / 180) * 14}`} stroke="#0a0604" strokeWidth={6} strokeLinecap="round" />; })}</g>
      : <g><path d={halus([[-240, 80], [-230, -230], [-40, -360], [140, -320], [210, -210], [150, -230], [40, -250], [-100, -180], [-170, 40]])} fill="#0a0604" />
        {Array.from({ length: 18 }, (_, i) => { const a0: Pt = [-220 + i * 8, -150 + i * 12], pj = (basah ? 160 : 120) + 80 * R(i, seed + 5), sw = (basah ? 3 : 10) * sn(t * 1.2 + i); return <path key={i} d={`M ${a0[0]} ${a0[1]} Q ${a0[0] - 30} ${a0[1] + pj * 0.6} ${a0[0] - 20 + sw} ${a0[1] + pj}`} stroke="#0a0604" strokeWidth={14} fill="none" strokeLinecap="round" />; })}
        {Array.from({ length: 6 }, (_, i) => <path key={`d${i}`} d={`M ${60 + i * 20} -280 q ${30 + 4 * sn(t + i)} 50 ${20 + i * 6} ${110 + i * 12}`} stroke="#0a0604" strokeWidth={10} fill="none" strokeLinecap="round" />)}
        {basah > 0 && Array.from({ length: 5 }, (_, i) => { const u = ((t * 0.6 + i * 0.2) % 1); return <ellipse key={`t${i}`} cx={-200 + i * 30} cy={-20 + i * 30 + 200 * u * u} rx={4} ry={6 + 6 * u} fill="#fff6e4" opacity={0.6 * (1 - u)} />; })}
      </g>}
    {hp && <g>
      <path d="M -40 180 C -60 280 -110 360 -170 420 L -60 470 C -10 400 30 300 40 200 Z" fill="#160a06" />
      <rect x={-64} y={-90} width={74} height={190} rx={12} fill="#0a0606" /><rect x={-64} y={-90} width={74} height={190} rx={12} fill="none" stroke={sorot} strokeOpacity={0.45} strokeWidth={4} />
      <g transform="translate(-14 120) rotate(170)"><Tangan h="genggam" p={170} c="#1c0c06" t={t} seed={seed + 2} /></g>
      <path d="M -50 190 C -30 120 0 80 20 60" stroke={sorot} strokeWidth={5} fill="none" opacity={0.4 * terang} />
    </g>}
  </g>);
};

/** wajah ibu Jaka (hantu di kedung): rambut hitam panjang basah menempel, kulit pucat kehijauan, air menetes dari dagu.
 *  seram 0..1, mulut 0..1, senyum melebar lewat seram. lampu = sisi senter. */
export const WajahIbuJaka: React.FC<{ x: number; y: number; s?: number; t: number; seram?: number; mulut?: number; lampu?: -1 | 1; lirik?: number; terang?: number; kusut?: number; seed?: number }> = ({ x, y, s = 1, t, seram = 0.35, mulut = 0, lampu = -1, lirik = 0, terang = 1, kusut = 0.85, seed = 21 }) => (
  <g>
    <WajahSeram x={x} y={y} s={s} t={t} seed={seed} lampu={lampu} seram={seram} keriput={0.4} rambut="hitam" kusut={kusut} lirik={lirik} mulut={mulut} terang={terang} baju="#0e0a0c" kedipan={false} />
    {/* helai basah menempel di pipi dan dahi, tetes air */}
    <g transform={`translate(${x} ${y}) scale(${s * -lampu} ${s})`}>
      {Array.from({ length: 14 }, (_, i) => { const bx = mix(-260, 260, R(i, seed + 3)), by = -420 + 60 * R(i, seed + 4), pj = 380 + 320 * R(i, seed + 5), sw = 4 * sn(t * 0.7 + i);
        return <path key={i} d={`M ${bx} ${by} C ${bx * 0.9 + 20} ${by + pj * 0.4} ${bx * 1.05 + sw} ${by + pj * 0.7} ${bx * 1.1 + sw * 2} ${by + pj}`} stroke="#060304" strokeWidth={3 + 4 * R(i, 6)} fill="none" opacity={0.85} strokeLinecap="round" />; })}
      {Array.from({ length: 5 }, (_, i) => { const per = 1 + 0.6 * R(i, 9), u = ((t + per * R(i, 10)) % per) / per; return <ellipse key={`d${i}`} cx={-60 + 50 * i} cy={450 + 240 * u * u} rx={6} ry={9 + 8 * u} fill="#e8f0e8" opacity={0.7 * (1 - u)} />; })}
    </g>
  </g>);

/** wajah ibu Udin: perempuan tua berkerudung kain lusuh, sayu; muncul dari wajah hantu (ubah 0..1 dipakai di adegan) */
export const WajahIbuUdin: React.FC<{ x: number; y: number; s?: number; t: number; seram?: number; mulut?: number; lampu?: -1 | 1; terang?: number; seed?: number }> = ({ x, y, s = 1, t, seram = 0.2, mulut = 0, lampu = -1, terang = 1, seed = 33 }) => (
  <g>
    <WajahSeram x={x} y={y} s={s} t={t} seed={seed} lampu={lampu} seram={seram} keriput={0.95} rambut="uban" kusut={0.15} mulut={mulut} terang={terang} baju="#1a120c" kedipan={false} />
    {/* kerudung kain batik pudar menutup rambut, menjuntai ke bahu, ujung bergerak pelan */}
    <g transform={`translate(${x} ${y}) scale(${s * -lampu} ${s})`}>
      <path d={`M -330 -120 C -340 -420 -160 -560 40 -550 C 240 -540 360 -400 330 -120 C 360 100 380 400 ${420 + 10 * sn(t)} 760 L ${560 + 14 * sn(t * 0.8)} 1180 L -560 1180 L ${-420 + 8 * sn(t * 0.9)} 760 C -380 400 -350 100 -330 -120 Z M -270 -260 C -260 -440 -120 -470 40 -470 C 200 -470 300 -400 290 -250 C 300 -100 300 100 280 300 C 200 470 -200 470 -250 300 C -290 100 -290 -100 -270 -260 Z`} fill="#2a2018" fillRule="evenodd" />
      <path d="M -330 -120 C -340 -420 -160 -560 40 -550" stroke="#ffd8a0" strokeOpacity={0.4 * terang} strokeWidth={8} fill="none" />
      {Array.from({ length: 18 }, (_, i) => { const a = R(i, 3), b = R(i, 4); const px = mix(-380, 380, a), py = mix(-480, 1100, b); return Math.abs(px) > 250 || py < -440 ? <circle key={i} cx={px} cy={py} r={10 + 8 * R(i, 5)} fill="none" stroke="#4a3a28" strokeWidth={3} opacity={0.5} /> : null; })}
      {[0, 1, 2].map((i) => <path key={i} d={`M ${-300 + i * 20} ${-140 + i * 160} q -40 120 -60 300`} stroke="#000" strokeOpacity={0.3} strokeWidth={8} fill="none" />)}
    </g>
  </g>);

/** tangan pucat dari dalam air mencengkeram pergelangan kaki Udin. (x, y) = pusat pergelangan; u 0..1 = cengkeraman.
 *  Kaki Udin berdiri di air dangkal di tepi batu (permukaan air sedikit di bawah mata kaki); tangan keluar dari air dari kiri bawah. */
export const TanganAir: React.FC<{ x: number; y: number; s?: number; t: number; u?: number; seed?: number; tarik?: number }> = ({ x, y, s = 1, t, u = 1, seed = 7, tarik = 0 }) => {
  const id = uid('ta'), c = cl(u), kulit = '#b4bcae', ger = 5 * sn(t * 31) * c, ty = 60 * tarik;
  const jari = (i: number) => { const yy = -36 + i * 30, L = [0.9, 1, 0.95, 0.8][i] * 230 * mix(0.55, 1, c); return `M -60 ${yy} C ${-60 + L * 0.45} ${yy - 46} ${-60 + L * 0.85} ${yy - 20} ${-60 + L} ${yy + 26}`; };
  return (<g transform={`translate(${x} ${y + ty}) scale(${s})`}>
    <defs><linearGradient id={id} x1="-420" y1="400" x2="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#3a4640" /><stop offset="0.5" stopColor={kulit} /><stop offset="1" stopColor="#eef2e6" /></linearGradient>
      <linearGradient id={id + 'k'} x1="-150" y1="0" x2="150" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#7a4a2c" /><stop offset="0.35" stopColor="#3a1e10" /><stop offset="1" stopColor="#0c0604" /></linearGradient>
      <filter id={id + 'b'} x="-800" y="-900" width="1600" height="1800" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation={7} /></filter></defs>
    {/* betis dan pergelangan Udin (kulit sawo matang, cahaya senter dari kiri atas) */}
    <path d="M -130 -900 C -150 -600 -120 -300 -96 -90 C -92 -30 -80 20 -60 50 L 90 60 C 100 10 96 -40 96 -110 C 120 -320 150 -620 140 -900 Z" fill={`url(#${id}k)`} />
    <path d="M -130 -900 C -150 -600 -120 -300 -96 -90" stroke="#ffd8a0" strokeOpacity={0.55} strokeWidth={10} fill="none" filter={`url(#${id}b)`} />
    <ellipse cx={-70} cy={10} rx={16} ry={22} fill="#1a0c06" opacity={0.5} />
    {/* celana pendek di atas */}
    <path d="M -200 -900 L 220 -900 L 230 -700 L -210 -690 Z" fill="#120806" />
    {/* lengan pucat kurus berurat, keluar dari air */}
    <g transform={`translate(${ger} 0)`}>
      <path d={`M -460 520 C -360 340 -270 190 -190 ${70 - 30 * c} L -110 ${40 - 30 * c} C -170 170 -250 340 -320 560 Z`} fill={`url(#${id})`} />
      {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M ${-420 + i * 24} ${470 - i * 26} q 50 -110 110 -230`} stroke="#4a5e54" strokeWidth={3} fill="none" opacity={0.55} />)}
      {/* telapak di belakang pergelangan, jari melingkar di depan */}
      <path d={`M -200 ${80 - 40 * c} C -170 -30 -110 -60 -50 -54 L -30 70 C -90 80 -150 100 -190 ${130 - 30 * c} Z`} fill={kulit} />
      {[3, 2, 1, 0].map((i) => <g key={i}>
        <path d={jari(i)} stroke="#1e2420" strokeWidth={34 - i * 3} fill="none" strokeLinecap="round" />
        <path d={jari(i)} stroke={kulit} strokeWidth={28 - i * 3} fill="none" strokeLinecap="round" />
        <path d={jari(i)} stroke="#eef2e6" strokeWidth={4} fill="none" opacity={0.5} transform="translate(0 -9)" />
      </g>)}
      {[0, 1, 2, 3].map((i) => { const yy = -36 + i * 30, L = [0.9, 1, 0.95, 0.8][i] * 230 * mix(0.55, 1, c); return <path key={`k${i}`} d={`M ${-60 + L - 6} ${yy + 16} l 10 22`} stroke="#141010" strokeWidth={13} strokeLinecap="round" />; })}
      <path d={`M -150 ${110 - 30 * c} C -110 150 -50 150 -10 116`} stroke={kulit} strokeWidth={34} fill="none" strokeLinecap="round" />
    </g>
    {/* permukaan air di bawah mata kaki, gelombang dan cipratan */}
    <path d={`M -800 110 ${Array.from({ length: 12 }, (_, i) => `q 70 ${(-14 - 20 * c) * sn(t * 6 + i)} 140 0`).join(' ')} L 900 1000 L -800 1000 Z`} fill="#120e14" opacity={0.94} />
    <path d="M -800 110 Q 0 96 900 110" stroke="#ffe0b0" strokeOpacity={0.4} strokeWidth={5} fill="none" filter={`url(#${id}b)`} />
    {Array.from({ length: 18 }, (_, i) => { const per = 0.7 + 0.5 * R(i, seed), w = ((t + per * R(i, seed + 1)) % per) / per, a = mix(-170, -10, R(i, seed + 2)), v = 380 + 320 * R(i, seed + 3);
      return <circle key={i} cx={-120 + Math.cos((a * Math.PI) / 180) * v * w * 0.7} cy={100 + Math.sin((a * Math.PI) / 180) * v * w + 520 * w * w} r={5 + 7 * R(i, 4)} fill="#efe8e0" opacity={0.75 * (1 - w) * c} />; })}
  </g>);
};
