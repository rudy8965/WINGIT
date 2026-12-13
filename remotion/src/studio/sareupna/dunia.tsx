import React from 'react';
import { Pal, R, sn, cl, uid, HITAM, nyala, Pendar, Kabut } from './alat';

// Tempat dan benda baru "Layangan Sareupna": langit senja, bukit, sawah bertingkat yang memantulkan langit,
// rumpun bambu melengkung, rumah panggung Sunda beratap julang ngapak, surau dengan toa, layangan, kaleng benang,
// lampu cempor, dinding gedek, pintu berpalang. (x, y) = tengah bawah, s = skala, t = detik.

// ───────── LUAR ─────────
export const Langit: React.FC<{ pal: Pal; mh?: [number, number] | null; rMh?: number; t: number; W?: number; H?: number; awan?: number }> = ({ pal, mh = [540, 900], rMh = 70, t, W = 1080, H = 1920, awan = 1 }) => {
  const id = uid(), [a, b, c, d] = pal.langit, hz = mh ? mh[1] : H * 0.6;
  return (<g>
    <defs>
      <linearGradient id={id + 'l'} x1="0" y1="0" x2="0" y2={hz + 120} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={a} /><stop offset="0.42" stopColor={b} /><stop offset="0.8" stopColor={c} /><stop offset="1" stopColor={d} /></linearGradient>
      <radialGradient id={id + 'm'}><stop offset="0" stopColor={pal.matahari} /><stop offset="0.7" stopColor={pal.matahari} /><stop offset="1" stopColor={pal.sinar} /></radialGradient>
      <filter id={id + 'a'} filterUnits="userSpaceOnUse" x={-500} y={-300} width={W + 1000} height={H + 600}><feGaussianBlur stdDeviation="7 3" /></filter>
    </defs>
    <rect x={-200} y={-200} width={W + 400} height={H + 400} fill={`url(#${id}l)`} />
    {mh && <g><Pendar x={mh[0]} y={mh[1]} r={rMh * 9} c={pal.sinar} op={0.85} /><Pendar x={mh[0]} y={mh[1]} r={rMh * 3} c={pal.matahari} op={0.7} />
      <circle cx={mh[0]} cy={mh[1]} r={rMh} fill={`url(#${id}m)`} opacity={0.96} /></g>}
    <g filter={`url(#${id}a)`} opacity={0.55 * awan}>{Array.from({ length: 9 }, (_, i) => { const y = hz - 120 - i * 95 - R(i, 2) * 60, w = 260 + R(i, 3) * 420, x = ((R(i, 1) * (W + 600) + t * (4 + R(i, 5) * 5)) % (W + 600)) - 300;
      return <ellipse key={i} cx={x} cy={y} rx={w} ry={8 + R(i, 6) * 10} fill={i < 3 ? pal.lapis[0] : b} opacity={0.5 + 0.4 * R(i, 7)} />; })}</g>
  </g>);
};

/** punggung bukit dengan tonjolan pucuk pohon */
export const Bukit: React.FC<{ y: number; c: string; seed?: number; tinggi?: number; W?: number; pohon?: boolean; t?: number }> = ({ y, c, seed = 1, tinggi = 160, W = 1080, pohon = true, t = 0 }) => {
  const pts: string[] = []; const n = 28;
  for (let i = 0; i <= n; i++) { const x = -100 + ((W + 200) * i) / n, h = tinggi * (0.45 + 0.35 * sn(i * 0.45 + seed) + 0.2 * sn(i * 1.3 + seed * 2)); pts.push(`${x} ${y - h}`); }
  const bumps: React.ReactNode[] = [];
  if (pohon) for (let i = 0; i < 46; i++) { const x = -60 + ((W + 120) * i) / 46 + R(i, seed) * 18, k = Math.min(n - 1, Math.max(0, Math.floor(((x + 100) / (W + 200)) * n))), u = ((x + 100) / (W + 200)) * n - k;
    const h0 = tinggi * (0.45 + 0.35 * sn(k * 0.45 + seed) + 0.2 * sn(k * 1.3 + seed * 2)), h1 = tinggi * (0.45 + 0.35 * sn((k + 1) * 0.45 + seed) + 0.2 * sn((k + 1) * 1.3 + seed * 2)), yy = y - (h0 + (h1 - h0) * u);
    const r = 10 + R(i, seed + 5) * 20, sway = 1.5 * sn(t * 0.8 + i);
    bumps.push(R(i, seed + 9) > 0.82 ? <path key={i} d={`M ${x} ${yy} L ${x + sway} ${yy - r * 3.4} M ${x + sway} ${yy - r * 3.4} l -26 10 M ${x + sway} ${yy - r * 3.4} l 26 10 M ${x + sway} ${yy - r * 3.4} l -18 22 M ${x + sway} ${yy - r * 3.4} l 18 22`} stroke={c} strokeWidth={4} fill="none" /> : <circle key={i} cx={x + sway * 0.5} cy={yy - r * 0.4} r={r} fill={c} />); }
  return (<g>{bumps}<path d={`M -100 ${y + 600} L ${pts.join(' L ')} L ${W + 100} ${y + 600} Z`} fill={c} /></g>);
};

