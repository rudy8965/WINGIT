import React from 'react';
import { C, W, H, rnd, Limb, sm, clamp, mix } from '../jono/lib';

// Pocong: bungkus kain kafan putih berdiri tegak, diikat di kepala, leher, dan kaki.
export const Pocong: React.FC<{ x: number; y: number; s?: number; t: number; hop?: number; tilt?: number; op?: number }> = ({ x, y, s = 1, t, hop = 0, tilt = 0, op = 1 }) => (
  <g transform={`translate(${x} ${y - hop}) scale(${s}) rotate(${tilt + Math.sin(t * 2) * 1.2} 0 0)`} opacity={op}>
    <defs><linearGradient id="kf" x1="0" x2="1"><stop offset="0" stopColor="#b9b4a2" /><stop offset="0.5" stopColor="#ece8da" /><stop offset="1" stopColor="#c4bfad" /></linearGradient></defs>
    <ellipse cx={0} cy={2} rx={80} ry={10} fill="#000" opacity={0.35} />
    <path d="M-42 0 Q-62 -140 -66 -260 Q-70 -380 -34 -430 L34 -430 Q70 -380 66 -260 Q62 -140 42 0 Z" fill="url(#kf)" />
    <path d="M-30 -440 Q-36 -520 0 -540 Q36 -520 30 -440 Z" fill="url(#kf)" />
    <path d="M-34 -432 Q0 -418 34 -432" stroke="#8a8676" strokeWidth={6} fill="none" /><path d="M-26 -540 L-40 -570 M26 -540 L40 -570" stroke="#cfcab8" strokeWidth={8} strokeLinecap="round" />
    <path d="M-40 -4 Q0 12 40 -4 M-56 -150 Q0 -136 56 -150" stroke="#8a8676" strokeWidth={5} fill="none" opacity={0.7} />
    <ellipse cx={0} cy={-492} rx={20} ry={26} fill="#0b0a09" /><circle cx={-8} cy={-496} r={3.5} fill="#ece8da" opacity={0.7} /><circle cx={9} cy={-496} r={3.5} fill="#ece8da" opacity={0.7} />
    <path d="M-52 -300 Q-30 -360 -34 -420" stroke="#9a9684" strokeWidth={3} fill="none" opacity={0.5} />
  </g>);

// Orang berdiri tampak samping (siluet), statis: pembeli/teman. Gunakan Walker untuk berjalan.
export const Elder: React.FC<{ x: number; y: number; s?: number; t: number; lean?: number; point?: number }> = ({ x, y, s = 1, t, lean = 0, point = 0 }) => { const br = Math.sin(t * 1.5) * 3; return (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M-150 0 Q-110 -40 -30 -30 L60 -30 Q150 -30 170 0 Z`} fill={C.ink} />
    <path d={`M-20 -26 Q-30 -150 ${-10 + lean} ${-250 + br} Q${20 + lean} ${-290 + br} ${50 + lean} ${-250 + br} Q70 -140 70 -26 Z`} fill={C.ink} />
    <rect x={14 + lean} y={-300 + br} width={26} height={44} rx={10} fill={C.ink} />
    <ellipse cx={30 + lean} cy={-336 + br} rx={34} ry={40} fill={C.ink} /><path d={`M${58 + lean} ${-324 + br} q22 10 12 40 q-18 10 -34 -8 Z`} fill={C.ink} />
    <path d={`M${-4 + lean} ${-356 + br} Q${30 + lean} ${-392 + br} ${64 + lean} ${-356 + br} L${60 + lean} ${-346 + br} L${-2 + lean} ${-346 + br} Z`} fill={C.ink} />
    <Limb pts={[[10 + lean, -240 + br], [70 + point * 40, -170 + br - point * 30], [130 + point * 90, -140 + br - point * 90]]} w={28} />
  </g>); };

// Warung bakso: kanopi, meja, panci beruap, tulisan BAKSO / HABIS.
export const Warung: React.FC<{ x: number; y: number; s?: number; t: number; empty?: number; sign?: 'BAKSO' | 'HABIS' }> = ({ x, y, s = 1, t, empty = 0, sign = 'BAKSO' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-300} y={-420} width={600} height={30} fill="#2a1d12" /><path d="M-320 -420 L-280 -520 L280 -520 L320 -420 Z" fill="#4a2f1c" /><path d="M-320 -420 L-280 -520 L280 -520 L320 -420" stroke="#7a5a3a" strokeWidth={4} fill="none" opacity={0.6} />
    <rect x={-300} y={-390} width={14} height={390} fill="#1c130c" /><rect x={286} y={-390} width={14} height={390} fill="#1c130c" />
    <rect x={-300} y={-470} width={600} height={46} fill="#e0b660" opacity={0.15} />
    <rect x={-120} y={-500} width={240} height={60} rx={8} fill="#6a1f1a" /><text x={0} y={-456} textAnchor="middle" fontSize={44} fill="#f1e1b8" fontFamily="Crimson" letterSpacing={6}>{sign}</text>
    <rect x={-300} y={-120} width={600} height={120} fill="#2a1d12" /><rect x={-300} y={-130} width={600} height={16} fill="#6a4d30" />
    <g transform="translate(-130 -130)"><rect x={-70} y={-110} width={140} height={110} rx={10} fill="#8a8f92" /><rect x={-76} y={-120} width={152} height={16} rx={6} fill="#aab0b3" />
      {empty < 0.5 && [0, 1, 2, 3].map(i => <ellipse key={i} cx={-30 + (i % 2) * 40 + Math.sin(t * 2 + i) * 8} cy={-150 - ((t * 40 + i * 30) % 120)} rx={22} ry={14} fill="#e8e4d6" opacity={0.28 * (1 - ((t * 40 + i * 30) % 120) / 120)} />)}</g>
    {[0, 1, 2].map(i => <ellipse key={i} cx={60 + i * 70} cy={-134} rx={30} ry={8} fill="#d9d4bd" />)}
  </g>);

export const Rope: React.FC<{ x: number; y: number; s?: number; draw?: number; rot?: number }> = ({ x, y, s = 1, draw = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
    <path d="M-120 20 Q-80 -50 -20 -10 Q40 30 80 -30 Q120 -60 150 0" stroke="#e6e0cd" strokeWidth={12} fill="none" strokeLinecap="round" strokeDasharray={400} strokeDashoffset={400 * (1 - draw)} />
    {[-80, -20, 60].map((k, i) => <circle key={i} cx={k} cy={[-20, -10, -20][i]} r={11} fill="#cfc9b4" opacity={draw} />)}
    <path d="M150 0 L176 22 M150 0 L180 -8" stroke="#e6e0cd" strokeWidth={8} strokeLinecap="round" opacity={draw} /></g>);
