import React from 'react';
import { W, H, R, sn, cs, cl, mix, uid, kedip, rad } from '../visual/alat';
import { Layar, Pendar, SUASANA, type Suasana } from '../visual/cahaya';
import { hembus, kibar } from '../angin';

// ALAM DAN HALAMAN BARU untuk video "Kain Bayi Jangan Dibiarkan di Luar Saat Maghrib".
// Semua digambar baru di file ini: langit sore/maghrib/malam, kampung jauh dengan masjid kecil, pohon kelapa, pisang,
// rumpun bambu, pagar bambu, halaman tanah, rumput, dan JEMURAN BAYI (tiang bambu, tali, bedong, popok, baju kecil,
// topi bayi, jepit kayu) yang berayun pelan mengikuti angin. Hanya mengimpor alat umum (visual/, angin.tsx).

export const HITAM = '#0c0605';
export const SU_SORE: Suasana = { ...SUASANA.senja, layar: ['#ffdc9a', '#e58a46', '#5e2a18'] };
export const SU_MAGHRIB: Suasana = { ...SUASANA.senja, layar: ['#ffb070', '#b8442c', '#3a1220'], kabut: '#c86a4a' };
export const SU_MALAM: Suasana = SUASANA.malamDalam;
export const SU_LUAR: Suasana = { ...SUASANA.malamLuar, layar: ['#d89a62', '#7a3a26', '#1e0e10'] };
export const SU_KENANG: Suasana = { ...SUASANA.malamLuar, layar: ['#e8c890', '#8a6a48', '#241a12'] };
export const SU_GAIB: Suasana = SUASANA.gaib;

type Pt = [number, number];
export const halus = (pts: Pt[], tutup = true) => {
  const n = pts.length, g = (i: number) => pts[tutup ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < (tutup ? n : n - 1); i++) { const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2); d += ` C ${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`; }
  return d + (tutup ? ' Z' : '');
};
export const bulat = (cx: number, cy: number, rx: number, ry: number, n: number, seed: number, kasar = 0.22): Pt[] =>
  Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, k = 1 + kasar * (R(i, seed) - 0.5) * 2; return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k] as Pt; });

/** Langit satu sumber hangat: matahari rendah (sore), cahaya sisa di cakrawala (maghrib), atau bulan pucat (malam, pengisi saja). */
export const Langit: React.FC<{ su: Suasana; lx: number; ly: number; r?: number; t: number; matahari?: number; awan?: number; seed?: number; bulan?: Pt | null }> = ({ su, lx, ly, r = 1500, t, matahari = 0, awan = 0.4, seed = 0, bulan = null }) => {
  const id = uid('kbl');
  return (<g>
    <Layar su={su} lx={lx} ly={ly} r={r} t={t} seed={seed} tekstur={0.08} />
    {matahari > 0 && <g>
      <Pendar x={lx} y={ly} r={matahari * 8} c="#ffd08a" t={t} op={0.95} />
      <circle cx={lx} cy={ly} r={matahari} fill="#fff2cc" opacity={0.96} />
      <circle cx={lx} cy={ly} r={matahari * 1.3} fill="#ffe0a0" opacity={0.3} />
    </g>}
    {bulan && <g opacity={0.8}><circle cx={bulan[0]} cy={bulan[1]} r={30} fill="#e8e4d8" /><circle cx={bulan[0] + 9} cy={bulan[1] - 4} r={27} fill={su.layar[2]} opacity={0.55} /></g>}
    {awan > 0 && <g>
      <defs><filter id={id} x="0" y="0" width={W} height={H} filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency="0.0016 0.014" numOctaves={3} seed={seed + 17} /><feColorMatrix type="matrix" values="0 0 0 0 0.3  0 0 0 0 0.12  0 0 0 0 0.14  0 0 0 2.6 -1.4" /></filter></defs>
      <g transform={`translate(${((t * 6) % 320) - 160} 0)`} opacity={awan}><rect x={-200} y={0} width={W + 400} height={H * 0.42} filter={`url(#${id})`} /></g>
    </g>}
  </g>);
};

