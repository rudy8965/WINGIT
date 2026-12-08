import React from 'react';
import { W, H, R } from './dart';
const sn = Math.sin;
// ---------- elemen dasar baru untuk video Desa Magrib ----------
export const Mtn: React.FC<{ seed: number; y: number; amp: number; col: string; op?: number; step?: number }> = ({ seed, y, amp, col, op = 1, step = 120 }) => {
  let d = `M -20 ${H + 20} L -20 ${y}`;
  for (let x = 0; x <= W + step; x += step) d += ` L ${x} ${y - amp * (0.35 + 0.65 * R(seed + x / step, 3)) - amp * 0.3 * Math.sin(x / 260 + seed)}`;
  return <path d={d + ` L ${W + 20} ${H + 20} Z`} fill={col} opacity={op} />;
};
export const Pohon: React.FC<{ x: number; y: number; s?: number; col: string; seed?: number }> = ({ x, y, s = 1, col, seed = 1 }) => (<g transform={`translate(${x} ${y}) scale(${s})`} fill={col}>
  <path d="M -9 0 L -6 -260 L 6 -260 L 10 0 Z" />{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={(R(seed, i) - 0.5) * 70} cy={-250 - i * 46} rx={90 - i * 12} ry={36} />)}
  <path d="M 0 -200 q -70 -30 -120 -10 M 0 -150 q 60 -20 110 0" stroke={col} strokeWidth={8} fill="none" /></g>);
export const Cemara: React.FC<{ x: number; y: number; s?: number; col: string }> = ({ x, y, s = 1, col }) => (<g transform={`translate(${x} ${y}) scale(${s})`} fill={col}><rect x={-5} y={-30} width={10} height={30} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M ${-60 + i * 7} ${-30 - i * 60} L 0 ${-100 - i * 60} L ${60 - i * 7} ${-30 - i * 60} Z`} />)}</g>);
export const LampuJalan: React.FC<{ x: number; y: number; s?: number; t: number; on?: boolean; col?: string }> = ({ x, y, s = 1, t, on = true, col = '#050308' }) => {
  const fl = 0.9 + 0.08 * sn(t * 9) * sn(t * 2.3);
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>{on && <ellipse cx={20} cy={-300} rx={300 * fl} ry={240 * fl} fill="url(#dglow)" opacity={0.85} />}
    <rect x={-6} y={-330} width={12} height={330} fill={col} /><path d="M -6 -330 Q 20 -345 46 -326 L 46 -316 Q 20 -330 -6 -316 Z" fill={col} />{on && <ellipse cx={34} cy={-318} rx={20} ry={8} fill="#fff2c4" />}</g>);
};
// rumah kayu desa pegunungan: atap pelana tinggi, teras, jendela menyala
export const DRumah: React.FC<{ x: number; y: number; s?: number; col?: string; lit?: number; t?: number; teras?: boolean; seed?: number }> = ({ x, y, s = 1, col = '#06080f', lit = 1, t = 0, teras = true, seed = 1 }) => {
  const fl = (i: number) => lit * (0.85 + 0.12 * sn(t * 7 + i * 2) * sn(t * 2.9 + i));
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <g fill={col}><rect x={-150} y={-190} width={300} height={190} /><path d="M -190 -186 L 0 -330 L 190 -186 Z" /><rect x={-14} y={-350} width={28} height={30} /><rect x={-190} y={-190} width={380} height={10} /></g>
    {Array.from({ length: 9 }, (_, i) => <line key={i} x1={-150 + i * 37.5} y1={-190} x2={-150 + i * 37.5} y2={0} stroke="#000" strokeOpacity={0.5} strokeWidth={2} />)}
    {lit > 0 && <g><rect x={-120} y={-150} width={64} height={70} fill="#ffc660" opacity={0.85 * fl(0)} /><rect x={56} y={-150} width={64} height={70} fill="#ffc660" opacity={0.8 * fl(1)} /><rect x={-26} y={-120} width={52} height={120} fill="#e0922e" opacity={0.7 * fl(2)} />
      <g stroke={col} strokeWidth={5}><line x1={-88} y1={-150} x2={-88} y2={-80} /><line x1={-120} y1={-115} x2={-56} y2={-115} /><line x1={88} y1={-150} x2={88} y2={-80} /><line x1={56} y1={-115} x2={120} y2={-115} /></g>
      <ellipse cx={0} cy={-60} rx={220} ry={80} fill="url(#dglow)" opacity={0.28 * lit} /></g>}
    {teras && <g fill={col}><rect x={-170} y={-10} width={340} height={12} /><rect x={-168} y={-100} width={10} height={100} /><rect x={158} y={-100} width={10} height={100} /><path d="M -190 -100 L 190 -100 L 170 -84 L -170 -84 Z" /></g>}
  </g>);
};
// warga siluet duduk/berdiri; pucat = wajah pucat (dilihat lebih dekat)
export const Warga: React.FC<{ x: number; y: number; s?: number; col?: string; duduk?: boolean; pucat?: boolean; t?: number; i?: number; dir?: 1 | -1 }> = ({ x, y, s = 1, col = '#04050a', duduk, pucat, t = 0, i = 0, dir = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${dir * s} ${s})`}>
    {duduk ? <g fill={col}><ellipse cx={0} cy={-104} rx={15} ry={18} /><path d="M -22 -88 Q -26 -50 -20 -34 L 36 -30 L 40 0 L 20 0 L 16 -22 L -22 -22 L -20 0 L -34 0 L -36 -60 Z" /></g>
      : <g fill={col}><ellipse cx={0} cy={-158} rx={15} ry={18} /><path d="M -20 -140 Q -26 -90 -20 -70 L -18 0 L -4 0 L 0 -62 L 4 0 L 18 0 L 20 -70 Q 26 -90 20 -140 Z" /></g>}
    {pucat && <ellipse cx={duduk ? 3 : 3} cy={duduk ? -104 : -158} rx={11} ry={14} fill="#c8ccd6" opacity={0.78} />}
  </g>);
