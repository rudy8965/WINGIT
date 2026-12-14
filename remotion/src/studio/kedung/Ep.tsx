import React from 'react';
import type { SP } from '../tipe';
import { W, H, mix, sm, cl, sn, R, uid } from '../visual/alat';
import { Pendar, Siluet, BayangDinding, BayangLantai, Kabur, Layar, Halo } from '../visual/cahaya';
import { GESTUR, Tangan, jalankanGestur, type Pose } from '../visual/gestur';
import type { CeritaIrama } from '../irama/irama';
import { KALIMAT_KEDUNG } from './kalimat';
import { HITAM, SU_SORE, SU_SUBUH, SU_MALAM, SU_LUAR, SU_GAIB, Langit, Burung, Batu, AirKedung, Riak, Tetes, Kabut, Rumput, Pakis, Bambu, PohonTua, TebingKali, TanahDepan, ApiObor, halus, gumpalan } from './alam';
import { Orang, PerempuanBasah, Jenazah, ProfilDekat, POSE_OBOR, POSE_JORAN, titikObor, SIKLUS } from './tokoh';
import { WajahBasah } from './wajah';
import { DindingPapan, Lantai, Meja, Bangku, GelasTeh, GelasPecah, LampuSemprong, PintuBelakang, Jendela, FotoLama, RakPiring, RumahLuar, Makam, GelangRambut } from './rumah';

// VIDEO: "Kedung: Mayat yang Selalu Kembali". Semua tokoh, tempat dan benda baru (folder kedung/).
// Satu sumber cahaya hangat per tempat: obor warga (kedung subuh), matahari sore (kedung sore), lampu semprong (rumah malam).
// Storyboard per kalimat: /mnt/project-files/kedung/storyboard-kedung.md (62 shot).

type Pt = [number, number];
const TEPI = '#ffd49a', TEPI_M = '#ffc27a', DINGIN = '#b8d0c8';

/** kamera dunia: titik (cx, cy) dunia tampil di tengah layar dengan zoom z */
const Pandang: React.FC<{ cx: number; cy: number; z: number; children: React.ReactNode }> = ({ cx, cy, z, children }) =>
  <g transform={`translate(${W / 2} ${H / 2}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>;
const ts_ = (o: SP['o']) => (o._ts ?? 0) as number;
const p_ = (o: SP['o']) => (o._p ?? 0) as number;
/** nada kenangan: sepia lembut + vinyet (dipakai di atas adegan kenangan) */
const Kenangan: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const id = uid('kn');
  return (<g>
    <defs><filter id={id} x="0" y="0" width={W} height={H} filterUnits="userSpaceOnUse"><feColorMatrix type="matrix" values="0.42 0.55 0.13 0 0.03  0.34 0.5 0.12 0 0.02  0.25 0.4 0.1 0 0  0 0 0 1 0" /></filter>
      <radialGradient id={id + 'v'} cx="0.5" cy="0.45" r="0.7"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#1a0e06" stopOpacity={0.85} /></radialGradient></defs>
    <g filter={`url(#${id})`}>{children}</g>
    <rect width={W} height={H} fill={`url(#${id}v)`} />
    <rect width={W} height={H} fill="#f0d8a8" opacity={0.06} />
  </g>);
};

// =====================================================================================
// DUNIA 1: KEDUNG SUBUH (warga menemukan mayat). Cahaya: obor warga, langit subuh pucat.
// =====================================================================================
const TepiJauh: React.FC<{ t: number; y: number; c?: string; seed?: number }> = ({ t, y, c = '#1c1210', seed = 0 }) => (
  <g fill={c}>
    <rect x={-400} y={y - 6} width={W + 800} height={60} />
    {Array.from({ length: 34 }, (_, i) => { const x = -300 + i * 50 + 24 * R(i, seed), r = 40 + 50 * R(i, seed + 1); return <ellipse key={i} cx={x} cy={y - r * 0.3} rx={r} ry={r * 0.7} />; })}
    <Bambu t={t} x={140} y={y + 4} s={0.5} c={c} seed={seed + 3} n={8} condong={0.8} />
    <Bambu t={t} x={420} y={y + 4} s={0.38} c={c} seed={seed + 6} n={6} condong={-0.6} />
  </g>);

const DuniaSubuh: React.FC<{ t: number; obor?: number; warga?: React.ReactNode; jenazah?: React.ReactNode; kabut?: number }> = ({ t, obor = 1, warga, jenazah, kabut = 0.55 }) => {
  const lx = 600, ly = 1180;
  return (<g>
    <Langit su={SU_SUBUH} lx={700} ly={820} r={1300} t={t} awan={0.25} seed={2} />
    <TepiJauh t={t} y={910} c="#2a2228" seed={4} />
    <PohonTua t={t} x={1080} y={915} s={0.5} sisi={-1} c="#221a20" seed={6} />
    <AirKedung t={t} y0={905} y1={1700} lx={lx} terang={0.8 * obor} pusar={[520, 1250]} warna={['#c8b0a8', '#5a4a50', '#141016']} />
    <Kabut t={t} y={930} op={kabut} c="#d8ccd0" />
    <Batu x={200} y={1200} w={230} h={80} c="#1c1418" seed={3} lx={lx} ly={ly} tepi="#ffcf9a" />
    <Batu x={600} y={1330} w={520} h={150} c="#1a1214" seed={5} lx={lx} ly={ly} tepi="#ffcf9a" />
    {jenazah}
    {warga}
    <Kabut t={t} y={1360} op={kabut * 0.6} c="#cfc4c8" seed={3} laju={1.4} />
    <TebingKali t={t} x={-20} y={1560} s={1} sisi={1} c="#0c080a" seed={5} tinggi={300} />
    <TanahDepan t={t} y={1800} c="#0a0608" seed={2} />
  </g>);
};
// posisi warga di dunia subuh
const WARGA: { x: number; y: number; s: number; dir: 1 | -1; obor: boolean; caping: boolean }[] = [
  { x: 470, y: 1300, s: 0.2, dir: 1, obor: true, caping: true },
  { x: 700, y: 1290, s: 0.2, dir: -1, obor: false, caping: false },
  { x: 780, y: 1305, s: 0.205, dir: -1, obor: true, caping: false },
];

/** 1. ESW kedung subuh berkabut, warga kecil berobor di batu menarik sesuatu dari air */
const S1: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), tarik = sm(cl(ts / 3.4));
  return (<Pandang cx={540} cy={1160} z={1.05}>
    <DuniaSubuh t={t} warga={<Siluet cx={620} cy={1200} lx={600} ly={1100} warna={TEPI} tebal={3}>
      {WARGA.map((w, i) => <Orang key={i} x={w.x} y={w.y} s={w.s} t={t} dir={w.dir} jenis="warga" caping={w.caping} bawa={w.obor ? 'obor' : null} pose={w.obor ? POSE_OBOR : GESTUR.raih} condong={w.obor ? 0 : 24 - 10 * tarik} angguk={18} seed={i * 3} pendar={0.45} />)}
    </Siluet>} jenazah={<g><Jenazah x={mix(620, 610, tarik)} y={mix(1340, 1318, tarik)} s={0.17} t={t} />
      <Riak x={620} y={1345} t={t} ulang={1.6} s={0.5} c="#e8d8d0" /></g>} />
  </Pandang>);
};
/** 2. WS dua warga mengangkat tubuh berbalut kain ke atas batu, air menetes */
const S2: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), u = sm(cl(ts / 2.6));
  const lx = 300, ly = 1000;
  return (<Pandang cx={560} cy={1250} z={2.1}>
    <DuniaSubuh t={t} kabut={0.4} warga={<g>
      <ApiObor x={330} y={1180} t={t} s={0.55} pendar={0.6} />
      <Siluet cx={560} cy={1250} lx={lx} ly={ly} warna={TEPI} tebal={2.5}>
        <Orang x={440} y={1318} s={0.2} t={t} dir={1} jenis="warga" caping pose={GESTUR.raih} condong={30 - 12 * u} angguk={20} seed={1} />
        <Orang x={720} y={1318} s={0.2} t={t} dir={-1} jenis="warga" pose={GESTUR.raih} condong={30 - 12 * u} angguk={20} seed={4} />
        <Jenazah x={580} y={mix(1330, 1268, u)} s={0.15} t={t} />
      </Siluet>
      <Tetes x={520} y={mix(1330, 1270, u)} t={t} h={60} n={4} sebar={140} s={0.6} />
    </g>} />
  </Pandang>);
};
/** 3. sudut rendah dari tubuh: warga melingkar menunduk, obor gemetar, satu warga mundur */
const S3: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), mundur = sm(cl((ts - 1.2) / 1.6));
  const [ox, oy] = titikObor(360, 1820, 1.05, 1);
  return (<g>
    <Langit su={SU_SUBUH} lx={ox} ly={oy + 60} r={1100} t={t} awan={0.4} seed={9} />
    <Kabut t={t} y={1100} op={0.5} c="#d8ccd0" />
    <Siluet cx={540} cy={1300} lx={ox} ly={oy} warna={TEPI} tebal={5}>
      <Orang x={360} y={1820} s={1.05} t={t} dir={1} jenis="warga" caping bawa="obor" pose={POSE_OBOR} angguk={34} condong={14} gemetar={1} seed={2} pendar={0.9} />
      <Orang x={mix(860, 980, mundur)} y={1880} s={1.12} t={t} dir={-1} jenis="warga" pose={mundur > 0.1 ? GESTUR.kaget : GESTUR.tunggu} angguk={30 - 40 * mundur} condong={18 - 30 * mundur} seed={5} />
      <Orang x={640} y={1700} s={0.8} t={t} dir={-1} jenis="warga" pose={GESTUR.tutupMulut} angguk={36} condong={20} seed={8} />
    </Siluet>
    {/* tepi kain jenazah di depan kamera, kabur */}
    <Kabur b={10}><path d={`M -100 1920 Q 300 1780 700 1840 Q 1000 1870 1200 1800 L 1200 2100 L -100 2100 Z`} fill={HITAM} /></Kabur>
  </g>);
};
/** 4. tangan warga membuka kain basah, wajah pucat perlahan tampak */
const S4: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), buka = sm(cl((ts - 0.15) / 1.1)), ky = mix(560, 1380, buka), tx = mix(620, 760, buka);
  return (<g>
    <Layar su={SU_SUBUH} lx={300} ly={500} r={1500} t={t} />
    <Pendar x={200} y={300} r={900} c="#ffb070" t={t} op={0.8} />
    {/* tikar di bawah kepala */}
    {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M -100 ${i * 70} L 1180 ${i * 70 + 30}`} stroke="#1a1210" strokeOpacity={0.3} strokeWidth={4} />)}
    <WajahBasah x={520} y={860} s={0.72} t={t} pejam={1} seed={11} lampu={-1} kedipan={false} pucat={0.85} />
    {/* kain basah ditarik ke bawah */}
    <path d={halus([[-200, ky + 60], [200, ky - 10], [560, ky + 30], [900, ky - 20], [1300, ky + 40], [1300, 2200], [-200, 2200]])} fill="#2e2a28" />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-60 + i * 220} ${ky + 60} q ${40 + 20 * i} 200 ${10} 700`} stroke="#000" strokeOpacity={0.35} strokeWidth={10} fill="none" />)}
    <path d={halus([[-200, ky + 60], [200, ky - 10], [560, ky + 30], [900, ky - 20], [1300, ky + 40]], false)} stroke="#e8e0d8" strokeOpacity={0.45} strokeWidth={5} fill="none" />
    <Tetes x={560} y={ky + 30} t={t} h={140} n={4} sebar={500} s={0.8} c="#e8e0d8" />
    {/* tangan dan lengan warga dari kanan memegang ujung kain */}
    <path d={`M ${tx + 30} ${ky - 40} L 1300 ${ky - 520} L 1300 ${ky - 330} L ${tx + 70} ${ky + 20} Z`} fill={HITAM} />
    <g transform={`translate(${tx} ${ky}) rotate(-35)`}><Tangan h="genggam" p={240} c={HITAM} t={t} seed={4} /></g>
  </g>);
};
/** 5. CU wajah perempuan pucat basah, mata terpejam */
const S5: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_SUBUH} lx={250} ly={600} r={1400} t={t} />
  <Pendar x={150} y={500} r={800} c="#ffb070" t={t} op={0.6} />
  <WajahBasah x={540} y={900} s={1.05} t={t} pejam={1} seed={11} lampu={-1} kedipan={false} pucat={0.85} />
  <Kabut t={t} y={1700} op={0.35} c="#d8ccd0" />