/** burung pulang sarang (sore) atau kelelawar (malam), mengepak pelan melintas */
export const Burung: React.FC<{ t: number; x: number; y: number; n?: number; c?: string; seed?: number; s?: number; kelelawar?: boolean }> = ({ t, x, y, n = 5, c = HITAM, seed = 0, s = 1, kelelawar = false }) => (<g fill="none" stroke={c} strokeLinecap="round">
  {Array.from({ length: n }, (_, i) => { const bx = x + ((t * (30 + 12 * R(i, seed)) + i * 80) % 1500) - 350 + 40 * R(i, seed + 1), by = y + 70 * R(i, seed + 2) + 9 * sn(t * 0.9 + i), k = 11 * s * (0.7 + 0.6 * R(i, seed + 3)), f = sn(t * (kelelawar ? 14 : 8) + i * 2);
    return kelelawar
      ? <path key={i} d={`M ${bx - k} ${by - k * 0.4 * f} L ${bx - k * 0.5} ${by - k * 0.1} L ${bx - k * 0.25} ${by + k * 0.15} L ${bx} ${by} L ${bx + k * 0.25} ${by + k * 0.15} L ${bx + k * 0.5} ${by - k * 0.1} L ${bx + k} ${by - k * 0.4 * f}`} strokeWidth={2.6 * s} />
      : <path key={i} d={`M ${bx - k} ${by - k * 0.5 * f} Q ${bx - k * 0.4} ${by - k * 0.2} ${bx} ${by} Q ${bx + k * 0.4} ${by - k * 0.2} ${bx + k} ${by - k * 0.5 * f}`} strokeWidth={2.4 * s} />; })}
</g>);

/** pohon kelapa: batang melengkung bercincin, pelepah menjuntai bergoyang, buah bergerombol */
export const Kelapa: React.FC<{ t: number; x: number; y: number; s?: number; c?: string; lengkung?: number; seed?: number; kuat?: number }> = ({ t, x, y, s = 1, c = HITAM, lengkung = 0.25, seed = 0, kuat = 0.25 }) => {
  const h = 900 * s, top: Pt = [x + lengkung * h * 0.5, y - h], mid: Pt = [x + lengkung * h * 0.55, y - h * 0.5];
  const sway = 6 * s * hembus(t, x, kuat, seed);
  const tp: Pt = [top[0] + sway, top[1]];
  return (<g fill={c}>
    <path d={`M ${x - 16 * s} ${y} Q ${mid[0] - 12 * s} ${mid[1]} ${tp[0] - 8 * s} ${tp[1]} L ${tp[0] + 8 * s} ${tp[1]} Q ${mid[0] + 12 * s} ${mid[1]} ${x + 16 * s} ${y} Z`} />
    {Array.from({ length: 14 }, (_, i) => { const u = (i + 0.5) / 14, px = mix(x, tp[0], u) + lengkung * h * 0.12 * Math.sin(u * Math.PI), py = mix(y, tp[1], u); return <rect key={i} x={px - 15 * s} y={py} width={30 * s} height={3 * s} opacity={0.5} fill="#000" />; })}
    {Array.from({ length: 11 }, (_, i) => {
      const a = -170 + (i / 10) * 340 + 8 * R(i, seed), L = (330 + 120 * R(i, seed + 1)) * s, g = hembus(t, tp[0] + i * 30, kuat, seed + i) * 10 * (1 - Math.abs(a) / 220);
      const aa = rad(a + g), ex = tp[0] + Math.sin(aa) * L, ey = tp[1] - Math.cos(aa) * L * 0.55 + L * 0.42, cx = tp[0] + Math.sin(aa) * L * 0.5, cy = tp[1] - Math.cos(aa) * L * 0.55 - 30 * s;
      const daun = Array.from({ length: 16 }, (_, j) => { const u = (j + 1) / 17, bx = (1 - u) * (1 - u) * tp[0] + 2 * u * (1 - u) * cx + u * u * ex, by = (1 - u) * (1 - u) * tp[1] + 2 * u * (1 - u) * cy + u * u * ey, l = (60 - 30 * u) * s, k = kibar(t, u, kuat, i + j * 0.3) * 6 * s;
        return `M ${bx} ${by} l ${-l * 0.5 + k} ${l} M ${bx} ${by} l ${l * 0.5 + k} ${l * 0.95}`; }).join(' ');
      return <g key={i}><path d={`M ${tp[0]} ${tp[1]} Q ${cx} ${cy} ${ex} ${ey}`} stroke={c} strokeWidth={6 * s} fill="none" /><path d={daun} stroke={c} strokeWidth={3.2 * s} fill="none" strokeLinecap="round" /></g>;
    })}
    {Array.from({ length: 5 }, (_, i) => <circle key={i} cx={tp[0] - 20 * s + (i % 3) * 18 * s} cy={tp[1] + 20 * s + Math.floor(i / 3) * 16 * s} r={13 * s} />)}
  </g>);
};

