import React from 'react';
import { rnd } from '../taliref/fig';
import { staticFile } from 'remotion';

export const W = 1080, H = 1920, SC = 1290;
export const R = (a: number, b = 0) => rnd(a * 13 + b * 7 + 1);

export const KDefs: React.FC = () => (<defs>
  <filter id="kb2"><feGaussianBlur stdDeviation="2.5" /></filter>
  <filter id="kb7"><feGaussianBlur stdDeviation="7" /></filter>
  <filter id="kb16"><feGaussianBlur stdDeviation="16" /></filter>
  <pattern id="kweave" width="44" height="44" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="22" height="22" fill="#000" opacity="0.07" /><rect x="22" y="22" width="22" height="22" fill="#000" opacity="0.07" /><path d="M0 22H44M22 0V44" stroke="#000" strokeWidth="1.4" opacity="0.12" /></pattern>
  <pattern id="kgr" width="256" height="256" patternUnits="userSpaceOnUse"><image href={staticFile('kgrain.png')} width="256" height="256" /></pattern>
  <radialGradient id="kvig" cx="50%" cy="42%" r="75%"><stop offset="0.5" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0502" stopOpacity="0.74" /></radialGradient>
  <linearGradient id="kfade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a0603" stopOpacity="0" /><stop offset="1" stopColor="#0a0603" stopOpacity="1" /></linearGradient>
  <linearGradient id="kfog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e6dcc4" stopOpacity="0" /><stop offset="0.6" stopColor="#e6dcc4" stopOpacity="0.55" /><stop offset="1" stopColor="#e6dcc4" stopOpacity="0" /></linearGradient>
  <linearGradient id="kflr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#24140a" /><stop offset="1" stopColor="#070402" /></linearGradient>
  <linearGradient id="kbeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd890" stopOpacity="0.55" /><stop offset="1" stopColor="#ffd890" stopOpacity="0.04" /></linearGradient>
  <linearGradient id="ksteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0a0806" /><stop offset="0.5" stopColor="#3a3632" /><stop offset="1" stopColor="#0a0806" /></linearGradient>
  <filter id="kdof1" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="2.4" /></filter><filter id="kdof2" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="3.2" /></filter>
  <radialGradient id="kglow" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#fff0b8" stopOpacity="0.9" /><stop offset="0.35" stopColor="#ffc060" stopOpacity="0.5" /><stop offset="1" stopColor="#ffc060" stopOpacity="0" /></radialGradient>
  <radialGradient id="kwallW" cx="40%" cy="50%" r="74%"><stop offset="0" stopColor="#f6bd68" /><stop offset="0.42" stopColor="#c8802e" /><stop offset="1" stopColor="#3e1d08" /></radialGradient>
  <linearGradient id="kground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c0905" stopOpacity="0" /><stop offset="0.06" stopColor="#1c1209" /><stop offset="0.5" stopColor="#0f0a05" /><stop offset="1" stopColor="#070402" /></linearGradient>
  <linearGradient id="kRimF" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffd596" stopOpacity="0" /><stop offset="0.5" stopColor="#ffd596" stopOpacity="0" /><stop offset="1" stopColor="#ffe2ad" stopOpacity="1" /></linearGradient>
  <linearGradient id="kRimB" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#ffd596" stopOpacity="0" /><stop offset="0.5" stopColor="#ffd596" stopOpacity="0" /><stop offset="1" stopColor="#ffe2ad" stopOpacity="1" /></linearGradient>
  <linearGradient id="kskyD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a3818" /><stop offset="0.4" stopColor="#c07a30" /><stop offset="0.8" stopColor="#f2bd68" /><stop offset="1" stopColor="#e0a850" /></linearGradient>
  <linearGradient id="kskyM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#34302a" /><stop offset="0.45" stopColor="#8f8470" /><stop offset="0.82" stopColor="#d8cdb4" /><stop offset="1" stopColor="#a89c84" /></linearGradient>
  <linearGradient id="kskyN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a1008" /><stop offset="0.5" stopColor="#4a3018" /><stop offset="1" stopColor="#8a5c2c" /></linearGradient>
</defs>);

