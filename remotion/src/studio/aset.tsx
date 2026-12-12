import React, { useId } from 'react';
// Pustaka aset studio WINGIT: siluet datar di dunia hangat berlapis, satu sumber cahaya, bayangan besar kabur di dinding.
// Semua aset: (x, y) = tengah bawah, s = skala, t = detik. Warna dari palet supaya satu adegan selalu senada.

export const R = (a: number, b = 0) => { const x = Math.sin(a * 127.1 + b * 311.7 + 11.3) * 43758.5453; return x - Math.floor(x); };
const sn = Math.sin;
export const INK = '#120a06';
const uid = () => 'w' + useId().replace(/[^a-zA-Z0-9]/g, '');

export type Pal = { dinding: string; garis: string; sorot: string; gelap: string; lantai: string; cahaya: string; langit: [string, string, string]; kabut: string; siluet: string[] };
export const PAL: Record<'amber' | 'sepia' | 'biru' | 'fajar', Pal> = {
  amber: { dinding: '#c8873f', garis: '#6a3a18', sorot: '#f2b866', gelap: '#0a0503', lantai: '#160b05', cahaya: '#ffd08a', langit: ['#120a12', '#3a1e1a', '#a8582a'], kabut: '#d9894a', siluet: ['#4a2616', '#2c160c', '#180c06', '#0c0604'] },
  sepia: { dinding: '#b8946a', garis: '#5e4630', sorot: '#e8cfa2', gelap: '#140e08', lantai: '#231a10', cahaya: '#fff0cc', langit: ['#6a5a48', '#a88f6c', '#e2c9a0'], kabut: '#e8d6b4', siluet: ['#7c6a52', '#56473a', '#382e24', '#1c1610'] },
  biru: { dinding: '#3f5d72', garis: '#18283a', sorot: '#86aec8', gelap: '#02060a', lantai: '#060c12', cahaya: '#cfe6ff', langit: ['#03070d', '#0e2232', '#355a74'], kabut: '#6f97b4', siluet: ['#1c3446', '#12222e', '#0a141c', '#04080c'] },
  fajar: { dinding: '#8a8a86', garis: '#3c3c3a', sorot: '#c8c6be', gelap: '#0c0c0e', lantai: '#18181a', cahaya: '#f4efe2', langit: ['#2e3440', '#6e7480', '#c9c2b4'], kabut: '#bdb8ae', siluet: ['#5a5c60', '#3e4044', '#26282c', '#121316'] },
};

/** nyala api: 0.85..1.05, bergetar alami (tiga gelombang tak sebanding) */
export const nyala = (t: number, seed = 0) => 0.9 + 0.06 * sn(t * 11.3 + seed) + 0.04 * sn(t * 23.7 + 1.3 + seed) + 0.025 * sn(t * 41 + 4 + seed);

// ───────────────────────── RUANG DALAM ─────────────────────────
/** Ruang dalam rumah: dinding anyaman atau papan, tiang, pita lantai gelap, cahaya dari satu titik (lx, ly).
 *  bayang = bayangan besar yang jatuh di dinding (pakai <Bayang>), anak = isi ruang di depan dinding. */
