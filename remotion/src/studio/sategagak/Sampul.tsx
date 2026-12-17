import React from 'react';
import { AbsoluteFill, staticFile } from 'remotion';
import { Pendar } from '../visual/cahaya';
import { R, sn } from '../visual/alat';
import { SU_SORE, Langit, Bambu, Kelapa, Kabut, halus } from './alam';
import { RumahPanggung, bubungan } from './rumah';
import { Orang, POSE_GAGAK } from './tokoh';
import { Gagak, GagakTerbang } from './gagak';

// Sampul "Sate Gagak": ilustrasi sendiri (bukan potongan adegan). Senja tembaga, matahari besar tepat di belakang bubungan
// rumah panggung. Apa jongkok di bubungan berdampingan dengan seekor gagak, keduanya menatap penonton dengan mata berkilat,
// kawanan gagak berputar di langit. Tokoh bergaris tepi putih tipis bercahaya. Judul Special Elite rata tengah di area aman.

/** Area aman Shorts 1080x1920 (margin 8% atas, 22% bawah, 6% kiri, 16% kanan). */
export const AMAN_SAMPUL_SG = { x: 65, y: 154, w: 842, h: 1344 };
const TENGAH = 540;
/** Teks sampul (Special Elite). Lebar kira-kira dari metrik Special Elite (~0.57 em per huruf + jarak):
 *  BERDUA LAGI ~470, SATE ~330, GAGAK ~410, tagline ~520 (px); semuanya di antara x 65..907. */
export const TEKS_SAMPUL_SG = {
  lencana: { isi: 'BERDUA LAGI', y: 1098, fs: 44, ls: 12, kotak: { y: 1052, w: 520, h: 64 } },
  judul: [{ isi: 'SATE', y: 1236 }, { isi: 'GAGAK', y: 1370 }],
  judulFs: 128, judulLs: 10, garisY: 1414,
  tagline: { isi: 'Ia hanya menunggu.', y: 1478, fs: 46, ls: 3 },
};

/** garis tepi putih tipis berpendar mengikuti bentuk di dalamnya (dibuat baru untuk sampul ini) */
const GarisPutih: React.FC<{ id: string; tebal?: number; pendar?: number; children: React.ReactNode }> = ({ id, tebal = 2, pendar = 6, children }) => (<g>
  <defs>
    <filter id={id} x="0" y="0" width="1080" height="1920" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
      <feMorphology in="SourceAlpha" operator="dilate" radius={tebal} result="lebar" />
      <feComposite in="lebar" in2="SourceAlpha" operator="out" result="cincin" />
      <feFlood floodColor="#fffaf2" />
      <feComposite in2="cincin" operator="in" result="garis" />
      <feGaussianBlur in="garis" stdDeviation={pendar} result="pendar" />
      <feMerge><feMergeNode in="pendar" /><feMergeNode in="pendar" /><feMergeNode in="garis" /><feMergeNode in="SourceGraphic" /></feMerge>
    </filter>
  </defs>
  <g filter={`url(#${id})`}>{children}</g>
</g>);

/** sepasang mata berkilat (titik terang kecil dengan pendar) */
const Kilat: React.FC<{ x: number; y: number; r?: number; c?: string }> = ({ x, y, r = 5, c = '#fff2dc' }) => (<g>
  <Pendar x={x} y={y} r={r * 9} c={c} op={0.9} />
  <circle cx={x} cy={y} r={r} fill="#fffaf0" />
</g>);

