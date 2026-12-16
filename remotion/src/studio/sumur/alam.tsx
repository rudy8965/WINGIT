import React from 'react';
import { W, H, R, sn, cs, cl, mix, uid, kedip, angin as anginT, rad } from '../visual/alat';
import { Layar, Pendar, Api, SUASANA, type Suasana } from '../visual/cahaya';

// ALAM DAN TEMPAT BARU untuk video "Sumur di Belakang Surau". Semua digambar baru di file ini:
// langit sesudah hujan, surau kayu panggung beratap tumpang, lampu minyak gantung serambi, sumur tua bata berkerekan,
// papan penutup sumur, pohon kamboja tua, rumpun pisang, pagar bambu, jalan setapak becek dan genangan, rumah nenek,
// nisan kayu, desa dan sawah jauh, jejak kaki kecil basah.
// Tidak memakai atau mengubah aset video lain; hanya mengimpor alat umum dari visual/.

export const HITAM = '#0b0605';
type Pt = [number, number];

/** malam sesudah hujan, disinari lampu minyak serambi (hangat), tepi dingin kebiruan */
export const SU_SERAMBI: Suasana = { ...SUASANA.malamLuar, layar: ['#eaa868', '#7e4630', '#1c1418'], dingin: '#8aa0c8', kabut: '#8a6a68' };
/** rumah nenek: teplok di tangan nenek */
export const SU_RUMAH: Suasana = { ...SUASANA.malamDalam, layar: ['#f2b46c', '#9a5230', '#2a130c'] };
/** pagi berkabut sesudah malam itu */
export const SU_PAGI: Suasana = { ...SUASANA.subuh, layar: ['#f4d8ac', '#a08a84', '#3c3a46'] };
/** kenangan siang (dipakai di bawah filter sepia) */
export const SU_SIANG: Suasana = { ...SUASANA.senja, layar: ['#ffe8b8', '#d0965a', '#6a3a20'] };
/** cerita lama yang dingin (perempuan jatuh ke sumur) */
export const SU_DINGIN: Suasana = { ...SUASANA.gaib, layar: ['#c8ccc0', '#5e6a6c', '#161c20'] };

export const halus = (pts: Pt[], tutup = true) => {
  const n = pts.length, g = (i: number) => pts[tutup ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < (tutup ? n : n - 1); i++) { const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2); d += ` C ${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`; }
  return d + (tutup ? ' Z' : '');
};
export const gumpalan = (cx: number, cy: number, rx: number, ry: number, n: number, seed: number, kasar = 0.22, rataBawah = false): Pt[] =>
  Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, k = 1 + kasar * (R(i, seed) - 0.5) * 2; let y = cy + Math.sin(a) * ry * k; if (rataBawah && y > cy) y = cy + (y - cy) * 0.25; return [cx + Math.cos(a) * rx * k, y] as Pt; });

// ---------------------------------------------------------------------------------------------------------------
// LANGIT, AWAN, BULAN, KABUT, TETES SESUDAH HUJAN
// ---------------------------------------------------------------------------------------------------------------
/** langit malam sesudah hujan: layar disinari lampu (lx, ly), awan berat berarak pelan, bulan pucat tertutup awan tipis */
export const LangitBasah: React.FC<{ su?: Suasana; lx: number; ly: number; r?: number; t: number; bulan?: Pt | null; awan?: number; seed?: number }> = ({ su = SU_SERAMBI, lx, ly, r = 1400, t, bulan = null, awan = 0.55, seed = 0 }) => {
  const id = uid('lb');
  return (<g>
    <Layar su={su} lx={lx} ly={ly} r={r} t={t} seed={seed} tekstur={0.12} />
    {bulan && <g>
      <Pendar x={bulan[0]} y={bulan[1]} r={260} c="#9ab0d8" op={0.55} />
      <circle cx={bulan[0]} cy={bulan[1]} r={34} fill="#dfe6f0" opacity={0.55} />
      <circle cx={bulan[0] + 8} cy={bulan[1] - 4} r={30} fill="#c4cede" opacity={0.25} />
    </g>}
    {awan > 0 && <g>
      <defs><filter id={id} x={-400} y={0} width={W + 1000} height={H} filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency="0.0022 0.009" numOctaves={4} seed={seed + 21} /><feColorMatrix type="matrix" values="0 0 0 0 0.12  0 0 0 0 0.1  0 0 0 0 0.13  0 0 0 2.6 -1.2" /></filter></defs>
      <g transform={`translate(${((t * 9) % 400) - 200} 0)`} opacity={awan}><rect x={-300} y={0} width={W + 600} height={H * 0.55} filter={`url(#${id})`} /></g>
    </g>}
  </g>);
};

/** kabut tipis yang hanyut mendatar */
export const KabutTipis: React.FC<{ t: number; y: number; tebal?: number; op?: number; c?: string; seed?: number; laju?: number }> = ({ t, y, tebal = 220, op = 0.3, c = '#b8a8a8', seed = 0, laju = 1 }) => {
  const id = uid('kt');
  return (<g opacity={op}>
    <defs><filter id={id} x={-400} y={y - tebal * 2} width={W + 800} height={tebal * 4} filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation={36} /></filter></defs>
    <g filter={`url(#${id})`}>{Array.from({ length: 8 }, (_, i) => { const x = ((R(i, seed + 5) * (W + 800) + t * (7 + 8 * R(i, seed + 6)) * laju) % (W + 800)) - 400; return <ellipse key={i} cx={x} cy={y + (R(i, seed + 7) - 0.5) * tebal} rx={240 + 240 * R(i, seed + 8)} ry={tebal * (0.15 + 0.12 * R(i, seed + 9))} fill={c} />; })}</g>
  </g>);
};

/** tetes air jatuh dari tepi atap/daun berulang; tiap tetes memanjang lalu jatuh, kilau kena lampu */
export const TetesAtap: React.FC<{ x0: number; x1: number; y: number; t: number; h?: number; n?: number; seed?: number; c?: string; s?: number }> = ({ x0, x1, y, t, h = 600, n = 8, seed = 0, c = '#f2e2c8', s = 1 }) => (<g fill={c}>
  {Array.from({ length: n }, (_, i) => { const per = 1.1 + 1.3 * R(i, seed), u = ((t + per * R(i, seed + 1) * 4) % per) / per, x = mix(x0, x1, (i + R(i, seed + 2)) / n);
    const gantung = u < 0.45, v = gantung ? 0 : (u - 0.45) / 0.55, gy = y + (gantung ? 4 + 8 * (u / 0.45) : h * v * v);
    return <ellipse key={i} cx={x} cy={gy} rx={3 * s} ry={(gantung ? 4 + 6 * (u / 0.45) : 9 + 8 * v) * s} opacity={gantung ? 0.8 : 0.7 * (1 - v * 0.5)} />; })}
</g>);