export const Finish: React.FC<{ lum?: number }> = ({ lum = 0 }) => (<g>
  {lum > 0 && <rect width={W} height={SC} fill="#080402" opacity={lum} />}
  <rect width={W} height={SC} fill="url(#kgr)" opacity={0.9} />
  <rect width={W} height={SC} fill="url(#kvig)" />
  <rect y={SC - 150} width={W} height={150} fill="url(#kfade)" />
  <rect y={SC} width={W} height={H - SC} fill="#0a0603" />
</g>);

// ---------- bambu ----------
export const Stalk: React.FC<{ x: number; w: number; top: number; bot: number; col: string; i: number; sway: number; leaves?: boolean }> = ({ x, w, top, bot, col, i, sway, leaves = true }) => {
  const h = bot - top, nodes = Math.max(2, Math.round(h / (w * 5.2)));
  return (<g transform={`rotate(${sway} ${x} ${bot})`}>
    <path d={`M${x - w / 2} ${bot} L${x - w * 0.36} ${top} L${x + w * 0.36} ${top} L${x + w / 2} ${bot} Z`} fill={col} />
    {Array.from({ length: nodes }, (_, j) => { const y = top + (j + 0.6) * (h / nodes) + (R(i, j) - 0.5) * 18; return <rect key={j} x={x - w * 0.62} y={y} width={w * 1.24} height={Math.max(4, w * 0.16)} rx={2} fill={col} />; })}
    {leaves && Array.from({ length: 6 }, (_, j) => { const y = top + j * (h * 0.06) + 10, d = j % 2 ? -1 : 1, L = 110 + R(i, j + 3) * 100; return <path key={j} d={`M${x} ${y} Q${x + d * L * 0.45} ${y - L * 0.22} ${x + d * L} ${y + L * 0.18} Q${x + d * L * 0.5} ${y - L * 0.04} ${x} ${y + 5} Z`} fill={col} />; })}
  </g>);
};
export const Grove: React.FC<{ n: number; seed: number; w: [number, number]; col: string; op: number; blur?: string; top: [number, number]; bot: number; t: number }> = ({ n, seed, w, col, op, blur, top, bot, t }) => (
  <g opacity={op} filter={blur}>{Array.from({ length: n }, (_, i) => { const x = -40 + (i + R(seed, i) * 0.8) * ((W + 80) / n), ww = w[0] + R(seed, i + 3) * (w[1] - w[0]); return <Stalk key={i} x={x} w={ww} top={top[0] + R(seed, i + 5) * (top[1] - top[0])} bot={bot} col={col} i={seed + i} sway={Math.sin(t * 0.4 + i * 1.3) * 0.35} />; })}</g>
);
export const Grass: React.FC<{ y: number; n?: number; seed?: number }> = ({ y, n = 90, seed = 1 }) => (<g>{Array.from({ length: n }, (_, i) => { const x = R(seed, i) * W, h = 30 + R(seed, i + 40) * 70; return <path key={i} d={`M${x} ${y + R(seed, i + 9) * 8} q${(R(seed, i + 2) - 0.5) * 30} ${-h * 0.6} ${(R(seed, i + 7) - 0.5) * 50} ${-h}`} stroke="#0c0905" strokeWidth={2.4} fill="none" />; })}</g>);
export const Motes: React.FC<{ t: number; n?: number; y0?: number; y1?: number }> = ({ t, n = 24, y0 = 250, y1 = 1050 }) => (<g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={R(i, 5) * W} cy={y0 + R(i, 8) * (y1 - y0) + Math.sin(t * 0.6 + i) * 14} r={1.6 + R(i, 2) * 2.4} fill="#fff3d0" opacity={0.25 + 0.3 * Math.abs(Math.sin(t * 0.8 + i))} />)}</g>);

