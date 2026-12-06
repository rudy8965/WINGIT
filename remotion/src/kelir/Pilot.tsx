import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { Fig, rnd } from '../taliref/fig';

const W = 1080, H = 1920, SC = 1290; // area gambar 0..SC, bawah gelap untuk subtitle

const Defs: React.FC = () => (
  <defs>
    <pattern id="weave" width="44" height="44" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="44" height="44" fill="none" /><rect x="0" y="0" width="22" height="22" fill="#000" opacity="0.07" /><rect x="22" y="22" width="22" height="22" fill="#000" opacity="0.07" /><path d="M0 22H44M22 0V44" stroke="#000" strokeWidth="1.4" opacity="0.12" /></pattern>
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
    {leaves && Array.from({ length: 6 }, (_, j) => { const y = top + j * (h * 0.06) + 10, d = j % 2 ? -1 : 1, L = 120 + rnd(i * 3 + j) * 110; return <path key={j} d={`M${x} ${y} Q${x + d * L * 0.45} ${y - L * 0.22} ${x + d * L} ${y + L * 0.18} Q${x + d * L * 0.5} ${y - L * 0.04} ${x} ${y + 5} Z`} fill={col} />; })}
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
  <Grove n={6} seed={77} w={[44, 70]} col="#0d0a07" op={1} top={[-100, 0]} bot={1240} t={t} />
  <rect y={1120} width={W} height={SC - 1120} fill="#0c0905" />
  <ellipse cx={330} cy={1126} rx={300} ry={26} fill="#e6dcc4" opacity={0.28} filter="url(#b14)" />
  {Array.from({ length: 90 }, (_, i) => { const x = rnd(i * 2) * W, h = 30 + rnd(i * 3) * 70, y = 1120 + rnd(i * 5) * 8; return <path key={i} d={`M${x} ${y} q${(rnd(i) - 0.5) * 30} ${-h * 0.6} ${(rnd(i + 9) - 0.5) * 50} ${-h}`} stroke="#0c0905" strokeWidth={2.4} fill="none" />; })}
  {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={rnd(i * 7) * W} cy={300 + rnd(i * 11) * 800 + Math.sin(t * 0.6 + i) * 14} r={1.6 + rnd(i) * 2.4} fill="#fff3d0" opacity={0.25 + 0.3 * Math.abs(Math.sin(t * 0.8 + i))} />)}
  <g transform="translate(330 1128)"><circle cx={46} cy={-92} r={78} fill="url(#lant)" /><Fig x={0} y={0} s={0.56} dir={1} t={0} calm={1} col="#0a0705" hat="peci" /><g transform="translate(44 -86)"><path d="M0 -14 Q-12 -22 0 -26 Q12 -22 0 -14" fill="none" stroke="#0a0705" strokeWidth={2} /><rect x={-9} y={-12} width={18} height={26} rx={3} fill="#ffcf7a" opacity={0.9} /><rect x={-11} y={-14} width={22} height={4} fill="#0a0705" /><rect x={-11} y={12} width={22} height={4} fill="#0a0705" /><path d="M-9 -12V14M9 -12V14M0 -12V14" stroke="#0a0705" strokeWidth={1.4} /><ellipse cx={0} cy={0} rx={4} ry={8} fill="#fff6d6" /></g></g>
  <Finish /></svg>);