export const SampulSateGagakIsi: React.FC<{ font?: string }> = ({ font = 'SE' }) => {
  const t = 2.4, T = TEKS_SAMPUL_SG, cx = TENGAH;
  // rumah besar: bubungan melintang di sepertiga atas-tengah
  const rx = 540, ry = 2250, rs = 1.62, bb = bubungan(rx, ry, rs);
  const mth: [number, number, number] = [575, 700, 170];
  const apa = { x: 320, y: bb.y + 4, s: 0.95 }, gk = { x: 810, y: bb.y + 4, s: 1.75 };
  const KA: [number, number] = [446, 580], KG: [number, number] = [672, 726];
  return (<g>
    <Langit su={SU_SORE} lx={mth[0]} ly={mth[1]} r={1500} t={t} matahari={mth} awan={0.45} seed={12} />
    {/* bukit dan kebun jauh di bawah garis bubungan */}
    <path d={halus([[-40, 1200], [-40, 930], [160, 900], [380, 925], [600, 905], [820, 920], [1120, 895], [1120, 1200]])} fill="#5a2414" opacity={0.6} />
    <Kelapa t={t} x={70} y={1010} s={0.5} c="#2a0e08" seed={3} />
    <Kelapa t={t} x={990} y={990} s={0.42} c="#2a0e08" seed={6} />
    <Kabut t={t} y={960} op={0.35} c="#ffcf98" seed={2} />
    {/* kawanan gagak berputar di langit */}
    {Array.from({ length: 9 }, (_, i) => {
      const a = i * 0.7 + t * 0.2, x = 540 + Math.cos(a) * (260 + 120 * R(i, 4)), y = 330 + Math.sin(a) * 90 + 60 * R(i, 5);
      return <GagakTerbang key={i} x={x} y={y} s={0.12 + 0.08 * R(i, 6)} t={t + i * 0.37} dir={i % 2 ? 1 : -1} seed={i} c="#1a0805" />;
    })}
    {/* rumpun bambu kiri dan kanan, bergoyang pelan */}
    <Bambu t={t} x={-10} y={1180} s={0.7} c="#140604" seed={7} n={7} condong={1} />
    <Bambu t={t} x={1090} y={1190} s={0.62} c="#140604" seed={9} n={6} condong={-1} />
    {/* rumah panggung: hanya atap dan dinding atas yang terlihat di atas blok teks */}
    <RumahPanggung x={rx} y={ry} s={rs} t={t} jendela={0.25} tepi="#ffcf8e" />
    {/* Apa jongkok di bubungan dan gagak di sampingnya, keduanya bergaris tepi putih */}
    <GarisPutih id="ssg-tk" tebal={2.2} pendar={6}>
      <Orang x={apa.x} y={apa.y} s={apa.s} t={t} jenis="apa" jongkok={1} pose={POSE_GAGAK} angguk={4} seed={2} mata="#fff2dc" />
      <Gagak x={gk.x} y={gk.y} s={gk.s} t={t} seed={4} dir={-1} mata="#fff2dc" />
    </GarisPutih>
    {/* mata keduanya berkilat menatap penonton */}
    <Kilat x={KA[0]} y={KA[1]} r={5} />
    <Kilat x={KG[0]} y={KG[1]} r={5} />
    {/* bulu gagak berjatuhan */}
    {Array.from({ length: 6 }, (_, i) => <path key={i} d="M 0 0 q 8 -22 2 -46 q -10 20 -2 46 z" fill="#1a0805" transform={`translate(${180 + i * 140 + 30 * sn(i * 2.1)} ${560 + 110 * R(i, 9)}) rotate(${-40 + 80 * R(i, 10)}) scale(${0.9 + 0.6 * R(i, 11)})`} opacity={0.85} />)}
    <defs>
      <linearGradient id="ssg-g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#050302" stopOpacity="0.7" /><stop offset="0.09" stopColor="#050302" stopOpacity="0" />
        <stop offset="0.5" stopColor="#050302" stopOpacity="0" /><stop offset="0.57" stopColor="#050302" stopOpacity="0.9" /><stop offset="0.8" stopColor="#050302" stopOpacity="0.95" /><stop offset="1" stopColor="#050302" stopOpacity="0.75" />
      </linearGradient>
      <radialGradient id="ssg-vin" cx="0.5" cy="0.38" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.65" /></radialGradient>
      <filter id="ssg-grain" x="0" y="0" width="1080" height="1920" filterUnits="userSpaceOnUse">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={33} />
        <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 0.9  0 0 0 0 0.78  0 0 0 1.6 -0.55" />
      </filter>
      <linearGradient id="ssg-jd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FBEFD6" /><stop offset="1" stopColor="#D2A774" /></linearGradient>
      <linearGradient id="ssg-lc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1e1410" /><stop offset="1" stopColor="#0a0605" /></linearGradient>
      <linearGradient id="ssg-gs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c08850" stopOpacity="0" /><stop offset="1" stopColor="#c08850" stopOpacity="1" /></linearGradient>
      <filter id="ssg-pj" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation={12} /></filter>
    </defs>
    <rect width={1080} height={1920} fill="url(#ssg-g)" />
    <rect width={1080} height={1920} fill="url(#ssg-vin)" />
    <rect width={1080} height={1920} filter="url(#ssg-grain)" opacity={0.07} />
    {/* lencana hitam berbingkai tembaga */}
    <rect x={cx - T.lencana.kotak.w / 2} y={T.lencana.kotak.y} width={T.lencana.kotak.w} height={T.lencana.kotak.h} rx={4} fill="url(#ssg-lc)" stroke="#d99a58" strokeWidth={2.5} />
    <rect x={cx - T.lencana.kotak.w / 2 + 6} y={T.lencana.kotak.y + 6} width={T.lencana.kotak.w - 12} height={T.lencana.kotak.h - 12} rx={2} fill="none" stroke="#d99a58" strokeOpacity={0.45} strokeWidth={1.2} />
    <text x={cx + T.lencana.ls / 2} y={T.lencana.y} textAnchor="middle" fontFamily={font} fontSize={T.lencana.fs} letterSpacing={T.lencana.ls} fill="#F6E4C0">{T.lencana.isi}</text>
    {/* judul dua baris besar: pendar senja, bayangan, isi bergradasi bertepi gelap */}
    {T.judul.map((j) => <g key={j.isi}>
      <text x={cx + T.judulLs / 2} y={j.y} textAnchor="middle" fontFamily={font} fontSize={T.judulFs} letterSpacing={T.judulLs} fill="#ff9a50" opacity={0.3} filter="url(#ssg-pj)">{j.isi}</text>
      <text x={cx + T.judulLs / 2 + 5} y={j.y + 7} textAnchor="middle" fontFamily={font} fontSize={T.judulFs} letterSpacing={T.judulLs} fill="#000" opacity={0.75}>{j.isi}</text>
      <text x={cx + T.judulLs / 2} y={j.y} textAnchor="middle" fontFamily={font} fontSize={T.judulFs} letterSpacing={T.judulLs} fill="url(#ssg-jd)" stroke="#1a0a06" strokeWidth={2.5} paintOrder="stroke">{j.isi}</text>
    </g>)}
    {/* garis pemisah dengan tiga tusuk sate kecil di tengah */}
    <rect x={cx - 240} y={T.garisY - 1} width={190} height={2} fill="url(#ssg-gs)" />
    <rect x={cx + 50} y={T.garisY - 1} width={190} height={2} fill="url(#ssg-gs)" transform={`rotate(180 ${cx + 145} ${T.garisY})`} />
    {[-18, 0, 18].map((d, i) => <g key={i} transform={`translate(${cx + d} ${T.garisY}) rotate(${-20 + i * 20})`}>
      <line x1={0} y1={-26} x2={0} y2={26} stroke="#d8b07a" strokeWidth={2} />
      {[-14, -2, 10].map((k) => <rect key={k} x={-5} y={k} width={10} height={9} rx={3} fill="#6a1c10" stroke="#e0a060" strokeWidth={0.8} />)}
    </g>)}
    {/* tagline miring */}
    <text x={cx + T.tagline.ls / 2} y={T.tagline.y} textAnchor="middle" fontFamily={font} fontSize={T.tagline.fs} letterSpacing={T.tagline.ls} fill="#DCC29A" stroke="#0a0503" strokeWidth={1.5} paintOrder="stroke"
      transform={`translate(${Math.tan((10 * Math.PI) / 180) * T.tagline.y} 0) skewX(-10)`}>{T.tagline.isi}</text>
  </g>);
};

export const SampulSateGagak: React.FC = () => (<AbsoluteFill style={{ background: '#050302' }}>
  <style>{`@font-face{font-family:'SE';src:url(${staticFile('fonts/special-elite.woff2')});}`}</style>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920"><SampulSateGagakIsi /></svg>
</AbsoluteFill>);
