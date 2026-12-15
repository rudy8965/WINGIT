import React from 'react';
import { W, H, R, sn, cs, cl, mix, uid, kedip, rad } from '../visual/alat';
import { Layar, Pendar, SUASANA, type Suasana } from '../visual/cahaya';
import { hembus } from '../angin';

// ALAM BARU untuk video "Kedung 2: Telepon dari Jaka". Semua digambar baru di file ini (tidak mengambil aset video lain):
// langit malam berbulan pucat, rumpun bambu ori, pohon pisang, beringin tepi kali berakar gantung, batu kali malam,
// air kedung malam (pantulan senter, riak, gelembung, golakan), kabut, ilalang, pematang sawah, kunang-kunang,
// berkas senter berdebu, pohon kamboja makam.
// Satu sumber cahaya hangat per tempat: obor warga, lampu cempor, senter Udin. Bulan hanya pengisi dingin yang lemah.

export const HITAM = '#0a0505';
type Pt = [number, number];

/** suasana kedung malam di bawah senter: bidang terang ambar pucat tempat berkas senter jatuh, tepi ungu tua */
export const SU_SENTER: Suasana = { layar: ['#f2c98e', '#8a5236', '#1c1016'], dasar: '#0a0608', siluet: '#0a0506', tepi: '#ffd89a', dingin: '#8696c0', kabut: '#c89a78' };
export const SU_DESA: Suasana = SUASANA.malamLuar;
export const SU_DALAM: Suasana = { ...SUASANA.malamDalam, layar: ['#f6b868', '#a8582c', '#38160c'] };
export const SU_GAIB: Suasana = { ...SUASANA.gaib, layar: ['#d6d0a8', '#5e6450', '#141814'] };

export const halus = (pts: Pt[], tutup = true) => {
  const n = pts.length, g = (i: number) => pts[tutup ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < (tutup ? n : n - 1); i++) { const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2); d += ` C ${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`; }
  return d + (tutup ? ' Z' : '');
};
/** gumpalan tak beraturan di sekitar (cx, cy) */
export const gumpal = (cx: number, cy: number, rx: number, ry: number, n: number, seed: number, kasar = 0.2, rataBawah = false): Pt[] =>
  Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, k = 1 + kasar * (R(i, seed) - 0.5) * 2; let y = cy + Math.sin(a) * ry * k; if (rataBawah && y > cy) y = cy + (y - cy) * 0.3; return [cx + Math.cos(a) * rx * k, y] as Pt; });

/** langit malam: layar terang di sekitar sumber cahaya, bulan pucat kecil berhalo (pengisi dingin), awan tipis, bintang jarang */
export const LangitMalam: React.FC<{ su: Suasana; lx: number; ly: number; r?: number; t: number; bulan?: [number, number, number] | null; awan?: number; bintang?: number; seed?: number }> = ({ su, lx, ly, r = 1300, t, bulan = null, awan = 0.4, bintang = 0, seed = 0 }) => {
  const id = uid('lm');
  return (<g>
    <Layar su={su} lx={lx} ly={ly} r={r} t={t} seed={seed} tekstur={0.12} />
    {bintang > 0 && Array.from({ length: Math.round(40 * bintang) }, (_, i) => <circle key={i} cx={R(i, seed + 2) * W} cy={R(i, seed + 3) * H * 0.4} r={1 + 1.4 * R(i, seed + 4)} fill="#f4e8d8" opacity={(0.25 + 0.4 * R(i, seed + 5)) * (0.7 + 0.3 * sn(t * (1 + R(i, 6) * 2) + i))} />)}
    {bulan && <g>
      <Pendar x={bulan[0]} y={bulan[1]} r={bulan[2] * 6} c="#c8d4f0" t={0} op={0.45} />
      <circle cx={bulan[0]} cy={bulan[1]} r={bulan[2]} fill="#eef0f4" opacity={0.9} />
      <circle cx={bulan[0] + bulan[2] * 0.2} cy={bulan[1] - bulan[2] * 0.15} r={bulan[2] * 0.22} fill="#c8ccd6" opacity={0.5} />
      <circle cx={bulan[0] - bulan[2] * 0.3} cy={bulan[1] + bulan[2] * 0.25} r={bulan[2] * 0.14} fill="#c8ccd6" opacity={0.45} />
    </g>}
    {awan > 0 && <g>
      <defs><filter id={id} x="0" y="0" width={W} height={H} filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency="0.0016 0.01" numOctaves={3} seed={seed + 21} /><feColorMatrix type="matrix" values="0 0 0 0 0.08  0 0 0 0 0.05  0 0 0 0 0.07  0 0 0 2.6 -1.4" /></filter></defs>
      <g transform={`translate(${((t * 5) % 300) - 150} 0)`} opacity={awan}><rect x={-200} y={0} width={W + 400} height={H * 0.55} filter={`url(#${id})`} /></g>
    </g>}
  </g>);
};