/** sawah bertingkat dari y0 (jauh) ke y1 (dekat): petak air memantulkan langit, pematang gelap, rumpun padi */
export const Sawah: React.FC<{ pal: Pal; y0: number; y1: number; t: number; W?: number; seed?: number; c?: string }> = ({ pal, y0, y1, t, W = 1080, seed = 3, c }) => {
  const id = uid(), rows: React.ReactNode[] = []; const N = 7; const warna = c ?? pal.lapis[2];
  let y = y0;
  for (let i = 0; i < N; i++) {
    const h = ((y1 - y0) * (0.06 + 0.24 * (i / (N - 1)) ** 1.6)) / 0.95, ny = Math.min(y1, y + h);
    const kurva = (yy: number, k: number) => `M -60 ${yy + 10 * sn(k + seed)} C ${W * 0.3} ${yy - 14 * sn(k * 2 + seed)} ${W * 0.7} ${yy + 16 * sn(k * 1.5)} ${W + 60} ${yy - 8 * sn(k + 1)}`;
    rows.push(<g key={i}>
      <path d={`${kurva(y, i)} L ${W + 60} ${ny} L -60 ${ny} Z`} fill={`url(#${id})`} />
      {Array.from({ length: 3 }, (_, k) => { const gx = ((R(i, k + 2) * W + t * 9 * (k + 1)) % (W + 200)) - 100; return <rect key={k} x={gx} y={y + (ny - y) * (0.3 + 0.2 * k)} width={60 + 80 * R(i, k)} height={1.6 + i * 0.4} fill={pal.matahari} opacity={0.22} />; })}
      <path d={kurva(ny, i + 1)} stroke={warna} strokeWidth={6 + i * 5} fill="none" />
      {Array.from({ length: 10 + i * 2 }, (_, k) => { const x = (k / (10 + i * 2)) * (W + 80) - 40 + R(k, i) * 30, hh = (8 + i * 6) * (0.7 + R(k, i + 5) * 0.6), sw = 2 * sn(t * 1.4 + k + i) * (1 + i * 0.3);
        return <path key={'p' + k} d={`M ${x - 6} ${ny} L ${x - 10 + sw} ${ny - hh} M ${x} ${ny} L ${x + sw} ${ny - hh * 1.2} M ${x + 6} ${ny} L ${x + 10 + sw} ${ny - hh}`} stroke={warna} strokeWidth={1.5 + i * 0.6} fill="none" />; })}
    </g>);
    y = ny;
  }
  return (<g><defs><linearGradient id={id} x1="0" y1={y0} x2="0" y2={y1} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={pal.air} stopOpacity={0.95} /><stop offset="0.5" stopColor={pal.langit[2]} stopOpacity={0.85} /><stop offset="1" stopColor={pal.langit[1]} stopOpacity={0.8} /></linearGradient></defs>
    <rect x={-60} y={y0} width={W + 120} height={y1 - y0 + 4} fill={pal.lapis[2]} />{rows}</g>);
};

/** tanah/pematang lurus untuk shot samping, dengan rumput yang bergoyang */
export const Pematang: React.FC<{ y: number; c: string; t: number; W?: number; rumput?: number; seed?: number }> = ({ y, c, t, W = 1080, rumput = 1, seed = 2 }) => (<g>
  <path d={`M -60 ${y + 4} C ${W * 0.3} ${y - 6} ${W * 0.7} ${y + 8} ${W + 60} ${y} L ${W + 60} ${y + 900} L -60 ${y + 900} Z`} fill={c} />
  {Array.from({ length: Math.round(70 * rumput) }, (_, k) => { const x = (k / (70 * rumput)) * (W + 60) - 30 + R(k, seed) * 14, h = 14 + R(k, seed + 1) * 34, sw = 3 * sn(t * 1.3 + k * 0.7);
    return <path key={k} d={`M ${x - 5} ${y + 2} Q ${x - 7 + sw * 0.5} ${y - h * 0.5} ${x - 9 + sw} ${y - h} M ${x + 3} ${y + 2} Q ${x + 4 + sw * 0.5} ${y - h * 0.6} ${x + 8 + sw} ${y - h * 0.9}`} stroke={c} strokeWidth={2.4} fill="none" />; })}
</g>);

