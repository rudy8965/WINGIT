import React from 'react';
import { W, H, sn, cl, mix, R, uid, kedip } from '../visual/alat';
import { Api, Pendar } from '../visual/cahaya';
import { HITAM, halus, gumpalan } from './alam';
import { WajahBasah } from './wajah';

// RUMAH BARU untuk video Kedung: rumah papan kampung Pak Darsa (ayah Jaka). Semua benda dibuat baru di file ini:
// dinding papan, meja kayu, dingklik, gelas teh (utuh dan pecah), lampu semprong di meja, pintu belakang berpalang,
// jendela berjeruji, foto lama istri pertama, rak piring, tampak luar rumah di malam hari, makam berkamboja.

/** dinding papan vertikal: celah gelap di antara papan, serat kayu, paku; makin jauh dari lampu makin gelap (pakai di atas Layar) */
export const DindingPapan: React.FC<{ x0?: number; x1?: number; y0?: number; y1?: number; lx: number; ly: number; lebar?: number; seed?: number; op?: number }> = ({ x0 = -200, x1 = W + 200, y0 = -200, y1 = H + 200, lx, ly, lebar = 120, seed = 0, op = 1 }) => {
  const id = uid('dp'), n = Math.ceil((x1 - x0) / lebar);
  return (<g opacity={op}>
    <defs><radialGradient id={id} cx={lx} cy={ly} r={1300} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#000" stopOpacity={0} /><stop offset="0.5" stopColor="#000" stopOpacity={0.35} /><stop offset="1" stopColor="#000" stopOpacity={0.8} /></radialGradient></defs>
    {Array.from({ length: n }, (_, i) => { const x = x0 + i * lebar + 6 * (R(i, seed) - 0.5), w = lebar - 8;
      return <g key={i}>
        <rect x={x + 6} y={y0} width={6} height={y1 - y0} fill="#140804" opacity={0.75} />
        {/* serat kayu */}
        {[0, 1, 2].map((j) => <path key={j} d={`M ${x + 20 + j * 30 + 10 * R(i * 3 + j, seed + 1)} ${y0} q ${10 * (R(i + j, seed + 2) - 0.5)} ${(y1 - y0) / 2} 0 ${y1 - y0}`} stroke="#2a1006" strokeWidth={1.6} opacity={0.35} fill="none" />)}
        {/* mata kayu dan paku */}
        {R(i, seed + 4) < 0.4 && <ellipse cx={x + w * 0.6} cy={mix(y0, y1, R(i, seed + 5))} rx={10} ry={18} fill="none" stroke="#2a1006" strokeWidth={2} opacity={0.5} />}
        {[0.22, 0.7].map((q) => <circle key={q} cx={x + w / 2} cy={mix(y0, y1, q)} r={3.5} fill="#1a0a04" opacity={0.8} />)}
        {/* tepi papan yang menghadap lampu sedikit terang */}
        <rect x={x + (lx > x ? w - 2 : 12)} y={y0} width={3} height={y1 - y0} fill="#ffcf8a" opacity={0.12} />
      </g>; })}
    {/* balok melintang */}
    <rect x={x0} y={mix(y0, y1, 0.08)} width={x1 - x0} height={34} fill="#1a0a04" opacity={0.85} />
    <rect x={x0} y={mix(y0, y1, 0.08) - 3} width={x1 - x0} height={4} fill="#ffcf8a" opacity={0.15} />
    <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={`url(#${id})`} />
  </g>);
};

/** lantai tanah/papan di bawah: gelap, dengan pantulan hangat dekat lampu */
export const Lantai: React.FC<{ y: number; lx: number; c?: string; papan?: boolean }> = ({ y, lx, c = '#1c0c06', papan = true }) => {
  const id = uid('lt');
  return (<g>
    <defs><radialGradient id={id} cx={lx} cy={y + 40} r={700} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#7a3c18" /><stop offset="0.5" stopColor={c} /><stop offset="1" stopColor="#0a0402" /></radialGradient></defs>
    <rect x={-300} y={y} width={W + 600} height={H - y + 400} fill={`url(#${id})`} />
    {papan && Array.from({ length: 12 }, (_, i) => { const yy = y + 12 + i * i * 9; return <path key={i} d={`M -300 ${yy} L ${W + 300} ${yy}`} stroke="#0a0402" strokeWidth={2 + i * 0.4} opacity={0.6} />; })}
  </g>);
};

