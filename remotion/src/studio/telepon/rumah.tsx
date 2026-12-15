import React from 'react';
import { W, H, R, sn, cl, mix, uid, kedip } from '../visual/alat';
import { Api, Pendar } from '../visual/cahaya';
import { hembus } from '../angin';
import { HITAM, halus } from './alam';

// RUMAH DAN BENDA BARU untuk video "Kedung 2: Telepon dari Jaka" (tidak mengambil aset video lain):
// rumah panggung Udin (luar), dinding gedek anyaman bambu, balai-balai bambu, tikar pandan, lampu cempor botol,
// HP layar sentuh murah, tirai pintu kamar, jendela kayu, ambang pintu rumah Jaka (kenangan), makam ibu Jaka,
// senter genggam.

type Pt = [number, number];

/** lampu cempor: botol kaca kecil berisi minyak, sumbu kain, api telanjang berkedip, asap tipis. (x, y) = alas botol */
export const Cempor: React.FC<{ x: number; y: number; s?: number; t: number; seed?: number; angin?: number; pendar?: number; c?: string; redup?: number }> = ({ x, y, s = 1, t, seed = 0, angin = 0, pendar = 1, c = HITAM, redup = 0 }) => {
  const id = uid('cp'), k = kedip(t, seed), a = angin + 0.12 * sn(t * 0.7 + seed);
  return (<g>
    {pendar > 0 && <Pendar x={x} y={y - 110 * s} r={760 * s * pendar * (1 - 0.6 * redup)} c="#ffaa58" t={t} seed={seed} />}
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs><linearGradient id={id} x1="-1" x2="1"><stop offset="0" stopColor="#ffe8b8" stopOpacity={0.1} /><stop offset="0.3" stopColor="#ffe8b8" stopOpacity={0.55 * k} /><stop offset="0.5" stopColor="#ffe8b8" stopOpacity={0.08} /><stop offset="1" stopColor="#ffe8b8" stopOpacity={0.2} /></linearGradient></defs>
      {/* botol bekas: badan bulat pipih, leher pendek, tutup kaleng */}
      <path d="M -34 0 C -46 -10 -48 -44 -30 -58 L -14 -66 L -12 -82 L 12 -82 L 14 -66 L 30 -58 C 48 -44 46 -10 34 0 Z" fill="#2a1608" opacity={0.9} />
      <path d="M -40 -26 C -38 -8 -30 0 -20 0 L 20 0 C 30 0 38 -8 40 -26 Z" fill="#7a3a10" opacity={0.75} />
      <path d="M -34 0 C -46 -10 -48 -44 -30 -58 L -14 -66 L -12 -82 L 12 -82 L 14 -66 L 30 -58 C 48 -44 46 -10 34 0 Z" fill={`url(#${id})`} />
      <path d="M -28 -50 Q -38 -30 -30 -10" stroke="#fff6dc" strokeOpacity={0.6 * k} strokeWidth={3} fill="none" />
      <path d="M -16 -82 L 16 -82 L 14 -92 L -14 -92 Z" fill={c} />
      <path d="M -3 -92 L -2 -104 L 2 -104 L 3 -92 Z" fill="#1a0a04" />
      {/* tatakan kaleng */}
      <ellipse cx={0} cy={2} rx={54} ry={9} fill={c} />
      {/* asap tipis meliuk */}
      {Array.from({ length: 5 }, (_, i) => { const u = ((t * 0.35 + i / 5) % 1); return <circle key={i} cx={a * 40 * u + 14 * sn(t * 1.6 + i * 2) * u} cy={-170 - 260 * u} r={6 + 22 * u} fill="#3a2a22" opacity={0.18 * (1 - u)} />; })}
    </g>
    <Api x={x} y={y - 104 * s} h={62 * s * (1 - 0.65 * redup)} t={t} seed={seed} angin={a} />
    {pendar > 0 && <Pendar x={x} y={y - 125 * s} r={120 * s} c="#fff0c4" t={t} seed={seed + 1} op={0.95 * (1 - 0.6 * redup)} />}
  </g>);
};

