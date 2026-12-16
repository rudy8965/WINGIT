import React from 'react';
import { W, H, R, sn, cl, mix, uid, kedip } from '../visual/alat';
import { Api, Pendar, Teplok, Layar, Kabur } from '../visual/cahaya';
import { HITAM, TEPI, SU_DESA, SU_RUMAH, SU_BAKAR, LangitDesa, KabutRendah, RumahPapan, Bambu, Rumput, JalanTanah, PagarBambu, Gapura, mulus, gerumbul } from './alam';

// TEMPAT BARU untuk "Kentongan Tiga Kali": rumah Pak Rusman (luar dan dalam), lorong jalan desa untuk Darto berlari,
// desa dari atas bukit, dan desa yang terbakar tiga puluh tahun lalu (kenangan). Semua digambar baru di file ini.

type Pt = [number, number];

/** desa Wonokerto dari atas bukit: atap-atap berlapis, kabut di lembah, cahaya kecil pos ronda di tengah */
export const DesaBukit: React.FC<{ t: number; posNyala?: number; jendela?: number; L?: Pt }> = ({ t, posNyala = 1, jendela = 0.6, L = [560, 1260] }) => (<g>
  <LangitDesa t={t} lx={L[0]} ly={L[1]} r={1700} su={SU_DESA} bulan={[300, 360, 44]} awan={0.45} bintang={0.8} seed={8} />
  <path d={mulus([[-100, 1080], [200, 980], [460, 1040], [760, 960], [1180, 1020], [1180, 1300], [-100, 1300]])} fill="#1e1620" />
  <KabutRendah y={1150} t={t} op={0.5} c="#a094a0" tebal={140} seed={1} />
  {Array.from({ length: 22 }, (_, i) => { const row = Math.floor(i / 8), x = -40 + (i % 8) * 160 + 60 * R(i, 2) + row * 50, y = 1210 + row * 90, s = 0.14 + row * 0.05;
    return <RumahPapan key={i} x={x} y={y} s={s} t={t} c={['#1a1216', '#140e12', '#0e0a0c'][row]} seed={i} cahaya={R(i, 5) < jendela ? 0.5 : 0} tutup={0.85} tepiOp={0.12} />; })}
  {/* cahaya pos ronda di tengah desa */}
  <Pendar x={L[0]} y={L[1]} r={260} c="#ffa24c" t={t} op={0.8 * posNyala} />
  <circle cx={L[0]} cy={L[1]} r={5} fill="#fff0c0" opacity={posNyala * kedip(t, 3)} />
  {Array.from({ length: 10 }, (_, i) => <path key={i} d={mulus(gerumbul(-80 + i * 130, 1560 + 40 * R(i, 3), 110, 90, 10, i + 30, 0.3, true))} fill="#0a0708" />)}
  <Bambu x={60} y={1760} s={0.9} t={t} c="#060405" n={10} seed={3} condong={0.6} />
  <Bambu x={1040} y={1800} s={0.8} t={t} c="#060405" n={8} seed={7} condong={-0.6} />
  <Rumput x0={-60} x1={1140} y={1900} h={140} n={50} c="#050304" t={t} seed={2} />
</g>);

/** rumah warga dari dekat: jendela berdaun kayu menutup (tutup 0..1), cahaya di celah meredup, gapura desa di samping */
export const JendelaWarga: React.FC<{ t: number; tutup: number; redup?: number }> = ({ t, tutup, redup = 0 }) => {
  const L: Pt = [560, 900], cah = cl(1 - redup);
  return (<g>
    <LangitDesa t={t} lx={L[0]} ly={L[1]} r={1500} su={SU_DESA} bulan={[880, 260, 36]} awan={0.4} bintang={0.6} seed={4} />
    <Gapura x={190} y={1500} s={0.82} t={t} c="#120c0e" tepiOp={0.3} />
    <RumahPapan x={700} y={1560} s={1.25} t={t} c="#140c0c" seed={3} cahaya={cah} tutup={tutup} tepiOp={0.3} />
    <PagarBambu x0={-40} x1={420} y={1600} h={120} c="#0c0809" t={t} />
    <JalanTanah vx={300} vy={1500} y1={H + 40} lebar={1600} t={t} lx={L[0]} seed={4} />
    <Rumput x0={-60} x1={1140} y={1640} h={100} n={40} c="#080506" t={t} seed={6} />
  </g>);
};

