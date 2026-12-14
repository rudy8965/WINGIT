import React from 'react';
import { AbsoluteFill, staticFile } from 'remotion';
import { PK, R, Lapis, Kabut, KainLayar, TepiCahaya, HITAM, Sinar, Senthir } from './alat';
import { Sosok, Cangkul } from './tokoh';
import { Langit, Bukit, Rimbun, Nangka, Kubur, Lubang, RumahKayu, Rumput, Kunang } from './tempat';
import { WajahIbu } from './dekat';

// Sampul "Kuburan di Belakang Rumah": ilustrasi sendiri (bukan potongan adegan). Judul Special Elite, tokoh bergaris tepi
// putih tipis bercahaya. Wajah Ibu yang setengah berubah menjulang samar di langit malam; di bawahnya kebun belakang:
// Pak Sastro menggali di bawah nangka diterangi senthir, tiga gundukan kubur kecil, Wawan mengintip dari balik rumah.
export const SampulSastroIsi: React.FC<{ font?: string }> = ({ font = 'SE' }) => { const pal = PK.malam, t = 2.4, gy = 1360;
  return (<g>
    <Langit pal={pal} t={t} bulan={[180, 520]} bintang={0.8} awan={1.2} />
    {/* wajah Ibu menjulang samar, memudar ke bawah */}
    <defs>
      <linearGradient id="ss-mk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.18" stopColor="#fff" stopOpacity="0.95" /><stop offset="0.62" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.9" stopColor="#fff" stopOpacity="0" /></linearGradient>
      <mask id="ss-m"><rect x={0} y={300} width={1080} height={1000} fill="url(#ss-mk)" /></mask>
      <radialGradient id="ss-v" cx="0.62" cy="0.42" r="0.6"><stop offset="0.45" stopColor="#050302" stopOpacity="0" /><stop offset="1" stopColor="#050302" stopOpacity="0.85" /></radialGradient>
    </defs>
    <g mask="url(#ss-m)" opacity={1}>
      <WajahIbu x={620} y={800} s={1.15} t={t} senyum={0.8} ubah={0.55} lirik={-0.35} miring={-4} terang={0.75} />
      <rect width={1080} height={1920} fill="#1a2430" opacity={0.3} style={{ mixBlendMode: 'multiply' }} />
    </g>
    <rect width={1080} height={1400} fill="url(#ss-v)" />
    <Lapis blur={2.5}><Bukit y={gy - 70} c={pal.lapis[0]} seed={4} tinggi={150} /></Lapis>
    <Kabut y={gy - 60} c={pal.kabut} op={0.4} t={t} />
    <Lapis blur={1}><Rimbun y={gy - 20} c={pal.lapis[1]} t={t} seed={11} tinggi={140} />
      <RumahKayu x={930} y={gy + 10} s={0.36} t={t} c={pal.lapis[2]} buka={0.7} /></Lapis>
    <defs><linearGradient id="ss-t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={pal.tanah} /><stop offset="1" stopColor="#040201" /></linearGradient></defs>
    <rect y={gy} width={1080} height={1920 - gy} fill="url(#ss-t)" />
    <Sinar x={800} y={1480} r={620} t={t} seed={3} op={1.3} />
    <Nangka x={60} y={gy + 60} s={0.56} t={t} c={pal.lapis[3]} sorot={pal.sinar} arahSorot={1} />
    {[[150, gy + 150, 0.3], [290, gy + 172, 0.33], [440, gy + 196, 0.36]].map(([x, y, s], i) => <Kubur key={i} x={x} y={y} s={s} t={t} c={pal.lapis[3]} seed={i + 5} sorot={pal.sinar} />)}
    <Lubang x={640} y={gy + 230} s={1.05} />
    <TepiCahaya tebal={2.5}><Sosok jenis="sastro" x={610} y={gy + 300} s={0.44} t={t} dir={1} seed={3} lenganA={[150, 52]} lenganB={[142, 58]} condong={6} angguk={10} bawaA={<Cangkul pj={420} />} /></TepiCahaya>
    <Senthir x={820} y={gy + 236} s={1} t={t} seed={3} />
    {/* tanah galian menutup kaki Pak Sastro di dalam lubang */}
    <path d={`M 430 ${gy + 330} C 470 ${gy + 262} 560 ${gy + 238} 640 ${gy + 240} C 720 ${gy + 238} 800 ${gy + 256} 850 ${gy + 330} Z`} fill="#160904" />
    <path d={`M 470 ${gy + 290} C 520 ${gy + 252} 580 ${gy + 242} 640 ${gy + 242} C 700 ${gy + 242} 770 ${gy + 252} 810 ${gy + 282}`} stroke="#ff9a48" strokeOpacity={0.3} strokeWidth={4} fill="none" />
    {/* Wawan mengintip di sudut rumah */}
    <TepiCahaya tebal={2.5}><Sosok jenis="wawan" x={1000} y={gy + 330} s={0.42} t={t} dir={-1} noleh={0.5} seed={7} lenganA={[6, 10]} lenganB={[4, 8]} angguk={6} /></TepiCahaya>
    <Kunang t={t} x0={0} x1={1080} y0={gy - 250} y1={gy + 80} n={10} />
    <Rumput x0={-20} x1={1100} y={gy + 330} c={HITAM} t={t} h={60} n={70} seed={4} />
    {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={R(i, 11) * 1080} cy={1250 + R(i, 12) * 300} r={2 + R(i, 13) * 2} fill="#ffcf8a" opacity={0.2 + R(i, 14) * 0.3} />)}
    <rect y={1720} width={1080} height={200} fill="#050302" />
    <defs><linearGradient id="ss-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#050302" stopOpacity="0.9" /><stop offset="0.2" stopColor="#050302" stopOpacity="0" /><stop offset="0.84" stopColor="#050302" stopOpacity="0" /><stop offset="0.9" stopColor="#050302" stopOpacity="1" /></linearGradient></defs>
    <rect width={1080} height={1920} fill="url(#ss-g)" />
    <KainLayar op={0.14} />
    <text x={540} y={260} textAnchor="middle" fontFamily={font} fontSize={176} letterSpacing={14} fill="#F1E2C4">KUBURAN</text>
    <text x={540} y={350} textAnchor="middle" fontFamily={font} fontSize={64} letterSpacing={8} fill="#F1E2C4">DI BELAKANG RUMAH</text>
    <text x={540} y={1810} textAnchor="middle" fontFamily={font} fontSize={50} letterSpacing={5} fill="#E9A453">SEBENARNYA SIAPA</text>
    <text x={540} y={1872} textAnchor="middle" fontFamily={font} fontSize={50} letterSpacing={5} fill="#E9A453">YANG MAU DIKUBUR?</text>
  </g>); };

export const SampulSastro: React.FC = () => (<AbsoluteFill style={{ background: '#050302' }}>
  <style>{`@font-face{font-family:'SE';src:url(${staticFile('fonts/special-elite.woff2')});}`}</style>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920"><SampulSastroIsi /></svg>
</AbsoluteFill>);
