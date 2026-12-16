import React from 'react';
import type { SP } from '../tipe';
import { W, H, mix, sm, cl, sn, R, uid } from '../visual/alat';
import { Pendar, Siluet, BayangDinding, BayangLantai, Kabur, Berkas, Halo } from '../visual/cahaya';
import { GESTUR, Lengan, jalankanGestur, sudutPose, type Pose, type NamaGestur } from '../visual/gestur';
import type { Bingkai } from '../visual/framing';
import type { CeritaIrama } from '../irama/irama';
import { KALIMAT_KAINBAYI } from './kalimat';
import { HITAM, SU_SORE, SU_MAGHRIB, SU_LUAR, SU_KENANG, Langit, Burung, Kelapa, Pisang, RumpunBambu, PagarBambu, KampungJauh, Halaman, Rumput, Jemuran, KainGantung, KAIN_BAYI, Kabut, Debu, halus, type Kain } from './alam';
import { RumahPapan, DindingBilik, Rangka, Lantai, Tikar, TumpukanBaju, AyunanBayi, Pelita, Tungku, RakDapur, JendelaDalam, Penggilingan, MakamBayi } from './rumah';
import { Orang, PelitaTangan, KainDiTangan, type Jenis, type Sikap } from './tokoh';
import { WajahDekat, BayiDekat, type JenisWajah } from './wajah';

// VIDEO: "Kain Bayi Jangan Dibiarkan di Luar Saat Maghrib". Semua tokoh, tempat, benda dan adegan baru (folder kainbayi/).
// Satu sumber cahaya hangat per tempat: matahari sore (halaman, penggilingan), cahaya jendela (ruang tengah sore),
// tungku (dapur), langit maghrib (halaman maghrib), lampu jendela/pelita (malam), pelita Lastri (kenangan).
// Storyboard per kalimat: /mnt/project-files/kainbayi/storyboard-kainbayi.md.

type Pt = [number, number];
const TEPI = '#ffd49a';

/** kamera dunia: titik (cx, cy) dunia tampil di tengah layar dengan zoom z, miring = rol kamera (derajat) */
const Pandang: React.FC<{ cx: number; cy: number; z: number; miring?: number; children: React.ReactNode }> = ({ cx, cy, z, miring = 0, children }) =>
  <g transform={`translate(${W / 2} ${H / 2}) rotate(${miring}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>;
const ts_ = (o: SP['o']) => (o._ts ?? 0) as number;
const p_ = (o: SP['o']) => (o._p ?? 0) as number;
const dur_ = (o: SP['o']) => (o._dur ?? 3) as number;
/** rentang bicara dalam shot (detik relatif shot) */
const bc = (o: SP['o'], a = 0.15, b = 0.2): [number, number][] => [[a, Math.max(a + 0.3, dur_(o) - b)]];
const ges = (urut: [number, NamaGestur | Pose][], ts: number, seed = 0, bicara: [number, number][] = [], gemetar = 0) => jalankanGestur(urut, ts, { seed, bicara, gemetar });
const angkaToleh = (ts: number, mulai: number, lama = 0.35) => sm((ts - mulai) / lama);

/** satu tokoh dengan garis cahaya di sisi lampu dan bayangan lantai menjauhi lampu */
type TP = { jenis: Jenis; x: number; y: number; s: number; dir?: 1 | -1; pose?: Pose; sikap?: Sikap; toleh?: number; jalan?: number; langkah?: number; bawa?: React.ReactNode; bawaB?: React.ReactNode; gendong?: boolean; karung?: boolean; tas?: boolean; seed?: number; c?: string };
const Tokoh: React.FC<TP & { t: number; lx: number; ly: number; tepi?: string; bayang?: number; angin?: number }> = ({ t, lx, ly, tepi = TEPI, bayang = 0.5, angin = 0.25, ...o }) => {
  const badan = <Orang t={t} angin={angin} {...o} />;
  return (<g>
    {bayang > 0 && <BayangLantai x={o.x} y={o.y} lx={lx} op={bayang} panjang={0.7}>{badan}</BayangLantai>}
    <Siluet cx={o.x} cy={o.y - 450 * o.s} lx={lx} ly={ly} warna={tepi} tebal={Math.max(2, 7 * o.s)}>{badan}</Siluet>
  </g>);
};

/** nada kenangan: sepia hangat pudar dengan vinyet dan butir film (dibuat baru untuk video ini) */
const Lampau: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const id = uid('lp');
  return (<g>
    <defs><filter id={id} x="0" y="0" width={W} height={H} filterUnits="userSpaceOnUse"><feColorMatrix type="matrix" values="0.45 0.52 0.12 0 0.04  0.36 0.48 0.1 0 0.02  0.24 0.36 0.08 0 0  0 0 0 1 0" /></filter>
      <radialGradient id={id + 'v'} cx="0.5" cy="0.46" r="0.72"><stop offset="0.5" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#120a04" stopOpacity={0.9} /></radialGradient></defs>
    <g filter={`url(#${id})`}>{children}</g>
    <rect width={W} height={H} fill={`url(#${id}v)`} />
    <rect width={W} height={H} fill="#f4dcac" opacity={0.05} />
  </g>);
};

// =====================================================================================
// DUNIA 1: HALAMAN RUMAH (sore -> maghrib -> malam). Rumah papan di kiri, jemuran kain bayi di kanan.
// =====================================================================================
type Waktu = 'sore' | 'maghrib' | 'malam';
const CAHAYA_LUAR: Record<Waktu, Pt> = { sore: [230, 930], maghrib: [330, 1010], malam: [300, 1060] };
type LuarP = { t: number; w: Waktu; angin?: number; sendiri?: number; sendiriKuat?: number; hilang?: number[]; tarik?: [number, number]; tokoh?: TP[]; depan?: React.ReactNode; tengah?: React.ReactNode; pintu?: number; senja?: number };
const DuniaLuar: React.FC<LuarP> = ({ t, w, angin = 0.25, sendiri = -1, sendiriKuat = 0, hilang = [], tarik, tokoh = [], depan, tengah, pintu = 0.25, senja = 0 }) => {
  const [lx, ly] = CAHAYA_LUAR[w];
  const su = w === 'sore' ? SU_SORE : w === 'maghrib' ? SU_MAGHRIB : SU_LUAR;
  const gelap = w === 'malam' ? 0.38 : 0;
  return (<g>
    <Langit su={su} lx={lx} ly={ly} t={t} matahari={w === 'sore' ? mix(46, 38, senja) : 0} awan={0.45} seed={3} bulan={w === 'malam' ? [840, 420] : null} />
    {w !== 'malam' && <Burung t={t} x={420} y={560} n={6} kelelawar={w === 'maghrib'} seed={2} />}
    <KampungJauh t={t} y={1010} c={w === 'sore' ? '#5a2a1e' : '#3a1418'} lampu={w === 'sore' ? 0.15 : 1} masjidX={760} />
    <Kabut t={t} y={1010} op={0.3} c={w === 'sore' ? '#f0b080' : '#c8706a'} />
    <RumpunBambu t={t} x={40} y={1130} s={0.95} c="#1e0c0a" kuat={angin} seed={4} n={10} />
    <Kelapa t={t} x={1010} y={1120} s={0.85} c="#1a0a08" kuat={angin} seed={5} />
    {w === 'maghrib' && <Pendar x={lx + 200} y={ly + 40} r={900} c="#ff9a5a" t={t} seed={8} op={0.45} />}
    <Halaman y={1100} lx={lx} c={w === 'sore' ? '#3a2014' : w === 'maghrib' ? '#3a1c14' : '#2a1410'} />
    <PagarBambu x0={-40} x1={1120} y={1150} s={0.75} c="#160a07" pintu={[790, 900]} buka={0.7} seed={2} />
    <RumahPapan x={300} y={1270} s={0.72} t={t} c="#120806" lampu={w === 'malam' ? 1 : w === 'maghrib' ? 0.7 : 0} pintu={pintu} lx={lx} />
    {tengah}
    <Jemuran t={t} x0={600} x1={1040} y={1340} s={0.95} kain={KAIN_BAYI} angin={angin} sendiri={sendiri} sendiriKuat={sendiriKuat} hilang={hilang} tarik={tarik} lx={lx} ly={ly} terang={w === 'malam' ? 0.45 : w === 'maghrib' ? 0.75 : 1} seed={7} />
    {tokoh.map((o, i) => <Tokoh key={i} t={t} lx={lx} ly={ly} angin={angin} {...o} />)}
    <Pisang t={t} x={1060} y={1760} s={1.1} c="#0a0403" kuat={angin} seed={8} />
    <Rumput t={t} x0={-20} x1={1100} y={1860} h={110} c="#080302" kuat={angin} seed={9} />
    <Kabut t={t} y={1500} op={w === 'sore' ? 0.12 : 0.22} c={w === 'sore' ? '#f0c090' : '#b86a5a'} seed={4} laju={1.3} />
    {depan}
    {gelap > 0 && <rect width={W} height={H} fill="#06020a" opacity={gelap} />}
  </g>);
};