</g>);
/** 6. tiga mayat berjajar di tikar dilihat dari atas, wajahnya sama */
const S6: React.FC<SP> = ({ t, o }) => (<g>
  <rect width={W} height={H} fill="#3a2e2a" />
  <Layar su={SU_SUBUH} lx={540} ly={300} r={1500} t={t} tekstur={0.25} />
  {/* tikar pandan */}
  {Array.from({ length: 40 }, (_, i) => <path key={i} d={`M -100 ${i * 50} L 1180 ${i * 50 + 20}`} stroke="#1a1210" strokeOpacity={0.35} strokeWidth={4} />)}
  {[0, 1, 2].map((i) => <g key={i} transform={`translate(${200 + i * 340} 620) rotate(${-2 + 2 * i})`}>
    <WajahBasah x={0} y={0} s={0.38} t={t + i * 0.3} pejam={1} seed={11} lampu={-1} kedipan={false} pucat={0.85} />
    <path d={halus([[-200, 220], [200, 210], [230, 1500], [-230, 1500]])} fill="#2e2a28" />
    <path d={`M -200 220 Q 0 250 200 210`} stroke="#e8e0d8" strokeOpacity={0.35} strokeWidth={4} fill="none" />
    {[0, 1, 2].map((j) => <path key={j} d={`M ${-120 + j * 120} 300 q 20 500 0 1100`} stroke="#000" strokeOpacity={0.3} strokeWidth={8} fill="none" />)}
  </g>)}
  <Tetes x={540} y={1200} t={t} h={300} n={5} sebar={700} />
</g>);

// =====================================================================================
// DUNIA 2: JALAN TEPI KALI SORE (Jaka dan Udin berangkat). Cahaya: matahari rendah.
// =====================================================================================
const KECEPATAN = 420;
/** 7. ESW jalan setapak di tepi kali, matahari rendah, dua tokoh kecil berjalan; kamera ikut */
export const jalan7 = (ts: number) => 260 + KECEPATAN * 0.16 * ts;
const S7: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), x = jalan7(ts);
  return (<g>
    <Langit su={SU_SORE} lx={760} ly={900} r={1400} t={t} matahari={[760, 920, 44]} />
    <Burung t={t} x={200} y={560} n={6} />
    <TepiJauh t={t} y={980} c="#3a1c12" seed={8} />
    <AirKedung t={t} y0={975} y1={1350} lx={760} terang={1} pusar={[400, 1150]} arus={1.6} daun={3} />
    {/* pematang/jalan setapak: tanggul berumput */}
    <path d={halus([[-300, 1350], [300, 1330], [800, 1345], [1400, 1330], [1400, 2100], [-300, 2100]])} fill="#1a0c08" />
    <Rumput t={t} x0={-50} x1={1150} y={1345} h={60} n={70} c="#1a0c08" />
    <Siluet cx={x} cy={1260} lx={760} ly={900} warna={TEPI} tebal={2}>
      <Orang x={x} y={1342} s={0.16} t={t} jenis="jaka" jarak={KECEPATAN * 0.16 * ts} henti={0} bawa="joran" joran={{ sudut: -150, panjang: 1100 }} pose={{ ...GESTUR.diam, A: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.18, 0.05], ga: 180 } }} seed={1} />
      <Orang x={x - 90} y={1342} s={0.16} t={t} jenis="udin" jarak={KECEPATAN * 0.16 * ts + 40} henti={0} kepis seed={2} />
    </Siluet>
    <Bambu t={t} x={980} y={1360} s={0.9} c="#120806" seed={12} condong={-1} />
    <TanahDepan t={t} y={1800} c="#0c0604" seed={9} />
  </g>);
};
/** 8. MS profil Jaka berjalan, joran di bahu, latar bergeser (paralaks) */
const S8: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), s = 0.95, jalan = KECEPATAN * s * ts, x = 420, yd = 1640;
  return (<g>
    <Langit su={SU_SORE} lx={760} ly={1000} r={1300} t={t} matahari={[820 - jalan * 0.01, 1030, 60]} />
    <g transform={`translate(${-jalan * 0.08} 0)`}><TepiJauh t={t} y={1150} c="#3a1c12" seed={13} /><Bambu t={t} x={1100} y={1160} s={0.7} c="#2a1410" seed={4} /></g>
    <AirKedung t={t} y0={1145} y1={1500} lx={760} pusar={[300, 1300]} arus={1.4} daun={2} />
    <g transform={`translate(${-jalan * 0.5} 0)`}><path d={`M -400 1520 L 5000 1500 L 5000 2100 L -400 2100 Z`} fill="#1a0c08" /><Rumput t={t} x0={-400} x1={5000} y={1520} h={90} n={200} c="#1a0c08" /></g>
    <Siluet cx={x} cy={1200} lx={760} ly={1000} warna={TEPI} tebal={5}>
      <Orang x={x} y={yd} s={s} t={t} jenis="jaka" jarak={jalan} henti={0} bawa="joran" joran={{ sudut: -148, panjang: 1150 }} pose={{ ...GESTUR.diam, A: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.18, 0.05], ga: 180 } }} mata="#ffe0b0" seed={1} />
    </Siluet>
    <Kabur b={14}><g transform={`translate(${1400 - ((jalan * 1.4) % 2400)} 0)`}><Pakis t={t} x={0} y={1950} s={2.6} c="#080402" /></g></Kabur>
  </g>);
};
/** 9. dari belakang: Jaka dan Udin menuruni jalan menuju kedung, mengecil di antara bambu */
const S9: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), u = cl(ts / 4), s = mix(0.5, 0.3, u), x = mix(380, 650, u), y = mix(1560, 1330, u);
  return (<g>
    <Langit su={SU_SORE} lx={720} ly={940} r={1200} t={t} matahari={[720, 960, 40]} />
    <TepiJauh t={t} y={1010} c="#341a12" seed={21} />
    <AirKedung t={t} y0={1005} y1={1320} lx={720} pusar={[700, 1160]} />
    <path d={halus([[-300, 1300], [400, 1320], [900, 1290], [1400, 1330], [1400, 2100], [-300, 2100]])} fill="#160a06" />
    {/* jalan setapak turun */}
    <path d="M 200 2000 Q 420 1600 700 1320 L 760 1330 Q 520 1640 520 2000 Z" fill="#3a2010" opacity={0.6} />
    <Siluet cx={x} cy={y - 200} lx={720} ly={940} warna={TEPI} tebal={3}>
      <Orang x={x} y={y} s={s} t={t} jenis="jaka" dir={1} jarak={KECEPATAN * s * ts} henti={0} bawa="joran" joran={{ sudut: -150, panjang: 1100 }} pose={{ ...GESTUR.diam, A: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.18, 0.05], ga: 180 } }} seed={1} />
      <Orang x={x - 300 * s} y={y + 40 * s} s={s * 0.96} t={t} jenis="udin" dir={1} jarak={KECEPATAN * s * ts + 60} henti={0} kepis seed={2} />
    </Siluet>
    <Bambu t={t} x={-40} y={1980} s={1.5} c="#0a0503" seed={31} condong={1} />
    <Bambu t={t} x={1120} y={1960} s={1.3} c="#0a0503" seed={33} condong={-1} />
  </g>);
};

// =====================================================================================
// DUNIA 3: KEDUNG SORE (memancing). Cahaya: matahari rendah di belakang tepi seberang.
// =====================================================================================
type KS = {
  t: number; ts: number;
  jaka?: { pose?: Pose; joran?: { sudut: number; lentur?: number; tali?: Pt | null } | null; bawa?: 'joran' | 'gelang' | null; condong?: number; noleh?: number; angguk?: number; x?: number; gemetar?: number };
  udin?: { pose?: Pose; noleh?: number; duduk?: number; x?: number; dir?: 1 | -1; condong?: number; jarak?: number; henti?: number };
  perempuan?: number; pelampung?: { y?: number; tenggelam?: number; getar?: number } | null; riakSeberang?: number | null; jejak?: number; senja?: number;
};
const SUN: Pt = [780, 845];
const DuniaKedung: React.FC<KS> = ({ t, ts, jaka = {}, udin = {}, perempuan = 0, pelampung = { y: 0 }, riakSeberang = null, jejak = 0, senja = 0 }) => {
  const pl: Pt = [700, 1232 + (pelampung?.y ?? 0)], jx = jaka.x ?? 330;
  return (<g>
    <Langit su={SU_SORE} lx={SUN[0]} ly={SUN[1]} r={1450} t={t} matahari={[SUN[0], SUN[1] + 30 * senja, 38]} redup={senja * 0.4} />
    <Burung t={t} x={180} y={420} n={5} />
    <TepiJauh t={t} y={905} c="#2e1610" seed={1} />
    <PohonTua t={t} x={1090} y={915} s={0.52} sisi={-1} c="#1e0e08" seed={3} akar={4} />
    <AirKedung t={t} y0={900} y1={1700} lx={SUN[0]} pusar={[560, 1180]} daun={7} />
    <Kabut t={t} y={915} op={0.22} c="#f0b080" />
    <Batu x={180} y={1170} w={200} h={64} c="#1e100a" seed={4} lx={SUN[0]} ly={SUN[1]} tepi={TEPI} />
    {/* batu seberang tempat perempuan berdiri: basah berkilat, jejak air */}
    <Batu x={790} y={962} w={250} h={70} c="#1c0e0a" seed={7} lx={SUN[0]} ly={SUN[1]} tepi={TEPI} basah={1} />
    {jejak > 0 && <g opacity={jejak}><ellipse cx={790} cy={905} rx={70} ry={10} fill="#4a2a1c" /><Tetes x={830} y={905} t={t} h={60} n={3} sebar={40} s={0.5} c="#f0d8c0" /></g>}
    {riakSeberang !== null && <Riak x={800} y={975} t={ts} t0={riakSeberang} n={3} s={0.5} />}
    {perempuan > 0 && <g opacity={perempuan}><Siluet cx={790} cy={830} lx={SUN[0]} ly={SUN[1]} warna={TEPI} tebal={2}><PerempuanBasah x={790} y={928} s={0.17} t={t} seed={5} /></Siluet>
      {/* bayangan perempuan di air */}
      <g opacity={0.35} transform="translate(0 1858) scale(1 -1)"><PerempuanBasah x={790} y={928} s={0.17} t={t} seed={5} tetes={false} /></g></g>}
    {pelampung && <g transform={`translate(${pl[0]} ${pl[1] + 3 * sn(t * 2.2) + (pelampung.getar ?? 0) * 5 * sn(t * 40)})`} opacity={1 - (pelampung.tenggelam ?? 0)}>
      <path d="M -6 -22 L 6 -22 L 9 0 L -9 0 Z" fill="#c8301a" /><path d="M -9 0 L 9 0 L 5 14 L -5 14 Z" fill="#f0e8d8" />
      <path d="M 0 -22 L 0 -40" stroke="#1a0a04" strokeWidth={3} /></g>}
    {pelampung && <Riak x={pl[0]} y={pl[1] + 12} t={t} ulang={2.4} n={2} s={0.25} />}
    {/* tepi dekat: tanah berumput tempat Jaka berdiri, batu tempat Udin duduk */}
    <path d={halus([[-300, 1540], [120, 1528], [470, 1562], [520, 1640], [480, 1760], [1400, 1760], [1400, 2200], [-300, 2200]])} fill="#120806" />
    <Rumput t={t} x0={-60} x1={480} y={1548} h={70} n={36} c="#120806" seed={5} />
    <Batu x={650} y={1590} w={330} h={130} c="#140a06" seed={9} lx={SUN[0]} ly={SUN[1]} tepi={TEPI} />
    <Siluet cx={500} cy={1350} lx={SUN[0]} ly={SUN[1]} warna={TEPI} tebal={3.5}>
      <Orang x={jx} y={1556} s={0.4} t={t} jenis="jaka" bawa={jaka.bawa === undefined ? 'joran' : jaka.bawa} joran={jaka.joran === undefined ? { sudut: 140, lentur: 0.1, tali: [pl[0], pl[1] - 30] } : jaka.joran ?? undefined} pose={jaka.pose ?? POSE_JORAN} condong={jaka.condong ?? 0} noleh={jaka.noleh ?? 0} angguk={jaka.angguk ?? 0} gemetar={jaka.gemetar ?? 0} mata="#ffe0b0" seed={1} />
      <Orang x={udin.x ?? 640} y={1582} s={0.4} t={t} jenis="udin" dir={udin.dir ?? 1} duduk={udin.duduk ?? 1} kursi={22} kepis pose={udin.pose ?? GESTUR.tunggu} noleh={udin.noleh ?? 0} condong={udin.condong ?? 0} jarak={udin.jarak ?? 0} henti={udin.henti ?? 1} mata="#ffe0b0" seed={2} />
    </Siluet>
    {/* joran Udin tertancap di tepi */}
    <path d="M 880 1700 Q 960 1300 1060 1150" stroke="#120806" strokeWidth={6} fill="none" />
    <path d="M 1060 1150 Q 1000 1300 960 1420" stroke="#120806" strokeWidth={1.5} fill="none" opacity={0.7} />
    <TanahDepan t={t} y={1800} c="#080402" seed={7} />
    <Pakis t={t} x={40} y={1840} s={1.2} c="#080402" seed={3} />
    <Pakis t={t} x={1040} y={1860} s={1.4} c="#080402" seed={6} />
  </g>);
};

