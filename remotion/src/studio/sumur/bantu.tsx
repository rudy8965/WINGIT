import React from 'react';
import { W, H, sn, cl, mix, R, uid } from '../visual/alat';
import { HITAM, halus } from './alam';

// Bantuan khusus video Sumur (baru): bingkai kenangan sepia/dingin, rambut basah menjuntai, embun napas,
// serambi surau dari dalam, tangan kecil Sekar, palang pintu.
type Pt = [number, number];

/** kenangan: warna sepia (siang) atau biru dingin (cerita nenek), vinyet bulat dan butiran film */
export const Kenangan: React.FC<{ t: number; jenis?: 'sepia' | 'dingin'; op?: number; children: React.ReactNode }> = ({ t, jenis = 'sepia', op = 1, children }) => {
  const id = uid('ken'), vg = uid('kvg');
  const m = jenis === 'sepia'
    ? '0.42 0.72 0.18 0 0.04  0.36 0.66 0.16 0 0.02  0.26 0.5 0.13 0 0  0 0 0 1 0'
    : '0.28 0.48 0.12 0 0  0.32 0.56 0.14 0 0.01  0.38 0.64 0.18 0 0.05  0 0 0 1 0';
  return (<g opacity={op}>
    <defs>
      <filter id={id} x="-5%" y="-5%" width="110%" height="110%"><feColorMatrix type="matrix" values={m} /></filter>
      <radialGradient id={vg} cx="0.5" cy="0.46" r="0.7"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor={jenis === 'sepia' ? '#1c1008' : '#060a10'} stopOpacity={0.92} /></radialGradient>
    </defs>
    <g filter={`url(#${id})`}>{children}</g>
    <rect x={-200} y={-200} width={W + 400} height={H + 400} fill={`url(#${vg})`} />
    {/* butiran dan goresan film tipis */}
    {Array.from({ length: 40 }, (_, i) => { const f = Math.floor(t * 12); return <circle key={i} cx={W * R(i, f)} cy={H * R(i + 50, f)} r={1.5 + 2 * R(i, f + 3)} fill="#f0e0c0" opacity={0.18 * R(i, f + 7)} />; })}
    {R(Math.floor(t * 12), 9) > 0.7 && <rect x={W * R(Math.floor(t * 12), 4)} y={0} width={2} height={H} fill="#f0e0c0" opacity={0.12} />}
  </g>);
};

/** rambut panjang basah menjuntai dari gelap (atas) ke bawah, bergoyang pelan, ujungnya meneteskan air */
export const RambutJuntai: React.FC<{ x: number; y0: number; y1: number; lebar?: number; n?: number; t: number; c?: string; kilap?: string; seed?: number; tetes?: boolean }> = ({ x, y0, y1, lebar = 220, n = 26, t, c = '#050304', kilap = '#6a7470', seed = 0, tetes = true }) => (<g>
  {Array.from({ length: n }, (_, i) => {
    const u = i / (n - 1), x0 = x - lebar / 2 + lebar * u + 20 * (R(i, seed) - 0.5), len = (y1 - y0) * (0.75 + 0.3 * R(i, seed + 1));
    const g = 18 * sn(t * 0.9 + i * 0.4 + seed) + 8 * sn(t * 2.1 + i), x1 = x0 + g + (u - 0.5) * 60;
    const d = `M ${x0} ${y0} C ${x0 + 10} ${y0 + len * 0.35} ${x1 - 14} ${y0 + len * 0.7} ${x1} ${y0 + len}`;
    return <g key={i}><path d={d} stroke={c} strokeWidth={10 + 12 * R(i, seed + 2)} strokeLinecap="round" fill="none" />
      {i % 2 === 0 && <path d={d} stroke={kilap} strokeWidth={4} fill="none" opacity={0.55} transform="translate(4 0)" />}
      {tetes && i % 5 === 2 && (() => { const ph = (t * 0.7 + R(i, seed + 3)) % 1; return <ellipse cx={x1} cy={y0 + len + ph * 300} rx={4} ry={8} fill="#c8d0c8" opacity={0.7 * (1 - ph)} />; })()}
    </g>;
  })}
</g>);