/** riak melingkar dari (x, y) berulang tiap `ulang` detik (tetes jatuh ke genangan) */
export const RiakGenangan: React.FC<{ x: number; y: number; t: number; ulang?: number; t0?: number; s?: number; c?: string; pipih?: number; n?: number }> = ({ x, y, t, ulang = 1.6, t0 = 0, s = 1, c = '#ffe0b0', pipih = 0.25, n = 3 }) => {
  const tt = ulang > 0 ? (((t - t0) % ulang) + ulang) % ulang : t - t0;
  return (<g fill="none" stroke={c}>{Array.from({ length: n }, (_, i) => { const r = Math.max(0, tt - i * 0.28) * 120 * s; return r > 0 ? <ellipse key={i} cx={x} cy={y} rx={r} ry={r * pipih} strokeWidth={2.2 * s} opacity={0.65 * cl(1 - r / (300 * s))} /> : null; })}</g>);
};

/** rumput liar basah, helai bergoyang pelan */
export const RumputBasah: React.FC<{ t: number; x0: number; x1: number; y: number; h?: number; n?: number; c?: string; seed?: number; angin?: number; tepi?: string; tepiOp?: number }> = ({ t, x0, x1, y, h = 90, n = 40, c = HITAM, seed = 0, angin = 0.35, tepi, tepiOp = 0.35 }) => (<g>
  {Array.from({ length: n }, (_, i) => { const bx = mix(x0, x1, (i + R(i, seed)) / n), hh = h * (0.45 + 0.85 * R(i, seed + 1)), sw = angin * (12 + 14 * R(i, seed + 2)) * anginT(t, seed + i * 0.3) + 2.5 * sn(t * 1.3 + i);
    const d = `M ${bx - 3} ${y} Q ${bx + sw * 0.4} ${y - hh * 0.6} ${bx + sw} ${y - hh} Q ${bx + sw * 0.4 + 3} ${y - hh * 0.55} ${bx + 4} ${y} Z`;
    return <g key={i}><path d={d} fill={c} />{tepi && R(i, seed + 4) < 0.45 && <path d={`M ${bx - 2} ${y - hh * 0.2} Q ${bx + sw * 0.4} ${y - hh * 0.6} ${bx + sw} ${y - hh}`} stroke={tepi} strokeWidth={1.5} fill="none" opacity={tepiOp} />}</g>; })}
</g>);

// ---------------------------------------------------------------------------------------------------------------
// LAMPU MINYAK GANTUNG SERAMBI (sumber cahaya hangat utama)
// ---------------------------------------------------------------------------------------------------------------
/** lampu minyak gantung: kait dan rantai, tudung seng, semprong kaca berpinggang, tabung minyak. (x, y) = sumbu api.
 *  padam = api mati dengan asap tipis. ayun = derajat ayunan pelan. */
export const LampuGantung: React.FC<{ x: number; y: number; s?: number; t: number; seed?: number; c?: string; pendar?: number; padam?: boolean; ayun?: number; rantai?: number; redup?: number }> = ({ x, y, s = 1, t, seed = 0, c = HITAM, pendar = 1, padam = false, ayun = 1.5, rantai = 140, redup = 0 }) => {
  const id = uid('lg'), a = ayun * sn(t * 0.9 + seed) + ayun * 0.4 * sn(t * 2.1 + seed);
  const k = kedip(t, seed), nyala = !padam && redup < 1;
  return (<g>
    {nyala && pendar > 0 && <Pendar x={x} y={y - 16 * s} r={760 * s * pendar * (1 - 0.6 * redup)} t={t} seed={seed} c="#ffaa56" />}
    {nyala && pendar > 0 && <Pendar x={x} y={y - 16 * s} r={180 * s * pendar * (1 - 0.6 * redup)} t={t} seed={seed + 1} c="#ffd28a" />}
    <g transform={`translate(${x} ${y - (rantai + 70) * s}) rotate(${a}) translate(${-x} ${-(y - (rantai + 70) * s)})`}>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <defs>
          <linearGradient id={id} x1="-30" x2="30" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#fff2d0" stopOpacity={nyala ? 0.12 : 0.05} /><stop offset="0.3" stopColor="#fff2d0" stopOpacity={nyala ? 0.5 * k : 0.12} /><stop offset="0.45" stopColor="#fff2d0" stopOpacity={0.08} /><stop offset="1" stopColor="#fff2d0" stopOpacity={nyala ? 0.2 : 0.05} /></linearGradient>
          <radialGradient id={id + 'r'} cx="0" cy="-14" r="44" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#ffe8b0" stopOpacity={nyala ? 0.9 * k : 0} /><stop offset="1" stopColor="#ff9a40" stopOpacity={0} /></radialGradient>
        </defs>
        {/* rantai */}
        {Array.from({ length: Math.round(rantai / 14) }, (_, i) => <ellipse key={i} cx={0} cy={-62 - rantai + i * 14} rx={3.5} ry={7} fill="none" stroke={c} strokeWidth={2.4} transform={i % 2 ? `rotate(0)` : undefined} />)}
        {/* tudung seng bergelombang */}
        <path d="M -48 -58 Q 0 -96 48 -58 L 38 -52 Q 0 -78 -38 -52 Z" fill={c} />
        <path d="M -48 -58 Q 0 -96 48 -58" stroke="#ffc27a" strokeWidth={2} fill="none" opacity={nyala ? 0.6 * k : 0.15} />
        {/* semprong kaca berpinggang */}
        <path d="M -12 -54 C -12 -40 -26 -30 -26 -10 C -26 6 -18 12 -18 16 L 18 16 C 18 12 26 6 26 -10 C 26 -30 12 -40 12 -54 Z" fill={`url(#${id}r)`} />
        <path d="M -12 -54 C -12 -40 -26 -30 -26 -10 C -26 6 -18 12 -18 16 L 18 16 C 18 12 26 6 26 -10 C 26 -30 12 -40 12 -54 Z" fill={`url(#${id})`} stroke="#fff0d0" strokeOpacity={nyala ? 0.35 : 0.12} strokeWidth={1.5} />
        {nyala && <Api x={0} y={6} h={30 * (1 - 0.5 * redup)} t={t} seed={seed + 3} angin={0.15 * sn(t * 0.7 + seed)} />}
        {/* leher dan tabung minyak */}
        <rect x={-22} y={16} width={44} height={8} fill={c} />
        <path d="M -30 24 Q -40 44 -26 62 L 26 62 Q 40 44 30 24 Z" fill={c} />
        <path d="M -30 28 Q -38 44 -26 60" stroke="#ffc27a" strokeWidth={2.5} fill="none" opacity={nyala ? 0.55 * k : 0.12} />
        <path d="M -10 36 Q 0 32 10 36" stroke="#ffd8a0" strokeWidth={2} fill="none" opacity={0.25} />
        {/* asap tipis bila padam */}
        {padam && [0, 1, 2].map((i) => { const u = ((t * 0.35 + i / 3) % 1); return <path key={i} d={`M 0 -56 q ${10 * sn(t + i)} ${-40 * u} ${16 * sn(t * 1.3 + i)} ${-90 * u - 20}`} stroke="#9a8a84" strokeWidth={3 + 6 * u} fill="none" opacity={0.25 * (1 - u)} strokeLinecap="round" />; })}
      </g>
    </g>
  </g>);
};

