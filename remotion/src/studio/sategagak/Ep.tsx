import React from 'react';
import type { SP } from '../tipe';
import { W, H, mix, sm, cl, sn, R, uid } from '../visual/alat';
import { Pendar, Siluet, BayangDinding, BayangLantai, Kabur, Layar, Teplok, Halo, Berkas, SUASANA, type Suasana } from '../visual/cahaya';
import { GESTUR, Tangan, Lengan, jalankanGestur, mulutBicara, type Pose } from '../visual/gestur';
import type { CeritaIrama } from '../irama/irama';
import { KALIMAT_SATE_GAGAK } from './kalimat';
import { HITAM, SU_SORE, SU_SUBUH, SU_MALAM, SU_LUAR, Langit, Burung, Rumput, Bambu, PohonTua, TanahDepan, Kabut, Pisang, Kelapa, Bulan, Asap, Jemuran, PagarBambu, halus, gumpalan } from './alam';
import { Orang, Berbaring, ProfilDekat, POSE_KETAPEL, POSE_KIPAS, POSE_GAGAK, POSE_MAKAN, SIKLUS } from './tokoh';
import { Gagak, GagakTerbang, GagakJatuh, GagakDekat, Bulu, BangkaiGagak } from './gagak';
import { RumahPanggung, bubungan, titikJendela, DindingBilik, Dipan, JendelaJeruji, Kursi, Mangkuk, Gelas, Anglo, LampuGantung, Warung, BangkuPanjang, GelasKopi, Tungku, BakMandi, DaunDaging, TumpukPiring } from './rumah';

// VIDEO: "Sate Gagak". Semua tokoh, tempat dan benda baru (folder sategagak/).
// Satu sumber cahaya hangat per tempat: matahari sore (halaman), teplok dinding (kamar), lampu gantung (warung),
// bara anglo (belakang rumah), pintu dan jendela menyala (halaman malam), langit subuh (pencarian dan akhir).
// Storyboard per kalimat: /mnt/project-files/sategagak/storyboard-sategagak.md (61 shot).

type Pt = [number, number];
const TEPI = '#ffd49a', TEPI_M = '#ffc27a', PUCAT = '#cfd8ec', SUBUH_T = '#ffe2c0';

/** kamera dunia: titik (cx, cy) dunia tampil di tengah layar dengan zoom z */
const Pandang: React.FC<{ cx: number; cy: number; z: number; children: React.ReactNode }> = ({ cx, cy, z, children }) =>
  <g transform={`translate(${W / 2} ${H / 2}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>;
const ts_ = (o: SP['o']) => (o._ts ?? 0) as number;
const p_ = (o: SP['o']) => (o._p ?? 0) as number;
const dur_ = (o: SP['o']) => (o._dur ?? 3) as number;
/** mulut bergerak selama rentang detik shot */
const bicara = (ts: number, a: number, b: number, seed = 0) => mulutBicara(ts, [[a, b]], seed);
const Gelap: React.FC<{ op: number }> = ({ op }) => <rect width={W} height={H} fill="#000" opacity={op} />;

// =====================================================================================
// DUNIA HALAMAN: rumah panggung Apa, gagak di bubungan. Senja (matahari), malam (pintu/jendela + bulan), subuh.
// =====================================================================================
const RX = 620, RY = 1450, RS = 0.95;
const BB = bubungan(RX, RY, RS);           // bubungan: x0 335, x1 905, y 700
const GX1 = 560, GX2 = 690;                // dua tempat gagak di bubungan
const JD = titikJendela(RX, RY, RS);       // jendela kamar Apa
export const MATAHARI: Pt = [210, 820];
type Waktu = 'senja' | 'malam' | 'subuh' | 'pagi';
const SU_MALAM_LUAR: Suasana = { ...SU_LUAR, layar: ['#c08a5e', '#4e2e36', '#120a14'], tepi: '#ffc890' };
const SU_PAGI: Suasana = { ...SUASANA.senja, layar: ['#fff0c8', '#f0b070', '#8a5a3a'] };

const LatarJauh: React.FC<{ t: number; c: string; y?: number }> = ({ t, c, y = 1250 }) => (<g fill={c}>
  {Array.from({ length: 30 }, (_, i) => { const x = -300 + i * 60 + 24 * R(i, 7), r = 40 + 60 * R(i, 8); return <ellipse key={i} cx={x} cy={y - r * 0.2} rx={r} ry={r * 0.8} />; })}
  <rect x={-400} y={y} width={W + 800} height={400} />
  <Kelapa t={t} x={60} y={y + 40} s={0.52} c={c} seed={3} lengkung={0.8} />
  <Kelapa t={t} x={980} y={y + 40} s={0.6} c={c} seed={5} lengkung={-0.6} />
  <Bambu t={t} x={1150} y={y + 30} s={0.55} c={c} seed={4} n={7} condong={-0.8} />
  <Bambu t={t} x={-80} y={y + 30} s={0.45} c={c} seed={9} n={6} condong={0.7} />
</g>);

/** halaman rumah panggung. gagak = isi di bubungan (dua gagak, satu, Apa jongkok...). depan = lapis tokoh di halaman. */
const Halaman: React.FC<{ t: number; waktu?: Waktu; gagak?: React.ReactNode; depan?: React.ReactNode; jendela?: number; pintu?: number; isiJendela?: React.ReactNode; redup?: number; langit?: React.ReactNode }> = ({ t, waktu = 'senja', gagak, depan, jendela, pintu = 0, isiJendela, redup = 0, langit }) => {
  const su = waktu === 'senja' ? SU_SORE : waktu === 'malam' ? SU_MALAM_LUAR : waktu === 'pagi' ? SU_PAGI : SU_SUBUH;
  const lx = waktu === 'malam' ? JD[0] : MATAHARI[0], ly = waktu === 'malam' ? JD[1] : MATAHARI[1];
  const jauh = waktu === 'senja' ? '#3a1a14' : waktu === 'malam' ? '#160a0c' : waktu === 'pagi' ? '#5a3a2a' : '#2c2832';
  const tp = waktu === 'malam' ? TEPI_M : waktu === 'subuh' ? SUBUH_T : TEPI;
  return (<g>
    {langit ?? <Langit su={su} lx={waktu === 'malam' ? 820 : lx} ly={waktu === 'malam' ? 420 : ly} r={1500} t={t} matahari={waktu === 'senja' ? [MATAHARI[0], MATAHARI[1], 64] : waktu === 'pagi' ? [180, 380, 70] : null} awan={waktu === 'malam' ? 0.15 : 0.3} seed={4} redup={redup} />}
    {waktu === 'malam' && <Bulan x={840} y={360} r={54} t={t} />}
    {waktu === 'senja' && <Burung t={t} x={300} y={520} n={4} seed={2} c="#2a120c" s={0.8} />}
    {redup > 0 && <rect width={W} height={H} fill="#0a0612" opacity={redup * 0.6} />}
    <LatarJauh t={t} c={jauh} />
    {waktu === 'subuh' && <Kabut t={t} y={1300} op={0.45} c="#b8b0c0" />}
    <RumahPanggung x={RX} y={RY} s={RS} t={t} tepi={tp} jendela={jendela ?? (waktu === 'malam' ? 1 : waktu === 'senja' ? 0.7 : 0.25)} pintu={pintu} isiJendela={isiJendela} />
    {gagak}
    <Pisang t={t} x={110} y={1560} s={0.62} seed={2} />
    <Jemuran t={t} x0={880} x1={1160} y={1180} seed={3} n={2} />
    <PagarBambu x0={-40} x1={260} y={1580} h={120} seed={1} />
    <PagarBambu x0={960} x1={1140} y={1580} h={120} seed={6} />
    <rect x={-400} y={RY} width={W + 800} height={H} fill="#100604" />
    <Rumput t={t} x0={-200} x1={W + 200} y={1462} h={50} n={70} c="#100604" seed={8} />
    {depan}
    <TanahDepan y={1820} t={t} seed={3} />
  </g>);
};
/** dua gagak di bubungan dengan gerak kepala masing-masing */
const DuaGagak: React.FC<{ t: number; tepi?: string; s?: number; satu?: boolean; tunduk?: number; mata?: string | null }> = ({ t, tepi = TEPI, s = 0.36, satu = false, tunduk = 0, mata }) => (<g>
  {!satu && <Gagak x={GX1} y={BB.y + 2} s={s} t={t} seed={1} tepi={tepi} tunduk={tunduk} mata={mata} />}
  <Gagak x={GX2} y={BB.y + 2} s={s} t={t} seed={4} dir={-1} tepi={tepi} tunduk={tunduk} mata={mata} />
</g>);

// =====================================================================================
// DUNIA KAMAR: dinding bilik, teplok di dinding kiri (satu-satunya sumber hangat), dipan, jendela berjeruji di kanan.
// =====================================================================================
const LX = 250, LY = 700;     // teplok
const Kamar: React.FC<{ t: number; su?: Suasana; isi?: React.ReactNode; luar?: React.ReactNode; teplok?: boolean; gorden?: number; dipan?: boolean; kasurKusut?: number; bayang?: React.ReactNode; lx?: number; ly?: number }> = ({ t, su = SU_MALAM, isi, luar, teplok = true, gorden = 0.6, dipan = true, kasurKusut = 0, bayang, lx = LX, ly = LY }) => (<g>
  <DindingBilik su={su} lx={lx} ly={ly - 100} t={t} r={1250} lantai={1500} tiang={[60, 760]} />
  <JendelaJeruji x={930} y={880} w={240} h={380} t={t} luar={luar ?? <rect x={700} y={600} width={500} height={600} fill="#120a14" />} gorden={gorden} />
  {bayang}
  {teplok && <Teplok x={lx} y={ly} s={0.8} t={t} seed={2} />}
  <rect x={0} y={1500} width={W} height={H - 1500} fill="#140803" />
  {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${-100 + i * 180} 1500 L ${-400 + i * 260} ${H}`} stroke="#2a1208" strokeWidth={4} />)}
  {dipan && <Dipan x={600} y={1660} w={820} kusut={kasurKusut} lx={lx} />}
  {isi}
</g>);
/** luar jendela kamar saat senja: langit tembaga, ujung atap, pohon kelapa */
const LuarSenja: React.FC<{ t: number; gelap?: number }> = ({ t, gelap = 0 }) => (<g>
  <Layar su={SU_SORE} lx={900} ly={900} r={500} t={t} />
  <Kelapa t={t} x={1000} y={1200} s={0.3} seed={4} c="#3a1a10" />
  <rect x={700} y={600} width={500} height={700} fill="#0a0612" opacity={gelap} />
</g>);
const LuarSubuh: React.FC<{ t: number }> = ({ t }) => (<g><Layar su={SU_SUBUH} lx={930} ly={760} r={500} t={t} /><Kelapa t={t} x={1000} y={1200} s={0.3} seed={4} c="#3a3440" /></g>);