// =====================================================================================
// DUNIA 2: RUANG TENGAH (dinding bilik, jendela ke jemuran, ayunan bayi). Sore: cahaya jendela. Malam: pelita.
// =====================================================================================
const JEN: [number, number, number, number] = [800, 1090, 300, 340];
type RuangP = { t: number; malam?: boolean; ayun?: number; tokoh?: TP[]; depan?: React.ReactNode; tengah?: React.ReactNode; bayangDinding?: boolean; jemuranAngin?: number; sendiri?: number };
const DuniaRuang: React.FC<RuangP> = ({ t, malam = false, ayun = 0, tokoh = [], depan, tengah, bayangDinding = false, jemuranAngin = 0.25, sendiri = -1 }) => {
  const lx = malam ? 190 : JEN[0], ly = malam ? 940 : JEN[1] - 200;
  const [jx, jy, jw, jh] = JEN;
  return (<g>
    <DindingBilik lx={lx} ly={ly} t={t} r={malam ? 900 : 1150} terang={malam ? ['#f0b066', '#9a4c24', '#2a1008'] : ['#ffd8a0', '#c07a44', '#3a1a0c']} seed={2} />
    <JendelaDalam x={jx} y={jy} w={jw} h={jh} t={t} tirai={1}>
      <g transform={`translate(${jx - 540 * 0.5} ${jy - jh - 330}) scale(0.5)`}>
        <Langit su={malam ? SU_LUAR : SU_SORE} lx={malam ? 600 : 300} ly={malam ? 900 : 1100} t={t} matahari={malam ? 0 : 40} bulan={malam ? [700, 700] : null} />
        <KampungJauh t={t} y={1180} c="#4a2018" lampu={malam ? 1 : 0.1} />
        <Halaman y={1240} lx={540} c="#3a2014" />
        <Jemuran t={t} x0={220} x1={900} y={1250} s={0.9} angin={jemuranAngin} sendiri={sendiri} sendiriKuat={sendiri >= 0 ? 0.8 : 0} lx={300} ly={1100} terang={malam ? 0.4 : 1} />
        {malam && <rect x={-100} y={0} width={1300} height={2000} fill="#0a0410" opacity={0.35} />}
      </g>
    </JendelaDalam>
    {!malam && <Berkas pts={[[jx - jw / 2, jy - jh], [jx + jw / 2, jy - jh], [jx - 40, 1600], [jx - 560, 1560]]} c="#ffd8a0" op={0.18} t={t} debu={22} />}
    {/* rak dinding dan pelita */}
    <rect x={110} y={1010} width={170} height={12} fill={HITAM} />
    <path d="M 120 1022 L 150 1060 M 270 1022 L 240 1060" stroke={HITAM} strokeWidth={8} />
    {malam ? <Pelita x={190} y={1010} t={t} s={1.15} seed={4} pendar={1.1} /> : <Pelita x={190} y={1010} t={t} s={1.15} seed={4} nyala={0} />}
    <rect x={40} y={1100} width={60} height={80} rx={6} fill={HITAM} opacity={0.9} />
    {/* kalender dan sarung tergantung di paku */}
    <path d="M 560 700 L 640 700 L 640 820 L 560 820 Z" fill={HITAM} opacity={0.85} />
    <path d={`M 980 620 Q 1000 760 ${990 + 6 * sn(t * 0.8)} 900 L 1060 900 Q 1056 760 1060 620 Z`} fill="#3a1a12" opacity={0.9} />
    <Rangka tiang={[30, 1050]} yAtas={360} yLantai={1400} />
    <Lantai y={1400} lx={lx} terang={malam ? '#c8803e' : '#e0a060'} />
    <Tikar x={620} y={1420} w={780} d={300} />
    {bayangDinding && <BayangDinding lx={lx} ly={ly} m={1.5} op={0.5} blur={10}>{tokoh.map((o, i) => <Orang key={i} t={t} {...o} />)}</BayangDinding>}
    <BayangDinding lx={lx} ly={ly} m={1.3} op={0.35} blur={8}><AyunanBayi x={440} yAtas={360} panjang={650} t={t} ayun={ayun} /></BayangDinding>
    <AyunanBayi x={440} yAtas={360} panjang={650} t={t} ayun={ayun} lx={lx} ly={ly} />
    <TumpukanBaju x={880} y={1580} s={0.75} lx={lx} />
    {tengah}
    {tokoh.map((o, i) => <Tokoh key={i} t={t} lx={lx} ly={ly} angin={0.08} bayang={0.45} {...o} />)}
    {depan}
  </g>);
};

// =====================================================================================
// DUNIA 3: DAPUR (tungku, rak piring, jendela kecil ke jemuran). Cahaya: api tungku.
// =====================================================================================
const DuniaDapur: React.FC<{ t: number; tokoh?: TP[]; senja?: number }> = ({ t, tokoh = [], senja = 0 }) => {
  const lx = 440, ly = 1420;
  return (<g>
    <DindingBilik lx={lx} ly={ly} t={t} r={1000} terang={['#ffb070', '#9a4420', '#24100a']} seed={5} />
    <JendelaDalam x={780} y={960} w={240} h={260} t={t} tirai={0.6} teralis>
      <g transform="translate(562 430) scale(0.42)">
        <Langit su={SU_MAGHRIB} lx={500} ly={1000 - 200 * senja} t={t} />
        <KampungJauh t={t} y={1100} c="#3a1418" lampu={senja} />
        <Halaman y={1160} lx={500} c="#2a1410" />
        <Jemuran t={t} x0={180} x1={860} y={1170} s={0.9} angin={0.3} lx={500} ly={1000} terang={0.8} />
      </g>
    </JendelaDalam>
    <Lantai y={1470} lx={lx} terang="#d07a3a" />
    <RakDapur x={930} y={1520} s={0.9} />
    {/* bayangan rak dan tungku di dinding */}
    <BayangDinding lx={lx} ly={ly} m={1.4} op={0.35}><RakDapur x={930} y={1520} s={0.9} /></BayangDinding>
    {tokoh.map((o, i) => <Tokoh key={i} t={t} lx={lx} ly={ly - 60} angin={0.05} bayang={0.4} tepi="#ffb870" {...o} />)}
    <Tungku x={lx} y={1600} s={1} t={t} seed={3} />
    <Debu t={t} x0={200} y0={700} x1={700} y1={1300} n={14} c="#ffd0a0" op={0.4} />
  </g>);
};

// =====================================================================================
// DUNIA 4: PENGGILINGAN PADI SORE (Arman bekerja)
// =====================================================================================
const DuniaGiling: React.FC<{ t: number; tokoh?: TP[] }> = ({ t, tokoh = [] }) => {
  const lx = 820, ly = 960;
  return (<g>
    <Langit su={SU_SORE} lx={lx} ly={ly} t={t} matahari={44} awan={0.5} seed={9} />
    <Burung t={t} x={700} y={620} n={7} seed={5} />
    <KampungJauh t={t} y={1040} c="#6a3020" lampu={0} masjidX={-400} seed={3} />
    <Kabut t={t} y={1040} op={0.4} c="#f8c090" seed={2} />
    <Halaman y={1100} lx={lx} c="#4a2a16" />
    {/* petak sawah berkilau */}
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-100} ${1130 + i * 60 + i * i * 6} L ${1180} ${1120 + i * 62 + i * i * 6}`} stroke="#ffd090" strokeOpacity={0.18 - i * 0.02} strokeWidth={3} />)}
    <Kelapa t={t} x={120} y={1140} s={0.9} c="#1a0a06" seed={2} />
    <Kelapa t={t} x={230} y={1150} s={0.7} c="#1a0a06" seed={6} lengkung={-0.2} />
    <Penggilingan x={430} y={1320} s={0.85} t={t} c="#140806" />
    {tokoh.map((o, i) => <Tokoh key={i} t={t} lx={lx} ly={ly} {...o} />)}
    <Rumput t={t} x0={-20} x1={1100} y={1850} h={120} c="#0a0403" seed={3} />
  </g>);
};

// =====================================================================================
// DUNIA 5: PINTU RUMAH (teras dekat): pintu kiri bercahaya dari dalam, halaman dan jemuran terlihat di kanan.
// =====================================================================================
const DuniaPintu: React.FC<{ t: number; w: Waktu; pintu?: number; tokoh?: TP[]; angin?: number; depan?: React.ReactNode }> = ({ t, w, pintu = 0.8, tokoh = [], angin = 0.25, depan }) => {
  const dx = 330, dy = 1520, dw = 250, dh = 620, lx = dx, ly = dy - 300;
  const id = uid('dp');
  return (<g>
    <Langit su={w === 'malam' ? SU_LUAR : SU_MAGHRIB} lx={900} ly={1150} t={t} bulan={w === 'malam' ? [900, 500] : null} />
    <KampungJauh t={t} y={1200} s={1.2} c="#3a1418" lampu={1} masjidX={900} />
    <Halaman y={1260} lx={800} c="#2a1410" />
    <Jemuran t={t} x0={700} x1={1080} y={1250} s={0.6} angin={angin} lx={900} ly={1150} terang={w === 'malam' ? 0.4 : 0.75} seed={3} />
    {/* dinding papan rumah */}
    <rect x={-100} y={200} width={760} height={1330} fill="#1a0c08" />
    {Array.from({ length: 22 }, (_, i) => <rect key={i} x={-100 + i * 36} y={200} width={3} height={1330} fill="#000" opacity={0.6} />)}
    <defs><radialGradient id={id} cx={lx} cy={ly} r={560} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#ffb060" stopOpacity={0.55} /><stop offset="1" stopColor="#ffb060" stopOpacity={0} /></radialGradient>
      <linearGradient id={id + 'd'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffdca0" /><stop offset="1" stopColor="#e08a40" /></linearGradient></defs>
    <rect x={-100} y={200} width={760} height={1330} fill={`url(#${id})`} />
    {/* lubang pintu bercahaya: isi ruang dalam samar (pelita, dinding) */}
    <rect x={dx - dw / 2} y={dy - dh} width={dw} height={dh} fill={`url(#${id + 'd'})`} />
    <Pelita x={dx + 60} y={dy - 300} s={0.8} t={t} seed={6} pendar={0.6} />
    <path d={`M ${dx - dw / 2} ${dy - dh} L ${dx - dw / 2 - dw * 0.62 * pintu} ${dy - dh + 30 * pintu} L ${dx - dw / 2 - dw * 0.62 * pintu} ${dy + 16 * pintu} L ${dx - dw / 2} ${dy} Z`} fill="#120806" />
    <rect x={dx - dw / 2 - 18} y={dy - dh - 20} width={dw + 36} height={20} fill={HITAM} />
    <rect x={dx - dw / 2 - 18} y={dy - dh} width={18} height={dh} fill={HITAM} /><rect x={dx + dw / 2} y={dy - dh} width={18} height={dh} fill={HITAM} />
    <Pendar x={dx} y={dy - 300} r={420} t={t} seed={3} op={0.7} />
    {/* atap emper dan tiang teras */}
    <path d={`M -100 200 L 1180 120 L 1180 200 L -100 300 Z`} fill={HITAM} />
    <rect x={620} y={240} width={34} height={1300} fill={HITAM} />
    {/* lantai teras papan */}
    <rect x={-100} y={dy} width={1300} height={420} fill="#140805" />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-100} y={dy + i * 52} width={1300} height={2} fill="#3a1a0e" opacity={0.6} />)}
    {tokoh.map((o, i) => <Tokoh key={i} t={t} lx={lx} ly={ly} tepi="#ffc888" angin={angin} {...o} />)}
    {depan}
    {w === 'malam' && <rect width={W} height={H} fill="#06020a" opacity={0.2} />}
  </g>);
};

