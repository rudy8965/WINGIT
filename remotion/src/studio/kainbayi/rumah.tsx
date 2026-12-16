import React from 'react';
import { W, H, R, sn, cl, mix, uid, kedip, rad } from '../visual/alat';
import { Pendar, Api } from '../visual/cahaya';
import { hembus, kibar } from '../angin';
import { HITAM, halus } from './alam';

// RUMAH DAN BENDA BARU untuk video "Kain Bayi Jangan Dibiarkan di Luar Saat Maghrib".
// Rumah papan kampung (atap pelana genteng, teras bertiang, pintu kayu, jendela berdaun), dinding bilik bambu,
// tikar pandan, tumpukan pakaian, ayunan bayi kain (gantung dari blandar dengan per), boks bayi kayu, pelita kaleng
// (api berkedip dari visual/cahaya), tungku tanah liat dengan panci dan uap, gentong, rak piring, penggilingan padi,
// karung, makam bayi. Semua digambar baru di file ini.

type Pt = [number, number];

/** rumah papan kampung tampak luar. (x, y) = tengah bawah. lampu 0..1 = jendela/pintu menyala dari dalam (malam),
 *  pintu 0..1 = daun pintu terbuka, sisiPintu = posisi pintu relatif tengah (satuan rumah). */
export const RumahPapan: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; lampu?: number; pintu?: number; tirai?: boolean; seed?: number; lx?: number }> = ({ x, y, s = 1, t, c = HITAM, lampu = 0, pintu = 0, tirai = true, seed = 0, lx }) => {
  const w = 620 * s, hw = 300 * s, hr = 250 * s, id = uid('rp'), px = x - 40 * s, pw = 92 * s, ph = 200 * s;
  const jendela = [x - 210 * s, x + 150 * s];
  const nyala = lampu > 0 ? lampu * kedip(t, seed + 2) : 0;
  return (<g>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd890" /><stop offset="1" stopColor="#e08a40" /></linearGradient></defs>
    {/* badan rumah + papan */}
    <rect x={x - w / 2} y={y - hw} width={w} height={hw} fill={c} />
    {Array.from({ length: 26 }, (_, i) => <rect key={i} x={x - w / 2 + i * w / 26} y={y - hw} width={1.6 * s} height={hw} fill="#000" opacity={0.5} />)}
    {/* atap pelana genteng */}
    <path d={`M ${x - w / 2 - 70 * s} ${y - hw + 12 * s} L ${x - w * 0.22} ${y - hw - hr} L ${x + w * 0.22} ${y - hw - hr} L ${x + w / 2 + 70 * s} ${y - hw + 12 * s} Z`} fill={c} />
    {Array.from({ length: 9 }, (_, i) => { const u = (i + 1) / 10; return <path key={i} d={`M ${mix(x - w / 2 - 70 * s, x - w * 0.22, u)} ${mix(y - hw + 12 * s, y - hw - hr, u)} L ${mix(x + w / 2 + 70 * s, x + w * 0.22, u)} ${mix(y - hw + 12 * s, y - hw - hr, u)}`} stroke="#000" strokeOpacity={0.4} strokeWidth={2 * s} />; })}
    <path d={`M ${x - w * 0.22 - 10 * s} ${y - hw - hr - 6 * s} L ${x + w * 0.22 + 10 * s} ${y - hw - hr - 6 * s}`} stroke={c} strokeWidth={14 * s} />
    {/* teras: tiang + emper */}
    <path d={`M ${x - w / 2 - 90 * s} ${y - hw + 40 * s} L ${x + w / 2 + 90 * s} ${y - hw + 40 * s} L ${x + w / 2 + 60 * s} ${y - hw + 8 * s} L ${x - w / 2 - 60 * s} ${y - hw + 8 * s} Z`} fill={c} />
    {[-1, -0.4, 0.4, 1].map((u, i) => <rect key={i} x={x + u * (w / 2 + 70 * s) - 7 * s} y={y - hw + 40 * s} width={14 * s} height={hw - 40 * s} fill={c} />)}
    <rect x={x - w / 2 - 90 * s} y={y - 18 * s} width={w + 180 * s} height={18 * s} fill={c} />
    {/* jendela */}
    {jendela.map((jx, i) => <g key={i}>
      <rect x={jx - 44 * s} y={y - hw + 80 * s} width={88 * s} height={100 * s} fill={nyala > 0 ? `url(#${id})` : '#1a0c08'} opacity={nyala > 0 ? 0.25 + 0.75 * nyala : 1} />
      {tirai && nyala > 0 && <path d={`M ${jx - 44 * s} ${y - hw + 80 * s} L ${jx + 44 * s} ${y - hw + 80 * s} L ${jx + 44 * s} ${y - hw + 110 * s} Q ${jx} ${y - hw + 96 * s + 6 * s * sn(t * 0.8 + i)} ${jx - 44 * s} ${y - hw + 110 * s} Z`} fill={c} opacity={0.8} />}
      <path d={`M ${jx} ${y - hw + 80 * s} L ${jx} ${y - hw + 180 * s} M ${jx - 44 * s} ${y - hw + 130 * s} L ${jx + 44 * s} ${y - hw + 130 * s}`} stroke={c} strokeWidth={5 * s} />
      <rect x={jx - 52 * s} y={y - hw + 72 * s} width={104 * s} height={116 * s} fill="none" stroke={c} strokeWidth={8 * s} />
      {nyala > 0 && <Pendar x={jx} y={y - hw + 130 * s} r={160 * s} c="#ffb860" t={t} seed={seed + i} op={nyala * 0.6} />}
    </g>)}
    {/* pintu */}
    <rect x={px - pw / 2} y={y - ph} width={pw} height={ph} fill={nyala > 0 ? `url(#${id})` : '#140806'} opacity={nyala > 0 && pintu > 0 ? 0.3 + 0.7 * nyala : 1} />
    <path d={`M ${px - pw / 2} ${y - ph} L ${px - pw / 2 + pw * (1 - pintu * 0.85)} ${y - ph - 6 * s * pintu} L ${px - pw / 2 + pw * (1 - pintu * 0.85)} ${y + 4 * s * pintu} L ${px - pw / 2} ${y} Z`} fill={c} />
    <rect x={px - pw / 2 - 8 * s} y={y - ph - 8 * s} width={pw + 16 * s} height={ph + 8 * s} fill="none" stroke={c} strokeWidth={8 * s} />
    {/* bangku teras + sapu lidi + gentong */}
    <rect x={x + 60 * s} y={y - 60 * s} width={140 * s} height={10 * s} fill={c} /><rect x={x + 66 * s} y={y - 50 * s} width={8 * s} height={50 * s} fill={c} /><rect x={x + 186 * s} y={y - 50 * s} width={8 * s} height={50 * s} fill={c} />
    <path d={`M ${x - w / 2 - 50 * s} ${y} L ${x - w / 2 - 40 * s} ${y - 160 * s}`} stroke={c} strokeWidth={4 * s} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${x - w / 2 - 40 * s} ${y - 150 * s} l ${(i - 4) * 4 * s} ${-60 * s}`} stroke={c} strokeWidth={1.6 * s} />)}
    <path d={halus([[x - w / 2 - 20 * s, y], [x - w / 2 - 30 * s, y - 50 * s], [x - w / 2 + 10 * s, y - 80 * s], [x - w / 2 + 50 * s, y - 50 * s], [x - w / 2 + 40 * s, y]])} fill={c} />
  </g>);
};

/** dinding bilik (anyaman bambu) dalam rumah, disinari cahaya dari (lx, ly). Diisi pola anyaman kepang. */
export const DindingBilik: React.FC<{ x0?: number; y0?: number; x1?: number; y1?: number; lx: number; ly: number; t: number; terang?: [string, string, string]; r?: number; seed?: number }> = ({ x0 = -200, y0 = -200, x1 = W + 200, y1 = H, lx, ly, t, terang = ['#f2b870', '#a05a2c', '#2e1408'], r = 1100, seed = 0 }) => {
  const id = uid('db'), k = kedip(t, seed);
  return (<g>
    <defs>
      <radialGradient id={id} cx={lx} cy={ly} r={r * (0.98 + 0.02 * k)} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={terang[0]} /><stop offset="0.45" stopColor={terang[1]} /><stop offset="1" stopColor={terang[2]} /></radialGradient>
      <pattern id={id + 'p'} x={0} y={0} width={36} height={36} patternUnits="userSpaceOnUse">
        <rect width={36} height={36} fill="#000" opacity={0} />
        <path d="M 0 4 L 18 4 M 18 22 L 36 22 M 4 18 L 4 36 M 22 0 L 22 18" stroke="#000" strokeOpacity={0.28} strokeWidth={6} />
        <path d="M 0 9 L 18 9 M 18 27 L 36 27 M 9 18 L 9 36 M 27 0 L 27 18" stroke="#fff" strokeOpacity={0.07} strokeWidth={2} />
      </pattern>
    </defs>
    <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={`url(#${id})`} />
    <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={`url(#${id}p)`} />
  </g>);
};

/** tiang kayu dan blandar (balok atas) bagian dalam rumah */
export const Rangka: React.FC<{ tiang: number[]; yAtas: number; yLantai: number; c?: string }> = ({ tiang, yAtas, yLantai, c = HITAM }) => (<g fill={c}>
  <rect x={-200} y={yAtas - 34} width={W + 400} height={34} />
  {tiang.map((x, i) => <g key={i}><rect x={x - 20} y={yAtas} width={40} height={yLantai - yAtas} /><path d={`M ${x - 20} ${yAtas + 60} L ${x - 90} ${yAtas} L ${x - 70} ${yAtas} L ${x - 20} ${yAtas + 34} Z M ${x + 20} ${yAtas + 60} L ${x + 90} ${yAtas} L ${x + 70} ${yAtas} L ${x + 20} ${yAtas + 34} Z`} /></g>)}
</g>);

/** lantai: tanah padat atau semen kusam, menggelap ke depan, dengan pantulan cahaya lampu */
export const Lantai: React.FC<{ y: number; lx: number; c?: string; terang?: string }> = ({ y, lx, c = '#160a06', terang = '#c8803e' }) => {
  const id = uid('lt');
  return (<g>
    <defs><radialGradient id={id} cx={lx} cy={y} r={700} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={terang} stopOpacity={0.5} /><stop offset="1" stopColor={terang} stopOpacity={0} /></radialGradient></defs>
    <rect x={-200} y={y} width={W + 400} height={H - y + 200} fill={c} />
    <rect x={-200} y={y} width={W + 400} height={H - y + 200} fill={`url(#${id})`} />
  </g>);
};

/** tikar pandan bergaris di lantai (perspektif) */
export const Tikar: React.FC<{ x: number; y: number; w: number; d: number; c?: string; terang?: number }> = ({ x, y, w, d, c = '#7a5030', terang = 0.6 }) => (<g>
  <path d={`M ${x - w / 2} ${y} L ${x + w / 2} ${y} L ${x + w / 2 + d * 0.25} ${y + d} L ${x - w / 2 - d * 0.25} ${y + d} Z`} fill={c} opacity={terang} />
  {Array.from({ length: 12 }, (_, i) => { const u = (i + 0.5) / 12; return <path key={i} d={`M ${x - w / 2 + u * w} ${y} L ${x - w / 2 - d * 0.25 + u * (w + d * 0.5)} ${y + d}`} stroke="#3a2010" strokeOpacity={0.5} strokeWidth={3} />; })}
  <path d={`M ${x - w / 2} ${y} L ${x + w / 2} ${y}`} stroke="#c89060" strokeOpacity={0.5} strokeWidth={3} />
</g>);

/** tumpukan pakaian terlipat (dan selembar di atas) */
export const TumpukanBaju: React.FC<{ x: number; y: number; s?: number; c?: string; lx?: number }> = ({ x, y, s = 1, c = HITAM, lx = 0 }) => (<g>
  {[['#d8c4a4', 0], ['#b89a78', -18], ['#e4d4b8', -36], ['#a88a6a', -54], ['#d4c0a0', -72]].map(([col, dy], i) => <g key={i}>
    <path d={`M ${x - 80 * s + (i % 2) * 6 * s} ${y + (dy as number) * s} L ${x + 80 * s + (i % 2) * 6 * s} ${y + (dy as number) * s} Q ${x + 86 * s} ${y + ((dy as number) - 9) * s} ${x + 78 * s} ${y + ((dy as number) - 18) * s} L ${x - 78 * s} ${y + ((dy as number) - 18) * s} Q ${x - 86 * s} ${y + ((dy as number) - 9) * s} ${x - 80 * s} ${y + (dy as number) * s} Z`} fill={col as string} opacity={0.85} />
    <path d={`M ${x - 80 * s} ${y + (dy as number) * s} L ${x + 80 * s} ${y + (dy as number) * s}`} stroke={c} strokeOpacity={0.6} strokeWidth={2 * s} />
  </g>)}
  <rect x={x - 82 * s} y={y - 2 * s} width={164 * s} height={6 * s} fill={c} opacity={0.6} />
</g>);

/** ayunan bayi kain: tali dari blandar lewat per besi, kain sarung membentuk kantung, bayi di dalam (kepala kecil terlihat).
 *  ayun = sudut ayun (derajat), (x, yAtas) = kait di blandar, panjang = tali. */
export const AyunanBayi: React.FC<{ x: number; yAtas: number; panjang?: number; s?: number; t: number; ayun?: number; c?: string; kain?: string; kosong?: boolean; lx?: number; ly?: number }> = ({ x, yAtas, panjang = 520, s = 1, t, ayun = 0, c = HITAM, kain = '#8a5a3e', kosong = false, lx = 0, ly = 0 }) => {
  const per = 8 + 4 * Math.abs(sn(t * 1.6)), py = yAtas + panjang * s, id = uid('ay');
  return (<g>
    <path d={`M ${x} ${yAtas} L ${x} ${yAtas + 30 * s}`} stroke={c} strokeWidth={4 * s} />
    <path d={Array.from({ length: 9 }, (_, i) => `${i ? 'L' : 'M'} ${x + (i % 2 ? 8 : -8) * s} ${yAtas + 30 * s + i * per * s * 0.6}`).join(' ')} stroke={c} strokeWidth={3 * s} fill="none" />
    <g transform={`rotate(${ayun} ${x} ${yAtas + 80 * s})`}>
      <path d={`M ${x} ${yAtas + 80 * s} L ${x - 110 * s} ${py - 60 * s} M ${x} ${yAtas + 80 * s} L ${x + 110 * s} ${py - 60 * s}`} stroke={c} strokeWidth={3 * s} />
      <rect x={x - 130 * s} y={py - 66 * s} width={260 * s} height={10 * s} rx={5 * s} fill={c} />
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={kain} /><stop offset={lx > x ? 0.2 : 0.8} stopColor="#3a1e12" /><stop offset="1" stopColor={kain} /></linearGradient></defs>
      <path d={`M ${x - 128 * s} ${py - 60 * s} Q ${x - 140 * s} ${py + 60 * s} ${x} ${py + 80 * s} Q ${x + 140 * s} ${py + 60 * s} ${x + 128 * s} ${py - 60 * s} Z`} fill={`url(#${id})`} />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${x - 110 * s + i * 44 * s} ${py - 56 * s} Q ${x - 100 * s + i * 40 * s} ${py + 10 * s} ${x - 60 * s + i * 24 * s} ${py + 60 * s}`} stroke="#000" strokeOpacity={0.3} strokeWidth={3 * s} fill="none" />)}
      {[0.25, 0.5, 0.75].map((u, i) => <path key={'m' + i} d={`M ${x - 130 * s} ${py - 30 * s + i * 30 * s} Q ${x} ${py - 10 * s + i * 36 * s} ${x + 130 * s} ${py - 30 * s + i * 30 * s}`} stroke="#d8a070" strokeOpacity={0.25} strokeWidth={6 * s} fill="none" />)}
      {!kosong && <g><circle cx={x - 40 * s} cy={py - 66 * s} r={20 * s} fill={c} /><path d={`M ${x - 56 * s} ${py - 78 * s} q 16 ${-8 * s} 30 0`} stroke={c} strokeWidth={3 * s} fill="none" /></g>}
    </g>
  </g>);
};

/** boks bayi kayu berjeruji, kasur dan bantal kecil, kelambu tipis menjuntai. isi: 'bayi' | 'kosong' | 'kain' */
export const BoksBayi: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; isi?: 'bayi' | 'kosong' | 'kain'; lx?: number; ly?: number; kelambu?: number }> = ({ x, y, s = 1, t, c = HITAM, isi = 'bayi', lx = 0, ly = 0, kelambu = 1 }) => {
  const w = 420 * s, h = 300 * s, id = uid('bx');
  return (<g>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0e0c0" stopOpacity={0.35} /><stop offset="1" stopColor="#f0e0c0" stopOpacity={0.05} /></linearGradient></defs>
    {kelambu > 0 && <path d={`M ${x - w * 0.55} ${y - h - 200 * s} Q ${x} ${y - h - 260 * s} ${x + w * 0.55} ${y - h - 200 * s} L ${x + w * 0.6 + 10 * s * sn(t * 0.7)} ${y - h * 0.4} L ${x - w * 0.6 + 10 * s * sn(t * 0.6 + 1)} ${y - h * 0.4} Z`} fill={`url(#${id})`} opacity={kelambu} />}
    <rect x={x - w / 2} y={y - h * 0.55} width={w} height={40 * s} fill="#e8d8bc" opacity={0.4} />
    {isi === 'bayi' && <g><ellipse cx={x - 40 * s} cy={y - h * 0.58} rx={110 * s} ry={30 * s} fill="#d8c4a4" opacity={0.7} /><circle cx={x - 130 * s} cy={y - h * 0.62} r={26 * s} fill={c} /></g>}
    {isi === 'kain' && <path d={`M ${x - 140 * s} ${y - h * 0.56} Q ${x - 60 * s} ${y - h * 0.66} ${x + 20 * s} ${y - h * 0.58} L ${x + 60 * s} ${y - h * 0.52} L ${x - 150 * s} ${y - h * 0.5} Z`} fill="#f4ecd8" />}
    <g fill={c}>
      <rect x={x - w / 2} y={y - h} width={w} height={16 * s} /><rect x={x - w / 2} y={y - h * 0.5} width={w} height={20 * s} />
      <rect x={x - w / 2 - 10 * s} y={y - h - 20 * s} width={22 * s} height={h + 20 * s} /><rect x={x + w / 2 - 12 * s} y={y - h - 20 * s} width={22 * s} height={h + 20 * s} />
      {Array.from({ length: 11 }, (_, i) => <rect key={i} x={x - w / 2 + (i + 1) * w / 12 - 3 * s} y={y - h} width={7 * s} height={h * 0.5} />)}
      <rect x={x - w / 2 + 20 * s} y={y - h * 0.3} width={w - 40 * s} height={10 * s} />
    </g>
  </g>);
};

/** pelita kaleng dengan sumbu dan api asli berkedip (visual/cahaya Api), di atas paku dinding atau rak. */
export const Pelita: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; seed?: number; pendar?: number; angin?: number; nyala?: number }> = ({ x, y, s = 1, t, c = HITAM, seed = 0, pendar = 1, angin = 0, nyala = 1 }) => (<g>
  {pendar > 0 && nyala > 0 && <Pendar x={x} y={y - 70 * s} r={700 * s * pendar} t={t} seed={seed} op={nyala} />}
  <g fill={c}>
    <path d={`M ${x - 26 * s} ${y} L ${x - 22 * s} ${y - 46 * s} Q ${x} ${y - 54 * s} ${x + 22 * s} ${y - 46 * s} L ${x + 26 * s} ${y} Z`} />
    <rect x={x - 5 * s} y={y - 60 * s} width={10 * s} height={14 * s} />
    <path d={`M ${x + 24 * s} ${y - 36 * s} q ${22 * s} ${4 * s} ${16 * s} ${26 * s}`} stroke={c} strokeWidth={5 * s} fill="none" />
    <rect x={x - 34 * s} y={y} width={68 * s} height={8 * s} />
  </g>
  <path d={`M ${x - 18 * s} ${y - 40 * s} Q ${x} ${y - 46 * s} ${x + 18 * s} ${y - 40 * s}`} stroke="#ffcf8a" strokeOpacity={0.6} strokeWidth={2 * s} fill="none" />
  {nyala > 0 && <Api x={x} y={y - 60 * s} h={38 * s * nyala} t={t} seed={seed} angin={angin} />}
  {nyala > 0 && pendar > 0 && <Pendar x={x} y={y - 74 * s} r={70 * s} c="#fff0c0" t={t} seed={seed + 1} op={0.9 * nyala} />}
</g>);

/** tungku tanah liat dua lubang, api di mulut tungku, panci dan wajan, uap mengepul; kayu bakar di depan */
export const Tungku: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; seed?: number; uap?: number; api?: number }> = ({ x, y, s = 1, t, c = HITAM, seed = 0, uap = 1, api = 1 }) => {
  const id = uid('tk');
  return (<g>
    {api > 0 && <Pendar x={x - 30 * s} y={y - 70 * s} r={420 * s} t={t} seed={seed} op={0.8 * api} />}
    <g fill={c}>
      <path d={`M ${x - 220 * s} ${y} L ${x - 200 * s} ${y - 150 * s} L ${x + 200 * s} ${y - 150 * s} L ${x + 220 * s} ${y} Z`} />
      <path d={`M ${x - 90 * s} ${y - 150 * s} Q ${x - 90 * s} ${y - 240 * s} ${x - 20 * s} ${y - 250 * s} L ${x + 30 * s} ${y - 250 * s} Q ${x + 100 * s} ${y - 240 * s} ${x + 100 * s} ${y - 150 * s} Z`} />
      <rect x={x - 110 * s} y={y - 268 * s} width={220 * s} height={20 * s} rx={8 * s} />
      <path d={`M ${x - 110 * s} ${y - 260 * s} l ${-30 * s} ${-10 * s} M ${x + 110 * s} ${y - 260 * s} l ${30 * s} ${-10 * s}`} stroke={c} strokeWidth={8 * s} />
      <path d={`M ${x + 120 * s} ${y - 150 * s} Q ${x + 190 * s} ${y - 150 * s} ${x + 200 * s} ${y - 190 * s} L ${x + 110 * s} ${y - 190 * s} Z`} />
      <path d={`M ${x + 200 * s} ${y - 180 * s} l ${70 * s} ${-60 * s}`} stroke={c} strokeWidth={6 * s} />
      {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${x - 220 * s + i * 30 * s} ${y + 10 * s} L ${x - 30 * s + i * 8 * s} ${y - 40 * s + i * 4 * s}`} stroke={c} strokeWidth={14 * s} strokeLinecap="round" />)}
    </g>
    <path d={`M ${x - 80 * s} ${y - 120 * s} Q ${x - 30 * s} ${y - 150 * s} ${x + 20 * s} ${y - 120 * s} L ${x + 20 * s} ${y - 40 * s} L ${x - 80 * s} ${y - 40 * s} Z`} fill="#2a0e04" />
    {api > 0 && <g><path d={`M ${x - 80 * s} ${y - 40 * s} Q ${x - 30 * s} ${y - 70 * s} ${x + 20 * s} ${y - 40 * s} Z`} fill="#c84a14" opacity={0.7 * api * kedip(t, seed)} />
      <Api x={x - 50 * s} y={y - 44 * s} h={50 * s * api} t={t} seed={seed + 3} /><Api x={x - 15 * s} y={y - 46 * s} h={38 * s * api} t={t} seed={seed + 7} angin={0.2} />
      {Array.from({ length: 4 }, (_, i) => <circle key={i} cx={x - 60 * s + 25 * i * s} cy={y - 44 * s} r={5 * s} fill="#ffb040" opacity={0.5 + 0.4 * sn(t * 3 + i)} />)}</g>}
    {uap > 0 && <g style={{ mixBlendMode: 'screen' }}><defs><filter id={id} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={14 * s} /></filter></defs>
      <g filter={`url(#${id})`} fill="#e8c8a8">{Array.from({ length: 8 }, (_, i) => { const u = ((t * 0.35 + i / 8) % 1); return <ellipse key={i} cx={x + 5 * s + 40 * s * sn(u * 5 + i) * u} cy={y - 280 * s - u * 380 * s} rx={(30 + 60 * u) * s} ry={(20 + 40 * u) * s} opacity={uap * 0.35 * (1 - u)} />; })}</g></g>}
  </g>);
};

/** rak piring bambu dan gentong air di dapur */
export const RakDapur: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = HITAM }) => (<g fill={c}>
  <rect x={x - 120 * s} y={y - 420 * s} width={10 * s} height={420 * s} /><rect x={x + 110 * s} y={y - 420 * s} width={10 * s} height={420 * s} />
  {[0.15, 0.45, 0.75].map((u, i) => <g key={i}><rect x={x - 120 * s} y={y - 420 * s * u - 8 * s} width={240 * s} height={8 * s} />
    {Array.from({ length: 5 }, (_, j) => <ellipse key={j} cx={x - 90 * s + j * 45 * s} cy={y - 420 * s * u - 30 * s} rx={8 * s} ry={24 * s} />)}</g>)}
  <path d={halus([[x + 170 * s, y], [x + 150 * s, y - 90 * s], [x + 175 * s, y - 170 * s], [x + 265 * s, y - 170 * s], [x + 290 * s, y - 90 * s], [x + 270 * s, y]])} />
  <rect x={x + 160 * s} y={y - 186 * s} width={120 * s} height={18 * s} rx={8 * s} />
</g>);