// =====================================================================================
// ADEGAN 1-5: gagak di atap rumah orang sakit (senja)
// =====================================================================================
/** 1. ECU mata gagak berlatar matahari tenggelam, kepala memutar menatap kamera */
const S1: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), tt = sm(cl((ts - 2.6) / 0.5));
  return (<g>
    <Langit su={SU_SORE} lx={300} ly={1300} r={1500} t={t} matahari={null} awan={0.2} seed={7} />
    <Kabur b={14}><Pendar x={300} y={1300} r={700} c="#ffd28a" t={t} /><circle cx={300} cy={1300} r={110} fill="#fff0c8" opacity={0.9} />
      <g transform="translate(-200 0)"><LatarJauh t={t} c="#3a1a14" y={1700} /></g></Kabur>
    <GagakDekat x={500 - 30 * tt} y={820} s={1.05} t={t} tatap={tt} miring={-6 + 10 * tt} tepi={TEPI} seed={2} kedip={ts > 1.2 && ts < 1.34 ? 1 : 0} />
  </g>);
};
/** 2. WS rumah panggung senja, satu gagak di bubungan, jendela kamar menyala redup */
const S2: React.FC<SP> = ({ t }) => (<Pandang cx={600} cy={1120} z={1.06}>
  <Halaman t={t} gagak={<Gagak x={GX2} y={BB.y + 2} s={0.36} t={t} seed={4} dir={-1} tepi={TEPI} />} />
</Pandang>);
/** 3. sudut rendah: gagak hitam di bubungan berlatar matahari, kalimat "jangan diganggu" */
const S3: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o);
  return (<g>
    <Langit su={SU_SORE} lx={420} ly={1180} r={1500} t={t} matahari={[420, 1180, 120]} awan={0.25} seed={8} />
    <Burung t={t} x={200} y={500} n={3} seed={5} c="#2a120c" />
    {/* atap dari bawah: bidang miring besar, deretan genting, bubungan lurus melintang */}
    <path d="M -100 1480 L 1180 1280 L 1180 2000 L -100 2000 Z" fill={HITAM} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M -100 ${1520 + i * 40} L 1180 ${1320 + i * 44}`} stroke={TEPI} strokeOpacity={0.08} strokeWidth={4} />)}
    <path d="M -100 1480 L 1180 1280" stroke={TEPI} strokeOpacity={0.6} strokeWidth={6} />
    <path d="M 980 1310 L 1040 1150 M 980 1310 L 920 1150" stroke={HITAM} strokeWidth={22} strokeLinecap="round" />
    <Gagak x={540} y={1395} s={1.7} t={t} seed={4} tepi={TEPI} miring={-8 * sm(cl(ts / 2))} />
  </g>);
};
/** 4. MS gagak di bubungan menunduk ke rumah ("tidak menjemput") */
const S4: React.FC<SP> = ({ t }) => (<Pandang cx={GX2 - 40} cy={BB.y - 40} z={3.4}>
  <Halaman t={t} gagak={<Gagak x={GX2} y={BB.y + 2} s={0.36} t={t} seed={4} dir={-1} tepi={TEPI} tunduk={22} />} />
</Pandang>);
/** 5. CU gagak diam, angin meniup bulu tengkuk ("hanya menunggu") */
const S5: React.FC<SP> = ({ t }) => (<g>
  <Langit su={SU_SORE} lx={900} ly={1500} r={1500} t={t} matahari={null} awan={0.2} seed={9} />
  <Kabur b={16}><Pendar x={900} y={1500} r={600} c="#ffd28a" t={t} /><LatarJauh t={t} c="#3a1a14" y={1600} /></Kabur>
  <GagakDekat x={420} y={900} s={0.9} t={t} tatap={0} miring={4} tepi={TEPI} seed={6} dir={1} />
</g>);

// =====================================================================================
// ADEGAN 6-8: kamar Apa (malam, teplok)
// =====================================================================================
/** 6. kamar bilik, teplok di dinding, Apa telentang di dipan */
const S6: React.FC<SP> = ({ t }) => (<Pandang cx={560} cy={1150} z={1.08}>
  <Kamar t={t} luar={<LuarSenja t={t} gelap={0.7} />} isi={<Siluet cx={600} cy={1300} lx={LX} ly={LY} warna={TEPI_M} tebal={3}>
    <Berbaring x={640} y={1352} s={0.42} t={t} seed={2} />
  </Siluet>} bayang={<BayangDinding lx={LX} ly={LY} m={1.25} dy={-60}><Berbaring x={640} y={1352} s={0.42} t={t} seed={2} /></BayangDinding>} />
</Pandang>);
/** 7. CU mangkuk bubur dan gelas air yang tidak disentuh di bangku kecil samping dipan */
const S7: React.FC<SP> = ({ t }) => (<g>
  <Layar su={SU_MALAM} lx={200} ly={500} r={1400} t={t} lantai={1350} />
  <Kabur b={10}><Teplok x={200} y={620} s={1.4} t={t} seed={2} pendar={0.6} /></Kabur>
  <rect x={120} y={1350} width={900} height={60} fill={HITAM} /><rect x={160} y={1410} width={40} height={600} fill={HITAM} /><rect x={940} y={1410} width={40} height={600} fill={HITAM} />
  <path d="M 120 1350 L 1020 1350" stroke={TEPI_M} strokeOpacity={0.5} strokeWidth={5} />
  <Mangkuk x={440} y={1352} s={1.3} t={t} uap={0.25} />
  <Gelas x={800} y={1352} s={1.2} />
  {/* sendok tergeletak, belum dipakai */}
  <path d="M 600 1340 L 700 1310" stroke={HITAM} strokeWidth={10} strokeLinecap="round" /><ellipse cx={590} cy={1342} rx={26} ry={12} fill={HITAM} />
</g>);
/** 8. CU profil Apa di bantal memalingkan wajah ke dinding */
const S8: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), pal = sm(cl((ts - 0.3) / 1.2));
  return (<g>
    <Layar su={SU_MALAM} lx={900} ly={300} r={1500} t={t} />
    <Kabur b={6}><Teplok x={950} y={420} s={1.2} t={t} seed={2} pendar={0.5} /></Kabur>
    <path d={halus([[-100, 1500], [300, 1420], [900, 1440], [1200, 1500], [1200, 2000], [-100, 2000]])} fill="#1a0a05" />
    <path d={halus([[-100, 1360], [200, 1290], [700, 1300], [1000, 1360], [1000, 1520], [-100, 1540]])} fill={HITAM} />
    <path d="M -100 1360 Q 300 1280 1000 1360" stroke={TEPI_M} strokeOpacity={0.4} strokeWidth={4} fill="none" />
    <g transform={`translate(560 1080) rotate(${-72 - 26 * pal})`}><ProfilDekat x={0} y={0} s={0.62} t={t} jenis="apa" tepi={TEPI_M} lirik={0.2 - 0.9 * pal} terang={0.9} seed={3} /></g>
  </g>);
};

// =====================================================================================
// ADEGAN 9-15: dua gagak, Yanto, Emak (senja)
// =====================================================================================
/** 9. ESW halaman senja: dua gagak terbang dari kiri lalu hinggap di bubungan */
const S9: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), d = dur_(o), u = cl(ts / Math.max(1.6, d * 0.75));
  const jalur = (k: number, x1: number): [Pt, boolean] => { const v = cl(u * 1.05 - k * 0.08); return [[mix(-120 - k * 90, x1, sm(v)), mix(420 + k * 40, BB.y - 30, sm(v)) - 120 * Math.sin(v * Math.PI)], v >= 1]; };
  const [p1, h1] = jalur(0, GX1), [p2, h2] = jalur(1, GX2);
  return (<Pandang cx={560} cy={1060} z={0.98}>
    <Halaman t={t} gagak={<g>
      {h1 ? <Gagak x={GX1} y={BB.y + 2} s={0.36} t={t} seed={1} tepi={TEPI} kepak={cl(1 - (u * 1.05 - 1) * 8)} /> : <GagakTerbang x={p1[0]} y={p1[1]} s={0.34} t={t} seed={1} luncur={cl(u * 2 - 1.2)} tepi={TEPI} />}
      {h2 ? <Gagak x={GX2} y={BB.y + 2} s={0.36} t={t} seed={4} dir={-1} tepi={TEPI} kepak={cl(1 - (u * 1.05 - 1.08) * 8)} /> : <GagakTerbang x={p2[0]} y={p2[1]} s={0.34} t={t + 0.13} seed={4} luncur={cl(u * 2 - 1.3)} tepi={TEPI} />}
    </g>} />
  </Pandang>);
};
/** 10. MS dua gagak berdampingan di bubungan, kepala bergantian menoleh */
const S10: React.FC<SP> = ({ t }) => (<Pandang cx={(GX1 + GX2) / 2} cy={BB.y - 50} z={3.1}>
  <Halaman t={t} gagak={<DuaGagak t={t} />} />
</Pandang>);
/** 11. sudut rendah dari bawah cucuran atap: dua gagak diam di bubungan, langit tembaga */
const S11: React.FC<SP> = ({ t }) => (<g>
  <Langit su={SU_SORE} lx={760} ly={1500} r={1600} t={t} matahari={[760, 1500, 90]} awan={0.35} seed={11} />
  <path d="M -100 1500 L 380 860 L 1180 860 L 1180 2000 L -100 2000 Z" fill={HITAM} />
  {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${-100 + i * 50} ${1500 - i * 66} L 1180 ${1500 - i * 66}`} stroke={TEPI} strokeOpacity={0.07} strokeWidth={3} />)}
  <path d="M -100 1500 L 380 860 L 1180 860" stroke={TEPI} strokeOpacity={0.55} strokeWidth={6} fill="none" />
  {/* cucuran atap paling depan, gelap dan kabur */}
  <Kabur b={8}><path d="M -100 2000 L -100 1700 L 1200 1620 L 1200 2000 Z" fill="#050202" /></Kabur>
  <Gagak x={520} y={864} s={0.95} t={t} seed={1} tepi={TEPI} />
  <Gagak x={860} y={864} s={0.95} t={t} seed={4} dir={-1} tepi={TEPI} />
