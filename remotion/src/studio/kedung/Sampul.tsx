import React from 'react';
import { AbsoluteFill, staticFile } from 'remotion';
import { R } from '../visual/alat';
import { Pendar } from '../visual/cahaya';
import { HITAM, SU_LUAR, Langit, Batu, AirKedung, Riak, Kabut, Rumput, Pakis, Bambu, PohonTua, TanahDepan, ApiObor } from './alam';
import { Orang, PerempuanBasah, POSE_OBOR, titikObor } from './tokoh';
import { WajahBasah } from './wajah';
import { GelangRambut } from './rumah';

// Sampul "Kedung: Mayat yang Selalu Kembali": ilustrasi sendiri (bukan potongan adegan). Judul Special Elite,
// tokoh bergaris tepi putih tipis bercahaya. Tiga wajah perempuan yang sama muncul samar dari kabut di atas kedung malam;
// di tengah air berdiri perempuan basah berambut panjang; di tepi depan Jaka membawa obor, gelang berlilit rambut tersangkut di batu.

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

export const SampulKedungIsi: React.FC<{ font?: string }> = ({ font = 'SE' }) => {
  const t = 3.1, air = 1180, jx = 250, jy = 1700, js = 0.5, [ox, oy] = titikObor(jx, jy, js, 1);
  return (<g>
    <Langit su={SU_LUAR} lx={540} ly={520} r={1500} t={t} awan={0.5} seed={4} />
    {/* tiga wajah yang sama, memudar ke kabut */}
    <defs>
      <linearGradient id="skd-mk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.2" stopColor="#fff" stopOpacity="0.9" /><stop offset="0.65" stopColor="#fff" stopOpacity="0.8" /><stop offset="0.95" stopColor="#fff" stopOpacity="0" /></linearGradient>
      <mask id="skd-m"><rect x={0} y={420} width={1080} height={700} fill="url(#skd-mk)" /></mask>
      <radialGradient id="skd-v" cx="0.5" cy="0.45" r="0.65"><stop offset="0.5" stopColor="#050302" stopOpacity="0" /><stop offset="1" stopColor="#050302" stopOpacity="0.85" /></radialGradient>
    </defs>
    <g mask="url(#skd-m)">
      {[-1, 0, 1].map((i) => <WajahBasah key={i} x={540 + i * 330} y={830 + (i === 0 ? -30 : 20)} s={0.44} t={t + i * 0.2} seed={11} lampu={i < 0 ? -1 : 1} senyum={0.75} pucat={0.95} kusut={0.5} kedipan={false} lirik={-i * 0.35} terang={1.15} />)}
      <rect width={1080} height={1920} fill="#2a3a34" opacity={0.18} style={{ mixBlendMode: 'multiply' }} />
    </g>
    <rect width={1080} height={1300} fill="url(#skd-v)" />
    <Kabut t={t} y={air - 90} op={0.55} c="#b8a898" seed={2} />
    {/* tepi kedung jauh: rumpun bambu dan pohon tua */}
    <Bambu t={t} x={90} y={air + 10} s={0.55} c="#120806" seed={3} n={8} />
    <PohonTua t={t} x={1090} y={air + 20} s={0.38} c="#0f0705" seed={6} sisi={-1} akar={6} />
    <AirKedung t={t} y0={air} y1={1920} lx={540} terang={0.7} pusar={[640, 1420]} warna={['#c88a5a', '#3e2a26', '#0a0808']} seed={3} daun={5} />
    <Riak x={640} y={1430} t={t} t0={0} n={4} s={1.5} c="#ffd8a8" />
    {/* perempuan basah berdiri di tengah kedung */}
    <TepiPutih id="skd-p" tebal={2} pendar={5}>
      <PerempuanBasah x={640} y={1440} s={0.55} t={t} seed={4} miring={4} c="#0b0604" />
    </TepiPutih>
    <Batu x={820} y={1560} w={300} h={130} seed={8} lx={ox} ly={oy} basah={0.8} />
    {/* tepi depan: Jaka membawa obor */}
    <TanahDepan y={1640} t={t} seed={5} tinggi={120} />
    <Pendar x={ox} y={oy} r={520} c="#ffb064" op={0.55} />
    <TepiPutih id="skd-j" tebal={2.2} pendar={6}>
      <Orang x={jx} y={jy} s={js} t={t} dir={1} jenis="jaka" bawa="obor" pose={POSE_OBOR} angguk={-6} condong={4} seed={2} pendar={0.8} />
    </TepiPutih>
    <ApiObor x={ox} y={oy} t={t} s={0.7} pendar={0.8} />
    {/* gelang berlilit rambut tersangkut di batu depan */}
    <Batu x={760} y={1830} w={360} h={150} seed={12} lx={ox} ly={oy} basah={0.9} />
    <defs><clipPath id="skd-kg"><rect x={0} y={1330} width={1080} height={590} /></clipPath></defs>
    <g clipPath="url(#skd-kg)">
      <TepiPutih id="skd-g" tebal={1.6} pendar={4}>
        <GelangRambut x={800} y={1600} s={0.62} t={t} lilit={1} />
      </TepiPutih>
    </g>
    <Pakis t={t} x={40} y={1920} s={0.9} c={HITAM} seed={3} />
    <Rumput t={t} x0={-20} x1={1100} y={1920} h={70} n={60} c={HITAM} seed={9} />
    {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={R(i, 21) * 1080} cy={1180 + R(i, 22) * 500} r={1.5 + R(i, 23) * 2} fill="#ffd8a8" opacity={0.15 + R(i, 24) * 0.3} />)}
    <defs><linearGradient id="skd-g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#050302" stopOpacity="0.92" /><stop offset="0.2" stopColor="#050302" stopOpacity="0" /><stop offset="0.86" stopColor="#050302" stopOpacity="0" /><stop offset="0.93" stopColor="#050302" stopOpacity="0.95" /></linearGradient></defs>
    <rect width={1080} height={1920} fill="url(#skd-g2)" />
    <text x={540} y={270} textAnchor="middle" fontFamily={font} fontSize={200} letterSpacing={18} fill="#F1E2C4">KEDUNG</text>
    <text x={540} y={362} textAnchor="middle" fontFamily={font} fontSize={58} letterSpacing={7} fill="#F1E2C4">MAYAT YANG SELALU KEMBALI</text>
    <text x={540} y={1850} textAnchor="middle" fontFamily={font} fontSize={56} letterSpacing={6} fill="#E9A453">WAJAHNYA SELALU SAMA</text>
  </g>);
};

export const SampulKedung: React.FC = () => (<AbsoluteFill style={{ background: '#050302' }}>
  <style>{`@font-face{font-family:'SE';src:url(${staticFile('fonts/special-elite.woff2')});}`}</style>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920"><SampulKedungIsi /></svg>
</AbsoluteFill>);
