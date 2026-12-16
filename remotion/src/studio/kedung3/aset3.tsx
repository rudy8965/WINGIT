import React from 'react';
import { W, H, sn, cl, mix, R, uid, kedip, angin as anginT } from '../visual/alat';
import { Api, Pendar } from '../visual/cahaya';
import { HITAM, halus, gumpalan } from './alam3';

// ASET BARU untuk "Kedung part 3": arwah ibu yang naik dari air, tangan-tangan pucat, lampu minyak (dipegang, jatuh dan
// menyala di batu), gelembung, rambut melayang, kepala yang muncul dari air, tujuh jasad terbungkus di dasar kedung,
// lumpur tepi kedung dengan tangan anak kecil. Semua digambar baru di file ini.

type Pt = [number, number];
const PUCAT = '#b9beb4', PUCAT_GELAP = '#5e665e', GARIS = '#1a1c1a';

/** satu lengan + tangan pucat kurus yang keluar dari air: (x, y) = titik lengan menembus air, sudut condong (derajat),
 *  naik 0..1 seberapa tinggi lengan keluar, cakar 0..1 jari menekuk, panjang dalam px pada s = 1 ±520.
 *  lampu = arah cahaya hangat (-1 kiri, 1 kanan) untuk tepi terang. */
export const TanganPucat: React.FC<{ x: number; y: number; t: number; s?: number; sudut?: number; naik?: number; cakar?: number; seed?: number; lampu?: -1 | 1; gelap?: number; tepi?: string; kecil?: boolean }> = ({ x, y, t, s = 1, sudut = 0, naik = 1, cakar = 0.4, seed = 0, lampu = -1, gelap = 0, tepi = '#ffd8a8', kecil = false }) => {
  const n = cl(naik), pj = 520 * n, gy = 6 * sn(t * 1.3 + seed), lg = (kecil ? 0.62 : 1) * 1.5, w0 = 40 * lg / 1.5, w1 = 18 * lg / 1.5, bk = 46 * (R(seed, 5) - 0.3) + 10 * sn(t * 0.8 + seed);
  const kulit = gelap > 0 ? `#${[0, 1, 2].map((i) => Math.round(mix(parseInt(PUCAT.slice(1 + i * 2, 3 + i * 2), 16), 30, gelap)).toString(16).padStart(2, '0')).join('')}` : PUCAT;
  const cr = cl(cakar), jari = (i: number) => { const a = -28 + i * 18 + 4 * sn(t * 2 + i + seed), l = (60 + (i === 2 ? 20 : i === 0 ? -10 : 8)) * lg, ruas = l / 3;
    let p: Pt = [(-36 + i * 18) * lg, -pj - 70 * lg], d = `M ${p[0]} ${p[1]}`; let ang = a;
    for (let k = 0; k < 3; k++) { ang += cr * 34; const r = (ang - 90) * Math.PI / 180; p = [p[0] + Math.cos(r) * ruas, p[1] + Math.sin(r) * ruas]; d += ` L ${p[0]} ${p[1]}`; }
    return { d, ujung: p }; };
  if (n <= 0.01) return null;
  return (<g transform={`translate(${x} ${y}) scale(${s}) rotate(${sudut + 3 * sn(t * 0.9 + seed)}) translate(0 ${gy})`}>
    {/* lengan kurus, siku menonjol, kulit keriput air */}
    <path d={`M ${-w0} 0 C ${-w0 + bk} ${-pj * 0.35} ${-w0 * 0.9 + bk} ${-pj * 0.55} ${-w0 * 0.85 + bk * 0.8} ${-pj * 0.62} C ${-w1 - 6 + bk * 0.4} ${-pj * 0.8} ${-w1 - 4} ${-pj * 0.9} ${-w1 * 1.2} ${-pj} L ${w1 * 1.2} ${-pj} C ${w1 + 4} ${-pj * 0.9} ${w1 + 8 + bk * 0.4} ${-pj * 0.8} ${w0 * 0.75 + bk * 0.8} ${-pj * 0.6} C ${w0 * 0.9 + bk} ${-pj * 0.5} ${w0 + bk * 0.5} ${-pj * 0.3} ${w0} 0 Z`} fill={kulit} stroke={GARIS} strokeWidth={3} />
    {/* siku dan tulang pergelangan menonjol */}
    <ellipse cx={bk * 0.8} cy={-pj * 0.6} rx={w0 * 0.7} ry={w0 * 0.5} fill={PUCAT_GELAP} opacity={0.35} />
    <circle cx={w1 * 0.8} cy={-pj + 8} r={w1 * 0.5} fill={PUCAT_GELAP} opacity={0.4} />
    <path d={`M ${lampu * w0 * 0.6} -10 C ${lampu * w0 * 0.7} ${-pj * 0.4} ${lampu * w1 * 0.7} ${-pj * 0.7} ${lampu * w1 * 0.8} ${-pj}`} stroke={tepi} strokeWidth={5} opacity={0.5} fill="none" />
    <path d={`M ${-lampu * w0 * 0.7} -10 C ${-lampu * w0 * 0.8} ${-pj * 0.4} ${-lampu * w1 * 0.9} ${-pj * 0.7} ${-lampu * w1 * 1.1} ${-pj}`} stroke="#2a302c" strokeWidth={14} opacity={0.55} fill="none" />
    {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${-w1 * 0.8} ${-pj * (0.2 + i * 0.15)} q ${w1 * 0.8} ${6} ${w1 * 1.6} ${-2}`} stroke={PUCAT_GELAP} strokeWidth={2} fill="none" opacity={0.6} />)}
    {/* urat gelap */}
    <path d={`M ${-6} ${-pj * 0.1} q 10 ${-pj * 0.3} -4 ${-pj * 0.6} t 8 ${-pj * 0.3}`} stroke="#3a4a54" strokeWidth={2.5} fill="none" opacity={0.6} />
    {/* telapak dan jari kurus berbuku, kuku patah gelap */}
    <path d={`M ${-44 * lg} ${-pj + 6} C ${-52 * lg} ${-pj - 40 * lg} ${-40 * lg} ${-pj - 76 * lg} ${-10 * lg} ${-pj - 80 * lg} L ${30 * lg} ${-pj - 78 * lg} C ${50 * lg} ${-pj - 60 * lg} ${52 * lg} ${-pj - 20 * lg} ${40 * lg} ${-pj + 6} Z`} fill={kulit} stroke={GARIS} strokeWidth={3} />
    {[0, 1, 2, 3].map((i) => { const j = jari(i); return <g key={i}><path d={j.d} stroke={GARIS} strokeWidth={17 * lg} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={j.d} stroke={kulit} strokeWidth={12 * lg} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={j.ujung[0]} cy={j.ujung[1]} r={5 * lg} fill="#2a2420" /></g>; })}
    {/* ibu jari */}
    <path d={`M ${46 * lg} ${-pj - 20 * lg} q ${30 * lg} ${-10 * lg} ${36 * lg} ${-46 * lg - cr * 10}`} stroke={GARIS} strokeWidth={17 * lg} fill="none" strokeLinecap="round" />
    <path d={`M ${46 * lg} ${-pj - 20 * lg} q ${30 * lg} ${-10 * lg} ${36 * lg} ${-46 * lg - cr * 10}`} stroke={kulit} strokeWidth={12 * lg} fill="none" strokeLinecap="round" />
    {/* air mengalir dari lengan */}
    {[0, 1].map((i) => { const ty = ((t * 160 + i * 90 + seed * 30) % 220); return <ellipse key={`a${i}`} cx={(-12 + i * 26) * lg} cy={-pj + ty} rx={3.5} ry={8} fill="#e8ece4" opacity={0.6 * cl(1 - ty / 220)} />; })}
  </g>);
};

/** sosok arwah perempuan naik dari air (tampak dari jauh/menengah): kepala, bahu dan badan atas berkebaya basah,
 *  rambut panjang basah menempel dan menjuntai ke air. naik 0..1 tinggi tubuh di atas permukaan (0 hanya ubun-ubun),
 *  tegak = wajah terangkat (rambut tersibak ke samping). (x, y) = titik tubuh menembus air, tinggi badan atas ±600 pada s = 1 */
export const ArwahAir: React.FC<{ x: number; y: number; t: number; s?: number; naik?: number; tegak?: number; seed?: number; c?: string; tepi?: string; pucat?: string; lampu?: -1 | 1; tangan?: number }> = ({ x, y, t, s = 1, naik = 1, tegak = 1, seed = 0, c = '#121414', tepi = '#d8e4dc', pucat = '#9aa49c', lampu = -1, tangan = 0 }) => {
  const id = uid('aa'), n = cl(naik), off = mix(640, 0, n), tg = cl(tegak), mr = 4 * sn(t * 0.5 + seed), a = anginT(t, seed) * 0.4;
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><clipPath id={id}><rect x={-1000} y={-2000} width={2000} height={2000} /></clipPath></defs>
    <g clipPath={`url(#${id})`}><g transform={`translate(0 ${off})`}>
      {/* badan atas berkebaya basah menempel */}
      <path d={halus([[-150, 40], [-160, -180], [-130, -330], [-70, -380], [70, -380], [130, -330], [160, -180], [150, 40]])} fill={c} />
      <path d="M -120 -320 Q 0 -280 120 -320 M -40 -360 L 0 -200 L 40 -360" stroke={tepi} strokeOpacity={0.2} strokeWidth={3} fill="none" />
      {/* lengan terangkat (tangan meraih) */}
      {tangan > 0 && [-1, 1].map((d) => <path key={d} d={`M ${d * 130} -320 Q ${d * 220} ${-420 - 120 * tangan} ${d * (190 + 40 * tangan)} ${-560 - 160 * tangan}`} stroke={c} strokeWidth={40} fill="none" strokeLinecap="round" />)}
      {/* leher dan kepala */}
      <path d="M -26 -370 L -22 -420 L 24 -420 L 28 -370 Z" fill={c} />
      <g transform={`translate(0 -470) rotate(${mr})`}>
        <ellipse cx={0} cy={0} rx={56} ry={70} fill={c} />
        {/* wajah pucat tampak di celah rambut saat tegak */}
        {tg > 0.05 && <g opacity={tg}>
          <path d={halus([[-34, -40], [34, -40], [40, 10], [22, 52], [0, 62], [-22, 52], [-40, 10]])} fill={pucat} />
          <ellipse cx={-17} cy={-6} rx={12} ry={9} fill="#0c0e0c" /><ellipse cx={17} cy={-6} rx={12} ry={9} fill="#0c0e0c" />
          <circle cx={-17} cy={-6} r={4} fill="#dfe4dc" /><circle cx={17} cy={-6} r={4} fill="#dfe4dc" />
          <path d="M -12 34 Q 0 38 12 34" stroke="#2a2a34" strokeWidth={4} fill="none" />
          <path d="M -30 -30 Q 0 -36 26 -26" stroke="#3a1010" strokeWidth={4} fill="none" opacity={0.7} />
        </g>}
        {/* rambut basah: belah tengah, gumpalan jatuh di dua sisi wajah sampai ke air */}
        {Array.from({ length: 12 }, (_, i) => { const sisi = i < 6 ? -1 : 1, k = i % 6, x0 = sisi * (8 + k * 8), lb = 16 + 6 * R(i, seed), buka = mix(0.2, 1, tg), xb = sisi * (30 + k * 16 + 60 * buka) + a * 10, pj = 520 + 80 * R(i, seed + 2);
          return <path key={i} d={`M ${x0 - lb / 2} -64 C ${x0 + sisi * 40 * buka} 0 ${xb - lb} 200 ${xb + 4 * sn(t * 0.8 + i)} ${pj} C ${xb + lb} 200 ${x0 + sisi * 40 * buka + lb} 0 ${x0 + lb / 2} -64 Z`} fill={c} />; })}
        {/* tepi cahaya dingin di sisi cahaya */}
        <path d={`M ${lampu * 54} -40 Q ${lampu * 60} 0 ${lampu * 48} 40`} stroke={tepi} strokeWidth={4} opacity={0.6} fill="none" />
      </g>
    </g></g>
    {/* riak dan buih di sekeliling tubuh di garis air */}
    <ellipse cx={0} cy={0} rx={190 + 20 * sn(t * 2)} ry={24} fill="none" stroke="#e8ece4" strokeWidth={3} opacity={0.5} />
    <ellipse cx={0} cy={4} rx={260 + 40 * ((t * 0.8) % 1)} ry={34} fill="none" stroke="#e8ece4" strokeWidth={2} opacity={0.4 * (1 - ((t * 0.8) % 1))} />
  </g>);
};

/** puncak kepala basah yang muncul dari air (close-up): rambut basah licin berkilat, air mengalir turun,
 *  naik 0..1 (0 = hanya ubun-ubun, 1 = sampai alis), garis air di y. (x, y) = titik tengah garis air, lebar kepala ±560 pada s = 1 */
export const KepalaMuncul: React.FC<{ x: number; y: number; t: number; s?: number; naik?: number; seed?: number; tepi?: string; dingin?: string }> = ({ x, y, t, s = 1, naik = 0.5, seed = 0, tepi = '#ffd0a0', dingin = '#c8d8e0' }) => {
  const id = uid('km'), n = cl(naik), off = mix(80, -300, n);
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><clipPath id={id}><rect x={-1200} y={-2000} width={2400} height={2000} /></clipPath></defs>
    <g clipPath={`url(#${id})`}><g transform={`translate(0 ${off})`}>
      {/* tengkorak gelap di balik rambut, dahi pucat terlihat di sela rambut yang terbelah */}
      <ellipse cx={0} cy={-10} rx={250} ry={310} fill="#0a0a0a" />
      <ellipse cx={0} cy={-40} rx={170} ry={170} fill="#8c948a" />
      <ellipse cx={-40} cy={-90} rx={90} ry={60} fill="#c4cabe" opacity={0.5} />
      {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 70} cy={60} rx={56} ry={22} fill="#2e3430" opacity={0.6} />)}
      {/* helai rambut basah dari belahan tengah, menggumpal, sebagian menempel di dahi */}
      {Array.from({ length: 46 }, (_, i) => { const u = i / 45, a = mix(-1, 1, u), tengah = Math.abs(a) < 0.34;
        if (tengah && R(i, seed + 5) < 0.55) return null;
        const x0 = Math.sign(a || 1) * (6 + 10 * R(i, seed)), xb = a * (tengah ? 160 : 290) + 18 * sn(t * 0.8 + i) + 30 * (R(i, seed + 6) - 0.5), y1 = (tengah ? 120 : 200 + 220 * Math.abs(a)) + 80 * R(i, seed + 7);
        return <path key={i} d={`M ${x0} -318 C ${a * 230} ${-300 + 20 * R(i, 2)} ${a * (tengah ? 150 : 300)} -140 ${xb} ${y1}`} stroke={tengah ? '#141210' : '#0a0909'} strokeWidth={(tengah ? 9 : 7) + 6 * R(i, 3)} strokeLinecap="round" fill="none" />; })}
      {/* helai yang mencuat dan berantakan di puncak kepala */}
      {Array.from({ length: 6 }, (_, i) => { const xx = -150 + 60 * i + 20 * R(i, seed + 8); return <path key={`m${i}`} d={`M ${xx} ${-300 + Math.abs(xx) * 0.25} q ${16 * sn(t + i)} -40 ${30 + 10 * R(i, 9)} -50`} stroke="#0a0909" strokeWidth={5} fill="none" strokeLinecap="round" />; })}
      <path d="M -8 -318 L -4 -200" stroke="#5a625a" strokeWidth={4} opacity={0.6} />
      <path d="M -180 -230 C -100 -300 40 -310 120 -270" stroke={dingin} strokeWidth={10} opacity={0.45} fill="none" />
      <path d="M -250 -60 C -270 -140 -230 -210 -190 -240" stroke={tepi} strokeWidth={8} opacity={0.5} fill="none" />
      {/* air mengalir di rambut */}
      {Array.from({ length: 7 }, (_, i) => { const xx = -200 + i * 66, ty = ((t * 120 + i * 47) % 260); return <ellipse key={`a${i}`} cx={xx} cy={-250 + Math.abs(xx) * 0.3 + ty} rx={5} ry={12} fill="#e8eee8" opacity={0.55 * cl(1 - ty / 260)} />; })}
    </g></g>
    {/* cincin riak dan air yang terangkat di sekitar kepala */}
    <path d={`M -360 0 Q -300 -26 -240 -10 Q 0 ${-40 - 10 * sn(t * 3)} 240 -10 Q 300 -26 360 0`} stroke="#e8ece4" strokeWidth={5} fill="none" opacity={0.7} />
    {[0, 1, 2].map((i) => { const u = ((t * 0.6 + i / 3) % 1); return <ellipse key={i} cx={0} cy={6} rx={320 + 420 * u} ry={30 + 40 * u} fill="none" stroke="#e8ece4" strokeWidth={3} opacity={0.55 * (1 - u)} />; })}
  </g>);
};

