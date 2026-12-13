import React from 'react';
import { R, sn, nyala, Pendar, uid } from './alat';

// Aset baru untuk shot azan magrib di tengah pedesaan: masjid desa beratap tumpang tiga dengan mustaka dan bedug,
// rumah gedek panggung beratap julang ngapak, kelapa, rumpun bambu, pohon kampung, jalan tanah, pagar bambu,
// pisang, jamaah kecil, kuntul. Dibuat baru, tidak mengubah aset lain. (x, y) = tengah bawah, s = skala, t = detik.

const HANGAT = '#ffc27a';

/** masjid desa: umpak batu, dinding papan, pintu dan jendela berkisi menyala, atap tumpang tiga melengkung, mustaka; bedug di serambi, toa di tiang bambu */
export const MasjidDesa: React.FC<{ x: number; y: number; s?: number; c: string; t: number; kilau?: string }> = ({ x, y, s = 1, c, t, kilau = '#3a1a10' }) => {
  const f = nyala(t, 3);
  const atap = (y0: number, y1: number, w0: number, w1: number) => `M ${-w0 - 26} ${y0 - 14} Q ${-w0} ${y0 + 4} ${-w0 + 30} ${y0} L ${-w1} ${y1} L ${w1} ${y1} L ${w0 - 30} ${y0} Q ${w0} ${y0 + 4} ${w0 + 26} ${y0 - 14} Z`;
  const jendela = (px: number) => <g key={px}>
    <rect x={px - 34} y={-200} width={68} height={92} fill={HANGAT} opacity={0.7 * nyala(t, px)} />
    {[-17, 0, 17].map((d) => <rect key={d} x={px + d - 2.5} y={-200} width={5} height={92} fill={c} />)}
    <rect x={px - 34} y={-158} width={68} height={5} fill={c} /><rect x={px - 40} y={-206} width={80} height={8} fill={c} /><rect x={px - 40} y={-110} width={80} height={8} fill={c} />
  </g>;
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <Pendar x={0} y={-130} r={560} c="#ffb45a" op={0.3 * f} />
    {/* toa di tiang bambu, kabel melengkung ke atap */}
    <g transform="translate(430 0)"><path d="M -6 0 L -4 -760 L 4 -760 L 6 0 Z" fill={c} />{[-600, -440, -280, -120].map((yy) => <rect key={yy} x={-8} y={yy} width={16} height={6} fill={c} />)}
      <path d="M -4 -720 L -78 -752 L -82 -694 L -4 -706 Z M 4 -720 L 78 -752 L 82 -694 L 4 -706 Z" fill={c} />
      <path d="M 0 -690 Q -150 -560 -300 -470" stroke={c} strokeWidth={3} fill="none" /></g>
    {/* umpak dan tangga */}
    <rect x={-340} y={-46} width={680} height={46} fill={c} />
    {[0, 1, 2].map((k) => <rect key={k} x={-70 - k * 16} y={-16 * (k + 1) + 2} width={140 + k * 32} height={16} fill={c} />)}
    {/* dinding papan */}
    <rect x={-300} y={-290} width={600} height={246} fill={c} />
    {Array.from({ length: 14 }, (_, k) => <rect key={k} x={-300 + k * 43} y={-290} width={1.6} height={244} fill={kilau} opacity={0.6} />)}
    {[-220, -120, 120, 220].map(jendela)}
    {/* pintu terbuka: ruang dalam bercahaya, tiang dalam samar */}
    <path d="M -50 -46 L -50 -220 Q 0 -262 50 -220 L 50 -46 Z" fill={HANGAT} opacity={0.85 * f} />
    <rect x={-8} y={-236} width={16} height={190} fill={c} opacity={0.5} />
    <path d="M -58 -46 L -58 -222 Q 0 -274 58 -222 L 58 -46" stroke={c} strokeWidth={10} fill="none" />
    {/* serambi: tiang dan lisplang */}
    {[-300, -160, 160, 300].map((px) => <rect key={px} x={px - 9} y={-300} width={18} height={256} fill={c} />)}
    {/* tumpang 1 */}
    <path d={atap(-282, -400, 400, 230)} fill={c} />
    {Array.from({ length: 9 }, (_, k) => { const u = k / 8; return <path key={k} d={`M ${-372 + u * 744} -286 L ${-226 + u * 452} -398`} stroke={kilau} strokeWidth={1.6} opacity={0.5} />; })}
    <rect x={-215} y={-432} width={430} height={34} fill={c} />
    {[-150, -75, 0, 75, 150].map((px) => <rect key={px} x={px - 14} y={-426} width={28} height={20} fill={HANGAT} opacity={0.5 * nyala(t, px + 7)} />)}
    {/* tumpang 2 */}
    <path d={atap(-428, -530, 285, 130)} fill={c} />
    {Array.from({ length: 7 }, (_, k) => { const u = k / 6; return <path key={k} d={`M ${-262 + u * 524} -432 L ${-126 + u * 252} -528`} stroke={kilau} strokeWidth={1.4} opacity={0.5} />; })}
    <rect x={-118} y={-556} width={236} height={28} fill={c} />
    {/* tumpang 3: limas lancip */}
    <path d={`M -176 -566 Q -150 -548 -124 -552 L 0 -660 L 124 -552 Q 150 -548 176 -566 L 120 -556 L 0 -676 L -120 -556 Z`} fill={c} />
    <path d="M -150 -552 L 0 -672 L 150 -552 Z" fill={c} />
    {/* mustaka */}
    <path d="M -16 -668 Q -30 -700 -10 -716 Q -24 -738 0 -760 Q 24 -738 10 -716 Q 30 -700 16 -668 Z" fill={c} />
    <path d="M 0 -760 L 0 -812" stroke={c} strokeWidth={6} /><circle cx={0} cy={-818} r={7} fill={c} />
    {/* bedug di serambi kiri */}
    <g transform="translate(-250 -46)"><path d="M -60 0 L -50 -70 M 60 0 L 50 -70" stroke={c} strokeWidth={10} />
      <ellipse cx={0} cy={-88} rx={70} ry={44} fill={c} /><ellipse cx={-66} cy={-88} rx={10} ry={44} fill={kilau} opacity={0.7} />
      <path d="M 80 -40 L 104 -140" stroke={c} strokeWidth={6} /></g>
  </g>);
};

