import React from 'react';
import { C, W, H, rnd, Limb, ik, clamp, mix, sm } from '../jono/lib';

export const WOOD = '#3b2b1d';
// Dinding kayu bertekstur (papan vertikal) untuk interior.
export const WoodWall: React.FC<{ x?: number; y?: number; w?: number; h?: number; tone?: number }> = ({ x = 0, y = 0, w = W, h = 1300, tone = 1 }) => (<g>
  <defs><linearGradient id="ww" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#23180f" /><stop offset="0.55" stopColor="#4a3524" /><stop offset="1" stopColor="#2c2016" /></linearGradient></defs>
  <rect x={x} y={y} width={w} height={h} fill="url(#ww)" opacity={tone} />
  {Array.from({ length: Math.ceil(w / 54) + 1 }, (_, i) => <g key={i}><rect x={x + i * 54 - 5} y={y} width={4} height={h} fill="#000" opacity={0.3 + rnd(i) * 0.15} /><rect x={x + i * 54 - 1} y={y} width={2} height={h} fill="#8a6a46" opacity={0.1} /></g>)}
</g>);
export const Floor: React.FC<{ y?: number }> = ({ y = 1380 }) => (<g><rect y={y} width={W} height={900} fill="#120d09" /><rect y={y} width={W} height={10} fill="#6a4d30" opacity={0.7} />{Array.from({ length: 6 }, (_, i) => <rect key={i} y={y + 40 + i * 70} width={W} height={3} fill="#000" opacity={0.35} />)}</g>);

export const Clock: React.FC<{ x: number; y: number; r?: number; t: number; h?: number; m?: number; glow?: boolean }> = ({ x, y, r = 70, t, h = 3, m = 0, glow }) => {
  const ha = (h % 12) * 30 + m * 0.5, ma = m * 6, sa = (t % 60) * 6;
  return (<g transform={`translate(${x} ${y})`}>
    {glow && <circle r={r * 2.2} fill="#cfc29a" opacity={0.12} />}
    <circle r={r + 10} fill="#241811" stroke="#5a4129" strokeWidth={5} /><circle r={r} fill="#d9cfb0" />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-2} y={-r + 6} width={4} height={i % 3 === 0 ? 16 : 8} fill="#2a1d12" transform={`rotate(${i * 30})`} />)}
    <rect x={-3.5} y={-r * 0.5} width={7} height={r * 0.5} rx={3} fill="#1a120b" transform={`rotate(${ha})`} /><rect x={-2.5} y={-r * 0.78} width={5} height={r * 0.78} rx={2} fill="#1a120b" transform={`rotate(${ma})`} />
    <rect x={-1} y={-r * 0.85} width={2} height={r * 0.95} fill="#8a2b22" transform={`rotate(${sa})`} /><circle r={6} fill="#1a120b" /></g>);
};

// Pintu kayu dari dalam rumah: papan vertikal, palang opsional, celah cahaya.
export const DoorIn: React.FC<{ x: number; y: number; w?: number; h?: number; bar?: number; gap?: number; shake?: number; t: number }> = ({ x, y, w = 420, h = 860, bar = 1, gap = 1, shake = 0, t }) => (<g transform={`translate(${x + shake * Math.sin(t * 60) * 6} ${y})`}>
  <rect x={-18} y={-18} width={w + 36} height={h + 18} fill="#1d140d" />
  <rect width={w} height={h} fill="#33241a" />
  {Array.from({ length: 7 }, (_, i) => <rect key={i} x={i * (w / 7)} width={4} height={h} fill="#000" opacity={0.4} />)}
  {Array.from({ length: 7 }, (_, i) => <rect key={'l' + i} x={i * (w / 7) + 5} width={3} height={h} fill="#7a5a3a" opacity={0.12} />)}
  <rect x={w * 0.82} y={h * 0.5} width={22} height={90} rx={8} fill="#0f0a07" /><circle cx={w * 0.82 + 11} cy={h * 0.5 + 100} r={14} fill="#0f0a07" />
  <rect x={0} y={h - 16} width={w} height={16 * gap} fill="#cfd8d6" opacity={0.55 * gap} />
  <g transform={`translate(${(1 - bar) * -w * 0.9} 0)`}><rect x={-30} y={h * 0.42} width={w + 60} height={44} fill="#1a110b" /><rect x={-30} y={h * 0.42} width={w + 60} height={8} fill="#6a4d30" opacity={0.5} /><rect x={-30} y={h * 0.42 + 36} width={w + 60} height={8} fill="#000" opacity={0.3} /></g>
</g>);

