import React from 'react';
import { R, sn, uid, mix, PalS, HITAM, W, H, Nyala, Sinar, kedip } from './alat';
// Latar dan benda tempat untuk "Kuburan di Belakang Rumah" (semua baru): langit malam berbulan sabit, bukit dan rimbun jauh,
// pohon nangka besar dengan buah menempel di batang, gundukan kubur kecil bernisan papan, lubang galian, rumah kayu dilihat
// dari kebun belakang, pagar bambu, rumpun pisang, rumput, kunang-kunang, dinding gedek, papan lantai, akar menjuntai.

/** Langit: gradasi 4 warna, bulan sabit (atau matahari) dengan pendar, bintang, awan tipis bergerak */
export const Langit: React.FC<{ pal: PalS; t: number; bulan?: [number, number] | null; matahari?: [number, number] | null; bintang?: number; awan?: number; r?: number }> = ({ pal, t, bulan = null, matahari = null, bintang = 0.6, awan = 1, r = 46 }) => {
  const id = uid(), [a, b, c, d] = pal.langit;
  return (<g>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="0.35" stopColor={b} /><stop offset="0.6" stopColor={c} /><stop offset="0.78" stopColor={d} /><stop offset="1" stopColor={d} /></linearGradient>
      <radialGradient id={id + 'g'}><stop offset="0" stopColor={pal.sumber} stopOpacity={0.6} /><stop offset="0.3" stopColor={pal.sinar} stopOpacity={0.22} /><stop offset="1" stopColor={pal.sinar} stopOpacity={0} /></radialGradient>
      <filter id={id + 'a'} x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation={16} /></filter></defs>
    <rect width={W} height={H} fill={`url(#${id})`} />
    {bintang > 0 && Array.from({ length: 70 }, (_, i) => <circle key={i} cx={R(i, 1) * W} cy={R(i, 2) * 800} r={0.8 + R(i, 3) * 1.6} fill="#f6e6c8" opacity={bintang * (0.2 + 0.5 * R(i, 4)) * (0.7 + 0.3 * sn(t * (1 + R(i, 5) * 2) + i))} />)}
    {bulan && <g><circle cx={bulan[0]} cy={bulan[1]} r={r * 5} fill={`url(#${id}g)`} />
      <circle cx={bulan[0]} cy={bulan[1]} r={r} fill={pal.sumber} /><circle cx={bulan[0] + r * 0.42} cy={bulan[1] - r * 0.18} r={r * 0.9} fill={b} opacity={0.94} />
      {[0, 1, 2].map((i) => <circle key={i} cx={bulan[0] - r * (0.5 - i * 0.18)} cy={bulan[1] + r * (0.1 + i * 0.2)} r={r * 0.08} fill="#b8a080" opacity={0.4} />)}</g>}
    {matahari && <g><circle cx={matahari[0]} cy={matahari[1]} r={r * 7} fill={`url(#${id}g)`} /><circle cx={matahari[0]} cy={matahari[1]} r={r} fill={pal.sumber} /></g>}
    {awan > 0 && <g filter={`url(#${id}a)`} opacity={0.5 * awan}>{[0, 1, 2, 3].map((i) => { const x = ((R(i, 7) * W + t * (5 + i * 3)) % (W + 600)) - 300; return <ellipse key={i} cx={x} cy={260 + i * 150 + R(i, 8) * 80} rx={260 + R(i, 9) * 200} ry={22 + R(i, 10) * 20} fill={i % 2 ? pal.lapis[1] : pal.kabut} />; })}</g>}
  </g>);
};