/** rumpun pisang: daun lebar sobek-sobek, melambai pelan */
export const Pisang: React.FC<{ t: number; x: number; y: number; s?: number; c?: string; seed?: number; kuat?: number }> = ({ t, x, y, s = 1, c = HITAM, seed = 0, kuat = 0.25 }) => (<g fill={c}>
  {[-30, 25].map((dx, j) => <path key={j} d={`M ${x + dx * s - 14 * s} ${y} L ${x + dx * s - 9 * s} ${y - 380 * s} L ${x + dx * s + 9 * s} ${y - 380 * s} L ${x + dx * s + 14 * s} ${y} Z`} />)}
  {Array.from({ length: 7 }, (_, i) => {
    const bx = x + (i % 2 ? 25 : -30) * s, by = y - (360 + 20 * R(i, seed)) * s, a = -140 + i * 45 + 10 * R(i, seed + 1) + 7 * hembus(t, bx, kuat, seed + i), L = (260 + 80 * R(i, seed + 2)) * s;
    const ar = rad(a), ex = bx + Math.sin(ar) * L, ey = by - Math.cos(ar) * L * 0.6 + L * 0.25, nx = -Math.cos(ar), ny = -Math.sin(ar) * 0.6;
    const pts: string[] = [];
    for (let j = 0; j <= 10; j++) { const u = j / 10, px = mix(bx, ex, u), py = mix(by, ey, u) - Math.sin(u * Math.PI) * 50 * s, w = Math.sin(u * Math.PI) * 55 * s * (j % 2 && R(i, j) > 0.5 ? 0.6 : 1); pts.push(`${px + nx * w} ${py + ny * w}`); }
    for (let j = 10; j >= 0; j--) { const u = j / 10, px = mix(bx, ex, u), py = mix(by, ey, u) - Math.sin(u * Math.PI) * 50 * s, w = Math.sin(u * Math.PI) * 40 * s * (j % 3 === 1 ? 0.5 : 1); pts.push(`${px - nx * w} ${py - ny * w}`); }
    return <path key={i} d={`M ${pts.join(' L ')} Z`} />;
  })}
</g>);

/** rumpun bambu: batang beruas condong, daun runcing bergerombol, ujung melengkung bergoyang */
export const RumpunBambu: React.FC<{ t: number; x: number; y: number; s?: number; c?: string; n?: number; seed?: number; kuat?: number }> = ({ t, x, y, s = 1, c = HITAM, n = 9, seed = 0, kuat = 0.25 }) => (<g stroke={c} fill="none" strokeLinecap="round">
  {Array.from({ length: n }, (_, i) => {
    const bx = x + (R(i, seed) - 0.5) * 120 * s, a = (R(i, seed + 1) - 0.5) * 40 + (i - n / 2) * 4, L = (900 + 400 * R(i, seed + 2)) * s;
    const g = hembus(t, bx, kuat, seed + i) * 4 * (L / 1000);
    const ex = bx + Math.sin(rad(a + g)) * L, ey = y - Math.cos(rad(a + g)) * L * 0.95, cx = bx + Math.sin(rad(a)) * L * 0.4, cy = y - L * 0.5;
    const ruas = Array.from({ length: 9 }, (_, j) => { const u = (j + 1) / 10, px = (1 - u) * (1 - u) * bx + 2 * u * (1 - u) * cx + u * u * ex, py = (1 - u) * (1 - u) * y + 2 * u * (1 - u) * cy + u * u * ey; return { px, py, u }; });
    return <g key={i}>
      <path d={`M ${bx} ${y} Q ${cx} ${cy} ${ex} ${ey}`} strokeWidth={(13 - 4 * R(i, seed + 3)) * s} />
      {ruas.map((r, j) => <path key={j} d={`M ${r.px - 9 * s} ${r.py} l ${18 * s} 0`} strokeWidth={3 * s} />)}
      {ruas.filter((_, j) => j > 1).map((r, j) => { const k = kibar(t, r.u, kuat, i + j) * 8 * s; return <g key={'d' + j} fill={c} stroke="none">
        {Array.from({ length: 6 }, (_, q) => { const sg = (q + j) % 2 ? 1 : -1, a = rad(sg * (55 + q * 9 + 12 * R(q, i + j)) + k * 0.02), l = (60 + 26 * R(q, j + i * 3)) * s, w = 9 * s, ex = r.px + Math.sin(a) * l + k, ey = r.py + Math.cos(a) * l * 0.6 + 14 * s, nx = Math.cos(a) * w, ny = -Math.sin(a) * w * 0.6;
          return <path key={q} d={`M ${r.px} ${r.py} Q ${(r.px + ex) / 2 + nx} ${(r.py + ey) / 2 + ny} ${ex} ${ey} Q ${(r.px + ex) / 2 - nx} ${(r.py + ey) / 2 - ny} ${r.px} ${r.py} Z`} />; })}
      </g>; })}
    </g>;
  })}
</g>);