// ---------------------------------------------------------------------------------------------------------------
// SURAU KAYU PANGGUNG
// ---------------------------------------------------------------------------------------------------------------
/** posisi api lampu serambi relatif surau: (x, y) surau = tengah bawah tiang, s skala */
export const lampuSurau = (x: number, y: number, s: number, dir: 1 | -1 = 1): Pt => [x + dir * 300 * s, y - 520 * s];
/**
 * Surau kayu panggung kecil: tiang di atas umpak batu, lantai panggung, serambi terbuka di kanan (dir 1) dengan tangga bambu,
 * dinding papan dengan jendela krepyak, pintu dua daun, atap tumpang dua bergenteng dengan mustaka, bedug dan kentongan di serambi,
 * padasan (gentong wudu) di bawah. Lebar ±1100 pada s = 1, tinggi ±1250. Lampu gantung serambi digambar sendiri (lampuSurau).
 */
export const Surau: React.FC<{ x: number; y: number; s?: number; t: number; dir?: 1 | -1; c?: string; tepi?: string; lampu?: boolean; padam?: boolean; pintu?: number; seed?: number; redup?: number; terang?: number }> = ({ x, y, s = 1, t, dir = 1, c = HITAM, tepi = '#ffc27a', lampu = true, padam = false, pintu = 0, seed = 0, redup = 0, terang = 1 }) => {
  const k = kedip(t, seed) * terang, [lx, ly] = lampuSurau(0, 0, 1, 1);
  const tp = (op: number) => op * (padam ? 0.15 : 1) * k;
  return (<g>
    <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
      {/* umpak batu dan tiang */}
      {[-480, -240, 0, 200, 420].map((tx, i) => <g key={i}><path d={`M ${tx - 26} 0 L ${tx + 26} 0 L ${tx + 18} -36 L ${tx - 18} -36 Z`} fill={c} /><rect x={tx - 13} y={-250} width={26} height={216} fill={c} />
        <path d={`M ${tx + 13} -250 L ${tx + 13} -36`} stroke={tepi} strokeWidth={3} opacity={tp(0.5 * cl(1 - Math.abs(tx - lx) / 700))} /></g>)}
      {/* kolong gelap */}
      <rect x={-500} y={-250} width={940} height={20} fill={c} />
      {/* lantai panggung + lis */}
      <rect x={-520} y={-270} width={980} height={26} fill={c} />
      <path d={`M -520 -270 L 460 -270`} stroke={tepi} strokeWidth={4} opacity={tp(0.55)} />
      {/* tubuh surau (ruang utama) */}
      <path d="M -470 -270 L -470 -720 L 100 -720 L 100 -270 Z" fill={c} />
      {/* papan dinding: celah tipis memancarkan sedikit cahaya dalam */}
      {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M ${-450 + i * 44} -712 L ${-450 + i * 44} -280`} stroke="#3a2214" strokeWidth={2} opacity={0.55} />)}
      {/* jendela krepyak */}
      {[-370, -170].map((jx, i) => <g key={i}><rect x={jx - 60} y={-610} width={120} height={160} fill="#1a0e08" />
        {Array.from({ length: 9 }, (_, j) => <path key={j} d={`M ${jx - 56} ${-600 + j * 17} L ${jx + 56} ${-596 + j * 17}`} stroke={c} strokeWidth={9} />)}
        <rect x={jx - 66} y={-616} width={132} height={172} fill="none" stroke={c} strokeWidth={10} /></g>)}
      {/* pintu dua daun, terbuka sesuai `pintu` (0 tertutup) */}
      <g><rect x={-10} y={-640} width={100} height={370} fill={pintu > 0 ? '#5a3018' : c} />
        <path d={`M -10 -640 L ${-10 + 50 * (1 - pintu)} -640 L ${-10 + 50 * (1 - pintu)} -270 L -10 -270 Z`} fill={c} />
        <path d={`M 90 -640 L ${90 - 50 * (1 - pintu)} -640 L ${90 - 50 * (1 - pintu)} -270 L 90 -270 Z`} fill={c} />
        <path d="M 90 -640 L 90 -270" stroke={tepi} strokeWidth={3} opacity={tp(0.6)} />
        <rect x={-16} y={-650} width={112} height={12} fill={c} /></g>
      {/* serambi terbuka: tiang serambi, pagar langkan, lantai */}
      <rect x={100} y={-720} width={360} height={18} fill={c} />
      {[150, 300, 440].map((sx, i) => <g key={i}><rect x={sx - 10} y={-702} width={20} height={432} fill={c} /><path d={`M ${sx - 10} -700 L ${sx - 10} -272`} stroke={tepi} strokeWidth={3} opacity={tp(0.6 * cl(1 - Math.abs(sx - lx) / 260))} /></g>)}
      <path d="M 100 -380 L 450 -380" stroke={c} strokeWidth={10} />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={110 + i * 44} y={-380} width={9} height={110} fill={c} />)}
      {/* bedug dan kentongan di ujung serambi */}
      <g transform="translate(220 -470)">
        <ellipse cx={0} cy={0} rx={52} ry={62} fill={c} />
        <path d="M -52 -10 Q -60 0 -52 10" stroke={tepi} strokeWidth={3} fill="none" opacity={tp(0.6)} />
        <ellipse cx={40} cy={0} rx={22} ry={60} fill="#2a1a10" stroke={tepi} strokeWidth={3} opacity={1} strokeOpacity={tp(0.6)} />
        <path d="M -60 70 L -40 -10 M 60 70 L 40 -10" stroke={c} strokeWidth={10} />
      </g>
      <g transform={`translate(420 -600) rotate(${2 * sn(t * 0.8 + seed)})`}><rect x={-12} y={0} width={24} height={140} rx={10} fill={c} /><path d="M -2 30 L -2 110" stroke="#000" strokeWidth={5} /><path d="M -12 -30 L 0 0" stroke={c} strokeWidth={3} /></g>
      {/* tangga bambu ke serambi */}
      <path d="M 470 -270 L 560 0 M 520 -270 L 610 0" stroke={c} strokeWidth={12} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${484 + i * 22} ${-220 + i * 60} L ${534 + i * 22} ${-220 + i * 60}`} stroke={c} strokeWidth={9} />)}
      {/* atap tumpang: atap bawah lebar, atap atas runcing, mustaka */}
      <path d="M -600 -690 L -380 -880 L 340 -880 L 580 -690 L 540 -680 L 320 -850 L -360 -850 L -560 -680 Z" fill={c} />
      <path d="M -600 -690 L -380 -880 L 340 -880 L 580 -690" stroke={tepi} strokeWidth={4} fill="none" opacity={tp(0.4)} />
      <path d="M -470 -760 L -360 -850 L 320 -850 L 450 -760 Z" fill={c} />
      {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M ${-560 + i * 52} -690 L ${-380 + i * 34} -880`} stroke="#2a1810" strokeWidth={2} opacity={0.6} />)}
      <path d="M -330 -880 L -150 -1060 L 110 -1060 L 300 -880 Z" fill={c} />
      <path d="M -150 -1060 L -30 -1180 L 0 -1180 L 110 -1060 Z" fill={c} />
      <path d="M -330 -880 L -150 -1060 L 110 -1060 L 300 -880" stroke={tepi} strokeWidth={3} fill="none" opacity={tp(0.3)} />
      {/* mustaka */}
      <path d="M -16 -1180 L -12 -1240 Q -15 -1262 0 -1276 Q 14 -1262 11 -1240 L 14 -1180 Z" fill={c} />
      <path d="M 0 -1276 L 0 -1310" stroke={c} strokeWidth={4} />
      {/* talang bocor: tetes dari ujung atap */}
      <TetesAtap x0={360} x1={580} y={-684} t={t} h={680} n={5} seed={seed + 4} s={1 / s} />
      {/* padasan (gentong wudu) di bawah serambi */}
      <g transform="translate(330 0)"><path d="M -60 0 Q -80 -70 -50 -120 L 50 -120 Q 80 -70 60 0 Z" fill={c} /><path d="M -56 -120 L 56 -120" stroke={tepi} strokeWidth={3} opacity={tp(0.5)} /><path d="M 60 -60 L 92 -58" stroke={c} strokeWidth={8} /></g>
    </g>
    {lampu && <LampuGantung x={x + dir * lx * s} y={y + ly * s} s={s * 1.1} t={t} seed={seed + 2} padam={padam} rantai={90} redup={redup} />}
  </g>);
};

// ---------------------------------------------------------------------------------------------------------------
// SUMUR TUA BERKEREKAN
// ---------------------------------------------------------------------------------------------------------------
/**
 * Sumur tua: bibir sumur bata berlumut dan retak (silinder pendek dilihat agak dari atas), dua tiang kayu dengan palang,
 * kerekan (katrol) berjari-jari yang berputar sesuai `putar` (derajat), tali ijuk dari kerekan masuk ke celah papan atau
 * ke timba, papan penutup yang diikat tali (geser = papan bergeser ke samping 0..1), timba kayu.
 * (x, y) = tengah bawah bibir sumur, lebar ±420 pada s = 1.
 * timba: null = tali masuk ke sumur; angka = tinggi timba tergantung di atas bibir (px satuan sumur).
 * byur 0..1 = air menyembur dari celah papan. tepi = cahaya dari sisi lx.
 */
export const Sumur: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; tepi?: string; lx?: number; putar?: number; papan?: boolean; geser?: number; timba?: number | null; tali?: number; byur?: number; seed?: number; tali_tegang?: number; lumut?: number }> = ({ x, y, s = 1, t, c = HITAM, tepi = '#ffc27a', lx = 0, putar = 0, papan = true, geser = 0, timba = null, tali = 1, byur = 0, seed = 0, tali_tegang = 0, lumut = 1 }) => {
  const id = uid('sm'), sisi = lx > x ? 1 : -1, rx = 210, ry = 62, hb = 170;
  const kerX = 0, kerY = -hb - 430, kr = 44;
  const goyang = 2 * sn(t * 1.7 + seed) * (1 - tali_tegang) + (tali_tegang ? 1.2 * sn(t * 23) : 0);
  const taliX = kerX + sisi * 0 + kr * 0.92, taliBawah = timba === null ? -hb - 10 : -hb - timba;
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <linearGradient id={id} x1={-rx} x2={rx} y1="0" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor={sisi < 0 ? '#4a2c1e' : '#0a0504'} /><stop offset="0.5" stopColor="#1c110c" /><stop offset="1" stopColor={sisi > 0 ? '#4a2c1e' : '#0a0504'} /></linearGradient>
      <clipPath id={id + 'c'}><path d={`M ${-rx} ${-hb} L ${-rx} 0 A ${rx} ${ry} 0 0 0 ${rx} 0 L ${rx} ${-hb} A ${rx} ${ry} 0 0 1 ${-rx} ${-hb} Z`} /></clipPath>
    </defs>
    {/* tiang kayu belakang + palang */}
    <path d={`M ${-rx - 20} ${-hb + 10} L ${-rx + 4} ${kerY - 40} L ${-rx + 30} ${kerY - 40} L ${-rx + 10} ${-hb + 10} Z`} fill={c} />
    <path d={`M ${rx + 20} ${-hb + 10} L ${rx - 4} ${kerY - 40} L ${rx - 30} ${kerY - 40} L ${rx - 10} ${-hb + 10} Z`} fill={c} />
    <rect x={-rx - 20} y={kerY - 58} width={2 * rx + 40} height={26} fill={c} />
    <path d={`M ${-rx - 20} ${kerY - 58} L ${rx + 20} ${kerY - 58}`} stroke={tepi} strokeWidth={3} opacity={0.4} />
    <path d={`M ${sisi * (rx - 4)} ${kerY - 40} L ${sisi * (rx + 14)} ${-hb + 10}`} stroke={tepi} strokeWidth={3} opacity={0.45} />
    {/* kerekan menggantung dari palang, berjari-jari, berputar */}
    <path d={`M ${kerX - 20} ${kerY - 34} L ${kerX - 20} ${kerY} M ${kerX + 20} ${kerY - 34} L ${kerX + 20} ${kerY}`} stroke={c} strokeWidth={8} />
    <g transform={`translate(${kerX} ${kerY}) rotate(${putar})`}>
      <circle r={kr} fill="none" stroke={c} strokeWidth={12} />
      {[0, 60, 120].map((a) => <path key={a} d={`M ${-kr * cs(rad(a))} ${-kr * sn(rad(a))} L ${kr * cs(rad(a))} ${kr * sn(rad(a))}`} stroke={c} strokeWidth={6} />)}
      <circle r={9} fill={c} />
      <path d={`M ${-kr} 0 A ${kr} ${kr} 0 0 1 0 ${-kr}`} stroke={tepi} strokeWidth={3} fill="none" opacity={0.5} />
    </g>
    {/* tali ijuk: dari kerekan turun ke celah papan atau ke timba, satu ujung lagi menjuntai */}
    {tali > 0 && <g>
      <path d={`M ${taliX} ${kerY} Q ${taliX + goyang} ${(kerY + taliBawah) / 2} ${taliX + goyang * 0.6} ${taliBawah}`} stroke={c} strokeWidth={6} fill="none" />
      <path d={`M ${taliX - 1} ${kerY} Q ${taliX + goyang - 1} ${(kerY + taliBawah) / 2} ${taliX + goyang * 0.6 - 1} ${taliBawah}`} stroke={tepi} strokeWidth={1.4} fill="none" opacity={0.45} strokeDasharray="5 7" strokeDashoffset={putar * 0.8} />
      <path d={`M ${-kr * 0.92} ${kerY} Q ${-kr - 30 + goyang} ${kerY + 160} ${-rx + 30} ${-hb - 30}`} stroke={c} strokeWidth={6} fill="none" />
      <path d={`M ${-rx + 30} ${-hb - 30} q -20 10 -10 40`} stroke={c} strokeWidth={6} fill="none" />
    </g>}
    {/* bibir sumur bata: tubuh silinder + bata + lumut + retak */}
    <g clipPath={`url(#${id}c)`}>
      <rect x={-rx} y={-hb - ry} width={2 * rx} height={hb + 2 * ry} fill={`url(#${id})`} />
      {Array.from({ length: 5 }, (_, r) => Array.from({ length: 9 }, (_, b) => { const yy = -hb + 10 + r * 34, xx = -rx + (b + (r % 2) * 0.5) * 52; const u = xx / rx; return <path key={`${r}-${b}`} d={`M ${xx} ${yy + ry * (1 - Math.sqrt(cl(1 - u * u))) * 0.15} l 0 30`} stroke="#050201" strokeWidth={2.5} opacity={0.6} />; }))}
      {Array.from({ length: 5 }, (_, r) => <path key={`h${r}`} d={`M ${-rx} ${-hb + 8 + r * 34} A ${rx} ${ry} 0 0 0 ${rx} ${-hb + 8 + r * 34}`} stroke="#050201" strokeWidth={2.5} fill="none" opacity={0.55} />)}
      {lumut > 0 && Array.from({ length: 16 }, (_, i) => <ellipse key={`l${i}`} cx={-rx + 2 * rx * R(i, seed + 3)} cy={-hb + 10 + hb * 0.9 * R(i, seed + 4)} rx={16 + 26 * R(i, seed + 5)} ry={8 + 10 * R(i, seed + 6)} fill="#28341c" opacity={0.6 * lumut} />)}
      <path d={`M ${-60} ${-hb + 4} l 14 40 l -8 30 l 18 50`} stroke="#000" strokeWidth={4} fill="none" opacity={0.7} />
      <path d={`M ${sisi * rx * 0.75} ${-hb} L ${sisi * rx} ${-hb} L ${sisi * rx} 0 L ${sisi * rx * 0.75} 0`} fill={tepi} opacity={0.12} />
    </g>
    {/* bibir atas: cincin bata, mulut sumur hitam */}
    <ellipse cx={0} cy={-hb} rx={rx} ry={ry} fill="#140a06" />
    <ellipse cx={0} cy={-hb + 4} rx={rx - 26} ry={ry - 14} fill="#000" />
    <path d={`M ${-rx} ${-hb} A ${rx} ${ry} 0 0 1 ${rx} ${-hb}`} stroke={tepi} strokeWidth={4} fill="none" opacity={0.5} />
    <path d={`M ${-rx} ${-hb} A ${rx} ${ry} 0 0 0 ${rx} ${-hb}`} stroke={tepi} strokeWidth={3} fill="none" opacity={0.25} />
    {/* papan penutup: lima papan kayu melintang, diikat tali, bergeser */}
    {papan && <g transform={`translate(${geser * 150} ${-geser * 4}) rotate(${geser * 6} 0 ${-hb})`}>
      {Array.from({ length: 5 }, (_, i) => { const py = -hb - ry + 22 + i * 21, pw = rx * Math.sqrt(cl(1 - ((py + hb) / (ry + 4)) ** 2)) + 30; return <g key={i}>
        <path d={`M ${-pw - 6} ${py - 9} L ${pw + 8} ${py - 11} L ${pw + 6} ${py + 9} L ${-pw - 8} ${py + 11} Z`} fill={i % 2 ? '#1a0e08' : '#22140c'} stroke="#060302" strokeWidth={2} />
        <path d={`M ${-pw - 6} ${py - 9} L ${pw + 8} ${py - 11}`} stroke={tepi} strokeWidth={2} opacity={0.4} />
        {[0.3, 0.7].map((q) => <circle key={q} cx={mix(-pw, pw, q)} cy={py} r={2.6} fill="#000" />)}</g>; })}
      <path d={`M -90 ${-hb - ry + 12} L -96 ${-hb + ry - 4} M 110 ${-hb - ry + 10} L 116 ${-hb + ry - 6}`} stroke="#3a2a1a" strokeWidth={5} />
      {/* celah tempat tali masuk */}
      <path d={`M ${taliX - 18} ${-hb - 6} L ${taliX + 18} ${-hb - 8}`} stroke="#000" strokeWidth={8} />
    </g>}
    {/* timba kayu tergantung */}
    {timba !== null && <g transform={`translate(${taliX + goyang * 0.6} ${taliBawah}) rotate(${goyang * 2})`}>
      <path d="M -40 0 L 40 0 L 32 80 L -32 80 Z" fill={c} />
      <path d="M -40 0 Q 0 -40 40 0" stroke={c} strokeWidth={5} fill="none" />
      {[20, 56].map((yy) => <path key={yy} d={`M ${-39 + yy * 0.1} ${yy} L ${39 - yy * 0.1} ${yy}`} stroke="#3a2a1a" strokeWidth={4} />)}
      <path d={`M ${sisi * 40} 0 L ${sisi * 32} 80`} stroke={tepi} strokeWidth={3} opacity={0.5} />
      {[0, 1, 2].map((i) => { const u = ((t * 1.4 + i / 3) % 1); return <ellipse key={i} cx={-20 + i * 20} cy={84 + 160 * u * u} rx={3} ry={7} fill="#e8e4d8" opacity={0.7 * (1 - u)} />; })}
    </g>}
    {/* byur: air menyembur dari celah papan lalu tumpah */}
    {byur > 0 && <g fill="#e4e8e0">
      {Array.from({ length: 26 }, (_, i) => { const a = rad(-90 + (R(i, seed + 11) - 0.5) * 120), v = 320 + 380 * R(i, seed + 12), u = byur, gx = Math.cos(a) * v * u, gy = -hb + Math.sin(a) * v * u + 900 * u * u;
        return <ellipse key={i} cx={gx} cy={gy} rx={5 + 6 * R(i, seed + 13)} ry={9 + 10 * R(i, seed + 14)} opacity={0.75 * cl(1.2 - u)} />; })}
      <path d={`M -150 ${-hb} Q -60 ${-hb - 220 * byur * (1 - byur) * 4} 0 ${-hb - 30} Q 70 ${-hb - 200 * byur * (1 - byur) * 4} 160 ${-hb}`} fill="#d8e0dc" opacity={0.45 * cl(1.3 - byur)} />
    </g>}
  </g>);
};