export const Ruang: React.FC<{ pal?: Pal; lx: number; ly: number; t: number; lantaiY?: number; dinding?: 'anyaman' | 'papan' | 'gedek'; celah?: string; terang?: number; tiang?: number[]; bayang?: React.ReactNode; children?: React.ReactNode; W?: number; H?: number }> = ({ pal = PAL.amber, lx, ly, t, lantaiY = 1180, dinding = 'anyaman', celah, terang = 1, tiang = [], bayang, children, W = 1080, H = 1920 }) => {
  const id = uid(), f = nyala(t) * terang, r = 1150 * f;
  return (<g>
    <defs>
      <pattern id={id + 'a'} width={84} height={84} patternUnits="userSpaceOnUse">
        <rect width={84} height={84} fill={pal.dinding} />
        {[0, 1].map((q) => [0, 1].map((p) => { const ox = p * 42, oy = q * 42, hor = (p + q) % 2 === 0; return [0, 1, 2].map((k) => { const o = 8 + k * 13; return hor
          ? <g key={`${p}${q}${k}`}><line x1={ox + 3} y1={oy + o} x2={ox + 39} y2={oy + o} stroke={pal.garis} strokeWidth={4.2} strokeLinecap="round" opacity={0.55} /><line x1={ox + 4} y1={oy + o - 3} x2={ox + 38} y2={oy + o - 3} stroke={pal.sorot} strokeWidth={1.4} opacity={0.35} /></g>
          : <g key={`${p}${q}${k}`}><line x1={ox + o} y1={oy + 3} x2={ox + o} y2={oy + 39} stroke={pal.garis} strokeWidth={4.2} strokeLinecap="round" opacity={0.55} /><line x1={ox + o - 3} y1={oy + 4} x2={ox + o - 3} y2={oy + 38} stroke={pal.sorot} strokeWidth={1.4} opacity={0.35} /></g>; }); }))}
      </pattern>
      <pattern id={id + 'g'} width={30} height={30} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width={30} height={30} fill={pal.dinding} /><line x1={0} y1={0} x2={30} y2={0} stroke={pal.garis} strokeWidth={5} opacity={0.5} /><line x1={0} y1={0} x2={0} y2={30} stroke={pal.garis} strokeWidth={3} opacity={0.35} />
      </pattern>
      <radialGradient id={id + 'l'} cx={lx} cy={ly} r={r} gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor={pal.gelap} stopOpacity={0} /><stop offset="0.22" stopColor={pal.gelap} stopOpacity={0.12} /><stop offset="0.55" stopColor={pal.gelap} stopOpacity={0.62} /><stop offset="0.85" stopColor={pal.gelap} stopOpacity={0.9} /><stop offset="1" stopColor={pal.gelap} stopOpacity={0.97} />
      </radialGradient>
      <radialGradient id={id + 'h'} cx={lx} cy={ly} r={480 * f} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={pal.cahaya} stopOpacity={0.55} /><stop offset="0.4" stopColor={pal.cahaya} stopOpacity={0.14} /><stop offset="1" stopColor={pal.cahaya} stopOpacity={0} /></radialGradient>
      <filter id={id + 'n'} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.004 0.012" numOctaves={3} seed={7} /><feColorMatrix type="matrix" values="0 0 0 0 0.2  0 0 0 0 0.1  0 0 0 0 0.05  0 0 0 2.2 -0.9" /></filter>
      <linearGradient id={id + 'f'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={pal.lantai} /><stop offset="1" stopColor="#000" /></linearGradient>
    </defs>
    {dinding === 'papan' ? <g><rect width={W} height={lantaiY} fill={pal.dinding} />
      {Array.from({ length: 12 }, (_, i) => { const x = i * 96 - 20 + R(i, 3) * 10; return <g key={i}><rect x={x} y={0} width={4 + R(i, 1) * 3} height={lantaiY} fill={celah ?? pal.garis} opacity={celah ? 0.9 : 0.7} />{[0, 1, 2, 3].map((k) => <path key={k} d={`M ${x + 22 + R(i, k) * 40} ${k * 300 + R(i, k + 9) * 200} q 6 40 0 90`} stroke={pal.garis} strokeWidth={1.4} fill="none" opacity={0.35} />)}</g>; })}
      {celah && Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 96 - 26 + R(i, 3) * 10} y={0} width={18} height={lantaiY} fill={celah} opacity={0.1} />)}
    </g> : <rect width={W} height={lantaiY} fill={`url(#${id}${dinding === 'gedek' ? 'g' : 'a'})`} />}
    <rect width={W} height={lantaiY} filter={`url(#${id}n)`} opacity={0.22} style={{ mixBlendMode: 'multiply' }} />
    {tiang.map((x, i) => <g key={i}><rect x={x - 26} y={0} width={52} height={lantaiY} fill={pal.garis} /><rect x={x - 26} y={0} width={9} height={lantaiY} fill={pal.sorot} opacity={0.18} /></g>)}
    <rect y={lantaiY - 40} width={W} height={18} fill={pal.garis} opacity={0.75} />
    <rect width={W} height={lantaiY} fill={`url(#${id}l)`} />
    <rect width={W} height={lantaiY + 80} fill={`url(#${id}h)`} style={{ mixBlendMode: 'screen' }} />
    {bayang}
    <rect y={lantaiY - 2} width={W} height={H - lantaiY + 2} fill={`url(#${id}f)`} />
    <ellipse cx={lx} cy={lantaiY + 16} rx={420 * f} ry={34} fill={pal.cahaya} opacity={0.07 * f} />
    {children}
  </g>);
};

/** Bayangan besar kabur dari isi (biasanya <Tokoh>), diproyeksikan dari lampu ke dinding: membesar k kali dari kaki di lantaiY,
 *  bergeser menjauhi lampu. Isi digambar ulang sebagai bayang gelap, jadi bentuk tokoh tidak berubah. */
export const Bayang: React.FC<{ lx: number; lantaiY?: number; k?: number; blur?: number; op?: number; geser?: number; children: React.ReactNode }> = ({ lx, lantaiY = 1180, k = 2, blur = 14, op = 0.72, geser = 0, children }) => {
  const id = uid();
  return (<g><defs><filter id={id} x="-50%" y="-50%" width="200%" height="200%" colorInterpolationFilters="sRGB"><feFlood floodColor="#070302" result="c" /><feComposite in="c" in2="SourceAlpha" operator="in" result="s" /><feGaussianBlur in="s" stdDeviation={blur} /></filter></defs>
    <g filter={`url(#${id})`} opacity={op} transform={`translate(${geser} 0) translate(${lx} ${lantaiY - 60}) scale(${k}) translate(${-lx} ${-(lantaiY - 60)})`}>{children}</g></g>);
};