/** dinding gedek: anyaman bambu miring-silang yang disinari lampu di (lx, ly); tiang kayu, celah-celah */
export const Gedek: React.FC<{ lx: number; ly: number; t: number; seed?: number; r?: number; tiang?: number[]; op?: number }> = ({ lx, ly, t, seed = 0, r = 1100, tiang = [120, 960], op = 1 }) => {
  const id = uid('gd'), k = kedip(t, seed);
  return (<g opacity={op}>
    <defs>
      <radialGradient id={id} cx={lx} cy={ly} r={r * (0.98 + 0.02 * k)} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#f4c07a" /><stop offset="0.15" stopColor="#e8a660" /><stop offset="0.5" stopColor="#8a4a24" /><stop offset="1" stopColor="#2a120a" /></radialGradient>
      <pattern id={id + 'p'} width={64} height={64} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width={64} height={64} fill="none" />
        <rect x={0} y={2} width={30} height={28} fill="#000" opacity={0.18} /><rect x={32} y={34} width={30} height={28} fill="#000" opacity={0.18} />
        <rect x={32} y={2} width={28} height={28} fill="#fff" opacity={0.05} /><rect x={2} y={34} width={28} height={28} fill="#fff" opacity={0.05} />
        <path d="M 0 31 L 64 31 M 31 0 L 31 64" stroke="#1a0a04" strokeWidth={2.4} opacity={0.6} />
      </pattern>
    </defs>
    <rect width={W} height={H} fill={`url(#${id})`} />
    <rect width={W} height={H} fill={`url(#${id}p)`} />
    {/* reng bambu mendatar dan tiang kayu */}
    {[360, 980, 1600].map((y, i) => <rect key={i} x={-50} y={y} width={W + 100} height={26} fill="#1e0c06" opacity={0.75} />)}
    {tiang.map((x, i) => <g key={i}><rect x={x - 34} y={-50} width={68} height={H + 100} fill="#140804" /><rect x={x - 34 + (lx > x ? 56 : 0)} y={-50} width={12} height={H + 100} fill="#ffc27a" opacity={0.18} /></g>)}
    {Array.from({ length: 14 }, (_, i) => <rect key={`c${i}`} x={R(i, seed) * W} y={R(i, seed + 1) * H} width={3} height={18 + 30 * R(i, seed + 2)} fill="#050201" opacity={0.6} transform={`rotate(45 ${R(i, seed) * W} ${R(i, seed + 1) * H})`} />)}
  </g>);
};

/** balai-balai bambu (amben): (x, y) = kiri depan alas; w lebar; dilihat agak dari depan */
export const Balai: React.FC<{ x: number; y: number; w: number; s?: number; c?: string; lx?: number; tikar?: boolean }> = ({ x, y, w, s = 1, c = HITAM, lx = x, tikar = true }) => {
  const tb = 26 * s, tk = 220 * s;
  return (<g fill={c}>
    {[0, 0.5, 1].map((u, i) => <rect key={i} x={x + u * (w - 34 * s)} y={y} width={34 * s} height={tk} />)}
    <rect x={x - 10 * s} y={y - tb} width={w + 20 * s} height={tb} />
    <rect x={x + 40 * s} y={y + tk * 0.62} width={w - 80 * s} height={14 * s} />
    {Array.from({ length: Math.round(w / (22 * s)) }, (_, i) => <path key={i} d={`M ${x - 10 * s + i * 22 * s} ${y - tb} l 0 ${tb}`} stroke="#000" strokeOpacity={0.5} strokeWidth={2} />)}
    <path d={`M ${x - 10 * s} ${y - tb} L ${x + w + 10 * s} ${y - tb}`} stroke="#ffc27a" strokeOpacity={0.35} strokeWidth={4 * s} transform={`translate(${lx > x + w / 2 ? 3 : -3} 0)`} />
    {tikar && <g><path d={`M ${x + 20 * s} ${y - tb} L ${x + w - 30 * s} ${y - tb} L ${x + w - 10 * s} ${y - tb - 8 * s} L ${x + 40 * s} ${y - tb - 8 * s} Z`} fill="#3a1c0c" />
      <path d={`M ${x + w - 30 * s} ${y - tb} q ${20 * s} ${10 * s} ${10 * s} ${46 * s}`} stroke="#3a1c0c" strokeWidth={10 * s} fill="none" /></g>}
  </g>);
};

/**
 * HP layar sentuh murah dilihat dari depan. (x, y) = tengah, s = skala (s = 1: tinggi 300), rot derajat.
 * layar: 'panggil' (nama JAKA berkedip, tombol hijau-merah), 'bicara' (durasi berjalan), 'akhir' (Panggilan berakhir), 'mati'.
 * getar 0..1 = bergetar. Cahaya layar dingin redup, bukan sumber hangat.
 */
