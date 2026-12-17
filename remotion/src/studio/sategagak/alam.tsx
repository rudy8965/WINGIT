import React from 'react';
import { W, H, R, sn, cs, cl, mix, uid, kedip, angin as anginT, rad } from '../visual/alat';
import { Layar, Pendar, SUASANA, type Suasana } from '../visual/cahaya';

// ALAM BARU untuk video "Sate Gagak": langit sore tembaga, langit subuh, bulan, rumpun bambu, pohon tua, pisang, kelapa,
// rumput, pakis, kabut, asap, jemuran kain. Sebagian disalin dari alam kedung ke file baru ini lalu diubah; file lama tidak disentuh.
// Hanya mengimpor alat umum dari visual/.

export const HITAM = '#0c0604';
export const SU_SORE: Suasana = { ...SUASANA.senja, layar: ['#ffcf86', '#d0602e', '#3e160e'] };
export const SU_SUBUH: Suasana = { ...SUASANA.subuh, layar: ['#f0cfa2', '#9a7a72', '#3a3444'] };
export const SU_MALAM: Suasana = SUASANA.malamDalam;
export const SU_LUAR: Suasana = SUASANA.malamLuar;
export const SU_GAIB: Suasana = SUASANA.gaib;

type Pt = [number, number];
export const halus = (pts: Pt[], tutup = true) => {
  const n = pts.length, g = (i: number) => pts[tutup ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < (tutup ? n : n - 1); i++) { const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2); d += ` C ${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`; }
  return d + (tutup ? ' Z' : '');
};
/** gumpalan tak beraturan (batu, tajuk daun) di sekitar (cx, cy) */
export const gumpalan = (cx: number, cy: number, rx: number, ry: number, n: number, seed: number, kasar = 0.22, rataBawah = false): Pt[] =>
  Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, k = 1 + kasar * (R(i, seed) - 0.5) * 2; let y = cy + Math.sin(a) * ry * k; if (rataBawah && y > cy) y = cy + (y - cy) * 0.25; return [cx + Math.cos(a) * rx * k, y] as Pt; });

/**
 * Langit/latar terang satu sumber cahaya (Layar dari visual/cahaya) + matahari atau tanpa, awan tipis berarak.
 * matahari = [x, y, r] cakram matahari sore (sumber hangat yang terlihat).
 */
export const Langit: React.FC<{ su: Suasana; lx: number; ly: number; r?: number; t: number; matahari?: [number, number, number] | null; awan?: number; seed?: number; redup?: number }> = ({ su, lx, ly, r = 1400, t, matahari = null, awan = 0.35, seed = 0, redup = 0 }) => {
  const id = uid('kl');
  return (<g>
    <Layar su={su} lx={lx} ly={ly} r={r} t={t} seed={seed} tekstur={0.1} />
    {matahari && <g>
      <Pendar x={matahari[0]} y={matahari[1]} r={matahari[2] * 7} c="#ffd28a" t={t} op={0.9 * (1 - redup)} />
      <circle cx={matahari[0]} cy={matahari[1]} r={matahari[2]} fill="#fff0c8" opacity={0.95 * (1 - redup)} />
      <circle cx={matahari[0]} cy={matahari[1]} r={matahari[2] * 1.25} fill="#ffe0a0" opacity={0.35 * (1 - redup)} />
    </g>}
    {awan > 0 && <g>
      <defs><filter id={id} x="0" y="0" width={W} height={H} filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency="0.0018 0.012" numOctaves={3} seed={seed + 11} /><feColorMatrix type="matrix" values="0 0 0 0 0.35  0 0 0 0 0.18  0 0 0 0 0.16  0 0 0 2.4 -1.3" /></filter></defs>
      <g transform={`translate(${((t * 7) % 300) - 150} 0)`} opacity={awan}><rect x={-200} y={0} width={W + 400} height={H * 0.5} filter={`url(#${id})`} /></g>
    </g>}
  </g>);
};

