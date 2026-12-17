import React from 'react';
import { W, H, R, sn, cl, mix, uid, kedip, angin as anginT } from '../visual/alat';
import { Api, Pendar, Layar, type Suasana } from '../visual/cahaya';
import { HITAM, halus, Asap } from './alam';

// RUMAH DAN BENDA BARU untuk video "Sate Gagak": rumah panggung Sunda beratap julang ngapak dengan bubungan dan capit gunting,
// kamar berdinding bilik anyaman, dipan bambu dan kasur, jendela berjeruji dengan gorden, kursi kayu, mangkuk bubur, gelas,
// anglo tanah liat dengan bara dan sate, warung bambu dengan lampu gantung, tungku dapur, bak mandi, daun pisang, piring.
// Semua digambar baru di file ini. (x, y) = tengah bawah kecuali disebut lain.

type Pt = [number, number];
const TEPI = '#ffc27a';

/** titik bubungan rumah panggung (tempat gagak bertengger), dalam koordinat layar */
export const bubungan = (x: number, y: number, s: number) => ({ x0: x - 300 * s, x1: x + 300 * s, y: y - 790 * s });
/** titik jendela rumah panggung (tengah kaca) */
export const titikJendela = (x: number, y: number, s: number): Pt => [x + 190 * s, y - 330 * s];

/** rumah panggung Sunda tampak depan sisi panjang: kolong bertiang di atas umpak batu, dinding bilik, jendela, pintu,
 *  tangga, atap julang ngapak (ujung atap melebar seperti sayap), bubungan lurus dengan capit gunting di kedua ujungnya. */
