import React from 'react';
import { AbsoluteFill, staticFile } from 'remotion';
import { Pendar, Halo } from '../visual/cahaya';
import { SU_LUAR, Langit, AirLubuk, Kabut, Bambu, Beringin, Riak, Tetes, halus } from './alam3';
import { Orang3 } from './tokoh3';
import { WajahArwah3 } from './wajah3';
import { TanganPucat } from './aset3';

// Sampul "Kedung part 3: Rahasia yang Dikubur di Dasar Kedung": ilustrasi sendiri (bukan potongan adegan).
// Wajah arwah besar naik dari kedung malam, Udin kecil di tepi lumpur kiri dengan lampu minyak ayahnya (satu-satunya
// cahaya hangat), tangan kecil pucat mencuat dari air di dekat kakinya. Tokoh bergaris tepi putih tipis bercahaya.
// Teks Special Elite rata tengah di x 540, semuanya di dalam area aman Shorts.

/** Area aman Shorts 1080x1920 (margin 8% atas, 22% bawah, 6% kiri, 16% kanan) */
export const AMAN_SAMPUL3 = { x: 65, y: 154, w: 842, h: 1344 };
const TENGAH = 540;
export const TEKS_SAMPUL3 = {
  lencana: { isi: 'KEDUNG 3', y: 1118, fs: 44, ls: 12, kotak: { y: 1072, w: 344, h: 64 } },
  judul: [{ isi: 'RAHASIA DI', y: 1236 }, { isi: 'DASAR KEDUNG', y: 1330 }],
  judulFs: 76, judulLs: 5, garisY: 1390,
  tagline: { isi: 'Suara itu dari bawah kakinya.', y: 1462, fs: 38, ls: 2 },
};

/** garis tepi putih tipis yang berpendar, mengikuti bentuk apa pun di dalamnya */
const TepiTerang: React.FC<{ id: string; tebal?: number; pendar?: number; children: React.ReactNode }> = ({ id, tebal = 2, pendar = 5, children }) => (<g>
  <defs>
    <filter id={id} x="-15%" y="-15%" width="130%" height="130%" colorInterpolationFilters="sRGB">
      <feMorphology in="SourceAlpha" operator="dilate" radius={tebal} result="lebar" />
      <feComposite in="lebar" in2="SourceAlpha" operator="out" result="cincin" />
      <feFlood floodColor="#fbfaf2" />
      <feComposite in2="cincin" operator="in" result="garis" />
      <feGaussianBlur in="garis" stdDeviation={pendar} result="pendar" />
      <feMerge><feMergeNode in="pendar" /><feMergeNode in="pendar" /><feMergeNode in="garis" /><feMergeNode in="SourceGraphic" /></feMerge>
    </filter>
  </defs>
  <g filter={`url(#${id})`}>{children}</g>
</g>);