/** meja kayu tampak samping-depan: (x, y) = tengah tepi atas daun meja; lebar w */
export const Meja: React.FC<{ x: number; y: number; w?: number; s?: number; c?: string; tepi?: string; getar?: number }> = ({ x, y, w = 700, s = 1, c = HITAM, tepi = '#ffc27a', getar = 0 }) => (
  <g transform={`translate(${x} ${y + getar}) scale(${s})`} fill={c}>
    <path d={`M ${-w / 2 - 20} 0 L ${w / 2 + 20} 0 L ${w / 2 + 10} 34 L ${-w / 2 - 10} 34 Z`} />
    <path d={`M ${-w / 2 - 20} 0 L ${w / 2 + 20} 0`} stroke={tepi} strokeWidth={5} strokeOpacity={0.55} />
    {[-1, 1].map((d) => <g key={d}><rect x={d * (w / 2 - 40) - 16} y={30} width={32} height={420} /><rect x={d * (w / 2 - 40) - 12 + d * -30} y={34} width={24} height={300} opacity={0.6} /></g>)}
    <rect x={-w / 2 + 30} y={60} width={w - 60} height={26} />
    <rect x={-w / 2 + 30} y={330} width={w - 60} height={18} opacity={0.8} />
  </g>);

/** dingklik/bangku kayu panjang: (x, y) = tengah dudukan */
export const Bangku: React.FC<{ x: number; y: number; w?: number; s?: number; c?: string }> = ({ x, y, w = 420, s = 1, c = HITAM }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
    <rect x={-w / 2} y={0} width={w} height={26} />
    {[-1, 1].map((d) => <path key={d} d={`M ${d * (w / 2 - 50) - 12} 24 L ${d * (w / 2 - 30) - 12} 270 L ${d * (w / 2 - 30) + 12} 270 L ${d * (w / 2 - 50) + 12} 24 Z`} />)}
  </g>);

/** gelas belimbing berisi teh di atas meja: (x, y) = dasar; kilap kaca dari lampu */
export const GelasTeh: React.FC<{ x: number; y: number; s?: number; t: number; lx: number; uap?: boolean }> = ({ x, y, s = 1, t, lx, uap = true }) => {
  const sisi = lx > x ? 1 : -1;
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -34 -130 L 34 -130 L 26 0 L -26 0 Z" fill="#3a1606" opacity={0.85} />
    <path d="M -32 -100 L 32 -100 L 26 0 L -26 0 Z" fill="#8a3a10" opacity={0.85} />
    {[-20, -6, 8, 22].map((dx) => <path key={dx} d={`M ${dx} -128 L ${dx * 0.8} -2`} stroke="#ffd8a0" strokeOpacity={0.15} strokeWidth={2} />)}
    <path d={`M ${sisi * 26} -124 L ${sisi * 20} -6`} stroke="#fff0d0" strokeWidth={5} strokeOpacity={0.7} />
    <ellipse cx={0} cy={-130} rx={34} ry={7} fill="none" stroke="#ffe0b0" strokeOpacity={0.6} strokeWidth={2.5} />
    {uap && [0, 1, 2].map((i) => { const u = ((t * 0.35 + i / 3) % 1); return <path key={i} d={`M ${-10 + i * 10} ${-140 - 120 * u} q ${16 * sn(t * 2 + i)} -30 0 -60`} stroke="#f0e0d0" strokeOpacity={0.25 * (1 - u)} strokeWidth={6} fill="none" />; })}
  </g>);
};