export const RumahPanggung: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; tepi?: string; jendela?: number; pintu?: number; gorden?: number; isiJendela?: React.ReactNode }> = ({ x, y, s = 1, t, c = HITAM, tepi = TEPI, jendela = 1, pintu = 0, gorden = 1, isiJendela }) => {
  const k = kedip(t, 3), id = uid('rp'), a = anginT(t, 5);
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* kolong: tiang di atas umpak batu */}
    {[-360, -180, 0, 180, 360].map((px, i) => <g key={i} fill={c}><path d={`M ${px - 26} 0 L ${px + 26} 0 L ${px + 18} -30 L ${px - 18} -30 Z`} /><rect x={px - 11} y={-150} width={22} height={124} /></g>)}
    <path d="M -380 -110 L 380 -110" stroke={c} strokeWidth={8} />
    <rect x={-410} y={-152} width={820} height={26} fill={c} />
    {/* dinding bilik */}
    <rect x={-390} y={-488} width={780} height={340} fill={c} />
    {Array.from({ length: 26 }, (_, i) => <path key={i} d={`M ${-380 + i * 30} -484 l 20 330`} stroke={tepi} strokeOpacity={0.05} strokeWidth={2} />)}
    {[-390, -20, 390].map((px) => <rect key={px} x={px - 10} y={-488} width={20} height={340} fill="#000" opacity={0.4} />)}
    {/* jendela menyala: satu-satunya sumber hangat rumah di senja/malam */}
    <g>
      <defs><radialGradient id={id} cx="0.5" cy="0.55" r="0.7"><stop offset="0" stopColor="#ffe2a0" /><stop offset="0.6" stopColor="#ffa24e" /><stop offset="1" stopColor="#a24418" /></radialGradient>
        <clipPath id={id + 'c'}><rect x={110} y={-410} width={160} height={150} /></clipPath></defs>
      <rect x={110} y={-410} width={160} height={150} fill={`url(#${id})`} opacity={jendela * (0.85 + 0.15 * k)} />
      {isiJendela && <g clipPath={`url(#${id}c)`}>{isiJendela}</g>}
      {/* gorden setengah tersibak berkibar */}
      <path d={`M 110 -410 L 160 -410 Q ${150 + 10 * a * gorden + 4 * sn(t * 1.4)} -340 ${140 + 16 * a * gorden} -262 L 110 -262 Z`} fill={c} opacity={0.92} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={124 + i * 30} y={-410} width={6} height={150} fill={c} />)}
      <rect x={100} y={-420} width={180} height={12} fill={c} /><rect x={100} y={-262} width={180} height={14} fill={c} />
      {jendela > 0 && <Pendar x={190} y={-335} r={260} c="#ffae5c" t={t} seed={3} op={0.55 * jendela} />}
    </g>
    {/* pintu */}
    <rect x={-230} y={-430} width={120} height={282} fill={pintu > 0 ? '#ffb664' : c} opacity={pintu > 0 ? 0.35 + 0.6 * pintu * (0.85 + 0.15 * k) : 1} />
    {pintu > 0 && <path d={`M -230 -430 L ${-230 - 70 * pintu} -420 L ${-230 - 70 * pintu} -150 L -230 -148 Z`} fill={c} />}
    <rect x={-240} y={-440} width={140} height={14} fill={c} /><rect x={-240} y={-440} width={12} height={292} fill={c} /><rect x={-112} y={-440} width={12} height={292} fill={c} />
    {/* tangga kayu ke pintu */}
    <g stroke={c} strokeWidth={10}><path d="M -250 -140 L -300 0 M -110 -140 L -150 0" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-256 - i * 12} ${-110 + i * 30} L ${-116 - i * 10} ${-110 + i * 30}`} />)}</g>
    {/* atap julang ngapak */}
    <path d="M -600 -436 L -470 -500 L -300 -790 L 300 -790 L 470 -500 L 600 -436 L 560 -432 L 460 -470 L -460 -470 L -560 -432 Z" fill={c} />
    {Array.from({ length: 9 }, (_, i) => { const yy = -500 + i * -32, hx = mix(470, 300, (i + 1) / 10); return <path key={i} d={`M ${-hx} ${yy} L ${hx} ${yy}`} stroke={tepi} strokeOpacity={0.07} strokeWidth={3} />; })}
    <path d="M -600 -436 L -470 -500 L -300 -790 L 300 -790 L 470 -500 L 600 -436" stroke={tepi} strokeOpacity={0.35} strokeWidth={4} fill="none" />
    {/* bubungan dan capit gunting */}
    <rect x={-310} y={-800} width={620} height={16} fill={c} />
    <path d="M -300 -790 L -350 -880 M -300 -790 L -250 -880 M 300 -790 L 250 -880 M 300 -790 L 350 -880" stroke={c} strokeWidth={14} strokeLinecap="round" />
    <path d="M -310 -800 L 310 -800" stroke={tepi} strokeOpacity={0.5} strokeWidth={3} />
  </g>);
};

/** dinding bilik anyaman bambu di dalam kamar, disinari satu lampu di (lx, ly): anyaman tampak dekat lampu, tenggelam ke gelap */
export const DindingBilik: React.FC<{ su: Suasana; lx: number; ly: number; t: number; r?: number; lantai?: number; seed?: number; tiang?: number[] }> = ({ su, lx, ly, t, r = 1300, lantai, seed = 0, tiang = [] }) => {
  const id = uid('db');
  return (<g>
    <Layar su={su} lx={lx} ly={ly} r={r} t={t} seed={seed} lantai={lantai} />
    <defs>
      <pattern id={id} x={0} y={0} width={36} height={36} patternUnits="userSpaceOnUse">
        <path d="M 0 9 L 18 9 M 18 27 L 36 27 M 9 0 L 9 18 M 27 18 L 27 36" stroke="#2a1006" strokeWidth={5} strokeOpacity={0.55} />
        <path d="M 0 7 L 18 7 M 18 25 L 36 25" stroke="#ffd8a0" strokeWidth={1.5} strokeOpacity={0.35} />
      </pattern>
      <radialGradient id={id + 'm'} cx={lx} cy={ly} r={r * 0.8} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#fff" stopOpacity={0.9} /><stop offset="1" stopColor="#fff" stopOpacity={0.1} /></radialGradient>
      <mask id={id + 'k'}><rect width={W} height={H} fill={`url(#${id}m)`} /></mask>
    </defs>
    <rect width={W} height={lantai ?? H} fill={`url(#${id})`} mask={`url(#${id}k)`} />
    {tiang.map((tx, i) => <g key={i}><rect x={tx - 26} y={0} width={52} height={lantai ?? H} fill="#120603" /><rect x={tx + (tx < lx ? 18 : -26)} y={0} width={8} height={lantai ?? H} fill={TEPI} opacity={0.25} /></g>)}
  </g>);
};