/** aliran air tumpah di tanah becek dari (x0,y0) ke (x1,y1); u = kemajuan 0..1 */
export const AliranAir: React.FC<{ x0: number; y0: number; x1: number; y1: number; u: number; t: number; lebar?: number; seed?: number; tepi?: string }> = ({ x0, y0, x1, y1, u, t, lebar = 60, seed = 0, tepi = '#ffd8a0' }) => {
  const ux = cl(u), ex = mix(x0, x1, ux), ey = mix(y0, y1, ux), mx = (x0 + ex) / 2 + 60 * sn(seed), my = (y0 + ey) / 2 - 20;
  return (<g>
    <path d={`M ${x0 - lebar} ${y0} Q ${mx - lebar * 0.6} ${my} ${ex - lebar * 0.3} ${ey} Q ${ex + lebar * 0.6} ${ey + 10} ${ex + lebar * 0.3} ${ey - 6} Q ${mx + lebar * 0.7} ${my + 12} ${x0 + lebar} ${y0} Z`} fill="#2a2420" opacity={0.85} />
    <path d={`M ${x0} ${y0} Q ${mx} ${my} ${ex} ${ey}`} stroke={tepi} strokeWidth={3} fill="none" opacity={0.55} strokeDasharray="20 30" strokeDashoffset={-t * 120} />
    <ellipse cx={ex} cy={ey} rx={lebar * 0.5} ry={lebar * 0.14} fill={tepi} opacity={0.25} />
  </g>);
};