export const SampulKedung3Isi: React.FC<{ font?: string }> = ({ font = 'SE' }) => {
  const t = 4.2, air = 1000, T = TEKS_SAMPUL3, cx = TENGAH;
  const [wx, wy, ws] = [575, 640, 0.7];
  const [ux, uy, us] = [205, 1052, 0.34];
  const lampu: [number, number] = [ux + 70, uy - 400 * us];
  return (<g>
    <Langit su={SU_LUAR} lx={lampu[0]} ly={lampu[1] - 300} r={1300} t={t} bulan={[850, 250, 34]} awan={0.5} seed={12} bintang={0.4} />
    <rect width={1080} height={air} fill="#0a0608" opacity={0.35} />
    {/* tepi seberang berlapis: bukit, bambu, beringin tua */}
    <path d={halus([[-40, air], [-40, 900], [160, 880], [360, 905], [560, 885], [760, 870], [960, 892], [1120, 880], [1120, air]])} fill="#2a1a1e" opacity={0.8} />
    <Bambu t={t} x={120} y={air + 6} s={0.42} c="#120c0e" seed={21} n={8} />
    <Bambu t={t} x={350} y={air + 2} s={0.26} c="#1e1418" seed={14} n={5} condong={-1} />
    <Beringin t={t} x={1020} y={air + 8} s={0.36} c="#100a0c" seed={6} sisi={-1} akar={18} />
    <Kabut t={t} y={air - 60} op={0.45} c="#c8beb8" seed={9} />
    {/* pendar gaib dingin di belakang wajah arwah */}
    <Halo x={wx} y={wy + 40} rx={460} ry={520} c="#b8c8b0" op={0.16} />
    {/* wajah arwah naik dari kedung, dipotong garis air */}
    <defs><clipPath id="sk3-air"><rect x={0} y={0} width={1080} height={air + 30} /></clipPath></defs>
    <g clipPath="url(#sk3-air)">
      <TepiTerang id="sk3-w" tebal={1.8} pendar={5}>
        <WajahArwah3 x={wx} y={wy} s={ws} t={t} seed={4} lampu={-1} garisAir={(air + 20 - wy) / ws} kusut={0.55} pucat={0.9} basah={1} putih={0.75} senyum={0.25} seram={0.65} terang={1.05} lirik={0.15} kedipan={false} />
      </TepiTerang>
    </g>
    <Kabut t={t + 2} y={air - 30} tebal={130} op={0.5} c="#c8c2bc" seed={17} />
    <AirLubuk t={t} y0={air} y1={1920} lx={lampu[0]} terang={1.1} pusar={[wx, air + 50]} warna={['#a8847a', '#4a363a', '#161216']} seed={8} daun={3} />
    <Riak x={wx} y={air + 22} t={t} n={3} s={2.4} c="#e8e0d0" />
    <Tetes x={wx - 300} y={air - 40} t={t} h={60} n={3} s={1} seed={3} sebar={40} c="#e8e0d0" />
    <Tetes x={wx + 290} y={air - 50} t={t + 0.6} h={70} n={3} s={1} seed={5} sebar={40} c="#e8e0d0" />
    {/* tepi lumpur kiri dengan Udin dan lampu minyak ayahnya */}
    <path d={halus([[-40, 1120], [-40, air + 18], [80, air + 30], [220, air + 40], [330, air + 58], [380, air + 84], [300, 1110], [120, 1125]])} fill="#161012" />
    <path d={`M 60 ${air + 34} Q 220 ${air + 42} 360 ${air + 74}`} stroke="#f0c890" strokeOpacity={0.35} strokeWidth={3} fill="none" />
    <TepiTerang id="sk3-u" tebal={1.3} pendar={3}>
      <Orang3 x={ux} y={uy} s={us} t={t} jenis="udin" dir={1} bawa="lampu" pendar={0.75} noleh={0} angguk={8} seed={2} c="#0e0a0c" />
    </TepiTerang>
    {/* tangan kecil pucat mencuat dari air di dekat kaki Udin */}
    <TepiTerang id="sk3-t" tebal={1.2} pendar={3}>
      <TanganPucat x={ux + 150} y={uy + 40} t={t} s={0.32} sudut={-38} naik={0.75} cakar={0.8} seed={3} lampu={-1} />
    </TepiTerang>
    <Pendar x={ux + 120} y={uy - 20} r={160} c="#ffb060" op={0.25} />
    {/* gelap memudar ke bawah untuk blok teks, vinyet, butiran */}
    <defs>
      <linearGradient id="sk3-g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#050304" stopOpacity="0.8" /><stop offset="0.1" stopColor="#050304" stopOpacity="0" />
        <stop offset="0.52" stopColor="#050304" stopOpacity="0" /><stop offset="0.6" stopColor="#050304" stopOpacity="0.9" /><stop offset="0.78" stopColor="#050304" stopOpacity="0.92" /><stop offset="0.86" stopColor="#050304" stopOpacity="0.7" /><stop offset="1" stopColor="#050304" stopOpacity="0.6" />
      </linearGradient>
      <radialGradient id="sk3-vin" cx="0.5" cy="0.38" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.65" /></radialGradient>
      <filter id="sk3-grain" x="0" y="0" width="1080" height="1920" filterUnits="userSpaceOnUse">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={33} />
        <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 0.94  0 0 0 0 0.86  0 0 0 1.6 -0.55" />
      </filter>
      <linearGradient id="sk3-jd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F4F0E2" /><stop offset="1" stopColor="#B8C0A8" /></linearGradient>
      <linearGradient id="sk3-lc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a1a14" /><stop offset="1" stopColor="#480e0a" /></linearGradient>
      <linearGradient id="sk3-gs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c09060" stopOpacity="0" /><stop offset="1" stopColor="#c09060" stopOpacity="1" /></linearGradient>
      <filter id="sk3-pj" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation={10} /></filter>
    </defs>
    <rect width={1080} height={1920} fill="url(#sk3-g)" />
    <rect width={1080} height={1920} fill="url(#sk3-vin)" />
    <rect width={1080} height={1920} filter="url(#sk3-grain)" opacity={0.07} />
    {/* lencana */}
    <rect x={cx - T.lencana.kotak.w / 2} y={T.lencana.kotak.y} width={T.lencana.kotak.w} height={T.lencana.kotak.h} rx={4} fill="url(#sk3-lc)" stroke="#d9a860" strokeWidth={2.5} />
    <rect x={cx - T.lencana.kotak.w / 2 + 6} y={T.lencana.kotak.y + 6} width={T.lencana.kotak.w - 12} height={T.lencana.kotak.h - 12} rx={2} fill="none" stroke="#d9a860" strokeOpacity={0.45} strokeWidth={1.2} />
    <text x={cx + T.lencana.ls / 2} y={T.lencana.y} textAnchor="middle" fontFamily={font} fontSize={T.lencana.fs} letterSpacing={T.lencana.ls} fill="#F6E8C8">{T.lencana.isi}</text>
    {/* judul dua baris: pendar pucat, bayangan, isi bergradasi bertepi gelap */}
    {T.judul.map((j) => <g key={j.isi}>
      <text x={cx + T.judulLs / 2} y={j.y} textAnchor="middle" fontFamily={font} fontSize={T.judulFs} letterSpacing={T.judulLs} fill="#d8e8c8" opacity={0.25} filter="url(#sk3-pj)">{j.isi}</text>
      <text x={cx + T.judulLs / 2 + 4} y={j.y + 6} textAnchor="middle" fontFamily={font} fontSize={T.judulFs} letterSpacing={T.judulLs} fill="#000" opacity={0.75}>{j.isi}</text>
      <text x={cx + T.judulLs / 2} y={j.y} textAnchor="middle" fontFamily={font} fontSize={T.judulFs} letterSpacing={T.judulLs} fill="url(#sk3-jd)" stroke="#0c0a08" strokeWidth={2} paintOrder="stroke">{j.isi}</text>
    </g>)}
    {/* garis pemisah dengan belah ketupat merah */}
    <rect x={cx - 230} y={T.garisY - 1} width={190} height={2} fill="url(#sk3-gs)" />
    <rect x={cx + 40} y={T.garisY - 1} width={190} height={2} fill="url(#sk3-gs)" transform={`rotate(180 ${cx + 135} ${T.garisY})`} />
    <rect x={cx - 11} y={T.garisY - 11} width={22} height={22} fill="#b0241c" stroke="#e8b070" strokeWidth={1.2} transform={`rotate(45 ${cx} ${T.garisY})`} />
    {/* tagline miring */}
    <text x={cx + T.tagline.ls / 2} y={T.tagline.y} textAnchor="middle" fontFamily={font} fontSize={T.tagline.fs} letterSpacing={T.tagline.ls} fill="#DCD2B8" stroke="#0a0503" strokeWidth={1.5} paintOrder="stroke"
      transform={`translate(${Math.tan((10 * Math.PI) / 180) * T.tagline.y} 0) skewX(-10)`}>{T.tagline.isi}</text>
  </g>);
};

export const SampulKedung3: React.FC = () => (<AbsoluteFill style={{ background: '#050304' }}>
  <style>{`@font-face{font-family:'SE';src:url(${staticFile('fonts/special-elite.woff2')});}`}</style>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920"><SampulKedung3Isi /></svg>
</AbsoluteFill>);