/** pagar bambu kampung: tiang dan bilah silang, sedikit miring */
export const PagarBambu: React.FC<{ x0: number; x1: number; y: number; s?: number; c?: string; seed?: number; pintu?: [number, number] | null; buka?: number }> = ({ x0, x1, y, s = 1, c = HITAM, seed = 0, pintu = null, buka = 0 }) => {
  const h = 170 * s, step = 26 * s, n = Math.floor((x1 - x0) / step);
  return (<g fill={c} stroke={c}>
    {Array.from({ length: n }, (_, i) => { const px = x0 + i * step; if (pintu && px > pintu[0] && px < pintu[1]) return null; const hh = h * (0.9 + 0.14 * R(i, seed)); return <path key={i} d={`M ${px - 5 * s} ${y} L ${px - 4 * s} ${y - hh} L ${px} ${y - hh - 10 * s} L ${px + 4 * s} ${y - hh} L ${px + 5 * s} ${y} Z`} strokeWidth={0} />; })}
    <path d={`M ${x0} ${y - h * 0.35} L ${x1} ${y - h * 0.33} M ${x0} ${y - h * 0.72} L ${x1} ${y - h * 0.7}`} strokeWidth={6 * s} fill="none" />
    {pintu && <g transform={`translate(${pintu[0]} ${y}) skewY(${-buka * 18}) scale(${1 - buka * 0.6} 1)`}>{Array.from({ length: Math.floor((pintu[1] - pintu[0]) / step) }, (_, i) => <rect key={i} x={i * step + 4 * s} y={-h * 0.9} width={8 * s} height={h * 0.9} strokeWidth={0} />)}
      <path d={`M 0 ${-h * 0.3} L ${pintu[1] - pintu[0]} ${-h * 0.3} M 0 ${-h * 0.75} L ${pintu[1] - pintu[0]} ${-h * 0.75} M 0 ${-h * 0.3} L ${pintu[1] - pintu[0]} ${-h * 0.75}`} strokeWidth={5 * s} fill="none" /></g>}
  </g>);
};

/** kampung jauh: deretan rumah atap pelana, masjid kecil berkubah dengan lampu, pohon gelap; lampu = 0..1 lampu-lampu menyala */
export const KampungJauh: React.FC<{ t: number; y: number; s?: number; c?: string; seed?: number; lampu?: number; masjidX?: number }> = ({ t, y, s = 1, c = '#2a1414', seed = 0, lampu = 0, masjidX = 760 }) => {
  const rumah = Array.from({ length: 12 }, (_, i) => ({ x: -60 + i * 105 + 30 * R(i, seed), w: (70 + 40 * R(i, seed + 1)) * s, h: (46 + 22 * R(i, seed + 2)) * s }));
  return (<g fill={c}>
    {Array.from({ length: 22 }, (_, i) => <ellipse key={i} cx={-40 + i * 55 + 20 * R(i, seed + 5)} cy={y - 40 * s - 30 * R(i, seed + 6) * s} rx={(40 + 30 * R(i, seed + 7)) * s} ry={(40 + 26 * R(i, seed + 8)) * s} />)}
    <rect x={-100} y={y - 20 * s} width={W + 200} height={300} />
    {rumah.map((r, i) => Math.abs(r.x - masjidX) < 90 ? null : <g key={i}>
      <path d={`M ${r.x - r.w / 2} ${y} L ${r.x - r.w / 2} ${y - r.h * 0.55} L ${r.x - r.w * 0.62} ${y - r.h * 0.5} L ${r.x} ${y - r.h * 1.15} L ${r.x + r.w * 0.62} ${y - r.h * 0.5} L ${r.x + r.w / 2} ${y - r.h * 0.55} L ${r.x + r.w / 2} ${y} Z`} />
      {lampu > 0 && R(i, seed + 9) > 0.45 && <rect x={r.x - 7 * s} y={y - r.h * 0.42} width={12 * s} height={12 * s} fill="#ffc070" opacity={lampu * (0.75 + 0.2 * kedip(t, i))} />}
    </g>)}
    <g transform={`translate(${masjidX} ${y})`}>
      <rect x={-60 * s} y={-80 * s} width={120 * s} height={80 * s} />
      <path d={`M ${-48 * s} ${-80 * s} Q ${-48 * s} ${-150 * s} 0 ${-160 * s} Q ${48 * s} ${-150 * s} ${48 * s} ${-80 * s} Z`} />
      <path d={`M -2 ${-160 * s} L -2 ${-185 * s} L 2 ${-185 * s} L 2 ${-160 * s} Z`} /><path d={`M 0 ${-196 * s} a ${8 * s} ${8 * s} 0 1 0 ${4 * s} ${8 * s} a ${6 * s} ${6 * s} 0 1 1 ${-4 * s} ${-8 * s}`} />
      <rect x={90 * s} y={-230 * s} width={22 * s} height={230 * s} /><path d={`M ${84 * s} ${-230 * s} L ${101 * s} ${-268 * s} L ${118 * s} ${-230 * s} Z`} />
      {lampu > 0 && <g>{[-36, -12, 12, 36].map((dx, i) => <path key={i} d={`M ${dx * s - 6 * s} ${-14 * s} L ${dx * s - 6 * s} ${-44 * s} Q ${dx * s} ${-54 * s} ${dx * s + 6 * s} ${-44 * s} L ${dx * s + 6 * s} ${-14 * s} Z`} fill="#ffcf7a" opacity={lampu * 0.85} />)}
        <Pendar x={0} y={-40 * s} r={160 * s} c="#ffc070" t={t} op={lampu * 0.6} /></g>}
    </g>
  </g>);
};