/** rumpun bambu ori: batang melengkung beruas, ranting dan daun lancip bergerombol yang bergoyang pelan */
export const RumpunBambu: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; n?: number; seed?: number; condong?: number; tinggi?: number; kuat?: number }> = ({ x, y, s = 1, t, c = HITAM, n = 9, seed = 0, condong = 0.6, tinggi = 1, kuat = 0.25 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c} stroke={c}>
    <ellipse cx={0} cy={-10} rx={130} ry={40} stroke="none" />
    {Array.from({ length: n }, (_, i) => {
      const u = i / Math.max(1, n - 1), bx = -110 + 220 * u + 30 * (R(i, seed) - 0.5), pj = (1100 + 700 * R(i, seed + 1)) * tinggi;
      const arah = condong * (u - 0.35) * 1.8 + 0.4 * (R(i, seed + 2) - 0.5), sw = hembus(t, x + bx, kuat, seed + i) * 60;
      const ujung: Pt = [bx + arah * pj * 0.75 + sw, -pj * (1 - 0.18 * Math.abs(arah))], kend: Pt = [bx + arah * pj * 0.2, -pj * 0.55];
      const tb = 26 - 10 * R(i, seed + 3);
      const titik = (v: number): Pt => { const a = (1 - v) ** 2, b = 2 * (1 - v) * v, d = v * v; return [a * bx + b * kend[0] + d * ujung[0], a * 0 + b * kend[1] + d * ujung[1]]; };
      return (<g key={i}>
        <path d={`M ${bx} 0 Q ${kend[0]} ${kend[1]} ${ujung[0]} ${ujung[1]}`} strokeWidth={tb} fill="none" strokeLinecap="round" />
        {Array.from({ length: 9 }, (_, j) => { const p = titik(0.08 + j * 0.1); return <path key={j} d={`M ${p[0] - tb * 0.7} ${p[1]} l ${tb * 1.4} -3`} strokeWidth={5} stroke="#000" strokeOpacity={0.5} />; })}
        {Array.from({ length: 7 }, (_, j) => {
          const v = 0.42 + j * 0.085, p = titik(v), sisi = j % 2 ? 1 : -1, rp = 160 + 120 * R(i * 7 + j, seed + 4), gk = hembus(t, p[0], kuat, seed + i * 7 + j) * 30;
          const q: Pt = [p[0] + sisi * rp + gk, p[1] + 50 - 70 * R(j, i)];
          return (<g key={`r${j}`}>
            <path d={`M ${p[0]} ${p[1]} Q ${(p[0] + q[0]) / 2} ${p[1] - 40} ${q[0]} ${q[1]}`} strokeWidth={4} fill="none" />
            {Array.from({ length: 7 }, (_, k) => { const w = k / 6, lp: Pt = [mix(p[0], q[0], 0.3 + 0.7 * w), mix(p[1] - 20, q[1], 0.3 + 0.7 * w)], a = sisi * (40 + 70 * R(k, i * 7 + j)) + gk * 0.8 + 20 * sn(t * 1.3 + k + j), L = 70 + 40 * R(k, j + i);
              const e: Pt = [lp[0] + L * Math.sin(rad(a)), lp[1] + L * Math.cos(rad(a))];
              return <path key={k} stroke="none" d={`M ${lp[0]} ${lp[1]} Q ${(lp[0] + e[0]) / 2 + 9} ${(lp[1] + e[1]) / 2 - 4} ${e[0]} ${e[1]} Q ${(lp[0] + e[0]) / 2 - 9} ${(lp[1] + e[1]) / 2 + 4} ${lp[0]} ${lp[1]} Z`} />; })}
          </g>);
        })}
      </g>);
    })}
  </g>);

