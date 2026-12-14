import React from 'react';
import { sn, cl, mix, R, uid, kedip } from './alat';

/**
 * WAJAH CLOSE-UP YANG DETAIL DAN SERAM (dipakai mulai video sesudah Pak Sastro).
 *
 * Masalah lama: wajah close-up digambar rata seperti topeng (oval terang, mata dan mulut garis), tidak senada dengan dunia siluet.
 * Cara baru: wajah dilukis dengan cahaya satu sisi dari lampu adegan (gaya Rembrandt). Sisi yang menghadap lampu hangat dan
 * bertekstur, sisi lain tenggelam ke gelap (hanya segitiga kecil di bawah mata jauh yang kena cahaya), sehingga wajah menyatu
 * dengan dunia siluet. Detail wajib: rongga mata cekung, kelopak berat, keriput timbul (garis gelap + sorot tipis di bawahnya),
 * pipi kempot, bibir pecah, rambut berhelai dalam gumpalan yang jatuh ke wajah, tekstur kulit dan bintik usia, garis tepi
 * cahaya di kontur wajah, dan bila cerita perlu luka. Tidak pernah memakai oval putih polos sebagai wajah.
 * seram 0 = wajah manusia, 1 = wujud asli: kulit kelabu pucat, rongga mata menghitam, iris mengecil, urat, seringai terlalu
 * lebar dengan gigi tak rata, rambut makin kusut. Bisa dianimasikan pelan di dalam satu shot.
 *
 * (x, y) = pangkal hidung, s = skala (s = 1: lebar wajah ±600 px). lampu = sisi datangnya cahaya (-1 kiri, 1 kanan).
 */
export type WajahP = {
  x: number; y: number; s?: number; t: number; seed?: number;
  lampu?: -1 | 1; seram?: number;
  /** 0 muda halus, 1 sangat tua */
  keriput?: number;
  rambut?: 'uban' | 'hitam';
  /** 0..1 rambut kusut menutupi wajah */
  kusut?: number;
  luka?: boolean;
  /** arah lirikan -1 (ke arah lampu) .. 1 (menjauh) */
  lirik?: number;
  /** 0..1 mulut membuka */
  mulut?: number;
  kedipan?: boolean;
  /** pengali kekuatan cahaya kunci */
  terang?: number;
  /** warna kebaya/baju di bahu */
  baju?: string;
};
type Pt = [number, number];
const halus = (pts: Pt[], tutup = true) => {
  const n = pts.length, g = (i: number) => pts[tutup ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < (tutup ? n : n - 1); i++) { const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2); d += ` C ${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`; }
  return d + (tutup ? ' Z' : '');
};
export const campurWarna = (a: string, b: string, u: number) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(mix(v, B[i], cl(u))).toString(16).padStart(2, '0')).join('');
};