/** rumpun bambu: batang-batang melengkung keluar seperti air mancur, daun di ujung berayun pelan */
export const RumpunBambu: React.FC<{ x: number; y: number; s?: number; c: string; t: number; seed?: number; n?: number; aw?: number }> = ({ x, y, s = 1, c, t, seed = 1, n = 16, aw = 1 }) => {
  const batang: React.ReactNode[] = [], daun: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1) - 0.5, bx = u * 120 + (R(i, seed) - 0.5) * 30, L = 820 + R(i, seed + 1) * 380, lean = u * 2.2 + (R(i, seed + 2) - 0.5) * 0.5;
    const sw = aw * (6 + 10 * Math.abs(u)) * sn(t * 0.7 + i * 0.6 + seed);
    const tx = bx + lean * L * 0.55 + sw, ty = -L * (0.82 - Math.abs(lean) * 0.12), cx = bx + lean * L * 0.08, cy = -L * 0.6;
    const pts: [number, number][] = []; for (let k = 0; k <= 10; k++) { const v = k / 10; pts.push([(1 - v) ** 2 * bx + 2 * (1 - v) * v * cx + v * v * tx, 2 * (1 - v) * v * cy + v * v * ty]); }
    pts.forEach((q, k) => { if (k === 0) return; const w = 16 * (1 - (k / 10) * 0.8); batang.push(<line key={`${i}-${k}`} x1={pts[k - 1][0]} y1={pts[k - 1][1]} x2={q[0]} y2={q[1]} stroke={c} strokeWidth={w} strokeLinecap="round" />);
      if (k % 2 === 0 && k < 10) batang.push(<line key={`${i}-${k}r`} x1={q[0] - w * 0.9} y1={q[1]} x2={q[0] + w * 0.9} y2={q[1]} stroke={c} strokeWidth={4} />);
      if (k >= 5) { for (let j = 0; j < 3; j++) { const sd = j - 1, ang = Math.atan2(q[1] - pts[k - 1][1], q[0] - pts[k - 1][0]) + sd * 0.9 + 0.3 * sn(t * 1.1 + i + k + j) * aw, ll = 60 + R(i * 7 + k, j) * 50;
        const ex = q[0] + Math.cos(ang) * ll, ey = q[1] + Math.sin(ang) * ll + 18, mx = (q[0] + ex) / 2, my = (q[1] + ey) / 2;
        daun.push(<path key={`${i}-${k}-${j}`} d={`M ${q[0]} ${q[1]} Q ${mx - 9} ${my - 9} ${ex} ${ey} Q ${mx + 9} ${my + 9} ${q[0]} ${q[1]} Z`} fill={c} />); } } });
  }
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>{batang}{daun}<ellipse cx={0} cy={0} rx={140} ry={20} fill={c} /></g>);
};