/** gelembung naik dari dasar (di bawah air atau pecah di permukaan): (x, y0) dasar, y1 permukaan */
export const Gelembung: React.FC<{ x: number; y0: number; y1: number; t: number; n?: number; sebar?: number; s?: number; seed?: number; c?: string; laju?: number }> = ({ x, y0, y1, t, n = 12, sebar = 120, s = 1, seed = 0, c = '#e4ece8', laju = 1 }) => (<g>
  {Array.from({ length: n }, (_, i) => { const per = 1.4 + 1.6 * R(i, seed), u = ((t * laju + per * R(i, seed + 1) * 3) % per) / per, gx = x + (R(i, seed + 2) - 0.5) * sebar + 12 * sn(t * 3 + i), gy = mix(y0, y1, u), r = (4 + 14 * R(i, seed + 3)) * s * (0.6 + 0.6 * u);
    return <g key={i}><circle cx={gx} cy={gy} r={r} fill="none" stroke={c} strokeWidth={1.6 * s} opacity={0.7 * (1 - u * 0.3)} /><circle cx={gx - r * 0.35} cy={gy - r * 0.35} r={r * 0.25} fill={c} opacity={0.6} /></g>; })}
</g>);

/** helai rambut panjang melayang di permukaan air, berpusar pelan (dari atas). (x, y) pusat */
export const RambutMelayang: React.FC<{ x: number; y: number; t: number; s?: number; n?: number; seed?: number; c?: string; kilap?: string; naik?: number; arah?: number }> = ({ x, y, t, s = 1, n = 30, seed = 0, c = '#060606', kilap = '#c8d0d8', naik = 1, arah = 0.25 }) => (<g transform={`translate(${x} ${y}) scale(${s})`} opacity={cl(naik)}>
  {/* helai panjang hanyut searah arus, menyebar seperti kipas, bergelombang pelan */}
  {Array.from({ length: n }, (_, i) => { const u = i / Math.max(1, n - 1), a0 = arah + (u - 0.5) * 1.3 + 0.12 * (R(i, seed) - 0.5) + 0.05 * sn(t * 0.25 + i * 0.7),
      pj = 260 + 300 * R(i, seed + 1), amp = 14 + 16 * R(i, seed + 2), ph = R(i, seed + 3) * 6.28, ox = (R(i, seed + 4) - 0.5) * 70, oy = (R(i, seed + 5) - 0.5) * 24;
    const ca = Math.cos(a0), sa = Math.sin(a0) * 0.55, pts: string[] = [];
    for (let j = 0; j <= 14; j++) { const q = j / 14, d = q * pj, w = amp * q * Math.sin(q * 7 + ph - t * 1.3);
      pts.push(`${(ox + ca * d - sa * w).toFixed(1)} ${(oy + sa * d + ca * w * 0.6).toFixed(1)}`); }
    const d = 'M ' + pts.join(' L ');
    return <g key={i}><path d={d} stroke={c} strokeWidth={1.6 + 2.6 * R(i, seed + 6)} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.75 + 0.25 * R(i, seed + 7)} />{i % 5 === 0 && <path d={d} stroke={kilap} strokeWidth={0.9} fill="none" opacity={0.22} />}</g>; })}
  {/* gumpalan pangkal rambut di bawah permukaan, tidak bulat */}
  <path d="M -70 -6 Q -40 -26 10 -20 Q 60 -16 74 4 Q 40 20 -10 16 Q -56 14 -70 -6 Z" fill={c} opacity={0.85} />