export const HP: React.FC<{ x: number; y: number; s?: number; rot?: number; t: number; layar?: 'panggil' | 'bicara' | 'akhir' | 'mati'; getar?: number; detik?: number; c?: string; pendar?: number }> = ({ x, y, s = 1, rot = 0, t, layar = 'panggil', getar = 0, detik = 0, c = '#0c0808', pendar = 1 }) => {
  const id = uid('hp'), gx = getar * 5 * sn(t * 90), gy = getar * 3 * sn(t * 77 + 1), nyala = layar !== 'mati';
  const kedipL = layar === 'panggil' ? 0.75 + 0.25 * sn(t * 6) : 1;
  const mm = Math.floor(detik / 60), ss = Math.floor(detik % 60).toString().padStart(2, '0');
  return (<g transform={`translate(${x + gx} ${y + gy}) rotate(${rot + getar * 1.5 * sn(t * 60)}) scale(${s})`}>
    <defs><linearGradient id={id} x1="0" y1="-140" x2="0" y2="140" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#1c3048" /><stop offset="1" stopColor="#0a1420" /></linearGradient></defs>
    <defs><radialGradient id={id + 'r'}><stop offset="0" stopColor="#8ab4e0" stopOpacity={0.5} /><stop offset="0.5" stopColor="#8ab4e0" stopOpacity={0.15} /><stop offset="1" stopColor="#8ab4e0" stopOpacity={0} /></radialGradient></defs>
    {nyala && pendar > 0 && <ellipse cx={0} cy={0} rx={300} ry={380} fill={`url(#${id}r)`} opacity={0.5 * pendar * kedipL} style={{ mixBlendMode: 'screen' }} />}
    <rect x={-78} y={-150} width={156} height={300} rx={20} fill={c} />
    <rect x={-78} y={-150} width={156} height={300} rx={20} fill="none" stroke="#ffcf90" strokeOpacity={0.4} strokeWidth={3} />
    <rect x={-68} y={-132} width={136} height={256} rx={8} fill={nyala ? `url(#${id})` : '#050508'} />
    <circle cx={0} cy={-141} r={3} fill="#222" />
    {nyala && <g fontFamily="Alg, 'Alegreya Sans', sans-serif" textAnchor="middle" opacity={kedipL}>
      {layar === 'panggil' && <g>
        <text x={0} y={-92} fontSize={13} fill="#c8d8ec" letterSpacing={1}>Panggilan masuk</text>
        <circle cx={0} cy={-38} r={30} fill="#3a5068" /><circle cx={0} cy={-48} r={11} fill="#a8bcd4" /><path d="M -20 -18 Q 0 -40 20 -18 Z" fill="#a8bcd4" />
        <text x={0} y={18} fontSize={30} fill="#f2f6fa" fontWeight={600}>JAKA</text>
        <text x={0} y={40} fontSize={11} fill="#9ab0c8">Seluler</text>
        <circle cx={-34} cy={92} r={17} fill="#3cb860" /><circle cx={34} cy={92} r={17} fill="#d84838" />
        <path d={`M -42 92 q 8 -10 16 0`} stroke="#fff" strokeWidth={3} fill="none" transform={`rotate(${-20 + 10 * sn(t * 12)} -34 92)`} />
        <path d="M 26 95 q 8 -8 16 0" stroke="#fff" strokeWidth={3} fill="none" />
      </g>}
      {layar === 'bicara' && <g>
        <text x={0} y={-60} fontSize={30} fill="#f2f6fa" fontWeight={600}>JAKA</text>
        <text x={0} y={-34} fontSize={14} fill="#9ad0a0">{`${mm}:${ss}`}</text>
        <circle cx={0} cy={92} r={17} fill="#d84838" />
      </g>}
      {layar === 'akhir' && <g>
        <text x={0} y={-60} fontSize={30} fill="#f2f6fa" fontWeight={600}>JAKA</text>
        <text x={0} y={-30} fontSize={15} fill="#e88070">Panggilan berakhir</text>
        <text x={0} y={-10} fontSize={13} fill="#9ab0c8">{`${mm}:${ss}`}</text>
      </g>}
    </g>}
    {nyala && <rect x={-68} y={-132} width={136} height={256} rx={8} fill="#fff" opacity={0.05} />}
    <path d="M -60 -120 L -20 -132" stroke="#fff" strokeOpacity={0.15} strokeWidth={6} />
  </g>);
};