/** tanah halaman: tekstur tanah, batu kecil, jejak sapu lidi, rumput liar di tepi */
export const Halaman: React.FC<{ y: number; y1?: number; c?: string; c2?: string; seed?: number; lx?: number; t?: number }> = ({ y, y1 = H, c = '#2a1610', c2 = '#120806', seed = 0, lx = W / 2 }) => {
  const id = uid('hl');
  return (<g>
    <defs><linearGradient id={id} x1="0" y1={y} x2="0" y2={y1} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={c} /><stop offset="1" stopColor={c2} /></linearGradient>
      <radialGradient id={id + 'r'} cx={lx} cy={y} r={700} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#ffb878" stopOpacity={0.28} /><stop offset="1" stopColor="#ffb878" stopOpacity={0} /></radialGradient></defs>
    <rect x={-200} y={y} width={W + 400} height={y1 - y + 200} fill={`url(#${id})`} />
    <rect x={-200} y={y} width={W + 400} height={y1 - y + 200} fill={`url(#${id}r)`} style={{ mixBlendMode: 'screen' }} />
    {Array.from({ length: 40 }, (_, i) => { const px = R(i, seed) * W, py = y + 20 + Math.pow(R(i, seed + 1), 1.6) * (y1 - y); return <path key={i} d={`M ${px - 60} ${py} q 60 ${-6 - 6 * R(i, 3)} 120 0`} stroke="#000" strokeOpacity={0.18} strokeWidth={2} fill="none" />; })}
    {Array.from({ length: 26 }, (_, i) => { const px = R(i, seed + 4) * W, py = y + 10 + Math.pow(R(i, seed + 5), 1.4) * (y1 - y), r = 3 + 8 * R(i, seed + 6) * (py - y) / (y1 - y + 1); return <ellipse key={'b' + i} cx={px} cy={py} rx={r * 1.5} ry={r} fill="#0a0504" opacity={0.6} />; })}
  </g>);
};

/** rumput liar bergoyang (tepi halaman, depan) */
export const Rumput: React.FC<{ t: number; x0: number; x1: number; y: number; h?: number; c?: string; seed?: number; kuat?: number; rapat?: number }> = ({ t, x0, x1, y, h = 60, c = HITAM, seed = 0, kuat = 0.25, rapat = 7 }) => {
  const n = Math.floor((x1 - x0) / rapat);
  return (<path fill={c} d={Array.from({ length: n }, (_, i) => { const x = x0 + i * rapat + 3 * R(i, seed), hh = h * (0.5 + R(i, seed + 1)), g = hembus(t, x, kuat, seed) * hh * 0.25 + (R(i, seed + 2) - 0.5) * hh * 0.4; return `M ${x - 2.5} ${y} Q ${x + g * 0.4} ${y - hh * 0.6} ${x + g} ${y - hh} Q ${x + g * 0.3 + 1} ${y - hh * 0.5} ${x + 2.5} ${y} Z`; }).join(' ')} />);
};

