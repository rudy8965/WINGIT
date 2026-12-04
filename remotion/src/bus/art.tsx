import React from 'react';
import { AbsoluteFill } from 'remotion';
export const W = 1080, H = 1920;
export const K = { ink: '#06080a', night: '#0c1217', teal: '#1a2a31', fog: '#34474f', moon: '#cfd8d6', amber: '#eaa84a', ghost: '#e9e5d8', wood: '#2b2018' };
const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

export const Svg: React.FC<{ children: React.ReactNode; z?: number; ox?: number; oy?: number; dx?: number; dy?: number }> = ({ children, z = 1, ox = 540, oy = 960, dx = 0, dy = 0 }) => (
  <AbsoluteFill><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><g transform={`translate(${dx} ${dy}) translate(${ox} ${oy}) scale(${z}) translate(${-ox} ${-oy})`}>{children}</g></svg></AbsoluteFill>
);

export const Sky: React.FC<{ moon?: boolean; mx?: number; my?: number }> = ({ moon = true, mx = 780, my = 330 }) => (
  <g>
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a1016" /><stop offset="0.6" stopColor="#1f2f37" /><stop offset="1" stopColor="#3a4c52" /></linearGradient>
      <radialGradient id="moonglow"><stop offset="0" stopColor="#cfd8d6" stopOpacity="0.55" /><stop offset="1" stopColor="#cfd8d6" stopOpacity="0" /></radialGradient>
    </defs>
    <rect width={W} height={1300} fill="url(#sky)" />
    {moon && <><circle cx={mx} cy={my} r={260} fill="url(#moonglow)" /><circle cx={mx} cy={my} r={58} fill={K.moon} opacity={0.9} /></>}
  </g>
);

// Barisan pohon siluet berlapis (deret pseudo-acak, stabil antarframe).
export const Trees: React.FC<{ y: number; h: number; seed: number; color: string; n?: number; off?: number; op?: number }> = ({ y, h, seed, color, n = 14, off = 0, op = 1 }) => (
  <g fill={color} opacity={op}>
    {Array.from({ length: n + 2 }, (_, i) => {
      const x = ((i * (W / n) + off) % (W + 200)) - 100 + rnd(seed + i) * 40, th = h * (0.6 + rnd(seed + i * 3) * 0.7), tw = 22 + rnd(seed + i * 5) * 26;
      return (<g key={i}><rect x={x - tw / 2} y={y - th} width={tw} height={th + 20} />
        <path d={`M${x - 90 - rnd(i + seed) * 40} ${y - th * 0.55} Q${x} ${y - th * 1.25} ${x + 90 + rnd(i * 2 + seed) * 40} ${y - th * 0.55} Z`} />
        <path d={`M${x - 70} ${y - th * 0.85} Q${x} ${y - th * 1.45} ${x + 70} ${y - th * 0.85} Z`} /></g>);
    })}
  </g>
);

export const Forest: React.FC<{ f: number; speed?: number }> = ({ f, speed = 0 }) => (
  <g>
    <Trees y={1060} h={420} seed={3} color="#0d171c" n={10} off={-f * speed * 0.15} />
    <Trees y={1130} h={520} seed={9} color="#091014" n={8} off={-f * speed * 0.3} />
    <rect y={1040} width={W} height={60} fill="#233238" opacity={0.35} />
  </g>
);

// Jalan perspektif dengan marka putus-putus bergerak.
export const Road: React.FC<{ f: number; speed?: number; y0?: number }> = ({ f, speed = 8, y0 = 1090 }) => {
  const vx = 540, dash = Array.from({ length: 9 }, (_, i) => { const p = ((i + (f * speed) / 60) % 9) / 9, y = y0 + (H - y0) * p * p, wdt = 4 + p * p * 26, len = 10 + p * p * 160; return <rect key={i} x={vx - wdt / 2} y={y} width={wdt} height={len} fill="#d9d4bd" opacity={0.15 + p * 0.5} />; });
  return (<g><path d={`M${vx - 18} ${y0} L${-300} ${H} L${W + 300} ${H} L${vx + 18} ${y0} Z`} fill="#11181c" /><path d={`M${vx - 18} ${y0} L${-300} ${H}`} stroke="#3a4a50" strokeWidth={3} />{dash}</g>);
};

