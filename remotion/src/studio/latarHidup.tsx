import React, { useId } from 'react';
import { INK, R, nyala, PAL, Pal } from './aset';
import { useAngin, hembus, condongAngin, kibar, AnginCtx } from './angin';
// Pustaka latar hidup WINGIT: aset latar BARU yang sudah bergerak sendiri (pohon, kain, air, api, kabut, awan).
// Aset lama di aset.tsx dan aset2.tsx tidak diubah. Semua aset di sini digerakkan satu angin bersama (lihat angin.tsx):
// bungkus adegan dengan <SuasanaAngin kuat={ANGIN.pelan | ANGIN.kencang ...}>, atau beri prop angin per aset.
// Aturan: (x, y) = tengah bawah, s = skala, t = detik, c = warna siluet.
const sn = Math.sin, cs = Math.cos, D = Math.PI / 180;
const uid = () => 'h' + useId().replace(/[^a-zA-Z0-9]/g, '');
type P = [number, number];
const bez3 = (p0: P, p1: P, p2: P, p3: P, u: number): P => { const v = 1 - u; return [v * v * v * p0[0] + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u * u * u * p3[0], v * v * v * p0[1] + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u * u * u * p3[1]]; };
const bez2 = (p0: P, p1: P, p2: P, u: number): P => { const v = 1 - u; return [v * v * p0[0] + 2 * v * u * p1[0] + u * u * p2[0], v * v * p0[1] + 2 * v * u * p1[1] + u * u * p2[1]]; };
const garis = (pts: P[]) => 'M ' + pts.map(([px, py]) => `${px.toFixed(1)} ${py.toFixed(1)}`).join(' L ');

