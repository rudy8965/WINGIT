import React from 'react';
import { AbsoluteFill } from 'remotion';
import { R } from './base';
// Detail kepala tiga arah (samping, depan, belakang) untuk peran cast repo: jat, nenek, petugas, tua, perempuan, warga.
// Gaya sama dengan wajah Jatmiko: dasar siluet gelap, cahaya hangat dari satu sisi, detail digambar dengan garis cahaya tipis.
export type Spek = { nama: string; hair?: 'pendek' | 'uban' | 'panjang' | 'sanggul' | 'botak'; hairCol?: string; hat?: 'peci' | 'kopiah'; age?: number; lelah?: number; kumis?: boolean; janggut?: boolean; w?: boolean; kerah?: string };
export const SPEK: Spek[] = [
  { nama: 'Jatmiko', hair: 'pendek', age: 0.45, lelah: 0.6, kumis: true, janggut: true, kerah: '#1a1c26' },
  { nama: 'Nenek warung', hair: 'sanggul', hairCol: '#8a867c', age: 1, w: true, kerah: '#2a1208' },
  { nama: 'Petugas', hair: 'pendek', hat: 'peci', age: 0.35, kumis: true, kerah: '#1c2a40' },
  { nama: 'Orang tua', hair: 'uban', hairCol: '#8a867c', age: 0.9, kumis: true, janggut: true, kerah: '#d8d6cc' },
  { nama: 'Perempuan', hair: 'panjang', age: 0.2, w: true, kerah: '#2a3a52' },
  { nama: 'Warga', hat: 'kopiah', hair: 'pendek', age: 0.5, kumis: true, kerah: '#1a1410' },
];
const BASE = '#0a0503', RIM = '#f0a850', RIM2 = '#c98a3e';
const HEAD_S = 'M -42 -938 C -40 -968 -8 -984 22 -980 C 50 -976 60 -954 60 -934 C 60 -924 64 -918 68 -910 L 72 -902 C 68 -898 60 -898 60 -894 C 64 -890 64 -886 60 -884 C 62 -880 60 -876 56 -874 C 58 -864 52 -852 38 -844 L 8 -838 C -20 -838 -38 -862 -42 -892 Z';
const FACE_F = 'M -46 -8 C -46 -50 -26 -66 0 -66 C 26 -66 46 -50 46 -8 C 46 30 28 62 0 66 C -28 62 -46 30 -46 -8 Z';
const Defs: React.FC<{ id: string }> = ({ id }) => (<defs>
  <linearGradient id={id + 'g'} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#000" /><stop offset="0.5" stopColor="#444" /><stop offset="1" stopColor="#fff" /></linearGradient>
  <mask id={id + 'm'} maskUnits="userSpaceOnUse" x={-120} y={-1100} width={260} height={1300}><rect x={-120} y={-1100} width={260} height={1300} fill={`url(#${id}g)`} /></mask>
  <filter id={id + 'b'} x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="0.5" /></filter></defs>);
const Topi: React.FC<{ hat: 'peci' | 'kopiah'; view: 's' | 'd' | 'b' }> = ({ hat, view }) => {
  const c = hat === 'peci' ? '#0a0604' : '#6b665a', tepi = hat === 'peci' ? RIM2 : '#cfc8b4';
  if (view === 's') return (<g><path d="M -44 -940 C -44 -996 56 -1004 64 -944 L 66 -928 L -44 -926 Z" fill={c} /><path d="M -44 -928 L 66 -930" stroke={tepi} strokeWidth={2} opacity={0.6} /></g>);
  return (<g><path d="M -48 -50 C -50 -86 -24 -98 0 -98 C 24 -98 50 -86 48 -50 L 48 -42 L -48 -42 Z" fill={c} /><path d="M -48 -42 L 48 -42" stroke={tepi} strokeWidth={2} opacity={0.6} /></g>);
};

type Pt = [number, number];
const abu = (k: Spek) => k.hairCol === '#8a867c';
const warnaRambut = (k: Spek) => abu(k) ? { base: '#6a665c', mid: '#a49f94', hi: '#e6e0d0' } : { base: '#070402', mid: '#3a2412', hi: '#e0a050' };
/** helai rambut: kurva halus dari titik pangkal ke titik ujung, lengkung dan ketebalan dibuat acak tetap */
const helai = (n: number, pangkal: (t: number) => Pt, ujung: (t: number) => Pt, lengkung: number, seed: number): string[] =>
  Array.from({ length: n }, (_, i) => { const t = (i + 0.5) / n, a = pangkal(t), b = ujung(t), jit = (R(i + seed, 1) - 0.5) * 6, mx = (a[0] + b[0]) / 2 + lengkung * (b[1] - a[1]) * 0.18 + jit, my = (a[1] + b[1]) / 2 - lengkung * Math.abs(b[0] - a[0]) * 0.12 + (R(i + seed, 2) - 0.5) * 5; return `M ${a[0].toFixed(1)} ${a[1].toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`; });