/** rumah gedek panggung: kolong bertiang, dinding anyaman bambu, jendela tertutup dengan celah cahaya cempor, atap pelana julang ngapak */
export const RumahGedek: React.FC<{ x: number; y: number; s?: number; c: string; t: number; seed?: number; balik?: boolean; kilau?: string; celah?: boolean; jauh?: boolean }> = ({ x, y, s = 1, c, t, seed = 1, balik = false, kilau = '#3a1a10', celah = true, jauh = false }) => {
  const w = 280 + R(seed, 1) * 70, h = 160 + R(seed, 2) * 30, kol = 46, at = 120 + R(seed, 3) * 30, hw = w / 2, top = -kol - h;
  const anyam: React.ReactNode[] = [];
  if (!jauh) for (let k = 0; k < 12; k++) { const yy = top + 10 + k * ((h - 14) / 12); anyam.push(<path key={'a' + k} d={`M ${-hw + 4} ${yy} L ${hw - 4} ${yy}`} stroke={kilau} strokeWidth={1.3} opacity={0.55} strokeDasharray={k % 2 ? '14 6' : '6 14'} />); }
  return (<g transform={`translate(${x} ${y}) scale(${balik ? -s : s} ${s})`}>
    {[-hw + 12, -hw * 0.3, hw * 0.3, hw - 12].map((px) => <rect key={px} x={px - 6} y={-kol} width={12} height={kol} fill={c} />)}
    <rect x={-hw - 10} y={-kol - 8} width={w + 20} height={10} fill={c} />
    <rect x={-hw} y={top} width={w} height={h} fill={c} />{anyam}
    {/* tangga kayu ke pintu */}
    <path d={`M ${hw * 0.45} 0 L ${hw * 0.6} ${-kol} M ${hw * 0.75} 0 L ${hw * 0.9} ${-kol}`} stroke={c} strokeWidth={7} />
    {[0.3, 0.6].map((u) => <path key={u} d={`M ${hw * 0.45 + hw * 0.15 * u} ${-kol * u} L ${hw * 0.75 + hw * 0.15 * u} ${-kol * u}`} stroke={c} strokeWidth={5} />)}
    {/* pintu tertutup dan jendela berdaun tertutup */}
    {!jauh && <rect x={hw * 0.52} y={top + 30} width={hw * 0.4} height={h - 30} fill={c} stroke={kilau} strokeWidth={2} strokeOpacity={0.6} />}
    {!jauh && <rect x={-hw * 0.7} y={top + 40} width={hw * 0.6} height={h * 0.4} fill={c} stroke={kilau} strokeWidth={2} strokeOpacity={0.6} />}
    {celah && <rect x={-hw * 0.4 - 1.5} y={top + 44} width={3} height={h * 0.4 - 8} fill={HANGAT} opacity={0.55 * nyala(t, seed * 5)} />}
    {celah && <rect x={hw * 0.52 - 2} y={top + 34} width={2.5} height={h - 38} fill={HANGAT} opacity={0.35 * nyala(t, seed * 5 + 2)} />}
    {/* atap pelana dengan sayap julang ngapak dan tanduk */}
    <path d={`M ${-hw - 60} ${top + 18} L 0 ${top - at} L ${hw + 60} ${top + 18} Z`} fill={c} />
    <path d={`M ${-hw - 60} ${top + 18} L ${-hw - 110} ${top + 34} L ${-hw - 20} ${top - 8} Z M ${hw + 60} ${top + 18} L ${hw + 110} ${top + 34} L ${hw + 20} ${top - 8} Z`} fill={c} />
    {Array.from({ length: 8 }, (_, k) => { const u = (k + 1) / 9; return <path key={k} d={`M ${-hw - 60 + u * (hw + 60)} ${top + 18 - u * (at + 18)} L ${-hw - 60 + u * (hw + 60) + (1 - u) * 30} ${top + 16}`} stroke={kilau} strokeWidth={1.2} opacity={0.45} />; })}
    <path d={`M -6 ${top - at + 2} L -34 ${top - at - 44} M 6 ${top - at + 2} L 34 ${top - at - 44}`} stroke={c} strokeWidth={8} strokeLinecap="round" />
  </g>);
};