/** pintu kayu dari dalam rumah: palang kayu didorong masuk, celah cahaya lampu luar meredup */
export const PintuPalang: React.FC<{ t: number; palang: number; redup?: number }> = ({ t, palang, redup = 0 }) => {
  const id = uid('pp'), luar = cl(1 - redup);
  return (<g>
    <Layar su={SU_RUMAH} lx={540} ly={700} r={1400} t={t} seed={5} tekstur={0.12} />
    {/* dinding papan */}
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 92} y={0} width={88} height={H} fill="#2a160c" opacity={0.5 + 0.2 * R(i, 3)} />)}
    {/* daun pintu dua papan, celah tengah bercahaya kebiruan dari luar */}
    <rect x={240} y={260} width={600} height={1420} fill="#1a0e08" />
    <rect x={536} y={260} width={8} height={1420} fill="#9fb0d0" opacity={0.6 * luar} />
    <Pendar x={540} y={900} r={260} c="#8fa0c8" t={t} op={0.35 * luar} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${270 + i * 74} 280 L ${270 + i * 74} 1660`} stroke="#000" strokeOpacity={0.4} strokeWidth={4} />)}
    {/* engsel dan gagang */}
    {[420, 1500].map((y) => <rect key={y} x={240} y={y} width={90} height={20} fill="#0a0604" />)}
    {/* kait palang di kedua sisi */}
    {[200, 820].map((x) => <path key={x} d={`M ${x} 900 L ${x + 60} 900 L ${x + 60} 980 L ${x} 980`} stroke="#0a0604" strokeWidth={14} fill="none" />)}
    {/* palang kayu didorong dari kanan */}
    <g transform={`translate(${mix(700, 0, palang)} 0)`}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a5a34" /><stop offset="0.4" stopColor="#3a2214" /><stop offset="1" stopColor="#140a06" /></linearGradient></defs>
      <rect x={160} y={904} width={760} height={70} rx={8} fill={`url(#${id})`} />
      <path d="M 170 910 L 910 910" stroke={TEPI} strokeOpacity={0.5} strokeWidth={4} />
    </g>
    {/* tangan yang mendorong palang */}
    <g transform={`translate(${mix(1100, 400 + 700 * 0, palang) - mix(0, 0, palang)} 0)`} opacity={cl(1 - palang * 0.4)}>
      <path d={`M ${mix(860, 900, palang)} 1000 C ${mix(900, 960, palang)} 960 1000 940 1180 980 L 1180 1060 C 1000 1040 ${mix(900, 960, palang)} 1040 ${mix(860, 900, palang)} 1000 Z`} fill="#1a0c06" transform={`translate(${-mix(0, 700, palang) * 0.0} 0)`} />
    </g>
    {/* teplok di dinding kiri sebagai sumber hangat */}
    <Teplok x={110} y={700} s={0.7} t={t} seed={4} />
  </g>);
};