const Rambut: React.FC<{ k: Spek; view: 's' | 'd' | 'b'; id: string }> = ({ k, view, id }) => {
  const c = warnaRambut(k), tipe = k.hair ?? 'pendek';
  if (tipe === 'botak') return null;
  let shape = '', strands: string[] = [], extra: React.ReactNode = null, rimD = '';
  if (view === 'd') {
    if (k.hat) { shape = 'M -47 -12 C -50 -30 -50 -44 -46 -48 L -40 -46 C -42 -34 -42 -22 -40 -10 Z M 47 -12 C 50 -30 50 -44 46 -48 L 40 -46 C 42 -34 42 -22 40 -10 Z'; strands = helai(8, (t) => [t < 0.5 ? -44 : 44, -46], (t) => [t < 0.5 ? -43 : 43, -12], 0, 3); }
    else if (tipe === 'panjang') { shape = 'M -47 -12 C -54 -68 -22 -86 0 -86 C 22 -86 54 -68 47 -12 C 44 -34 30 -48 8 -54 C -12 -52 -36 -42 -47 -12 Z'; strands = helai(64, (t) => [(-47 + 94 * t) * 0.55 + 4 * R(t * 99, 1), -86 + 26 * Math.pow(Math.abs(t - 0.5) * 2, 2)], (t) => { const x = -47 + 94 * t; return [x, -14 - 44 * Math.pow(Math.sin(Math.PI * t), 0.9) + 6 * R(t * 77, 2)]; }, 1, 5); extra = <path d="M -48 -40 C -64 0 -60 80 -44 130 L -26 120 L -30 20 Z M 48 -40 C 64 0 60 80 44 130 L 26 120 L 30 20 Z" fill={c.base} />; }
    else { shape = 'M -47 -12 C -53 -68 -22 -86 0 -86 C 22 -86 53 -68 47 -12 C 43 -34 34 -46 22 -52 C 8 -46 -10 -52 -28 -44 C -40 -40 -45 -28 -47 -12 Z'; strands = helai(70, (t) => [(-47 + 94 * t) * 0.55 + 4 * R(t * 91, 1), -86 + 26 * Math.pow(Math.abs(t - 0.5) * 2, 2)], (t) => { const x = -47 + 94 * t; return [x, -14 - 42 * Math.pow(Math.sin(Math.PI * t), 0.85) + 8 * R(t * 63, 2)]; }, 1, 9); }
    rimD = 'M -47 -12 C -53 -68 -22 -86 0 -86 C 22 -86 53 -68 47 -12';
    if (tipe === 'sanggul') extra = null;
  } else if (view === 's') {
    if (k.hat) { shape = 'M -46 -900 C -50 -920 -48 -930 -44 -940 L -34 -930 C -36 -918 -36 -906 -32 -896 Z'; strands = helai(8, (t) => [-44 + 8 * t, -936], (t) => [-34 - 4 * t, -898], 0.5, 4); }
    else { shape = 'M -46 -900 C -54 -952 -30 -990 16 -988 C 48 -986 64 -964 62 -940 C 42 -958 12 -952 -10 -936 C -22 -924 -28 -910 -32 -896 Z'; const pts: Pt[] = [[62, -942], [48, -954], [30, -956], [12, -952], [-4, -944], [-16, -930], [-26, -912], [-34, -896], [-46, -900]]; strands = helai(80, (t) => [44 - 74 * t + 4 * R(t * 91, 3), -986 + 18 * Math.pow(Math.abs(t - 0.45) * 2, 2)], (t) => { const f = t * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(f)), u = f - i; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]; }, 1.2, 12); }
    rimD = 'M -46 -900 C -54 -952 -30 -990 16 -988 C 48 -986 64 -964 62 -940';
    if (tipe === 'panjang') extra = <path d="M -46 -940 C -64 -900 -62 -820 -44 -760 L 6 -770 L 4 -850 L -30 -900 Z" fill={c.base} />;
  } else {
    if (k.hat) { shape = 'M -47 -4 C -50 14 -30 22 0 24 C 30 22 50 14 47 -4 L 47 -30 L -47 -30 Z'; strands = helai(40, (t) => [-44 + 88 * t, -28], (t) => [-44 + 88 * t + (t - 0.5) * 6, 20 - 10 * Math.pow(Math.abs(t - 0.5) * 2, 2)], 0.6, 20); }
    else if (tipe === 'panjang') { shape = 'M -48 -30 C -64 20 -58 110 -34 140 L 34 140 C 58 110 64 20 48 -30 C 40 -70 -40 -70 -48 -30 Z'; strands = helai(90, (t) => [-30 + 60 * t, -70 + 14 * Math.pow(Math.abs(t - 0.5) * 2, 2)], (t) => [-52 + 104 * t, 120 + 20 * R(t * 41, 2) - 30 * Math.pow(Math.abs(t - 0.5) * 2, 1.5)], 1.6, 25); }
    else { shape = 'M -47 -4 C -52 -62 -24 -84 0 -84 C 24 -84 52 -62 47 -4 C 44 14 30 22 0 24 C -30 22 -44 14 -47 -4 Z'; strands = helai(110, (t) => { const x = (-47 + 94 * t) * 0.9; return [x, -80 * Math.sqrt(Math.max(0.05, 1 - Math.pow(x / 52, 2))) + 3 * R(t * 71, 4)]; }, (t) => [-46 + 92 * t, 20 - 10 * Math.pow(Math.abs(t - 0.5) * 2, 2) + 3 * R(t * 83, 3)], 0.35, 30); }
    rimD = 'M -47 -4 C -52 -62 -24 -84 0 -84 C 24 -84 52 -62 47 -4';
  }
  const cid = id + 'h';
  return (<g>
    {extra}
    {shape && <path d={shape} fill={c.base} />}
    {shape && <clipPath id={cid}><path d={shape} /></clipPath>}
    <g clipPath={shape ? `url(#${cid})` : undefined}>
      {strands.map((d, i) => { const ub = !abu(k) && (k.age ?? 0) > 0.35 && i % 7 === 3, gelap = abu(k) && i % 6 === 2; return <path key={i} d={d} fill="none" stroke={ub ? '#c4beb0' : gelap ? '#2e2a24' : i % 3 === 0 ? c.hi : c.mid} strokeWidth={ub ? 0.9 : i % 3 === 0 ? 0.7 : 1.2} opacity={ub ? 0.55 : gelap ? 0.6 : i % 3 === 0 ? 0.3 : 0.55} strokeLinecap="round" />; })}
      {strands.filter((_, i) => i % 5 === 0).map((d, i) => <path key={'g' + i} d={d} fill="none" stroke={c.hi} strokeWidth={2.2} opacity={0.12} mask={`url(#${id}m)`} />)}
    </g>
    {rimD && <path d={rimD} fill="none" stroke={abu(k) ? '#f4eedd' : '#f0a850'} strokeWidth={2.2} opacity={0.75} mask={`url(#${id}m)`} strokeLinecap="round" />}
    {strands.filter((_, i) => i % 9 === 0).map((d, i) => <path key={'f' + i} d={d} fill="none" stroke={c.mid} strokeWidth={0.8} opacity={0.5} transform={`translate(${(R(i, 9) - 0.5) * 3} ${-2 - 2 * R(i, 8)})`} />)}
  </g>);
};
const Gulungan: React.FC<{ cx: number; cy: number; r: number; k: Spek; id: string }> = ({ cx, cy, r, k, id }) => {
  const c = warnaRambut(k), pts = Array.from({ length: 90 }, (_, i) => { const u = i / 89, a = u * Math.PI * 6.2, rr = r * (0.12 + 0.88 * u); return `${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr * 0.96).toFixed(1)}`; });
  const d = 'M ' + pts.join(' L ');
  return (<g><circle cx={cx} cy={cy} r={r + 2} fill={c.base} />
    <path d={d} fill="none" stroke={c.mid} strokeWidth={r * 0.2} strokeLinecap="round" strokeLinejoin="round" opacity={0.9} />
    <path d={d} fill="none" stroke={c.hi} strokeWidth={1.2} opacity={0.5} transform={`translate(${-r * 0.03} ${-r * 0.05})`} />
    <path d={d} fill="none" stroke="#1a1814" strokeWidth={r * 0.06} opacity={0.5} transform={`translate(${r * 0.04} ${r * 0.06})`} />
    <circle cx={cx} cy={cy} r={r + 2} fill="none" stroke="#f4eedd" strokeWidth={1.8} opacity={0.4} mask={`url(#${id}m)`} /></g>);
};
/** pandangan samping, pusat kepala di (0,0) */
const Samping: React.FC<{ k: Spek; id: string }> = ({ k, id }) => {
  const age = k.age ?? 0.4, lelah = k.lelah ?? 0.2, hc = k.hairCol ?? '#050302';
  return (<g transform="translate(-10 910)">
    <path d={HEAD_S} fill={BASE} />
    <Rambut k={k} view="s" id={id} />
    {k.hair === 'sanggul' && <Gulungan cx={-34} cy={-958} r={26} k={k} id={id} />}
    {k.hat && <Topi hat={k.hat} view="s" />}
    <g filter={`url(#${id}b)`}>
      <path d={HEAD_S} fill="none" stroke={RIM} strokeWidth={2.4} opacity={0.85} mask={`url(#${id}m)`} />
      <path d="M 62 -930 Q 66 -918 70 -910" fill="none" stroke="#ffd58a" strokeWidth={2} opacity={0.8} />
      {age > 0.3 && <path d="M 14 -968 Q 30 -974 48 -967" fill="none" stroke={RIM2} strokeWidth={1.4} opacity={0.35} />}
      {age > 0.7 && <path d="M 18 -960 Q 32 -965 50 -959" fill="none" stroke={RIM2} strokeWidth={1.2} opacity={0.3} />}
      <path d="M 22 -939 Q 34 -948 48 -939 Q 36 -931 22 -939 Z" fill="#e8d2a8" opacity={0.92} /><circle cx={37} cy={-939} r={3.6} fill="#120a06" /><circle cx={38.4} cy={-940.4} r={1.1} fill="#fff1c8" />
      <path d={`M 20 -940 Q 34 ${-950 + 2 + 3 * lelah} 50 -940 L 50 ${-947 + 2 + 2 * lelah} Q 34 ${-958 + 2 + 3 * lelah} 20 ${-947 + 2 + 2 * lelah} Z`} fill={BASE} />
      <path d="M 24 -930 Q 36 -924 48 -930" fill="none" stroke="#7a4a22" strokeWidth={1.8} opacity={0.3 + 0.5 * Math.min(1, age + lelah * 0.5)} />
      <path d="M 18 -952 Q 34 -961 54 -951" fill="none" stroke={k.w ? '#3a2412' : '#5a3418'} strokeWidth={k.w ? 2.4 : 3.6} strokeLinecap="round" opacity={0.9} />
      <path d="M 60 -910 Q 56 -902 58 -899" fill="none" stroke="#ffb458" strokeWidth={1.6} opacity={0.6} /><ellipse cx={55} cy={-899} rx={2.4} ry={1.6} fill="#000" opacity={0.7} />
      <path d="M 54 -884 Q 46 -880 36 -883" fill="none" stroke={k.w ? '#ff9a7a' : '#ffb458'} strokeWidth={k.w ? 2.6 : 2} opacity={0.75} />
      {k.kumis && <path d="M 48 -893 Q 38 -889 28 -890" fill="none" stroke="#3a2412" strokeWidth={2.2} opacity={0.6} />}
      {age > 0.5 && <path d="M 44 -906 Q 38 -894 40 -884" fill="none" stroke={RIM2} strokeWidth={1.2} opacity={0.3} />}
      {k.w && age > 0.8 && <path d="M 40 -872 Q 30 -862 22 -866" fill="none" stroke={RIM2} strokeWidth={1.4} opacity={0.4} />}
      {k.janggut && Array.from({ length: 22 }, (_, i) => <circle key={i} cx={22 + R(i, 3) * 38} cy={-872 + R(i, 4) * 26} r={0.9} fill={hc === '#8a867c' ? '#d8d2c4' : RIM2} opacity={0.4} />)}
      <path d="M 54 -870 Q 40 -852 20 -846" fill="none" stroke={RIM2} strokeWidth={1.6} opacity={0.45} />
      <ellipse cx={-8} cy={-918} rx={7} ry={13} fill="none" stroke={RIM2} strokeWidth={1.6} opacity={0.4} />
    </g>
  </g>);
};
/** pandangan depan, pusat kepala di (0,0) */
const Depan: React.FC<{ k: Spek; id: string }> = ({ k, id }) => {
  const age = k.age ?? 0.4, lelah = k.lelah ?? 0.2, hc = k.hairCol ?? '#050302', w = !!k.w;
  const eye = (cx: number, s: number) => (<g><path d={`M ${cx - 11} -10 Q ${cx} ${-19 + 2 + 3 * lelah} ${cx + 11} -10 Q ${cx} -3 ${cx - 11} -10 Z`} fill="#e8d2a8" opacity={0.9} /><circle cx={cx + s * 1} cy={-10} r={3.8} fill="#120a06" /><circle cx={cx + s * 1 + 1.4} cy={-11.4} r={1.1} fill="#fff1c8" />
    <path d={`M ${cx - 13} -11 Q ${cx} ${-21 + 2 + 3 * lelah} ${cx + 13} -11 L ${cx + 13} ${-17 + 2 * lelah} Q ${cx} ${-26 + 2 + 3 * lelah} ${cx - 13} ${-17 + 2 * lelah} Z`} fill={BASE} />
    <path d={`M ${cx - 11} -2 Q ${cx} 3 ${cx + 11} -2`} fill="none" stroke="#7a4a22" strokeWidth={1.4} opacity={0.3 + 0.5 * Math.min(1, age + lelah * 0.4)} /></g>);
  return (<g>
    <rect x={-19} y={50} width={38} height={62} fill={BASE} />
    <path d="M -34 100 L -19 96 L 0 116 L 19 96 L 34 100 L 40 130 L -40 130 Z" fill={k.kerah ?? '#1a1410'} opacity={0.85} />
    <ellipse cx={-48} cy={2} rx={7} ry={14} fill={BASE} /><ellipse cx={48} cy={2} rx={7} ry={14} fill={BASE} />
    <path d={FACE_F} fill={BASE} />
    <Rambut k={k} view="d" id={id} />
    {k.hat && <Topi hat={k.hat} view="d" />}
    <g filter={`url(#${id}b)`}>
      <path d={FACE_F} fill="none" stroke={RIM} strokeWidth={2.4} opacity={0.85} mask={`url(#${id}m)`} />
      <ellipse cx={48} cy={2} rx={7} ry={14} fill="none" stroke={RIM2} strokeWidth={1.4} opacity={0.5} />
      {age > 0.3 && <path d="M -22 -50 Q 0 -56 22 -50" fill="none" stroke={RIM2} strokeWidth={1.4} opacity={0.35} />}
      {age > 0.7 && <path d="M -20 -42 Q 0 -47 20 -42" fill="none" stroke={RIM2} strokeWidth={1.2} opacity={0.3} />}
      {eye(-19, -1)}{eye(19, -1)}
      <path d="M -30 -24 Q -19 -31 -8 -25" fill="none" stroke={w ? '#3a2412' : '#5a3418'} strokeWidth={w ? 2.4 : 3.6} strokeLinecap="round" opacity={0.9} /><path d="M 8 -25 Q 19 -31 30 -24" fill="none" stroke={w ? '#3a2412' : '#5a3418'} strokeWidth={w ? 2.4 : 3.6} strokeLinecap="round" opacity={0.9} />
      <path d="M 0 -12 Q 3 4 6 14 Q 0 18 -8 15" fill="none" stroke="#ffb458" strokeWidth={1.6} opacity={0.5} /><ellipse cx={-4} cy={15} rx={2.2} ry={1.5} fill="#000" opacity={0.7} /><ellipse cx={5} cy={15} rx={2.2} ry={1.5} fill="#000" opacity={0.7} />
      {k.kumis && <path d="M -16 26 Q -8 21 0 24 Q 8 21 16 26" fill="none" stroke="#3a2412" strokeWidth={2.6} opacity={0.7} />}
      <path d="M -13 34 Q 0 40 13 34" fill="none" stroke={w ? '#ff9a7a' : '#ffb458'} strokeWidth={w ? 2.8 : 2} opacity={0.7} /><path d="M -13 34 Q 0 31 13 34" fill="none" stroke="#2a1208" strokeWidth={1.4} opacity={0.6} />
      {age > 0.5 && <g><path d="M -14 14 Q -20 28 -16 40" fill="none" stroke={RIM2} strokeWidth={1.2} opacity={0.3} /><path d="M 14 14 Q 20 28 16 40" fill="none" stroke={RIM2} strokeWidth={1.2} opacity={0.3} /></g>}
      {k.janggut && Array.from({ length: 40 }, (_, i) => <circle key={i} cx={-24 + R(i, 3) * 48} cy={30 + R(i, 4) * 32} r={0.9} fill={hc === '#8a867c' ? '#d8d2c4' : RIM2} opacity={0.4} />)}
      {w && age > 0.8 && <g><path d="M -34 8 Q -28 20 -22 24" fill="none" stroke={RIM2} strokeWidth={1.5} opacity={0.4} /><path d="M 34 8 Q 28 20 22 24" fill="none" stroke={RIM2} strokeWidth={1.5} opacity={0.4} /></g>}
    </g>
  </g>);
};
/** pandangan belakang: rambut, telinga, tengkuk, kerah */
const Belakang: React.FC<{ k: Spek; id: string }> = ({ k, id }) => {
  const hc = k.hairCol ?? '#050302', age = k.age ?? 0.4;
  return (<g>
    <rect x={-19} y={50} width={38} height={62} fill={BASE} />
    <path d="M -34 100 L -19 96 L 0 108 L 19 96 L 34 100 L 40 130 L -40 130 Z" fill={k.kerah ?? '#1a1410'} opacity={0.85} />
    <ellipse cx={-48} cy={4} rx={7} ry={14} fill={BASE} /><ellipse cx={48} cy={4} rx={7} ry={14} fill={BASE} />
    <path d={FACE_F} fill={BASE} />
    <Rambut k={k} view="b" id={id} />
    {k.hat && <Topi hat={k.hat} view="b" />}
    {k.hair === 'sanggul' && <Gulungan cx={0} cy={-34} r={31} k={k} id={id} />}
    <g filter={`url(#${id}b)`}>
      <path d={FACE_F} fill="none" stroke={RIM} strokeWidth={2.4} opacity={0.7} mask={`url(#${id}m)`} />
      <ellipse cx={48} cy={4} rx={7} ry={14} fill="none" stroke={RIM2} strokeWidth={1.4} opacity={0.5} />
      <path d="M -14 62 Q 0 70 14 62" fill="none" stroke={RIM2} strokeWidth={1.4} opacity={age > 0.6 ? 0.45 : 0.25} />
      <path d="M -22 98 Q 0 108 22 98" fill="none" stroke="#ffb458" strokeWidth={1.4} opacity={0.4} />
    </g>
  </g>);
};
export const Kepala: React.FC<{ k: Spek; view: 's' | 'd' | 'b'; id: string }> = ({ k, view, id }) => (<g><Defs id={id} />{view === 's' ? <Samping k={k} id={id} /> : view === 'd' ? <Depan k={k} id={id} /> : <Belakang k={k} id={id} />}</g>);
export const KepalaSheet: React.FC = () => {
  const cw = 300, ch = 400, gap = 14, views: ('d' | 's' | 'b')[] = ['d', 's', 'b'], lab = { d: 'depan', s: 'samping', b: 'belakang' };
  return (<AbsoluteFill style={{ background: '#2a1a0c' }}><svg width={1920} height={1300}>
    <defs><radialGradient id="kbg" cx="50%" cy="30%" r="80%"><stop offset="0" stopColor="#c98a3e" /><stop offset="1" stopColor="#3a2210" /></radialGradient></defs>
    {SPEK.map((k, ci) => views.map((v, vi) => { const x0 = 26 + ci * (cw + gap), y0 = 18 + vi * (ch + gap), cx = x0 + cw / 2, cy = y0 + 170; return (<g key={ci + v}>
      <clipPath id={`cc${ci}${v}`}><rect x={x0} y={y0} width={cw} height={ch} rx={8} /></clipPath>
      <g clipPath={`url(#cc${ci}${v})`}>
        <rect x={x0} y={y0} width={cw} height={ch} fill="url(#kbg)" />
        <g transform={`translate(${cx} ${cy}) scale(1.55)`}><Kepala k={k} view={v} id={`k${ci}${v}`} /></g>
        <rect x={x0} y={y0 + ch - 42} width={cw} height={42} fill="#140a04" opacity={0.92} />
        <text x={cx} y={y0 + ch - 16} textAnchor="middle" fontFamily="sans-serif" fontSize={19} fill="#f6eee0">{k.nama} · {lab[v]}</text>
      </g></g>); }))}
  </svg></AbsoluteFill>);
};