export const BusSide: React.FC<{ x: number; y: number; s?: number; lit?: boolean; f?: number }> = ({ x, y, s = 1, lit = true, f = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-300} y={-190} width={600} height={190} rx={26} fill="#0b0f12" stroke="#25343a" strokeWidth={3} />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-270 + i * 90} y={-160} width={70} height={64} rx={6} fill={lit ? K.amber : '#0a1216'} opacity={lit ? 0.75 + 0.1 * Math.sin(f / 5 + i) : 1} />)}
    <rect x={-300} y={-70} width={600} height={10} fill="#18242a" />
    <circle cx={-190} cy={4} r={38} fill="#050607" /><circle cx={190} cy={4} r={38} fill="#050607" /><circle cx={-190} cy={4} r={14} fill="#1c272c" /><circle cx={190} cy={4} r={14} fill="#1c272c" />
    <path d="M300 -50 L420 -48 L420 -34 L300 -30 Z" fill={K.amber} opacity={0.35} />
  </g>
);

export const Beam: React.FC<{ x: number; y: number; dir?: 1 | -1; len?: number; spread?: number; op?: number }> = ({ x, y, dir = 1, len = 700, spread = 120, op = 0.35 }) => (
  <g><defs><linearGradient id={`bm${dir}`} x1={dir > 0 ? 0 : 1} x2={dir > 0 ? 1 : 0}><stop offset="0" stopColor="#f2e6b8" stopOpacity={op} /><stop offset="1" stopColor="#f2e6b8" stopOpacity="0" /></linearGradient></defs>
    <path d={`M${x} ${y - 10} L${x + dir * len} ${y - spread} L${x + dir * len} ${y + spread} L${x} ${y + 10} Z`} fill={`url(#bm${dir})`} /></g>
);

// Perempuan baju putih berambut panjang (menutupi wajah). face: 'hair' | 'scar'.
export const Ghost: React.FC<{ x: number; y: number; s?: number; face?: 'hair' | 'scar' | 'back'; arm?: number; sit?: boolean; sway?: number; color?: string }> = ({ x, y, s = 1, face = 'hair', arm = 0, sit = false, sway = 0, color = K.ghost }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform={`rotate(${sway})`}>
      <path d={sit ? 'M-70 -230 Q-90 -110 -100 0 L100 0 Q90 -110 70 -230 Z' : 'M-62 -330 Q-95 -150 -118 0 L118 0 Q95 -150 62 -330 Z'} fill={color} />
      <g transform={`translate(62 ${sit ? -215 : -315}) rotate(${arm})`}><path d="M-10 0 Q16 70 10 150 L-6 150 Q0 70 -22 8 Z" fill={color} /></g>
      <g transform={`translate(-62 ${sit ? -215 : -315}) rotate(${-arm * 0.3})`}><path d="M10 0 Q-16 70 -10 150 L6 150 Q0 70 22 8 Z" fill={color} /></g>
      <ellipse cx={0} cy={sit ? -265 : -370} rx={44} ry={54} fill={face === 'back' ? '#0a0b0c' : '#cfc9b6'} />
      {face !== 'scar' && <path d={`M-52 ${sit ? -270 : -375} Q-60 ${sit ? -120 : -170} -40 ${sit ? -60 : -110} L40 ${sit ? -60 : -110} Q62 ${sit ? -120 : -170} 52 ${sit ? -270 : -375} Q0 ${sit ? -340 : -445} -52 ${sit ? -270 : -375} Z`} fill="#050505" />}
      {face === 'scar' && <g stroke="#2a0d0d" strokeWidth={4} fill="none"><path d={`M-30 ${-390} L-10 ${-350}`} /><path d={`M20 ${-395} L34 ${-340}`} /><path d={`M-24 ${-340} L12 ${-325}`} /><circle cx={-14} cy={-372} r={3.5} fill="#050505" /><circle cx={16} cy={-372} r={3.5} fill="#050505" /></g>}
      {face === 'scar' && <path d={`M-52 -375 Q-70 -250 -50 -170 L-30 -300 Z M52 -375 Q70 -250 50 -170 L30 -300 Z`} fill="#050505" />}
    </g>
  </g>
);