/** lorong jalan desa malam: rumah tertutup di kiri-kanan, jalan menghilang ke tengah (untuk Darto berlari) */
export const LorongDesa: React.FC<{ t: number; geser?: number; L?: Pt; kabut?: number }> = ({ t, geser = 0, L = [540, 1200], kabut = 0.55 }) => (<g>
  <LangitDesa t={t} lx={L[0]} ly={L[1]} r={1300} su={SU_DESA} bulan={[540, 380, 40]} awan={0.4} bintang={0.6} seed={9} />
  <JalanTanah vx={540} vy={1180} y1={H + 40} lebar={2200} t={t} lx={L[0]} seed={8} />
  <KabutRendah y={1220} t={t} op={kabut} c="#9a8e98" tebal={160} seed={4} />
  {[0, 1, 2, 3].map((i) => { const u = ((i * 0.25 + geser) % 1 + 1) % 1, s = mix(0.18, 1.2, u * u), y = mix(1200, 2000, u * u);
    return <g key={i}>
      <RumahPapan x={540 - mix(140, 900, u * u)} y={y} s={s} t={t} c={u > 0.6 ? '#080506' : '#120c0e'} seed={i + 2} cahaya={0} tutup={1} tepiOp={0.15} />
      <RumahPapan x={540 + mix(140, 900, u * u)} y={y} s={s} t={t} c={u > 0.6 ? '#080506' : '#120c0e'} seed={i + 6} cahaya={0} tutup={1} dir={-1} tepiOp={0.15} />
    </g>; })}
  <Bambu x={-40} y={1260} s={0.6} t={t} c="#0c080a" n={7} seed={11} condong={0.5} />
  <Bambu x={1120} y={1250} s={0.6} t={t} c="#0c080a" n={7} seed={12} condong={-0.5} />
</g>);