/** tirai kain di ambang pintu kamar, bergoyang pelan (atau tersibak oleh angin u) */
export const Tirai: React.FC<{ x: number; y: number; w: number; h: number; t: number; c?: string; kuat?: number; sibak?: number; seed?: number; lx?: number }> = ({ x, y, w, h, t, c = '#3a160c', kuat = 0.2, sibak = 0, seed = 0, lx }) => (
  <g>
    <rect x={x - 20} y={y - 20} width={w + 40} height={20} fill={HITAM} />
    <path d={`M ${x - 30} ${y - 10} L ${x + w + 30} ${y - 10}`} stroke={HITAM} strokeWidth={10} />
    {Array.from({ length: 7 }, (_, i) => {
      const u = i / 6, x0 = x + u * w, sw = (hembus(t, x0, kuat, seed + i) * 30 + sibak * 80 * u) * 1;
      return <path key={i} d={`M ${x0 - w / 14} ${y} L ${x0 + w / 14} ${y} Q ${x0 + w / 14 + sw * 0.6} ${y + h * 0.6} ${x0 + w / 14 + sw} ${y + h} L ${x0 - w / 14 + sw} ${y + h + 6 * sn(i)} Q ${x0 - w / 14 + sw * 0.6} ${y + h * 0.6} ${x0 - w / 14} ${y} Z`} fill={c} stroke="#000" strokeOpacity={0.4} strokeWidth={2} />;
    })}
    {lx !== undefined && <rect x={x} y={y} width={w} height={h} fill="#ffb46a" opacity={0.08} />}
  </g>);

/** rumah panggung Udin dari luar: tiang, tangga bambu, dinding gedek, atap ijuk/genteng, jendela kayu yang menyala */
export const RumahPanggung: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; jendela?: number; pintu?: number; seed?: number }> = ({ x, y, s = 1, t, c = HITAM, jendela = 1, pintu = 0 }) => {
  const k = kedip(t, 4);
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    {jendela > 0 && <Pendar x={140} y={-470} r={520} c="#ffaa58" t={t} op={0.9 * jendela} />}
    {/* tiang dan kolong */}
    {[-300, -120, 60, 240, 380].map((px, i) => <rect key={i} x={px} y={-260} width={30} height={260} fill={c} />)}
    <path d="M -300 -40 L 410 -40" stroke={c} strokeWidth={10} />
    {/* badan rumah */}
    <rect x={-330} y={-640} width={760} height={390} fill={c} />
    {/* jendela menyala dengan jeruji kayu */}
    <rect x={60} y={-560} width={170} height={170} fill="#ffc070" opacity={jendela * (0.85 + 0.15 * k)} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={70 + i * 46} y={-560} width={10} height={170} fill={c} />)}
    <rect x={56} y={-480} width={178} height={10} fill={c} />
    {/* daun jendela terbuka */}
    <path d="M 60 -565 L 10 -585 L 10 -375 L 60 -385 Z" fill={c} />
    {/* pintu (terbuka = pintu > 0) */}
    <rect x={-220} y={-580} width={140} height={330} fill={pintu > 0 ? '#ffb468' : c} opacity={pintu > 0 ? 0.85 * pintu : 1} />
    {pintu > 0 && <path d={`M -80 -580 L ${-80 + 90 * pintu} -600 L ${-80 + 90 * pintu} -230 L -80 -250 Z`} fill={c} />}
    {/* tangga bambu */}
    <path d="M -230 -250 L -290 0 M -90 -250 L -150 0" stroke={c} strokeWidth={14} />
    {[0.2, 0.45, 0.7].map((u, i) => <path key={i} d={`M ${mix(-230, -290, u)} ${-250 + 250 * u} L ${mix(-90, -150, u)} ${-250 + 250 * u}`} stroke={c} strokeWidth={10} />)}
    {/* atap pelana, ujung ijuk berjumbai */}
    <path d="M -420 -620 L 60 -900 L 520 -620 L 480 -600 L 60 -860 L -380 -600 Z" fill={c} />
    <path d="M -380 -600 L 60 -860 L 480 -600 L 430 -640 L 60 -880 L -330 -640 Z" fill={c} />
    {Array.from({ length: 34 }, (_, i) => { const u = i / 33, px = mix(-420, 520, u), py = u < 0.51 ? mix(-620, -900, u / 0.51) : mix(-900, -620, (u - 0.51) / 0.49); return <path key={i} d={`M ${px} ${py + 10} l ${3 * sn(t + i)} ${16 + 10 * R(i, 2)}`} stroke={c} strokeWidth={5} />; })}
  </g>);
};