/** Bukit bergelombang dengan pucuk pohon kecil di punggungnya */
export const Bukit: React.FC<{ y: number; c: string; seed?: number; tinggi?: number }> = ({ y, c, seed = 0, tinggi = 160 }) => {
  const pts: string[] = []; for (let i = 0; i <= 24; i++) { const x = (i / 24) * (W + 200) - 100, h = tinggi * (0.4 + 0.4 * sn(i * 0.6 + seed) * sn(i * 0.23 + seed * 2) + 0.2 * R(i, seed)); pts.push(`${x} ${y - h}`); }
  const pohon = Array.from({ length: 16 }, (_, i) => { const x = R(i, seed + 3) * W, yy = y - tinggi * 0.5 - R(i, seed + 4) * tinggi * 0.35, s = 14 + R(i, seed + 5) * 22; return <path key={i} d={`M ${x - s} ${yy + 4} Q ${x - s * 0.3} ${yy - s * 1.4} ${x} ${yy - s * 1.9} Q ${x + s * 0.4} ${yy - s * 1.3} ${x + s} ${yy + 4} Z`} fill={c} />; });
  return (<g><path d={`M -100 ${y + 400} L ${pts.join(' L ')} L ${W + 100} ${y + 400} Z`} fill={c} />{pohon}</g>);
};

/** Rimbun pepohonan jauh: deret gumpalan daun dan batang kelapa, bergoyang pelan */
export const Rimbun: React.FC<{ y: number; c: string; t: number; seed?: number; tinggi?: number; x0?: number; x1?: number; n?: number }> = ({ y, c, t, seed = 0, tinggi = 200, x0 = -80, x1 = W + 80, n = 14 }) => (<g>
  <rect x={x0} y={y - 4} width={x1 - x0} height={420} fill={c} />
  {Array.from({ length: n }, (_, i) => { const x = mix(x0, x1, i / (n - 1)) + (R(i, seed) - 0.5) * 60, h = tinggi * (0.6 + 0.6 * R(i, seed + 1)), w = 60 + R(i, seed + 2) * 70, g = 4 * sn(t * 0.6 + i);
    return <g key={i}>{[0, 1, 2].map((j) => <ellipse key={j} cx={x + (j - 1) * w * 0.55 + g} cy={y - h * (0.55 + 0.15 * j) + 10 * R(i + j, 3)} rx={w * (0.75 - j * 0.12)} ry={h * (0.42 - j * 0.08)} fill={c} />)}</g>; })}
  {Array.from({ length: 3 }, (_, i) => { const x = mix(x0, x1, R(i, seed + 9)), h = tinggi * 2.2, g = 8 * sn(t * 0.5 + i);
    return <g key={'k' + i}><path d={`M ${x - 5} ${y} Q ${x + 10} ${y - h * 0.5} ${x + 16 + g} ${y - h}`} stroke={c} strokeWidth={10} fill="none" />{Array.from({ length: 7 }, (_, j) => { const a = -Math.PI / 2 + (j - 3) * 0.5 + 0.08 * sn(t + j); return <path key={j} d={`M ${x + 16 + g} ${y - h} Q ${x + 16 + g + Math.cos(a) * 60} ${y - h + Math.sin(a) * 40 - 20} ${x + 16 + g + Math.cos(a) * 110} ${y - h + Math.sin(a) * 70 + 30}`} stroke={c} strokeWidth={8} fill="none" />; })}</g>; })}
</g>);

/** Pohon nangka besar: batang tebal beralur dengan banir di pangkal, dahan bercabang, tajuk lebat dari gugus daun lonjong,
 *  buah nangka berduri menempel dan menggantung di batang. (x,y) = pangkal batang, s = skala (tinggi batang ~900 px pada s=1). */