// ---------------------------------------------------------------------------------------------------------------
// TANAMAN: KAMBOJA TUA, RUMPUN PISANG, PAGAR BAMBU
// ---------------------------------------------------------------------------------------------------------------
/** pohon kamboja tua: batang bengkok bercabang tumpul, ujung cabang berdaun lonjong dan bunga pucat, bergoyang pelan */
export const Kamboja: React.FC<{ t: number; x: number; y: number; s?: number; c?: string; seed?: number; sisi?: 1 | -1; bunga?: string; tepi?: string }> = ({ t, x, y, s = 1, c = HITAM, seed = 0, sisi = 1, bunga = '#e8dcc4', tepi = '#ffc27a' }) => {
  const a = anginT(t, seed) * 0.6;
  const cabang: [Pt, Pt, Pt][] = [[[0, -420], [-160, -620], [-300, -700]], [[0, -460], [120, -700], [260, -820]], [[-40, -560], [-60, -820], [-20, -980]], [[90, -650], [240, -720], [420, -700]], [[-160, -620], [-260, -820], [-200, -940]]];
  return (<g transform={`translate(${x} ${y}) scale(${s * sisi} ${s})`}>
    <path d="M -70 0 C -40 -120 -90 -260 -30 -420 C 0 -500 40 -480 50 -420 C 80 -260 40 -120 80 0 Z" fill={c} />
    <path d="M 50 -420 C 80 -260 40 -120 80 0" stroke={tepi} strokeWidth={3} fill="none" opacity={0.35} />
    {cabang.map(([p0, p1, p2], i) => <path key={i} d={`M ${p0[0]} ${p0[1]} Q ${p1[0]} ${p1[1]} ${p2[0] + 10 * a} ${p2[1]}`} stroke={c} strokeWidth={28 - i * 2} fill="none" strokeLinecap="round" />)}
    {cabang.map(([, , p2], i) => <g key={`d${i}`} transform={`translate(${p2[0] + 10 * a} ${p2[1]})`}>
      {Array.from({ length: 9 }, (_, j) => { const an = -150 + j * 30 + 8 * sn(t * 1.2 + j + i) + 10 * a, pj = 110 + 40 * R(j, seed + i); return <path key={j} d={`M 0 0 Q ${pj * 0.5 * cs(rad(an)) - 16} ${pj * 0.5 * sn(rad(an))} ${pj * cs(rad(an))} ${pj * sn(rad(an))} Q ${pj * 0.5 * cs(rad(an)) + 16} ${pj * 0.5 * sn(rad(an)) + 10} 0 0 Z`} fill={c} />; })}
      {Array.from({ length: 4 }, (_, j) => { const bx = -40 + 26 * j + 6 * sn(t + j), by = -30 - 20 * R(j, i + seed); return <g key={`b${j}`} transform={`translate(${bx} ${by})`}>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx={0} cy={-9} rx={6} ry={10} fill={bunga} opacity={0.75} transform={`rotate(${r + j * 13})`} />)}<circle r={3} fill="#e8c060" opacity={0.6} /></g>; })}
    </g>)}
  </g>);
};

