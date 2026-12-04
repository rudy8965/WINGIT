import React from 'react';
import { C, W, rnd, ik, Limb, clamp, mix, sm } from './lib';

// Bus tampak samping menghadap kanan. Titik acuan (0,0) = tanah di bawah tengah bus.
export const BusExt: React.FC<{ x: number; y: number; s?: number; t: number; wheel: number; brake?: boolean; headlight?: boolean; lit?: boolean; driverHead?: number }> = ({ x, y, s = 1, t, wheel, brake = false, headlight = true, lit = true, driverHead = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {headlight && <g><defs><linearGradient id="hb" x1="0" x2="1"><stop offset="0" stopColor="#f7ecbf" stopOpacity="0.55" /><stop offset="1" stopColor="#f7ecbf" stopOpacity="0" /></linearGradient></defs><path d="M330 -70 L1100 -190 L1100 40 L330 -40 Z" fill="url(#hb)" /></g>}
    <rect x={-330} y={-300} width={680} height={240} rx={36} fill="#0e1418" stroke="#2a3a42" strokeWidth={4} />
    <rect x={-330} y={-90} width={680} height={14} fill="#1f2d34" /><rect x={-330} y={-76} width={680} height={50} fill="#0a0f12" />
    <path d="M-330 -240 L350 -240" stroke="#2a3a42" strokeWidth={3} />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-300 + i * 90} y={-270} width={72} height={78} rx={8} fill={lit ? C.amber : '#0a1216'} opacity={lit ? 0.78 + 0.1 * Math.sin(t * 6 + i) : 1} />)}
    <g><rect x={228} y={-280} width={104} height={110} rx={10} fill="#e7b869" opacity={0.85} /><ellipse cx={278 + driverHead * 4} cy={-222} rx={17} ry={22} fill="#07090b" /><path d="M252 -170 Q258 -204 300 -204 L316 -170 Z" fill="#07090b" /></g>
    <rect x={330} y={-120} width={26} height={60} rx={8} fill="#0a0f12" />
    <ellipse cx={346} cy={-92} rx={14} ry={20} fill="#fbf0c4" opacity={headlight ? 0.95 : 0.2} />
    <rect x={-345} y={-130} width={22} height={34} rx={6} fill={brake ? '#ff3b2f' : '#4a1612'} /> {brake && <circle cx={-334} cy={-113} r={70} fill="#ff3b2f" opacity={0.18} />}
    {[-200, 190].map((wx, i) => (<g key={i} transform={`translate(${wx} -24)`}><circle r={52} fill="#050607" /><circle r={30} fill="#1c272c" />{[0, 1, 2, 3, 4].map(k => <rect key={k} x={-3} y={-28} width={6} height={28} fill="#0a0f12" transform={`rotate(${wheel + k * 72})`} />)}</g>))}
  </g>
);

