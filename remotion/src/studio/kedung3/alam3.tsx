import React from 'react';
import { W, H, R, sn, cs, cl, mix, uid, kedip, angin as anginT, rad } from '../visual/alat';
import { Layar, Pendar, SUASANA, type Suasana } from '../visual/cahaya';

// ALAM BARU untuk video "Kedung part 3: Rahasia yang Dikubur di Dasar Kedung". Disalin dari kedung/alam.tsx (part 1)
// lalu diubah menjadi tempat baru: kedung malam berbulan, batu kali berlumut dengan kilap bulan, beringin tua bertirai
// akar, bambu apus berdaun menjuntai, tepian lumpur, obor bambu tancap yang bisa padam jadi bara, air yang bisa tenang
// atau bergolak. File part 1 tidak diubah. Hanya mengimpor alat umum dari visual/.

export const HITAM = '#0a0708';
/** warna bulan untuk tepi dingin */
export const BULAN = '#c8d8e8';
export const SU_SORE: Suasana = { ...SUASANA.senja, layar: ['#f6d49c', '#b07850', '#4a2a22'] };
export const SU_PAGI: Suasana = { ...SUASANA.subuh, layar: ['#f4dcb4', '#a89a96', '#4a4a56'] };
export const SU_MALAM: Suasana = SUASANA.malamDalam;
export const SU_LUAR: Suasana = { ...SUASANA.malamLuar, layar: ['#ffb878', '#7a5054', '#2a2228'] };
export const SU_GAIB: Suasana = { ...SUASANA.gaib, layar: ['#dcd6b0', '#78826c', '#2a302a'] };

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
 * Langit malam/pagi dengan satu sumber cahaya hangat (Layar) + bulan (pengisi dingin, bukan sumber utama) atau matahari pagi,
 * awan tipis berarak melintasi bulan, bintang samar berkedip.
 * bulan = [x, y, r]; matahari = [x, y, r].
 */
export const Langit: React.FC<{ su: Suasana; lx: number; ly: number; r?: number; t: number; bulan?: [number, number, number] | null; matahari?: [number, number, number] | null; awan?: number; seed?: number; bintang?: number }> = ({ su, lx, ly, r = 1400, t, bulan = null, matahari = null, awan = 0.35, seed = 0, bintang = 0 }) => {
  const id = uid('kl');
  return (<g>
    <Layar su={su} lx={lx} ly={ly} r={r} t={t} seed={seed} tekstur={0.1} />
    {bintang > 0 && Array.from({ length: 40 }, (_, i) => <circle key={i} cx={R(i, seed + 40) * W} cy={R(i, seed + 41) * H * 0.4} r={1.2 + 1.6 * R(i, seed + 42)} fill="#f0e8e0" opacity={bintang * (0.25 + 0.35 * (0.5 + 0.5 * sn(t * (1 + R(i, 3)) + i)))} />)}
    {bulan && <g>
      <Pendar x={bulan[0]} y={bulan[1]} r={bulan[2] * 6} c="#b8c8dc" t={t} op={0.55} />
      <circle cx={bulan[0]} cy={bulan[1]} r={bulan[2]} fill="#eef0e6" opacity={0.92} />
      {/* bopeng bulan */}
      {[[-0.3, -0.2, 0.22], [0.25, 0.1, 0.18], [-0.05, 0.35, 0.14], [0.3, -0.35, 0.1]].map(([a, b, c], i) => <circle key={i} cx={bulan[0] + a * bulan[2]} cy={bulan[1] + b * bulan[2]} r={c * bulan[2]} fill="#c4c8c0" opacity={0.55} />)}
    </g>}
    {matahari && <g>
      <Pendar x={matahari[0]} y={matahari[1]} r={matahari[2] * 7} c="#ffd8a0" t={t} op={0.8} />
      <circle cx={matahari[0]} cy={matahari[1]} r={matahari[2]} fill="#fff4dc" opacity={0.9} />
    </g>}
    {awan > 0 && <g>
      <defs><filter id={id} x="0" y="0" width={W} height={H} filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency="0.0022 0.014" numOctaves={3} seed={seed + 17} /><feColorMatrix type="matrix" values="0 0 0 0 0.16  0 0 0 0 0.12  0 0 0 0 0.16  0 0 0 2.6 -1.35" /></filter></defs>
      <g transform={`translate(${((t * 9) % 300) - 150} 0)`} opacity={awan}><rect x={-200} y={0} width={W + 400} height={H * 0.48} filter={`url(#${id})`} /></g>
    </g>}
  </g>);
};
/** kelelawar malam melintas: sayap bergerigi mengepak cepat */
export const Kelelawar: React.FC<{ t: number; x: number; y: number; n?: number; c?: string; seed?: number; s?: number }> = ({ t, x, y, n = 4, c = HITAM, seed = 0, s = 1 }) => (<g fill={c}>
  {Array.from({ length: n }, (_, i) => { const bx = x + ((t * (90 + 40 * R(i, seed)) + i * 260) % 1600) - 400, by = y + 120 * R(i, seed + 2) + 30 * sn(t * 2.2 + i * 1.3), k = 18 * s * (0.7 + 0.6 * R(i, seed + 3)), f = sn(t * 16 + i * 2);
    return <path key={i} d={`M ${bx} ${by} L ${bx - k * 0.4} ${by - k * 0.5 * f} L ${bx - k * 0.7} ${by - k * 0.2 * f + 3} L ${bx - k} ${by - k * 0.7 * f} L ${bx - k * 0.85} ${by + 4} L ${bx - k * 0.3} ${by + 6} Z M ${bx} ${by} L ${bx + k * 0.4} ${by - k * 0.5 * f} L ${bx + k * 0.7} ${by - k * 0.2 * f + 3} L ${bx + k} ${by - k * 0.7 * f} L ${bx + k * 0.85} ${by + 4} L ${bx + k * 0.3} ${by + 6} Z`} />; })}
</g>);
/** batu kali berlumut: bulat pipih, tepi hangat di sisi lampu, tepi dingin tipis di sisi bulan, garis air basah di kaki,
 *  lumut menjuntai dan retak. bulanX = posisi bulan (untuk tepi dingin), garisAir = tinggi garis basah (0..1 dari bawah) */
