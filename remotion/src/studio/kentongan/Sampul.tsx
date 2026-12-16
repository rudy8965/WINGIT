import React from 'react';
import { AbsoluteFill, staticFile } from 'remotion';
import { Pendar } from '../visual/cahaya';
import { LangitDesa, KabutRendah, Bambu, Rumput, SU_DESA } from './alam';
import { Kentongan, LampuLentera, titikApi } from './pos';
import { OrangK, POSE_PEMUKUL } from './tokoh';
import { GESTUR } from '../visual/gestur';
import { WajahLaki } from './wajah';

// Sampul "Kentongan Tiga Kali": ilustrasi sendiri (bukan potongan adegan). Judul Special Elite rata tengah di dalam
// area aman Shorts, tokoh bergaris tepi putih tipis bercahaya. Wajah pucat lelaki tua berbaju lurik membayang besar
// di langit malam; di bawahnya kentongan dan lampu minyak tergantung di tiang pos, Darto kecil menoleh ke belakang,
// sosok lelaki tua kecil berdiri di bawah lampu dengan pemukul.

/** Area aman Shorts 1080x1920 (margin 8% atas, 22% bawah, 6% kiri, 16% kanan). Teks dipusatkan di x 540, lebar <= 734. */
export const AMAN_SAMPUL_KENTONGAN = { x: 65, y: 154, w: 842, h: 1344 };
const CX = 540;
/** lebar perkiraan dari metrik Special Elite (sekitar 0,57 em per huruf kapital + jarak huruf):
 *  lencana 14 huruf x (0,57x38+10) = 443, judul 9 huruf x (0,57x104+6) = 588, tagline 29 huruf x (0,53x40+3) = 702 */
export const TEKS_SAMPUL_KENTONGAN = {
  lencana: { isi: 'TOK. TOK. TOK.', y: 1134, fs: 38, ls: 10, kotak: { y: 1090, w: 500, h: 62 } },
  judul: [{ isi: 'KENTONGAN', y: 1262 }, { isi: 'TIGA KALI', y: 1366 }],
  judulFs: 104, judulLs: 6, garisY: 1416,
  tagline: { isi: 'Jangan ada yang keluar rumah.', y: 1482, fs: 40, ls: 3 },
};