// ───────────────────────── POHON ─────────────────────────
/** Nyiur melambai: batang melengkung bercincin, 11 pelepah panjang yang anak daunnya menjuntai, satu pelepah kering tergantung berayun. */
export const Nyiur: React.FC<{ x: number; y: number; s?: number; t?: number; c?: string; lengkung?: number; angin?: number }> = ({ x, y, s = 1, t = 0, c = INK, lengkung = 1, angin }) => {
  const a = useAngin(angin), k = a.kuat, ld = condongAngin(a), g = hembus(t, x, k, x * 0.013, a.arah), b = g * k * 30 + ld * 55;
  const p0: P = [0, 0], p1: P = [-40 * lengkung, -350], p2: P = [150 * lengkung + b * 0.3, -650], top: P = [110 * lengkung + b, -1000 + Math.abs(b) * 0.1];
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M -22 0 C ${p1[0] - 18} -350 ${p2[0] - 10} -650 ${top[0] - 8} ${top[1]} L ${top[0] + 8} ${top[1]} C ${p2[0] + 10} -650 ${p1[0] + 18} -350 22 0 Z`} fill={c} />
    {Array.from({ length: 16 }, (_, i) => { const u = 0.06 + i * 0.058, [px, py] = bez3(p0, p1, p2, top, u), w = 21 - u * 13; return <line key={i} x1={px - w} y1={py} x2={px + w} y2={py + 3} stroke="#3a2418" strokeWidth={1.6} opacity={0.35} />; })}
    {(() => { const ay = g * k * 22 + ld * 28 + 2 * sn(t * 1.1); return <g transform={`rotate(${ay} ${top[0]} ${top[1] + 20})`}><path d={`M ${top[0] - 6} ${top[1] + 20} C ${top[0] - 30} ${top[1] + 120} ${top[0] - 24} ${top[1] + 220} ${top[0] - 40} ${top[1] + 300}`} stroke={c} strokeWidth={6} fill="none" />{Array.from({ length: 9 }, (_, j) => { const [qx, qy] = bez3([top[0] - 6, top[1] + 20], [top[0] - 30, top[1] + 120], [top[0] - 24, top[1] + 220], [top[0] - 40, top[1] + 300], 0.15 + j * 0.09); return <path key={j} d={`M ${qx} ${qy} l -16 34 M ${qx} ${qy} l 12 36`} stroke={c} strokeWidth={3} />; })}</g>; })()}
    {Array.from({ length: 11 }, (_, i) => { const gi = hembus(t - 0.2 - i * 0.04, x + i * 22, k, i * 1.7, a.arah), ang = -172 + i * 16.4 + gi * k * 16 + ld * 20, r = ang * D, L = 340 + R(i, 11) * 90;
      const ex = top[0] + cs(r) * L + ld * 50 + gi * k * 20, ey = top[1] + sn(r) * L * 0.45 + 150 + Math.abs(gi) * k * 14, sag = 80 + kibar(t, 1, k, i) * k * 16, ctl: P = [(top[0] + ex) / 2, Math.min(top[1], ey) - sag];
      return <g key={i}><path d={`M ${top[0]} ${top[1]} Q ${ctl[0]} ${ctl[1]} ${ex} ${ey}`} stroke={c} strokeWidth={6} fill="none" />
        {Array.from({ length: 14 }, (_, j) => { const u = 0.14 + j * 0.06, [px, py] = bez2(top, ctl, [ex, ey], u), len = 62 * (1 - u * 0.5), fl = kibar(t, u, k, i * 1.3 + j * 0.4) * k * 18 * u; return <path key={j} d={`M ${px} ${py} q ${cs(r) * 10 + fl * 0.5} ${len * 0.5} ${cs(r) * 22 + fl - 10} ${len} M ${px} ${py} q ${cs(r) * 10 + fl * 0.5} ${len * 0.5} ${cs(r) * 22 + fl + 14} ${len * 0.92}`} stroke={c} strokeWidth={2.6} fill="none" />; })}</g>; })}
    {[[-18, 26], [8, 34], [26, 22], [-4, 48]].map(([dx, dy], i) => <ellipse key={i} cx={top[0] + dx} cy={top[1] + dy} rx={17} ry={20} fill={c} />)}
  </g>);
};

/** Satu batang pisang berdaun lebar sobek-sobek; daun tua kering menjuntai di batang. */
const BatangPisang: React.FC<{ ox: number; h: number; t: number; x: number; seed: number; c: string; jantung?: boolean }> = ({ ox, h, t, x, seed, c, jantung }) => {
  const a = useAngin(), k = a.kuat, ld = condongAngin(a), base: P = [ox + ld * 8, -h];
  const daun = [-152, -28, -112, -66, 14, 168];
  return (<g fill={c}>
    <path d={`M ${ox - 24} 0 C ${ox - 22} ${-h * 0.5} ${base[0] - 16} ${-h * 0.8} ${base[0] - 14} ${-h} L ${base[0] + 14} ${-h} C ${base[0] + 16} ${-h * 0.8} ${ox + 22} ${-h * 0.5} ${ox + 24} 0 Z`} />
    <g transform={`rotate(${hembus(t, x, k, seed + 9, a.arah) * k * 8 + ld * 10 + sn(t * 0.9 + seed) * 1.5} ${base[0]} ${base[1] + 40})`}><path d={`M ${base[0] + 10} ${base[1] + 40} C ${base[0] + 46} ${base[1] + 90} ${base[0] + 40} ${base[1] + 200} ${base[0] + 30} ${base[1] + 300} L ${base[0] + 14} ${base[1] + 296} C ${base[0] + 22} ${base[1] + 200} ${base[0] + 24} ${base[1] + 100} ${base[0] - 4} ${base[1] + 48} Z`} /></g>
    {daun.map((a0, i) => { const gi = hembus(t - i * 0.09, x + ox + i * 18, k, seed + i * 1.3, a.arah), ang = (a0 + gi * k * 14) * D, L = 300 - i * 8;
      const tip: P = [base[0] + cs(ang) * L + ld * 60 + gi * k * 30, base[1] + sn(ang) * L * 0.7 + 60 + kibar(t, 1, k, seed + i) * k * 22], mid: P = [(base[0] + tip[0]) / 2, Math.min(base[1], tip[1]) - 70];
      const atas: P[] = [], bawah: P[] = [];
      for (let j = 0; j <= 12; j++) { const u = j / 12, p = bez2(base, mid, tip, u), q = bez2(base, mid, tip, Math.min(1, u + 0.01)), tx = q[0] - p[0], ty = q[1] - p[1], n = Math.hypot(tx, ty) || 1, nx = -ty / n, ny = tx / n, w = 72 * Math.pow(Math.max(0, sn(Math.PI * u)), 0.8), fl = kibar(t, u, k, seed + i * 2 + j) * k * 10 * u;
        atas.push([p[0] + nx * w, p[1] + ny * w]);
        if (j % 3 === 1 && u > 0.2 && u < 0.9) { bawah.push([p[0] - nx * w * 0.2, p[1] - ny * w * 0.2]); bawah.push([p[0] - nx * (w + fl) + fl * 0.6, p[1] - ny * (w + fl) + fl]); } else bawah.push([p[0] - nx * w + fl * 0.3, p[1] - ny * w + fl * 0.5]); }
      return <path key={i} d={garis([...atas, ...bawah.reverse()]) + ' Z'} />; })}
    {jantung && (() => { const ay = sn(t * 0.8 + seed) * 2 + hembus(t, x, k, seed + 3, a.arah) * k * 6; return <g transform={`rotate(${ay} ${base[0] + 6} ${base[1] - 6})`}><path d={`M ${base[0] + 6} ${base[1] - 6} C ${base[0] + 70} ${base[1] - 30} ${base[0] + 90} ${base[1] + 30} ${base[0] + 84} ${base[1] + 90}`} stroke={c} strokeWidth={8} fill="none" /><ellipse cx={base[0] + 84} cy={base[1] + 130} rx={22} ry={42} /></g>; })()}
  </g>);
};
/** Rumpun pisang: dua batang beda tinggi, yang tinggi berjantung. */
export const RumpunPisang: React.FC<{ x: number; y: number; s?: number; t?: number; c?: string; angin?: number }> = ({ x, y, s = 1, t = 0, c = INK, angin }) => {
  const a = useAngin(angin);
  return (<g transform={`translate(${x} ${y}) scale(${s})`}><AnginTetap a={a}><BatangPisang ox={-70} h={330} t={t} x={x} seed={2} c={c} /><BatangPisang ox={50} h={470} t={t} x={x} seed={7} c={c} jantung /></AnginTetap></g>);
};
// meneruskan angin yang sudah dipilih (termasuk prop angin) ke anak
const AnginTetap: React.FC<{ a: { kuat: number; arah: 1 | -1 }; children: React.ReactNode }> = ({ a, children }) => <AnginCtx.Provider value={a}>{children}</AnginCtx.Provider>;

/** Waringin tua: tajuk kubah dari banyak gumpal kecil, batang dengan akar-tiang, tirai akar gantung yang berayun. */
export const Waringin: React.FC<{ x: number; y: number; s?: number; t?: number; c?: string; angin?: number }> = ({ x, y, s = 1, t = 0, c = INK, angin }) => {
  const a = useAngin(angin), k = a.kuat, ld = condongAngin(a);
  const gumpal = Array.from({ length: 64 }, (_, i) => { const q = R(i, 31) * Math.PI, rr = Math.sqrt(R(i, 32)), cx0 = -cs(q) * 560 * rr, cy0 = -700 - sn(q) * 300 * rr, tepi = 0.35 + 0.65 * rr, gg = hembus(t - 0.08, x + cx0 * s, k, i * 0.37, a.arah);
    return { cx: cx0 + (gg * k * 14 + ld * 16) * tepi, cy: cy0 + kibar(t, rr, k * 0.6, i) * k * 5 * tepi, r: 60 + R(i, 33) * 55 }; });
  return (<g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
    <path d="M -110 0 C -70 -140 -90 -300 -60 -470 L 70 -470 C 90 -300 70 -140 120 0 Z" />
    {[-330, -230, 250, 360].map((px, i) => <path key={i} d={`M ${px - 9} 0 C ${px - 4} -160 ${px * 0.9 - 6} -330 ${px * 0.8 - 4} -500 L ${px * 0.8 + 6} -500 C ${px * 0.9 + 6} -330 ${px + 4} -160 ${px + 9} 0 Z`} />)}
    <path d="M -200 0 C -150 -10 -120 -30 -110 -40 L 120 -40 C 130 -30 160 -10 220 0 Z" />
    <ellipse cx={0} cy={-640} rx={470} ry={200} />
    {gumpal.map((p, i) => <circle key={i} cx={p.cx} cy={p.cy} r={p.r} />)}
    {Array.from({ length: 44 }, (_, i) => { const ax = -520 + i * 24 + R(i, 34) * 14, ay = -500 - R(i, 35) * 70, L = 140 + R(i, 36) * 320, N = 7, gg = hembus(t - 0.3, x + ax * s, k, i * 0.61, a.arah);
      const pts: P[] = Array.from({ length: N + 1 }, (_, j) => { const u = j / N; return [ax + (gg * k * 36 + ld * 50) * Math.pow(u, 1.5) + sn(t * (1.1 + k * 1.6) - u * 3 + i) * (2 + k * 10) * u, ay + L * u - Math.abs(ld) * 34 * u * u]; });
      return <path key={i} d={garis(pts)} stroke={c} strokeWidth={1.6 + R(i, 37) * 2.6} fill="none" strokeLinejoin="round" strokeLinecap="round" />; })}
  </g>);
};

/** Pohon randu: batang tinggi lurus berbanir, dahan mendatar bertingkat dengan gumpal daun, buah randu tergantung berayun. */
export const PohonRandu: React.FC<{ x: number; y: number; s?: number; t?: number; c?: string; seed?: number; angin?: number }> = ({ x, y, s = 1, t = 0, c = INK, seed = 1, angin }) => {
  const a = useAngin(angin), k = a.kuat, ld = condongAngin(a), b = hembus(t, x, k, seed, a.arah) * k * 24 + ld * 36, H = 1150;
  const tingkat = [-520, -700, -870, -1020];
  return (<g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
    <path d={`M -70 0 C -30 -40 -24 -120 -20 -300 C -16 -700 ${-10 + b * 0.4} -950 ${-6 + b} ${-H} L ${6 + b} ${-H} C ${10 + b * 0.4} -950 16 -700 20 -300 C 24 -120 30 -40 80 0 Z`} />
    {tingkat.map((ty, i) => { const hf = Math.pow(-ty / H, 2), ox = b * hf, sisi = i % 2 ? 1 : -1, L = 300 - i * 50;
      return [-1, 1].map((d) => { const panjang = d === sisi ? L : L * 0.65, gi = hembus(t - 0.15 - i * 0.05, x + d * panjang * s, k, seed + i * 2 + d, a.arah), naik = kibar(t, 1, k, seed + i + d) * k * 10 + gi * k * 6, ujung: P = [ox + d * panjang + gi * k * 10 + ld * 12, ty - 30 + naik];
        return <g key={`${i}${d}`}><path d={`M ${ox} ${ty} Q ${ox + d * panjang * 0.5} ${ty - 40} ${ujung[0]} ${ujung[1]}`} stroke={c} strokeWidth={14 - i * 2} fill="none" />
          {Array.from({ length: 4 }, (_, j) => { const u = 0.35 + j * 0.2, [px, py] = bez2([ox, ty], [ox + d * panjang * 0.5, ty - 40], ujung, Math.min(1, u)); return <ellipse key={j} cx={px + kibar(t, u, k, seed + i * 3 + j) * k * 6} cy={py - 26} rx={70 - j * 6} ry={34} />; })}
          {d === sisi && [0.55, 0.8].map((u, j) => { const [px, py] = bez2([ox, ty], [ox + d * panjang * 0.5, ty - 40], ujung, u), ay = (hembus(t - 0.4, x + px * s, k, seed + j + i, a.arah) * k * 18 + ld * 22 + 3 * sn(t * 1.4 + i + j)) ; return <g key={'b' + j} transform={`rotate(${ay} ${px} ${py})`}><line x1={px} y1={py} x2={px} y2={py + 60} stroke={c} strokeWidth={2} /><ellipse cx={px} cy={py + 80} rx={9} ry={24} /></g>; })}</g>; }); })}
    <ellipse cx={b} cy={-H - 30} rx={90} ry={46} />
  </g>);
};

/** Bambu apus: batang beruas yang ujungnya melengkung menjuntai, semburan daun tipis di ujung berkibar. */
export const BambuApus: React.FC<{ x: number; y: number; s?: number; t?: number; c?: string; n?: number; angin?: number }> = ({ x, y, s = 1, t = 0, c = INK, n = 6, angin }) => {
  const a = useAngin(angin), k = a.kuat, ld = condongAngin(a);
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>{Array.from({ length: n }, (_, i) => { const sisi = i % 2 ? 1 : -1, bx = (i - n / 2) * 22, h = 1000 + R(i, 41) * 380, arc = 120 + R(i, 42) * 160, sw = hembus(t - i * 0.07, x + bx * s, k, i * 1.9, a.arah) * k * 60 + ld * 90;
    const p0: P = [bx, 0], p1: P = [bx + sisi * 20 + sw * 0.1, -h * 0.6], p2: P = [bx + sisi * arc + sw * 0.6, -h * 1.02], p3: P = [bx + sisi * arc * 1.6 + sw, -h * 0.84 + Math.abs(sw) * 0.2];
    return <g key={i}><path d={`M ${p0[0]} 0 C ${p1[0]} ${p1[1]} ${p2[0]} ${p2[1]} ${p3[0]} ${p3[1]}`} stroke={c} strokeWidth={16 - i} fill="none" strokeLinecap="round" />
      {Array.from({ length: 10 }, (_, j) => { const [px, py] = bez3(p0, p1, p2, p3, 0.08 + j * 0.085); return <ellipse key={'r' + j} cx={px} cy={py} rx={(16 - i) * 0.75} ry={3} fill={c} />; })}
      {Array.from({ length: 12 }, (_, j) => { const u = 0.45 + j * 0.046, [px, py] = bez3(p0, p1, p2, p3, u); return <g key={j}>{[0, 1, 2, 3].map((q) => { const ang = (sisi * (20 + q * 28) + 90 + kibar(t, u, k, i + j * 0.5 + q) * (4 + k * 20) - ld * 25) * D, L = 70 - q * 8; return <path key={q} d={`M ${px} ${py} q ${cs(ang) * L * 0.5} ${sn(ang) * L * 0.4 - 6} ${cs(ang) * L} ${sn(ang) * L} q ${-cs(ang) * L * 0.45} ${-sn(ang) * L * 0.5 + 4} ${-cs(ang) * L} ${-sn(ang) * L + 3} Z`} fill={c} />; })}</g>; })}</g>; })}</g>);
};

/** Ilalang: pita rumput tinggi dengan malai berbulu yang menangkap cahaya; gelombang angin menyapu dari satu sisi. */
export const Ilalang: React.FC<{ y: number; c?: string; W?: number; H?: number; t?: number; tinggi?: number; malai?: string; angin?: number }> = ({ y, c = '#0a0503', W = 1080, H = 1920, t = 0, tinggi = 1, malai = '#e8d6b0', angin }) => {
  const a = useAngin(angin), k = a.kuat, ld = condongAngin(a);
  return (<g><rect y={y} width={W} height={H - y} fill={c} />{Array.from({ length: 170 }, (_, i) => { const bx = i * (W / 170) + R(i, 51) * 8, h = (40 + R(i, 52) * 110) * tinggi, w = (hembus(t, bx, k, 0.5, a.arah) * (3 + k * 14) + ld * 16 + sn(t * (2.2 + k * 5) + i * 1.3) * (0.8 + k * 2.5)) * (h / 80), tip: P = [bx + w * 1.6, y - h + Math.abs(w) * 0.35];
    return <g key={i}><path d={`M ${bx - 2.5} ${y + 2} Q ${bx + w * 0.6} ${y - h * 0.55} ${tip[0]} ${tip[1]} Q ${bx + w * 0.6 + 1} ${y - h * 0.55} ${bx + 2.5} ${y + 2} Z`} fill={c} />
      {R(i, 53) < 0.22 && <ellipse cx={tip[0] + w * 0.15} cy={tip[1] - 14} rx={4} ry={16} transform={`rotate(${w * 1.2} ${tip[0]} ${tip[1]})`} fill={malai} opacity={0.45} />}</g>; })}</g>);
};

// ───────────────────────── UDARA ─────────────────────────
/** Kabut hanyut: helai-helai kabut tipis memanjang di dua kedalaman, hanyut searah angin dan bergelombang pelan. */
export const KabutHanyut: React.FC<{ y: number; c?: string; op?: number; t?: number; W?: number; tebal?: number; angin?: number }> = ({ y, c = '#d9894a', op = 0.3, t = 0, W = 1080, tebal = 120, angin }) => {
  const id = uid(), a = useAngin(angin), v = 5 + a.kuat * 46;
  return (<g><defs><filter id={id} filterUnits="userSpaceOnUse" x={-W * 0.5} y={y - tebal * 4} width={W * 2} height={tebal * 8}><feGaussianBlur stdDeviation={tebal / 4} /></filter></defs>
    <g filter={`url(#${id})`} opacity={op}>{Array.from({ length: 9 }, (_, i) => { const lap = i % 2, span = W + 900, cx = ((i * 260 + a.arah * t * v * (0.6 + lap * 0.7)) % span + span) % span - 450, cy = y + (lap ? 30 : -30) + 16 * sn(t * 0.25 + i * 1.4), L = 380 + R(i, 61) * 260, tb = tebal * (0.35 + 0.25 * R(i, 62)) * (1 + 0.2 * sn(t * 0.3 + i));
      return <path key={i} d={`M ${cx - L / 2} ${cy} C ${cx - L / 4} ${cy - tb + 10 * sn(t * 0.4 + i)} ${cx + L / 4} ${cy - tb * 0.8} ${cx + L / 2} ${cy} C ${cx + L / 4} ${cy + tb * 0.6} ${cx - L / 4} ${cy + tb * 0.7 + 8 * sn(t * 0.35 + i)} ${cx - L / 2} ${cy} Z`} fill={c} opacity={lap ? 0.7 : 1} />; })}</g></g>);
};