export const Anak: React.FC<{ x: number; y: number; s?: number; t: number; i?: number; col?: string; pucat?: boolean }> = ({ x, y, s = 1, t, i = 0, col = '#04050a', pucat }) => {
  const b = Math.abs(sn(t * 5 + i * 2)) * 14 * s;
  return (<g transform={`translate(${x + 30 * sn(t * 0.9 + i)} ${y - b}) scale(${s})`} fill={col}><ellipse cx={0} cy={-84} rx={12} ry={14} /><path d="M -13 -70 L 13 -70 L 15 -30 L 5 -30 L 3 0 L -3 0 L -5 -30 L -15 -30 Z" /><path d={`M -13 -66 L ${-34} ${-86 + 20 * sn(t * 6 + i)}`} stroke={col} strokeWidth={6} /><path d={`M 13 -66 L ${34} ${-86 - 20 * sn(t * 6 + i)}`} stroke={col} strokeWidth={6} />{pucat && <ellipse cx={2} cy={-84} rx={9} ry={11} fill="#c8ccd6" opacity={0.75} />}</g>);
};
// truk bak terbuka (menghadap kanan; dir -1 menghadap kiri)
export const Truk: React.FC<{ x: number; y: number; s?: number; dir?: 1 | -1; t?: number; lampu?: boolean; mesin?: boolean; col?: string; rim?: boolean }> = ({ x, y, s = 1, dir = 1, t = 0, lampu = true, mesin = true, col = '#05070c', rim = true }) => {
  const bob = mesin ? sn(t * 22) * 1.2 : 0, rot = (t * 360) % 360;
  const body = (<g transform={`translate(0 ${bob})`}>
    <g fill={col}>
      <path d="M -300 -120 L -300 -200 L 30 -200 L 30 -120 Z" /><rect x={-306} y={-210} width={340} height={14} />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={-298 + i * 37} y={-200} width={4} height={80} fill="#000" opacity={0.6} />)}
      <path d="M 40 -120 L 40 -250 Q 60 -290 130 -292 L 205 -292 Q 232 -290 244 -246 L 270 -200 L 290 -190 Q 300 -160 296 -120 Z" /><path d="M 50 -126 L 296 -126 L 296 -100 L 50 -100 Z" />
      <rect x={-300} y={-130} width={600} height={30} /></g>
    <path d="M 96 -274 L 196 -274 Q 214 -272 224 -240 L 232 -214 L 96 -214 Z" fill="#101a2c" /><path d="M 100 -270 L 160 -270 L 130 -218 L 100 -218 Z" fill="#fff" opacity={0.06} />
    <rect x={252} y={-168} width={30} height={22} rx={4} fill={lampu ? '#fff4c8' : '#2a2c34'} />{lampu && <g><defs><linearGradient id="dtbeam" x1="0" x2="1"><stop offset="0" stopColor="#ffe9a8" stopOpacity="0.5" /><stop offset="1" stopColor="#ffe9a8" stopOpacity="0" /></linearGradient></defs><polygon points="282,-166 900,-320 900,60 282,-146" fill="url(#dtbeam)" style={{ mixBlendMode: 'screen' }} /></g>}
    <rect x={-306} y={-166} width={14} height={24} rx={3} fill={lampu ? '#c81818' : '#2a1010'} />
    {mesin && <g opacity={0.35}>{[0, 1, 2].map((i) => <ellipse key={i} cx={-330 - i * 36 + 6 * sn(t * 3 + i)} cy={-110 - i * 14} rx={22 + i * 8} ry={14 + i * 4} fill="#cfd6e6" />)}</g>}
    {[-210, 190].map((wx) => <g key={wx} transform={`translate(${wx} -56)`}><circle r={60} fill="#020204" /><circle r={36} fill="#14161c" /><g transform={`rotate(${rot})`}><line x1={-34} y1={0} x2={34} y2={0} stroke="#4a4e5a" strokeWidth={5} /><line x1={0} y1={-34} x2={0} y2={34} stroke="#4a4e5a" strokeWidth={5} /></g><circle r={10} fill="#6a6e7a" /></g>)}
  </g>);
  return (<g transform={`translate(${x} ${y}) scale(${dir * s} ${s})`}>{rim && <g filter="url(#prim)">{body}</g>}{body}</g>);
};