</g>);

/** lampu minyak kaleng dekat kamera (ECU): badan kaleng berpatri, tangkai kawat, semprong kaca kecil berjelaga,
 *  sumbu dengan api berkedip. ayun = derajat ayunan. (x, y) = titik api, s = 1 tinggi badan ±420 px */
export const LampuMinyak: React.FC<{ x: number; y: number; t: number; s?: number; ayun?: number; seed?: number; c?: string; pendar?: number; tangkai?: boolean; padam?: number }> = ({ x, y, t, s = 1, ayun = 0, seed = 0, c = '#120c08', pendar = 1, tangkai = true, padam = 0 }) => {
  const k = kedip(t, seed), id = uid('lm');
  return (<g>
    {pendar > 0 && <Pendar x={x} y={y} r={900 * s * pendar * (1 - padam * 0.8)} c="#ffae5c" t={t} seed={seed} />}
    <g transform={`translate(${x} ${y}) rotate(${ayun}) scale(${s})`}>
      <defs><linearGradient id={id} x1="-120" y1="0" x2="120" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#5a4430" /><stop offset="0.3" stopColor="#c89a60" stopOpacity={0.9 * k} /><stop offset="0.55" stopColor="#3a2a1c" /><stop offset="1" stopColor="#0c0806" /></linearGradient></defs>
      {/* tangkai kawat dari atas */}
      {tangkai && <path d="M -110 120 Q -120 -260 0 -320 Q 120 -260 110 120" stroke={c} strokeWidth={8} fill="none" />}
      {/* semprong kaca: bening, jelaga di atas, sorot tepi */}
      <path d="M -50 90 Q -80 20 -46 -60 Q -40 -130 -30 -160 L 30 -160 Q 40 -130 46 -60 Q 80 20 50 90 Z" fill="#ffe6c0" opacity={0.18} stroke="#ffe8c8" strokeOpacity={0.5} strokeWidth={4} />
      <path d="M -30 -160 L 30 -160 L 34 -120 L -34 -120 Z" fill="#1a1410" opacity={0.6} />
      <path d="M -40 60 Q -62 10 -38 -60" stroke="#fff8e8" strokeWidth={5} opacity={0.5 * k} fill="none" />
      {/* api */}
      {padam < 0.95 && <Api x={0} y={70} h={110 * (1 - padam)} t={t} seed={seed + 3} angin={-ayun * 0.02} />}
      {/* dudukan sumbu dan badan kaleng */}
      <path d="M -70 90 L 70 90 L 76 110 L -76 110 Z" fill={c} />
      <path d="M -120 110 L 120 110 L 130 330 Q 0 350 -130 330 Z" fill={`url(#${id})`} />
      <path d="M -122 150 L 124 150 M -126 260 L 128 260" stroke={c} strokeWidth={6} />
      {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={-100 + i * 40} cy={130} r={4} fill="#1a120c" />)}
      {/* karat dan penyok */}
      <ellipse cx={60} cy={210} rx={26} ry={40} fill="#2a1408" opacity={0.5} />
    </g>
  </g>);
};