/** Awan berarak: gumpal awan gelap bertepi cahaya (dari arah bulan/senja), hanyut searah angin. Taruh setelah langit. */
export const Awan: React.FC<{ W?: number; H?: number; t?: number; pal?: Pal; n?: number; cahayaX?: number; op?: number; angin?: number }> = ({ W = 1080, H = 1100, t = 0, pal = PAL.biru, n = 5, cahayaX = 700, op = 0.8, angin }) => {
  const id = uid(), a = useAngin(angin), v = 4 + a.kuat * 34;
  return (<g><defs><filter id={id} filterUnits="userSpaceOnUse" x={-W * 0.3} y={0} width={W * 1.6} height={H}><feGaussianBlur stdDeviation={16} /></filter></defs>
    <g filter={`url(#${id})`} opacity={op}>{Array.from({ length: n }, (_, i) => { const lw = 360 + R(i, 71) * 300, span = W + lw * 2, cx = ((i * 470 + R(i, 72) * 200 + a.arah * t * v) % span + span) % span - lw, cy = H * (0.1 + 0.32 * R(i, 73)) + 5 * sn(t * 0.2 + i), arahC = Math.sign(cahayaX - cx) || 1;
      return <g key={i}>{Array.from({ length: 6 }, (_, j) => <ellipse key={j} cx={cx + (j - 2.5) * lw / 7} cy={cy - sn((j / 5) * Math.PI) * 24} rx={lw / 6} ry={30 + sn((j / 5) * Math.PI) * 26} fill={pal.langit[0]} opacity={0.85} />)}
        <ellipse cx={cx + arahC * lw * 0.18} cy={cy - 30} rx={lw * 0.28} ry={14} fill={pal.kabut} opacity={0.35} /></g>; })}</g></g>);
};

