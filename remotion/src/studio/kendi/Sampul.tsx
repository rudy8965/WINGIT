import React from 'react';
import { AbsoluteFill, staticFile } from 'remotion';
import { Tokoh } from '../../kelir/tokoh';
import { PAL, Langit, Bukit, Kabut, Kelapa, Pisang, RumahPanggung, Tanah, Kendi, Selendang, BersamaTokoh, GarisCahaya } from '../aset';

// Sampul khas WINGIT (bukan potongan adegan): ilustrasi sendiri, judul Special Elite, tokoh bergaris tepi putih tipis bercahaya.
export const SampulKendi: React.FC = () => { const pal = PAL.amber, t = 1.3; return (<AbsoluteFill style={{ background: '#050302' }}>
  <style>{`@font-face{font-family:'SE';src:url(${staticFile('fonts/special-elite.woff2')});}`}</style>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920">
    <Langit pal={pal} bulan={[760, 470]} H={1500} t={t} />
    <Bukit pal={pal} y={980} lapis={0} seed={3} tinggi={200} /><Kabut y={1010} c={pal.kabut} op={0.3} t={t} />
    <Bukit pal={pal} y={1140} lapis={1} seed={6} tinggi={140} />
    <Kelapa x={940} y={1300} s={0.8} c={pal.siluet[2]} condong={-9} t={t} /><Kelapa x={110} y={1320} s={0.9} c={pal.siluet[2]} condong={9} t={t} />
    <RumahPanggung x={690} y={1380} s={0.72} c={pal.siluet[3]} t={t} />
    <Pisang x={1010} y={1400} s={0.9} c={pal.siluet[3]} t={t} />
    <Tanah y={1380} c={pal.siluet[3]} t={t} />
    <GarisCahaya tebal={3}><Tokoh x={330} y={1560} s={0.62} t={t} w rambut="uban" umur={72} tall={0.94} dir={1} lean={10} arm={[40, 46]} rim={false} /><BersamaTokoh x={330} y={1560} s={0.62} dir={1} tall={0.94}><Selendang t={t} /></BersamaTokoh></GarisCahaya>
    <GarisCahaya tebal={3}><Kendi x={520} y={1560} s={0.72} c="#140a05" kilau="#cfe0ff" /></GarisCahaya>
    <rect y={1560} width={1080} height={360} fill="#050302" />
    <defs><linearGradient id="sk-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#050302" stopOpacity="0.85" /><stop offset="0.25" stopColor="#050302" stopOpacity="0" /></linearGradient></defs>
    <rect width={1080} height={1920} fill="url(#sk-g)" />
    <text x={540} y={210} textAnchor="middle" fontFamily="SE" fontSize={92} letterSpacing={4} fill="#F1E2C4">KENDI DI</text>
    <text x={540} y={320} textAnchor="middle" fontFamily="SE" fontSize={92} letterSpacing={4} fill="#F1E2C4">DEPAN TANGGA</text>
    <text x={540} y={1720} textAnchor="middle" fontFamily="SE" fontSize={150} fill="#E9A453">1</text>
    <text x={540} y={1800} textAnchor="middle" fontFamily="SE" fontSize={40} letterSpacing={6} fill="#E3CFA8">YANG LEWAT</text>
  </svg>
</AbsoluteFill>); };