export const Kelapa: React.FC<{ x: number; y: number; s?: number; c: string; t: number; condong?: number; seed?: number }> = ({ x, y, s = 1, c, t, condong = 0, seed = 0 }) => {
  const tx = condong * 6, ty = -860; const sw = 6 * sn(t * 0.6 + seed);
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M -16 0 Q ${tx * 0.4} -400 ${tx - 6 + sw} ${ty} L ${tx + 8 + sw} ${ty} Q ${tx * 0.4 + 18} -400 16 0 Z`} fill={c} />
    {Array.from({ length: 9 }, (_, i) => { const a = -Math.PI + (i / 8) * Math.PI + 0.06 * sn(t * 0.9 + i + seed), L = 230 + R(i, seed) * 90, ex = tx + sw + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.5 + 120;
      const mxp = tx + sw + Math.cos(a) * L * 0.5, myp = ty + Math.sin(a) * L * 0.5 - 30;
      return <g key={i}><path d={`M ${tx + sw} ${ty} Q ${mxp} ${myp} ${ex} ${ey}`} stroke={c} strokeWidth={7} fill="none" />{Array.from({ length: 9 }, (_, k) => { const v = (k + 1) / 10, px = (1 - v) ** 2 * (tx + sw) + 2 * (1 - v) * v * mxp + v * v * ex, py = (1 - v) ** 2 * ty + 2 * (1 - v) * v * myp + v * v * ey;
        return <path key={k} d={`M ${px} ${py} l ${-18} ${40 - v * 10} M ${px} ${py} l ${18} ${40 - v * 10}`} stroke={c} strokeWidth={4} />; })}</g>; })}
    <circle cx={tx + sw - 14} cy={ty + 20} r={16} fill={c} /><circle cx={tx + sw + 14} cy={ty + 24} r={16} fill={c} />
  </g>);
};

/** rumah panggung Sunda tampak depan, atap julang ngapak; pintu bercahaya lampu cempor; jendela berdaun yang bisa ditutup */
export const RumahSunda: React.FC<{ x: number; y: number; s?: number; c: string; t: number; pintu?: number; tutup?: number; orangPintu?: React.ReactNode }> = ({ x, y, s = 1, c, t, pintu = 1, tutup = 0, orangPintu }) => {
  const id = uid(), f = nyala(t, 3), L = 300, lt = -150, at = -600;
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><radialGradient id={id} cx="50%" cy="78%" r="80%"><stop offset="0" stopColor="#ffe3a8" /><stop offset="0.5" stopColor="#f6a24a" /><stop offset="1" stopColor="#9a4a1c" /></radialGradient></defs>
    {[-260, -130, 0, 130, 260].map((px) => <g key={px}><rect x={px - 11} y={lt} width={22} height={-lt - 14} fill={c} /><path d={`M ${px - 26} 0 L ${px - 18} -18 L ${px + 18} -18 L ${px + 26} 0 Z`} fill={c} /></g>)}
    <rect x={-L} y={lt - 26} width={L * 2} height={34} fill={c} />
    <rect x={-L + 18} y={at + 120} width={L * 2 - 36} height={lt - at - 120} fill={c} />
    {/* pintu: cahaya cempor dari dalam */}
    <rect x={-62} y={lt - 250} width={124} height={226} fill={`url(#${id})`} opacity={pintu * (0.82 + 0.18 * f)} />
    {pintu > 0 && <g><rect x={-14} y={lt - 98} width={28} height={30} fill={c} /><path d={`M 0 ${lt - 98} C -7 ${lt - 110} 0 ${lt - 124 - 5 * f} ${1.5 * sn(t * 9)} ${lt - 132 - 6 * f} C 6 ${lt - 118} 7 ${lt - 108} 0 ${lt - 98} Z`} fill="#fff0c0" /></g>}
    {orangPintu}
    <rect x={-74} y={lt - 262} width={148} height={14} fill={c} /><rect x={-74} y={lt - 262} width={14} height={240} fill={c} /><rect x={60} y={lt - 262} width={14} height={240} fill={c} />
    {/* jendela kanan: daun jendela menutup (tutup 0..1) */}
    <rect x={130} y={lt - 230} width={110} height={110} fill={`url(#${id})`} opacity={0.75 * (1 - tutup) * f} />
    <path d={`M 130 ${lt - 230} L ${130 + 110 * (1 - tutup * 0.98)} ${lt - 230 - 18 * (1 - tutup)} L ${130 + 110 * (1 - tutup * 0.98)} ${lt - 120 + 18 * (1 - tutup)} L 130 ${lt - 120} Z`} fill={c} />
    <rect x={-240} y={lt - 230} width={110} height={110} fill={c} />
    {/* tangga */}
    {[0, 1, 2, 3].map((k) => <rect key={k} x={-70} y={lt + 12 + k * 34} width={140} height={10} fill={c} />)}
    <path d={`M -74 ${lt} L -92 -4 M 74 ${lt} L 92 -4`} stroke={c} strokeWidth={12} />
    {/* atap julang ngapak: dua sayap melebar di bawah */}
    <path d={`M 0 ${at - 300} L ${-L - 40} ${at + 90} L ${-L - 170} ${at + 170} L ${-L - 150} ${at + 196} L ${-L + 10} ${at + 140} L 0 ${at - 220} L ${L - 10} ${at + 140} L ${L + 150} ${at + 196} L ${L + 170} ${at + 170} L ${L + 40} ${at + 90} Z`} fill={c} />
    <path d={`M -40 ${at - 300} L 0 ${at - 360} L 40 ${at - 300}`} stroke={c} strokeWidth={10} fill="none" />
    <path d={`M -18 ${at - 330} L -54 ${at - 382} M 18 ${at - 330} L 54 ${at - 382}`} stroke={c} strokeWidth={12} strokeLinecap="round" />
    {pintu > 0 && <Pendar x={0} y={lt - 120} r={260} c="#ffb45a" op={0.55 * pintu * f} />}
  </g>);
};