/** embun napas di udara dingin: gumpalan tipis yang keluar lalu memudar (napas = detik) */
export const Embun: React.FC<{ x: number; y: number; t: number; dir?: 1 | -1; s?: number; ulang?: number; op?: number }> = ({ x, y, t, dir = 1, s = 1, ulang = 2.4, op = 0.35 }) => {
  const ph = (t % ulang) / ulang;
  return (<g opacity={op * sn(Math.PI * cl(ph * 1.3)) * (ph < 0.75 ? 1 : 0)}>
    {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={x + dir * (40 + 120 * ph + 40 * i) * s} cy={y - (10 + 30 * ph + 12 * i) * s} rx={(40 + 60 * ph + 20 * i) * s} ry={(20 + 30 * ph) * s} fill="#d8dce0" opacity={0.5 - 0.1 * i} />)}
  </g>);
};

/** serambi surau dari dalam: dinding papan, jendela krepyak, tiang, lantai papan, lincak (bangku bambu) dan bedug */
export const Serambi: React.FC<{ t: number; y: number; lx: number; ly: number; c?: string; tepi?: string; seed?: number; bedug?: boolean; lincak?: [number, number] | null }> = ({ t, y, lx, ly, c = '#1a100c', tepi = '#ffc27a', seed = 0, bedug = true, lincak = [140, 620] }) => (<g>
  {/* dinding papan */}
  <rect x={-300} y={-300} width={W + 600} height={y + 300} fill={c} />
  {Array.from({ length: 22 }, (_, i) => { const x = -300 + i * 80; return <g key={i}><rect x={x} y={-300} width={3} height={y + 300} fill="#0a0604" /><rect x={x + 6} y={-300} width={2} height={y + 300} fill={tepi} opacity={0.06 * (1 - cl(Math.abs(x - lx) / 900))} /></g>; })}
  {/* jendela krepyak gelap */}
  <g transform={`translate(${lx < W / 2 ? 760 : 160} ${y - 900})`}>
    <rect x={-150} y={0} width={300} height={420} fill="#070403" />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-140} y={14 + i * 34} width={280} height={10} fill="#22160f" />)}
    <rect x={-160} y={-14} width={320} height={22} fill="#0a0604" /><rect x={-160} y={420} width={320} height={22} fill="#0a0604" />
  </g>
  {/* tiang */}
  {[-30, 1040].map((x, i) => <rect key={i} x={x - 34} y={-300} width={68} height={y + 300} fill="#0a0604" />)}
  {/* lantai papan */}
  <rect x={-300} y={y} width={W + 600} height={H - y + 300} fill="#120a07" />
  {Array.from({ length: 9 }, (_, i) => { const yy = y + 20 + i * i * 9; return <line key={i} x1={-300} x2={W + 300} y1={yy} y2={yy} stroke="#070403" strokeWidth={3} />; })}
  <ellipse cx={lx} cy={y + 120} rx={520} ry={70} fill={tepi} opacity={0.08} />
  {bedug && <g transform={`translate(${lx < W / 2 ? 930 : 120} ${y - 40})`}>
    <rect x={-110} y={-260} width={20} height={260} fill={HITAM} /><rect x={90} y={-260} width={20} height={260} fill={HITAM} />
    <ellipse cx={0} cy={-300} rx={150} ry={120} fill={HITAM} /><ellipse cx={lx < W / 2 ? -150 : 150} cy={-300} rx={34} ry={118} fill="#2a1a10" />
  </g>}
  {lincak && <g fill={HITAM}><rect x={lincak[0]} y={y - 150} width={lincak[1] - lincak[0]} height={22} />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={lincak[0] + 10 + i * (lincak[1] - lincak[0] - 30) / 5} y={y - 150} width={12} height={150} />)}
    <rect x={lincak[0]} y={y - 150} width={lincak[1] - lincak[0]} height={4} fill={tepi} opacity={0.4} /></g>}
