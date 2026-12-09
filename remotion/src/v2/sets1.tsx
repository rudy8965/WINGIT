import React from 'react';
import { W, H, R, sn, cl, sm, Layer, Bintang, Bulan, Punggung, Bambu, Awan, Kabut, Api, Orang, Bocah, Panggung } from './base';
export type Opt = Record<string, any>;
type SP = { t: number; o: Opt };
const hx = (h: string) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
export const mh = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b), v = cl(u); return `rgb(${p.map((c, i) => Math.round(c + (q[i] - c) * v)).join(',')})`; };

// ===== A. Lembah senja: matahari turun di balik bukit, atap desa kecil di dasar lembah =====
export const SetA: React.FC<SP> = ({ t, o }) => {
  const sun = o.sun ?? 0, nt = o.night ?? cl((sun - 0.35) / 0.5), lit = o.lit ?? cl(sun * 1.5), kb = o.kabut ?? 0.4;
  const sy = 430 + sun * 300, sx = 1180 - sun * 40;
  return (<g>
    <defs><linearGradient id="vaS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mh('#2e2a5c', '#03050d', nt)} /><stop offset="0.55" stopColor={mh('#e0683a', '#0c1630', nt)} /><stop offset="1" stopColor={mh('#f8b45c', '#1a2a4c', nt)} /></linearGradient></defs>
    <Layer d={0.1}><rect x={-600} y={-300} width={W + 1200} height={H + 600} fill="url(#vaS)" />
      {nt < 0.9 && <g opacity={1 - nt * 0.9}><circle cx={sx} cy={sy} r={104} fill="#ffe8b0" /><circle cx={sx} cy={sy} r={460} fill="url(#vwarm)" opacity={0.8} /></g>}
      {nt > 0.2 && <g><Bintang t={t} k={cl(nt * 1.3)} /><Bulan x={1560} y={170} /></g>}
      <Awan t={t} y={200} col={mh('#c85a52', '#10182c', nt)} op={0.6} /><Awan t={t} y={310} col={mh('#9a4a5c', '#0c1424', nt)} op={0.5} sp={4} /></Layer>
    <Layer d={0.3}><Punggung seed={3} y={650} amp={120} col={mh('#6a3646', '#091226', nt)} step={260} /></Layer>
    <Layer d={0.5}><Punggung seed={8} y={700} amp={90} col={mh('#4a2a3a', '#070e1c', nt)} step={220} /></Layer>
    <Layer d={0.75}>
      <Punggung seed={14} y={760} amp={50} col={mh('#2c1a22', '#050a14', nt)} step={200} />
      <rect x={-600} y={770} width={W + 1200} height={500} fill={mh('#241418', '#04080f', nt)} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M -600 ${800 + i * 28} Q ${500 + 60 * i} ${776 + i * 28} 1100 ${806 + i * 28} T 2500 ${796 + i * 28}`} stroke={mh('#8a5a3a', '#14203a', nt)} strokeWidth={4 + i} fill="none" opacity={0.6} />)}
      <g>{Array.from({ length: 22 }, (_, i) => { const x = 160 + R(i, 1) * 1600, y = 735 + R(i, 2) * 40; return <Panggung key={i} x={x} y={y} s={0.28 + R(i, 3) * 0.1} col={mh('#1c1014', '#04060c', nt)} lit={lit * (0.5 + 0.5 * R(i, 4))} t={t} seed={i} tirai={false} />; })}</g>
      {lit > 0.2 && <ellipse cx={940} cy={720} rx={760} ry={100} fill="url(#vwarm)" opacity={0.3 * lit} />}
      {lit > 0.1 && Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${360 + i * 280} 690 q ${14 * sn(t * 0.5 + i)} -50 ${6 * sn(t * 0.4 + i)} -110 q 14 -50 0 -100`} stroke={mh('#c8a090', '#3a4660', nt)} strokeWidth={9} fill="none" opacity={0.25} />)}
    </Layer>
    <Layer d={1.5}>{[-120, 150, 1700, 1960].map((x, i) => <Bambu key={i} x={x} y={1130} s={1.1 + 0.2 * (i % 2)} col={mh('#12090c', '#020307', nt)} seed={i + 2} t={t} />)}<rect x={-400} y={1000} width={W + 800} height={300} fill="#010207" opacity={0.7} /></Layer>
    <Kabut t={t} k={kb} y={720} />
    {o.peta && <Layer d={1.5}><g transform="translate(960 700) rotate(-4)"><rect x={-560} y={-240} width={1120} height={520} rx={10} fill="#c9b48a" /><rect x={-560} y={-240} width={1120} height={520} fill="#2a1a08" opacity={0.25} />{[-280, 0, 280].map((x) => <line key={x} x1={x} y1={-240} x2={x} y2={280} stroke="#8a7048" strokeWidth={3} opacity={0.6} />)}<path d="M -520 160 Q -200 40 0 120 T 520 -60" stroke="#6a4a2a" strokeWidth={8} fill="none" /><path d="M -300 -200 Q -120 -60 60 -120 T 440 220" stroke="#5a7a8a" strokeWidth={10} fill="none" opacity={0.7} /><circle cx={120} cy={20} r={70} fill="none" stroke="#3a2410" strokeWidth={6} strokeDasharray="14 12" /><text x={120} y={44} textAnchor="middle" fontFamily="Special Elite" fontSize={80} fill="#3a2410" opacity={0.7}>?</text><ellipse cx={0} cy={20} rx={600} ry={300} fill="url(#vwarm)" opacity={0.25} /></g></Layer>}
  </g>);
};