/** garis tepi putih tipis yang berpendar, mengikuti bentuk apa pun di dalamnya */
const TepiPutihK: React.FC<{ id: string; tebal?: number; pendar?: number; children: React.ReactNode }> = ({ id, tebal = 2, pendar = 6, children }) => (<g>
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

export const SampulKentonganIsi: React.FC<{ font?: string }> = ({ font = 'SE' }) => {
  const t = 2.3, tanah = 1060, T = TEKS_SAMPUL_KENTONGAN;
  const tiang = 300, paku: [number, number] = [tiang + 26, 640], api = titikApi(paku[0], paku[1], 0.62, 0);
  return (<g>
    <LangitDesa t={t} lx={api[0]} ly={api[1]} r={1100} su={SU_DESA} bulan={[860, 250, 34]} awan={0.5} bintang={0.8} seed={4} />
    <rect width={1080} height={tanah} fill="#05060c" opacity={0.35} />
    {/* wajah besar lelaki tua membayang di langit, separuh tenggelam dalam gelap */}
    <defs>
      <linearGradient id="skt-mk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="0.72" stopColor="#fff" /><stop offset="0.95" stopColor="#fff" stopOpacity="0" /></linearGradient>
      <mask id="skt-m"><rect width={1080} height={1920} fill="url(#skt-mk)" /></mask>
    </defs>
    <g mask="url(#skt-m)" opacity={0.95}>
      <TepiPutihK id="skt-w" tebal={1.6} pendar={5}>
        <WajahLaki jenis="lelaki" x={640} y={470} s={0.78} t={t} lampu={-1} cekung={0.9} senyum={0.55} seram={0.6} kedipan={false} lirik={-0.4} terang={0.85} seed={3} />
      </TepiPutihK>
    </g>
    {[[-150, -58], [116, -50]].map(([mx, my], i) => <g key={i}><Pendar x={640 + mx * 0.78} y={470 + my * 0.78} r={50} c="#f4f0d8" op={0.8} /></g>)}
    <KabutRendah y={tanah - 120} t={t} op={0.6} c="#8a8898" tebal={160} seed={3} />
    {/* bambu dan tanah */}
    <Bambu x={980} y={tanah} s={0.62} t={t} c="#05040a" n={6} seed={7} condong={-0.2} />
    <Bambu x={80} y={tanah} s={0.5} t={t} c="#05040a" n={5} seed={3} condong={0.2} />
    <rect x={-20} y={tanah} width={1120} height={900} fill="#07060a" />
    {/* tiang pos dengan kentongan dan lampu minyak */}
    <Pendar x={api[0]} y={api[1]} r={560} t={t} c="#ffae5c" op={0.9} />
    <rect x={tiang - 18} y={500} width={36} height={tanah - 500} fill="#0a0604" />
    <rect x={tiang + 14} y={500} width={4} height={tanah - 500} fill="#ffb070" opacity={0.5} />
    <rect x={tiang - 220} y={500} width={440} height={26} fill="#0a0604" />
    <rect x={tiang - 220} y={500} width={440} height={4} fill="#ffb070" opacity={0.35} />
    <Kentongan x={tiang - 130} y={530} s={1.15} t={t} lx={api[0]} ly={api[1]} getar={0.4} />
    <LampuLentera x={paku[0]} y={paku[1]} s={0.62} t={t} seed={2} pendar={1.3} />
    {/* sosok kecil: lelaki tua di bawah lampu memegang pemukul, Darto di tepi kanan menoleh */}
    <TepiPutihK id="skt-l" tebal={1.3} pendar={3}>
      <OrangK x={410} y={tanah + 6} s={0.34} t={t} jenis="lelaki" dir={1} pose={POSE_PEMUKUL} bawa="pemukul" seed={3} />
    </TepiPutihK>
    <TepiPutihK id="skt-d" tebal={1.3} pendar={3}>
      <OrangK x={790} y={tanah + 6} s={0.34} t={t} jenis="darto" dir={-1} noleh={0.3} pose={GESTUR.pelukDiri} gemetar={0} seed={2} />
    </TepiPutihK>
    <Rumput x0={-60} x1={1140} y={tanah + 40} h={90} n={50} c="#030204" t={t} seed={6} />
    {/* gelap memudar ke bawah untuk blok teks */}
    <defs>
      <linearGradient id="skt-g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#030305" stopOpacity="0.8" /><stop offset="0.1" stopColor="#030305" stopOpacity="0" />
        <stop offset="0.5" stopColor="#030305" stopOpacity="0" /><stop offset="0.57" stopColor="#030305" stopOpacity="0.92" /><stop offset="0.8" stopColor="#030305" stopOpacity="0.95" /><stop offset="1" stopColor="#030305" stopOpacity="0.7" />
      </linearGradient>
      <radialGradient id="skt-vin" cx="0.5" cy="0.38" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.7" /></radialGradient>
      <filter id="skt-grain" x="0" y="0" width="1080" height="1920" filterUnits="userSpaceOnUse">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={13} />
        <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 0.92  0 0 0 0 0.8  0 0 0 1.6 -0.55" />
      </filter>
      <linearGradient id="skt-jd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F4F1E4" /><stop offset="1" stopColor="#B9B7A2" /></linearGradient>
      <linearGradient id="skt-lc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a5226" /><stop offset="1" stopColor="#40260e" /></linearGradient>
      <linearGradient id="skt-gs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c89a60" stopOpacity="0" /><stop offset="1" stopColor="#c89a60" stopOpacity="1" /></linearGradient>
      <filter id="skt-pj" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation={10} /></filter>
    </defs>
    <rect width={1080} height={1920} fill="url(#skt-g)" />
    <rect width={1080} height={1920} fill="url(#skt-vin)" />
    <rect width={1080} height={1920} filter="url(#skt-grain)" opacity={0.07} />
    {/* lencana */}
    <rect x={CX - T.lencana.kotak.w / 2} y={T.lencana.kotak.y} width={T.lencana.kotak.w} height={T.lencana.kotak.h} rx={4} fill="url(#skt-lc)" stroke="#e0b070" strokeWidth={2.5} />
    <rect x={CX - T.lencana.kotak.w / 2 + 6} y={T.lencana.kotak.y + 6} width={T.lencana.kotak.w - 12} height={T.lencana.kotak.h - 12} rx={2} fill="none" stroke="#e0b070" strokeOpacity={0.45} strokeWidth={1.2} />
    <text x={CX + T.lencana.ls / 2} y={T.lencana.y} textAnchor="middle" fontFamily={font} fontSize={T.lencana.fs} letterSpacing={T.lencana.ls} fill="#F6E8C8">{T.lencana.isi}</text>
    {/* judul dua baris */}
    {T.judul.map((j) => <g key={j.isi}>
      <text x={CX + T.judulLs / 2} y={j.y} textAnchor="middle" fontFamily={font} fontSize={T.judulFs} letterSpacing={T.judulLs} fill="#ffc080" opacity={0.3} filter="url(#skt-pj)">{j.isi}</text>
      <text x={CX + T.judulLs / 2 + 4} y={j.y + 6} textAnchor="middle" fontFamily={font} fontSize={T.judulFs} letterSpacing={T.judulLs} fill="#000" opacity={0.75}>{j.isi}</text>
      <text x={CX + T.judulLs / 2} y={j.y} textAnchor="middle" fontFamily={font} fontSize={T.judulFs} letterSpacing={T.judulLs} fill="url(#skt-jd)" stroke="#0a0806" strokeWidth={2} paintOrder="stroke">{j.isi}</text>
    </g>)}
    <rect x={CX - 230} y={T.garisY - 1} width={190} height={2} fill="url(#skt-gs)" />
    <rect x={CX + 40} y={T.garisY - 1} width={190} height={2} fill="url(#skt-gs)" transform={`rotate(180 ${CX + 135} ${T.garisY})`} />
    {[0, 1, 2].map((i) => <rect key={i} x={CX - 26 + i * 26 - 6} y={T.garisY - 6} width={12} height={12} fill="#c89a60" transform={`rotate(45 ${CX - 26 + i * 26} ${T.garisY})`} />)}
    <text x={CX + T.tagline.ls / 2} y={T.tagline.y} textAnchor="middle" fontFamily={font} fontSize={T.tagline.fs} letterSpacing={T.tagline.ls} fill="#DCD2B8" stroke="#050403" strokeWidth={1.5} paintOrder="stroke"
      transform={`translate(${Math.tan((10 * Math.PI) / 180) * T.tagline.y} 0) skewX(-10)`}>{T.tagline.isi}</text>
  </g>);
};

export const SampulKentongan: React.FC = () => (<AbsoluteFill style={{ background: '#030305' }}>
  <style>{`@font-face{font-family:'SE';src:url(${staticFile('fonts/special-elite.woff2')});}`}</style>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920"><SampulKentonganIsi /></svg>
</AbsoluteFill>);