/** pohon pisang: batang semu, pelepah lebar yang sobek-sobek, satu daun kering menggantung, bergoyang pelan */
export const Pisang: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; seed?: number; kuat?: number }> = ({ x, y, s = 1, t, c = HITAM, seed = 0, kuat = 0.25 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
    <path d="M -36 0 Q -44 -300 -22 -560 L 22 -560 Q 40 -300 36 0 Z" />
    {Array.from({ length: 6 }, (_, i) => {
      const a = -70 + i * 28 + 8 * (R(i, seed) - 0.5) + hembus(t, x, kuat, seed + i) * 10, L = 420 + 120 * R(i, seed + 1), b: Pt = [0, -560];
      const e: Pt = [b[0] + L * Math.sin(rad(a)), b[1] - L * Math.cos(rad(a)) * 0.6 + 120], m: Pt = [(b[0] + e[0]) / 2, (b[1] + e[1]) / 2 - 90];
      const robek = Array.from({ length: 9 }, (_, k) => { const w = (k + 1) / 10, p: Pt = [mix(b[0], e[0], w), mix(b[1], e[1], w) - 90 * Math.sin(Math.PI * w)]; return <path key={k} d={`M ${p[0]} ${p[1]} l ${-30 * Math.sign(a)} ${-80 + 30 * R(k, i)} l ${-22 * Math.sign(a)} 6 Z`} />; });
      return <g key={i}><path d={`M ${b[0]} ${b[1]} Q ${m[0]} ${m[1] - 60} ${e[0]} ${e[1]} Q ${m[0] + 10} ${m[1] + 60} ${b[0]} ${b[1]} Z`} />{robek}<path d={`M ${b[0]} ${b[1]} Q ${m[0]} ${m[1]} ${e[0]} ${e[1]}`} stroke={c} strokeWidth={8} fill="none" /></g>;
    })}
    <path d={`M 20 -500 q ${40 + 10 * sn(t)} 120 ${20 + 14 * sn(t * 1.2)} 300 l -30 -10 q 0 -160 -20 -280 Z`} />
  </g>);

/** beringin tua tepi kedung: batang berbanir, cabang besar, tajuk gelap, akar gantung yang berayun */
export const Beringin: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; seed?: number; sisi?: 1 | -1 }> = ({ x, y, s = 1, t, c = HITAM, seed = 0, sisi = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * sisi} ${s})`} fill={c}>
    <path d="M -160 0 Q -90 -60 -80 -300 Q -90 -600 -40 -820 L 70 -820 Q 110 -560 100 -300 Q 120 -60 200 0 Z" />
    {[[-40, -760, -520, -1060], [60, -780, 560, -1100], [10, -800, 80, -1280]].map(([a, b, c2, d], i) => <path key={i} d={`M ${a - 30} ${b} Q ${(a + c2) / 2} ${b - 220} ${c2} ${d} L ${c2 + 26} ${d + 10} Q ${(a + c2) / 2 + 20} ${b - 180} ${a + 40} ${b + 20} Z`} />)}
    {[gumpal(-420, -1150, 360, 220, 18, seed + 1, 0.3), gumpal(420, -1200, 400, 240, 18, seed + 2, 0.3), gumpal(40, -1380, 460, 260, 18, seed + 3, 0.3)].map((g, i) => <path key={i} d={halus(g)} transform={`translate(${6 * sn(t * 0.5 + i)} 0)`} />)}
    {Array.from({ length: 22 }, (_, i) => { const ax = -700 + 1400 * R(i, seed + 5), ay = -1020 + 160 * R(i, seed + 6), pj = 300 + 600 * R(i, seed + 7), sw = 16 * sn(t * 0.7 + i * 1.3) + 10 * hembus(t, ax, 0.25, i);
      return <path key={i} d={`M ${ax} ${ay} Q ${ax + sw * 0.4} ${ay + pj * 0.5} ${ax + sw} ${ay + pj}`} stroke={c} strokeWidth={3 + 4 * R(i, seed + 8)} fill="none" />; })}
  </g>);

/** batu kali malam: gelap, sisi yang menghadap sumber cahaya diberi tepi cahaya dan kilap basah */
export const BatuMalam: React.FC<{ x: number; y: number; w: number; h: number; lx?: number; ly?: number; c?: string; seed?: number; basah?: number; tepi?: string; terang?: number }> = ({ x, y, w, h, lx = x, ly = y - h * 2, c = '#170d0e', seed = 0, basah = 0.6, tepi = '#ffd89a', terang = 1 }) => {
  const id = uid('bm'), d = halus(gumpal(x, y - h * 0.5, w / 2, h / 2, 13, seed, 0.16, true));
  const ax = lx - x, ay = ly - (y - h / 2), dl = Math.hypot(ax, ay) || 1, nx = ax / dl, ny = ay / dl;
  return (<g>
    <defs><clipPath id={id}><path d={d} /></clipPath>
      <linearGradient id={id + 'g'} x1={x + nx * w * 0.5} y1={y - h / 2 + ny * h * 0.6} x2={x - nx * w * 0.5} y2={y - h / 2 - ny * h * 0.4} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#5a3a2a" stopOpacity={terang} /><stop offset="0.4" stopColor={c} /><stop offset="1" stopColor="#040203" /></linearGradient></defs>
    <path d={d} fill={c} /><path d={d} fill={`url(#${id}g)`} />
    <g clipPath={`url(#${id})`}>
      {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${x - w * 0.45 + w * 0.9 * R(i, seed + 3)} ${y - h * (0.3 + 0.6 * R(i, seed + 4))} q ${w * 0.08} ${h * 0.1} ${w * (0.04 + 0.08 * R(i, seed + 5))} ${h * 0.28}`} stroke="#000" strokeWidth={3} fill="none" opacity={0.6} />)}
      {Array.from({ length: 8 }, (_, i) => <ellipse key={`l${i}`} cx={x - w * 0.42 + w * 0.84 * R(i, seed + 7)} cy={y - h * 0.92 + h * 0.12 * R(i, seed + 8)} rx={w * (0.04 + 0.05 * R(i, seed + 9))} ry={h * 0.045} fill="#1e2416" opacity={0.75} />)}
      {basah > 0 && <ellipse cx={x + nx * w * 0.25} cy={y - h * 0.68 + ny * h * 0.15} rx={w * 0.18} ry={h * 0.06} fill="#fff4dc" opacity={0.3 * basah * terang} />}
      <path d={d} stroke={tepi} strokeWidth={7} fill="none" opacity={0.6 * terang} transform={`translate(${-nx * 5} ${-ny * 5})`} />
    </g>
  </g>);
};

/**
 * air kedung malam: lubuk hitam kehijauan, pantulan bulan/langit tipis, riak mendatar, pantulan senter (pita hangat bergetar
 * di bawah titik lx), golak 0..1 (air mendadak bergolak: gelombang tinggi, gelembung, buih).
 */
export const AirMalam: React.FC<{ t: number; y0: number; y1?: number; lx?: number; lw?: number; terang?: number; golak?: number; seed?: number; warna?: [string, string, string]; laju?: number }> = ({ t, y0, y1 = H, lx, lw = 1, terang = 1, golak = 0, seed = 0, warna = ['#6a5a5c', '#241c22', '#06050a'], laju = 1 }) => {
  const id = uid('am'), g = cl(golak);
  return (<g>
    <defs><linearGradient id={id} x1="0" y1={y0} x2="0" y2={y1} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={warna[0]} /><stop offset="0.3" stopColor={warna[1]} /><stop offset="1" stopColor={warna[2]} /></linearGradient>
      <clipPath id={id + 'c'}><rect x={-400} y={y0} width={W + 800} height={y1 - y0} /></clipPath>
      <filter id={id + 'b'} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={8} /></filter></defs>
    <rect x={-400} y={y0} width={W + 800} height={y1 - y0} fill={`url(#${id})`} />
    <g clipPath={`url(#${id}c)`}>
      {Array.from({ length: 40 }, (_, i) => { const u = i / 40, y = y0 + (y1 - y0) * u * u + 3, pj = 26 + 150 * u, x = ((R(i, seed) * (W + 600) + t * (5 + 10 * u) * laju) % (W + 600)) - 300, gy = g * 18 * u * sn(t * 7 + i);
        return <path key={i} d={`M ${x} ${y + gy} q ${pj / 2} ${-2 - 3 * u - g * 14 * u} ${pj} 0`} stroke="#d8d0d8" strokeWidth={1 + 2.2 * u} opacity={0.06 + 0.08 * R(i, seed + 3) + g * 0.12} fill="none" />; })}
      {lx !== undefined && terang > 0.01 && <g>
        <ellipse cx={lx} cy={y0 + (y1 - y0) * 0.3} rx={150 * lw} ry={(y1 - y0) * 0.35} fill="#ffc878" opacity={0.2 * terang} filter={`url(#${id}b)`} />
        {Array.from({ length: 22 }, (_, i) => { const u = i / 22, y = y0 + 6 + (y1 - y0) * 0.75 * u, w = (30 + 140 * u) * lw * (0.55 + 0.45 * sn(t * 2.4 * laju + i * 1.7)), x = lx + (14 + 40 * g) * sn(t * (1.7 + 3 * g) + i * 0.9) * (0.4 + u);
          return <rect key={i} x={x - w / 2} y={y} width={w} height={2.5 + 4.5 * u} rx={2} fill="#ffdc9c" opacity={terang * (0.65 - 0.5 * u) * kedip(t, i)} />; })}
      </g>}
      {g > 0.01 && <g>
        {Array.from({ length: 26 }, (_, i) => { const x = R(i, seed + 11) * W, y = mix(y0 + 20, y1 - 80, R(i, seed + 12)), per = 0.5 + 0.6 * R(i, seed + 13), u = ((t + per * R(i, 14)) % per) / per, r = (6 + 22 * R(i, seed + 15)) * (0.4 + u) * (0.5 + 0.5 * (y - y0) / (y1 - y0));
          return <g key={i} opacity={g * (1 - u)}><ellipse cx={x} cy={y - 10 * u} rx={r} ry={r * 0.55} fill="none" stroke="#efe6dc" strokeWidth={2} /><ellipse cx={x - r * 0.3} cy={y - 10 * u - r * 0.2} rx={r * 0.25} ry={r * 0.12} fill="#fff" opacity={0.6} /></g>; })}
        {Array.from({ length: 7 }, (_, i) => { const yy = y0 + 20 + i * (y1 - y0) / 8, amp = g * (10 + 22 * i / 7);
          return <path key={`o${i}`} d={`M -100 ${yy} ${Array.from({ length: 14 }, (_, k) => `Q ${-100 + k * 100 + 50} ${yy - amp * sn(t * 5 + k * 1.3 + i)} ${-100 + (k + 1) * 100} ${yy}`).join(' ')}`} stroke="#e6dad0" strokeWidth={2 + i * 0.6} fill="none" opacity={0.25 * g} />; })}
      </g>}
    </g>
  </g>);
};

/** riak melingkar yang melebar dari (x, y), berulang setiap `ulang` detik */
export const Riak: React.FC<{ x: number; y: number; t: number; t0?: number; n?: number; s?: number; c?: string; pipih?: number; ulang?: number; op?: number }> = ({ x, y, t, t0 = 0, n = 3, s = 1, c = '#eee4d8', pipih = 0.2, ulang, op = 0.6 }) => {
  const tt = ulang ? ((t - t0) % ulang + ulang) % ulang : t - t0;
  return (<g fill="none" stroke={c}>{Array.from({ length: n }, (_, i) => { const r = Math.max(0, tt - i * 0.4) * 140 * s; return r > 0 ? <ellipse key={i} cx={x} cy={y} rx={r} ry={r * pipih} strokeWidth={2.5 * s} opacity={op * cl(1 - r / (400 * s))} /> : null; })}</g>);
};

/** gelembung naik pecah di permukaan */
export const Gelembung: React.FC<{ x: number; y: number; t: number; n?: number; sebar?: number; s?: number; seed?: number; op?: number }> = ({ x, y, t, n = 6, sebar = 120, s = 1, seed = 0, op = 1 }) => (
  <g opacity={op}>{Array.from({ length: n }, (_, i) => { const per = 0.9 + 1.2 * R(i, seed), u = ((t + per * R(i, seed + 1) * 3) % per) / per, gx = x + (R(i, seed + 2) - 0.5) * sebar, r = (5 + 9 * R(i, seed + 3)) * s * (u < 0.85 ? 1 : 1 + (u - 0.85) * 8);
    return <g key={i} opacity={u < 0.85 ? 0.85 : cl((1 - u) / 0.15)}><ellipse cx={gx} cy={y} rx={r} ry={r * 0.5} fill="none" stroke="#f2e8dc" strokeWidth={2 * s} /><circle cx={gx - r * 0.3} cy={y - r * 0.2} r={r * 0.18} fill="#fff" opacity={0.7} /></g>; })}</g>);

/** tetes air jatuh berulang */
export const Tetes: React.FC<{ x: number; y: number; t: number; h?: number; n?: number; s?: number; seed?: number; sebar?: number; c?: string }> = ({ x, y, t, h = 180, n = 3, s = 1, seed = 0, sebar = 20, c = '#ece4d6' }) => (<g fill={c}>
  {Array.from({ length: n }, (_, i) => { const per = 0.8 + 0.8 * R(i, seed), u = ((t + per * R(i, seed + 1) * 3) % per) / per, gx = x + (R(i, seed + 2) - 0.5) * sebar, gy = y + h * u * u;
    return <ellipse key={i} cx={gx} cy={gy} rx={2.6 * s} ry={(3 + 7 * u) * s} opacity={0.8 * (1 - u * 0.6)} />; })}
</g>);

/** kabut malam yang hanyut mendatar; di bawah senter kabut menangkap cahaya */
export const KabutMalam: React.FC<{ t: number; y: number; tebal?: number; op?: number; c?: string; seed?: number; laju?: number }> = ({ t, y, tebal = 260, op = 0.35, c = '#c8b4b0', seed = 0, laju = 1 }) => {
  const id = uid('kbm');
  return (<g opacity={op}>
    <defs><filter id={id} x={-500} y={y - tebal * 2} width={W + 1000} height={tebal * 4} filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation={38} /></filter></defs>
    <g filter={`url(#${id})`}>{Array.from({ length: 8 }, (_, i) => { const x = ((R(i, seed) * (W + 900) + t * (7 + 8 * R(i, seed + 1)) * laju) % (W + 900)) - 450; return <ellipse key={i} cx={x} cy={y + (R(i, seed + 2) - 0.5) * tebal} rx={280 + 220 * R(i, seed + 3)} ry={tebal * (0.15 + 0.12 * R(i, seed + 4))} fill={c} />; })}</g>
  </g>);
};

/** ilalang/rumput tinggi tepi kali, bergoyang pelan, ujung berbulu */
export const Ilalang: React.FC<{ x0: number; x1: number; y: number; t: number; h?: number; n?: number; c?: string; seed?: number; kuat?: number }> = ({ x0, x1, y, t, h = 160, n = 50, c = HITAM, seed = 0, kuat = 0.25 }) => (
  <g stroke={c} fill="none" strokeLinecap="round">{Array.from({ length: n }, (_, i) => {
    const x = mix(x0, x1, (i + R(i, seed)) / n), hh = h * (0.5 + 0.8 * R(i, seed + 1)), sw = hembus(t, x, kuat, seed + i) * hh * 0.35 + (R(i, seed + 2) - 0.5) * hh * 0.4, ex = x + sw, ey = y - hh;
    return <g key={i}><path d={`M ${x} ${y} Q ${x + sw * 0.2} ${y - hh * 0.6} ${ex} ${ey}`} strokeWidth={2 + 2.5 * R(i, seed + 3)} />{R(i, seed + 4) < 0.35 && <path d={`M ${ex} ${ey} q ${sw * 0.15} ${-18} ${sw * 0.1 + 6} ${-36}`} strokeWidth={6} opacity={0.8} />}</g>;
  })}</g>);

/** tanah/tepian paling depan, hitam pekat dengan rumput */
export const TanahDepan: React.FC<{ y: number; t: number; c?: string; seed?: number; tinggi?: number }> = ({ y, t, c = '#070304', seed = 0, tinggi = 260 }) => (
  <g fill={c}>
    <path d={halus([[-200, y + 40], [150, y - 20], [420, y + 10], [700, y - 30], [960, y], [1300, y - 10], [1300, H + 300], [-200, H + 300]])} />
    <Ilalang x0={-60} x1={W + 60} y={y + 30} t={t} h={tinggi * 0.7} n={46} c={c} seed={seed + 2} />
  </g>);

/** pematang sawah malam: petak-petak air yang memantulkan langit, padi muda berjajar */
export const Sawah: React.FC<{ t: number; y0: number; y1: number; lx?: number; seed?: number; c?: string }> = ({ t, y0, y1, lx, seed = 0, c = HITAM }) => {
  const baris = 9;
  return (<g>
    {Array.from({ length: baris }, (_, i) => { const u = i / baris, u2 = (i + 1) / baris, ya = y0 + (y1 - y0) * u * u, yb = y0 + (y1 - y0) * u2 * u2;
      return <g key={i}>
        <rect x={-300} y={ya} width={W + 600} height={yb - ya} fill="#c8a890" opacity={0.18 - 0.1 * u} />
        {lx !== undefined && <ellipse cx={lx + (R(i, seed) - 0.5) * 60} cy={(ya + yb) / 2} rx={30 + 80 * u} ry={(yb - ya) * 0.2} fill="#ffc070" opacity={0.25 * (1 - u) * kedip(t, i)} />}
        <path d={`M -300 ${yb} L ${W + 300} ${yb + 6 * (R(i, seed + 1) - 0.5)}`} stroke={c} strokeWidth={6 + 26 * u2} />
        {Array.from({ length: Math.round(26 + 20 * u) }, (_, k) => { const x = -200 + (W + 400) * (k + R(k, i)) / (26 + 20 * u), hh = 10 + 36 * u2, sw = hembus(t, x, 0.2, k + i) * hh * 0.4;
          return <path key={k} d={`M ${x} ${yb - 3} q ${sw * 0.5 - 4} ${-hh * 0.6} ${sw - 6} ${-hh} M ${x} ${yb - 3} q ${sw * 0.5 + 4} ${-hh * 0.6} ${sw + 8} ${-hh * 0.9}`} stroke={c} strokeWidth={1.5 + 2.5 * u} fill="none" />; })}
      </g>; })}
  </g>);
};

/** kunang-kunang: titik hijau kekuningan yang berkedip dan melayang */
export const Kunang: React.FC<{ t: number; x: number; y: number; w: number; h: number; n?: number; seed?: number }> = ({ t, x, y, w, h, n = 8, seed = 0 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const px = x + w * R(i, seed) + 30 * sn(t * 0.5 + i * 2), py = y + h * R(i, seed + 1) + 24 * sn(t * 0.7 + i), k = cl(0.5 + 1.5 * sn(t * (1.2 + R(i, 3)) + i * 1.7));
    return <g key={i} opacity={k}><circle cx={px} cy={py} r={10} fill="#d8f088" opacity={0.25} /><circle cx={px} cy={py} r={3} fill="#f4ffc0" /></g>; })}</g>);