/** dipan bambu dengan kasur kapuk tipis dan bantal; (x, y) = tengah lantai di bawah dipan, w lebar */
export const Dipan: React.FC<{ x: number; y: number; w?: number; s?: number; c?: string; tepi?: string; kasur?: boolean; bantal?: boolean; kusut?: number; lx?: number }> = ({ x, y, w = 900, s = 1, c = HITAM, tepi = TEPI, kasur = true, bantal = true, kusut = 0, lx = 0 }) => {
  const sl = lx < x ? -1 : 1;
  return (<g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
    {[-w / 2 + 20, w / 2 - 40].map((px) => <rect key={px} x={px} y={-240} width={22} height={240} />)}
    <rect x={-w / 2} y={-250} width={w} height={28} />
    {Array.from({ length: Math.floor(w / 46) }, (_, i) => <path key={i} d={`M ${-w / 2 + 20 + i * 46} -222 L ${-w / 2 + 20 + i * 46} -150`} stroke={c} strokeWidth={10} />)}
    <rect x={-w / 2} y={-160} width={w} height={14} />
    <path d={`M ${-w / 2} -250 L ${w / 2} -250`} stroke={tepi} strokeOpacity={0.45} strokeWidth={3} />
    {kasur && <path d={halus([[-w / 2 + 6, -250], [-w / 2 + 10, -300], [-w / 2 + 60, -312 - 10 * kusut], [0, -306 + 14 * kusut], [w / 2 - 60, -310], [w / 2 - 6, -296], [w / 2 - 6, -250]])} />}
    {kasur && <path d={`M ${-w / 2 + 40} -310 Q 0 ${-318 + 10 * kusut} ${w / 2 - 40} -308`} stroke={tepi} strokeOpacity={0.4} strokeWidth={3} fill="none" />}
    {kasur && kusut > 0 && [0, 1, 2].map((i) => <path key={i} d={`M ${-120 + i * 110} -300 q 30 ${-10 - 8 * i} 70 4`} stroke={tepi} strokeOpacity={0.3} strokeWidth={3} fill="none" />)}
    {bantal && <g><path d={halus([[-w / 2 + 30, -300], [-w / 2 + 40, -350], [-w / 2 + 200, -356], [-w / 2 + 210, -306]])} /><path d={`M ${-w / 2 + 40} -350 Q ${-w / 2 + 120} -364 ${-w / 2 + 200} -354`} stroke={tepi} strokeOpacity={0.45} strokeWidth={3} fill="none" /></g>}
    <path d={`M ${sl * w / 2} -250 L ${sl * w / 2} 0`} stroke={tepi} strokeOpacity={0.25} strokeWidth={3} />
  </g>);
};

