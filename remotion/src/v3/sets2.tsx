import React from 'react';
import { Tokoh } from '../kelir/tokoh';
import { PRE } from '../v2/cast';
import { W, H, PAL, Sky, Ridge, Rumah, Rumput, Orang, R, sn, cl, sm } from './base';
import type { SP } from './sets1';
const INK = '#0a0503';
const Glow: React.FC<{ id: string; cx: number; cy: number; r: number; c?: string; op?: number }> = ({ id, cx, cy, r, c = '#ffe0a0', op = 0.8 }) => (<g><defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.35" stopColor="#ffb458" stopOpacity="0.4" /><stop offset="1" stopColor="#ff9030" stopOpacity="0" /></radialGradient></defs><circle cx={cx} cy={cy} r={r} fill={`url(#${id})`} opacity={op} /></g>);
/** kepala siluet profil menghadap kanan, pusat kepala di (0,0); ukuran dasar tinggi kepala ~170 */
const HEAD_P = 'M -42 -938 C -40 -968 -8 -984 22 -980 C 50 -976 60 -954 60 -934 C 60 -924 64 -918 68 -910 L 72 -902 C 68 -898 60 -898 60 -894 C 64 -890 64 -886 60 -884 C 62 -880 60 -876 56 -874 C 58 -864 52 -852 38 -844 L 8 -838 C -20 -838 -38 -862 -42 -892 Z';
/** sopir tampak samping memakai Tokoh repo; wajah diberi detail cahaya hangat (garis profil, mata, alis, bibir, telinga) agar terbaca saat di-zoom */
/** wajah Jatmiko (tokoh utama) dalam koordinat Tokoh: dipasang di atas kepala Tokoh preset jat. lelah: 0..1 (kelopak berat, kantung mata) */
export const WajahJat: React.FC<{ id: string; mulut?: number; lelah?: number }> = ({ id, mulut = 0, lelah = 0.6 }) => {
  const lid = 2 + 3 * lelah, dots = Array.from({ length: 26 }, (_, i) => ({ x: 22 + (i % 7) * 6.2 + 2 * R(i, 1), y: -872 + Math.floor(i / 7) * 6.5 + 2 * R(i, 2) }));
  return (<g>
    <defs><linearGradient id={id + 'g'} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#000" /><stop offset="0.45" stopColor="#555" /><stop offset="1" stopColor="#fff" /></linearGradient><mask id={id} maskUnits="userSpaceOnUse" x={-60} y={-1000} width={160} height={170}><rect x={-60} y={-1000} width={160} height={170} fill={`url(#${id}g)`} /></mask><filter id={id + 'b'} x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="0.45" /></filter></defs>
    <g filter={`url(#${id}b)`}>
      <path d={HEAD_P} fill="none" stroke="#f0a850" strokeWidth={2.4} opacity={0.85} mask={`url(#${id})`} />
      <path d="M 62 -930 Q 66 -918 70 -910" fill="none" stroke="#ffd58a" strokeWidth={2} opacity={0.8} />
      <ellipse cx={46} cy={-922} rx={9} ry={14} fill="#f0a850" opacity={0.1} />
      {/* dahi berkerut */}
      <path d="M 14 -968 Q 30 -974 48 -967" fill="none" stroke="#c98a3e" strokeWidth={1.4} opacity={0.35} /><path d="M 18 -960 Q 32 -965 50 -959" fill="none" stroke="#c98a3e" strokeWidth={1.2} opacity={0.28} />
      {/* mata lelah: putih mata, iris, kelopak atas berat */}
      <path d="M 22 -939 Q 34 -948 48 -939 Q 36 -931 22 -939 Z" fill="#e8d2a8" opacity={0.92} /><circle cx={37} cy={-939} r={3.6} fill="#120a06" /><circle cx={38.4} cy={-940.4} r={1.1} fill="#fff1c8" />
      <path d={`M 20 -940 Q 34 ${-950 + lid} 50 -940 L 50 ${-947 + lid * 0.6} Q 34 ${-958 + lid} 20 ${-947 + lid * 0.6} Z`} fill="#0a0503" />
      <path d="M 20 -940 Q 34 -948 50 -940" fill="none" stroke="#ffb458" strokeWidth={1} opacity={0.5} />
      <path d="M 24 -930 Q 36 -924 48 -930" fill="none" stroke="#7a4a22" strokeWidth={1.8} opacity={0.5 + 0.3 * lelah} />
      <path d="M 18 -952 Q 34 -961 54 -951" fill="none" stroke="#5a3418" strokeWidth={3.6} strokeLinecap="round" opacity={0.9} />
      {/* hidung dan cuping */}
      <path d="M 60 -910 Q 56 -902 58 -899" fill="none" stroke="#ffb458" strokeWidth={1.6} opacity={0.6} /><ellipse cx={55} cy={-899} rx={2.4} ry={1.6} fill="#000" opacity={0.7} />
      {/* bibir, garis senyum, kumis tipis */}
      <path d="M 54 -884 Q 46 -880 36 -883" fill="none" stroke="#ffb458" strokeWidth={2} opacity={0.7} /><path d={`M 36 -883 Q 44 ${-880 + mulut * 0.2} 56 -884`} fill="none" stroke="#2a1208" strokeWidth={1.6} opacity={0.7} />
      <path d="M 48 -893 Q 38 -889 28 -890" fill="none" stroke="#3a2412" strokeWidth={2.2} opacity={0.6} /><path d="M 44 -906 Q 38 -894 40 -884" fill="none" stroke="#c98a3e" strokeWidth={1.2} opacity={0.3} />
      {/* janggut tipis dan rahang */}
      {dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={0.9} fill="#c98a3e" opacity={0.35} />)}
      <path d="M 54 -870 Q 40 -852 20 -846" fill="none" stroke="#c98a3e" strokeWidth={1.6} opacity={0.45} />
      <ellipse cx={-8} cy={-918} rx={7} ry={13} fill="none" stroke="#c98a3e" strokeWidth={1.6} opacity={0.4} />
    </g>
  </g>);
};
/** sopir tampak samping memakai Tokoh repo; wajah Jatmiko diberi detail agar terbaca saat di-zoom */
export const Profil: React.FC<{ x: number; y: number; s?: number; col?: string; flip?: boolean; topi?: boolean; rot?: number; mulut?: number; children?: React.ReactNode }> = ({ x, y, s = 1, flip, mulut = 0 }) => {
  const k = 1.6 * s, d = flip ? -1 : 1, id = 'pf' + Math.round(x + y);
  return (<g>
    <g style={{ filter: 'brightness(0.32) contrast(1.15)' }}><Tokoh {...PRE.jat} x={x} y={y + 1486 * s} s={k} dir={d} arm={[0, 0]} /></g>
    <g transform={`translate(${x} ${y + 1486 * s}) scale(${d * k} ${k})`}><WajahJat id={id} mulut={mulut} /></g>
  </g>);
};
/** setir mobil besar dengan tangan menggenggam bagian atas */
const Setir: React.FC<{ x: number; y: number; s?: number; tangan?: boolean }> = ({ x, y, s = 1, tangan = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={420} ry={330} fill="none" stroke="#3a1e0c" strokeWidth={50} /><ellipse cx={0} cy={0} rx={420} ry={330} fill="none" stroke={INK} strokeWidth={40} /><ellipse cx={-6} cy={-6} rx={420} ry={330} fill="none" stroke="#f0a850" strokeWidth={4} opacity={0.5} /><ellipse cx={0} cy={0} rx={60} ry={50} fill={INK} /><rect x={-410} y={-14} width={820} height={30} fill={INK} /><rect x={-14} y={0} width={30} height={330} fill={INK} />
    {tangan && <g fill="#26130a" stroke="#f0a850" strokeWidth={4} strokeOpacity={0.7} strokeLinejoin="round">
      <path d="M -200 -296 Q -120 -360 -20 -352 Q 80 -348 130 -310 L 124 -236 Q 30 -222 -70 -226 Q -160 -226 -204 -240 Z" />
      {[-170, -104, -38, 28].map((a, i) => <path key={i} d={`M ${a} -300 Q ${a - 6} -236 ${a - 2} -198 Q ${a + 30} -190 ${a + 52} -226 L ${a + 50} -300 Z`} />)}
      <path d="M 126 -336 Q 190 -312 198 -258 Q 160 -230 120 -252 Z" /></g>}
  </g>);
/** S06: kabin truk dari samping (jendela besar, sopir profil, tangan di setir, jalan senja di luar) */
export const S06: React.FC<SP> = ({ t }) => {
  const sway = 3 * sn(t * 1.3);
  return (<g>
    <rect width={W} height={H} fill="#0e0704" />
    <g><Sky mood="senja" sx={700} sy={640} r={560} id="s6" /><Ridge seed={3} y={760} amp={120} col="#8a4020" step={150} /><Ridge seed={8} y={880} amp={90} col="#4a220e" step={120} /><rect x={-300} y={980} width={W + 600} height={500} fill="#1a0b05" /><path d="M -100 1180 L 380 980 L 520 980 L 760 1180 Z" fill="#6a3416" opacity={0.7} /></g>
    {[...Array(7)].map((_, i) => <rect key={i} x={((i * 260 - t * 220) % 1500 + 1500) % 1500 - 260} y={990 + 12 * (i % 3)} width={10} height={160} fill="#2a1208" opacity={0.7} />)}
    <path d="M 0 0 L 40 0 L 40 1180 L 0 1180 Z M 1040 0 L 1080 0 L 1080 1180 L 1040 1180 Z M 0 0 L 1080 0 L 1080 110 L 0 110 Z" fill="#050302" />
    <path d="M 0 1180 L 1080 1180 L 1080 1500 L 0 1500 Z" fill="#050302" /><path d="M 40 1180 Q 540 1110 1040 1180 L 1040 1210 L 40 1210 Z" fill="#12090a" />
    <g transform={`translate(0 ${sway})`}><Profil x={400} y={700} s={1.0} topi /></g>
    <Setir x={680} y={1300} s={0.78} />
    <Glow id="g6" cx={860} cy={600} r={520} op={0.3} />
  </g>);
};
/** S07: jalan tikungan: bambu besar di depan, truk kecil di tikungan (view 'truk'), roda besar (view 'roda') */
const BambuB: React.FC<{ x: number; h: number; w: number; t: number; seed: number }> = ({ x, h, w, t, seed }) => (
  <g transform={`translate(${x} 1400) rotate(${2.5 * sn(t * 0.8 + seed)})`} fill={INK}>
    <rect x={-w / 2} y={-h} width={w} height={h} />{Array.from({ length: Math.floor(h / 150) }, (_, i) => <rect key={i} x={-w / 2 - 5} y={-h + 120 + i * 150} width={w + 10} height={10} />)}
    {Array.from({ length: 6 }, (_, i) => { const y = -h + 20 + i * 60 + (i % 2) * 20, d = i % 2 ? 1 : -1; return <path key={i} d={`M 0 ${y} Q ${d * 100} ${y - 30 + 14 * sn(t * 1.1 + i)} ${d * 200} ${y + 60}  Q ${d * 100} ${y + 10} 0 ${y + 14} Z`} />; })}
  </g>);
export const S07: React.FC<SP> = ({ t, o }) => {
  if (o.v === 'roda') {
    const rot = t * 220;
    return (<g>
      <Sky mood="senja" sx={780} sy={760} r={700} id="s7r" />
      <rect y={1000} width={W} height={H} fill="#140a05" /><rect y={1000} width={W} height={26} fill="#f0b070" opacity={0.18} />
      <ellipse cx={540} cy={1500} rx={900} ry={120} fill="#e89a40" opacity={0.18} />
      <g transform={`translate(560 1330)`}><circle r={560} fill={INK} /><circle r={420} fill="#1a0c06" /><circle r={300} fill={INK} />
        <g transform={`rotate(${rot})`}>{[0, 72, 144, 216, 288].map((a) => <rect key={a} x={-26} y={-420} width={52} height={300} fill="#2a1409" transform={`rotate(${a})`} />)}<circle r={70} fill="#2a1409" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((a) => <rect key={a} x={-18} y={-560} width={36} height={60} fill="#1a0c06" transform={`rotate(${a * 45})`} />)}</g></g>
      {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(R(i, 1) * W + 120 * t * (0.5 + R(i, 5))) % W} cy={1050 + R(i, 2) * 300} r={2 + R(i, 3) * 3} fill="#ffcf8a" opacity={0.25 + 0.4 * R(i, 4)} />)}
    </g>);
  }
  const p = PAL.senja, tx = 80 + 880 * cl(o._p ?? 0);
  return (<g>
    <Sky mood="senja" sx={560} sy={760} r={800} id="s7" />
    <Ridge seed={13} y={880} amp={170} col={p.far} step={150} /><Ridge seed={17} y={990} amp={120} col={p.mid2} step={120} />
    <path d="M -100 1220 Q 360 1060 700 1070 Q 960 1080 1200 970 L 1200 1110 Q 880 1190 560 1190 Q 240 1200 -100 1340 Z" fill="#2a1408" />
    <path d="M -100 1226 Q 360 1066 700 1076 Q 960 1086 1200 976" fill="none" stroke="#f0a850" strokeWidth={4} opacity={0.4} />
    <g transform={`translate(${tx} ${1090 + 5 * sn(t * 9)}) scale(1.7)`}><rect x={-80} y={-70} width={110} height={60} fill={INK} /><rect x={40} y={-110} width={90} height={100} fill={INK} /><rect x={-80} y={-26} width={210} height={20} fill={INK} /><circle cx={-40} cy={0} r={22} fill={INK} /><circle cx={90} cy={0} r={22} fill={INK} />
      <path d="M 40 -110 L 130 -110 L 130 -60 L 40 -60 Z" fill="#f0a850" opacity={0.25} /></g>
    <BambuB x={110} h={1180} w={26} t={t} seed={1} /><BambuB x={250} h={1000} w={20} t={t} seed={2} /><BambuB x={960} h={1250} w={28} t={t} seed={3} />
    <rect y={1380} width={W} height={H} fill="#080403" />
  </g>);
};
/** S08: jembatan kecil dan pohon besar, truk menjauh */
export const S08: React.FC<SP> = ({ t }) => {
  const p = PAL.senja;
  return (<g>
    <Sky mood="senja" sx={560} sy={820} r={760} id="s8" />
    <Ridge seed={21} y={940} amp={140} col={p.far} step={150} /><Ridge seed={25} y={1030} amp={90} col={p.mid2} step={120} />
    <g transform="translate(560 1150)"><rect x={-300} y={-30} width={600} height={22} fill={INK} /><rect x={-300} y={-70} width={600} height={8} fill={INK} />{[-300, -200, -100, 0, 100, 200, 300].map((x) => <rect key={x} x={x - 4} y={-70} width={8} height={44} fill={INK} />)}{[-250, 0, 250].map((x) => <rect key={x} x={x - 14} y={-8} width={28} height={140} fill={INK} />)}</g>
    <g transform={`translate(${620 + 30 * sn(t * 0.2)} 1118)`} opacity={0.95}><rect x={-30} y={-26} width={44} height={22} fill={INK} /><rect x={14} y={-40} width={34} height={36} fill={INK} /><circle cx={-12} cy={0} r={8} fill={INK} /><circle cx={34} cy={0} r={8} fill={INK} /></g>
    <g transform="translate(220 1380)" fill={INK}><path d="M -26 0 Q -20 -420 -60 -700 L 60 -700 Q 20 -420 28 0 Z" /><ellipse cx={0} cy={-820} rx={300} ry={260} />{[[-200, -700, 160, 110], [190, -720, 170, 120], [-40, -980, 190, 130]].map(([x, y, rx, ry], i) => <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} />)}</g>
    <rect y={1380} width={W} height={H} fill="#080403" />
  </g>);
};
/** S09: kabut malam tebal; dua cahaya lampu depan (view 'lampu'), kaca depan berembun (view 'kaca') */
export const S09: React.FC<SP> = ({ t, o }) => {
  if (o.v === 'kaca') {
    return (<g>
      <rect width={W} height={H} fill="#10151c" />
      <Glow id="g9" cx={540} cy={760} r={640} c="#cfe0ff" op={0.5} />
      <path d="M -50 1400 L 480 700 L 620 700 L 1130 1400 Z" fill="#2a3340" opacity={0.7} />
      <rect width={W} height={H} fill="#aab8c8" opacity={0.2} />
      {Array.from({ length: 70 }, (_, i) => <ellipse key={i} cx={R(i, 1) * W} cy={150 + ((R(i, 2) * 1200 + 40 * t * (0.3 + R(i, 7))) % 1200)} rx={6 + R(i, 3) * 14} ry={9 + R(i, 4) * 22} fill="#e8f0ff" opacity={0.18 + 0.3 * R(i, 5)} />)}
      <g transform={`rotate(${-26 + 40 * sm(0.5 + 0.5 * sn(t * 1.2))} 540 1500)`}><rect x={520} y={620} width={26} height={880} fill={INK} /></g>
      <rect y={1360} width={W} height={H} fill="#04060a" />
    </g>);
  }
  return (<g>
    <rect width={W} height={H} fill="#10151c" />
    <Sky mood="malam" sx={540} sy={900} r={900} id="s9" />
    <path d="M 120 1500 L 480 1000 L 600 1000 L 960 1500 Z" fill="#1c222c" opacity={0.8} />
    {[0.24, 0.76].map((fx, i) => <g key={i}><path d={`M ${W * fx} 1210 L ${W * fx - 260} 560 L ${W * fx + 260} 560 Z`} fill="#fff1c8" opacity={0.2} /><circle cx={W * fx} cy={1210} r={40} fill="#fff6d8" /></g>)}
    <g fill={INK}><path d="M 160 1500 L 190 1330 Q 360 1290 540 1294 Q 720 1290 890 1330 L 920 1500 Z" /></g>
    {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={(i * 340 - 40 * t) % 1400} cy={1080 + 90 * (i % 2)} rx={520} ry={110} fill="#b8c8dc" opacity={0.16} />)}
    <rect y={1380} width={W} height={H} fill="#04060a" />
  </g>);
};
/** S10: kabin dalam: jam dashboard (view 'jam'), tangan di setir + spion (view 'tangan'), sopir menguap (view 'sopir') */
export const S10: React.FC<SP> = ({ t, o }) => {
  const v = o.v ?? 'jam';
  if (v === 'jam') {
    const m = 30 * 6, h = 10.5 * 30;
    return (<g>
      <rect width={W} height={H} fill="#0a0e08" /><Glow id="g10" cx={540} cy={760} r={760} c="#b8ffb0" op={0.45} />
      <circle cx={540} cy={760} r={400} fill="#050806" /><circle cx={540} cy={760} r={372} fill="#9be898" opacity={0.18} /><circle cx={540} cy={760} r={372} fill="none" stroke="#a6f0a0" strokeWidth={5} opacity={0.7} />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={535} y={410} width={10} height={i % 3 === 0 ? 54 : 30} fill="#b8ffb0" opacity={0.85} transform={`rotate(${i * 30} 540 760)`} />)}
      <g transform={`rotate(${h} 540 760)`}><rect x={528} y={520} width={24} height={250} rx={10} fill="#d8ffd0" /></g><g transform={`rotate(${m + 1.5 * sn(t)} 540 760)`}><rect x={533} y={420} width={14} height={350} rx={7} fill="#d8ffd0" /></g><circle cx={540} cy={760} r={20} fill="#d8ffd0" />
      <rect y={1380} width={W} height={H} fill="#030503" /><path d="M 0 1180 Q 540 1110 1080 1180 L 1080 1380 L 0 1380 Z" fill="#050806" />
    </g>);
  }
  if (v === 'tangan') {
    return (<g>
      <rect width={W} height={H} fill="#0e0905" /><Glow id="g10b" cx={760} cy={420} r={720} c="#ffd58a" op={0.45} />
      <rect x={240} y={140} width={600} height={220} rx={26} fill={INK} /><rect x={262} y={162} width={556} height={176} rx={14} fill="#f0a850" /><rect x={262} y={162} width={556} height={176} rx={14} fill="#ffe0a0" opacity={0.35} />
      <path d="M 470 262 Q 600 190 730 262 Q 600 322 470 262 Z" fill={INK} /><ellipse cx={600} cy={262} rx={38} ry={22} fill="#f0a850" opacity={0.85} /><circle cx={600} cy={262} r={15} fill={INK} /><path d={`M 462 262 Q 600 ${176 + 60 * (0.5 + 0.5 * sn(t * 0.8))} 738 262 L 738 232 Q 600 ${120} 462 232 Z`} fill="#26130a" />
      <rect x={530} y={90} width={20} height={60} fill={INK} />
      <Setir x={540} y={1260} s={1.05} />
    </g>);
  }
  const yawn = 0.5 + 0.5 * sn(t * 1.1);
  return (<g>
    <rect width={W} height={H} fill="#0e0905" /><Glow id="g10c" cx={820} cy={480} r={760} c="#ffd58a" op={0.5} />
    <Profil x={470} y={620} s={1.25} topi mulut={26 * yawn} rot={-3 * yawn} />
  </g>);
};
/** S11: desa jauh di lembah gelap (view 'jauh') atau banyak jendela menyala menuruni lembah (view 'ramai') */
export const S11: React.FC<SP> = ({ t, o }) => {
  const ramai = o.v === 'ramai';
  return (<g>
    <rect width={W} height={H} fill="#0a0e18" />
    <Sky mood="malam" sx={640} sy={700} r={800} id="s11" />
    <Ridge seed={5} y={900} amp={150} col="#1c2230" step={150} /><Ridge seed={9} y={1010} amp={100} col="#10141e" step={120} />
    <Ridge seed={14} y={1130} amp={80} col="#080a12" step={110} />
    {Array.from({ length: ramai ? 48 : 8 }, (_, i) => { const row = ramai ? Math.floor(i / 8) : 0, x = ramai ? 220 + (i % 8) * 78 + row * 14 + 6 * R(i, 1) : 300 + R(i, 1) * 560, y = ramai ? 1030 + row * 46 : 1060 + R(i, 2) * 70; const on = ramai ? 1 : 0.6 + 0.4 * sn(t * 3 + i); return <g key={i}><rect x={x} y={y} width={ramai ? 16 : 10} height={ramai ? 20 : 14} fill="#ffd58a" opacity={on * 0.95} /><circle cx={x + 8} cy={y + 8} r={ramai ? 26 : 22} fill="#ffb458" opacity={0.08 * on} /></g>; })}
    <path d="M 100 1500 Q 420 1280 500 1100 Q 520 1060 560 1020" fill="none" stroke="#2a3040" strokeWidth={90} opacity={0.6} strokeLinecap="round" />
    <rect y={1380} width={W} height={H} fill="#04060a" />
  </g>);
};
