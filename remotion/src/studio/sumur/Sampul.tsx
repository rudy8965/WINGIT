import React from 'react';
import { AbsoluteFill, staticFile } from 'remotion';
import { Pendar } from '../visual/cahaya';
import { LangitBasah, KabutTipis, RumputBasah, TanahBecek, Sumur, Surau, lampuSurau, Pisang } from './alam';
import { PerempuanSumur, ProfilDekat } from './tokoh';

// Sampul "Sumur di Belakang Surau": ilustrasi sendiri (bukan potongan adegan). Judul Special Elite,
// tokoh bergaris tepi putih tipis bercahaya. Sekar di depan kanan menahan napas dan melirik ke belakang;
// di belakangnya perempuan berambut basah bangkit dari sumur tua yang papannya bergeser.
// Satu lampu surau yang hangat di kiri. Bawah gelap dengan lencana, judul dua baris, garis pemisah dan tagline miring.

/** Area aman Shorts 1080x1920 (margin 8% atas, 22% bawah, 6% kiri, 16% kanan). */
export const AMAN_SAMPUL_SUMUR = { x: 65, y: 154, w: 842, h: 1344 };
const TENGAH = 540;
/** Teks sampul (Special Elite), semua di dalam area aman dan rata tengah. */
export const TEKS_SAMPUL_SUMUR = {
  lencana: { isi: 'KARANGJATI', y: 1118, fs: 40, ls: 12, kotak: { y: 1072, w: 400, h: 62 } },
  judul: [{ isi: 'SUMUR DI', y: 1236 }, { isi: 'BELAKANG SURAU', y: 1332 }],
  judulFs: 76, judulLs: 5, garisY: 1392,
  tagline: { isi: 'Jangan pernah menoleh.', y: 1468, fs: 44, ls: 2 },
};

/** garis tepi putih tipis yang berpendar, mengikuti bentuk apa pun di dalamnya */
const TepiTerang: React.FC<{ id: string; tebal?: number; pendar?: number; children: React.ReactNode }> = ({ id, tebal = 2, pendar = 6, children }) => (<g>
  <defs>
    <filter id={id} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
      <feMorphology in="SourceAlpha" operator="dilate" radius={tebal} result="lebar" />
      <feComposite in="lebar" in2="SourceAlpha" operator="out" result="cincin" />
      <feFlood floodColor="#f6fbff" />
      <feComposite in2="cincin" operator="in" result="garis" />
      <feGaussianBlur in="garis" stdDeviation={pendar} result="pendar" />
      <feMerge><feMergeNode in="pendar" /><feMergeNode in="pendar" /><feMergeNode in="garis" /><feMergeNode in="SourceGraphic" /></feMerge>
    </filter>
  </defs>
  <g filter={`url(#${id})`}>{children}</g>
</g>);