// ---------- pohon beringin ----------
export const Beringin: React.FC<{ x: number; y: number; s?: number; col?: string }> = ({ x, y, s = 1, col = '#0b0805' }) => (<g transform={`translate(${x} ${y}) scale(${s})`} fill={col}>
  <path d="M-70 0 Q-60 -200 -40 -330 L40 -330 Q64 -200 76 0 Z" />
  {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-130 + i * 30} -420 Q${-140 + i * 32 + R(i) * 30} -200 ${-120 + i * 30} ${-20 + R(i, 3) * 40}`} stroke={col} strokeWidth={5 + R(i, 4) * 6} fill="none" />)}
  {[[-150, -420, 170], [0, -520, 210], [150, -430, 170], [-60, -400, 150], [90, -380, 140], [-220, -360, 110], [230, -350, 110]].map(([cx, cy, r], i) => <ellipse key={i} cx={cx} cy={cy} rx={r * 1.2} ry={r * 0.8} />)}
  {Array.from({ length: 36 }, (_, i) => <path key={'l' + i} d={`M${-300 + i * 17} ${-360 + R(i, 6) * 60} q${(R(i, 7) - 0.5) * 16} 60 ${(R(i, 8) - 0.5) * 10} ${90 + R(i, 9) * 160}`} stroke={col} strokeWidth={2.6} fill="none" opacity={0.8} />)}
</g>);

// ---------- rumah joglo kecil ----------
export const Rumah: React.FC<{ x: number; y: number; s?: number; col?: string; lit?: boolean; rubble?: boolean; roof?: number; t?: number; jadi?: boolean; tambah?: number }> = ({ x, y, s = 1, col = '#0b0805', lit, rubble, roof = 0, t = 0, jadi, tambah = 0 }) => (<g transform={`translate(${x} ${y}) scale(${s})`}>
  <g fill={col}>
    {/* dinding papan */}
    <rect x={-100} y={-300} width={400} height={300} />
    {/* sisi kiri belum selesai: papan baru setengah jadi, sisanya rangka */}
    {jadi ? <rect x={-300} y={-300} width={200} height={300} /> : <><rect x={-300} y={-150} width={200} height={150} /><rect x={-300} y={-205} width={70} height={55} /><rect x={-300} y={-300} width={12} height={300} /><rect x={-196} y={-300} width={10} height={150} /></>}
    {jadi ? <><path d={`M-400 -296 L-210 ${-470 + roof * 20} L210 ${-470 + roof * 20} L400 -296 Z`} /><path d={`M-300 ${-460 + roof * 20} L-120 ${-600 + roof * 30} L120 ${-600 + roof * 30} L300 ${-460 + roof * 20} Z`} /></> : <>    {/* atap bertingkat: hanya sisi kanan tertutup, sisi kiri tinggal rangka kayu */}
    <path d={`M0 -296 L0 ${-470 + roof * 20} L210 ${-470 + roof * 20} L400 -296 Z`} />
    <path d={`M0 ${-460 + roof * 20} L0 ${-600 + roof * 30} L120 ${-600 + roof * 30} L300 ${-460 + roof * 20} Z`} />
    <g stroke={col} strokeWidth={9} fill="none">{[-400, -330, -255, -180, -105, -30].map((rx, i) => <line key={'kz' + i} x1={rx} y1={-296} x2={rx * 0.5 + 0} y2={-470 + roof * 20 - (i > 2 ? 0 : 0)} />)}<line x1={-400} y1={-296} x2={0} y2={-296} /><line x1={-210} y1={-470 + roof * 20} x2={0} y2={-470 + roof * 20} /><line x1={-300} y1={-460 + roof * 20} x2={0} y2={-600 + roof * 30} /><line x1={-150} y1={-390} x2={-150} y2={-296} /></g>
</>}
    <rect x={-14} y={-640 + roof * 30} width={28} height={50} />
    <path d={`M-14 ${-640 + roof * 30} L0 -690 L14 ${-640 + roof * 30}Z`} />
    {/* perancah bambu di kiri + tumpukan papan */}
    {!jadi && <><g stroke={col} strokeWidth={8} fill="none">{[-390, -250].map((bx) => <line key={bx} x1={bx} y1={0} x2={bx} y2={-420} />)}{[-90, -190, -290, -390].map((by) => <line key={by} x1={-400} y1={by} x2={-240} y2={by} />)}<line x1={-390} y1={0} x2={-250} y2={-190} /><line x1={-250} y1={-190} x2={-390} y2={-390} /></g>
    {[0, 1, 2, 3].map((i) => <rect key={'pp' + i} x={-470 + (i % 2) * 14} y={-18 - i * 12} width={150 - (i % 2) * 20} height={10} />)}</>}
    {/* teras dan tiang */}
    <rect x={-320} y={-60} width={640} height={16} />{[-290, -150, 150, 290].map((px) => <rect key={px} x={px - 9} y={-300} width={18} height={290} />)}
    {/* tangga */}
    <rect x={-70} y={-40} width={140} height={14} /><rect x={-86} y={-24} width={172} height={14} /><rect x={-104} y={-10} width={208} height={12} />
  </g>
  {/* garis genteng */}
  <g stroke="#2a1c10" strokeWidth={3} opacity={0.7}>{Array.from({ length: 16 }, (_, i) => <line key={i} x1={-390 + i * 52} y1={-298} x2={-200 + i * 26} y2={-466 + roof * 20} />)}{Array.from({ length: 5 }, (_, i) => <line key={'r' + i} x1={-280 + i * 10} y1={-420 + i * 24} x2={280 - i * 10} y2={-420 + i * 24} />)}</g>
  {/* papan dinding */}
  <g stroke="#2a1c10" strokeWidth={2} opacity={0.6}>{Array.from({ length: jadi ? 22 : 14 }, (_, i) => <line key={i} x1={(jadi ? -296 : -96) + i * 28} y1={-296} x2={-296 + i * 28} y2={-62} />)}</g>
  {/* pintu dan jendela */}
  <rect x={-50} y={-250} width={100} height={190} fill={lit ? '#ffcf7a' : '#241608'} opacity={lit ? 0.95 : 0.9} /><rect x={-56} y={-256} width={112} height={10} fill={col} /><rect x={-56} y={-256} width={10} height={200} fill={col} /><rect x={46} y={-256} width={10} height={200} fill={col} />
  {(jadi ? [-210, 170] : [170]).map((wx) => <g key={wx}><rect x={wx} y={-230} width={80} height={90} fill={lit ? '#ffcf7a' : '#241608'} opacity={0.9} /><path d={`M${wx + 27} -230V-140M${wx + 54} -230V-140M${wx} -200H${wx + 80}`} stroke={col} strokeWidth={5} /></g>)}
  {tambah > 0 && <g stroke={col} strokeWidth={10} fill="none">{[330, 400, 470].map((px, i) => <line key={px} x1={px} y1={0} x2={px} y2={-(80 + 190 * Math.min(1, tambah * (1.15 - i * 0.12)))} />)}{tambah > 0.3 && <line x1={320} y1={-140} x2={480} y2={-140} />}{tambah > 0.55 && <line x1={320} y1={-250 * Math.min(1, tambah)} x2={480} y2={-250 * Math.min(1, tambah)} />}{tambah > 0.75 && <><line x1={330} y1={-250} x2={400} y2={-330} /><line x1={470} y1={-250} x2={400} y2={-330} /></>}</g>}
  {tambah > 0.45 && <path d={`M 332 ${-250 * Math.min(1, tambah)} L 478 ${-250 * Math.min(1, tambah)} L 478 ${-130 + Math.sin(t * 1.3) * 6} Q 440 ${-112 + Math.sin(t * 1.1 + 1) * 7} 405 ${-128} T 332 ${-120 + Math.sin(t * 1.5) * 5} Z`} fill="#1a1008" opacity={0.78} />}
  {rubble && <g fill={col}>{Array.from({ length: 16 }, (_, i) => <polygon key={i} points="0,0 30,-10 40,10 8,16" transform={`translate(${-420 + R(i) * 840} ${-14 + R(i, 3) * 12}) rotate(${R(i, 5) * 80 - 40}) scale(${0.7 + R(i, 7) * 1.4})`} />)}<path d="M-120 -470 L-60 -300 L-150 -310 Z" /></g>}
</g>);

// ---------- perabot dalam ruangan ----------
export const Lampu: React.FC<{ x: number; y: number; t: number; on?: boolean; s?: number }> = ({ x, y, t, on = true, s = 1 }) => { const fl = 0.93 + 0.07 * Math.sin(t * 7.3) * Math.sin(t * 3.1); return (<g transform={`translate(${x} ${y}) scale(${s})`}>
  {on && <circle cx={0} cy={-300} r={190 * fl} fill="url(#kglow)" />}
  <rect x={-60} y={-200} width={120} height={14} rx={3} fill="#050302" /><rect x={-48} y={-186} width={10} height={186} fill="#050302" /><rect x={38} y={-186} width={10} height={186} fill="#050302" /><rect x={-48} y={-90} width={96} height={7} fill="#050302" />
  <path d="M-22 -200 q-14 -10 -6 -34 h56 q8 24 -6 34 Z" fill="#050302" /><rect x={-4} y={-262} width={8} height={28} fill="#050302" />
  {on && <path d={`M0 -290 q-14 ${24 * fl} 0 ${48 * fl} q14 -${24 * fl} 0 -${48 * fl}`} fill="#fff2c0" transform="translate(0 40)" />}</g>); };
export const Bale: React.FC<{ x: number; y: number; w?: number; mound?: boolean }> = ({ x, y, w = 560, mound = false }) => (<g transform={`translate(${x} ${y})`} fill="#050302">
  <rect x={-w / 2} y={-130} width={w} height={26} rx={4} />{[-w / 2 + 16, w / 2 - 36].map((px) => <rect key={px} x={px} y={-104} width={20} height={104} />)}<rect x={-w / 2 + 10} y={-60} width={w - 20} height={9} />
  <g stroke="#1e1208" strokeWidth={2} opacity={0.8}>{Array.from({ length: Math.round(w / 34) }, (_, i) => <line key={i} x1={-w / 2 + 6 + i * 34} y1={-128} x2={-w / 2 + 6 + i * 34} y2={-106} />)}</g>
  <ellipse cx={-w / 2 + 70} cy={-146} rx={52} ry={22} />{mound && <path d={`M${-w / 2 + 120} -130 Q${-w / 2 + 200} -250 ${w / 2 - 80} -156 L${w / 2 - 60} -130 Z`} />}</g>);
export const Rak: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (<g transform={`translate(${x} ${y}) scale(${s})`} fill="#050302"><rect x={-110} y={-420} width={14} height={420} /><rect x={96} y={-420} width={14} height={420} />{[-420, -300, -180, -60].map((yy) => <rect key={yy} x={-110} y={yy} width={220} height={12} />)}
  {[[-80, -450, 30, 30], [-30, -470, 36, 50], [40, -440, 34, 20], [-70, -330, 50, 30], [0, -350, 26, 50], [50, -320, 40, 20], [-60, -210, 60, 30], [20, -230, 70, 50]].map(([a, b, c, d], i) => <rect key={i} x={a} y={b + 12 - d + 12} width={c} height={d} rx={3} />)}</g>);
export const Kotak: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (<g transform={`translate(${x} ${y}) scale(${s})`} fill="#050302"><rect x={-70} y={-90} width={140} height={90} /><rect x={-50} y={-160} width={110} height={70} /><path d="M-70 -90 H70 M-50 -160 H60" stroke="#2a1608" strokeWidth={3} /><path d="M-70 -45 H70" stroke="#2a1608" strokeWidth={2} /></g>);
export const Bangku: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (<g transform={`translate(${x} ${y}) scale(${s})`} fill="#050302"><rect x={-92} y={-146} width={190} height={22} rx={5} /><rect x={-76} y={-126} width={14} height={126} /><rect x={66} y={-126} width={14} height={126} /><rect x={-76} y={-50} width={156} height={8} /></g>);
export const PintuKusen: React.FC<{ x: number; y: number; w: number; h: number; open?: number; lit?: boolean; t?: number }> = ({ x, y, w, h, open = 0.4, lit = true, t = 0 }) => (<g transform={`translate(${x} ${y})`}>
  <rect x={0} y={0} width={w} height={h} fill={lit ? '#fbd08a' : '#2a1a0c'} opacity={0.96} />
  {lit && <g opacity={0.55}>{Array.from({ length: Math.round(w / 66) }, (_, i) => <rect key={i} x={26 + i * 66} y={0} width={16} height={h} fill="#8a4c14" />)}</g>}
  <g transform={`skewY(${-4 * open})`}><rect x={0} y={0} width={w * 0.44 * (0.3 + open)} height={h} fill="#120a05" />{(() => { const dw = w * 0.44 * (0.3 + open); return (<g><rect x={12} y={14} width={dw - 24} height={h * 0.44} fill="none" stroke="#3a2412" strokeWidth={5} /><rect x={12} y={h * 0.5} width={dw - 24} height={h * 0.46} fill="none" stroke="#3a2412" strokeWidth={5} />{Array.from({ length: Math.max(2, Math.round(dw / 26)) }, (_, i) => <path key={i} d={`M${24 + i * 25} 30 Q${36 + i * 25} 100 ${24 + i * 25} ${h * 0.4}`} stroke="#3a2412" strokeWidth={3} fill="none" />)}<circle cx={dw - 14} cy={h * 0.5} r={9} fill="#8a6a3a" opacity={0.6} /></g>); })()}</g>
  <rect x={-26} y={-20} width={w + 52} height={40} fill="#0b0603" /><rect x={-26} y={-20} width={34} height={h + 24} fill="#0b0603" /><rect x={w - 8} y={-20} width={34} height={h + 24} fill="#0b0603" /></g>);
export const AtapDalam: React.FC = () => (<g>
  <polygon points="0,0 1080,0 1080,150 0,215" fill="#0d0703" />
  {Array.from({ length: 13 }, (_, i) => { const x = i * 90; return <line key={i} x1={x} y1={0} x2={x} y2={215 - (x / 1080) * 65} stroke="#1c0f06" strokeWidth={3} opacity={0.75} />; })}
  <polygon points="0,78 1080,34 1080,60 0,112" fill="#160b04" /><polyline points="0,112 1080,60" fill="none" stroke="#3a210d" strokeWidth={2.5} opacity={0.7} />
  <polygon points="0,160 1080,100 1080,128 0,190" fill="#160b04" /><polyline points="0,190 1080,128" fill="none" stroke="#3a210d" strokeWidth={2.5} opacity={0.7} />
  <polygon points="0,215 1080,150 1080,172 0,240" fill="#050302" opacity={0.55} />
</g>);
export const LantaiDalam: React.FC<{ y: number }> = ({ y }) => (<g><rect y={y} width={W} height={SC - y} fill="url(#kflr)" />{Array.from({ length: 9 }, (_, i) => <line key={i} x1={i * 150 - 100} y1={y + 2} x2={i * 190 - 380} y2={SC} stroke="#000" strokeWidth={2} opacity={0.5} />)}</g>);
export const DindingAnyam: React.FC<{ gx?: number }> = ({ gx = 0 }) => (<g><rect width={W} height={SC} fill="url(#kwallW)" /></g>);

// ---------- retakan, lubang, telapak tangan, tulisan ----------
export const Retak: React.FC<{ cx: number; cy: number; k?: number; n?: number; s?: number }> = ({ cx, cy, k = 1, n = 11, s = 1 }) => (<g stroke="#1e0d03" strokeLinecap="round" fill="none" opacity={0.9}>{Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + 0.3, L = (110 + R(i, 5) * 280) * s * k, c = Math.cos(a), sn = Math.sin(a), mx = cx + c * L * 0.5 + (R(i) - 0.5) * 40, my = cy + sn * L * 0.45, ex = cx + c * L, ey = cy + sn * L * 0.9; return <g key={i}><path d={`M${cx} ${cy} L${mx} ${my} L${ex} ${ey}`} strokeWidth={3 + R(i, 2) * 5} /><path d={`M${mx} ${my} l${(R(i, 3) - 0.5) * 120} ${(R(i, 4) - 0.5) * 120}`} strokeWidth={2.4} /></g>; })}</g>);
export const Lubang: React.FC<{ cx: number; cy: number; s?: number }> = ({ cx, cy, s = 1 }) => (<g transform={`translate(${cx} ${cy}) scale(${s})`}><path d="M-40 -30 L-12 -54 L26 -42 L42 -4 L28 36 L-12 46 L-40 26 Z" fill="#150a03" /><path d="M-28 -18 L-8 -34 L18 -24 L26 0 L12 24 L-12 30 Z" fill="#050302" /></g>);
export const Serpih: React.FC<{ cx: number; cy: number; n?: number; dy?: number }> = ({ cx, cy, n = 22, dy = 0 }) => (<g>{Array.from({ length: n }, (_, i) => { const a = R(i, 2) * Math.PI * 2, d = 90 + R(i, 3) * 280; return <polygon key={i} points="0,-9 12,2 -2,10" fill="#2a1204" opacity={0.75} transform={`translate(${cx + Math.cos(a) * d} ${cy + Math.sin(a) * d * 0.9 + dy}) rotate(${R(i) * 360}) scale(${0.6 + R(i, 8) * 1.2})`} />; })}</g>);
export const Telapak: React.FC<{ n: number; seed?: number; reveal?: number }> = ({ n, seed = 1, reveal = 1 }) => (<g>{Array.from({ length: n }, (_, i) => { const r = Math.min(1, Math.max(0, reveal * n - i)); if (r <= 0) return null; const x = 130 + R(seed, i) * 820, y = 380 + R(seed, i + 30) * 680, rot = (R(seed, i + 60) - 0.5) * 70, sc = 0.9 + R(seed, i + 90) * 0.6; return <g key={i} transform={`translate(${x} ${y}) rotate(${rot}) scale(${sc})`} opacity={0.82 * r} fill="#0a0604"><ellipse cx={0} cy={0} rx={24} ry={28} />{[-19, -8, 3, 14].map((fx, q) => <rect key={q} x={fx - 4} y={-66 + Math.abs(q - 1.5) * 8} width={8} height={40} rx={4} />)}<rect x={-40} y={-18} width={28} height={9} rx={4.5} transform="rotate(-35 -28 -14)" /></g>; })}</g>);
export const Tulisan: React.FC<{ reveal: number }> = ({ reveal }) => (<g opacity={Math.min(1, reveal * 4)}>{['SATU ORANG SUDAH', 'MENJADI BAGIAN', 'DARI RUMAH INI.'].map((l, q) => <text key={q} x={470} y={640 + q * 96} textAnchor="middle" fontFamily="Crimson, serif" fontWeight={700} fontSize={54} fill="#b83a24" opacity={Math.min(1, Math.max(0, reveal * 3 - q))} stroke="#5a1408" strokeWidth={1}>{l}</text>)}{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${200 + R(i) * 700} ${660 + R(i, 3) * 300} v${20 + R(i, 4) * 60}`} stroke="#a02e1c" strokeWidth={4} opacity={0.5 * Math.min(1, reveal)} />)}</g>);