/**
 * berkas senter: kerucut cahaya hangat dari (x, y) ke arah sudut (derajat, 0 = kanan, 90 = bawah) sepanjang pj, dengan debu
 * dan serangga kecil melayang di dalamnya. Ujung berkas memudar. op = kekuatan.
 */
export const BerkasSenter: React.FC<{ x: number; y: number; sudut: number; pj?: number; lebar?: number; t: number; op?: number; c?: string; debu?: number }> = ({ x, y, sudut, pj = 1400, lebar = 22, t, op = 1, c = '#ffe0a0', debu = 30 }) => {
  const id = uid('bs'), a = rad(sudut), ex = x + Math.cos(a) * pj, ey = y + Math.sin(a) * pj, la = rad(lebar / 2), nx = -Math.sin(a), ny = Math.cos(a);
  const w = Math.tan(la) * pj, p1: Pt = [ex + nx * w, ey + ny * w], p2: Pt = [ex - nx * w, ey - ny * w];
  return (<g style={{ mixBlendMode: 'screen' }} opacity={op * (0.92 + 0.08 * sn(t * 13))}>
    <defs><linearGradient id={id} x1={x} y1={y} x2={ex} y2={ey} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={c} stopOpacity={0.75} /><stop offset="0.25" stopColor={c} stopOpacity={0.32} /><stop offset="1" stopColor={c} stopOpacity={0} /></linearGradient>
      <filter id={id + 'b'} x={-W} y={-H} width={W * 3} height={H * 3} filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation={10} /></filter>
      <clipPath id={id + 'c'}><path d={`M ${x} ${y} L ${p1[0]} ${p1[1]} L ${p2[0]} ${p2[1]} Z`} /></clipPath></defs>
    <path d={`M ${x + nx * 6} ${y + ny * 6} L ${p1[0]} ${p1[1]} L ${p2[0]} ${p2[1]} L ${x - nx * 6} ${y - ny * 6} Z`} fill={`url(#${id})`} filter={`url(#${id}b)`} />
    <g clipPath={`url(#${id}c)`}>{Array.from({ length: debu }, (_, i) => { const u = R(i, 3), v = R(i, 4) - 0.5, px = x + Math.cos(a) * pj * u + nx * w * u * v * 1.8 + 8 * sn(t * 0.9 + i), py = y + Math.sin(a) * pj * u + ny * w * u * v * 1.8 + 10 * sn(t * 0.7 + i * 2);
      return <circle key={i} cx={px} cy={py} r={1.4 + 2.6 * R(i, 5)} fill="#fff8e6" opacity={(0.6 - 0.4 * u) * cl(0.4 + 0.6 * sn(t * 2 + i))} />; })}</g>
  </g>);
};

