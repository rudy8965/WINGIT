import React from 'react';
import { INK } from '../kit';

export const GY = 1180; // garis tanah (62% tinggi 1920)
export const W = 1080, H = 1920;

export const Sky: React.FC<{ top: string; mid: string; glow?: string; gx?: number; gy?: number }> = ({ top, mid, glow = '#f7d9a0', gx = 540, gy = 900 }) => (
  <>
    <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={mid} /></linearGradient>
      <radialGradient id="gw" cx={gx / W} cy={gy / H} r="0.6"><stop offset="0" stopColor={glow} stopOpacity=".85" /><stop offset="1" stopColor={glow} stopOpacity="0" /></radialGradient></defs>
    <rect width={W} height={H} fill="url(#sk)" /><rect width={W} height={H} fill="url(#gw)" />
  </>
);
export const Ground: React.FC<{ c0?: string; c1?: string }> = ({ c0 = '#2b1d11', c1 = '#0a0604' }) => (
  <><defs><linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c0} /><stop offset="1" stopColor={c1} /></linearGradient></defs>
    <rect y={GY} width={W} height={H - GY} fill="url(#gd)" /></>
);
export const Vignette: React.FC = () => (
  <><defs><radialGradient id="vg" cx=".5" cy=".42" r=".8"><stop offset=".55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".55" /></radialGradient></defs><rect width={W} height={H} fill="url(#vg)" /></>
);

// Dinding papan penuh garis arang (kelompok lima), deterministik.
export const Tally: React.FC<{ x?: number; y?: number; cols?: number; rows?: number; seed?: number; op?: number; size?: number }> = ({ x = 0, y = 90, cols = 17, rows = 14, seed = 7, op = 0.62, size = 1 }) => {
  let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; const out: React.ReactElement[] = [];
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const px = x + i * 64 * size + r() * 8, py = y + j * 62 * size + r() * 6, n = 1 + Math.floor(r() * 5);
    for (let k = 0; k < Math.min(n, 4); k++) out.push(<line key={`${i}-${j}-${k}`} x1={px + k * 9 * size} y1={py} x2={px + k * 9 * size + r() * 2} y2={py + 38 * size} stroke="#2a1a0c" strokeWidth={2.6 * size} opacity={op} />);
    if (n >= 5) out.push(<line key={`${i}-${j}-c`} x1={px - 4} y1={py + 32 * size} x2={px + 38 * size} y2={py + 4 * size} stroke="#2a1a0c" strokeWidth={2.6 * size} opacity={op} />); }
  return <g>{out}</g>;
};
export const Planks: React.FC<{ y0?: number; y1?: number; op?: number }> = ({ y0 = 0, y1 = GY, op = 0.12 }) => (
  <g>{Array.from({ length: 15 }, (_, i) => <rect key={i} x={i * 76 - 8} y={y0} width={3} height={y1 - y0} fill="#000" opacity={op} />)}</g>
);

// Ambang pintu menyala: kusen gelap, bukaan terang. (x,w = bukaan; top = y atas kusen)
export const Doorway: React.FC<{ x: number; w: number; top: number; lit?: string }> = ({ x, w, top, lit = '#eccf98' }) => (
  <g>
    <rect x={x} y={top} width={w} height={GY - top} fill={lit} opacity={0.95} />
    {Array.from({ length: Math.floor(w / 70) }, (_, i) => <rect key={i} x={x + 70 * (i + 1)} y={top} width={3} height={GY - top} fill="#7a5a30" opacity={0.35} />)}
    <rect x={x - 34} y={top - 30} width={34} height={GY - top + 30} fill={INK} /><rect x={x + w} y={top - 30} width={34} height={GY - top + 30} fill={INK} />
    <rect x={x - 70} y={top - 56} width={w + 140} height={30} fill={INK} />
  </g>
);