/** Lilin putih di mangkuk tanah liat: api bergetar dengan inti biru; miring = condong api (−1..1, + ke kanan). */
export const Pelita: React.FC<{ x: number; y: number; s?: number; t: number; miring?: number; padam?: number; cahaya?: boolean; sumbu?: 'lilin' | 'pelita' }> = ({ x, y, s = 1, t, miring = 0, padam = 0, cahaya = true, sumbu = 'lilin' }) => {
  const id = uid(), f = nyala(t, x) * (1 - padam), sway = 3.4 * sn(t * 3.1) + 1.8 * sn(t * 7.7 + 2) + miring * 16, h = 58 * (0.9 + 0.12 * sn(t * 9 + 0.5) + 0.05 * sn(t * 19)) * (1 - padam * 0.7);
  const tp = sumbu === 'lilin' ? -92 : -30;
  const flame = `M 0 0 C -12 -8 ${-11 + sway * 0.3} ${-h * 0.5} ${sway} ${-h} C ${11 + sway * 0.4} ${-h * 0.5} 12 -8 0 0 Z`;
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <radialGradient id={id + 'f'} cx="50%" cy="80%" r="75%"><stop offset="0" stopColor="#fffdf2" /><stop offset="0.3" stopColor="#ffe792" /><stop offset="0.7" stopColor="#ffa034" /><stop offset="1" stopColor="#e2561a" stopOpacity="0.8" /></radialGradient>
      <radialGradient id={id + 'g'}><stop offset="0" stopColor="#ffe2a0" stopOpacity="0.9" /><stop offset="0.25" stopColor="#ffb456" stopOpacity="0.35" /><stop offset="1" stopColor="#ff8a2a" stopOpacity="0" /></radialGradient>
      <filter id={id + 'b'} x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="1.6" /></filter>
    </defs>
    {cahaya && <circle cx={sway * 0.4} cy={tp - h * 0.45} r={260 * f + 1} fill={`url(#${id}g)`} opacity={f} style={{ mixBlendMode: 'screen' }} />}
    {sumbu === 'lilin' && <g><path d="M -15 -92 L -15 -6 L 15 -6 L 15 -92 C 8 -97 -6 -98 -15 -92 Z" fill="#efe6d2" /><path d="M 6 -94 L 6 -10 L 15 -10 L 15 -92 Z" fill="#b7a98c" opacity={0.6} /><path d="M -15 -92 C -16 -80 -12 -76 -11 -70" stroke="#fffaf0" strokeWidth={3} fill="none" /><rect x={-14} y={-96} width={28} height={6} rx={3} fill="#ffe6b0" opacity={0.5 * f} /></g>}
    <path d="M -58 -24 C -54 6 -30 16 0 16 C 30 16 54 6 58 -24 Z" fill="#2a160b" /><ellipse cx={0} cy={-24} rx={58} ry={11} fill="#3d2111" /><ellipse cx={0} cy={-25} rx={50} ry={7} fill="#140a05" />
    <path d="M -44 -14 C -38 0 -20 8 0 8" stroke="#ffb866" strokeWidth={3} fill="none" opacity={0.35 * f} />
    {sumbu === 'pelita' && <path d="M 40 -26 L 74 -34 L 70 -22 Z" fill="#2a160b" />}
    <g transform={`translate(${sumbu === 'pelita' ? 64 : 0} ${tp})`} opacity={1 - padam}>
      <line y1={2} y2={-9} stroke="#1a0d06" strokeWidth={2.4} />
      <g filter={`url(#${id}b)`}><path d={flame} fill={`url(#${id}f)`} transform="translate(0 -5)" /></g>
      <ellipse cx={sway * 0.12} cy={-9} rx={5.5} ry={7} fill="#5a7cff" opacity={0.7} />
    </g>
    {padam > 0.5 && Array.from({ length: 6 }, (_, i) => <circle key={i} cx={sn(t * 1.5 + i) * 8 + i * 3} cy={tp - 20 - i * 26 - (t * 30) % 26} r={6 + i * 4} fill="#bdb3a4" opacity={(0.16 - i * 0.02) * padam} />)}
  </g>);
};