/** kelapa desa: batang melengkung bercincin, pelepah menjuntai berdaun sirip, buah bergerombol; ayun pelan */
export const KelapaDesa: React.FC<{ x: number; y: number; s?: number; c: string; t: number; condong?: number; seed?: number }> = ({ x, y, s = 1, c, t, condong = 0, seed = 0 }) => {
  const H = 900, sw = 8 * sn(t * 0.6 + seed), tx = condong * 8 + sw, ty = -H;
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M -14 0 Q ${condong * 4} ${-H * 0.5} ${tx - 6} ${ty} L ${tx + 6} ${ty} Q ${condong * 4 + 12} ${-H * 0.5} 14 0 Z`} fill={c} />
    {Array.from({ length: 10 }, (_, k) => { const a = -Math.PI + (k / 9) * Math.PI + 0.15 * sn(t * 0.8 + k + seed), L = 230 + R(k, seed) * 80, ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.45 + L * 0.55 * Math.abs(Math.cos(a));
      const mx = tx + Math.cos(a) * L * 0.5, my = ty + Math.sin(a) * L * 0.5 - 30, daun: string[] = [];
      for (let j = 1; j < 9; j++) { const u = j / 9, px = (1 - u) * (1 - u) * tx + 2 * (1 - u) * u * mx + u * u * ex, py = (1 - u) * (1 - u) * ty + 2 * (1 - u) * u * my + u * u * ey; daun.push(`M ${px} ${py} l ${-14 * Math.sin(a)} ${30 * (1 - u * 0.4)} M ${px} ${py} l ${14 * Math.sin(a)} ${30 * (1 - u * 0.4)}`); }
      return <g key={k}><path d={`M ${tx} ${ty} Q ${mx} ${my} ${ex} ${ey}`} stroke={c} strokeWidth={6} fill="none" /><path d={daun.join(' ')} stroke={c} strokeWidth={3} /></g>; })}
    {[-14, 0, 14].map((d) => <circle key={d} cx={tx + d} cy={ty + 22} r={13} fill={c} />)}
  </g>);
};

/** rumpun bambu desa: batang ramping melengkung ke luar, daun di sepanjang ujung, ayun pelan */
export const BambuDesa: React.FC<{ x: number; y: number; s?: number; c: string; t: number; seed?: number; n?: number }> = ({ x, y, s = 1, c, t, seed = 1, n = 14 }) => (<g transform={`translate(${x} ${y}) scale(${s})`}>
  {Array.from({ length: n }, (_, k) => { const u = k / (n - 1) - 0.5, L = 700 + R(k, seed) * 300, bx = u * 120, sw = 10 * sn(t * 0.7 + k * 0.6 + seed), ex = bx + u * 900 + sw, ey = -L * (1 - Math.abs(u) * 0.5), mx2 = bx + u * 160, my2 = -L * 0.75;
    const daun: string[] = []; for (let j = 4; j < 12; j++) { const v = j / 12, px = (1 - v) * (1 - v) * bx + 2 * (1 - v) * v * mx2 + v * v * ex, py = 2 * (1 - v) * v * my2 + v * v * ey; daun.push(`M ${px} ${py} q ${12 + sw * 0.3} 10 ${30 + sw * 0.5} 26 M ${px} ${py} q ${-12 + sw * 0.3} 10 ${-26 + sw * 0.5} 28`); }
    return <g key={k}><path d={`M ${bx} 0 Q ${mx2} ${my2} ${ex} ${ey}`} stroke={c} strokeWidth={9 - Math.abs(u) * 6} fill="none" /><path d={daun.join(' ')} stroke={c} strokeWidth={4} fill="none" strokeLinecap="round" /></g>; })}
</g>);

/** pisang dekat kamera: batang semu, daun lebar sobek berayun */
export const PisangDekat: React.FC<{ x: number; y: number; s?: number; c: string; t: number; seed?: number }> = ({ x, y, s = 1, c, t, seed = 0 }) => (<g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M -22 0 L -14 -360 L 14 -360 L 22 0 Z" fill={c} />
  {[-1, 1, -0.6, 0.7, -0.2].map((d, j) => { const sw = 10 * sn(t * 0.8 + j + seed), ex = d * 330 + sw, ey = -300 + Math.abs(d) * 170, cx1 = d * 150 + sw * 0.5, cy1 = -470 - j * 10;
    const sob = Array.from({ length: 5 }, (_, k) => { const v = 0.35 + k * 0.13, px = 2 * (1 - v) * v * cx1 + v * v * ex, py = (1 - v) * (1 - v) * -350 + 2 * (1 - v) * v * cy1 + v * v * ey; return `M ${px} ${py} l ${d * 8} 50`; }).join(' ');
    return <g key={j}><path d={`M 0 -350 Q ${cx1} ${cy1} ${ex} ${ey} Q ${cx1 * 0.9} ${cy1 + 90} 0 -330 Z`} fill={c} /><path d={sob} stroke="#120604" strokeWidth={3} opacity={0.6} /></g>; })}
</g>);

/** jalan tanah kampung: bekas roda, genangan memantulkan lampu masjid, kerikil */
export const JalanTanah: React.FC<{ y0: number; y1: number; c: string; terang: string; t: number; lx: number }> = ({ y0, y1, c, terang, t, lx }) => (<g>
  <rect x={-220} y={y0} width={1520} height={y1 - y0} fill={c} />
  <Pendar x={lx} y={y0 + 10} r={520} c={terang} op={0.5 * nyala(t, 4)} />
  {[0.3, 0.55, 0.8].map((u, k) => <path key={k} d={`M -220 ${y0 + (y1 - y0) * u} C 200 ${y0 + (y1 - y0) * u - 6} 700 ${y0 + (y1 - y0) * u + 6} 1300 ${y0 + (y1 - y0) * u - 3}`} stroke="#0a0403" strokeWidth={2 + k} opacity={0.5} fill="none" />)}
  <ellipse cx={lx + 120} cy={y0 + (y1 - y0) * 0.62} rx={90} ry={9} fill={terang} opacity={0.35 * nyala(t, 8)} />
  <rect x={lx + 70 + 6 * sn(t * 1.5)} y={y0 + (y1 - y0) * 0.62 - 1} width={80} height={2} fill={HANGAT} opacity={0.5 * nyala(t, 9)} />
  {Array.from({ length: 40 }, (_, k) => <circle key={k} cx={R(k, 3) * 1500 - 210} cy={y0 + 6 + R(k, 4) * (y1 - y0 - 10)} r={1.5 + R(k, 5) * 2.5} fill="#0a0403" opacity={0.6} />)}
</g>);

/** gang tanah dari kaki kamera ke jalan kampung: tanah diterangi sisa cahaya masjid, genangan memantulkan pintu masjid,
 *  rumput di tepi gang, pagar bambu menyempit ke belakang mengikuti perspektif */
export const GangDepan: React.FC<{ y: number; lx: number; c: string; tanah: string; sisi: string; t: number }> = ({ y, lx, c, tanah, sisi: warnaSisi, t }) => {
  const uid0 = uid(), Y = 2000, ki = (yy: number) => lx - 70 - (yy - y) * 0.42, ka = (yy: number) => lx + 70 + (yy - y) * 0.42;
  const pagar = (sisi: -1 | 1) => { const tiang: React.ReactNode[] = []; let prev: [number, number] | null = null; const rel: string[] = [];
    for (let k = 0; k < 9; k++) { const yy = y + 30 + (k ** 1.6) * 34, sk = 0.5 + (yy - y) / 260, x = sisi < 0 ? ki(yy) - 40 * sk : ka(yy) + 40 * sk, h = 70 * sk;
      tiang.push(<rect key={k} x={x - 5 * sk} y={yy - h} width={10 * sk} height={h + 6} fill={c} />);
      if (prev) rel.push(`M ${prev[0]} ${prev[1]} L ${x} ${yy - h * 0.7}`); prev = [x, yy - h * 0.7]; }
    return <g>{tiang}<path d={rel.join(' ')} stroke={c} strokeWidth={6} fill="none" /></g>; };
  const rumput = (sisi: -1 | 1) => Array.from({ length: 70 }, (_, k) => { const u = k / 69, yy = y + 8 + u * u * (Y - y), sk = 0.4 + (yy - y) / 300, x = (sisi < 0 ? ki(yy) : ka(yy)) + sisi * (10 + R(k, sisi + 4) * 260) * sk, h = (30 + R(k, sisi + 6) * 60) * sk, sw = 4 * sn(t * 1.1 + k * 0.7) * sk;
    return <path key={sisi + '' + k} d={`M ${x - 4 * sk} ${yy} Q ${x - 6 * sk + sw * 0.5} ${yy - h * 0.5} ${x - 10 * sk + sw} ${yy - h} M ${x + 3 * sk} ${yy} Q ${x + 5 * sk + sw * 0.5} ${yy - h * 0.6} ${x + 10 * sk + sw} ${yy - h * 0.85}`} stroke={c} strokeWidth={2.5 * sk} fill="none" />; });
  return (<g>
    <defs><linearGradient id={uid0} x1="0" y1={y} x2="0" y2={Y} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={tanah} /><stop offset="0.45" stopColor="#47200f" /><stop offset="1" stopColor="#1e0c07" /></linearGradient>
      <linearGradient id={uid0 + 's'} x1="0" y1={y} x2="0" y2={Y} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={warnaSisi} /><stop offset="0.5" stopColor="#2c130a" /><stop offset="1" stopColor="#150806" /></linearGradient></defs>
    <path d={`M -220 ${y} L 1300 ${y} L 1300 ${Y} L -220 ${Y} Z`} fill={`url(#${uid0}s)`} />
    <path d={`M ${ki(y)} ${y} L ${ka(y)} ${y} L ${ka(Y)} ${Y} L ${ki(Y)} ${Y} Z`} fill={`url(#${uid0})`} />
    {/* bekas tapak dan kerikil */}
    {Array.from({ length: 50 }, (_, k) => { const u = R(k, 11), yy = y + 10 + u * u * (Y - y), sk = 0.4 + (yy - y) / 300, x = lx + (R(k, 12) - 0.5) * (ka(yy) - ki(yy)) * 0.9; return <ellipse key={k} cx={x} cy={yy} rx={(3 + R(k, 13) * 5) * sk} ry={(1.5 + R(k, 14) * 2) * sk} fill="#0a0403" opacity={0.55} />; })}
    {/* genangan memantulkan pintu masjid yang bercahaya */}
    {[[lx - 30, y + 140, 70], [lx + 50, y + 300, 120]].map(([gx, gy2, rw], k) => <g key={k}>
      <ellipse cx={gx} cy={gy2} rx={rw} ry={rw * 0.16} fill="#3a1a10" opacity={0.9} />
      <rect x={gx - rw * 0.12 + 3 * sn(t * 1.4 + k)} y={gy2 - rw * 0.1} width={rw * 0.24} height={rw * 0.2} fill={HANGAT} opacity={0.45 * nyala(t, k + 20)} />
      <ellipse cx={gx} cy={gy2} rx={rw} ry={rw * 0.16} fill="none" stroke="#ff9e58" strokeWidth={1.5} opacity={0.25 + 0.1 * sn(t * 2 + k)} /></g>)}
    {rumput(-1)}{rumput(1)}{pagar(-1)}{pagar(1)}
  </g>);
};