export type LayerP = { z: number; ox: number; oy: number; px: number; py: number; sm: number; out?: boolean };
export const LayerCtx = React.createContext<LayerP | null>(null);
const LFO: Record<string, [number, number]> = { far: [0.15, 0.1], back: [0.8, 1.0], near: [1.5, 1.35] };
const BLR: Record<string, string> = { far: 'url(#kdof1)', back: '', near: '' };
export const L: React.FC<{ k: 'far' | 'back' | 'near'; children?: React.ReactNode }> = ({ k, children }) => {
  const c = React.useContext(LayerCtx); if (!c) return <g>{children}</g>;
  const out = !!c.out, [zf, pf] = out ? LFO[k] : [1, 1], sl = 1 + (c.z - 1) * zf, r = sl / c.sm, tx = ((pf - 1) * c.px) / c.sm, ty = ((pf - 1) * c.py) / c.sm;
  return <g filter={out && BLR[k] ? BLR[k] : undefined} transform={`translate(${c.ox + tx} ${c.oy + ty}) scale(${r}) translate(${-c.ox} ${-c.oy})`}>{children}</g>;
};

// ---------- tekstur kelir: serat kain, noda, bintik cahaya, kabut berlapis, sinar tembus celah ----------
export const Tekstur: React.FC<{ t: number; kabut?: number; sinar?: number }> = ({ t, kabut = 1, sinar = 1 }) => {
  const d1 = (t * 16) % 2160, d2 = (t * 7) % 2160, tw = 0.5 + 0.5 * Math.sin(t * 2.6);
  return (<g clipPath="url(#ksc)"><defs><clipPath id="ksc"><rect width={W} height={SC} /></clipPath></defs>
    <image href={staticFile('kkain.png')} x={Math.sin(t * 0.8) * 1.5} y={Math.cos(t * 0.7) * 1.5} width={W} height={SC} />
    <defs><linearGradient id="ksn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd596" stopOpacity="0.5" /><stop offset="1" stopColor="#ffd596" stopOpacity="0" /></linearGradient></defs>
    {sinar > 0 && [[110, 300, 700, 460], [430, 560, 1040, 760], [760, 900, 1250, 1040]].map(([x0, x1, y0, x2], i) => <polygon key={i} points={`${x0},0 ${x1},0 ${x2 + 140},${SC} ${x2 - 160},${SC}`} fill="url(#ksn)" opacity={sinar * (0.055 + 0.03 * Math.sin(t * 0.55 + i * 2.1) + 0.012 * Math.sin(t * 7.3 + i))} style={{ mixBlendMode: 'screen' }} />)}
    {kabut > 0 && <g style={{ mixBlendMode: 'screen' }}>
      <g opacity={0.2 * kabut}><image href={staticFile('kkabut.png')} x={-d2} y={SC - 330} width={2160} height={520} /><image href={staticFile('kkabut.png')} x={-d2 + 2160} y={SC - 330} width={2160} height={520} /></g>
      <g opacity={0.3 * kabut}><image href={staticFile('kkabut.png')} x={-d1} y={SC - 470} width={2160} height={520} /><image href={staticFile('kkabut.png')} x={-d1 + 2160} y={SC - 470} width={2160} height={520} /></g></g>}
    <image href={staticFile('kbintik.png')} y={-((t * 5) % 1290) + 0} width={W} height={SC} opacity={0.06 + 0.04 * tw} style={{ mixBlendMode: 'screen' }} />
    <image href={staticFile('kbintik.png')} y={-((t * 5) % 1290) + 1290} width={W} height={SC} opacity={0.06 + 0.04 * tw} style={{ mixBlendMode: 'screen' }} />
  </g>);
};