// ───────────────────────── PROPS DALAM ─────────────────────────
export const MejaRendah: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = INK }) => (<g transform={`translate(${x} ${y}) scale(${s})`} fill={c}><rect x={-170} y={-96} width={340} height={22} rx={4} /><rect x={-150} y={-74} width={300} height={10} /><rect x={-150} y={-74} width={20} height={74} /><rect x={130} y={-74} width={20} height={74} /></g>);
export const Kendi: React.FC<{ x: number; y: number; s?: number; c?: string; kilau?: string; isi?: number; t?: number }> = ({ x, y, s = 1, c = '#1c0e07', kilau = '#ffc070', isi = 0, t = 0 }) => (<g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M -26 -218 L 26 -218 L 22 -178 C 70 -170 96 -120 94 -78 C 92 -26 52 0 0 0 C -52 0 -92 -26 -94 -78 C -96 -120 -70 -170 -22 -178 Z" fill={c} />
  <path d="M 70 -120 C 104 -126 124 -142 140 -166 L 150 -158 C 138 -128 112 -104 80 -96 Z" fill={c} />
  <ellipse cx={0} cy={-218} rx={30} ry={7} fill="#0a0503" />
  <path d="M -72 -120 C -78 -80 -64 -40 -34 -22" stroke={kilau} strokeWidth={5} fill="none" opacity={0.28} strokeLinecap="round" />
  <path d="M -60 -150 C -40 -164 -10 -170 10 -168" stroke={kilau} strokeWidth={2.4} fill="none" opacity={0.3} />
  {isi > 0 && <g><ellipse cx={0} cy={-216} rx={22 * isi} ry={4 * isi} fill="#9fc4d8" opacity={0.6} /><ellipse cx={0} cy={-216} rx={10 + 8 * ((t * 0.7) % 1)} ry={2 + 1.5 * ((t * 0.7) % 1)} fill="none" stroke="#e8f4ff" strokeWidth={1.2} opacity={0.6 * (1 - ((t * 0.7) % 1))} /></g>}
</g>);
export const Tikar: React.FC<{ x: number; y: number; w?: number; h?: number; c?: string }> = ({ x, y, w = 600, h = 70, c = '#3a2010' }) => (<g transform={`translate(${x} ${y})`}><path d={`M ${-w / 2} 0 L ${w / 2} 0 L ${w / 2 + 40} ${h} L ${-w / 2 - 40} ${h} Z`} fill={c} />{Array.from({ length: Math.round(w / 30) }, (_, i) => <line key={i} x1={-w / 2 + i * 30} y1={0} x2={-w / 2 - 40 + i * 30 * ((w + 80) / w)} y2={h} stroke="#000" strokeWidth={2} opacity={0.25} />)}<line x1={-w / 2} y1={4} x2={w / 2} y2={4} stroke="#d49a5a" strokeWidth={2} opacity={0.25} /></g>);
export const Kasur: React.FC<{ x: number; y: number; w?: number; c?: string; bantal?: boolean }> = ({ x, y, w = 560, c = '#2a1a10', bantal = true }) => (<g transform={`translate(${x} ${y})`}><path d={`M ${-w / 2} -50 C ${-w / 2} -64 ${-w / 2 + 14} -70 ${-w / 2 + 30} -70 L ${w / 2 - 30} -70 C ${w / 2 - 14} -70 ${w / 2} -64 ${w / 2} -50 L ${w / 2} 0 L ${-w / 2} 0 Z`} fill={c} /><path d={`M ${-w / 2 + 10} -36 L ${w / 2 - 10} -36`} stroke="#000" strokeWidth={3} opacity={0.3} />{bantal && <ellipse cx={w / 2 - 80} cy={-82} rx={70} ry={22} fill="#d8ccb4" opacity={0.85} />}</g>);
/** Jam dinding bandul */
export const JamDinding: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; muka?: string }> = ({ x, y, s = 1, t, c = INK, muka = '#d9c39a' }) => { const a = 14 * sn(t * Math.PI); return (<g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M -70 -520 C -70 -580 70 -580 70 -520 L 70 0 L -70 0 Z" fill={c} /><circle cx={0} cy={-500} r={50} fill={muka} opacity={0.85} />{Array.from({ length: 12 }, (_, i) => <line key={i} x1={44 * sn(i * Math.PI / 6)} y1={-500 - 44 * Math.cos(i * Math.PI / 6)} x2={38 * sn(i * Math.PI / 6)} y2={-500 - 38 * Math.cos(i * Math.PI / 6)} stroke={c} strokeWidth={3} />)}
  <line x1={0} y1={-500} x2={0} y2={-536} stroke={c} strokeWidth={4} /><line x1={0} y1={-500} x2={24} y2={-488} stroke={c} strokeWidth={4} />
  <rect x={-48} y={-430} width={96} height={380} fill="#2a1a0e" /><g transform={`rotate(${a} 0 -420)`}><line x1={0} y1={-420} x2={0} y2={-130} stroke={muka} strokeWidth={3} opacity={0.7} /><circle cx={0} cy={-120} r={26} fill={muka} opacity={0.75} /></g></g>); };
/** Pintu papan dengan palang; ketuk = getar (0..1); celah = warna cahaya luar di sela papan */
export const PintuPapan: React.FC<{ x: number; y: number; w?: number; h?: number; t?: number; ketuk?: number; celah?: string; c?: string; palang?: boolean }> = ({ x, y, w = 360, h = 820, t = 0, ketuk = 0, celah = '#9cc4e4', c = '#2a170b', palang = true }) => { const g = ketuk * 4 * sn(t * 70); return (<g transform={`translate(${x + g} ${y})`}>
  <rect x={-w / 2 - 30} y={-h - 30} width={w + 60} height={h + 30} fill={INK} />
  {celah && <rect x={-w / 2} y={-h} width={w} height={h} fill={celah} />}
  {Array.from({ length: 5 }, (_, i) => { const pw = w / 5; return <g key={i}><rect x={-w / 2 + i * pw + 3} y={-h} width={pw - 7} height={h} fill={c} />{[0, 1, 2].map((k) => <path key={k} d={`M ${-w / 2 + i * pw + 14 + R(i, k) * 30} ${-h + 120 + k * 230} q 5 30 0 70`} stroke="#000" strokeWidth={1.6} fill="none" opacity={0.4} />)}</g>; })}
  {celah && <rect x={-w / 2} y={-6} width={w} height={6} fill={celah} opacity={0.9} />}
  <rect x={-w / 2} y={-h * 0.72} width={w} height={34} fill="#1a0d06" /><rect x={-w / 2} y={-h * 0.3} width={w} height={34} fill="#1a0d06" />
  {palang && <g><rect x={-w / 2 - 50} y={-h * 0.52} width={w + 100} height={30} rx={4} fill="#120804" /><rect x={-w / 2 - 60} y={-h * 0.52 - 12} width={22} height={54} fill="#0a0503" /><rect x={w / 2 + 38} y={-h * 0.52 - 12} width={22} height={54} fill="#0a0503" /></g>}
</g>); };
export const Gayung: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = INK }) => (<g transform={`translate(${x} ${y}) scale(${s})`} fill={c}><path d="M -60 -60 C -60 0 60 0 60 -60 Z" /><rect x={50} y={-70} width={150} height={16} rx={6} transform="rotate(-18 50 -62)" /></g>);
export const KalengBiskuit: React.FC<{ x: number; y: number; s?: number; buka?: boolean; uang?: number }> = ({ x, y, s = 1, buka = true, uang = 1 }) => (<g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-120} y={-110} width={240} height={110} rx={10} fill="#1e2a2a" /><rect x={-120} y={-80} width={240} height={10} fill="#c8a24a" opacity={0.5} />
  {buka ? <g>{Array.from({ length: Math.round(6 * uang) }, (_, i) => <rect key={i} x={-100 + i * 6} y={-118 - i * 3} width={190} height={14} fill={i % 2 ? '#8fae7a' : '#b9c79a'} opacity={0.9} transform={`rotate(${(R(i) - 0.5) * 6} 0 -110)`} />)}<path d="M -120 -110 L 120 -110 L 150 -250 L -90 -250 Z" fill="#253434" opacity={0.95} /></g> : <rect x={-126} y={-124} width={252} height={20} rx={6} fill="#253434" />}</g>);