// Sopir (siluet duduk, tampak belakang-samping) + kemudi.
export const Driver: React.FC<{ x: number; y: number; s?: number; lean?: number; head?: number }> = ({ x, y, s = 1, lean = 0, head = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform={`rotate(${lean})`}>
      <path d="M-110 0 Q-120 -190 -70 -300 L70 -300 Q120 -190 110 0 Z" fill="#06090b" />
      <g transform={`rotate(${head} 0 -300)`}><ellipse cx={0} cy={-350} rx={46} ry={56} fill="#06090b" /><path d="M-48 -375 Q0 -430 48 -375 L52 -362 L-52 -362 Z" fill="#06090b" /></g>
      <path d="M-100 -230 Q-170 -140 -130 -90 L-90 -100 Q-120 -150 -70 -210 Z M100 -230 Q170 -140 130 -90 L90 -100 Q120 -150 70 -210 Z" fill="#06090b" />
    </g>
  </g>
);

// Kabin bus dari belakang sopir: kaca depan (jalan), dasbor, kemudi, spion.
export const Cab: React.FC<{ f: number; speed?: number; dim?: number; mirror?: React.ReactNode; children?: React.ReactNode }> = ({ f, speed = 6, dim = 0, mirror, children }) => (
  <g>
    <rect width={W} height={H} fill="#080b0e" />
    <g clipPath="url(#ws)"><clipPath id="ws"><path d="M120 330 L960 330 L1040 1160 L40 1160 Z" /></clipPath>
      <Sky mx={700} my={560} /><Forest f={f} speed={speed} /><Road f={f} speed={speed} /><Beam x={540} y={1250} len={0} /></g>
    <path d="M120 330 L960 330 L1040 1160 L40 1160 Z" fill="none" stroke="#1a262c" strokeWidth={14} />
    <rect y={1160} width={W} height={760} fill="#0a0e11" /><rect y={1150} width={W} height={26} fill="#1a2a30" />
    <g><circle cx={600} cy={1560} r={250} fill="none" stroke="#0e1519" strokeWidth={46} /><circle cx={600} cy={1560} r={250} fill="none" stroke="#1d2b31" strokeWidth={6} /><circle cx={600} cy={1560} r={46} fill="#0e1519" /></g>
    {Array.from({ length: 4 }, (_, i) => <circle key={i} cx={210 + i * 70} cy={1220} r={11} fill={K.amber} opacity={0.5 + 0.2 * Math.sin(f / 9 + i)} />)}
    {children}
    <g transform="translate(540 250)"><rect x={-190} y={-90} width={380} height={170} rx={14} fill="#080b0d" stroke="#2a3a40" strokeWidth={6} />
      <svg x={-180} y={-80} width={360} height={150} viewBox="0 0 360 150"><rect width={360} height={150} fill="#0d1519" />{mirror}</svg></g>
    <rect width={W} height={H} fill="#000" opacity={dim} />
  </g>
);

// Isi spion/kabin belakang: deretan kursi dan (opsional) sosok.
export const RearSeats: React.FC<{ lit?: boolean; figure?: 'none' | 'back' | 'mid'; flick?: number }> = ({ lit = true, figure = 'none', flick = 1 }) => (
  <g opacity={flick}>
    <rect width={360} height={150} fill={lit ? '#1c2a30' : '#0a1013'} />
    {[0, 1, 2].map(r => [0, 1].map(c => <g key={`${r}${c}`}><rect x={60 + c * 170 - r * 6} y={40 + r * 30} width={60 + r * 6} height={46 - r * 4} rx={6} fill="#0b1114" /></g>))}
    {lit && <rect x={150} y={20} width={60} height={6} fill={K.amber} opacity={0.5} />}
    {figure !== 'none' && <g><ellipse cx={figure === 'back' ? 180 : 120} cy={figure === 'back' ? 52 : 66} rx={9} ry={11} fill="#e9e5d8" /><path d={`M${figure === 'back' ? 164 : 104} ${figure === 'back' ? 62 : 76} h32 l6 40 h-44 Z`} fill="#e9e5d8" /><path d={`M${figure === 'back' ? 170 : 110} ${figure === 'back' ? 46 : 60} h20 v26 h-20 Z`} fill="#050505" /></g>}
  </g>
);