// ───────────────────────── AIR ─────────────────────────
/** Naik-turun permukaan air di titik x (piksel); Samudra dan Jukung memakai ombak yang sama. */
export const gelombang = (t: number, x: number, kuat: number) => (6 + kuat * 16) * sn(t * (0.75 + kuat * 0.55) - x * 0.0055) + (3 + kuat * 7) * sn(t * (1.4 + kuat * 0.8) - x * 0.012 + 2.1);
/** Samudra malam: tujuh pita ombak berlapis (yang dekat lebih tinggi dan gelap), puncak ombak berkilau, kilau bulan pecah di permukaan. */
export const Samudra: React.FC<{ y: number; W?: number; H?: number; t?: number; pal?: Pal; bulanX?: number | null; angin?: number }> = ({ y, W = 1080, H = 1920, t = 0, pal = PAL.biru, bulanX = null, angin }) => {
  const a = useAngin(angin), k = a.kuat, pita = 7;
  return (<g><rect y={y} width={W} height={H - y} fill={pal.siluet[1]} />
    {Array.from({ length: pita }, (_, i) => { const dk = (i + 1) / pita, yy = y + Math.pow(dk, 1.8) * 520, amp = dk * 0.9, n = 28, pts: P[] = Array.from({ length: n + 1 }, (_, j) => { const xx = -40 + j * ((W + 80) / n); return [xx, yy + gelombang(t + i * 0.7, xx * (1 + i * 0.2) - a.arah * t * 20 * i, k) * amp + (4 + k * 6) * dk * sn(xx * 0.03 - a.arah * t * (1 + k) + i)]; });
      return <g key={i}><path d={garis(pts) + ` L ${W + 40} ${H} L -40 ${H} Z`} fill={pal.siluet[Math.min(3, 1 + Math.floor(dk * 2.99))]} opacity={0.55 + 0.45 * dk} />
        <path d={garis(pts)} stroke={pal.kabut} strokeWidth={1 + dk * 1.6} fill="none" opacity={0.18 + 0.12 * dk} strokeDasharray={`${40 + dk * 90} ${30 + dk * 60}`} strokeDashoffset={-a.arah * t * (20 + k * 60)} />
        {bulanX !== null && Array.from({ length: 4 }, (_, j) => { const gx = bulanX + (R(i, j + 80) - 0.5) * (80 + dk * 260) + 10 * sn(t * 1.7 + i + j), gy = yy + gelombang(t + i * 0.7, gx * (1 + i * 0.2) - a.arah * t * 20 * i, k) * amp; return <rect key={j} x={gx - 14 - dk * 20} y={gy - 1} width={28 + dk * 40} height={2.4} fill="#f6ecd4" opacity={(0.6 - dk * 0.3) * (0.6 + 0.4 * sn(t * 3 + i * 2 + j))} />; })}</g>; })}
    {k > 0.45 && Array.from({ length: 12 }, (_, i) => { const q = (t * 0.55 + R(i, 90)) % 1, xx = R(i, 91) * W, yy = y + 120 + R(i, 92) * 400; return <path key={'b' + i} d={`M ${xx - 30 * q} ${yy + gelombang(t, xx, k) * 0.7} q ${30 * q} ${-7 * q} ${60 * q} 0`} stroke="#eef4f8" strokeWidth={2} fill="none" opacity={(k - 0.4) * 0.7 * sn(Math.PI * q)} />; })}
  </g>);
};
/** Jukung berlayar: perahu kecil yang naik-turun dan miring mengikuti ombak, layar segitiga menggembung tertiup angin dan tepinya bergetar. */
export const Jukung: React.FC<{ x: number; y: number; s?: number; t?: number; c?: string; layar?: string; dir?: 1 | -1; angin?: number }> = ({ x, y, s = 1, t = 0, c = INK, layar = '#cfc2a2', dir = 1, angin }) => {
  const a = useAngin(angin), k = a.kuat, dy = gelombang(t, x, k), mr = Math.atan2(gelombang(t, x + 260 * s, k) - gelombang(t, x - 260 * s, k), 520 * s) / D, gembung = (30 + k * 70) * a.arah * dir + hembus(t, x, k, 4, a.arah) * k * 30, tep = kibar(t, 1, k, 3) * (2 + k * 10);
  return (<g transform={`translate(${x} ${y + dy}) rotate(${mr}) scale(${dir * s} ${s})`}>
    <path d={`M 10 -90 L 10 -560 C ${10 + gembung * 0.6} -420 ${40 + gembung} -260 ${250 + gembung * 0.4 + tep} -110 C 170 -100 90 -92 10 -90 Z`} fill={layar} opacity={0.88} />
    <path d={`M 10 -540 C ${10 + gembung * 0.5} -400 ${30 + gembung * 0.8} -260 ${200 + gembung * 0.4} -120`} stroke="#8a7a5a" strokeWidth={2} fill="none" opacity={0.5} />
    <g fill={c}><path d="M -300 -70 C -240 -6 240 -6 320 -76 L 330 -100 C 240 -60 -240 -60 -320 -96 Z" /><path d="M -320 -96 L -350 -132 L -306 -98 Z" /><rect x={2} y={-600} width={14} height={520} /><path d="M 9 -600 L -200 -100" stroke={c} strokeWidth={2.4} />
      <path d="M -200 -64 L -230 -130 L -130 -130 M 200 -64 L 230 -130 L 130 -130" stroke={c} strokeWidth={8} fill="none" /><rect x={-360} y={-138} width={720} height={8} /></g>
  </g>);
};
/** Genangan air: permukaan gelap memantulkan cahaya, riak dari tetesan menyebar. */
export const Genangan: React.FC<{ x: number; y: number; w?: number; t?: number; c?: string; kilau?: string; tetes?: number }> = ({ x, y, w = 420, t = 0, c = '#0c1418', kilau = '#cfe2ee', tetes = 3 }) => (<g transform={`translate(${x} ${y})`}>
  <path d={`M ${-w / 2} 0 C ${-w / 2 + 10} ${-w * 0.09} ${w / 2 - 30} ${-w * 0.1} ${w / 2} -4 C ${w / 2 + 6} ${w * 0.08} ${-w / 2 + 20} ${w * 0.1} ${-w / 2} 0 Z`} fill={c} opacity={0.85} />
  {[0, 1, 2].map((i) => <rect key={'k' + i} x={-w * 0.25 + i * w * 0.12 + 6 * sn(t * 1.3 + i)} y={-6 + i * 8} width={w * 0.18} height={2} fill={kilau} opacity={0.25 + 0.1 * sn(t * 2 + i)} />)}
  {Array.from({ length: tetes }, (_, i) => { const q = (t * 0.5 + i / tetes) % 1, cx = (R(i, Math.floor(t * 0.5 + i / tetes)) - 0.5) * w * 0.6; return <ellipse key={i} cx={cx} cy={2} rx={6 + 70 * q} ry={2 + 14 * q} fill="none" stroke={kilau} strokeWidth={1.5} opacity={0.5 * (1 - q) * Math.min(1, q * 6)} />; })}
</g>);
/** Sumur senggot: bibir sumur bata, tiang bercabang, galah pengungkit dengan batu pemberat; galah mengangguk pelan dan timba di talinya berayun. */
export const SumurSenggot: React.FC<{ x: number; y: number; s?: number; t?: number; c?: string; angin?: number }> = ({ x, y, s = 1, t = 0, c = INK, angin }) => {
  const a = useAngin(angin), k = a.kuat, ld = condongAngin(a), ug = 1.5 * sn(t * 0.6) + hembus(t, x, k, 5, a.arah) * k * 3, pv: P = [-260, -560], L1 = 560, L2 = 260, ra = (-14 + ug) * D;
  const ujung: P = [pv[0] + cs(ra) * L1, pv[1] + sn(ra) * L1], pangkal: P = [pv[0] - cs(ra) * L2, pv[1] - sn(ra) * L2], tl = 300, ay = 2.4 * sn(t * 1.4) + hembus(t - 0.2, x, k, 7, a.arah) * k * 7 + ld * 6, q = (t * 0.4) % 1;
  return (<g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
    <path d="M 40 0 L 40 -150 L 380 -150 L 380 0 Z" /><ellipse cx={210} cy={-150} rx={170} ry={22} />{Array.from({ length: 5 }, (_, i) => <line key={i} x1={40} y1={-30 - i * 26} x2={380} y2={-30 - i * 26} stroke="#3a2418" strokeWidth={1.4} opacity={0.3} />)}
    <ellipse cx={210} cy={-150} rx={150 * (0.3 + 0.7 * q)} ry={16 * (0.3 + 0.7 * q)} fill="none" stroke="#9fbcd0" strokeWidth={1.5} opacity={0.22 * (1 - q)} />
    <path d={`M -275 0 L -270 ${pv[1] + 30} L -300 ${pv[1] - 20} L -290 ${pv[1] - 22} L -260 ${pv[1] + 10} L -230 ${pv[1] - 22} L -220 ${pv[1] - 20} L -250 ${pv[1] + 30} L -245 0 Z`} />
    <line x1={pangkal[0]} y1={pangkal[1]} x2={ujung[0]} y2={ujung[1]} stroke={c} strokeWidth={12} strokeLinecap="round" /><ellipse cx={pangkal[0]} cy={pangkal[1] + 20} rx={44} ry={36} />
    <g transform={`rotate(${ay} ${ujung[0]} ${ujung[1]})`}><line x1={ujung[0]} y1={ujung[1]} x2={ujung[0]} y2={ujung[1] + tl} stroke={c} strokeWidth={3} /><path d={`M ${ujung[0] - 34} ${ujung[1] + tl} L ${ujung[0] + 34} ${ujung[1] + tl} L ${ujung[0] + 26} ${ujung[1] + tl + 58} L ${ujung[0] - 26} ${ujung[1] + tl + 58} Z`} /></g>
  </g>);
};