export const Batu: React.FC<{ x: number; y: number; w: number; h: number; c?: string; seed?: number; lx?: number; ly?: number; basah?: number; tepi?: string; lumut?: boolean; bulanX?: number; garisAir?: number }> = ({ x, y, w, h, c = '#18100e', seed = 0, lx, ly, basah = 0.5, tepi = '#ffc27a', lumut = true, bulanX, garisAir = 0.25 }) => {
  const id = uid('bt'), pts = gumpalan(x, y - h * 0.5, w / 2, h / 2, 16, seed, 0.2, true), d = halus(pts);
  const ar = lx === undefined ? -1 : Math.sign(lx - x) || -1, ay = ly === undefined ? -1 : Math.sign(ly - (y - h / 2)) || -1, br = bulanX === undefined ? 0 : Math.sign(bulanX - x) || 1;
  return (<g>
    <defs><clipPath id={id}><path d={d} /></clipPath>
      <linearGradient id={id + 'g'} x1={x + ar * w * 0.5} y1={y - h} x2={x - ar * w * 0.4} y2={y} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#4e3428" /><stop offset="0.4" stopColor={c} /><stop offset="1" stopColor="#050304" /></linearGradient></defs>
    <path d={d} fill={`url(#${id}g)`} />
    <g clipPath={`url(#${id})`}>
      {/* lapisan batu berjajar miring */}
      {Array.from({ length: 5 }, (_, i) => <path key={`s${i}`} d={`M ${x - w * 0.6} ${y - h * (0.15 + i * 0.17)} q ${w * 0.5} ${-h * 0.08} ${w * 1.2} ${h * 0.04}`} stroke="#060304" strokeWidth={2.5} fill="none" opacity={0.45} />)}
      {Array.from({ length: 3 }, (_, i) => <path key={i} d={`M ${x - w * 0.35 + w * 0.7 * R(i, seed + 3)} ${y - h * (0.3 + 0.6 * R(i, seed + 4))} l ${w * 0.04} ${h * 0.18} l ${-w * 0.03} ${h * 0.14}`} stroke="#040203" strokeWidth={3.5} fill="none" opacity={0.7} />)}
      {/* lumut tebal di punggung batu, menjuntai sedikit */}
      {lumut && Array.from({ length: 14 }, (_, i) => { const lx0 = x - w * 0.45 + w * 0.9 * R(i, seed + 7), ly0 = y - h + h * 0.06 + h * 0.1 * R(i, seed + 8); return <g key={`l${i}`}><ellipse cx={lx0} cy={ly0} rx={w * (0.04 + 0.05 * R(i, seed + 9))} ry={h * 0.05} fill="#283018" opacity={0.75} />
        {R(i, seed + 10) < 0.4 && <path d={`M ${lx0} ${ly0} q 4 ${h * 0.1} -2 ${h * 0.2}`} stroke="#283018" strokeWidth={3} fill="none" opacity={0.6} />}</g>; })}
      {/* garis basah di kaki batu, lebih gelap dan berkilat */}
      {garisAir > 0 && <path d={`M ${x - w} ${y - h * garisAir} q ${w * 0.5} ${-h * 0.04} ${w * 2} 0 L ${x + w} ${y + 10} L ${x - w} ${y + 10} Z`} fill="#020102" opacity={0.45} />}
      {basah > 0 && <ellipse cx={x + ar * w * 0.22} cy={y - h * 0.72 + (ay > 0 ? h * 0.3 : 0)} rx={w * 0.18} ry={h * 0.06} fill="#fff0d0" opacity={0.3 * basah} />}
      <path d={d} stroke={tepi} strokeWidth={6} fill="none" opacity={0.55} transform={`translate(${-ar * 4} 4)`} />
      {br !== 0 && <path d={d} stroke={BULAN} strokeWidth={3} fill="none" opacity={0.3} transform={`translate(${-br * 3} 3)`} />}
    </g>
  </g>);
};
/** air lubuk malam: permukaan gelap berkilau, pantulan bulan pecah-pecah, pantulan api (lx) bergetar, riak mendatar,
 *  daun dan buih hanyut. tenang 0..1 = permukaan jadi licin seperti kaca (pantulan utuh), golak 0..1 = air mendidih bergolak
 *  dengan gelembung besar dan buih (dipakai saat tangan-tangan muncul). bulan = [x] posisi bulan untuk pantulan. */