/** Ayunan bayi kain digantung tali ijuk dari balok */
export const Ayunan: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; tali?: string }> = ({ x, y, s = 1, t, c = '#2a1a10', tali = '#4a3420' }) => { const a = 4 * sn(t * 1.6); return (<g transform={`translate(${x} ${y}) scale(${s}) rotate(${a} 0 -700)`}><path d="M -8 -700 L -90 -220 M 8 -700 L 90 -220" stroke={tali} strokeWidth={6} fill="none" /><path d="M -8 -700 C -4 -500 4 -400 0 -260" stroke={tali} strokeWidth={4} fill="none" strokeDasharray="10 6" opacity={0.7} /><path d="M -110 -230 C -110 -80 110 -80 110 -230 C 60 -200 -60 -200 -110 -230 Z" fill={c} /><path d="M -96 -210 C -40 -150 40 -150 96 -210" stroke="#000" strokeWidth={3} opacity={0.3} fill="none" /></g>); };
export const PanciGantung: React.FC<{ x: number; y: number; n?: number; c?: string }> = ({ x, y, n = 3, c = INK }) => (<g transform={`translate(${x} ${y})`} fill={c}><rect x={-20} y={-6} width={n * 110 + 40} height={10} />{Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${i * 110 + 30} 0)`}><line y2={50 + i * 8} stroke={c} strokeWidth={3} /><path d={`M -38 ${50 + i * 8} L 38 ${50 + i * 8} L 30 ${110 + i * 12} L -30 ${110 + i * 12} Z`} /></g>)}</g>);
export const Tungku: React.FC<{ x: number; y: number; s?: number; t: number; c?: string }> = ({ x, y, s = 1, t, c = '#1a0e07' }) => { const f = nyala(t, 3); return (<g transform={`translate(${x} ${y}) scale(${s})`}><path d="M -170 0 L -150 -170 L 150 -170 L 170 0 Z" fill={c} /><path d="M -60 0 C -60 -80 60 -80 60 0 Z" fill="#ff8a30" opacity={0.75 * f} /><path d="M -40 0 C -36 -40 -10 -50 0 -70 C 10 -50 36 -40 40 0 Z" fill="#ffd27a" opacity={0.8 * f} /><ellipse cx={0} cy={-190} rx={120} ry={22} fill={INK} /><path d="M -110 -190 C -110 -280 110 -280 110 -190 Z" fill={INK} /></g>); };
export const GarisGaram: React.FC<{ x: number; y: number; w?: number; c?: string }> = ({ x, y, w = 500, c = '#e8e2d4' }) => (<g transform={`translate(${x} ${y})`}>{Array.from({ length: Math.round(w / 22) }, (_, i) => <rect key={i} x={-w / 2 + i * 22 + R(i) * 6} y={-3 + R(i, 1) * 4} width={10 + R(i, 2) * 6} height={4} rx={2} fill={c} opacity={0.85} />)}</g>);
export const Lidi: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string }> = ({ x, y, s = 1, r = 0, c = '#efe6d0' }) => (<g transform={`translate(${x} ${y}) scale(${s}) rotate(${r})`}><path d="M 0 0 L 3 -420" stroke={c} strokeWidth={5} strokeLinecap="round" /></g>);
/** Air merembes dari bawah pintu: genangan berkilau yang melebar (p 0..1) */
export const Rembes: React.FC<{ x: number; y: number; p: number; t: number; c?: string }> = ({ x, y, p, t, c = '#8fb6cf' }) => (<g transform={`translate(${x} ${y})`}><path d={`M ${-180 * p} 0 C ${-200 * p} ${30 * p} ${-90 * p} ${70 * p} ${10 * p} ${80 * p} C ${120 * p} ${76 * p} ${220 * p} ${40 * p} ${190 * p} 0 Z`} fill={c} opacity={0.32} /><path d={`M ${-120 * p} ${20 * p} C ${-40 * p} ${44 * p} ${40 * p} ${48 * p} ${120 * p} ${24 * p}`} stroke="#e8f6ff" strokeWidth={2} fill="none" opacity={0.35 + 0.2 * sn(t * 3)} /></g>);

/** Kerudung/selendang putih longgar untuk tokoh perempuan, dalam koordinat lokal Tokoh. Pakai lewat <BersamaTokoh>,
 *  karena Tokoh perempuan tidak menggambar prop extra. */
export const Selendang: React.FC<{ t?: number; c?: string }> = ({ t = 0, c = '#e9e1cf' }) => { const w = 5 * sn(t * 1.1); return (<g>
  <path d={`M 46 -968 C 30 -1004 -44 -1006 -62 -950 C -76 -900 -72 -840 -86 -790 C -98 -740 -106 -690 ${-112 + w} -636 L ${-72 + w} -646 C -62 -700 -42 -760 -24 -800 C -12 -830 -26 -880 -14 -920 C -2 -950 28 -958 46 -968 Z`} fill={c} />
  <path d={`M -40 -930 C -50 -870 -56 -810 ${-80 + w * 0.6} -700`} stroke="#8c8270" strokeWidth={4} fill="none" opacity={0.45} />
  <path d="M 30 -982 C 0 -996 -36 -990 -52 -956" stroke="#fffaf0" strokeWidth={4} fill="none" opacity={0.7} /></g>); };

/** Ratakan isi menjadi siluet hitam pekat (gaya kelir), dengan garis cahaya hangat setipis rambut di tepinya. */
export const Siluet: React.FC<{ rim?: string; r?: number; warna?: string; children: React.ReactNode }> = ({ rim = '#f0c88a', r = 1.4, warna = INK, children }) => { const id = uid(); return (<g><defs><filter id={id} x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB"><feFlood floodColor={warna} result="k" /><feComposite in="k" in2="SourceAlpha" operator="in" result="f" /><feMorphology in="SourceAlpha" operator="dilate" radius={r} result="d" /><feFlood floodColor={rim} floodOpacity={0.5} /><feComposite in2="d" operator="in" result="rr" /><feGaussianBlur in="rr" stdDeviation={r * 0.7} result="rb" /><feMerge><feMergeNode in="rb" /><feMergeNode in="f" /></feMerge></filter></defs><g filter={`url(#${id})`}>{children}</g></g>); };

// ───────────────────────── LUAR ─────────────────────────
/** Langit malam/senja bergradasi dengan cahaya bulan atau cakrawala */
export const Langit: React.FC<{ pal?: Pal; W?: number; H?: number; bulan?: [number, number] | null; t?: number }> = ({ pal = PAL.amber, W = 1080, H = 1200, bulan = null, t = 0 }) => { const id = uid(); return (<g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={pal.langit[0]} /><stop offset="0.6" stopColor={pal.langit[1]} /><stop offset="1" stopColor={pal.langit[2]} /></linearGradient><radialGradient id={id + 'm'}><stop offset="0" stopColor="#fff6e2" stopOpacity="0.9" /><stop offset="0.12" stopColor="#ffe6b8" stopOpacity="0.5" /><stop offset="1" stopColor={pal.langit[2]} stopOpacity="0" /></radialGradient></defs>
  <rect width={W} height={H} fill={`url(#${id})`} />{bulan && <g><circle cx={bulan[0]} cy={bulan[1]} r={360} fill={`url(#${id}m)`} /><circle cx={bulan[0]} cy={bulan[1]} r={46} fill="#fbf1dc" /></g>}
  {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={R(i, 1) * W} cy={R(i, 2) * H * 0.5} r={0.8 + R(i, 3) * 1.4} fill="#fff" opacity={(0.15 + 0.4 * R(i, 4)) * (0.7 + 0.3 * sn(t * 2 + i))} />)}</g>); };
/** Bukit siluet berlapis dengan kabut di antaranya (lapis 0 = paling jauh) */
export const Bukit: React.FC<{ pal?: Pal; y: number; lapis?: number; W?: number; seed?: number; tinggi?: number; t?: number }> = ({ pal = PAL.amber, y, lapis = 0, W = 1080, seed = 1, tinggi = 160, t = 0 }) => { const id = uid(), n = 9, pts = Array.from({ length: n + 1 }, (_, i) => [i * W / n, y - tinggi * (0.35 + 0.65 * R(i + seed * 13, lapis))]); const d = `M -20 ${y + 600} L -20 ${pts[0][1]} ` + pts.map(([x, yy], i) => (i ? `Q ${x - W / n / 2} ${yy - 40 * R(i, seed)} ${x} ${yy}` : '')).join(' ') + ` L ${W + 20} ${y + 600} Z`;
  return (<g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={pal.kabut} stopOpacity={0.5 - lapis * 0.12} /><stop offset="1" stopColor={pal.kabut} stopOpacity={0} /></linearGradient></defs><path d={d} fill={pal.siluet[Math.min(3, lapis)]} /><rect x={0} y={y - tinggi * 0.4} width={W} height={tinggi * 1.2} fill={`url(#${id})`} transform={`translate(${12 * sn(t * 0.1 + lapis)} 0)`} /></g>); };
export const Kelapa: React.FC<{ x: number; y: number; s?: number; t?: number; c?: string; condong?: number }> = ({ x, y, s = 1, t = 0, c = INK, condong = 14 }) => { const tp: [number, number] = [condong * 12, -900], w = 2.5 * sn(t * 0.8 + x); return (<g transform={`translate(${x} ${y}) scale(${s})`}><path d={`M -16 0 C -10 -300 ${tp[0] * 0.5} -600 ${tp[0] - 6} ${tp[1]} L ${tp[0] + 6} ${tp[1]} C ${tp[0] * 0.5 + 14} -600 12 -300 16 0 Z`} fill={c} />{Array.from({ length: 9 }, (_, i) => { const a = -160 + i * 40 + w * 3 + (i % 2) * 8; const r = (a * Math.PI) / 180, L = 300 + R(i, 4) * 80; const ex = tp[0] + Math.cos(r) * L, ey = tp[1] + Math.sin(r) * L * 0.55 + 80; return <g key={i}><path d={`M ${tp[0]} ${tp[1]} Q ${(tp[0] + ex) / 2} ${Math.min(tp[1], ey) - 90} ${ex} ${ey}`} stroke={c} strokeWidth={7} fill="none" />{Array.from({ length: 10 }, (_, j) => { const u = 0.2 + j * 0.08, px = tp[0] + (ex - tp[0]) * u, py = tp[1] + (ey - tp[1]) * u - 90 * 4 * u * (1 - u); return <path key={j} d={`M ${px} ${py} l ${Math.cos(r + 1.2) * 60} ${50 + Math.sin(r) * 20} M ${px} ${py} l ${Math.cos(r - 1.2) * 60} ${50 - Math.sin(r) * 20}`} stroke={c} strokeWidth={4} />; })}</g>; })}{[0, 1, 2].map((i) => <circle key={i} cx={tp[0] - 20 + i * 20} cy={tp[1] + 30} r={18} fill={c} />)}</g>); };
export const Pisang: React.FC<{ x: number; y: number; s?: number; t?: number; c?: string }> = ({ x, y, s = 1, t = 0, c = INK }) => (<g transform={`translate(${x} ${y}) scale(${s})`} fill={c}><path d="M -22 0 L -14 -430 L 14 -430 L 22 0 Z" />
  {[[-1, 0.2], [1, 0.1], [-1, 0.75], [1, 0.8], [1, 1.35], [-1, 1.3]].map(([d, a], i) => { const w = 0.04 * sn(t * 0.9 + i), ang = (a + w) * d, L = 330 - i * 12; const ex = d * L * Math.cos(ang * 0.9), ey = -430 - L * Math.sin(1.25 - ang * 0.9) * 0.8 + L * 0.25;
    const mx = ex * 0.55, my = Math.min(-430, ey) - 120; const n = 7; return <g key={i}><path d={`M 0 -430 Q ${mx} ${my} ${ex} ${ey} Q ${mx * 0.9} ${my + 60} 0 -405 Z`} />{Array.from({ length: n }, (_, j) => { const u = 0.3 + j * 0.1, px = (1 - u) * (1 - u) * 0 + 2 * (1 - u) * u * mx + u * u * ex, py = (1 - u) * (1 - u) * -430 + 2 * (1 - u) * u * my + u * u * ey; return <path key={j} d={`M ${px} ${py} l ${d * 10} 34 l ${d * 18} -8 Z`} />; })}</g>; })}
  <path d="M 6 -430 C 40 -410 52 -340 44 -290" stroke={c} strokeWidth={6} fill="none" /><ellipse cx={44} cy={-270} rx={16} ry={34} /></g>);
/** Beringin: tajuk lebar, batang berlekuk, akar gantung bergoyang */
export const Beringin: React.FC<{ x: number; y: number; s?: number; t?: number; c?: string }> = ({ x, y, s = 1, t = 0, c = INK }) => (<g transform={`translate(${x} ${y}) scale(${s})`} fill={c}><path d="M -130 0 C -90 -120 -70 -260 -80 -420 L 80 -420 C 70 -260 90 -120 130 0 Z" /><path d="M -130 0 C -200 0 -240 20 -260 30 L 260 30 C 240 20 200 0 130 0 Z" />
  {Array.from({ length: 16 }, (_, i) => { const a = (i / 15) * Math.PI, cx = -Math.cos(a) * 520, cy = -540 - Math.sin(a) * 300; return <ellipse key={i} cx={cx} cy={cy} rx={170 + R(i) * 60} ry={120 + R(i, 2) * 40} />; })}<ellipse cx={0} cy={-700} rx={430} ry={260} />
  {Array.from({ length: 26 }, (_, i) => { const ax = -480 + i * 38 + R(i, 5) * 20, ay = -460 - R(i, 6) * 60, L = 200 + R(i, 7) * 260, w = 6 * sn(t * 0.7 + i); return <path key={i} d={`M ${ax} ${ay} q ${w} ${L / 2} ${w * 1.6} ${L}`} stroke={c} strokeWidth={2 + R(i, 8) * 2.4} fill="none" />; })}</g>);
/** Rumah panggung kayu dengan tangga dan jendela menyala; tanduk = atap bersilang (gaya Bugis) */
export const RumahPanggung: React.FC<{ x: number; y: number; s?: number; t?: number; c?: string; nyalaJendela?: boolean; tanduk?: boolean; cahaya?: string }> = ({ x, y, s = 1, t = 0, c = INK, nyalaJendela = true, tanduk = true, cahaya = '#ffc06a' }) => { const f = nyala(t, 7); return (<g transform={`translate(${x} ${y}) scale(${s})`}>
  {[-300, -150, 0, 150, 300].map((px) => <rect key={px} x={px - 14} y={-300} width={28} height={300} fill={c} />)}<path d="M -300 -300 L 300 -300 M -300 -150 L 300 -150" stroke={c} strokeWidth={8} opacity={0.6} />
  <rect x={-340} y={-640} width={680} height={350} fill={c} /><path d="M -380 -630 L 0 -900 L 380 -630 Z" fill={c} />{tanduk && <path d="M -40 -930 L 40 -870 M 40 -930 L -40 -870" stroke={c} strokeWidth={16} />}
  {nyalaJendela && <g><rect x={60} y={-580} width={140} height={170} fill={cahaya} opacity={0.85 * f} /><path d="M 130 -580 L 130 -410 M 60 -495 L 200 -495" stroke={c} strokeWidth={8} /><rect x={-30} y={-640} width={360} height={360} fill={cahaya} opacity={0.06 * f} style={{ mixBlendMode: 'screen' }} /></g>}
  <rect x={-220} y={-590} width={120} height={300} fill={c} stroke="#000" strokeWidth={3} />
  <g transform="translate(-160 -290)">{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-70 - i * 18} y={i * 50} width={140} height={10} fill={c} />)}<path d="M -64 0 L -170 300 M 64 0 L -40 300" stroke={c} strokeWidth={12} /></g></g>); };