export const SampulSumurIsi: React.FC<{ font?: string }> = ({ font = 'SE' }) => {
  const t = 2.4, tanah = 1000, T = TEKS_SAMPUL_SUMUR, cx = TENGAH;
  const [lx, ly] = lampuSurau(-120, 960, 0.62, 1);
  return (<g>
    <LangitBasah lx={lx} ly={ly} r={1200} t={t} bulan={[820, 250]} awan={0.6} seed={4} />
    <KabutTipis t={t} y={tanah - 90} op={0.35} seed={2} />
    <Pisang t={t} x={1040} y={tanah + 10} s={0.7} seed={5} />
    <Surau x={-120} y={960} s={0.62} t={t} dir={1} />
    <TanahBecek y={tanah - 20} t={t} lx={lx} />
    {/* cahaya dingin dari dalam sumur */}
    <Pendar x={330} y={700} r={480} c="#8aa8c0" t={t} op={0.75} />
    <TepiTerang id="sss-p" tebal={1.6} pendar={5}>
      <PerempuanSumur x={330} y={1060} s={0.6} t={t} condong={8} miring={6} seed={3} kilap="#c4d4d0" />
    </TepiTerang>
    <Sumur x={330} y={1030} s={0.62} t={t} lx={lx - 330} papan geser={0.55} timba={null} />
    {/* Sekar di depan, menahan napas dan melirik ke belakang */}
    <Pendar x={800} y={600} r={340} c="#ffc27a" t={t} op={0.35} />
    <TepiTerang id="sss-s" tebal={1.8} pendar={6}>
      <ProfilDekat x={790} y={760} s={0.46} t={t} jenis="sekar" belalak={0.9} lirik={-0.6} napasTahan={1} keringat={1} />
    </TepiTerang>
    <RumputBasah t={t} x0={-20} x1={1100} y={1080} h={110} seed={6} />
    <defs>
      <linearGradient id="sss-g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#050302" stopOpacity="0.8" /><stop offset="0.1" stopColor="#050302" stopOpacity="0" />
        <stop offset="0.48" stopColor="#050302" stopOpacity="0" /><stop offset="0.57" stopColor="#050302" stopOpacity="0.94" /><stop offset="0.8" stopColor="#050302" stopOpacity="0.94" /><stop offset="1" stopColor="#050302" stopOpacity="0.7" />
      </linearGradient>
      <radialGradient id="sss-vin" cx="0.5" cy="0.35" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.7" /></radialGradient>
      <filter id="sss-grain" x="0" y="0" width="1080" height="1920" filterUnits="userSpaceOnUse">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={13} />
        <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 0.92  0 0 0 0 0.8  0 0 0 1.6 -0.55" />
      </filter>
      <linearGradient id="sss-jd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F4F4EC" /><stop offset="1" stopColor="#B8C4C0" /></linearGradient>
      <linearGradient id="sss-lc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1e3a44" /><stop offset="1" stopColor="#0e2028" /></linearGradient>
      <linearGradient id="sss-gs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#9ab0b8" stopOpacity="0" /><stop offset="1" stopColor="#9ab0b8" stopOpacity="1" /></linearGradient>
      <filter id="sss-pj" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation={10} /></filter>
    </defs>
    <rect width={1080} height={1920} fill="url(#sss-g)" />
    <rect width={1080} height={1920} fill="url(#sss-vin)" />
    <rect width={1080} height={1920} filter="url(#sss-grain)" opacity={0.07} />
    <rect x={cx - T.lencana.kotak.w / 2} y={T.lencana.kotak.y} width={T.lencana.kotak.w} height={T.lencana.kotak.h} rx={4} fill="url(#sss-lc)" stroke="#a8c4cc" strokeWidth={2.5} />
    <rect x={cx - T.lencana.kotak.w / 2 + 6} y={T.lencana.kotak.y + 6} width={T.lencana.kotak.w - 12} height={T.lencana.kotak.h - 12} rx={2} fill="none" stroke="#a8c4cc" strokeOpacity={0.45} strokeWidth={1.2} />
    <text x={cx + T.lencana.ls / 2} y={T.lencana.y} textAnchor="middle" fontFamily={font} fontSize={T.lencana.fs} letterSpacing={T.lencana.ls} fill="#E8F0F0">{T.lencana.isi}</text>
    {T.judul.map((j) => <g key={j.isi}>
      <text x={cx + T.judulLs / 2} y={j.y} textAnchor="middle" fontFamily={font} fontSize={T.judulFs} letterSpacing={T.judulLs} fill="#a8d0e0" opacity={0.3} filter="url(#sss-pj)">{j.isi}</text>
      <text x={cx + T.judulLs / 2 + 4} y={j.y + 6} textAnchor="middle" fontFamily={font} fontSize={T.judulFs} letterSpacing={T.judulLs} fill="#000" opacity={0.75}>{j.isi}</text>
      <text x={cx + T.judulLs / 2} y={j.y} textAnchor="middle" fontFamily={font} fontSize={T.judulFs} letterSpacing={T.judulLs} fill="url(#sss-jd)" stroke="#061014" strokeWidth={2} paintOrder="stroke">{j.isi}</text>
    </g>)}
    <rect x={cx - 230} y={T.garisY - 1} width={190} height={2} fill="url(#sss-gs)" />
    <rect x={cx + 40} y={T.garisY - 1} width={190} height={2} fill="url(#sss-gs)" transform={`rotate(180 ${cx + 135} ${T.garisY})`} />
    <rect x={cx - 11} y={T.garisY - 11} width={22} height={22} fill="#c0281e" stroke="#e8b070" strokeWidth={1.2} transform={`rotate(45 ${cx} ${T.garisY})`} />
    <text x={cx + T.tagline.ls / 2} y={T.tagline.y} textAnchor="middle" fontFamily={font} fontSize={T.tagline.fs} letterSpacing={T.tagline.ls} fill="#D8DCD4" stroke="#050302" strokeWidth={1.5} paintOrder="stroke"
      transform={`translate(${Math.tan((10 * Math.PI) / 180) * T.tagline.y} 0) skewX(-10)`}>{T.tagline.isi}</text>
  </g>);
};

export const SampulSumur: React.FC = () => (<AbsoluteFill style={{ background: '#050302' }}>
  <style>{`@font-face{font-family:'SE';src:url(${staticFile('fonts/special-elite.woff2')});}`}</style>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920"><SampulSumurIsi /></svg>
</AbsoluteFill>);
