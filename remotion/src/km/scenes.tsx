import React from 'react';
import { W, H, SC, R, L, Motes, Rumah, Lampu, Grass, Beringin, DindingAnyam, LantaiDalam, AtapDalam } from '../kelir/art';
type Opt = Record<string, any>;
const sn = Math.sin;
const FN = "'Special Elite','IMFell','Alegreya',serif";

// ---------- 1. gang kampung tua malam: rumah berjajar, lampu jalan, kabut ----------
export const KGang: React.FC<{ t: number; o: Opt }> = ({ t, o }) => {
  const fl = 0.8 + 0.12 * sn(t * 11) * sn(t * 3.1) + (o.kedip ? 0.1 * sn(t * 27) : 0);
  const kos = o.kos ?? 1;
  return (<g>
    <defs>
      <linearGradient id="kgSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#060a18" /><stop offset="0.55" stopColor="#12203a" /><stop offset="1" stopColor="#1f3050" /></linearGradient>
      <radialGradient id="kgLamp" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffd88a" stopOpacity="0.85" /><stop offset="0.4" stopColor="#e0a040" stopOpacity="0.28" /><stop offset="1" stopColor="#e0a040" stopOpacity="0" /></radialGradient>
      <linearGradient id="kgGround" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#101826" /><stop offset="1" stopColor="#04060b" /></linearGradient>
    </defs>
    <rect width={W} height={SC} fill="url(#kgSky)" />
    <circle cx={820} cy={210} r={64} fill="#aab8d4" opacity={0.55} /><circle cx={820} cy={210} r={150} fill="url(#kgLamp)" opacity={0.18} />
    {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={R(i, 1) * W} cy={R(i, 2) * 420} r={1 + R(i, 3) * 1.6} fill="#cdd8f0" opacity={0.25 + 0.5 * R(i, 4) * (0.7 + 0.3 * sn(t * 2 + i))} />)}
    <L k="far">
      <path d={`M 0 640 Q 200 560 380 620 T 760 600 T ${W} 630 L ${W} 800 L 0 800 Z`} fill="#0a1220" />
      {[40, 230, 420, 640, 880].map((x, i) => <Rumah key={i} x={x} y={760} s={0.42 + 0.04 * (i % 2)} col="#0b1220" lit={i === 2} />)}
      <Beringin x={960} y={780} s={0.5} col="#080e1a" />
    </L>
    <L k="back">
      {[-30, 150, 340].map((x, i) => <Rumah key={i} x={x} y={1010} s={0.75 + 0.05 * i} col="#070b14" lit={i === 1} t={t} />)}
      {[1000, 820].map((x, i) => <Rumah key={i} x={x} y={1010} s={0.8} col="#070b14" lit={i === 0} t={t} />)}
      <rect x={0} y={960} width={W} height={60} fill="#0b1424" opacity={0.6} />
    </L>
    {/* gang menyempit ke dalam */}
    <polygon points={`330,${SC} 750,${SC} 600,930 480,930`} fill="url(#kgGround)" />
    <polygon points={`0,${SC} 330,${SC} 480,930 0,930`} fill="#05070d" opacity={0.85} /><polygon points={`750,${SC} ${W},${SC} ${W},930 600,930`} fill="#05070d" opacity={0.85} />
    <g opacity={0.6}>{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={540} cy={960 + i * 75} rx={20 + i * 34} ry={5 + i * 3} fill="#33415e" opacity={0.28 - i * 0.03} />)}</g>
    {/* kos tua di ujung gang, jendela menyala */}
    <g transform="translate(540 940)"><Rumah x={0} y={0} s={0.62} col="#05080f" lit={kos > 0} t={t} />
      <rect x={-34} y={-150} width={26} height={34} fill="#ffcf7a" opacity={0.55 * fl * kos} /><rect x={20} y={-150} width={26} height={34} fill="#ffcf7a" opacity={0.3 * kos} />
    </g>
    {/* lampu jalan kuning redup, berkedip */}
    <g><circle cx={230} cy={800} r={330 * fl} fill="url(#kgLamp)" /><Lampu x={230} y={1150} t={t} on s={1.1} /></g>
    <L k="near">
      <rect x={-60} y={1130} width={300} height={170} fill="#04060a" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${40 + i * 55} 1200 q ${-120 + i * 30} ${-300 - i * 60} ${160 + i * 20} ${-560 - i * 70}`} stroke="#03050a" strokeWidth={10} fill="none" opacity={0.8} />)}
      {[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cx={60 + i * 40 + 20 * sn(t * 1.3 + i)} cy={720 - i * 40 + 40 * (i % 2)} rx={70} ry={17} fill="#03050a" transform={`rotate(${-25 + i * 10 + 4 * sn(t * 1.4 + i)} ${60 + i * 40} ${720 - i * 40})`} />)}
      <rect x={820} y={1120} width={300} height={190} fill="#04060a" /><Grass y={SC - 40} n={50} seed={5} />
      {/* pagar bambu runcing, tiang listrik, kabel, jemuran, drum, kucing */}
      <g fill="#03050a">{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${760 + i * 36} 1240 L ${760 + i * 36} ${1060 + 30 * R(i, 3)} L ${767 + i * 36} ${1040 + 30 * R(i, 3)} L ${774 + i * 36} ${1060 + 30 * R(i, 3)} L ${774 + i * 36} 1240 Z`} />)}<rect x={750} y={1120} width={340} height={9} /><rect x={750} y={1190} width={340} height={9} /></g>
      <g fill="#03050a"><rect x={652} y={620} width={20} height={680} /><rect x={612} y={660} width={100} height={10} /><rect x={626} y={700} width={72} height={8} /></g>
      <path d="M 662 664 Q 450 760 230 800 M 662 664 Q 860 720 1080 690 M 662 704 Q 450 790 230 820" stroke="#03050a" strokeWidth={3} fill="none" />
      <path d="M 0 880 Q 200 930 410 900" stroke="#03050a" strokeWidth={3} fill="none" /><path d="M 120 904 l 0 90 l 60 0 l 0 -84 M 270 912 l 0 70 l 50 0 l 0 -64" fill="#04060a" stroke="#04060a" strokeWidth={4} />
      <g fill="#03050a"><rect x={480} y={1180} width={90} height={110} rx={8} /><rect x={474} y={1176} width={102} height={12} rx={4} /><path d="M 330 1290 q -10 -50 30 -60 q 6 -26 30 -20 q 26 4 28 30 l 22 -20 q 8 18 -4 40 Z" /></g>
    </L>
    {[0, 1, 2].map((i) => <ellipse key={i} cx={300 + i * 280 + 60 * sn(t * 0.3 + i)} cy={1080 + i * 40} rx={420} ry={50} fill="#8da4cc" opacity={0.08} />)}
    <Motes t={t} n={14} y0={400} y1={1200} />
  </g>);
};