// Perempuan baju putih, rambut panjang. mode: 'front' | 'side'. Origin = telapak kaki.
export const Woman: React.FC<{ x: number; y: number; s?: number; t: number; wave?: number; bow?: number; face?: 'hair' | 'scar'; walk?: number; side?: boolean; flip?: boolean; c?: string }> = ({ x, y, s = 1, t, wave = 0, bow = 0, face = 'hair', walk = 0, side = false, flip = false, c = C.ghost }) => {
  const sway = Math.sin(t * 2.2) * 3, hair = Math.sin(t * 3) * 10, step = Math.sin(t * 9) * walk;
  return (<g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <g transform={`rotate(${sway * 0.4} 0 -40)`}>
      {side ? (<>
        <path d={`M-30 -330 Q-62 -150 -${95 + step * 6} 0 L${95 - step * 6} 0 Q56 -150 36 -330 Z`} fill={c} />
        <path d={`M-30 -300 Q${-70 - hair} -180 ${-56 - hair * 1.4} -60 L-24 -70 Q-18 -200 -8 -300 Z`} fill="#050505" />
        <ellipse cx={-4} cy={-370 + bow * 20} rx={36} ry={46} fill="#d6d0bd" /><path d={`M-40 -374 Q-8 -440 34 -380 Q40 -330 28 -250 L-20 -250 Q-46 -300 -40 -374 Z`} fill="#050505" />
        <path d={`M10 -300 Q${40 + walk * 20} -220 ${24 + step * 10} -150`} stroke={c} strokeWidth={22} strokeLinecap="round" fill="none" />
      </>) : (<>
        <path d="M-60 -330 Q-92 -150 -116 0 L116 0 Q92 -150 60 -330 Z" fill={c} />
        <path d={`M-60 -320 Q-32 -350 0 -350 Q32 -350 60 -320`} fill={c} />
        <g transform={`translate(62 -312) rotate(${wave * (150 + 25 * Math.sin(t * 7))})`}><path d="M-9 0 Q16 70 9 160 L-6 160 Q-2 70 -22 8 Z" fill={c} /></g>
        <g transform="translate(-62 -312) rotate(8)"><path d="M9 0 Q-16 70 -9 150 L6 150 Q2 70 22 8 Z" fill={c} /></g>
        <ellipse cx={0} cy={-372 + bow * 26} rx={42} ry={52} fill={face === 'scar' ? '#cfc9b6' : '#d6d0bd'} />
        <path d={`M-50 ${-376 + bow * 26} Q-62 -170 ${-42 + hair} -90 L${42 + hair} -90 Q64 -170 50 ${-376 + bow * 26} Q0 ${-448 + bow * 26} -50 ${-376 + bow * 26} Z`} fill="#050505" opacity={face === 'scar' ? 0.9 : 1} />
        {face === 'scar' && <g stroke="#3a0f0f" strokeWidth={4} fill="none"><path d="M-28 -400 L-10 -352" /><path d="M20 -404 L34 -344" /><path d="M-22 -346 L14 -330" /><circle cx={-14} cy={-376} r={3.5} fill="#050505" /><circle cx={16} cy={-376} r={3.5} fill="#050505" /></g>}
      </>)}
    </g>
  </g>);
};

// Sopir tampak samping menghadap kiri, duduk. Titik acuan = pinggul di dudukan.
export const Driver: React.FC<{ x: number; y: number; s?: number; t: number; hand: [number, number]; hand2?: [number, number]; head?: number; lean?: number; foot?: number; cap?: boolean }> = ({ x, y, s = 1, t, hand, hand2, head = 0, lean = 0, foot = 0 }) => {
  const sh: [number, number] = [-20 - lean, -300], el = ik(sh, hand, 150, 150, 1), el2 = hand2 ? ik(sh, hand2, 150, 150, 1) : null;
  const knee: [number, number] = [-200, -20], ankle: [number, number] = [-210, 190 - foot * 40];
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <Limb pts={[[0, 0], knee, ankle]} w={64} /><ellipse cx={ankle[0] - 30} cy={ankle[1] + 14} rx={54} ry={20} fill={C.ink} />
    <path d={`M30 -20 Q50 -160 ${sh[0] + 40} ${sh[1] - 10} Q${sh[0] - 4} ${sh[1] - 40} ${sh[0] - 46} ${sh[1] - 6} Q${sh[0] - 70} -120 -50 -8 Z`} fill={C.ink} />
    <rect x={sh[0] - 14} y={sh[1] - 56} width={34} height={50} rx={12} fill={C.ink} />
    <g transform={`rotate(${head} ${sh[0]} ${sh[1] - 50})`}>
      <ellipse cx={sh[0] - 2} cy={sh[1] - 96} rx={42} ry={50} fill={C.ink} /><path d={`M${sh[0] - 42} ${sh[1] - 92} l-20 18 l16 8 Z`} fill={C.ink} />
      <path d={`M${sh[0] - 48} ${sh[1] - 108} Q${sh[0]} ${sh[1] - 168} ${sh[0] + 46} ${sh[1] - 108} L${sh[0] + 46} ${sh[1] - 96} L${sh[0] - 62} ${sh[1] - 102} Z`} fill={C.ink} />
    </g>
    <Limb pts={[sh, el, hand]} w={40} />{el2 && hand2 && <Limb pts={[sh, el2, hand2]} w={38} />}
  </g>);
};
