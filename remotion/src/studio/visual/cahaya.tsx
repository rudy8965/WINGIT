import React from 'react';
import { W, H, R, sn, cl, uid, kedip } from './alat';

/**
 * CAHAYA UNTUK LAYAR HP (dipakai mulai video sesudah Pak Sastro).
 *
 * Masalah lama: latar malam cokelat hampir hitam, tokoh siluet juga hitam, jadi di layar HP tokoh tenggelam.
 * Prinsip baru (seperti wayang kulit): siluet selalu GELAP DI DEPAN BIDANG TERANG.
 *  1. Satu sumber cahaya hangat yang terlihat (teplok, tungku, jendela). Layar/dinding di sekitarnya terang ambar,
 *     makin jauh makin gelap. Pusat layar luma ±0.6, tepi ±0.12, bukan hitam.
 *  2. Tokoh ditaruh di depan bagian layar yang terang (atau diberi Halo di belakangnya), bukan di bagian yang gelap.
 *  3. Hitam pekat hanya untuk lapis paling depan dan pita subtitle di bawah.
 *  4. Tepi siluet yang menghadap lampu diberi garis cahaya (Siluet), bayangan jatuh menjauhi lampu (BayangLantai, BayangDinding).
 *  5. Cahaya dingin (bulan) boleh sebagai pengisi lemah, tidak pernah menjadi sumber hangat kedua.
 * Cek hasil: python3 scripts/cek_visual/cek_visual.py <folder frame per shot>.
 */
export type Suasana = {
  /** warna layar: pusat (dekat lampu), tengah, tepi */
  layar: [string, string, string];
  /** warna lantai/tanah paling gelap di bawah */
  dasar: string;
  /** warna siluet (hampir hitam, sedikit hangat) */
  siluet: string;
  /** garis tepi cahaya pada siluet */
  tepi: string;
  /** cahaya pengisi dingin (bulan, subuh) */
  dingin: string;
  kabut: string;
};
export const SUASANA: Record<'malamDalam' | 'malamLuar' | 'senja' | 'subuh' | 'gaib', Suasana> = {
  /** dalam rumah malam: dinding papan disinari teplok */
  malamDalam: { layar: ['#f0b066', '#a4532a', '#3a170c'], dasar: '#120603', siluet: '#0d0604', tepi: '#ffc27a', dingin: '#6f86b0', kabut: '#c27a46' },
  /** luar rumah malam: langit tembaga dengan bulan, jendela/lampu jadi sumber hangat */
  malamLuar: { layar: ['#e0a062', '#8e4426', '#2a1210'], dasar: '#0e0504', siluet: '#0b0504', tepi: '#ffb870', dingin: '#7d93c0', kabut: '#a85c3a' },
  senja: { layar: ['#ffd590', '#e07a3a', '#5a2416'], dasar: '#1c0a05', siluet: '#120705', tepi: '#ffe0a0', dingin: '#a088b8', kabut: '#f0a066' },
  subuh: { layar: ['#e8c8a0', '#8a6a6a', '#2e2a3a'], dasar: '#0c0a10', siluet: '#0b0909', tepi: '#ffe2b8', dingin: '#9aaccc', kabut: '#b8a0a0' },
  /** suasana gaib: layar hijau-kelabu pucat, dipakai saat wujud asli hantu tampak */
  gaib: { layar: ['#c9c4a0', '#5e6450', '#181c18'], dasar: '#070807', siluet: '#060706', tepi: '#e8f0c8', dingin: '#a8c0b0', kabut: '#8a947a' },
};

/** Layar/dinding yang disinari satu lampu di (lx, ly). r = jari-jari pendar. Teksturnya serat kain halus. */
export const Layar: React.FC<{ su: Suasana; lx: number; ly: number; r?: number; t?: number; seed?: number; tekstur?: number; lantai?: number }> = ({ su, lx, ly, r = 1300, t = 0, seed = 0, tekstur = 0.16, lantai }) => {
  const id = uid('ly'), k = kedip(t, seed);
  return (<g>
    <defs>
      <radialGradient id={id} cx={lx} cy={ly} r={r * (0.985 + 0.015 * k)} gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor={su.layar[0]} /><stop offset="0.12" stopColor={su.layar[0]} stopOpacity={0.95} />
        <stop offset="0.45" stopColor={su.layar[1]} /><stop offset="1" stopColor={su.layar[2]} />
      </radialGradient>
      <filter id={id + 'k'} x="0" y="0" width={W} height={H} filterUnits="userSpaceOnUse">
        <feTurbulence type="fractalNoise" baseFrequency="0.012 0.06" numOctaves={3} seed={seed + 3} />
        <feColorMatrix type="matrix" values="0 0 0 0 0.1  0 0 0 0 0.05  0 0 0 0 0.02  0 0 0 1.4 -0.6" />
      </filter>
      {lantai !== undefined && <linearGradient id={id + 'l'} x1="0" y1={lantai} x2="0" y2={H} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={su.dasar} stopOpacity={0.55} /><stop offset="0.5" stopColor={su.dasar} stopOpacity={0.92} /><stop offset="1" stopColor={su.dasar} /></linearGradient>}
    </defs>
    <rect width={W} height={H} fill={`url(#${id})`} />
    <rect width={W} height={H} filter={`url(#${id}k)`} opacity={tekstur} />
    {lantai !== undefined && <rect y={lantai} width={W} height={H - lantai} fill={`url(#${id}l)`} />}
  </g>);
};