// ───────────────────────── KAIN ─────────────────────────
/** Bentuk kain tergantung: atas lurus di tali, sisi melengkung, kelim bawah bergelombang. sw = geser ujung bawah, ang = terangkat. */
const kainGantung = (cx: number, cy: number, w: number, h: number, sw: number, t: number, k: number, seed: number) => {
  const lift = Math.abs(sw) * 0.35, hy = cy + h - lift, f = (u: number) => kibar(t, u, k, seed + u * 3) * k * 16;
  return `M ${cx - w / 2} ${cy} L ${cx + w / 2} ${cy} C ${cx + w / 2 + 3 + sw * 0.25} ${cy + h * 0.35} ${cx + w / 2 + sw * 0.7} ${hy - h * 0.25} ${cx + w / 2 - 4 + sw + f(1) * 0.5} ${hy + f(1)} Q ${cx + sw * 0.95} ${hy + 10 + f(0.6)} ${cx - w / 2 + 4 + sw + f(0.8) * 0.5} ${hy + f(0.8)} C ${cx - w / 2 + sw * 0.7} ${hy - h * 0.25} ${cx - w / 2 - 3 + sw * 0.25} ${cy + h * 0.35} ${cx - w / 2} ${cy} Z`;
};
/** Jemuran kampung: dua tiang bambu condong, tali melendut berayun, sarung kotak-kotak, kaos dan handuk dijepit; tiap kain tertiup dengan jeda sendiri. */
export const JemuranKain: React.FC<{ x: number; y: number; w?: number; t?: number; c?: string; angin?: number; warna?: [string, string, string] }> = ({ x, y, w = 640, t = 0, c = INK, angin, warna = ['#7a4a2e', '#d6ccb8', '#a8b0a0'] }) => {
  const a = useAngin(angin), k = a.kuat, ld = condongAngin(a), rs = hembus(t - 0.1, x, k, 3, a.arah) * k * 16, ty = -470, tali = (px: number) => ty + ((50 + rs) / 2) * (1 - Math.pow(px / (w / 2), 2));
  const isi: { cx: number; lw: number; h: number; jenis: 'sarung' | 'kaos' | 'handuk' }[] = [{ cx: -w * 0.26, lw: 150, h: 260, jenis: 'sarung' }, { cx: w * 0.02, lw: 120, h: 150, jenis: 'kaos' }, { cx: w * 0.26, lw: 110, h: 200, jenis: 'handuk' }];
  return (<g transform={`translate(${x} ${y})`}>
    <path d={`M ${-w / 2 - 30} 0 L ${-w / 2 + 6} ${ty - 20} L ${-w / 2 + 18} ${ty - 18} L ${-w / 2 - 16} 0 Z M ${w / 2 + 30} 0 L ${w / 2 - 6} ${ty - 20} L ${w / 2 - 18} ${ty - 18} L ${w / 2 + 16} 0 Z`} fill={c} />
    <path d={`M ${-w / 2 + 10} ${ty} Q ${ld * 24} ${ty + 50 + rs} ${w / 2 - 10} ${ty}`} stroke={c} strokeWidth={3} fill="none" />
    {isi.map((it, i) => { const cy = tali(it.cx), gi = hembus(t - i * 0.15, x + it.cx, k, i * 2.3, a.arah), sw = gi * k * 60 + ld * 85;
      return <g key={i}><path d={kainGantung(it.cx, cy, it.lw, it.h, sw * (it.h / 200), t, k, i * 1.7)} fill={warna[i]} opacity={0.92} />
        {it.jenis === 'sarung' && [0.3, 0.55, 0.8].map((u, j) => <path key={j} d={`M ${it.cx - it.lw / 2 + sw * u * 0.9 * (it.h / 200)} ${cy + it.h * u - Math.abs(sw) * 0.3 * u} L ${it.cx + it.lw / 2 + sw * u * 0.9 * (it.h / 200)} ${cy + it.h * u - Math.abs(sw) * 0.3 * u}`} stroke="#2a160c" strokeWidth={6} opacity={0.45} />)}
        {it.jenis === 'kaos' && [-1, 1].map((d) => <path key={d} d={`M ${it.cx + d * it.lw / 2} ${cy + 4} L ${it.cx + d * (it.lw / 2 + 44) + sw * 0.25} ${cy + 30 + Math.abs(sw) * 0.1 * d} L ${it.cx + d * (it.lw / 2 + 26) + sw * 0.3} ${cy + 60} L ${it.cx + d * it.lw / 2 + sw * 0.15} ${cy + 46} Z`} fill={warna[i]} opacity={0.92} />)}
        {[-1, 1].map((d) => <rect key={'j' + d} x={it.cx + d * it.lw * 0.38 - 3} y={cy - 10} width={6} height={18} fill={c} />)}
        <path d={`M ${it.cx} ${cy + 8} Q ${it.cx + sw * 0.4} ${cy + it.h * 0.5} ${it.cx + sw * 0.85} ${cy + it.h - Math.abs(sw) * 0.4}`} stroke="#000" strokeWidth={5} fill="none" opacity={0.13} /></g>; })}
  </g>);
};
/** Jendela berpalang dengan satu tirai panjang yang disibak angin malam ke dalam ruang; ujung bawahnya terangkat dan bergelombang. */
export const TiraiJendela: React.FC<{ x: number; y: number; w?: number; h?: number; t?: number; luar?: string; tirai?: string; c?: string; angin?: number }> = ({ x, y, w = 300, h = 420, t = 0, luar = '#2c4660', tirai = '#e2d8c4', c = INK, angin }) => {
  const id = uid(), a = useAngin(angin), k = a.kuat * 0.8, sw = (hembus(t, x, k, 8, a.arah) * k * 60 + 24 * k) * a.arah, fl = (u: number) => kibar(t, u, k, 5) * k * 18;
  const tl = `M ${-w / 2 + 6} ${-h} L ${-w / 2 + 90} ${-h} C ${-w / 2 + 96 + sw * 0.2} ${-h * 0.6} ${-w / 2 + 110 + sw * 0.7} ${-h * 0.25} ${-w / 2 + 120 + sw + fl(1)} ${30 - Math.abs(sw) * 0.4 + fl(1) * 0.5} Q ${-w / 2 + 60 + sw * 0.9} ${40 - Math.abs(sw) * 0.3 + fl(0.6)} ${-w / 2 + 6 + sw * 0.6 + fl(0.8)} ${26 - Math.abs(sw) * 0.35} C ${-w / 2 + sw * 0.4} ${-h * 0.3} ${-w / 2 + 4} ${-h * 0.6} ${-w / 2 + 6} ${-h} Z`;
  return (<g transform={`translate(${x} ${y})`}><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={luar} /><stop offset="1" stopColor="#0a1420" /></linearGradient></defs>
    <path d={`M ${-w / 2} 0 L ${-w / 2} ${-h + w / 2} A ${w / 2} ${w / 2} 0 0 1 ${w / 2} ${-h + w / 2} L ${w / 2} 0 Z`} fill={`url(#${id})`} />
    {[-w / 4, 0, w / 4].map((px) => <rect key={px} x={px - 5} y={-h} width={10} height={h} fill={c} />)}
    <path d={`M ${-w / 2} 0 L ${-w / 2} ${-h + w / 2} A ${w / 2} ${w / 2} 0 0 1 ${w / 2} ${-h + w / 2} L ${w / 2} 0`} stroke={c} strokeWidth={26} fill="none" /><rect x={-w / 2 - 30} y={-6} width={w + 60} height={22} fill={c} />
    <rect x={-w / 2 - 20} y={-h - 14} width={w + 40} height={10} fill={c} /><path d={tl} fill={tirai} opacity={0.82} /><path d={`M ${-w / 2 + 48} ${-h + 10} Q ${-w / 2 + 50 + sw * 0.4} ${-h * 0.4} ${-w / 2 + 60 + sw * 0.85} ${20 - Math.abs(sw) * 0.35}`} stroke="#8c8270" strokeWidth={4} fill="none" opacity={0.4} />
  </g>);
};
/** Kelir wayang: layar kain tinggi yang menyala dari blencong (lampu minyak burung) tergantung di depannya, gedebog pisang di kaki.
 *  Kain menggembung pelan, blencong berayun dan apinya berkedip sehingga terang layar ikut bergetar. Isi = bayangan di layar. */