// ---------- 2. teras kos: lampu teras, dinding papan, pintu pemilik ----------
export const KTeras: React.FC<{ t: number; o: Opt }> = ({ t, o }) => {
  const fl = 0.9 + 0.08 * sn(t * 9) * sn(t * 2.2);
  return (<g>
    <defs><radialGradient id="ktG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffd88a" stopOpacity="0.9" /><stop offset="0.45" stopColor="#d89030" stopOpacity="0.3" /><stop offset="1" stopColor="#d89030" stopOpacity="0" /></radialGradient>
      <linearGradient id="ktW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a1410" /><stop offset="1" stopColor="#0a0806" /></linearGradient></defs>
    <rect width={W} height={SC} fill="#0a1020" />
    <L k="far"><rect width={W} height={900} fill="#0e1628" />{[0, 1, 2].map((i) => <Rumah key={i} x={120 + i * 380} y={880} s={0.4} col="#0a111e" />)}<Beringin x={900} y={900} s={0.45} col="#080d18" /></L>
    {/* dinding papan kos */}
    <rect x={0} y={150} width={W} height={SC - 150} fill="url(#ktW)" />
    {Array.from({ length: 18 }, (_, i) => <g key={i}><rect x={i * 62} y={150} width={60} height={SC - 150} fill="#2a1a10" opacity={0.28 + 0.2 * R(i, 7)} /><line x1={i * 62} y1={150} x2={i * 62} y2={SC} stroke="#000" strokeWidth={3} opacity={0.6} /></g>)}
    <rect x={0} y={150} width={W} height={46} fill="#0a0603" /><rect x={0} y={196} width={W} height={6} fill="#4a2e18" opacity={0.5} />
    {/* pintu pemilik kos, kaca buram menyala hangat */}
    <g transform="translate(700 410)"><rect x={0} y={0} width={260} height={720} fill="#1a0e08" /><rect x={20} y={20} width={220} height={680} fill="#2a1608" /><rect x={50} y={70} width={160} height={210} fill="#d8933a" opacity={0.5 * fl} />
      <line x1={130} y1={70} x2={130} y2={280} stroke="#1a0e08" strokeWidth={8} /><line x1={50} y1={175} x2={210} y2={175} stroke="#1a0e08" strokeWidth={8} /><circle cx={215} cy={420} r={12} fill="#8a6a30" /></g>
    {/* lampu teras: satu sumber cahaya hangat */}
    <line x1={300} y1={202} x2={300} y2={300} stroke="#03020a" strokeWidth={4} />
    <circle cx={300} cy={340} r={330 * fl} fill="url(#ktG)" /><path d="M 270 310 Q 300 290 330 310 L 322 350 L 278 350 Z" fill="#03020a" /><ellipse cx={300} cy={346} rx={22} ry={18} fill="#fff0c0" opacity={0.9} />
    {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={300 + 120 * sn(t * 3 + i * 1.7) * (0.6 + R(i, 1))} cy={340 + 100 * sn(t * 2.4 + i * 2.3)} r={2 + R(i, 2) * 2} fill="#1a1008" opacity={0.7} />)}
    <rect y={1130} width={W} height={SC - 1130} fill="#0c0805" /><rect y={1128} width={W} height={5} fill="#5a3a1c" opacity={0.4} />
    {/* bangku, sepatu, pot */}
    <g fill="#04030a"><rect x={60} y={1000} width={300} height={22} /><rect x={80} y={1022} width={16} height={108} /><rect x={324} y={1022} width={16} height={108} /><rect x={560} y={1070} width={70} height={60} rx={6} /><path d="M 585 1070 q -30 -80 -10 -150 M 595 1070 q 10 -90 40 -140" stroke="#03020a" strokeWidth={9} fill="none" /></g>
    <Motes t={t} n={10} y0={250} y1={1100} />
  </g>);
};