/** rumpun pisang: batang semu, daun lebar sobek-sobek terkulai, bergoyang pelan; tepi daun kena cahaya */
export const Pisang: React.FC<{ t: number; x: number; y: number; s?: number; c?: string; seed?: number; tepi?: string; n?: number }> = ({ t, x, y, s = 1, c = HITAM, seed = 0, tepi = '#ffc27a', n = 6 }) => (<g transform={`translate(${x} ${y}) scale(${s})`}>
  {[-40, 30].map((bx, i) => <path key={i} d={`M ${bx - 22} 0 L ${bx - 14} ${-520 - 80 * i} L ${bx + 14} ${-520 - 80 * i} L ${bx + 22} 0 Z`} fill={c} />)}
  {Array.from({ length: n }, (_, i) => {
    const pang: Pt = [i % 2 ? 30 : -40, -500 - 60 * (i % 3)], an = -160 + (i / (n - 1)) * 140 + 6 * sn(t * 0.9 + i + seed) + 4 * anginT(t, seed + i), pj = 360 + 120 * R(i, seed), r = rad(an);
    const ux = cs(r), uy = sn(r), ujung: Pt = [pang[0] + ux * pj, pang[1] + uy * pj * 0.6 + pj * 0.35], nx = -uy, ny = ux;
    const mid: Pt = [(pang[0] + ujung[0]) / 2, (pang[1] + ujung[1]) / 2 - 50];
    const sobek = Array.from({ length: 7 }, (_, j) => { const q = (j + 1) / 8, px = mix(pang[0], ujung[0], q), py = mix(pang[1], ujung[1], q) - 50 * Math.sin(q * Math.PI), w = 70 * Math.sin(q * Math.PI) + 10; return `M ${px} ${py} l ${nx * w + 10 * R(j, i)} ${ny * w + 30} l ${-nx * 6} ${-ny * 6} Z M ${px} ${py} l ${-nx * w * 0.8} ${-ny * w * 0.8 + 30} l 6 4 Z`; }).join(' ');
    return <g key={i}><path d={`M ${pang[0]} ${pang[1]} Q ${mid[0]} ${mid[1]} ${ujung[0]} ${ujung[1]}`} stroke={c} strokeWidth={8} fill="none" /><path d={sobek} fill={c} />
      <path d={`M ${pang[0]} ${pang[1]} Q ${mid[0]} ${mid[1]} ${ujung[0]} ${ujung[1]}`} stroke={tepi} strokeWidth={2} fill="none" opacity={0.3} /></g>; })}
</g>);

/** pagar bambu belah, sedikit miring, tiang tiap ±120 px */
export const PagarBambu: React.FC<{ x0: number; x1: number; y: number; h?: number; c?: string; tepi?: string; seed?: number; tepiOp?: number }> = ({ x0, x1, y, h = 200, c = HITAM, tepi = '#ffc27a', seed = 0, tepiOp = 0.4 }) => {
  const n = Math.max(2, Math.round(Math.abs(x1 - x0) / 34));
  return (<g>
    {Array.from({ length: n }, (_, i) => { const px = mix(x0, x1, i / (n - 1)), hh = h * (0.85 + 0.25 * R(i, seed)), m = 4 * (R(i, seed + 1) - 0.5); return <g key={i}><path d={`M ${px - 7} ${y} L ${px - 7 + m} ${y - hh} L ${px} ${y - hh - 14} L ${px + 7 + m} ${y - hh} L ${px + 7} ${y} Z`} fill={c} /><path d={`M ${px + 6} ${y} L ${px + 6 + m} ${y - hh}`} stroke={tepi} strokeWidth={1.6} opacity={tepiOp} /></g>; })}
    {[0.3, 0.72].map((q) => <path key={q} d={`M ${x0 - 10} ${y - h * q} L ${x1 + 10} ${y - h * q + 6}`} stroke={c} strokeWidth={10} />)}
  </g>);
};