// =====================================================================================
// DUNIA 6: KENANGAN (malam lama): jemuran kampung, perempuan berpelita, makam kecil
// =====================================================================================
const DuniaKenangan: React.FC<{ t: number; lastri?: TP; lx: number; ly: number; makam?: boolean }> = ({ t, lastri, lx, ly, makam = false }) => (<g>
  <Langit su={SU_KENANG} lx={lx} ly={ly} t={t} bulan={[820, 420]} awan={0.3} seed={6} />
  <KampungJauh t={t} y={1060} c="#2a1c14" lampu={0.3} masjidX={300} seed={5} />
  <Halaman y={1120} lx={lx} c="#2a1c12" />
  {!makam && <g>
    <Jemuran t={t} x0={80} x1={520} y={1160} s={0.6} angin={0.2} kain={[]} lx={lx} ly={ly} seed={2} />
    <Jemuran t={t} x0={600} x1={1060} y={1180} s={0.65} angin={0.2} kain={KAIN_BAYI.slice(0, 3)} lx={lx} ly={ly} terang={0.5} seed={4} />
    <RumpunBambu t={t} x={1000} y={1180} s={0.7} c="#1a1410" seed={8} n={7} kuat={0.15} />
  </g>}
  {makam && <g>
    {/* pohon kamboja */}
    <path d="M 780 1500 Q 770 1300 820 1180 Q 860 1100 940 1060 M 820 1200 Q 740 1120 700 1040" stroke="#0e0806" strokeWidth={30} fill="none" strokeLinecap="round" />
    {Array.from({ length: 18 }, (_, i) => <ellipse key={i} cx={680 + R(i, 1) * 300} cy={990 + R(i, 2) * 120} rx={40} ry={16} transform={`rotate(${R(i, 3) * 90 - 45} ${680 + R(i, 1) * 300} ${990 + R(i, 2) * 120})`} fill="#0e0806" />)}
    <MakamBayi x={480} y={1560} s={1.4} t={t} kain />
    <MakamBayi x={140} y={1300} s={0.5} t={t} kain={false} />
  </g>}
  {lastri && <Tokoh t={t} lx={lx} ly={ly} tepi="#ffd8a0" bayang={0.5} angin={0.2} {...lastri} />}
  {lastri && <Pendar x={lx} y={ly} r={500} t={t} seed={5} op={0.7} />}
  <Kabut t={t} y={1300} op={0.3} c="#d8c0a0" seed={6} laju={0.6} />
  <Rumput t={t} x0={-20} x1={1100} y={1860} h={100} c="#0a0604" seed={4} kuat={0.15} />
</g>);

// ---------- sisipan ----------
/** latar kabur untuk close-up wajah: dunia apa saja diperbesar dan dikaburkan */
const LatarKabur: React.FC<{ b?: number; children: React.ReactNode; gelap?: number }> = ({ b = 16, children, gelap = 0.15 }) => (<g><Kabur b={b}>{children}</Kabur><rect width={W} height={H} fill="#000" opacity={gelap} /></g>);

/** tangan keriput melipat bedong di atas tikar (dilihat dari atas, sisip) */
const TanganMelipat: React.FC<{ t: number; ts: number; berhenti: number }> = ({ t, ts, berhenti }) => {
  const jalan = ts < berhenti ? 1 : cl(1 - (ts - berhenti) / 0.4);
  const lipat = 0.5 + 0.5 * sn(ts * 2.4) * jalan, kulit = '#2a120a';
  const lx = 900, ly = 400;
  return (<g>
    <rect width={W} height={H} fill="#4a2a18" />
    {/* anyaman tikar */}
    {Array.from({ length: 40 }, (_, i) => <rect key={i} x={-100 + i * 34} y={0} width={14} height={H} fill="#6a4426" opacity={0.6} />)}
    {Array.from({ length: 60 }, (_, i) => <rect key={'h' + i} x={0} y={i * 34} width={W} height={10} fill="#2a1408" opacity={0.25} />)}
    <rect width={W} height={H} fill="url(#none)" />
    <Pendar x={lx} y={ly} r={1200} c="#ffd8a0" t={t} op={0.5} />
    {/* bedong bermotif bunga yang dilipat */}
    <g transform="translate(540 1000)">
      <path d={`M -300 -200 L 300 -200 L 300 ${200 - 160 * lipat} Q 0 ${230 - 170 * lipat} -300 ${200 - 160 * lipat} Z`} fill="#f2e6d0" />
      <path d={`M -300 ${200 - 160 * lipat} Q 0 ${230 - 170 * lipat} 300 ${200 - 160 * lipat} L 300 ${200 - 330 * lipat} Q 0 ${210 - 340 * lipat} -300 ${200 - 330 * lipat} Z`} fill="#e2d2b6" opacity={lipat > 0.05 ? 1 : 0} />
      {Array.from({ length: 12 }, (_, i) => { const bx = -250 + (i % 4) * 160, by = -150 + Math.floor(i / 4) * 130; return <g key={i}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={bx + Math.cos(a * Math.PI / 180) * 14} cy={by + Math.sin(a * Math.PI / 180) * 14} rx={12} ry={8} fill="#d48a8a" opacity={0.6} />)}</g>; })}
      <path d="M -300 -200 L 300 -200" stroke="#c8a888" strokeWidth={6} />
    </g>
    {/* dua lengan keriput masuk dari atas */}
    <Lengan x={170} y={160} lg={{ b: -40 + 12 * lipat, s: 70 + 20 * lipat, g: 20, h: 'genggam' }} atas={420} bawah={400} ptangan={230} lebar={170} c={kulit} t={t} lengan="panjang" kain="#3a2418" />
    <Lengan x={910} y={160} lg={{ b: 40 - 12 * lipat, s: -70 - 20 * lipat, g: -20, h: 'genggam' }} atas={420} bawah={400} ptangan={230} lebar={170} c={kulit} t={t} seed={3} lengan="panjang" kain="#3a2418" />
    {/* urat dan keriput di punggung tangan (sorot) */}
    {[0, 1, 2].map((i) => <path key={i} d={`M ${280 + i * 30} ${600 + i * 10} q 20 60 -10 120`} stroke="#c8885a" strokeOpacity={0.25} strokeWidth={3} fill="none" />)}
  </g>);
};

/** satu kain bayi besar di tali (sisip) */
const KainDekat: React.FC<{ t: number; w: Waktu; sendiriKuat?: number; bayangTangan?: number; angin?: number; kain?: Kain[]; tarik?: number }> = ({ t, w, sendiriKuat = 0, bayangTangan = 0, angin = 0.3, kain = [KAIN_BAYI[1]], tarik = 0 }) => {
  const su = w === 'sore' ? SU_SORE : w === 'maghrib' ? SU_MAGHRIB : SU_LUAR;
  const lx = w === 'sore' ? 200 : 300, ly = w === 'sore' ? 1000 : 1200;
  return (<g>
    <Langit su={su} lx={lx} ly={ly} t={t} matahari={w === 'sore' ? 60 : 0} awan={0.3} />
    <KampungJauh t={t} y={1500} s={1.6} c="#2a1014" lampu={w === 'sore' ? 0 : 1} masjidX={300} />
    <RumpunBambu t={t} x={900} y={1700} s={1.6} c="#160806" kuat={angin} seed={6} />
    <path d={`M -100 560 Q 540 ${620 + 10 * sn(t)} 1180 560`} stroke="#140806" strokeWidth={10} fill="none" />
    {kain.map((k, i) => { const x = kain.length === 1 ? 540 : 200 + i * 340, gaib = sendiriKuat > 0 && i === 0;
      const sw = gaib ? sendiriKuat * 22 * Math.sin(t * 1.4 + 0.5) + sendiriKuat * 6 * Math.sin(t * 3.1) : angin * 22 * sn(t * 1.3 + i);
      return <g key={i}>
        {bayangTangan > 0 && i === 0 && <g opacity={bayangTangan * 0.7}><Kabur b={10}><g transform={`translate(${x - 40 + 30 * sn(t * 0.8)} ${900 + 40 * tarik})`}>
          <Lengan x={-260} y={200} lg={{ b: 100, s: 10, g: -10, h: 'cakar' }} atas={260} bawah={240} ptangan={130} lebar={50} c="#0a0302" t={t} kurus={0.6} />
        </g></Kabur></g>}
        <KainGantung x={x} y={600} k={{ ...k, w: 1.5 }} s={2.2} t={t} sway={sw} flut={gaib ? 1.6 * sendiriKuat : angin * 4} lx={lx} ly={ly} terang={w === 'malam' ? 0.5 : 1} tarik={i === 0 ? tarik : 0} />
      </g>; })}
    <Debu t={t} x0={0} y0={400} x1={W} y1={1500} n={16} op={0.35} />
  </g>);
};

/** pintu kayu dari dalam: daun menutup, palang dipasang, api pelita bergoyang */
const PintuPalang: React.FC<{ t: number; ts: number }> = ({ t, ts }) => {
  const tutup = sm(ts / 0.25), palang = sm((ts - 0.3) / 0.2), lx = 900, ly = 800;
  return (<g>
    <DindingBilik lx={lx} ly={ly} t={t} r={900} seed={8} />
    <Pelita x={900} y={860} s={1.6} t={t} seed={2} angin={1.2 * cl(1 - (ts - 0.2) / 0.8)} />
    <rect x={180} y={260} width={560} height={1500} fill="#0a0402" />
    <g transform={`translate(180 0) scale(${mix(0.25, 1, tutup)} 1)`}>
      <rect x={0} y={260} width={560} height={1500} fill="#2a140a" />
      {Array.from({ length: 7 }, (_, i) => <rect key={i} x={i * 80} y={260} width={4} height={1500} fill="#000" opacity={0.6} />)}
      <rect x={0} y={500} width={560} height={40} fill="#1a0a06" /><rect x={0} y={1400} width={560} height={40} fill="#1a0a06" />
    </g>
    <rect x={150} y={230} width={30} height={1560} fill={HITAM} /><rect x={740} y={230} width={30} height={1560} fill={HITAM} />
    {/* kait palang */}
    <rect x={120} y={940} width={70} height={60} fill={HITAM} /><rect x={730} y={940} width={70} height={60} fill={HITAM} />
    <g transform={`translate(0 ${mix(-500, 0, palang)}) rotate(${mix(-14, 0, palang)} 460 960)`}><rect x={100} y={940} width={720} height={56} rx={8} fill="#1e0e08" /><rect x={100} y={940} width={720} height={10} fill="#5a3018" opacity={0.6} /></g>
    {/* tangan Bu Siti mendorong palang */}
    <Lengan x={1180} y={1300} lg={{ b: -120 + 30 * palang, s: -20, g: 0, h: 'genggam' }} atas={300} bawah={280} ptangan={150} lebar={90} c={HITAM} t={t} />
  </g>);
};

