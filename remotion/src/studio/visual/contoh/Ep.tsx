import React from 'react';
import type { Cerita, SP } from '../../tipe';
import { W, H, mix, sm, cl, R, sn, uid, angin as anginT } from '../alat';
import { Layar, SUASANA, Pendar, Halo, Teplok, Siluet, BayangLantai, BayangDinding, Kabur, Berkas } from '../cahaya';
import { GESTUR, jalankanGestur, Tangan, type NamaGestur, type Pose } from '../gestur';
import { WajahSeram } from '../wajah';
import { Pemeran } from './tokoh';
import type { Bingkai } from '../framing';

// Video contoh untuk alat visual baru: 7 shot, tokoh dan latar baru (Mbah Wiji dan Gilang di dapur papan).
// Bukan bagian dari video mana pun; dipakai untuk pratinjau dan acuan.

const su = SUASANA.malamDalam;
const SIL = su.siluet;

/** gestur berurutan dalam satu shot: daftar [kemajuan shot 0..1, nama gestur] */
const pose = (o: Record<string, any>, urut: [number, NamaGestur | Pose][], opsi: { bicara?: [number, number][]; gemetar?: number; seed?: number } = {}) => {
  const d = o._dur ?? 4;
  return jalankanGestur(urut.map(([p, g]) => [p * d, g]), (o._p ?? 0) * d, { ...opsi, bicara: opsi.bicara?.map(([a, b]) => [a * d, b * d] as [number, number]) });
};

/** dinding papan: papan vertikal dengan celah gelap, serat kayu, dan papan yang tak rata */
const DindingPapan: React.FC<{ x0?: number; x1?: number; y0?: number; y1?: number; lebar?: number; seed?: number }> = ({ x0 = 0, x1 = W, y0 = 0, y1 = H, lebar = 120, seed = 0 }) => {
  const n = Math.ceil((x1 - x0) / lebar) + 1;
  return (<g>
    {Array.from({ length: n }, (_, i) => { const x = x0 + i * lebar + 10 * (R(i, seed) - 0.5);
      return <g key={i}>
        <path d={`M ${x} ${y0} L ${x + 3 * (R(i, seed + 1) - 0.5)} ${y1}`} stroke="#1a0804" strokeWidth={5 + 3 * R(i, seed + 2)} opacity={0.75} />
        <path d={`M ${x + 6} ${y0} L ${x + 6} ${y1}`} stroke="#ffd8a0" strokeWidth={1.5} opacity={0.12} />
        {Array.from({ length: 4 }, (_, j) => <path key={j} d={`M ${x + 20 + j * 22 + 8 * R(i * 4 + j, seed + 3)} ${y0} q ${10 * sn(i + j)} ${(y1 - y0) / 2} ${4 * sn(j * 2 + i)} ${y1 - y0}`} stroke="#3a1608" strokeWidth={1.2} opacity={0.18} fill="none" />)}
        {R(i, seed + 5) < 0.4 && <ellipse cx={x + 40 + 30 * R(i, seed + 6)} cy={mix(y0, y1, R(i, seed + 7))} rx={7} ry={11} fill="#2a0e06" opacity={0.45} />}
      </g>; })}
  </g>);
};

/** pohon asam: batang meliuk dan tajuk dari gumpalan daun halus (siluet) */
const PohonAsam: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; seed?: number }> = ({ x, y, s = 1, t, c = '#0b0a10', seed = 0 }) => {
  const a = anginT(t, seed) * 6;
  return (<g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
    <path d="M -40 0 C -30 -120 -60 -220 -20 -330 C 0 -390 -10 -430 20 -470 L 50 -460 C 30 -420 40 -380 30 -330 C 10 -230 40 -120 40 0 Z" />
    <path d="M 0 -340 C -80 -380 -160 -400 -230 -470 L -220 -480 C -150 -420 -70 -400 10 -370 Z" />
    <path d="M 20 -380 C 90 -420 170 -430 240 -500 L 250 -490 C 180 -420 100 -400 30 -360 Z" />
    {Array.from({ length: 46 }, (_, i) => { const u = R(i, seed + 11), v = R(i, seed + 13), cx = mix(-330, 330, u) + a * (1 - v), cy = -480 - 220 * Math.sin(u * Math.PI) * (0.4 + 0.6 * v) + 60 * v;
      return <g key={i}>{Array.from({ length: 6 }, (_, j) => <ellipse key={j} cx={cx + 30 * sn(j * 2.1 + i)} cy={cy + 18 * sn(j * 1.3 + i * 0.7)} rx={34 + 20 * R(i * 6 + j, 17)} ry={14 + 8 * R(i * 6 + j, 19)} transform={`rotate(${20 * sn(i + j)} ${cx} ${cy})`} />)}</g>; })}
    {Array.from({ length: 30 }, (_, i) => { const u = R(i, seed + 21); return <path key={`d${i}`} d={`M ${mix(-340, 340, u) + a} ${-330 - 60 * R(i, 23)} l ${4 * sn(i)} ${30 + 30 * R(i, 25)}`} stroke={c} strokeWidth={3} />; })}
  </g>);
};