// =====================================================================================
// JEMURAN BAYI
// =====================================================================================
export type JenisKain = 'bedong' | 'popok' | 'baju' | 'topi' | 'kaos' | 'gurita' | 'selimut';
export type Kain = { u: number; jenis: JenisKain; w?: number; c?: string; motif?: 'bunga' | 'garis' | 'titik' | 'polos'; id?: number };
/** isi bawaan jemuran: bedong bermotif, popok segitiga, baju kecil, topi bayi, kaos kaki, gurita, selimut */
export const KAIN_BAYI: Kain[] = [
  { u: 0.08, jenis: 'popok', c: '#f4ead8', id: 1 }, { u: 0.2, jenis: 'bedong', c: '#efe2c8', motif: 'bunga', id: 2 },
  { u: 0.34, jenis: 'baju', c: '#e8dcc6', motif: 'titik', id: 3 }, { u: 0.45, jenis: 'kaos', c: '#f2e6d0', id: 4 },
  { u: 0.55, jenis: 'selimut', c: '#ece0c4', motif: 'garis', id: 5 }, { u: 0.72, jenis: 'gurita', c: '#f4ead8', id: 6 },
  { u: 0.82, jenis: 'topi', c: '#efe4cc', motif: 'titik', id: 7 }, { u: 0.92, jenis: 'popok', c: '#f2e8d4', id: 8 },
];

const ukuranKain: Record<JenisKain, [number, number]> = { bedong: [120, 150], popok: [84, 70], baju: [86, 82], topi: [52, 46], kaos: [36, 40], gurita: [96, 60], selimut: [150, 170] };

/** satu kain digantung dua jepit: (x, y) = titik tengah tali, sway = derajat ayun, flut = kibar ujung bawah.
 *  lx ly = lampu/matahari: sisi kain yang menghadap cahaya lebih terang. */