/** lampu minyak jatuh rebah di batu: kaca semprong retak, minyak tumpah menyala menjadi lidah api kecil di batu.
 *  jatuh 0..1 animasi jatuh (0 masih di udara di atas, 1 sudah rebah), (x, y) = titik di batu, s = 1 lebar ±300 px */
export const LampuJatuh: React.FC<{ x: number; y: number; t: number; s?: number; jatuh?: number; seed?: number; c?: string; pendar?: number; tumpah?: number }> = ({ x, y, t, s = 1, jatuh = 1, seed = 0, c = '#120c08', pendar = 1, tumpah = 1 }) => {
  const id = uid('lj'), j = cl(jatuh), dy = mix(-520, 0, j * j), rot = mix(0, 82, cl((j - 0.85) / 0.15)), tp = cl(tumpah) * cl((j - 0.9) / 0.1), lebar = 300 * tp;
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    {pendar > 0 && <Pendar x={0} y={-80} r={900 * pendar} c="#ffa24c" t={t} seed={seed} />}
    {/* genangan minyak menyala */}
    {tp > 0 && <g>
      <ellipse cx={120} cy={6} rx={lebar} ry={lebar * 0.12} fill="#2a1406" opacity={0.8} />
      {Array.from({ length: 7 }, (_, i) => { const fx = 120 + (i - 3) * lebar * 0.26 + 10 * R(i, seed); return <Api key={i} x={fx} y={4} h={(30 + 46 * R(i, seed + 3)) * tp * kedip(t, i + seed)} t={t} seed={seed + i * 7} angin={0.2 * sn(t + i)} />; })}
    </g>}
    <g transform={`translate(0 ${dy}) rotate(${rot})`}>
      <defs><linearGradient id={id} x1="-66" y1="0" x2="66" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#4a3626" /><stop offset="0.3" stopColor="#c89a60" stopOpacity={0.85} /><stop offset="0.55" stopColor="#3a2a1c" /><stop offset="1" stopColor="#0c0806" /></linearGradient></defs>
      {/* semprong kaca: utuh saat jatuh, pecah bergerigi setelah menghantam batu */}
      <path d={j > 0.95 ? 'M -28 -118 Q -44 -150 -32 -190 L -20 -176 L -10 -204 L 4 -182 L 16 -210 L 24 -186 L 32 -196 Q 44 -150 28 -118 Z' : 'M -28 -118 Q -46 -160 -26 -230 L 26 -230 Q 46 -160 28 -118 Z'} fill="#ffe6c0" opacity={0.2} stroke="#ffe8c8" strokeOpacity={0.55} strokeWidth={3} />
      <path d="M -20 -130 Q -32 -160 -22 -190" stroke="#fff8e8" strokeWidth={3} opacity={0.5} fill="none" />
      {j > 0.95 && <path d="M -18 -180 L -4 -160 L -12 -140 M -4 -160 L 14 -168" stroke="#fff4e0" strokeWidth={2} fill="none" opacity={0.8} />}
      <Api x={0} y={-130} h={rot > 40 ? 46 : 66} t={t} seed={seed + 1} angin={rot > 40 ? 0.8 : 0} />
      {/* dudukan sumbu dan badan kaleng kuningan */}
      <path d="M -38 -118 L 38 -118 L 42 -106 L -42 -106 Z" fill={c} />
      <path d="M -62 -106 L 62 -106 L 66 6 Q 0 14 -66 6 Z" fill={`url(#${id})`} />
      <path d="M -63 -84 L 64 -84 M -65 -20 L 66 -20" stroke={c} strokeWidth={4} />
      {Array.from({ length: 5 }, (_, i) => <circle key={i} cx={-44 + i * 22} cy={-96} r={2.6} fill="#1a120c" />)}
      <ellipse cx={30} cy={-50} rx={14} ry={22} fill="#2a1408" opacity={0.5} />
      {/* tangkai kawat yang terlepas */}
      <path d="M -60 -40 Q -90 -170 -10 -230" stroke={c} strokeWidth={5} fill="none" />
    </g>
    {/* pecahan kaca berserakan di batu, berkilat */}
    {j > 0.95 && Array.from({ length: 9 }, (_, i) => { const px = -150 + 300 * R(i, seed + 9), ln = 10 + 16 * R(i, seed + 10), a = 360 * R(i, seed + 11);
      return <path key={`p${i}`} d={`M 0 0 l ${ln} ${-ln * 0.3} l ${-ln * 0.4} ${ln * 0.5} Z`} transform={`translate(${px} ${-6 - 10 * R(i, seed + 12)}) rotate(${a})`} fill="#fff0d0" opacity={0.35 + 0.5 * kedip(t, i + seed)} />; })}
  </g>);
};