/** jendela kayu berjeruji, di luar langit bulan pucat dan pohon asam; sosok berdiri di bawah pohon bila sosok > 0 */
const Jendela: React.FC<{ x: number; y: number; w: number; h: number; t: number; sosok?: number; zoom?: number }> = ({ x, y, w, h, t, sosok = 0, zoom = 1 }) => {
  const id = uid('jd');
  return (<g>
    <defs>
      <clipPath id={id}><rect x={x} y={y} width={w} height={h} /></clipPath>
      <radialGradient id={id + 'l'} cx={x + w * 0.7} cy={y + h * 0.18} r={w * 1.3} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#d4dcec" /><stop offset="0.12" stopColor="#9aaccc" /><stop offset="0.6" stopColor="#4a5a7a" /><stop offset="1" stopColor="#222a3e" /></radialGradient>
    </defs>
    <g clipPath={`url(#${id})`}>
      <rect x={x} y={y} width={w} height={h} fill={`url(#${id}l)`} />
      <circle cx={x + w * 0.72} cy={y + h * 0.17} r={w * 0.075} fill="#f2f2ea" />
      <g transform={`translate(${x + w / 2} ${y + h}) scale(${zoom}) translate(${-(x + w / 2)} ${-(y + h)})`}>
        <PohonAsam x={x + w * 0.42} y={y + h * 1.02} s={w / 900} t={t} c="#0a0b12" seed={4} />
        <path d={`M ${x - 20} ${y + h * 0.95} Q ${x + w / 2} ${y + h * 0.9} ${x + w + 20} ${y + h * 0.96} L ${x + w + 20} ${y + h + 20} L ${x - 20} ${y + h + 20} Z`} fill="#0a0b12" />
        {sosok > 0 && <g opacity={sosok}><Pemeran x={x + w * 0.5} y={y + h * 0.95} s={w / 2600} t={t} dir={-1} jenis="nenek" urai={1} noleh={1} pose={GESTUR.diam} c="#05060a" seed={9} /></g>}
      </g>
    </g>
    {/* kusen dan jeruji, siluet hangat di sisi lampu */}
    <rect x={x - 26} y={y - 26} width={w + 52} height={h + 52} fill="none" stroke={SIL} strokeWidth={34} />
    {[1, 2, 3].map((i) => <rect key={i} x={x + (w * i) / 4 - 7} y={y} width={14} height={h} fill={SIL} />)}
    <rect x={x} y={y + h * 0.48} width={w} height={16} fill={SIL} />
  </g>);
};

/** rak dapur: papan dengan kendi, piring berdiri, cobek, toples */
const Rak: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={SIL}>
    <rect x={-170} y={0} width={340} height={16} /><rect x={-150} y={16} width={10} height={40} /><rect x={140} y={16} width={10} height={40} />
    <rect x={-170} y={-230} width={340} height={14} />
    <path d="M -140 0 C -170 -50 -160 -100 -125 -110 L -122 -130 L -98 -130 L -95 -110 C -60 -100 -50 -50 -80 0 Z" />
    <path d="M -95 -118 C -70 -140 -60 -110 -78 -96" stroke={SIL} strokeWidth={8} fill="none" />
    {[0, 1, 2].map((i) => <ellipse key={i} cx={-20 + i * 26} cy={-70} rx={12} ry={70} />)}
    <path d="M 70 0 L 160 0 L 150 -40 L 80 -40 Z" /><rect x={90} y={-60} width={50} height={20} rx={6} />
    <path d="M -130 -230 L -130 -300 C -130 -330 -70 -330 -70 -300 L -70 -230 Z" /><rect x={-40} y={-290} width={60} height={60} rx={10} />
    <path d="M 60 -230 C 40 -260 60 -300 110 -300 C 160 -300 170 -260 150 -230 Z" />
  </g>
);