/** Pendar hangat di sekitar api, dibaurkan "screen" supaya menerangi apa pun di belakangnya. */
export const Pendar: React.FC<{ x: number; y: number; r: number; c?: string; t?: number; seed?: number; op?: number }> = ({ x, y, r, c = '#ffae5c', t = 0, seed = 0, op = 1 }) => {
  const id = uid('pd'), k = kedip(t, seed);
  return (<g style={{ mixBlendMode: 'screen' }} opacity={op * (0.75 + 0.25 * k)}>
    <defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={0.85} /><stop offset="0.18" stopColor={c} stopOpacity={0.42} /><stop offset="0.5" stopColor={c} stopOpacity={0.12} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs>
    <circle cx={x} cy={y} r={r * (0.97 + 0.03 * k)} fill={`url(#${id})`} />
  </g>);
};

/** Halo: bidang terang lembut tepat di belakang tokoh supaya siluetnya terbaca (seperti tokoh berdiri di depan lampu). */
export const Halo: React.FC<{ x: number; y: number; rx: number; ry?: number; c?: string; op?: number }> = ({ x, y, rx, ry, c = '#ffb46a', op = 0.55 }) => {
  const id = uid('ha');
  return (<g style={{ mixBlendMode: 'screen' }} opacity={op}><defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={0.9} /><stop offset="0.55" stopColor={c} stopOpacity={0.35} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs>
    <ellipse cx={x} cy={y} rx={rx} ry={ry ?? rx * 1.3} fill={`url(#${id})`} /></g>);
};

/** Api kecil lampu minyak: lima lapis (merah tua sampai inti pucat) dengan pangkal biru, ujung meliuk, berkedip tak beraturan.
 *  (x, y) = sumbu, h = tinggi api, angin = condong (-1..1). Tidak pernah berupa lingkaran. */
export const Api: React.FC<{ x: number; y: number; h?: number; t: number; seed?: number; angin?: number }> = ({ x, y, h = 40, t, seed = 0, angin = 0 }) => {
  const id = uid('ap'), k = kedip(t, seed), hh = h * k;
  const lidah = (sk: number, w: number, ph: number) => {
    const tip = angin * hh * sk * 0.5 + hh * sk * 0.12 * sn(t * 6.1 + ph + seed) + hh * sk * 0.05 * sn(t * 14.9 + ph * 2), Hh = hh * sk, ww = w * (0.92 + 0.08 * sn(t * 8.7 + ph));
    return `M ${-ww} 0 C ${-ww * 1.15} ${-Hh * 0.32} ${-ww * 0.45 + tip * 0.3} ${-Hh * 0.62} ${tip * 0.55 - ww * 0.12} ${-Hh * 0.84} Q ${tip * 0.92} ${-Hh * 0.96} ${tip} ${-Hh} Q ${tip + ww * 0.2} ${-Hh * 0.78} ${ww * 0.66 + tip * 0.28} ${-Hh * 0.44} C ${ww * 1.1} ${-Hh * 0.18} ${ww * 0.8} ${Hh * 0.1} 0 ${Hh * 0.12} C ${-ww * 0.5} ${Hh * 0.12} ${-ww * 0.88} ${Hh * 0.06} ${-ww} 0 Z`;
  };
  const w0 = h * 0.2;
  return (<g transform={`translate(${x} ${y})`}>
    <defs><filter id={id} x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation={Math.max(0.4, h * 0.02)} /></filter></defs>
    <g filter={`url(#${id})`}>
      <path d={lidah(1.06, w0 * 1.05, 0)} fill="#a8301a" opacity={0.7} />
      <path d={lidah(0.95, w0 * 0.9, 1.1)} fill="#ee7424" />
      <path d={lidah(0.76, w0 * 0.68, 2.4)} fill="#ffb648" />
      <path d={lidah(0.5, w0 * 0.42, 3.7)} fill="#fff0bc" />
      <path d={lidah(0.26, w0 * 0.22, 4.4)} fill="#fffbea" />
      <path d={`M ${-w0 * 0.34} ${h * 0.04} Q 0 ${-h * 0.16} ${w0 * 0.34} ${h * 0.04} Z`} fill="#5e7cc8" opacity={0.6} />
    </g>
    <path d={`M -1.5 ${h * 0.12} L -1 0 L 1 0 L 1.5 ${h * 0.12} Z`} fill="#1a0c06" />
  </g>);
};

