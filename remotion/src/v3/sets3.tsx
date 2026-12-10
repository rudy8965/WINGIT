import React from 'react';
import { W, H, PAL, Sky, Ridge, Rumah, Orang, R, sn, cl } from './base';
import type { SP } from './sets1';
const INK = '#0a0503';
const Glow: React.FC<{ id: string; cx: number; cy: number; r: number; op?: number }> = ({ id, cx, cy, r, op = 0.8 }) => (<g><defs><radialGradient id={id}><stop offset="0" stopColor="#ffe0a0" stopOpacity="0.95" /><stop offset="0.35" stopColor="#ffb458" stopOpacity="0.4" /><stop offset="1" stopColor="#ff9030" stopOpacity="0" /></radialGradient></defs><circle cx={cx} cy={cy} r={r} fill={`url(#${id})`} opacity={op} /></g>);
/** S12: desa ramai. v='row' deretan rumah beranda dengan warga duduk; v='anak' anak-anak berlari dan bayangannya di dinding; v='pos' pos ronda dengan warga berbincang */
export const S12: React.FC<SP> = ({ t, o }) => {
  const v = o.v ?? 'row';
  if (v === 'anak') {
    const k = [0, 1, 2];
    return (<g>
      <defs><filter id="bl12" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9" /></filter></defs><rect width={W} height={H} fill="#1a0c06" />
      <rect x={-200} y={0} width={W + 400} height={1380} fill="#7a4a22" /><Glow id="ga" cx={300} cy={620} r={800} op={0.85} />
      {Array.from({ length: 13 }, (_, i) => <rect key={i} x={i * 90} y={0} width={3} height={1380} fill="#4a2410" opacity={0.3} />)}
      <g transform="translate(300 600)"><rect x={-70} y={64} width={140} height={14} fill={INK} /><rect x={-6} y={78} width={12} height={40} fill={INK} /><path d="M -30 64 Q -34 30 -18 12 L 18 12 Q 34 30 30 64 Z" fill={INK} /><path d="M -22 58 Q -26 32 -13 16 L 13 16 Q 26 32 22 58 Z" fill="#ffd58a" opacity={0.9} /><ellipse cx={0} cy={38} rx={7} ry={18 + 2.5 * sn(t * 9)} fill="#fff4d0" /><rect x={-10} y={4} width={20} height={10} fill={INK} /></g>
      {k.map((i) => { const wh = i === 1 ? 'anakP' : 'anakL'; const x = ((t * 260 + i * 330) % 1500) - 200; return <g key={i}><g opacity={0.3} filter="url(#bl12)" transform={`translate(${x + (x - 300) * 0.5} ${-60 - Math.max(0, 500 - Math.abs(x - 300)) * 0.12}) scale(1.25)`}><Orang x={0} y={1280} s={4.2} col={INK} pose="jalan" t={t + i} dir={1} /></g><Orang x={x} y={1330} s={2.7} col={INK} pose="jalan" t={t + i * 1.7} dir={1} /></g>; })}
      <rect y={1330} width={W} height={H} fill="#080403" />
    </g>);
  }
  if (v === 'pos') {
    const bob = (a: number) => 4 * sn(t * 1.6 + a);
    return (<g>
      <Sky mood="malam" sx={540} sy={700} r={800} id="s12p" />
      <Ridge seed={5} y={980} amp={120} col="#161b27" step={150} />
      <Glow id="gp" cx={540} cy={820} r={640} op={0.8} />
      <g fill={INK}><rect x={170} y={640} width={20} height={720} /><rect x={890} y={640} width={20} height={720} /><rect x={150} y={1010} width={780} height={24} /><path d="M 90 650 L 540 400 L 990 650 L 960 676 L 540 450 L 120 676 Z" /><rect x={530} y={460} width={6} height={170} /></g>
      <g transform="translate(533 640)"><path d="M -30 0 L 30 0 L 22 50 L -22 50 Z" fill={INK} /><ellipse cx={0} cy={22} rx={9} ry={20 * (0.9 + 0.1 * sn(t * 9))} fill="#fff1c8" /></g>
      <g fill="#000" opacity={0.35}><ellipse cx={330 - 60} cy={1018} rx={150} ry={14} /><ellipse cx={560 + 20} cy={1018} rx={140} ry={14} /><ellipse cx={760 + 50} cy={1018} rx={90} ry={12} /></g>
      <g transform={`translate(0 ${bob(0)})`}><Orang x={330} y={1010} s={2.3} col={INK} pose="duduk" /></g>
      <g transform={`translate(0 ${bob(2)})`}><Orang x={560} y={1010} s={2.3} col={INK} pose="duduk" dir={-1} /></g>
      <Orang x={760} y={1010} s={2.5} col={INK} topi />
      <rect y={1360} width={W} height={H} fill="#05070b" />
    </g>);
  }
  const mp = PAL.malam;
  return (<g>
    <Sky mood="malam" sx={540} sy={760} r={900} id="s12r" />
    <Ridge seed={7} y={940} amp={110} col="#161b27" step={150} x0={-800} x1={W + 1000} />
    {[0, 360, 720, 1080, 1440].map((x, i) => <g key={i}>
      <Rumah x={x + 140} y={1250} s={0.85} col="#05070b" lit={1} seed={i + 2} t={t} flip={i % 2 === 1} />
      <g transform={`translate(${x + 140} 1250)`}><rect x={-150} y={-12} width={300} height={12} fill="#05070b" /><Orang x={-70} y={-12} s={0.95} col="#05070b" pose="duduk" pucat dir={1} /><Orang x={50} y={-12} s={0.95} col="#05070b" pose="duduk" pucat dir={-1} /></g>
    </g>)}
    <rect x={-800} y={1262} width={W + 1800} height={H} fill="#05070b" />
  </g>);
};