// =====================================================================================
// SET PER SHOT
// =====================================================================================
const POSE_AYUN: Pose = { A: { b: 70, s: 10, g: -10, h: 'genggam' }, B: { b: 0, s: 14, g: 4, h: 'santai' }, angguk: 4, miring: 0, condong: 4 };
const POSE_LIPAT: Pose = { A: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.5, 0.62], ga: 100 }, B: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.46, 0.66], ga: 100 }, angguk: 14, miring: 0, condong: 10 };
const POSE_ADUK: Pose = { A: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.7, 0.36], ga: 170 }, B: { b: 6, s: 30, g: 4, h: 'santai' }, angguk: 10, miring: 0, condong: 8 };
const POSE_GENDONG: Pose = { A: { b: 0, s: 0, g: 0, h: 'terbuka', ke: [0.36, 0.5], ga: 120 }, B: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.3, 0.46], ga: 110 }, angguk: 8, miring: 0, condong: 2 };
const POSE_PELUK_LUTUT: Pose = { A: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.5, 0.7], ga: 160 }, B: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.46, 0.72], ga: 160 }, angguk: 18, miring: 0, condong: 22 };
const POSE_PIKUL: Pose = { A: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.08, -0.3], ga: 200 }, B: { b: 4, s: 16, g: 4, h: 'santai' }, angguk: 6, miring: 0, condong: 8 };
const sendok = <path d="M 0 0 L 0 150 M -14 150 Q 0 190 14 150 Z" stroke={HITAM} strokeWidth={8} fill={HITAM} />;

// posisi tokoh di ruang tengah
const R_RANI = { jenis: 'rani' as Jenis, x: 250, y: 1580, s: 0.64 };
const R_AMINAH = { jenis: 'aminah' as Jenis, x: 720, y: 1590, s: 0.62, dir: -1 as const, sikap: 'lesehan' as Sikap };