// ===== B. Gerbang desa: papan kayu, obor, beringin besar di tikungan =====
export const SetB: React.FC<SP> = ({ t, o }) => {
  const nt = o.night ?? 0.7, lit = o.lit ?? 1, kb = o.kabut ?? 0.5, gl = 1 + 0.06 * sn(t * 13) * sn(t * 3.1);
  return (<g>
    <defs><linearGradient id="vbS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mh('#2a2858', '#03050d', nt)} /><stop offset="0.6" stopColor={mh('#c45e3a', '#0a1328', nt)} /><stop offset="1" stopColor={mh('#e89a56', '#16243e', nt)} /></linearGradient>
      <linearGradient id="vbG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mh('#241612', '#080d16', nt)} /><stop offset="1" stopColor="#010206" /></linearGradient></defs>
    <Layer d={0.1}><rect x={-600} y={-300} width={W + 1200} height={H + 600} fill="url(#vbS)" /><Bintang t={t} k={nt} n={50} /><Bulan x={1380} y={150} r={50} /></Layer>
    <Layer d={0.35}><Punggung seed={21} y={620} amp={210} col={mh('#43263a', '#091226', nt)} step={150} /></Layer>
    <Layer d={0.65}>
      <Punggung seed={25} y={760} amp={90} col={mh('#2a1a22', '#050a14', nt)} step={100} />
      {[1130, 1340, 1540, 1760].map((x, i) => <Panggung key={i} x={x} y={800 + 14 * (i % 2)} s={0.52 + 0.04 * (i % 3)} col="#04060b" lit={lit} t={t} seed={i} lbr={280} />)}
      <ellipse cx={1400} cy={760} rx={520} ry={110} fill="url(#vwarm)" opacity={0.2 * lit} />
    </Layer>
    <Layer d={1}>
      <rect x={-400} y={860} width={W + 800} height={400} fill="url(#vbG)" />
      <path d="M -200 1180 Q 420 980 940 900 Q 1180 862 1500 850 L 1580 872 Q 1240 906 1060 950 Q 760 1040 700 1180 Z" fill={mh('#6a4a30', '#243652', nt)} opacity={0.95} /><path d="M 300 1100 Q 640 990 940 930 Q 1180 890 1480 868" stroke={mh('#8a6a48', '#3a5070', nt)} strokeWidth={5} fill="none" opacity={0.6} />
      {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={260 + i * 80 + R(i, 1) * 30} cy={1070 - i * 14 + R(i, 2) * 8} rx={12} ry={5} fill="#000" opacity={0.25} />)}
      {/* papan nama: dua tiang kayu + papan lapuk + obor */}
      <g transform="translate(700 900)"><g fill="#0a0604"><rect x={-300} y={-300} width={18} height={310} /><rect x={282} y={-300} width={18} height={310} /><rect x={-330} y={-330} width={660} height={26} /></g>
        <rect x={-282} y={-290} width={564} height={150} rx={6} fill="#2a1a10" /><rect x={-282} y={-290} width={564} height={150} rx={6} fill="none" stroke="#0a0604" strokeWidth={8} />
        {Array.from({ length: 5 }, (_, i) => <line key={i} x1={-282} y1={-262 + i * 30} x2={282} y2={-262 + i * 30} stroke="#120a05" strokeWidth={3} opacity={0.7} />)}
        <text x={0} y={-212} textAnchor="middle" fontFamily="Special Elite" fontSize={54} letterSpacing={6} fill="#c9a070" opacity={0.85}>SELAMAT DATANG</text>
        <text x={0} y={-166} textAnchor="middle" fontFamily="Special Elite" fontSize={30} letterSpacing={10} fill="#9a7852" opacity={0.6}>— D U S U N —</text>
        <g transform="translate(-340 -150)"><rect x={-5} y={-30} width={10} height={170} fill="#0a0604" /><Api x={0} y={-40} s={1.0 * gl} t={t} i={1} /></g><g transform="translate(340 -150)"><rect x={-5} y={-30} width={10} height={170} fill="#0a0604" /><Api x={0} y={-40} s={1.0 * gl} t={t} i={2} /></g></g>
    </Layer>
    <Layer d={1.55}>
      <g transform="translate(1700 1180)" fill="#020308">
        <path d="M -200 0 Q -170 -300 -120 -560 Q -100 -700 -60 -760 L 80 -760 Q 130 -640 150 -520 Q 200 -260 250 0 Z" />
        <path d="M -60 -300 Q -160 -420 -300 -470 Q -200 -380 -140 -240 Z" /><path d="M 90 -330 Q 220 -440 360 -460 Q 250 -370 170 -230 Z" />
        {[[-120, -800, 300, 170], [120, -840, 340, 190], [-330, -700, 220, 120], [350, -700, 230, 130], [0, -960, 300, 120]].map(([cx, cy, rx, ry], i) => <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} />)}
        {Array.from({ length: 18 }, (_, i) => { const x0 = -460 + i * 52, sw = 8 * sn(t * 0.6 + i), ln = 360 + R(i, 5) * 430; return <path key={i} d={`M ${x0} -740 Q ${x0 + sw} ${-740 + ln * 0.5} ${x0 + sw * 0.6} ${-740 + ln}`} stroke="#020308" strokeWidth={4 + R(i, 6) * 6} fill="none" />; })}
      </g>
    </Layer>
    <Kabut t={t} k={kb} y={780} />
  </g>);
};