</g>);
/** 12. dari belakang bahu Yanto di halaman: kepala dan bahu besar di depan, rumah dan dua gagak di belakang */
const S12: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o);
  return (<Pandang cx={600} cy={1060} z={1.25}>
    <Halaman t={t} gagak={<DuaGagak t={t} />} depan={<Siluet cx={430} cy={1400} lx={MATAHARI[0]} ly={MATAHARI[1]} warna={TEPI} tebal={4}>
      <Orang x={430} y={1900} s={1.05} t={t} jenis="yanto" noleh={1} angguk={-14} pose={jalankanGestur([[0, 'diam'], [0.8, { ...GESTUR.diam, A: { ...GESTUR.diam.A, h: 'genggam' }, B: { ...GESTUR.diam.B, h: 'genggam' } }]], ts)} seed={3} />
    </Siluet>} />
  </Pandang>);
};
/** pose Yanto mengangkat batu (siap melempar) */
const POSE_LEMPAR: Pose = { A: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.05, -0.55], ga: 200 }, B: { b: 0, s: 0, g: 0, h: 'terbuka', ke: [0.5, -0.1], ga: 120 }, angguk: -10, miring: 0, condong: -4 };
/** 13. MS: Yanto mengangkat batu ke arah atap, Emak meraih dan menahan lengannya */
const S13: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), raih = sm(cl(ts / 0.7));
  const poseE: Pose = { A: { b: 0, s: 0, g: 0, h: 'genggam', ke: [mix(0.4, 0.72, raih), mix(0.4, -0.2, raih)], ga: 150 }, B: { b: 0, s: 0, g: 0, h: 'terbuka', ke: [mix(0.2, 0.5, raih), mix(0.6, 0.2, raih)], ga: 120 }, angguk: 4, miring: 0, condong: 6 };
  return (<Pandang cx={560} cy={1380} z={2.05}>
    <Halaman t={t} gagak={<DuaGagak t={t} />} depan={<Siluet cx={560} cy={1500} lx={MATAHARI[0]} ly={MATAHARI[1]} warna={TEPI} tebal={3}>
      <Orang x={600} y={1640} s={0.34} t={t} jenis="yanto" dir={1} pose={{ ...POSE_LEMPAR, A: { ...POSE_LEMPAR.A, ke: [0.05 + 0.05 * raih, -0.55 + 0.25 * raih] } }} bawa="batu" angguk={-6} seed={3} />
      <Orang x={470} y={1642} s={0.31} t={t} jenis="emak" dir={1} pose={poseE} seed={5} condong={8 * raih} />
    </Siluet>} />
  </Pandang>);
};
/** 14. MCU Emak bicara ke Yanto: "Ulah diganggu. Gagak mah nungguan." */
const S14: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), d = dur_(o);
  return (<g>
    <Langit su={SU_SORE} lx={900} ly={1100} r={1500} t={t} matahari={null} awan={0.25} seed={12} />
    <Kabur b={12}><Pendar x={950} y={1100} r={600} c="#ffd28a" t={t} /><circle cx={950} cy={1100} r={80} fill="#fff0c8" opacity={0.85} />
      <g transform="translate(300 -100) scale(1.3)"><RumahPanggung x={0} y={1450} s={0.9} t={t} jendela={0.5} /></g></Kabur>
    <ProfilDekat x={440} y={900} s={0.78} t={t} jenis="emak" dir={-1} tepi={TEPI} mulut={bicara(ts, 0.1, d - 0.3)} lirik={0.8} seed={5} />
  </g>);
};
/** 15. dari belakang gagak di tepi atap: gagak besar di depan menunduk, Emak dan Yanto kecil di halaman bawah */
const S15: React.FC<SP> = ({ t }) => (<g>
  <Pandang cx={540} cy={1700} z={1.7}>
    <Halaman t={t} depan={<Siluet cx={540} cy={1560} lx={MATAHARI[0]} ly={MATAHARI[1]} warna={TEPI} tebal={3}>
      <Orang x={600} y={1640} s={0.34} t={t} jenis="yanto" pose={GESTUR.diam} seed={3} angguk={-20} />
      <Orang x={480} y={1642} s={0.31} t={t} jenis="emak" pose={GESTUR.larang} seed={5} />
    </Siluet>} />
  </Pandang>
  {/* tepi atap di depan kamera (bawah layar), gagak berdiri di ujungnya */}
  <path d="M -100 1180 L 1180 1080 L 1180 2000 L -100 2000 Z" fill={HITAM} />
  {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M -100 ${1230 + i * 60} L 1180 ${1130 + i * 64}`} stroke={TEPI} strokeOpacity={0.06} strokeWidth={3} />)}
  <path d="M -100 1180 L 1180 1080" stroke={TEPI} strokeOpacity={0.55} strokeWidth={6} />
  <Gagak x={840} y={1112} s={1.5} t={t} seed={4} dir={-1} tepi={TEPI} tunduk={40} />
</g>);

// =====================================================================================
// ADEGAN 16-17: warung (senja, lampu gantung)
// =====================================================================================
const WL: Pt = [380, 880];
const DuniaWarung: React.FC<{ t: number; depan?: React.ReactNode }> = ({ t, depan }) => (<g>
  <Langit su={{ ...SU_SORE, layar: ['#e89a5a', '#8a3a20', '#2a0e0a'] }} lx={WL[0]} ly={WL[1]} r={1300} t={t} awan={0.2} seed={14} />
  <LatarJauh t={t} c="#2a120e" y={1300} />
  <Warung x={560} y={1500} s={1} t={t} />
  <LampuGantung x={WL[0]} y={640} s={0.85} t={t} seed={3} />
  <rect x={-200} y={1500} width={W + 400} height={500} fill="#120604" />
  <BangkuPanjang x={520} y={1700} w={720} s={0.5} />
  {depan}
  <TanahDepan y={1840} t={t} seed={6} />
</g>);
/** 16. WS warung senja, lampu gantung menyala, dua warga duduk di bangku, Yanto berdiri di samping */
const S16: React.FC<SP> = ({ t, o }) => (<Pandang cx={580} cy={1460} z={1.35}>
  <DuniaWarung t={t} depan={<Siluet cx={540} cy={1500} lx={WL[0]} ly={WL[1]} warna={TEPI_M} tebal={3}>
    <Orang x={330} y={1704} s={0.36} t={t} jenis="tua" duduk={1} kursi={-120} pose={jalankanGestur([[0, 'diam'], [1, 'jelaskan']], ts_(o))} bawa="gelas" seed={1} />
    <Orang x={600} y={1704} s={0.38} t={t} jenis="warga" duduk={1} kursi={-130} dir={-1} pose={GESTUR.tunggu} seed={2} />
    <Orang x={860} y={1720} s={0.38} t={t} jenis="yanto" dir={-1} pose={GESTUR.diam} seed={3} angguk={6} />
  </Siluet>} />
</Pandang>);
/** 17. MS lelaki tua menjelaskan sambil memegang gelas kopi, Yanto mendengarkan */
const S17: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o);
  return (<Pandang cx={560} cy={1460} z={2.2}>
    <DuniaWarung t={t} depan={<g>
      <GelasKopi x={470} y={1572} s={0.5} t={t} />
      <Siluet cx={560} cy={1500} lx={WL[0]} ly={WL[1]} warna={TEPI_M} tebal={3}>
        <Orang x={400} y={1704} s={0.36} t={t} jenis="tua" duduk={1} kursi={-120} pose={jalankanGestur([[0, 'jelaskan'], [1.2, 'tunjukJauh'], [2.2, 'jelaskan']], ts, { bicara: [[0, 9]] })} seed={1} />
        <Orang x={700} y={1720} s={0.38} t={t} jenis="yanto" dir={-1} pose={GESTUR.pinggang} seed={3} angguk={8} />
      </Siluet>
    </g>} />
  </Pandang>);
};

// =====================================================================================
// ADEGAN 18-25: ketapel, satu batu, satu gagak jatuh
// =====================================================================================
/** ketapel besar dalam genggaman (close-up). tarik 0..1 karet ditarik, (x, y) = genggaman */
const KetapelDekat: React.FC<{ x: number; y: number; s?: number; t: number; tarik?: number; lepas?: number; rot?: number }> = ({ x, y, s = 1, t, tarik = 0, lepas = 0, rot = 0 }) => {
  const kantong: Pt = [0, 160 + 520 * tarik * (1 - lepas)], gt = 4 * sn(t * 30) * tarik * (1 - lepas);
  return (<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {/* gagang kayu bercabang dengan serat */}
    <path d="M -40 520 L -30 40 Q -160 -120 -190 -360 L -120 -380 Q -90 -170 0 -40 Q 90 -170 120 -380 L 190 -360 Q 160 -120 30 40 L 40 520 Z" fill={HITAM} />
    <path d="M -190 -360 Q -160 -120 -30 40 L -40 520" stroke={TEPI} strokeOpacity={0.55} strokeWidth={6} fill="none" />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${-20 + i * 14} ${100 + i * 120} q 10 40 0 80`} stroke={TEPI} strokeOpacity={0.15} strokeWidth={3} fill="none" />)}
    {/* karet dari ujung cabang ke kantong kulit */}
    <path d={`M -160 -350 Q ${-80 + gt} ${(kantong[1] - 350) / 2} ${kantong[0] - 40} ${kantong[1]}`} stroke="#3a2a20" strokeWidth={12} fill="none" />
    <path d={`M 160 -350 Q ${80 + gt} ${(kantong[1] - 350) / 2} ${kantong[0] + 40} ${kantong[1]}`} stroke="#3a2a20" strokeWidth={12} fill="none" />
    <path d={`M ${kantong[0] - 50} ${kantong[1] - 10} Q ${kantong[0]} ${kantong[1] + 30} ${kantong[0] + 50} ${kantong[1] - 10} L ${kantong[0] + 40} ${kantong[1] + 20} Q ${kantong[0]} ${kantong[1] + 50} ${kantong[0] - 40} ${kantong[1] + 20} Z`} fill={HITAM} />
    {lepas < 0.5 && <ellipse cx={kantong[0]} cy={kantong[1] - 4} rx={26} ry={22} fill="#2a2420" stroke={TEPI} strokeOpacity={0.4} strokeWidth={3} />}
    {/* tangan menggenggam gagang */}
    <g transform="translate(0 300) rotate(180)"><Tangan h="genggam" p={360} c={HITAM} t={t} kurus={1.1} /></g>
  </g>);
};
/** 18. CU tangan Yanto mencabut ketapel dari saku celana, matahari sore di belakang */
const S18: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), u = sm(cl(ts / 1.1));
  return (<g>
    <Langit su={SU_SORE} lx={760} ly={700} r={1500} t={t} matahari={[760, 700, 90]} awan={0.3} seed={15} />
    <Kabur b={10}><LatarJauh t={t} c="#3a1a14" y={1300} /></Kabur>
    {/* pinggang dan saku celana */}
    <path d="M -100 1300 L 1180 1240 L 1180 2000 L -100 2000 Z" fill={HITAM} />
    <path d="M 380 1300 Q 520 1340 640 1290 L 660 1600 Q 520 1640 400 1600 Z" fill="#050202" />
    <path d="M -100 1300 L 1180 1240" stroke={TEPI} strokeOpacity={0.5} strokeWidth={5} />
    <KetapelDekat x={520} y={mix(1700, 1120, u)} s={0.95} t={t} rot={mix(20, -6, u)} />
  </g>);
};
/** 19. Yanto berjalan di jalan tanah menuju rumah, ketapel di tangan (kamera mengikuti) */
const jalan19 = (ts: number) => mix(320, 660, cl(ts / 3));
const S19: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), x = jalan19(ts);
  return (<Pandang cx={540} cy={1480} z={1.7}>
    <Halaman t={t} gagak={<DuaGagak t={t} />} depan={<Siluet cx={x} cy={1500} lx={MATAHARI[0]} ly={MATAHARI[1]} warna={TEPI} tebal={3}>
      <Orang x={x} y={1700} s={0.4} t={t} jenis="yanto" jarak={x} henti={0} pose={{ ...GESTUR.diam, A: { ...GESTUR.diam.A, h: 'genggam' } }} bawa="ketapel" angguk={-8} seed={3} />
    </Siluet>} />
  </Pandang>);
};
/** 20. ECU ketapel ditarik membidik; jauh di celah cabang dua gagak di bubungan */
const S20: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), d = dur_(o), tarik = sm(cl(ts / Math.max(0.8, d - 0.2)));
  return (<g>
    <Pandang cx={(GX1 + GX2) / 2} cy={BB.y} z={2.2}><Halaman t={t} gagak={<DuaGagak t={t} />} /></Pandang>
    <KetapelDekat x={540} y={1180} s={1.35} t={t} tarik={tarik * 0.6} />
    {/* tangan belakang menarik karet ke arah kamera, bayang di tepi bawah */}
    <Kabur b={10}><ellipse cx={540} cy={1180 + 420 * tarik + 520} rx={240} ry={190} fill="#050202" /></Kabur>
  </g>);
};
/** 21. KEJUT: sudut rendah, batu menghantam, gagak terpental ke langit lalu jatuh, bulu berhamburan; gagak satunya mengembang */
const S21: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), u = cl(ts / 0.9), gx = 430 - 160 * u, gy = 1180 - 520 * Math.sin(Math.min(1, u * 1.4) * Math.PI * 0.62) + 700 * u * u;
  return (<g>
    <Langit su={SU_SORE} lx={300} ly={1100} r={1500} t={t} matahari={[300, 1100, 80]} awan={0.3} seed={22} />
    <path d="M -100 1260 L 1180 1200 L 1180 2000 L -100 2000 Z" fill={HITAM} />
    <path d="M -100 1260 L 1180 1200" stroke={TEPI} strokeOpacity={0.6} strokeWidth={6} />
    <Gagak x={760} y={1215} s={1.25} t={t} seed={4} dir={-1} tepi={TEPI} kembang={1} />
    <g transform={`translate(${gx} ${gy}) rotate(${-40 + 300 * u})`}><Gagak x={0} y={90} s={1.1} t={t} kepak={0.6} mata={null} tepi={TEPI} seed={1} /></g>
    {Array.from({ length: 9 }, (_, i) => { const v = cl(u * 1.4 - i * 0.03); return <Bulu key={i} x={440 + (R(i, 3) - 0.5) * 520 * v} y={1170 - (R(i, 4) * 460) * v + 260 * v * v} s={0.6} r={i * 40 + t * 200} tepi={TEPI} op={v > 0 ? 1 : 0} />; })}
    {ts < 0.1 && <circle cx={440} cy={1170} r={90} fill="#fff4d0" opacity={0.8} />}
  </g>);
};
/** 22. gagak tergeletak di tanah halaman, sayap terbuka, bulu turun pelan */
const S22: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o);
  return (<g>
    <Langit su={SU_SORE} lx={820} ly={900} r={1500} t={t} matahari={[820, 900, 70]} awan={0.3} seed={16} />
    <Kabur b={8}><LatarJauh t={t} c="#3a1a14" y={1000} /></Kabur>
    {/* tanah halaman miring menjauh, diterangi matahari rendah dari kanan */}
    <path d="M -100 1010 L 1200 990 L 1200 2000 L -100 2000 Z" fill="#2a120a" />
    <path d="M -100 1010 L 1200 990" stroke={TEPI} strokeOpacity={0.35} strokeWidth={4} />
    {Array.from({ length: 22 }, (_, i) => <ellipse key={i} cx={-40 + 60 * i + 30 * R(i, 7)} cy={1040 + 220 * R(i, 8)} rx={10 + 14 * R(i, 9)} ry={4 + 4 * R(i, 9)} fill="#4a2414" opacity={0.6} />)}
    <Rumput t={t} x0={-100} x1={1200} y={1020} h={50} n={60} c="#1a0a06" seed={3} />
    <BangkaiGagak x={560} y={1160} s={1.45} t={t} seed={1} tepi={TEPI} />
    {[0, 1, 2].map((i) => <Bulu key={i} x={320 + i * 200} y={mix(380 + i * 80, 1150 + 20 * i, cl((ts + i * 0.3) / 2.6))} s={0.6} r={40 * sn(t * 2 + i) + i * 60} tepi={TEPI} />)}
    <Rumput t={t} x0={-100} x1={1200} y={1360} h={120} n={50} c={HITAM} seed={5} />
  </g>);
};
/** 23. gagak yang satu lagi tetap diam di bubungan, tempat di sampingnya kosong */
const S23: React.FC<SP> = ({ t }) => (<Pandang cx={(GX1 + GX2) / 2 + 20} cy={BB.y - 30} z={2.4}>
  <Halaman t={t} gagak={<Gagak x={GX2} y={BB.y + 2} s={0.36} t={t} seed={4} dir={-1} tepi={TEPI} miring={0} />} />
</Pandang>);
/** 24. ECU mata gagak memutar ke kamera: menatap Yanto */
const S24: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), tt = sm(cl((ts - 0.2) / 0.6));
  return (<g>
    <Langit su={SU_SORE} lx={800} ly={1400} r={1500} t={t} matahari={null} awan={0.2} seed={17} />
    <Kabur b={14}><Pendar x={800} y={1400} r={600} c="#ffd28a" t={t} /></Kabur>
    <GagakDekat x={600 - 40 * tt} y={900} s={1.3} t={t} dir={-1} tatap={tt} tepi={TEPI} seed={9} kedip={0} />
  </g>);
};
/** 25. CU profil Yanto gelisah, berkeringat */
const S25: React.FC<SP> = ({ t }) => (<g>
  <Langit su={SU_SORE} lx={250} ly={800} r={1500} t={t} matahari={null} awan={0.2} seed={18} />
  <Kabur b={12}><Pendar x={250} y={800} r={700} c="#ffd28a" t={t} /><circle cx={250} cy={800} r={80} fill="#fff0c8" opacity={0.8} /></Kabur>
  <ProfilDekat x={640} y={960} s={0.78} t={t} jenis="yanto" dir={-1} tepi={TEPI} belalak={0.5} keringat={0.8} lirik={0.9} seed={3} />
</g>);