// ---------------------------------------------------------------------------------------------------------------
// TANAH BECEK, JALAN SETAPAK, GENANGAN, JEJAK
// ---------------------------------------------------------------------------------------------------------------
/** genangan air yang memantulkan lampu: elips gelap mengilap, pantulan api bergetar di (px) */
export const Genangan: React.FC<{ x: number; y: number; rx: number; ry: number; t: number; px?: number | null; c?: string; kilau?: string; seed?: number; riak?: number; terang?: number }> = ({ x, y, rx, ry, t, px = null, c = '#2e2a2c', kilau = '#ffcf8a', seed = 0, riak = 1.8, terang = 1 }) => {
  const id = uid('gn'), d = halus(gumpalan(x, y, rx, ry, 12, seed, 0.18));
  return (<g>
    <defs><clipPath id={id}><path d={d} /></clipPath><linearGradient id={id + 'g'} x1="0" y1={y - ry} x2="0" y2={y + ry} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#6a5a5a" /><stop offset="1" stopColor={c} /></linearGradient></defs>
    <path d={d} fill={`url(#${id}g)`} />
    <g clipPath={`url(#${id})`}>
      {px !== null && Array.from({ length: 10 }, (_, i) => { const u = i / 10, yy = y - ry * 0.7 + ry * 1.5 * u, w = (30 + 40 * u) * (0.6 + 0.4 * sn(t * 2.3 + i * 1.3)); return <rect key={i} x={px - w / 2 + 6 * sn(t * 1.7 + i)} y={yy} width={w} height={3 + 2 * u} rx={2} fill={kilau} opacity={terang * (0.7 - 0.5 * u) * kedip(t, i + seed)} />; })}
      {riak > 0 && <RiakGenangan x={x + rx * 0.3 * (R(seed, 1) - 0.5)} y={y} t={t} ulang={riak} t0={R(seed, 2) * 2} s={Math.min(1, rx / 200)} c={kilau} />}
    </g>
    <path d={d} stroke="#000" strokeWidth={3} fill="none" opacity={0.5} />
  </g>);
};

/** tanah becek: pita tanah gelap dengan bercak lumpur dan sorot basah dari arah lampu (lx) */
export const TanahBecek: React.FC<{ y: number; t: number; lx?: number; c?: string; seed?: number; tinggi?: number; kilau?: string }> = ({ y, t, lx = W / 2, c = '#140c0a', seed = 0, tinggi = 40, kilau = '#ffcf8a' }) => {
  const id = uid('tb');
  return (<g>
    <defs><linearGradient id={id} x1="0" y1={y} x2="0" y2={H} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#3a2620" /><stop offset="0.25" stopColor={c} /><stop offset="1" stopColor="#060303" /></linearGradient></defs>
    <path d={halus([[-200, y + 20], ...Array.from({ length: 9 }, (_, i) => [i * 160 - 100, y - tinggi * R(i, seed)] as Pt), [W + 200, y + 20], [W + 200, H + 200], [-200, H + 200]])} fill={`url(#${id})`} />
    {Array.from({ length: 26 }, (_, i) => { const u = R(i, seed + 3), yy = y + 20 + (H - y) * u * u, xx = R(i, seed + 4) * W, w = 30 + 140 * u; const dek = cl(1 - Math.abs(xx - lx) / 700);
      return <path key={i} d={`M ${xx - w} ${yy} Q ${xx} ${yy - 4 - 3 * u} ${xx + w} ${yy + 2}`} stroke={kilau} strokeWidth={1.5 + 2 * u} fill="none" strokeLinecap="round" opacity={0.03 + 0.2 * dek * (0.6 + 0.4 * sn(t * 1.3 + i))} />; })}
  </g>);
};

/** jejak kaki kecil basah: berjejer dari (x0,y0) ke (x1,y1), n jejak, u = berapa yang tampak (0..1), mengecil menjauh */
export const JejakKaki: React.FC<{ x0: number; y0: number; x1: number; y1: number; n?: number; u?: number; s0?: number; s1?: number; c?: string; kilau?: string; t: number }> = ({ x0, y0, x1, y1, n = 12, u = 1, s0 = 1, s1 = 0.4, c = '#0a0604', kilau = '#ffe0b0', t }) => (<g>
  {Array.from({ length: n }, (_, i) => { const q = i / (n - 1); if (q > u + 1e-6) return null; const px = mix(x0, x1, q), py = mix(y0, y1, q), sk = mix(s0, s1, q), sd = i % 2 ? 1 : -1, an = Math.atan2(y1 - y0, x1 - x0) * 57.3 + 90;
    return <g key={i} transform={`translate(${px + sd * 18 * sk} ${py}) rotate(${an}) scale(${sk} ${sk * 0.5})`}>
      <path d="M -13 18 Q -16 -4 -9 -20 Q 0 -28 9 -20 Q 15 -4 12 18 Q 0 28 -13 18 Z" fill={c} opacity={0.9} />
      {[-10, -4, 2, 8, 13].map((jx, j) => <ellipse key={j} cx={jx * 0.9} cy={-30 - (j === 0 ? 2 : j === 4 ? -6 : 0)} rx={3.4 - j * 0.3} ry={4} fill={c} />)}
      <path d="M -9 -16 Q 0 -24 9 -16" stroke={kilau} strokeWidth={2} fill="none" opacity={0.5 + 0.2 * sn(t * 2 + i)} />
    </g>; })}
</g>);

// ---------------------------------------------------------------------------------------------------------------
// RUMAH NENEK, NISAN KAYU, DESA JAUH
// ---------------------------------------------------------------------------------------------------------------
/** rumah kayu nenek tampak depan: atap kampung, dinding papan, pintu dua daun di tengah (buka 0..1) yang terang dari dalam,
 *  amben di teras, kentongan kecil. (x, y) = tengah bawah, lebar ±1000 pada s = 1. terang = cahaya dalam rumah. */