/** surau kecil beratap tumpang dua dengan mustaka, tiang toa di sampingnya */
export const Surau: React.FC<{ x: number; y: number; s?: number; c: string; t: number; lampu?: number }> = ({ x, y, s = 1, c, t, lampu = 1 }) => (<g transform={`translate(${x} ${y}) scale(${s})`}>
  <rect x={-200} y={-230} width={400} height={230} fill={c} />
  {[-120, 0, 120].map((px) => <path key={px} d={`M ${px - 28} -40 L ${px - 28} -150 Q ${px} -190 ${px + 28} -150 L ${px + 28} -40 Z`} fill="#ffc27a" opacity={0.55 * lampu * nyala(t, px)} />)}
  <path d="M -270 -220 L -120 -340 L 120 -340 L 270 -220 Z" fill={c} /><rect x={-110} y={-380} width={220} height={44} fill={c} />
  <path d="M -170 -370 L -40 -470 L 40 -470 L 170 -370 Z" fill={c} />
  <path d="M -8 -470 L -8 -540 M 8 -470 L 8 -540" stroke={c} strokeWidth={10} /><circle cx={0} cy={-548} r={16} fill={c} /><path d="M 0 -564 L 0 -610" stroke={c} strokeWidth={6} />
  <g transform="translate(360 0)"><rect x={-9} y={-720} width={18} height={720} fill={c} /><path d="M -9 -690 L -80 -720 L -86 -660 L -9 -680 Z M 9 -690 L 80 -720 L 86 -660 L 9 -680 Z" fill={c} /><path d="M -9 -600 L -64 -624 L -68 -580 L -9 -592 Z" fill={c} />
    <path d="M 0 -720 L 0 -760" stroke={c} strokeWidth={5} /></g>
</g>);

/** kelelawar mengepak */
export const Kelelawar: React.FC<{ x: number; y: number; s?: number; t: number; c: string; seed?: number }> = ({ x, y, s = 1, t, c, seed = 0 }) => { const k = sn(t * 14 + seed) * 22;
  return <path transform={`translate(${x} ${y}) scale(${s})`} d={`M 0 0 Q -16 ${-k} -38 ${-k * 0.6 - 4} Q -30 4 -22 2 Q -14 8 0 4 Q 14 8 22 2 Q 30 4 38 ${-k * 0.6 - 4} Q 16 ${-k} 0 0 Z`} fill={c} />; };

/** layangan wajik: kertas tembus cahaya (bila disinari dari belakang), rangka bambu, buntut kertas berkibar */
export const Layangan: React.FC<{ x: number; y: number; s?: number; t: number; rot?: number; robek?: number; tembus?: number; c?: string; buntut?: number }> = ({ x, y, s = 1, t, rot = 0, robek = 0, tembus = 0.75, c = HITAM, buntut = 1 }) => {
  const id = uid(), w = 120, h = 160, bt: string[] = [];
  for (let i = 0; i <= 14; i++) { const u = i / 14; bt.push(`${30 * sn(t * 5 - u * 6) * u + 10 * u} ${h + u * 320 * buntut}`); }
  const tepi = robek > 0 ? `M 0 ${-h} L ${w} ${-30} L ${w * 0.55} ${h * 0.2} L ${w * 0.7} ${h * 0.34} L 0 ${h} L ${-w * 0.3} ${h * 0.55} L ${-w * 0.5} ${h * 0.6} L ${-w * 0.45} ${h * 0.4} L ${-w} ${-30} Z` : `M 0 ${-h} L ${w} ${-30} L 0 ${h} L ${-w} ${-30} Z`;
  return (<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <defs><radialGradient id={id} cx="50%" cy="45%" r="60%"><stop offset="0" stopColor="#f6d49a" /><stop offset="1" stopColor="#b86a30" /></radialGradient></defs>
    <path d={`M 0 ${h} L ${bt.join(' L ')}`} stroke={c} strokeWidth={6} fill="none" />
    {[3, 7, 11].map((k) => { const [bx, by] = bt[k].split(' ').map(Number); return <path key={k} d={`M ${bx - 16} ${by - 6} L ${bx + 16} ${by + 6} M ${bx + 16} ${by - 6} L ${bx - 16} ${by + 6}`} stroke={c} strokeWidth={5} />; })}
    <path d={tepi} fill={tembus > 0 ? `url(#${id})` : c} opacity={tembus > 0 ? tembus : 1} />
    <path d={tepi} fill="none" stroke={c} strokeWidth={7} strokeLinejoin="round" />
    <path d={`M 0 ${-h} L 0 ${h} M ${-w} -30 Q 0 -70 ${w} -30`} stroke={c} strokeWidth={6} fill="none" />
    {tembus > 0 && <path d={`M -40 -60 L -10 -100 M 30 -40 L 60 -10`} stroke={c} strokeWidth={2} opacity={0.4} />}
  </g>);
};

