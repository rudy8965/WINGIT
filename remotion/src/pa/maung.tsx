import React from 'react';
const INK = '#0b0705';
// maung (harimau) siluet samping, menghadap +x; kaki di y=0; panjang ≈ 440, tinggi ≈ 260
export const Maung: React.FC<{ x: number; y: number; s?: number; dir?: 1 | -1; t?: number; walk?: number; putih?: boolean; mata?: boolean; duduk?: boolean }> = ({ x, y, s = 0.6, dir = 1, t = 0, walk = 0, putih, mata = true, duduk }) => {
  const col = putih ? '#dfe8ff' : '#2a1f14', ph = t * 3.2 * walk, sw = (a: number) => Math.sin(ph + a) * 24 * Math.min(1, walk), tail = Math.sin(t * 1.6) * 20;
  const leg = (hx: number, a: number, back?: boolean) => <path d={`M ${hx} -120 L ${hx + sw(a)} -58 L ${hx + sw(a) * 1.4 + (back ? -6 : 8)} 0`} stroke={col} strokeWidth={38} strokeLinecap="round" strokeLinejoin="round" fill="none" />;
  return (<g transform={`translate(${x} ${y}) scale(${dir * s} ${s})`} opacity={putih ? 0.88 : 1}>
    {putih && <ellipse cx={0} cy={-140} rx={300} ry={160} fill="#cfe0ff" opacity={0.2} />}
    {leg(-110, 0, true)}{leg(-80, Math.PI)}{leg(100, Math.PI)}{leg(130, 0)}
    <path d="M -190 -150 C -190 -230 -90 -252 0 -242 C 80 -238 130 -250 170 -238 C 200 -264 250 -266 282 -242 C 326 -222 334 -178 302 -158 C 282 -140 240 -140 220 -148 C 190 -120 120 -112 60 -112 C -40 -100 -140 -104 -190 -150 Z" fill={col} />
    <path d={`M -165 -150 Q -230 -170 -240 ${-110 + tail} Q -246 ${-70 + tail} -226 ${-60 + tail}`} stroke={col} strokeWidth={30} strokeLinecap="round" fill="none" />
    <polygon points="206,-250 214,-292 242,-258" fill={col} /><polygon points="250,-258 272,-292 282,-246" fill={col} />
    {mata && <g><circle cx={268} cy={-206} r={8} fill="#ffd24a" /><circle cx={268} cy={-206} r={24} fill="#ffd24a" opacity={0.3} /></g>}
    {!putih && Array.from({ length: 6 }, (_, i) => <line key={i} x1={-120 + i * 36} y1={-214} x2={-110 + i * 36} y2={-160} stroke="#c98a3c" strokeOpacity={0.55} strokeWidth={9} />)}
  </g>);
};