export const Noken: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-70 -90 Q-70 0 -40 40 Q0 60 40 40 Q70 0 70 -90 Z" fill={INK} />
    {Array.from({ length: 6 }, (_, i) => <line key={i} x1={-60 + i * 24} y1={-70} x2={-40 + i * 22} y2={44} stroke="#8a6a3a" strokeWidth={2} opacity={0.5} />)}
    {Array.from({ length: 5 }, (_, i) => <line key={'h' + i} x1={-64} y1={-60 + i * 22} x2={64} y2={-60 + i * 22} stroke="#8a6a3a" strokeWidth={2} opacity={0.45} />)}
    <path d="M-60 -92 Q0 -240 60 -92" fill="none" stroke={INK} strokeWidth={14} />
  </g>
);

// Tiang tambatan bercelah dengan selendang putih terikat; wave = ayunan kain.
export const Pole: React.FC<{ x: number; base?: number; h?: number; w?: number; scarf?: boolean; f?: number; flutter?: number; ties?: number }> = ({ x, base = GY, h = 420, w = 56, scarf = true, f = 0, flutter = 1, ties = 2 }) => {
  const top = base - h, wv = Math.sin(f / 9) * 10 * flutter, wv2 = Math.sin(f / 7 + 1) * 8 * flutter;
  return (
    <g>
      <path d={`M${x - w / 2} ${base} L${x - w / 2 + 2} ${top + 20} L${x - w * 0.15} ${top - 8} L${x} ${top + 14} L${x + w * 0.2} ${top - 12} L${x + w / 2 - 2} ${top + 20} L${x + w / 2} ${base} Z`} fill={INK} />
      {Array.from({ length: ties }, (_, i) => <rect key={i} x={x - w / 2 - 2} y={top + 80 + i * 22} width={w + 4} height={9} fill="#6b5a40" opacity={0.7} />)}
      {scarf && <path d={`M${x + w / 2} ${top + 84} Q${x + w + 70} ${top + 60 + wv} ${x + w + 160} ${top + 92 + wv2} L${x + w + 150} ${top + 138 + wv2} Q${x + w + 70} ${top + 108 + wv} ${x + w / 2} ${top + 128} Z`} fill="#f1e8d4" />}
    </g>
  );
};

export const Sea: React.FC<{ y: number; c0?: string; c1?: string; f?: number }> = ({ y, c0 = '#8a6c46', c1 = '#4a331c', f = 0 }) => (
  <><defs><linearGradient id="se" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c0} /><stop offset="1" stopColor={c1} /></linearGradient></defs>
    <rect y={y} width={W} height={GY - y} fill="url(#se)" />
    {Array.from({ length: 5 }, (_, i) => <rect key={i} x={((i * 260 + f * (1 + i * 0.2)) % 1300) - 150} y={y + 18 + i * 22} width={120 + i * 14} height={3} fill="#f0d9a8" opacity={0.18} />)}</>
);

export const Boat: React.FC<{ x: number; y?: number; s?: number; flip?: boolean }> = ({ x, y = GY, s = 1, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
    <path d="M-330 -70 Q-120 20 280 -10 Q330 -30 360 -120 Q250 -30 -60 -60 Q-200 -70 -330 -110 Z" fill={INK} />
    <path d="M-330 -110 Q-330 -150 -300 -170" stroke={INK} strokeWidth={10} fill="none" />
    <path d="M-120 -50 Q0 -20 120 -50" stroke="#7a5a30" strokeWidth={4} fill="none" opacity={0.5} />
  </g>
);

export const StiltHouse: React.FC<{ x: number; y?: number; s?: number }> = ({ x, y = GY, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-130, -60, 60, 130].map((px) => <rect key={px} x={px - 8} y={-120} width={16} height={120} fill={INK} />)}
    <rect x={-170} y={-136} width={340} height={20} fill={INK} />
    <rect x={-150} y={-290} width={300} height={156} fill={INK} />
    <path d="M-190 -286 L0 -420 L190 -286 Z" fill={INK} />
    <rect x={60} y={-250} width={56} height={70} fill="#e5c58a" opacity={0.9} />
    <path d="M170 -136 L260 -60 L260 0" stroke={INK} strokeWidth={10} fill="none" />
  </g>
);
