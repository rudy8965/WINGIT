import React from 'react';
import { AbsoluteFill, staticFile } from 'remotion';
import { Pendar } from '../visual/cahaya';
import { SU_LUAR, Langit, AirKedung, Kabut, Bambu, PohonTua, ApiObor, Tetes, halus } from './alam';
import { RumahLuar } from './rumah';
import { R } from '../visual/alat';

type Pt = [number, number];
import { Orang, POSE_OBOR, titikObor } from './tokoh';
import { WajahBasah } from './wajah';

// Sampul "Kedung: Mayat yang Selalu Kembali": ilustrasi sendiri (bukan potongan adegan). Judul Special Elite,
// tokoh bergaris tepi putih tipis bercahaya. Wajah besar perempuan basah muncul dari kedung malam dengan mata berkilat;
// Jaka kecil berobor di tepi kiri; bawah gelap dengan lencana, judul dua baris, garis pemisah dan tagline miring.

/** Area aman Shorts 1080x1920 dari engine/safe-area (margin 8% atas, 22% bawah, 6% kiri, 16% kanan). */
export const AMAN_SAMPUL = { x: 65, y: 154, w: 842, h: 1344 };
/** teks dipusatkan di tengah layar; lebarnya dijaga supaya tetap di dalam area aman (kanan 907) */
const TENGAH_LAYAR = 540;
/** Teks sampul (Special Elite), semua di dalam area aman. Lebar diukur dari metrik font Special Elite asli:
 *  lencana KEDUNG 241, MAYAT YANG 490, SELALU KEMBALI 707, tagline 575 (px). */
export const TEKS_SAMPUL = {
  lencana: { isi: 'KEDUNG', y: 1118, fs: 46, ls: 14, kotak: { y: 1070, w: 304, h: 66 } },
  judul: [{ isi: 'MAYAT YANG', y: 1236 }, { isi: 'SELALU KEMBALI', y: 1332 }],
  judulFs: 78, judulLs: 6, garisY: 1392,
  tagline: { isi: 'Wajahnya selalu sama.', y: 1468, fs: 46, ls: 3 },
};

/** garis tepi putih tipis yang berpendar, mengikuti bentuk apa pun di dalamnya */
const TepiPutih: React.FC<{ id: string; tebal?: number; pendar?: number; children: React.ReactNode }> = ({ id, tebal = 2.2, pendar = 6, children }) => (<g>
  <defs>
    <filter id={id} x="-15%" y="-15%" width="130%" height="130%" colorInterpolationFilters="sRGB">
      <feMorphology in="SourceAlpha" operator="dilate" radius={tebal} result="lebar" />
      <feComposite in="lebar" in2="SourceAlpha" operator="out" result="cincin" />
      <feFlood floodColor="#fffaf0" />
      <feComposite in2="cincin" operator="in" result="garis" />
      <feGaussianBlur in="garis" stdDeviation={pendar} result="pendar" />
      <feMerge><feMergeNode in="pendar" /><feMergeNode in="pendar" /><feMergeNode in="garis" /><feMergeNode in="SourceGraphic" /></feMerge>
    </filter>
  </defs>
  <g filter={`url(#${id})`}>{children}</g>
</g>);

/** helaian rambut basah yang menjuntai dari sisi kepala (dalam koordinat gambar) */
const HelaiBasah: React.FC<{ cx: number; cy: number; s: number; t: number; seed?: number }> = ({ cx, cy, s, t, seed = 0 }) => {
  // titik pada sisi rambut belakang WajahBasah (kiri dan kanan), dari pelipis sampai ke air
  const sisi = (kanan: boolean, u: number): Pt => kanan
    ? [cx + (390 + 30 * Math.sin(u * Math.PI) - 60 * Math.max(0, u - 0.6)) * s, cy + (-210 + 1190 * u) * s]
    : [cx + (-400 - 20 * Math.sin(u * Math.PI) + 40 * Math.max(0, u - 0.6)) * s, cy + (-80 + 1060 * u) * s];
  return (<g fill="none" stroke="#090403" strokeLinecap="round">
    {Array.from({ length: 56 }, (_, i) => {
      const kanan = i % 2 === 0, u = 0.06 + 0.78 * R(i, seed + 1), [x0, y0] = sisi(kanan, u), arah = kanan ? 1 : -1;
      const pj = (110 + 200 * R(i, seed + 2)) * s * 1.4, keluar = (18 + 46 * R(i, seed + 3)) * arah, ay = 4 * Math.sin(t * 1.1 + i), ombak = 10 * (R(i, seed + 5) - 0.5);
      return <path key={i} d={`M ${x0 - 14 * arah} ${y0} c ${keluar * 0.9} ${pj * 0.2} ${keluar * 1.1 + ombak} ${pj * 0.55} ${keluar * 0.7 + ay} ${pj}`} strokeWidth={1.4 + 3.6 * R(i, seed + 4)} />;
    })}
  </g>);
};