/** 1. ESW kampung sore: rumah, halaman, jemuran kain bayi berayun */
const S1: React.FC<SP> = ({ t }) => <DuniaLuar t={t} w="sore" />;
/** 2. WS ruang tengah: Rani mengayun ayunan sambil bertanya, Bu Aminah melipat */
const S2: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), ayun = 8 * sn(ts * 1.6);
  return (<Pandang cx={540} cy={1060} z={1}><DuniaRuang t={t} ayun={ayun} tokoh={[
    { ...R_RANI, pose: { ...POSE_AYUN, A: { ...POSE_AYUN.A, b: 70 + ayun * 0.8 } }, seed: 1 },
    { ...R_AMINAH, pose: ges([[0, POSE_LIPAT]], ts, 2), bawa: <KainDiTangan t={t} w={140} terjuntai={0.5 + 0.3 * sn(ts * 2)} /> },
  ]} /></Pandang>);
};
/** 3. MS Rani bertanya, telapak terbuka */
const S3: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o);
  return (<Pandang cx={360} cy={1180} z={1.75}><DuniaRuang t={t} ayun={3 * sn(ts)} tokoh={[
    { ...R_RANI, pose: ges([[0, 'tanya']], ts, 1, bc(o)), toleh: 0 },
    { ...R_AMINAH, pose: ges([[0, POSE_LIPAT]], ts, 2), bawa: <KainDiTangan t={t} w={140} /> },
  ]} /></Pandang>);
};
/** 4. Dari dalam jendela: jemuran di halaman, matahari turun */
const S4: React.FC<SP> = ({ t, o }) => (<g>
  <Pandang cx={800} cy={900} z={2.3}><DuniaRuang t={t} /></Pandang>
</g>);
/** 5. SISIP tangan keriput melipat bedong, lalu berhenti */
const S5: React.FC<SP> = ({ t, o }) => <TanganMelipat t={t} ts={ts_(o)} berhenti={dur_(o) * 0.55} />;
/** 6. MCU Bu Aminah mengangkat kepala pelan */
const S6: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), naik = sm(ts / 1.4);
  return (<Pandang cx={700} cy={1300} z={2.6}><DuniaRuang t={t} tokoh={[{ ...R_AMINAH, pose: { ...sudutPose(POSE_LIPAT), angguk: mix(22, -2, naik), condong: mix(14, 4, naik) }, bawa: <KainDiTangan t={t} w={140} terjuntai={0.3} /> }]} /></Pandang>);
};
/** 7. Dari balik bahu Bu Aminah ke Rani */
const S7: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o);
  return (<Pandang cx={460} cy={1180} z={1.35}><DuniaRuang t={t} ayun={4 * sn(ts * 1.2)} tokoh={[{ ...R_RANI, x: 300, pose: ges([[0, 'diam']], ts, 1), toleh: 0 }]}
    depan={<Tokoh t={t} lx={800} ly={890} jenis="aminah" x={860} y={1900} s={1.3} dir={-1} sikap="lesehan" pose={ges([[0, POSE_LIPAT]], ts, 3)} bayang={0} />} /></Pandang>);
};
/** 8. CU Bu Aminah, mata cekung menatap */
const S8: React.FC<SP> = ({ t, o }) => (<g>
  <LatarKabur><Pandang cx={540} cy={900} z={1.3}><DuniaRuang t={t} /></Pandang></LatarKabur>
  <WajahDekat x={500} y={900} s={1.25} t={t} jenis="aminah" lampu={[330, -160]} mata={0.45} angguk={2 * sn(t * 0.6)} />
</g>);
/** 9. CU Bu Aminah berbicara, cahaya jendela dari belakang (sisi wajah gelap) */
const S9: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), m = 0.5 * Math.max(0, sn(ts * 18)) * (ts > 0.1 && ts < dur_(o) - 0.2 ? 1 : 0);
  return (<g>
    <LatarKabur b={20}><Pandang cx={760} cy={1000} z={1.6}><DuniaRuang t={t} /></Pandang></LatarKabur>
    <WajahDekat x={560} y={980} s={1.4} t={t} jenis="aminah" dir={-1} lampu={[-80, -260]} terang={0.75} mulut={m} mata={0.4} angguk={-3 + 2 * sn(ts * 0.8)} />
  </g>);
};
/** 10. WS jemuran senja dari pojok halaman, bambu gelap */
const S10: React.FC<SP> = ({ t, o }) => <Pandang cx={820} cy={1320} z={1.6}><DuniaLuar t={t} w="sore" senja={0.6} angin={0.18} /></Pandang>;
/** 11. MS Rani tertawa kecil menutup mulut */
const S11: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), p = ges([[0, 'tutupMulut']], ts, 4);
  return (<Pandang cx={300} cy={1150} z={2}><DuniaRuang t={t} tokoh={[{ ...R_RANI, pose: { ...p, angguk: p.angguk + 5 * Math.abs(sn(ts * 9)) * cl(1 - ts / 1.5) } }]} /></Pandang>);
};
/** 12-13. FS keduanya: Rani mengibaskan tangan, Bu Aminah diam */
const S12: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), dekat = !!o.dekat, kibas = ges([[0, 'jelaskan']], ts, 5, bc(o));
  kibas.A.g += 25 * sn(ts * 7) * cl(1 - ts / 1.2);
  return (<Pandang cx={dekat ? 520 : 500} cy={dekat ? 1220 : 1120} z={dekat ? 1.45 : 1.12}><DuniaRuang t={t} ayun={2 * sn(ts)} tokoh={[
    { ...R_RANI, pose: kibas }, { ...R_AMINAH, pose: ges([[0, 'tunggu']], ts, 6) },
  ]} /></Pandang>);
};
/** 14. CU Bu Aminah diam, mata turun (dari atas) */
const S14: React.FC<SP> = ({ t, o }) => (<g>
  <LatarKabur b={22} gelap={0.3}><Pandang cx={620} cy={1500} z={1.4}><DuniaRuang t={t} /></Pandang></LatarKabur>
  <WajahDekat x={540} y={1000} s={1.35} t={t} jenis="aminah" dir={-1} lampu={[200, -300]} mata={0.2} angguk={10} kedipan={false} />
</g>);
/** 15. Dari belakang Bu Aminah: tangan menunjuk lewat jendela ke jemuran */
const S15: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), p = ges([[0, POSE_LIPAT], [0.3, 'tunjukJauh']], ts, 7);
  return (<Pandang cx={700} cy={1050} z={1.5}><DuniaRuang t={t} depan={<Tokoh t={t} lx={800} ly={890} jenis="aminah" x={540} y={1580} s={0.95} dir={1} sikap="lesehan" pose={p} bayang={0} />} /></Pandang>);
};
/** 16. MCU Bu Aminah tegas menunjuk (sudut rendah) */
const S16: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o);
  return (<Pandang cx={640} cy={1330} z={2.4} miring={-3}><DuniaRuang t={t} tokoh={[{ ...R_AMINAH, pose: ges([[0, 'tunjuk']], ts, 8, bc(o)) }]} /></Pandang>);
};
/** 17. WS halaman, matahari hampir terbenam, masjid jauh */
const S17: React.FC<SP> = ({ t }) => <Pandang cx={700} cy={1100} z={1.3}><DuniaLuar t={t} w="sore" senja={1} /></Pandang>;
/** 18. SISIP bedong kecil sendirian di tali, jepit kayu */
const S18: React.FC<SP> = ({ t }) => <KainDekat t={t} w="sore" angin={0.25} />;
/** 19. MS Rani mengangguk sambil berpaling ke ayunan */
const S19: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), p = ges([[0, 'diam'], [0.9, POSE_AYUN]], ts, 9);
  p.angguk += 10 * Math.max(0, sn(ts * 5)) * cl(1 - ts / 1.2);
  return (<Pandang cx={340} cy={1180} z={1.8}><DuniaRuang t={t} ayun={4 * sn(ts * 1.4)} tokoh={[{ ...R_RANI, pose: p, toleh: 0 }]} /></Pandang>);
};
/** 20. ESW penggilingan padi sore, Arman memikul karung (ikut) */
export const jalan20 = (ts: number) => 560 + 70 * ts;
const S20: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o);
  return <DuniaGiling t={t} tokoh={[{ jenis: 'arman', x: jalan20(ts), y: 1500, s: 0.36, karung: true, jalan: 1, langkah: ts * 6, pose: ges([[0, POSE_PIKUL]], ts, 10) }]} />;
};
/** 21. WS dapur: Rani mengaduk panci, uap */
const S21: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), p = sudutPose(POSE_ADUK); p.A.b += 8 * sn(ts * 3); p.A.s += 6 * sn(ts * 3 + 1);
  return <Pandang cx={540} cy={1180} z={1.05}><DuniaDapur t={t} tokoh={[{ jenis: 'rani', x: 170, y: 1640, s: 0.64, pose: p, bawa: sendok, gendong: true }]} /></Pandang>;
};
/** 22. MS Rani menggendong bayi sambil mengaduk */
const S22: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), p = sudutPose(POSE_ADUK); p.A.b += 8 * sn(ts * 3); p.angguk = 16 + 4 * sn(ts);
  return <Pandang cx={270} cy={1330} z={2.1}><DuniaDapur t={t} tokoh={[{ jenis: 'rani', x: 170, y: 1640, s: 0.64, pose: p, bawa: sendok, gendong: true, toleh: 0 }]} /></Pandang>;
};
/** 23. CU bayi tidur di gendongan */
const S23: React.FC<SP> = ({ t }) => (<g>
  <LatarKabur b={24}><Pandang cx={440} cy={1400} z={1.6}><DuniaDapur t={t} /></Pandang></LatarKabur>
  <BayiDekat x={520} y={960} s={2.1} t={t} lampu={[-200, 200]} />
</g>);
/** 24. Lewat jendela dapur: jemuran di luar, langit memerah */
const S24: React.FC<SP> = ({ t, o }) => <Pandang cx={780} cy={850} z={2.6}><DuniaDapur t={t} senja={p_(o)} /></Pandang>;
/** 25. ECU tiga kain bayi masih di tali */
const S25: React.FC<SP> = ({ t }) => <KainDekat t={t} w="maghrib" kain={[KAIN_BAYI[2], KAIN_BAYI[1], KAIN_BAYI[6]]} angin={0.3} />;
/** 26. ESW kampung maghrib, lampu masjid menyala */
const S26: React.FC<SP> = ({ t }) => <DuniaLuar t={t} w="maghrib" angin={0.2} />;
/** 27. FS Bu Siti bergegas masuk lewat pagar (ikut) */
export const jalan27 = (ts: number) => 900 - 110 * ts;
const S27: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o);
  return (<Pandang cx={jalan27(ts) - 60} cy={1280} z={1.9}><DuniaLuar t={t} w="maghrib" angin={0.2} tokoh={[{ jenis: 'siti', x: jalan27(ts), y: 1290, s: 0.24, dir: -1, jalan: 1, langkah: ts * 8, pose: ges([[0, 'diam']], ts, 11) }]} /></Pandang>);
};
/** 28. MCU Bu Siti memanggil "Rani!" */
const S28: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o);
  return (<g>
    <LatarKabur b={18}><Pandang cx={700} cy={1200} z={2}><DuniaLuar t={t} w="maghrib" /></Pandang></LatarKabur>
    <WajahDekat x={500} y={1000} s={1.15} t={t} jenis="siti" dir={-1} lampu={[300, -100]} warnaLampu="#ff9a6a" mulut={ts < 0.7 ? 0.9 : 0.2} mata={1} angguk={-6} />
  </g>);
};
/** 29. FS pintu: Rani menggendong bayi, Bu Siti menunjuk jemuran */
const S29: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o);
  return <DuniaPintu t={t} w="maghrib" tokoh={[
    { jenis: 'rani', x: 330, y: 1560, s: 0.5, dir: 1, gendong: true, pose: ges([[0, POSE_GENDONG]], ts, 12) },
    { jenis: 'siti', x: 640, y: 1720, s: 0.62, dir: -1, pose: ges([[0, 'jelaskan'], [0.6, 'tunjukJauh']], ts, 13, bc(o)), toleh: ts > 0.8 ? angkaToleh(ts, 0.8) * 0 : 0 },
  ]} />;
};
/** 30-31. MS Rani di ambang pintu, heran */
const S30: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), tanya = !!o.tanya;
  return (<Pandang cx={tanya ? 360 : 330} cy={1180} z={tanya ? 2 : 1.7}><DuniaPintu t={t} w="maghrib" tokoh={[
    { jenis: 'rani', x: 330, y: 1560, s: 0.5, dir: 1, gendong: true, pose: tanya ? ges([[0, POSE_GENDONG], [0.2, { ...GESTUR.tanya, B: POSE_GENDONG.B }]], ts, 14, bc(o)) : ges([[0, POSE_GENDONG]], ts, 14, bc(o)) },
  ]} /></Pandang>);
};
/** 32. Dari balik bahu Bu Siti ke jemuran */
const S32: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o);
  return (<Pandang cx={720} cy={1300} z={1.4}><DuniaLuar t={t} w="maghrib" angin={0.15}
    depan={<Tokoh t={t} lx={330} ly={1010} jenis="siti" x={500} y={2050} s={1.35} dir={1} pose={ges([[0, 'diam'], [0.4, 'dada']], ts, 15)} bayang={0} />} /></Pandang>);
};
/** 33. CU Bu Siti ketakutan "Astaga..." */
const S33: React.FC<SP> = ({ t, o }) => (<g>
  <LatarKabur b={18} gelap={0}><Pandang cx={820} cy={1200} z={2.2}><DuniaLuar t={t} w="maghrib" /></Pandang></LatarKabur>
  <WajahDekat x={560} y={980} s={1.3} t={t} jenis="siti" terang={1.15} lampu={[-260, -160]} warnaLampu="#ff9a6a" mulut={0.35} mata={1} lirik={0.6} pucat={0.3} angguk={2 * sn(t * 7)} />
</g>);
/** 34-35. MS Bu Siti mendorong Rani ke jemuran */
const S34: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), fs = !!o.fs;
  const siti = ges([[0, 'raih'], [0.8, 'ancam']], ts, 16, bc(o), 0.3);
  return (<Pandang cx={fs ? 560 : 520} cy={fs ? 1330 : 1360} z={fs ? 1.5 : 2.1}><DuniaLuar t={t} w="maghrib" angin={0.2} tokoh={[
    { jenis: 'rani', x: 560, y: 1560, s: 0.4, dir: 1, gendong: true, pose: ges([[0, POSE_GENDONG]], ts, 17), toleh: 0.0 },
    { jenis: 'siti', x: 420, y: 1570, s: 0.4, dir: 1, pose: siti },
  ]} /></Pandang>);
};
/** 36. CU Rani cemberut */
const S36: React.FC<SP> = ({ t, o }) => (<g>
  <LatarKabur b={18}><Pandang cx={760} cy={1340} z={2}><DuniaLuar t={t} w="maghrib" /></Pandang></LatarKabur>
  <WajahDekat x={520} y={980} s={1.3} t={t} jenis="rani" lampu={[300, -120]} warnaLampu="#ffa070" mata={0.35} senyum={-0.6} lirik={-0.4} angguk={4} />
</g>);
/** 37. FS keduanya dekat jemuran, Rani melipat tangan */
const S37: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o);
  return (<Pandang cx={700} cy={1300} z={1.3}><DuniaLuar t={t} w="maghrib" angin={0.2} tokoh={[
    { jenis: 'siti', x: 560, y: 1580, s: 0.4, dir: 1, pose: ges([[0, 'dada']], ts, 18) },
    { jenis: 'rani', x: 740, y: 1590, s: 0.41, dir: -1, gendong: true, pose: ges([[0, 'pinggang'], [1.2, 'tanya']], ts, 19, bc(o)) },
  ]} /></Pandang>);
};
/** 38. Sudut rendah: Bu Siti mendekat ke telinga Rani dan berbisik */
const S38: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), dekat = sm(ts / 1.2);
  return (<Pandang cx={660} cy={1160} z={2.2} miring={3}><DuniaLuar t={t} w="maghrib" angin={0.15} tokoh={[
    { jenis: 'siti', x: mix(560, 620, dekat), y: 1580, s: 0.4, dir: 1, pose: { ...ges([[0, 'diam'], [0.6, 'tutupMulut']], ts, 20), condong: 14 * dekat } },
    { jenis: 'rani', x: 740, y: 1590, s: 0.41, dir: -1, gendong: true, pose: ges([[0, POSE_GENDONG]], ts, 21), toleh: 0 },
  ]} /></Pandang>);
};
/** 39. KENANGAN: perempuan berpelita menyusuri jemuran kampung */
export const jalan39 = (ts: number) => 220 + 80 * ts;
const S39: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), x = jalan39(ts), p = ges([[0, { ...GESTUR.raih, A: { b: 80, s: 20, g: -20, h: 'genggam' } }]], ts, 22);
  return (<Lampau><Pandang cx={x + 120} cy={1250} z={1.35}><DuniaKenangan t={t} lx={x + 120} ly={1140} lastri={{ jenis: 'lastri', x, y: 1460, s: 0.42, jalan: 0.8, langkah: ts * 5, pose: p, bawa: <PelitaTangan t={t} s={1.2} /> }} /></Pandang></Lampau>);
};
/** 40. KENANGAN: perempuan itu meraba tali jemuran yang kosong, pelita di tangan lain */
const S40: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), lx = 760, ly = 1020;
  const p = ges([[0, { A: { b: 0, s: 0, g: 0, h: 'terbuka', ke: [0.62, -0.42], ga: -10 }, B: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.5, 0.05], ga: 200 }, angguk: -6, miring: 0, condong: 4 }]], ts, 40);
  p.A.ke = [0.62 + 0.06 * sm(ts / 2), -0.42];
  return (<Lampau><g>
    <Langit su={SU_KENANG} lx={lx} ly={ly} t={t} bulan={[300, 420]} />
    <KampungJauh t={t} y={1150} s={1.5} c="#2a1c14" lampu={0.3} masjidX={-500} seed={5} />
    <Halaman y={1220} lx={lx} c="#2a1c12" />
    <path d={`M -100 880 Q 540 ${920 + 6 * sn(t)} 1180 880`} stroke="#140a06" strokeWidth={8} fill="none" />
    {[660, 940].map((x, i) => <path key={i} d={`M ${x - 10} 910 l 5 -30 l 10 0 l 5 30 Z`} fill="#140a06" />)}
    <Tokoh t={t} lx={lx} ly={ly} tepi="#ffd8a0" bayang={0} jenis="lastri" x={440} y={1560} s={0.72} dir={1} pose={p} bawaB={<PelitaTangan t={t} s={1.1} />} />
    <Pendar x={lx} y={ly + 200} r={700} c="#ffd8a0" t={t} op={0.6} />
    <Kabut t={t} y={1400} op={0.3} c="#d8c0a0" />
  </g></Lampau>);
};
/** 41. KENANGAN: makam kecil, kain bayi di nisan */
const S41: React.FC<SP> = ({ t }) => <Lampau><Pandang cx={600} cy={1230} z={1.05}><DuniaKenangan t={t} lx={450} ly={1350} makam /></Pandang></Lampau>;
/** 42. KENANGAN: perempuan berlutut memeluk kain */
const S42: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), p = ges([[0, 'pelukDiri']], ts, 23, [], 0.4); p.angguk += 3 * sn(ts * 4);
  return (<Lampau><Pandang cx={520} cy={1380} z={1.4}><DuniaKenangan t={t} lx={650} ly={1300} makam lastri={{ jenis: 'lastri', x: 700, y: 1580, s: 0.42, dir: -1, sikap: 'berlutut', pose: p, bawa: <KainDiTangan t={t} w={110} terjuntai={0.6} /> }} /></Pandang></Lampau>);
};
/** 43. CU Rani membeku */
const S43: React.FC<SP> = ({ t, o }) => (<g>
  <LatarKabur b={22} gelap={0.35}><Pandang cx={760} cy={1340} z={2}><DuniaLuar t={t} w="maghrib" angin={0.1} /></Pandang></LatarKabur>
  <WajahDekat x={540} y={980} s={1.45} t={t} jenis="rani" lampu={[300, -120]} warnaLampu="#ff9a6a" mata={0.8} kedipan={false} pucat={0.2} angguk={0} />
</g>);
/** 44. MS Rani bertanya */
const S44: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o);
  return (<Pandang cx={720} cy={1290} z={2.3} miring={-2}><DuniaLuar t={t} w="maghrib" angin={0.12} tokoh={[
    { jenis: 'rani', x: 740, y: 1590, s: 0.41, dir: -1, gendong: true, pose: ges([[0, POSE_GENDONG], [0.3, { ...GESTUR.tanya, B: POSE_GENDONG.B }]], ts, 24, bc(o)) },
  ]} /></Pandang>);
};
/** 45. MS Bu Siti membuka mulut hendak menjawab */
const S45: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o);
  return (<Pandang cx={560} cy={1290} z={2.3}><DuniaLuar t={t} w="maghrib" angin={0.08} tokoh={[
    { jenis: 'siti', x: 560, y: 1580, s: 0.4, dir: 1, pose: ges([[0, 'dada'], [0.5, 'jelaskan']], ts, 25), toleh: 0 },
  ]} /></Pandang>);
};
/** 46. WS jemuran gelap, angin berhenti */
const S46: React.FC<SP> = ({ t, o }) => <Pandang cx={820} cy={1420} z={1.7}><DuniaLuar t={t} w="maghrib" angin={mix(0.12, 0, sm(p_(o) * 2))} /></Pandang>;
/** 47-48. CU satu kain bergerak sendiri, bayangan tangan di balik kain */
const S47: React.FC<SP> = ({ t, o }) => <KainDekat t={t} w="maghrib" angin={0} sendiriKuat={0.9} bayangTangan={sm(p_(o) * 1.5) * (o.tarik ? 1 : 0.6)} tarik={o.tarik ? sm(p_(o)) * 0.6 : 0} />;
/** 49. celah di antara kain, gelap kosong */
const S49: React.FC<SP> = ({ t, o }) => <Pandang cx={760} cy={1390} z={3}><DuniaLuar t={t} w="maghrib" angin={0} sendiri={3} sendiriKuat={0.5} /></Pandang>;
/** 50. KEJUT: keduanya menoleh cepat ke jemuran */
const S50: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), tl = angkaToleh(ts, 0.05, 0.22);
  return (<Pandang cx={620} cy={1300} z={2}><DuniaLuar t={t} w="maghrib" angin={0} tokoh={[
    { jenis: 'siti', x: 520, y: 1580, s: 0.4, dir: -1, pose: ges([[0, 'diam'], [0.1, 'kaget']], ts, 26), toleh: tl },
    { jenis: 'rani', x: 690, y: 1590, s: 0.41, dir: -1, gendong: true, pose: ges([[0, POSE_GENDONG], [0.1, { ...GESTUR.kaget, B: POSE_GENDONG.B }]], ts, 27), toleh: tl },
  ]} /></Pandang>);
};
/** 51. POV jemuran kosong dari orang, kain berayun pelan */
const S51: React.FC<SP> = ({ t }) => <Pandang cx={820} cy={1380} z={2}><DuniaLuar t={t} w="maghrib" angin={0.08} /></Pandang>;
/** 52. MS tangan Bu Siti menarik lengan Rani */
const S52: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), tarik = sm(ts / 0.8);
  return (<Pandang cx={560} cy={1300} z={2.1}><DuniaLuar t={t} w="maghrib" angin={0.05} tokoh={[
    { jenis: 'rani', x: mix(690, 640, tarik), y: 1590, s: 0.41, dir: 1, gendong: true, pose: { ...ges([[0, POSE_GENDONG]], ts, 28), condong: 10 * tarik }, toleh: 1 - tarik },
    { jenis: 'siti', x: mix(520, 470, tarik), y: 1580, s: 0.4, dir: -1, pose: ges([[0, { ...GESTUR.raih, A: { b: 0, s: 0, g: 0, h: 'genggam', ke: [-0.7, 0.36], ga: -60 } }]], ts, 29), toleh: 1, jalan: 0.6, langkah: ts * 8 },
  ]} /></Pandang>);
};
/** 53. FS keduanya bergegas ke pintu */
const S53: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), x = 760 - 420 * ts;
  return <Pandang cx={mix(620, 470, sm(ts / dur_(o)))} cy={1240} z={1.3}><DuniaPintu t={t} w="maghrib" angin={0.05} tokoh={[
    { jenis: 'siti', x: x - 80, y: 1600, s: 0.55, dir: -1, jalan: 1, langkah: ts * 11, pose: ges([[0, 'raih']], ts, 30) },
    { jenis: 'rani', x: x + 70, y: 1610, s: 0.55, dir: -1, jalan: 1, langkah: ts * 11 + 2, gendong: true, pose: ges([[0, POSE_GENDONG]], ts, 31) },
  ]} /></Pandang>;
};
/** 54. CU pintu ditutup dan dipalang dari dalam */
const S54: React.FC<SP> = ({ t, o }) => <PintuPalang t={t} ts={ts_(o)} />;
/** 55. ESW rumah malam, lampu di jendela, kain bayi masih di luar */
const S55: React.FC<SP> = ({ t }) => <DuniaLuar t={t} w="malam" angin={0.1} pintu={0} />;
/** 56. FS Arman pulang membawa tas, masuk lewat pintu */
const S56: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o);
  return <DuniaPintu t={t} w="malam" pintu={0.9} angin={0.08} tokoh={[{ jenis: 'arman', x: 860 - 150 * ts, y: 1680, s: 0.62, dir: -1, tas: true, jalan: 1, langkah: ts * 6, pose: ges([[0, 'diam']], ts, 32) }]} />;
};
/** 57. MS Rani memeluk lutut dekat ayunan, pelita */
const S57: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), p = sudutPose(POSE_PELUK_LUTUT); p.angguk += 3 * sn(ts * 2);
  return (<Pandang cx={400} cy={1300} z={1.8}><DuniaRuang t={t} malam ayun={1.5 * sn(ts)} tokoh={[{ jenis: 'rani', x: 330, y: 1600, s: 0.62, sikap: 'lesehan', pose: p }]} /></Pandang>);
};
/** 58. MS Arman berlutut bertanya */
const S58: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o);
  return (<Pandang cx={520} cy={1300} z={1.7}><DuniaRuang t={t} malam tokoh={[
    { jenis: 'rani', x: 330, y: 1600, s: 0.62, sikap: 'lesehan', pose: sudutPose(POSE_PELUK_LUTUT) },
    { jenis: 'arman', x: 640, y: 1600, s: 0.64, dir: -1, sikap: 'berlutut', tas: false, pose: ges([[0, 'diam'], [0.3, 'tanya']], ts, 33, bc(o)) },
  ]} /></Pandang>);
};
/** 59. CU Rani pucat, disinari pelita */
const S59: React.FC<SP> = ({ t }) => (<g>
  <LatarKabur b={22} gelap={0.3}><Pandang cx={300} cy={1100} z={1.6}><DuniaRuang t={t} malam /></Pandang></LatarKabur>
  <WajahDekat x={600} y={980} s={1.35} t={t} jenis="rani" dir={1} lampu={[-320, -120]} mata={0.6} pucat={0.85} lirik={0.3} angguk={6} />
</g>);
/** 60. WS ruang malam: dua tokoh duduk, bayangan besar di dinding */
const S60: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), rani = ges([[0, 'jelaskan'], [1.2, 'dada']], ts, 34, bc(o));
  return (<Pandang cx={540} cy={1150} z={1.05}><DuniaRuang t={t} malam bayangDinding tokoh={[
    { jenis: 'rani', x: 380, y: 1600, s: 0.62, sikap: 'lesehan', pose: rani },
    { jenis: 'arman', x: 660, y: 1600, s: 0.64, dir: -1, sikap: 'lesehan', pose: ges([[0, 'tunggu']], ts, 35) },
  ]} /></Pandang>);
};
/** 61. MS Arman tertawa, kepala mendongak */
const S61: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), p = ges([[0, 'tunggu'], [0.3, 'dada']], ts, 36);
  p.angguk = -14 + 5 * Math.abs(sn(ts * 9)); p.condong = -6;
  return (<Pandang cx={640} cy={1280} z={2.2}><DuniaRuang t={t} malam tokoh={[{ jenis: 'arman', x: 660, y: 1600, s: 0.64, dir: -1, sikap: 'lesehan', pose: p }]} /></Pandang>);
};
/** 62. Jendela gelap: di luar kain bayi berayun sendiri */
const S62: React.FC<SP> = ({ t, o }) => (<g>
  <Pandang cx={800} cy={930} z={mix(2.2, 2.6, p_(o))}><DuniaRuang t={t} malam jemuranAngin={0} sendiri={2} /></Pandang>
  <rect width={W} height={H} fill="#000" opacity={0.15 + 0.5 * sm((p_(o) - 0.7) / 0.3)} />
</g>);

