import React from 'react';
import { rnd } from '../taliref/fig';
import { FL } from '../sisir/parts';

const Web: React.FC<{ x: number; y: number; sx: number; sy: number; r: number }> = ({ x, y, sx, sy, r }) => (<g transform={`translate(${x} ${y}) scale(${sx} ${sy})`} stroke="#cfd6e6" strokeWidth={1.6} fill="none" opacity={0.22}>
  {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M0 0 L${Math.cos(i * 0.38) * r} ${Math.sin(i * 0.38) * r}`} />)}
  {[0.3, 0.55, 0.8].map((k, j) => <path key={j} d={`M${r * k} 0 ${[0, 1, 2, 3, 4].map((i) => `Q${Math.cos(i * 0.38 + 0.19) * r * k * 0.8} ${Math.sin(i * 0.38 + 0.19) * r * k * 0.8} ${Math.cos((i + 1) * 0.38) * r * k} ${Math.sin((i + 1) * 0.38) * r * k}`).join(' ')}`} />)}</g>);

// Dekorasi ruangan: noda dinding, cat mengelupas, sarang laba-laba, benda tua, berkas cahaya berdebu, garis lantai.
export const RoomDeco: React.FC<{ bg: string; t: number; wide: boolean; seed: number }> = ({ bg, t, wide, seed }) => {
  const x0 = wide ? -420 : 0, x1 = wide ? 1500 : 1080, y0 = wide ? 230 : 0, W = x1 - x0, R = (i: number) => rnd(i + seed * 13);
  const col = '#0b0907', rim = '#8f8470';
  return (<g pointerEvents="none">
    {/* noda & rembesan */}
    {Array.from({ length: 5 }, (_, i) => <ellipse key={i} cx={x0 + R(i) * W} cy={y0 + 140 + R(i + 5) * 380} rx={60 + R(i + 9) * 110} ry={40 + R(i + 3) * 80} fill="#000" opacity={0.025 + R(i + 7) * 0.025} />)}
    {[0, 1].map((i) => { const lx = x0 + 220 + R(i + 20) * (W - 440); return <path key={'lk' + i} d={`M${lx} ${y0} q${6 + R(i) * 8} 200 ${-4} ${FL - y0 - 180}`} stroke="#000" strokeWidth={14 + R(i + 2) * 12} opacity={0.05} fill="none" strokeLinecap="round" />; })}
    {/* cat mengelupas di pojok */}
    {[[x0, y0], [x1, y0]].map(([cx, cy], i) => <path key={'pl' + i} d={`M${cx} ${cy} L${cx + (i ? -1 : 1) * (120 + R(i + 30) * 80)} ${cy} Q${cx + (i ? -1 : 1) * 80} ${cy + 60} ${cx + (i ? -1 : 1) * (40 + R(i) * 40)} ${cy + 130 + R(i + 4) * 40} L${cx} ${cy + 90} Z`} fill="#8a7e68" opacity={0.08} />)}
    <Web x={x0} y={y0} sx={1} sy={1} r={150 + R(1) * 60} /><Web x={x1} y={y0} sx={-1} sy={1} r={120 + R(2) * 80} />
    {/* garis papan lantai */}
    {Array.from({ length: 7 }, (_, i) => <path key={'fl' + i} d={`M${x0 + (i / 6) * W} ${FL + 6} L${x0 + ((i - 3) * 0.55 + 3) / 6 * W} ${wide ? 1310 : 1920}`} stroke="#000" strokeWidth={3} opacity={0.3} />)}
    <rect x={x0} y={FL - 8} width={W} height={14} fill="#050403" opacity={0.7} />
    {/* benda tua sesuai ruangan */}
    {bg === 'room' && <g><g transform={`translate(${x0 + 120} ${FL - 640}) rotate(-2)`}><rect width={96} height={130} fill="#cfc0a0" opacity={0.55} /><rect width={96} height={26} fill="#7a1e1e" opacity={0.7} />{[0, 1, 2, 3].map((r) => <path key={r} d={`M8 ${44 + r * 20} h80`} stroke="#3a2a1a" strokeWidth={2} opacity={0.5} />)}</g>
      <g transform={`translate(${x1 - 260} ${FL - 600}) rotate(${3 + Math.sin(t * 0.4) * 0.4})`}><rect width={120} height={150} fill="#1a1008" stroke={rim} strokeWidth={4} opacity={0.85} /><rect x={12} y={12} width={96} height={126} fill="#6a5c44" opacity={0.5} /><circle cx={44} cy={70} r={14} fill="#1a1008" opacity={0.7} /><circle cx={78} cy={70} r={14} fill="#1a1008" opacity={0.7} /></g></g>}
    {bg === 'hall' && <g><path d={`M${x0 + 140} ${FL - 520} v34 M${x0 + 190} ${FL - 520} v34`} stroke={rim} strokeWidth={5} opacity={0.5} /><path d={`M${x0 + 160} ${FL - 490} Q${x0 + 120} ${FL - 400} ${x0 + 140} ${FL - 250} L${x0 + 220} ${FL - 250} Q${x0 + 230} ${FL - 400} ${x0 + 190} ${FL - 490} Z`} fill={col} opacity={0.85} />
      <path d={`M${x1 - 220} ${FL} v-24 q40 -18 80 0 v24 Z M${x1 - 120} ${FL} v-20 q36 -14 70 0 v20 Z`} fill={col} /><rect x={x1 - 300} y={FL - 150} width={90} height={150} fill={col} opacity={0.8} /></g>}
    {bg === 'backroom' && <g><path d={`M${x1 - 420} ${FL} L${x1 - 440} ${FL - 160} Q${x1 - 380} ${FL - 230} ${x1 - 300} ${FL - 170} Q${x1 - 220} ${FL - 230} ${x1 - 170} ${FL - 150} L${x1 - 150} ${FL} Z`} fill="#16130f" stroke={rim} strokeWidth={2} opacity={0.9} />
      <g fill="#1b1610" stroke={rim} strokeWidth={1.5}><rect x={x0 + 40} y={FL - 100} width={110} height={100} /><rect x={x0 + 60} y={FL - 190} width={90} height={90} /><rect x={x0 + 170} y={FL - 70} width={120} height={70} /></g>
      <g stroke="#1b1610" strokeWidth={9} fill="none" strokeLinecap="round"><path d={`M${x0 + 340} ${FL} l16 -110 h70 l14 110 M${x0 + 356} ${FL - 110} l-8 -90`} /></g></g>}
    {/* berkas cahaya berdebu */}
    <defs><linearGradient id={`sf${seed}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cfe0ff" stopOpacity=".16" /><stop offset="1" stopColor="#cfe0ff" stopOpacity="0" /></linearGradient></defs>
    <path d={`M${x0 + W * 0.58} ${y0} L${x0 + W * 0.7} ${y0} L${x0 + W * 0.42} ${FL} L${x0 + W * 0.18} ${FL} Z`} fill={`url(#sf${seed})`} opacity={0.5 + 0.2 * Math.sin(t * 0.5)} />
    {Array.from({ length: 22 }, (_, i) => { const k = (t * 0.05 + R(i + 40)) % 1; return <circle key={'d' + i} cx={x0 + W * (0.2 + k * 0.45) + Math.sin(t + i) * 12} cy={y0 + k * (FL - y0)} r={1.4 + R(i) * 1.8} fill="#e8f0ff" opacity={0.25 * Math.sin(k * Math.PI)} />; })}
  </g>);
};