// Rian (remaja) — duduk di tepi ranjang menghadap kanan. Titik acuan = pinggul di tepi kasur.
export const BoySit: React.FC<{ x: number; y: number; s?: number; t: number; head?: number; lean?: number; shake?: number }> = ({ x, y, s = 1, t, head = 0, lean = 0, shake = 0 }) => {
  const br = Math.sin(t * 1.8) * 3, sh: [number, number] = [10 + lean, -250 + br];
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <Limb pts={[[0, 0], [130, 20], [150, 170]]} w={46} /><ellipse cx={168} cy={186} rx={44} ry={16} fill={C.ink} />
    <path d={`M-30 6 Q-40 -120 ${sh[0] - 36} ${sh[1]} Q${sh[0]} ${sh[1] - 30} ${sh[0] + 38} ${sh[1] + 4} Q${sh[0] + 40} -110 36 8 Z`} fill={C.ink} />
    <Limb pts={[sh, [sh[0] + 28, sh[1] + 100], [sh[0] + 70, sh[1] + 170]]} w={30} />
    <g transform={`translate(${shake * Math.sin(t * 40) * 1.5} 0) rotate(${head} ${sh[0]} ${sh[1] - 20})`}><rect x={sh[0] - 12} y={sh[1] - 44} width={26} height={44} rx={10} fill={C.ink} />
      <ellipse cx={sh[0] + 2} cy={sh[1] - 76} rx={36} ry={42} fill={C.ink} /><path d={`M${sh[0] + 34} ${sh[1] - 74} l16 12 l-14 8 Z`} fill={C.ink} /><path d={`M${sh[0] - 36} ${sh[1] - 84} Q${sh[0]} ${sh[1] - 132} ${sh[0] + 38} ${sh[1] - 92} L${sh[0] + 10} ${sh[1] - 88} Z`} fill={C.ink} /></g>
  </g>);
};
// Ranjang kayu + kasur. Rian berbaring (lying: 0 tidur, 1 kepala terangkat).
export const Bed: React.FC<{ x: number; y: number; t: number; lying?: boolean; lift?: number }> = ({ x, y, t, lying = false, lift = 0 }) => {
  const br = Math.sin(t * 1.6) * 4;
  return (<g transform={`translate(${x} ${y})`}>
    <rect x={-20} y={-40} width={700} height={44} rx={8} fill="#1c130c" /><rect x={-20} y={4} width={28} height={110} fill="#150f09" /><rect x={632} y={4} width={28} height={110} fill="#150f09" />
    <rect x={-20} y={-230} width={34} height={200} rx={8} fill="#1c130c" />
    <rect x={0} y={-80} width={650} height={44} rx={14} fill="#3a2e24" />
    {lying && (<g><ellipse cx={90} cy={-118} rx={80} ry={34} fill="#6a5a48" /><g transform={`rotate(${-lift * 28} 100 -110)`}><ellipse cx={112} cy={-142 - lift * 12} rx={36} ry={40} fill={C.ink} /><path d={`M80 ${-168 - lift * 12} Q112 ${-190 - lift * 12} 148 ${-160 - lift * 12} L130 -150 Z`} fill={C.ink} /></g>
      <path d={`M120 -${100 + br} Q300 ${-170 - br * 2} 520 -${96 + br} L560 -80 L120 -80 Z`} fill="#5a3a2c" /><path d={`M120 -${100 + br} Q300 ${-170 - br * 2} 520 -${96 + br}`} stroke="#8a6048" strokeWidth={4} fill="none" opacity={0.6} /></g>)}
  </g>);
};
// Rumah kayu tampak luar (gable, papan, jendela menyala, pintu).
export const House: React.FC<{ x: number; y: number; s?: number; lit?: number; door?: number; t: number }> = ({ x, y, s = 1, lit = 1, door = 1, t }) => (<g transform={`translate(${x} ${y}) scale(${s})`}>
  {[-150, 150].map((px, i) => <rect key={i} x={px - 14} y={0} width={28} height={110} fill="#0b0705" />)}
  <rect x={-260} y={-300} width={520} height={300} fill="#2c2016" /><rect x={-260} y={-300} width={520} height={300} fill="#000" opacity={0.2} />
  {Array.from({ length: 10 }, (_, i) => <rect key={i} x={-260 + i * 52} y={-300} width={4} height={300} fill="#000" opacity={0.35} />)}
  <path d="M-300 -300 L0 -480 L300 -300 Z" fill="#150f0a" /><path d="M-300 -300 L0 -480 L300 -300" stroke="#5a4129" strokeWidth={4} fill="none" opacity={0.5} />
  <rect x={-210} y={-230} width={110} height={110} fill="#0b0705" /><rect x={-206} y={-226} width={102} height={102} fill={C.amber} opacity={0.75 * lit * (0.9 + 0.1 * Math.sin(t * 7))} />
  <rect x={-157} y={-230} width={5} height={110} fill="#2c2016" /><rect x={-210} y={-177} width={110} height={5} fill="#2c2016" />
  <rect x={40} y={-250} width={140} height={250} fill="#0b0705" /><rect x={46} y={-244} width={128 * door} height={238} fill="#e0a860" opacity={0.55 * door} />
  <rect x={-300} y={-4} width={600} height={14} fill="#1a110b" />
</g>);