export const AirLubuk: React.FC<{ t: number; y0: number; y1?: number; lx?: number; terang?: number; pusar?: Pt; warna?: [string, string, string]; seed?: number; daun?: number; arus?: number; bulan?: number; tenang?: number; golak?: number; api?: string }> = ({ t, y0, y1 = H, lx, terang = 1, pusar, warna = ['#a87a62', '#3e2a2a', '#0c0a0c'], seed = 0, daun = 5, arus = 1, bulan, tenang = 0, golak = 0, api = '#ffb868' }) => {
  const id = uid('ak'), px = pusar ? pusar[0] : W / 2, py = pusar ? pusar[1] : (y0 + y1) / 2, gk = cl(golak), tg = cl(tenang) * (1 - gk), gel = 1 - tg;
  return (<g>
    <defs><linearGradient id={id} x1="0" y1={y0} x2="0" y2={y1} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={warna[0]} /><stop offset="0.3" stopColor={warna[1]} /><stop offset="1" stopColor={warna[2]} /></linearGradient>
      <clipPath id={id + 'c'}><rect x={-300} y={y0} width={W + 600} height={y1 - y0} /></clipPath>
      <filter id={id + 'b'} x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation={6} /></filter></defs>
    <rect x={-300} y={y0} width={W + 600} height={y1 - y0} fill={`url(#${id})`} />
    <g clipPath={`url(#${id}c)`}>
      {/* pusaran pelan (hilang saat air tenang) */}
      {Array.from({ length: 7 }, (_, i) => { const rx = 80 + i * 80, ry = rx * 0.15 * (1 + (py - y0) / Math.max(1, y1 - y0)), ph = (t * (0.22 - i * 0.02) * arus + i * 0.7) * 180 / Math.PI;
        return <ellipse key={i} cx={px} cy={py} rx={rx} ry={ry} fill="none" stroke="#c8c0b8" strokeWidth={1.4 + i * 0.25} strokeDasharray={`${50 + i * 18} ${70 + i * 26}`} strokeDashoffset={-ph * (2 + i)} opacity={(0.14 - i * 0.012) * gel} />; })}
      {/* riak mendatar halus */}
      {Array.from({ length: 30 }, (_, i) => { const u = i / 30, y = y0 + (y1 - y0) * u * u + 4, pj = 30 + 140 * u, x = ((R(i, seed) * (W + 400) + t * (5 + 12 * u) * arus) % (W + 400)) - 200;
        return <path key={i} d={`M ${x} ${y} q ${pj / 2} ${-2 - 3 * u} ${pj} 0`} stroke="#d8d0c8" strokeWidth={1 + 2 * u} opacity={(0.06 + 0.09 * R(i, seed + 3)) * (0.25 + 0.75 * gel)} fill="none" />; })}
      <filter id={id + 'r'} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={2.2} /></filter>
      {/* pantulan bulan: kilau dingin bergelombang yang pecah, utuh saat tenang */}
      {bulan !== undefined && <g filter={`url(#${id}r)`}>{Array.from({ length: 22 }, (_, i) => { const u = i / 22, y = y0 + 6 + (y1 - y0) * 0.5 * u + 8 * R(i, seed + 40), w = (10 + 60 * u) * (0.4 + 0.6 * R(i, seed + 41)) * (0.55 + 0.45 * (tg + gel * Math.abs(sn(t * 2 + i * 1.3)))), x = bulan + (R(i, seed + 42) - 0.5) * (16 + 60 * u) * (0.3 + gel) + 10 * sn(t * 1.5 + i) * gel, h = 1.5 + 2 * u + 2 * tg;
        return <path key={`b${i}`} d={`M ${x - w / 2} ${y} q ${w / 4} ${-h * 0.3} ${w / 2} 0 q ${w / 4} ${h * 0.3} ${w / 2} 0`} stroke="#dfe6ec" strokeWidth={h} strokeLinecap="round" fill="none" opacity={(0.4 - 0.3 * u) * (0.6 + 0.4 * tg)} />; })}</g>}
      {/* pantulan api: kilau hangat yang bergetar, tidak berjajar rapi */}
      {lx !== undefined && terang > 0.01 && <g>
        <ellipse cx={lx} cy={y0 + (y1 - y0) * 0.22} rx={110} ry={(y1 - y0) * 0.25} fill={api} opacity={0.14 * terang} filter={`url(#${id}b)`} />
        <g filter={`url(#${id}r)`}>{Array.from({ length: 26 }, (_, i) => { const u = i / 26, y = y0 + 8 + (y1 - y0) * 0.6 * u + 10 * R(i, seed + 43), w = (14 + 80 * u) * (0.35 + 0.65 * R(i, seed + 44)) * (0.6 + 0.4 * sn(t * 2.6 + i * 1.7) * gel), x = lx + (R(i, seed + 45) - 0.5) * (20 + 90 * u) + 14 * sn(t * 1.9 + i * 0.9) * (0.4 + u) * gel, h = 2 + 3 * u;
          return <path key={i} d={`M ${x - w / 2} ${y} q ${w / 4} ${-h * 0.3} ${w / 2} 0 q ${w / 4} ${h * 0.3} ${w / 2} 0`} stroke="#ffd090" strokeWidth={h} strokeLinecap="round" fill="none" opacity={terang * (0.5 - 0.42 * u) * kedip(t, i)} />; })}</g>
      </g>}
      {/* daun hanyut */}
      {Array.from({ length: daun }, (_, i) => { const a = t * (0.1 + 0.04 * R(i, seed + 7)) * arus * gel + i * 1.9, rr = 90 + 330 * R(i, seed + 8), x = px + Math.cos(a) * rr, y = py + Math.sin(a) * rr * 0.2;
        return <ellipse key={`d${i}`} cx={x} cy={y} rx={9} ry={3.5} transform={`rotate(${(a * 57) % 360} ${x} ${y})`} fill="#2a1a10" opacity={0.85} />; })}
      {/* golakan: gundukan air naik turun, gelembung pecah, buih */}
      {gk > 0 && <g>
        {Array.from({ length: 26 }, (_, i) => { const u = R(i, seed + 60), gx = -100 + (W + 200) * R(i, seed + 61), gy = y0 + 20 + (y1 - y0) * 0.75 * u * u, per = 0.5 + 0.6 * R(i, seed + 62), f = ((t + per * R(i, seed + 63) * 4) % per) / per, rr = (14 + 60 * u) * (0.4 + f) * gk;
          return <g key={`g${i}`}><ellipse cx={gx} cy={gy - rr * 0.3 * Math.sin(f * Math.PI)} rx={rr * 1.6} ry={rr * 0.5 * Math.sin(f * Math.PI) + 2} fill="#3a3030" opacity={0.35 * gk} />
            <ellipse cx={gx} cy={gy - rr * 0.4 * Math.sin(f * Math.PI)} rx={rr * 1.6} ry={rr * 0.5 * Math.sin(f * Math.PI) + 2} fill="none" stroke="#e8dcd0" strokeWidth={2 + 2 * u} opacity={0.55 * gk * (1 - f)} />
            {f > 0.55 && [0, 1, 2, 3, 4].map((k) => { const v = (f - 0.55) / 0.45, dx = (k - 2) * rr * 0.5 * v, dy = -rr * (1.2 + R(k + i, 74)) * Math.sin(v * Math.PI); return <ellipse key={k} cx={gx + dx} cy={gy + dy} rx={2.5 + 2 * u} ry={4 + 3 * u} fill="#f0e8e0" opacity={0.7 * gk * (1 - v)} />; })}
            {f > 0.7 && <ellipse cx={gx} cy={gy} rx={rr * 2.4 * (f - 0.6)} ry={rr * 0.4 * (f - 0.6)} fill="none" stroke="#f0e8e0" strokeWidth={2} opacity={gk * (1 - f) * 2} />}</g>; })}
        {Array.from({ length: 40 }, (_, i) => { const bx = ((R(i, seed + 70) * (W + 200) + t * 30 * (R(i, 71) - 0.5)) % (W + 200)) - 100, by = y0 + 10 + (y1 - y0) * 0.7 * R(i, seed + 72); return <circle key={`bu${i}`} cx={bx} cy={by} r={3 + 6 * R(i, 73)} fill="#efe6dc" opacity={0.35 * gk} />; })}
      </g>}
    </g>
  </g>);
};
/** riak melingkar yang melebar dari (x, y) mulai detik t0; n lingkaran */
export const Riak: React.FC<{ x: number; y: number; t: number; t0?: number; n?: number; s?: number; c?: string; pipih?: number; ulang?: number }> = ({ x, y, t, t0 = 0, n = 3, s = 1, c = '#f0dcc0', pipih = 0.22, ulang }) => {
  const tt = ulang ? ((t - t0) % ulang + ulang) % ulang : t - t0;
  return (<g fill="none" stroke={c}>{Array.from({ length: n }, (_, i) => { const r = Math.max(0, tt - i * 0.35) * 150 * s; return r > 0 ? <ellipse key={i} cx={x} cy={y} rx={r} ry={r * pipih} strokeWidth={2.5 * s} opacity={0.6 * cl(1 - r / (420 * s))} /> : null; })}</g>);
};