export const KelirWayang: React.FC<{ x: number; y: number; w?: number; h?: number; t?: number; warna?: string; c?: string; angin?: number; children?: React.ReactNode }> = ({ x, y, w = 820, h = 560, t = 0, warna = '#f4c070', c = INK, angin, children }) => {
  const id = uid(), a = useAngin(angin), k = a.kuat, ld = condongAngin(a), f = nyala(t, 9), b = hembus(t, x, k, 6, a.arah) * k * 10 + ld * 8, T = -h - 140, B = -140, by = 2.2 * sn(t * 0.9) + hembus(t, x, k, 2, a.arah) * k * 4, api = 4 * sn(t * 6.3) + 2 * sn(t * 13.7), ah = 30 * (0.9 + 0.12 * sn(t * 9.1) + 0.06 * sn(t * 21));
  const kain = `M ${-w / 2} ${T} L ${w / 2} ${T} Q ${w / 2 + b * 0.5} ${T + h / 2} ${w / 2} ${B} Q ${b} ${B + b * 0.6 + kibar(t, 0.5, k, 2) * k * 5} ${-w / 2} ${B} Q ${-w / 2 + b * 0.5} ${T + h / 2} ${-w / 2} ${T} Z`;
  return (<g transform={`translate(${x} ${y})`}>
    <defs><clipPath id={id + 'c'}><path d={kain} /></clipPath><radialGradient id={id + 'g'} cx={`${50 + b * 0.6 + by * 0.3}%`} cy="42%" r="70%"><stop offset="0" stopColor="#fff4d4" /><stop offset="0.45" stopColor={warna} /><stop offset="1" stopColor="#8a3c14" /></radialGradient><filter id={id + 'b'} x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation={2} /></filter></defs>
    <path d={kain} fill={`url(#${id}g)`} opacity={0.84 + 0.16 * f} />
    <g clipPath={`url(#${id}c)`}><g transform={`translate(${b * 0.4} 0)`}>{children}</g></g>
    <rect x={-w / 2 - 26} y={T - 34} width={w + 52} height={30} fill={c} /><path d={`M ${-w / 2 - 26} ${T - 34} q -30 -10 -36 -40 M ${w / 2 + 26} ${T - 34} q 30 -10 36 -40`} stroke={c} strokeWidth={14} fill="none" />
    <rect x={-w / 2 - 30} y={T - 40} width={22} height={-T + 40} fill={c} /><rect x={w / 2 + 8} y={T - 40} width={22} height={-T + 40} fill={c} />
    <path d={`M ${-w / 2 - 60} ${B} C ${-w / 2 - 60} ${B + 70} ${w / 2 + 60} ${B + 70} ${w / 2 + 60} ${B} L ${w / 2 + 60} ${B + 70} L ${-w / 2 - 60} ${B + 70} Z`} fill={c} /><rect x={-w / 2 - 60} y={B + 60} width={w + 120} height={80} fill={c} />
    <g transform={`rotate(${by} 0 ${T - 34})`}><line x1={0} y1={T - 34} x2={0} y2={T + 120} stroke={c} strokeWidth={3} />
      <g transform={`translate(0 ${T + 150})`}><path d="M -70 0 C -60 -30 -10 -34 20 -20 L 60 -40 L 56 -14 C 70 -4 60 16 40 14 L -50 14 C -66 14 -74 8 -70 0 Z" fill={c} />
        <g transform="translate(-60 -6)" filter={`url(#${id}b)`}><path d={`M 0 0 C -9 -6 ${-8 + api * 0.3} ${-ah * 0.5} ${api} ${-ah} C ${8 + api * 0.4} ${-ah * 0.5} 9 -6 0 0 Z`} fill="#ffb040" /><path d={`M 0 0 C -5 -4 ${-4 + api * 0.2} ${-ah * 0.3} ${api * 0.6} ${-ah * 0.62} C ${5 + api * 0.2} ${-ah * 0.3} 5 -4 0 0 Z`} fill="#fff2c0" /></g></g></g>
  </g>);
};