export const KainGantung: React.FC<{ x: number; y: number; k: Kain; s?: number; t: number; sway?: number; flut?: number; lx?: number; ly?: number; terang?: number; tarik?: number }> = ({ x, y, k, s = 1, t, sway = 0, flut = 1, lx = 0, ly = 0, terang = 1, tarik = 0 }) => {
  const [w0, h0] = ukuranKain[k.jenis], w = w0 * s * (k.w ?? 1), h = h0 * s, id = uid('kg');
  const fl = (u: number, q: number) => kibar(t, u, 0.25, (k.id ?? 0) * 1.7 + q) * 5 * s * flut;
  const kain = k.c ?? '#efe4cc', gelap = '#6a5040';
  let d = '';
  if (k.jenis === 'popok') d = `M ${-w / 2} 0 L ${w / 2} 0 L ${w * 0.46 + fl(0.6, 1)} ${h * 0.35} Q ${w * 0.1 + fl(1, 2)} ${h + fl(1, 3)} ${fl(1, 4)} ${h} Q ${-w * 0.1 + fl(1, 5)} ${h + fl(1, 6)} ${-w * 0.46 + fl(0.6, 7)} ${h * 0.35} Z`;
  else if (k.jenis === 'baju') d = `M ${-w * 0.22} 0 Q 0 ${h * 0.12} ${w * 0.22} 0 L ${w * 0.5} ${h * 0.12} L ${w * 0.56 + fl(0.4, 1)} ${h * 0.42} L ${w * 0.34} ${h * 0.4} L ${w * 0.34 + fl(1, 2)} ${h + fl(1, 3)} L ${-w * 0.34 + fl(1, 4)} ${h + fl(1, 5)} L ${-w * 0.34} ${h * 0.4} L ${-w * 0.56 + fl(0.4, 6)} ${h * 0.42} L ${-w * 0.5} ${h * 0.12} Z`;
  else if (k.jenis === 'topi') d = `M ${-w / 2} 0 L ${w / 2} 0 Q ${w * 0.56 + fl(0.6, 1)} ${h * 0.8} ${fl(1, 2)} ${h} Q ${-w * 0.56 + fl(0.6, 3)} ${h * 0.8} ${-w / 2} 0 Z M ${-w * 0.3} ${h * 0.75} q ${-6 * s} ${30 * s} ${fl(1, 4) - 4 * s} ${46 * s} M ${w * 0.3} ${h * 0.75} q ${6 * s} ${30 * s} ${fl(1, 5) + 4 * s} ${46 * s}`;
  else if (k.jenis === 'kaos') d = `M ${-w / 2} 0 L ${w * 0.1} 0 L ${w * 0.1} ${h * 0.6} Q ${w * 0.15 + fl(1, 1)} ${h + fl(1, 2)} ${w * 0.6 + fl(1, 3)} ${h * 0.95} Q ${w * 0.8 + fl(1, 4)} ${h * 0.7} ${w * 0.3} ${h * 0.62} L ${w * 0.25} ${h * 0.5} Q ${-w * 0.5} ${h * 0.6} ${-w / 2} 0 Z`;
  else d = `M ${-w / 2} 0 L ${w / 2} 0 C ${w * 0.52 + fl(0.4, 1)} ${h * 0.4} ${w * 0.5 + fl(0.8, 2)} ${h * 0.7} ${w * 0.5 + fl(1, 3)} ${h + fl(1, 9)} Q ${w * 0.25 + fl(1, 4)} ${h * 1.04 + fl(1, 5)} ${fl(1, 6)} ${h + fl(1, 10)} Q ${-w * 0.25 + fl(1, 7)} ${h * 0.96 + fl(1, 8)} ${-w * 0.5 + fl(1, 11)} ${h + fl(1, 12)} C ${-w * 0.5 + fl(0.8, 13)} ${h * 0.7} ${-w * 0.52 + fl(0.4, 14)} ${h * 0.4} ${-w / 2} 0 Z`;
  const ke = Math.atan2(ly - y, lx - x), gx = 0.5 + 0.45 * Math.cos(ke), gy = 0.4 + 0.4 * Math.sin(ke);
  const lipat = Array.from({ length: k.jenis === 'selimut' || k.jenis === 'bedong' ? 4 : 2 }, (_, i) => { const px = -w * 0.32 + i * w * 0.64 / Math.max(1, (k.jenis === 'selimut' || k.jenis === 'bedong' ? 3 : 1)); return `M ${px} ${h * 0.05} Q ${px + fl(0.5, i) * 1.5} ${h * 0.5} ${px + fl(1, i + 3) * 0.8} ${h * 0.95}`; }).join(' ');
  return (<g transform={`translate(${x} ${y - tarik * 40 * s}) rotate(${sway})`}>
    <defs>
      <radialGradient id={id} cx={gx} cy={gy} r="0.9"><stop offset="0" stopColor={kain} stopOpacity={terang} /><stop offset="0.6" stopColor={kain} stopOpacity={0.72 * terang} /><stop offset="1" stopColor={gelap} stopOpacity={0.9} /></radialGradient>
      <clipPath id={id + 'c'}><path d={d} /></clipPath>
    </defs>
    <path d={d} fill={HITAM} transform={`translate(${2 * s} ${3 * s})`} opacity={0.5} />
    <path d={d} fill={`url(#${id})`} />
    <g clipPath={`url(#${id}c)`}>
      {k.motif === 'bunga' && Array.from({ length: 12 }, (_, i) => { const mx = -w / 2 + ((i * 37) % 100) / 100 * w, my = ((i * 53) % 100) / 100 * h, r = 5 * s; return <g key={i} fill="#c88a78" opacity={0.6}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={mx + Math.cos(rad(a)) * r} cy={my + Math.sin(rad(a)) * r} r={r * 0.6} />)}<circle cx={mx} cy={my} r={r * 0.4} fill="#e8b860" /></g>; })}
      {k.motif === 'titik' && Array.from({ length: 30 }, (_, i) => <circle key={i} cx={-w / 2 + ((i * 29) % 100) / 100 * w} cy={((i * 61) % 100) / 100 * h} r={2.4 * s} fill="#8a9ab0" opacity={0.6} />)}
      {k.motif === 'garis' && Array.from({ length: 8 }, (_, i) => <rect key={i} x={-w / 2} y={i * h / 8 + h / 16} width={w} height={4 * s} fill="#b08878" opacity={0.45} />)}
      <path d={lipat} stroke="#5a4030" strokeOpacity={0.35} strokeWidth={3 * s} fill="none" />
      <rect x={-w} y={0} width={w * 2} height={h * 0.08} fill="#000" opacity={0.18} />
    </g>
    {k.jenis !== 'kaos' && [-w * 0.4, w * 0.4].map((jx, i) => <g key={i} transform={`translate(${jx} 0)`}><rect x={-3.5 * s} y={-12 * s} width={7 * s} height={22 * s} rx={2 * s} fill="#3a2414" /><rect x={-3.5 * s} y={-12 * s} width={2.5 * s} height={22 * s} fill="#8a6040" opacity={0.6} /></g>)}
    {k.jenis === 'kaos' && <rect x={-w * 0.2 - 3.5 * s} y={-12 * s} width={7 * s} height={22 * s} rx={2 * s} fill="#3a2414" />}
  </g>);
};

/**
 * Jemuran bambu: dua tiang bambu bercabang, tali melengkung, kain bayi berjajar.
 * angin = kuat angin (0 diam), sendiri = id kain yang bergerak sendiri walau angin diam (gaib), sendiriKuat 0..1,
 * hilang = id kain yang sudah diangkat (tidak digambar), tarik = id kain yang sedang ditarik tangan.
 */
