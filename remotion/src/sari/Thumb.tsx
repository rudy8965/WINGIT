import React from 'react';
import { AbsoluteFill, staticFile } from 'remotion';
import { Fig } from '../taliref/fig';
import { HairMass, Halo, FL } from '../sisir/parts';
import { Ruin, PAL } from './engine';

export const ThumbSari: React.FC = () => {
  const P = PAL.night, t = 2.4;
  return (<AbsoluteFill style={{ background: '#02030a' }}>
    <style>{`@font-face{font-family:'Crimson';src:url(${staticFile('fonts/CrimsonText-Regular.ttf')});}`}</style>
    <svg width={1280} height={720} viewBox="-120 360 1280 720">
      <Ruin P={P} t={t} k="th" glow={1} />
      <rect x={-420} y={FL - 300} width={1920} height={400} fill="#cfe0ff" opacity={0.07} />
      <Halo k="thw" x={550} y={1010} r={260} col="#ffc870" o={0.85} />
      <g transform="translate(548 1000)"><Fig x={0} y={0} s={0.3} dir={1} t={t} col="#e6e0d0" skirt="long" /><HairMass x={2} y={-96} len={110} t={t} n={14} spread={20} col="#0a0706" w={3} sway={4} seed={3} op={1} /><ellipse cx={4} cy={-92} rx={8} ry={10} fill="#0a0706" /></g>
      <g transform={`translate(880 ${FL + 20})`}><Fig x={0} y={0} s={1.05} dir={-1} t={t} col="#d8d2c2" skirt="long" /><HairMass x={-6} y={-352} len={330} t={t} n={26} spread={64} col="#0a0706" w={5} sway={10} seed={3} op={1} /><ellipse cx={-8} cy={-312} rx={26} ry={34} fill="#0a0706" /></g>
    </svg>
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 45% 55%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.78) 100%)' }} />
    <AbsoluteFill style={{ background: 'linear-gradient(90deg, rgba(2,3,10,0.88) 0%, rgba(2,3,10,0.3) 40%, rgba(2,3,10,0) 62%)' }} />
    <div style={{ position: 'absolute', left: 54, top: 70, fontFamily: 'Crimson', fontSize: 132, lineHeight: 0.95, color: '#f6ead0', letterSpacing: 2, textShadow: '0 0 28px rgba(255,170,60,0.55), 0 6px 18px #000', WebkitTextStroke: '2px #f6ead0' }}>
      RUMAH<br />YANG<br /><span style={{ color: '#ffb347', WebkitTextStroke: '2px #ffb347' }}>MENYIMPAN</span><br />ARWAH</div>
    <div style={{ position: 'absolute', left: 58, bottom: 40, fontFamily: 'Crimson', fontSize: 36, letterSpacing: 8, color: '#c8964f', textShadow: '0 2px 10px #000' }}>KISAH HOROR DESA</div>
  </AbsoluteFill>);
};