// ---------- cerita ----------

/** kejadian bersuara (shot = nomor 1.., t = detik dalam shot) untuk scripts/suara_latar/kainbayi.py. Tanpa bunyi langkah, duduk/berdiri, atau derak api. */
export const SUARA_KAINBAYI = {
  /** suasana per shot: sore (burung, angin pelan), dalam (ruang sunyi, ayam jauh), dapur (didih panci, tanpa derak api), giling (mesin giling jauh),
   *  maghrib (jangkrik mulai, angin, azan sangat jauh di shot 26), kenangan (dengung pelan), malam (jangkrik, tokek) */
  suasana: [
    [1, 'sore'], [2, 'dalam'], [10, 'sore'], [11, 'dalam'], [17, 'sore'], [19, 'dalam'], [20, 'giling'], [21, 'dapur'], [24, 'dalam'], [25, 'maghrib'],
    [39, 'kenangan'], [43, 'maghrib'], [54, 'dalamMalam'], [55, 'malam'], [57, 'dalamMalam'], [62, 'malam'],
  ] as [number, string][],
  kejadian: [
    { shot: 1, t: 0.0, jenis: 'kain' }, { shot: 2, t: 0.0, jenis: 'ayunan' }, { shot: 5, t: 0.0, jenis: 'lipat' },
    { shot: 18, t: 0.0, jenis: 'kain' }, { shot: 19, t: 0.9, jenis: 'ayunan' }, { shot: 21, t: 0.0, jenis: 'aduk' }, { shot: 23, t: 0.2, jenis: 'bayi' },
    { shot: 25, t: 0.0, jenis: 'kain' }, { shot: 26, t: 0.3, jenis: 'azan' }, { shot: 27, t: 0.0, jenis: 'pagar' }, { shot: 28, t: 0.0, jenis: 'panggil' },
    { shot: 46, t: 0.3, jenis: 'angin_berhenti' }, { shot: 47, t: 0.0, jenis: 'kain_gaib' }, { shot: 48, t: 0.0, jenis: 'kain_gaib' },
    { shot: 50, t: 0.0, jenis: 'kejut' }, { shot: 51, t: 0.0, jenis: 'kain' }, { shot: 52, t: 0.1, jenis: 'tarik' },
    { shot: 54, t: 0.15, jenis: 'pintu' }, { shot: 54, t: 0.45, jenis: 'palang' }, { shot: 56, t: 0.4, jenis: 'derit' }, { shot: 62, t: 0.2, jenis: 'kain_gaib' },
  ],
};