export const Nangka: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; seed?: number; sorot?: string; arahSorot?: number; angin?: number }> = ({ x, y, s = 1, t, c = HITAM, seed = 0, sorot, arahSorot = 1, angin = 1 }) => {
  const g = (k: number) => angin * (6 * sn(t * 0.55 + k + seed) + 2.5 * sn(t * 1.4 + k * 2.1));
  const batang = 'M -150 0 C -110 -20 -80 -40 -78 -120 C -76 -300 -90 -480 -70 -640 C -60 -720 -40 -800 -30 -880 L 40 -880 C 46 -780 64 -700 80 -620 C 96 -470 86 -300 84 -130 C 86 -50 110 -16 160 0 Z';
  const dahan: [number, number, number, number, number][] = [[-50, -620, -340, -930, 32], [40, -660, 330, -980, 30], [-20, -820, -150, -1150, 26], [20, -840, 190, -1180, 24], [-60, -500, -420, -700, 22], [60, -540, 420, -760, 20]];
  const daun: React.ReactNode[] = [];
  for (let i = 0; i < 70; i++) { const a = R(i, seed + 1) * Math.PI * 2, rr = 300 + R(i, seed + 2) * 260, cx = Math.cos(a) * rr * 1.25, cy = -1020 + Math.sin(a) * rr * 0.6 - R(i, seed + 3) * 80, gx = g(i * 0.3) * (0.6 + (1020 + cy) / -800);
    daun.push(<ellipse key={i} cx={cx + gx} cy={cy} rx={70 + R(i, seed + 4) * 90} ry={40 + R(i, seed + 5) * 50} transform={`rotate(${(R(i, seed + 6) - 0.5) * 50} ${cx + gx} ${cy})`} fill={c} />); }
  const tepi: React.ReactNode[] = [];
  for (let i = 0; i < 46; i++) { const a = Math.PI + (i / 45) * Math.PI, cx = Math.cos(a) * 640, cy = -1040 + Math.sin(a) * 380 + 40, gx = g(i * 0.7) * 1.4, rot = (a * 180) / Math.PI + 90 + 10 * sn(t * 0.9 + i);
    tepi.push(<path key={i} transform={`translate(${cx + gx} ${cy}) rotate(${rot})`} d="M 0 0 C -18 -30 -14 -70 0 -92 C 14 -70 18 -30 0 0 Z" fill={c} />); }
  const buah: [number, number, number][] = [[-70, -420, 1], [76, -360, 0.9], [-60, -600, 0.8], [70, -560, 1.1], [0, -720, 0.7]];
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    {dahan.map(([x0, y0, x1, y1, w], i) => <path key={i} d={`M ${x0 - w} ${y0} Q ${(x0 + x1) / 2 + g(i) * 0.3} ${(y0 + y1) / 2 + 60} ${x1 + g(i)} ${y1} L ${x1 + g(i) + w * 0.4} ${y1 + 6} Q ${(x0 + x1) / 2 + 20} ${(y0 + y1) / 2 + 80} ${x0 + w} ${y0 + 30} Z`} fill={c} />)}
    {daun}{tepi}
    <path d={batang} fill={c} />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${-40 + i * 18} -40 C ${-46 + i * 20} -300 ${-36 + i * 18} -500 ${-20 + i * 12} -760`} stroke="#000" strokeOpacity={0.4} strokeWidth={3} fill="none" />)}
    {sorot && <path d="M 84 -130 C 86 -300 96 -470 80 -620" transform={`scale(${arahSorot} 1)`} stroke={sorot} strokeOpacity={0.45} strokeWidth={5} fill="none" />}
    {buah.map(([bx, by, k], i) => { const sw = 3 * sn(t * 0.9 + i); return <g key={i} transform={`translate(${bx + sw} ${by}) scale(${k})`}>
      <path d="M 0 -20 L 0 0" stroke={c} strokeWidth={8} />
      <ellipse cx={0} cy={60} rx={44} ry={70} fill={c} />
      {Array.from({ length: 10 }, (_, j) => <circle key={j} cx={(R(j, i) - 0.5) * 70} cy={20 + R(j, i + 3) * 90} r={3} fill="#000" opacity={0.5} />)}
      {sorot && <path d={`M ${arahSorot * 40} 20 Q ${arahSorot * 50} 60 ${arahSorot * 34} 110`} stroke={sorot} strokeOpacity={0.4} strokeWidth={3} fill="none" />}</g>; })}
    <path d="M -150 0 C -190 4 -230 10 -260 18 L 240 18 C 210 10 190 4 160 0 Z" fill={c} />
  </g>);
};

/** Gundukan kubur kecil (kubur bayi): tanah membukit, nisan papan kayu berpuncak bulat agak miring, rumput liar, kembang layu */
export const Kubur: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; seed?: number; baru?: boolean; sorot?: string }> = ({ x, y, s = 1, t, c = HITAM, seed = 0, baru = false, sorot }) => {
  const mir = (R(seed, 3) - 0.5) * 14;
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M -180 0 C -150 -70 -60 ${baru ? -110 : -84} 20 ${baru ? -100 : -80} C 100 -76 160 -50 190 0 Z`} fill={c} />
    {!baru && Array.from({ length: 22 }, (_, i) => { const xx = -170 + i * 16, hh = 14 + R(i, seed) * 34, ty = -Math.max(0, 80 * Math.sin(((xx + 180) / 370) * Math.PI)) + 4; return <path key={i} d={`M ${xx - 3} ${ty} L ${xx + 4 * sn(t * 1.1 + i)} ${ty - hh} L ${xx + 3} ${ty} Z`} fill={c} />; })}
    <g transform={`translate(-120 ${-50}) rotate(${mir})`}>
      <path d="M -26 0 L -26 -150 Q 0 -186 26 -150 L 26 0 Z" fill={c} />
      <path d="M -26 -112 L 26 -112" stroke="#000" strokeOpacity={0.5} strokeWidth={4} />
      {sorot && <path d="M 26 -150 L 26 0" stroke={sorot} strokeOpacity={0.5} strokeWidth={4} />}
    </g>
    {baru && Array.from({ length: 8 }, (_, i) => <circle key={i} cx={-100 + i * 30} cy={-60 - R(i, seed) * 40} r={6 + R(i, seed + 1) * 8} fill={c} />)}
  </g>);
};

