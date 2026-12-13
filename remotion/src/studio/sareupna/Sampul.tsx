import React from 'react';
import { AbsoluteFill, staticFile } from 'remotion';
import { PS, Lapis, Kabut, Pendar, KainLayar, TepiCahaya, HITAM, R } from './alat';
import { Langit, Bukit, Sawah, Pematang, RumpunBambu, Kelapa, RumahSunda, Layangan, Kelelawar } from './dunia';
import { Orang } from './orang';

// Sampul "Layangan Sareupna": ilustrasi sendiri (bukan potongan adegan). Judul Special Elite, tokoh bergaris tepi putih tipis bercahaya.
export const SampulSareupnaIsi: React.FC<{ font?: string }> = ({ font = 'SE' }) => { const pal = PS.senja, t = 2.1, gy = 1390;
  return (<g>
    <Langit pal={pal} mh={[300, 1180]} rMh={92} t={t} awan={1.3} />
    {Array.from({ length: 7 }, (_, i) => <Kelelawar key={i} x={120 + R(i, 1) * 820} y={560 + R(i, 2) * 300} s={0.6 + R(i, 3) * 0.6} t={t + i} c={pal.lapis[3]} seed={i} />)}
    <Lapis blur={2.5}><Bukit y={1150} c={pal.lapis[0]} seed={4} tinggi={200} t={t} /></Lapis>
    <Kabut y={1170} c={pal.kabut} op={0.35} t={t} />
    <Lapis blur={1.2}><Bukit y={1230} c={pal.lapis[1]} seed={9} tinggi={120} t={t} /></Lapis>
    <Lapis blur={0.6}><RumahSunda x={210} y={1265} s={0.38} c={pal.lapis[2]} t={t} pintu={1} /><Kelapa x={90} y={1270} s={0.5} c={pal.lapis[2]} t={t} condong={8} /></Lapis>
    <Sawah pal={pal} y0={1260} y1={gy} t={t} />
    {/* rumpun bambu besar di kanan, perempuan berkebaya di bawahnya memegang layangan */}
    <RumpunBambu x={790} y={gy + 6} s={1.25} c={pal.lapis[3]} t={t} seed={31} n={24} />
    <Pendar x={700} y={gy - 380} r={380} c="#ff9a48" op={0.35} />
    <TepiCahaya tebal={2.5}><Orang jenis="hantu" x={700} y={gy + 4} s={0.5} t={t} dir={-1} noleh={0.5} angguk={14} condong={3} lenganA={[34, 10]} lenganB={[-8, 4]} seed={11} /></TepiCahaya>
    <Layangan x={575} y={gy - 175} s={0.5} t={t} rot={-25} tembus={0.85} buntut={0.5} />
    <path d={`M 580 ${gy - 80} C 560 ${gy + 40} 520 ${gy + 120} 330 ${gy + 230}`} stroke={HITAM} strokeWidth={2.5} fill="none" />
    <rect y={gy + 6} width={1080} height={600} fill={pal.lapis[3]} />
    <Pematang y={gy + 6} c={pal.lapis[3]} t={t} rumput={1.2} />
    {/* Dadan di depan kiri, membelakangi kamera, menatap sosok itu */}
    <TepiCahaya tebal={3}><Orang jenis="anak" x={290} y={1700} s={0.62} t={t} dir={1} noleh={0.2} angguk={-6} lenganA={[12, 20]} lenganB={[-10, 10]} seed={2} /></TepiCahaya>
    <rect y={1690} width={1080} height={300} fill="#050302" />
    <defs><linearGradient id="ss-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#050302" stopOpacity="0.85" /><stop offset="0.25" stopColor="#050302" stopOpacity="0" /><stop offset="0.82" stopColor="#050302" stopOpacity="0" /><stop offset="0.9" stopColor="#050302" stopOpacity="0.9" /></linearGradient></defs>
    <rect width={1080} height={1920} fill="url(#ss-g)" />
    <KainLayar op={0.14} />
    <text x={540} y={220} textAnchor="middle" fontFamily={font} fontSize={112} letterSpacing={6} fill="#F1E2C4">LAYANGAN</text>
    <text x={540} y={345} textAnchor="middle" fontFamily={font} fontSize={112} letterSpacing={6} fill="#F1E2C4">SAREUPNA</text>
    <text x={540} y={1800} textAnchor="middle" fontFamily={font} fontSize={44} letterSpacing={6} fill="#E9A453">YANG MEMANGGIL BELUM</text>
    <text x={540} y={1860} textAnchor="middle" fontFamily={font} fontSize={44} letterSpacing={6} fill="#E9A453">TENTU MANUSIA</text>
  </g>); };

export const SampulSareupna: React.FC = () => (<AbsoluteFill style={{ background: '#050302' }}>
  <style>{`@font-face{font-family:'SE';src:url(${staticFile('fonts/special-elite.woff2')});}`}</style>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920"><SampulSareupnaIsi /></svg>
</AbsoluteFill>);