/** tetes air jatuh berulang dari (x, y) setinggi h; tiap tetes memanjang lalu jatuh */
export const Tetes: React.FC<{ x: number; y: number; t: number; h?: number; n?: number; s?: number; seed?: number; sebar?: number; c?: string }> = ({ x, y, t, h = 200, n = 3, s = 1, seed = 0, sebar = 20, c = '#e8e0d0' }) => (<g fill={c}>
  {Array.from({ length: n }, (_, i) => { const per = 0.9 + 0.7 * R(i, seed), u = ((t + per * R(i, seed + 1) * 3) % per) / per, gx = x + (R(i, seed + 2) - 0.5) * sebar, gy = y + h * u * u;
    return <ellipse key={i} cx={gx} cy={gy} rx={2.6 * s} ry={(3 + 7 * u) * s} opacity={0.75 * (1 - u * 0.6)} />; })}
</g>);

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

/** rumpun bambu apus: batang ramping melengkung, pelepah di ruas, daun panjang menjuntai lemas bergoyang */
export const Bambu: React.FC<{ t: number; x: number; y: number; s?: number; c?: string; seed?: number; n?: number; condong?: number; angin?: number }> = ({ t, x, y, s = 1, c = HITAM, seed = 0, n = 9, condong = 1, angin = 0.5 }) => (<g transform={`translate(${x} ${y}) scale(${s})`} fill={c} stroke={c}>
  {Array.from({ length: n }, (_, i) => { const bx = (i - n / 2) * 20 + 14 * R(i, seed), h = 1000 + 520 * R(i, seed + 1), lk = condong * (160 + 320 * R(i, seed + 2)) * ((i - n / 2) / n + 0.65) + angin * 34 * anginT(t, seed + i * 0.4);
    const pt = (u: number): Pt => [bx + lk * u * u, -h * u];
    const ruas = Array.from({ length: 12 }, (_, j) => pt((j + 1) / 13));
    return <g key={i}><path d={`M ${bx} 0 Q ${bx} ${-h * 0.5} ${bx + lk} ${-h}`} strokeWidth={11 - 3 * R(i, seed + 3)} fill="none" />
      {ruas.map((p, j) => <g key={j}><path d={`M ${p[0] - 9} ${p[1]} l 18 -2`} strokeWidth={4} />{j % 3 === 1 && <path d={`M ${p[0]} ${p[1]} q ${12} ${-10} ${6} ${-30}`} strokeWidth={3} fill="none" />}</g>)}
      {/* daun panjang menjuntai dari ranting di setengah atas */}
      {Array.from({ length: 8 }, (_, j) => { const u = 0.5 + 0.5 * (j / 8), p = pt(u), sd = j % 2 ? 1 : -1, ll = 50 + 40 * R(j, i + seed), aw = 10 * sn(t * 1.2 + j + i);
        return <g key={`d${j}`}><path d={`M ${p[0]} ${p[1]} l ${sd * ll} ${-ll * 0.15 + aw}`} strokeWidth={2.5} fill="none" />
          {[0, 1, 2, 3].map((k) => { const qx = p[0] + sd * ll * (0.4 + 0.2 * k), qy = p[1] - ll * 0.15 * (0.4 + 0.2 * k) + aw; return <path key={k} d={`M ${qx} ${qy} q ${sd * 8} ${30 + aw} ${sd * 4 + aw * 0.6} ${70 + 10 * k}`} strokeWidth={6} fill="none" strokeLinecap="round" />; })}</g>; })}
    </g>; })}
</g>);
/** beringin tua: batang besar berlekuk dari akar-akar yang menyatu, cabang mendatar lebar, tajuk lebat bergumpal,
 *  tirai akar gantung panjang sampai dekat tanah, bergoyang pelan. (x, y) = pangkal batang, tinggi ±1500 pada s = 1 */
