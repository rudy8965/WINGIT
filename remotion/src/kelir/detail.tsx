import React from 'react';
// LAPISAN DETAIL makhluk (koordinat lokal sama dengan tokoh2). Dipanggil di dalam <G>.
const R = (i: number, k = 0) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const st = (c: string, w: number, o = 1) => ({ stroke: c, strokeWidth: w, strokeLinecap: 'round' as const, fill: 'none', opacity: o });

export const DPocong: React.FC<{ t?: number }> = ({ t = 0 }) => (<g>
  <path d="M 6 -880 C 30 -850 60 -800 78 -700 C 100 -500 112 -240 92 0 L 10 0 C 24 -300 18 -600 6 -880 Z" fill="#6b5a3a" opacity={0.2} />
  <path d="M -40 -860 C -62 -800 -84 -700 -90 -560 C -100 -380 -108 -200 -90 -20" {...st('#fff6dc', 5, 0.35)} />
  {Array.from({ length: 10 }, (_, i) => { const y = -80 - i * 78, a = (R(i) - 0.5) * 24; return <path key={i} d={`M ${-70 + a} ${y} Q ${-20 + a} ${y - 24} ${30 + a} ${y + 8} T ${78 + a} ${y - 6}`} {...st('#8a7a5a', 3, 0.32)} />; })}
  {[[30, -210, 34], [-46, -440, 26], [22, -620, 30], [-20, -300, 20], [48, -760, 18]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 1.3} fill="#6b4a2c" opacity={0.2} />)}
  <path d="M -94 0 C -90 -34 -70 -44 -52 -30 C -30 -50 10 -38 30 -46 C 56 -36 80 -48 94 0 Z" fill="#4a3a22" opacity={0.4} />
  {[[-52, -300], [46, -520], [-30, -700]].map(([x, y], i) => <path key={i} d={`M ${x} ${y} l 12 -6 l 4 14 l -10 8 Z`} fill="#120a06" opacity={0.55} />)}
  <path d="M -16 -930 C -8 -965 8 -965 16 -930 C 10 -944 -10 -944 -16 -930 Z" fill="#8a7a5a" opacity={0.5} /><path d="M -10 -926 L -26 -950 M 10 -926 L 26 -950" {...st('#8a7a5a', 4, 0.7)} />
  <ellipse cx={-16} cy={-884} rx={13} ry={19} {...st('#4a3a22', 3, 0.6)} /><ellipse cx={16} cy={-884} rx={13} ry={19} {...st('#4a3a22', 3, 0.6)} />
  <path d="M -46 -860 C -36 -836 36 -836 46 -860" {...st('#8a7a5a', 3, 0.4)} />
</g>);

export const DKuntilanak: React.FC<{ t?: number }> = ({ t = 0 }) => (<g>
  <path d="M 0 -700 C 40 -500 90 -200 190 0 L 40 0 C 30 -250 10 -500 0 -700 Z" fill="#8a7a5a" opacity={0.18} />
  {Array.from({ length: 11 }, (_, i) => { const a = -150 + i * 30, sw = Math.sin(t * 1.2 + i) * 6; return <path key={i} d={`M ${a * 0.32} -680 C ${a * 0.6} -480 ${a * 0.9 + sw} -200 ${a + sw} -6`} {...st('#a89c80', 3, 0.5)} />; })}
  <path d="M -60 -700 L 60 -700" {...st('#a89c80', 4, 0.6)} />
  {Array.from({ length: 16 }, (_, i) => { const a = (i - 7.5) * 8, sw = Math.sin(t * 1.4 + i * 0.7) * 10; return <path key={i} d={`M ${a} -830 C ${a * 1.5} -700 ${a * 1.7 + sw} -520 ${a * 1.5 + sw * 1.4} ${-300 - R(i) * 150}`} {...st('#0a0705', 3, 0.85)} />; })}
  {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 150} -420)`}>{Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${(i - 2) * 9} 0 l ${(i - 2) * 4} ${46 + R(i, d) * 24}`} {...st('#cfc7b2', 5, 0.95)} />)}</g>)}
  {[[-90, -60], [-30, -30], [40, -50], [100, -20], [150, -40]].map(([x, y], i) => <path key={i} d={`M ${x} ${y} q 4 18 0 30`} {...st('#7a2a22', 5, 0.35)} />)}
  <path d="M -50 -716 C -20 -690 20 -690 50 -716" {...st('#a89c80', 3, 0.5)} />
</g>);

export const DTuyul: React.FC<{ t?: number }> = ({ t = 0 }) => (<g>
  <ellipse cx={-26} cy={-340} rx={22} ry={12} fill="#7a5a3c" opacity={0.45} transform="rotate(-24 -26 -340)" />
  <path d="M -34 -352 q 34 -14 68 0" {...st('#1a120a', 2.4, 0.5)} /><path d="M -28 -364 q 28 -12 56 0" {...st('#1a120a', 2, 0.35)} />
  {[-1, 1].map((d) => <path key={d} d={`M ${d * 70} -322 q ${d * 8} 8 0 20`} {...st('#1a120a', 3, 0.5)} />)}
  {[-210, -186, -162].map((y, i) => <path key={i} d={`M -30 ${y} Q 0 ${y + 14} 30 ${y}`} {...st('#7a5a3c', 3, 0.55)} />)}
  <circle cx={0} cy={-120} r={3.5} fill="#1a120a" opacity={0.6} />
  <path d="M -50 -100 L 50 -100 L 36 -56 L 0 -70 L -36 -56 Z" fill="#6b4a2c" opacity={0.9} /><path d="M -50 -100 Q 0 -90 50 -100" {...st('#2a1a0c', 3, 0.6)} />
  {[-1, 1].map((d) => <g key={d}>{[-2, 0, 2].map((i) => <path key={i} d={`M ${d * 92 + i * 6} -92 l ${i * 2} 16`} {...st('#120a06', 4, 0.8)} />)}</g>)}
  {[-28, -4, 20, 34].map((x, i) => <path key={i} d={`M ${x} -6 l 0 -10`} {...st('#120a06', 2.5, 0.5)} />)}
  <path d="M -16 -262 l -4 -10 M 18 -262 l 4 -10" {...st('#f0e6c8', 3, 0.8)} />
</g>);

