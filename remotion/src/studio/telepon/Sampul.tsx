import React from 'react';
import { AbsoluteFill, staticFile, useCurrentFrame } from 'remotion';
import { W, H } from '../visual/alat';
import { Pendar } from '../visual/cahaya';
import { SU_SENTER, LangitMalam, RumpunBambu, Beringin, AirMalam, KabutMalam, BatuMalam, BerkasSenter, Riak, Tetes } from './alam';
import { HP } from './rumah';
import { Sosok, POSE_TELEPON } from './tokoh';
import { WajahIbuJaka } from './wajah';

// Sampul "Kedung 2: Telepon dari Jaka": ilustrasi sendiri (bukan potongan adegan). Wajah ibu Jaka pucat menembus kabut di atas
// kedung, Udin berdiri di batu dengan HP di telinga dan senter di tangan, perempuan berambut panjang berdiri di atas air,
// tangan pucat keluar dari air di dekat kakinya. Tokoh bergaris tepi putih tipis bercahaya. Teks Special Elite rata tengah
// di dalam area aman Shorts (x 65..907, y 154..1498): lebar teks dijaga <= 2 x (907 - 540) = 734 px.

const AMAN = { x: 65, y: 154, w: 842, h: 1344 };
const TEKS = {
  lencana: { isi: 'KEDUNG 2', y: 1112, fs: 44, ls: 12, kotak: { y: 1066, w: 330, h: 64 } },
  judul: [{ isi: 'TELEPON', y: 1232 }, { isi: 'DARI JAKA', y: 1330 }], judulFs: 84, judulLs: 6, garisY: 1388,
  tagline: { isi: 'Jangan bilang siapa-siapa.', y: 1462, fs: 40, ls: 2 },
};

/** garis tepi putih tipis yang berpendar di sekeliling bentuk di dalamnya */
const TepiCahaya: React.FC<{ id: string; tebal?: number; pendar?: number; children: React.ReactNode }> = ({ id, tebal = 2.4, pendar = 7, children }) => (<g>
  <defs><filter id={id} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
    <feMorphology in="SourceAlpha" operator="dilate" radius={tebal} result="l" />
    <feComposite in="l" in2="SourceAlpha" operator="out" result="c" />
    <feFlood floodColor="#fffcf2" /><feComposite in2="c" operator="in" result="g" />
    <feGaussianBlur in="g" stdDeviation={pendar} result="p" />
    <feMerge><feMergeNode in="p" /><feMergeNode in="p" /><feMergeNode in="g" /><feMergeNode in="SourceGraphic" /></feMerge>
  </filter></defs>
  <g filter={`url(#${id})`}>{children}</g>
</g>);

export const SampulTelepon: React.FC = () => {
  const t = 1.3 + useCurrentFrame() / 60, cx = 540, garisW = 520;
  return (<AbsoluteFill style={{ background: '#050304' }}>
    <style>{`@font-face{font-family:'SE';src:url(${staticFile('fonts/special-elite.woff2')});}`}</style>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <LangitMalam su={SU_SENTER} lx={540} ly={700} r={1150} t={t} bulan={[860, 230, 40]} bintang={0.6} awan={0.4} />
      <RumpunBambu x={60} y={900} s={0.7} t={t} c="#1c1218" seed={81} condong={1} />
      <Beringin x={1010} y={910} s={0.62} t={t} c="#1a1016" seed={82} sisi={-1} />
      {/* wajah ibu Jaka besar dan pucat menembus kabut di langit kedung */}
      <g opacity={0.82}><WajahIbuJaka x={540} y={520} s={0.62} t={t} seram={0.65} mulut={0.15} lampu={-1} /></g>
      <rect x={0} y={760} width={W} height={260} fill="#1a1016" opacity={0.35} />
      <AirMalam t={t} y0={900} y1={1700} lx={560} terang={1} seed={83} />
      <KabutMalam t={t} y={920} op={0.65} c="#e8c8b0" />
      <Pendar x={560} y={880} r={520} c="#ffd28a" t={t} op={0.6} />
      <BerkasSenter x={290} y={845} sudut={-6} pj={520} lebar={22} t={t} op={0.9} />
      <Riak x={720} y={1000} t={t} ulang={2.4} s={0.6} />
      <BatuMalam x={300} y={1000} w={420} h={110} lx={560} ly={850} seed={84} />
      <TepiCahaya id="tc-u">
        <Sosok x={300} y={960} s={0.36} t={t} dir={1} jenis="udin" pose={POSE_TELEPON} bawa="senter" senterArah={-6} seed={2} gemetar={0.4} />
      </TepiCahaya>
      {/* tangan pucat dari air meraih kaki Udin */}
      <TepiCahaya id="tc-t" tebal={2} pendar={5}>
        <g transform="translate(470 1030) scale(1.6)">
          <path d="M 60 80 C 40 40 20 10 -6 -12 L -22 0 C 0 20 20 50 40 92 Z" fill="#b8c0b2" />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-10 + i * 3} ${-8 + i * 5} q ${-20 - 3 * i} -22 ${-40 - 2 * i} ${-8 + 3 * i}`} stroke="#b8c0b2" strokeWidth={8 - i * 0.6} strokeLinecap="round" fill="none" />)}
        </g>
      </TepiCahaya>
      <Tetes x={440} y={1010} t={t} h={60} n={3} sebar={30} s={0.7} />
      {/* layar HP besar melayang: panggilan masuk dari JAKA */}
      <TepiCahaya id="tc-hp" tebal={2} pendar={8}><HP x={820} y={640} s={0.9} rot={10} t={t} layar="panggil" pendar={1.2} /></TepiCahaya>
      {/* bawah gelap untuk teks */}
      <defs><linearGradient id="sp-b" x1="0" y1="980" x2="0" y2="1920" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#050304" stopOpacity={0} /><stop offset="0.18" stopColor="#050304" stopOpacity={0.85} /><stop offset="1" stopColor="#050304" /></linearGradient></defs>
      <rect x={0} y={980} width={W} height={940} fill="url(#sp-b)" />
      {/* teks */}
      <g fontFamily="SE, 'Special Elite'" textAnchor="middle">
        <rect x={cx - TEKS.lencana.kotak.w / 2} y={TEKS.lencana.kotak.y} width={TEKS.lencana.kotak.w} height={TEKS.lencana.kotak.h} fill="none" stroke="#e8c890" strokeWidth={3} />
        <text x={cx} y={TEKS.lencana.y} fontSize={TEKS.lencana.fs} letterSpacing={TEKS.lencana.ls} fill="#e8c890">{TEKS.lencana.isi}</text>
        {TEKS.judul.map((j) => <text key={j.isi} x={cx} y={j.y} fontSize={TEKS.judulFs} letterSpacing={TEKS.judulLs} fill="#fff4e0" stroke="#000" strokeWidth={2} paintOrder="stroke">{j.isi}</text>)}
        <rect x={cx - garisW / 2} y={TEKS.garisY} width={garisW} height={3} fill="#c8402a" />
        <text x={cx} y={TEKS.tagline.y} fontSize={TEKS.tagline.fs} letterSpacing={TEKS.tagline.ls} fill="#d8c8b0" fontStyle="italic">{TEKS.tagline.isi}</text>
      </g>
      {/* panduan area aman (tidak tergambar): AMAN */}
      <rect x={AMAN.x} y={AMAN.y} width={AMAN.w} height={AMAN.h} fill="none" stroke="none" />
    </svg>
  </AbsoluteFill>);
};