export const Jemuran: React.FC<{ t: number; x0: number; x1: number; y: number; s?: number; c?: string; kain?: Kain[]; angin?: number; sendiri?: number; sendiriKuat?: number; hilang?: number[]; lx?: number; ly?: number; terang?: number; seed?: number; sag?: number; tiang?: boolean; tarik?: [number, number] }> = ({ t, x0, x1, y, s = 1, c = HITAM, kain = KAIN_BAYI, angin = 0.25, sendiri = -1, sendiriKuat = 0, hilang = [], lx = W / 2, ly = 0, terang = 1, seed = 0, sag = 0.08, tiang = true, tarik }) => {
  const L = x1 - x0, ty = (u: number) => y + 4 * sag * L * u * (1 - u) * 0.5 + 3 * s * hembus(t, x0 + u * L, angin, seed) * Math.sin(u * Math.PI);
  const hT = 380 * s;
  const tiangBambu = (x: number, sg: number) => (<g fill={c}>
    <path d={`M ${x - 8 * s} ${y + hT} L ${x - 6 * s} ${y - 20 * s} L ${x + 6 * s} ${y - 20 * s} L ${x + 8 * s} ${y + hT} Z`} />
    {Array.from({ length: 5 }, (_, i) => <rect key={i} x={x - 10 * s} y={y + i * hT / 5} width={20 * s} height={3.5 * s} />)}
    <path d={`M ${x} ${y - 6 * s} L ${x + sg * 34 * s} ${y - 40 * s}`} stroke={c} strokeWidth={7 * s} strokeLinecap="round" />
    <path d={`M ${x} ${y - 6 * s} L ${x - sg * 22 * s} ${y - 34 * s}`} stroke={c} strokeWidth={6 * s} strokeLinecap="round" />
  </g>);
  return (<g>
    {tiang && tiangBambu(x0, -1)}{tiang && tiangBambu(x1, 1)}
    <path d={`M ${x0} ${y} ${Array.from({ length: 20 }, (_, i) => `L ${x0 + ((i + 1) / 20) * L} ${ty((i + 1) / 20)}`).join(' ')}`} stroke="#1a0e08" strokeWidth={2.6 * s} fill="none" />
    {kain.filter((k) => !hilang.includes(k.id ?? -1)).map((k, i) => {
      const x = x0 + k.u * L, yy = ty(k.u), gaib = k.id === sendiri;
      const a = gaib ? sendiriKuat : angin;
      const sw = gaib ? sendiriKuat * 22 * Math.sin(t * 1.4 + 0.5) * Math.min(1, t) + sendiriKuat * 6 * Math.sin(t * 3.1) : a * 22 * hembus(t, x, a, seed + i);
      const tr = tarik && tarik[0] === k.id ? tarik[1] : 0;
      return <KainGantung key={i} x={x} y={yy} k={k} s={s} t={t} sway={sw} flut={gaib ? 1.6 * sendiriKuat : a * 4} lx={lx} ly={ly} terang={terang} tarik={tr} />;
    })}
  </g>);
};

/** kabut tipis rendah yang hanyut */
export const Kabut: React.FC<{ t: number; y: number; op?: number; c?: string; seed?: number; laju?: number; tebal?: number }> = ({ t, y, op = 0.4, c = '#d8b8a8', seed = 0, laju = 1, tebal = 140 }) => {
  const id = uid('kbk');
  return (<g opacity={op}>
    <defs><filter id={id} x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation={30} /></filter></defs>
    <g filter={`url(#${id})`} fill={c}>{Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx={((i * 160 + t * 12 * laju * (0.6 + R(i, seed))) % (W + 400)) - 200} cy={y + 30 * R(i, seed + 1)} rx={180 + 80 * R(i, seed + 2)} ry={tebal * (0.3 + 0.2 * R(i, seed + 3))} />)}</g>
  </g>);
};

/** kunang-kunang atau debu cahaya melayang */
export const Debu: React.FC<{ t: number; x0: number; y0: number; x1: number; y1: number; n?: number; c?: string; seed?: number; op?: number }> = ({ t, x0, y0, x1, y1, n = 20, c = '#ffe0a8', seed = 0, op = 0.6 }) => (<g>
  {Array.from({ length: n }, (_, i) => <circle key={i} cx={x0 + ((R(i, seed) * (x1 - x0) + 7 * t * (R(i, seed + 1) - 0.4)) % (x1 - x0 + 1) + (x1 - x0)) % (x1 - x0)} cy={y0 + ((R(i, seed + 2) * (y1 - y0) - 5 * t * R(i, seed + 3)) % (y1 - y0) + (y1 - y0)) % (y1 - y0)} r={1.4 + 2 * R(i, seed + 4)} fill={c} opacity={op * (0.3 + 0.7 * R(i, seed + 5)) * (0.6 + 0.4 * sn(t * 2 + i))} />)}
</g>);