/** kaleng bekas berlilit benang (gulungan layangan) */
export const Kaleng: React.FC<{ x: number; y: number; s?: number; t: number; putar?: number; c?: string; kilau?: string }> = ({ x, y, s = 1, t, putar = 0, c = HITAM, kilau = '#ffb872' }) => (<g transform={`translate(${x} ${y}) scale(${s})`}>
  <rect x={-70} y={-150} width={140} height={150} rx={8} fill={c} />
  {Array.from({ length: 13 }, (_, i) => { const yy = -138 + i * 10 + ((putar * 40) % 10); return <path key={i} d={`M -70 ${yy} Q 0 ${yy + 7} 70 ${yy - 2}`} stroke={kilau} strokeWidth={1.6} opacity={0.35} fill="none" />; })}
  <ellipse cx={0} cy={-150} rx={70} ry={14} fill={c} stroke={kilau} strokeWidth={2} strokeOpacity={0.4} />
  <rect x={-74} y={-6} width={148} height={10} fill={c} /><rect x={-74} y={-156} width={148} height={10} fill={c} />
  <path d={`M 62 -90 Q 66 -70 70 -60`} stroke={kilau} strokeWidth={2} opacity={0.5} fill="none" />
  <rect x={64} y={-120} width={8} height={60} fill={kilau} opacity={0.18 + 0.05 * sn(t * 3)} />
</g>);

/** lampu cempor kaleng: badan silinder bersambung, leher, sumbu; api berkedip dengan pangkal biru, asap tipis */
export const Cempor: React.FC<{ x: number; y: number; s?: number; t: number; miring?: number; padam?: number; pendar?: number; c?: string; nyalakan?: number }> = ({ x, y, s = 1, t, miring = 0, padam = 0, pendar = 1, c = '#1a0d07', nyalakan = 1 }) => {
  const id = uid(), f = nyala(t, x * 0.01) * (1 - padam) * nyalakan, sway = 3.2 * sn(t * 3.3) + 1.6 * sn(t * 8.1 + 2) + miring * 22, h = 70 * (0.86 + 0.12 * sn(t * 9.4 + 0.5) + 0.05 * sn(t * 21)) * Math.max(0.05, (1 - padam * 0.7) * (0.3 + 0.7 * nyalakan));
  const fy = -168;
  const api = `M 0 0 C -15 -10 ${-13 + sway * 0.3} ${-h * 0.5} ${sway} ${-h} C ${13 + sway * 0.4} ${-h * 0.52} 15 -10 0 0 Z`;
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <radialGradient id={id + 'f'} cx="50%" cy="82%" r="75%"><stop offset="0" stopColor="#fffbe8" /><stop offset="0.28" stopColor="#ffe68e" /><stop offset="0.66" stopColor="#ff9c30" /><stop offset="1" stopColor="#d84e16" stopOpacity="0.7" /></radialGradient>
      <filter id={id + 'b'} x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="1.4" /></filter>
      <filter id={id + 's'} x="-200%" y="-100%" width="500%" height="300%"><feGaussianBlur stdDeviation="5" /></filter>
    </defs>
    {pendar > 0 && <Pendar x={sway * 0.3} y={fy - h * 0.45} r={300 * f * pendar + 1} c="#ffb858" op={Math.min(1, f * 1.05)} />}
    <path d="M -58 0 L -58 -96 Q -58 -108 -44 -110 L 44 -110 Q 58 -108 58 -96 L 58 0 Z" fill={c} />
    <path d="M -58 -40 L 58 -40 M -58 -78 L 58 -78" stroke="#3a2214" strokeWidth={4} />
    <path d="M 40 -104 L 40 -6" stroke="#ffb46a" strokeWidth={5} opacity={0.35 * f + 0.05} />
    <path d="M -30 -110 L -22 -140 L 22 -140 L 30 -110 Z" fill={c} />
    <rect x={-9} y={-168} width={18} height={30} fill={c} />
    <path d="M -7 -166 L -5 -174 L 5 -174 L 7 -166 Z" fill="#2a1a10" />
    <g transform={`translate(0 ${fy})`} opacity={f > 0.02 ? 1 : 0}>
      <path d={api} fill={`url(#${id}f)`} filter={`url(#${id}b)`} />
      <ellipse cx={sway * 0.05} cy={-6} rx={6} ry={7} fill="#4f74ff" opacity={0.55} />
      <path d={`M ${sway} ${-h - 6} C ${sway + 10 + 8 * sn(t * 2)} ${-h - 60} ${sway - 14} ${-h - 110} ${sway + 6 + 14 * sn(t * 1.3)} ${-h - 180}`} stroke="#2a1c14" strokeWidth={7} fill="none" opacity={0.35} filter={`url(#${id}s)`} />
    </g>
  </g>);
};