// =====================================================================================
// ADEGAN 26-33: sate malam, Apa bangun
// =====================================================================================
const AX = 560, AY = 1620; // anglo di belakang rumah
const BelakangRumah: React.FC<{ t: number; depan?: React.ReactNode; bara?: number; sate?: number; dingin?: boolean; su?: Suasana }> = ({ t, depan, bara = 1, sate = 3, dingin = false, su }) => (<g>
  <Layar su={su ?? { ...SU_LUAR, layar: ['#d07a40', '#5a2214', '#140808'] }} lx={AX} ly={AY - 200} r={1300} t={t} />
  {!dingin && <Bulan x={880} y={300} r={44} t={t} op={0.8} />}
  {/* dinding belakang rumah panggung: bilik gelap, jendela kamar kecil di atas */}
  <rect x={-100} y={700} width={1300} height={760} fill="#0e0604" />
  {Array.from({ length: 40 }, (_, i) => <path key={i} d={`M ${-100 + i * 34} 700 l 18 760`} stroke={TEPI_M} strokeOpacity={0.05} strokeWidth={2} />)}
  <path d="M -100 700 L 1200 700" stroke={TEPI_M} strokeOpacity={0.25} strokeWidth={4} />
  <path d="M -200 720 L 1300 620 L 1300 560 L -200 660 Z" fill={HITAM} />
  <rect x={760} y={860} width={180} height={190} fill={dingin ? '#2a2630' : '#3a1a0c'} /><path d="M 760 860 h 180 v 190 h -180 Z M 820 860 v 190 M 880 860 v 190" stroke={HITAM} strokeWidth={12} fill="none" />
  <Pisang t={t} x={1000} y={1660} s={0.9} seed={4} />
  <rect x={-100} y={1460} width={1300} height={600} fill="#100604" />
  <Anglo x={AX} y={AY} s={0.8} t={t} bara={bara} sate={sate} asap={dingin ? 0 : 1} dingin={dingin} seed={2} />
  {depan}
  <TanahDepan y={1860} t={t} seed={9} />
</g>);
/** 26. WS belakang rumah malam: Yanto jongkok mengipas anglo, asap naik ke jendela kamar */
const S26: React.FC<SP> = ({ t }) => (<Pandang cx={560} cy={1340} z={1.05}>
  <BelakangRumah t={t} depan={<g>
    <BayangLantai x={330} y={1640} lx={AX} panjang={0.7}><Orang x={330} y={1640} s={0.42} t={t} jenis="yanto" jongkok={1} pose={POSE_KIPAS} bawa="kipas" seed={3} /></BayangLantai>
    <Siluet cx={330} cy={1500} lx={AX} ly={AY - 200} warna="#ffb060" tebal={4}><Orang x={330} y={1640} s={0.42} t={t} jenis="yanto" jongkok={1} pose={POSE_KIPAS} bawa="kipas" seed={3} /></Siluet>
  </g>} />
</Pandang>);
/** 27. CU tiga tusuk sate di atas bara */
const S27: React.FC<SP> = ({ t }) => (<Pandang cx={AX} cy={AY - 210} z={3.6}><BelakangRumah t={t} /></Pandang>);
/** 28. asap sate masuk lewat jendela kamar, Apa di dipan */
const S28: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o);
  return (<Pandang cx={720} cy={1050} z={1.25}>
    <Kamar t={t} luar={<rect x={700} y={600} width={500} height={600} fill="#1a0c0a" />} isi={<g>
      <Siluet cx={600} cy={1300} lx={LX} ly={LY} warna={TEPI_M} tebal={3}><Berbaring x={640} y={1352} s={0.42} t={t} seed={2} noleh={0} /></Siluet>
      {/* asap tipis menyusup lewat jeruji ke arah dipan */}
      <Asap t={t} x={960} y={900} s={1} c="#d8c8b8" op={0.4} condong={-1.2} n={9} tinggi={500} seed={4} />
      <Asap t={t + 1.3} x={920} y={1000} s={0.8} c="#d8c8b8" op={0.3} condong={-1.5} n={7} tinggi={420} seed={7} />
    </g>} />
  </Pandang>);
};
/** 29. Apa telentang diam, hanya hidungnya bergerak mencium bau (sebelum kejutan) */
const S29: React.FC<SP> = ({ t, o }) => (<Pandang cx={500} cy={1300} z={2.0}>
  <Kamar t={t} isi={<g>
    <Siluet cx={600} cy={1300} lx={LX} ly={LY} warna={TEPI_M} tebal={3}><Berbaring x={640} y={1352} s={0.42} t={t} seed={2} /></Siluet>
    <Asap t={t} x={900} y={1100} s={0.8} c="#d8c8b8" op={0.25} condong={-1.4} n={6} tinggi={300} seed={3} />
  </g>} />
</Pandang>);
/** 30. KEJUT: Apa tiba-tiba bangun duduk, bayangannya membesar di dinding bilik */
const S30: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), b = sm(cl(ts / 0.35));
  const apa = <Berbaring x={640} y={1352} s={0.42} t={t} seed={2} bangun={b} />;
  return (<Pandang cx={560} cy={1180} z={1.3}>
    <Kamar t={t} bayang={<BayangDinding lx={LX} ly={LY} m={1.9} dy={-80} op={0.6}>{apa}</BayangDinding>} isi={<Siluet cx={600} cy={1250} lx={LX} ly={LY} warna={TEPI_M} tebal={3}>{apa}</Siluet>} />
  </Pandang>);
};
/** 31. MCU Apa duduk di dipan, mata terbuka lebar: "Naon éta? Apa lapar." */
const S31: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), d = dur_(o);
  return (<g>
    <Layar su={SU_MALAM} lx={180} ly={600} r={1500} t={t} />
    <Kabur b={10}><Teplok x={180} y={760} s={1.5} t={t} seed={2} pendar={0.7} />
      <JendelaJeruji x={980} y={760} w={260} h={420} t={t} luar={<rect x={800} y={500} width={400} height={600} fill="#120a14" />} gorden={0.6} /></Kabur>
    <ProfilDekat x={600} y={940} s={0.8} t={t} jenis="apa" dir={-1} tepi={TEPI_M} belalak={0.6} lirik={0.9} mulut={bicara(ts, 0.15, d - 0.2, 3)} seed={3} />
    <Asap t={t} x={1100} y={900} s={1.1} c="#d8c8b8" op={0.18} condong={-1.6} n={6} tinggi={500} seed={8} />
  </g>);
};
/** 32. Apa duduk di tepi dipan melahap sate, Yanto berdiri di ambang memandangi */
const S32: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o);
  const makan = jalankanGestur([[0, POSE_MAKAN], [0.7, { ...POSE_MAKAN, A: { ...POSE_MAKAN.A, ke: [0.42, 0.1] } }], [1.3, POSE_MAKAN]], ts % 1.8);
  const apa = <Orang x={520} y={1660} s={0.42} t={t} jenis="apa" duduk={1} kursi={470} pose={makan} bawa="sate" angguk={6} seed={2} />;
  return (<Pandang cx={560} cy={1300} z={1.35}>
    <Kamar t={t} bayang={<BayangDinding lx={LX} ly={LY} m={1.4} dy={-60} op={0.5}>{apa}</BayangDinding>} isi={<g>
      <Siluet cx={520} cy={1300} lx={LX} ly={LY} warna={TEPI_M} tebal={3}>{apa}</Siluet>
      <Siluet cx={960} cy={1300} lx={LX} ly={LY} warna={TEPI_M} tebal={2}><Orang x={960} y={1700} s={0.46} t={t} jenis="yanto" dir={-1} pose={GESTUR.tunggu} angguk={4} seed={3} /></Siluet>
    </g>} />
  </Pandang>);
};
/** 33. CU tangan kurus Apa menyodorkan tiga tusuk kosong: minta lagi */
const S33: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), maju = sm(cl(ts / 0.8)), g = 6 * sn(t * 9) * 0.3;
  return (<g>
    <Layar su={SU_MALAM} lx={200} ly={500} r={1500} t={t} />
    <Kabur b={16}><Teplok x={200} y={620} s={1.6} t={t} seed={2} pendar={0.6} /><Berbaring x={640} y={1500} s={0.9} t={t} seed={2} bangun={1} /></Kabur>
    <g transform={`translate(${mix(-60, 60, maju)} ${mix(120, 0, maju) + g})`}>
      {/* lengan kurus, tulang pergelangan menonjol */}
      <path d="M -200 1500 Q 200 1260 470 1120 L 500 1180 Q 240 1320 -160 1600 Z" fill={HITAM} />
      <path d="M -200 1500 Q 200 1260 470 1120" stroke={TEPI_M} strokeOpacity={0.6} strokeWidth={5} fill="none" />
      <circle cx={460} cy={1140} r={18} fill={HITAM} stroke={TEPI_M} strokeOpacity={0.5} strokeWidth={3} />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${520 + i * 8} ${1100 + i * 6} L ${640 + i * 26} ${720 + i * 22}`} stroke="#5a4030" strokeWidth={7} strokeLinecap="round" />)}
      <g transform="translate(520 1130) rotate(-112)"><Tangan h="genggam" p={170} c={HITAM} t={t} kurus={0.75} /></g>
    </g>
  </g>);
};

// =====================================================================================
// ADEGAN 34-40: malam, Emak tahu
// =====================================================================================
/** 34. halaman malam: pintu terbuka menyala, Emak keluar ke tangga dan menengadah ke bubungan */
const S34: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), lihat = sm(cl((ts - 0.5) / 1.2));
  return (<Pandang cx={540} cy={1180} z={1.5}>
    <Halaman t={t} waktu="malam" pintu={1} gagak={<Gagak x={GX2} y={BB.y + 2} s={0.36} t={t} seed={4} dir={-1} tepi="#d8dcf0" />} depan={
      <Siluet cx={450} cy={1300} lx={458} ly={1180} warna={TEPI_M} tebal={3}><Orang x={445} y={1312} s={0.3} t={t} jenis="emak" pose={GESTUR.dada} angguk={-30 * lihat} seed={5} /></Siluet>} />
  </Pandang>);
};
/** 35. CU wajah Emak pucat menengadah, cahaya bulan dingin */
const S35: React.FC<SP> = ({ t }) => (<g>
  <Layar su={SU_MALAM_LUAR} lx={900} ly={300} r={1500} t={t} />
  <Kabur b={12}><Bulan x={900} y={300} r={90} t={t} /><g transform="translate(-200 120) scale(1.3)"><RumahPanggung x={RX} y={RY} s={RS} t={t} pintu={1} /></g></Kabur>
  <ProfilDekat x={480} y={980} s={0.82} t={t} jenis="emak" dir={1} tepi={PUCAT} belalak={0.7} tunduk={-16} lirik={0.95} seed={5} />
</g>);
/** 36. gagak tunggal berdiri di depan bulan purnama di ujung bubungan */
const S36: React.FC<SP> = ({ t }) => (<g>
  <Layar su={SU_MALAM_LUAR} lx={560} ly={820} r={1300} t={t} />
  <Bulan x={560} y={820} r={330} t={t} op={0.95} />
  <Kabut t={t} y={1000} tebal={200} op={0.15} c="#8890a8" seed={2} />
  <path d="M -100 1300 L 1180 1300 L 1180 1330 L -100 1330 Z" fill={HITAM} />
  <path d="M 900 1300 L 980 1090 M 900 1300 L 820 1090" stroke={HITAM} strokeWidth={26} strokeLinecap="round" />
  <path d="M -100 1330 L 1180 1330 L 1300 2000 L -200 2000 Z" fill={HITAM} />
  <Gagak x={540} y={1302} s={1.9} t={t} seed={4} dir={-1} tepi="#d8dcf0" />
</g>);
/** 37. Emak bicara pada Yanto di halaman malam: "Gagaknya tinggal hiji?" */
const S37: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), d = dur_(o);
  return (<Pandang cx={520} cy={1420} z={2.1}>
    <Halaman t={t} waktu="malam" pintu={1} gagak={<Gagak x={GX2} y={BB.y + 2} s={0.36} t={t} seed={4} dir={-1} tepi="#d8dcf0" />} depan={
      <Siluet cx={520} cy={1500} lx={458} ly={1180} warna={TEPI_M} tebal={3}>
        <Orang x={440} y={1640} s={0.32} t={t} jenis="emak" pose={jalankanGestur([[0, 'tunjukJauh'], [1.2, 'tanya']], ts, { bicara: [[0, d]] })} angguk={-10} seed={5} />
        <Orang x={610} y={1650} s={0.35} t={t} jenis="yanto" dir={-1} pose={GESTUR.pelukDiri} angguk={10} seed={3} />
      </Siluet>} />
  </Pandang>);
};
/** 38. abu anglo dingin, dua bulu hitam tersisa di antara tusuk bekas */
const S38: React.FC<SP> = ({ t }) => (<Pandang cx={AX} cy={AY - 180} z={3.2}>
  <BelakangRumah t={t} bara={0.15} sate={0} su={{ ...SU_LUAR, layar: ['#5a5068', '#241c2c', '#0c0810'] }} depan={<g>
    <Bulu x={AX - 40} y={AY - 238} s={0.22} r={-30} tepi="#b8b0c8" /><Bulu x={AX + 50} y={AY - 232} s={0.2} r={20} tepi="#b8b0c8" />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${AX - 70 + i * 50} ${AY - 245} l ${30 + i * 4} -6`} stroke="#3a2a20" strokeWidth={3} />)}
  </g>} />
