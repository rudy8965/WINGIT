import React from 'react';
import { AbsoluteFill, staticFile } from 'remotion';
import { Pendar } from '../visual/cahaya';
import { R } from '../visual/alat';
import { HITAM, SU_MAGHRIB, Langit, Burung, KampungJauh, RumpunBambu, Halaman, Rumput, KainGantung, KAIN_BAYI, Kabut } from './alam';
import { RumahPapan } from './rumah';
import { Orang } from './tokoh';

// Sampul "Kain Bayi Saat Maghrib": ilustrasi sendiri (bukan potongan adegan). Langit maghrib merah, tali jemuran
// melintang dengan kain bayi besar; di balik kain berdiri perempuan berambut panjang, tangannya menarik satu bedong.
// Rani menggendong bayi di kiri bawah, menoleh ke jemuran. Tokoh bergaris tepi putih tipis bercahaya. Judul Special Elite.

/** area aman Shorts 1080x1920 (sama dengan sampul lain): x 65..907, y 154..1498. Teks dipusatkan di x 540 dan lebarnya
 *  dijaga <= 734 px supaya ujung kanan tetap di dalam 907. Lebar diukur dari metrik Special Elite asli. */
export const TEKS_SAMPUL_KB = {
  bagian: { isi: 'BAGIAN 1', y: 1022, fs: 32, ls: 10 },
  lencana: { isi: 'KAIN BAYI', y: 1100, fs: 50, ls: 12, kotak: { y: 1048, w: 400, h: 72 } },
  judul: [{ isi: 'JANGAN DI LUAR', y: 1230 }, { isi: 'SAAT MAGHRIB', y: 1336 }],
  judulFs: 84, judulLs: 5, garisY: 1394,
  tagline: { isi: 'Nanti Ibu yang ambil.', y: 1468, fs: 46, ls: 3 },
};