/** gelas pecah di lantai: pecahan berkilau dan genangan teh yang melebar (u 0..1 sejak jatuh) */
export const GelasPecah: React.FC<{ x: number; y: number; s?: number; t: number; u: number; lx: number }> = ({ x, y, s = 1, u, lx }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={60 + 340 * Math.sqrt(cl(u))} ry={(60 + 340 * Math.sqrt(cl(u))) * 0.18} fill="#4a1a06" opacity={0.85} />
    <ellipse cx={(lx > x ? 1 : -1) * 60} cy={6} rx={30 + 120 * cl(u)} ry={(30 + 120 * cl(u)) * 0.12} fill="#ffcf8a" opacity={0.25} />
    {Array.from({ length: 11 }, (_, i) => { const a = (i / 11) * Math.PI * 2 + R(i, 3), d = 40 + 260 * R(i, 4) * Math.min(1, u * 4), px = Math.cos(a) * d, py = Math.sin(a) * d * 0.2;
      return <g key={i} transform={`translate(${px} ${py}) rotate(${R(i, 5) * 360})`}><path d={`M 0 -14 L ${10 + 8 * R(i, 6)} 4 L -8 8 Z`} fill="#e8d8c0" opacity={0.65} /><path d="M 0 -14 L 6 0" stroke="#fff8e8" strokeWidth={2} opacity={0.9} /></g>; })}
  </g>);

/** lampu semprong di meja: kaki kuningan, tabung minyak, semprong kaca, api asli berkedip; menyertakan pendar */
export const LampuSemprong: React.FC<{ x: number; y: number; s?: number; t: number; seed?: number; c?: string; pendar?: number; redup?: number; angin?: number }> = ({ x, y, s = 1, t, seed = 0, c = HITAM, pendar = 1, redup = 0, angin = 0 }) => {
  const id = uid('ls'), k = kedip(t, seed) * (1 - redup * (0.5 + 0.5 * Math.abs(sn(t * 13))));
  return (<g>
    {pendar > 0 && <Pendar x={x} y={y - 150 * s} r={760 * s * pendar * (0.8 + 0.2 * k)} t={t} seed={seed} />}
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs><linearGradient id={id} x1="0" x2="1"><stop offset="0" stopColor="#fff3d0" stopOpacity={0.05} /><stop offset="0.3" stopColor="#fff3d0" stopOpacity={0.5} /><stop offset="0.45" stopColor="#fff3d0" stopOpacity={0.06} /><stop offset="1" stopColor="#fff3d0" stopOpacity={0.12} /></linearGradient></defs>
      <path d="M -54 0 L 54 0 L 40 -20 L 16 -30 L 12 -70 L -12 -70 L -16 -30 L -40 -20 Z" fill={c} />
      <path d="M -46 -70 C -60 -100 -50 -130 -22 -138 L 22 -138 C 50 -130 60 -100 46 -70 Z" fill="#4a1c08" opacity={0.9} />
      <path d="M -46 -70 C -60 -100 -50 -130 -22 -138 L 22 -138 C 50 -130 60 -100 46 -70 Z" fill={`url(#${id})`} />
      <path d="M -26 -138 L 26 -138 L 22 -152 L -22 -152 Z" fill={c} />
      {/* semprong kaca menggembung */}
      <path d="M -18 -152 C -48 -180 -50 -230 -24 -262 L -16 -330 L 16 -330 L 24 -262 C 50 -230 48 -180 18 -152 Z" fill="#ffe8c0" opacity={0.12} stroke="#ffe8c0" strokeOpacity={0.55} strokeWidth={2.4} />
      <path d="M -30 -240 Q -40 -200 -24 -168" stroke="#fffbe8" strokeOpacity={0.6} strokeWidth={4} fill="none" />
      <path d="M -16 -330 L 16 -330" stroke={c} strokeWidth={5} />
    </g>
    <Api x={x} y={y - 158 * s} h={60 * s * k} t={t} seed={seed} angin={angin} />
    {pendar > 0 && <Pendar x={x} y={y - 185 * s} r={110 * s} c="#fff0c0" t={t} seed={seed + 1} op={0.85 * k} />}
  </g>);
};

/** campur dua warna hex */
const mix3 = (a: string, b: string, u: number) => { const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * cl(u)).toString(16).padStart(2, '0')).join(''); };
/** pintu belakang papan (tampak depan) dalam kusen: palang kayu melintang, celah cahaya pucat, air merembes dari bawah.
 *  (x, y) = tengah bawah ambang, w x h. buka 0..1 = daun pintu berayun ke dalam (menyempit), palang 0..1 = palang lepas/jatuh. */