/** Lubang galian persegi panjang dengan dinding tanah, gundukan tanah buangan di sisi, cangkul tertancap opsional */
export const Lubang: React.FC<{ x: number; y: number; s?: number; c?: string; tutup?: number; terang?: string }> = ({ x, y, s = 1, c = HITAM, tutup = 0, terang = '#5a2a16' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -190 0 L -160 -36 L 170 -36 L 200 0 Z" fill="#020101" />
    <path d="M -160 -36 L 170 -36 L 156 -26 L -148 -26 Z" fill={terang} opacity={0.6} />
    {tutup > 0 && <path d={`M -200 4 L -170 -40 L ${-170 + 340 * tutup} -40 L ${-200 + 400 * tutup} 4 Z`} fill={c} />}
    <path d="M 210 4 C 230 -60 300 -110 360 -100 C 420 -90 450 -40 470 4 Z" fill={c} />
    {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={240 + i * 24} cy={-30 - R(i, 2) * 60} r={8 + R(i, 3) * 10} fill={c} />)}
  </g>);

/** Rumah kayu dilihat dari kebun belakang: dinding papan vertikal, atap genteng berlapis, tritisan, pintu belakang (buka 0..1)
 *  dan jendela berterali yang memancarkan cahaya teplok; tiang dan amben bambu di emper. (x,y) = tengah dasar dinding. */