// ───────────────────────── KAMPUNG ─────────────────────────
/** Kabel listrik melintang bingkai: dari (x0, y0) ke (x1, y1), melendut dan berayun pelan bergantian. */
export const KabelMelintang: React.FC<{ x0: number; y0: number; x1: number; y1: number; n?: number; lendut?: number; t?: number; c?: string; angin?: number }> = ({ x0, y0, x1, y1, n = 3, lendut = 120, t = 0, c = INK, angin }) => {
  const a = useAngin(angin), k = a.kuat, ld = condongAngin(a);
  return (<g stroke={c} fill="none">{Array.from({ length: n }, (_, i) => { const cw = hembus(t - i * 0.2, (x0 + x1) / 2, k, i * 2.1, a.arah) * k * 20 + ld * 12 + 1.5 * sn(t * 0.8 + i); return <path key={i} d={`M ${x0} ${y0 + i * 26} Q ${(x0 + x1) / 2 + cw} ${(y0 + y1) / 2 + i * 26 + lendut + i * 14 + Math.abs(cw) * 0.5} ${x1} ${y1 + i * 26}`} strokeWidth={2.4} />; })}</g>);
};
/** Kentongan bercungkup: tiang kayu beratap kecil, kentongan bambu tergantung tali dan berayun tertiup angin. */
export const KentonganCungkup: React.FC<{ x: number; y: number; s?: number; t?: number; c?: string; angin?: number }> = ({ x, y, s = 1, t = 0, c = INK, angin }) => {
  const a = useAngin(angin), k = a.kuat, ay = (1 + k * 4) * sn(t * 1.3) + hembus(t, x, k, 4, a.arah) * k * 7 + condongAngin(a) * 10, pk = (1 + k * 3) * sn(t * 2.1 + 1);
  return (<g transform={`translate(${x} ${y}) scale(${s})`} fill={c}><rect x={-14} y={-640} width={28} height={640} /><path d="M -150 -620 L 0 -720 L 150 -620 L 130 -604 L 0 -690 L -130 -604 Z" /><rect x={-100} y={-610} width={200} height={14} />
    <g transform={`rotate(${ay} 60 -596)`}><line x1={60} y1={-596} x2={60} y2={-540} stroke={c} strokeWidth={3} /><rect x={36} y={-540} width={48} height={190} rx={20} /><rect x={56} y={-500} width={8} height={100} fill="#3a2414" /><g transform={`rotate(${pk} 60 -350)`}><line x1={60} y1={-350} x2={60} y2={-300} stroke={c} strokeWidth={2} /><rect x={54} y={-300} width={12} height={60} rx={4} /></g></g></g>);
};

// ───────────────────────── API DAN CAHAYA ─────────────────────────
/** Lidah api berlapis: n lidah dengan tinggi dan liuk sendiri, condong searah angin (tiup). Hasil: daftar path. */
const lidahApi = (t: number, n: number, lebar: number, tinggi: number, tiup: number, seed: number) => Array.from({ length: n }, (_, i) => { const ox = n > 1 ? (-1 + (2 * i) / (n - 1)) * lebar : 0, h = tinggi * (0.8 + 0.25 * R(i, seed)) * (0.78 + 0.16 * sn(t * (6.1 + i * 1.6) + i + seed) + 0.09 * sn(t * (13.3 + i * 2) + i * 3)), tip = tiup * (h / tinggi) + tinggi * 0.08 * sn(t * (4.2 + i) + i * 2 + seed), bw = lebar * 0.75 + 8;
  return `M ${ox - bw} 0 C ${ox - bw} ${-h * 0.35} ${ox + tip * 0.3 - bw * 0.55} ${-h * 0.72} ${ox + tip} ${-h} C ${ox + tip * 0.3 + bw * 0.55} ${-h * 0.72} ${ox + bw} ${-h * 0.35} ${ox + bw} 0 Z`; });
