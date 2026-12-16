import React from 'react';
import { sn, cl, mix, R, uid, kedip } from '../visual/alat';

/**
 * WAJAH LAKI-LAKI DEKAT (baru untuk "Kentongan Tiga Kali"): salinan dari wajah Kedung part 3 yang diubah menjadi wajah
 * laki-laki 3/4 dengan cahaya lampu minyak dari satu sisi (Rembrandt): Darto (muda, rambut pendek belah samping, kumis tipis),
 * Pak Rusman (peci, kumis tebal, cambang beruban, kerut dahi) dan lelaki tua berbaju lurik (ikat kepala kain, rambut putih
 * jarang, pipi kempot, mata cekung dalam berselaput kuning, kulit pucat kelabu, janggut putih jarang, senyum yang melebar).
 * Tidak ada bentuk oval putih: wajah dibangun dari kulit berwarna, bayang, sorot dan kerut. File Kedung tidak diubah.
 * (x, y) = pangkal hidung, s = skala (s = 1: lebar wajah ±600 px). lampu = sisi datangnya cahaya (-1 kiri, 1 kanan).
 */
export type JenisWajah = 'darto' | 'rusman' | 'lelaki';
export type WajahLakiP = {
  jenis: JenisWajah;
  /** 0..1 rongga mata cekung dalam */
  cekung?: number;
  /** 0..1 rokok di bibir (Darto) */
  rokok?: number;
  /** 0..1 keringat dingin */
  keringat?: number;
  /** 0..1 mata terpejam */
  pejam?: number;
  /** 0..1 senyum lebar bibir tertutup */
  senyum?: number;
  /** 0..1 pucat kebiruan */
  pucat?: number;
  /** 0..1 kilap dan tetes air */
  basah?: number;
  /** detik air menetes (untuk tetes yang jatuh) */
  tetes?: number;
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
  /** 0..1 selaput putih di mata */
  putih?: number;
  /** 0..1 memar dan luka sobek */
  memar?: number;
  /** garis air (y lokal wajah) di atasnya wajah kering; null = tidak dipotong */
  garisAir?: number | null;
};
type Pt = [number, number];
export const halus = (pts: Pt[], tutup = true) => {
  const n = pts.length, g = (i: number) => pts[tutup ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < (tutup ? n : n - 1); i++) { const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2); d += ` C ${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`; }
  return d + (tutup ? ' Z' : '');
};
export const campurWarna = (a: string, b: string, u: number) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(mix(v, B[i], cl(u))).toString(16).padStart(2, '0')).join('');
};

