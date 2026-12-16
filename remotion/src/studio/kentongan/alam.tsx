import React from 'react';
import { W, H, R, sn, cs, cl, mix, uid, angin as anginT, rad } from '../visual/alat';
import { Layar, Pendar, SUASANA, type Suasana } from '../visual/cahaya';

// ALAM BARU untuk video "Kentongan Tiga Kali": Desa Wonokerto malam. Semua digambar baru di file ini
// (langit berbulan berkabut, rumah papan beratap kampung, gapura desa, jalan tanah berlubang, bambu, pisang,
// beringin di ujung jalan, pagar bambu, kabut rendah). Hanya mengimpor alat umum dari visual/.

export const HITAM = '#090605';
export const TEPI = '#ffc27a';
/** suasana luar: langit tembaga keunguan, lampu minyak pos ronda jadi sumber hangat */
export const SU_DESA: Suasana = { ...SUASANA.malamLuar, layar: ['#e0a068', '#3e3a50', '#0c0e18'] };
/** suasana dalam rumah Pak Rusman */
export const SU_RUMAH: Suasana = { ...SUASANA.malamDalam, layar: ['#f0b46c', '#8a4a2a', '#2a120a'] };
/** kenangan: desa terbakar tiga puluh tahun lalu */
export const SU_BAKAR: Suasana = { ...SUASANA.senja, layar: ['#ffcc80', '#c0502a', '#3a120a'] };

type Pt = [number, number];
/** kurva mulus Catmull-Rom lewat titik-titik */
export const mulus = (pts: Pt[], tutup = true) => {
  const n = pts.length, g = (i: number) => pts[tutup ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < (tutup ? n : n - 1); i++) {
    const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    d += ` C ${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d + (tutup ? ' Z' : '');
};
/** bentuk bergerigi lembut (tajuk, semak) di sekitar (cx, cy) */
export const gerumbul = (cx: number, cy: number, rx: number, ry: number, n: number, seed: number, kasar = 0.25, rataBawah = false): Pt[] =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2, k = 1 + kasar * (R(i, seed) - 0.5) * 2;
    let y = cy + Math.sin(a) * ry * k; if (rataBawah && y > cy) y = cy + (y - cy) * 0.3;
    return [cx + Math.cos(a) * rx * k, y] as Pt;
  });

/** Langit malam desa: Layar hangat dari lampu, bulan sabit tua berkabut (pengisi dingin), awan tipis berarak pelan, bintang. */
export const LangitDesa: React.FC<{ t: number; lx: number; ly: number; r?: number; su?: Suasana; bulan?: [number, number, number] | null; awan?: number; bintang?: number; seed?: number }> =
  ({ t, lx, ly, r = 1500, su = SU_DESA, bulan = [800, 300, 46], awan = 0.4, bintang = 0.7, seed = 0 }) => {
  const id = uid('ld');
  return (<g>
    <Layar su={su} lx={lx} ly={ly} r={r} t={t} seed={seed} tekstur={0.1} />
    {bintang > 0 && Array.from({ length: 46 }, (_, i) => <circle key={i} cx={R(i, seed + 50) * W} cy={R(i, seed + 51) * H * 0.42} r={1 + 1.8 * R(i, seed + 52)} fill="#efe6e2" opacity={bintang * (0.2 + 0.4 * (0.5 + 0.5 * sn(t * (0.8 + R(i, 4)) + i)))} />)}
    {bulan && <g>
      <Pendar x={bulan[0]} y={bulan[1]} r={bulan[2] * 7} c="#aab8d0" t={t} op={0.5} />
      <defs><mask id={id + 'm'}><rect width={W} height={H} fill="#000" /><circle cx={bulan[0]} cy={bulan[1]} r={bulan[2]} fill="#fff" /><circle cx={bulan[0] - bulan[2] * 0.42} cy={bulan[1] - bulan[2] * 0.12} r={bulan[2] * 0.95} fill="#000" /></mask></defs>
      <circle cx={bulan[0]} cy={bulan[1]} r={bulan[2]} fill="#3a3440" opacity={0.35} />
      <circle cx={bulan[0]} cy={bulan[1]} r={bulan[2]} fill="#f0ece0" mask={`url(#${id}m)`} />
    </g>}
    {awan > 0 && <g>
      <defs><filter id={id} x="0" y="0" width={W} height={H} filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency="0.0019 0.012" numOctaves={3} seed={seed + 23} /><feColorMatrix type="matrix" values="0 0 0 0 0.12  0 0 0 0 0.09  0 0 0 0 0.13  0 0 0 2.5 -1.3" /></filter></defs>
      <g transform={`translate(${((t * 7) % 320) - 160} 0)`} opacity={awan}><rect x={-240} y={0} width={W + 480} height={H * 0.5} filter={`url(#${id})`} /></g>
    </g>}
  </g>);
};

