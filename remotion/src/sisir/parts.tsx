import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { W } from '../jono/lib';
import { rnd, clamp, sm, mix, INK } from '../taliref/fig';

export const useT = () => { const f = useCurrentFrame(), { fps } = useVideoConfig(); return f / fps; };
export const FL = 1190;
export type V = [number, number];
export const flick = (t: number, k = 1) => 1 + (Math.sin(t * 13.1) * 0.035 + Math.sin(t * 31.7) * 0.025) * k;
export const Cam: React.FC<{ z?: number; ox?: number; oy?: number; dx?: number; dy?: number; r?: number; children: React.ReactNode }> = ({ z = 1, ox = 540, oy = 700, dx = 0, dy = 0, r = 0, children }) => (<g transform={`translate(${ox + dx} ${oy + dy}) rotate(${r}) scale(${z}) translate(${-ox} ${-oy})`}>{children}</g>);

// ── latar ──
export const Sky: React.FC<{ k: string; a: string; b: string; c: string; h?: number }> = ({ k, a, b, c, h = 1400 }) => (<g><defs><linearGradient id={`sk${k}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="0.6" stopColor={b} /><stop offset="1" stopColor={c} /></linearGradient></defs><rect x={-420} width={1920} height={h} fill={`url(#sk${k})`} /></g>);
export const Halo: React.FC<{ k: string; x: number; y: number; r: number; col?: string; o?: number }> = ({ k, x, y, r, col = '#ffd48a', o = 1 }) => (<g><defs><radialGradient id={`hl${k}`}><stop offset="0" stopColor={col} stopOpacity={0.95 * o} /><stop offset="0.35" stopColor={col} stopOpacity={0.38 * o} /><stop offset="1" stopColor={col} stopOpacity="0" /></radialGradient></defs><circle cx={x} cy={y} r={r} fill={`url(#hl${k})`} /></g>);
export const Planks: React.FC<{ x?: number; y?: number; w?: number; h?: number; c1: string; c2: string; seed?: number; pw?: number }> = ({ x = -420, y = 0, w = 1920, h = FL, c1, c2, seed = 1, pw = 96 }) => (<g>
  {Array.from({ length: Math.ceil(w / pw) }, (_, i) => { const r = rnd(i + seed * 9), px = x + i * pw; return (<g key={i}><rect x={px} y={y} width={pw} height={h} fill={r > 0.5 ? c1 : c2} /><rect x={px} y={y} width={pw} height={h} fill="#000" opacity={0.05 + r * 0.1} />
    {[0, 1, 2, 3].map(j => { const gx = px + 12 + rnd(i * 7 + j + seed) * (pw - 24); return <path key={j} d={`M${gx} ${y} Q${gx + 6 * (rnd(i + j) - 0.5) * 4} ${y + h * 0.5} ${gx - 3} ${y + h}`} stroke="#000" strokeWidth={1.4} opacity={0.16} fill="none" />; })}
    <ellipse cx={px + 30 + r * 30} cy={y + 160 + rnd(i + 3) * (h - 320)} rx={6} ry={12} fill="none" stroke="#000" strokeOpacity={0.2} strokeWidth={2} />
    <rect x={px} y={y} width={3} height={h} fill="#000" opacity={0.5} /><rect x={px + 3} y={y} width={2} height={h} fill="#fff" opacity={0.05} /></g>); })}</g>);
export const Floor: React.FC<{ y?: number; c1?: string; c2?: string; k: string }> = ({ y = FL, c1 = '#3a2410', c2 = '#0a0603', k }) => (<g><defs><linearGradient id={`fl${k}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c1} /><stop offset="1" stopColor={c2} /></linearGradient></defs>
  <rect x={-420} y={y} width={1920} height={1400 - y + 40} fill={`url(#fl${k})`} />{Array.from({ length: 7 }, (_, i) => <rect x={-420} key={i} y={y + 8 + i * i * 5.5 + i * 10} width={1920} height={2 + i * 0.4} fill="#000" opacity={0.45} />)}
  <rect x={-420} y={y} width={1920} height={6} fill="#000" opacity={0.55} /></g>);
export const Shadow: React.FC<{ x: number; y: number; rx: number; o?: number }> = ({ x, y, rx, o = 0.45 }) => <ellipse cx={x} cy={y} rx={rx} ry={rx * 0.1} fill="#000" opacity={o} />;
export const Stars: React.FC<{ t: number; n?: number }> = ({ t, n = 40 }) => (<g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={rnd(i + 1) * 1920 - 420} cy={rnd(i + 50) * 700} r={1 + rnd(i + 9) * 1.8} fill="#dfe8ff" opacity={0.25 + 0.35 * Math.abs(Math.sin(t * 0.8 + i))} />)}</g>);
export const Moon: React.FC<{ k: string; x?: number; y?: number; r?: number; col?: string }> = ({ k, x = 840, y = 300, r = 66, col = '#dce8ff' }) => (<g><Halo k={`m${k}`} x={x} y={y} r={r * 4} col={col} o={0.55} /><circle cx={x} cy={y} r={r} fill={col} opacity={0.95} /><circle cx={x - r * 0.3} cy={y - r * 0.15} r={r * 0.22} fill="#b9c8e6" opacity={0.5} /><circle cx={x + r * 0.35} cy={y + r * 0.3} r={r * 0.15} fill="#b9c8e6" opacity={0.45} /></g>);

// ── rambut putih ──
export const Strand: React.FC<{ x: number; y: number; len: number; t: number; seed?: number; col?: string; w?: number; sway?: number; dx?: number; op?: number }> = ({ x, y, len, t, seed = 0, col = '#efe8d8', w = 3, sway = 22, dx = 0, op = 0.9 }) => {
  const n = 16, pts = Array.from({ length: n + 1 }, (_, i) => { const u = i / n; return [x + dx * u + Math.sin(u * 5 + t * 1.2 + seed) * sway * u + Math.sin(u * 12 - t * 2 + seed * 3) * sway * 0.25 * u, y + u * len] as V; });
  return <path d={'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L')} stroke={col} strokeWidth={w} strokeLinecap="round" fill="none" opacity={op} />;
};
export const HairMass: React.FC<{ x: number; y: number; len: number; t: number; n?: number; spread?: number; col?: string; w?: number; sway?: number; seed?: number; op?: number }> = ({ x, y, len, t, n = 14, spread = 80, col, w = 3, sway = 22, seed = 0, op }) => (<g>{Array.from({ length: n }, (_, i) => { const r = rnd(i + seed * 13); return <Strand key={i} x={x + (r - 0.5) * spread} y={y} len={len * (0.7 + rnd(i + 5 + seed) * 0.4)} t={t} seed={i * 1.7 + seed} col={col} w={w * (0.7 + rnd(i + 2) * 0.7)} sway={sway * (0.6 + rnd(i + 8))} dx={(r - 0.5) * 40} op={op} />; })}</g>);
export const Comb: React.FC<{ x: number; y: number; s?: number; r?: number; col?: string }> = ({ x, y, s = 1, r = 0, col = '#0b0605' }) => (<g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-6} y={-4} width={84} height={20} rx={6} fill={col} stroke="#6a4a30" strokeWidth={1.2} />{Array.from({ length: 13 }, (_, i) => <rect key={i} x={-3 + i * 6} y={14} width={3} height={22} fill={col} />)}<rect x={-4} y={-3} width={80} height={3} fill="#fff" opacity={0.2} /></g>);

// ── perabot ──
export const Door: React.FC<{ k: string; x: number; y: number; w: number; h: number; open?: number; glow?: number; col?: string; back?: string }> = ({ k, x, y, w, h, open = 0, glow = 1, col = '#4a2b14', back = '#ffd9a0' }) => {
  const cw = w * (1 - open * 0.88), sk = open * 46;
  return (<g><rect x={x - 16} y={y - 16} width={w + 32} height={h + 16} fill="#1a0e07" />
    <rect x={x} y={y} width={w} height={h} fill={open > 0.01 ? back : '#0a0604'} opacity={open > 0.01 ? glow : 1} />
    {open > 0.01 && <Halo k={`d${k}`} x={x + w / 2} y={y + h * 0.5} r={w * 1.4} col={back} o={0.35 * glow} />}
    <path d={`M${x} ${y} L${x + cw} ${y + sk} L${x + cw} ${y + h - sk * 0.3} L${x} ${y + h} Z`} fill={col} />
    {[0.22, 0.44, 0.66, 0.88].map(u => <path key={u} d={`M${x} ${y + h * u} L${x + cw} ${y + sk * (1 - u * 0.5) + (h - sk * 0.3 - sk) * u}`} stroke="#000" strokeWidth={3} opacity={0.4} />)}
    <rect x={x + cw - 22} y={y + h * 0.5} width={10} height={44} rx={5} fill="#c9a060" opacity={0.7} /></g>);
};
export const Clock: React.FC<{ x: number; y: number; r?: number; min: number; hr?: number; col?: string }> = ({ x, y, r = 54, min, hr = 0, col = '#ead9b0' }) => (<g><circle cx={x} cy={y} r={r + 10} fill="#150a05" /><circle cx={x} cy={y} r={r} fill={col} opacity={0.92} />
  {Array.from({ length: 12 }, (_, i) => <rect key={i} x={x - 1.5} y={y - r + 5} width={3} height={i % 3 === 0 ? 11 : 6} fill="#3a2410" transform={`rotate(${i * 30} ${x} ${y})`} />)}
  <rect x={x - 3} y={y - r * 0.55} width={6} height={r * 0.55} rx={3} fill="#150a05" transform={`rotate(${hr * 30} ${x} ${y})`} /><rect x={x - 2} y={y - r * 0.82} width={4} height={r * 0.82} rx={2} fill="#150a05" transform={`rotate(${min * 6} ${x} ${y})`} /><circle cx={x} cy={y} r={5} fill="#150a05" /></g>);
export const Bulb: React.FC<{ k: string; x: number; y: number; t: number; fk?: number; on?: number; r?: number; col?: string }> = ({ k, x, y, t, fk = 1, on = 1, r = 520, col = '#ffd48a' }) => (<g><line x1={x} y1={0} x2={x} y2={y} stroke="#000" strokeWidth={4} />
  <Halo k={`b${k}`} x={x} y={y + 20} r={r * flick(t, fk)} col={col} o={on} /><path d={`M${x - 14} ${y - 8} h28 v20 q0 22 -14 26 q-14 -4 -14 -26 Z`} fill="#fff1c9" opacity={0.4 + 0.6 * on} /></g>);
export const Burst: React.FC<{ x: number; y: number; k: number; col?: string; r?: number }> = ({ x, y, k, col = '#fff2cf', r = 900 }) => k <= 0 ? null : (<g opacity={clamp(1 - k, 0, 1)}><circle cx={x} cy={y} r={r * k} fill={col} opacity={0.5} /><rect x={-420} width={1920} height={1400} fill={col} opacity={0.6 * (1 - k)} /></g>);
// gelombang suara berupa busur
export const Arcs: React.FC<{ x: number; y: number; t: number; dir?: number; col?: string; n?: number; spd?: number; amp?: number; o?: number }> = ({ x, y, t, dir = 1, col = '#f6dfaa', n = 4, spd = 0.7, amp = 1, o = 0.55 }) => (<g fill="none" stroke={col} strokeLinecap="round">{Array.from({ length: n }, (_, i) => { const k = (t * spd + i / n) % 1, rr = 30 + k * 260 * amp; return <path key={i} d={`M${x + dir * rr * Math.cos(0.9)} ${y - rr * Math.sin(0.9)} A${rr} ${rr} 0 0 ${dir > 0 ? 1 : 0} ${x + dir * rr * Math.cos(0.9)} ${y + rr * Math.sin(0.9)}`} strokeWidth={4 - k * 3} opacity={o * (1 - k)} />; })}</g>);
export const headPos = (x: number, y: number, s: number, dir: number, pose: 'stand' | 'sit' | 'kneel' = 'stand'): V => [x + 4 * s * dir, y + (-312 + (pose === 'kneel' ? 100 : pose === 'sit' ? 92 : 0)) * s];
export const Bed: React.FC<{ x: number; y: number; k: string }> = ({ x, y, k }) => (<g><rect x={x} y={y - 120} width={560} height={30} fill="#2a170a" /><rect x={x - 14} y={y - 250} width={26} height={250} fill="#1a0e07" /><rect x={x + 548} y={y - 190} width={26} height={190} fill="#1a0e07" />
  <rect x={x} y={y - 100} width={560} height={14} fill="#120a05" /><rect x={x + 20} y={y - 90} width={14} height={90} fill="#120a05" /><rect x={x + 520} y={y - 90} width={14} height={90} fill="#120a05" />
  <path d={`M${x + 20} ${y - 124} q0 -40 40 -40 h470 v40 Z`} fill="#6b4a2c" opacity={0.85} /><ellipse cx={x + 76} cy={y - 150} rx={62} ry={24} fill="#8a6a46" /></g>);
export const Window: React.FC<{ k: string; x: number; y: number; w: number; h: number; col?: string; moon?: boolean; t?: number }> = ({ k, x, y, w, h, col = '#1b2c4e', moon = true, t = 0 }) => (<g><rect x={x - 12} y={y - 12} width={w + 24} height={h + 24} fill="#150a05" /><rect x={x} y={y} width={w} height={h} fill={col} />
  {moon && <g><circle cx={x + w * 0.7} cy={y + h * 0.3} r={w * 0.14} fill="#dce8ff" /><Halo k={`w${k}`} x={x + w * 0.7} y={y + h * 0.3} r={w * 0.6} col="#cfe0ff" o={0.5} /></g>}
  <rect x={x + w / 2 - 4} y={y} width={8} height={h} fill="#150a05" /><rect x={x} y={y + h / 2 - 4} width={w} height={8} fill="#150a05" /></g>);