/** jendela kayu berjeruji di dinding dalam, gorden kain berkibar. luar = isi pemandangan di balik jendela (terpotong bingkai). (x, y) = tengah */
export const JendelaJeruji: React.FC<{ x: number; y: number; w?: number; h?: number; t: number; c?: string; tepi?: string; luar?: React.ReactNode; gorden?: number; jeruji?: number; buka?: boolean }> = ({ x, y, w = 360, h = 460, t, c = HITAM, tepi = TEPI, luar, gorden = 1, jeruji = 4, buka = false }) => {
  const id = uid('jj'), a = anginT(t, 9) * gorden, sw = (14 * sn(t * 1.2) + 40 * a) * gorden;
  return (<g>
    <defs><clipPath id={id}><rect x={x - w / 2} y={y - h / 2} width={w} height={h} /></clipPath></defs>
    <g clipPath={`url(#${id})`}>{luar}</g>
    {!buka && Array.from({ length: jeruji }, (_, i) => { const px = x - w / 2 + (i + 1) * w / (jeruji + 1); return <g key={i}><rect x={px - 9} y={y - h / 2} width={18} height={h} fill={c} /><rect x={px - 9} y={y - h / 2} width={3} height={h} fill={tepi} opacity={0.3} /></g>; })}
    <path d={`M ${x - w / 2 - 30} ${y - h / 2 - 30} L ${x + w / 2 + 30} ${y - h / 2 - 30} L ${x + w / 2 + 30} ${y + h / 2 + 34} L ${x - w / 2 - 30} ${y + h / 2 + 34} Z M ${x - w / 2} ${y - h / 2} L ${x - w / 2} ${y + h / 2} L ${x + w / 2} ${y + h / 2} L ${x + w / 2} ${y - h / 2} Z`} fill={c} fillRule="evenodd" />
    <path d={`M ${x - w / 2 - 30} ${y + h / 2 + 34} L ${x + w / 2 + 30} ${y + h / 2 + 34}`} stroke={tepi} strokeOpacity={0.4} strokeWidth={4} />
    {/* gorden di sisi kiri, ujung bawah berkibar ke dalam */}
    <path d={`M ${x - w / 2 - 10} ${y - h / 2 - 20} L ${x - w / 2 + w * 0.32} ${y - h / 2 - 20} Q ${x - w / 2 + w * 0.26 + sw * 0.5} ${y} ${x - w / 2 + w * 0.2 + sw} ${y + h / 2 + 10} L ${x - w / 2 - 10} ${y + h / 2 + 10} Z`} fill={c} opacity={0.94} />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${x - w / 2 + 20 + i * 30} ${y - h / 2} Q ${x - w / 2 + 16 + i * 26 + sw * 0.4} ${y} ${x - w / 2 + 10 + i * 22 + sw * 0.8} ${y + h / 2}`} stroke={tepi} strokeOpacity={0.18} strokeWidth={3} fill="none" />)}
  </g>);
};

/** kursi kayu tampak samping menghadap kanan (dudukan di y - 260s) */
export const Kursi: React.FC<{ x: number; y: number; s?: number; c?: string; tepi?: string; dir?: 1 | -1 }> = ({ x, y, s = 1, c = HITAM, tepi = TEPI, dir = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`} fill={c}>
    <rect x={-120} y={-270} width={250} height={24} /><rect x={-120} y={-246} width={18} height={246} /><rect x={110} y={-246} width={18} height={246} />
    <rect x={-124} y={-640} width={20} height={394} /><rect x={-124} y={-640} width={20} height={20} />
    {[0, 1, 2].map((i) => <rect key={i} x={-124} y={-600 + i * 100} width={40} height={14} />)}
    <path d="M -110 -90 L 120 -90" stroke={c} strokeWidth={10} />
    <path d="M -120 -270 L 130 -270 M -104 -640 L -104 -270" stroke={tepi} strokeOpacity={0.4} strokeWidth={3} />
  </g>);

/** mangkuk bubur yang tak tersentuh (uap tipis) dan gelas air; (x, y) = alas */
export const Mangkuk: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; tepi?: string; uap?: number; isi?: string }> = ({ x, y, s = 1, t, c = HITAM, tepi = TEPI, uap = 1, isi = '#e8d8b8' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-120} rx={150} ry={34} fill={isi} opacity={0.75} />
    <path d="M -156 -122 Q -150 -20 -60 -8 L 60 -8 Q 150 -20 156 -122 Q 0 -86 -156 -122 Z" fill={c} />
    <path d="M -70 0 L 70 0 L 60 -14 L -60 -14 Z" fill={c} />
    <path d="M -156 -122 Q 0 -150 156 -122" stroke={tepi} strokeOpacity={0.6} strokeWidth={4} fill="none" />
    <path d="M -146 -100 Q -130 -30 -60 -16" stroke={tepi} strokeOpacity={0.5} strokeWidth={3} fill="none" />
    <ellipse cx={-30} cy={-126} rx={50} ry={10} fill="#fff" opacity={0.25} />
    {uap > 0 && [0, 1, 2].map((i) => { const u = ((t * 0.3 + i / 3) % 1); return <path key={i} d={`M ${-40 + i * 40} ${-140 - u * 200} q ${20 * sn(t + i)} -40 0 -80`} stroke="#f0e0c8" strokeOpacity={0.25 * uap * Math.sin(u * Math.PI)} strokeWidth={6} fill="none" strokeLinecap="round" />; })}
  </g>);

