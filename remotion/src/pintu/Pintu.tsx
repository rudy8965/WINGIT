import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { ease } from '../kit';
import { Walker } from './Walker';
const W = 1080, H = 1920;
const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 17.3) * 43758.5453; return x - Math.floor(x); };
const WOOD = '#3b2b1d', DARK = '#0c0907', CREAM = '#ecdcb4', AMB = '#f0a647';

const Wall: React.FC = () => (<g>
  <defs>
    <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a1e14" /><stop offset="0.5" stopColor="#4a3524" /><stop offset="1" stopColor="#33251a" /></linearGradient>
    <filter id="wn"><feTurbulence type="fractalNoise" baseFrequency="0.015 0.35" numOctaves="3" seed="4" /><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.55 -0.12" /></filter>
  </defs>
  <rect width={W} height={1260} fill="url(#wall)" />
  {Array.from({ length: 21 }, (_, i) => <rect key={i} x={i * 54 - 6} y={0} width={4} height={1260} fill="#000" opacity={0.28 + rnd(i) * 0.15} />)}
  {Array.from({ length: 21 }, (_, i) => <rect key={'l' + i} x={i * 54 - 2} y={0} width={2} height={1260} fill="#7a5a3a" opacity={0.12} />)}
  <rect width={W} height={1260} filter="url(#wn)" opacity={0.5} />
  <path d="M-40 330 L540 40 L1120 330 L1120 380 L-40 380 Z" fill="#1c140d" /><path d="M540 40 L540 40" /><path d="M520 150 l20 -34 l20 34 Z" fill="#6a4e32" opacity={0.7} />
</g>);
const Win: React.FC<{ x: number; y: number; w?: number; h?: number }> = ({ x, y, w = 190, h = 260 }) => (<g>
  <rect x={x - 12} y={y - 12} width={w + 24} height={h + 24} fill="#241811" /><rect x={x} y={y} width={w} height={h} fill="#171009" />
  {[1, 2].map(i => <rect key={i} x={x + (w / 3) * i - 3} y={y} width={6} height={h} fill="#5a4129" />)}{[1, 2, 3].map(i => <rect key={'h' + i} x={x} y={y + (h / 4) * i - 3} width={w} height={6} fill="#5a4129" />)}
  <rect x={x} y={y} width={w} height={h} fill="#e0a860" opacity={0.07} /></g>);

const Door: React.FC<{ f: number; open: number }> = ({ f, open }) => (<g>
  <rect x={246} y={398} width={600} height={880} fill="#20160f" />
  <rect x={268} y={420} width={556} height={840} fill={DARK} />
  <g><path d={`M268 420 L${268 + 330 * (1 - open * 0.45)} 450 L${268 + 330 * (1 - open * 0.45)} 1250 L268 1260 Z`} fill={CREAM} />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={268 + (330 * (1 - open * 0.45) / 6) * (i + 0.5) - 4} y={430} width={8} height={820} fill="#6e5836" opacity={0.85} />)}
    <rect x={268} y={600} width={330 * (1 - open * 0.45)} height={14} fill="#6e5836" opacity={0.8} /><rect x={268} y={1000} width={330 * (1 - open * 0.45)} height={14} fill="#6e5836" opacity={0.8} />
    <rect x={430} y={760} width={90} height={30} fill="#0f0b08" /><rect x={460} y={760} width={30} height={170} fill="#0f0b08" opacity={0.9} />
    <ellipse cx={300} cy={1230} rx={26} ry={22} fill="#0f0b08" /></g>
  <path d="M268 1260 L130 1700 L750 1700 L824 1260 Z" fill="#e0a860" opacity={0.1} />
  {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={700 + rnd(i) * 160 + Math.sin(f / 30 + i) * 8} cy={500 + ((f * (0.4 + rnd(i + 3) * 0.6) + i * 80) % 700)} r={1.5 + rnd(i + 9) * 2} fill={AMB} opacity={0.55} />)}
</g>);

const Porch: React.FC = () => (<g>
  <rect y={1250} width={W} height={42} fill="#7a5a38" /><rect y={1250} width={W} height={8} fill="#a07a4c" opacity={0.7} />
  <rect y={1292} width={W} height={80} fill="#241a12" />
  {[90, 380, 720, 990].map((x, i) => <rect key={i} x={x} y={1292} width={34} height={150} fill="#1a120c" />)}
  <rect x={170} y={1190} width={170} height={20} fill="#1b130d" /><rect x={186} y={1210} width={14} height={70} fill="#1b130d" /><rect x={310} y={1210} width={14} height={70} fill="#1b130d" /><path d="M80 1090 l70 0 l60 120 l-30 0 Z" fill="#15100b" />
  <rect y={1372} width={W} height={548} fill="#120d09" />
</g>);
const Grass: React.FC<{ f: number }> = ({ f }) => (<g fill="#0a0705">
  {Array.from({ length: 140 }, (_, i) => { const x = rnd(i) * W, h = 70 + rnd(i + 7) * 150, b = Math.sin(f / 40 + i) * 5 + (rnd(i + 2) - 0.5) * 40, y = 1480 + rnd(i + 5) * 40;
    return <path key={i} d={`M${x - 5} ${y} Q${x + b * 0.4} ${y - h * 0.6} ${x + b} ${y - h} Q${x + b * 0.5} ${y - h * 0.5} ${x + 5} ${y} Z`} />; })}
</g>);
const Lantern: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => { const fl = 0.8 + 0.2 * Math.sin(f / 3) * Math.sin(f / 7); return (<g>
  <defs><radialGradient id="lg"><stop offset="0" stopColor="#ffc060" stopOpacity="0.95" /><stop offset="0.25" stopColor="#f09030" stopOpacity="0.5" /><stop offset="1" stopColor="#f09030" stopOpacity="0" /></radialGradient></defs>
  <circle cx={x} cy={y} r={130 * fl} fill="url(#lg)" /><rect x={x - 11} y={y - 16} width={22} height={34} rx={4} fill="#ffcf7a" /><rect x={x - 14} y={y - 20} width={28} height={6} fill="#0a0705" /><rect x={x - 14} y={y + 16} width={28} height={6} fill="#0a0705" /></g>); };

export const Pintu: React.FC = () => {
  const f = useCurrentFrame(), open = ease(f, 0, 60, 0.3, 1);
  const walk = (t: number) => { const s = Math.sin(t / 8); return { lLeg: [-24 * s, 30 * Math.max(0, s)] as [number, number], rLeg: [24 * s, 30 * Math.max(0, -s)] as [number, number], lArm: [14 * s, -10] as [number, number], rArm: [60, -50] as [number, number], torso: -2, y: 3 * Math.abs(s) }; };
  const mx = ease(f, 0, 150, 960, 760);
  return (<AbsoluteFill style={{ background: '#0b0806' }}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><g transform={`translate(540 700) scale(${1 + f / 1800}) translate(-540 -700)`}>
      <Wall /><Win x={20} y={560} w={170} h={250} /><Win x={880} y={520} w={180} h={260} /><Door f={f} open={open} /><Porch />
      <Walker x={mx} y={1262} s={1.25} t={f / 36} fl={0.85 + 0.15 * Math.sin(f / 3) * Math.sin(f / 7)} />
      <Grass f={f} />
    </g>
      <rect width={W} height={H} fill="url(#vg)" /><defs><radialGradient id="vg" cx="0.5" cy="0.42" r="0.75"><stop offset="0.5" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.7" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#vg)" /><rect y={1300} width={W} height={620} fill="#000" opacity={0.35} />
    </svg></AbsoluteFill>);
};