// ───────── DALAM ─────────
export type Ruang2P = { lx: number; ly: number; t: number; lantaiY?: number; terang?: number; bayang?: React.ReactNode; children?: React.ReactNode; tiang?: number[]; W?: number; H?: number; celah?: number };
/** ruang dalam rumah: dinding gedek kepang (bambu dianyam miring), tiang, pita lantai papan; satu cahaya dari cempor di (lx, ly) */
export const Ruang2: React.FC<Ruang2P> = ({ lx, ly, t, lantaiY = 1200, terang = 1, bayang, children, tiang = [], W = 1080, H = 1920, celah = 0 }) => {
  const id = uid(), f = nyala(t, 7) * terang, r = 1100 * f;
  return (<g>
    <defs>
      <pattern id={id + 'g'} width={56} height={56} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width={56} height={56} fill="#c27a36" />
        {[0, 1, 2, 3].map((k) => <g key={k}><rect x={0} y={k * 14} width={28} height={12} fill={k % 2 ? '#b06a2c' : '#d08a42'} /><rect x={28} y={k * 14} width={12} height={14} fill={k % 2 ? '#d08a42' : '#a8622a'} /><rect x={40} y={k * 14} width={16} height={12} fill={k % 2 ? '#b06a2c' : '#c88040'} /></g>)}
        <path d="M 0 0 L 56 0 M 0 28 L 56 28 M 28 0 L 28 56" stroke="#5a2c10" strokeWidth={2.4} opacity={0.6} />
      </pattern>
      <radialGradient id={id + 'l'} cx={lx} cy={ly} r={r} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#0a0402" stopOpacity={0} /><stop offset="0.2" stopColor="#0a0402" stopOpacity={0.1} /><stop offset="0.55" stopColor="#0a0402" stopOpacity={0.66} /><stop offset="0.85" stopColor="#0a0402" stopOpacity={0.92} /><stop offset="1" stopColor="#0a0402" stopOpacity={0.98} /></radialGradient>
      <radialGradient id={id + 'h'} cx={lx} cy={ly} r={420 * f} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#ffd08a" stopOpacity={0.5} /><stop offset="0.45" stopColor="#ffb860" stopOpacity={0.12} /><stop offset="1" stopColor="#ffb860" stopOpacity={0} /></radialGradient>
      <linearGradient id={id + 'f'} x1="0" y1={lantaiY} x2="0" y2={H} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#2a160a" /><stop offset="0.3" stopColor="#140904" /><stop offset="1" stopColor="#000" /></linearGradient>
      <filter id={id + 'n'} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.005 0.016" numOctaves={3} seed={21} /><feColorMatrix type="matrix" values="0 0 0 0 0.18  0 0 0 0 0.08  0 0 0 0 0.04  0 0 0 2.2 -0.9" /></filter>
    </defs>
    <rect width={W} height={lantaiY} fill={`url(#${id}g)`} />
    {celah > 0 && Array.from({ length: 40 }, (_, i) => <circle key={i} cx={R(i, 1) * W} cy={R(i, 2) * lantaiY} r={2 + R(i, 3) * 2} fill="#8fb0d0" opacity={celah * 0.5 * R(i, 4)} />)}
    <rect width={W} height={lantaiY} filter={`url(#${id}n)`} opacity={0.3} style={{ mixBlendMode: 'multiply' }} />
    {tiang.map((x, i) => <g key={i}><rect x={x - 30} y={0} width={60} height={lantaiY} fill="#4a2610" /><rect x={x - 30} y={0} width={10} height={lantaiY} fill="#f0b060" opacity={0.18} />{[0.2, 0.5, 0.8].map((v) => <rect key={v} x={x - 32} y={lantaiY * v} width={64} height={8} fill="#2a1408" />)}</g>)}
    <rect y={lantaiY - 30} width={W} height={14} fill="#4a2610" opacity={0.8} />
    <rect width={W} height={lantaiY} fill={`url(#${id}l)`} />
    <rect width={W} height={lantaiY + 60} fill={`url(#${id}h)`} style={{ mixBlendMode: 'screen' }} />
    {bayang}
    <rect y={lantaiY - 2} width={W} height={H - lantaiY + 2} fill={`url(#${id}f)`} />
    {Array.from({ length: 7 }, (_, i) => <line key={i} x1={0} x2={W} y1={lantaiY + 14 + i * i * 9} y2={lantaiY + 14 + i * i * 9} stroke="#000" strokeWidth={2} opacity={0.4} />)}
    <ellipse cx={lx} cy={lantaiY + 20} rx={380 * f} ry={30} fill="#ffcf8a" opacity={0.08 * f} />
    {children}
  </g>);
};