export const Gelas: React.FC<{ x: number; y: number; s?: number; c?: string; tepi?: string; isi?: number }> = ({ x, y, s = 1, c = HITAM, tepi = TEPI, isi = 0.8 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -50 -220 L 50 -220 L 42 0 L -42 0 Z" fill="#1a0c06" opacity={0.7} />
    <path d={`M ${-50 + 8 * (1 - isi)} ${-220 * isi} L ${50 - 8 * (1 - isi)} ${-220 * isi} L 42 0 L -42 0 Z`} fill="#c08a50" opacity={0.35} />
    <path d="M -50 -220 L -42 0 M 50 -220 L 42 0" stroke={tepi} strokeOpacity={0.7} strokeWidth={4} />
    <ellipse cx={0} cy={-220} rx={50} ry={10} fill="none" stroke={tepi} strokeOpacity={0.6} strokeWidth={3} />
    <path d="M -30 -200 L -26 -20" stroke="#fff" strokeOpacity={0.3} strokeWidth={6} />
    <path d="M -46 2 L 46 2" stroke={c} strokeWidth={6} />
  </g>);

/** anglo tanah liat dengan bara menyala (sumber hangat malam di belakang rumah), panggangan kawat dan tusuk sate.
 *  bara 0..1 terang, sate = jumlah tusuk (0..3), asap tipis naik. (x, y) = alas anglo */
export const Anglo: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; bara?: number; sate?: number; asap?: number; seed?: number; dingin?: boolean }> = ({ x, y, s = 1, t, c = HITAM, bara = 1, sate = 3, asap = 1, seed = 0, dingin = false }) => {
  const k = kedip(t, seed), id = uid('ag');
  return (<g>
    {!dingin && <Pendar x={x} y={y - 230 * s} r={900 * s * bara} c="#ff8a3a" t={t} seed={seed} />}
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs><radialGradient id={id} cx="0.5" cy="0.4" r="0.6"><stop offset="0" stopColor="#fff0b0" /><stop offset="0.35" stopColor="#ff9a3a" /><stop offset="0.75" stopColor="#c03810" /><stop offset="1" stopColor="#3a0a04" /></radialGradient></defs>
      {/* badan anglo: mangkuk atas di atas kaki berlubang */}
      <path d="M -150 -200 L 150 -200 L 120 -110 L 80 -100 L 100 0 L -100 0 L -80 -100 L -120 -110 Z" fill={c} />
      <path d="M -30 -60 L 30 -60 L 26 -20 L -26 -20 Z" fill={dingin ? '#000' : '#ff7a2a'} opacity={dingin ? 0.6 : 0.7 * bara * k} />
      <path d="M -150 -200 L 150 -200" stroke="#ffb060" strokeOpacity={dingin ? 0.15 : 0.6} strokeWidth={6} />
      {/* bara arang */}
      {!dingin ? <g>
        <ellipse cx={0} cy={-206} rx={140} ry={24} fill={`url(#${id})`} opacity={bara * (0.8 + 0.2 * k)} />
        {Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx={-120 + i * 18 + 6 * R(i, seed)} cy={-208 - 8 * R(i, seed + 1)} rx={14} ry={9} fill={i % 3 ? '#2a0a04' : '#ffcc66'} opacity={i % 3 ? 0.8 : bara * (0.5 + 0.5 * sn(t * 3 + i))} />)}
        {/* percik api kecil naik (tanpa suara derak) */}
        {Array.from({ length: 5 }, (_, i) => { const u = ((t * 0.6 + i / 5 + R(i, seed + 3)) % 1); return <circle key={`p${i}`} cx={-60 + 30 * i + 30 * sn(t + i) * u} cy={-220 - u * 260} r={3} fill="#ffd27a" opacity={bara * (1 - u)} />; })}
      </g> : <g>{Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={-110 + i * 20} cy={-208} rx={14} ry={8} fill="#5a5450" opacity={0.6} />)}</g>}
      {/* panggangan kawat dan tusuk sate */}
      {!dingin && <path d="M -160 -236 L 160 -236" stroke={c} strokeWidth={6} />}
      {Array.from({ length: Math.round(sate) }, (_, i) => <g key={`s${i}`} transform={`translate(${-70 + i * 70} -244) rotate(${-8 + 8 * i})`}>
        <path d="M -150 0 L 190 0" stroke={c} strokeWidth={5} />
        {[0, 1, 2, 3].map((j) => <path key={j} d={halus([[-90 + j * 46, -16], [-60 + j * 46, -18], [-56 + j * 46, 14], [-92 + j * 46, 16]])} fill={c} />)}
        {[0, 1, 2, 3].map((j) => <path key={`k${j}`} d={`M ${-88 + j * 46} 14 L ${-58 + j * 46} 14`} stroke="#ff9a4a" strokeOpacity={0.6 * bara} strokeWidth={3} />)}
      </g>)}
    </g>
    {asap > 0 && <Asap t={t} x={x} y={y - 260 * s} s={s} op={0.3 * asap} c="#d8c0a8" condong={0.6} seed={seed} />}
  </g>);
};

