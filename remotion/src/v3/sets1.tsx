import React from 'react';
import { W, H, PAL, Sky, Ridge, Rumah, Rumput, Orang, R, sn, mix, cl, sm, Mood, LampuMinyak, PohonDepan } from './base';
export type SP = { t: number; o: Record<string, any> };
const Ground: React.FC<{ y: number; col: string }> = ({ y, col }) => (<g><rect x={-400} y={y} width={W + 800} height={H} fill={col} /></g>);
const Jalan: React.FC<{ x0: number; y0: number; x1: number; y1: number; w0: number; w1: number; col: string; op?: number; bend?: number }> = ({ x0, y0, x1, y1, w0, w1, col, op = 0.5, bend = 160 }) => (<path d={`M ${x0 - w0} ${y0} C ${x0 - w0 + bend} ${(y0 + y1) / 2 + 60} ${x1 - w1 - bend} ${(y0 + y1) / 2 - 60} ${x1 - w1} ${y1} L ${x1 + w1} ${y1} C ${x1 + w1 - bend} ${(y0 + y1) / 2 - 60} ${x0 + w0 + bend} ${(y0 + y1) / 2 + 60} ${x0 + w0} ${y0} Z`} fill={col} opacity={op} />);
/** S01: lembah senja / siang, desa kecil di dasar lembah, jalan berkelok ke arahnya */
export const S01: React.FC<SP> = ({ t, o }) => {
  const mood: Mood = o.mood ?? 'senja', p = PAL[mood], v = o.v ?? 'wide', sun = mood === 'senja';
  const lit = o.lit ?? (sun ? 0.5 : 0);
  return (<g>
    <Sky mood={mood} sx={sun ? 700 : 600} sy={sun ? 880 : 520} r={sun ? 720 : 520} />
    {sun && <circle cx={700} cy={880} r={64} fill="#fff0c8" opacity={0.9} />}
    <Ridge seed={2} y={v === 'jalan' ? 940 : 900} amp={150} col={p.far} step={150} />
    <Ridge seed={7} y={v === 'jalan' ? 1010 : 990} amp={110} col={p.mid2} step={120} />
    {/* desa kecil di lembah */}
    {[360, 440, 520, 600, 680].map((x, i) => <Rumah key={i} x={x + 14 * (i % 2)} y={1056 + 8 * (i % 3)} s={0.2 + 0.03 * (i % 3)} col={p.near} lit={lit * (i % 2 ? 1 : 0.6)} seed={i} asap={i === 1 || i === 3 ? 1 : 0} t={t} />)}
    <Ridge seed={11} y={1150} amp={70} col={p.near} step={110} />
    <Jalan x0={500} y0={1430} x1={520} y1={1110} w0={140} w1={14} col={sun ? '#a05a2a' : '#6b5a40'} op={0.45} />
    <Ground y={1360} col={p.ink} />
    <g opacity={0.0} />
    <PohonDepan x={-30} y={1380} s={1.35} col={p.ink} seed={2} /><PohonDepan x={1130} y={1380} s={1.1} col={p.ink} flip seed={6} /><Rumput x0={-20} x1={420} y={1362} col={p.ink} seed={3} h={52} /><Rumput x0={640} x1={1100} y={1362} col={p.ink} seed={9} h={44} />
    {v === 'jalan' && <Jalan x0={540} y0={1700} x1={520} y1={1130} w0={200} w1={16} col="#b4742f" op={0.42} bend={220} />}
  </g>);
};
/** S02: deretan rumah panggung sepanjang lembah; jendela menyala satu per satu (o.lit) */
export const S02: React.FC<SP> = ({ t, o }) => {
  const mood: Mood = o.mood ?? 'senja', p = PAL[mood], lit = o.lit ?? 0.5;
  const xs = [-140, 120, 360, 640, 880, 1140, 1360];
  return (<g>
    <Sky mood={mood} sx={540} sy={1000} r={760} />
    <Ridge seed={5} y={1000} amp={130} col={p.far} step={150} x0={-800} x1={W + 1000} />
    <Ridge seed={9} y={1090} amp={80} col={p.mid2} step={120} x0={-800} x1={W + 1000} />
    {xs.map((x, i) => <Rumah key={i} x={x} y={1190 + 10 * (i % 3)} s={0.46 + 0.06 * (i % 3)} col={p.near} lit={cl(lit * 7 - i * 0.9, 0, 1)} seed={i} asap={i % 3 === 0 ? 1 : 0} t={t} flip={i % 2 === 1} />)}
    <rect x={-800} y={1290} width={W + 1800} height={H} fill={p.ink} />
    <PohonDepan x={-20} y={1300} s={1.2} col={p.ink} seed={3} /><PohonDepan x={1100} y={1300} s={1.0} col={p.ink} flip seed={8} /><Rumput x0={-500} x1={1500} y={1292} col={p.ink} seed={4} h={46} />
  </g>);
};
const Dinding: React.FC<{ y0: number; y1: number; col: string; line: string; step?: number }> = ({ y0, y1, col, line, step = 96 }) => (<g><rect x={-300} y={y0} width={W + 600} height={y1 - y0} fill={col} />{Array.from({ length: 16 }, (_, i) => <rect key={i} x={-300 + i * step} y={y0} width={3} height={y1 - y0} fill={line} opacity={0.35} />)}</g>);
/** S03: rumah panggung malam: view 'row' (rumah di depan), 'jendela' (close-up jendela bercahaya, dua bayangan berbincang) */
export const S03: React.FC<SP> = ({ t, o }) => {
  const v = o.v ?? 'row', p = PAL.dalam;
  if (v === 'jendela') {
    const bob = (a: number) => 5 * sn(t * 2.2 + a);
    return (<g>
      <rect width={W} height={H} fill="#1a0c06" />
      <Dinding y0={0} y1={1500} col="#5a2c10" line="#1a0b04" />
      <radialGradient id="wg" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#ffe0a0" stopOpacity="0.9" /><stop offset="1" stopColor="#ff9a30" stopOpacity="0" /></radialGradient>
      <ellipse cx={540} cy={640} rx={620} ry={760} fill="url(#wg)" opacity={0.55} />
      <rect x={230} y={260} width={620} height={780} fill="#0a0503" /><rect x={254} y={284} width={572} height={732} fill="#f2b560" /><rect x={254} y={284} width={572} height={732} fill="#ffe3a8" opacity={0.35} />
      <rect x={530} y={284} width={20} height={732} fill="#0a0503" /><rect x={254} y={620} width={572} height={18} fill="#0a0503" />
      {/* dua bayangan berbincang di balik tirai */}
      <g fill="#2a1408" opacity={0.92}>
        <g transform={`translate(0 ${bob(0)})`}><ellipse cx={382} cy={650} rx={40} ry={52} /><rect x={364} y={690} width={36} height={46} /><path d="M 296 1016 Q 292 790 330 752 Q 382 730 434 752 Q 472 790 468 1016 Z" /></g>
        <g transform={`translate(0 ${bob(2)})`}><ellipse cx={692} cy={690} rx={38} ry={50} /><rect x={676} y={728} width={34} height={44} /><path d="M 610 1016 Q 606 820 644 788 Q 692 768 740 788 Q 778 820 774 1016 Z" /></g></g>
      <rect x={254} y={284} width={572} height={732} fill="url(#wg)" opacity={0.25} />
      <rect x={210} y={1020} width={660} height={26} fill="#0a0503" />
      {/* lampu minyak di ambang jendela */}
      <LampuMinyak x={700} y={1020} s={2.2} t={t} id="lj" glow={640} />
      <rect y={1360} width={W} height={H} fill="#060302" />
    </g>);
  }
  return (<g>
    <Sky mood="senja" sx={540} sy={1100} r={800} />
    <Ridge seed={4} y={900} amp={120} col={PAL.senja.far} step={160} /><Ridge seed={8} y={980} amp={80} col={PAL.senja.mid2} step={120} />
    <Rumah x={180} y={1230} s={0.5} col={PAL.senja.near} lit={0.7} seed={1} t={t} flip />
    <Rumah x={900} y={1220} s={0.52} col={PAL.senja.near} lit={0.55} seed={3} t={t} />
    <Rumah x={540} y={1300} s={1.05} col={PAL.senja.ink} lit={1} seed={7} t={t} asap={1} />
    <rect y={1300} width={W} height={H} fill="#080403" />
  </g>);
};
/** S04: jalan desa kosong dengan semua lampu rumah menyala; view 'kursi': teras dengan kursi bambu kosong */
export const S04: React.FC<SP> = ({ t, o }) => {
  const v = o.v ?? 'jalan';
  if (v === 'kursi') {
    return (<g>
      <rect width={W} height={H} fill="#140a05" />
      <Dinding y0={0} y1={1380} col="#7a3c14" line="#1c0c04" />
      <radialGradient id="kg" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#ffe0a0" stopOpacity="0.9" /><stop offset="1" stopColor="#ff9a30" stopOpacity="0" /></radialGradient>
      <circle cx={760} cy={460} r={560} fill="url(#kg)" opacity={0.7} />
      <g fill="#0a0503"><rect x={720} y={380} width={10} height={30} /><path d="M 700 440 L 740 440 L 746 410 L 694 410 Z" /></g><ellipse cx={720} cy={440} rx={10} ry={24 * (0.9 + 0.1 * sn(t * 9))} fill="#fff3c8" transform="translate(0 -30)" />
      {/* kursi bambu kosong */}
      <g fill="#0a0503"><rect x={300} y={720} width={34} height={640} /><rect x={560} y={720} width={34} height={640} /><rect x={300} y={720} width={294} height={28} /><rect x={300} y={1010} width={294} height={34} /><rect x={310} y={1100} width={270} height={20} />{[330, 380, 430, 480, 530].map((x) => <rect key={x} x={x} y={760} width={12} height={250} />)}<rect x={300} y={1230} width={294} height={14} /></g>
      <rect y={1380} width={W} height={H} fill="#060302" />
    </g>);
  }
  const p = PAL.malam;
  return (<g>
    <Sky mood="malam" sx={540} sy={800} r={900} />
    <rect width={W} height={1500} fill="#101521" opacity={0.0} />
    {[{ x: 120, s: 0.72, f: false, y: 1060 }, { x: 960, s: 0.74, f: true, y: 1070 }, { x: 330, s: 0.42, f: false, y: 940 }, { x: 760, s: 0.42, f: true, y: 940 }].map((h, i) => <Rumah key={i} x={h.x} y={h.y} s={h.s} col="#05070b" lit={1} flip={h.f} seed={i} t={t} glow="#ffd58a" />)}
    <path d="M 340 1500 L 470 940 L 610 940 L 760 1500 Z" fill="#2a2d36" opacity={0.7} />
    <rect y={1380} width={W} height={H} fill="#05070b" />
    {[0, 1, 2].map((i) => <ellipse key={i} cx={540 + 40 * i} cy={1000 + 120 * i} rx={150 + 80 * i} ry={22 + 8 * i} fill="#ffd58a" opacity={0.05} />)}
  </g>);
};
/** S05: papan penunjuk jalan lapuk di pinggir jalan gunung; view 'sandal': sandal di ambang pintu gelap */
export const S05: React.FC<SP> = ({ t, o }) => {
  const v = o.v ?? 'papan';
  if (v === 'sandal') {
    return (<g>
      <rect width={W} height={H} fill="#100905" />
      <Dinding y0={0} y1={1350} col="#4a2a12" line="#120804" />
      <rect x={290} y={160} width={500} height={1190} fill="#020101" />
      <rect x={290} y={160} width={500} height={1190} fill="#0a0503" />
      <path d="M 290 1350 L 790 1350 L 920 1480 L 160 1480 Z" fill="#5a3216" opacity={0.7} />
      <radialGradient id="sg" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#ffb860" stopOpacity="0.45" /><stop offset="1" stopColor="#ff9a30" stopOpacity="0" /></radialGradient>
      <ellipse cx={540} cy={1440} rx={460} ry={120} fill="url(#sg)" />
      <g fill="#050302"><path d="M 400 1420 Q 380 1380 420 1368 L 520 1372 Q 556 1380 548 1416 L 540 1450 Q 440 1458 400 1440 Z" /><path d="M 590 1420 Q 570 1380 610 1368 L 710 1372 Q 746 1380 738 1416 L 730 1450 Q 630 1458 590 1440 Z" /></g>
      <rect y={1500} width={W} height={H} fill="#060302" />
    </g>);
  }
  const p = PAL.senja;
  return (<g>
    <Sky mood="senja" sx={560} sy={1000} r={760} />
    <Ridge seed={13} y={1000} amp={170} col={p.far} step={150} /><Ridge seed={17} y={1090} amp={110} col={p.mid2} step={120} />
    <rect x={-100} y={1020} width={W + 200} height={220} fill="#f0b070" opacity={0.18} />
    <Ridge seed={21} y={1210} amp={70} col={p.near} step={110} />
    {/* papan penunjuk di tiang miring */}
    <g transform="translate(540 1400) rotate(-3)"><rect x={-9} y={-740} width={18} height={760} fill={p.ink} /><path d="M -250 -780 L 190 -780 L 260 -730 L 190 -680 L -250 -680 Z" fill={p.ink} /><path d="M -190 -770 L 170 -770 M -190 -740 L 130 -740 M -190 -708 L 150 -708" stroke="#6a3a18" strokeWidth={5} opacity={0.5} /></g>
    <rect y={1380} width={W} height={H} fill={p.ink} /><Rumput x0={-20} x1={1100} y={1382} col={p.ink} seed={5} h={60} />
  </g>);
};
