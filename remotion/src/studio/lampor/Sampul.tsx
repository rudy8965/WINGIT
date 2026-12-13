import React from 'react';
import { AbsoluteFill, staticFile } from 'remotion';
import { PL, Lapis, Kabut, KainLayar, TepiCahaya, HITAM, R, Obor, Cahaya, Teplok } from './alat';
import { LangitL, Gunung, Rimbun, Nyiur, RumahLimasan, JalanKampung, Keranda, PosRonda } from './desa';
import { Sosok, Pentung } from './sosok';

// Sampul "Lampor": ilustrasi sendiri (bukan potongan adegan). Judul Special Elite, tokoh bergaris tepi putih tipis bercahaya.
// Jalan kampung tengah malam: keranda hitam melayang diiringi obor, perempuan berambut panjang menunjuk ke arahnya,
// Jamin di depan pos ronda menggenggam pentung.
export const SampulLamporIsi: React.FC<{ font?: string }> = ({ font = 'SE' }) => { const pal = PL.larut, t = 3.3, gy = 1120;
  return (<g>
    <LangitL pal={pal} t={t} sumber={[540, 560]} r={120} bulan bintang={1} awan={1.3} />
    <Lapis blur={3}><Gunung y={gy - 40} c={pal.lapis[0]} seed={6} puncak={520} tinggi={360} /></Lapis>
    <Kabut y={gy - 40} c={pal.kabut} op={0.35} t={t} />
    <Lapis blur={1.2}><Rimbun y={gy + 10} c={pal.lapis[1]} t={t} seed={8} tinggi={170} />
      <RumahLimasan x={170} y={gy + 40} s={0.32} c={pal.lapis[2]} t={t} seed={1} /><RumahLimasan x={930} y={gy + 40} s={0.32} c={pal.lapis[2]} t={t} seed={2} balik /></Lapis>
    <JalanKampung y0={gy} y1={1920} vx={540} c={pal.tanah} terang="#ff9a50" t={t} lebar={1400} />
    {/* rombongan obor kecil di belakang keranda */}
    {Array.from({ length: 5 }, (_, i) => { const x = 380 + i * 80, y = gy + 40 + (i % 2) * 6; return <g key={i}><Sosok jenis="pengiring" x={x} y={y} s={0.11} t={t + i} dir={-1} layang={40} seed={i} />{i % 2 === 0 && <g><Obor x={x + 14} y={y - 70} s={0.25} t={t} seed={i} /><Cahaya x={x + 14} y={y - 160} r={110} t={t} seed={i} /></g>}</g>; })}
    <Cahaya x={540} y={820} r={520} t={t} seed={4} c="#ff8a40" op={0.8} />
    <Keranda x={560} y={870} s={0.95} c={HITAM} t={t} rot={-4} pikul={false} kilau="#ffb060" />
    <Kabut y={gy + 120} c={pal.kabut} op={0.35} t={t + 20} tebal={140} />
    {/* perempuan di tengah jalan, setengah menoleh, menunjuk ke keranda */}
    <TepiCahaya tebal={2.5}><Sosok jenis="perempuan" x={600} y={1420} s={0.5} t={t} dir={-1} noleh={0.45} seed={8} angin={1.5} lenganB={[-125, 10]} angguk={6} /></TepiCahaya>
    {/* Jamin di depan pos ronda kiri, membelakangi kamera */}
    <PosRonda x={140} y={1700} s={0.95} c={HITAM} t={t} lampu={1} />
    <TepiCahaya tebal={3}><Sosok jenis="jamin" x={300} y={1720} s={0.66} t={t} dir={1} noleh={0.85} seed={1} angguk={-4} bawaA={<Pentung />} lenganA={[30, 60]} /></TepiCahaya>
    <Nyiur x={1000} y={1760} s={1.5} c={HITAM} t={t} condong={-8} />
    {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={R(i, 1) * 1080} cy={900 + R(i, 2) * 500} r={2 + R(i, 3) * 2} fill="#ffcf8a" opacity={0.25 + R(i, 4) * 0.35} />)}
    <rect y={1700} width={1080} height={300} fill="#050302" />
    <defs><linearGradient id="sl-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#050302" stopOpacity="0.85" /><stop offset="0.22" stopColor="#050302" stopOpacity="0" /><stop offset="0.82" stopColor="#050302" stopOpacity="0" /><stop offset="0.9" stopColor="#050302" stopOpacity="0.92" /></linearGradient></defs>
    <rect width={1080} height={1920} fill="url(#sl-g)" />
    <KainLayar op={0.14} />
    <text x={540} y={300} textAnchor="middle" fontFamily={font} fontSize={190} letterSpacing={18} fill="#F1E2C4">LAMPOR</text>
    <text x={540} y={1800} textAnchor="middle" fontFamily={font} fontSize={46} letterSpacing={6} fill="#E9A453">JANGAN BUKA PINTU</text>
    <text x={540} y={1862} textAnchor="middle" fontFamily={font} fontSize={46} letterSpacing={6} fill="#E9A453">MALAM INI</text>
    {void Teplok}
  </g>); };

export const SampulLampor: React.FC = () => (<AbsoluteFill style={{ background: '#050302' }}>
  <style>{`@font-face{font-family:'SE';src:url(${staticFile('fonts/special-elite.woff2')});}`}</style>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920"><SampulLamporIsi /></svg>
</AbsoluteFill>);