// ---------- 3. lorong kos: pintu kayu berderet, nomor 7 di ujung ----------
export const KLorong: React.FC<{ t: number; o: Opt }> = ({ t, o }) => {
  const sw = sn(t * 1.3) * (o.pagi ? 0 : 1), pagi = !!o.pagi;
  const wall = pagi ? '#6a6e78' : '#1a1410', wall2 = pagi ? '#555a66' : '#120d0a', floor = pagi ? '#3a3a40' : '#0c0806';
  const doors = [0, 1, 2, 3, 4, 5];
  return (<g>
    <defs><radialGradient id="klG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffd88a" stopOpacity="0.9" /><stop offset="0.4" stopColor="#d89030" stopOpacity="0.32" /><stop offset="1" stopColor="#d89030" stopOpacity="0" /></radialGradient></defs>
    <rect width={W} height={SC} fill={pagi ? '#8a929e' : '#050306'} />
    <polygon points={`0,0 ${W},0 700,560 380,560`} fill={pagi ? '#7a808c' : '#0a0806'} />
    <polygon points={`0,${SC} ${W},${SC} 700,1040 380,1040`} fill={floor} />
    <polygon points={`0,0 380,560 380,1040 0,${SC}`} fill={wall} /><polygon points={`${W},0 700,560 700,1040 ${W},${SC}`} fill={wall2} />
    {/* papan dinding berselang tajam */}
    {[0.2, 0.4, 0.6, 0.8].map((k, i) => <g key={i} stroke="#000" strokeOpacity={0.45} strokeWidth={3}><line x1={380 * k} y1={560 * k} x2={380 * k} y2={SC - (SC - 1040) * (1 - k) * 0 - 260 * (1 - k) * (1 - k) - (1 - k) * 0} /><line x1={W - 380 * k} y1={560 * k} x2={W - 380 * k} y2={SC - 260 * (1 - k) * (1 - k)} /></g>)}
    {/* pintu-pintu di dinding kiri dan kanan, mengecil ke ujung */}
    {doors.map((i) => { const k = 0.18 + i * 0.13, xl = 380 * k, yt = 560 * k + (1 - k) * 0, yb = 1040 + (SC - 1040) * (1 - k) * 0.55 + 0; const x = xl, h = 520 * (1 - k * 0.3) * (1 - 0.5 * k), w = 120 * (1 - k * 0.6);
      return (<g key={i} opacity={0.5 + 0.5 * k} transform={`translate(${i % 2 ? W - x - w : x} 0)`}><rect x={0} y={yb - 180 - h * 0.9} width={w} height={h * 0.9} fill={pagi ? '#4a3a2c' : '#1c1008'} /><rect x={4} y={yb - 174 - h * 0.9} width={w - 8} height={h * 0.9 - 12} fill="none" stroke="#000" strokeOpacity={0.5} strokeWidth={3} /><circle cx={i % 2 ? 14 : w - 14} cy={yb - 180 - h * 0.45} r={4} fill="#8a6a30" opacity={0.7} /></g>); })}
    {/* pintu nomor 7 di ujung */}
    <g transform="translate(450 600)"><rect x={0} y={0} width={180} height={440} fill={pagi ? '#6a5040' : '#2a1608'} />
      <rect x={14} y={14} width={152} height={412} fill="none" stroke="#000" strokeOpacity={0.55} strokeWidth={4} />
      {!pagi && <rect x={-4} y={436} width={188} height={8} fill="#a8c0ff" opacity={0.18 + 0.1 * sn(t * 5)} />}
      <rect x={58} y={70} width={64} height={78} rx={6} fill="#cdb878" opacity={0.85} /><text x={90} y={130} textAnchor="middle" fontSize={64} fontFamily={FN} fill="#2a1608">7</text>
      <circle cx={150} cy={250} r={9} fill="#a89050" />
      {o.arga && <g opacity={o.arga}><ellipse cx={90} cy={150} rx={26} ry={32} fill="#050408" /><path d="M 40 440 Q 40 230 90 210 Q 140 230 140 440 Z" fill="#050408" /><path d="M 130 260 q 24 -30 26 -78" stroke="#050408" strokeWidth={14} fill="none" strokeLinecap="round" /></g>}
    </g>
    {!pagi && <g><circle cx={540} cy={560} r={90} fill="#101a30" opacity={0.5} /></g>}
    {/* lampu berayun sebagai satu-satunya cahaya hangat */}
    {!pagi && <g transform={`rotate(${sw * 7} 540 0)`}><line x1={540} y1={0} x2={540} y2={330} stroke="#02010a" strokeWidth={4} /><circle cx={540} cy={380} r={420} fill="url(#klG)" opacity={0.95} /><path d="M 508 345 Q 540 320 572 345 L 562 392 L 518 392 Z" fill="#02010a" /><ellipse cx={540} cy={386} rx={24} ry={20} fill="#fff2c4" /></g>}
    {pagi && <g><polygon points="0,200 380,560 380,900 0,640" fill="#fff8e0" opacity={0.18} /></g>}
    {/* bayangan bergerak di dinding */}
    {!pagi && <g opacity={0.55}><ellipse cx={170 + 40 * sn(t * 0.9)} cy={820} rx={60} ry={190} fill="#000" /><ellipse cx={920 - 40 * sn(t * 0.7)} cy={800} rx={50} ry={170} fill="#000" /></g>}
    <L k="near"><rect x={0} y={1140} width={W} height={SC - 1140} fill="#030204" opacity={pagi ? 0.1 : 0.8} /></L>
    <Motes t={t} n={10} y0={300} y1={1100} />
  </g>);
};