/** jendela dari dalam: kusen kayu dengan daun terbuka, tirai kain bergoyang. Isi (pemandangan luar) dirender oleh pemanggil di dalam lubang. */
export const JendelaDalam: React.FC<{ x: number; y: number; w: number; h: number; t: number; c?: string; tirai?: number; children?: React.ReactNode; teralis?: boolean }> = ({ x, y, w, h, t, c = HITAM, tirai = 1, children, teralis = true }) => {
  const id = uid('jd'), g = hembus(t, x, 0.2, 2);
  return (<g>
    <defs><clipPath id={id}><rect x={x - w / 2} y={y - h} width={w} height={h} /></clipPath></defs>
    <g clipPath={`url(#${id})`}>{children}</g>
    <g fill={c}>
      <rect x={x - w / 2 - 26} y={y - h - 26} width={w + 52} height={26} /><rect x={x - w / 2 - 26} y={y} width={w + 52} height={30} />
      <rect x={x - w / 2 - 26} y={y - h} width={26} height={h} /><rect x={x + w / 2} y={y - h} width={26} height={h} />
      {teralis && Array.from({ length: 3 }, (_, i) => <rect key={i} x={x - w / 2 + (i + 1) * w / 4 - 4} y={y - h} width={8} height={h} />)}
      <path d={`M ${x - w / 2 - 26} ${y - h} L ${x - w / 2 - 26 - w * 0.32} ${y - h + 30} L ${x - w / 2 - 26 - w * 0.32} ${y + 20} L ${x - w / 2 - 26} ${y} Z`} />
      <path d={`M ${x + w / 2 + 26} ${y - h} L ${x + w / 2 + 26 + w * 0.32} ${y - h + 30} L ${x + w / 2 + 26 + w * 0.32} ${y + 20} L ${x + w / 2 + 26} ${y} Z`} />
    </g>
    {tirai > 0 && <path d={`M ${x - w / 2} ${y - h} L ${x - w / 2 + w * 0.3} ${y - h} Q ${x - w / 2 + w * 0.22 + 10 * g} ${y - h * 0.5} ${x - w / 2 + w * 0.12 + 18 * g} ${y - h * 0.15} Q ${x - w / 2 + 12 * g} ${y - h * 0.1} ${x - w / 2} ${y - h * 0.08} Z`} fill="#5a2a18" opacity={0.85 * tirai} />}
  </g>);
};