/** Api unggun: kayu bersilang dalam lingkar batu, lidah api besar menari dan condong searah angin, bara naik, asap hanyut, cahaya berdenyut. */
export const ApiUnggun: React.FC<{ x: number; y: number; s?: number; t?: number; c?: string; angin?: number; cahaya?: boolean }> = ({ x, y, s = 1, t = 0, c = INK, angin, cahaya = true }) => {
  const id = uid(), a = useAngin(angin), k = a.kuat, f = nyala(t, x * 0.07 + 5), tiup = hembus(t, x, k, 8, a.arah) * k * 40 + a.arah * k * k * 70;
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><radialGradient id={id + 'g'}><stop offset="0" stopColor="#ffd890" stopOpacity="0.7" /><stop offset="0.35" stopColor="#ff9a40" stopOpacity="0.22" /><stop offset="1" stopColor="#ff7a20" stopOpacity="0" /></radialGradient><filter id={id + 'b'} x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation={2.6} /></filter><filter id={id + 'u'} filterUnits="userSpaceOnUse" x={-900} y={-1300} width={1800} height={1400}><feGaussianBlur stdDeviation={16} /></filter></defs>
    {cahaya && <circle cx={tiup * 0.3} cy={-120} r={520 * f} fill={`url(#${id}g)`} style={{ mixBlendMode: 'screen' }} />}
    <ellipse cx={0} cy={4} rx={260 * f} ry={30} fill="#ff9a40" opacity={0.16 * f} />
    <g filter={`url(#${id}u)`}>{Array.from({ length: 6 }, (_, i) => { const p = (t * 0.22 + i / 6) % 1; return <circle key={i} cx={tiup * (1 + p * 4) + a.arah * p * k * 300 + 30 * sn(t * 0.7 + i * 2) * p} cy={-260 - p * 640} r={40 + p * 110} fill="#3a2e26" opacity={0.32 * sn(Math.PI * p)} />; })}</g>
    <g filter={`url(#${id}b)`}>{lidahApi(t, 5, 60, 230, tiup, 1).map((d, i) => <path key={'a' + i} d={d} fill="#ff6418" opacity={0.85 * f} />)}{lidahApi(t + 0.3, 4, 42, 160, tiup * 0.8, 2).map((d, i) => <path key={'b' + i} d={d} fill="#ffa838" opacity={0.92 * f} />)}{lidahApi(t + 0.6, 3, 26, 90, tiup * 0.6, 3).map((d, i) => <path key={'c' + i} d={d} fill="#fff0b8" />)}</g>
    {[[-120, 20, 18], [110, 16, -16], [-60, 30, 8], [50, 30, -6]].map(([bx, by, r], i) => <rect key={i} x={bx - 90} y={by - 34} width={180} height={26} rx={12} fill={c} transform={`rotate(${r} ${bx} ${by})`} />)}
    {Array.from({ length: 9 }, (_, i) => <ellipse key={'s' + i} cx={-200 + i * 50} cy={14 + (i % 2) * 6} rx={30} ry={20} fill={c} />)}
    {Array.from({ length: 10 }, (_, i) => { const p = (t * (0.5 + R(i, 3) * 0.5) + R(i, 4)) % 1; return <circle key={'e' + i} cx={tiup * (0.6 + p * 3) + a.arah * p * k * 200 + sn(t * 3 + i * 1.7) * 20 * p} cy={-120 - p * 420} r={3 * (1 - p) + 0.8} fill="#ffcf70" opacity={(1 - p) * f} />; })}
  </g>);
};
/** Obor bambu: api meliuk dan condong searah angin, bara naik terbawa angin, cahaya berkedip. */
export const Obor: React.FC<{ x: number; y: number; s?: number; t?: number; c?: string; angin?: number; cahaya?: boolean }> = ({ x, y, s = 1, t = 0, c = INK, angin, cahaya = true }) => {
  const id = uid(), a = useAngin(angin), k = a.kuat, f = nyala(t, x * 0.1 + 2), tiup = hembus(t, x, k, 6, a.arah) * k * 34 + a.arah * k * k * 60;
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><radialGradient id={id + 'g'}><stop offset="0" stopColor="#ffd890" stopOpacity="0.75" /><stop offset="0.3" stopColor="#ff9a40" stopOpacity="0.25" /><stop offset="1" stopColor="#ff7a20" stopOpacity="0" /></radialGradient><filter id={id + 'b'} x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation={2.2} /></filter><filter id={id + 'u'} filterUnits="userSpaceOnUse" x={-700} y={-1500} width={1400} height={1000}><feGaussianBlur stdDeviation={12} /></filter></defs>
    {cahaya && <circle cx={tiup * 0.4} cy={-700} r={340 * f} fill={`url(#${id}g)`} style={{ mixBlendMode: 'screen' }} />}
    <rect x={-9} y={-620} width={18} height={620} fill={c} /><path d="M -22 -650 L 22 -650 L 16 -600 L -16 -600 Z" fill={c} />{[-560, -420].map((yy) => <rect key={yy} x={-12} y={yy} width={24} height={8} fill={c} />)}
    <g filter={`url(#${id}u)`}>{Array.from({ length: 4 }, (_, i) => { const p = (t * 0.35 + i / 4) % 1; return <circle key={i} cx={tiup * (1 + p * 3) + 18 * sn(t + i * 2) * p} cy={-780 - p * 320} r={20 + p * 46} fill="#3a2c22" opacity={0.3 * sn(Math.PI * p)} />; })}</g>
    <g transform="translate(0 -650)" filter={`url(#${id}b)`}>{lidahApi(t, 3, 14, 120, tiup, 9).map((d, i) => <path key={'a' + i} d={d} fill="#ff6a1c" opacity={0.85 * f} />)}{lidahApi(t + 0.2, 3, 10, 86, tiup * 0.8, 10).map((d, i) => <path key={'b' + i} d={d} fill="#ffad3a" opacity={0.92 * f} />)}{lidahApi(t + 0.4, 2, 6, 50, tiup * 0.6, 11).map((d, i) => <path key={'c' + i} d={d} fill="#fff0b8" />)}</g>
    {Array.from({ length: 7 }, (_, i) => { const p = (t * (0.6 + R(i, 2) * 0.5) + R(i, 3)) % 1; return <circle key={'e' + i} cx={tiup * (0.8 + p * 2.5) + sn(t * 3 + i * 1.7) * 14 * p} cy={-700 - p * 260} r={2.6 * (1 - p) + 0.6} fill="#ffcf70" opacity={(1 - p) * f} />; })}
  </g>);
};
/** Lampu teplok gantung di teras: tergantung di kait, berayun pelan tertiup angin; api di semprong berkedip, cahaya ikut bergoyang. */
export const TeplokGantung: React.FC<{ x: number; y: number; s?: number; t?: number; c?: string; angin?: number }> = ({ x, y, s = 1, t = 0, c = INK, angin }) => {
  const id = uid(), a = useAngin(angin), k = a.kuat, f = nyala(t, x * 0.05 + 7), ay = 1.6 * sn(t * 1.2) + hembus(t, x, k, 3, a.arah) * k * 8 + condongAngin(a) * 10, api = 2.5 * sn(t * 5.7) + 1.5 * sn(t * 12.3) - ay * 0.3, ah = 34 * (0.9 + 0.1 * sn(t * 8.3) + 0.05 * sn(t * 19));
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><radialGradient id={id + 'g'}><stop offset="0" stopColor="#ffe0a0" stopOpacity="0.8" /><stop offset="0.3" stopColor="#ffb456" stopOpacity="0.25" /><stop offset="1" stopColor="#ff8a2a" stopOpacity="0" /></radialGradient><filter id={id + 'b'} x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation={1.8} /></filter></defs>
    <path d="M -80 0 L 0 0 L 0 26" stroke={c} strokeWidth={8} fill="none" />
    <g transform={`rotate(${ay} 0 26)`}><circle cx={0} cy={170} r={300 * f} fill={`url(#${id}g)`} style={{ mixBlendMode: 'screen' }} />
      <line x1={0} y1={26} x2={0} y2={80} stroke={c} strokeWidth={3} /><path d="M -30 80 L 30 80 L 24 96 L -24 96 Z" fill={c} />
      <path d="M -22 96 C -34 130 -34 170 -22 200 L 22 200 C 34 170 34 130 22 96 Z" fill="#ffe2a8" opacity={0.25 * f} stroke="#3a2418" strokeWidth={2} />
      <g transform="translate(0 190)" filter={`url(#${id}b)`}><path d={`M 0 0 C -8 -6 ${-7 + api * 0.3} ${-ah * 0.5} ${api} ${-ah} C ${7 + api * 0.4} ${-ah * 0.5} 8 -6 0 0 Z`} fill="#ffb040" /><path d={`M 0 0 C -4 -4 ${-4 + api * 0.2} ${-ah * 0.3} ${api * 0.6} ${-ah * 0.6} C ${4 + api * 0.2} ${-ah * 0.3} 4 -4 0 0 Z`} fill="#fff4c8" /></g>
      <path d="M -40 200 L 40 200 L 34 250 C 20 262 -20 262 -34 250 Z" fill={c} /></g>
  </g>);
};
/** Daun gugur terbawa angin, melayang dan berputar: jumlah dan lajunya ikut kuat angin. y0..y1 = pita tempat daun jatuh. */
export const DaunGugur: React.FC<{ W?: number; y0?: number; y1?: number; t?: number; n?: number; c?: string; angin?: number; seed?: number }> = ({ W = 1080, y0 = 150, y1 = 1500, t = 0, n, c = INK, angin, seed = 1 }) => {
  const a = useAngin(angin), k = a.kuat, jml = n ?? Math.round(3 + k * 22), vy = 45 + k * 70, vx = a.arah * (15 + k * 380), T = (y1 - y0) / vy, span = W + 240;
  return (<g fill={c}>{Array.from({ length: jml }, (_, i) => { const p = ((t / T + R(i, seed)) % 1 + 1) % 1, life = p * T, xx = ((R(i, seed + 1) * W + vx * life + sn(t * (1.3 + R(i, seed + 2)) + i) * 34) % span + span) % span - 120, yy = y0 + p * (y1 - y0) + sn(t * 2.1 + i) * 10;
    const rot = (t * (70 + R(i, seed + 3) * 220) * (i % 2 ? 1 : -1)) % 360, flip = cs(t * (2.4 + R(i, seed + 4) * 3) + i), sz = 0.8 + R(i, seed + 5) * 0.8;
    return <g key={i} transform={`translate(${xx} ${yy}) rotate(${rot}) scale(${sz} ${sz * (0.25 + 0.75 * Math.abs(flip))})`} opacity={Math.min(1, sn(Math.PI * p) * 3)}><path d="M 0 -14 C 9 -7 9 7 0 14 C -9 7 -9 -7 0 -14 Z" /><path d="M 0 14 L 0 20" stroke={c} strokeWidth={1.5} /></g>; })}</g>);
};