/** burung sore terbang (huruf V yang mengepak) melintas pelan */
export const Burung: React.FC<{ t: number; x: number; y: number; n?: number; c?: string; seed?: number; s?: number }> = ({ t, x, y, n = 5, c = HITAM, seed = 0, s = 1 }) => (<g fill="none" stroke={c} strokeLinecap="round">
  {Array.from({ length: n }, (_, i) => { const bx = x + ((t * (34 + 10 * R(i, seed)) + i * 70) % 1400) - 300 + 40 * R(i, seed + 1), by = y + 60 * R(i, seed + 2) + 8 * sn(t * 0.8 + i), k = 10 * s * (0.7 + 0.6 * R(i, seed + 3)), f = sn(t * 9 + i * 2);
    return <path key={i} d={`M ${bx - k} ${by - k * 0.5 * f} Q ${bx - k * 0.4} ${by - k * 0.2} ${bx} ${by} Q ${bx + k * 0.4} ${by - k * 0.2} ${bx + k} ${by - k * 0.5 * f}`} strokeWidth={2.4 * s} />; })}
</g>);

/** batu kali besar: bulat tak beraturan, garis tepi cahaya di sisi lampu, kilap basah, lumut dan retak */
export const Batu: React.FC<{ x: number; y: number; w: number; h: number; c?: string; seed?: number; lx?: number; ly?: number; basah?: number; tepi?: string; lumut?: boolean }> = ({ x, y, w, h, c = '#1a100c', seed = 0, lx, ly, basah = 0.5, tepi = '#ffc27a', lumut = true }) => {
  const id = uid('bt'), pts = gumpalan(x, y - h * 0.5, w / 2, h / 2, 14, seed, 0.18, true), d = halus(pts);
  const ar = lx === undefined ? -1 : Math.sign(lx - x) || -1, ay = ly === undefined ? -1 : Math.sign(ly - (y - h / 2)) || -1;
  return (<g>
    <defs><clipPath id={id}><path d={d} /></clipPath>
      <linearGradient id={id + 'g'} x1={x + ar * w * 0.5} y1={y - h} x2={x - ar * w * 0.4} y2={y} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#5a3a28" /><stop offset="0.35" stopColor={c} /><stop offset="1" stopColor="#070302" /></linearGradient></defs>
    <path d={d} fill={`url(#${id}g)`} />
    <g clipPath={`url(#${id})`}>
      {/* retak dan lekuk */}
      {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M ${x - w * 0.4 + w * 0.8 * R(i, seed + 3)} ${y - h * (0.2 + 0.7 * R(i, seed + 4))} q ${w * 0.1} ${h * 0.12} ${w * (0.05 + 0.1 * R(i, seed + 5))} ${h * 0.3}`} stroke="#050201" strokeWidth={3} fill="none" opacity={0.6} />)}
      {/* lumut di atas */}
      {lumut && Array.from({ length: 10 }, (_, i) => <ellipse key={`l${i}`} cx={x - w * 0.4 + w * 0.8 * R(i, seed + 7)} cy={y - h + h * 0.08 + h * 0.12 * R(i, seed + 8)} rx={w * (0.05 + 0.06 * R(i, seed + 9))} ry={h * 0.05} fill="#2a3018" opacity={0.7} />)}
      {/* kilap basah di sisi cahaya */}
      {basah > 0 && <ellipse cx={x + ar * w * 0.22} cy={y - h * 0.72 + (ay > 0 ? h * 0.3 : 0)} rx={w * 0.2} ry={h * 0.07} fill="#fff0d0" opacity={0.28 * basah} />}
      <path d={d} stroke={tepi} strokeWidth={6} fill="none" opacity={0.55} transform={`translate(${-ar * 4} 4)`} />
    </g>
  </g>);
};

/** kabut tipis yang hanyut mendatar (lapis kabur) */
export const Kabut: React.FC<{ t: number; y: number; tebal?: number; op?: number; c?: string; seed?: number; laju?: number }> = ({ t, y, tebal = 240, op = 0.35, c = '#d8c8c0', seed = 0, laju = 1 }) => {
  const id = uid('kb');
  return (<g opacity={op}>
    <defs><filter id={id} x={-400} y={y - tebal * 2} width={W + 800} height={tebal * 4} filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation={34} /></filter></defs>
    <g filter={`url(#${id})`}>{Array.from({ length: 8 }, (_, i) => { const x = ((R(i, seed) * (W + 800) + t * (8 + 9 * R(i, seed + 1)) * laju) % (W + 800)) - 400; return <ellipse key={i} cx={x} cy={y + (R(i, seed + 2) - 0.5) * tebal} rx={260 + 220 * R(i, seed + 3)} ry={tebal * (0.16 + 0.12 * R(i, seed + 4))} fill={c} />; })}</g>
  </g>);
};

/** rumput liar: helai melengkung bergoyang pelan */
export const Rumput: React.FC<{ t: number; x0: number; x1: number; y: number; h?: number; n?: number; c?: string; seed?: number; angin?: number }> = ({ t, x0, x1, y, h = 90, n = 40, c = HITAM, seed = 0, angin = 0.5 }) => (<g fill={c}>
  {Array.from({ length: n }, (_, i) => { const bx = mix(x0, x1, (i + R(i, seed)) / n), hh = h * (0.5 + 0.8 * R(i, seed + 1)), sw = angin * (12 + 14 * R(i, seed + 2)) * anginT(t, seed + i * 0.3) + 3 * sn(t * 1.5 + i);
    return <path key={i} d={`M ${bx - 3} ${y} Q ${bx + sw * 0.4} ${y - hh * 0.6} ${bx + sw} ${y - hh} Q ${bx + sw * 0.4 + 3} ${y - hh * 0.55} ${bx + 4} ${y} Z`} />; })}
</g>);

/** pakis: daun majemuk melengkung dengan anak daun, bergoyang */
export const Pakis: React.FC<{ t: number; x: number; y: number; s?: number; c?: string; seed?: number; n?: number }> = ({ t, x, y, s = 1, c = HITAM, seed = 0, n = 7 }) => (<g transform={`translate(${x} ${y}) scale(${s})`} fill={c} stroke={c}>
  {Array.from({ length: n }, (_, i) => { const a = -70 + (140 * i) / (n - 1) + 6 * sn(t * 0.9 + i + seed), pj = 160 + 70 * R(i, seed), r = rad(a);
    const ex = Math.sin(r) * pj, ey = -Math.cos(r) * pj * 0.8 + pj * 0.25 * Math.abs(Math.sin(r));
    return <g key={i}><path d={`M 0 0 Q ${ex * 0.4} ${ey - 50} ${ex} ${ey}`} strokeWidth={3} fill="none" />
      {Array.from({ length: 9 }, (_, j) => { const u = (j + 1) / 10, qx = ex * u, qy = (ey - 50) * 2 * u * (1 - u) + ey * u * u, l = 26 * (1 - u * 0.7);
        return <path key={j} d={`M ${qx} ${qy} l ${-l * 0.6} ${-l * 0.5} M ${qx} ${qy} l ${l * 0.6} ${-l * 0.4}`} strokeWidth={5 * (1 - u * 0.5)} fill="none" strokeLinecap="round" />; })}</g>; })}
</g>);

/** rumpun bambu: batang melengkung tinggi dengan ruas, ujung berdaun bergoyang */
export const Bambu: React.FC<{ t: number; x: number; y: number; s?: number; c?: string; seed?: number; n?: number; condong?: number; angin?: number }> = ({ t, x, y, s = 1, c = HITAM, seed = 0, n = 9, condong = 1, angin = 0.6 }) => (<g transform={`translate(${x} ${y}) scale(${s})`} fill={c} stroke={c}>
  {Array.from({ length: n }, (_, i) => { const bx = (i - n / 2) * 22 + 14 * R(i, seed), h = 900 + 500 * R(i, seed + 1), lk = condong * (120 + 260 * R(i, seed + 2)) * ((i - n / 2) / n + 0.6) + angin * 30 * anginT(t, seed + i * 0.4);
    const pt = (u: number): Pt => [bx + lk * u * u, -h * u];
    const ruas = Array.from({ length: 10 }, (_, j) => pt((j + 1) / 11));
    return <g key={i}><path d={`M ${bx} 0 Q ${bx} ${-h * 0.5} ${bx + lk} ${-h}`} strokeWidth={14 - 3 * R(i, seed + 3)} fill="none" />
      {ruas.map((p, j) => <path key={j} d={`M ${p[0] - 10} ${p[1]} l 20 -3`} strokeWidth={4} />)}
      {/* ranting dan daun di sepertiga atas */}
      {Array.from({ length: 7 }, (_, j) => { const u = 0.55 + 0.45 * (j / 7), p = pt(u), sd = j % 2 ? 1 : -1, ll = 60 + 50 * R(j, i + seed), aw = 8 * sn(t * 1.6 + j + i);
        return <g key={`d${j}`}><path d={`M ${p[0]} ${p[1]} l ${sd * ll} ${-ll * 0.3 + aw}`} strokeWidth={3} fill="none" />
          {[0, 1, 2].map((k) => { const qx = p[0] + sd * ll * (0.5 + 0.25 * k), qy = p[1] - ll * 0.3 * (0.5 + 0.25 * k) + aw; return <path key={k} d={`M ${qx} ${qy} q ${sd * 20} ${18 + aw * 0.5} ${sd * 46} ${34 + aw}`} strokeWidth={7} fill="none" strokeLinecap="round" />; })}</g>; })}
    </g>; })}
</g>);

/** pohon bungur tua: batang besar berbanir, cabang melengkung, tajuk bergumpal, akar gantung bergoyang di atas air */
export const PohonTua: React.FC<{ t: number; x: number; y: number; s?: number; c?: string; seed?: number; sisi?: 1 | -1; akar?: number; tajuk?: boolean }> = ({ t, x, y, s = 1, c = HITAM, seed = 0, sisi = 1, akar = 14, tajuk = true }) => {
  const a = anginT(t, seed);
  return (<g transform={`translate(${x} ${y}) scale(${s * sisi} ${s})`} fill={c} stroke={c}>
    {/* banir */}
    <path d="M -200 0 C -120 -30 -80 -120 -70 -260 L -60 -900 L 60 -900 L 70 -300 C 90 -140 150 -40 260 0 Z" stroke="none" />
    <path d="M -70 -60 C -130 -40 -170 -20 -240 10 M 60 -50 C 120 -20 170 0 240 14" strokeWidth={18} fill="none" />
    {/* cabang utama condong ke arah air (+x) */}
    <path d="M 0 -700 C 200 -820 420 -880 700 -860" strokeWidth={44} fill="none" />
    <path d="M -10 -860 C -160 -1000 -260 -1080 -380 -1120" strokeWidth={36} fill="none" />
    <path d="M 20 -900 C 60 -1100 120 -1220 160 -1340" strokeWidth={34} fill="none" />
    <path d="M 380 -840 C 440 -960 520 -1020 600 -1060" strokeWidth={20} fill="none" />
    {/* tajuk bergumpal (bergoyang sedikit) */}
    {tajuk && [[-380, -1180, 260], [-120, -1320, 300], [160, -1420, 280], [420, -1180, 300], [700, -950, 260], [520, -1300, 220], [-20, -1100, 260]].map(([cx, cy, r], i) =>
      <g key={i}><path d={halus(gumpalan(cx + 8 * a * (1 + i * 0.2), cy, r * 0.95, r * 0.62, 18, seed + i * 3, 0.28))} stroke="none" />
        {/* tepi daun: gerombol daun kecil di sekeliling tajuk, bergoyang */}
        {Array.from({ length: 30 }, (_, j) => { const an = (j / 30) * Math.PI * 2 + R(j, seed + i) * 0.3, rr = r * (0.9 + 0.25 * R(j, seed + i + 1)), lx = cx + 8 * a * (1 + i * 0.2) + Math.cos(an) * rr * 1.08 + 4 * sn(t * 1.3 + j), ly = cy + Math.sin(an) * rr * 0.7;
          return <ellipse key={j} cx={lx} cy={ly} rx={18 + 16 * R(j, seed + i + 2)} ry={10 + 8 * R(j, seed + i + 3)} transform={`rotate(${(an * 57 + 30 * R(j, i)) % 180} ${lx} ${ly})`} stroke="none" />; })}</g>)}
    {/* akar gantung tipis bergoyang */}
    {Array.from({ length: akar }, (_, i) => { const ax = 120 + i * 42 + 20 * R(i, seed), ay = -860 + 30 * R(i, seed + 2) - (ax - 100) * 0.02, pj = 300 + 420 * R(i, seed + 1), sw = 18 * sn(t * 0.7 + i * 0.8) + 10 * a;
      return <path key={`a${i}`} d={`M ${ax} ${ay} Q ${ax + sw * 0.5} ${ay + pj * 0.5} ${ax + sw} ${ay + pj}`} strokeWidth={3 + 2 * R(i, seed + 3)} fill="none" />; })}
  </g>);
};

/** tanah/tepian bawah gelap yang melengkung (lapis paling depan) */
export const TanahDepan: React.FC<{ y: number; c?: string; seed?: number; t: number; rumput?: boolean; tinggi?: number }> = ({ y, c = HITAM, seed = 0, t, rumput = true, tinggi = 60 }) => (<g fill={c}>
  <path d={halus([[-200, y + 20], ...Array.from({ length: 9 }, (_, i) => [i * 160 - 100, y - tinggi * R(i, seed)] as Pt), [W + 200, y + 20], [W + 200, H + 200], [-200, H + 200]])} />
  {rumput && <Rumput t={t} x0={-50} x1={W + 50} y={y + 10} h={140} n={60} c={c} seed={seed + 4} />}
</g>);

/** pohon pisang: batang semu, pelepah daun lebar yang sobek-sobek, berayun pelan; (x, y) = pangkal */
export const Pisang: React.FC<{ t: number; x: number; y: number; s?: number; c?: string; seed?: number }> = ({ t, x, y, s = 1, c = HITAM, seed = 0 }) => {
  const a = anginT(t, seed);
  return (<g transform={`translate(${x} ${y}) scale(${s})`} fill={c} stroke={c}>
    <path d="M -34 0 L -26 -560 L 26 -560 L 36 0 Z" stroke="none" />
    {Array.from({ length: 7 }, (_, i) => {
      const sd = -150 + i * 50 + 10 * R(i, seed) + (6 + 4 * i % 3) * sn(t * 0.9 + i) + 8 * a, pj = 360 + 140 * R(i, seed + 1), rr = rad(sd);
      const ux = Math.sin(rr), uy = -Math.cos(rr), bx = 0, by = -540, ex = bx + ux * pj, ey = by + uy * pj + pj * 0.35;
      const nx = -uy, ny = ux, lb = 70 + 30 * R(i, seed + 2);
      return <g key={i}>
        <path d={`M ${bx} ${by} Q ${bx + ux * pj * 0.5} ${by + uy * pj * 0.5 - 30} ${ex} ${ey}`} strokeWidth={8} fill="none" />
        {Array.from({ length: 6 }, (_, j) => { const u = 0.2 + j * 0.13, px = bx + ux * pj * u, py = by + uy * pj * u + pj * 0.35 * u * u - 30 * Math.sin(u * Math.PI), w = lb * Math.sin(u * Math.PI + 0.3) * (0.7 + 0.4 * R(j, seed + i));
          return <path key={j} d={`M ${px - ux * 18} ${py - uy * 18} L ${px + nx * w} ${py + ny * w + 10} L ${px + ux * 26 + nx * w * 0.8} ${py + uy * 26 + ny * w * 0.8 + 14} L ${px + ux * 26} ${py + uy * 26} Z`} stroke="none" />; })}
      </g>;
    })}
  </g>);
};

/** pohon kelapa melengkung dengan pelepah menjuntai yang bergoyang; (x, y) = pangkal */
export const Kelapa: React.FC<{ t: number; x: number; y: number; s?: number; c?: string; seed?: number; lengkung?: number }> = ({ t, x, y, s = 1, c = HITAM, seed = 0, lengkung = 1 }) => {
  const a = anginT(t, seed), tx = 220 * lengkung, ty = -1500;
  return (<g transform={`translate(${x} ${y}) scale(${s})`} fill={c} stroke={c}>
    <path d={`M -26 0 Q ${tx * 0.2} ${ty * 0.5} ${tx} ${ty}`} strokeWidth={34} fill="none" />
    {Array.from({ length: 14 }, (_, i) => <path key={`c${i}`} d={`M ${tx * (i / 14) ** 2 - 22} ${ty * i / 14} l 44 -6`} stroke="#000" strokeOpacity={0.4} strokeWidth={3} />)}
    {Array.from({ length: 9 }, (_, i) => {
      const sd = -170 + i * 40 + 6 * sn(t * 0.8 + i) + 10 * a, pj = 520 + 120 * R(i, seed), rr = rad(sd), ex = tx + Math.cos(rr) * pj, ey = ty + Math.sin(rr) * pj * 0.5 + pj * 0.45;
      const mx = tx + Math.cos(rr) * pj * 0.5, my = ty + Math.sin(rr) * pj * 0.4 - 40;
      return <g key={i}><path d={`M ${tx} ${ty} Q ${mx} ${my} ${ex} ${ey}`} strokeWidth={6} fill="none" />
        {Array.from({ length: 16 }, (_, j) => { const u = 0.15 + j * 0.052, qx = (1 - u) * (1 - u) * tx + 2 * (1 - u) * u * mx + u * u * ex, qy = (1 - u) * (1 - u) * ty + 2 * (1 - u) * u * my + u * u * ey, l = 90 * Math.sin(u * Math.PI) + 20;
          return <path key={j} d={`M ${qx} ${qy} l ${-l * 0.3 + 6 * sn(t * 1.6 + j + i)} ${l} M ${qx} ${qy} l ${l * 0.35} ${l * 0.9}`} strokeWidth={3} fill="none" />; })}</g>;
    })}
    <circle cx={tx - 20} cy={ty + 30} r={26} stroke="none" /><circle cx={tx + 18} cy={ty + 36} r={24} stroke="none" />
  </g>);
};

/** bulan pucat dengan halo dingin (pengisi lemah, bukan sumber hangat) */
export const Bulan: React.FC<{ x: number; y: number; r?: number; t: number; sabit?: number; op?: number }> = ({ x, y, r = 60, t, sabit = 0, op = 1 }) => {
  const id = uid('bl');
  return (<g opacity={op}>
    <Pendar x={x} y={y} r={r * 6} c="#c8d4f0" t={t} op={0.45} />
    <defs><mask id={id}><circle cx={x} cy={y} r={r} fill="#fff" />{sabit > 0 && <circle cx={x + r * (1.4 - sabit)} cy={y - r * 0.2} r={r} fill="#000" />}</mask></defs>
    <circle cx={x} cy={y} r={r} fill="#f4efe0" mask={`url(#${id})`} />
    <g mask={`url(#${id})`} opacity={0.18}><circle cx={x - r * 0.3} cy={y - r * 0.2} r={r * 0.25} fill="#8a8070" /><circle cx={x + r * 0.25} cy={y + r * 0.3} r={r * 0.18} fill="#8a8070" /></g>
  </g>);
};

/** asap tipis bergulung naik dan condong mengikuti angin; (x, y) = pangkal */
export const Asap: React.FC<{ t: number; x: number; y: number; s?: number; c?: string; op?: number; seed?: number; condong?: number; n?: number; tinggi?: number }> = ({ t, x, y, s = 1, c = '#c8b8a8', op = 0.35, seed = 0, condong = 0.4, n = 7, tinggi = 600 }) => {
  const id = uid('as');
  return (<g>
    <defs><filter id={id} x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation={10 * s} /></filter></defs>
    <g filter={`url(#${id})`}>
      {Array.from({ length: n }, (_, i) => { const u = ((t * 0.22 + i / n + R(i, seed) * 0.1) % 1), py = y - u * tinggi * s, px = x + (condong * u * u * tinggi + 40 * sn(t * 0.7 + i * 1.7 + u * 4)) * s, r = (24 + 90 * u) * s;
        return <ellipse key={i} cx={px} cy={py} rx={r} ry={r * 0.7} fill={c} opacity={op * Math.sin(u * Math.PI) * (0.7 + 0.3 * R(i, seed + 2))} />; })}
    </g>
  </g>);
};

/** tali jemuran dengan kain yang berkibar pelan (latar bergerak) */
export const Jemuran: React.FC<{ t: number; x0: number; x1: number; y: number; c?: string; seed?: number; n?: number }> = ({ t, x0, x1, y, c = HITAM, seed = 0, n = 3 }) => {
  const a = anginT(t, seed);
  return (<g fill={c} stroke={c}>
    <path d={`M ${x0} ${y} Q ${(x0 + x1) / 2} ${y + 40} ${x1} ${y}`} strokeWidth={3} fill="none" />
    {Array.from({ length: n }, (_, i) => { const u = (i + 0.7) / (n + 0.6), kx = mix(x0, x1, u), ky = y + 40 * 4 * u * (1 - u), w = 90 + 50 * R(i, seed), h = 150 + 90 * R(i, seed + 1), sw = 18 * sn(t * 1.3 + i * 1.1) + 26 * a;
      return <path key={i} d={`M ${kx - w / 2} ${ky} L ${kx + w / 2} ${ky} Q ${kx + w / 2 + sw * 0.6} ${ky + h * 0.6} ${kx + w / 2 + sw} ${ky + h} L ${kx - w / 2 + sw} ${ky + h + 10} Q ${kx - w / 2 + sw * 0.4} ${ky + h * 0.5} ${kx - w / 2} ${ky} Z`} stroke="none" />; })}
  </g>);
};

/** pagar bambu rendah di halaman */
export const PagarBambu: React.FC<{ x0: number; x1: number; y: number; h?: number; c?: string; seed?: number }> = ({ x0, x1, y, h = 140, c = HITAM, seed = 0 }) => (<g fill={c} stroke={c}>
  {Array.from({ length: Math.ceil((x1 - x0) / 34) }, (_, i) => { const px = x0 + i * 34, ph = h * (0.85 + 0.25 * R(i, seed)); return <path key={i} d={`M ${px - 7} ${y} L ${px - 7} ${y - ph} L ${px} ${y - ph - 12} L ${px + 7} ${y - ph} L ${px + 7} ${y} Z`} stroke="none" />; })}
  <path d={`M ${x0 - 10} ${y - h * 0.4} L ${x1 + 10} ${y - h * 0.42} M ${x0 - 10} ${y - h * 0.75} L ${x1 + 10} ${y - h * 0.77}`} strokeWidth={8} fill="none" />
</g>);