export const RumahKayu: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; buka?: number; lampu?: number; jendela?: boolean; balik?: boolean; seed?: number }> = ({ x, y, s = 1, t, c = HITAM, buka = 0, lampu = 1, jendela = true, balik = false, seed = 0 }) => {
  const id = uid(), k = kedip(t, seed + 2), terang = '#ffb460';
  return (<g transform={`translate(${x} ${y}) scale(${(balik ? -1 : 1) * s} ${s})`}>
    <defs><radialGradient id={id}><stop offset="0" stopColor="#ffd890" /><stop offset="0.6" stopColor="#ff9a40" /><stop offset="1" stopColor="#9a3a14" /></radialGradient></defs>
    {/* atap genteng: dua lapis dengan tritisan dan bubungan */}
    <path d="M -560 -560 L -380 -860 L 380 -860 L 560 -560 Z" fill={c} />
    <path d="M -600 -540 L -560 -580 L 560 -580 L 600 -540 Z" fill={c} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${-520 + i * 6} ${-600 - i * 34} L ${520 - i * 6} ${-600 - i * 34}`} stroke="#000" strokeOpacity={0.4} strokeWidth={3} />)}
    <rect x={-420} y={-560} width={840} height={560} fill={c} />
    {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M ${-420 + i * 40} -560 L ${-420 + i * 40} 0`} stroke="#000" strokeOpacity={0.45} strokeWidth={3} />)}
    {/* pintu belakang */}
    <rect x={-300} y={-400} width={170} height={400} fill="#020100" />
    {buka > 0 && <g><rect x={-300} y={-400} width={170 * buka} height={400} fill={`url(#${id})`} opacity={lampu * (0.85 + 0.15 * k)} />
      <path d={`M -300 0 L ${-300 + 170 * buka} 0 L ${-360 + 260 * buka} 200 L -520 200 Z`} fill={terang} opacity={0.18 * lampu * k} style={{ mixBlendMode: 'screen' }} /></g>}
    <path d={`M -130 -400 L ${-130 - 170 * (1 - buka * 0.9)} -400 L ${-130 - 170 * (1 - buka * 0.9)} 0 L -130 0 Z`} fill={c} transform={`skewY(${buka * 6})`} />
    {/* jendela berterali */}
    {jendela && <g><rect x={80} y={-430} width={200} height={180} fill={`url(#${id})`} opacity={lampu * (0.75 + 0.25 * k)} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={98 + i * 48} y={-430} width={12} height={180} fill={c} />)}
      <rect x={70} y={-440} width={220} height={200} fill="none" stroke={c} strokeWidth={18} />
      <Sinar x={180} y={-340} r={300} t={t} seed={seed + 2} op={0.6 * lampu} /></g>}
    {/* emper: tiang, amben bambu, gentong air */}
    <rect x={-540} y={-560} width={20} height={560} fill={c} /><rect x={520} y={-560} width={20} height={560} fill={c} />
    <path d="M 330 -120 L 500 -120 L 500 -104 L 330 -104 Z M 340 -104 L 346 0 L 352 0 L 356 -104 Z M 474 -104 L 480 0 L 486 0 L 490 -104 Z" fill={c} />
    <path d="M -480 0 C -500 -60 -490 -120 -440 -130 C -390 -120 -380 -60 -400 0 Z" fill={c} />
  </g>);
};

/** Pagar bambu sederhana: tiang dan dua palang, sebagian condong */
export const PagarBambu: React.FC<{ x0: number; x1: number; y: number; s?: number; c?: string; seed?: number }> = ({ x0, x1, y, s = 1, c = HITAM, seed = 0 }) => {
  const n = Math.max(2, Math.round((x1 - x0) / (70 * s)));
  return (<g>{Array.from({ length: n + 1 }, (_, i) => { const x = mix(x0, x1, i / n), h = 170 * s * (0.85 + 0.3 * R(i, seed)), mr = (R(i, seed + 1) - 0.5) * 8; return <rect key={i} x={x - 6 * s} y={y - h} width={12 * s} height={h} fill={c} transform={`rotate(${mr} ${x} ${y})`} />; })}
    <path d={`M ${x0} ${y - 120 * s} L ${x1} ${y - 116 * s}`} stroke={c} strokeWidth={10 * s} /><path d={`M ${x0} ${y - 60 * s} L ${x1} ${y - 64 * s}`} stroke={c} strokeWidth={10 * s} /></g>);
};

