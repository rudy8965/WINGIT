import React from 'react';
import { staticFile } from 'remotion';
import { rnd } from '../taliref/fig';
// Desa Magrib: kanvas 16:9 (1920x1080). Semua dasar visual video ini dibuat baru, terpisah dari kelir/art.tsx (9:16).
export const W = 1920, H = 1080, SC = 1080;
export const R = (a: number, b = 0) => rnd(a * 13 + b * 7 + 1);
export const DDefs: React.FC = () => (<defs>
  <filter id="db2"><feGaussianBlur stdDeviation="2.5" /></filter><filter id="db7"><feGaussianBlur stdDeviation="7" /></filter><filter id="db16"><feGaussianBlur stdDeviation="16" /></filter><filter id="db40"><feGaussianBlur stdDeviation="40" /></filter>
  <pattern id="dgr" width="256" height="256" patternUnits="userSpaceOnUse"><image href={staticFile('kgrain.png')} width="256" height="256" /></pattern>
  <radialGradient id="dvig" cx="50%" cy="46%" r="78%"><stop offset="0.5" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#020308" stopOpacity="0.8" /></radialGradient>
  <linearGradient id="dfade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#020308" stopOpacity="0" /><stop offset="1" stopColor="#020308" stopOpacity="0.9" /></linearGradient>
  <radialGradient id="dglow" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#fff0b8" stopOpacity="0.95" /><stop offset="0.3" stopColor="#ffc060" stopOpacity="0.5" /><stop offset="1" stopColor="#ffc060" stopOpacity="0" /></radialGradient>
  <radialGradient id="dcold" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#cfe0ff" stopOpacity="0.8" /><stop offset="0.4" stopColor="#7a9ad8" stopOpacity="0.3" /><stop offset="1" stopColor="#7a9ad8" stopOpacity="0" /></radialGradient>
  <linearGradient id="dgrnd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c1018" /><stop offset="1" stopColor="#020306" /></linearGradient>
</defs>);
export const DFinish: React.FC = () => (<g>
  <rect width={W} height={H} fill="url(#dgr)" opacity={0.85} /><rect width={W} height={H} fill="url(#dvig)" />
  <rect y={H - 260} width={W} height={260} fill="url(#dfade)" />
</g>);
export const Motes: React.FC<{ t: number; n?: number; y0?: number; y1?: number; col?: string }> = ({ t, n = 24, y0 = 150, y1 = 900, col = '#dfe8ff' }) => (<g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={(R(i, 5) * W + t * (4 + R(i, 1) * 6)) % W} cy={y0 + R(i, 8) * (y1 - y0) + Math.sin(t * 0.6 + i) * 14} r={1.4 + R(i, 2) * 2.2} fill={col} opacity={0.2 + 0.3 * Math.abs(Math.sin(t * 0.8 + i))} />)}</g>);
// kabut bergulir berlapis
export const Kabut: React.FC<{ t: number; k?: number; y?: number }> = ({ t, k = 1, y = 700 }) => {
  const d1 = (t * 18) % 3840, d2 = (t * 8) % 3840;
  return (<g style={{ mixBlendMode: 'screen' }}>
    <g opacity={0.22 * k}><image href={staticFile('kkabut.png')} x={-d2} y={y - 80} width={3840} height={520} /><image href={staticFile('kkabut.png')} x={-d2 + 3840} y={y - 80} width={3840} height={520} /></g>
    <g opacity={0.32 * k}><image href={staticFile('kkabut.png')} x={-d1} y={y + 120} width={3840} height={520} /><image href={staticFile('kkabut.png')} x={-d1 + 3840} y={y + 120} width={3840} height={520} /></g>
  </g>);
};
export const LayerCtx = React.createContext<{ z: number; ox: number; oy: number; px: number; py: number; sm: number } | null>(null);
const LFO: Record<string, [number, number]> = { far: [0.15, 0.1], back: [0.8, 1.0], near: [1.5, 1.35] };
export const L: React.FC<{ k: 'far' | 'back' | 'near'; children?: React.ReactNode }> = ({ k, children }) => {
  const c = React.useContext(LayerCtx); if (!c) return <g>{children}</g>;
  const [zf, pf] = LFO[k], sl = 1 + (c.z - 1) * zf, r = sl / c.sm, tx = ((pf - 1) * c.px) / c.sm, ty = ((pf - 1) * c.py) / c.sm;
  return <g filter={k === 'far' ? 'url(#db2)' : undefined} transform={`translate(${c.ox + tx} ${c.oy + ty}) scale(${r}) translate(${-c.ox} ${-c.oy})`}>{children}</g>;
};