/** kabut rendah berlapis yang bergeser pelan */
export const KabutRendah: React.FC<{ y: number; t: number; op?: number; c?: string; tebal?: number; seed?: number }> = ({ y, t, op = 0.4, c = '#a89aa4', tebal = 160, seed = 0 }) => {
  const id = uid('kr');
  return (<g opacity={op}>
    <defs><linearGradient id={id} x1="0" y1={y - tebal} x2="0" y2={y + tebal} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={c} stopOpacity={0} /><stop offset="0.5" stopColor={c} stopOpacity={0.7} /><stop offset="1" stopColor={c} stopOpacity={0} /></linearGradient></defs>
    {[0, 1, 2].map((i) => { const dx = ((t * (10 + i * 6) + i * 200 + seed * 50) % 700) - 350; return <path key={i} d={`M ${-400 + dx} ${y + 20 * i} q 300 ${-40 - 20 * i} 600 0 t 600 0 t 600 0 L ${1400 + dx} ${y + tebal} L ${-400 + dx} ${y + tebal} Z`} fill={`url(#${id})`} opacity={0.6 - i * 0.12} transform={`translate(0 ${-tebal * 0.4})`} />; })}
  </g>);
};

/** rumah papan beratap kampung (pelana), tiang, jendela berdaun kayu yang bisa ditutup, bisa ada cahaya di celahnya */
export const RumahPapan: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; seed?: number; cahaya?: number; tutup?: number; dir?: 1 | -1; papan?: boolean; tepi?: string; tepiOp?: number }> =
  ({ x, y, s = 1, t, c = HITAM, seed = 0, cahaya = 0, tutup = 1, dir = 1, papan = true, tepi = TEPI, tepiOp = 0.3 }) => {
  const lw = 520, lh = 300, atap = 230, j0 = 120, j1 = 240, jy = -230, jh = 120, tu = cl(tutup);
  const daun = (side: -1 | 1) => { const w = 60 * mix(0.15, 1, tu); return side < 0 ? <rect x={j0} y={jy} width={w} height={jh} fill={c} /> : <rect x={j1 - w} y={jy} width={w} height={jh} fill={c} />; };
  return (<g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
    {/* badan rumah papan */}
    <rect x={-lw / 2} y={-lh} width={lw} height={lh} fill={c} />
    {papan && Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-lw / 2 + 20 + i * 58} ${-lh + 6} L ${-lw / 2 + 20 + i * 58} -6`} stroke={tepi} strokeOpacity={0.05 + 0.04 * R(i, seed)} strokeWidth={2} />)}
    {/* atap pelana dengan tritisan */}
    <path d={`M ${-lw / 2 - 70} ${-lh + 10} L ${-lw / 2 + 60} ${-lh - atap} L ${lw / 2 - 60} ${-lh - atap} L ${lw / 2 + 70} ${-lh + 10} Z`} fill={c} />
    <path d={`M ${-lw / 2 - 70} ${-lh + 10} L ${-lw / 2 + 60} ${-lh - atap} L ${lw / 2 - 60} ${-lh - atap}`} stroke={tepi} strokeOpacity={tepiOp} strokeWidth={3} fill="none" />
    {Array.from({ length: 12 }, (_, i) => <path key={`g${i}`} d={`M ${-lw / 2 - 50 + i * 52} ${-lh + 4} L ${-lw / 2 + 64 + i * 40} ${-lh - atap + 6}`} stroke="#000" strokeOpacity={0.3} strokeWidth={2} />)}
    {/* pintu */}
    <rect x={-170} y={-210} width={90} height={210} fill="#000" opacity={0.5} />
    {/* jendela: cahaya di belakang daun jendela */}
    {cahaya > 0 && <g><rect x={j0} y={jy} width={j1 - j0} height={jh} fill="#ffb868" opacity={0.75 * cahaya * (0.9 + 0.1 * sn(t * 7 + seed))} />
      <Pendar x={(j0 + j1) / 2} y={jy + jh / 2} r={220} c="#ffa850" t={t} seed={seed} op={0.6 * cahaya * (1 - tu * 0.85)} /></g>}
    {cahaya > 0 && <path d={`M ${(j0 + j1) / 2} ${jy} L ${(j0 + j1) / 2} ${jy + jh}`} stroke="#ffcc88" strokeWidth={3} opacity={0.6 * cahaya} />}
    {daun(-1)}{daun(1)}
    <rect x={j0 - 10} y={jy - 10} width={j1 - j0 + 20} height={jh + 20} fill="none" stroke={c} strokeWidth={14} />
    {/* tiang emper dan umpak */}
    {[-lw / 2 - 40, lw / 2 + 40].map((px, i) => <g key={`t${i}`}><rect x={px - 8} y={-lh + 10} width={16} height={lh - 10} fill={c} /><rect x={px - 16} y={-14} width={32} height={14} fill={c} /></g>)}
  </g>);
};

/** gapura desa dari bata dengan papan nama, (x, y) = tengah bawah */
export const Gapura: React.FC<{ x: number; y: number; s?: number; c?: string; teks?: string; tepi?: string; tepiOp?: number; t: number }> = ({ x, y, s = 1, c = HITAM, teks = 'DESA WONOKERTO', tepi = TEPI, tepiOp = 0.45, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-1, 1].map((k) => <g key={k} transform={`translate(${k * 260} 0)`}>
      <path d="M -50 0 L -50 -380 L -64 -390 L -40 -430 L 0 -470 L 40 -430 L 64 -390 L 50 -380 L 50 0 Z" fill={c} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M -50 ${-70 - i * 66} L 50 ${-70 - i * 66}`} stroke="#000" strokeOpacity={0.35} strokeWidth={4} />)}
      <path d={`M ${-k * 50} 0 L ${-k * 50} -380`} stroke={tepi} strokeOpacity={tepiOp} strokeWidth={4} />
    </g>)}
    {/* papan nama melengkung di atas, bergoyang sangat pelan */}
    <g transform={`rotate(${0.6 * sn(t * 0.9)} 0 -440)`}>
      <path d="M -230 -440 L 230 -440" stroke={c} strokeWidth={10} />
      <path d="M -180 -440 L -170 -410 M 180 -440 L 170 -410" stroke={c} strokeWidth={5} />
      <rect x={-200} y={-412} width={400} height={74} fill={c} />
      <rect x={-192} y={-404} width={384} height={58} fill="#1a1210" stroke={tepi} strokeOpacity={0.35} strokeWidth={2} />
      <text x={0} y={-364} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={36} letterSpacing={4} fill="#d8b890" opacity={0.85}>{teks}</text>
    </g>
  </g>
);