export const PintuBelakang: React.FC<{ x: number; y: number; w?: number; h?: number; s?: number; t: number; buka?: number; getar?: number; palang?: number; celah?: number; rembes?: number; c?: string; tepi?: string; luar?: React.ReactNode; seed?: number; terang?: number; sisi?: 1 | -1 }> =
  ({ x, y, w = 380, h = 860, s = 1, t, buka = 0, getar = 0, palang = 0, celah = 0.6, rembes = 0, c = HITAM, tepi = '#ffc27a', luar = null, seed = 0, terang = 0, sisi = 1 }) => {
  const id = uid('pb'), b = cl(buka), lebarDaun = w * Math.cos(b * 1.35), gx = getar * 3 * sn(t * 70), gy = getar * 2 * sn(t * 53);
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><clipPath id={id}><rect x={-w / 2} y={-h} width={w} height={h} /></clipPath>
      <linearGradient id={id + 'c'} x1="0" y1={-h} x2="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#a8c0b8" stopOpacity={0.5} /><stop offset="1" stopColor="#d8e8e0" stopOpacity={0.9} /></linearGradient>
      {/* kayu diterangi lampu dari satu sisi (terang > 0) */}
      <linearGradient id={id + 'k'} x1={sisi > 0 ? 0 : w} y1="0" x2={sisi > 0 ? w : 0} y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={mix3('#150904', '#2a160c', terang)} /><stop offset="1" stopColor={mix3('#150904', '#7a4624', terang)} /></linearGradient></defs>
    {/* di balik pintu: malam pucat berkabut (luar) */}
    <g clipPath={`url(#${id})`}>
      <rect x={-w / 2} y={-h} width={w} height={h} fill="#2a3432" />
      <rect x={-w / 2} y={-h} width={w} height={h} fill={`url(#${id}c)`} opacity={0.55} />
      {luar}
    </g>
    {/* daun pintu berayun ke dalam: engsel di kiri, menyempit dan sedikit membesar (mendekat kamera) */}
    <g transform={`translate(${-w / 2 + gx} ${gy})`}>
      <path d={`M 0 ${-h} L ${lebarDaun} ${-h - 40 * b} L ${lebarDaun} ${40 * b} L 0 0 Z`} fill={terang > 0 ? `url(#${id}k)` : c} />
      {terang > 0 && Array.from({ length: 18 }, (_, i) => { const xx = lebarDaun * R(i, seed + 21); return <path key={`s${i}`} d={`M ${xx} ${-h * (0.05 + 0.9 * R(i, seed + 22))} q ${6 * R(i, 3)} ${60 + 120 * R(i, 4)} 0 ${120 + 200 * R(i, 5)}`} stroke="#000" strokeOpacity={0.25} strokeWidth={2} fill="none" />; })}
      {Array.from({ length: 4 }, (_, i) => { const xx = (lebarDaun * (i + 1)) / 5; return <path key={i} d={`M ${xx} ${-h - 40 * b * (xx / Math.max(1, lebarDaun))} L ${xx} ${40 * b * (xx / Math.max(1, lebarDaun))}`} stroke="#000" strokeOpacity={0.5} strokeWidth={4} />; })}
      {/* palang Z di daun pintu */}
      <path d={`M 10 ${-h * 0.78} L ${lebarDaun - 10} ${-h * 0.78} M 10 ${-h * 0.22} L ${lebarDaun - 10} ${-h * 0.22} M 14 ${-h * 0.24} L ${lebarDaun - 14} ${-h * 0.76}`} stroke="#000" strokeOpacity={0.6} strokeWidth={14} />
      <path d={`M ${lebarDaun} ${-h - 40 * b} L ${lebarDaun} ${40 * b}`} stroke={tepi} strokeOpacity={0.5} strokeWidth={4} />
    </g>
    {/* cahaya pucat dari celah bawah dan samping */}
    {b < 0.05 && <g opacity={celah}><rect x={-w / 2} y={-6} width={w} height={8} fill="#d8ecd8" opacity={0.7} /><rect x={w / 2 - 4} y={-h} width={5} height={h} fill="#d8ecd8" opacity={0.35} /></g>}
    {/* palang kayu melintang di gelang besi, lepas dan jatuh */}
    <g transform={`translate(0 ${-h * 0.52 + 520 * palang * palang}) rotate(${palang * 38})`}>
      <rect x={-w / 2 - 60} y={-18} width={w + 120} height={36} fill={terang > 0 ? mix3('#140a04', '#4a2a14', terang) : c} />
      <path d={`M ${-w / 2 - 60} -18 L ${w / 2 + 60} -18`} stroke={tepi} strokeOpacity={0.45} strokeWidth={4} />
    </g>
    {[-1, 1].map((d) => <rect key={d} x={d * (w / 2 + 20) - 14} y={-h * 0.52 - 30} width={28} height={60} fill={c} />)}
    {/* kusen */}
    <path d={`M ${-w / 2 - 40} 10 L ${-w / 2 - 40} ${-h - 40} L ${w / 2 + 40} ${-h - 40} L ${w / 2 + 40} 10 L ${w / 2} 10 L ${w / 2} ${-h} L ${-w / 2} ${-h} L ${-w / 2} 10 Z`} fill={terang > 0 ? mix3('#0c0603', '#2a160a', terang) : c} />
    {terang > 0 && <path d={`M ${sisi * (w / 2 + 40)} 10 L ${sisi * (w / 2 + 40)} ${-h - 40}`} stroke={tepi} strokeOpacity={0.6} strokeWidth={5} />}
    <path d={`M ${-w / 2 - 40} ${-h - 40} L ${w / 2 + 40} ${-h - 40}`} stroke={tepi} strokeOpacity={0.4} strokeWidth={4} />
    {/* debu jatuh dari ambang saat diketuk */}
    {getar > 0.05 && Array.from({ length: 10 }, (_, i) => { const u = ((t * 1.6 + R(i, seed)) % 1); return <circle key={i} cx={-w / 2 + w * R(i, seed + 1)} cy={-h - 30 + 300 * u} r={2.5} fill="#e8d0b0" opacity={0.6 * getar * (1 - u)} />; })}
    {/* air merembes dari celah bawah ke lantai */}
    {rembes > 0 && <g>
      <path d={halus([[-w / 2, 4], [w / 2, 4], [w / 2 + 40 * rembes, 30 + 160 * rembes], [60, 60 + 260 * rembes], [-80, 40 + 220 * rembes], [-w / 2 - 50 * rembes, 24 + 120 * rembes]])} fill="#1c2a28" opacity={0.8} />
      {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={-w / 2 + 30 + i * 60} cy={20 + 80 * rembes * R(i, 3)} rx={40 * rembes} ry={6} fill="#c8e0d8" opacity={0.3 * rembes} />)}
    </g>}
  </g>);
};