// ---------- 4. kamar nomor tujuh: kasur, jam dinding, jendela biru, lampu bohlam ----------
export const KKamar: React.FC<{ t: number; o: Opt }> = ({ t, o }) => {
  const pagi = !!o.pagi, fl = (o.kedip ? 0.45 + 0.5 * Math.abs(sn(t * 31)) * (sn(t * 7) > -0.3 ? 1 : 0.2) : 0.92 + 0.08 * sn(t * 6.1) * sn(t * 2.3)) * (o.redup ?? 1);
  const bx = 640, by = 430, jam = o.jam ?? 9;
  const ang = (h: number) => (h % 12) * 30;
  const w = 420, h = 520;
  return (<g>
    <defs>
      <radialGradient id="kkW" cx={bx / W} cy={by / SC} r="0.9"><stop offset="0" stopColor="#d89a48" /><stop offset="0.35" stopColor="#7a4c20" /><stop offset="0.75" stopColor="#2a1608" /><stop offset="1" stopColor="#0a0603" /></radialGradient>
      <radialGradient id="kkG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fff0c0" stopOpacity="0.95" /><stop offset="0.3" stopColor="#ffd27a" stopOpacity="0.5" /><stop offset="1" stopColor="#ffb040" stopOpacity="0" /></radialGradient>
      <linearGradient id="kkM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8aa4d8" stopOpacity="0.55" /><stop offset="1" stopColor="#8aa4d8" stopOpacity="0" /></linearGradient>
    </defs>
    <rect width={W} height={SC} fill={pagi ? '#8a909c' : 'url(#kkW)'} />
    {pagi && <rect width={W} height={SC} fill="#6a6e7a" opacity={0.4} />}
    {Array.from({ length: 17 }, (_, i) => <line key={i} x1={i * 66} y1={0} x2={i * 66} y2={1100} stroke="#000" strokeOpacity={0.35} strokeWidth={3} />)}
    {/* jendela dengan kisi, cahaya biru dingin dari luar */}
    <g transform="translate(790 330)"><rect x={-8} y={-8} width={236} height={296} fill="#060810" /><rect width={220} height={280} fill={pagi ? '#e8eef8' : '#2a4272'} opacity={pagi ? 0.95 : 0.85} />
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={0} y={i * 48} width={220} height={9} fill="#0a0c14" opacity={0.7} />)}<rect x={106} y={0} width={9} height={280} fill="#0a0c14" opacity={0.7} /></g>
    {!pagi && <polygon points="790,610 1010,610 1260,1130 600,1130" fill="url(#kkM)" opacity={0.3} />}
    {pagi && <g transform={`translate(${790 + 6 * sn(t * 0.8)} 330)`}><path d="M -30 -30 Q 20 200 -10 330 L 100 330 Q 70 200 110 -30 Z" fill="#c8c4b4" opacity={0.7} /></g>}
    {/* jam dinding: satu objek detail */}
    <g transform="translate(170 430)"><circle r={74} fill="#0a0603" /><circle r={64} fill={pagi ? '#c0b8a4' : '#c8b88a'} /><circle r={64} fill="none" stroke="#2a1608" strokeWidth={4} />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1={0} y1={-52} x2={0} y2={-58} stroke="#1a1008" strokeWidth={3} transform={`rotate(${i * 30})`} />)}
      <line x1={0} y1={0} x2={0} y2={-30} stroke="#1a1008" strokeWidth={6} strokeLinecap="round" transform={`rotate(${ang(jam)})`} /><line x1={0} y1={0} x2={0} y2={-48} stroke="#1a1008" strokeWidth={4} strokeLinecap="round" transform={`rotate(${(o.mnt ?? 0) * 6})`} /></g>
    {/* pintu kamar (kiri) dan lantai */}
    <g transform="translate(-30 560)"><rect width={260} height={560} fill={pagi ? '#6a5040' : '#2a1608'} opacity={0.95} /><rect x={16} y={16} width={228} height={528} fill="none" stroke="#000" strokeOpacity={0.55} strokeWidth={4} /><circle cx={214} cy={290} r={11} fill="#a89050" /></g>
    <rect y={1120} width={W} height={SC - 1120} fill={pagi ? '#5a5048' : '#120804'} /><rect y={1118} width={W} height={5} fill="#3a2410" opacity={0.6} />
    {/* kasur kayu dengan seprai kusut dan bantal */}
    <g transform="translate(560 1130)"><rect x={-90} y={-250} width={600} height={40} rx={6} fill="#1a0e06" /><rect x={-80} y={-210} width={20} height={210} fill="#1a0e06" /><rect x={470} y={-210} width={20} height={210} fill="#1a0e06" />
      <rect x={-80} y={-210} width={560} height={90} rx={14} fill={pagi ? '#8a8890' : '#3a2c26'} /><path d="M -60 -180 q 80 -26 160 0 t 160 4 t 160 -8" stroke="#000" strokeOpacity={0.35} strokeWidth={5} fill="none" /><ellipse cx={420} cy={-232} rx={78} ry={26} fill={pagi ? '#c0bcc0' : '#6a5a50'} /></g>
    {o.ponselKasur && <g transform="translate(870 1020) rotate(-14)"><rect width={64} height={112} rx={9} fill="#050508" /><rect x={5} y={7} width={54} height={98} rx={5} fill="#101420" /></g>}
    {/* meja kecil dan tas */}
    <g fill="#060403"><rect x={20} y={1040} width={150} height={16} /><rect x={30} y={1056} width={14} height={74} /><rect x={146} y={1056} width={14} height={74} /><path d="M 190 1130 q -10 -70 40 -90 l 90 -2 q 38 22 36 92 Z" /></g>
    {/* bohlam kuning menggantung: satu sumber cahaya hangat */}
    {!pagi && <g opacity={fl}><line x1={bx} y1={0} x2={bx} y2={by - 50} stroke="#1a0c04" strokeWidth={4} /><circle cx={bx} cy={by} r={290 * fl} fill="url(#kkG)" /><rect x={bx - 14} y={by - 62} width={28} height={28} fill="#1a0c04" /><ellipse cx={bx} cy={by - 6} rx={26} ry={34} fill="#fff6d0" /></g>}
    <Motes t={t} n={12} y0={250} y1={1100} />
  </g>);
};