/** Teplok dinding baru: tatakan seng berpaku, tabung minyak kaca, semprong kaca bening, cermin bundar pemantul di belakang.
 *  (x, y) = alas tabung. Menyertakan pendar besar dan kecil. */
export const Teplok: React.FC<{ x: number; y: number; s?: number; t: number; seed?: number; c?: string; pendar?: number; angin?: number }> = ({ x, y, s = 1, t, seed = 0, c = '#0d0604', pendar = 1, angin = 0 }) => {
  const id = uid('tp');
  return (<g>
    {pendar > 0 && <Pendar x={x} y={y - 120 * s} r={620 * s * pendar} t={t} seed={seed} />}
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs><radialGradient id={id}><stop offset="0" stopColor="#fff2cc" stopOpacity={0.9} /><stop offset="0.6" stopColor="#ffb860" stopOpacity={0.5} /><stop offset="1" stopColor="#6a3010" stopOpacity={0.2} /></radialGradient>
        <linearGradient id={id + 'g'} x1="0" x2="1"><stop offset="0" stopColor="#fff3d0" stopOpacity={0.08} /><stop offset="0.25" stopColor="#fff3d0" stopOpacity={0.45} /><stop offset="0.4" stopColor="#fff3d0" stopOpacity={0.08} /><stop offset="1" stopColor="#fff3d0" stopOpacity={0.15} /></linearGradient></defs>
      {/* cermin pemantul + tatakan */}
      <circle cx={0} cy={-150} r={62} fill={c} /><circle cx={0} cy={-150} r={50} fill={`url(#${id})`} opacity={0.75 * kedip(t, seed)} />
      <path d="M -8 -88 L -8 -40 L 8 -40 L 8 -88 Z M -40 22 L 40 22 L 30 34 L -30 34 Z" fill={c} />
      <circle cx={0} cy={-150} r={5} fill={c} />
      {/* tabung minyak kaca (setengah berisi), leher kuningan, semprong */}
      <path d="M -36 0 C -44 -22 -38 -46 -16 -54 L 16 -54 C 38 -46 44 -22 36 0 Z" fill="#3a1a0a" opacity={0.85} />
      <path d="M -36 0 C -44 -22 -38 -46 -16 -54 L 16 -54 C 38 -46 44 -22 36 0 Z" fill={`url(#${id}g)`} />
      <path d="M -40 -16 C -38 -6 -30 -2 -20 0 L 20 0 C 30 -2 38 -6 40 -16 Z" fill="#6a2c0c" opacity={0.7} />
      <path d="M -36 0 L 36 0 L 40 22 L -40 22 Z" fill={c} />
      <path d="M -18 -54 L 18 -54 L 20 -66 L -20 -66 Z" fill={c} />
      <path d="M -14 -66 C -30 -90 -30 -120 -12 -140 L -10 -190 L 10 -190 L 12 -140 C 30 -120 30 -90 14 -66 Z" fill="#ffe3b0" opacity={0.14} stroke="#ffe8c0" strokeOpacity={0.5} strokeWidth={2} />
      <path d="M -10 -190 L 10 -190" stroke={c} strokeWidth={5} />
      <path d="M -20 -132 Q -24 -100 -14 -76" stroke="#fffbe8" strokeOpacity={0.55} strokeWidth={3} fill="none" />
    </g>
    <Api x={x} y={y - 70 * s} h={44 * s} t={t} seed={seed} angin={angin} />
    {pendar > 0 && <Pendar x={x} y={y - 85 * s} r={90 * s} c="#fff0c0" t={t} seed={seed + 1} op={0.9} />}
  </g>);
};

/**
 * Siluet dengan garis tepi cahaya di sisi yang menghadap lampu.
 * (cx, cy) = titik tengah tokoh, (lx, ly) = lampu. tebal = lebar garis tepi (px layar), kuat = 0..1.
 */