/** gudang penggilingan padi: atap seng miring, rangka kayu, mesin giling, tumpukan karung, cerobong berasap */
export const Penggilingan: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; seed?: number }> = ({ x, y, s = 1, t, c = HITAM, seed = 0 }) => {
  const id = uid('pg');
  return (<g fill={c}>
    <path d={`M ${x - 420 * s} ${y - 300 * s} L ${x + 380 * s} ${y - 380 * s} L ${x + 400 * s} ${y - 350 * s} L ${x - 400 * s} ${y - 270 * s} Z`} />
    {[-380, -120, 140, 360].map((dx, i) => <rect key={i} x={x + dx * s - 10 * s} y={y - 340 * s + i * 6 * s} width={20 * s} height={340 * s - i * 6 * s} />)}
    <rect x={x - 60 * s} y={y - 220 * s} width={180 * s} height={220 * s} rx={10 * s} /><path d={`M ${x - 20 * s} ${y - 220 * s} L ${x + 20 * s} ${y - 300 * s} L ${x + 80 * s} ${y - 300 * s} L ${x + 100 * s} ${y - 220 * s} Z`} />
    <circle cx={x - 110 * s} cy={y - 120 * s} r={60 * s} fill="none" stroke={c} strokeWidth={12 * s} />
    <g transform={`rotate(${t * 180} ${x - 110 * s} ${y - 120 * s})`}>{[0, 60, 120].map((a) => <rect key={a} x={x - 114 * s} y={y - 178 * s} width={8 * s} height={116 * s} transform={`rotate(${a} ${x - 110 * s} ${y - 120 * s})`} />)}</g>
    <path d={`M ${x - 110 * s} ${y - 180 * s} L ${x + 30 * s} ${y - 200 * s}`} stroke={c} strokeWidth={4 * s} />
    {Array.from({ length: 9 }, (_, i) => { const kx = x + 200 * s + (i % 4) * 58 * s + (Math.floor(i / 4) % 2) * 28 * s, ky = y - Math.floor(i / 4) * 50 * s; return <path key={i} d={halus([[kx - 30 * s, ky], [kx - 34 * s, ky - 30 * s], [kx - 22 * s, ky - 52 * s], [kx + 22 * s, ky - 52 * s], [kx + 34 * s, ky - 30 * s], [kx + 30 * s, ky]])} />; })}
    <rect x={x + 290 * s} y={y - 560 * s} width={24 * s} height={220 * s} />
    <defs><filter id={id} x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation={12 * s} /></filter></defs>
    <g filter={`url(#${id})`} fill="#8a6050">{Array.from({ length: 6 }, (_, i) => { const u = (t * 0.2 + i / 6) % 1; return <ellipse key={i} cx={x + 302 * s + 120 * s * u} cy={y - 580 * s - 240 * s * u} rx={(20 + 50 * u) * s} ry={(16 + 30 * u) * s} opacity={0.5 * (1 - u)} />; })}</g>
  </g>);
};

