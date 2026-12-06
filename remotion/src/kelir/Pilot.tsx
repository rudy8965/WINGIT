import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { Fig, rnd } from '../taliref/fig';

const W = 1080, H = 1920, SC = 1290; // area gambar 0..SC, bawah gelap untuk subtitle

const Defs: React.FC = () => (
  <defs>
    <filter id="b2"><feGaussianBlur stdDeviation="2.5" /></filter>
    <filter id="b6"><feGaussianBlur stdDeviation="7" /></filter>
    <filter id="b14"><feGaussianBlur stdDeviation="16" /></filter>
    <filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" /><feColorMatrix values="0 0 0 0 0.1  0 0 0 0 0.06  0 0 0 0 0.02  0 0 0 0.9 -0.35" /></filter>
    <radialGradient id="vig" cx="50%" cy="42%" r="75%"><stop offset="0.5" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0502" stopOpacity="0.72" /></radialGradient>
  </defs>
);

const Finish: React.FC = () => (<g>
  <rect width={W} height={SC} filter="url(#grain)" opacity={0.5} style={{ mixBlendMode: 'multiply' }} />
  <rect width={W} height={SC} fill="url(#vig)" />
  <rect y={SC - 140} width={W} height={140} fill="url(#fadeb)" />
  <rect y={SC} width={W} height={H - SC} fill="#0a0603" />
</g>);

// rumpun bambu bertingkat
const Stalk: React.FC<{ x: number; w: number; top: number; bot: number; col: string; i: number; sway: number; leaves?: boolean }> = ({ x, w, top, bot, col, i, sway, leaves = true }) => {
  const h = bot - top, nodes = Math.round(h / (w * 5.2));
  return (<g transform={`rotate(${sway} ${x} ${bot})`}>
    <path d={`M${x - w / 2} ${bot} L${x - w * 0.36} ${top} L${x + w * 0.36} ${top} L${x + w / 2} ${bot} Z`} fill={col} />
    {Array.from({ length: nodes }, (_, j) => { const y = top + (j + 0.6) * (h / nodes) + (rnd(i * 7 + j) - 0.5) * 18; return <rect key={j} x={x - w * 0.62} y={y} width={w * 1.24} height={Math.max(4, w * 0.16)} rx={2} fill={col} />; })}
    {leaves && Array.from({ length: 6 }, (_, j) => { const y = top + j * (h * 0.06) + 10, d = j % 2 ? -1 : 1, L = 120 + rnd(i * 3 + j) * 110; return <path key={j} d={`M${x} ${y} q${d * L * 0.5} ${-L * 0.18} ${d * L} ${L * 0.22} q${-d * L * 0.5} ${-L * 0.05} ${-d * L} ${-L * 0.2} Z`} fill={col} />; })}
  </g>);
};

const Grove: React.FC<{ n: number; seed: number; w: [number, number]; col: string; op: number; blur?: string; top: [number, number]; bot: number; t: number }> = ({ n, seed, w, col, op, blur, top, bot, t }) => (
  <g opacity={op} filter={blur}>{Array.from({ length: n }, (_, i) => { const x = -40 + (i + rnd(seed + i) * 0.8) * ((W + 80) / n), ww = w[0] + rnd(seed + i * 3) * (w[1] - w[0]); return <Stalk key={i} x={x} w={ww} top={top[0] + rnd(seed + i * 5) * (top[1] - top[0])} bot={bot} col={col} i={seed + i} sway={Math.sin(t * 0.4 + i * 1.3) * 0.35} />; })}</g>
);

export const Scene1: React.FC<{ t: number }> = ({ t }) => (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><Defs />
  <defs><linearGradient id="sk1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#34302a" /><stop offset="0.45" stopColor="#8f8470" /><stop offset="0.82" stopColor="#d8cdb4" /><stop offset="1" stopColor="#a89c84" /></linearGradient>
    <linearGradient id="fadeb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a0603" stopOpacity="0" /><stop offset="1" stopColor="#0a0603" stopOpacity="1" /></linearGradient>
    <linearGradient id="fog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e6dcc4" stopOpacity="0" /><stop offset="0.6" stopColor="#e6dcc4" stopOpacity="0.55" /><stop offset="1" stopColor="#e6dcc4" stopOpacity="0" /></linearGradient>
    <radialGradient id="lant" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#ffc060" stopOpacity="0.95" /><stop offset="1" stopColor="#ffc060" stopOpacity="0" /></radialGradient></defs>
  <rect width={W} height={SC} fill="url(#sk1)" />
  <Grove n={26} seed={11} w={[16, 26]} col="#6e6454" op={0.5} blur="url(#b6)" top={[-40, 120]} bot={1130} t={t} />
  <rect y={780} width={W} height={300} fill="url(#fog)" />
  <Grove n={15} seed={41} w={[30, 46]} col="#3a3228" op={0.78} blur="url(#b2)" top={[-80, 60]} bot={1160} t={t} />
  <rect y={900} width={W} height={260} fill="url(#fog)" opacity={0.7} />
  <Grove n={7} seed={77} w={[64, 104]} col="#0d0a07" op={1} top={[-100, 0]} bot={1240} t={t} />
  <rect y={1120} width={W} height={SC - 1120} fill="#0c0905" />
  <ellipse cx={330} cy={1126} rx={300} ry={26} fill="#e6dcc4" opacity={0.28} filter="url(#b14)" />
  <g transform="translate(330 1128)"><circle cx={30} cy={-92} r={64} fill="url(#lant)" /><Fig x={0} y={0} s={0.56} dir={1} t={0} calm={1} col="#0a0705" hat="none" /></g>
  <Finish /></svg>);