const SHOTS_KAINBAYI: CeritaIrama['shots'] = [
  { k: 0, set: 's1', cam: 'ESW DI', isi: 'ESW kampung sore, rumah papan, jemuran kain bayi berayun', gerak: [{ jenis: 'dorong', ke: [800, 1300], z: 0.12 }] },
  { k: 1, b: 1.2, set: 's2', cam: 'WS GESER', isi: 'WS ruang tengah: Rani mengayun ayunan, Bu Aminah melipat', gerak: [{ jenis: 'geser', dx: 40 }] },
  { k: 1, b: 0.8, set: 's3', cam: 'MS GENGGAM', isi: 'MS Rani bertanya, telapak terbuka', gerak: [{ jenis: 'genggam', kuat: 0.4 }] },
  { k: 2, set: 's4', cam: 'JENDELA DI', isi: 'Dari jendela: jemuran di halaman, matahari turun', gerak: [{ jenis: 'dorong', ke: [540, 900], z: 0.08 }] },
  { k: 3, set: 's5', cam: 'SISIP DI', isi: 'Tangan keriput melipat bedong, lalu berhenti', tahan: 0.4, gerak: [{ jenis: 'dorong', ke: [540, 1000], z: 0.06 }] },
  { k: 3, set: 's6', cam: 'MCU', isi: 'MCU Bu Aminah mengangkat kepala pelan', gerak: [{ jenis: 'dorong', ke: [540, 900], z: 0.04, ease: 'lin' }] },
  { k: 4, b: 1.1, set: 's7', cam: 'BAHU DI', isi: 'Dari balik bahu Bu Aminah ke Rani', gerak: [{ jenis: 'dorong', ke: [460, 900], z: 0.06 }] },
  { k: 4, b: 0.9, set: 's8', cam: 'CU DI', isi: 'CU wajah Bu Aminah, mata cekung', gerak: [{ jenis: 'dorong', ke: [540, 900], z: 0.06, ease: 'lin' }] },
  { k: 5, b: 1.3, set: 's9', cam: 'CU RENDAH', isi: 'CU Bu Aminah berbicara, cahaya dari belakang', gerak: [{ jenis: 'genggam', kuat: 0.3 }, { jenis: 'dorong', ke: [540, 900], z: 0.05 }] },
  { k: 5, b: 0.7, set: 's10', cam: 'WS DI', isi: 'WS jemuran senja, rumpun bambu gelap', tahan: 0.6, hening: 0.6, gerak: [{ jenis: 'dorong', ke: [600, 1000], z: 0.08, ease: 'lin' }] },
  { k: 6, set: 's11', cam: 'MS GESER', isi: 'MS Rani tertawa, tangan menutup mulut', gerak: [{ jenis: 'geser', dx: -30 }] },
  { k: 7, set: 's12', cam: 'FS GENGGAM', isi: 'FS keduanya, Rani mengibaskan tangan', gerak: [{ jenis: 'genggam', kuat: 0.4 }] },
  { k: 8, set: 's12', o: { dekat: 1 }, cam: 'MS DUA GESER', isi: 'Rani: zaman sekarang masih percaya begituan', gerak: [{ jenis: 'geser', dx: 30 }] },
  { k: 9, set: 's14', cam: 'CU TINGGI', isi: 'CU Bu Aminah diam, mata turun', tahan: 0.6, hening: 0.5, gerak: [{ jenis: 'dorong', ke: [540, 1000], z: 0.05, ease: 'lin' }] },
  { k: 10, set: 's15', cam: 'BELAKANG DI', isi: 'Dari belakang Bu Aminah menunjuk ke jemuran lewat jendela', gerak: [{ jenis: 'dorong', ke: [700, 800], z: 0.08 }] },
  { k: 11, b: 1.2, set: 's16', cam: 'MCU RENDAH', isi: 'MCU Bu Aminah tegas menunjuk', gerak: [{ jenis: 'genggam', kuat: 0.5 }] },
  { k: 11, b: 0.8, set: 's17', cam: 'WS GESER', isi: 'WS halaman, matahari hampir terbenam, masjid jauh', gerak: [{ jenis: 'geser', dx: 40 }] },
  { k: 12, set: 's18', cam: 'SISIP DI', isi: 'Satu bedong kecil sendirian di tali, jepit kayu', tahan: 0.5, gerak: [{ jenis: 'dorong', ke: [540, 900], z: 0.1, ease: 'lin' }] },
  { k: 13, set: 's19', cam: 'MS GESER', isi: 'Rani mengangguk sambil berpaling ke ayunan', gerak: [{ jenis: 'geser', dx: 30 }] },
  { k: 14, set: 's20', cam: 'ESW IKUT', isi: 'ESW penggilingan padi sore, Arman memikul karung', potong: 'fade', gerak: [{ jenis: 'ikut', jalur: (ts: number) => [jalan20(ts), 1400], kuat: 0.25 }] },
  { k: 15, b: 1.1, set: 's21', cam: 'WS DI', isi: 'WS dapur: Rani mengaduk panci, uap', gerak: [{ jenis: 'dorong', ke: [440, 1300], z: 0.06 }] },
  { k: 15, b: 1, set: 's22', cam: 'MS GENGGAM', isi: 'MS Rani menggendong bayi sambil mengaduk', gerak: [{ jenis: 'genggam', kuat: 0.5 }] },
  { k: 15, b: 0.9, set: 's23', cam: 'CU DI', isi: 'CU bayi tidur di gendongan', gerak: [{ jenis: 'dorong', ke: [540, 960], z: 0.08, ease: 'lin' }] },
  { k: 16, set: 's24', cam: 'JENDELA DI', isi: 'Lewat jendela dapur: jemuran di luar, langit memerah', gerak: [{ jenis: 'dorong', ke: [540, 900], z: 0.08 }] },
  { k: 16, set: 's25', cam: 'ECU GESER', isi: 'Tiga kain bayi masih di tali', gerak: [{ jenis: 'geser', dx: -40 }] },
  { k: 17, set: 's26', cam: 'ESW DO', isi: 'ESW kampung maghrib, lampu masjid menyala', gerak: [{ jenis: 'mundur', dari: [760, 1100], z: 0.1 }] },
  { k: 17, set: 's27', cam: 'FS IKUT', isi: 'Bu Siti bergegas masuk lewat pagar', gerak: [{ jenis: 'genggam', kuat: 0.5 }] },
  { k: 18, set: 's28', cam: 'MCU KERAS', isi: 'MCU Bu Siti memanggil', potong: 'keras', gerak: [{ jenis: 'hentak', pada: 0, z: 0.03 }] },
  { k: 19, set: 's29', cam: 'FS GENGGAM', isi: 'Pintu: Rani menggendong bayi, Bu Siti menunjuk jemuran', gerak: [{ jenis: 'genggam', kuat: 0.5 }] },
  { k: 20, set: 's30', cam: 'MS DI', isi: 'Rani di ambang pintu, heran', gerak: [{ jenis: 'dorong', ke: [540, 900], z: 0.05 }] },
  { k: 21, set: 's30', o: { tanya: 1 }, cam: 'MCU', isi: 'Rani: memangnya kenapa?', gerak: [{ jenis: 'genggam', kuat: 0.3 }] },
  { k: 22, set: 's32', cam: 'BAHU DI', isi: 'Dari balik bahu Bu Siti ke jemuran', gerak: [{ jenis: 'dorong', ke: [600, 900], z: 0.08 }] },
  { k: 23, set: 's33', cam: 'CU TAHAN', isi: 'CU Bu Siti ketakutan', tahan: 0.3, gerak: [{ jenis: 'dorong', ke: [540, 900], z: 0.06, ease: 'lin' }] },
  { k: 24, set: 's34', cam: 'MS GENGGAM', isi: 'Bu Siti mendorong Rani ke jemuran', gerak: [{ jenis: 'genggam', kuat: 0.7 }] },
  { k: 25, set: 's34', o: { fs: 1 }, cam: 'FS GENGGAM', isi: 'Bu Siti: jangan tunggu malam!', gerak: [{ jenis: 'genggam', kuat: 0.6 }] },
  { k: 26, set: 's36', cam: 'CU', isi: 'CU Rani cemberut', gerak: [{ jenis: 'dorong', ke: [540, 900], z: 0.04 }] },
  { k: 27, set: 's37', cam: 'FS GESER', isi: 'FS keduanya dekat jemuran, Rani bertolak pinggang', gerak: [{ jenis: 'geser', dx: 30 }] },
  { k: 28, set: 's38', cam: 'LOW DI', isi: 'Sudut rendah, Bu Siti mendekat dan berbisik', gerak: [{ jenis: 'dorong', ke: [600, 900], z: 0.07 }] },
  { k: 29, set: 's39', cam: 'KENANGAN GESER', isi: 'KENANGAN: perempuan berpelita menyusuri jemuran', potong: 'fade', gerak: [{ jenis: 'ikut', jalur: (ts: number) => [jalan39(ts) + 120, 1250], kuat: 0.2 }] },
  { k: 29, set: 's40', cam: 'KENANGAN DI', isi: 'KENANGAN: tangan meraba tali jemuran kosong', gerak: [{ jenis: 'dorong', ke: [540, 900], z: 0.08 }] },
  { k: 30, set: 's41', cam: 'KENANGAN DI', isi: 'KENANGAN: makam kecil, kain bayi di nisan', gerak: [{ jenis: 'dorong', ke: [480, 1300], z: 0.1, ease: 'lin' }] },
  { k: 30, set: 's42', cam: 'KENANGAN DO', isi: 'KENANGAN: perempuan berlutut memeluk kain', gerak: [{ jenis: 'mundur', dari: [700, 1300], z: 0.1 }] },
  { k: 31, set: 's43', cam: 'CU TAHAN', isi: 'CU Rani membeku', potong: 'fade', tahan: 0.6, hening: 0.5, gerak: [{ jenis: 'dorong', ke: [540, 900], z: 0.05, ease: 'lin' }] },
  { k: 32, set: 's44', cam: 'MS GENGGAM', isi: 'Rani bertanya', gerak: [{ jenis: 'genggam', kuat: 0.4 }] },
  { k: 33, b: 0.9, set: 's45', cam: 'MS DI', isi: 'Bu Siti membuka mulut hendak menjawab', gerak: [{ jenis: 'dorong', ke: [540, 900], z: 0.05 }] },
  { k: 33, b: 1.1, set: 's46', cam: 'WS DI', isi: 'Jemuran gelap, angin berhenti', hening: 0.8, gerak: [{ jenis: 'dorong', ke: [700, 1100], z: 0.08, ease: 'lin' }] },
  { k: 34, set: 's47', cam: 'CU TAHAN', isi: 'Satu kain bergerak sendiri, bayangan tangan di baliknya', tahan: 0.3, gerak: [{ jenis: 'dorong', ke: [540, 900], z: 0.06, ease: 'lin' }] },
  { k: 35, set: 's47', o: { tarik: 1 }, cam: 'CU DI', isi: 'Kain ditarik pelan dari balik', gerak: [{ jenis: 'dorong', ke: [540, 1000], z: 0.08, ease: 'lin' }] },
  { k: 36, set: 's49', cam: 'ECU DI', isi: 'Celah di antara kain, gelap kosong', hening: 0.7, gerak: [{ jenis: 'dorong', ke: [540, 960], z: 0.1, ease: 'lin' }] },
  { k: 37, set: 's50', cam: 'KEJUT', isi: 'KEJUT: keduanya menoleh cepat', kejut: true, gerak: [{ jenis: 'getar', pada: 0.05, kuat: 5, lama: 0.3 }] },
  { k: 38, set: 's51', cam: 'POV TAHAN', isi: 'POV jemuran kosong, kain berayun pelan', tahan: 0.6, hening: 0.6, gerak: [{ jenis: 'dorong', ke: [540, 960], z: 0.04, ease: 'lin' }] },
  { k: 39, set: 's52', cam: 'MS GENGGAM', isi: 'Bu Siti menarik tangan Rani', gerak: [{ jenis: 'genggam', kuat: 0.8 }] },
  { k: 40, set: 's53', cam: 'FS CEPAT', isi: 'Keduanya bergegas ke pintu', potong: 'keras', gerak: [{ jenis: 'genggam', kuat: 1 }] },
  { k: 41, set: 's54', cam: 'CU GETAR', isi: 'Pintu ditutup, palang dipasang', potong: 'keras', gerak: [{ jenis: 'getar', pada: 0.25, kuat: 7, lama: 0.3 }, { jenis: 'getar', pada: 0.5, kuat: 5, lama: 0.25 }] },
  { k: 42, b: 1, set: 's55', cam: 'ESW DI', isi: 'Rumah malam, lampu di jendela, kain bayi masih di luar', potong: 'gelap', tahan: 0.3, gerak: [{ jenis: 'dorong', ke: [600, 1250], z: 0.08 }] },
  { k: 42, b: 0.9, set: 's56', cam: 'FS IKUT', isi: 'Arman pulang membawa tas', gerak: [{ jenis: 'genggam', kuat: 0.4 }] },
  { k: 42, b: 1.1, set: 's57', cam: 'MS DI', isi: 'Rani memeluk lutut dekat ayunan, pelita', gerak: [{ jenis: 'dorong', ke: [480, 900], z: 0.06 }] },
  { k: 43, set: 's58', cam: 'MS GENGGAM', isi: 'Arman berlutut bertanya', gerak: [{ jenis: 'genggam', kuat: 0.4 }] },
  { k: 44, set: 's59', cam: 'CU DI', isi: 'CU Rani pucat disinari pelita', gerak: [{ jenis: 'dorong', ke: [600, 900], z: 0.06, ease: 'lin' }] },
  { k: 45, set: 's60', cam: 'WS DI', isi: 'Dua tokoh duduk, bayangan besar di dinding', gerak: [{ jenis: 'dorong', ke: [540, 1000], z: 0.06 }] },
  { k: 46, b: 1, set: 's61', cam: 'MS', isi: 'Arman tertawa, kepala mendongak', gerak: [{ jenis: 'genggam', kuat: 0.3 }] },
  { k: 46, b: 1, set: 's62', cam: 'JENDELA DI', isi: 'Jendela gelap, kain di luar berayun sendiri', tahan: 1.2, hening: 1, gerak: [{ jenis: 'dorong', ke: [540, 900], z: 0.06, ease: 'lin' }] },
];
SHOTS_KAINBAYI.forEach((sh) => { sh.gerak = (sh.gerak ?? []).map((g) => (g.jenis === 'dorong' || g.jenis === 'mundur') && g.pusat === undefined ? { ...g, pusat: 0 } : g); });