</g>);

/** tangan kecil Sekar (lengan baju panjang) dari kiri, memegang ujung palang pintu; geser = maju ke kanan */
export const TanganKecil: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; tepi?: string; geser?: number }> = ({ x, y, s = 1, t, c = '#1a1210', tepi = '#ffc27a', geser = 0 }) => {
  const g = 6 * sn(t * 9) * 0.3;
  return (<g transform={`translate(${x + geser} ${y + g}) scale(${s})`}>
    <path d="M -700 60 L -120 -40 L -90 90 L -700 200 Z" fill="#261a24" />
    <path d="M -700 60 L -120 -40" stroke={tepi} strokeWidth={4} opacity={0.45} fill="none" />
    <path d={halus([[-130, -40], [-40, -70], [60, -60], [130, -20], [150, 30], [110, 70], [20, 90], [-60, 100], [-120, 90]])} fill={c} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${40 + i * 26} ${-50 + i * 4} q 40 30 20 80`} stroke="#0a0604" strokeWidth={4} fill="none" />)}
    <path d="M -40 -70 Q 60 -64 130 -20" stroke={tepi} strokeWidth={4} fill="none" opacity={0.7} />
  </g>);
};

/** pintu kayu dua daun dari dekat dengan palang (grendel) kayu; kunci 0..1 = palang masuk ke slot */
export const PintuDekat: React.FC<{ t: number; lx: number; ly: number; kunci: number; c?: string; tepi?: string }> = ({ t, lx, ly, kunci, c = '#24160e', tepi = '#ffc27a' }) => (<g>
  <rect x={-200} y={-200} width={W + 400} height={H + 400} fill={c} />
  {Array.from({ length: 9 }, (_, i) => <g key={i}><rect x={-60 + i * 150} y={-200} width={6} height={H + 400} fill="#0c0705" />
    {Array.from({ length: 5 }, (_, j) => <path key={j} d={`M ${-30 + i * 150 + 40 * R(i, j)} ${200 + j * 360} q ${20 * R(j, i)} 120 0 ${200 + 80 * R(i + j, 2)}`} stroke="#140c08" strokeWidth={3} fill="none" />)}</g>)}
  <rect x={536} y={-200} width={12} height={H + 400} fill="#050302" />
  {/* klem slot di kanan */}
  <rect x={700} y={880} width={110} height={160} rx={10} fill="#0c0705" /><rect x={716} y={930} width={80} height={60} fill="#030202" />
  <rect x={700} y={880} width={110} height={6} fill={tepi} opacity={0.5} />
  {/* klem penahan di kiri */}
  <rect x={230} y={880} width={110} height={160} rx={10} fill="#0c0705" />
  {/* palang kayu */}
  <g transform={`translate(${mix(-160, 120, kunci)} 0)`}>
    <rect x={0} y={928} width={680} height={64} rx={10} fill="#3a2414" />
    <rect x={0} y={928} width={680} height={8} fill={tepi} opacity={0.55} />
    {Array.from({ length: 5 }, (_, i) => <line key={i} x1={40 + i * 130} x2={120 + i * 130} y1={950 + 6 * R(i)} y2={954 + 6 * R(i, 2)} stroke="#1e120a" strokeWidth={3} />)}
  </g>
  <ellipse cx={lx} cy={ly} rx={900} ry={900} fill={tepi} opacity={0.06} />
</g>);

/** sosok bayangan anak kecil kabur di kejauhan (untuk kenangan) */
export const Garis: React.FC<{ pts: Pt[]; c?: string; w?: number; op?: number }> = ({ pts, c = '#fff', w = 3, op = 1 }) => <path d={halus(pts, false)} stroke={c} strokeWidth={w} fill="none" opacity={op} />;