/** Rumpun pisang: batang semu dan daun lebar sobek-sobek yang melambai */
export const Pisang: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; seed?: number; angin?: number }> = ({ x, y, s = 1, t, c = HITAM, seed = 0, angin = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -24 0 L -16 -420 L 16 -420 L 24 0 Z" fill={c} />
    {Array.from({ length: 7 }, (_, i) => { const a = -150 + i * 50 + angin * 8 * sn(t * 0.8 + i + seed), L = 330 + R(i, seed) * 120, rad = (a * Math.PI) / 180, ex = Math.cos(rad) * L, ey = -420 + Math.sin(rad) * L * 0.6 + L * 0.3;
      const sob = Array.from({ length: 5 }, (_, j) => { const u = (j + 1) / 6; return `L ${ex * u + 16} ${-420 + (ey + 420) * u + 34}`; }).join(' ');
      return <path key={i} d={`M 0 -420 Q ${ex * 0.5} ${-470 + (ey + 420) * 0.3 - 60} ${ex} ${ey} ${sob} Z`} fill={c} />; })}
  </g>);

/** Rumput liar tinggi di tanah, ujung bergoyang */
export const Rumput: React.FC<{ x0: number; x1: number; y: number; c: string; t: number; h?: number; n?: number; seed?: number; angin?: number }> = ({ x0, x1, y, c, t, h = 70, n = 60, seed = 0, angin = 1 }) => (<g>
  {Array.from({ length: n }, (_, i) => { const x = mix(x0, x1, i / n) + R(i, seed) * 12, hh = h * (0.4 + R(i, seed + 1)), g = angin * (6 * sn(t * 1.1 + i * 0.4 + seed) + 3 * sn(t * 2.7 + i));
    return <path key={i} d={`M ${x - 4} ${y + 2} Q ${x + g * 0.3} ${y - hh * 0.6} ${x + g} ${y - hh} Q ${x + g * 0.2 + 2} ${y - hh * 0.5} ${x + 4} ${y + 2} Z`} fill={c} />; })}
</g>);

/** Kunang-kunang: titik cahaya hangat yang berkedip dan melayang pelan */
export const Kunang: React.FC<{ n?: number; t: number; x0: number; x1: number; y0: number; y1: number }> = ({ n = 10, t, x0, x1, y0, y1 }) => (<g style={{ mixBlendMode: 'screen' }}>
  {Array.from({ length: n }, (_, i) => { const x = mix(x0, x1, R(i, 31)) + 40 * sn(t * 0.3 + i), y = mix(y0, y1, R(i, 32)) + 30 * sn(t * 0.4 + i * 2), o = Math.max(0, sn(t * (1 + R(i, 33)) + i * 3)) ** 3;
    return <g key={i} opacity={o}><circle cx={x} cy={y} r={14} fill="#ffd080" opacity={0.25} /><circle cx={x} cy={y} r={3.2} fill="#fff0b8" /></g>; })}
</g>);

/** Dinding gedek (anyaman bambu) dengan cahaya dari satu titik */
export const Gedek: React.FC<{ x0?: number; y0?: number; x1?: number; y1?: number; c: string; garis?: string; t?: number }> = ({ x0 = 0, y0 = 0, x1 = W, y1 = H, c, garis = '#000' }) => {
  const id = uid(), s = 46;
  return (<g><defs><pattern id={id} width={s * 2} height={s * 2} patternUnits="userSpaceOnUse">
    <rect width={s * 2} height={s * 2} fill={c} />
    <path d={`M 0 ${s * 0.5} L ${s} ${s * 0.5} M ${s} ${s * 1.5} L ${s * 2} ${s * 1.5} M ${s * 0.5} ${s} L ${s * 0.5} ${s * 2} M ${s * 1.5} 0 L ${s * 1.5} ${s}`} stroke={garis} strokeOpacity={0.35} strokeWidth={s * 0.9} />
    <path d={`M 0 0 L ${s * 2} 0 M 0 ${s} L ${s * 2} ${s} M 0 0 L 0 ${s * 2} M ${s} 0 L ${s} ${s * 2}`} stroke={garis} strokeOpacity={0.5} strokeWidth={3} /></pattern></defs>
    <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={`url(#${id})`} /></g>);
};

/** Akar menjuntai dari langit-langit tanah, bergoyang pelan */
export const Akar: React.FC<{ x: number; y: number; L: number; t: number; c?: string; seed?: number }> = ({ x, y, L, t, c = HITAM, seed = 0 }) => {
  const g = 8 * sn(t * 0.5 + seed) + 3 * sn(t * 1.3 + seed);
  return (<g>{[0, 1, 2].map((j) => { const xx = x + (j - 1) * 14 * R(seed, j), LL = L * (0.6 + 0.4 * R(seed + j, 2)); return <path key={j} d={`M ${xx} ${y} C ${xx + 20 * R(seed, j + 4)} ${y + LL * 0.3} ${xx - 16 + g * 0.5} ${y + LL * 0.7} ${xx + g} ${y + LL}`} stroke={c} strokeWidth={(10 - j * 3) * (0.8 + R(seed, j))} fill="none" strokeLinecap="round" />; })}</g>);
};

/** Bayi dibedong kain bermotif, wajah kecil mengintip (dipakai untuk gendongan dan amben) */
export const Bedong: React.FC<{ x: number; y: number; s?: number; t: number; rot?: number; c?: string; terang?: string; wajah?: boolean }> = ({ x, y, s = 1, t, rot = 0, c = '#d8c09a', terang = '#ffcf8a', wajah = true }) => {
  const id = uid(), nap = 1 + 0.025 * sn(t * 2.4);
  return (<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={terang} stopOpacity={0.9} /><stop offset="0.5" stopColor={c} /><stop offset="1" stopColor="#3a2416" /></linearGradient></defs>
    <path d={`M -120 0 C -120 -50 -60 ${-64 * nap} 20 ${-60 * nap} C 90 -56 130 -30 130 0 C 130 40 80 ${60 * nap} 0 ${58 * nap} C -70 56 -120 40 -120 0 Z`} fill={`url(#${id})`} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-60 + i * 36} -50 Q ${-50 + i * 36} 0 ${-62 + i * 36} 50`} stroke="#5a3a22" strokeWidth={3} fill="none" opacity={0.5} />)}
    {wajah && <g><circle cx={96} cy={-4} r={40} fill="#3a2216" /><ellipse cx={104} cy={0} rx={30} ry={28} fill="#c8946a" /><ellipse cx={110} cy={-4} rx={22} ry={20} fill={terang} opacity={0.4} />
      <path d="M 96 -6 q 6 4 12 0 M 112 -6 q 5 4 10 0" stroke="#2a160c" strokeWidth={2.5} fill="none" /><path d="M 104 12 q 4 3 8 0" stroke="#7a3a2a" strokeWidth={2.5} fill="none" />
      <path d="M 70 -30 C 90 -56 130 -50 140 -20 L 128 -26 C 118 -40 92 -42 78 -22 Z" fill="#e8d2ae" /></g>}
  </g>);
};

/** Papan lantai kayu berpaku: deret papan dengan sambungan, paku berkarat; satu papan bisa terangkat (angkat 0..1) */
export const PapanLantai: React.FC<{ y0: number; y1: number; c: string; angkat?: number; xp?: number; t: number }> = ({ y0, y1, c, angkat = 0, xp = 540 }) => {
  const n = 9, w = W / (n - 2);
  return (<g>
    <rect x={0} y={y0} width={W} height={y1 - y0} fill={c} />
    {Array.from({ length: n }, (_, i) => { const x = -w + i * w; return <g key={i}><path d={`M ${x} ${y0} L ${x} ${y1}`} stroke="#000" strokeOpacity={0.6} strokeWidth={5} />
      {[0.2, 0.75].map((u, j) => <circle key={j} cx={x + w * 0.5} cy={mix(y0, y1, u)} r={5} fill="#1a0c06" />)}
      {Array.from({ length: 3 }, (_, j) => <path key={'s' + j} d={`M ${x + w * (0.2 + 0.3 * j)} ${y0 + 10} Q ${x + w * (0.25 + 0.3 * j)} ${(y0 + y1) / 2} ${x + w * (0.2 + 0.3 * j)} ${y1 - 10}`} stroke="#000" strokeOpacity={0.15} strokeWidth={2} fill="none" />)}</g>; })}
    {angkat > 0 && <g><rect x={xp - w / 2} y={y0} width={w} height={y1 - y0} fill="#010000" />
      <g transform={`translate(${xp - w / 2} ${y0}) rotate(${-70 * angkat}) translate(0 ${-20 * angkat})`}><rect x={0} y={0} width={w} height={y1 - y0} fill={c} /><rect x={0} y={0} width={w} height={y1 - y0} fill="#000" opacity={0.25 * angkat} /></g></g>}
  </g>);
};
void H; void Nyala;