/** pohon kamboja makam: batang meliuk bercabang, bunga putih kecil di ujung ranting, kelopak berguguran */
export const Kamboja: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; seed?: number; gugur?: number }> = ({ x, y, s = 1, t, c = HITAM, seed = 0, gugur = 8 }) => {
  const cab: [Pt, Pt, Pt][] = [[[0, 0], [-30, -220], [-10, -380]], [[-10, -380], [-160, -460], [-260, -600]], [[-10, -380], [100, -470], [200, -640]], [[-10, -380], [10, -560], [-20, -720]], [[-160, -460], [-300, -460], [-380, -520]], [[100, -470], [260, -500], [330, -470]]];
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    {cab.map(([a, b, d], i) => <path key={i} d={`M ${a[0]} ${a[1]} Q ${b[0]} ${b[1]} ${d[0]} ${d[1]}`} stroke={c} strokeWidth={46 - i * 6} fill="none" strokeLinecap="round" />)}
    {cab.slice(1).map(([, , d], i) => <g key={i} transform={`translate(${d[0]} ${d[1]}) rotate(${4 * sn(t * 0.6 + i)})`}>
      {Array.from({ length: 7 }, (_, k) => { const a = -90 + (k - 3) * 28, L = 120 + 30 * R(k, i); return <path key={k} d={`M 0 0 Q ${L * 0.5 * Math.cos(rad(a)) - 14} ${L * 0.5 * Math.sin(rad(a))} ${L * Math.cos(rad(a))} ${L * Math.sin(rad(a))} Q ${L * 0.5 * Math.cos(rad(a)) + 14} ${L * 0.5 * Math.sin(rad(a))} 0 0 Z`} fill={c} />; })}
      {Array.from({ length: 5 }, (_, k) => { const bx = -50 + 100 * R(k, i + seed), by = -40 - 50 * R(k, i + 4); return <g key={`b${k}`} transform={`translate(${bx} ${by})`}>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx={0} cy={-9} rx={6} ry={10} transform={`rotate(${r})`} fill="#f4ecd8" />)}<circle r={4} fill="#f0c860" /></g>; })}
    </g>)}
    {Array.from({ length: gugur }, (_, i) => { const per = 4 + 3 * R(i, seed), u = ((t + per * R(i, seed + 1)) % per) / per, gx = -300 + 600 * R(i, seed + 2) + 60 * sn(t * 1.5 + i), gy = -600 + 700 * u;
      return <g key={`g${i}`} transform={`translate(${gx} ${gy}) rotate(${t * 90 + i * 40})`} opacity={cl((1 - u) * 3)}>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx={0} cy={-6} rx={4} ry={7} transform={`rotate(${r})`} fill="#f4ecd8" />)}</g>; })}
  </g>);
};

/** butir hujan halus/embun yang turun pelan (dipakai tipis untuk suasana) */
export const Gerimis: React.FC<{ t: number; n?: number; op?: number; seed?: number }> = ({ t, n = 60, op = 0.25, seed = 0 }) => (
  <g stroke="#e8e0e8" opacity={op}>{Array.from({ length: n }, (_, i) => { const x = R(i, seed) * W, y = ((R(i, seed + 1) * H + t * (900 + 300 * R(i, seed + 2))) % (H + 100)) - 50; return <line key={i} x1={x} y1={y} x2={x - 4} y2={y + 22} strokeWidth={1.4} />; })}</g>);

export const cs_ = cs;
