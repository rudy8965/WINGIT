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

// Perempuan baju putih, rambut panjang menutupi wajah. Origin = telapak kaki, tinggi ±470.
export const Woman: React.FC<{ x: number; y: number; s?: number; t: number; wave?: number; bow?: number; face?: 'hair' | 'scar'; walk?: number; side?: boolean; flip?: boolean; c?: string }> = ({ x, y, s = 1, t, wave = 0, bow = 0, face = 'hair', walk = 0, side = false, flip = false, c = C.ghost }) => {
  const sway = Math.sin(t * 1.7) * 2.2, h1 = Math.sin(t * 2.3) * 9, h2 = Math.sin(t * 2.9 + 1) * 12, hem = Math.sin(t * 2.1) * 6;
  const step = Math.sin(t * 8) * walk, hy = -392 + bow * 30, hx = bow * 10;
  const hair = (k: number) => `M${-48 + k} ${hy - 20} Q${-66 + k + h1} ${hy + 140} ${-52 + k * 0.5 + h2} ${hy + 300 - k} L${-24 + k} ${hy + 296 - k * 0.6} Q${-18 + k} ${hy + 130} ${-20 + k} ${hy + 20} Z`;
  const skirt = `M-46 -290 Q-60 -200 ${-98 + hem} -70 L${-120 + hem - step * 6} -8 Q${-70} -22 ${-30 + hem} -4 Q${10} -24 ${52 + step * 4} -2 Q${96} -20 ${122 + hem + step * 6} -10 L${100 + hem} -80 Q${64} -200 46 -290 Z`;
  return (<g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <defs><linearGradient id="dr2" x1="0" x2="1"><stop offset="0" stopColor="#bdb8a6" /><stop offset="0.45" stopColor={c} /><stop offset="1" stopColor="#d4cfbd" /></linearGradient></defs>
    <ellipse cx={0} cy={2} rx={130} ry={12} fill="#000" opacity={0.35} />
    <g transform={`rotate(${sway} 0 -20)`}>
      {side ? (<>
        <path d={`M-34 -300 Q-52 -170 ${-92 + step * 5} -10 L${96 - step * 5} -10 Q58 -170 40 -300 Z`} fill="url(#dr2)" />
        <path d={`M-36 -296 Q-70 -170 ${-66 - step * 8} -40 L-30 -50 Q-20 -180 -14 -296 Z`} fill="#050505" />
        <path d={`M-10 -300 Q${30 + walk * 16} -220 ${20 + step * 12} -140`} stroke={c} strokeWidth={22} strokeLinecap="round" fill="none" />
        <ellipse cx={-6} cy={hy + 6} rx={34} ry={44} fill="#d2ccb8" />
        <path d={`M-44 ${hy} Q-4 ${hy - 70} 34 ${hy - 6} Q44 ${hy + 100} 26 ${hy + 220} L-24 ${hy + 216} Q-52 ${hy + 90} -44 ${hy} Z`} fill="#050505" />
      </>) : (<>
        <g transform={`translate(-58 -308) rotate(${6 + 4 * Math.sin(t * 1.4)})`}><path d="M-12 0 Q-18 70 -10 150 L8 150 Q12 70 14 4 Z" fill="url(#dr2)" /><ellipse cx={-1} cy={158} rx={9} ry={16} fill="#d2ccb8" /></g>
        <path d={skirt} fill="url(#dr2)" />
        {[-60, -22, 14, 52].map((fx, i) => <path key={i} d={`M${fx * 0.4} -270 Q${fx * 0.9} -160 ${fx * 1.2 + (i - 1.5) * 8} -24`} stroke="#8f8b7a" strokeWidth={3} fill="none" opacity={0.5} />)}
        <path d="M-58 -318 Q-30 -346 0 -346 Q30 -346 58 -318 L48 -270 L-48 -270 Z" fill="url(#dr2)" />
        <rect x={-14} y={-352} width={28} height={30} fill="#d2ccb8" />
        <g transform={`translate(58 -308) rotate(${wave * (128 + 24 * Math.sin(t * 7))})`}><path d="M-14 4 Q-8 70 -2 90 L14 90 Q18 70 12 0 Z" fill="url(#dr2)" /><g transform={`translate(6 88) rotate(${wave * (-30 * Math.sin(t * 7 + 1))})`}><path d="M-9 0 Q-6 40 -4 70 L10 70 Q12 40 10 0 Z" fill="url(#dr2)" /><ellipse cx={3} cy={78} rx={9} ry={16} fill="#d2ccb8" /></g></g>
        <ellipse cx={hx} cy={hy} rx={40} ry={50} fill={face === 'scar' ? '#cbc5b2' : '#d2ccb8'} />
        {face === 'scar' && <g stroke="#3a0f0f" strokeWidth={4} fill="none"><path d={`M${hx - 24} ${hy - 22} L${hx - 8} ${hy + 24}`} /><path d={`M${hx + 20} ${hy - 26} L${hx + 32} ${hy + 30}`} /><path d={`M${hx - 20} ${hy + 22} L${hx + 14} ${hy + 40}`} /><circle cx={hx - 14} cy={hy - 2} r={3.5} fill="#050505" /><circle cx={hx + 16} cy={hy - 2} r={3.5} fill="#050505" /></g>}
        <path d={`M${hx - 52} ${hy + 6} Q${hx - 54} ${hy - 74} ${hx} ${hy - 76} Q${hx + 54} ${hy - 74} ${hx + 52} ${hy + 6} Q${hx + 30} ${hy - 6} ${hx + 10} ${hy - 18} Q${hx - 18} ${hy - 6} ${hx - 52} ${hy + 6} Z`} fill="#050505" />
        {face !== 'scar' && <path d={`M${hx - 40} ${hy - 6} Q${hx} ${hy + 14} ${hx + 40} ${hy - 6} L${hx + 44} ${hy + 90} Q${hx} ${hy + 80} ${hx - 44} ${hy + 90} Z`} fill="#050505" />}
        <path d={hair(hx)} fill="#050505" /><path d={`M${48 + hx} ${hy - 20} Q${70 + hx + h2} ${hy + 140} ${54 + hx - h1} ${hy + 310} L${26 + hx} ${hy + 300} Q${20 + hx} ${hy + 130} ${20 + hx} ${hy + 20} Z`} fill="#050505" />
        {[ -34, -10, 14, 36 ].map((k, i) => <path key={i} d={`M${hx + k} ${hy + 60} Q${hx + k + (i % 2 ? 10 : -10) + h1 * 0.6} ${hy + 160} ${hx + k + h2 * 0.5} ${hy + 250 + i * 14}`} stroke="#050505" strokeWidth={9} fill="none" strokeLinecap="round" />)}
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
