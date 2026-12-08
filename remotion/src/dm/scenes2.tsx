import React from 'react';
import { W, H, R, L, Motes, Kabut } from './dart';
import { Mtn, Pohon, Cemara, LampuJalan, DRumah, Warga, Truk } from './parts';
type Opt = Record<string, any>;
const sn = Math.sin;

// ---------- 4. warung kecil di pinggir jalan desa ----------
export const DWarung: React.FC<{ t: number; o: Opt }> = ({ t, o }) => {
  const fl = (o.gelap ? 0.4 : 0.9) + 0.07 * sn(t * 8) * sn(t * 2.7) + (o.kedip ? 0.15 * sn(t * 29) : 0);
  const wx = 760;
  return (<g>
    <defs><linearGradient id="dwS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#03050c" /><stop offset="0.7" stopColor="#0c1630" /><stop offset="1" stopColor="#18243e" /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#dwS)" />
    {Array.from({ length: 34 }, (_, i) => <circle key={i} cx={R(i, 1) * W} cy={R(i, 2) * 330} r={1 + R(i, 3) * 1.3} fill="#dde6ff" opacity={0.2 + 0.4 * R(i, 4)} />)}
    <L k="far"><Mtn seed={6} y={620} amp={200} col="#080e1e" step={150} /></L>
    <L k="back">
      {o.beringin ? <g><path d="M 1260 880 Q 1250 600 1230 420 Q 1160 330 1100 360 Q 1040 300 1000 340 Q 940 330 920 400 Q 940 460 1010 450 Q 1090 480 1170 440 Q 1260 470 1340 430 Q 1420 400 1470 360 Q 1540 340 1600 400 Q 1580 470 1520 470 Q 1440 500 1330 470 L 1300 880 Z" fill="#03050a" />
        {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M ${1000 + i * 28} 440 Q ${1000 + i * 28 + 8 * sn(t * 0.8 + i)} 620 ${1000 + i * 28 + 4} ${760 + 40 * R(i, 2)}`} stroke="#03050a" strokeWidth={5} fill="none" />)}
        <path d="M 1150 1080 Q 1210 960 1260 880" stroke="#0e1424" strokeWidth={140} fill="none" opacity={0.7} /></g>
        : <g>{[1180, 1420, 1680].map((x, i) => <DRumah key={i} x={x} y={880} s={0.72 + 0.08 * i} col="#05070e" lit={o.gelap ? 0 : 1} t={t} seed={i} />)}{[1040, 1860].map((x, i) => <Pohon key={i} x={x} y={900} s={0.9} col="#03060c" seed={i} />)}</g>}
    </L>
    {/* jalan desa */}
    <rect y={880} width={W} height={H - 880} fill="#070b14" /><path d="M 0 1000 L 1920 960" stroke="#1a2236" strokeWidth={4} />
    {!o.gelap && <ellipse cx={1500} cy={990} rx={620} ry={70} fill="#e0a040" opacity={0.08} />}
    {/* warung: atap rumbia, tiang, etalase, bohlam */}
    <g transform={`translate(${wx} 900)`}>
      <g fill="#04050a"><rect x={-300} y={-350} width={16} height={350} /><rect x={284} y={-350} width={16} height={350} /><rect x={-300} y={-190} width={600} height={20} /><rect x={-300} y={-110} width={600} height={110} />
        <path d="M -360 -340 L 0 -450 L 360 -340 L 320 -312 L 0 -400 L -320 -312 Z" /><path d="M -340 -330 L 340 -330 L 340 -300 L -340 -300 Z" />
        {Array.from({ length: 22 }, (_, i) => <line key={i} x1={-340 + i * 31} y1={-330} x2={-346 + i * 31} y2={-292} stroke="#1a0e08" strokeWidth={5} />)}</g>
      {/* etalase kaca berisi gorengan */}
      <g><rect x={-264} y={-190} width={290} height={78} fill="#1a1006" /><rect x={-256} y={-184} width={274} height={66} fill="#e0a040" opacity={0.28 * fl} />{[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cx={-230 + i * 44} cy={-134} rx={18} ry={9} fill="#7a4a14" opacity={0.9} />)}<rect x={-264} y={-190} width={290} height={5} fill="#04050a" /></g>
      {/* gelas dan teko di meja */}
      <g fill="#04050a"><rect x={60} y={-135} width={26} height={24} rx={4} /><rect x={110} y={-135} width={26} height={24} rx={4} /><path d="M 170 -112 Q 168 -160 200 -160 Q 232 -160 230 -112 Z" /><rect x={196} y={-176} width={10} height={16} /></g>
      <ellipse cx={74} cy={-146} rx={10} ry={5} fill="#c4741c" opacity={0.7 * fl} /><ellipse cx={74} cy={-150} rx={4} ry={10} fill="#e8e0d0" opacity={0.12} />
      {/* bohlam kuning: satu sumber hangat */}
      <line x1={-10} y1={-330} x2={-10} y2={-282} stroke="#03030a" strokeWidth={4} /><circle cx={-10} cy={-262} r={260 * fl} fill="url(#dglow)" opacity={0.9 * fl} /><ellipse cx={-10} cy={-264} rx={16} ry={20} fill="#fff4cc" />
      {/* bangku panjang */}
      <g><rect x={-336} y={-62} width={312} height={20} rx={3} fill="#2a1a0e" /><rect x={-336} y={-62} width={312} height={4} fill="#c89a5a" opacity={0.35} /><rect x={-320} y={-42} width={14} height={42} fill="#1c1208" /><rect x={-54} y={-42} width={14} height={42} fill="#1c1208" /><rect x={-330} y={-150} width={10} height={90} fill="#1c1208" opacity={0.0} /></g>
      <g fill="#04050a"><rect x={-110} y={-4} width={0} height={0} /></g>
      <rect x={-300} y={0} width={600} height={6} fill="#000" opacity={0.5} />
      <text x={-10} y={-312} textAnchor="middle" fontFamily="'Special Elite',serif" fontSize={26} fill="#e0b060" opacity={0.7 * fl}>WARUNG KOPI</text>
    </g>
    {o.lampuJalan && <LampuJalan x={1620} y={1000} s={1.15} t={t} on />}
    <Kabut t={t} k={0.8} y={800} />
    <Motes t={t} n={12} y0={250} y1={900} />
  </g>);
};

// ---------- 5. lampu jalan dan laki-laki tua berbaju putih di seberang jalan ----------
export const DLampu: React.FC<{ t: number; o: Opt }> = ({ t, o }) => {
  const near = o.dekat ?? 0, ox = 1240 - near * 560, sc = 0.9 + near * 1.35, fl = 0.92 + 0.07 * sn(t * 9) * sn(t * 2.4) + (o.kedip ? 0.2 * sn(t * 33) : 0);
  return (<g>
    <defs><linearGradient id="dlS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#03050c" /><stop offset="1" stopColor="#14203a" /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#dlS)" />
    <L k="far"><Mtn seed={8} y={640} amp={190} col="#080e1e" step={150} /></L>
    <L k="back">{[150, 520, 1500].map((x, i) => <DRumah key={i} x={x} y={820} s={0.8} col="#05070e" lit={o.gelap ? 0 : 1} t={t} seed={i} />)}</L>
    <rect y={820} width={W} height={H - 820} fill="#070b14" />
    <path d="M 0 960 L 1920 940" stroke="#1a2236" strokeWidth={4} />
    {/* lampu jalan di sisi seberang */}
    <g transform="translate(1180 960)"><ellipse cx={0} cy={-420} rx={380 * fl} ry={330 * fl} fill="url(#dglow)" opacity={0.9} /><ellipse cx={0} cy={-40} rx={360} ry={46} fill="#ffd88a" opacity={0.2 * fl} /><rect x={-7} y={-500} width={14} height={500} fill="#03040a" /><path d="M -7 -500 Q 26 -520 60 -496 L 60 -484 Q 26 -506 -7 -484 Z" fill="#03040a" /><ellipse cx={40} cy={-486} rx={26} ry={9} fill="#fff4cc" /></g>
    {/* laki-laki tua berbaju putih lusuh: wajah dalam bayangan */}
    <g transform={`translate(${ox} 980) scale(${sc})`}><g filter="url(#prim)"><g opacity={o.muncul ?? 1}>
      <path d="M -52 -330 Q -62 -180 -56 -20 L -46 0 L -14 0 L -8 -140 L 8 -140 L 14 0 L 46 0 L 56 -20 Q 62 -180 52 -330 Z" fill="#d6d4c8" /><path d="M -52 -330 Q -80 -280 -86 -150 L -70 -146 Q -60 -240 -40 -290 Z M 52 -330 Q 80 -280 86 -150 L 70 -146 Q 60 -240 40 -290 Z" fill="#cac8bc" />
      <path d="M -20 -330 L -14 -80 M 8 -330 L 12 -90" stroke="#8a887c" strokeWidth={3} opacity={0.6} /><path d="M -40 -240 q 10 14 4 40 M 28 -200 q 10 10 2 30" stroke="#7a786c" strokeWidth={4} fill="none" opacity={0.5} />
      <ellipse cx={0} cy={-366} rx={30} ry={40} fill="#14161c" /><path d="M -30 -380 Q 0 -420 30 -380 Q 20 -356 0 -354 Q -20 -356 -30 -380 Z" fill="#9aa0a8" opacity={0.6} /></g></g><g opacity={o.muncul ?? 1}>
      <path d="M -52 -330 Q -62 -180 -56 -20 L -46 0 L -14 0 L -8 -140 L 8 -140 L 14 0 L 46 0 L 56 -20 Q 62 -180 52 -330 Z" fill="#d6d4c8" /><path d="M -52 -330 Q -80 -280 -86 -150 L -70 -146 Q -60 -240 -40 -290 Z M 52 -330 Q 80 -280 86 -150 L 70 -146 Q 60 -240 40 -290 Z" fill="#cac8bc" />
      <path d="M -20 -330 L -14 -80 M 8 -330 L 12 -90" stroke="#8a887c" strokeWidth={3} opacity={0.6} /><path d="M -40 -240 q 10 14 4 40 M 28 -200 q 10 10 2 30" stroke="#7a786c" strokeWidth={4} fill="none" opacity={0.5} />
      <ellipse cx={0} cy={-366} rx={30} ry={40} fill="#14161c" /><path d="M -30 -380 Q 0 -420 30 -380 Q 20 -356 0 -354 Q -20 -356 -30 -380 Z" fill="#9aa0a8" opacity={0.6} /></g></g>
    <Kabut t={t} k={0.8} y={820} />
    <Motes t={t} n={14} y0={250} y1={900} />
  </g>);
};

// ---------- 6. pom bensin di jalan raya ----------
export const DPom: React.FC<{ t: number; o: Opt }> = ({ t, o }) => {
  const fl = 0.95 + 0.04 * sn(t * 11);
  return (<g>
    <defs><linearGradient id="dpS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#02030a" /><stop offset="1" stopColor="#0e1830" /></linearGradient><linearGradient id="dpC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6e6b8" stopOpacity="0.9" /><stop offset="1" stopColor="#f6e6b8" stopOpacity="0" /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#dpS)" />
    {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={R(i, 1) * W} cy={R(i, 2) * 260} r={1 + R(i, 3) * 1.3} fill="#dde6ff" opacity={0.2 + 0.4 * R(i, 4)} />)}
    <L k="far"><Mtn seed={12} y={600} amp={170} col="#070d1a" step={150} /></L>
    <rect y={860} width={W} height={H - 860} fill="#0a0f1a" />
    {/* kanopi dan lampu putih hangat */}
    <g><rect x={0} y={120} width={W} height={70} fill="#06080e" /><rect x={0} y={188} width={W} height={10} fill="#c8a860" opacity={0.6} /><polygon points="360,196 1560,196 1840,860 80,860" fill="url(#dpC)" opacity={0.22 * fl} />
      {[260, 700, 1140, 1580].map((x, i) => <g key={i}><rect x={x - 70} y={196} width={140} height={14} fill="#fff4cc" opacity={fl} /><ellipse cx={x} cy={220} rx={190} ry={80} fill="url(#dglow)" opacity={0.7 * fl} /></g>)}
      <rect x={200} y={190} width={28} height={680} fill="#080a10" /><rect x={1700} y={190} width={28} height={680} fill="#080a10" /><rect x={940} y={190} width={28} height={680} fill="#080a10" /></g>
    {/* kios dan dispenser */}
    <g><rect x={1240} y={560} width={400} height={300} fill="#0a0d16" /><rect x={1270} y={600} width={220} height={130} fill="#e8c878" opacity={0.55 * fl} /><rect x={1520} y={620} width={90} height={240} fill="#05070c" /><text x={1440} y={560} textAnchor="middle" fontFamily="'Special Elite',serif" fontSize={30} fill="#e8d8a0" opacity={0.8}>SPBU</text></g>
    {[480, 760].map((x, i) => <g key={i} transform={`translate(${x} 860)`}><rect x={-56} y={-250} width={112} height={250} rx={10} fill="#0d111c" /><rect x={-42} y={-226} width={84} height={64} rx={4} fill="#c8e0c0" opacity={0.5} /><rect x={-56} y={-250} width={112} height={12} fill="#c8a860" opacity={0.6} /><path d="M 56 -170 Q 96 -150 90 -90" stroke="#05070c" strokeWidth={9} fill="none" /></g>)}
    <path d="M 0 1010 L 1920 990" stroke="#2a3248" strokeWidth={4} /><ellipse cx={960} cy={960} rx={820} ry={52} fill="#f0d890" opacity={0.08} />
    <Kabut t={t} k={0.5} y={800} />
    <Motes t={t} n={12} y0={250} y1={900} />
  </g>);
};