export const Beringin: React.FC<{ t: number; x: number; y: number; s?: number; c?: string; seed?: number; sisi?: 1 | -1; akar?: number; tajuk?: boolean }> = ({ t, x, y, s = 1, c = HITAM, seed = 0, sisi = 1, akar = 30, tajuk = true }) => {
  const a = anginT(t, seed);
  return (<g transform={`translate(${x} ${y}) scale(${s * sisi} ${s})`} fill={c} stroke={c}>
    {/* batang dari beberapa akar besar yang menyatu */}
    {[-1, -0.5, 0, 0.5, 1].map((k, i) => <path key={i} d={`M ${k * 220} 10 C ${k * 160} -100 ${k * 70} -300 ${k * 50} -820 L ${k * 50 + 30} -820 C ${k * 100 + 40} -300 ${k * 190 + 40} -90 ${k * 260 + 40} 10 Z`} stroke="none" />)}
    {Array.from({ length: 6 }, (_, i) => <path key={`lk${i}`} d={`M ${-120 + i * 46} -40 q ${10 * (R(i, seed) - 0.5)} -300 ${4} -720`} stroke="#000" strokeOpacity={0.35} strokeWidth={5} fill="none" />)}
    {/* cabang mendatar */}
    <path d="M 0 -780 C 240 -860 520 -900 900 -880" strokeWidth={52} fill="none" />
    <path d="M 0 -800 C -220 -900 -460 -930 -760 -900" strokeWidth={46} fill="none" />
    <path d="M 10 -820 C 60 -1000 100 -1120 120 -1260" strokeWidth={40} fill="none" />
    <path d="M 500 -890 C 580 -980 660 -1020 760 -1040" strokeWidth={22} fill="none" />
    {/* tajuk lebat bergumpal */}
    {tajuk && [[-700, -1020, 300], [-380, -1180, 330], [-60, -1320, 340], [280, -1260, 330], [620, -1100, 320], [900, -960, 260], [120, -1080, 300], [-260, -980, 280]].map(([cx, cy, r], i) =>
      <g key={i}><path d={halus(gumpalan(cx + 6 * a * (1 + i * 0.15), cy, r, r * 0.6, 20, seed + i * 3, 0.3))} stroke="none" />
        {Array.from({ length: 36 }, (_, j) => { const an = (j / 36) * Math.PI * 2 + R(j, seed + i) * 0.3, rr = r * (0.92 + 0.22 * R(j, seed + i + 1)), lx = cx + 6 * a * (1 + i * 0.15) + Math.cos(an) * rr * 1.06 + 3 * sn(t * 1.2 + j), ly = cy + Math.sin(an) * rr * 0.66;
          return <ellipse key={j} cx={lx} cy={ly} rx={14 + 10 * R(j, seed + i + 2)} ry={9 + 6 * R(j, seed + i + 3)} transform={`rotate(${(an * 57) % 180} ${lx} ${ly})`} stroke="none" />; })}</g>)}
    {/* tirai akar gantung */}
    {Array.from({ length: akar }, (_, i) => { const ax = -720 + i * (1600 / akar) + 30 * R(i, seed), ay = -880 + 40 * R(i, seed + 2), pj = 400 + 520 * R(i, seed + 1), sw = 14 * sn(t * 0.6 + i * 0.7) + 10 * a;
      return <path key={`a${i}`} d={`M ${ax} ${ay} Q ${ax + sw * 0.5} ${ay + pj * 0.5} ${ax + sw} ${ay + pj}`} strokeWidth={2 + 2.5 * R(i, seed + 3)} fill="none" />; })}
  </g>);
};
/** tepian lumpur kedung: lumpur basah landai dengan kilap, kerikil, akar menjulur, rumput dan pakis.
 *  sisi -1 tepian di kiri, 1 di kanan. kilap = warna kilap lumpur (sisi cahaya) */