</Pandang>);
/** 39. gagak tunggal di bubungan malam, sisi kirinya kosong, kamera menjauh pelan */
const S39: React.FC<SP> = ({ t }) => (<Pandang cx={620} cy={900} z={1.6}>
  <Halaman t={t} waktu="malam" gagak={<Gagak x={GX2} y={BB.y + 2} s={0.36} t={t} seed={4} dir={-1} tepi="#d8dcf0" tunduk={10} />} />
</Pandang>);
/** 40. dorong ke jendela kamar menyala: siluet Apa berdiri di balik jeruji */
const S40: React.FC<SP> = ({ t }) => (<Pandang cx={JD[0]} cy={JD[1] - 40} z={2.5}>
  <Halaman t={t} waktu="malam" gagak={<Gagak x={GX2} y={BB.y + 2} s={0.36} t={t} seed={4} dir={-1} tepi="#d8dcf0" />} isiJendela={
    <g transform="translate(190 -250)"><Orang x={0} y={0} s={0.24} t={t} jenis="apa" pose={GESTUR.diam} angguk={-12} seed={2} /></g>} />
</Pandang>);

// =====================================================================================
// ADEGAN 41-49: Apa "sembuh" (pagi, malam, senja)
// =====================================================================================
/** 41. pagi cerah: Apa duduk di bangku depan rumah makan dengan lahap */
const S41: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), makan = jalankanGestur([[0, POSE_MAKAN], [0.6, { ...POSE_MAKAN, A: { ...POSE_MAKAN.A, ke: [0.4, 0.12] } }], [1.2, POSE_MAKAN]], ts % 1.5);
  return (<Pandang cx={540} cy={1520} z={2.3}>
    <Halaman t={t} waktu="pagi" jendela={0} depan={<g>
      <BangkuPanjang x={520} y={1650} w={520} s={0.42} tepi={SUBUH_T} />
      <Siluet cx={470} cy={1500} lx={180} ly={380} warna={SUBUH_T} tebal={3}>
        <Orang x={470} y={1650} s={0.36} t={t} jenis="apa" duduk={1} kursi={20} pose={makan} bawa="daging" seed={2} angguk={8} />
      </Siluet>
      <TumpukPiring x={640} y={1542} s={0.3} n={4} tepi={SUBUH_T} />
    </g>} />
  </Pandang>);
};
/** 42. CU tumpukan piring kosong bertambah satu demi satu */
const S42: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), n = 4 + Math.min(4, Math.floor(ts / 0.45));
  return (<g>
    <Layar su={SU_PAGI} lx={200} ly={300} r={1600} t={t} />
    <Kabur b={12}><LatarJauh t={t} c="#8a5a3a" y={1300} /></Kabur>
    <rect x={-100} y={1420} width={1300} height={80} fill={HITAM} /><rect x={-100} y={1500} width={1300} height={500} fill="#1a0e08" />
    <path d="M -100 1420 L 1200 1420" stroke={SUBUH_T} strokeOpacity={0.6} strokeWidth={5} />
    <TumpukPiring x={540} y={1422} s={1.3} n={n} tepi={SUBUH_T} />
    <g transform="translate(240 1412) rotate(-70)"><path d="M 0 0 L 0 -150" stroke="#5a4030" strokeWidth={8} /></g>
  </g>);
};
/** 43. ECU tangan Apa meraih daging merah mentah dari daun pisang */
const S43: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), raih = sm(cl(ts / 0.9));
  return (<g>
    <Layar su={SU_PAGI} lx={900} ly={300} r={1600} t={t} />
    <rect x={-100} y={1250} width={1300} height={800} fill="#1a0e08" />
    <path d="M -100 1250 L 1200 1250" stroke={SUBUH_T} strokeOpacity={0.5} strokeWidth={5} />
    <DaunDaging x={540} y={1430} s={1.6} t={t} sisa={1 - 0.3 * raih} tepi={SUBUH_T} />
    <g transform={`translate(${mix(1150, 730, raih)} ${mix(860, 1310, raih)}) rotate(${mix(40, 62, raih)})`}>
      {/* lengan kurus bertulang menonjol, lengan baju kumal tergulung, urat di punggung pergelangan */}
      <path d="M -34 6 Q -46 -260 -66 -520 L 66 -520 Q 44 -260 34 6 Z" fill={HITAM} />
      <path d="M -34 6 Q -46 -260 -66 -520" stroke={SUBUH_T} strokeOpacity={0.55} strokeWidth={4} fill="none" />
      <path d="M 10 -30 Q 18 -200 30 -420" stroke="#3a2a22" strokeWidth={3} fill="none" /><path d="M -8 -60 Q -14 -220 -24 -400" stroke="#3a2a22" strokeWidth={2} fill="none" />
      <path d="M -100 -500 Q 0 -540 100 -500 L 120 -900 L -120 -900 Z" fill="#2a1e18" />
      {[0, 1, 2].map((i) => <path key={i} d={`M -96 ${-520 - i * 26} Q 0 ${-552 - i * 26} 98 ${-520 - i * 26}`} stroke="#4a3a2e" strokeWidth={4} fill="none" />)}
      <path d="M -100 -500 Q 0 -540 100 -500" stroke={SUBUH_T} strokeOpacity={0.4} strokeWidth={3} fill="none" />
      <Tangan h={raih > 0.85 ? 'cakar' : 'terbuka'} p={230} c={HITAM} t={t} kurus={0.75} />
    </g>
  </g>);
};
/** 44. malam: kasur Apa rapi dan kosong, teplok berkedip */
const S44: React.FC<SP> = ({ t }) => (<Pandang cx={600} cy={1360} z={1.45}>
  <Kamar t={t} luar={<rect x={700} y={600} width={500} height={600} fill="#0e0a16" />} />
</Pandang>);
/** jongkok Apa di kursi dekat jendela */
const KX = 1000, KY = 1760, KS = 0.6;
const apaJongkok = (t: number, ang = -14) => <Orang x={KX - 10} y={KY - 270 * KS} s={0.36} t={t} jenis="apa" jongkok={1} pose={POSE_GAGAK} angguk={ang} seed={2} />;
/** 45. Apa jongkok di atas kursi dekat jendela; bayangannya di dinding berbentuk gagak */
const S45: React.FC<SP> = ({ t }) => (<Pandang cx={820} cy={1500} z={1.5}>
  <Kamar t={t} dipan={true} bayang={<Kabur b={6} op={0.5}><Gagak x={760} y={1280} s={2.6} t={t} seed={7} dir={1} mata={null} c="#1a0904" /></Kabur>} isi={<g>
    <Kursi x={KX} y={KY} s={KS} tepi={TEPI_M} />
    <Siluet cx={KX} cy={1400} lx={LX} ly={LY} warna={TEPI_M} tebal={3}>{apaJongkok(t)}</Siluet>
  </g>} />
</Pandang>);
/** 46. CU jari kaki Apa mencengkeram tepi kursi seperti cakar */
const S46: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), cg = sm(cl(ts / 0.6)), a = 6 * sn(t * 0.9), tepi = (x: number) => 1060 - 60 * (x + 100) / 1280;
  // jari kaki: pangkal (buku jari) di atas kaki, melengkung ke depan lalu mencengkeram turun melewati tepi dudukan
  const jari = [0, 1, 2, 3].map((i) => { const bx = 700 + i * 26, by = 925 + i * 20, ex = 812 + i * 20 + 10 * cg, ey = tepi(812 + i * 20) + 40 + 34 * cg; return { bx, by, ex, ey, w: 40 - i * 5 }; });
  return (<g>
    <Layar su={SU_MALAM} lx={120} ly={560} r={1500} t={t} />
    {/* latar kabur: teplok di kiri, jendela berjeruji malam di kanan */}
    <Kabur b={14}><g>
      <rect x={760} y={180} width={260} height={360} fill="#1a2034" />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={780 + i * 52} y={180} width={10} height={360} fill="#0c0604" />)}
      <rect x={740} y={160} width={300} height={400} fill="none" stroke="#0c0604" strokeWidth={30} />
      <Teplok x={130} y={640} s={1.5} t={t} seed={2} pendar={0.6} />
    </g></Kabur>
    {/* dudukan kursi kayu: permukaan atas bergaris serat, muka depan, kaki kursi */}
    <path d={`M -100 1060 L 1180 1000 L 1180 930 L -100 980 Z`} fill="#5a3418" />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M -100 ${990 + i * 12} L 1180 ${938 + i * 11}`} stroke="#3a2010" strokeOpacity={0.5} strokeWidth={2} />)}
    <path d="M -100 1060 L 1180 1000" stroke={TEPI_M} strokeOpacity={0.7} strokeWidth={5} />
    <path d="M -100 1060 L 1180 1000 L 1180 1170 L -100 1240 Z" fill="#3a1e0e" />
    {Array.from({ length: 4 }, (_, i) => <path key={`g${i}`} d={`M -100 ${1090 + i * 34} Q 500 ${1060 + i * 30} 1180 ${1036 + i * 30}`} stroke="#241208" strokeOpacity={0.6} strokeWidth={3} fill="none" />)}
    <rect x={120} y={1220} width={70} height={800} fill="#1a0c06" /><rect x={960} y={1160} width={70} height={800} fill="#1a0c06" />
    {/* bayangan kaki jatuh ke kanan, menjauhi teplok */}
    <path d="M 470 990 Q 760 960 1040 975 Q 900 1000 620 1012 Z" fill="#000" opacity={0.45} />
    {/* betis dan ujung sarung yang berayun pelan */}
    <path d={halus([[160, 100], [420, 100], [500, 520], [480, 800], [330, 790], [300, 560]], true)} fill={HITAM} />
    {/* sarung kotak-kotak membungkus lutut yang menekuk, menjuntai sampai atas mata kaki, kain berayun pelan */}
    <path d={`M 40 -40 Q 300 -80 640 -20 Q 660 260 ${560 + a} 560 Q ${470 + a} ${600} ${400 + a * 0.6} 572 Q ${300 + a * 0.4} 612 ${200 + a * 0.3} 566 Q 100 320 40 -40 Z`} fill="#2a1a1c" />
    {Array.from({ length: 6 }, (_, i) => <path key={`k${i}`} d={`M ${90 + i * 90} -30 Q ${120 + i * 84} 260 ${210 + i * 66 + a * 0.5} ${560 + 10 * Math.sin(i)}`} stroke="#4a2e2c" strokeOpacity={0.55} strokeWidth={5} fill="none" />)}
    {Array.from({ length: 6 }, (_, i) => <path key={`l${i}`} d={`M ${60 + i * 16} ${60 + i * 84} Q 340 ${40 + i * 84} ${630 - i * 12 + a * (i / 6)} ${70 + i * 84}`} stroke="#4a2e2c" strokeOpacity={0.45} strokeWidth={3.5} fill="none" />)}
    {[0, 1, 2].map((i) => <path key={`f${i}`} d={`M ${280 + i * 90} 80 Q ${300 + i * 90} 340 ${270 + i * 100 + a} 560`} stroke="#120a0a" strokeOpacity={0.55} strokeWidth={10} fill="none" />)}
    <path d="M 40 -40 Q 100 320 200 566" stroke={TEPI_M} strokeOpacity={0.45} strokeWidth={4} fill="none" />
    {/* telapak dan punggung kaki: tumit terangkat, bertumpu di pangkal jari */}
    <path d={halus([[330, 760], [300, 850], [318, 930], [380, 962], [480, 966], [580, 990], [660, 1012], [720, 1000], [760, 960], [720, 920], [620, 880], [540, 846], [480, 790]], true)} fill={HITAM} />
    {/* jari-jari panjang mencengkeram tepi dudukan, kuku panjang kekuningan */}
    {jari.map((j, i) => (<g key={i}>
      <path d={`M ${j.bx} ${j.by} Q ${j.ex + 10} ${j.by - 20 + 10 * cg} ${j.ex} ${j.ey}`} stroke={HITAM} strokeWidth={j.w} strokeLinecap="round" fill="none" />
      <path d={`M ${j.bx - 6} ${j.by - j.w / 2} Q ${j.ex + 6} ${j.by - 24 - j.w / 2 + 10 * cg} ${j.ex + j.w / 2 - 2} ${j.ey - 10}`} stroke={TEPI_M} strokeOpacity={0.45} strokeWidth={3} fill="none" />
      {/* lipatan buku jari */}
      <path d={`M ${j.ex - 4} ${j.by + 6} q 10 4 16 14`} stroke="#3a2a22" strokeWidth={2.5} fill="none" />
      <path d={`M ${j.ex} ${j.ey} q ${4 + 2 * i} ${22 + 10 * cg} ${-8} ${36 + 12 * cg}`} stroke="#9a8450" strokeWidth={9 - i} strokeLinecap="round" fill="none" />
      <path d={`M ${j.ex} ${j.ey} q ${4 + 2 * i} ${22 + 10 * cg} ${-8} ${36 + 12 * cg}`} stroke="#3a2e18" strokeWidth={2} fill="none" />
    </g>))}
    {/* urat dan tulang punggung kaki, keriput pergelangan */}
    {[0, 1, 2].map((i) => <path key={`u${i}`} d={`M ${490 + i * 8} ${812 + i * 6} Q ${600 + i * 20} ${870 + i * 16} ${700 + i * 26} ${925 + i * 20}`} stroke="#3a2a22" strokeWidth={3} fill="none" />)}
    <path d="M 520 840 q 30 20 40 50 q 10 20 50 30" stroke="#4a2c2c" strokeOpacity={0.7} strokeWidth={2.5} fill="none" />
    {[0, 1, 2].map((i) => <path key={`w${i}`} d={`M ${338 + i * 6} ${770 + i * 14} q 60 ${-8} 128 ${4}`} stroke="#3a2a22" strokeWidth={2} fill="none" />)}
    <path d="M 300 852 Q 312 920 380 960" stroke="#3a2a22" strokeWidth={2.5} fill="none" />
    {/* tepi cahaya teplok dari kiri pada betis, tumit dan punggung kaki */}
    <path d="M 330 790 L 300 850 Q 300 910 330 940" stroke={TEPI_M} strokeOpacity={0.75} strokeWidth={5} fill="none" strokeLinecap="round" />
    <path d="M 480 790 Q 560 850 700 922" stroke={TEPI_M} strokeOpacity={0.55} strokeWidth={4} fill="none" />
    <path d="M 205 540 L 330 790" stroke={TEPI_M} strokeOpacity={0.5} strokeWidth={4} />
  </g>);
};
/** 47. senja dari halaman: Apa di jendela menengadah, gagak di bubungan di atasnya */
const S47: React.FC<SP> = ({ t }) => (<Pandang cx={720} cy={1000} z={2.0}>
  <Halaman t={t} waktu="senja" gagak={<Gagak x={GX2} y={BB.y + 2} s={0.36} t={t} seed={4} dir={-1} tepi={TEPI} tunduk={16} />} isiJendela={
    <g transform="translate(200 -235)"><Orang x={0} y={0} s={0.22} t={t} jenis="apa" dir={-1} pose={GESTUR.diam} angguk={-28} seed={2} /></g>} />
</Pandang>);
/** 48. gagak menunduk ke arah jendela, kepala miring (balas menatap) */
const S48: React.FC<SP> = ({ t }) => (<g>
  <Langit su={SU_SORE} lx={200} ly={1300} r={1500} t={t} matahari={[200, 1300, 70]} awan={0.3} seed={21} />
  <path d="M -100 1050 L 1180 1050 L 1180 1080 L -100 1080 Z" fill={HITAM} />
  <path d="M -100 1080 L 1180 1080 L 1300 2000 L -200 2000 Z" fill={HITAM} />
  <path d="M -100 1080 Q 540 1500 1200 2000" stroke={TEPI} strokeOpacity={0.15} strokeWidth={4} fill="none" />
  <Gagak x={620} y={1052} s={2.0} t={t} seed={4} dir={-1} tepi={TEPI} tunduk={40} miring={14} />
</g>);
/** 49. dua siluet saling memandang: Apa di jendela, gagak di bubungan; langit makin gelap */
const S49: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), gl = cl(ts / Math.max(1, dur_(o)));
  return (<Pandang cx={720} cy={940} z={1.5}>
    <Halaman t={t} waktu="senja" redup={0.5 * gl} gagak={<Gagak x={GX2} y={BB.y + 2} s={0.36} t={t} seed={4} dir={-1} tepi={TEPI} tunduk={22} />} isiJendela={
      <g transform="translate(200 -235)"><Orang x={0} y={0} s={0.22} t={t} jenis="apa" dir={-1} pose={GESTUR.diam} angguk={-28} seed={2} /></g>} />
    <Gelap op={0.35 * gl} />
  </Pandang>);
};

// =====================================================================================
// ADEGAN 50-61: subuh hari ketujuh
// =====================================================================================
/** 50. subuh: kasur Apa kosong, gorden berkibar, jendela terbuka */
const S50: React.FC<SP> = ({ t }) => (<Pandang cx={760} cy={1300} z={1.25}>
  <Kamar t={t} su={SU_SUBUH} teplok={false} lx={930} ly={880} gorden={1.6} kasurKusut={1} luar={<LuarSubuh t={t} />} isi={<Kursi x={KX} y={KY} s={KS} tepi={SUBUH_T} />} />
</Pandang>);
/** 51. CU sehelai bulu hitam di dudukan kursi */
const S51: React.FC<SP> = ({ t }) => (<g>
  <Layar su={SU_SUBUH} lx={900} ly={500} r={1500} t={t} />
  <Kabur b={14}><JendelaJeruji x={900} y={600} w={400} h={600} t={t} luar={<LuarSubuh t={t} />} gorden={1.6} tepi={SUBUH_T} /></Kabur>
  <path d="M -100 1250 L 1180 1200 L 1180 1290 L -100 1340 Z" fill={HITAM} />
  <path d="M -100 1250 L 1180 1200" stroke={SUBUH_T} strokeOpacity={0.6} strokeWidth={5} />
  <path d="M -100 1340 L 1180 1290 L 1180 2000 L -100 2000 Z" fill="#0c0a10" />
  <Bulu x={540} y={1218} s={2.4} r={-80 + 3 * sn(t * 2)} tepi={SUBUH_T} />
</g>);
/** dapur dan kamar mandi subuh: cahaya dingin dari lubang angin */
const Ruang: React.FC<{ t: number; children?: React.ReactNode; lx: number }> = ({ t, children, lx }) => (<g>
  <DindingBilik su={SU_SUBUH} lx={lx} ly={600} t={t} r={1100} lantai={1500} tiang={[120, 980]} />
  <rect x={lx - 120} y={520} width={240} height={160} fill="#c8c8d8" opacity={0.75} />
  {[0, 1, 2, 3].map((i) => <rect key={i} x={lx - 120 + i * 70} y={520} width={14} height={160} fill={HITAM} />)}
  <Berkas pts={[[lx - 110, 600], [lx + 110, 600], [lx + 420, 1500], [lx - 260, 1500]]} c="#c8d0e8" op={0.12} t={t} debu={1} />
  <rect x={0} y={1500} width={W} height={H - 1500} fill="#0c0a10" />
  {children}
</g>);
/** 52. potongan cepat: dapur kosong, tungku dingin, Yanto melongok */
const S52: React.FC<SP> = ({ t }) => (<Pandang cx={560} cy={1260} z={1.2}>
  <Ruang t={t} lx={700}>
    <Tungku x={640} y={1560} s={0.9} tepi={SUBUH_T} />
    <Siluet cx={240} cy={1300} lx={700} ly={600} warna={SUBUH_T} tebal={3}><Orang x={220} y={1640} s={0.42} t={t} jenis="yanto" pose={GESTUR.raih} angguk={4} seed={3} /></Siluet>
  </Ruang>
</Pandang>);
/** 53. potongan cepat: kamar mandi, bak air beriak, kosong */
const S53: React.FC<SP> = ({ t }) => (<Pandang cx={540} cy={1300} z={1.35}>
  <Ruang t={t} lx={380}>
    <BakMandi x={600} y={1600} s={1} t={t} tepi={SUBUH_T} />
    <Siluet cx={900} cy={1300} lx={380} ly={600} warna={SUBUH_T} tebal={3}><Orang x={900} y={1660} s={0.44} t={t} jenis="yanto" dir={-1} pose={GESTUR.pegangKepala} seed={3} /></Siluet>
  </Ruang>
</Pandang>);
/** 54. potongan cepat: belakang rumah subuh, anglo dingin, Yanto berlari masuk bingkai */
const S54: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), x = mix(1100, 760, cl(ts / 1.2));
  return (<Pandang cx={560} cy={1340} z={1.1}>
    <BelakangRumah t={t} bara={0} sate={0} dingin su={{ ...SU_SUBUH }} depan={<Siluet cx={x} cy={1500} lx={540} ly={300} warna={SUBUH_T} tebal={3}>
      <Orang x={x} y={1700} s={0.42} t={t} jenis="yanto" dir={-1} jarak={-x * 1.6} henti={cl((ts - 1.2) * 3)} pose={GESTUR.kaget} seed={3} />
    </Siluet>} />
  </Pandang>);
};
/** 55. Yanto terhenti di samping rumah, menoleh ke arah halaman depan */
const S55: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o);
  return (<g>
    <Layar su={SU_SUBUH} lx={200} ly={700} r={1400} t={t} />
    <Kabut t={t} y={1300} tebal={300} op={0.3} c="#a8a0b8" seed={4} />
    {/* dinding samping rumah panggung, tiang kolong */}
    <rect x={620} y={500} width={600} height={900} fill={HITAM} />
    {[680, 860, 1040].map((x) => <rect key={x} x={x} y={1400} width={26} height={260} fill={HITAM} />)}
    <rect x={-100} y={1640} width={1300} height={400} fill="#0c0a10" />
    <Pisang t={t} x={160} y={1660} s={1.1} seed={6} c="#1a1820" />
    <Siluet cx={520} cy={1400} lx={200} ly={700} warna={SUBUH_T} tebal={4}>
      <Orang x={520} y={1700} s={0.62} t={t} jenis="yanto" dir={1} noleh={sm(cl((ts - 0.3) / 0.6))} pose={GESTUR.kaget} seed={3} />
    </Siluet>
    <TanahDepan y={1860} t={t} seed={12} />
  </g>);
};
/** 56. Emak berlutut di halaman, menangis dengan tangan menutup mulut */
const S56: React.FC<SP> = ({ t }) => (<Pandang cx={500} cy={1580} z={2.3}>
  <Halaman t={t} waktu="subuh" jendela={0.2} depan={<Siluet cx={480} cy={1560} lx={300} ly={900} warna={SUBUH_T} tebal={3}>
    <Orang x={480} y={1660} s={0.3} t={t} jenis="emak" jongkok={1} pose={GESTUR.tutupMulut} gemetar={0.6} angguk={18} seed={5} />
  </Siluet>} />
</Pandang>);
/** 57. CU Yanto perlahan menengadah ke atap */
const S57: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), naik = sm(cl(ts / Math.max(1, dur_(o) - 0.4)));
  return (<g>
    <Layar su={SU_SUBUH} lx={800} ly={300} r={1500} t={t} />
    <Kabur b={14}><g transform="translate(200 -400) scale(1.4)"><RumahPanggung x={RX} y={RY} s={RS} t={t} jendela={0.2} tepi={SUBUH_T} /></g></Kabur>
    <ProfilDekat x={520} y={1020} s={0.85} t={t} jenis="yanto" dir={1} tepi={SUBUH_T} tunduk={mix(10, -24, naik)} lirik={0.9} belalak={0.4 + 0.4 * naik} keringat={0.5} seed={3} />
  </g>);
};
/** isi bubungan subuh: Apa jongkok di samping gagak */
const ApaDiBubungan: React.FC<{ t: number; s?: number }> = ({ t, s = 0.2 }) => (<g>
  <Orang x={GX1 + 20} y={BB.y + 2} s={s} t={t} jenis="apa" jongkok={1} pose={POSE_GAGAK} angguk={6} seed={2} />
  <Gagak x={GX2} y={BB.y + 2} s={0.36} t={t} seed={4} dir={-1} tepi={SUBUH_T} />
</g>);
/** 58. KEJUT ESW subuh: di bubungan, Apa jongkok di samping gagak */
const S58: React.FC<SP> = ({ t }) => (<Pandang cx={600} cy={980} z={1.35}>
  <Halaman t={t} waktu="subuh" jendela={0.15} gagak={<Siluet cx={620} cy={BB.y - 50} lx={300} ly={200} warna={SUBUH_T} tebal={3}><ApaDiBubungan t={t} /></Siluet>} />
</Pandang>);
/** 59. MS di bubungan: Apa dan gagak berdampingan, sama-sama diam */
const S59: React.FC<SP> = ({ t }) => (<Pandang cx={(GX1 + GX2) / 2} cy={BB.y - 50} z={3.4}>
  <Halaman t={t} waktu="subuh" jendela={0.15} gagak={<Siluet cx={620} cy={BB.y - 50} lx={300} ly={200} warna={SUBUH_T} tebal={2}><ApaDiBubungan t={t} /></Siluet>} />
</Pandang>);
/** gerak kepala patah-patah yang sama untuk Apa dan gagak (keduanya menoleh bersamaan) */
const patah = (t: number) => { const k = Math.floor(t / 1.3), u = sm(cl((t % 1.3) / 0.12)); return mix(R(k, 31) * 16 - 8, R(k + 1, 31) * 16 - 8, u); };
/** 60. CU dua kepala berdampingan: mata Apa hitam seperti mata gagak, keduanya menoleh bersamaan */
const S60: React.FC<SP> = ({ t }) => {
  const a = patah(t);
  return (<g>
    <Layar su={SU_SUBUH} lx={540} ly={500} r={1500} t={t} />
    <Kabut t={t} y={1300} tebal={300} op={0.25} c="#a8a0b8" seed={6} />
    <path d="M -100 1520 L 1180 1520 L 1180 1560 L -100 1560 Z" fill={HITAM} /><path d="M -100 1520 L 1180 1520" stroke={SUBUH_T} strokeOpacity={0.5} strokeWidth={4} />
    <path d="M -100 1560 L 1180 1560 L 1300 2000 L -200 2000 Z" fill={HITAM} />
    <g transform={`rotate(${a} 300 1020)`}><ProfilDekat x={300} y={1000} s={0.6} t={t} jenis="apa" dir={1} tepi={SUBUH_T} gagak={1} lirik={0.9} seed={3} /></g>
    <g transform={`rotate(${a} 860 1000)`}><GagakDekat x={880} y={980} s={0.5} t={t} dir={-1} tepi={SUBUH_T} tatap={0.3} seed={4} /></g>
  </g>);
};
/** 61. ESW mundur: rumah panggung subuh seperti di awal, dua sosok kecil di bubungan */
const S61: React.FC<SP> = ({ t, o }) => {
  const gl = cl((ts_(o) - 1) / Math.max(1, dur_(o) - 1));
  return (<g>
    <Pandang cx={600} cy={1120} z={1.06}>
      <Halaman t={t} waktu="subuh" jendela={0} gagak={<Siluet cx={620} cy={BB.y - 50} lx={300} ly={200} warna={SUBUH_T} tebal={3}><ApaDiBubungan t={t} /></Siluet>} />
    </Pandang>
    <Gelap op={0.6 * gl} />
  </g>);
};

// =====================================================================================
// SHOT LIST (61 shot, per kalimat)
// =====================================================================================
const SHOTS_SATE_GAGAK: CeritaIrama['shots'] = [
  { k: 0, b: 1.3, set: 's1', cam: 'ECU DI', isi: 'ECU mata gagak berlatar matahari tenggelam, kepala memutar menatap kamera', potong: 'keras', gerak: [{ jenis: 'dorong', ke: [520, 820], z: 0.12 }] },
  { k: 0, b: 1, set: 's2', cam: 'WS GESER', isi: 'WS rumah panggung senja, satu gagak di bubungan', gerak: [{ jenis: 'geser', dx: -30 }] },
  { k: 0, b: 1, set: 's3', cam: 'LOW DI', isi: 'Sudut rendah: gagak di bubungan berlatar matahari', gerak: [{ jenis: 'dorong', ke: [540, 1300], z: 0.06 }] },
  { k: 1, set: 's4', cam: 'MS DI', isi: 'MS gagak menunduk ke arah rumah', gerak: [{ jenis: 'dorong', ke: [540, 900], z: 0.06 }] },
  { k: 2, set: 's5', cam: 'CU DIAM', isi: 'CU gagak diam, bulu tengkuk tertiup angin', tahan: 0.6, gerak: [{ jenis: 'genggam', kuat: 0.3 }] },
  { k: 3, set: 's6', cam: 'WS DALAM', isi: 'Kamar bilik malam, teplok, Apa telentang di dipan', potong: 'fade', gerak: [{ jenis: 'dorong', ke: [560, 1150], z: 0.05 }] },
  { k: 4, b: 1, set: 's7', cam: 'CU MEJA', isi: 'Mangkuk bubur dan gelas air tak tersentuh', gerak: [{ jenis: 'geser', dx: 30 }] },
  { k: 4, b: 1, set: 's8', cam: 'CU PROFIL', isi: 'Wajah Apa di bantal berpaling ke dinding', gerak: [{ jenis: 'dorong', ke: [560, 1000], z: 0.06 }] },
  { k: 5, set: 's9', cam: 'ESW', isi: 'Dua gagak terbang lalu hinggap di bubungan', potong: 'fade', gerak: [{ jenis: 'dorong', ke: [620, 760], z: 0.08 }] },
  { k: 6, set: 's10', cam: 'MS', isi: 'Dua gagak berdampingan, kepala bergantian menoleh', gerak: [{ jenis: 'geser', dx: 24 }] },
  { k: 7, set: 's11', cam: 'LOW DIAM', isi: 'Dari bawah cucuran atap: dua gagak diam', tahan: 0.5, gerak: [{ jenis: 'genggam', kuat: 0.4 }] },
  { k: 8, set: 's12', cam: 'DARI BELAKANG', isi: 'Dari belakang bahu Yanto menatap atap, tangan mengepal', gerak: [{ jenis: 'dorong', ke: [600, 800], z: 0.06 }] },
  { k: 9, set: 's13', cam: 'MS', isi: 'Yanto mengangkat batu, Emak menahan lengannya', gerak: [{ jenis: 'genggam', kuat: 0.6 }] },
  { k: 10, b: 1.4, set: 's14', cam: 'MCU', isi: 'Emak bicara: Ulah diganggu', gerak: [{ jenis: 'dorong', ke: [440, 900], z: 0.05 }] },
  { k: 10, b: 1, set: 's15', cam: 'POV ATAS', isi: 'Dari belakang gagak di tepi atap, menatap Emak dan Yanto', gerak: [{ jenis: 'geser', dx: -24 }] },
  { k: 11, b: 1, set: 's16', cam: 'WS', isi: 'Warung senja, lampu gantung, warga di bangku', potong: 'fade', gerak: [{ jenis: 'geser', dx: -30 }] },
  { k: 11, b: 1, set: 's17', cam: 'MS', isi: 'Lelaki tua menjelaskan sambil memegang kopi, Yanto mendengar', gerak: [{ jenis: 'dorong', ke: [520, 1000], z: 0.06 }] },
  { k: 12, b: 1, set: 's18', cam: 'CU', isi: 'Tangan Yanto mengeluarkan ketapel', gerak: [{ jenis: 'dorong', ke: [540, 1100], z: 0.06 }] },
  { k: 12, b: 1, set: 's19', cam: 'IKUT', isi: 'Yanto berjalan ke rumah membawa ketapel', gerak: [{ jenis: 'ikut', jalur: (ts) => [W / 2 + (jalan19(ts) - 560) * 1.3, 1100], kuat: 0.3 }] },
  { k: 13, set: 's20', cam: 'ECU BIDIK', isi: 'Ketapel ditarik membidik dua gagak', tahan: 0.4, hening: 0.8, gerak: [{ jenis: 'dorong', ke: [540, 700], z: 0.1 }] },
  { k: 14, b: 1, set: 's21', cam: 'KEJUT', isi: 'Batu kena, bulu berhamburan, satu gagak jatuh', kejut: true, gerak: [{ jenis: 'ikut', jalur: () => [540, 900], kuat: 0 }] },
  { k: 14, b: 1, set: 's22', cam: 'LOW TANAH', isi: 'Gagak tergeletak di rumput, bulu turun', tahan: 0.5, gerak: [{ jenis: 'dorong', ke: [540, 960], z: 0.06 }] },
  { k: 15, set: 's23', cam: 'MS DIAM', isi: 'Gagak yang satu tetap diam di bubungan', gerak: [{ jenis: 'genggam', kuat: 0.3 }] },
  { k: 16, b: 1, set: 's24', cam: 'ECU', isi: 'Mata gagak memutar menatap Yanto', gerak: [{ jenis: 'dorong', ke: [560, 900], z: 0.14 }] },
  { k: 16, b: 0.7, set: 's25', cam: 'CU', isi: 'Wajah Yanto gelisah berkeringat', tahan: 0.6, gerak: [{ jenis: 'genggam', kuat: 0.5 }] },
  { k: 17, set: 's26', cam: 'WS MALAM', isi: 'Belakang rumah malam, Yanto jongkok mengipas anglo', potong: 'gelap', gerak: [{ jenis: 'dorong', ke: [540, 1300], z: 0.05 }] },
  { k: 18, set: 's27', cam: 'CU', isi: 'Tiga tusuk sate di atas bara', gerak: [{ jenis: 'geser', dx: 20 }] },
  { k: 19, set: 's28', cam: 'WS DALAM', isi: 'Asap sate menyusup lewat jendela kamar', gerak: [{ jenis: 'geser', dx: -30 }] },
  { k: 20, b: 1.6, set: 's29', cam: 'MS DIAM', isi: 'Apa telentang diam', hening: 0.6, gerak: [{ jenis: 'dorong', ke: [540, 1050], z: 0.08 }] },
  { k: 20, b: 0.6, set: 's30', cam: 'KEJUT', isi: 'Apa tiba-tiba bangun duduk, bayangannya di dinding', kejut: true },
  { k: 21, set: 's31', cam: 'MCU', isi: 'Apa bicara: Naon eta? Apa lapar', gerak: [{ jenis: 'dorong', ke: [600, 940], z: 0.06 }] },
  { k: 22, set: 's32', cam: 'MS', isi: 'Apa melahap sate, Yanto memandangi', gerak: [{ jenis: 'geser', dx: 24 }] },
  { k: 23, set: 's33', cam: 'CU', isi: 'Tangan kurus menyodorkan tusuk kosong', gerak: [{ jenis: 'dorong', ke: [540, 1100], z: 0.06 }] },
  { k: 24, set: 's34', cam: 'WS MALAM', isi: 'Emak keluar dari pintu menyala, menatap bubungan', potong: 'gelap', gerak: [{ jenis: 'dorong', ke: [540, 700], z: 0.06 }] },
  { k: 25, set: 's35', cam: 'CU', isi: 'Wajah Emak pucat', tahan: 0.6, gerak: [{ jenis: 'genggam', kuat: 0.4 }] },
  { k: 26, b: 0.6, set: 's36', cam: 'LOW BULAN', isi: 'Gagak tunggal di depan bulan', gerak: [{ jenis: 'dorong', ke: [540, 1100], z: 0.05 }] },
  { k: 26, b: 1, set: 's37', cam: 'MS', isi: 'Emak bicara pada Yanto: Gagaknya tinggal hiji?', gerak: [{ jenis: 'geser', dx: -20 }] },
  { k: 27, b: 1, set: 's38', cam: 'CU', isi: 'Abu anglo dingin, bulu hitam tersisa', gerak: [{ jenis: 'dorong', ke: [540, 1000], z: 0.06 }] },
  { k: 27, b: 1, set: 's39', cam: 'MUNDUR', isi: 'Gagak tunggal di bubungan malam', gerak: [{ jenis: 'mundur', dari: [700, 700], z: 0.1 }] },
  { k: 28, set: 's40', cam: 'DORONG', isi: 'Siluet Apa berdiri di balik jendela menyala', tahan: 1, hening: 0.6, gerak: [{ jenis: 'dorong', ke: [540, 980], z: 0.16 }] },
  { k: 29, set: 's41', cam: 'WS PAGI', isi: 'Pagi: Apa duduk di bangku makan lahap', potong: 'fade', gerak: [{ jenis: 'geser', dx: 30 }] },
  { k: 30, set: 's42', cam: 'CU', isi: 'Tumpukan piring kosong bertambah', gerak: [{ jenis: 'dorong', ke: [540, 1300], z: 0.05 }] },
  { k: 31, set: 's43', cam: 'ECU', isi: 'Tangan meraih daging mentah dari daun pisang', gerak: [{ jenis: 'dorong', ke: [540, 1400], z: 0.08 }] },
  { k: 32, set: 's44', cam: 'WS DALAM', isi: 'Kasur Apa kosong dan rapi, malam', potong: 'gelap', gerak: [{ jenis: 'geser', dx: -24 }] },
  { k: 33, b: 1, set: 's45', cam: 'MS', isi: 'Apa jongkok di kursi dekat jendela, bayangan gagak di dinding', gerak: [{ jenis: 'dorong', ke: [700, 1000], z: 0.06 }] },
  { k: 33, b: 0.6, set: 's46', cam: 'ECU', isi: 'Jari kaki mencengkeram tepi kursi', gerak: [{ jenis: 'genggam', kuat: 0.4 }] },
  { k: 34, b: 1, set: 's47', cam: 'MS', isi: 'Senja: Apa di jendela menengadah, gagak di bubungan', potong: 'fade', gerak: [{ jenis: 'geser', dx: 20 }] },
  { k: 34, b: 1, set: 's48', cam: 'LOW', isi: 'Gagak menunduk ke arah jendela', gerak: [{ jenis: 'dorong', ke: [600, 900], z: 0.06 }] },
  { k: 35, set: 's49', cam: 'WS DIAM', isi: 'Dua siluet saling memandang, langit menggelap', tahan: 1.5, hening: 0.8, gerak: [{ jenis: 'mundur', dari: [700, 800], z: 0.08 }] },
  { k: 36, b: 1, set: 's50', cam: 'WS SUBUH', isi: 'Subuh: kasur kosong, gorden berkibar', potong: 'gelap', gerak: [{ jenis: 'dorong', ke: [600, 1100], z: 0.06 }] },
  { k: 36, b: 0.7, set: 's51', cam: 'CU', isi: 'Sehelai bulu hitam di kursi', gerak: [{ jenis: 'dorong', ke: [540, 1220], z: 0.08 }] },
  { k: 37, dur: 1.1, set: 's52', cam: 'CEPAT', isi: 'Dapur kosong, tungku dingin', potong: 'keras', gerak: [{ jenis: 'genggam', kuat: 0.8 }] },
  { k: 37, dur: 1.1, set: 's53', cam: 'CEPAT', isi: 'Kamar mandi kosong', potong: 'keras', gerak: [{ jenis: 'genggam', kuat: 0.8 }] },
  { k: 37, b: 1, set: 's54', cam: 'CEPAT', isi: 'Belakang rumah, anglo dingin, Yanto berlari', potong: 'keras', gerak: [{ jenis: 'genggam', kuat: 0.8 }] },
  { k: 38, b: 0.6, set: 's55', cam: 'MS', isi: 'Yanto terhenti dan menoleh', gerak: [{ jenis: 'genggam', kuat: 0.5 }] },
  { k: 38, b: 1, set: 's56', cam: 'WS', isi: 'Emak berlutut menangis di halaman', gerak: [{ jenis: 'dorong', ke: [540, 1100], z: 0.05 }] },
  { k: 39, set: 's57', cam: 'CU NAIK', isi: 'Yanto perlahan menengadah ke atap', tahan: 0.6, hening: 1, gerak: [{ jenis: 'geser', dy: -30 }] },
  { k: 40, b: 1, set: 's58', cam: 'KEJUT ESW', isi: 'Apa jongkok di bubungan di samping gagak', kejut: true, gerak: [{ jenis: 'dorong', ke: [600, 700], z: 0.06 }] },
  { k: 40, b: 1, set: 's59', cam: 'MS', isi: 'Apa dan gagak berdampingan', gerak: [{ jenis: 'dorong', ke: [540, 900], z: 0.06 }] },
  { k: 41, set: 's60', cam: 'CU', isi: 'Dua kepala menoleh bersamaan, mata Apa hitam', tahan: 0.6, gerak: [{ jenis: 'genggam', kuat: 0.3 }] },
  { k: 42, set: 's61', cam: 'MUNDUR', isi: 'ESW rumah subuh, dua sosok di bubungan, gelap', gerak: [{ jenis: 'mundur', dari: [620, 700], z: 0.14 }] },
];
SHOTS_SATE_GAGAK.forEach((sh) => { sh.gerak = (sh.gerak ?? []).map((g) => (g.jenis === 'dorong' || g.jenis === 'mundur') && g.pusat === undefined ? { ...g, pusat: 0 } : g); });

export const SATE_GAGAK: CeritaIrama = {
  id: 'SateGagak', judul: 'Sate Gagak', audio: 'vo/sategagak-campur.mp3', judulAtas: true, ekor: 2.2,
  kalimat: KALIMAT_SATE_GAGAK,
  label: { Emak: 'EMAK', Apa: 'APA' }, gaib: [],
  shots: SHOTS_SATE_GAGAK,
  sets: Object.fromEntries([S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29, S30, S31, S32, S33, S34, S35, S36, S37, S38, S39, S40, S41, S42, S43, S44, S45, S46, S47, S48, S49, S50, S51, S52, S53, S54, S55, S56, S57, S58, S59, S60, S61].map((c, i) => [`s${i + 1}`, c])),
};