const Dingklik: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={SIL}><rect x={-90} y={-130} width={180} height={22} rx={4} /><path d="M -80 -108 L -96 0 L -78 0 L -62 -108 Z M 80 -108 L 96 0 L 78 0 L 62 -108 Z" /></g>
);

/** tungku tanah liat dengan bara redup (tidak dihitung sumber cahaya utama; hanya titik merah kecil) */
const Tungku: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -150 0 L -130 -150 L 130 -150 L 150 0 Z" fill={SIL} />
    <path d="M -60 0 Q -60 -80 0 -80 Q 60 -80 60 0 Z" fill="#3a0c04" />
    {[0, 1, 2, 3].map((i) => <circle key={i} cx={-30 + i * 20} cy={-12 - 6 * R(i, 3)} r={6} fill="#c8481a" opacity={0.5 + 0.3 * sn(t * 2 + i)} />)}
    <ellipse cx={-60} cy={-170} rx={90} ry={26} fill={SIL} /><path d="M -150 -170 Q -60 -230 30 -170 Z" fill={SIL} />
  </g>
);

// ---------------- set per shot ----------------

/** 1. WS: Gilang masuk dapur, Mbah Wiji duduk membelakangi tungku. Satu teplok di dinding sebagai sumber hangat. */
const S1Dapur: React.FC<SP> = ({ t, o }) => {
  const lx = 640, ly = 560, p = o._p ?? 0;
  const pg = pose(o, [[0, 'diam'], [0.55, 'tanya']], { bicara: [[0.55, 0.95]] });
  const pn = pose(o, [[0, 'tunggu'], [0.7, 'tunggu']], { gemetar: 0.2, seed: 3 });
  return (<g>
    <Layar su={su} lx={lx} ly={ly} r={1250} t={t} lantai={1200} />
    <DindingPapan y1={1210} />
    <Jendela x={110} y={430} w={300} h={380} t={t} />
    <Berkas pts={[[110, 450], [410, 450], [560, 1240], [120, 1240]]} c={su.dingin} op={0.18} t={t} />
    <Teplok x={lx} y={ly + 120} s={0.8} t={t} />
    <Rak x={960} y={700} s={0.7} />
    <Tungku x={210} y={1220} s={0.9} t={t} />
    <BayangLantai x={470} y={1220} lx={lx} panjang={0.6}><Pemeran x={470} y={1220} s={0.6} t={t} jenis="nenek" duduk={1} pose={pn} c={SIL} /></BayangLantai>
    <BayangLantai x={mix(960, 840, sm(p * 1.6))} y={1250} lx={lx} panjang={0.5}><Pemeran x={mix(960, 840, sm(p * 1.6))} y={1250} s={0.68} t={t} dir={-1} jenis="gilang" pose={pg} c={SIL} /></BayangLantai>
    <Dingklik x={460} y={1220} s={0.7} />
    <Siluet cx={470} cy={1000} lx={lx} ly={ly}><Pemeran x={470} y={1220} s={0.6} t={t} jenis="nenek" duduk={1} pose={pn} c={SIL} seed={1} /></Siluet>
    <Siluet cx={900} cy={950} lx={lx} ly={ly}><Pemeran x={mix(960, 840, sm(p * 1.6))} y={1250} s={0.68} t={t} dir={-1} jenis="gilang" pose={pg} c={SIL} seed={2} /></Siluet>
    <rect y={1300} width={W} height={H - 1300} fill={su.dasar} />
  </g>);
};

/** 2. MS dari balik bahu nenek: Gilang bertanya. Teplok di belakang Gilang membuat halo di belakang kepalanya. */
const S2Bahu: React.FC<SP> = ({ t, o }) => {
  const lx = 860, ly = 470;
  const pg = pose(o, [[0, 'diam'], [0.15, 'tanya'], [0.7, 'jelaskan']], { bicara: [[0.15, 0.85]] });
  return (<g>
    <Layar su={su} lx={lx} ly={ly} r={1100} t={t} lantai={1320} />
    <DindingPapan lebar={150} y1={1330} seed={4} />
    <Teplok x={lx} y={ly + 120} s={1} t={t} />
    <Halo x={680} y={720} rx={300} ry={380} op={0.35} />
    <BayangDinding lx={lx} ly={ly} m={1.25} dx={-60} op={0.3}><Pemeran x={660} y={1500} s={1} t={t} dir={-1} jenis="gilang" pose={pg} c={SIL} /></BayangDinding>
    <Siluet cx={660} cy={900} lx={lx} ly={ly} tebal={7}><Pemeran x={660} y={1500} s={1} t={t} dir={-1} jenis="gilang" pose={pg} c={SIL} seed={2} /></Siluet>
    {/* bahu dan kepala nenek di depan, sangat dekat, sedikit kabur */}
    <Kabur b={5}><Siluet cx={200} cy={1100} lx={lx} ly={ly} tebal={10} kuat={0.7}><Pemeran x={150} y={2350} s={2.0} t={t} jenis="nenek" duduk={1} pose={GESTUR.tunggu} c="#070302" seed={5} /></Siluet></Kabur>
  </g>);
};