export const TepianLumpur: React.FC<{ t: number; x: number; y: number; s?: number; sisi?: -1 | 1; c?: string; seed?: number; tinggi?: number; kilap?: string }> = ({ t, x, y, s = 1, sisi = -1, c = HITAM, seed = 0, tinggi = 300, kilap = '#ffc890' }) => (<g transform={`translate(${x} ${y}) scale(${s * sisi} ${s})`} fill={c} stroke={c}>
  <path d={`M -900 1400 L -900 ${-tinggi} C -760 ${-tinggi - 20} -600 ${-tinggi + 30} -460 ${-tinggi + 90} C -300 ${-tinggi + 150} -180 ${-tinggi * 0.4} -40 -50 C 20 -20 80 0 160 30 L 160 1400 Z`} stroke="none" />
  <path d={`M -460 ${-tinggi + 92} C -300 ${-tinggi + 152} -180 ${-tinggi * 0.4 + 2} -40 -48 C 20 -18 80 2 160 32`} stroke={kilap} strokeWidth={4} strokeOpacity={0.35} fill="none" />
  {Array.from({ length: 12 }, (_, i) => { const u = i / 12, ex = mix(-440, 120, u), ey = mix(-tinggi + 100, 20, u * u) + 10; return <ellipse key={`k${i}`} cx={ex + 20 * R(i, seed)} cy={ey} rx={6 + 8 * R(i, seed + 1)} ry={4 + 4 * R(i, seed + 2)} stroke="none" />; })}
  {Array.from({ length: 6 }, (_, i) => { const ax = -460 + i * 60, ay = -tinggi + 100 + i * 40; return <path key={i} d={`M ${ax} ${ay} q ${50 + 20 * R(i, seed)} ${20} ${80 + 40 * R(i, seed + 1)} ${60 + 40 * R(i, seed + 2)}`} strokeWidth={5} fill="none" />; })}
  <Pakis t={t} x={-500} y={-tinggi + 70} s={1} c={c} seed={seed + 2} />
  <Rumput t={t} x0={-900} x1={-420} y={-tinggi + 50} h={120} n={44} c={c} seed={seed + 3} angin={0.3} />
</g>);
/** tanah/tepian bawah gelap yang melengkung (lapis paling depan) */
export const TanahDepan: React.FC<{ y: number; c?: string; seed?: number; t: number; rumput?: boolean; tinggi?: number }> = ({ y, c = HITAM, seed = 0, t, rumput = true, tinggi = 60 }) => (<g fill={c}>
  <path d={halus([[-200, y + 20], ...Array.from({ length: 9 }, (_, i) => [i * 160 - 100, y - tinggi * R(i, seed)] as Pt), [W + 200, y + 20], [W + 200, H + 200], [-200, H + 200]])} />
  {rumput && <Rumput t={t} x0={-50} x1={W + 50} y={y + 10} h={140} n={60} c={c} seed={seed + 4} />}
</g>);