// ---------- 5. pintu dari dalam: ketukan, gagang bergerak, celah bawah, siluet ----------
export const KPintu: React.FC<{ t: number; o: Opt }> = ({ t, o }) => {
  const gt = o.getar ? sn(t * 40) * 3 : 0, gag = o.gagang ?? 0, g2 = gag > 0 ? sn(t * (8 + gag * 30)) * 4 * gag : 0;
  const fl = o.kedip ? 0.4 + 0.5 * Math.abs(sn(t * 29)) * (sn(t * 6) > -0.4 ? 1 : 0.1) : 0.9 + 0.06 * sn(t * 8);
  const sil = o.siluet ?? 0, tilt = 14 * sil;
  return (<g>
    <defs><radialGradient id="kpG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffd88a" stopOpacity="0.85" /><stop offset="1" stopColor="#d89030" stopOpacity="0" /></radialGradient>
      <linearGradient id="kpB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9db8ff" stopOpacity="0.9" /><stop offset="1" stopColor="#6a8ae0" stopOpacity="0.1" /></linearGradient></defs>
    <rect width={W} height={SC} fill="#0a0604" />
    {Array.from({ length: 18 }, (_, i) => <rect key={i} x={i * 62} y={0} width={60} height={SC} fill="#1a100a" opacity={0.3 + 0.25 * R(i, 9)} />)}
    <rect x={-10} y={0} width={W + 20} height={SC} fill="#000" opacity={0.15} />
    {/* kusen */}
    <rect x={150} y={150} width={780} height={1000} fill="#080503" /><rect x={190} y={190} width={700} height={960} fill="#050302" />
    {/* siluet perempuan di balik pintu (cahaya biru pucat dari belakang) lewat celah */}
    {sil > 0 && <g opacity={sil}><rect x={230} y={230} width={620} height={900} fill="url(#kpB)" opacity={0.65} />
      <g transform={`translate(540 0) rotate(${tilt} 540 380)`}><ellipse cx={0} cy={360} rx={62} ry={84} fill="#020103" /><path d="M -64 340 Q -120 600 -90 1130 L 90 1130 Q 120 600 64 340 Q 40 280 0 276 Q -40 280 -64 340 Z" fill="#020103" /><path d="M -50 420 q -40 200 -20 520 M 50 420 q 40 200 20 520" stroke="#020103" strokeWidth={28} fill="none" /></g></g>}
    {/* daun pintu */}
    <g transform={`translate(${gt} 0)`}><rect x={210} y={210} width={660} height={920} fill="#2a1608" />
      {Array.from({ length: 7 }, (_, i) => <g key={i}><rect x={210 + i * 94} y={210} width={94} height={920} fill={i % 2 ? '#000' : '#fff'} opacity={0.045} /><line x1={304 + i * 94} y1={210} x2={304 + i * 94} y2={1130} stroke="#000" strokeOpacity={0.6} strokeWidth={4} /></g>)}
      {[330, 680, 990].map((yy, i) => <rect key={i} x={210} y={yy} width={660} height={32} fill="#1a0e06" />)}
      {/* pelat nomor 7 */}
      <rect x={440} y={250} width={110} height={130} rx={8} fill="#cdb878" opacity={0.85} /><text x={495} y={350} textAnchor="middle" fontSize={110} fontFamily={FN} fill="#2a1608">7</text>
      {/* gagang pintu (tuas besi) */}
      <g transform={`translate(770 700)`}><circle r={46} fill="#0a0603" stroke="#6a5a30" strokeWidth={5} /><g transform={`rotate(${gag * 55 + g2} 0 0)`}><rect x={-20} y={-12} width={150} height={24} rx={12} fill="#a89050" /><rect x={-20} y={-12} width={150} height={7} rx={4} fill="#e6d28a" opacity={0.55} /><circle r={18} fill="#8a7640" /></g></g>
      {/* slot kunci */}
      <rect x={740} y={800} width={60} height={70} rx={8} fill="#0a0603" /><circle cx={770} cy={826} r={8} fill="#000" /><rect x={766} y={826} width={8} height={26} fill="#000" />
    </g>
    {/* celah bawah pintu + bayangan kaki */}
    <rect x={190} y={1130} width={700} height={16} fill={o.celah ? '#b0c8ff' : '#080a10'} opacity={o.celah ? 0.35 : 1} />
    {o.celah && <g><ellipse cx={480} cy={1138} rx={46} ry={7} fill="#000" opacity={0.7} /><ellipse cx={600} cy={1138} rx={46} ry={7} fill="#000" opacity={0.7} /></g>}
    {/* bohlam kamar di pojok: cahaya hangat */}
    <circle cx={140} cy={180} r={380 * fl} fill="url(#kpG)" opacity={0.7 * fl} />
    {o.tangan && <g transform={`translate(${o.tangan[0]} ${o.tangan[1]})`}><path d="M 0 0 Q 90 -10 150 -50 L 165 -30 Q 100 20 20 40 Z" fill="#020101" /><path d="M 150 -50 l 38 -22 l 8 12 l -26 20 M 160 -38 l 44 -8 l 3 12 l -38 8" fill="#020101" stroke="#020101" strokeWidth={9} strokeLinecap="round" /></g>}
    <rect y={1146} width={W} height={SC - 1146} fill="#0a0402" /><rect y={1146} width={W} height={5} fill="#5a3a1c" opacity={0.35} />
    <Motes t={t} n={8} y0={300} y1={1100} />
  </g>);
};

