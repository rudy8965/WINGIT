import React from 'react';
import { AbsoluteFill, staticFile } from 'remotion';
import { Fig } from '../taliref/fig';
import { HairMass, Halo, FL } from '../sisir/parts';
import { Ruin, PAL } from './engine';

export const ThumbSari: React.FC = () => {
  const P = PAL.night, t = 2.4;
  return (<AbsoluteFill style={{ background: '#02030a' }}>
    <style>{`@font-face{font-family:'Crimson';src:url(${staticFile('fonts/CrimsonText-Regular.ttf')});}`}</style>
    <svg width={1280} height={720} viewBox="-560 420 1506 847">
      <Ruin P={P} t={t} k="th" glow={1} />
      <rect x={-600} y={FL - 330} width={2200} height={420} fill="#cfe0ff" opacity={0.09} />
      <Halo k="thw" x={548} y={1010} r={330} col="#ffb84a" o={1} />
    </svg>
    <svg width={1280} height={720} style={{ position: 'absolute' }}>
      <defs><linearGradient id="dr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2eee2" /><stop offset="0.7" stopColor="#c9c3b2" stopOpacity="0.92" /><stop offset="1" stopColor="#9a968a" stopOpacity="0.15" /></linearGradient>
        <radialGradient id="gl"><stop offset="0" stopColor="#bcd0ff" stopOpacity="0.5" /><stop offset="1" stopColor="#bcd0ff" stopOpacity="0" /></radialGradient></defs>
      <g transform="translate(1118 716) scale(0.93)">
        <circle cx={0} cy={-340} r={420} fill="url(#gl)" />
        <path d="M-100 -560 Q-190 -300 -150 -40 L150 -40 Q190 -300 100 -560 Z" fill="#040306" />
        <path d="M-72 -452 Q-130 -300 -178 -18 L-146 -2 L-116 -28 L-84 -2 L-52 -30 L-20 -4 L10 -28 L42 -2 L74 -30 L106 -4 L136 -26 L176 -18 Q132 -300 72 -452 Z" fill="url(#dr)" />
        <path d="M-60 -440 Q-110 -380 -122 -250 M60 -440 Q110 -380 122 -250" stroke="#8a8678" strokeWidth={3} fill="none" opacity={0.5} />
        {[-1, 1].map(sd => <g key={sd}><path d={`M${sd * 66} -440 Q${sd * 120} -330 ${sd * 126} -170`} stroke="#e4dfd0" strokeWidth={24} strokeLinecap="round" fill="none" />
          {[0, 1, 2, 3, 4].map(i => <path key={i} d={`M${sd * (126 + (i - 2) * 7)} -170 q${sd * (i - 2) * 4} 40 ${sd * (i - 2) * 6} ${70 + (i % 2) * 14}`} stroke="#e4dfd0" strokeWidth={5} strokeLinecap="round" fill="none" />)}</g>)}
        <ellipse cx={0} cy={-520} rx={66} ry={82} fill="#d9d3c3" />
        <ellipse cx={0} cy={-520} rx={66} ry={82} fill="#000" opacity={0.18} />
        <ellipse cx={6} cy={-514} rx={14} ry={8} fill="#f7f4ea" /><circle cx={7} cy={-514} r={4.5} fill="#0a0608" />
        <path d="M-6 -612 Q-96 -560 -84 -420 Q-70 -330 -44 -300 L-24 -330 Q-34 -430 -12 -612 Z" fill="#040306" />
        <path d="M14 -612 Q100 -560 88 -420 Q74 -330 48 -300 L28 -330 Q40 -430 20 -612 Z" fill="#040306" />
        <path d="M-84 -520 Q-92 -640 0 -650 Q92 -640 84 -520 Q60 -560 20 -590 L-20 -590 Q-60 -560 -84 -520 Z" fill="#040306" />
        {Array.from({ length: 22 }, (_, i) => { const sd = i % 2 ? 1 : -1, r = (i * 37 % 17) / 17; return <path key={i} d={`M${sd * (20 + r * 40)} -590 Q${sd * (90 + r * 70)} -400 ${sd * (70 + r * 90)} ${-120 + r * 60}`} stroke="#040306" strokeWidth={5 + r * 4} fill="none" strokeLinecap="round" />; })}
      </g>
    </svg>
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 66% 58%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.82) 100%)' }} />
    <AbsoluteFill style={{ background: 'linear-gradient(90deg, rgba(2,3,10,0.92) 0%, rgba(2,3,10,0.55) 34%, rgba(2,3,10,0) 56%)' }} />
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 70% 80%, rgba(150,20,10,0.18), rgba(0,0,0,0) 55%)' }} />
    <div style={{ position: 'absolute', left: 48, top: 70, fontFamily: 'Crimson', fontSize: 118, lineHeight: 0.95, color: '#f6ead0', letterSpacing: 2, textShadow: '0 0 28px rgba(255,170,60,0.55), 0 6px 18px #000', WebkitTextStroke: '2px #f6ead0' }}>
      RUMAH<br />YANG<br /><span style={{ color: '#ffb347', WebkitTextStroke: '2px #ffb347' }}>MENYIMPAN</span><br />ARWAH</div>
    <div style={{ position: 'absolute', left: 58, bottom: 40, fontFamily: 'Crimson', fontSize: 36, letterSpacing: 8, color: '#c8964f', textShadow: '0 2px 10px #000' }}>KISAH HOROR DESA</div>
  </AbsoluteFill>);
};