/** 3. MCU sudut rendah: nenek melarang, kepala di depan teplok. Usuk atap miring di atas. */
const S3Rendah: React.FC<SP> = ({ t, o }) => {
  const lx = 430, ly = 520;
  const pn = pose(o, [[0, 'tunggu'], [0.2, 'larang'], [0.6, 'ancam']], { bicara: [[0.15, 0.9]], gemetar: 0.25, seed: 7 });
  return (<g>
    <Layar su={su} lx={lx} ly={ly} r={1000} t={t} />
    <DindingPapan lebar={170} seed={8} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-100 + i * 380} 0 L ${-40 + i * 380} 0 L ${380 + i * 260} 420 L ${330 + i * 260} 420 Z`} fill={SIL} />)}
    <rect x={0} y={380} width={W} height={46} fill={SIL} />
    <Teplok x={lx} y={ly + 140} s={1.2} t={t} />
    <Halo x={520} y={700} rx={330} ry={420} op={0.4} />
    <Siluet cx={560} cy={900} lx={lx} ly={ly} tebal={9}><Pemeran x={600} y={2150} s={1.75} t={t} dir={-1} jenis="nenek" pose={pn} c={SIL} seed={3} /></Siluet>
  </g>);
};

/** 4. SISIP: tangan nenek menggenggam tasbih di pangkuan, gemetar. Lengan meruncing, jari melingkar pada untaian. */
const S4Tangan: React.FC<SP> = ({ t }) => {
  const g = (k: number) => 3 * sn(t * 23 + k) + 2 * sn(t * 37 + k * 2);
  const kiri: [number, number] = [380 + g(1), 880 + g(2)], kanan: [number, number] = [700 + g(3), 870 + g(4)];
  // untaian: dari genggaman kiri melengkung turun ke pangkuan lalu naik ke genggaman kanan, ekor jatuh dari tangan kanan
  const kurva = (u: number): [number, number] => { const x = mix(kiri[0], kanan[0], u), y = mix(kiri[1], kanan[1], u) + 260 * Math.sin(u * Math.PI); return [x + 4 * sn(t * 30 + u * 9), y]; };
  const manik = [...Array.from({ length: 24 }, (_, i) => kurva(i / 23)), ...Array.from({ length: 7 }, (_, i) => [kanan[0] + 30 + 3 * sn(t * 25 + i), kanan[1] + 40 + i * 34] as [number, number])];
  const lengan = (ax: number, ay: number, bx: number, by: number) => { const d = Math.hypot(bx - ax, by - ay), nx = -(by - ay) / d, ny = (bx - ax) / d, w0 = 70, w1 = 44;
    return `M ${ax + nx * w0} ${ay + ny * w0} Q ${(ax + bx) / 2 + nx * (w0 + 10)} ${(ay + by) / 2 + ny * (w0 + 10)} ${bx + nx * w1} ${by + ny * w1} L ${bx - nx * w1} ${by - ny * w1} Q ${(ax + bx) / 2 - nx * (w0 - 4)} ${(ay + by) / 2 - ny * (w0 - 4)} ${ax - nx * w0} ${ay - ny * w0} Z`; };
  return (<g>
    <Layar su={su} lx={820} ly={330} r={1300} t={t} />
    <Pendar x={820} y={330} r={520} t={t} />
    {/* pangkuan: jarik bermotif */}
    <path d="M -40 940 C 200 860 700 840 1120 920 L 1120 1400 L -40 1400 Z" fill={SIL} />
    {Array.from({ length: 40 }, (_, i) => { const x = 40 + (i % 10) * 105, y = 1000 + Math.floor(i / 10) * 95; return <path key={i} d={`M ${x} ${y} q 18 -24 36 0 q -18 24 -36 0`} fill="none" stroke="#5a2a10" strokeWidth={3} opacity={0.5} />; })}
    <path d="M -40 940 C 200 860 700 840 1120 920" stroke="#ffc27a" strokeWidth={5} opacity={0.6} fill="none" />
    <path d={`M ${manik.slice(0, 24).map((m) => m.join(' ')).join(' L ')}`} stroke="#1a0a04" strokeWidth={3} fill="none" />
    {manik.map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={i >= 24 ? 12 : 15} fill="#1a0a04" /><circle cx={x - 4} cy={y - 5} r={5} fill="#ffcf90" opacity={0.65} /></g>)}
    <Siluet cx={550} cy={700} lx={820} ly={330} tebal={6}>
      <path d={lengan(-60, 640, kiri[0], kiri[1] - 120)} fill={SIL} />
      <path d={lengan(1140, 620, kanan[0], kanan[1] - 120)} fill={SIL} />
      <g transform={`translate(${kiri[0]} ${kiri[1] - 130}) rotate(-62)`}><Tangan h="genggam" p={280} c={SIL} t={t} seed={1} kurus={0.85} /></g>
      <g transform={`translate(${kanan[0]} ${kanan[1] - 130}) rotate(62) scale(-1 1)`}><Tangan h="genggam" p={280} c={SIL} t={t} seed={2} kurus={0.85} /></g>
      {/* urat dan buku jari tua */}
      
    </Siluet>
  </g>);
};

/** 5. FS dua tokoh: nenek menunjuk ke jendela; di luar, sosok menunggu di bawah pohon asam. */
const S5Tunjuk: React.FC<SP> = ({ t, o }) => {
  const lx = 560, ly = 300, p = o._p ?? 0;
  const pn = pose(o, [[0, 'tunggu'], [0.18, 'tunjukJauh']], { bicara: [[0.1, 0.8]], seed: 2 });
  const pg = pose(o, [[0, 'diam'], [0.5, 'pelukDiri']], { gemetar: 0.3 * sm((p - 0.5) * 3), seed: 6 });
  return (<g>
    <Layar su={su} lx={lx} ly={ly} r={1200} t={t} lantai={1230} />
    <DindingPapan lebar={130} y1={1240} seed={11} />
    <Jendela x={640} y={360} w={360} h={520} t={t} sosok={sm((p - 0.25) * 3)} zoom={1.5} />
    <Berkas pts={[[640, 380], [1000, 380], [900, 1250], [430, 1250]]} c={su.dingin} op={0.16} t={t} />
    <Teplok x={lx} y={ly + 120} s={0.85} t={t} />
    <BayangLantai x={400} y={1240} lx={lx} panjang={0.5}><Pemeran x={400} y={1240} s={0.74} t={t} jenis="nenek" pose={pn} c={SIL} /></BayangLantai>
    <BayangLantai x={180} y={1250} lx={lx} panjang={0.5}><Pemeran x={180} y={1250} s={0.76} t={t} jenis="gilang" pose={pg} c={SIL} /></BayangLantai>
    <Siluet cx={400} cy={950} lx={lx} ly={ly}><Pemeran x={400} y={1240} s={0.74} t={t} jenis="nenek" pose={pn} c={SIL} seed={1} /></Siluet>
    <Siluet cx={180} cy={950} lx={lx} ly={ly}><Pemeran x={180} y={1250} s={0.76} t={t} jenis="gilang" pose={pg} noleh={sm(p * 2) * 0.4} c={SIL} seed={2} /></Siluet>
    <rect y={1300} width={W} height={H - 1300} fill={su.dasar} />
  </g>);
};

/** 6. CU Gilang menoleh kaget; bayangan nenek membesar di dinding di belakangnya. */
const S6Noleh: React.FC<SP> = ({ t, o }) => {
  const lx = 180, ly = 900, p = o._p ?? 0;
  const pg = pose(o, [[0, 'diam'], [0.35, 'kaget']], { gemetar: 0.4, seed: 9 });
  const pn = pose(o, [[0, 'tunggu'], [0.4, 'cakar']], { seed: 4 });
  return (<g>
    <Layar su={su} lx={lx} ly={ly} r={1150} t={t} />
    <DindingPapan lebar={160} seed={13} />
    <BayangDinding lx={lx} ly={ly} m={mix(1.5, 2.1, sm(p))} op={0.85} blur={8}><Pemeran x={250} y={1150} s={0.62} t={t} jenis="nenek" urai={sm(p)} pose={pn} c={SIL} /></BayangDinding>
    <Pendar x={lx} y={ly} r={420} t={t} />
    <Siluet cx={560} cy={900} lx={lx} ly={ly} tebal={10}><Pemeran x={600} y={2400} s={2.1} t={t} dir={-1} jenis="gilang" pose={pg} noleh={0} c={SIL} seed={2} /></Siluet>
  </g>);
};

/** 7. ECU wajah: wajah nenek berubah ke wujud aslinya. Layar ikut berubah ke suasana gaib. */
const S7Wajah: React.FC<SP> = ({ t, o }) => {
  const p = o._p ?? 0, sr = sm(cl((p - 0.15) / 0.6));
  return (<g>
    <Layar su={sr > 0.5 ? SUASANA.gaib : su} lx={140} ly={520} r={1300} t={t} />
    <Pendar x={140} y={520} r={600} c={sr > 0.5 ? '#d8e0b0' : '#ffae5c'} t={t} />
    <WajahSeram x={560} y={820} s={1.02} t={t} seed={3} seram={sr} mulut={0.2 + 0.8 * sr} lirik={0.3 * sr} luka={false} />
  </g>);
};

export const BINGKAI_CONTOH: Bingkai[] = [
  { ukuran: 'WS', sudut: 'mata', subjek: 'nenek+gilang', tempat: 'dapur' },
  { ukuran: 'MS', sudut: 'bahu', subjek: 'gilang', tempat: 'dapur' },
  { ukuran: 'MCU', sudut: 'rendah', subjek: 'nenek', tempat: 'dapur' },
  { ukuran: 'SISIP', sudut: 'atas', subjek: 'tangan-nenek', tempat: 'dapur' },
  { ukuran: 'FS', sudut: 'mata', subjek: 'nenek+gilang', sisi: 'kiri', tempat: 'dapur' },
  { ukuran: 'CU', sudut: 'mata', subjek: 'gilang', tempat: 'dapur' },
  { ukuran: 'ECU', sudut: 'mata', subjek: 'nenek', tempat: 'dapur' },
];

export const CONTOH_VISUAL: Cerita = {
  id: 'ContohVisualBaru', judul: 'Contoh Visual Baru', audio: null, judulAtas: true, ekor: 1,
  label: { Wiji: 'MBAH WIJI', Gilang: 'GILANG' },
  kalimat: [
    { start: 0, end: 4.2, text: 'Malam itu Gilang menemukan neneknya masih duduk di dapur.' },
    { start: 4.2, end: 7.4, text: 'Nek, kenapa belum tidur?', speaker: 'Gilang' },
    { start: 7.4, end: 11, text: 'Jangan keluar rumah malam ini, Lang.', speaker: 'Wiji' },
    { start: 11, end: 14, text: 'Tangannya gemetar menggenggam tasbih.' },
    { start: 14, end: 18, text: 'Dia sudah menunggu di bawah pohon asam.', speaker: 'Wiji' },
    { start: 18, end: 21.4, text: 'Gilang menoleh, dan bayangan di dinding itu tidak lagi bungkuk.' },
    { start: 21.4, end: 26, text: 'Wajahnya tidak lagi seperti nenek yang ia kenal.' },
  ],
  shots: [
    { k: 0, set: 's1', cam: 'WIDE DI', isi: 'WS dapur papan, nenek duduk di dingklik, Gilang masuk dari kanan' },
    { k: 1, set: 's2', cam: 'STATIK', isi: 'MS dari balik bahu nenek, Gilang bertanya dengan tangan terbuka' },
    { k: 2, set: 's3', cam: 'DI', isi: 'MCU sudut rendah, nenek melarang lalu mengancam, kepala di depan teplok' },
    { k: 3, set: 's4', cam: 'CU STATIK', isi: 'Sisipan tangan nenek menggenggam tasbih, gemetar' },
    { k: 4, set: 's5', cam: 'DO', isi: 'FS dua tokoh, nenek menunjuk jendela, sosok muncul di bawah pohon asam' },
    { k: 5, set: 's6', cam: 'DI', isi: 'CU Gilang menoleh kaget, bayangan nenek membesar dengan rambut terurai' },
    { k: 6, set: 's7', cam: 'DI', isi: 'ECU wajah nenek berubah ke wujud asli' },
  ],
  sets: { s1: S1Dapur, s2: S2Bahu, s3: S3Rendah, s4: S4Tangan, s5: S5Tunjuk, s6: S6Noleh, s7: S7Wajah },
};