/** pohon kampung: tajuk bulat rimbun (mangga/kapuk) dan pinang ramping, bergoyang pelan */
export const PohonKampung: React.FC<{ x0: number; x1: number; y: number; s?: number; c: string; t: number; seed?: number; n?: number }> = ({ x0, x1, y, s = 1, c, t, seed = 2, n = 9 }) => (<g>
  {Array.from({ length: n }, (_, i) => { const x = x0 + ((x1 - x0) * (i + R(i, seed) * 0.6)) / n, jenis = R(i, seed + 1);
    if (jenis > 0.7) { const h = (300 + R(i, seed + 2) * 160) * s, sw = 4 * sn(t * 0.7 + i) * s;
      return <g key={i}><path d={`M ${x} ${y} Q ${x + sw * 0.4} ${y - h * 0.5} ${x + sw} ${y - h}`} stroke={c} strokeWidth={7 * s} fill="none" />
        {[-2, -1, 0, 1, 2].map((k) => <path key={k} d={`M ${x + sw} ${y - h} q ${k * 12 * s} ${-14 * s} ${k * 24 * s} ${(Math.abs(k) * 16 + 6) * s}`} stroke={c} strokeWidth={6 * s} fill="none" />)}</g>; }
    const r = (60 + R(i, seed + 3) * 50) * s, h = (120 + R(i, seed + 4) * 80) * s, sw = 3 * sn(t * 0.6 + i * 1.3) * s;
    return <g key={i}><rect x={x - 7 * s} y={y - h} width={14 * s} height={h} fill={c} />
      {[0, 1, 2, 3, 4].map((k) => { const a = (k / 5) * Math.PI * 2 + i; return <circle key={k} cx={x + Math.cos(a) * r * 0.55 + sw} cy={y - h - r * 0.4 + Math.sin(a) * r * 0.35} r={r * (0.55 + 0.15 * R(k, i + seed))} fill={c} />; })}
      <circle cx={x + sw} cy={y - h - r * 0.7} r={r * 0.7} fill={c} /></g>; })}
</g>);