// ===== C. Deretan rumah panggung: jendela menyala, siluet di balik tirai =====
export const SetC: React.FC<SP> = ({ t, o }) => {
  const lit = o.lit ?? 1, nt = o.night ?? 0.9, kb = o.kabut ?? 0.3;
  const L = (i: number) => (o.padam !== undefined ? cl(1 - o.padam * (1.7 - R(i, 7) * 1.3)) : 1) * lit;
  return (<g>
    <defs><linearGradient id="vcS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#03050d" /><stop offset="0.7" stopColor="#0c1630" /><stop offset="1" stopColor="#1c2c4c" /></linearGradient>
      <linearGradient id="vcG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c121c" /><stop offset="1" stopColor="#010206" /></linearGradient></defs>
    <Layer d={0.1}><rect x={-600} y={-300} width={W + 1200} height={H + 600} fill="url(#vcS)" /><Bintang t={t} n={70} /><Bulan x={300} y={140} r={50} /></Layer>
    <Layer d={0.35}><Punggung seed={31} y={560} amp={190} col="#08101e" step={150} /></Layer>
    <Layer d={0.7}>{[-200, 150, 520, 900, 1280, 1650, 2000].map((x, i) => <Panggung key={i} x={x} y={760 + 10 * (i % 2)} s={0.5} col="#04060c" lit={L(i + 20)} t={t} seed={i + 5} siluet={o.siluet && i % 2 === 0} lbr={290} />)}<rect x={-600} y={760} width={W + 1200} height={420} fill="url(#vcG)" /></Layer>
    <Layer d={1}>{[-260, 360, 1000, 1640, 2200].map((x, i) => <Panggung key={i} x={x} y={920} s={0.95} col="#02030a" lit={L(i)} t={t} seed={i} siluet={o.siluet && i % 2 === 1} lbr={340} />)}
      <rect x={-600} y={920} width={W + 1200} height={400} fill="url(#vcG)" /><path d="M -600 1010 Q 900 960 2500 1010 L 2500 1080 L -600 1080 Z" fill="#0e1622" opacity={0.8} /></Layer>
    <Layer d={1.4}><g fill="#010207">{Array.from({ length: 14 }, (_, i) => <g key={i}><rect x={-300 + i * 220} y={940} width={9} height={160} /><rect x={-300 + i * 220 - 30} y={960} width={70} height={5} /></g>)}</g></Layer>
    <Kabut t={t} k={kb} y={820} />
  </g>);
};