export const Scene2: React.FC<{ t: number }> = ({ t }) => (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><Defs />
  <defs><radialGradient id="wall" cx="46%" cy="52%" r="72%"><stop offset="0" stopColor="#f2b560" /><stop offset="0.45" stopColor="#c47a2a" /><stop offset="1" stopColor="#4a2308" /></radialGradient>
    <linearGradient id="fadeb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a0603" stopOpacity="0" /><stop offset="1" stopColor="#0a0603" stopOpacity="1" /></linearGradient>
    <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd890" stopOpacity="0.5" /><stop offset="1" stopColor="#ffd890" stopOpacity="0.05" /></linearGradient>
    <linearGradient id="flr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a0e05" /><stop offset="1" stopColor="#070402" /></linearGradient></defs>
  <rect width={W} height={SC} fill="url(#wall)" />
  <g opacity={0.16} stroke="#3a1c06" strokeWidth={3}>{Array.from({ length: 7 }, (_, i) => <line key={i} x1={i * 180} y1={0} x2={i * 180} y2={1100} />)}{Array.from({ length: 6 }, (_, i) => <line key={'h' + i} x1={0} y1={i * 200} x2={W} y2={i * 200} />)}</g>
  {/* atap dan kusen */}
  <polygon points="0,0 1080,0 1080,120 0,230" fill="#120a04" /><rect x={0} y={206} width={W} height={34} fill="#1a0e06" opacity={0.0} />
  <rect x={140} y={300} width={430} height={806} fill="#f6c477" opacity={0.9} />
  <g opacity={0.5}>{Array.from({ length: 5 }, (_, i) => <rect key={i} x={170 + i * 78} y={300} width={22} height={806} fill="#8a4c14" />)}</g>
  <rect x={120} y={280} width={470} height={40} fill="#0b0603" /><rect x={120} y={280} width={34} height={826} fill="#0b0603" /><rect x={556} y={280} width={34} height={826} fill="#0b0603" />
  <rect y={1106} width={W} height={SC - 1106} fill="url(#flr)" />
  <polygon points="140,1106 570,1106 760,1290 -40,1290" fill="url(#beam)" />
  {/* bayangan buram tokoh di dinding */}
  <g opacity={0.2} filter="url(#b14)" transform="translate(300 -120) scale(1.5)"><Fig x={620} y={1100} s={1.0} dir={-1} t={0} calm={1} col="#1a0c04" pose="sit" hat="none" /></g>
  {/* bangku dan tokoh */}
  <g transform="translate(760 1110)"><rect x={-70} y={-120} width={140} height={20} rx={4} fill="#050302" /><rect x={-56} y={-100} width={12} height={100} fill="#050302" /><rect x={44} y={-100} width={12} height={100} fill="#050302" />
    <Fig x={0} y={-120} s={0.98} dir={-1} t={0} calm={1} col="#050302" pose="sit" hat="none" /></g>
  <Finish /></svg>);

export const Scene3: React.FC<{ t: number }> = ({ t }) => { const hit = 0.5 + 0.5 * Math.sin(t * 1.1); return (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><Defs />
  <defs><radialGradient id="wl3" cx="50%" cy="58%" r="66%"><stop offset="0" stopColor="#ffd38a" /><stop offset="0.4" stopColor="#d98a30" /><stop offset="1" stopColor="#3c1b06" /></radialGradient>
    <linearGradient id="fadeb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a0603" stopOpacity="0" /><stop offset="1" stopColor="#0a0603" stopOpacity="1" /></linearGradient></defs>
  <rect width={W} height={SC} fill="url(#wl3)" />
  <g opacity={0.14} stroke="#3a1c06" strokeWidth={3}>{Array.from({ length: 7 }, (_, i) => <line key={i} x1={i * 180} y1={0} x2={i * 180} y2={SC} />)}</g>
  {/* retakan menyebar dari titik pukul */}
  <g stroke="#2a1204" strokeLinecap="round" fill="none" opacity={0.85}>{Array.from({ length: 11 }, (_, i) => { const a = (i / 11) * Math.PI * 2 + 0.3, L = 110 + rnd(i + 5) * 260; const x = 560 + Math.cos(a) * L, y = 760 + Math.sin(a) * L * 0.9; return <path key={i} d={`M560 760 L${560 + Math.cos(a) * L * 0.5 + (rnd(i) - 0.5) * 40} ${760 + Math.sin(a) * L * 0.45} L${x} ${y}`} strokeWidth={3 + rnd(i + 2) * 5} />; })}</g>
  <circle cx={560} cy={760} r={34} fill="#1a0b03" />
  {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={560 + (rnd(i * 2) - 0.5) * 360} cy={760 + (rnd(i * 3) - 0.3) * 300 + hit * 30} r={3 + rnd(i) * 7} fill="#2a1204" opacity={0.7} />)}
  {/* lengan dan palu */}
  <g transform={`rotate(${-14 + hit * 8} 800 -40)`}>
    <path d="M700 -60 L930 -60 L880 560 L772 560 Z" fill="#070402" />
    <path d="M772 560 L880 560 L846 690 L806 690 Z" fill="#070402" />
    <rect x={812} y={680} width={28} height={260} rx={8} fill="#0a0604" />
    <rect x={640} y={900} width={240} height={110} rx={12} fill="#050302" />
    <rect x={640} y={900} width={240} height={14} rx={6} fill="#6a4a2a" opacity={0.5} />
  </g>
  <Finish /></svg>); };

export const KelirPilot: React.FC<{ scene: number }> = ({ scene }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(), t = f / fps;
  return <AbsoluteFill style={{ background: '#0a0603' }}>{scene === 1 ? <Scene1 t={t} /> : scene === 2 ? <Scene2 t={t} /> : <Scene3 t={t} />}</AbsoluteFill>;
};