/** rumpun bambu: batang melengkung beruas, daun meruncing bergoyang angin pelan */
export const Bambu: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; n?: number; seed?: number; condong?: number }> = ({ x, y, s = 1, t, c = HITAM, n = 8, seed = 0, condong = 0.4 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
    {Array.from({ length: n }, (_, i) => {
      const a = (R(i, seed) - 0.5) * 30 + condong * 18, h = 900 + 500 * R(i, seed + 1), w = 14 + 8 * R(i, seed + 2), sw = 18 * anginT(t, seed + i * 0.3) + 6 * sn(t * 1.3 + i);
      const bx = (R(i, seed + 3) - 0.5) * 120, tip: Pt = [bx + Math.sin(rad(a)) * h + sw, -Math.cos(rad(a)) * h], mid: Pt = [bx + Math.sin(rad(a)) * h * 0.45 + sw * 0.3, -h * 0.5];
      return <g key={i}>
        <path d={`M ${bx} 0 Q ${mid[0]} ${mid[1]} ${tip[0]} ${tip[1]}`} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" />
        {Array.from({ length: 6 }, (_, k) => { const u = 0.15 + k * 0.14, px = mix(mix(bx, mid[0], u), mix(mid[0], tip[0], u), u), py = mix(mix(0, mid[1], u), mix(mid[1], tip[1], u), u); return <rect key={k} x={px - w * 0.7} y={py - 2} width={w * 1.4} height={4} />; })}
        {Array.from({ length: 9 }, (_, k) => { const u = 0.45 + k * 0.06, px = mix(mix(bx, mid[0], u), mix(mid[0], tip[0], u), u), py = mix(mix(0, mid[1], u), mix(mid[1], tip[1], u), u), side = k % 2 ? 1 : -1, l = 70 + 40 * R(k, seed + i), dr = side * (40 + 20 * R(k, i)) + 10 * sn(t * 1.6 + k + i) + 12 * anginT(t, seed + k);
          return <path key={`d${k}`} d={`M ${px} ${py} q ${dr * 0.5} ${l * 0.2} ${dr} ${l * 0.65} q ${-dr * 0.4} ${-l * 0.25} ${-dr * 0.85} ${-l * 0.55} Z`} />; })}
      </g>;
    })}
  </g>
);

/** pohon pisang: batang semu, daun lebar sobek-sobek terkulai, jantung pisang; bergoyang pelan */
export const Pisang: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; seed?: number }> = ({ x, y, s = 1, t, c = HITAM, seed = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
    <path d="M -34 0 Q -26 -260 -18 -520 L 18 -520 Q 26 -260 34 0 Z" />
    {Array.from({ length: 7 }, (_, i) => {
      const a = -150 + i * 42 + 8 * R(i, seed), sw = 6 * sn(t * 1.1 + i * 0.9 + seed) + 8 * anginT(t, seed + i), l = 380 + 120 * R(i, seed + 1);
      const ar = rad(a + sw), ux = Math.cos(ar), uy = Math.sin(ar), lent = 0.35 + 0.3 * R(i, seed + 2);
      const tip: Pt = [ux * l, -520 + uy * l + lent * l * 0.6], mid: Pt = [ux * l * 0.5, -520 + uy * l * 0.5 - 30];
      const lebar = 70, nx = -uy, ny = ux;
      return <g key={i}>
        <path d={`M 0 -520 Q ${mid[0]} ${mid[1]} ${tip[0]} ${tip[1]}`} stroke={c} strokeWidth={8} fill="none" />
        <path d={`M 0 -520 Q ${mid[0] + nx * lebar} ${mid[1] + ny * lebar} ${tip[0]} ${tip[1]} Q ${mid[0] - nx * lebar * 0.6} ${mid[1] - ny * lebar * 0.6} 0 -520 Z`} />
      </g>;
    })}
    <path d={`M 10 -470 q 30 60 ${10 + 6 * sn(t * 0.9)} 150`} stroke={c} strokeWidth={6} fill="none" />
    <ellipse cx={14 + 6 * sn(t * 0.9)} cy={-300} rx={22} ry={38} />
  </g>
);

/** beringin tua: batang lebar beralur, tajuk gelap besar, tirai akar gantung bergoyang */
export const Beringin: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; seed?: number }> = ({ x, y, s = 1, t, c = HITAM, seed = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
    <path d="M -150 0 Q -90 -160 -110 -400 Q -60 -520 0 -540 Q 70 -520 110 -400 Q 90 -160 150 0 Z" />
    {[-1, 1].map((k) => <path key={k} d={`M ${k * 40} -480 Q ${k * 200} -640 ${k * 420} -700 L ${k * 420} -670 Q ${k * 200} -600 ${k * 60} -440 Z`} />)}
    {Array.from({ length: 9 }, (_, i) => <path key={`t${i}`} d={mulus(gerumbul(-460 + i * 115, -760 - 120 * R(i, seed), 190, 130, 12, seed + i, 0.3))} />)}
    {Array.from({ length: 34 }, (_, i) => { const ax = -480 + i * 29 + 10 * R(i, seed + 5), ay = -650 - 40 * R(i, seed + 6), l = 260 + 320 * R(i, seed + 7), sw = 14 * sn(t * 0.9 + i * 0.5) + 16 * anginT(t, seed + i * 0.2);
      return <path key={`a${i}`} d={`M ${ax} ${ay} q ${sw * 0.4} ${l * 0.5} ${sw} ${l}`} stroke={c} strokeWidth={2 + 3 * R(i, seed + 8)} fill="none" />; })}
  </g>
);

/** pagar bambu belah dari x0 ke x1 */
export const PagarBambu: React.FC<{ x0: number; x1: number; y: number; h?: number; c?: string; t: number; miring?: number }> = ({ x0, x1, y, h = 120, c = HITAM, t, miring = 0 }) => {
  const n = Math.max(2, Math.floor((x1 - x0) / 26));
  return (<g fill={c}>
    {Array.from({ length: n }, (_, i) => { const px = x0 + i * (x1 - x0) / (n - 1), hh = h * (0.85 + 0.15 * R(i, 3)); return <path key={i} d={`M ${px - 6} ${y} L ${px - 6} ${y - hh + 8} L ${px} ${y - hh} L ${px + 6} ${y - hh + 8} L ${px + 6} ${y} Z`} transform={`rotate(${miring * (R(i, 5) - 0.5) * 6} ${px} ${y})`} />; })}
    <rect x={x0 - 10} y={y - h * 0.7} width={x1 - x0 + 20} height={8} />
    <rect x={x0 - 10} y={y - h * 0.32} width={x1 - x0 + 20} height={8} />
  </g>);
};

/** rumput liar di tepi jalan */
export const Rumput: React.FC<{ x0: number; x1: number; y: number; h?: number; n?: number; c?: string; t: number; seed?: number }> = ({ x0, x1, y, h = 80, n = 30, c = HITAM, t, seed = 0 }) => (
  <g fill={c}>{Array.from({ length: n }, (_, i) => { const px = mix(x0, x1, R(i, seed)), hh = h * (0.5 + 0.7 * R(i, seed + 1)), sw = 10 * anginT(t, seed + i * 0.3) + 4 * sn(t * 2 + i); return <path key={i} d={`M ${px - 4} ${y} Q ${px + sw * 0.3} ${y - hh * 0.6} ${px + sw} ${y - hh} Q ${px + sw * 0.3 + 3} ${y - hh * 0.5} ${px + 4} ${y} Z`} />; })}</g>
);

/** jalan tanah desa dalam perspektif: dari titik hilang (vx, vy) melebar ke bawah, bekas roda, genangan memantulkan lampu */
export const JalanTanah: React.FC<{ vx: number; vy: number; y1?: number; lebar?: number; t: number; c?: string; lx?: number; seed?: number }> = ({ vx, vy, y1 = H + 40, lebar = 1300, t, c = '#2a1c18', lx = 540, seed = 0 }) => {
  const id = uid('jt'), kiri = vx - lebar / 2, kanan = vx + lebar / 2;
  return (<g>
    <defs><linearGradient id={id} x1="0" y1={vy} x2="0" y2={y1} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#5a4038" stopOpacity={0.8} /><stop offset="0.3" stopColor={c} /><stop offset="1" stopColor="#0c0806" /></linearGradient></defs>
    <path d={`M ${vx - 20} ${vy} L ${vx + 20} ${vy} L ${kanan} ${y1} L ${kiri} ${y1} Z`} fill={`url(#${id})`} />
    {[-0.22, 0.22].map((k, i) => <path key={i} d={`M ${vx + k * 20} ${vy} L ${vx + k * lebar * 0.9} ${y1}`} stroke="#0a0604" strokeWidth={14} opacity={0.5} />)}
    {Array.from({ length: 6 }, (_, i) => { const u = 0.25 + 0.12 * i + 0.05 * R(i, seed), py = mix(vy, y1, u * u), px = vx + (R(i, seed + 1) - 0.5) * lebar * u * 0.8, rx = 30 + 120 * u * u;
      return <g key={`g${i}`}><ellipse cx={px} cy={py} rx={rx} ry={rx * 0.16} fill="#0a0808" opacity={0.7} /><ellipse cx={px + (lx - px) * 0.05} cy={py} rx={rx * 0.6} ry={rx * 0.06} fill="#e8a868" opacity={0.18 + 0.06 * sn(t * 3 + i)} /></g>; })}
    {Array.from({ length: 40 }, (_, i) => { const u = R(i, seed + 9), py = mix(vy, y1, u * u), px = vx + (R(i, seed + 10) - 0.5) * lebar * u; return <ellipse key={`k${i}`} cx={px} cy={py} rx={3 + 8 * u} ry={2 + 4 * u} fill="#0a0604" opacity={0.6} />; })}
  </g>);
};