export const Siluet: React.FC<{ cx: number; cy: number; lx: number; ly: number; warna?: string; tebal?: number; kuat?: number; children: React.ReactNode }> = ({ cx, cy, lx, ly, warna = '#ffc27a', tebal = 5, kuat = 0.85, children }) => {
  const id = uid('sl'), dx = lx - cx, dy = ly - cy, d = Math.hypot(dx, dy) || 1, ox = (-dx / d) * tebal, oy = (-dy / d) * tebal;
  return (<g>
    <defs><filter id={id} x="0" y="0" width={W} height={H} filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
      <feOffset in="SourceAlpha" dx={ox} dy={oy} result="g" />
      <feComposite in="SourceAlpha" in2="g" operator="out" result="e" />
      <feGaussianBlur in="e" stdDeviation={tebal * 0.35} result="eb" />
      <feComposite in="eb" in2="SourceAlpha" operator="in" result="ec" />
      <feFlood floodColor={warna} floodOpacity={kuat} />
      <feComposite in2="ec" operator="in" result="rim" />
      <feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="rim" /></feMerge>
    </filter></defs>
    <g filter={`url(#${id})`}>{children}</g>
  </g>);
};

/** Bayangan di lantai, jatuh menjauhi lampu. (x, y) = titik kaki. panjang = pengali panjang bayangan. */
export const BayangLantai: React.FC<{ x: number; y: number; lx: number; panjang?: number; pipih?: number; op?: number; blur?: number; children: React.ReactNode }> = ({ x, y, lx, panjang = 0.9, pipih = 0.22, op = 0.55, blur = 5, children }) => {
  const id = uid('bl'), sg = x >= lx ? 1 : -1, c = -panjang * sg;
  return (<g opacity={op}>
    <defs><filter id={id} x="0" y="0" width={W} height={H} filterUnits="userSpaceOnUse"><feFlood floodColor="#000" /><feComposite in2="SourceAlpha" operator="in" /><feGaussianBlur stdDeviation={blur} /></filter></defs>
    <g filter={`url(#${id})`}><g transform={`matrix(1 0 ${c} ${-pipih} ${-c * y} ${y * (1 + pipih)})`}>{children}</g></g>
  </g>);
};

/** Bayangan besar kabur di dinding belakang: proyeksi tokoh dari lampu, membesar m kali. */
export const BayangDinding: React.FC<{ lx: number; ly: number; m?: number; dx?: number; dy?: number; op?: number; blur?: number; children: React.ReactNode }> = ({ lx, ly, m = 1.6, dx = 0, dy = 0, op = 0.42, blur = 14, children }) => {
  const id = uid('bd');
  return (<g opacity={op}>
    <defs><filter id={id} x="0" y="0" width={W} height={H} filterUnits="userSpaceOnUse"><feFlood floodColor="#100503" /><feComposite in2="SourceAlpha" operator="in" /><feGaussianBlur stdDeviation={blur} /></filter></defs>
    <g filter={`url(#${id})`}><g transform={`matrix(${m} 0 0 ${m} ${lx * (1 - m) + dx} ${ly * (1 - m) + dy})`}>{children}</g></g>
  </g>);
};

/** Lapis kabur (depan atau jauh). */
export const Kabur: React.FC<{ b: number; op?: number; children: React.ReactNode }> = ({ b, op = 1, children }) => {
  if (b <= 0) return <g opacity={op}>{children}</g>;
  const id = uid('kb');
  return (<g opacity={op}><defs><filter id={id} x="0" y="0" width={W} height={H} filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation={b} /></filter></defs><g filter={`url(#${id})`}>{children}</g></g>);
};

/** Berkas cahaya berdebu (dari jendela/celah), dengan butir debu melayang. */
export const Berkas: React.FC<{ pts: [number, number][]; c?: string; op?: number; t?: number; debu?: number }> = ({ pts, c = '#9fb4dc', op = 0.22, t = 0, debu = 26 }) => {
  const id = uid('bk'), xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  return (<g style={{ mixBlendMode: 'screen' }}>
    <defs><linearGradient id={id} x1={pts[0][0]} y1={pts[0][1]} x2={pts[2][0]} y2={pts[2][1]} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={c} stopOpacity={op} /><stop offset="1" stopColor={c} stopOpacity={0} /></linearGradient>
      <clipPath id={id + 'c'}><path d={`M ${pts.map((p) => p.join(' ')).join(' L ')} Z`} /></clipPath></defs>
    <path d={`M ${pts.map((p) => p.join(' ')).join(' L ')} Z`} fill={`url(#${id})`} />
    <g clipPath={`url(#${id}c)`}>{Array.from({ length: debu }, (_, i) => <circle key={i} cx={x0 + ((R(i, 3) * (x1 - x0) + 6 * t * (R(i, 4) - 0.3)) % (x1 - x0 + 1))} cy={y0 + ((R(i, 5) * (y1 - y0) + 10 * t * (R(i, 6) - 0.5) + (y1 - y0)) % (y1 - y0 + 1))} r={1.5 + 2.5 * R(i, 7)} fill="#fff6e0" opacity={0.25 + 0.4 * R(i, 8) * cl(0.5 + 0.5 * sn(t * 1.3 + i))} />)}</g>
  </g>);
};