export const DGenderuwo: React.FC<{ t?: number }> = ({ t = 0 }) => (<g>
  {Array.from({ length: 60 }, (_, i) => { const a = R(i) * Math.PI * 2, rx = 40 + R(i, 1) * 110, x = Math.cos(a) * rx, y = -520 + Math.sin(a) * 200; const d = i % 2 ? 1 : -1; return <path key={i} d={`M ${x} ${y} l ${d * 10 + (x > 0 ? 8 : -8)} ${-14 - R(i, 2) * 18}`} {...st('#2a1d12', 4, 0.8)} />; })}
  
  <path d="M -150 -560 C -100 -520 -60 -520 -20 -560 M 20 -560 C 60 -520 100 -520 150 -560" {...st('#2a1d12', 4, 0.7)} />
  <path d="M -60 -480 C -40 -440 -40 -400 -60 -360 M 60 -480 C 40 -440 40 -400 60 -360" {...st('#2a1d12', 4, 0.5)} />
  {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 255} -60)`}>{[-3, -1, 1, 3].map((i) => <path key={i} d={`M ${i * 9} 0 l ${i * 2} 46 l -8 -8 Z`} fill="#d8d0bc" opacity={0.85} />)}</g>)}
  <path d="M -66 -888 L -22 -870 M 66 -888 L 22 -870" {...st('#0c0806', 9, 1)} />
  {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${-30 + i * 10} -794 l 3 12 l 3 -12`} fill="#efe6c8" opacity={0.9} />)}
  <path d="M -90 -860 C -96 -820 -80 -790 -50 -776" {...st('#4a3624', 4, 0.5)} />
</g>);

export const DWewe: React.FC<{ t?: number }> = ({ t = 0 }) => (<g>
  {Array.from({ length: 14 }, (_, i) => { const sw = Math.sin(t * 1.3 + i) * 10, a = i * 8; return <path key={i} d={`M ${30 + a * 0.5} -720 C ${10 - a} -640 ${-20 - a * 1.4 + sw} -480 ${-60 - a * 1.6 + sw * 1.4} ${-340 - R(i) * 120}`} {...st('#3a2a1c', 3, 0.7)} />; })}
  {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-90 + i * 4} ${-500 + i * 60} l 22 8`} {...st('#4a3624', 4, 0.6)} />)}
  {[-2, -1, 0, 1, 2].map((i) => <path key={i} d={`M ${116 + i * 8} -200 l ${i * 4 + 6} 56`} {...st('#d8d0bc', 4, 0.7)} />)}
  <path d="M -96 -20 l 12 -26 l 14 24 l 16 -22 l 14 24 l 14 -20 l 12 22 l 14 -18" {...st('#2a1d12', 5, 0.8)} />
  <path d="M 40 -640 C 80 -620 110 -580 112 -500" {...st('#4a3624', 4, 0.5)} />
  <path d="M 62 -700 q 14 8 28 0" {...st('#2a1d12', 3, 0.6)} />
</g>);

export const DLeak: React.FC<{ t?: number }> = ({ t = 0 }) => (<g>
  {Array.from({ length: 11 }, (_, i) => { const a = -150 + i * 30, h = 70 + R(i) * 70, f = Math.sin(t * 5 + i) * 8; return <path key={i} d={`M ${Math.sin((a * Math.PI) / 180) * 70} ${-860 - Math.cos((a * Math.PI) / 180) * 70} l ${Math.sin((a * Math.PI) / 180) * h + f} ${-Math.cos((a * Math.PI) / 180) * h}`} {...st('#120a06', 14, 1)} />; })}
  <path d="M -8 -772 C -6 -730 6 -700 -2 -650 C 10 -690 10 -730 8 -772 Z" fill="#8a2a22" opacity={0.9} />
  {[-780, -740, -700, -660].map((y, i) => <path key={i} d={`M -36 ${y} Q 0 ${y + 14} 36 ${y}`} {...st('#4a3624', 3, 0.55)} />)}
  {[-1, 1].map((d) => <g key={d}><path d={`M ${d * 180} -740 l ${d * 6} 0`} {...st('#b88a3a', 9, 0.9)} />{[-2, 0, 2].map((i) => <path key={i} d={`M ${d * 300} ${-640 + i * 8} l ${d * 30} ${i * 4 - 10}`} {...st('#d8d0bc', 4, 0.9)} />)}</g>)}
  <path d="M -50 -800 Q 0 -770 50 -800" {...st('#b88a3a', 7, 0.85)} />
  <circle cx={0} cy={-784} r={7} fill="#b88a3a" opacity={0.9} />
  <path d="M -62 -300 q 8 -20 0 -40 M 62 -300 q -8 -20 0 -40" {...st('#4a3624', 3, 0.5)} />
</g>);