/** karung beras dipikul (dipakai di tangan tokoh) */
export const Karung: React.FC<{ s?: number; c?: string }> = ({ s = 1, c = HITAM }) => <path d={halus([[-60 * s, 20 * s], [-70 * s, -20 * s], [-40 * s, -50 * s], [40 * s, -55 * s], [72 * s, -20 * s], [60 * s, 22 * s]])} fill={c} />;

/** makam kecil bayi: gundukan tanah, dua nisan kayu kecil, kain putih tersampir, bunga kamboja gugur */
export const MakamBayi: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; kain?: boolean; lx?: number }> = ({ x, y, s = 1, t, c = HITAM, kain = true, lx = 0 }) => (<g>
  <path d={halus([[x - 200 * s, y], [x - 170 * s, y - 40 * s], [x, y - 58 * s], [x + 170 * s, y - 40 * s], [x + 200 * s, y]])} fill={c} />
  <path d={`M ${x - 150 * s} ${y - 40 * s} L ${x - 148 * s} ${y - 150 * s} L ${x - 136 * s} ${y - 166 * s} L ${x - 124 * s} ${y - 150 * s} L ${x - 122 * s} ${y - 40 * s} Z M ${x + 124 * s} ${y - 40 * s} L ${x + 126 * s} ${y - 120 * s} L ${x + 138 * s} ${y - 134 * s} L ${x + 150 * s} ${y - 120 * s} L ${x + 152 * s} ${y - 40 * s} Z`} fill={c} />
  {kain && <g>
    <path d={`M ${x - 140 * s} ${y - 162 * s} Q ${x - 150 * s} ${y - 120 * s} ${x - 160 * s + 3 * s * sn(t * 1.2)} ${y - 84 * s} Q ${x - 152 * s} ${y - 78 * s} ${x - 146 * s} ${y - 88 * s} Q ${x - 138 * s} ${y - 76 * s} ${x - 128 * s} ${y - 92 * s} Q ${x - 120 * s} ${y - 84 * s} ${x - 112 * s + 3 * s * sn(t * 1.4)} ${y - 96 * s} Q ${x - 122 * s} ${y - 130 * s} ${x - 130 * s} ${y - 162 * s} Z`} fill="#efe4cc" opacity={0.92} />
    <path d={`M ${x - 140 * s} ${y - 150 * s} L ${x - 150 * s} ${y - 92 * s} M ${x - 133 * s} ${y - 150 * s} L ${x - 132 * s} ${y - 90 * s}`} stroke="#a89878" strokeWidth={1.4 * s} fill="none" opacity={0.7} />
  </g>}
  {Array.from({ length: 7 }, (_, i) => { const fx = x - 120 * s + R(i, 4) * 240 * s, fy = y - 30 * s - 20 * R(i, 5) * s; return <g key={i}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={fx + Math.cos(rad(a)) * 6 * s} cy={fy + Math.sin(rad(a)) * 4 * s} rx={5 * s} ry={3 * s} fill="#f0e0c8" opacity={0.8} />)}<circle cx={fx} cy={fy} r={2.5 * s} fill="#e8b040" /></g>; })}
</g>);