// ---------- 6. ponsel: layar sebagai sumber cahaya ----------
export const KPonsel: React.FC<{ t: number; o: Opt }> = ({ t, o }) => {
  const mode = o.layar ?? 'telp', rg = (t * 1.4) % 1, rot = o.getar ? sn(t * 55) * 1.6 : 0, wf = 3 + (o.gel ?? 0);
  return (<g>
    <defs><radialGradient id="kpoG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor={mode === 'pesan' ? '#bfe4ff' : '#d8f0ff'} stopOpacity="0.85" /><stop offset="1" stopColor="#4a6a9a" stopOpacity="0" /></radialGradient>
      <linearGradient id="kpoS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#14263e" /><stop offset="1" stopColor="#060d18" /></linearGradient></defs>
    <rect width={W} height={SC} fill="#060403" />
    {/* kain kasur kusut di bawah ponsel */}
    <path d="M 0 700 Q 260 640 520 700 T 1080 660 L 1080 1290 L 0 1290 Z" fill="#1a110c" /><path d="M 0 800 q 200 -50 400 0 t 400 10 t 280 -20" stroke="#000" strokeOpacity={0.5} strokeWidth={8} fill="none" /><path d="M 0 960 q 240 -60 480 0 t 600 -10" stroke="#000" strokeOpacity={0.5} strokeWidth={8} fill="none" />
    <circle cx={540} cy={700} r={560} fill="url(#kpoG)" opacity={0.45} />
    <g transform={`translate(540 690) rotate(${-7 + rot})`}>
      <rect x={-220} y={-380} width={440} height={760} rx={52} fill="#030306" /><rect x={-206} y={-366} width={412} height={732} rx={42} fill="url(#kpoS)" />
      <rect x={-48} y={-352} width={96} height={26} rx={13} fill="#000" />
      {mode === 'telp' && <g>
        {[0, 1, 2].map((i) => { const k = (rg + i / 3) % 1; return <circle key={i} cx={0} cy={-90} r={70 + k * 150} fill="none" stroke="#9fd0ff" strokeWidth={4} opacity={0.5 * (1 - k)} />; })}
        <circle cx={0} cy={-90} r={76} fill="#3a5a86" /><circle cx={0} cy={-112} r={26} fill="#c0d4f0" /><path d="M -46 -50 Q 0 -110 46 -50 L 46 -40 L -46 -40 Z" fill="#c0d4f0" />
        <text x={0} y={70} textAnchor="middle" fontSize={64} fontFamily="'Alegreya',sans-serif" fill="#eaf4ff" fontWeight={600}>Ibu</text><text x={0} y={120} textAnchor="middle" fontSize={30} fontFamily="'Alegreya',sans-serif" fill="#9bb4d4">panggilan masuk</text>
        <circle cx={-100} cy={270} r={50} fill="#c8402e" /><circle cx={100} cy={270} r={50} fill="#38a85a" /><path d="M 76 272 q 14 -26 40 0" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M -124 270 h 48" stroke="#fff" strokeWidth={8} strokeLinecap="round" />
      </g>}
      {mode === 'pesan' && <g>
        <text x={0} y={-250} textAnchor="middle" fontSize={34} fontFamily="'Alegreya',sans-serif" fill="#9bb4d4">Pesan suara untuk Ibu</text><text x={0} y={-205} textAnchor="middle" fontSize={26} fontFamily="'Alegreya',sans-serif" fill="#e0a860">belum terkirim</text>
        {Array.from({ length: 31 }, (_, i) => { const a = (6 + 80 * Math.abs(sn(i * 1.7 + 1))) * (0.5 + 0.5 * Math.abs(sn(t * 5 + i * 0.8))) * (0.7 + 0.3 * wf / 3); return <rect key={i} x={-186 + i * 12.4} y={-30 - a} width={7} height={a * 2 + 4} rx={3} fill="#bfe4ff" opacity={0.9} />; })}
        <rect x={-180} y={110} width={360} height={8} rx={4} fill="#26405e" /><rect x={-180} y={110} width={360 * Math.min(1, (o.prog ?? 0.5))} height={8} rx={4} fill="#bfe4ff" /><circle cx={-180 + 360 * Math.min(1, (o.prog ?? 0.5))} cy={114} r={12} fill="#eaf4ff" />
        <circle cx={0} cy={240} r={52} fill="#e8f2ff" opacity={0.9} /><rect x={-14} y={218} width={10} height={44} fill="#14263e" /><rect x={8} y={218} width={10} height={44} fill="#14263e" />
      </g>}
    </g>
    <Motes t={t} n={10} y0={300} y1={1100} />
  </g>);
};

export const KSCENES: Record<string, React.FC<{ t: number; o: Opt }>> = { kgang: KGang, kteras: KTeras, klorong: KLorong, kkamar: KKamar, kpintu: KPintu, kponsel: KPonsel };
