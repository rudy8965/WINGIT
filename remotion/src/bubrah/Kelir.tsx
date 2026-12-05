import React from 'react';
import { rnd } from '../taliref/fig';

// Tema "kelir": layar wayang amber bercahaya dari belakang, siluet hitam pekat di depan.
export const KelirDefs: React.FC = () => (
  <svg width={0} height={0} style={{ position: 'absolute' }}><defs>
    <filter id="kelirG" colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%">
      <feColorMatrix type="matrix" values="0.3 0.55 0.15 0 0  0.3 0.55 0.15 0 0  0.3 0.55 0.15 0 0  0 0 0 1 0" />
      <feComponentTransfer>
        <feFuncR type="table" tableValues="0.05 0.38 0.72 0.94 1" />
        <feFuncG type="table" tableValues="0.024 0.2 0.48 0.74 0.9" />
        <feFuncB type="table" tableValues="0.012 0.07 0.18 0.31 0.5" />
      </feComponentTransfer>
    </filter>
    <filter id="kelirBlur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="9" /></filter>
  </defs></svg>
);

// bayangan bambu / daun yang jatuh di layar, buram dan bergoyang pelan
export const BambuShadow: React.FC<{ t: number; o?: number; seed?: number }> = ({ t, o = 0.3, seed = 0 }) => (
  <g opacity={o} filter="url(#kelirBlur)" style={{ mixBlendMode: 'multiply' }}>
    {Array.from({ length: 9 }, (_, i) => {
      const x = -380 + i * 210 + (rnd(i + seed) - 0.5) * 120, w = 34 + rnd(i + 3 + seed) * 34, sw = Math.sin(t * 0.35 + i * 1.7) * 7;
      return (<g key={i} transform={`translate(${x} 0) rotate(${sw * 0.12} 0 1300)`}>
        <rect x={0} y={-60} width={w} height={1500} fill="#0a0603" />
        {Array.from({ length: 7 }, (_, j) => <rect key={j} x={-4} y={120 + j * 190 + rnd(i * 9 + j) * 40} width={w + 8} height={10} fill="#000" />)}
        {Array.from({ length: 5 }, (_, j) => { const y = 60 + j * 150 + rnd(i + j * 3) * 50, d = j % 2 ? -1 : 1; return <path key={j} d={`M${w / 2} ${y} q${d * 90} ${-30 + Math.sin(t * 0.6 + i + j) * 10} ${d * 190} ${40}  q${-d * 90} ${-6} ${-d * 190} ${-34} Z`} fill="#0a0603" />; })}
      </g>);
    })}
  </g>
);

// kisi anyaman dinding (gedhek) tipis
export const Gedhek: React.FC<{ o?: number }> = ({ o = 0.1 }) => (
  <g opacity={o} stroke="#000" strokeWidth={3}>{Array.from({ length: 18 }, (_, i) => <line key={'v' + i} x1={-420 + i * 110} y1={0} x2={-420 + i * 110} y2={1300} />)}{Array.from({ length: 12 }, (_, i) => <line key={'h' + i} x1={-420} y1={i * 110} x2={1500} y2={i * 110} />)}</g>
);