/** obor bambu tancap: tongkat bambu tinggi tertancap miring di tanah, wadah minyak, api berkedip dengan asap.
 *  padam 0..1: api mengecil lalu tinggal bara merah berasap tebal. (x, y) = pangkal tongkat di tanah, tinggi ±600 pada s = 1 */
export const OborTancap: React.FC<{ x: number; y: number; t: number; s?: number; seed?: number; pendar?: number; angin?: number; padam?: number; c?: string; miring?: number }> = ({ x, y, t, s = 1, seed = 0, pendar = 1, angin = 0.2, padam = 0, c = HITAM, miring = -6 }) => {
  const pd = cl(padam), k = kedip(t, seed), h = 78 * k * (1 - pd), id = uid('ob');
  const lidah = (sk: number, w: number, ph: number) => { const tip = angin * h * sk * 0.6 + h * sk * 0.15 * sn(t * 7.3 + ph + seed), Hh = h * sk; return `M ${-w} 0 C ${-w * 1.2} ${-Hh * 0.35} ${-w * 0.3 + tip * 0.3} ${-Hh * 0.7} ${tip} ${-Hh} C ${w * 0.4 + tip * 0.3} ${-Hh * 0.65} ${w * 1.2} ${-Hh * 0.3} ${w} 0 Q 0 ${Hh * 0.12} ${-w} 0 Z`; };
  const bara = 0.6 + 0.4 * sn(t * 3.1 + seed) * sn(t * 1.3);
  return (<g transform={`translate(${x} ${y}) scale(${s}) rotate(${miring})`}>
    {pendar > 0 && <g transform={`rotate(${-miring})`}><Pendar x={0} y={-640} r={560 * pendar * (1 - pd * 0.85)} t={t} seed={seed} c={pd > 0.7 ? '#ff6a3a' : '#ffa850'} /></g>}
    <defs><filter id={id} x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation={1.4} /></filter><filter id={id + 'a'} x="-300%" y="-300%" width="700%" height="700%"><feGaussianBlur stdDeviation={10} /></filter></defs>
    {/* tongkat bambu dengan ruas dan ikatan */}
    <path d="M -8 0 L -7 -600 L 7 -600 L 8 0 Z" fill={c} />
    {[-120, -260, -400, -520].map((yy) => <path key={yy} d={`M -10 ${yy} l 20 -2`} stroke={c} strokeWidth={5} />)}
    <path d="M -16 -600 L 16 -600 L 13 -640 L -13 -640 Z" fill={c} />
    <path d="M -15 -612 l 30 -4 M -15 -626 l 30 -4" stroke="#3a2a1a" strokeWidth={2} />
    <g transform="translate(0 -640)">
      <g transform={`rotate(${-miring})`}>
        {h > 1 && <g filter={`url(#${id})`}>
          <path d={lidah(1.1, 22, 0)} fill="#b8381a" opacity={0.75} />
          <path d={lidah(0.92, 17, 1.3)} fill="#f07a26" />
          <path d={lidah(0.66, 11, 2.6)} fill="#ffc050" />
          <path d={lidah(0.36, 6, 3.9)} fill="#fff2c0" />
        </g>}
        {/* bara merah di sumbu saat padam */}
        {pd > 0.3 && <g opacity={cl((pd - 0.3) / 0.4)}><ellipse cx={0} cy={-4} rx={20} ry={10} fill="#ff4a1a" opacity={0.5 * bara} filter={`url(#${id}a)`} />
          <ellipse cx={0} cy={-4} rx={13} ry={6} fill="#c8300e" opacity={0.9} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={-8 + i * 5} cy={-6 + 2 * sn(i)} r={2.5} fill="#ffb050" opacity={bara * (0.5 + 0.5 * sn(t * 5 + i * 2))} />)}</g>}
        {/* asap: tipis saat menyala, tebal saat padam */}
        {[0, 1, 2, 3].map((i) => { const u = ((t * 0.45 + i / 4) % 1); return <circle key={i} cx={(angin + 0.2) * 70 * u + 12 * sn(t + i)} cy={-h - 20 - 120 * u} r={(10 + 34 * u) * (1 + pd)} fill="#4a4448" opacity={(0.18 + 0.3 * pd) * (1 - u)} />; })}
      </g>
    </g>
  </g>);
};