/** jasad terbungkus kain (kafan/jarik lusuh) melayang tegak atau miring di dasar kedung, terikat tali, rambut melayang
 *  keluar dari ujung kepala. (x, y) = kaki, tinggi ±900 pada s = 1, miring derajat */
export const JasadBalut: React.FC<{ x: number; y: number; t: number; s?: number; miring?: number; seed?: number; c?: string; tepi?: string; ikat?: number }> = ({ x, y, t, s = 1, miring = 0, seed = 0, c = '#3a3a34', tepi = '#a8b8b0', ikat = 4 }) => {
  const ay = 10 * sn(t * 0.5 + seed), ar = 2 * sn(t * 0.4 + seed);
  return (<g transform={`translate(${x} ${y + ay}) rotate(${miring + ar}) scale(${s})`}>
    {/* rambut melayang ke atas dari kepala */}
    {Array.from({ length: 16 }, (_, i) => { const x0 = -40 + i * 5, sw = 30 * sn(t * 0.6 + i * 0.5 + seed); return <path key={i} d={`M ${x0} -880 C ${x0 - 20 + sw * 0.3} -980 ${x0 + sw} -1060 ${x0 + sw * 1.5 + 20 * R(i, seed)} ${-1140 - 80 * R(i, seed + 1)}`} stroke="#080808" strokeWidth={4} fill="none" />; })}
    <path d={halus([[-70, 0], [-110, -300], [-120, -620], [-90, -820], [-40, -900], [40, -900], [90, -820], [120, -620], [110, -300], [70, 0]])} fill={c} />
    {/* lipatan kain dan tali pengikat */}
    {Array.from({ length: 6 }, (_, i) => <path key={`l${i}`} d={`M ${-90 + i * 34} -60 q ${10 * sn(i)} -400 ${-6} -780`} stroke="#000" strokeOpacity={0.3} strokeWidth={5} fill="none" />)}
    {Array.from({ length: ikat }, (_, i) => { const yy = -150 - i * (680 / Math.max(1, ikat - 1)); return <path key={`t${i}`} d={`M -116 ${yy} Q 0 ${yy + 24} 116 ${yy}`} stroke="#1a1814" strokeWidth={9} fill="none" />; })}
    <path d={halus([[-70, 0], [-110, -300], [-120, -620], [-90, -820], [-40, -900]], false)} stroke={tepi} strokeOpacity={0.35} strokeWidth={4} fill="none" />
    {/* ujung tali melayang */}
    <path d={`M 110 -300 q 60 ${-20 + 20 * sn(t * 0.7 + seed)} 100 ${-60}`} stroke="#1a1814" strokeWidth={5} fill="none" />
  </g>);
};