/** jendela berjeruji kayu dengan malam di luar (bulan tipis tertutup awan), tirai kain bergoyang */
export const Jendela: React.FC<{ x: number; y: number; w?: number; h?: number; t: number; c?: string; tepi?: string; terang?: boolean }> = ({ x, y, w = 260, h = 320, t, c = HITAM, tepi = '#ffc27a', terang = false }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-h} width={w} height={h} fill={terang ? '#f0a050' : '#1e2630'} />
    {!terang && <circle cx={w * 0.2} cy={-h * 0.7} r={20} fill="#c8d0d8" opacity={0.35} />}
    {Array.from({ length: 5 }, (_, i) => <rect key={i} x={-w / 2 + (w * (i + 0.5)) / 5 - 7} y={-h} width={14} height={h} fill={c} />)}
    <path d={`M ${-w / 2 - 30} ${-h - 30} L ${w / 2 + 30} ${-h - 30} L ${w / 2 + 30} 20 L ${-w / 2 - 30} 20 Z M ${-w / 2} ${-h} L ${-w / 2} 0 L ${w / 2} 0 L ${w / 2} ${-h} Z`} fill={c} fillRule="evenodd" />
    <path d={`M ${-w / 2 - 30} 20 L ${w / 2 + 30} 20`} stroke={tepi} strokeOpacity={0.45} strokeWidth={4} />
    <path d={`M ${-w / 2} ${-h} Q ${-w / 2 + 40 + 10 * sn(t * 0.9)} ${-h / 2} ${-w / 2 + 20 + 14 * sn(t * 0.7)} 0 L ${-w / 2} 0 Z`} fill={c} opacity={0.9} />
  </g>);