export const RumahNenek: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; tepi?: string; buka?: number; terang?: number; seed?: number; dalam?: React.ReactNode }> = ({ x, y, s = 1, t, c = HITAM, tepi = '#ffc27a', buka = 1, terang = 1, seed = 0, dalam }) => {
  const id = uid('rn'), k = kedip(t, seed) * terang, bk = cl(buka);
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><radialGradient id={id} cx="0" cy="-260" r="320" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#ffd890" stopOpacity={0.95 * k} /><stop offset="0.6" stopColor="#e08a40" stopOpacity={0.7 * k} /><stop offset="1" stopColor="#5a2a10" stopOpacity={0.5 * k} /></radialGradient></defs>
    {/* atap kampung pelana */}
    <path d="M -560 -560 L -300 -820 L 300 -820 L 560 -560 L 520 -548 L 290 -790 L -290 -790 L -520 -548 Z" fill={c} />
    <path d="M -520 -560 L -290 -790 L 290 -790 L 520 -560 Z" fill={c} />
    {Array.from({ length: 18 }, (_, i) => <path key={i} d={`M ${-500 + i * 58} -560 L ${-290 + i * 34} -790`} stroke="#2a1810" strokeWidth={2} opacity={0.6} />)}
    <path d="M -560 -560 L -300 -820 L 300 -820 L 560 -560" stroke={tepi} strokeWidth={3} fill="none" opacity={0.25 * k} />
    {/* dinding papan */}
    <rect x={-470} y={-560} width={940} height={540} fill={c} />
    {Array.from({ length: 21 }, (_, i) => <path key={i} d={`M ${-460 + i * 46} -556 L ${-460 + i * 46} -24`} stroke="#3a2214" strokeWidth={2} opacity={0.5} />)}
    {/* jendela kecil dengan sedikit cahaya dari celah */}
    {[-320, 320].map((jx) => <g key={jx}><rect x={jx - 70} y={-440} width={140} height={150} fill="#2a160c" />{Array.from({ length: 6 }, (_, j) => <rect key={j} x={jx - 66} y={-436 + j * 25} width={132} height={14} fill={c} />)}
      {Array.from({ length: 6 }, (_, j) => <rect key={`c${j}`} x={jx - 66} y={-422 + j * 25} width={132} height={3} fill="#ffb060" opacity={0.5 * k} />)}</g>)}
    {/* pintu: ruang dalam terang, dua daun pintu membuka ke dalam */}
    <rect x={-130} y={-500} width={260} height={480} fill={`url(#${id})`} />
    {dalam}
    <path d={`M -130 -500 L ${-130 + 130 * (1 - bk)} -500 L ${-130 + 130 * (1 - bk)} -20 L -130 -20 Z`} fill={c} />
    <path d={`M 130 -500 L ${130 - 130 * (1 - bk)} -500 L ${130 - 130 * (1 - bk)} -20 L 130 -20 Z`} fill={c} />
    {bk > 0.05 && <g><path d="M -130 -500 L -160 -480 L -160 -40 L -130 -20 Z M 130 -500 L 160 -480 L 160 -40 L 130 -20 Z" fill={c} /></g>}
    <rect x={-150} y={-520} width={300} height={24} fill={c} />
    {/* tumpahan cahaya pintu di tanah */}
    <path d={`M ${-130 * bk} -20 L ${130 * bk} -20 L ${260 * bk} 140 L ${-260 * bk} 140 Z`} fill="#ffb060" opacity={0.22 * k} />
    {/* amben di teras kiri, kentongan kecil */}
    <path d="M -440 -150 L -220 -150 L -220 -130 L -440 -130 Z M -430 -130 L -430 -20 M -230 -130 L -230 -20" stroke={c} strokeWidth={12} fill={c} />
    <rect x={240} y={-420} width={18} height={100} rx={8} fill={c} transform={`rotate(${2 * sn(t * 0.7 + seed)} 249 -420)`} />
    {/* tiang teras */}
    {[-470, 470].map((tx) => <rect key={tx} x={tx - 14} y={-560} width={28} height={560} fill={c} />)}
    <rect x={-520} y={-20} width={1040} height={30} fill={c} />
  </g>);
};

/** nisan kayu sederhana dengan gundukan tanah dan taburan bunga (kenangan) */
export const Nisan: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; tepi?: string; seed?: number; bunga?: string }> = ({ x, y, s = 1, t, c = HITAM, tepi = '#ffe0a0', seed = 0, bunga = '#e8c0a0' }) => (<g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d={halus([[-300, 0], [-260, -50], [-100, -80], [100, -80], [260, -50], [300, 0]])} fill={c} />
  <path d="M -24 -60 L -24 -300 Q 0 -330 24 -300 L 24 -60 Z" fill={c} />
  <path d="M 24 -300 L 24 -60" stroke={tepi} strokeWidth={3} opacity={0.5} />
  <path d="M -14 -250 L 14 -250 M -10 -220 L 10 -220 M -12 -190 L 12 -190" stroke={tepi} strokeWidth={2} opacity={0.4} />
  {Array.from({ length: 22 }, (_, i) => <ellipse key={i} cx={-240 + 480 * R(i, seed)} cy={-30 - 46 * R(i, seed + 1)} rx={6} ry={4} fill={i % 3 ? bunga : '#f0e0c0'} opacity={0.8} transform={`rotate(${R(i, seed + 2) * 180} ${-240 + 480 * R(i, seed)} ${-30 - 46 * R(i, seed + 1)})`} />)}
</g>);

/** desa jauh malam: bukit berlapis, pucuk kelapa, atap rumah gelap, sawah tergenang memantulkan langit */
export const DesaJauh: React.FC<{ t: number; y: number; c?: string; c2?: string; seed?: number; sawah?: boolean; kilau?: string }> = ({ t, y, c = '#1a1216', c2 = '#100a0c', seed = 0, sawah = true, kilau = '#c8a890' }) => (<g>
  <path d={halus([[-200, y], [-100, y - 120], [200, y - 170], [480, y - 110], [760, y - 200], [1100, y - 130], [1300, y], [1300, y + 200], [-200, y + 200]])} fill={c} />
  {Array.from({ length: 12 }, (_, i) => { const px = -40 + i * 100 + 30 * R(i, seed), ph = 140 + 120 * R(i, seed + 1), py = y - 60 - 40 * R(i, seed + 2), sw = 6 * anginT(t, seed + i);
    return <g key={i} fill={c2} stroke={c2}><path d={`M ${px} ${py} Q ${px + 10} ${py - ph * 0.5} ${px + 18 + sw * 0.5} ${py - ph}`} strokeWidth={6} fill="none" />
      {Array.from({ length: 7 }, (_, j) => { const an = rad(-180 + j * 30 + 8 * sn(t * 0.9 + j + i)); return <path key={j} d={`M ${px + 18 + sw * 0.5} ${py - ph} q ${cs(an) * 40} ${sn(an) * 30 - 10} ${cs(an) * 80} ${sn(an) * 30 + 30}`} strokeWidth={5} fill="none" />; })}</g>; })}
  {Array.from({ length: 7 }, (_, i) => { const px = 60 + i * 150 + 40 * R(i, seed + 5), w = 90 + 50 * R(i, seed + 6), py = y - 10; return <path key={`r${i}`} d={`M ${px - w} ${py} L ${px - w * 0.6} ${py - 60} L ${px + w * 0.6} ${py - 60} L ${px + w} ${py} Z`} fill={c2} />; })}
  <rect x={-200} y={y - 4} width={1500} height={300} fill={c2} />
  {sawah && Array.from({ length: 9 }, (_, i) => { const yy = y + 30 + i * i * 6, w = 300 + i * 40; return <g key={`s${i}`}><path d={`M -200 ${yy} L 1300 ${yy + 4}`} stroke="#000" strokeWidth={4 + i} /><rect x={-200} y={yy + 4} width={1500} height={8 + i * 2} fill={kilau} opacity={0.12 + 0.04 * sn(t * 0.8 + i)} />{[0, 1, 2].map((j) => <path key={j} d={`M ${((j * 420 + i * 97 + t * 8) % 1400) - 200} ${yy + 10 + i} l ${w * 0.2} 0`} stroke={kilau} strokeWidth={2} opacity={0.25} />)}</g>; })}
</g>);