/** pintu papan dengan palang kayu yang digeser (palang 0 = lepas di samping, 1 = terpasang) */
export const PintuPalang: React.FC<{ x: number; y: number; w?: number; h?: number; palang?: number; t: number; c?: string; celah?: string }> = ({ x, y, w = 360, h = 780, palang = 0, t, c = '#1c0e06', celah = '#7d9ec0' }) => {
  const px = x - w / 2 - 200 + (w / 2 + 200) * palang + 30, py = y - h * 0.52;
  return (<g>
    <rect x={x - w / 2 - 26} y={y - h - 26} width={w + 52} height={h + 26} fill="#120804" />
    {Array.from({ length: 5 }, (_, i) => <g key={i}><rect x={x - w / 2 + (i * w) / 5 + 3} y={y - h} width={w / 5 - 6} height={h} fill={c} /><rect x={x - w / 2 + (i * w) / 5 - 2} y={y - h} width={4} height={h} fill={celah} opacity={0.35 + 0.1 * sn(t * 0.7 + i)} /></g>)}
    {[0.18, 0.82].map((v) => <rect key={v} x={x - w / 2} y={y - h * v - 14} width={w} height={28} fill="#120804" />)}
    {[-1, 1].map((sd) => <rect key={sd} x={x + sd * (w / 2 - 20) - 14} y={py - 32} width={28} height={64} fill="#0c0502" />)}
    <rect x={px - w * 0.62} y={py - 18} width={w * 1.15} height={36} rx={6} fill="#2e170a" /><rect x={px - w * 0.62} y={py - 18} width={w * 1.15} height={6} fill="#f0a858" opacity={0.25} />
  </g>);
};

export const Tikar: React.FC<{ x: number; y: number; w?: number; h?: number }> = ({ x, y, w = 700, h = 90 }) => { const id = uid(); return (<g>
  <defs><pattern id={id} width={24} height={24} patternUnits="userSpaceOnUse"><rect width={24} height={24} fill="#6a3a18" /><rect width={12} height={12} fill="#8a5024" /><rect x={12} y={12} width={12} height={12} fill="#8a5024" /></pattern></defs>
  <path d={`M ${x - w / 2} ${y} L ${x + w / 2} ${y} L ${x + w / 2 - 40} ${y - h} L ${x - w / 2 + 40} ${y - h} Z`} fill={`url(#${id})`} /><path d={`M ${x - w / 2} ${y} L ${x + w / 2} ${y}`} stroke="#2a1408" strokeWidth={6} /></g>); };

/** bale-bale bambu */
export const Bale: React.FC<{ x: number; y: number; s?: number; c: string }> = ({ x, y, s = 1, c }) => (<g transform={`translate(${x} ${y}) scale(${s})`}>
  <rect x={-220} y={-170} width={440} height={26} fill={c} />{[-200, -60, 60, 200].map((px) => <rect key={px} x={px - 10} y={-150} width={20} height={150} fill={c} />)}<rect x={-220} y={-80} width={440} height={12} fill={c} /></g>);

/** sosok tidur berselimut sarung (tampak samping), napas pelan; kepala bisa bergerak */
export const Tidur: React.FC<{ x: number; y: number; s?: number; t: number; dir?: 1 | -1; seed?: number; c?: string; kepala?: number }> = ({ x, y, s = 1, t, dir = 1, seed = 0, c = HITAM, kepala = 0 }) => { const n = 4 * sn(t * 1.3 + seed), hk = 4 * sn(t * 0.9 + seed * 2) + kepala;
  return (<g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
    <rect x={-330} y={-70} width={150} height={60} rx={26} fill={c} />
    <path d={`M -200 -40 C -200 ${-150 - n} 0 ${-170 - n} 140 ${-130 - n * 0.6} C 260 -110 330 -90 340 -40 L 340 0 L -200 0 Z`} fill={c} />
    <g transform={`translate(-262 -102) rotate(${hk})`}><circle cx={0} cy={0} r={56} fill={c} /><path d="M -50 -20 C -70 -70 10 -86 40 -50" fill={c} /></g>
  </g>); };

export { Kabut };
void cl;