/** garis tepi putih tipis yang berpendar (dibuat baru untuk sampul ini) */
const TepiCahaya: React.FC<{ id: string; tebal?: number; pendar?: number; children: React.ReactNode }> = ({ id, tebal = 2, pendar = 6, children }) => (<g>
  <defs>
    <filter id={id} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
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

export const SampulKainBayiIsi: React.FC<{ font?: string }> = ({ font = "SE, 'Special Elite'" }) => {
  const t = 2.3, T = TEKS_SAMPUL_KB, cx = 540, lx = 560, ly = 900;
  const tali = (x: number) => 590 - 0.00012 * (x - 540) ** 2;
  const kain = [KAIN_BAYI[0], KAIN_BAYI[1], KAIN_BAYI[4], KAIN_BAYI[2]];
  const xs = [90, 380, 620, 930];
  return (<g>
    <Langit su={SU_MAGHRIB} lx={lx} ly={ly} t={t} awan={0.5} seed={11} />
    <Pendar x={lx} y={ly} r={900} c="#ff8a4a" t={t} op={0.5} />
    <Burung t={t} x={760} y={300} n={5} kelelawar seed={4} s={1.3} />
    <KampungJauh t={t} y={940} s={1.3} c="#3a1418" lampu={1} masjidX={820} seed={2} />
    <Kabut t={t} y={930} op={0.35} c="#d87a60" />
    <RumpunBambu t={t} x={-40} y={1060} s={1.3} c="#140606" seed={3} n={10} kuat={0.2} />
    <Halaman y={1000} lx={lx} c="#2a1210" />
    <RumahPapan x={1000} y={1100} s={0.55} t={t} c="#100605" lampu={0.8} pintu={0.2} lx={lx} />
    {/* perempuan di balik jemuran: kepalanya di atas tali, badannya tertutup bedong besar, tangan mencengkeram tali */}
    <TepiCahaya id="skb-lastri" tebal={1.6} pendar={7}>
      <Orang t={t} jenis="lastri" x={610} y={1090} s={0.7} dir={-1} c="#0a0404" angin={0.15}
        pose={{ A: { b: 0, s: 0, g: 0, h: 'cakar', ke: [0.5, -0.14], ga: 175 }, B: { b: 4, s: 8, g: 0, h: 'santai' }, angguk: 12, miring: -6, condong: 8 }} />
    </TepiCahaya>
    {/* tali jemuran dan kain bayi besar */}
    <path d={`M -40 ${tali(-40)} Q 540 ${tali(540) + 40} 1120 ${tali(1120)}`} stroke={HITAM} strokeWidth={7} fill="none" />
    {kain.map((k, i) => <KainGantung key={i} x={xs[i]} y={tali(xs[i])} k={{ ...k, w: i === 2 ? 1.25 : 1.1 }} s={i === 2 ? 2.45 : 1.7} t={t + i} sway={i === 2 ? -8 : 6 * Math.sin(i * 1.7)} flut={i === 2 ? 2.2 : 0.8}
      lx={lx} ly={ly} terang={0.85} tarik={i === 2 ? 0.35 : 0} />)}
    {/* Rani menggendong bayi di depan kiri, menoleh ke jemuran */}
    <TepiCahaya id="skb-rani" tebal={1.8} pendar={6}>
      <Orang t={t} jenis="rani" x={175} y={1310} s={0.78} dir={-1} toleh={1} gendong c={HITAM}
        pose={{ A: { b: 0, s: 0, g: 0, h: 'terbuka', ke: [0.36, 0.5], ga: 120 }, B: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.3, 0.46], ga: 110 }, angguk: -4, miring: 0, condong: -4 }} />
    </TepiCahaya>
    <Rumput t={t} x0={-20} x1={1100} y={1180} h={90} c="#0a0403" seed={6} />
    {/* bawah gelap untuk teks */}
    <defs>
      <linearGradient id="skb-bwh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#050202" stopOpacity={0} /><stop offset="0.25" stopColor="#050202" stopOpacity={0.88} /><stop offset="1" stopColor="#050202" stopOpacity={1} /></linearGradient>
      <radialGradient id="skb-vin" cx="0.5" cy="0.42" r="0.75"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.75} /></radialGradient>
      <linearGradient id="skb-jd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff0d0" /><stop offset="1" stopColor="#f0a860" /></linearGradient>
      <linearGradient id="skb-lc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a1a14" /><stop offset="1" stopColor="#4a0a08" /></linearGradient>
      <linearGradient id="skb-gs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#b88a58" stopOpacity="0" /><stop offset="1" stopColor="#b88a58" stopOpacity="1" /></linearGradient>
      <filter id="skb-pj" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation={10} /></filter>
      <filter id="skb-grain" x="0" y="0" width="1080" height="1920" filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={5} /><feColorMatrix type="saturate" values="0" /></filter>
    </defs>
    <rect x={0} y={1000} width={1080} height={920} fill="url(#skb-bwh)" />
    <rect width={1080} height={1920} fill="url(#skb-vin)" />
    <rect width={1080} height={1920} filter="url(#skb-grain)" opacity={0.06} />
    {/* debu senja */}
    {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={80 + R(i, 1) * 920} cy={200 + R(i, 2) * 800} r={1 + 2 * R(i, 3)} fill="#ffd8a8" opacity={0.25 + 0.3 * R(i, 4)} />)}
    {/* nomor bagian */}
    <text x={cx + T.bagian.ls / 2} y={T.bagian.y} textAnchor="middle" fontFamily={font} fontSize={T.bagian.fs} letterSpacing={T.bagian.ls} fill="#E8C890" stroke="#0a0503" strokeWidth={1.5} paintOrder="stroke">{T.bagian.isi}</text>
    {/* lencana */}
    <rect x={cx - T.lencana.kotak.w / 2} y={T.lencana.kotak.y} width={T.lencana.kotak.w} height={T.lencana.kotak.h} rx={4} fill="url(#skb-lc)" stroke="#d9a860" strokeWidth={2.5} />
    <rect x={cx - T.lencana.kotak.w / 2 + 6} y={T.lencana.kotak.y + 6} width={T.lencana.kotak.w - 12} height={T.lencana.kotak.h - 12} rx={2} fill="none" stroke="#d9a860" strokeOpacity={0.45} strokeWidth={1.2} />
    <text x={cx + T.lencana.ls / 2} y={T.lencana.y} textAnchor="middle" fontFamily={font} fontSize={T.lencana.fs} letterSpacing={T.lencana.ls} fill="#F6E8C8">{T.lencana.isi}</text>
    {T.judul.map((j) => <g key={j.isi}>
      <text x={cx + T.judulLs / 2} y={j.y} textAnchor="middle" fontFamily={font} fontSize={T.judulFs} letterSpacing={T.judulLs} fill="#ff9a60" opacity={0.3} filter="url(#skb-pj)">{j.isi}</text>
      <text x={cx + T.judulLs / 2 + 4} y={j.y + 6} textAnchor="middle" fontFamily={font} fontSize={T.judulFs} letterSpacing={T.judulLs} fill="#000" opacity={0.75}>{j.isi}</text>
      <text x={cx + T.judulLs / 2} y={j.y} textAnchor="middle" fontFamily={font} fontSize={T.judulFs} letterSpacing={T.judulLs} fill="url(#skb-jd)" stroke="#1a0a06" strokeWidth={2} paintOrder="stroke">{j.isi}</text>
    </g>)}
    <rect x={cx - 230} y={T.garisY - 1} width={190} height={2} fill="url(#skb-gs)" />
    <rect x={cx + 40} y={T.garisY - 1} width={190} height={2} fill="url(#skb-gs)" transform={`rotate(180 ${cx + 135} ${T.garisY})`} />
    <rect x={cx - 11} y={T.garisY - 11} width={22} height={22} fill="#c0281e" stroke="#e8b070" strokeWidth={1.2} transform={`rotate(45 ${cx} ${T.garisY})`} />
    <text x={cx + T.tagline.ls / 2} y={T.tagline.y} textAnchor="middle" fontFamily={font} fontSize={T.tagline.fs} letterSpacing={T.tagline.ls} fill="#DCC6A0" stroke="#0a0503" strokeWidth={1.5} paintOrder="stroke"
      transform={`translate(${Math.tan((10 * Math.PI) / 180) * T.tagline.y} 0) skewX(-10)`}>{T.tagline.isi}</text>
  </g>);
};

export const SampulKainBayi: React.FC = () => (<AbsoluteFill style={{ background: '#050302' }}>
  <style>{`@font-face{font-family:'SE';src:url(${staticFile('fonts/special-elite.woff2')});}`}</style>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920"><SampulKainBayiIsi /></svg>
</AbsoluteFill>);