/** label framing per shot (urutan sama dengan SHOTS_KAINBAYI) untuk cekFraming */
export const BINGKAI_KAINBAYI: Bingkai[] = ([
  ['ESW', 'mata', 'halaman', 'halaman'], ['WS', 'mata', 'rani+aminah', 'ruang'], ['MS', 'mata', 'rani', 'ruang'], ['WS', 'pov', 'jemuran', 'jendela'],
  ['SISIP', 'atas', 'tangan', 'ruang'], ['MCU', 'mata', 'aminah', 'ruang'], ['MS', 'bahu', 'rani', 'ruang'], ['CU', 'mata', 'aminah', 'ruang'],
  ['CU', 'rendah', 'aminah', 'ruang'], ['WS', 'mata', 'jemuran', 'halaman'], ['MS', 'profil', 'rani', 'ruang'], ['FS', 'mata', 'rani+aminah', 'ruang'],
  ['MS', 'mata', 'rani+aminah', 'ruang'], ['CU', 'tinggi', 'aminah', 'ruang'], ['MS', 'belakang', 'aminah', 'ruang'], ['MCU', 'rendah', 'aminah', 'ruang'],
  ['WS', 'tinggi', 'halaman', 'halaman'], ['SISIP', 'mata', 'kain', 'halaman'], ['MS', 'tinggi', 'rani', 'ruang'], ['ESW', 'mata', 'arman', 'giling'],
  ['WS', 'mata', 'rani', 'dapur'], ['MS', 'profil', 'rani', 'dapur'], ['CU', 'atas', 'bayi', 'dapur'], ['MS', 'pov', 'jemuran', 'dapur'],
  ['ECU', 'mata', 'kain', 'halaman'], ['ESW', 'tinggi', 'halaman', 'halaman'], ['FS', 'mata', 'siti', 'halaman'], ['MCU', 'mata', 'siti', 'halaman'],
  ['FS', 'mata', 'rani+siti', 'pintu'], ['MS', 'mata', 'rani', 'pintu'], ['MCU', 'mata', 'rani', 'pintu'], ['MS', 'bahu', 'siti', 'halaman'],
  ['CU', 'mata', 'siti', 'halaman'], ['MS', 'mata', 'rani+siti', 'halaman'], ['FS', 'mata', 'rani+siti', 'halaman'], ['CU', 'mata', 'rani', 'halaman'],
  ['FS', 'tinggi', 'rani+siti', 'halaman'], ['MS', 'rendah', 'rani+siti', 'halaman'], ['WS', 'mata', 'lastri', 'kenangan'], ['SISIP', 'mata', 'tangan', 'kenangan'],
  ['WS', 'tinggi', 'makam', 'kenangan'], ['FS', 'mata', 'lastri', 'kenangan'], ['CU', 'tinggi', 'rani', 'halaman'], ['MS', 'rendah', 'rani', 'halaman'],
  ['MS', 'mata', 'siti', 'halaman'], ['WS', 'mata', 'jemuran', 'halaman'], ['CU', 'mata', 'kain', 'halaman'], ['ECU', 'mata', 'kain', 'halaman'],
  ['ECU', 'pov', 'jemuran', 'halaman'], ['MS', 'mata', 'rani+siti', 'halaman'], ['FS', 'pov', 'jemuran', 'halaman'], ['MS', 'tinggi', 'rani+siti', 'halaman'],
  ['WS', 'mata', 'rani+siti', 'pintu'], ['CU', 'mata', 'pintu', 'ruang'], ['ESW', 'mata', 'rumah', 'halaman'], ['FS', 'mata', 'arman', 'pintu'],
  ['FS', 'mata', 'rani', 'ruangMalam'], ['MS', 'mata', 'arman+rani', 'ruangMalam'], ['CU', 'mata', 'rani', 'ruangMalam'], ['WS', 'mata', 'arman+rani', 'ruangMalam'],
  ['MS', 'rendah', 'arman', 'ruangMalam'], ['MS', 'pov', 'jemuran', 'jendela'],
] as [Bingkai['ukuran'], Bingkai['sudut'], string, string][]).map(([ukuran, sudut, subjek, tempat]) => ({ ukuran, sudut, subjek, tempat }));

export const KAINBAYI: CeritaIrama = {
  id: 'KainBayi', judul: 'Kain Bayi Saat Maghrib', audio: 'vo/kainbayi-campur.mp3', judulAtas: true, ekor: 3.6, bagian: 'Bagian 1', penutup: 'Bersambung',
  kalimat: KALIMAT_KAINBAYI,
  label: { Rani: 'RANI', Aminah: 'BU AMINAH', Siti: 'BU SITI', Arman: 'ARMAN' }, gaib: ['Suara'],
  shots: SHOTS_KAINBAYI,
  sets: {
    s1: S1, s2: S2, s3: S3, s4: S4, s5: S5, s6: S6, s7: S7, s8: S8, s9: S9, s10: S10, s11: S11, s12: S12, s14: S14, s15: S15, s16: S16, s17: S17, s18: S18, s19: S19, s20: S20,
    s21: S21, s22: S22, s23: S23, s24: S24, s25: S25, s26: S26, s27: S27, s28: S28, s29: S29, s30: S30, s32: S32, s33: S33, s34: S34, s36: S36, s37: S37, s38: S38, s39: S39, s40: S40,
    s41: S41, s42: S42, s43: S43, s44: S44, s45: S45, s46: S46, s47: S47, s49: S49, s50: S50, s51: S51, s52: S52, s53: S53, s54: S54, s55: S55, s56: S56, s57: S57, s58: S58, s59: S59,
    s60: S60, s61: S61, s62: S62,
  },
};