export const SampulKedungIsi: React.FC<{ font?: string }> = ({ font = 'SE' }) => {
  // Konsep: satu tokoh besar (wajah perempuan basah yang selalu sama) muncul dari kedung malam,
  // dunia berlapis di belakang (bulan, bukit, kampung berlampu, bambu, pohon tua), gelap memudar ke bawah,
  // lalu blok teks: lencana, judul dua baris, garis, tagline miring. Butiran film dan vinyet di atas semuanya.
  const t = 3.1, air = 1010, wx = 540, wy = 600, ws = 0.72;
  const T = TEKS_SAMPUL, cx = TENGAH_LAYAR;
  const [jx, jy, js] = [118, air + 8, 0.2], [ox, oy] = titikObor(jx, jy, js, 1);
  const mata: Pt[] = [[-150, -58], [116, -50]];
  const bulan: [number, number, number] = [835, 235, 40];
  return (<g>
    <Langit su={SU_LUAR} lx={ox} ly={oy - 200} r={1300} t={t} awan={0.5} seed={7} matahari={bulan} redup={0.35} />
    <rect width={1080} height={air} fill="#0a0403" opacity={0.42} />
    {/* bukit jauh berlapis */}
    <path d={halus([[-40, air], [-40, 905], [140, 870], [330, 900], [520, 880], [700, 860], [880, 885], [1120, 870], [1120, air]])} fill="#2a130c" opacity={0.75} />
    <path d={halus([[-40, air], [-40, 950], [200, 930], [420, 948], [640, 930], [860, 945], [1120, 925], [1120, air]])} fill="#1a0b07" opacity={0.9} />
    {/* kampung di seberang: satu jendela menyala */}
    <RumahLuar x={905} y={air - 2} s={0.11} t={t} c="#120806" terang={0.55} />
    <rect x={900} y={air - 40} width={10} height={14} fill="#ffc070" opacity={0.85} />
    {/* tepi kedung: dua rumpun bambu kiri, pohon tua kanan, kabut di permukaan */}
    <Bambu t={t} x={215} y={air + 4} s={0.25} c="#1c0c08" seed={8} n={5} />
    <Bambu t={t} x={60} y={air + 6} s={0.36} c="#120806" seed={5} n={7} />
    <PohonTua t={t} x={1060} y={air + 10} s={0.3} c="#0f0705" seed={9} sisi={-1} akar={5} />
    <Kabut t={t} y={air - 70} op={0.5} c="#b8a898" seed={4} />
    <AirKedung t={t} y0={air} y1={1920} lx={ox} terang={0.5} pusar={[wx, air + 40]} warna={['#a8704a', '#2e1e1a', '#070505']} seed={5} daun={3} />
    {/* pantulan bulan di air */}
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={bulan[0] - (34 - i * 3) + 6 * Math.sin(i * 2.1)} y={air + 14 + i * 13} width={68 - i * 6} height={3} rx={1.5} fill="#ffe2b0" opacity={0.42 - i * 0.05} />)}
    {/* Jaka kecil berobor di tepi kiri: cahaya hangat */}
    <Pendar x={ox} y={oy} r={420} c="#ffb064" op={0.6} />
    <TepiPutih id="skd2-j" tebal={1.4} pendar={3}>
      <Orang x={jx} y={jy} s={js} t={t} jenis="jaka" bawa="obor" pose={POSE_OBOR} pendar={0} seed={1} />
    </TepiPutih>
    <ApiObor x={ox} y={oy} t={t} s={0.3} pendar={0.6} />
    <defs>
      <clipPath id="skd2-air"><rect x={0} y={0} width={1080} height={air + 36} /></clipPath>
      <linearGradient id="skd2-redup" x1="0" y1="0" x2="0" y2="1"><stop offset="0.55" stopColor="#050302" stopOpacity="0" /><stop offset="1" stopColor="#050302" stopOpacity="0.75" /></linearGradient>
      <filter id="skd2-bl" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation={5} /></filter>
      <clipPath id="skd2-bwh"><rect x={0} y={air + 20} width={1080} height={1920} /></clipPath>
    </defs>
    {/* bayangan wajah di air, samar dan beriak (terlihat di bawah blok teks) */}
    <g clipPath="url(#skd2-bwh)" opacity={0.45} filter="url(#skd2-bl)">
      <g transform={`translate(0 ${2 * air + 20}) scale(1 -1)`}>
        <WajahBasah x={wx} y={wy} s={ws} t={t} seed={11} lampu={-1} senyum={0.6} pucat={0.95} kusut={0.6} seram={0.45} kedipan={false} lirik={0.1} terang={0.5} />
      </g>
    </g>
    {/* wajah besar yang muncul dari air, helai rambut basah menjuntai, bahu tenggelam di permukaan */}
    <g clipPath="url(#skd2-air)">
      <TepiPutih id="skd2-w" tebal={1.8} pendar={5}>
        <WajahBasah x={wx} y={wy} s={ws} t={t} seed={11} lampu={-1} senyum={0.6} pucat={0.95} kusut={0.6} seram={0.45} kedipan={false} lirik={0.1} terang={0.75} />
        <HelaiBasah cx={wx} cy={wy} s={ws} t={t} seed={3} />
      </TepiPutih>
      <g transform={`translate(${wx} ${wy}) scale(${ws})`} fill="none" strokeLinecap="round">
        {/* kilau basah: hangat dari obor di sisi kiri, pucat dari bulan di puncak dan sisi kanan */}
        {[0, 1, 2, 3, 4].map((i) => <path key={`k${i}`} d={`M ${-300 - i * 14} ${-300 + i * 40} C ${-372 - i * 6} ${-60 + i * 30} ${-380 - i * 4} ${360 + i * 50} ${-330 - i * 6} ${880}`} stroke="#ffbf80" strokeWidth={4 - i * 0.5} opacity={0.2 - i * 0.03} />)}
        {[0, 1, 2, 3].map((i) => <path key={`p${i}`} d={`M ${-180 + i * 60} ${-470 + i * 6} C ${-40 + i * 50} ${-510 + i * 8} ${180 + i * 20} ${-470 + i * 10} ${300 + i * 10} ${-330 + i * 20}`} stroke="#f2e0c4" strokeWidth={3.5 - i * 0.6} opacity={0.22 - i * 0.04} />)}
        {[0, 1, 2].map((i) => <path key={`r${i}`} d={`M ${340 + i * 12} ${-200 + i * 40} C ${392 + i * 6} ${40 + i * 30} ${400 + i * 4} ${420 + i * 40} ${350 + i * 6} ${880}`} stroke="#e6d6c0" strokeWidth={3 - i * 0.6} opacity={0.14 - i * 0.03} />)}
      </g>
      <rect x={0} y={wy - 400 * ws} width={1080} height={air + 36 - (wy - 400 * ws)} fill="url(#skd2-redup)" />
      <rect x={0} y={0} width={1080} height={air + 36} fill="#3a0a06" opacity={0.18} style={{ mixBlendMode: 'multiply' }} />
    </g>
    {/* cahaya obor menyentuh sisi kiri rambut */}
    <Pendar x={wx - 330 * ws} y={wy + 120 * ws} r={260} c="#ff9a50" op={0.22} />
    {/* lingkar riak di sekitar leher dan tetes dari ujung rambut */}
    {[0, 1, 2].map((i) => <ellipse key={i} cx={wx} cy={air + 40 + i * 6} rx={330 + i * 120} ry={16 + i * 7} fill="none" stroke="#ffd8a8" strokeWidth={2 - i * 0.5} opacity={0.32 - i * 0.08} />)}
    <Tetes x={wx - 270} y={air - 10} t={t} h={46} n={3} s={0.9} seed={4} sebar={30} c="#e8d8c0" />
    <Tetes x={wx + 262} y={air - 14} t={t + 0.7} h={50} n={3} s={0.9} seed={6} sebar={30} c="#e8d8c0" />
    {/* mata berkilat menatap penonton */}
    {mata.map(([mx, my], i) => <g key={i}><Pendar x={wx + mx * ws} y={wy + my * ws} r={64} c="#fff2d8" op={0.95} />
      <circle cx={wx + mx * ws} cy={wy + my * ws} r={4.5} fill="#fff8ea" /></g>)}
    {/* gelap memudar ke bawah untuk blok teks */}
    <defs>
      <linearGradient id="skd2-g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#050302" stopOpacity="0.85" /><stop offset="0.1" stopColor="#050302" stopOpacity="0" />
        <stop offset="0.5" stopColor="#050302" stopOpacity="0" /><stop offset="0.6" stopColor="#050302" stopOpacity="0.93" /><stop offset="0.78" stopColor="#050302" stopOpacity="0.93" /><stop offset="0.86" stopColor="#050302" stopOpacity="0.72" /><stop offset="1" stopColor="#050302" stopOpacity="0.6" />
      </linearGradient>
      <radialGradient id="skd2-vin" cx="0.5" cy="0.4" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.7" /></radialGradient>
      <filter id="skd2-grain" x="0" y="0" width="1080" height="1920" filterUnits="userSpaceOnUse">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={21} />
        <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 0.92  0 0 0 0 0.8  0 0 0 1.6 -0.55" />
      </filter>
      <linearGradient id="skd2-jd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FBF0D8" /><stop offset="1" stopColor="#CFAE7E" /></linearGradient>
      <linearGradient id="skd2-lc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8e1d14" /><stop offset="1" stopColor="#56100b" /></linearGradient>
      <linearGradient id="skd2-gs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#b88a58" stopOpacity="0" /><stop offset="1" stopColor="#b88a58" stopOpacity="1" /></linearGradient>
      <filter id="skd2-pj" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation={10} /></filter>
    </defs>
    <rect width={1080} height={1920} fill="url(#skd2-g)" />
    <rect width={1080} height={1920} fill="url(#skd2-vin)" />
    <rect width={1080} height={1920} filter="url(#skd2-grain)" opacity={0.07} />
    {/* lencana berbingkai ganda */}
    <rect x={cx - T.lencana.kotak.w / 2} y={T.lencana.kotak.y} width={T.lencana.kotak.w} height={T.lencana.kotak.h} rx={4} fill="url(#skd2-lc)" stroke="#d9a860" strokeWidth={2.5} />
    <rect x={cx - T.lencana.kotak.w / 2 + 6} y={T.lencana.kotak.y + 6} width={T.lencana.kotak.w - 12} height={T.lencana.kotak.h - 12} rx={2} fill="none" stroke="#d9a860" strokeOpacity={0.45} strokeWidth={1.2} />
    <text x={cx + T.lencana.ls / 2} y={T.lencana.y} textAnchor="middle" fontFamily={font} fontSize={T.lencana.fs} letterSpacing={T.lencana.ls} fill="#F6E8C8">{T.lencana.isi}</text>
    {/* judul dua baris: pendar hangat, bayangan, isi bergradasi bertepi gelap */}
    {T.judul.map((j) => <g key={j.isi}>
      <text x={cx + T.judulLs / 2} y={j.y} textAnchor="middle" fontFamily={font} fontSize={T.judulFs} letterSpacing={T.judulLs} fill="#ffb870" opacity={0.28} filter="url(#skd2-pj)">{j.isi}</text>
      <text x={cx + T.judulLs / 2 + 4} y={j.y + 6} textAnchor="middle" fontFamily={font} fontSize={T.judulFs} letterSpacing={T.judulLs} fill="#000" opacity={0.75}>{j.isi}</text>
      <text x={cx + T.judulLs / 2} y={j.y} textAnchor="middle" fontFamily={font} fontSize={T.judulFs} letterSpacing={T.judulLs} fill="url(#skd2-jd)" stroke="#1a0a06" strokeWidth={2} paintOrder="stroke">{j.isi}</text>
    </g>)}
    {/* garis pemisah memudar dengan belah ketupat merah */}
    <rect x={cx - 230} y={T.garisY - 1} width={190} height={2} fill="url(#skd2-gs)" />
    <rect x={cx + 40} y={T.garisY - 1} width={190} height={2} fill="url(#skd2-gs)" transform={`rotate(180 ${cx + 135} ${T.garisY})`} />
    <rect x={cx - 11} y={T.garisY - 11} width={22} height={22} fill="#c0281e" stroke="#e8b070" strokeWidth={1.2} transform={`rotate(45 ${cx} ${T.garisY})`} />
    {/* tagline miring */}
    <text x={cx + T.tagline.ls / 2} y={T.tagline.y} textAnchor="middle" fontFamily={font} fontSize={T.tagline.fs} letterSpacing={T.tagline.ls} fill="#DCC6A0" stroke="#0a0503" strokeWidth={1.5} paintOrder="stroke"
      transform={`translate(${Math.tan((10 * Math.PI) / 180) * T.tagline.y} 0) skewX(-10)`}>{T.tagline.isi}</text>
  </g>);
};

export const SampulKedung: React.FC = () => (<AbsoluteFill style={{ background: '#050302' }}>
  <style>{`@font-face{font-family:'SE';src:url(${staticFile('fonts/special-elite.woff2')});}`}</style>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920"><SampulKedungIsi /></svg>
</AbsoluteFill>);