/** lumpur basah tepi kedung dekat kamera: permukaan berkilat, kerikil, daun busuk, gelembung lumpur pecah pelan.
 *  y = permukaan; lx = arah cahaya (kilap) */
export const Lumpur: React.FC<{ t: number; y: number; lx?: number; seed?: number; c?: string; kilap?: string; gelembung?: number; retak?: number; retakX?: number }> = ({ t, y, lx = 540, seed = 0, c = '#1e1612', kilap = '#f0d8b8', gelembung = 0.5, retak = 0, retakX = 540 }) => {
  const id = uid('lp');
  return (<g>
    <defs><linearGradient id={id} x1="0" y1={y} x2="0" y2={H} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#4a3a30" /><stop offset="0.25" stopColor={c} /><stop offset="1" stopColor="#060404" /></linearGradient></defs>
    <path d={halus([[-200, y + 30], ...Array.from({ length: 8 }, (_, i) => [i * 180 - 100, y - 30 * R(i, seed)] as Pt), [W + 200, y + 30], [W + 200, H + 200], [-200, H + 200]])} fill={`url(#${id})`} />
    {/* kilap genangan */}
    {Array.from({ length: 14 }, (_, i) => { const gx = 60 + (W - 120) * R(i, seed + 3), gy = y + 40 + (H - y) * 0.6 * R(i, seed + 4) ** 1.5, rx = 40 + 120 * R(i, seed + 5); return <ellipse key={i} cx={gx} cy={gy} rx={rx} ry={rx * 0.09} fill={kilap} opacity={0.03 + 0.08 * cl(1 - Math.abs(gx - lx) / 700)} />; })}
    {Array.from({ length: 30 }, (_, i) => { const gx = W * R(i, seed + 7), gy = y + 20 + (H - y) * R(i, seed + 8); return <ellipse key={`k${i}`} cx={gx} cy={gy} rx={6 + 14 * R(i, seed + 9)} ry={4 + 8 * R(i, seed + 10)} fill="#0c0806" />; })}
    {Array.from({ length: 8 }, (_, i) => { const gx = W * R(i, seed + 11), gy = y + 60 + (H - y) * 0.5 * R(i, seed + 12); return <path key={`d${i}`} d={`M ${gx} ${gy} q 20 -12 46 -2 q -20 10 -46 2 Z`} fill="#2a1a0c" />; })}
    {/* gelembung lumpur */}
    {gelembung > 0 && Array.from({ length: 5 }, (_, i) => { const per = 1.6 + R(i, seed + 13), u = ((t + per * R(i, seed + 14) * 3) % per) / per, gx = 100 + (W - 200) * R(i, seed + 15), gy = y + 80 + 300 * R(i, seed + 16), r = 10 + 20 * R(i, 17);
      return <g key={`g${i}`} opacity={gelembung}><ellipse cx={gx} cy={gy - r * 0.4 * Math.sin(u * Math.PI)} rx={r * (0.6 + u)} ry={r * 0.5 * Math.sin(u * Math.PI) + 1} fill="#2a2018" stroke={kilap} strokeOpacity={0.4} strokeWidth={2} /></g>; })}
    {/* retak lumpur terangkat (tangan akan keluar) */}
    {retak > 0 && (() => { const cy = y + 200, cab: React.ReactElement[] = [];
      for (let i = 0; i < 6; i++) { let a = i * 1.05 + 0.4 * R(i, seed + 21), px = retakX, py = cy; const pts = [`${px} ${py}`], n = 5 + Math.floor(3 * R(i, seed + 22)), seg = (34 + 30 * R(i, seed + 20)) * cl(retak * 1.3);
        for (let j = 0; j < n; j++) { a += (R(i * 9 + j, seed + 23) - 0.5) * 0.9; px += Math.cos(a) * seg; py += Math.sin(a) * seg * 0.38; pts.push(`${px.toFixed(1)} ${py.toFixed(1)}`);
          if (j === 2 && R(i, seed + 24) > 0.35) { const b2 = a + (R(i, seed + 25) > 0.5 ? 0.9 : -0.9); cab.push(<path key={`b${i}`} d={`M ${px.toFixed(1)} ${py.toFixed(1)} l ${(Math.cos(b2) * seg * 0.9).toFixed(1)} ${(Math.sin(b2) * seg * 0.34).toFixed(1)} l ${(Math.cos(b2 + 0.4) * seg * 0.6).toFixed(1)} ${(Math.sin(b2 + 0.4) * seg * 0.22).toFixed(1)}`} stroke="#050302" strokeWidth={2.5} fill="none" strokeLinejoin="round" />); } }
        const d = 'M ' + pts.join(' L ');
        cab.push(<g key={`r${i}`}><path d={d} stroke="#050302" strokeWidth={4 + 3 * retak} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={d} transform="translate(0 -3)" stroke={kilap} strokeWidth={1.2} fill="none" opacity={0.25} /></g>); }
      return <g opacity={cl(retak * 2)}>
        {/* bongkah lumpur terangkat di tengah */}
        <path d={`M ${retakX - 80 * retak} ${cy + 6} Q ${retakX - 50 * retak} ${cy - 30 * retak} ${retakX + 6} ${cy - 24 * retak} Q ${retakX + 60 * retak} ${cy - 20 * retak} ${retakX + 84 * retak} ${cy + 8} Q ${retakX} ${cy + 26 * retak} ${retakX - 80 * retak} ${cy + 6} Z`} fill="#2a1e16" />
        {cab}
        <path d={`M ${retakX - 40 * retak} ${cy} L ${retakX - 10} ${cy - 6} L ${retakX + 30 * retak} ${cy + 2} L ${retakX} ${cy + 10 * retak} Z`} fill="#050302" />
      </g>; })()}
  </g>);
};