/** ambang pintu rumah Jaka dari dalam (kenangan): kusen kayu, daun pintu terbuka ke dalam, malam di luar */
export const AmbangPintu: React.FC<{ x: number; y: number; w: number; h: number; buka?: number; c?: string; t: number }> = ({ x, y, w, h, buka = 1, c = HITAM, t }) => (
  <g>
    <rect x={x - 40} y={y - h - 40} width={w + 80} height={40} fill={c} />
    <rect x={x - 40} y={y - h - 40} width={40} height={h + 40} fill={c} /><rect x={x + w} y={y - h - 40} width={40} height={h + 40} fill={c} />
    {/* daun pintu terbuka ke dalam (ke arah kamera): trapesium sempit di sisi kanan, ujung dekat lebih tinggi */}
    <path d={`M ${x + w + 40} ${y - h - 10} L ${x + w + 40 + w * 0.32 * buka} ${y - h - 120 * buka} L ${x + w + 40 + w * 0.32 * buka} ${y + 110 * buka} L ${x + w + 40} ${y} Z`} fill={c} transform={`skewY(${0.4 * sn(t * 0.8)})`} />
    <rect x={x - 80} y={y} width={w + 160} height={30} fill={c} />
  </g>);

/** makam: gundukan tanah, nisan kayu berukir (sudah lapuk), kain putih terikat yang tertiup pelan */
export const Makam: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; lx?: number }> = ({ x, y, s = 1, t, c = HITAM, lx = x }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -420 0 Q -300 -110 0 -120 Q 300 -110 420 0 Z" fill={c} />
    {Array.from({ length: 16 }, (_, i) => <ellipse key={i} cx={-300 + 600 * R(i, 4)} cy={-40 - 50 * R(i, 5)} rx={14} ry={6} fill="#2a1a10" />)}
    {/* nisan kepala dan kaki */}
    {[[-300, 1.15], [320, 0.85]].map(([nx, ns], i) => <g key={i} transform={`translate(${nx} -70) scale(${ns})`}>
      <path d="M -50 0 L -50 -260 Q -50 -320 0 -340 Q 50 -320 50 -260 L 50 0 Z" fill={c} />
      <path d="M -30 -280 Q 0 -310 30 -280 M -30 -200 L 30 -200 M -30 -160 L 30 -160" stroke="#000" strokeWidth={4} fill="none" />
      <path d={`M ${lx > x ? 50 : -50} -250 L ${lx > x ? 50 : -50} -10`} stroke="#ffd8a0" strokeOpacity={0.5} strokeWidth={6} />
      {i === 0 && <path d={`M -54 -230 L 54 -230 L 54 -200 L -54 -200 Z M 54 -220 q ${40 + 10 * sn(t * 2)} 20 ${60 + 14 * sn(t * 1.6)} ${70}`} fill="#e8e0d0" stroke="#e8e0d0" strokeWidth={8} opacity={0.85} />}
    </g>)}
  </g>);

/** senter genggam: badan logam beralur, kepala lebar, lensa menyala. (x, y) = lensa, arah derajat (0 = kanan) */
export const Senter: React.FC<{ x: number; y: number; arah: number; s?: number; c?: string; nyala?: number; t: number }> = ({ x, y, arah, s = 1, c = HITAM, nyala = 1, t }) => (
  <g transform={`translate(${x} ${y}) rotate(${arah}) scale(${s})`}>
    <path d="M -230 -22 L -70 -22 L -30 -40 L 0 -40 L 0 40 L -30 40 L -70 22 L -230 22 Q -244 0 -230 -22 Z" fill={c} />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${-210 + i * 20} -22 l 0 44`} stroke="#000" strokeOpacity={0.5} strokeWidth={4} />)}
    <rect x={-160} y={-30} width={30} height={10} rx={3} fill={c} />
    <path d="M -220 -20 L -80 -20" stroke="#ffd89a" strokeOpacity={0.35} strokeWidth={3} />
    {nyala > 0 && <g><ellipse cx={0} cy={0} rx={10} ry={38} fill="#fff8e0" opacity={nyala} /><ellipse cx={0} cy={0} rx={30} ry={70} fill="#ffe0a0" opacity={0.35 * nyala * (0.9 + 0.1 * sn(t * 9))} style={{ mixBlendMode: 'screen' }} /></g>}
  </g>);

export const _p: Pt = [0, 0];
export { halus as halusR, cl as clR };