export const WajahSeram: React.FC<WajahP> = ({ x, y, s = 1, t, seed = 0, lampu = -1, seram = 0, keriput = 0.85, rambut = 'uban', kusut = 0.5, luka = false, lirik = 0, mulut = 0, kedipan = true, terang = 1, baju = '#140906' }) => {
  const id = uid('wj'), k = kedip(t, seed), sr = cl(seram), kr = cl(keriput), ku = cl(kusut + sr * 0.4);
  const kulit = campurWarna('#d89660', '#b8b496', sr), kulitTua = campurWarna('#8a4a24', '#5e5e4a', sr), gelap = campurWarna('#1c0b05', '#101210', sr);
  const sorot = campurWarna('#ffd9a8', '#eef0dc', sr), lipat = campurWarna('#3a1406', '#1e2018', sr);
  const kempot = 20 + 40 * sr + 24 * kr;
  // wajah 3/4 menghadap ke arah lampu (kiri dalam ruang gambar), tulang pipi menonjol, rahang sempit
  const muka: Pt[] = [[-70, -430], [110, -415], [228, -330], [276, -185], [292, -50], [276, 64], [244 - kempot * 0.5, 160], [222, 272], [150, 372], [56, 440], [-44, 470 + 24 * sr], [-124, 436], [-198, 326], [-236 + kempot * 0.6, 196], [-270, 66], [-296, -24], [-284, -170], [-252, -302], [-182, -392]];
  const mataD: Pt = [-150, -58], mataJ: Pt = [116, -50];
  const kd = kedipan ? (((t + R(seed, 4) * 3) % 3.9) < 0.14 ? 1 : 0) : 0;
  const buka = cl(1 - kd) * mix(0.5, 0.9, sr), irisR = mix(16, 6, sr), lx = lirik * 14;
  const mo = cl(mulut + sr * 0.3), lm = mix(180, 300, sr), my = 268;
  const K = (v: number) => v * terang;
  // helai rambut dalam gumpalan: tiap gumpalan punya jalur induk, helainya menyebar tipis di sekitarnya
  const gumpal = (n: number, depan: boolean) => Array.from({ length: n }, (_, g) => {
    const u = R(g, seed + (depan ? 71 : 37)), v = R(g, seed + (depan ? 73 : 39)), sisi = u < 0.5 ? -1 : 1;
    // pangkal di garis belahan rambut (tengah atas), jatuh ke samping
    const bx = mix(-40, 40, v) + sisi * mix(10, 200, Math.abs(u - 0.5) * 2) * (depan ? 0.5 : 1), by = -440 + Math.abs(bx) * 0.25;
    const pj = depan ? mix(320, 760, R(g, 75)) * (0.55 + 0.6 * ku) : mix(700, 1250, R(g, 41));
    const keluar = depan ? sisi * mix(40, 260, R(g, 77)) * (0.5 + ku) : sisi * mix(260, 420, R(g, 43));
    const ay = 12 * sn(t * 0.8 + g * 0.9 + seed) + 5 * sn(t * 2.3 + g), lekuk = mix(-150, 150, R(g, 79));
    const nh = depan ? 5 + Math.round(4 * R(g, 81)) : 7;
    const terkena = sisi * -1 > 0 ? 1 : 0.18; // sisi lampu (kiri) kena cahaya
    const badanG = (() => { const p3: Pt = [bx + keluar + ay * 1.6, by + pj * 0.92], c1: Pt = [bx + keluar * 0.15 + lekuk, by + pj * 0.3], c2: Pt = [bx + keluar * 0.9 + ay - lekuk * 0.6, by + pj * 0.62];
      const w = rambut === 'hitam' ? '#0a0503' : campurWarna('#3a322a', '#9a9284', terkena * 0.7);
      return <path key={`g${g}`} d={`M ${bx} ${by} C ${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${p3[0]} ${p3[1]}`} stroke={w} strokeWidth={depan ? 9 : 22} fill="none" opacity={depan ? 0.35 : 0.6} strokeLinecap="round" />; })();
    return [badanG, ...Array.from({ length: nh }, (_, h) => {
      const o = (h - nh / 2) * mix(3, 7, R(g * 9 + h, 83)), jj = R(g * 9 + h, 85);
      const p0: Pt = [bx + o, by], p3: Pt = [bx + keluar + o * 2.2 + ay * 1.6 + 30 * (jj - 0.5), by + pj * (0.85 + 0.15 * jj)];
      const c1: Pt = [bx + keluar * 0.15 + o + lekuk, by + pj * 0.3], c2: Pt = [bx + keluar * 0.9 + o * 1.6 + ay - lekuk * 0.6, by + pj * 0.62];
      const warna = rambut === 'hitam' ? campurWarna('#0c0604', '#5a3a22', terkena * (0.4 + 0.6 * jj)) : campurWarna('#2a2420', campurWarna('#e4d6bc', '#f4f4ea', sr), terkena * (0.45 + 0.55 * jj));
      return <path key={`${g}-${h}`} d={`M ${p0[0]} ${p0[1]} C ${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${p3[0]} ${p3[1]}`} stroke={warna} strokeWidth={depan ? 0.9 + 1.6 * jj : 1.4 + 2.4 * jj} fill="none" opacity={depan ? 0.5 + 0.45 * jj : 0.9} strokeLinecap="round" />;
    })];
  });
  // garis lipatan timbul: gelap di lipatan, sorot tipis di bawahnya (hanya kuat di sisi lampu)
  const kerut = (d: string, w = 2.6, op = 0.6, key?: string) => (<g key={key}>
    <path d={d} stroke={lipat} strokeWidth={w} fill="none" opacity={op} strokeLinecap="round" />
    <path d={d} stroke={`url(#${id}sg)`} strokeWidth={w * 0.8} fill="none" transform="translate(0 3.5)" strokeLinecap="round" />
  </g>);
  const mata = (c: Pt, jauh: boolean) => {
    const rx = jauh ? 44 : 50, ry = 28 * buka, sisi = jauh ? 1 : -1;
    const bola = `M ${c[0] - rx} ${c[1]} Q ${c[0] - 6} ${c[1] - ry * 2} ${c[0] + rx} ${c[1] - 2} Q ${c[0]} ${c[1] + ry * 1.2} ${c[0] - rx} ${c[1]} Z`;
    return (<g>
      <clipPath id={`${id}m${sisi}`}><path d={bola} /></clipPath>
      <path d={bola} fill={campurWarna('#b89870', '#dcd8b4', sr)} opacity={jauh ? 0.28 + 0.3 * sr : 0.95} />
      <g clipPath={`url(#${id}m${sisi})`}>
        <circle cx={c[0] + lx - 4} cy={c[1] - ry * 0.45} r={irisR * 1.2} fill={campurWarna('#2e1608', '#3c3a2c', sr)} opacity={jauh ? 0.6 : 1} />
        <circle cx={c[0] + lx - 4} cy={c[1] - ry * 0.45} r={irisR * 0.55} fill="#040201" />
        {[0, 1, 2].map((i) => <path key={i} d={`M ${c[0] + sisi * rx} ${c[1] - 6 + i * 6} q ${-sisi * 16} ${-5 + i * 4} ${-sisi * (28 + i * 7)} ${-2 + i * 5}`} stroke="#8a2214" strokeWidth={1.6} opacity={0.3 + sr * 0.55} fill="none" />)}
        <rect x={c[0] - rx} y={c[1] - ry * 2.2} width={rx * 2} height={ry * 1.25} fill="#120602" opacity={0.65} />
      </g>
      {buka > 0.2 && <circle cx={c[0] + lx - 10} cy={c[1] - ry * 0.62} r={jauh ? 3 : 4.5} fill="#fff6dc" opacity={(jauh ? 0.7 : 0.95) * (0.8 + 0.2 * k)} />}
      {/* kelopak atas berat yang menggantung, lipatan, kelopak bawah memerah */}
      <path d={`M ${c[0] - rx - 10} ${c[1] + 4} Q ${c[0] - 8} ${c[1] - ry * 2.25 - 8} ${c[0] + rx + 8} ${c[1] - 2}`} stroke="#0e0401" strokeWidth={8} fill="none" strokeLinecap="round" />
      {kerut(`M ${c[0] - rx - 8} ${c[1] - 18} Q ${c[0] - 6} ${c[1] - 66 - 12 * kr} ${c[0] + rx + 14} ${c[1] - 22}`, 3, 0.75)}
      <path d={`M ${c[0] - rx + 6} ${c[1] + 8} Q ${c[0]} ${c[1] + ry * 1.2 + 8} ${c[0] + rx - 4} ${c[1] + 3}`} stroke={campurWarna('#6a2412', '#5a1410', sr)} strokeWidth={3 + 3 * sr} fill="none" opacity={jauh ? 0.3 : 0.8} />
      {!jauh && [0, 1, 2].slice(0, 1 + Math.round(kr * 2)).map((i) => kerut(`M ${c[0] - rx + 4 + i * 8} ${c[1] + 24 + i * 15} Q ${c[0] + 4} ${c[1] + 50 + i * 18} ${c[0] + rx - 6 - i * 6} ${c[1] + 20 + i * 13}`, 2.2, 0.55 - i * 0.1, `kb${i}`))}
      {!jauh && kr > 0.3 && [0, 1, 2, 3].map((i) => kerut(`M ${c[0] - rx - 10} ${c[1] - 8 + i * 11} q -22 ${-6 + i * 5} ${-44 - i * 4} ${-12 + i * 10}`, 2, 0.5 * kr, `kg${i}`))}
    </g>);
  };
  const gigi = Array.from({ length: 13 }, (_, i) => { const u = i / 12, gx = -40 - lm / 2 + 28 + u * (lm - 56), hilang = R(i, seed + 9) < 0.2; const gh = (14 + 20 * R(i, seed + 7)) * mo, gelapSisi = u > 0.55 ? 0.35 : 1;
    return hilang ? null : <path key={i} d={`M ${gx - 9} ${my - 2} L ${gx + 9} ${my - 2} L ${gx + 7} ${my - 2 + gh} Q ${gx} ${my + gh + 4} ${gx - 7} ${my - 2 + gh} Z`} fill={campurWarna('#b89a6a', '#c4b88e', sr)} opacity={gelapSisi} stroke="#2a1608" strokeWidth={1.4} />; });
  return (<g transform={`translate(${x} ${y}) scale(${s * -lampu} ${s})`}>
    <defs>
      <clipPath id={`${id}c`}><path d={halus(muka)} /></clipPath>
      {/* peta cahaya: terang dari kiri atas, jatuh ke gelap di kanan */}
      <linearGradient id={`${id}bg`} x1="-300" y1="-60" x2="260" y2="40" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor={gelap} stopOpacity={0} /><stop offset="0.38" stopColor={gelap} stopOpacity={0.12} /><stop offset="0.56" stopColor={gelap} stopOpacity={0.72} /><stop offset="0.72" stopColor={gelap} stopOpacity={0.94} /><stop offset="1" stopColor={gelap} stopOpacity={0.99} />
      </linearGradient>
      <radialGradient id={`${id}kc`} cx="-330" cy="-200" r="700" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#ffcf90" stopOpacity={K(0.5) * (0.85 + 0.15 * k)} /><stop offset="0.45" stopColor="#ff9a50" stopOpacity={K(0.16)} /><stop offset="1" stopColor="#ff9a50" stopOpacity={0} /></radialGradient>
      <linearGradient id={`${id}sg`} x1="-300" y1="0" x2="200" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={sorot} stopOpacity={0.5} /><stop offset="0.5" stopColor={sorot} stopOpacity={0.18} /><stop offset="0.75" stopColor={sorot} stopOpacity={0} /></linearGradient>
      <linearGradient id={`${id}lh`} x1="-200" y1="0" x2="240" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#000" stopOpacity={0.35} /><stop offset="0.35" stopColor="#000" stopOpacity={0.7} /><stop offset="1" stopColor="#000" stopOpacity={0.92} /></linearGradient>
      <linearGradient id={`${id}rg`} x1="-300" y1="-400" x2="280" y2="-300" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={rambut === 'hitam' ? '#3a2416' : campurWarna('#5a5048', '#6a665c', sr)} /><stop offset="0.4" stopColor={rambut === 'hitam' ? '#140a06' : '#221c18'} /><stop offset="1" stopColor="#0a0604" /></linearGradient>
      <filter id={`${id}b`} x={-900} y={-900} width={1800} height={2400} filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation={30} /></filter>
      <filter id={`${id}b2`} x={-900} y={-900} width={1800} height={2400} filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation={16} /></filter>
      <filter id={`${id}b3`} x={-900} y={-900} width={1800} height={2400} filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation={5} /></filter>
      <filter id={`${id}n`} x="-400" y="-500" width="800" height="1050" filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves={2} seed={seed + 5} /><feColorMatrix type="matrix" values="0 0 0 0 0.1  0 0 0 0 0.05  0 0 0 0 0.02  0 0 0 2.4 -1.25" /></filter>
      <filter id={`${id}n2`} x="-400" y="-500" width="800" height="1050" filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves={4} seed={seed + 8} /><feColorMatrix type="matrix" values="0 0 0 0 0.16  0 0 0 0 0.07  0 0 0 0 0.03  0 0 0 2.2 -1.25" /></filter>
    </defs>
    {/* rambut belakang dan bahu berkebaya, hampir hitam dengan tepi cahaya di sisi lampu */}
    <path d={halus([[-340, -330], [-90, -520], [240, -480], [390, -210], [420, 380], [360, 980], [-360, 980], [-420, 380], [-400, -80]])} fill="#090403" />
    {gumpal(16, false)}
    <path d={`M -560 1180 C -500 900 -330 820 -180 760 L -150 470 L 180 450 L 210 740 C 380 800 540 900 600 1180 Z`} fill={baju} />
    <path d="M -560 1180 C -500 900 -330 820 -180 760" stroke={sorot} strokeOpacity={K(0.35)} strokeWidth={4} fill="none" filter={`url(#${id}b3)`} />
    {/* leher: mengecil di bawah rahang, otot leher menonjol, hampir seluruhnya dalam bayang */}
    <path d="M -168 430 C -150 560 -176 680 -206 790 L 222 772 C 200 690 172 580 190 420 Z" fill={kulitTua} />
    <path d="M -168 430 C -150 560 -176 680 -206 790 L 222 772 C 200 690 172 580 190 420 Z" fill={`url(#${id}lh)`} />
    <path d="M -150 480 C -110 600 -40 690 30 770" stroke={sorot} strokeWidth={10} fill="none" opacity={K(0.22)} filter={`url(#${id}b2)`} />
    <path d="M -132 470 C -100 600 -36 690 26 772" stroke="#0a0402" strokeWidth={5} fill="none" opacity={0.35 + 0.3 * kr} />
    <path d="M 150 470 C 120 600 80 690 40 772" stroke="#0a0402" strokeWidth={5} fill="none" opacity={0.3 + 0.3 * kr} />
    {kr > 0.3 && [0, 1, 2].map((i) => <path key={i} d={`M ${-150 + i * 8} ${560 + i * 50} q 120 ${30 - i * 6} 300 ${-6}`} stroke="#0a0402" strokeWidth={2.4} fill="none" opacity={0.35 * kr} />)}
    <path d="M -206 790 Q -20 900 222 772 L 240 820 Q -20 950 -240 830 Z" fill="#0a0402" />
    {/* bayang dagu di leher */}
    <ellipse cx={20} cy={470} rx={230} ry={90} fill="#050201" opacity={0.9} filter={`url(#${id}b)`} />
    <g clipPath={`url(#${id}c)`}>
      <rect x={-400} y={-500} width={800} height={1000} fill={kulit} />
      <rect x={-400} y={-500} width={800} height={1000} fill={`url(#${id}kc)`} />
      <rect x={-400} y={-500} width={800} height={1000} filter={`url(#${id}n2)`} opacity={0.35 + 0.35 * kr} />
      <rect x={-400} y={-500} width={800} height={1000} filter={`url(#${id}n)`} opacity={0.45} />
      {Array.from({ length: Math.round(18 * kr) }, (_, i) => <ellipse key={i} cx={mix(-250, 200, R(i, seed + 51))} cy={mix(-380, 400, R(i, seed + 52))} rx={3 + 10 * R(i, 53)} ry={3 + 7 * R(i, 54)} fill="#4a2008" opacity={0.25 + 0.25 * R(i, 55)} />)}
      {/* bentuk: rongga mata, pelipis, kempot di bawah tulang pipi, lipatan hidung-mulut, bawah bibir, rahang */}
      <g filter={`url(#${id}b)`} fill={gelap}>
        <ellipse cx={mataD[0] + 6} cy={mataD[1] - 6} rx={96} ry={70 + 18 * sr} opacity={0.85 + 0.15 * sr} />
        <ellipse cx={mataJ[0]} cy={mataJ[1] - 6} rx={92} ry={64 + 18 * sr} opacity={0.9} />
        <ellipse cx={-262} cy={-230} rx={60} ry={120} opacity={0.45} />
        <path d={`M -262 100 Q -190 ${170 + kempot} -128 128 Q -170 ${70 + kempot * 0.3} -264 44 Z`} opacity={0.55 + 0.35 * sr} />
        <path d="M -40 330 Q -40 380 -10 390 Q -60 400 -120 370 Z" opacity={0.6} />
        <path d="M -200 330 Q -60 470 120 380 L 200 520 L -220 520 Z" opacity={0.65} />
      </g>
      {/* terminator: sisi jauh tenggelam ke gelap */}
      <rect x={-400} y={-500} width={800} height={1000} fill={`url(#${id}bg)`} />
      {/* bayang hidung jatuh ke pipi jauh, menyisakan segitiga terang di bawah mata jauh (Rembrandt) */}
      <path d="M -50 -110 L -40 150 L 30 200 L 300 300 L 300 -10 L 190 10 L 60 30 Z" fill={gelap} opacity={0.75} filter={`url(#${id}b)`} />
      <path d={`M 20 20 L 150 10 L 60 110 Z`} fill={kulit} opacity={K(0.5) * (1 - 0.5 * sr)} filter={`url(#${id}b)`} />
      {/* sorot: dahi, punggung hidung, tulang pipi, bibir bawah, dagu */}
      <g fill={sorot} filter={`url(#${id}b)`}>
        <ellipse cx={-150} cy={-300} rx={110} ry={60} opacity={K(0.4)} />
        <ellipse cx={-220} cy={10} rx={56} ry={40} opacity={K(0.5)} />
        <ellipse cx={-90} cy={410} rx={60} ry={26} opacity={K(0.35)} />
      </g>
      <path d="M -54 -140 Q -60 -20 -92 100" stroke={sorot} strokeWidth={9} fill="none" opacity={K(0.55)} filter={`url(#${id}b2)`} />
      <circle cx={-96} cy={118} r={14} fill={sorot} opacity={K(0.5)} filter={`url(#${id}b2)`} />
      {/* urat kebiruan saat wujud asli */}
      {sr > 0.05 && Array.from({ length: 9 }, (_, i) => { const x0 = mix(-250, 120, R(i, 61)), y0 = mix(-380, 320, R(i, 62)); return <path key={i} d={`M ${x0} ${y0} q ${20 - 40 * R(i, 63)} 30 ${10 - 30 * R(i, 64)} 70 t ${20 - 40 * R(i, 65)} 60`} stroke="#24384a" strokeWidth={2.4} fill="none" opacity={0.55 * sr} />; })}
      {/* keriput timbul */}
      {Array.from({ length: 2 + Math.round(3 * kr) }, (_, i) => [0, 1, 2].map((j) => { const y0 = -330 + i * 30, xa = -250 + i * 12 + j * 140 + 20 * R(i * 3 + j, 91), xb = xa + 90 + 40 * R(i * 3 + j, 93), dy = 14 * (R(i * 3 + j, 95) - 0.5);
        return R(i * 3 + j, 97) < 0.18 ? null : kerut(`M ${xa} ${y0 + dy + 8 * sn(j * 1.7 + i)} Q ${(xa + xb) / 2} ${y0 - 12 + dy - 6 * R(i, 99)} ${xb} ${y0 + dy * 0.5 + 6 * sn(i + j)}`, 2.2 + 1.2 * R(i * 3 + j, 98), (0.45 + 0.2 * (1 - j / 2)) * kr, `d${i}-${j}`); }))}
      {[0, 1].map((i) => kerut(`M ${-34 + i * 26} -200 q ${-4 + i * 8} 42 ${-2 + i * 4} 84`, 3, 0.65 * kr, `a${i}`))}
      {kerut(`M -160 110 Q -212 ${222 + 10 * sr} ${-172 - lm * 0.05} ${336 + 20 * sr}`, 5.5, 0.75, 'nl1')}
      {kerut(`M 60 128 Q 128 ${222 + 10 * sr} ${100 + lm * 0.05} ${336 + 20 * sr}`, 5.5, 0.6, 'nl2')}
      {kr > 0.4 && [0, 1].map((i) => kerut(`M ${-136 + i * 176} 304 q ${-8 + i * 16} 60 ${-16 + i * 30} 112`, 3, 0.55 * kr, `mr${i}`))}
      {kr > 0.5 && Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${-124 + i * 24} 228 l ${2 + (i % 2)} ${20 + (i % 3) * 5}`} stroke={lipat} strokeWidth={1.8} opacity={0.5} />)}
      {/* garis tepi cahaya di kontur sisi lampu */}
      <path d={halus(muka)} stroke={sorot} strokeWidth={14} fill="none" opacity={K(0.55)} filter={`url(#${id}b2)`} clipPath={`url(#${id}c)`} transform="translate(-4 0)" />
    </g>
    {/* alis jarang */}
    {Array.from({ length: 16 }, (_, i) => { const u = i / 15, c = mataD, bx = c[0] - 74 + u * 150, by = c[1] - 70 - 26 * Math.sin(u * Math.PI) + 12 * sr * u; return <path key={i} d={`M ${bx} ${by + 6} l ${10 + 4 * R(i, 3)} ${-6 - 4 * R(i, 4)}`} stroke={rambut === 'hitam' ? '#140804' : '#8a7a66'} strokeWidth={2.4} opacity={0.8} />; })}
    {Array.from({ length: 12 }, (_, i) => { const u = i / 11, c = mataJ, bx = c[0] - 64 + u * 130, by = c[1] - 76 - 24 * Math.sin(u * Math.PI) + 12 * sr * (1 - u); return <path key={i} d={`M ${bx} ${by + 6} l ${10} ${-6}`} stroke="#2a221c" strokeWidth={2.4} opacity={0.7} />; })}
    {mata(mataD, false)}{mata(mataJ, true)}
    {/* hidung: sayap dan lubang */}
    <path d="M -116 150 C -128 182 -90 194 -66 176" stroke="#1a0702" strokeWidth={6} fill="none" opacity={0.85} />
    <path d="M -2 162 C 14 178 38 172 34 150" stroke="#0a0302" strokeWidth={5} fill="none" opacity={0.7} />
    <ellipse cx={-72} cy={174} rx={17} ry={7} fill="#070201" /><ellipse cx={6} cy={174} rx={13} ry={6} fill="#050201" />
    {/* mulut: bibir tipis pecah, seringai melebar saat seram */}
    <path d={`M ${-40 - lm / 2} ${my + 14 * sr} Q -40 ${my - 10 - 10 * mo} ${-40 + lm / 2} ${my - 22 * sr} Q -40 ${my + 18 + 72 * mo} ${-40 - lm / 2} ${my + 14 * sr} Z`} fill="#0a0201" />
    {mo > 0.08 && <g>{gigi}</g>}
    <path d={`M ${-40 - lm / 2} ${my + 14 * sr} Q -40 ${my - 14 - 10 * mo} ${-40 + lm / 2} ${my - 22 * sr}`} stroke={campurWarna('#5a2214', '#3e3232', sr)} strokeWidth={9} fill="none" />
    <path d={`M ${-30 - lm / 2} ${my + 16 + 12 * sr} Q -40 ${my + 26 + 72 * mo} ${-50 + lm / 2} ${my + 2 - 14 * sr}`} stroke={`url(#${id}sg)`} strokeWidth={12} fill="none" />
    <path d={`M ${-30 - lm / 2} ${my + 16 + 12 * sr} Q -40 ${my + 26 + 72 * mo} ${-50 + lm / 2} ${my + 2 - 14 * sr}`} stroke={campurWarna('#6e3420', '#4a3e38', sr)} strokeWidth={8} fill="none" opacity={0.85} />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${-118 + i * 24} ${my + 20 + 30 * mo} l 3 9`} stroke="#200602" strokeWidth={2} />)}
    {luka && <g>
      <path d="M -262 -6 C -214 40 -170 66 -118 124" stroke="#3a0804" strokeWidth={8} fill="none" opacity={0.9} />
      <path d="M -262 -6 C -214 40 -170 66 -118 124" stroke="#d07050" strokeWidth={2} fill="none" opacity={K(0.5)} transform="translate(-3 -4)" />
      {[0, 1, 2, 3].map((i) => { const u = 0.15 + i * 0.22, px = mix(-256, -122, u), py = mix(-2, 118, u); return <path key={i} d={`M ${px - 14} ${py + 12} L ${px + 14} ${py - 12}`} stroke="#200402" strokeWidth={3} />; })}
    </g>}
    {/* rambut depan: belahan tengah dan gumpalan helai jatuh ke dahi dan pipi */}
    <path d={halus([[-300, -300], [-130, -470], [70, -484], [250, -390], [292, -250], [190, -340], [30, -410], [-80, -400], [-210, -330], [-282, -160]])} fill={`url(#${id}rg)`} />
    {gumpal(10 + Math.round(10 * ku), true)}
    {/* bayang pinggir supaya wajah tenggelam ke gelap */}
    <path d={halus([[-560, -700], [560, -700], [560, 1200], [-560, 1200]])} fill="none" />
  </g>);
};