/** kaki telanjang Udin di lumpur (close-up dari samping/depan): dua kaki dengan jari, mata kaki, betis bawah dan celana
 *  basah, sedikit terbenam. (x, y) = tengah di permukaan lumpur, s = 1 lebar ±700 px. tepi = warna tepi cahaya */
export const KakiLumpur: React.FC<{ x: number; y: number; t: number; s?: number; c?: string; tepi?: string; tarik?: number }> = ({ x, y, t, s = 1, c = '#141010', tepi = '#f0d8b8', tarik = 0 }) => (<g transform={`translate(${x} ${y + 30 * tarik}) scale(${s})`}>
  {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 170} 0) scale(${d === 1 ? 1 : -1} 1) rotate(${-3 + 0.6 * sn(t * 0.4 + d)})`}>
    {/* betis dan celana basah */}
    <path d="M -70 -1700 C -96 -1150 -118 -820 -92 -470 C -80 -280 -62 -140 -50 -60 L 60 -60 C 64 -160 76 -300 98 -470 C 124 -760 100 -1150 80 -1700 Z" fill={c} />
    <path d="M -104 -1700 L -108 -480 Q 0 -440 112 -480 L 108 -1700 Z" fill="#0c0a0a" /><path d="M -108 -500 Q 0 -470 112 -500" stroke="#3a3028" strokeWidth={6} fill="none" opacity={0.6} />
    {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M ${-80 + i * 50} -470 q ${6 * sn(t * 2 + i)} 40 ${-4} ${70}`} stroke="#0c0a0a" strokeWidth={8} fill="none" />)}
    {/* telapak dengan jari terbenam lumpur */}
    <path d="M -60 -70 Q -80 -10 -40 10 L 170 10 Q 200 -10 160 -40 Q 60 -70 50 -80 Z" fill={c} />
    {[0, 1, 2, 3, 4].map((i) => <ellipse key={`j${i}`} cx={120 + i * 14} cy={-2 + i * 2} rx={18 - i * 2} ry={12} fill={c} />)}
    <path d="M -66 -380 C -70 -200 -60 -120 -50 -60 Q -80 -10 -40 10" stroke={tepi} strokeWidth={5} opacity={0.5} fill="none" />
    <ellipse cx={-10} cy={-110} rx={22} ry={16} fill={tepi} opacity={0.15} />
  </g>)}
  {/* lumpur menutup tepi telapak */}
  <path d="M -380 30 Q -200 -10 0 20 Q 200 -10 400 30 L 400 80 L -380 80 Z" fill="#1e1612" />