/** 10. WS: Jaka melempar kail, Udin duduk di batu; kamera geser pelan */
const S10: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), lempar = sm(cl((ts - 0.3) / 0.9)), sudut = mix(200, 140, lempar);
  const pose = jalankanGestur([[0, { ...POSE_JORAN, A: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.1, -0.35], ga: 200 } }], [0.5, POSE_JORAN]], ts, { seed: 1 });
  return (<Pandang cx={500} cy={1330} z={1.12}><DuniaKedung t={t} ts={ts} jaka={{ pose, joran: { sudut, lentur: 0.25 * (1 - lempar), tali: lempar > 0.7 ? [700, 1202] : null } }} pelampung={lempar > 0.75 ? { y: 0 } : null} /></Pandang>);
};
/** 11. MCU Jaka mengangkat kepala, menatap ke seberang */
const S11: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), u = sm(cl((ts - 0.3) / 1));
  return (<g>
    <Langit su={SU_SORE} lx={900} ly={700} r={1400} t={t} matahari={[980, 720, 70]} />
    <Kabur b={8}><TepiJauh t={t} y={1100} c="#3a1c12" seed={2} /><AirKedung t={t} y0={1095} y1={1920} lx={980} pusar={[600, 1400]} /></Kabur>
    <ProfilDekat x={470} y={900} s={0.82} t={t} jenis="jaka" tunduk={mix(14, -2, u)} lirik={0.9} belalak={0.3 * u} />
  </g>);
};
/** 12. POV: perempuan berdiri di batu seberang (dari sela rumput dekat) */
const S12: React.FC<SP> = ({ t, o }) => (<g>
  <Pandang cx={790} cy={920} z={2.7}><DuniaKedung t={t} ts={ts_(o)} perempuan={1} /></Pandang>
  <Kabur b={12} op={0.95}><Rumput t={t} x0={-100} x1={420} y={1980} h={700} n={26} c="#060302" seed={8} /><Rumput t={t} x0={760} x1={1200} y={1980} h={600} n={20} c="#060302" seed={9} /></Kabur>
</g>);
/** 13. MS perempuan: rambut menutup wajah, ujung rambut dan kebaya menetes */
const S13: React.FC<SP> = ({ t, o }) => (<g>
  <Langit su={SU_SORE} lx={700} ly={900} r={1200} t={t} matahari={[640, 980, 60]} />
  <Kabur b={6}><TepiJauh t={t} y={1240} c="#2e1610" seed={11} /></Kabur>
  <AirKedung t={t} y0={1235} y1={1920} lx={640} pusar={[500, 1600]} />
  <Batu x={560} y={1640} w={760} h={190} c="#1c0e0a" seed={7} lx={640} ly={900} tepi={TEPI} basah={1} />
  <Halo x={560} y={1050} rx={300} ry={520} c="#ffb070" op={0.35} />
  <Siluet cx={560} cy={1100} lx={640} ly={900} warna={TEPI} tebal={6}><PerempuanBasah x={560} y={1500} s={1.0} t={t} seed={5} miring={8} /></Siluet>
  <Riak x={560} y={1660} t={t} ulang={1.3} n={2} s={0.6} />
</g>);
/** 14. sisipan: ujung jarik basah meneteskan air ke batu */
const S14: React.FC<SP> = ({ t, o }) => (<g>
  <Langit su={SU_SORE} lx={300} ly={600} r={1300} t={t} />
  <AirKedung t={t} y0={600} y1={1920} lx={300} pusar={[700, 1500]} daun={4} />
  <Batu x={540} y={2100} w={1500} h={700} c="#1c0e0a" seed={13} lx={300} ly={600} tepi={TEPI} basah={1} />
  <Siluet cx={540} cy={1000} lx={300} ly={600} warna={TEPI} tebal={6}><PerempuanBasah x={540} y={1450} s={1.7} t={t} seed={5} miring={0} /></Siluet>
  <Tetes x={540} y={1455} t={t} h={150} n={6} sebar={220} s={1.6} c="#f0d8c0" />
  {[0, 1, 2, 3, 4].map((i) => <Riak key={i} x={380 + i * 80} y={1560 + 20 * R(i, 2)} t={t + i * 0.37} ulang={1.1 + 0.2 * i} n={1} s={0.4} />)}
</g>);
/** 15. dua tokoh: Jaka menunjuk ke seberang, joran di tangan kiri */
const S15: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), pose = jalankanGestur([[0, POSE_JORAN], [0.35, GESTUR.tunjukJauh]], ts, { bicara: [[0.4, 1.9]], seed: 1 });
  return (<Pandang cx={480} cy={1380} z={1.75}><DuniaKedung t={t} ts={ts} jaka={{ pose, joran: null, bawa: null, condong: 6 }} perempuan={1} /></Pandang>);
};
/** 16. MS Udin di batu menoleh ke arah Jaka */
const S16: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), n = sm(cl((ts - 0.2) / 0.6));
  return (<Pandang cx={600} cy={1360} z={3.1}><DuniaKedung t={t} ts={ts} udin={{ noleh: n, pose: GESTUR.tunggu }} perempuan={1} /></Pandang>);
};
/** 17. Udin bertanya, telapak terbuka ("Perempuan mana?") */
const S17: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), pose = jalankanGestur([[0, GESTUR.tunggu], [0.2, GESTUR.tanya]], ts, { bicara: [[0.2, 1.5]], seed: 2 });
  return (<Pandang cx={560} cy={1400} z={2.2}><DuniaKedung t={t} ts={ts} jaka={{ pose: GESTUR.tunjukJauh, joran: null, bawa: null }} udin={{ noleh: 1, pose }} perempuan={1} /></Pandang>);
};
/** 18. seberang dilihat lagi: kosong ("Di situ kosong!") */
const S18: React.FC<SP> = ({ t, o }) => (<Pandang cx={720} cy={1000} z={1.9}><DuniaKedung t={t} ts={ts_(o)} jaka={{ pose: GESTUR.tunjukJauh, joran: null, bawa: null }} udin={{ noleh: 1, pose: GESTUR.tanya }} perempuan={0} /></Pandang>);
/** 19. dari belakang bahu Jaka: ia kembali menatap seberang */
const S19: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o);
  return (<g>
    <Pandang cx={720} cy={1000} z={2.1}><DuniaKedung t={t} ts={ts} perempuan={0} pelampung={{ y: 0 }} /></Pandang>
    {/* bahu dan kepala Jaka dari belakang, besar di kiri bawah */}
    <Siluet cx={260} cy={1600} lx={780} ly={845} warna={TEPI} tebal={8}><g transform={`translate(240 ${1560 + 6 * sn(t * 1.6)})`}>
      <path d={halus([[-500, 600], [-420, 200], [-200, 120], [100, 110], [330, 200], [420, 600]])} fill={HITAM} />
      <path d="M -90 140 L -80 -20 L 100 -20 L 110 140 Z" fill={HITAM} />
      <ellipse cx={0} cy={-150} rx={170} ry={200} fill={HITAM} />
      {Array.from({ length: 24 }, (_, i) => { const x0 = -170 + i * 14, sw = 10 * sn(t * 1.2 + i); return <path key={i} d={`M ${x0} -250 Q ${x0 * 1.2} -60 ${x0 * 1.1 + sw} ${40 + 30 * R(i, 3)}`} stroke={HITAM} strokeWidth={12} fill="none" strokeLinecap="round" />; })}
    </g></Siluet>
  </g>);
};
/** 20. batu seberang kosong: bekas basah dan riak melebar */
const S20: React.FC<SP> = ({ t, o }) => (<Pandang cx={790} cy={950} z={3.4}><DuniaKedung t={t} ts={ts_(o)} perempuan={0} jejak={1} riakSeberang={0.2} pelampung={null} /></Pandang>);
/** 21. CU pelampung bergetar lalu ditarik tenggelam */
const S21: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), getar = cl((ts - 0.2) / 0.4), tg = sm(cl((ts - 1.3) / 0.5));
  return (<g>
    <Langit su={SU_SORE} lx={700} ly={300} r={1300} t={t} />
    <AirKedung t={t} y0={300} y1={1920} lx={700} pusar={[540, 1100]} daun={9} />
    <g transform={`translate(540 ${1100 + 120 * tg + 10 * getar * sn(t * 45)}) rotate(${12 * getar * sn(t * 31)}) scale(3.2)`} opacity={1 - tg * 0.85}>
      <path d="M -6 -22 L 6 -22 L 9 0 L -9 0 Z" fill="#c8301a" /><path d="M -9 0 L 9 0 L 5 14 L -5 14 Z" fill="#f0e8d8" />
      <path d="M 0 -22 L 0 -46" stroke="#1a0a04" strokeWidth={2} /><path d="M 0 -46 L 60 -400" stroke="#e8d8c0" strokeOpacity={0.5} strokeWidth={0.8} />
    </g>
    <Riak x={540} y={1145} t={ts} t0={0.25} n={4} s={1.2} />
    {tg > 0.2 && <Riak x={540} y={1150} t={ts} t0={1.4} n={3} s={1.6} />}
  </g>);
};
/** 22. sudut rendah: Jaka menarik joran yang melengkung kuat */
const S22: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), u = sm(cl(ts / 0.6));
  return (<g>
    <Langit su={SU_SORE} lx={760} ly={1350} r={1500} t={t} matahari={[760, 1380, 70]} />
    <Burung t={t} x={100} y={500} n={4} s={1.4} />
    <Siluet cx={380} cy={1100} lx={760} ly={1350} warna={TEPI} tebal={7}>
      <Orang x={340} y={1980} s={1.2} t={t} jenis="jaka" bawa="joran" joran={{ sudut: mix(140, 168, u), lentur: 0.8, tali: [1120, 1900], panjang: 900 }} pose={POSE_JORAN} condong={-12 * u} gemetar={0.8} mata="#ffe0b0" seed={1} />
    </Siluet>
    <Kabur b={10}><Rumput t={t} x0={-100} x1={1200} y={2000} h={260} n={40} c="#080402" seed={3} /></Kabur>
  </g>);
};
/** 23. tali keluar dari air, sesuatu gelap naik pelan */
const S23: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), naik = sm(cl(ts / 2.6));
  return (<g>
    <Langit su={SU_SORE} lx={540} ly={200} r={1300} t={t} />
    <AirKedung t={t} y0={760} y1={1920} lx={540} pusar={[540, 1300]} warna={['#c88a5c', '#4a2c1e', '#0c0806']} daun={3} />
    <path d={`M 540 -100 L 540 ${mix(1500, 1180, naik)}`} stroke="#e8d8c0" strokeOpacity={0.7} strokeWidth={3} />
    {/* bayangan gelap di bawah permukaan: gumpalan rambut naik */}
    <g opacity={0.5 + 0.4 * naik} transform={`translate(540 ${mix(1600, 1250, naik)})`}>
      {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M ${-10 + i} 0 C ${-120 + 12 * i + 30 * sn(t * 0.8 + i)} 200 ${100 - 10 * i} 400 ${-60 + 8 * i + 40 * sn(t * 0.6 + i)} 700`} stroke="#060302" strokeWidth={4 + 3 * R(i, 1)} fill="none" opacity={0.7} />)}
    </g>
    <Riak x={540} y={1180} t={t} ulang={0.9} n={2} s={0.6} />
  </g>);
};
/** 24. KEJUT: kail terangkat dengan rambut panjang basah yang melilit sebuah gelang */
const S24: React.FC<SP> = ({ t, o }) => (<g>
  <Langit su={SU_SORE} lx={760} ly={900} r={1400} t={t} matahari={[800, 920, 120]} />
  <Halo x={540} y={900} rx={500} c="#ffc080" op={0.4} />
  <GelangRambut x={540} y={820} s={1.25} t={t} ayun={1} />
</g>);
/** 25. ECU gelang perak berukir, air menetes */
const S25: React.FC<SP> = ({ t, o }) => (<g>
  <Langit su={SU_SORE} lx={300} ly={600} r={1300} t={t} />
  <Pendar x={300} y={600} r={900} c="#ffc080" t={t} op={0.5} />
  <GelangRambut x={560} y={960} s={2.3} t={t} />
</g>);
/** 26. CU profil Jaka: mata melebar mengenali gelang */
const S26: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), u = sm(cl((ts - 0.2) / 0.8));
  return (<g>
    <Langit su={SU_SORE} lx={950} ly={800} r={1300} t={t} matahari={[1000, 820, 80]} />
    <Kabur b={10}><AirKedung t={t} y0={1150} y1={1920} lx={1000} pusar={[600, 1500]} /></Kabur>
    <ProfilDekat x={400} y={960} s={0.9} t={t} jenis="jaka" belalak={u} lirik={0.9} keringat={u} mulut={0.15 * u} />
  </g>);
};
/** 27. MS Jaka mengangkat gelang ("Itu... gelang ibuku!"), Udin bangkit dan mundur */
const S27: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), pose = jalankanGestur([[0, { ...GESTUR.diam, A: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.5, -0.15], ga: 180 } }]], ts, { bicara: [[0.2, 1.9]], gemetar: 0.6, seed: 1 });
  const bangkit = sm(cl((ts - 0.6) / 0.7)), mundur = cl((ts - 1.1) / 1.2);
  return (<Pandang cx={470} cy={1360} z={1.65}><DuniaKedung t={t} ts={ts} jaka={{ pose, joran: null, bawa: 'gelang', gemetar: 0.6 }} udin={{ duduk: 1 - bangkit, dir: mundur > 0 ? 1 : 1, x: 640 + 90 * mundur, noleh: 1, pose: bangkit > 0.5 ? GESTUR.kaget : GESTUR.tunggu, condong: -10 * bangkit, jarak: 60 * mundur, henti: mundur > 0 && mundur < 1 ? 0.3 : 1 }} pelampung={null} /></Pandang>);
};
/** 28. kenangan: makam ibu dengan kamboja, Jaka kecil berdiri di samping ayahnya */
const S28: React.FC<SP> = ({ t, o }) => (<Kenangan>
  <Langit su={SU_SORE} lx={760} ly={700} r={1500} t={t} matahari={[800, 720, 60]} awan={0.5} />
  <path d={halus([[-300, 1300], [400, 1260], [1400, 1300], [1400, 2100], [-300, 2100]])} fill="#2a1a10" />
  <Makam x={420} y={1450} s={0.9} t={t} c="#140a06" />
  <Siluet cx={700} cy={1200} lx={760} ly={700} warna={TEPI} tebal={4}>
    <Orang x={760} y={1500} s={0.55} t={t} jenis="ayah" dir={-1} pose={GESTUR.tunggu} angguk={22} seed={7} />
    <Orang x={900} y={1500} s={0.55} t={t} jenis="anak" dir={-1} pose={GESTUR.diam} angguk={10} seed={8} />
  </Siluet>
  <TanahDepan t={t} y={1820} c="#120804" seed={4} />
</Kenangan>);

// =====================================================================================
// DUNIA 4: RUMAH PAPAN MALAM. Cahaya: lampu semprong di tengah meja.
// =====================================================================================
const LAMPU: Pt = [540, 1272];
const LX = LAMPU[0], LY = LAMPU[1] - 170;
/** 29. ESW rumah papan di malam hari, jendela menyala, dorong pelan */
const S29: React.FC<SP> = ({ t, o }) => (<g>
  <Langit su={SU_LUAR} lx={560} ly={1150} r={1200} t={t} awan={0.5} seed={5} />
  <circle cx={860} cy={380} r={36} fill="#d8dce0" opacity={0.45} />
  <TepiJauh t={t} y={1240} c="#120808" seed={17} />
  <RumahLuar x={560} y={1450} s={0.62} t={t} />
  <path d={halus([[-300, 1440], [400, 1460], [1400, 1440], [1400, 2100], [-300, 2100]])} fill="#0c0606" />
  <Rumput t={t} x0={-50} x1={1150} y={1450} h={50} n={70} c="#0c0606" />
  <Bambu t={t} x={1010} y={1500} s={1} c="#080404" seed={41} condong={-1} />
  <TanahDepan t={t} y={1820} c="#060303" seed={12} />
</g>);
type RS = { t: number; ts: number; jaka?: Partial<{ pose: Pose; noleh: number; condong: number; angguk: number; bawa: 'gelang' | null }>; ayah?: Partial<{ pose: Pose; duduk: number; condong: number; angguk: number; gemetar: number; x: number; bawa: 'gelas' | null; noleh: number }>; mejaGetar?: number; redup?: number; gelas?: boolean; gelang?: boolean; pintu?: Partial<{ getar: number; buka: number; palang: number; rembes: number; celah: number }> };
const DuniaRumah: React.FC<RS> = ({ t, ts, jaka = {}, ayah = {}, mejaGetar = 0, redup = 0, gelas = true, gelang = true, pintu = {} }) => {
  const k = redup;
  return (<g>
    <Layar su={SU_MALAM} lx={LX} ly={LY} r={1250 * (1 - 0.25 * k)} t={t} />
    <DindingPapan y0={-200} y1={1500} lx={LX} ly={LY} op={0.85} />
    <Jendela x={880} y={880} t={t} />
    <FotoLama x={760} y={560} w={190} t={t} />
    {/* pintu belakang di dinding kiri belakang (menuju dapur) */}
    <PintuBelakang x={150} y={1480} w={220} h={560} t={t} terang={0.5} getar={pintu.getar ?? 0} buka={pintu.buka ?? 0} palang={pintu.palang ?? 0} rembes={pintu.rembes ?? 0} celah={pintu.celah ?? 0.5} />
    <RakPiring x={1000} y={1450} s={0.6} />
    <Lantai y={1480} lx={LX} />
    <BayangDinding lx={LX} ly={LY} m={1.7} op={0.35}>
      <Orang x={330} y={1640} s={0.5} t={t} jenis="jaka" duduk={1} kursi={70} pose={jaka.pose ?? GESTUR.tunggu} noleh={jaka.noleh ?? 0} condong={jaka.condong ?? 0} seed={1} />
      <Orang x={ayah.x ?? 760} y={1640} s={0.5} t={t} jenis="ayah" dir={-1} duduk={ayah.duduk ?? 1} kursi={70} pose={ayah.pose ?? GESTUR.tunggu} condong={ayah.condong ?? 0} seed={7} />
    </BayangDinding>
    <Siluet cx={540} cy={1300} lx={LX} ly={LY} warna={TEPI_M} tebal={4}>
      <Bangku x={250} y={1510} w={260} s={0.5} />
      <Bangku x={840} y={1510} w={260} s={0.5} />
      <Orang x={330} y={1640} s={0.5} t={t} jenis="jaka" duduk={1} kursi={70} pose={jaka.pose ?? GESTUR.tunggu} noleh={jaka.noleh ?? 0} condong={jaka.condong ?? 0} angguk={jaka.angguk ?? 0} bawa={jaka.bawa ?? null} mata="#ffe0b0" seed={1} />
      <Orang x={ayah.x ?? 760} y={1640} s={0.5} t={t} jenis="ayah" dir={-1} duduk={ayah.duduk ?? 1} kursi={70} pose={ayah.pose ?? GESTUR.tunggu} condong={ayah.condong ?? 0} angguk={ayah.angguk ?? 0} gemetar={ayah.gemetar ?? 0} noleh={ayah.noleh ?? 0} bawa={ayah.bawa ?? null} mata="#ffe0b0" seed={7} />
      <Meja x={540} y={1300 + mejaGetar * 4 * sn(t * 60)} w={560} s={0.62} />
    </Siluet>
    {gelas && <GelasTeh x={650} y={1300} s={0.6} t={t} lx={LX} />}
    {gelang && <g transform="translate(440 1296)"><ellipse cx={0} cy={0} rx={34} ry={9} fill="none" stroke="#d8d0c0" strokeWidth={6} /><path d="M -20 4 q 60 10 120 -2" stroke="#0a0504" strokeWidth={2.5} fill="none" /></g>}
    <LampuSemprong x={LAMPU[0]} y={LAMPU[1] + mejaGetar * 4 * sn(t * 60)} s={0.62} t={t} redup={redup} />
  </g>);
};
/** 30. WS dalam rumah: Jaka bercerita, ayah mendengar; gelang di meja */
const S30: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), pose = jalankanGestur([[0, GESTUR.jelaskan]], ts, { bicara: [[0.2, 3.4]], seed: 1 });
  return (<Pandang cx={540} cy={1150} z={1.05}><DuniaRumah t={t} ts={ts} jaka={{ pose }} /></Pandang>);
};
/** 31. MS ayah menggebrak meja */
const S31: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), gebrak = 0.9, sebelum = ts < gebrak;
  const pose: Pose = sebelum ? jalankanGestur([[0, GESTUR.tunggu], [0.4, { ...GESTUR.tunggu, A: { b: 120, s: 30, g: 0, h: 'kepal' } }]], ts, { seed: 7 }) : { ...GESTUR.pinggang, A: { b: 50, s: 10, g: 0, h: 'kepal' } };
  const g = ts > gebrak ? cl(1 - (ts - gebrak) / 0.6) : 0;
  return (<Pandang cx={720} cy={1260} z={2.5}><DuniaRumah t={t} ts={ts} ayah={{ pose, condong: sebelum ? 0 : 14, angguk: -6 }} mejaGetar={g} /></Pandang>);
};
/** 32. sudut rendah: ayah berdiri membentak, bayangan raksasa di dinding */
const S32: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), pose = jalankanGestur([[0, GESTUR.ancam]], ts, { bicara: [[0.1, 1.9]], seed: 7 });
  const lx = 300, ly = 1500;
  return (<g>
    <Layar su={SU_MALAM} lx={lx} ly={ly} r={1400} t={t} />
    <DindingPapan lx={lx} ly={ly} op={0.8} />
    <BayangDinding lx={lx} ly={ly + 300} m={1.9} op={0.5} blur={10}><Orang x={600} y={2050} s={1.25} t={t} jenis="ayah" dir={-1} pose={pose} angguk={-10} seed={7} /></BayangDinding>
    <Pendar x={lx} y={ly + 200} r={900} t={t} />
    <Siluet cx={600} cy={1300} lx={lx} ly={ly} warna={TEPI_M} tebal={7}><Orang x={600} y={2050} s={1.25} t={t} jenis="ayah" dir={-1} pose={pose} angguk={-10} seed={7} /></Siluet>
  </g>);
};
/** 33. dari belakang bahu ayah: Jaka bertanya */
const S33: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), pose = jalankanGestur([[0, GESTUR.tanya]], ts, { bicara: [[0.1, 1.1], [1.4, 3.1]], seed: 1 });
  return (<g>
    <Pandang cx={360} cy={1180} z={2.2}><DuniaRumah t={t} ts={ts} jaka={{ pose, condong: 8 }} ayah={{ duduk: 1 }} /></Pandang>
    <Kabur b={12}><ProfilDekat x={1020 + 4 * sn(t)} y={1250} s={1.15} t={t} jenis="ayah" dir={-1} tunduk={4} terang={0.3} /></Kabur>
  </g>);
};
/** 34. CU ayah tertunduk, lama diam */
const S34: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_MALAM} lx={250} ly={1000} r={1400} t={t} />
  <Kabur b={10}><DindingPapan lx={250} ly={1000} op={0.6} /></Kabur>
  <ProfilDekat x={560} y={880} s={0.95} t={t} jenis="ayah" dir={-1} tunduk={-18} lirik={1} terang={0.9} />
</g>);
/** 35. DIAM: gelang dan lampu semprong di meja; api bergetar */
const S35: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_MALAM} lx={600} ly={700} r={1300} t={t} />
  <Kabur b={10}><DindingPapan lx={600} ly={700} op={0.7} /></Kabur>
  <rect x={-100} y={1250} width={W + 200} height={800} fill="#1a0a04" />
  <path d="M -100 1250 L 1200 1250" stroke={TEPI_M} strokeOpacity={0.5} strokeWidth={5} />
  {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M -100 ${1290 + i * i * 10} L 1200 ${1290 + i * i * 10}`} stroke="#000" strokeOpacity={0.3} strokeWidth={3} />)}
  <LampuSemprong x={660} y={1300} s={2.1} t={t} />
  <g transform="translate(330 1380) scale(1.2)"><ellipse cx={0} cy={0} rx={110} ry={28} fill="none" stroke="#e0d8c8" strokeWidth={14} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${-60 + i * 8} 10 q ${80} 40 ${200 + 20 * R(i, 3)} ${20 + 10 * R(i, 4)}`} stroke="#0a0504" strokeWidth={2.4} fill="none" />)}
    <ellipse cx={-30} cy={-14} rx={60} ry={8} fill="#fff8e8" opacity={0.5} /></g>
  <ellipse cx={330} cy={1420} rx={170} ry={20} fill="#000" opacity={0.4} />
</g>);
/** 36. MS ayah: tangan memegang kepala ("Karena ibumu tidak pernah meninggal tenggelam") */
const S36: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), pose = jalankanGestur([[0, GESTUR.tunggu], [0.5, GESTUR.pegangKepala]], ts, { bicara: [[0.2, 2.9]], seed: 7 });
  return (<Pandang cx={740} cy={1250} z={2.6}><DuniaRumah t={t} ts={ts} ayah={{ pose, condong: 8 }} /></Pandang>);
};
/** 37. CU Jaka membeku, tak berkedip */
const S37: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o);
  return (<Pandang cx={350} cy={1400} z={2.0}><DuniaRumah t={t} ts={ts} jaka={{ pose: GESTUR.diam, condong: -6, angguk: -4 }} ayah={{ angguk: 24, pose: GESTUR.tunggu }} /></Pandang>);
};
/** 38. dua tokoh: Jaka condong ke depan bertanya ("Lalu... siapa yang Bapak kuburkan?") */
const S38: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), pose = jalankanGestur([[0, GESTUR.tunggu], [0.3, GESTUR.tanya]], ts, { bicara: [[0.2, 2.6]], seed: 1 });
  return (<Pandang cx={540} cy={1220} z={1.5}><DuniaRumah t={t} ts={ts} jaka={{ pose, condong: 14 }} ayah={{ angguk: 20, pose: GESTUR.tunggu }} /></Pandang>);
};
/** 39. sisipan kenangan: nisan kayu di bawah kamboja, kabut */
const S39: React.FC<SP> = ({ t, o }) => (<Kenangan>
  <Langit su={SU_SUBUH} lx={760} ly={600} r={1500} t={t} awan={0.4} />
  <Kabut t={t} y={1200} op={0.5} c="#e0d0c0" />
  <path d={halus([[-300, 1440], [600, 1400], [1400, 1440], [1400, 2100], [-300, 2100]])} fill="#5a4a3a" />
  <Kabut t={t} y={1420} op={0.35} c="#e0d0c0" seed={4} />
  <Makam x={280} y={1480} s={1.3} t={t} c="#0c0604" />
</Kenangan>);
/** 40. MS ayah menyeka mata, bahu bergetar */
const S40: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), pose = jalankanGestur([[0, GESTUR.dada], [0.4, GESTUR.seka]], ts, { gemetar: 1, seed: 7 });
  return (<Pandang cx={760} cy={1240} z={2.9}><DuniaRumah t={t} ts={ts} ayah={{ pose, condong: 16, angguk: 18, gemetar: 1 }} /></Pandang>);
};
/** 41. CU ayah berbicara sambil menangis */
const S41: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), mulut = cl(Math.max(0, sn(t * 20)) * (ts < 3.9 ? 1 : 0));
  return (<g>
    <Layar su={SU_MALAM} lx={200} ly={1000} r={1400} t={t} />
    <Kabur b={10}><DindingPapan lx={200} ly={1000} op={0.6} /><FotoLama x={250} y={600} w={300} t={t} /></Kabur>
    <ProfilDekat x={660} y={980} s={0.86} t={t} jenis="ayah" dir={-1} tangis={1} lirik={0.7} mulut={0.4 * mulut} tunduk={-6} />
  </g>);
};
/** 42. foto lama perempuan berkebaya di dinding, dorong pelan */
const S42: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_MALAM} lx={200} ly={1400} r={1500} t={t} />
  <DindingPapan lx={200} ly={1400} lebar={200} op={0.9} />
  <FotoLama x={560} y={900} w={560} t={t} miring={-2} />
  <Pendar x={150} y={1600} r={900} t={t} op={0.6} />
</g>);
/** 43. WS: lorong ke pintu belakang, keduanya menoleh ke arah ketukan */
const S43: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), n = sm(cl((ts - 0.6) / 0.7));
  return (<Pandang cx={420} cy={1200} z={1.25}><DuniaRumah t={t} ts={ts} jaka={{ noleh: n, pose: GESTUR.tunggu }} ayah={{ angguk: -10 * n, pose: GESTUR.tunggu }} pintu={{ celah: 0.8 }} /></Pandang>);
};
const KETUK = [0.19, 0.53, 0.86];
/** 44. CU pintu belakang bergetar di tiap ketukan, debu jatuh */
const S44: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), g = KETUK.reduce((a, k) => Math.max(a, ts >= k ? Math.exp(-(ts - k) * 14) : 0), 0);
  return (<g>
    <Layar su={SU_MALAM} lx={900} ly={1300} r={1300} t={t} />
    <DindingPapan lx={900} ly={1300} op={0.85} lebar={160} />
    <PintuBelakang x={500} y={1820} w={620} h={1400} t={t} getar={g * 1.6} celah={0.9} terang={0.9} />
    <Pendar x={1080} y={1500} r={900} t={t} op={0.7} />
    <Lantai y={1820} lx={900} />
  </g>);
};
/** 45. dua tokoh di meja membeku, api lampu berkedip */
const S45: React.FC<SP> = ({ t, o }) => (<Pandang cx={540} cy={1230} z={1.45}><DuniaRumah t={t} ts={ts_(o)} jaka={{ noleh: 1 }} ayah={{ angguk: -10, gemetar: 0.5 }} redup={0.7} pintu={{ celah: 0.9 }} /></Pandang>);
/** 46. air merembes dari celah bawah pintu, sudut rendah */
const S46: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), r = sm(cl(ts / 2.4));
  return (<g>
    <Layar su={SU_MALAM} lx={900} ly={1000} r={1300} t={t} />
    <DindingPapan lx={900} ly={1000} op={0.6} />
    <PintuBelakang x={540} y={1250} w={620} h={1300} t={t} rembes={r} celah={1} terang={0.9} />
    <Pendar x={1080} y={1100} r={760} t={t} op={0.55} />
    <Lantai y={1250} lx={900} />
    {/* cahaya pucat dari celah bawah pintu */}
    <Halo x={540} y={1252} rx={330} ry={26} c="#d8ecdf" op={0.75} />
    <g transform="translate(540 1250)"><path d={halus([[-310, 4], [310, 4], [330 + 60 * r, 40 + 260 * r], [120, 80 + 460 * r], [-180, 60 + 400 * r], [-330 - 70 * r, 30 + 200 * r]])} fill="#1a2220" opacity={0.6} />
      <path d={halus([[-200, 20], [200, 20], [220 + 40 * r, 40 + 200 * r], [60, 60 + 360 * r], [-140, 50 + 300 * r]])} fill="#8ab0a4" opacity={0.12} />
      {Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={-280 + i * 80} cy={40 + 380 * r * R(i, 3)} rx={50 * r} ry={7} fill="#e0f0e8" opacity={0.45 * r} />)}</g>
  </g>);
};
/** 47. luar rumah: sosok perempuan basah berdiri menghadap pintu belakang, kabut malam */
const S47: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_GAIB} lx={540} ly={700} r={1400} t={t} />
  <DindingPapan lx={540} ly={700} op={0.55} lebar={150} />
  <PintuBelakang x={540} y={1560} w={420} h={1000} t={t} celah={0} c="#0a0c0a" tepi="#ffb870" />
  {/* cahaya hangat bocor dari celah pintu ke luar */}
  <rect x={330} y={1555} width={420} height={8} fill="#ffb060" opacity={0.7} />
  <path d="M 330 1563 L 750 1563 L 900 1920 L 180 1920 Z" fill="#ffb060" opacity={0.12} />
  <Kabut t={t} y={1500} op={0.6} c="#a8b8a8" />
  <Siluet cx={540} cy={1100} lx={540} ly={1560} warna="#ffcf90" tebal={5}><PerempuanBasah x={540} y={1760} s={0.95} t={t} seed={5} miring={4} /></Siluet>
  <path d={halus([[-200, 1760], [1300, 1760], [1300, 2100], [-200, 2100]])} fill="#0a0c0a" />
  <Rumput t={t} x0={-50} x1={1150} y={1765} h={70} n={60} c="#0a0c0a" />
</g>);
/** 48. potongan cepat: tangan ayah melepas gelas */
const S48: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), lepas = cl(ts / 0.25), jatuh = Math.max(0, ts - 0.12);
  return (<g>
    <Layar su={SU_MALAM} lx={300} ly={700} r={1300} t={t} />
    <path d="M 1300 300 L 760 760 L 820 900 L 1300 600 Z" fill={HITAM} />
    <g transform="translate(720 860) rotate(40)"><Tangan h={lepas > 0.5 ? 'terbuka' : 'genggam'} p={420} c={HITAM} t={t} seed={4} /></g>
    <g transform={`translate(${560 - 120 * jatuh} ${1000 + 2600 * jatuh * jatuh}) rotate(${-200 * jatuh})`}><GelasTeh x={0} y={0} s={2} t={t} lx={300} uap={false} /></g>
    {[0, 1, 2].map((i) => <ellipse key={i} cx={560 + 30 * i} cy={1000 + 200 * jatuh + 400 * jatuh * i} rx={10} ry={18} fill="#a85018" opacity={0.8} />)}
  </g>);
};
/** 49. potongan cepat: gelas pecah di lantai, teh tumpah */
const S49: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o);
  return (<g>
    <Layar su={SU_MALAM} lx={540} ly={600} r={1300} t={t} />
    <Lantai y={900} lx={540} />
    <Kabur b={8}><rect x={120} y={-100} width={70} height={1120} fill={HITAM} /><rect x={880} y={-100} width={60} height={1000} fill={HITAM} /><rect x={60} y={-100} width={960} height={90} fill={HITAM} /></Kabur>
    <GelasPecah x={540} y={1300} s={2.2} t={t} u={cl(ts / 0.6)} lx={540} />
    {Array.from({ length: 10 }, (_, i) => { const a = -90 + (R(i, 4) - 0.5) * 160, v = 900 + 600 * R(i, 5), gx = 540 + Math.cos((a * Math.PI) / 180) * v * ts, gy = 1300 + Math.sin((a * Math.PI) / 180) * v * ts + 2400 * ts * ts; return gy < 1320 ? <ellipse key={i} cx={gx} cy={gy} rx={8} ry={14} fill="#c86a28" opacity={0.85} /> : null; })}
  </g>);
};
/** 50. CU ayah pucat, mata terbelalak, cahaya dingin dari pintu */
const S50: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_GAIB} lx={100} ly={900} r={1400} t={t} />
  <Halo x={180} y={900} rx={520} ry={700} c="#c8dcc8" op={0.35} />
  <ProfilDekat x={600} y={960} s={0.9} t={t} jenis="ayah" dir={-1} belalak={1} lirik={1} mulut={0.6} tepi="#d8e8d8" terang={0.9} keringat={1} />
</g>);
/** 51. CU Jaka menoleh ke pintu ("Sebab suara itu...") */
const S51: React.FC<SP> = ({ t, o }) => {
  // mata lebih dulu melirik ke pintu, lalu kepala terangkat dan berputar ke pintu (sedikit lewat, lalu diam)
  const ts = ts_(o), mt = sm(cl((ts - 0.08) / 0.18)), kp = cl((ts - 0.22) / 0.4);
  const kq = sm(kp) + 0.06 * Math.sin(Math.PI * cl((kp - 0.7) / 0.3)), l = mix(-0.9, 1, mt);
  const sx = mix(0.86, 1, kq), dx = mix(-50, 0, kq);
  return (<g>
    <Layar su={SU_MALAM} lx={820} ly={1100} r={1400} t={t} />
    <Kabur b={9}><DindingPapan lx={820} ly={1100} op={0.6} /><PintuBelakang x={830} y={1720} w={440} h={980} t={t} celah={1} terang={0.75} /></Kabur>
    <Halo x={830} y={1700} rx={300} ry={40} c="#c8e0d0" op={0.55} />
    <g transform={`translate(${330 + dx} 0) scale(${sx} 1) translate(-330 0)`}>
      <ProfilDekat x={330} y={1180} s={0.78} t={t} jenis="jaka" lirik={l} belalak={mix(0.3, 0.8, mt)} keringat={1} tunduk={mix(16, -3, kq)} />
    </g>
  </g>);
};
/** 52. kenangan: ibu muda menggendong Jaka kecil di halaman, siang lembut */
const S52: React.FC<SP> = ({ t, o }) => (<Kenangan>
  <Langit su={SU_SORE} lx={700} ly={700} r={1500} t={t} matahari={[760, 640, 80]} awan={0.5} />
  <path d={halus([[-300, 1350], [600, 1320], [1400, 1350], [1400, 2100], [-300, 2100]])} fill="#2a1a10" />
  <RumahLuar x={300} y={1360} s={0.5} t={t} terang={0} c="#1a100a" />
  <Siluet cx={620} cy={1200} lx={760} ly={640} warna={TEPI} tebal={4}><Orang x={640} y={1540} s={0.62} t={t} jenis="ibu" gendong pose={GESTUR.tunggu} angguk={8} seed={9} /></Siluet>
  <Pakis t={t} x={980} y={1700} s={1.2} c="#140a06" />
</Kenangan>);
/** 53. pintu dari sudut rendah, cahaya pucat dari celah ("Dan dari balik pintu terdengar suara lain") */
const S53: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_MALAM} lx={980} ly={1300} r={1500} t={t} />
  <DindingPapan lx={980} ly={1300} op={0.5} />
  <g transform="translate(540 1900) scale(1.1 1) skewX(-4)"><PintuBelakang x={0} y={0} w={700} h={1700} t={t} celah={1} rembes={1} terang={1} /></g>
  <Pendar x={1080} y={1500} r={900} t={t} op={0.75} />
  <Halo x={540} y={1250} rx={40} ry={650} c="#d8ecdf" op={0.5} />
  <Halo x={540} y={1900} rx={600} ry={120} c="#c8e0d0" op={0.4} />
</g>);
/** 54. ECU mata Jaka bergeser pelan ke arah ayahnya ("Jaka... jangan percaya ayahmu") */
const S54: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), l = mix(-1, 1, sm(cl((ts - 1.2) / 0.5)));
  return (<g>
    <Layar su={SU_MALAM} lx={1000} ly={700} r={1300} t={t} />
    <ProfilDekat x={170} y={1300} s={1.8} t={t} jenis="jaka" lirik={l} belalak={0.8} keringat={1} />
  </g>);
};
/** 55. kenangan gelap: siluet laki-laki menekan kepala perempuan ke air kedung */
const S55: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), dorong = sm(cl(ts / 1));
  return (<g>
    <Layar su={SU_GAIB} lx={760} ly={700} r={1300} t={t} />
    <circle cx={760} cy={600} r={60} fill="#e8f0e0" opacity={0.6} />
    <AirKedung t={t} y0={1100} y1={1920} lx={760} pusar={[540, 1450]} warna={['#8a9a88', '#2a3430', '#060807']} arus={2} />
    <Batu x={300} y={1260} w={700} h={170} c="#060706" seed={3} lx={760} ly={700} tepi="#e0f0d8" />
    <Siluet cx={500} cy={1000} lx={760} ly={700} warna="#e0f0d8" tebal={5}>
      <Orang x={330} y={1180} s={0.7} t={t} jenis="ayah" pose={{ ...GESTUR.raih, A: { b: 30, s: 20, g: 0, h: 'cakar' }, B: { b: 40, s: 14, g: 0, h: 'cakar' } }} condong={40 + 6 * dorong} angguk={24} gemetar={1} seed={7} />
    </Siluet>
    {/* rambut perempuan mengambang di permukaan, cipratan */}
    {Array.from({ length: 20 }, (_, i) => <path key={i} d={`M ${620 + i * 3} 1290 q ${60 + 30 * sn(t * 2 + i)} ${20 + i * 4} ${140 + 40 * R(i, 1)} ${10 + 10 * sn(t + i)}`} stroke="#050605" strokeWidth={5} fill="none" />)}
    <Riak x={640} y={1300} t={t} ulang={0.7} n={3} s={0.9} c="#e0f0d8" />
    {Array.from({ length: 10 }, (_, i) => { const u = ((t * 2.3 + R(i, 2)) % 1); return <ellipse key={`c${i}`} cx={600 + 200 * (R(i, 3) - 0.5) + 100 * u * (R(i, 4) - 0.5)} cy={1290 - 200 * u + 300 * u * u} rx={6} ry={10} fill="#e0f0d8" opacity={0.7 * (1 - u)} />; })}
  </g>);
};
/** 56. pintu perlahan terbuka sendiri, palang jatuh */
const S56: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), palang = sm(cl((ts - 0.2) / 0.5)), buka = sm(cl((ts - 0.9) / 2.4)) * 0.75;
  return (<g>
    <Layar su={SU_MALAM} lx={900} ly={1200} r={1300} t={t} />
    <DindingPapan lx={900} ly={1200} op={0.85} lebar={160} />
    <PintuBelakang x={500} y={1820} w={620} h={1400} t={t} buka={buka} palang={palang} celah={1} rembes={1} terang={0.85}
      luar={<g><Kabut t={t} y={1300} op={0.7} c="#c8d8c8" /><Kabut t={t} y={900} op={0.5} c="#c8d8c8" seed={4} /></g>} />
    <Lantai y={1820} lx={900} />
  </g>);
};
/** 57. ambang pintu berkabut: bayangan sosok berdiri di dalam kabut */
const S57: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), muncul = sm(cl(ts / 2.6));
  return (<g>
    <Layar su={SU_MALAM} lx={900} ly={1300} r={1300} t={t} />
    <DindingPapan lx={900} ly={1300} op={0.85} lebar={180} />
    <PintuBelakang x={540} y={1880} w={760} h={1600} t={t} buka={0.8} celah={1} terang={0.75}
      luar={<g><Kabut t={t} y={1400} op={0.8} c="#c8d8c8" /><g opacity={0.45 + 0.45 * muncul}><Kabur b={5}><PerempuanBasah x={560} y={1860} s={1.3} t={t} c="#1a201c" tetes={false} /></Kabur></g><Kabut t={t} y={1700} op={0.7} c="#c8d8c8" seed={6} /></g>} />
    <Lantai y={1880} lx={900} />
  </g>);
};
/** wajah perempuan di ambang (dipakai 58 - 60) */
const TigaWajah: React.FC<{ t: number; senyum?: number; geser?: number; z?: number }> = ({ t, senyum = 0, geser = 0, z = 1 }) => (<g>
  <Layar su={SU_GAIB} lx={540} ly={700} r={1500} t={t} />
  <Kabut t={t} y={600} op={0.5} c="#c8d8c8" />
  <g transform={`translate(${540 - geser} 960) scale(${z}) translate(-540 -960)`}>
    {[-1, 0, 1].map((i) => <g key={i}><WajahBasah x={540 + i * 470} y={820 + (i === 0 ? -20 : 30)} s={0.6} t={t + i * 0.13} seed={11} lampu={i < 0 ? -1 : 1} senyum={senyum} pucat={0.9} kusut={0.6} kedipan={false} lirik={-i * 0.4} /></g>)}
  </g>
  <Kabut t={t} y={1700} op={0.7} c="#a8b8a8" seed={5} />
</g>);
/** 58. KEJUT: tiga perempuan basah berjajar di ambang pintu */
const S58: React.FC<SP> = ({ t }) => <TigaWajah t={t} z={0.85} />;
/** 59. geser pelan melintasi tiga wajah yang sama */
const S59: React.FC<SP> = ({ t, o }) => <TigaWajah t={t} z={1.35} geser={mix(-560, 560, sm(p_(o)))} />;
/** 60. CU wajah tengah tersenyum lebar */
const S60: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), sy = sm(cl((ts - 0.3) / 1.6));
  return (<g>
    <Layar su={SU_GAIB} lx={300} ly={600} r={1500} t={t} />
    <WajahBasah x={540} y={860} s={1.1} t={t} seed={11} lampu={-1} senyum={sy} pucat={0.95} kusut={0.6} kedipan={false} />
  </g>);
};
/** 61. ayah mundur ketakutan, tangan pucat basah meraih bahunya dari belakang */
const S61: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), mundur = sm(cl(ts / 1.2)), raih = sm(cl((ts - 0.4) / 0.9));
  const lx = 200, ly = 1300;
  return (<g>
    <Layar su={SU_GAIB} lx={lx} ly={ly} r={1400} t={t} />
    <DindingPapan lx={lx} ly={ly} op={0.6} />
    <Siluet cx={600} cy={1200} lx={lx} ly={ly} warna="#e0f0d8" tebal={6}>
      <Orang x={mix(500, 640, mundur)} y={1960} s={1.3} t={t} jenis="ayah" dir={-1} jarak={-200 * mundur} henti={mundur < 1 ? 0.4 : 1} pose={GESTUR.kaget} condong={-14} angguk={-8} gemetar={1} seed={7} />
    </Siluet>
    {/* tangan pucat basah dari kanan menggapai bahu */}
    <g transform={`translate(${mix(1400, 860, raih)} ${mix(900, 960, raih)}) rotate(${mix(70, 95, raih)})`}>
      <path d="M -40 -1200 L -30 0 L 40 0 L 50 -1200 Z" fill="#3a4440" />
      <Tangan h="cakar" p={220} c="#8a9488" t={t} seed={6} kurus={0.7} />
    </g>
    <Tetes x={mix(1400, 860, raih) + 100} y={980} t={t} h={600} n={3} sebar={60} c="#c8d8d0" />
  </g>);
};
/** 62. kedung di malam hari: riak melingkar di permukaan yang tenang, lalu gelap */
const S62: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), gelap = sm(cl((ts - 2.6) / 1.6));
  return (<g>
    <Langit su={SU_LUAR} lx={760} ly={700} r={1300} t={t} awan={0.4} seed={3} />
    <circle cx={760} cy={560} r={46} fill="#e8ecf0" opacity={0.55} />
    <TepiJauh t={t} y={950} c="#0e0808" seed={1} />
    <PohonTua t={t} x={1090} y={960} s={0.52} sisi={-1} c="#0c0606" seed={3} />
    <AirKedung t={t} y0={945} y1={1920} lx={760} terang={0.6} pusar={[540, 1300]} warna={['#7a6a70', '#241c20', '#060406']} />
    <Riak x={540} y={1300} t={ts} t0={0.3} n={4} s={1.3} c="#e0e4e8" />
    <Kabut t={t} y={980} op={0.4} c="#a8a0a8" />
    <TanahDepan t={t} y={1820} c="#040203" seed={7} />
    <rect width={W} height={H} fill="#000" opacity={gelap * 0.85} />
  </g>);
};

// ---------- cerita ----------

/** kejadian bersuara per shot (shot = nomor 1.., t = detik dalam shot) untuk suara latar (scripts/suara_latar/kedung.py) */
export const SUARA_KEDUNG = {
  kecepatan: KECEPATAN,
  /** langkah kaki: per shot, skala tokoh s dan geser jarak (satuan layar) per tokoh; fase = jarak / (SIKLUS * s * tf), tapak jatuh tiap 0,5 fase */
  siklus: SIKLUS, langkah: [
    { shot: 7, tokoh: [{ s: 0.16, tf: 1, geser: 0, pan: 0.1 }, { s: 0.16, tf: 0.95, geser: 40, pan: 0.05 }] },
    { shot: 8, tokoh: [{ s: 0.95, tf: 1, geser: 0, pan: -0.1 }] },
    { shot: 9, tokoh: [{ s: 0.4, tf: 1, geser: 0, pan: 0.15 }, { s: 0.4, tf: 0.95, geser: 60, pan: -0.1 }] },
  ],
  ketuk: KETUK,
  kejadian: [
    { shot: 1, t: 0.4, jenis: 'tarik_air' }, { shot: 2, t: 0.6, jenis: 'angkat_basah' }, { shot: 3, t: 1.2, jenis: 'mundur' },
    { shot: 4, t: 0.0, jenis: 'kain' }, { shot: 6, t: 0.0, jenis: 'tetes' },
    { shot: 10, t: 0.7, jenis: 'lempar' }, { shot: 10, t: 1.25, jenis: 'plung' },
    { shot: 16, t: 0.2, jenis: 'noleh' }, { shot: 20, t: 0.2, jenis: 'riak' },
    { shot: 21, t: 0.25, jenis: 'pelampung' }, { shot: 21, t: 1.3, jenis: 'tenggelam' },
    { shot: 22, t: 0.0, jenis: 'tarik' }, { shot: 23, t: 0.0, jenis: 'tali_air' }, { shot: 24, t: 0.0, jenis: 'kejut' },
    { shot: 27, t: 0.6, jenis: 'bangkit' },
    { shot: 31, t: 0.9, jenis: 'gebrak' }, { shot: 32, t: 0.0, jenis: 'bangku' },
    { shot: 44, t: 0.19, jenis: 'ketuk' }, { shot: 44, t: 0.53, jenis: 'ketuk' }, { shot: 44, t: 0.86, jenis: 'ketuk' },
    { shot: 46, t: 0.0, jenis: 'rembes' }, { shot: 48, t: 0.1, jenis: 'lepas' }, { shot: 49, t: 0.0, jenis: 'pecah' },
    { shot: 55, t: 0.0, jenis: 'cebur' }, { shot: 56, t: 0.25, jenis: 'palang' }, { shot: 56, t: 0.9, jenis: 'derit' },
    { shot: 58, t: 0.0, jenis: 'kejut' }, { shot: 61, t: 0.0, jenis: 'mundur' }, { shot: 61, t: 0.4, jenis: 'raih' },
  ],
};

const SHOTS_KEDUNG: CeritaIrama['shots'] = [
    { k: 0, b: 1.2, set: 's1', cam: 'ESW DI', isi: 'ESW kedung subuh berkabut, warga berobor menarik sesuatu dari air', gerak: [{ jenis: 'dorong', ke: [600, 1250], z: 0.08 }] },
    { k: 0, b: 1, set: 's2', cam: 'WS GESER', isi: 'WS dua warga mengangkat tubuh berbalut kain ke batu', gerak: [{ jenis: 'geser', dx: -40 }, { jenis: 'genggam', kuat: 0.4 }] },
    { k: 1, set: 's3', cam: 'LOW GENGGAM', isi: 'Sudut rendah: warga melingkar menunduk, obor gemetar, satu mundur', tahan: 0.5, hening: 0.9, gerak: [{ jenis: 'genggam', kuat: 0.9 }, { jenis: 'miring', sudut: 2 }] },
    { k: 2, b: 0.8, set: 's4', cam: 'CU DI', isi: 'Tangan warga membuka kain', gerak: [{ jenis: 'dorong', ke: [540, 900], z: 0.06 }] },
    { k: 2, b: 1, set: 's5', cam: 'CU DI', isi: 'CU wajah perempuan pucat basah, mata terpejam', tahan: 0.4, gerak: [{ jenis: 'dorong', ke: [540, 820], z: 0.1 }] },
    { k: 2, b: 0.9, set: 's6', cam: 'TOP KERAS', isi: 'Tiga mayat berjajar, wajahnya sama', potong: 'keras', tahan: 0.8, hening: 1, gerak: [{ jenis: 'mundur', dari: [540, 700], z: 0.12 }] },
    { k: 3, b: 1.3, set: 's7', cam: 'ESW IKUT', isi: 'ESW jalan tepi kali sore, dua tokoh kecil berjalan', potong: 'fade', gerak: [{ jenis: 'ikut', jalur: (ts) => [jalan7(ts), 1280], kuat: 0.3 }, { jenis: 'dorong', ke: [500, 1250], z: 0.05 }] },
    { k: 3, b: 1, set: 's8', cam: 'MS SEJAJAR', isi: 'MS profil Jaka berjalan, joran di bahu', gerak: [{ jenis: 'genggam', kuat: 0.5 }] },
    { k: 3, b: 1, set: 's9', cam: 'DARI BELAKANG', isi: 'Jaka dan Udin menuruni jalan ke kedung', gerak: [{ jenis: 'dorong', ke: [600, 1300], z: 0.08 }] },
    { k: 4, b: 1, set: 's10', cam: 'WS GESER', isi: 'WS Jaka melempar kail, Udin duduk di batu', gerak: [{ jenis: 'geser', dx: 30 }] },
    { k: 4, b: 0.6, set: 's11', cam: 'MCU DI', isi: 'MCU Jaka mengangkat kepala', gerak: [{ jenis: 'dorong', ke: [600, 800], z: 0.06 }] },
    { k: 4, b: 1.2, set: 's12', cam: 'POV GENGGAM', isi: 'POV: perempuan berdiri di batu seberang', tahan: 0.5, gerak: [{ jenis: 'genggam', kuat: 0.7 }, { jenis: 'dorong', ke: [540, 900], z: 0.1 }] },
    { k: 5, b: 1.2, set: 's13', cam: 'MS DI', isi: 'MS perempuan, rambut menutup wajah, menetes', gerak: [{ jenis: 'dorong', ke: [560, 900], z: 0.08 }] },
    { k: 5, b: 0.8, set: 's14', cam: 'SISIP', isi: 'Ujung jarik meneteskan air ke batu', gerak: [{ jenis: 'geser', dy: -30 }] },
    { k: 6, set: 's15', cam: 'MS DUA', isi: 'Jaka menunjuk ke seberang', gerak: [{ jenis: 'genggam', kuat: 0.6 }] },
    { k: 7, set: 's16', cam: 'MS DI', isi: 'Udin menoleh', gerak: [{ jenis: 'dorong', ke: [540, 900], z: 0.05 }] },
    { k: 8, b: 1, set: 's17', cam: 'MS DUA', isi: 'Udin bertanya, telapak terbuka', gerak: [{ jenis: 'genggam', kuat: 0.4 }] },
    { k: 8, b: 1, set: 's18', cam: 'WS GESER', isi: 'Seberang kosong', gerak: [{ jenis: 'geser', dx: 40 }] },
    { k: 9, set: 's19', cam: 'BAHU DI', isi: 'Dari belakang bahu Jaka menatap seberang', gerak: [{ jenis: 'dorong', ke: [700, 900], z: 0.06 }] },
    { k: 10, set: 's20', cam: 'POV DIAM', isi: 'Batu seberang kosong, bekas basah dan riak', tahan: 0.9, hening: 1.2, gerak: [{ jenis: 'dorong', ke: [540, 960], z: 0.05, ease: 'lin' }] },
    { k: 11, set: 's21', cam: 'CU KEJUT', isi: 'CU pelampung bergetar lalu tenggelam', potong: 'keras', gerak: [{ jenis: 'getar', pada: 1.3, kuat: 6, lama: 0.4 }] },
    { k: 12, set: 's22', cam: 'LOW GETAR', isi: 'Sudut rendah, joran melengkung', gerak: [{ jenis: 'genggam', kuat: 1 }, { jenis: 'getar', pada: 0.1, kuat: 5, lama: 1 }] },
    { k: 13, set: 's23', cam: 'CU TAHAN', isi: 'Tali keluar dari air, sesuatu gelap naik', tahan: 0.7, hening: 1.3, gerak: [{ jenis: 'dorong', ke: [540, 1200], z: 0.1, ease: 'lin' }] },
    { k: 14, b: 1, set: 's24', cam: 'CU KEJUT', isi: 'KEJUT: rambut panjang melilit gelang di kail', kejut: true, gerak: [{ jenis: 'dorong', ke: [540, 800], z: 0.06 }] },
    { k: 14, b: 1, set: 's25', cam: 'ECU DI', isi: 'ECU gelang berukir', gerak: [{ jenis: 'dorong', ke: [560, 960], z: 0.12 }] },
    { k: 15, set: 's26', cam: 'CU DI', isi: 'CU profil Jaka, mata melebar', gerak: [{ jenis: 'dorong', ke: [600, 800], z: 0.1 }] },
    { k: 16, set: 's27', cam: 'MS GENGGAM', isi: 'Jaka memegang gelang, Udin mundur', gerak: [{ jenis: 'genggam', kuat: 0.8 }] },
    { k: 17, set: 's28', cam: 'KENANGAN FADE', isi: 'Kenangan: makam kamboja, Jaka kecil di samping ayah', potong: 'fade', tahan: 0.6, gerak: [{ jenis: 'mundur', dari: [700, 1300], z: 0.1 }] },
    { k: 18, b: 0.8, set: 's29', cam: 'ESW DI FADE', isi: 'ESW rumah papan malam, jendela menyala', potong: 'gelap', gerak: [{ jenis: 'dorong', ke: [560, 1200], z: 0.08 }] },
    { k: 18, b: 1.2, set: 's30', cam: 'WS DI', isi: 'WS dalam: Jaka dan ayah di meja, lampu, gelang', gerak: [{ jenis: 'dorong', ke: [540, 1200], z: 0.05 }] },
    { k: 19, set: 's31', cam: 'MS GETAR', isi: 'Ayah menggebrak meja', gerak: [{ jenis: 'getar', pada: 0.9, kuat: 10, lama: 0.4 }, { jenis: 'hentak', pada: 0.9, z: 0.04 }] },
    { k: 20, set: 's32', cam: 'LOW DI', isi: 'Sudut rendah, ayah berdiri membentak, bayangan besar di dinding', gerak: [{ jenis: 'dorong', ke: [600, 900], z: 0.07 }] },
    { k: 21, set: 's33', cam: 'BAHU GENGGAM', isi: 'Dari bahu ayah: Jaka bertanya', gerak: [{ jenis: 'genggam', kuat: 0.6 }] },
    { k: 22, b: 1, set: 's34', cam: 'CU TAHAN', isi: 'CU ayah tertunduk', tahan: 0.5, gerak: [{ jenis: 'dorong', ke: [500, 880], z: 0.06, ease: 'lin' }] },
    { k: 22, set: 's35', cam: 'DIAM', isi: 'DIAM: gelang dan lampu di meja', diam: 1.6, hening: 1.4, gerak: [{ jenis: 'dorong', ke: [500, 1300], z: 0.06, ease: 'lin' }] },
    { k: 23, set: 's36', cam: 'MCU DI', isi: 'Ayah memegang kepala, berkata', gerak: [{ jenis: 'dorong', ke: [600, 900], z: 0.07 }] },
    { k: 24, set: 's37', cam: 'CU TAHAN', isi: 'CU Jaka membeku', tahan: 0.8, hening: 0.8, gerak: [{ jenis: 'dorong', ke: [600, 820], z: 0.05, ease: 'lin' }] },
    { k: 25, b: 1.3, set: 's38', cam: 'MS DUA', isi: 'Jaka condong bertanya', gerak: [{ jenis: 'geser', dx: 30 }] },
    { k: 25, b: 0.7, set: 's39', cam: 'SISIP FADE', isi: 'Sisipan nisan di bawah kamboja', potong: 'fade', gerak: [{ jenis: 'dorong', ke: [360, 1300], z: 0.08 }] },
    { k: 26, set: 's40', cam: 'MS DI', isi: 'Ayah menyeka mata, bahu bergetar', gerak: [{ jenis: 'dorong', ke: [560, 900], z: 0.06 }] },
    { k: 27, b: 1.4, set: 's41', cam: 'CU DI', isi: 'CU ayah menangis berbicara', gerak: [{ jenis: 'dorong', ke: [520, 880], z: 0.07 }] },
    { k: 27, b: 1, set: 's42', cam: 'SISIP DI', isi: 'Foto lama perempuan berkebaya di dinding', tahan: 0.9, hening: 1.1, gerak: [{ jenis: 'dorong', ke: [560, 880], z: 0.14, ease: 'lin' }] },
    { k: 28, set: 's43', cam: 'WS DI', isi: 'WS ruang dengan pintu belakang, keduanya menoleh', gerak: [{ jenis: 'dorong', ke: [300, 1100], z: 0.08 }] },
    { k: 29, set: 's44', cam: 'CU GETAR', isi: 'CU pintu bergetar di tiap ketukan', potong: 'keras', gerak: [{ jenis: 'getar', pada: 0.19, kuat: 6, lama: 0.2 }, { jenis: 'getar', pada: 0.53, kuat: 6, lama: 0.2 }, { jenis: 'getar', pada: 0.86, kuat: 6, lama: 0.2 }] },
    { k: 30, set: 's45', cam: 'MS GENGGAM', isi: 'Dua tokoh membeku, api lampu berkedip', gerak: [{ jenis: 'genggam', kuat: 0.7 }] },
    { k: 31, b: 1, set: 's46', cam: 'LOW DI', isi: 'Air merembes dari celah bawah pintu', gerak: [{ jenis: 'dorong', ke: [540, 1150], z: 0.08 }] },
    { k: 31, b: 1.2, set: 's47', cam: 'LUAR DI', isi: 'Di luar: sosok basah berdiri di depan pintu', gerak: [{ jenis: 'dorong', ke: [540, 1100], z: 0.08, ease: 'lin' }] },
    { k: 32, dur: 0.6, set: 's48', cam: 'ECU CEPAT', isi: 'Tangan melepas gelas', potong: 'keras', gerak: [{ jenis: 'getar', kuat: 6, lama: 0.4 }] },
    { k: 32, dur: 0.6, set: 's49', cam: 'ECU CEPAT', isi: 'Gelas pecah, teh tumpah', potong: 'keras', gerak: [{ jenis: 'getar', kuat: 9, lama: 0.4 }, { jenis: 'hentak', pada: 0, z: 0.05 }] },
    { k: 32, set: 's50', cam: 'CU KERAS', isi: 'Ayah pucat terbelalak', potong: 'keras', gerak: [{ jenis: 'dorong', ke: [540, 860], z: 0.08 }] },
    { k: 33, set: 's51', cam: 'CU TAHAN', isi: 'CU Jaka menoleh ke pintu', tahan: 0.6, hening: 0.8, gerak: [{ jenis: 'dorong', ke: [560, 860], z: 0.05, ease: 'lin' }] },
    { k: 34, set: 's52', cam: 'KENANGAN FADE', isi: 'Kenangan: ibu muda menggendong Jaka kecil', potong: 'fade', tahan: 0.7, hening: 0.7, gerak: [{ jenis: 'mundur', dari: [640, 1200], z: 0.08 }] },
    { k: 35, set: 's53', cam: 'LOW GENGGAM', isi: 'Pintu dari sudut rendah, cahaya pucat dari celah', gerak: [{ jenis: 'genggam', kuat: 0.6 }, { jenis: 'dorong', ke: [540, 1500], z: 0.06 }] },
    { k: 36, b: 1.3, set: 's54', cam: 'CU', isi: 'Jaka melirik ayahnya', gerak: [{ jenis: 'dorong', ke: [600, 860], z: 0.05 }] },
    { k: 36, b: 1, set: 's55', cam: 'KENANGAN KERAS', isi: 'Kenangan: tangan menekan perempuan ke air kedung', potong: 'keras', gerak: [{ jenis: 'genggam', kuat: 1 }, { jenis: 'getar', kuat: 4, lama: 1.5 }] },
    { k: 37, set: 's56', cam: 'MS TAHAN', isi: 'Pintu terbuka pelan, palang jatuh', tahan: 0.6, hening: 1.2, gerak: [{ jenis: 'dorong', ke: [500, 1100], z: 0.06, ease: 'lin' }] },
    { k: 38, set: 's57', cam: 'MS DI', isi: 'Ambang pintu berkabut, bayangan sosok', hening: 0.9, gerak: [{ jenis: 'dorong', ke: [560, 1100], z: 0.1, ease: 'lin' }] },
    { k: 39, b: 1, set: 's58', cam: 'KEJUT', isi: 'KEJUT: tiga perempuan basah berjajar', kejut: true, gerak: [{ jenis: 'dorong', ke: [540, 900], z: 0.04 }] },
    { k: 39, b: 1.2, set: 's59', cam: 'GESER', isi: 'Geser di tiga wajah yang sama', gerak: [{ jenis: 'genggam', kuat: 0.4 }] },
    { k: 40, set: 's60', cam: 'CU DI', isi: 'CU wajah tersenyum lebar', hening: 0.6, gerak: [{ jenis: 'dorong', ke: [540, 880], z: 0.12, ease: 'lin' }] },
    { k: 41, b: 1.4, set: 's61', cam: 'MS GETAR', isi: 'Ayah mundur, tangan basah meraih bahunya', potong: 'keras', gerak: [{ jenis: 'genggam', kuat: 1 }, { jenis: 'getar', pada: 1.2, kuat: 7, lama: 0.5 }] },
    { k: 41, b: 1, set: 's62', cam: 'ESW DO FADE', isi: 'Kedung malam, riak melingkar, lalu gelap', potong: 'gelap', tahan: 1.5, gerak: [{ jenis: 'mundur', dari: [540, 1300], z: 0.1 }] },
];
// titik dorong/mundur tetap di tempatnya (pusat 0) supaya kamera tidak perlu zoom aman yang besar
SHOTS_KEDUNG.forEach((sh) => { sh.gerak = (sh.gerak ?? []).map((g) => (g.jenis === 'dorong' || g.jenis === 'mundur') && g.pusat === undefined ? { ...g, pusat: 0 } : g); });

export const KEDUNG: CeritaIrama = {
  id: 'Kedung', judul: 'Kedung: Mayat yang Selalu Kembali', audio: 'vo/kedung-campur.mp3', judulAtas: true, ekor: 2.2,
  kalimat: KALIMAT_KEDUNG,
  label: { Jaka: 'JAKA', Udin: 'UDIN', Ayah: 'AYAH' }, gaib: ['Suara'],
  shots: SHOTS_KEDUNG,
  sets: { s1: S1, s2: S2, s3: S3, s4: S4, s5: S5, s6: S6, s7: S7, s8: S8, s9: S9, s10: S10, s11: S11, s12: S12, s13: S13, s14: S14, s15: S15, s16: S16, s17: S17, s18: S18, s19: S19, s20: S20, s21: S21, s22: S22, s23: S23, s24: S24, s25: S25, s26: S26, s27: S27, s28: S28, s29: S29, s30: S30, s31: S31, s32: S32, s33: S33, s34: S34, s35: S35, s36: S36, s37: S37, s38: S38, s39: S39, s40: S40, s41: S41, s42: S42, s43: S43, s44: S44, s45: S45, s46: S46, s47: S47, s48: S48, s49: S49, s50: S50, s51: S51, s52: S52, s53: S53, s54: S54, s55: S55, s56: S56, s57: S57, s58: S58, s59: S59, s60: S60, s61: S61, s62: S62 },
};