/** foto lama berbingkai di dinding: perempuan berkebaya (istri pertama), sepia, kaca berdebu. (x, y) = tengah, w lebar */
export const FotoLama: React.FC<{ x: number; y: number; w?: number; t: number; c?: string; tepi?: string; miring?: number; seed?: number }> = ({ x, y, w = 300, t, c = HITAM, tepi = '#ffc27a', miring = -3, seed = 0 }) => {
  const id = uid('fl'), h = w * 1.3;
  return (<g transform={`translate(${x} ${y}) rotate(${miring})`}>
    <defs><clipPath id={id}><rect x={-w / 2} y={-h / 2} width={w} height={h} /></clipPath>
      <filter id={id + 's'} x={-w} y={-h} width={w * 2} height={h * 2} filterUnits="userSpaceOnUse"><feColorMatrix type="matrix" values="0.36 0.62 0.15 0 0.04  0.3 0.52 0.13 0 0.02  0.22 0.4 0.1 0 0  0 0 0 1 0" /></filter></defs>
    {/* tali gantung */}
    <path d={`M ${-w * 0.3} ${-h / 2} L 0 ${-h / 2 - 80} L ${w * 0.3} ${-h / 2}`} stroke={c} strokeWidth={4} fill="none" />
    <rect x={-w / 2 - 26} y={-h / 2 - 26} width={w + 52} height={h + 52} fill={c} />
    <g clipPath={`url(#${id})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#c8a878" />
      <g filter={`url(#${id}s)`}>
        <WajahBasah x={0} y={-h * 0.08} s={w / 900} t={0} seed={seed} pucat={0} basah={0} kusut={0.15} kedipan={false} lampu={-1} baju="#3a2a20" keriput={0.05} />
      </g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#6a4a2a" opacity={0.25} />
      {/* bercak dan goresan foto tua */}
      {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={mix(-w / 2, w / 2, R(i, seed + 3))} cy={mix(-h / 2, h / 2, R(i, seed + 4))} r={2 + 6 * R(i, seed + 5)} fill="#3a2410" opacity={0.3} />)}
      <path d={`M ${-w / 2} ${-h * 0.2} L ${w / 2} ${-h * 0.32}`} stroke="#f0e0c0" strokeOpacity={0.3} strokeWidth={2} />
      {/* kilap kaca */}
      <path d={`M ${-w / 2} ${-h / 2 + 40} L ${-w / 2 + 70} ${-h / 2} L ${-w / 2 + 120} ${-h / 2} L ${-w / 2} ${-h / 2 + 100} Z`} fill="#fff4dc" opacity={0.18} />
    </g>
    <rect x={-w / 2 - 26} y={-h / 2 - 26} width={w + 52} height={h + 52} fill="none" stroke={tepi} strokeOpacity={0.35} strokeWidth={4} />
  </g>);
};

/** rak bambu dengan piring seng, kendi dan bakul (isi rumah) */
export const RakPiring: React.FC<{ x: number; y: number; s?: number; c?: string; tepi?: string }> = ({ x, y, s = 1, c = HITAM, tepi = '#ffc27a' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
    {[0, 1, 2].map((i) => <rect key={i} x={-160} y={-i * 170} width={320} height={14} />)}
    {[-1, 1].map((d) => <rect key={d} x={d * 150 - 8} y={-360} width={16} height={380} />)}
    {[-110, -60, -10].map((px, i) => <g key={i}><ellipse cx={px} cy={-60} rx={44} ry={44} /><ellipse cx={px} cy={-60} rx={44} ry={44} fill="none" stroke={tepi} strokeOpacity={0.3} strokeWidth={3} /></g>)}
    <path d="M 60 0 C 40 -40 50 -90 80 -110 L 76 -140 L 104 -140 L 100 -110 C 130 -90 140 -40 120 0 Z" />
    <path d="M -130 -184 L 130 -184 L 110 -260 L -110 -260 Z" />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${-110 + i * 30} -260 l 10 76`} stroke={tepi} strokeOpacity={0.15} strokeWidth={3} />)}
  </g>);

/** rumah papan kampung tampak luar di malam hari: atap limasan genteng, emper, jendela menyala hangat, pohon pisang */
export const RumahLuar: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; terang?: number }> = ({ x, y, s = 1, t, c = HITAM, terang = 1 }) => (
  <g>
    <Pendar x={x + 40 * s} y={y - 260 * s} r={700 * s} t={t} op={0.6 * terang} />
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
      {/* badan rumah */}
      <rect x={-460} y={-480} width={920} height={480} />
      {/* atap limasan */}
      <path d="M -620 -470 L -300 -760 L 300 -760 L 620 -470 Z" />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${-560 + i * 80} -480 L ${-280 + i * 40} -750`} stroke="#000" strokeOpacity={0.35} strokeWidth={4} />)}
      <path d="M -320 -760 L 320 -760" stroke="#000" strokeWidth={18} />
      {/* jendela menyala dua */}
      {[-240, 200].map((jx, i) => <g key={i}><rect x={jx - 80} y={-380} width={160} height={180} fill="#ffb060" opacity={0.85 * terang * kedip(t, i)} />
        {Array.from({ length: 4 }, (_, j) => <rect key={j} x={jx - 80 + j * 40 + 16} y={-380} width={10} height={180} />)}</g>)}
      {/* pintu depan tertutup dengan garis cahaya */}
      <rect x={-50} y={-340} width={100} height={340} fill="#1a0a04" />
      <rect x={46} y={-340} width={4} height={340} fill="#ffb060" opacity={0.6 * terang} />
      {/* emper dan tiang */}
      <path d="M -640 -470 L 640 -470 L 680 -440 L -680 -440 Z" />
      {[-560, -200, 200, 560].map((tx) => <rect key={tx} x={tx - 10} y={-450} width={20} height={450} />)}
      {/* pohon pisang di samping, daun sobek bergoyang */}
      <g transform="translate(-780 0)"><rect x={-20} y={-520} width={40} height={520} />
        {[0, 1, 2, 3, 4].map((i) => { const a = -60 + i * 30 + 6 * sn(t * 0.8 + i); return <g key={i} transform={`translate(0 -500) rotate(${a})`}><path d="M 0 0 Q 140 -60 300 -10 Q 160 30 0 0 Z" />{[0, 1, 2].map((j) => <path key={j} d={`M ${90 + j * 70} -24 l 10 24`} stroke="#000" strokeWidth={6} />)}</g>; })}</g>
    </g>
  </g>);