/** rumah Pak Rusman dari luar: pintu terbuka, cahaya teplok tumpah ke halaman */
export const RumahRusmanLuar: React.FC<{ t: number; buka?: number }> = ({ t, buka = 1 }) => {
  const id = uid('rl'), L: Pt = [560, 1300];
  return (<g>
    <LangitDesa t={t} lx={L[0]} ly={L[1]} r={1400} su={SU_DESA} bulan={[260, 300, 40]} awan={0.4} bintang={0.6} seed={6} />
    <Bambu x={980} y={1300} s={0.9} t={t} c="#0c080a" n={9} seed={13} condong={-0.4} />
    <Bambu x={80} y={1290} s={0.7} t={t} c="#100a0c" n={7} seed={14} condong={0.4} />
    {/* rumah besar papan */}
    <g transform="translate(540 1500)">
      <path d="M -520 -520 L -380 -820 L 380 -820 L 520 -520 Z" fill="#0e0809" />
      <path d="M -520 -520 L -380 -820 L 380 -820" stroke={TEPI} strokeOpacity={0.2} strokeWidth={4} fill="none" />
      <rect x={-440} y={-530} width={880} height={530} fill="#140c0c" />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${-430 + i * 64} -520 L ${-430 + i * 64} -8`} stroke={TEPI} strokeOpacity={0.05} strokeWidth={3} />)}
      {/* pintu terbuka: ruang dalam terang, daun pintu terbuka ke dalam */}
      <defs><radialGradient id={id} cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor="#ffcf8a" /><stop offset="0.6" stopColor="#c06a30" /><stop offset="1" stopColor="#4a2010" /></radialGradient></defs>
      <rect x={-90} y={-400} width={180} height={400} fill={`url(#${id})`} opacity={buka} />
      <path d={`M -90 -400 L ${-90 + 120 * (1 - buka) + 20} -380 L ${-90 + 120 * (1 - buka) + 20} -14 L -90 0 Z`} fill="#0a0504" />
      {/* jendela tertutup dengan cahaya di celah */}
      {[-300, 300].map((x) => <g key={x}><rect x={x - 70} y={-380} width={140} height={150} fill="#0a0604" /><rect x={x - 2} y={-380} width={4} height={150} fill="#ffb868" opacity={0.6} /></g>)}
      <rect x={-470} y={-560} width={940} height={36} fill="#0e0809" />
      {[-460, 460].map((x) => <rect key={x} x={x - 12} y={-530} width={24} height={530} fill="#0e0809" />)}
      <path d="M -160 0 L 160 0 L 140 20 L -140 20 Z" fill="#0e0809" />
    </g>
    {/* cahaya pintu tumpah ke halaman */}
    <path d={`M 450 1520 L 630 1520 L ${mix(630, 900, buka)} ${H} L ${mix(450, 200, buka)} ${H} Z`} fill="#ffb060" opacity={0.22 * buka} />
    <Pendar x={540} y={1300} r={420} c="#ffa850" t={t} op={0.7 * buka} />
    <rect x={-100} y={1520} width={W + 200} height={H} fill="#0e0807" opacity={0.6} />
    <Rumput x0={-60} x1={360} y={1700} h={120} n={26} c="#060405" t={t} seed={3} />
    <Rumput x0={720} x1={1140} y={1720} h={120} n={26} c="#060405" t={t} seed={4} />
  </g>);
};

/** kursi kayu Pak Rusman */
export const KursiKayu: React.FC<{ x: number; y: number; s?: number; c?: string; tepiOp?: number }> = ({ x, y, s = 1, c = HITAM, tepiOp = 0.4 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
    <rect x={-150} y={-420} width={300} height={28} />
    <rect x={-140} y={-900} width={26} height={900} /><rect x={114} y={-900} width={26} height={480} />
    {[-760, -640].map((yy) => <rect key={yy} x={-140} y={yy} width={280} height={20} />)}
    <rect x={124} y={-420} width={22} height={420} />
    <rect x={-120} y={-160} width={260} height={14} />
    <path d="M -150 -420 L 150 -420" stroke={TEPI} strokeOpacity={tepiOp} strokeWidth={4} />
  </g>
);

/** ruang dalam rumah Pak Rusman: dinding gedek, tiang, meja kecil dengan teplok, kalender, pintu terbuka ke malam.
 *  (Tokoh digambar di luar komponen ini.) pintuX = sisi pintu, L = titik api teplok */
export const DALAM_L: Pt = [760, 1046];
export const RumahDalam: React.FC<{ t: number; padam?: number; bukaPintu?: number; depan?: React.ReactNode; tokoh?: React.ReactNode; pintu?: React.ReactNode }> = ({ t, padam = 0, bukaPintu = 1, depan, tokoh, pintu }) => {
  const id = uid('rd'), L = DALAM_L;
  return (<g>
    <Layar su={SU_RUMAH} lx={L[0]} ly={L[1]} r={1300} t={t} seed={7} tekstur={0.14} lantai={1560} />
    <defs><pattern id={id} width={40} height={40} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width={20} height={40} fill="#000" opacity={0.22} /></pattern>
      <radialGradient id={id + 'g'} cx={L[0]} cy={L[1]} r={900} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.75} /></radialGradient></defs>
    <rect x={0} y={0} width={W} height={1560} fill={`url(#${id})`} />
    {/* tiang dan balok */}
    <rect x={0} y={260} width={W} height={36} fill="#140a06" />
    {[40, 1020].map((x) => <rect key={x} x={x - 20} y={260} width={40} height={1300} fill="#140a06" />)}
    {/* pintu terbuka di kiri, malam kebiruan di luar */}
    <rect x={120} y={600} width={300} height={960} fill="#141826" />
    <g opacity={bukaPintu}>
      <rect x={130} y={610} width={280} height={940} fill="#1c2236" />
      <circle cx={330} cy={760} r={22} fill="#e8e4da" opacity={0.6} />
      {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={140 + R(i, 3) * 260} cy={640 + R(i, 4) * 300} r={1.5} fill="#e8e4da" opacity={0.5} />)}
      <path d={mulus([[130, 1300], [220, 1250], [330, 1290], [410, 1240], [410, 1550], [130, 1550]])} fill="#06070c" />
      {pintu}
    </g>
    <rect x={100} y={580} width={340} height={30} fill="#140a06" /><rect x={100} y={580} width={24} height={980} fill="#140a06" /><rect x={420} y={580} width={24} height={980} fill="#140a06" />
    {/* daun pintu terbuka ke dalam */}
    <path d={`M 444 600 L ${444 + 160 * bukaPintu} 640 L ${444 + 160 * bukaPintu} 1520 L 444 1560 Z`} fill="#1a0e08" />
    {/* kalender dan foto tua di dinding */}
    <rect x={560} y={560} width={120} height={170} fill="#c8b490" opacity={0.35} />
    <rect x={576} y={580} width={88} height={60} fill="#6a2a1a" opacity={0.4} />
    <rect x={850} y={520} width={110} height={140} fill="#0e0806" stroke="#5a4028" strokeWidth={6} />
    <ellipse cx={905} cy={580} rx={26} ry={34} fill="#3a2a1c" opacity={0.6} />
    {/* meja kecil dan teplok */}
    <rect x={640} y={1160} width={260} height={24} fill="#140a06" />
    <rect x={660} y={1184} width={18} height={376} fill="#140a06" /><rect x={862} y={1184} width={18} height={376} fill="#140a06" />
    <path d="M 640 1160 L 900 1160" stroke={TEPI} strokeOpacity={0.5 * (1 - padam)} strokeWidth={4} />
    {padam < 1 ? <Teplok x={L[0]} y={1160} s={0.55} t={t} seed={8} pendar={1.2 * (1 - padam)} /> : null}
    {/* lantai tanah */}
    <rect x={0} y={1560} width={W} height={H - 1560} fill="#140a06" />
    <rect x={0} y={0} width={W} height={H} fill={`url(#${id}g)`} />
    {tokoh}
    {depan}
  </g>);
};