/** lampu gantung minyak (kaleng bersemprong) di warung, berayun pelan; (x, y) = kait di atas */
export const LampuGantung: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; pendar?: number; seed?: number }> = ({ x, y, s = 1, t, c = HITAM, pendar = 1, seed = 0 }) => {
  const ay = 3 * sn(t * 0.9 + seed) + 2 * anginT(t, seed);
  return (<g transform={`translate(${x} ${y}) rotate(${ay})`}>
    {pendar > 0 && <Pendar x={0} y={170 * s} r={900 * s * pendar} t={t} seed={seed} c="#ffae5c" />}
    <g transform={`scale(${s})`} fill={c}>
      <path d="M 0 0 L 0 90" stroke={c} strokeWidth={3} />
      <path d="M -40 90 L 40 90 L 30 110 L -30 110 Z" />
      <path d="M -26 110 Q -40 150 -22 196 L 22 196 Q 40 150 26 110 Z" fill="#ffe0a0" opacity={0.3} />
      <path d="M -26 110 Q -40 150 -22 196 M 22 196 Q 40 150 26 110" stroke={c} strokeWidth={4} fill="none" />
      <path d="M -36 196 L 36 196 L 30 246 L -30 246 Z" />
    </g>
    <Api x={0} y={196 * s - 4} h={46 * s} t={t} seed={seed} angin={0.1 * ay} />
  </g>);
};