// ===== F. Jalan desa: pos ronda, tiang lampu, teras, anak dan warga (atau kosong) =====
const Kursi: React.FC<{ x: number; y: number; s?: number; goyang?: number; t: number }> = ({ x, y, s = 1, goyang = 0, t }) => (<g transform={`translate(${x} ${y}) scale(${s}) rotate(${goyang * 7 * sn(t * 1.6)})`} fill="#06070c"><rect x={-26} y={-60} width={8} height={60} /><rect x={22} y={-60} width={8} height={60} /><rect x={-30} y={-62} width={64} height={9} /><rect x={-32} y={-120} width={8} height={62} /><rect x={-32} y={-124} width={14} height={6} /><path d="M -32 -112 L 8 -88 L -32 -88 Z" opacity={0.7} /></g>);
export const SetF: React.FC<SP> = ({ t, o }) => {
  const ram = o.ramai ?? 1, lit = o.lit ?? 1, kb = o.kabut ?? 0.25, ko = !!o.kosong;
  const warga = [[300, 1.0, 1], [520, 0.95, 0], [1180, 1.05, 1], [1420, 1.0, 0], [1640, 0.9, 1]] as const;
  return (<g>
    <defs><linearGradient id="vfS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#03050d" /><stop offset="0.7" stopColor="#0c1630" /><stop offset="1" stopColor="#1a2a4a" /></linearGradient>
      <linearGradient id="vfG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0e1520" /><stop offset="1" stopColor="#010206" /></linearGradient></defs>
    <Layer d={0.1}><rect x={-600} y={-300} width={W + 1200} height={H + 600} fill="url(#vfS)" /><Bintang t={t} n={60} /><Bulan x={1560} y={150} r={52} /></Layer>
    <Layer d={0.35}><Punggung seed={41} y={540} amp={180} col="#08101e" step={150} /></Layer>
    <Layer d={0.7}>{[-100, 330, 760, 1190, 1620, 2050].map((x, i) => <Panggung key={i} x={x} y={740} s={0.5} col="#04060c" lit={lit} t={t} seed={i + 9} siluet={!ko && i % 2 === 0} lbr={290} />)}</Layer>
    <Layer d={1}>
      <rect x={-600} y={760} width={W + 1200} height={400} fill="url(#vfG)" />
      <path d="M -600 1100 L 560 836 L 1360 836 L 2520 1100 Z" fill="#2a3a56" opacity={0.95} /><path d="M -300 1100 L 700 842 M 2220 1100 L 1220 842" stroke="#3c4f72" strokeWidth={6} opacity={0.6} /><path d="M 960 1100 L 960 842" stroke="#34466a" strokeWidth={8} strokeDasharray="40 50" opacity={0.5} />
      {/* pos ronda + kentongan */}
      <g transform="translate(1560 930) scale(1.25)"><g fill="#03050a"><rect x={-90} y={-150} width={10} height={150} /><rect x={80} y={-150} width={10} height={150} /><rect x={-92} y={-44} width={184} height={12} /><path d="M -130 -148 L 0 -230 L 130 -148 Z" /></g>
        <g transform={`translate(-60 -130) rotate(${o.kentong ? 5 * sn(t * 1.4) : 0})`}><rect x={-4} y={-30} width={2} height={30} fill="#03050a" /><rect x={-24} y={0} width={46} height={22} rx={11} fill="#03050a" /></g>
        {lit > 0 && <ellipse cx={0} cy={-100} rx={130} ry={70} fill="url(#vwarm)" opacity={0.6 * lit} />}
        {!ko && ram > 0.3 && [-34, 28].map((wx, i) => <Orang key={i} x={wx} y={-42} s={0.55} duduk pucat={!!o.pucat} t={t} i={i} />)}</g>
      {/* tiang lampu */}
      <g transform="translate(260 920)"><ellipse cx={70} cy={-340} rx={310} ry={250} fill="url(#vwarm)" opacity={0.85 * lit} /><rect x={-7} y={-380} width={14} height={380} fill="#020308" /><path d="M -7 -380 Q 40 -400 90 -376 L 90 -364 Q 40 -384 -7 -366 Z" fill="#020308" /><ellipse cx={74} cy={-368} rx={22} ry={8} fill="#fff4c8" /></g>
      {/* kursi teras kosong atau terisi */}
      {[560, 960, 1320].map((x, i) => <Kursi key={i} x={x} y={832} s={0.9} goyang={ko && i === 1 ? 1 : 0} t={t} />)}
      {ko && o.kipas && <path d="M 1010 1010 L 1000 982 Q 1010 970 1022 982 Z" fill="#05060b" />}
      {!ko && warga.map(([x, s, d], i) => ram > 0.2 && <Orang key={i} x={x} y={900 + 20 * (i % 2)} s={s * 0.8} dir={d ? 1 : -1} pucat={!!o.pucat} kopiah={i % 2 === 0} kipas={i % 2 === 1} ibu={i % 2 === 1} t={t} i={i} rim />)}
      {!ko && ram > 0.5 && [0, 1, 2].map((i) => <Bocah key={i} x={820 + i * 110} y={1000 + 14 * i} s={0.8} t={t} i={i} pucat={!!o.pucat} />)}
    </Layer>
    <Layer d={1.4}>{Array.from({ length: 8 }, (_, i) => <rect key={i} x={-250 + i * 340} y={1020} width={9} height={120} fill="#010207" />)}</Layer>
    <Kabut t={t} k={kb} y={800} />
  </g>);
};
