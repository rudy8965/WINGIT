import React from 'react';
import { R } from './art';

const K = '#120a06';
type A = { x: number; y: number; s?: number; col?: string };
const G: React.FC<A & { children: React.ReactNode }> = ({ x, y, s = 1, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>;

// perancah bambu bertingkat dengan papan dan tali silang
export const Perancah: React.FC<A & { tingkat?: number; lebar?: number }> = ({ x, y, s = 1, col = K, tingkat = 3, lebar = 520 }) => (
  <G x={x} y={y} s={s}>{Array.from({ length: Math.floor(lebar / 130) + 1 }, (_, i) => <rect key={i} x={i * 130 - 7} y={-tingkat * 230 - 40} width={14} height={tingkat * 230 + 40} fill={col} />)}
    {Array.from({ length: tingkat + 1 }, (_, j) => <g key={j}><rect x={-20} y={-j * 230 - 8} width={lebar + 40} height={12} fill={col} />{j < tingkat && <rect x={-4} y={-j * 230 - 22} width={lebar + 8} height={14} fill={col} opacity={0.9} />}</g>)}
    {Array.from({ length: tingkat }, (_, j) => <g key={j} stroke={col} strokeWidth={7}><line x1={0} y1={-j * 230} x2={lebar / 2} y2={-(j + 1) * 230} /><line x1={lebar} y1={-j * 230} x2={lebar / 2} y2={-(j + 1) * 230} /></g>)}
    <rect x={20} y={-tingkat * 230 - 30} width={lebar * 0.45} height={44} fill={col} opacity={0.9} />
  </G>
);

// rak dinding penuh toples, botol, dan kaleng
export const RakToples: React.FC<A & { baris?: number; lebar?: number; seed?: number }> = ({ x, y, s = 1, col = K, baris = 4, lebar = 900, seed = 3 }) => (
  <G x={x} y={y} s={s}><rect x={-10} y={-baris * 170 - 10} width={14} height={baris * 170 + 10} fill={col} /><rect x={lebar - 4} y={-baris * 170 - 10} width={14} height={baris * 170 + 10} fill={col} />
    {Array.from({ length: baris }, (_, j) => <g key={j} transform={`translate(0 ${-j * 170})`}><rect x={-10} y={-8} width={lebar + 20} height={14} fill={col} />
      {Array.from({ length: Math.floor(lebar / 62) }, (_, i) => { const r = R(seed + j, i), w = 34 + r * 26, h = 50 + R(seed + j, i + 9) * 80, px = i * 62 + 8; const t = Math.floor(r * 4);
        return <g key={i}>{t === 0 ? <g><rect x={px} y={-8 - h} width={w} height={h} rx={8} fill={col} /><rect x={px + 6} y={-12 - h} width={w - 12} height={10} fill={col} /></g> : t === 1 ? <g><rect x={px + w * 0.3} y={-8 - h} width={w * 0.4} height={h * 0.35} fill={col} /><rect x={px} y={-8 - h * 0.7} width={w} height={h * 0.7} rx={5} fill={col} /></g> : t === 2 ? <rect x={px} y={-8 - h * 0.6} width={w + 8} height={h * 0.6} fill={col} /> : <g><ellipse cx={px + w / 2} cy={-8 - h * 0.35} rx={w * 0.6} ry={h * 0.35} fill={col} /><rect x={px + w * 0.3} y={-8 - h * 0.85} width={w * 0.4} height={h * 0.2} fill={col} /></g>}</g>; })}</g>)}
  </G>
);

// dinding bata: tiap batu terlihat, ada yang copot
export const TembokBata: React.FC<{ x: number; y: number; w: number; h: number; seed?: number; bolong?: number }> = ({ x, y, w, h, seed = 2, bolong = 0 }) => {
  const bw = 90, bh = 38, rows = Math.ceil(h / bh), cols = Math.ceil(w / bw) + 1;
  return (<g transform={`translate(${x} ${y})`}><clipPath id={`tb${seed}`}><rect width={w} height={h} /></clipPath><g clipPath={`url(#tb${seed})`}><rect width={w} height={h} fill="#2a1a0e" />
    {Array.from({ length: rows }, (_, j) => Array.from({ length: cols }, (_, i) => { const dx = (j % 2) * bw / 2, v = R(seed + j, i); const hole = bolong && j === 3 && i === 3; return hole ? null : <rect key={`${j}-${i}`} x={i * bw - dx + 3} y={j * bh + 3} width={bw - 6} height={bh - 6} fill={`rgb(${70 + v * 40},${40 + v * 22},${22 + v * 10})`} opacity={0.9} />; }))}</g></g>);
};

// lantai perspektif menuju titik hilang
export const LantaiPerspektif: React.FC<{ y: number; h: number; w: number; vx?: number; col?: string; garis?: number }> = ({ y, h, w, vx = w / 2, col = '#3a2412', garis = 14 }) => (
  <g><rect y={y} width={w} height={h} fill={col} />
    {Array.from({ length: garis + 1 }, (_, i) => { const bx = (i / garis) * w * 2.4 - w * 0.7; return <line key={i} x1={vx + (bx - vx) * 0.1} y1={y} x2={bx} y2={y + h} stroke="#000" strokeOpacity={0.35} strokeWidth={3} />; })}
    {Array.from({ length: 9 }, (_, j) => { const f = Math.pow((j + 1) / 9, 1.8); return <line key={j} x1={0} y1={y + f * h} x2={w} y2={y + f * h} stroke="#000" strokeOpacity={0.3} strokeWidth={2 + f * 3} />; })}</g>
);

// meja kecil dengan lilin menyala
export const MejaLilin: React.FC<A & { t?: number; menyala?: boolean }> = ({ x, y, s = 1, col = K, t = 0, menyala = true }) => { const f = 1 + Math.sin(t * 9) * 0.08 + Math.sin(t * 15) * 0.05; return (
  <G x={x} y={y} s={s}><rect x={-170} y={-300} width={340} height={26} fill={col} /><rect x={-150} y={-274} width={22} height={274} fill={col} /><rect x={128} y={-274} width={22} height={274} fill={col} /><rect x={-150} y={-120} width={300} height={12} fill={col} />
    <rect x={-26} y={-376} width={52} height={78} fill={col} /><path d="M 26 -350 q 34 6 26 40 q -4 10 -26 10" fill="none" stroke={col} strokeWidth={9} />
    {menyala && <g transform={`translate(0 -392) scale(${f})`}><circle r={120} fill="url(#kglow)" opacity={0.55} style={{ mixBlendMode: 'screen' }} /><path d="M 0 -52 C 20 -22 18 6 0 10 C -18 6 -20 -22 0 -52 Z" fill="#ffd38a" /><path d="M 0 -26 C 7 -12 6 2 0 4 C -6 2 -7 -12 0 -26 Z" fill="#fff3d0" /></g>}</G>); };

export const Keranjang: React.FC<A> = ({ x, y, s = 1, col = K }) => (
  <G x={x} y={y} s={s}><path d="M -90 -110 L 90 -110 L 70 0 L -70 0 Z" fill={col} /><path d="M -90 -110 C -90 -250 90 -250 90 -110" fill="none" stroke={col} strokeWidth={14} />
    {[-50, -16, 16, 50].map((a) => <line key={a} x1={a} y1={-108} x2={a * 0.8} y2={-4} stroke="#6b4a2a" strokeWidth={4} opacity={0.6} />)}</G>
);

// bayangan tokoh di dinding: salin siluet, lebih besar dan samar
export const BayanganDinding: React.FC<{ x: number; y: number; s?: number; op?: number; children: React.ReactNode }> = ({ x, y, s = 1.5, op = 0.35, children }) => (
  <g opacity={op} filter="url(#kb7)" transform={`translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`}>{children}</g>
);

export const PagarBambu: React.FC<A & { n?: number }> = ({ x, y, s = 1, col = K, n = 9 }) => (
  <G x={x} y={y} s={s}>{Array.from({ length: n }, (_, i) => <rect key={i} x={i * 48} y={-190 - R(4, i) * 40} width={20} height={190 + R(4, i) * 40} fill={col} />)}<rect x={-6} y={-130} width={n * 48 + 8} height={12} fill={col} /><rect x={-6} y={-60} width={n * 48 + 8} height={12} fill={col} /></G>
);

export const Sumur: React.FC<A> = ({ x, y, s = 1, col = K }) => (
  <G x={x} y={y} s={s}><rect x={-120} y={-130} width={240} height={130} fill={col} /><rect x={-130} y={-146} width={260} height={22} fill={col} /><rect x={-110} y={-420} width={16} height={290} fill={col} /><rect x={94} y={-420} width={16} height={290} fill={col} /><path d="M -130 -420 L 0 -480 L 130 -420 Z" fill={col} /><line x1={0} y1={-400} x2={0} y2={-230} stroke={col} strokeWidth={5} /><rect x={-26} y={-240} width={52} height={50} rx={6} fill={col} /></G>
);

export const Gentong: React.FC<A> = ({ x, y, s = 1, col = K }) => (<G x={x} y={y} s={s}><path d="M -60 -190 C -120 -150 -110 -40 -60 0 L 60 0 C 110 -40 120 -150 60 -190 Z" fill={col} /><rect x={-48} y={-210} width={96} height={26} rx={8} fill={col} /></G>);

export const JemuranBambu: React.FC<A & { t?: number }> = ({ x, y, s = 1, col = K, t = 0 }) => (
  <G x={x} y={y} s={s}><rect x={-6} y={-420} width={12} height={420} fill={col} /><rect x={394} y={-420} width={12} height={420} fill={col} /><rect x={-20} y={-420} width={440} height={10} fill={col} />
    {[60, 170, 290].map((p, i) => <path key={i} d={`M ${p} -410 L ${p + 80} -410 L ${p + 70 + Math.sin(t * 1.4 + i) * 8} ${-230 - i * 20} L ${p + 6} ${-240 - i * 10} Z`} fill={col} opacity={0.92} />)}</G>
);

export const Lumbung: React.FC<A> = ({ x, y, s = 1, col = K }) => (
  <G x={x} y={y} s={s}>{[-150, 150].map((a) => <rect key={a} x={a - 10} y={-130} width={20} height={130} fill={col} />)}<rect x={-190} y={-150} width={380} height={24} fill={col} /><rect x={-170} y={-380} width={340} height={230} fill={col} /><path d="M -230 -370 L 0 -520 L 230 -370 Z" fill={col} />{[-110, -40, 30, 100].map((a) => <rect key={a} x={a} y={-360} width={5} height={200} fill="#6b4a2a" opacity={0.35} />)}</G>
);

export const KursiRotan: React.FC<A> = ({ x, y, s = 1, col = K }) => (<G x={x} y={y} s={s}><rect x={-70} y={-170} width={140} height={20} fill={col} /><rect x={-70} y={-400} width={18} height={400} fill={col} /><rect x={52} y={-170} width={18} height={170} fill={col} /><rect x={-70} y={-170} width={18} height={170} fill={col} /><rect x={-70} y={-400} width={140} height={16} fill={col} /><rect x={-70} y={-310} width={140} height={10} fill={col} /></G>);

export const PohonPisang: React.FC<A & { t?: number }> = ({ x, y, s = 1, col = K, t = 0 }) => (
  <G x={x} y={y} s={s}><path d="M -14 0 L -10 -360 L 12 -360 L 16 0 Z" fill={col} />{[-1, 1, -0.5, 0.5, 0].map((d, i) => { const sw = Math.sin(t * 0.9 + i) * 6; return <path key={i} d={`M 0 -360 C ${d * 120} ${-420 - i * 6} ${d * 220 + sw} ${-380 + i * 14} ${d * 300 + sw} ${-290 + i * 24} C ${d * 200} ${-350} ${d * 110} ${-368} 0 -346 Z`} fill={col} />; })}</G>
);

export const TiangListrik: React.FC<A> = ({ x, y, s = 1, col = K }) => (<G x={x} y={y} s={s}><rect x={-12} y={-900} width={24} height={900} fill={col} /><rect x={-130} y={-860} width={260} height={14} fill={col} /><rect x={-100} y={-800} width={200} height={10} fill={col} />{[-120, 0, 120].map((a) => <circle key={a} cx={a} cy={-868} r={9} fill={col} />)}</G>);