/** Atap genteng sisik siluet (tepi bergelombang) untuk shot rumah kampung */
export const AtapGenteng: React.FC<{ x: number; y: number; w?: number; s?: number; c?: string }> = ({ x, y, w = 700, s = 1, c = INK }) => (<g transform={`translate(${x} ${y}) scale(${s})`} fill={c}><path d={`M ${-w / 2} 0 L 0 ${-w * 0.36} L ${w / 2} 0 Z`} />{Array.from({ length: Math.round(w / 36) }, (_, i) => <circle key={i} cx={-w / 2 + 18 + i * 36} cy={2} r={18} />)}<rect x={-w / 2 + 40} y={0} width={w - 80} height={w * 0.35} /></g>);
/** Pita tanah gelap di bawah (lantai dunia luar) dengan rumput rapat bergoyang di tepinya */
export const Tanah: React.FC<{ y: number; c?: string; W?: number; H?: number; t?: number; rumput?: boolean }> = ({ y, c = '#0a0503', W = 1080, H = 1920, t = 0, rumput = true }) => (<g><rect y={y} width={W} height={H - y} fill={c} />{rumput && Array.from({ length: 140 }, (_, i) => { const x = i * (W / 140) + R(i) * 6, h = 18 + R(i, 1) * 46, w = 3 * sn(t * 1.3 + i * 0.4); return <path key={i} d={`M ${x - 3} ${y + 2} Q ${x + w} ${y - h / 2} ${x + w * 2} ${y - h} Q ${x + w + 1} ${y - h / 2} ${x + 3} ${y + 2} Z`} fill={c} />; })}</g>);
/** Pita kabut melayang */
export const Kabut: React.FC<{ y: number; c?: string; op?: number; t?: number; W?: number; tebal?: number }> = ({ y, c = '#d9894a', op = 0.25, t = 0, W = 1080, tebal = 140 }) => { const id = uid(); return (<g><defs><filter id={id} x="-20%" y="-100%" width="140%" height="300%"><feGaussianBlur stdDeviation={tebal / 3} /></filter></defs><g filter={`url(#${id})`} opacity={op}>{Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={((i * 260 + t * 14 * (1 + i % 2)) % (W + 500)) - 250} cy={y + 20 * sn(i)} rx={260} ry={tebal / 2} fill={c} />)}</g></g>); };
/** Garis tepi putih tipis bercahaya untuk tokoh di thumbnail (aturan sampul WINGIT) */
export const GarisCahaya: React.FC<{ tebal?: number; warna?: string; children: React.ReactNode }> = ({ tebal = 4, warna = '#fffaf0', children }) => { const id = uid(); return (<g><defs><filter id={id} x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius={tebal} result="d" /><feFlood floodColor={warna} /><feComposite in2="d" operator="in" result="w" /><feGaussianBlur in="w" stdDeviation={tebal * 2.2} result="g" /><feMerge><feMergeNode in="g" /><feMergeNode in="w" /><feMergeNode in="SourceGraphic" /></feMerge></filter></defs><g filter={`url(#${id})`}>{children}</g></g>); };