/** makam desa: gundukan tanah, nisan kayu, pohon kamboja bengkok dengan bunga putih berguguran */
export const Makam: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; tepi?: string; seed?: number }> = ({ x, y, s = 1, t, c = HITAM, tepi = '#ffe0a0', seed = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g fill={c}>
      <path d="M -300 0 Q -280 -90 0 -100 Q 280 -90 300 0 Z" />
      {[-260, 260].map((nx, i) => <g key={i}><path d={`M ${nx - 28} 0 L ${nx - 28} -200 Q ${nx} -240 ${nx + 28} -200 L ${nx + 28} 0 Z`} /><path d={`M ${nx - 28} -200 Q ${nx} -240 ${nx + 28} -200`} stroke={tepi} strokeOpacity={0.4} strokeWidth={4} fill="none" /></g>)}
      {/* kamboja: batang bengkok bercabang tumpul */}
      <path d="M 420 0 C 430 -200 380 -360 420 -520 C 440 -600 520 -640 560 -700 L 580 -690 C 540 -620 470 -560 460 -500 C 520 -560 600 -560 660 -610 L 670 -594 C 600 -540 520 -520 470 -440 C 450 -320 480 -180 470 0 Z" />
      {[[560, -720], [670, -620], [430, -560], [500, -660]].map(([bx, by], i) => <path key={i} d={halus(gumpalan(bx, by, 90, 50, 12, seed + i, 0.3))} />)}
    </g>
    {/* bunga kamboja putih kekuningan di ujung cabang dan yang berguguran pelan */}
    {Array.from({ length: 14 }, (_, i) => { const bx = mix(380, 720, R(i, seed + 2)), by = mix(-760, -560, R(i, seed + 3)); return <circle key={i} cx={bx} cy={by} r={9} fill="#f4ecd8" opacity={0.85} />; })}
    {Array.from({ length: 5 }, (_, i) => { const u = ((t * 0.12 + i * 0.21) % 1); return <ellipse key={`g${i}`} cx={mix(560, 200, u) + 40 * sn(t * 1.3 + i)} cy={mix(-640, -10, u)} rx={8} ry={5} fill="#f4ecd8" opacity={0.8 * (1 - u * 0.5)} transform={`rotate(${t * 90 + i * 40} ${mix(560, 200, u)} ${mix(-640, -10, u)})`} />; })}
    {/* taburan bunga di atas gundukan */}
    {Array.from({ length: 16 }, (_, i) => <circle key={`t${i}`} cx={mix(-220, 220, R(i, seed + 7))} cy={-60 - 30 * R(i, seed + 8)} r={6} fill="#e8d8c0" opacity={0.6} />)}
  </g>);

/** gelang perak berukir (ECU/CU), rambut panjang basah melilit, air menetes */
export const GelangRambut: React.FC<{ x: number; y: number; s?: number; t: number; lilit?: number; tepi?: string; ayun?: number }> = ({ x, y, s = 1, t, lilit = 1, tepi = '#ffd8a0', ayun = 0 }) => {
  const id = uid('gl'), a = 8 * sn(t * 1.4) * (1 + ayun);
  return (<g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <defs><linearGradient id={id} x1="-200" y1="0" x2="200" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#5a5048" /><stop offset="0.3" stopColor="#e8e0d0" /><stop offset="0.5" stopColor="#8a8078" /><stop offset="0.8" stopColor="#f4ece0" /><stop offset="1" stopColor="#4a4038" /></linearGradient></defs>
    {/* tali pancing dan kail dari atas */}
    <path d="M 0 -900 L 0 -230" stroke="#e8e0d0" strokeOpacity={0.6} strokeWidth={3} />
    <path d="M 0 -230 L 0 -150 Q 0 -100 -40 -110 Q -60 -116 -56 -140" stroke="#c8c0b8" strokeWidth={7} fill="none" />
    {/* gelang: cincin tebal dilihat miring, ukiran bunga */}
    <ellipse cx={0} cy={0} rx={200} ry={70} fill="none" stroke={`url(#${id})`} strokeWidth={34} />
    {Array.from({ length: 18 }, (_, i) => { const an = (i / 18) * Math.PI * 2, px = Math.cos(an) * 200, py = Math.sin(an) * 70; return <g key={i}><circle cx={px} cy={py} r={7} fill="#2a2420" opacity={0.6} /><path d={`M ${px - 8} ${py - 6} q 8 -10 16 0`} stroke="#fff8e8" strokeWidth={2} fill="none" opacity={0.7} /></g>; })}
    <path d="M -150 -40 Q 0 -80 150 -40" stroke="#fffbf0" strokeWidth={5} fill="none" opacity={0.75} />
    {/* rambut panjang basah melilit gelang lalu menjuntai jauh ke bawah */}
    {Array.from({ length: 16 }, (_, i) => { const o = (i - 8) * 6, sw = 18 * sn(t * 0.9 + i * 0.5);
      return <g key={i} opacity={lilit}>
        <path d={`M ${-40 + o} -160 C ${-260 + o} -60 ${-180 + o} 90 ${40 + o} 70 C ${240 + o} 50 ${220 + o} -80 ${60 + o} -60`} stroke="#0a0504" strokeWidth={3 + 2 * R(i, 2)} fill="none" />
        <path d={`M ${30 + o} 70 C ${20 + o + sw} 300 ${-20 + o - sw} 600 ${10 + o + sw * 1.5} ${900 + 120 * R(i, 3)}`} stroke="#0a0504" strokeWidth={2.4 + 2 * R(i, 4)} fill="none" />
      </g>; })}
    {[0, 1, 2, 3].map((i) => { const u = ((t * 0.8 + i * 0.27) % 1); return <ellipse key={`t${i}`} cx={-30 + i * 22} cy={120 + 900 * u * u} rx={6} ry={11} fill="#e8f0ec" opacity={0.75 * (1 - u)} />; })}
  </g>);
};