/** jamaah kecil berpeci dan bersarung berjalan ke masjid; kepala mengangguk, sarung berayun */
export const JamaahKecil: React.FC<{ x: number; y: number; s?: number; c: string; t: number; dir?: 1 | -1; seed?: number; anak?: boolean; mukena?: boolean }> = ({ x, y, s = 1, c, t, dir = 1, seed = 0, anak = false, mukena = false }) => {
  const ph = t * 1.7 * Math.PI * 2 + seed, ay = Math.sin(ph), bob = Math.abs(Math.cos(ph)) * 2, k = anak ? 0.72 : 1;
  const angguk = 4 * Math.sin(ph * 2) + 6 * sn(t * 0.5 + seed), kain = 3 * sn(t * 1.1 + seed);
  return (<g transform={`translate(${x} ${y}) scale(${dir * s * k} ${s * k})`}>
    <g transform={`translate(0 ${-bob})`}>
      {/* kaki: hanya pergelangan di bawah sarung */}
      <path d={`M -4 -26 L ${-4 + ay * 9} 0 M 4 -26 L ${4 - ay * 9} 0`} stroke={c} strokeWidth={7} strokeLinecap="round" />
      {mukena ? <path d={`M -15 -112 Q -26 -60 ${-24 + kain} -22 L ${24 + kain} -22 Q 26 -60 15 -112 Z`} fill={c} />
        : <><path d={`M -15 -64 L ${-18 + kain * 0.6} -22 L ${18 + kain} -22 L 15 -64 Z`} fill={c} /><path d="M -14 -110 L -15 -62 L 15 -62 L 14 -110 Q 0 -118 -14 -110 Z" fill={c} /></>}
      {/* lengan berayun */}
      {!mukena && <path d={`M 0 -104 L ${ay * -16} -70 M 0 -104 L ${ay * 16} -70`} stroke={c} strokeWidth={8} strokeLinecap="round" />}
      <g transform={`translate(2 -116) rotate(${angguk})`}>
        <ellipse cx={0} cy={-14} rx={11} ry={13} fill={c} />
        {mukena ? <path d="M -16 -4 Q -18 -34 0 -34 Q 18 -34 16 -4 Z" fill={c} /> : <rect x={-12} y={-36} width={24} height={14} rx={2} fill={c} />}
        {!mukena && <path d="M 8 -14 L 15 -11 L 9 -8" fill={c} />}
      </g>
      {!mukena && !anak && <path d={`M -6 -104 Q -20 -96 ${-26 + kain} -78`} stroke={c} strokeWidth={4} fill="none" />}
    </g>
  </g>);
};

/** kawanan kuntul pulang ke sarang, sayap putih kusam mengepak pelan */
export const Kuntul: React.FC<{ x: number; y: number; s?: number; t: number; c: string; seed?: number }> = ({ x, y, s = 1, t, c, seed = 0 }) => {
  const k = Math.sin(t * 5 + seed) * 18;
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M 0 0 Q -20 ${-k} -46 ${-k * 0.5 + 2} Q -24 6 0 4 Q 24 6 46 ${-k * 0.5 + 2} Q 20 ${-k} 0 0 Z`} fill={c} />
    <path d="M 0 2 Q 14 0 26 4 M 0 2 L -22 4" stroke={c} strokeWidth={3} fill="none" />
  </g>);
};