/** Gambar isi (mis. <Selendang>) di koordinat lokal sebuah Tokoh: samakan x, y, s, dir, sit, fat, tall dengan Tokoh-nya. */
export const BersamaTokoh: React.FC<{ x: number; y: number; s?: number; dir?: 1 | -1; sit?: boolean; fat?: number; tall?: number; children: React.ReactNode }> = ({ x, y, s = 0.42, dir = 1, sit = false, fat = 1, tall = 1, children }) => (<g transform={`translate(${x} ${y + (sit ? 236 : 0) * s}) scale(${dir * s * fat} ${s * tall})`}>{children}</g>);
/** Dingklik: bangku kayu pendek untuk tokoh duduk (tinggi dudukan h) */
export const Dingklik: React.FC<{ x: number; y: number; h?: number; w?: number; c?: string }> = ({ x, y, h = 120, w = 130, c = INK }) => (<g transform={`translate(${x} ${y})`} fill={c}><rect x={-w / 2} y={-h} width={w} height={16} rx={3} /><path d={`M ${-w / 2 + 10} ${-h + 14} L ${-w / 2 + 2} 0 L ${-w / 2 + 16} 0 L ${-w / 2 + 24} ${-h + 14} Z M ${w / 2 - 10} ${-h + 14} L ${w / 2 - 2} 0 L ${w / 2 - 16} 0 L ${w / 2 - 24} ${-h + 14} Z`} /></g>);