/** desa yang terbakar tiga puluh tahun lalu: rumah-rumah dilalap api, asap, langit merah (tanpa bunyi derak) */
export const DesaBakar: React.FC<{ t: number }> = ({ t }) => {
  const L: Pt = [540, 1250];
  return (<g>
    <LangitDesa t={t} lx={L[0]} ly={L[1]} r={1700} su={SU_BAKAR} bulan={null} awan={0.6} bintang={0} seed={10} />
    {/* asap membubung */}
    <Kabur b={38}>{Array.from({ length: 22 }, (_, i) => { const u = ((t * 0.12 + R(i, 3)) % 1), x = 80 + (i % 7) * 150 + 120 * u * sn(i), y = 1300 - 1000 * u, r = 70 + 200 * u;
      return <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.8} fill={i % 3 ? '#1a0c08' : '#3a1c10'} opacity={0.42 * Math.sin(Math.PI * u)} />; })}</Kabur>
    {Array.from({ length: 7 }, (_, i) => { const x = 60 + i * 160, y = 1380 + (i % 2) * 70, s = 0.32 + (i % 3) * 0.06;
      return <g key={i}>
        <RumahPapan x={x} y={y} s={s} t={t} c="#120604" seed={i} cahaya={1} tutup={0.2} tepi="#ffb060" tepiOp={0.6} />
        {Array.from({ length: 4 }, (_, k) => <Api key={k} x={x - 120 * s + k * 80 * s} y={y - 320 * s} h={(150 + 80 * R(k, i)) * s * 2} t={t + k * 0.3} seed={i * 4 + k} angin={0.2} />)}
        <Pendar x={x} y={y - 300 * s} r={500 * s} c="#ff7a30" t={t} seed={i} op={0.9} />
      </g>; })}
    {/* bara beterbangan */}
    {Array.from({ length: 40 }, (_, i) => { const u = (t * (0.3 + 0.3 * R(i, 5)) + R(i, 6)) % 1; return <circle key={`b${i}`} cx={R(i, 7) * W + 60 * sn(t + i)} cy={1400 - 1200 * u} r={2 + 2 * R(i, 8)} fill="#ffb050" opacity={1 - u} />; })}
    <rect x={-100} y={1500} width={W + 200} height={H} fill="#120604" />
    <Rumput x0={-60} x1={1140} y={1560} h={120} n={50} c="#060202" t={t} seed={5} />
  </g>);
};