export const WajahLaki: React.FC<WajahLakiP> = ({ jenis, x, y, s = 1, t, seed = 0, lampu = -1, seram, keriput, rambut = 'hitam', kusut = 0, luka = false, lirik = 0, mulut = 0, kedipan = true, terang = 1, baju, pejam = 0, senyum = 0, pucat, basah = 0, putih = 0, memar = 0, garisAir = null, cekung = 0, rokok = 0, keringat = 0 }) => {
  const tua = jenis === 'lelaki' ? 1 : 0, pak = jenis === 'rusman' ? 1 : 0;
  seram = seram ?? 0.35 * tua;
  keriput = keriput ?? (tua ? 0.95 : pak ? 0.55 : 0.08); pucat = pucat ?? (tua ? 0.85 : 0); baju = baju ?? (tua ? '#3a2c20' : pak ? '#1c1a18' : '#2a2a30');
  const ck = cl(cekung + 0.6 * tua);
  const id = uid('wj'), k = kedip(t, seed), sr = cl(seram), kr = cl(keriput), ku = cl(kusut + sr * 0.4);
  const pc = cl(pucat), kulit = campurWarna(campurWarna('#d89660', '#b4b2a0', pc), '#b8b496', sr), kulitTua = campurWarna(campurWarna('#8a4a24', '#4e5650', pc), '#5e5e4a', sr), sy = cl(senyum), gelap = campurWarna('#1c0b05', '#101210', sr);
  const sorot = campurWarna('#ffd9a8', '#eef0dc', sr), lipat = campurWarna('#3a1406', '#1e2018', sr);
  const kempot = 20 + 40 * sr + 24 * kr + 46 * tua;
  // wajah 3/4 menghadap ke arah lampu (kiri dalam ruang gambar), tulang pipi menonjol, rahang sempit
  const muka: Pt[] = [[-70, -430], [110, -415], [228, -330], [276, -185], [292, -50], [276, 64], [244 - kempot * 0.5, 160], [222, 272], [150, 372], [66 + 24 * (1 - tua), 432], [-44, 466 + 24 * sr], [-140 - 20 * (1 - tua), 430], [-208 - 10 * (1 - tua), 316], [-236 + kempot * 0.6, 196], [-270, 66], [-296, -24], [-284, -170], [-252, -302], [-182, -392]];
  const mataD: Pt = [-150, -58], mataJ: Pt = [116, -50];
  const kd = kedipan ? (((t + R(seed, 4) * 3) % 3.9) < 0.14 ? 1 : 0) : 0;
  const buka = cl(1 - kd) * mix(0.5, 0.9, sr) * (1 - cl(pejam)), irisR = mix(16, 6, sr), lx = lirik * 14;
  const mo = cl(mulut + sr * 0.3), lm = mix(180, 300, sr) + 150 * sy, my = 268;
  const kiY = my + 14 * sr - 58 * sy, kaY = my - 22 * sr - 52 * sy, bib = campurWarna('#5a2214', '#40363c', pc * 0.85), bib2 = campurWarna('#6e3420', '#5a4a50', pc * 0.85);
  const K = (v: number) => v * terang;
  // helai rambut dalam gumpalan: tiap gumpalan punya jalur induk, helainya menyebar tipis di sekitarnya
  const gumpal = (n: number, depan: boolean) => Array.from({ length: n }, (_, g) => {
    const u = R(g, seed + (depan ? 71 : 37)), v = R(g, seed + (depan ? 73 : 39)), sisi = u < 0.5 ? -1 : 1;
    // pangkal di garis belahan rambut (tengah atas), jatuh ke samping
    const bx = mix(-40, 40, v) + sisi * mix(10, 200, Math.abs(u - 0.5) * 2) * (depan ? 0.5 : 1), by = -440 + Math.abs(bx) * 0.25;
    const pj = depan ? mix(320, 760, R(g, 75)) * (0.55 + 0.6 * ku) : mix(700, 1250, R(g, 41));
    const keluar = (depan ? sisi * mix(40, 260, R(g, 77)) * (0.5 + ku) : sisi * mix(260, 420, R(g, 43))) * 0.45;
    const ay = 4 * sn(t * 0.8 + g * 0.9 + seed) + 2 * sn(t * 2.3 + g), lekuk = mix(-60, 60, R(g, 79));
    const nh = depan ? 5 + Math.round(4 * R(g, 81)) : 7;
    const terkena = sisi * -1 > 0 ? 1 : 0.18; // sisi lampu (kiri) kena cahaya
    const badanG = (() => { const p3: Pt = [bx + keluar + ay * 1.6, by + pj * 0.92], c1: Pt = [bx + keluar * 0.15 + lekuk, by + pj * 0.3], c2: Pt = [bx + keluar * 0.9 + ay - lekuk * 0.6, by + pj * 0.62];
      const w = rambut === 'hitam' ? '#0a0503' : campurWarna('#3a322a', '#9a9284', terkena * 0.7);
      return <path key={`g${g}`} d={`M ${bx} ${by} C ${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${p3[0]} ${p3[1]}`} stroke={w} strokeWidth={depan ? 16 : 26} fill="none" opacity={depan ? 0.75 : 0.75} strokeLinecap="round" />; })();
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
      <path d={bola} fill={campurWarna(campurWarna('#b89870', '#dcd8b4', sr), '#c8b47a', 0.6 * tua)} opacity={jauh ? 0.28 + 0.3 * sr : 0.95} />
      <g clipPath={`url(#${id}m${sisi})`}>
        <circle cx={c[0] + lx - 4} cy={c[1] - ry * 0.45} r={irisR * 1.35} fill={campurWarna(campurWarna('#2e1608', '#3c3a2c', sr), '#c8ccc4', cl(putih))} opacity={jauh ? 0.6 : 1} />
        <circle cx={c[0] + lx - 4} cy={c[1] - ry * 0.45} r={irisR * mix(0.55, 0.28, cl(putih))} fill="#040201" />
        {putih > 0 && <circle cx={c[0] + lx - 4} cy={c[1] - ry * 0.45} r={irisR * 1.35} fill="none" stroke="#7a8078" strokeWidth={2} opacity={0.6 * putih} />}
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
  return (<g transform={`translate(${x} ${y}) scale(${s * -lampu} ${s})`} clipPath={garisAir === null ? undefined : `url(#${id}ga)`}>
    <defs>
      {garisAir !== null && <clipPath id={`${id}ga`}><rect x={-2000} y={-3000} width={4000} height={3000 + garisAir} /></clipPath>}
      <clipPath id={`${id}c`}><path d={halus(muka)} /></clipPath>
      {/* peta cahaya: terang dari kiri atas, jatuh ke gelap di kanan */}
      <linearGradient id={`${id}bg`} x1="-300" y1="-60" x2="260" y2="40" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor={gelap} stopOpacity={0} /><stop offset="0.38" stopColor={gelap} stopOpacity={0.12} /><stop offset="0.56" stopColor={gelap} stopOpacity={0.72} /><stop offset="0.72" stopColor={gelap} stopOpacity={0.94} /><stop offset="1" stopColor={gelap} stopOpacity={0.99} />
      </linearGradient>
      <radialGradient id={`${id}kc`} cx="-330" cy="-200" r="700" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={campurWarna('#ffcf90', '#e4ead8', pc * 0.75)} stopOpacity={K(0.5) * (0.85 + 0.15 * k)} /><stop offset="0.45" stopColor={campurWarna('#ff9a50', '#a8b8a8', pc * 0.75)} stopOpacity={K(0.16)} /><stop offset="1" stopColor="#ff9a50" stopOpacity={0} /></radialGradient>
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
    <path d={halus([[-330, -300], [-90, -510], [230, -470], [330, -250], [314, -60], [-326, -60]])} fill="#090403" />
    {/* tengkorak belakang (wajah 3/4): kepala melebar ke sisi jauh, telinga di depannya, tepi cahaya tipis */}
    <path d={halus([[150, -470], [330, -390], [410, -210], [404, 10], [350, 160], [250, 230], [210, -120]])} fill={jenis === 'darto' ? '#0e0806' : '#0a0605'} />
    <path d={halus([[260, -440], [380, -330], [418, -170]])} stroke={sorot} strokeOpacity={K(0.3)} strokeWidth={4} fill="none" />
    {jenis === 'darto' && Array.from({ length: 24 }, (_, i) => { const u = i / 23, a0 = -2.2 + u * 1.9, bx = 250 + 150 * Math.cos(a0), by = -150 + 280 * Math.sin(a0);
      return <path key={`tb${i}`} d={`M ${bx} ${by} q ${18 + 6 * sn(t + i)} ${24} ${16} ${50 + 20 * R(i, seed + 9)}`} stroke={campurWarna('#0a0604', '#4a3020', 0.3 + 0.4 * R(i, 2))} strokeWidth={3} fill="none" opacity={0.85} />; })}
    <path d={halus([[296, -120], [350, -150], [386, -80], [380, 40], [344, 104], [300, 96], [286, -10]])} fill={kulitTua} />
    <path d={halus([[316, -96], [354, -112], [366, -50], [358, 30], [330, 70]])} stroke="#0a0402" strokeWidth={6} fill="none" opacity={0.6} />
    <path d="M 330 -40 q 14 30 0 60" stroke="#0a0402" strokeWidth={5} fill="none" opacity={0.5} />
    <path d={halus([[350, -150], [386, -80], [380, 40]])} stroke={sorot} strokeOpacity={K(0.4)} strokeWidth={3} fill="none" />
    <path d={`M -560 1180 C -500 900 -330 820 -180 760 L -150 470 L 180 450 L 210 740 C 380 800 540 900 600 1180 Z`} fill={baju} />
    <path d="M -560 1180 C -500 900 -330 820 -180 760" stroke={sorot} strokeOpacity={K(0.35)} strokeWidth={4} fill="none" filter={`url(#${id}b3)`} />
    <clipPath id={`${id}bj`}><path d={`M -560 1180 C -500 900 -330 820 -180 760 L -150 470 L 180 450 L 210 740 C 380 800 540 900 600 1180 Z`} /></clipPath>
    {/* baju lurik: garis tegak coklat dan krem pudar, terang di sisi lampu */}
    {tua > 0 && <g clipPath={`url(#${id}bj)`}>{Array.from({ length: 40 }, (_, i) => { const xx = -560 + i * 29; return <path key={i} d={`M ${xx} 700 Q ${xx + (xx < 0 ? -20 : 20)} 900 ${xx + (xx < 0 ? -40 : 40)} 1200`} stroke={i % 4 === 0 ? '#a88a62' : i % 2 ? '#5a4230' : '#1a120c'} strokeWidth={i % 4 === 0 ? 7 : 5} fill="none" opacity={(i % 4 === 0 ? 0.75 : 0.6) * (xx < 0 ? 1 : 0.35)} />; })}
      <path d="M -180 760 L -40 900 L -20 1180 M 210 740 L 70 900 L 60 1180" stroke="#0e0906" strokeWidth={10} fill="none" opacity={0.8} /></g>}
    {/* kerah kemeja Darto / kerah jaket Pak Rusman */}
    {!tua && <g><path d="M -190 750 L -30 900 L -90 960 L -250 800 Z M 220 735 L 70 900 L 130 950 L 280 790 Z" fill={pak ? '#0e0c0b' : '#3a3a44'} stroke={sorot} strokeOpacity={K(0.25)} strokeWidth={3} />
      {pak > 0 && <path d="M 20 900 L 30 1180" stroke="#4a4440" strokeWidth={5} />}
      {!pak && [0, 1, 2].map((i) => <circle key={i} cx={20} cy={940 + i * 80} r={7} fill="#c8c0b0" opacity={0.35} />)}</g>}
    {/* leher: mengecil di bawah rahang, otot leher menonjol, hampir seluruhnya dalam bayang */}
    <path d="M -168 430 C -150 560 -176 680 -206 790 L 222 772 C 200 690 172 580 190 420 Z" fill={kulitTua} />
    <path d="M -168 430 C -150 560 -176 680 -206 790 L 222 772 C 200 690 172 580 190 420 Z" fill={`url(#${id}lh)`} />
    <path d="M -150 480 C -110 600 -40 690 30 770" stroke={sorot} strokeWidth={10} fill="none" opacity={K(0.22)} filter={`url(#${id}b2)`} />
    <path d="M -132 470 C -100 600 -36 690 26 772" stroke="#0a0402" strokeWidth={5} fill="none" opacity={0.35 + 0.3 * kr} />
    <path d="M 150 470 C 120 600 80 690 40 772" stroke="#0a0402" strokeWidth={5} fill="none" opacity={0.3 + 0.3 * kr} />
    {kr > 0.3 && [0, 1, 2].map((i) => <path key={i} d={`M ${-150 + i * 8} ${560 + i * 50} q 120 ${30 - i * 6} 300 ${-6}`} stroke="#0a0402" strokeWidth={2.4} fill="none" opacity={0.35 * kr} />)}
    <path d="M -206 790 Q -20 900 222 772 L 240 820 Q -20 950 -240 830 Z" fill="#0a0402" />
    <path d="M -30 600 q 18 30 0 64" stroke={sorot} strokeWidth={6} fill="none" opacity={K(0.3)} filter={`url(#${id}b3)`} />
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
        <ellipse cx={mataD[0] + 6} cy={mataD[1] - 6} rx={96 + 16 * ck} ry={70 + 18 * sr + 22 * ck} opacity={0.85 + 0.15 * Math.max(sr, ck)} />
        {ck > 0 && <ellipse cx={mataD[0] + 4} cy={mataD[1] + 4} rx={70} ry={50} fill="#000" opacity={0.6 * ck} />}
        <ellipse cx={mataJ[0]} cy={mataJ[1] - 6} rx={92 + 14 * ck} ry={64 + 18 * sr + 20 * ck} opacity={0.9} />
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
      {/* memar keunguan dan bintik kebiruan */}
      {memar > 0 && <g filter={`url(#${id}b2)`} opacity={memar}>
        <ellipse cx={-238} cy={60} rx={70} ry={54} fill="#4a3050" opacity={0.45} />
        <ellipse cx={170} cy={-240} rx={80} ry={60} fill="#3a2a48" opacity={0.4} />
        <ellipse cx={-150} cy={-50} rx={110} ry={84} fill="#1a1020" opacity={0.35} />
        <ellipse cx={116} cy={-44} rx={104} ry={80} fill="#1a1020" opacity={0.4} />
      </g>}
      {/* keriput timbul */}
      {Array.from({ length: 2 + Math.round(3 * kr) }, (_, i) => [0, 1, 2].map((j) => { const y0 = -330 + i * 30, xa = -250 + i * 12 + j * 140 + 20 * R(i * 3 + j, 91), xb = xa + 90 + 40 * R(i * 3 + j, 93), dy = 14 * (R(i * 3 + j, 95) - 0.5);
        return R(i * 3 + j, 97) < 0.18 ? null : kerut(`M ${xa} ${y0 + dy + 8 * sn(j * 1.7 + i)} Q ${(xa + xb) / 2} ${y0 - 12 + dy - 6 * R(i, 99)} ${xb} ${y0 + dy * 0.5 + 6 * sn(i + j)}`, 2.2 + 1.2 * R(i * 3 + j, 98), (0.45 + 0.2 * (1 - j / 2)) * kr, `d${i}-${j}`); }))}
      {[0, 1].map((i) => kerut(`M ${-34 + i * 26} -200 q ${-4 + i * 8} 42 ${-2 + i * 4} 84`, 3, 0.65 * kr, `a${i}`))}
      {kerut(`M -160 110 Q -212 ${222 + 10 * sr} ${-172 - lm * 0.05} ${336 + 20 * sr}`, 5.5, 0.75, 'nl1')}
      {kerut(`M 60 128 Q 128 ${222 + 10 * sr} ${100 + lm * 0.05} ${336 + 20 * sr}`, 5.5, 0.6, 'nl2')}
      {kr > 0.4 && [0, 1].map((i) => kerut(`M ${-136 + i * 176} 304 q ${-8 + i * 16} 60 ${-16 + i * 30} 112`, 3, 0.55 * kr, `mr${i}`))}
      {kr > 0.5 && Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${-124 + i * 24} 228 l ${2 + (i % 2)} ${20 + (i % 3) * 5}`} stroke={lipat} strokeWidth={1.8} opacity={0.5} />)}
      {/* kilap basah: titik sorot kecil dan aliran air di kulit */}
      {basah > 0 && <g opacity={basah}>
        {Array.from({ length: 26 }, (_, i) => <ellipse key={`kb${i}`} cx={mix(-260, 120, R(i, seed + 120))} cy={mix(-360, 420, R(i, seed + 121))} rx={3 + 6 * R(i, seed + 122)} ry={2 + 3 * R(i, seed + 123)} fill="#f4f8f0" opacity={(0.25 + 0.5 * R(i, seed + 124)) * K(1) * (R(i, seed + 120) < 0.6 ? 1 : 0.3)} />)}
        {Array.from({ length: 6 }, (_, i) => { const x0 = mix(-240, 140, R(i, seed + 130)), y0 = mix(-380, 0, R(i, seed + 131)); return <path key={`al${i}`} d={`M ${x0} ${y0} q ${-8 + 16 * R(i, 132)} 90 ${-4 + 8 * R(i, 133)} ${180 + 160 * R(i, 134)}`} stroke="#e8f0ec" strokeWidth={3} fill="none" opacity={0.22 * K(1)} />; })}
      </g>}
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
    <path d={`M ${-40 - lm / 2} ${kiY} Q -40 ${my - 10 - 10 * mo + 6 * sy} ${-40 + lm / 2} ${kaY} Q -40 ${my + 18 + 72 * mo + 26 * sy} ${-40 - lm / 2} ${kiY} Z`} fill="#0a0201" />
    {mo > 0.08 && <g>{gigi}</g>}
    <path d={`M ${-40 - lm / 2} ${kiY} Q -40 ${my - 14 - 10 * mo + 6 * sy} ${-40 + lm / 2} ${kaY}`} stroke={bib} strokeWidth={9} fill="none" />
    <path d={`M ${-30 - lm / 2} ${kiY + 2} Q -40 ${my + 26 + 72 * mo + 30 * sy} ${-50 + lm / 2} ${kaY + 2}`} stroke={`url(#${id}sg)`} strokeWidth={12} fill="none" />
    <path d={`M ${-30 - lm / 2} ${kiY + 2} Q -40 ${my + 26 + 72 * mo + 30 * sy} ${-50 + lm / 2} ${kaY + 2}`} stroke={bib2} strokeWidth={8} fill="none" opacity={0.85} />
    {/* senyum: pipi terdorong naik, lekuk di sudut bibir */}
    {sy > 0.05 && [[-40 - lm / 2, kiY, -1], [-40 + lm / 2, kaY, 1]].map(([cx, cy, d], i) => <g key={`sn${i}`} opacity={sy}>
      <path d={`M ${cx - d * 6} ${cy - 30} q ${d * 26} 24 ${d * 6} 62`} stroke={lipat} strokeWidth={4} fill="none" opacity={0.7} />
      <path d={`M ${cx - d * 2} ${cy - 30} q ${d * 26} 24 ${d * 6} 62`} stroke={`url(#${id}sg)`} strokeWidth={3} fill="none" transform="translate(0 4)" />
    </g>)}
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${-118 + i * 24} ${my + 20 + 30 * mo} l 3 9`} stroke="#200602" strokeWidth={2} />)}
    {luka && <g>
      <path d="M -262 -6 C -214 40 -170 66 -118 124" stroke="#3a0804" strokeWidth={8} fill="none" opacity={0.9} />
      <path d="M -262 -6 C -214 40 -170 66 -118 124" stroke="#d07050" strokeWidth={2} fill="none" opacity={K(0.5)} transform="translate(-3 -4)" />
      {[0, 1, 2, 3].map((i) => { const u = 0.15 + i * 0.22, px = mix(-256, -122, u), py = mix(-2, 118, u); return <path key={i} d={`M ${px - 14} ${py + 12} L ${px + 14} ${py - 12}`} stroke="#200402" strokeWidth={3} />; })}
    </g>}
    {memar > 0 && <g opacity={memar}>
      {/* luka sobek di dahi dengan tepi pucat dan darah kering yang luntur */}
      <path d="M -90 -300 C -40 -330 20 -322 70 -296" stroke="#2a0806" strokeWidth={10} fill="none" />
      <path d="M -90 -300 C -40 -330 20 -322 70 -296" stroke="#d8c0b0" strokeWidth={2.5} fill="none" opacity={0.6} transform="translate(0 -6)" />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${-60 + i * 50} -300 q ${4 * sn(i)} 40 ${-4 + i * 4} ${90 + 30 * i}`} stroke="#4a1410" strokeWidth={3} fill="none" opacity={0.45} />)}
      {/* bibir pecah kebiruan */}
      {[0, 1, 2].map((i) => <path key={`bp${i}`} d={`M ${-110 + i * 50} 262 l 4 14`} stroke="#1a1020" strokeWidth={2} />)}
    </g>}
    {/* rambut dan tutup kepala laki-laki */}
    {jenis === 'darto' && <g>
      <path d={halus([[-310, -250], [-250, -420], [-90, -500], [110, -495], [250, -410], [296, -280], [290, -200], [230, -300], [80, -370], [-60, -350], [-190, -320], [-280, -170]])} fill={`url(#${id}rg)`} />
      {Array.from({ length: 30 }, (_, i) => { const u = i / 29, bx = mix(-280, 270, u), by = -440 + 120 * Math.abs(u - 0.4) ** 1.6, sw = 6 * sn(t * 1.3 + i * 0.7) + 4 * kusut;
        return <path key={i} d={`M ${bx} ${by} q ${40 + sw} ${30 + 20 * R(i, seed + 3)} ${70 + sw * 2} ${60 + 40 * R(i, seed + 4)}`} stroke={campurWarna('#0a0604', '#5a3c26', u < 0.4 ? 0.8 : 0.15)} strokeWidth={2 + 3 * R(i, seed + 5)} fill="none" opacity={0.85} strokeLinecap="round" />; })}
      {/* belahan samping */}
      <path d="M -120 -488 Q -150 -430 -170 -360" stroke="#000" strokeWidth={4} fill="none" opacity={0.7} />
      <path d="M -300 -230 L -296 -60 L -270 -60 L -262 -200 Z" fill="#0c0705" />
    </g>}
    {jenis === 'rusman' && <g>
      {/* peci beludru hitam dengan kilap tipis, cambang beruban */}
      <path d="M -330 -300 L -300 -560 Q 0 -600 280 -540 L 300 -290 Q 0 -330 -330 -300 Z" fill="#0a0808" />
      <path d="M -300 -556 Q 0 -594 278 -536" stroke={sorot} strokeOpacity={K(0.4)} strokeWidth={5} fill="none" />
      <path d="M -318 -330 Q 0 -360 294 -322" stroke={sorot} strokeOpacity={K(0.25)} strokeWidth={3} fill="none" />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${-300 + (i % 2) * 8} ${-290 + i * 18} q -6 12 -2 24`} stroke={i % 3 ? '#4a4038' : '#b8aea0'} strokeWidth={4} fill="none" opacity={0.8} />)}
    </g>}
    {jenis === 'lelaki' && <g>
      {/* rambut putih jarang mencuat di pelipis di bawah ikat kepala */}
      {Array.from({ length: 22 }, (_, i) => { const sisi = i % 2 ? 1 : -1, bx = sisi * mix(250, 300, R(i, seed + 6)), by = -330 + 40 * R(i, seed + 7), sw = 8 * sn(t * 1.1 + i) + 6 * kusut;
        return <path key={i} d={`M ${bx} ${by} q ${sisi * (20 + sw)} ${40} ${sisi * (10 + sw)} ${90 + 60 * R(i, seed + 8)}`} stroke={campurWarna('#8a8478', '#e8e4da', sisi < 0 ? 0.9 : 0.3)} strokeWidth={1.6 + 1.4 * R(i, seed + 9)} fill="none" opacity={0.85} />; })}
      {/* ikat kepala kain batik gelap melingkar, simpul dan ujung kain di sisi jauh */}
      <path d={halus([[-320, -300], [-280, -440], [-80, -520], [160, -500], [300, -400], [310, -300], [160, -360], [-40, -380], [-220, -350]])} fill="#1e140e" />
      <clipPath id={`${id}ik`}><path d={halus([[-320, -300], [-280, -440], [-80, -520], [160, -500], [300, -400], [310, -300], [160, -360], [-40, -380], [-220, -350]])} /></clipPath>
      <g clipPath={`url(#${id}ik)`}>{Array.from({ length: 40 }, (_, i) => <path key={i} d={`M ${-320 + (i % 10) * 64} ${-520 + Math.floor(i / 10) * 50} q 16 -12 32 0 q -16 12 -32 0`} stroke="#6a4a2a" strokeWidth={3} fill="none" opacity={0.5} />)}
        <path d="M -320 -340 Q -40 -420 310 -330" stroke="#000" strokeWidth={14} opacity={0.5} fill="none" /></g>
      <path d="M -300 -420 Q -120 -500 160 -490" stroke={sorot} strokeOpacity={K(0.35)} strokeWidth={4} fill="none" />
      <path d={`M 280 -420 q ${60 + 10 * sn(t * 1.2)} -30 ${110 + 14 * sn(t * 0.9)} ${10 + 8 * sn(t * 1.4)} l -20 30 q -50 -20 -90 0 Z`} fill="#1a120c" />
    </g>}
    {basah > 0 && <g>
      {/* helai basah menempel melintang di dahi dan pipi */}
      {Array.from({ length: 9 }, (_, i) => { const sisi = i % 2 ? 1 : -1, x0 = sisi * mix(30, 160, R(i, seed + 140)), x1 = sisi * mix(150, 290, R(i, seed + 141)), y1 = mix(40, 460, R(i, seed + 142)), w = 2.5 + 4 * R(i, seed + 143), b = 40 * (R(i, seed + 144) - 0.5);
        return <path key={`hm${i}`} d={`M ${x0} -440 C ${x0 + sisi * 10 + b} -300 ${x0 + sisi * 50 - b} -120 ${mix(x0, x1, 0.6) + b} ${y1 * 0.6} S ${x1 - sisi * 20} ${y1 - 40} ${x1} ${y1}`} stroke="#070403" strokeWidth={w} fill="none" strokeLinecap="round" opacity={0.9} />; })}
      {/* tetes jatuh dari dagu dan ujung rambut */}
      {[[-44, 470], [-330, 700], [330, 760], [-250, 860], [210, 900]].map(([tx, ty], i) => { const per = 1.1 + 0.5 * R(i, seed + 150), u = ((t + per * R(i, seed + 151)) % per) / per;
        return <g key={`tt${i}`}><ellipse cx={tx} cy={ty + 6 * u} rx={7} ry={8 + 8 * cl(u * 1.6)} fill="#dfe8e4" opacity={0.7 * (u < 0.6 ? 1 : 0)} />
          {u > 0.6 && <ellipse cx={tx} cy={ty + 30 + 600 * (u - 0.6) * (u - 0.6) * 6} rx={5} ry={11} fill="#dfe8e4" opacity={0.6} />}</g>; })}
    </g>}
    {/* kumis tebal (Pak Rusman), kumis tipis (Darto), janggut putih jarang (lelaki tua) */}
    {pak > 0 && <path d={`M ${-40 - lm / 2 - 34} ${kiY + 18} Q ${-40 - lm / 2 - 30} ${my - 70} -40 ${my - 86} Q ${-40 + lm / 2} ${my - 84} ${-40 + lm / 2 + 26} ${kaY + 10} Q ${-40 + lm / 2 - 10} ${my - 28} -40 ${my - 30} Q ${-40 - lm / 2 + 4} ${my - 24} ${-40 - lm / 2 - 34} ${kiY + 18} Z`} fill="#100a08" />}
    {pak > 0 && Array.from({ length: 16 }, (_, i) => <path key={`km${i}`} d={`M ${-150 + i * 14} ${my - 60 + Math.abs(i - 7) * 2} l 4 22`} stroke={i % 4 ? '#2a2420' : '#9a9286'} strokeWidth={2} opacity={0.7} />)}
    {jenis === 'darto' && Array.from({ length: 22 }, (_, i) => <circle key={`kt${i}`} cx={mix(-140, 60, R(i, seed + 20))} cy={my - 40 + 14 * R(i, seed + 21)} r={2} fill="#140a06" opacity={0.5} />)}
    {tua > 0 && Array.from({ length: 70 }, (_, i) => { const u = R(i, seed + 30), v = R(i, seed + 31), bx = mix(-230, 160, u), by = mix(320, 470, v) + (Math.abs(bx + 40) > 150 ? -80 * v : 0); return <path key={`jg${i}`} d={`M ${bx} ${by} l ${-2 + 4 * R(i, 33)} ${8 + 14 * R(i, 34)}`} stroke={campurWarna('#6a645a', '#eae6dc', bx < -40 ? 0.9 : 0.4)} strokeWidth={1.8} opacity={0.8} />; })}
    {/* keringat dingin di dahi dan pelipis */}
    {keringat > 0 && Array.from({ length: 9 }, (_, i) => { const per = 2 + R(i, seed + 40) * 2, u = ((t + per * R(i, seed + 41)) % per) / per, bx = mix(-250, 120, R(i, seed + 42)), by = mix(-300, -120, R(i, seed + 43)) + 160 * u * u;
      return <g key={`kr${i}`} opacity={keringat * (1 - u)}><ellipse cx={bx} cy={by} rx={6} ry={9} fill="#fff4e0" opacity={0.6 * K(1)} /><ellipse cx={bx - 2} cy={by - 3} rx={2} ry={3} fill="#fff" opacity={0.8} /></g>; })}
    {/* rokok terselip di bibir, bara berpendar */}
    {rokok > 0 && <g opacity={rokok} transform={`translate(${-40 + lm * 0.3} ${my + 6}) rotate(${-14})`}>
      <rect x={0} y={-9} width={190} height={18} rx={4} fill="#e8e0d2" /><rect x={0} y={-9} width={50} height={18} fill="#c89a5a" />
      <rect x={182} y={-9} width={14} height={18} fill="#ff5a1e" /><ellipse cx={196} cy={0} rx={10} ry={12} fill="#ffb060" opacity={0.5 + 0.3 * sn(t * 3)} />
    </g>}
    {/* bayang pinggir supaya wajah tenggelam ke gelap */}
    <path d={halus([[-560, -700], [560, -700], [560, 1200], [-560, 1200]])} fill="none" />
  </g>);
};