</g>);

/** halaman kertas surat di meja dengan tulisan tangan miring (kenangan ibu menulis laporan) */
export const Surat: React.FC<{ x: number; y: number; s?: number; t: number; baris?: number; rot?: number }> = ({ x, y, s = 1, t, baris = 1, rot = -6 }) => (<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
  <path d="M -200 -260 L 200 -250 L 196 260 L -204 250 Z" fill="#e8d8b8" />
  <path d="M -200 -260 L 200 -250 L 196 260 L -204 250 Z" fill="none" stroke="#6a5038" strokeWidth={3} />
  {Array.from({ length: 12 }, (_, i) => { const y0 = -210 + i * 36, sel = cl(baris * 12 - i), lb = 330 * sel; return lb > 1 ? <path key={i} d={`M -170 ${y0} ${Array.from({ length: Math.max(2, Math.round(lb / 14)) }, (_, j) => `q 4 ${-8 - 4 * R(i * 40 + j, 3)} 8 0 t 6 0`).join(' ')}`} stroke="#2a1a10" strokeWidth={2} fill="none" /> : null; })}
</g>);

/** tangan pucat menggenggam pergelangan kaki dari dalam lumpur. Pakai dua kali: lapis "belakang" (lengan dan telapak,
 *  digambar sebelum kaki) lalu lapis "depan" (jari melingkar di depan kaki). (x, y) = tengah pergelangan, lebar kaki ±110 px pada s = 1.
 *  k = 0..1 jari merayap melingkari kaki */
export const GenggamKaki: React.FC<{ x: number; y: number; t: number; s?: number; k?: number; lapis: 'belakang' | 'depan'; tepi?: string }> = ({ x, y, t, s = 1, k = 1, lapis, tepi = '#f0d8b8' }) => {
  const g = 1.5 * sn(t * 9), id = uid('gk');
  if (lapis === 'belakang') return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><linearGradient id={id} x1="40" y1="0" x2="120" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#7c8a82" /><stop offset="0.5" stopColor="#b8c4bc" /><stop offset="1" stopColor="#5a665e" /></linearGradient></defs>
    {/* lengan kurus keluar dari lumpur di belakang kaki, urat dan tulang menonjol */}
    <path d={`M 70 160 C 66 110 58 60 46 18 L 92 6 C 104 50 112 110 118 160 Z`} fill={`url(#${id})`} />
    <path d="M 84 150 C 80 110 74 70 66 30" stroke="#4a5650" strokeWidth={2} fill="none" opacity={0.6} />
    <path d="M 100 150 C 98 120 94 90 88 50" stroke="#e4ece6" strokeWidth={1.5} fill="none" opacity={0.4} />
    {/* telapak di balik pergelangan */}
    <path d="M 40 22 C 30 -10 50 -34 70 -30 C 92 -26 100 -4 94 12 Z" fill="#a4b0a8" />
    <path d="M 60 170 Q 90 150 130 172" stroke="#1e1612" strokeWidth={14} fill="none" />
  </g>);
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* empat jari bertulang melingkar di depan pergelangan, kuku gelap, ruas menonjol */}
    {[0, 1, 2, 3].map((i) => {
      const y0 = -26 + i * 15, l = (0.35 + 0.65 * cl(k * 1.3 - i * 0.1)) * (128 - Math.abs(i - 1.2) * 10), x1 = 56 - l, y1 = y0 + 6 + i * 1.5 + g * (i % 2 ? 1 : -1);
      const d = `M 58 ${y0} Q ${56 - l * 0.5} ${y0 - 8} ${x1} ${y1}`;
      return <g key={i}>
        <path d={d} stroke="#1a2420" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.5} transform="translate(1 3)" />
        <path d={d} stroke="#b4c0b8" strokeWidth={10.5 - i * 0.6} fill="none" strokeLinecap="round" />
        <path d={d} stroke="#eef4ee" strokeWidth={2} fill="none" opacity={0.45} transform="translate(0 -3)" />
        <circle cx={56 - l * 0.45} cy={y0 - 5} r={3} fill="#7a8a80" />
        <ellipse cx={x1 + 1} cy={y1} rx={4.5} ry={3.6} fill="#2a2420" />
      </g>; })}
    <path d={`M 58 -34 Q 66 -8 58 30`} stroke={tepi} strokeWidth={2} fill="none" opacity={0.3} />
  </g>);
};