/** warung bambu kecil: atap miring, etalase toples, rentengan kopi bergoyang, bangku panjang. (x, y) = tengah lantai */
export const Warung: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; tepi?: string }> = ({ x, y, s = 1, t, c = HITAM, tepi = TEPI }) => {
  const a = anginT(t, 7);
  return (<g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
    <path d="M -520 -900 L 520 -760 L 520 -730 L -520 -870 Z" />
    {[-480, 470].map((px) => <rect key={px} x={px} y={-880} width={26} height={880} />)}
    <rect x={-480} y={-380} width={950} height={28} />
    <rect x={-470} y={-352} width={930} height={352} opacity={0.96} />
    {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M ${-460 + i * 31} -350 L ${-460 + i * 31} 0`} stroke={tepi} strokeOpacity={0.06} strokeWidth={3} />)}
    {/* toples di meja */}
    {[-360, -230, -100, 40].map((px, i) => <g key={i}><path d={`M ${px - 44} -380 L ${px - 40} -520 L ${px + 40} -520 L ${px + 44} -380 Z`} fill="#1a0c06" opacity={0.85} /><rect x={px - 46} y={-540} width={92} height={22} /><path d={`M ${px - 40} -510 L ${px - 36} -390`} stroke={tepi} strokeOpacity={0.5} strokeWidth={4} /></g>)}
    {/* rentengan kopi sachet bergoyang */}
    {[180, 260, 340].map((px, i) => <g key={i} transform={`translate(${px} -800) rotate(${4 * sn(t * 1.3 + i) + 8 * a})`}><path d="M 0 0 L 0 30" stroke={c} strokeWidth={3} />{[0, 1, 2, 3, 4, 5].map((j) => <rect key={j} x={-20} y={30 + j * 50} width={40} height={46} />)}<path d="M -20 30 L -20 330" stroke={tepi} strokeOpacity={0.3} strokeWidth={3} /></g>)}
    <path d="M -480 -380 L 470 -380" stroke={tepi} strokeOpacity={0.5} strokeWidth={4} />
  </g>);
};

/** bangku panjang kayu (tampak depan) */
export const BangkuPanjang: React.FC<{ x: number; y: number; w?: number; s?: number; c?: string; tepi?: string }> = ({ x, y, w = 700, s = 1, c = HITAM, tepi = TEPI }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}><rect x={-w / 2} y={-260} width={w} height={26} /><rect x={-w / 2 + 30} y={-234} width={20} height={234} /><rect x={w / 2 - 50} y={-234} width={20} height={234} /><path d={`M ${-w / 2} -260 L ${w / 2} -260`} stroke={tepi} strokeOpacity={0.4} strokeWidth={3} /></g>);

/** gelas kopi kecil dengan uap */
export const GelasKopi: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; tepi?: string }> = ({ x, y, s = 1, t, c = HITAM, tepi = TEPI }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M -30 -90 L 30 -90 L 24 0 L -24 0 Z" fill={c} /><path d="M -30 -90 L 30 -90" stroke={tepi} strokeOpacity={0.6} strokeWidth={3} />
    {[0, 1].map((i) => { const u = ((t * 0.35 + i / 2) % 1); return <path key={i} d={`M ${-8 + 16 * i} ${-100 - u * 120} q ${12 * sn(t + i)} -30 0 -60`} stroke="#f0e0c8" strokeOpacity={0.3 * Math.sin(u * Math.PI)} strokeWidth={4} fill="none" />; })}</g>);

/** tungku tanah liat dapur (dingin di subuh), panci, kayu bakar, rak bambu */
export const Tungku: React.FC<{ x: number; y: number; s?: number; c?: string; tepi?: string }> = ({ x, y, s = 1, c = HITAM, tepi = '#e8d8c0' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
    <path d="M -300 0 L -300 -260 Q -300 -290 -270 -290 L 270 -290 Q 300 -290 300 -260 L 300 0 Z" />
    {[-150, 150].map((px) => <path key={px} d={`M ${px - 60} 0 L ${px - 60} -110 Q ${px} -170 ${px + 60} -110 L ${px + 60} 0 Z`} fill="#000" opacity={0.6} />)}
    <path d="M -260 -290 L -250 -420 L -50 -420 L -40 -290 Z" /><rect x={-270} y={-440} width={240} height={24} />
    <path d="M 60 -290 Q 60 -380 150 -380 Q 240 -380 240 -290 Z" />
    {[0, 1, 2].map((i) => <rect key={i} x={-420 + i * 10} y={-40 - i * 26} width={260} height={24} transform={`rotate(${-6 + 6 * i} -300 0)`} />)}
    <path d="M -300 -290 L 300 -290" stroke={tepi} strokeOpacity={0.4} strokeWidth={4} />
    <path d="M -250 -420 L -50 -420" stroke={tepi} strokeOpacity={0.4} strokeWidth={3} />
  </g>);

/** bak mandi semen, gayung, padasan meneteskan air */
export const BakMandi: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; tepi?: string }> = ({ x, y, s = 1, t, c = HITAM, tepi = '#e8d8c0' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
    <rect x={-300} y={-420} width={600} height={420} />
    <path d="M -300 -420 L 300 -420" stroke={tepi} strokeOpacity={0.5} strokeWidth={5} />
    <path d="M -280 -400 L 280 -400" stroke="#9ab0c8" strokeOpacity={0.35} strokeWidth={3} />
    <g transform={`translate(120 -430) rotate(-18)`}><ellipse cx={0} cy={0} rx={70} ry={20} /><rect x={60} y={-10} width={160} height={16} /></g>
    {/* padasan: gentong kecil dengan pancuran, tetes air jatuh */}
    <g transform="translate(-480 -300)"><path d={halus([[-110, 0], [-120, -150], [-60, -230], [60, -230], [120, -150], [110, 0]])} /><path d="M 100 -60 L 160 -50" stroke={c} strokeWidth={14} />
      {[0, 1, 2].map((i) => { const u = ((t * 1.4 + i / 3) % 1); return <ellipse key={i} cx={164} cy={-40 + u * 300} rx={4} ry={8} fill="#c8d8e8" opacity={0.6 * (1 - u)} />; })}</g>
  </g>);

/** daun pisang berisi potongan daging mentah (berkilat basah); (x, y) = tengah daun */
export const DaunDaging: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; tepi?: string; sisa?: number }> = ({ x, y, s = 1, t, c = HITAM, tepi = TEPI, sisa = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -380 20 Q -200 -60 0 -50 Q 220 -40 400 30 Q 200 70 0 70 Q -200 72 -380 20 Z" fill="#1a1608" />
    <path d="M -380 20 Q 0 0 400 30" stroke="#5a6a3a" strokeOpacity={0.6} strokeWidth={4} fill="none" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${-300 + i * 55} ${10 - 6 * Math.sin(i)} l -20 ${i % 2 ? 40 : -36}`} stroke="#4a5a2a" strokeOpacity={0.5} strokeWidth={2} />)}
    {/* potongan daging mentah: lempeng tak beraturan, serat dan urat lemak putih, tepi lebih gelap, basah berkilat, darah menggenang */}
    <path d={halus([[-260, 30], [-120, 14], [80, 22], [250, 34], [120, 50], [-150, 48]])} fill="#4a0a06" opacity={0.6} />
    {Array.from({ length: Math.round(5 * sisa) }, (_, i) => { const px = -210 + i * 96 + 14 * Math.sin(i * 3.1), py = -4 + 10 * Math.sin(i * 1.7), rr = -24 + 48 * Math.sin(i * 2.3), sk = 0.85 + 0.35 * Math.abs(Math.sin(i * 4.7));
      const kulit: Pt[] = [[-66, 10], [-58, -18], [-30, -36], [-4, -30], [26, -42], [62, -22], [70, 8], [40, 26], [6, 20], [-28, 32]].map(([a, b], k) => [a * sk + 8 * Math.sin(i * 2 + k * 1.3), b * sk * 0.8 + 6 * Math.cos(i + k)] as Pt);
      return <g key={`d${i}`} transform={`translate(${px} ${py}) rotate(${rr})`}>
        <path d={halus(kulit.map(([a, b]) => [a + 6, b + 10] as Pt))} fill="#2a0403" />
        <path d={halus(kulit)} fill="#5a0c08" />
        <path d={halus(kulit.map(([a, b]) => [a * 0.82, b * 0.78 - 3] as Pt))} fill="#7e1810" />
        {/* serat otot */}
        {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M ${-46 + k * 4} ${-18 + k * 10} Q ${0} ${-26 + k * 10} ${48 - k * 3} ${-12 + k * 9}`} stroke="#5a0a08" strokeOpacity={0.55} strokeWidth={1.6} fill="none" />)}
        {/* urat lemak putih kekuningan */}
        <path d="M -40 -6 Q -22 -12 -8 -6 M 6 -2 Q 22 8 40 2" stroke="#d8c0a8" strokeWidth={2.5} fill="none" strokeLinecap="round" opacity={0.6} />
        <path d="M -20 -24 Q -6 -18 2 -26" stroke="#d8c0a8" strokeWidth={1.8} fill="none" strokeLinecap="round" opacity={0.5} />
        <path d={halus([[48, -16], [66, -4], [62, 16], [44, 20], [52, 2]])} fill="#e0c8a8" opacity={0.75} />
        {/* tetes darah di daun */}
        <ellipse cx={-30} cy={34} rx={14} ry={4} fill="#3a0403" opacity={0.7} />
        {/* kilau basah */}
        <path d="M -30 -26 Q 0 -34 24 -30" stroke="#ffb0a0" strokeOpacity={0.35} strokeWidth={2.5} fill="none" />
        <ellipse cx={-6 + 10 * Math.sin(i)} cy={-22} rx={9} ry={3} fill="#fff" opacity={0.3 + 0.12 * sn(t * 2 + i)} />
      </g>; })}
  </g>);

/** tumpukan piring kosong; n piring */
export const TumpukPiring: React.FC<{ x: number; y: number; s?: number; n?: number; c?: string; tepi?: string }> = ({ x, y, s = 1, n = 6, c = HITAM, tepi = TEPI }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>{Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${6 * Math.sin(i * 2.3)} ${-i * 26})`}>
    <path d="M -200 -10 Q 0 30 200 -10 L 160 -26 Q 0 0 -160 -26 Z" fill={c} /><path d="M -200 -10 Q 0 30 200 -10" stroke={tepi} strokeOpacity={0.5} strokeWidth={3} fill="none" /></g>)}</g>);
