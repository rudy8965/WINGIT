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
      <g transform="translate(548 1000)"><Fig x={0} y={0} s={0.44} dir={1} t={t} col="#f0ead8" skirt="long" /><HairMass x={3} y={-141} len={150} t={t} n={16} spread={26} col="#0a0706" w={3.5} sway={5} seed={3} op={1} /><ellipse cx={6} cy={-135} rx={11} ry={14} fill="#0a0706" /></g>
      <g transform={`translate(790 ${FL + 20})`}><Halo k="thg" x={0} y={-200} r={300} col="#cfe0ff" o={0.35} /><Fig x={0} y={0} s={1.0} dir={-1} t={t} col="#dcd6c6" skirt="long" /><HairMass x={-6} y={-338} len={320} t={t} n={28} spread={62} col="#0a0706" w={5} sway={10} seed={3} op={1} /><ellipse cx={-8} cy={-300} rx={25} ry={33} fill="#0a0706" /></g>
    </svg>
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 66% 58%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.82) 100%)' }} />
    <AbsoluteFill style={{ background: 'linear-gradient(90deg, rgba(2,3,10,0.92) 0%, rgba(2,3,10,0.55) 34%, rgba(2,3,10,0) 56%)' }} />
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 70% 80%, rgba(150,20,10,0.18), rgba(0,0,0,0) 55%)' }} />
    <div style={{ position: 'absolute', left: 48, top: 70, fontFamily: 'Crimson', fontSize: 118, lineHeight: 0.95, color: '#f6ead0', letterSpacing: 2, textShadow: '0 0 28px rgba(255,170,60,0.55), 0 6px 18px #000', WebkitTextStroke: '2px #f6ead0' }}>
      RUMAH<br />YANG<br /><span style={{ color: '#ffb347', WebkitTextStroke: '2px #ffb347' }}>MENYIMPAN</span><br />ARWAH</div>
    <div style={{ position: 'absolute', left: 58, bottom: 40, fontFamily: 'Crimson', fontSize: 36, letterSpacing: 8, color: '#c8964f', textShadow: '0 2px 10px #000' }}>KISAH HOROR DESA</div>
  </AbsoluteFill>);
};