export const Scene2: React.FC<{ t: number }> = ({ t }) => { const fl = 0.93 + 0.07 * Math.sin(t * 7.3) * Math.sin(t * 3.1); return (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><Defs />
  <defs><radialGradient id="wall" cx="40%" cy="50%" r="74%"><stop offset="0" stopColor="#f6bd68" /><stop offset="0.42" stopColor="#c8802e" /><stop offset="1" stopColor="#3e1d08" /></radialGradient>
    <linearGradient id="fadeb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a0603" stopOpacity="0" /><stop offset="1" stopColor="#0a0603" stopOpacity="1" /></linearGradient>
    <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd890" stopOpacity="0.55" /><stop offset="1" stopColor="#ffd890" stopOpacity="0.04" /></linearGradient>
    <linearGradient id="flr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#24140a" /><stop offset="1" stopColor="#070402" /></linearGradient>
    <radialGradient id="lamp" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#fff0b8" stopOpacity="0.9" /><stop offset="0.35" stopColor="#ffc060" stopOpacity="0.5" /><stop offset="1" stopColor="#ffc060" stopOpacity="0" /></radialGradient></defs>
  <rect width={W} height={SC} fill="url(#wall)" /><rect width={W} height={SC} fill="url(#weave)" />
  <g opacity={0.3} stroke="#2a1204" strokeWidth={5}>{[200, 470, 740, 1010].map((x) => <line key={x} x1={x} y1={200} x2={x} y2={1106} />)}<line x1={0} y1={640} x2={W} y2={640} /></g>
  {/* atap: usuk bambu dan balok */}
  <polygon points="0,0 1080,0 1080,110 0,250" fill="#0e0804" />
  {Array.from({ length: 14 }, (_, i) => <line key={i} x1={i * 84 - 20} y1={0} x2={i * 84 + 20} y2={i < 7 ? 220 - i * 14 : 160 - (i - 7) * 8} stroke="#2a1608" strokeWidth={9} opacity={0.8} />)}
  <rect x={0} y={236} width={W} height={26} fill="#0b0603" transform="skewY(-7)" />
  {/* kusen dan daun pintu berukir */}
  <rect x={150} y={300} width={430} height={806} fill="#fbd08a" opacity={0.95} />
  <rect x={150} y={300} width={430} height={806} fill="url(#beam)" opacity={0.0} />
  <g opacity={0.55}>{Array.from({ length: 6 }, (_, i) => <rect key={i} x={176 + i * 66} y={300} width={16} height={806} fill="#8a4c14" />)}</g>
  <g transform="translate(150 300) skewY(-4)"><rect x={0} y={0} width={190} height={806} fill="#120a05" /><rect x={14} y={14} width={162} height={360} fill="none" stroke="#3a2412" strokeWidth={5} />
    <rect x={14} y={400} width={162} height={380} fill="none" stroke="#3a2412" strokeWidth={5} />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${24 + i * 25} 30 Q${36 + i * 25} 100 ${24 + i * 25} 170 M${24 + i * 25} 200 Q${12 + i * 25} 270 ${24 + i * 25} 350`} stroke="#3a2412" strokeWidth={3} fill="none" />)}
    <circle cx={170} cy={400} r={10} fill="#8a6a3a" opacity={0.6} /><rect x={160} y={120} width={10} height={40} fill="#4a3018" /><rect x={160} y={620} width={10} height={40} fill="#4a3018" /></g>
  <rect x={124} y={280} width={482} height={42} fill="#0b0603" /><path d="M124 322 q10 24 40 26 v-26 z M606 322 q-10 24 -40 26 v-26 z" fill="#0b0603" /><rect x={124} y={280} width={36} height={828} fill="#0b0603" /><rect x={570} y={280} width={36} height={828} fill="#0b0603" />
  <rect y={1106} width={W} height={SC - 1106} fill="url(#flr)" />{Array.from({ length: 9 }, (_, i) => <line key={i} x1={i * 150 - 100} y1={1108} x2={i * 190 - 380} y2={SC} stroke="#000" strokeWidth={2} opacity={0.5} />)}
  <polygon points="150,1106 580,1106 800,1290 -60,1290" fill="url(#beam)" />
  {/* meja kecil dan lampu minyak */}
  <g transform="translate(900 1106)"><circle cx={0} cy={-300} r={170 * fl} fill="url(#lamp)" /><rect x={-60} y={-200} width={120} height={14} rx={3} fill="#050302" /><rect x={-48} y={-186} width={10} height={186} fill="#050302" /><rect x={38} y={-186} width={10} height={186} fill="#050302" />
    <path d="M-22 -200 q-14 -10 -6 -34 h56 q8 24 -6 34 Z" fill="#050302" /><rect x={-4} y={-262} width={8} height={28} fill="#050302" /><path d={`M0 -330 q-14 ${24 * fl} 0 ${48 * fl} q14 -${24 * fl} 0 -${48 * fl}`} fill="#fff2c0" transform="translate(0 40)" /></g>
  {/* bayangan buram tokoh di dinding */}
  <g opacity={0.2} filter="url(#b14)" transform="translate(130 -300) scale(1.4)"><path d="M610 1100 q0 -330 40 -380 q30 -20 50 10 q30 60 30 300 Z" fill="#1a0c04" /></g>
  {/* tokoh duduk detail: profil menghadap kiri */}
  <g transform="translate(760 960) scale(1.12)" fill="#050302">
    <rect x={-92} y={0} width={190} height={22} rx={5} /><rect x={-76} y={20} width={14} height={146} /><rect x={66} y={20} width={14} height={146} /><rect x={-76} y={96} width={156} height={8} />
    <path d="M52 2 Q70 -40 60 -140 Q50 -250 12 -296 Q-4 -310 -18 -296 L-30 -270 Q-48 -250 -52 -190 L-60 -110 Q-56 -50 -40 2 Z" />
    <path d="M-34 -8 L-196 -36 Q-214 -30 -214 -10 L-210 14 L-190 16 L-40 28 Z" />
    <path d="M-196 -36 L-170 -30 L-160 150 L-196 156 L-236 164 Q-246 150 -226 146 L-200 140 Z" />
    <path d="M-30 -250 Q-70 -190 -130 -150 L-176 -122 Q-196 -120 -192 -136 L-132 -184 Q-70 -230 -40 -280 Z" />
    <ellipse cx={-188} cy={-128} rx={20} ry={13} />
    <path d="M-6 -296 Q-8 -322 -20 -332 L-26 -344 Q-52 -342 -58 -316 L-64 -312 L-56 -304 L-58 -298 L-50 -296 L-54 -286 Q-30 -272 -6 -290 Z" />
    <ellipse cx={-26} cy={-340} rx={33} ry={38} /><path d="M-62 -350 L-58 -388 Q-26 -404 10 -388 L12 -350 Z" /><path d="M-62 -352 L-84 -334 L-64 -328 Z" /><path d="M-48 -326 L-72 -318 L-50 -312 Z" opacity={0.0} />
  </g>
  <Finish /></svg>); };

export const Scene3: React.FC<{ t: number }> = ({ t }) => { const hit = 0.5 + 0.5 * Math.sin(t * 1.1); return (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><Defs />
  <defs><radialGradient id="wl3" cx="50%" cy="58%" r="66%"><stop offset="0" stopColor="#ffd38a" /><stop offset="0.4" stopColor="#d98a30" /><stop offset="1" stopColor="#3c1b06" /></radialGradient>
    <linearGradient id="fadeb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a0603" stopOpacity="0" /><stop offset="1" stopColor="#0a0603" stopOpacity="1" /></linearGradient>
    <linearGradient id="steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0a0806" /><stop offset="0.5" stopColor="#3a3632" /><stop offset="1" stopColor="#0a0806" /></linearGradient></defs>
  <rect width={W} height={SC} fill="url(#wl3)" /><rect width={W} height={SC} fill="url(#weave)" />
  <g opacity={0.2} stroke="#3a1c06" strokeWidth={4}>{Array.from({ length: 7 }, (_, i) => <line key={i} x1={i * 180} y1={0} x2={i * 180} y2={SC} />)}</g>
  {/* serpihan plester: lubang, retakan bercabang, kepingan */}
  <g stroke="#1e0d03" strokeLinecap="round" fill="none" opacity={0.9}>{Array.from({ length: 11 }, (_, i) => { const a = (i / 11) * Math.PI * 2 + 0.3, L = 120 + rnd(i + 5) * 280, c = Math.cos(a), sn = Math.sin(a), mx = 560 + c * L * 0.5 + (rnd(i) - 0.5) * 40, my = 760 + sn * L * 0.45, ex = 560 + c * L, ey = 760 + sn * L * 0.9; return <g key={i}><path d={`M560 760 L${mx} ${my} L${ex} ${ey}`} strokeWidth={3 + rnd(i + 2) * 5} /><path d={`M${mx} ${my} l${(rnd(i + 3) - 0.5) * 120} ${(rnd(i + 4) - 0.5) * 120}`} strokeWidth={2.4} /></g>; })}</g>
  <path d="M520 730 L548 706 L586 718 L602 756 L588 796 L548 806 L520 786 Z" fill="#150a03" /><path d="M532 742 L552 726 L578 736 L586 760 L572 784 L548 790 Z" fill="#050302" />
  {Array.from({ length: 22 }, (_, i) => { const a = rnd(i * 2) * Math.PI * 2, d = 90 + rnd(i * 3) * 280; return <polygon key={i} points="0,-9 12,2 -2,10" fill="#2a1204" opacity={0.75} transform={`translate(${560 + Math.cos(a) * d} ${760 + Math.sin(a) * d * 0.9 + hit * 24}) rotate(${rnd(i) * 360}) scale(${0.6 + rnd(i + 8) * 1.2})`} />; })}
  <g transform={`rotate(${-12 + hit * 7} 840 -40)`}>
    <path d="M690 -60 Q760 -80 940 -60 L896 330 Q880 400 870 470 L774 470 Q770 400 750 330 Z" fill="#070402" />
    <path d="M700 40 Q780 70 880 30 M712 150 Q790 180 890 140 M730 270 Q800 296 886 262" stroke="#16100a" strokeWidth={5} fill="none" />
    <path d="M766 470 L880 470 L896 560 Q880 640 850 664 L808 664 Q776 640 760 560 Z" fill="#070402" />
    <path d="M770 560 Q760 520 776 500 M796 600 q-4 -40 8 -70 M826 606 q2 -44 12 -72 M856 596 q8 -30 28 -52" stroke="#2a1c10" strokeWidth={4} fill="none" opacity={0.6} />
    <rect x={810} y={640} width={34} height={330} rx={10} fill="#0b0705" /><path d="M818 660 q4 80 -2 160 M832 680 q-4 70 0 150" stroke="#2a1c10" strokeWidth={2.4} fill="none" opacity={0.7} />
    <path d="M652 930 L890 930 L906 982 L878 1016 L664 1016 L644 984 Z" fill="url(#steel)" /><path d="M652 930 L890 930" stroke="#7a766e" strokeWidth={3} opacity={0.6} /><path d="M644 984 L560 1000 L548 1024 L640 1018 Z" fill="#070504" />
    <rect x={804} y={918} width={46} height={20} rx={4} fill="#1a1612" />
  </g>
  {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={rnd(i * 3) * W} cy={rnd(i * 5) * 1100} r={1.6 + rnd(i) * 2.2} fill="#ffe7b0" opacity={0.2 + 0.25 * Math.abs(Math.sin(t + i))} />)}
  <Finish /></svg>); };

export const KelirPilot: React.FC<{ scene: number }> = ({ scene }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(), t = f / fps;
  return <AbsoluteFill style={{ background: '#0a0603' }}>{scene === 1 ? <Scene1 t={t} /> : scene === 2 ? <Scene2 t={t} /> : <Scene3 t={t} />}</AbsoluteFill>;
};
