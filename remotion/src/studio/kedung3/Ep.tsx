import React from 'react';
import type { SP } from '../tipe';
import { W, H, mix, sm, cl, sn, R, uid } from '../visual/alat';
import { Pendar, Siluet, Kabur, Layar, Halo, Berkas } from '../visual/cahaya';
import { GESTUR, Tangan, jalankanGestur, mulutBicara, type Pose } from '../visual/gestur';
import type { CeritaIrama } from '../irama/irama';
import type { Bingkai } from '../visual/framing';
import { KALIMAT_KEDUNG3 } from './kalimat3';
import { HITAM, SU_SORE, SU_PAGI, SU_MALAM, SU_LUAR, SU_GAIB, Langit, Kelelawar, Batu, AirLubuk, Riak, Tetes, Kabut, Rumput, Pakis, Bambu, Beringin, TepianLumpur, TanahDepan, OborTancap, halus, gumpalan } from './alam3';
import { Orang3, ProfilDekat3 } from './tokoh3';
import { WajahArwah3 } from './wajah3';
import { TanganPucat, ArwahAir, KepalaMuncul, Gelembung, RambutMelayang, LampuMinyak, LampuJatuh, JasadBalut, Lumpur, KakiLumpur, Surat, GenggamKaki } from './aset3';

// VIDEO: "Kedung part 3: Rahasia yang Dikubur di Dasar Kedung". Semua tokoh, tempat dan benda baru (folder kedung3/).
// Satu sumber cahaya hangat per shot: obor tancap (k0-13), bara obor (k14-16), lampu minyak ayah (k17-33),
// lampu yang jatuh dan menyala di lumpur (k34-59), matahari pagi rendah di balik bambu (k60-70), matahari sore di kenangan.
// Storyboard per kalimat: /mnt/project-files/kedung3/storyboard-kedung3.md (105 shot).

type Pt = [number, number];
const TEPI = '#ffd49a', DINGIN = '#bcd4dc', GAIB = '#cfe6dc';

const Pandang: React.FC<{ cx: number; cy: number; z: number; children: React.ReactNode }> = ({ cx, cy, z, children }) =>
  <g transform={`translate(${W / 2} ${H / 2}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>;
const ts_ = (o: SP['o']) => (o._ts ?? 0) as number;
const p_ = (o: SP['o']) => (o._p ?? 0) as number;
const dur_ = (o: SP['o']) => (o._dur ?? 3) as number;
/** mulut bergerak sepanjang shot (tokoh yang sedang bicara) */
const bicara = (o: SP['o'], seed = 0, a = 0.08, b = 0.15) => mulutBicara(ts_(o), [[a, dur_(o) - b]], seed);

/** nada kenangan (lima belas tahun lalu): sepia hangat + vinyet + butir */
const Kenangan: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const id = uid('kn3');
  return (<g>
    <defs><filter id={id} x="0" y="0" width={W} height={H} filterUnits="userSpaceOnUse"><feColorMatrix type="matrix" values="0.54 0.66 0.14 0 -0.04  0.43 0.6 0.13 0 -0.045  0.29 0.46 0.12 0 -0.05  0 0 0 1 0" /></filter>
      <radialGradient id={id + 'v'} cx="0.5" cy="0.5" r="0.72"><stop offset="0.5" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#170c05" stopOpacity={0.88} /></radialGradient></defs>
    <g filter={`url(#${id})`}>{children}</g>
    <rect width={W} height={H} fill={`url(#${id}v)`} />
    <rect width={W} height={H} fill="#f2dcae" opacity={0.025} />
  </g>);
};

/** kepala-lengan memegang lampu minyak (tangan dekat) */
const POSE_LAMPU: Pose = { ...GESTUR.diam, A: { b: 0, s: 0, g: 0, h: 'genggam', ke: [0.3, 0.4], ga: 180 } };
const titikLampu = (x: number, y: number, s: number, dir: 1 | -1 = 1): Pt => [x + dir * 185 * s, y - 600 * s];
/** tokoh yang terendam: dipotong di garis air, dengan riak melingkar */
const DalamAir: React.FC<{ garis: number; x: number; t: number; s?: number; children: React.ReactNode; c?: string }> = ({ garis, x, t, s = 1, children, c = '#e8d8c8' }) => {
  const id = uid('da');
  return (<g>
    <defs><clipPath id={id}><rect x={-3000} y={-6000} width={8000} height={garis + 6000} /></clipPath></defs>
    <g clipPath={`url(#${id})`}>{children}</g>
    <ellipse cx={x} cy={garis} rx={70 * s} ry={9 * s} fill="none" stroke={c} strokeOpacity={0.45} strokeWidth={2.5 * s} />
    <Riak x={x} y={garis} t={t} ulang={1.3} n={2} s={0.45 * s} c={c} />
  </g>);
};

// =====================================================================================
// DUNIA MALAM: kedung di bawah bulan. Batu besar kiri (Jaka), obor tancap, air lubuk, lumpur tepi dekat.
// =====================================================================================
const BULAN3: [number, number, number] = [560, 320, 42];
const OBOR: Pt = [470, 1318], API_OBOR: Pt = [449, 1112];
const JAKA: Pt = [300, 1254];
const UDIN_AIR: Pt = [700, 1420], GARIS_UDIN = 1326;
const AYAH: Pt = [560, 1662], AYAH0: Pt = [120, 1640];
const LAMPU_JT: Pt = [505, 1676], API_JT: Pt = [505, 1640];
const UDIN_TEPI: Pt = [830, 1712];

const TepiSeberang: React.FC<{ t: number; c?: string; seed?: number }> = ({ t, c = '#110b0d', seed = 0 }) => (<g fill={c}>
  <rect x={-500} y={922} width={W + 1000} height={44} />
  {Array.from({ length: 30 }, (_, i) => { const x = -400 + i * 64 + 30 * R(i, seed), r = 34 + 46 * R(i, seed + 1); return <path key={i} d={halus(gumpalan(x, 930 - r * 0.25, r, r * 0.62, 10, seed + i, 0.25, true))} />; })}
  <Bambu t={t} x={110} y={942} s={0.62} c={c} seed={seed + 3} n={9} condong={0.7} angin={0.4} />
  <Bambu t={t} x={350} y={944} s={0.4} c={c} seed={seed + 7} n={6} condong={-0.5} angin={0.4} />
  <Beringin t={t} x={950} y={950} s={0.52} c={c} seed={seed + 2} sisi={-1} akar={26} />
</g>);

type DM = { t: number; L: Pt; api?: number; obor?: boolean; tenang?: number; golak?: number; air?: React.ReactNode; batu?: React.ReactNode; tepi?: React.ReactNode; depan?: React.ReactNode;
  jatuh?: boolean; dingin?: number; kabut?: number; lampuC?: string; tanpaTanah?: boolean };
const DuniaMalam: React.FC<DM> = ({ t, L, api = 1, obor = true, tenang = 0, golak = 0, air, batu, tepi, depan, jatuh = false, dingin = 0, kabut = 0.4, lampuC = '#ffa850', tanpaTanah = false }) => (<g>
  <Langit su={SU_LUAR} lx={L[0]} ly={L[1]} r={1500} t={t} bulan={BULAN3} awan={0.3} seed={5} bintang={0.8} />
  <Kelelawar t={t} x={700} y={260} n={3} s={0.7} seed={2} />
  <TepiSeberang t={t} />
  <AirLubuk t={t} y0={930} y1={1760} lx={L[0]} terang={1.15} pusar={[640, 1260]} bulan={BULAN3[0]} tenang={tenang} golak={golak} warna={['#b08c80', '#5c464a', '#1e181c']} api={lampuC} />
  <Kabut t={t} y={968} op={kabut} c="#a8a2ae" />
  {dingin > 0 && <Halo x={620} y={1250} rx={520} ry={220} c={GAIB} op={0.22 * dingin} />}
  {air}
  <Batu x={300} y={1392} w={440} h={152} c="#1a1210" seed={4} lx={L[0]} ly={L[1]} bulanX={BULAN3[0]} tepi={TEPI} />
  {obor && <OborTancap x={OBOR[0]} y={OBOR[1]} t={t} s={0.32} padam={1 - api} pendar={0.95} seed={3} />}
  {batu}
  <Lumpur t={t} y={1590} lx={L[0]} seed={3} gelembung={0.4} kilap="#8a6c54" />
  <Rumput t={t} x0={-60} x1={260} y={1610} h={120} n={26} c="#0a0607" seed={8} angin={0.4} />
  <Pakis t={t} x={60} y={1640} s={0.5} c="#0a0607" seed={4} />
  {jatuh && <LampuJatuh x={LAMPU_JT[0]} y={LAMPU_JT[1]} t={t} s={0.34} seed={5} />}
  {tepi}
  {!tanpaTanah && <TanahDepan t={t} y={1886} seed={6} />}
  {depan}
</g>);
const Sil: React.FC<{ L: Pt; c?: Pt; w?: string; tb?: number; children: React.ReactNode }> = ({ L, c = [540, 1300], w = TEPI, tb = 3, children }) =>
  <Siluet cx={c[0]} cy={c[1]} lx={L[0]} ly={L[1]} warna={w} tebal={tb}>{children}</Siluet>;

/** Udin terendam sampai pinggang, meronta (gestur bergantian), tangan pucat di kakinya tidak tampak (di bawah air) */
const UdinAir: React.FC<{ t: number; o: SP['o']; L: Pt; ronta?: number; pose?: Pose; x?: number; s?: number }> = ({ t, o, L, ronta = 1, pose, x = UDIN_AIR[0], s = 0.22 }) => {
  const ts = ts_(o), ps = pose ?? jalankanGestur([[0, 'raih'], [0.5, 'kaget'], [1.0, 'raih'], [1.5, 'cakar'], [2.1, 'raih'], [2.7, 'kaget']], ts, { seed: 4, gemetar: ronta });
  const gy = UDIN_AIR[1] + 8 * ronta * sn(t * 9);
  return (<DalamAir garis={GARIS_UDIN} x={x} t={t} s={1.4}>
    <Sil L={L} c={[x, 1250]}><Orang3 x={x + 6 * ronta * sn(t * 7)} y={gy} s={s} t={t} jenis="udin" dir={-1} pose={ps} condong={6 * ronta * sn(t * 5)} basah={1} gemetar={ronta} seed={4} pendar={0} /></Sil>
  </DalamAir>);
};
/** Jaka berdiri di batu (dari kalimat 0 sampai 33) */
const JakaBatu: React.FC<{ t: number; L: Pt; pose?: Pose; angguk?: number; condong?: number; dir?: 1 | -1; x?: number }> = ({ t, L, pose, angguk = 0, condong = 0, dir = 1, x = JAKA[0] }) =>
  <Sil L={L} c={[x, 1150]}><Orang3 x={x} y={JAKA[1]} s={0.21} t={t} jenis="jaka" dir={dir} pose={pose ?? GESTUR.tunggu} angguk={angguk} condong={condong} seed={1} pendar={0} /></Sil>;

// ---------------- k0 - k13: obor tancap menyala, Udin di air, Jaka di batu ----------------
const L0 = API_OBOR;
/** senyum tipis di profil (dipasang di atas ProfilDekat3 dengan transform yang sama) */
const Senyum: React.FC<{ x: number; y: number; s: number; dir?: 1 | -1; u?: number; tepi?: string }> = ({ x, y, s, dir = 1, u = 1, tepi = TEPI }) => (
  <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`} fill="none" strokeLinecap="round">
    <path d={`M ${300 - 50 * u} ${118 - 26 * u} Q ${300 - 20 * u} ${126 - 8 * u} 318 ${112 - 6 * u}`} stroke="#050304" strokeWidth={9} />
    <path d={`M ${232 - 30 * u} ${40 - 10 * u} Q ${250} ${96} ${262 - 20 * u} ${128 - 30 * u}`} stroke={tepi} strokeOpacity={0.35 * u} strokeWidth={5} />
  </g>);

/** 1. ECU permukaan air gelap: rambut panjang mengambang, pantulan bulan dan obor bergetar */
const S1: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), n = sm(cl(ts / 1.6));
  return (<g>
    <AirLubuk t={t} y0={-100} y1={H} lx={200} terang={1.5} pusar={[560, 1000]} bulan={720} warna={['#8e746a', '#3a2c30', '#121014']} arus={1.6} />
    <Pendar x={160} y={-80} r={900} c="#ffa850" t={t} op={0.45} />
    <RambutMelayang x={430} y={990} t={t} s={1.15} n={52} naik={n} seed={3} arah={0.1} />
    <Gelembung x={540} y0={1300} y1={960} t={t} n={10} sebar={260} s={1.6} seed={2} />
    <Riak x={560} y={980} t={t} ulang={1.4} n={3} s={2.2} c="#e8dcd0" pipih={0.3} />
  </g>);
};
/** 2. ESW kedung malam: bulan, beringin, Jaka kecil di batu dekat obor, Udin terendam; gema riak menyebar */
const S2: React.FC<SP> = ({ t, o }) => (<Pandang cx={540} cy={1050} z={1.02}>
  <DuniaMalam t={t} L={L0} air={<g><UdinAir t={t} o={o} L={L0} />{[0, 1, 2].map((i) => <Riak key={i} x={620} y={1230} t={t + i * 0.7} ulang={2.1} n={1} s={2.6} c="#d8d0c8" />)}</g>} batu={<JakaBatu t={t} L={L0} />} />
</Pandang>);
/** 3. tepi seberang: beringin dan bambu berkabut, gema bergulung di air */
const S3: React.FC<SP> = ({ t, o }) => (<Pandang cx={780} cy={860} z={1.9}>
  <DuniaMalam t={t} L={L0} kabut={0.5} air={<g>{[0, 1].map((i) => <Riak key={i} x={760} y={1000} t={t + i} ulang={2} n={1} s={2} c="#d8d0c8" />)}</g>} />
</Pandang>);
/** 4. MS Udin meronta di air, cipratan */
const S4: React.FC<SP> = ({ t, o }) => (<Pandang cx={690} cy={1270} z={3.3}>
  <DuniaMalam t={t} L={L0} air={<g><UdinAir t={t} o={o} L={L0} />
    {Array.from({ length: 12 }, (_, i) => { const u = (t * 1.9 + R(i, 3)) % 1, a = (R(i, 4) - 0.5) * 2.4; return <ellipse key={i} cx={UDIN_AIR[0] + Math.sin(a) * 120 * u} cy={GARIS_UDIN - 130 * u + 220 * u * u} rx={3} ry={5} fill="#f0e0d0" opacity={0.75 * (1 - u)} />; })}</g>} batu={<JakaBatu t={t} L={L0} />} />
</Pandang>);
/** 5. belah garis air: di atas Udin meronta, di bawah tangan pucat mencengkeram pergelangan kakinya */
const S5: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), z = 3.1, cy = GARIS_UDIN + (H / 2 - 900) / z, gc = uid('bl');
  const raih = sm(cl(ts / 0.9));
  return (<g>
    <defs><clipPath id={gc}><rect x={0} y={0} width={W} height={900} /></clipPath></defs>
    <g clipPath={`url(#${gc})`}><Pandang cx={700} cy={cy} z={z}><DuniaMalam t={t} L={L0} air={<UdinAir t={t} o={o} L={L0} />} batu={<JakaBatu t={t} L={L0} />} /></Pandang></g>
    {/* bawah air: hijau gelap, kaki Udin, tangan pucat dari dasar */}
    <rect x={0} y={900} width={W} height={H - 900} fill="#0b1412" />
    <Berkas pts={[[300, 900], [520, 900], [700, H], [200, H]]} c="#5a7a70" op={0.16} t={t} />
    <g transform={`translate(${W / 2} ${900}) scale(${z}) translate(${-700} ${-GARIS_UDIN})`}>
      <g opacity={0.92}><Orang3 x={UDIN_AIR[0]} y={UDIN_AIR[1] + 8 * sn(t * 9)} s={0.22} t={t} jenis="udin" dir={-1} pose={GESTUR.raih} c="#050807" seed={4} pendar={0} /></g>
      <TanganPucat x={mix(780, 742, raih)} y={1620} t={t} s={0.36} sudut={-14} naik={raih} cakar={0.9} seed={2} tepi={GAIB} />
    </g>
    <Gelembung x={600} y0={1800} y1={910} t={t} n={14} sebar={300} s={1.3} seed={5} />
    <rect x={0} y={894} width={W} height={10} fill="#d8e0dc" opacity={0.5} />
    <Riak x={W / 2} y={900} t={t} ulang={0.9} n={2} s={2.4} c="#e8e0d8" />
  </g>);
};
/** 6. ECU tangan pucat bertulang melingkari pergelangan kaki Udin, gelembung lepas */
const S6: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), k = sm(cl(ts / 0.3)), gx = 14 * sn(t * 11), id = uid('s6');
  const kulit = (a: number) => `rgba(${168 - a * 60},${182 - a * 58},${172 - a * 58},1)`;
  return (<g>
    <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#56645c" /><stop offset="0.45" stopColor="#b4c0b6" /><stop offset="1" stopColor="#3a4640" /></linearGradient>
      <linearGradient id={id + 'k'} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0c0a08" /><stop offset="0.55" stopColor="#2a241c" /><stop offset="1" stopColor="#0a0806" /></linearGradient></defs>
    <rect width={W} height={H} fill="#081210" />
    <Berkas pts={[[200, -100], [640, -100], [860, H], [60, H]]} c="#6a8a80" op={0.14} t={t} />
    <g transform={`translate(${gx} 0)`}>
      {/* lengan dari kanan bawah, menekuk di siku, dan telapak di belakang betis */}
      <path d={halus([[1260, 2050], [1000, 1640], [860, 1380], [700, 1160], [600, 1020], [700, 960], [810, 1080], [960, 1300], [1140, 1560], [1340, 1900]], true)} fill={`url(#${id})`} />
      <path d="M 1000 1640 Q 900 1480 820 1300" stroke="#3a4842" strokeWidth={8} fill="none" opacity={0.6} />
      <path d="M 1060 1560 Q 950 1400 870 1240" stroke="#d8e4dc" strokeWidth={4} fill="none" opacity={0.35} />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${1080 - i * 60} ${1700 - i * 110} q -30 -40 -70 -60`} stroke="#4a5a52" strokeWidth={4} fill="none" opacity={0.5} />)}
      <ellipse cx={640} cy={980} rx={150} ry={110} fill={kulit(0.15)} />
      {/* betis dan kaki Udin (celana basah tergulung) */}
      <path d="M 410 -100 L 650 -100 L 640 600 Q 630 800 620 960 Q 620 1080 640 1150 Q 760 1190 820 1230 Q 840 1270 790 1280 L 470 1290 Q 430 1180 440 1040 Q 440 860 430 600 Z" fill={`url(#${id}k)`} />
      <path d="M 400 -100 L 660 -100 L 668 240 Q 540 280 392 240 Z" fill="#141210" />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${410 + i * 42} ${-90 + 40 * R(i, 2)} q 10 160 -6 320`} stroke="#000" strokeOpacity={0.45} strokeWidth={7} fill="none" />)}
      {/* jari panjang melingkar di depan pergelangan */}
      {[0, 1, 2, 3].map((i) => { const y0 = 900 + i * 52, c = mix(0.4, 1, k); return <g key={i}>
        <path d={`M ${720} ${y0 + 40} C ${640 - 10 * i} ${y0 - 10 - 20 * c} ${520} ${y0 - 30 * c} ${440 - 26 * c} ${y0 + 10 + 26 * c}`} stroke={kulit(0.05 + i * 0.05)} strokeWidth={34 - i * 3} fill="none" strokeLinecap="round" />
        <path d={`M ${700} ${y0 + 30} C ${630} ${y0 - 18 - 20 * c} ${530} ${y0 - 36 * c} ${450 - 26 * c} ${y0 + 4 + 26 * c}`} stroke="#e4ece6" strokeWidth={3} fill="none" opacity={0.4} />
        {[0.3, 0.62].map((u, n) => <path key={n} d={`M ${mix(720, 440, u)} ${y0 + 4 - 20 * c} l -4 30`} stroke="#4a5852" strokeWidth={4} opacity={0.6} />)}
        <ellipse cx={444 - 26 * c} cy={y0 + 12 + 26 * c} rx={13} ry={9} fill="#2a2420" transform={`rotate(-30 ${444 - 26 * c} ${y0 + 12 + 26 * c})`} />
      </g>; })}
      <path d={`M 700 1080 C 660 1140 600 1150 560 1120`} stroke={kulit(0.2)} strokeWidth={36} fill="none" strokeLinecap="round" />
      {/* memar biru dan luka di punggung tangan */}
      <ellipse cx={760} cy={1010} rx={40} ry={24} fill="#3a4658" opacity={0.5} />
      <path d="M 740 980 l 50 20" stroke="#3a1a1a" strokeWidth={4} />
    </g>
    <Gelembung x={540} y0={1250} y1={-100} t={t} n={18} sebar={260} s={2.4} seed={7} laju={1.6} />
    <rect width={W} height={H} fill="#0c2a24" opacity={0.18} />
  </g>);
};
/** 7. CU Udin menjerit, air menetes dari rambut */
const S7: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_LUAR} lx={120} ly={700} r={1500} t={t} />
  <Kabur b={10}><AirLubuk t={t} y0={1150} y1={H} lx={120} pusar={[400, 1500]} warna={['#a8847a', '#4a363a', '#161216']} /></Kabur>
  <Pendar x={60} y={620} r={900} c="#ffa850" t={t} op={0.7} />
  <g transform={`translate(${8 * sn(t * 13)} 0)`}><ProfilDekat3 x={600} y={980} s={1.0} t={t} jenis="udin" dir={-1} belalak={1} mulut={0.6 + 0.4 * Math.abs(sn(t * 8))} keringat={1} lirik={0.8} tepi={TEPI} /></g>
  <Tetes x={560} y={560} t={t} h={900} n={5} sebar={360} s={1.4} c="#e8d8c8" />
</g>);
/** 8. dari belakang Udin (punggung besar di depan, kabur): Jaka berdiri tenang di batu di samping obor */
const S8: React.FC<SP> = ({ t, o }) => (<g>
  <Pandang cx={390} cy={1170} z={2.4}><DuniaMalam t={t} L={L0} batu={<JakaBatu t={t} L={L0} pose={GESTUR.tunggu} />} /></Pandang>
  <Kabur b={12}><DalamAir garis={1760} x={820} t={t} s={5}><Orang3 x={830} y={2700} s={1.8} t={t} jenis="udin" dir={-1} noleh={1} pose={GESTUR.raih} basah={1} gemetar={1} seed={4} pendar={0} c="#050304" /></DalamAir></Kabur>
</g>);
/** 9. CU Jaka tersenyum, cahaya obor dari bawah */
const S9: React.FC<SP> = ({ t, o }) => {
  const u = sm(cl(ts_(o) / 1.2));
  return (<g>
    <Layar su={SU_LUAR} lx={900} ly={1500} r={1400} t={t} />
    <Langit su={SU_LUAR} lx={900} ly={1500} r={1400} t={t} bulan={[260, 380, 70]} awan={0.4} seed={8} />
    <Pendar x={980} y={1500} r={1000} c="#ffa850" t={t} op={0.8} />
    <ProfilDekat3 x={380} y={1080} s={1.05} t={t} jenis="jaka" dir={1} lirik={0.9} tunduk={-4} tepi={TEPI} terang={1.1} />
    <Senyum x={380} y={1080 + 5 * sn(t * 1.7 + 0)} s={1.05} dir={1} u={u} />
  </g>);
};
/** 10. Udin mengulurkan tangan ke arah Jaka */
const S10: React.FC<SP> = ({ t, o }) => (<Pandang cx={560} cy={1240} z={2.5}>
  <DuniaMalam t={t} L={L0} air={<UdinAir t={t} o={o} L={L0} pose={jalankanGestur([[0, 'raih'], [1.2, 'tanya'], [2, 'raih']], ts_(o), { seed: 4, gemetar: 1 })} ronta={0.6} />} batu={<JakaBatu t={t} L={L0} />} />
</Pandang>);
/** 11. sudut rendah: Jaka menunduk menatap Udin, obor menyala di sisinya */
const S11: React.FC<SP> = ({ t, o }) => {
  const a = mix(0, 30, sm(cl(ts_(o) / 1)));
  return (<g>
    <Langit su={SU_LUAR} lx={760} ly={600} r={1400} t={t} bulan={[300, 420, 60]} awan={0.4} seed={12} bintang={1} />
    <Beringin t={t} x={1000} y={1500} s={0.9} c="#100a0c" sisi={-1} />
    <OborTancap x={820} y={2150} t={t} s={1.75} seed={3} />
    <Sil L={[760, 1030]} c={[460, 1300]} tb={6}><Orang3 x={440} y={2240} s={1.15} t={t} jenis="jaka" dir={1} pose={GESTUR.tunggu} angguk={a} seed={1} pendar={0} /></Sil>
  </g>);
};
/** 12. dari balik bahu Jaka: Udin di air di bawahnya */
const S12: React.FC<SP> = ({ t, o }) => (<g>
  <Pandang cx={640} cy={1330} z={2.6}><DuniaMalam t={t} L={L0} air={<UdinAir t={t} o={o} L={L0} ronta={0.5} pose={GESTUR.raih} />} /></Pandang>
  <Kabur b={10}><Sil L={[1000, 900]} c={[200, 1400]} tb={10}><Orang3 x={110} y={2360} s={1.55} t={t} jenis="jaka" dir={1} noleh={0.6} angguk={20} pose={GESTUR.tunggu} seed={1} pendar={0} /></Sil></Kabur>
</g>);
/** 13. CU Jaka berbicara (wajah depan), cahaya obor dari kanan bawah */
const S13: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_LUAR} lx={60} ly={1300} r={1400} t={t} />
  <Kabur b={14}><Beringin t={t} x={900} y={1500} s={0.7} c="#140e10" /></Kabur>
  <Pendar x={40} y={1350} r={900} c="#ffa850" t={t} op={0.7} />
  <ProfilDekat3 x={700} y={1060} s={0.82} t={t} jenis="jaka" dir={-1} lirik={0.9} tunduk={4} mulut={bicara(o, 3)} tepi={TEPI} terang={1.1} />
</g>);
/** 14. Udin mendadak diam di air */
const S14: React.FC<SP> = ({ t, o }) => (<Pandang cx={700} cy={1265} z={3.6}>
  <DuniaMalam t={t} L={L0} air={<UdinAir t={t} o={o} L={L0} ronta={0.1} pose={GESTUR.kaget} />} />
</Pandang>);
/** 15. CU Udin pucat, terdiam (hening) */
const S15: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_LUAR} lx={100} ly={900} r={1300} t={t} />
  <Pendar x={40} y={900} r={700} c="#ffa850" t={t} op={0.5} />
  <ProfilDekat3 x={620} y={960} s={1.15} t={t} jenis="udin" dir={-1} belalak={0.7} mulut={0.15} keringat={1} terang={0.6} lirik={0.2} tepi="#e8d0b0" />
  <rect width={W} height={H} fill="#7890a0" opacity={0.08} />
</g>);
/** 16. Udin menggeleng dan menahan dengan telapak tangan */
const S16: React.FC<SP> = ({ t, o }) => {
  const ps = jalankanGestur([[0, 'larang'], [1.4, 'tutupMulut']], ts_(o), { seed: 4 });
  return (<Pandang cx={620} cy={1240} z={2.9}>
    <DuniaMalam t={t} L={L0} air={<UdinAir t={t} o={o} L={L0} ronta={0.15} pose={{ ...ps, miring: 10 * sn(t * 6) }} />} batu={<JakaBatu t={t} L={L0} />} />
  </Pandang>);
};
/** 17. Jaka tertawa kecil, sudut rendah dengan bulan di belakang */
const S17: React.FC<SP> = ({ t, o }) => (<g>
  <Langit su={SU_LUAR} lx={200} ly={1600} r={1400} t={t} bulan={[620, 560, 130]} awan={0.35} seed={14} bintang={1} />
  <Kelelawar t={t} x={700} y={420} n={4} s={1.2} seed={4} />
  <Bambu t={t} x={60} y={1500} s={1.1} c="#0e090a" seed={4} n={6} condong={0.8} />
  <Sil L={[150, 1500]} c={[540, 1300]} tb={6}><Orang3 x={560} y={2050} s={0.95} t={t} jenis="jaka" dir={-1} pose={GESTUR.pinggang} angguk={-10 + 4 * Math.abs(sn(t * 9))} gemetar={0.4} seed={1} pendar={0} /></Sil>
  <Pendar x={120} y={1650} r={900} c="#ffa850" t={t} op={0.6} />
</g>);
/** 18. CU Jaka mencondongkan badan, bertanya pelan */
const S18: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_LUAR} lx={120} ly={1300} r={1400} t={t} />
  <Kabur b={12}><AirLubuk t={t} y0={1200} y1={H} lx={120} warna={['#a8847a', '#4a363a', '#161216']} /></Kabur>
  <Pendar x={80} y={1300} r={800} c="#ffa850" t={t} op={0.6} />
  <ProfilDekat3 x={420} y={900} s={1.1} t={t} jenis="jaka" dir={1} tunduk={mix(0, 14, sm(cl(ts_(o) / 1)))} lirik={1} mulut={bicara(o, 5)} tepi={TEPI} />
  <Senyum x={420} y={900} s={1.1} dir={1} u={0.6} />
</g>);

// ---------------- k14 - k16: air tenang, obor padam ----------------
/** 19. permukaan kedung mendadak tenang, Udin diam terendam */
const S19: React.FC<SP> = ({ t, o }) => {
  const tg = sm(cl(ts_(o) / 1.8));
  return (<Pandang cx={560} cy={1160} z={1.45}>
    <DuniaMalam t={t} L={L0} tenang={tg} air={<UdinAir t={t} o={o} L={L0} ronta={0} pose={GESTUR.kaget} />} batu={<JakaBatu t={t} L={L0} />} />
  </Pandang>);
};
/** 20. obor tancap padam sendiri: api mengecil jadi bara berasap */
const S20: React.FC<SP> = ({ t, o }) => {
  const pd = sm(cl((ts_(o) - 0.3) / 1.4));
  return (<g>
    <Langit su={SU_LUAR} lx={540} ly={mix(700, 1900, pd)} r={1400} t={t} bulan={[860, 420, 54]} awan={0.4} seed={16} bintang={1} />
    <Kabur b={14}><TepiSeberang t={t} /></Kabur>
    <OborTancap x={560} y={2050} t={t} s={2.2} padam={pd} seed={3} />
    <rect width={W} height={H} fill="#000" opacity={0.35 * pd} />
  </g>);
};
/** 21. air kosong yang tenang di bawah bulan, sosok tadi tak ada (hening) */
const S21: React.FC<SP> = ({ t, o }) => (<Pandang cx={700} cy={1110} z={2.2}>
  <DuniaMalam t={t} L={[BULAN3[0], BULAN3[1]]} api={0} tenang={1} kabut={0.5} />
  <rect x={-2000} y={-2000} width={6000} height={6000} fill="#203040" opacity={0.18} />
</Pandang>);
/** 22. kebun bambu di tepi belakang: cahaya lampu minyak bergoyang mendekat di sela batang */
const S22: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), lx = mix(380, 560, sm(cl(ts / 2.6))), ly = 1180 + 10 * sn(t * 2.6);
  return (<g>
    <Layar su={SU_LUAR} lx={lx} ly={ly} r={1100} t={t} />
    <Pendar x={lx} y={ly} r={700} c="#ffae5c" t={t} op={0.85} />
    <circle cx={lx} cy={ly} r={9} fill="#fff2c8" opacity={0.9} />
    <Bambu t={t} x={200} y={1500} s={0.9} c="#0c0809" seed={11} n={8} condong={0.4} />
    <Bambu t={t} x={820} y={1520} s={1.0} c="#0a0607" seed={13} n={9} condong={-0.5} />
    <Kabur b={8}><Bambu t={t} x={540} y={2000} s={1.5} c="#050304" seed={17} n={5} condong={0.2} /></Kabur>
    <Rumput t={t} x0={-50} x1={W + 50} y={1560} h={160} n={50} c="#060405" seed={3} />
    <TanahDepan t={t} y={1700} seed={8} c="#050304" />
  </g>);
};

// ---------------- k17 - k33: lampu minyak ayah ----------------
const lampuAyah = (x: number, y = AYAH[1], s = 0.26, dir: 1 | -1 = -1): Pt => titikLampu(x, y, s, dir);
/** ayah membawa lampu (lengan A memegang lampu, lengan B bergestur) */
const AyahL: React.FC<{ t: number; x: number; y?: number; s?: number; dir?: 1 | -1; pose?: Pose; jarak?: number; henti?: number; condong?: number; angguk?: number; gemetar?: number; c?: string; lampu?: boolean; pendar?: number }> =
  ({ t, x, y = AYAH[1], s = 0.26, dir = -1, pose, jarak = 0, henti = 1, condong = 0, angguk = 0, gemetar = 0, c, lampu = true, pendar = 1 }) => {
    const pz = pose ?? GESTUR.diam, P: Pose = lampu ? { ...pz, A: POSE_LAMPU.A } : pz;
    return <Orang3 x={x} y={y} s={s} t={t} jenis="ayah" dir={dir} bawa={lampu ? 'lampu' : null} pose={P} jarak={jarak} henti={henti} condong={condong} angguk={angguk} gemetar={gemetar} seed={7} pendar={pendar} c={c} />;
  };
/** Udin setelah keluar dari air: berjongkok basah di lumpur */
const UdinTepi: React.FC<{ t: number; L: Pt; pose?: Pose; x?: number; duduk?: number; condong?: number; angguk?: number; gemetar?: number; dir?: 1 | -1; jarak?: number; henti?: number }> =
  ({ t, L, pose, x = UDIN_TEPI[0], duduk = 0.55, condong = 18, angguk = 6, gemetar = 0.5, dir = -1, jarak = 0, henti = 1 }) =>
    <Sil L={L} c={[x, 1600]}><Orang3 x={x} y={UDIN_TEPI[1]} s={0.26} t={t} jenis="udin" dir={dir} duduk={duduk} kursi={-60} condong={condong} angguk={angguk} pose={pose ?? GESTUR.pelukDiri} basah={1} gemetar={gemetar} jarak={jarak} henti={henti} seed={4} pendar={0} /></Sil>;
const BambuDekat: React.FC<{ t: number }> = ({ t }) => <g><Bambu t={t} x={-60} y={1960} s={1.15} c="#070405" seed={21} n={6} condong={0.5} angin={0.35} /></g>;

/** 23. KEJUT: ayah Jaka dari sudut rendah, lampu minyak di tangan, menghardik */
const S23: React.FC<SP> = ({ t, o }) => {
  const L = titikLampu(560, 2120, 1.12, -1);
  return (<g>
    <Langit su={SU_LUAR} lx={L[0]} ly={L[1]} r={1300} t={t} bulan={[820, 300, 50]} awan={0.4} seed={18} bintang={1} />
    <Bambu t={t} x={160} y={1500} s={1.1} c="#0b0708" seed={11} n={7} condong={0.6} />
    <Bambu t={t} x={980} y={1550} s={1.0} c="#0b0708" seed={15} n={6} condong={-0.6} />
    <Sil L={L} c={[560, 1500]} tb={7}><AyahL t={t} x={560} y={2120} s={1.12} dir={-1} pose={GESTUR.larang} angguk={-6} /></Sil>
  </g>);
};
/** 24. ECU lampu minyak kaleng berayun, api berkedip */
const S24: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_LUAR} lx={540} ly={980} r={1200} t={t} />
  <Kabur b={16}><Bambu t={t} x={200} y={1900} s={1.2} c="#100a0b" seed={11} n={7} /><Bambu t={t} x={900} y={1900} s={1.1} c="#100a0b" seed={15} n={6} /></Kabur>
  <LampuMinyak x={540} y={980} t={t} s={1.9} ayun={12 * sn(t * 2.4)} seed={4} />
</g>);
/** 25. Udin menoleh ke belakang, mata mencari cahaya */
const S25: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), m = sm(cl((ts - 0.05) / 0.2)), k = sm(cl((ts - 0.2) / 0.45));
  return (<g>
    <Layar su={SU_LUAR} lx={1000} ly={900} r={1300} t={t} />
    <Kabur b={12}><AirLubuk t={t} y0={1250} y1={H} lx={1000} warna={['#a8847a', '#4a363a', '#161216']} /></Kabur>
    <Pendar x={1060} y={860} r={800} c="#ffae5c" t={t} op={mix(0.2, 0.75, k)} />
    <g transform={`translate(${mix(-60, 0, k)} 0) scale(${mix(0.84, 1, k)} 1)`}><ProfilDekat3 x={440} y={1000} s={0.95} t={t} jenis="udin" dir={1} lirik={mix(-0.9, 1, m)} belalak={0.8} tunduk={mix(10, -4, k)} keringat={1} tepi={TEPI} /></g>
  </g>);
};
/** 26. FS ayah berdiri di tepi di sela bambu, lampu di tangan (kamera naik pelan) */
const S26: React.FC<SP> = ({ t, o }) => {
  const L = lampuAyah(AYAH0[0], AYAH0[1], 0.26, 1);
  return (<Pandang cx={300} cy={1420} z={1.9}>
    <DuniaMalam t={t} L={L} api={0} lampuC="#ffae5c" air={null}
      batu={<JakaBatu t={t} L={L} dir={-1} />} tepi={<g><UdinTepi t={t} L={L} dir={-1} /><Sil L={L} c={[AYAH0[0], 1500]}><AyahL t={t} x={AYAH0[0]} y={AYAH0[1]} dir={1} /></Sil></g>} depan={<BambuDekat t={t} />} />
  </Pandang>);
};
/** 27. bayangan panjang ayah terjulur di lumpur dari kaki ke arah kamera */
const S27: React.FC<SP> = ({ t, o }) => {
  const L = lampuAyah(AYAH0[0], AYAH0[1], 0.26, 1);
  return (<Pandang cx={170} cy={1620} z={3.6}>
    <DuniaMalam t={t} L={L} api={0} tepi={<g>
      <g transform={`translate(${AYAH0[0]} ${AYAH0[1]}) skewX(${-50}) scale(1 -0.42) translate(${-AYAH0[0]} ${-AYAH0[1]})`} opacity={0.5}><AyahL t={t} x={AYAH0[0]} y={AYAH0[1]} dir={1} c="#000" lampu={false} pendar={0} /></g>
      <Sil L={L} c={[AYAH0[0], 1500]}><AyahL t={t} x={AYAH0[0]} y={AYAH0[1]} dir={1} /></Sil></g>} depan={<BambuDekat t={t} />} />
  </Pandang>);
};
/** 28. CU ayah: kepala botak, rambut samping putih, keriput, cahaya lampu dari bawah */
const S28: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_LUAR} lx={760} ly={1500} r={1300} t={t} />
  <Kabur b={14}><Bambu t={t} x={180} y={1900} s={1.2} c="#120c0d" seed={11} n={7} /></Kabur>
  <Pendar x={780} y={1560} r={900} c="#ffae5c" t={t} op={0.8} />
  <ProfilDekat3 x={430} y={960} s={0.95} t={t} jenis="ayah" dir={1} lirik={0.8} tunduk={8} tepi={TEPI} terang={1.1} />
  <LampuMinyak x={820} y={1620} t={t} s={1.1} ayun={6 * sn(t * 2)} seed={4} />
</g>);
/** 29. Udin yang berjongkok basah bertanya */
const S29: React.FC<SP> = ({ t, o }) => {
  const L = lampuAyah(AYAH0[0] + 60, AYAH0[1], 0.26, 1);
  return (<Pandang cx={760} cy={1560} z={3.0}>
    <DuniaMalam t={t} L={L} api={0} tepi={<g><UdinTepi t={t} L={L} pose={GESTUR.tanya} condong={8} angguk={-6} /><Sil L={L}><AyahL t={t} x={AYAH0[0] + 60} y={AYAH0[1]} dir={1} /></Sil></g>} />
  </Pandang>);
};
/** 30. dari sudut pandang ayah: Jaka di batu dan Udin di lumpur, lampu di depan kamera */
const S30: React.FC<SP> = ({ t, o }) => {
  const L: Pt = [-80, 1500];
  return (<g>
    <Pandang cx={560} cy={1420} z={1.75}><DuniaMalam t={t} L={L} api={0} batu={<JakaBatu t={t} L={L} dir={-1} />} tepi={<UdinTepi t={t} L={L} dir={-1} />} /></Pandang>
    <Kabur b={6}><LampuMinyak x={130} y={1540} t={t} s={2.2} ayun={5 * sn(t * 1.6)} seed={4} /></Kabur>
  </g>);
};
/** 31. ayah berjalan mendekat di lumpur (kamera mengikuti) */
const S31: React.FC<SP> = ({ t, o }) => {
  const u = sm(cl(p_(o) * 1.05)), ax = mix(AYAH0[0] + 60, AYAH[0], u), L = lampuAyah(ax, AYAH[1], 0.26, 1);
  return (<Pandang cx={ax + 60} cy={1540} z={2.5}>
    <DuniaMalam t={t} L={L} api={0} batu={<JakaBatu t={t} L={L} dir={1} />} tepi={<g><UdinTepi t={t} L={L} /><Sil L={L} c={[ax, 1500]}><AyahL t={t} x={ax} dir={1} jarak={ax - AYAH0[0]} henti={u > 0.97 ? 1 : 0} /></Sil></g>} />
  </Pandang>);
};
/** 32. MCU ayah berkata pelan, lampu di bawah dagu */
const S32: React.FC<SP> = ({ t, o }) => {
  const L = titikLampu(520, 2760, 1.75, -1);
  return (<g>
    <Layar su={SU_LUAR} lx={L[0]} ly={L[1]} r={1300} t={t} />
    <Kabur b={12}><TepiSeberang t={t} c="#160f11" /><AirLubuk t={t} y0={1100} y1={H} lx={L[0]} warna={['#a8847a', '#4a363a', '#161216']} /></Kabur>
    <Sil L={L} c={[520, 1300]} tb={8}><AyahL t={t} x={520} y={2760} s={1.75} dir={-1} pose={GESTUR.jelaskan} angguk={8} /></Sil>
  </g>);
};
/** 33. CU mata Jaka penuh benci */
const S33: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_LUAR} lx={1000} ly={1500} r={1200} t={t} />
  <Pendar x={1060} y={1600} r={800} c="#ffae5c" t={t} op={0.7} />
  <ProfilDekat3 x={160} y={1180} s={2.1} t={t} jenis="jaka" dir={1} lirik={1} belalak={0.25} tunduk={6} tepi={TEPI} />
</g>);
/** 34. dua sosok: Jaka di batu, ayah di lumpur dengan lampu, saling tatap */
const S34: React.FC<SP> = ({ t, o }) => {
  const L = lampuAyah(AYAH[0]);
  return (<Pandang cx={440} cy={1450} z={2.15}>
    <DuniaMalam t={t} L={L} api={0} batu={<JakaBatu t={t} L={L} dir={1} pose={GESTUR.diam} angguk={-4} />} tepi={<g><UdinTepi t={t} L={L} /><Sil L={L} c={[AYAH[0], 1500]}><AyahL t={t} x={AYAH[0]} dir={-1} /></Sil></g>} />
  </Pandang>);
};
/** 35. dari balik bahu ayah: Jaka berbicara di atas batu */
const S35: React.FC<SP> = ({ t, o }) => {
  const L: Pt = [940, 1700];
  return (<g>
    <Pandang cx={330} cy={1170} z={2.9}><DuniaMalam t={t} L={L} api={0} batu={<JakaBatu t={t} L={L} dir={1} pose={jalankanGestur([[0, 'diam'], [0.4, 'tunjuk']], ts_(o), { seed: 1 })} />} /></Pandang>
    <Pendar x={960} y={1750} r={700} c="#ffae5c" t={t} op={0.7} />
    <Kabur b={10}><AyahL t={t} x={930} y={2700} s={1.4} dir={-1} c="#060404" pendar={0} /></Kabur>
  </g>);
};

/** 36. ayah mengacungkan tangan, menghardik Jaka */
const S36: React.FC<SP> = ({ t, o }) => {
  const L = lampuAyah(AYAH[0]);
  return (<Pandang cx={540} cy={1520} z={3.1}>
    <DuniaMalam t={t} L={L} api={0} batu={<JakaBatu t={t} L={L} dir={1} />} tepi={<Sil L={L} c={[AYAH[0], 1500]}><AyahL t={t} x={AYAH[0]} dir={-1} pose={GESTUR.ancam} condong={6} gemetar={0.4} /></Sil>} />
  </Pandang>);
};
/** 37. Jaka di batu berbicara, tangan menjelaskan */
const S37: React.FC<SP> = ({ t, o }) => {
  const L = lampuAyah(AYAH[0]);
  return (<Pandang cx={330} cy={1150} z={3.7}>
    <DuniaMalam t={t} L={L} api={0} batu={<JakaBatu t={t} L={L} dir={1} pose={jalankanGestur([[0, 'jelaskan'], [1.6, 'tunjukJauh']], ts_(o), { seed: 1 })} />} />
  </Pandang>);
};

// ---------------- kenangan: kedung yang sama lima belas tahun lalu, sore hari ----------------
const MATA: Pt = [820, 640];
const DuniaSore: React.FC<{ t: number; air?: React.ReactNode; batu?: React.ReactNode; tepi?: React.ReactNode; hujan?: number; kering?: number; su?: typeof SU_SORE; matahari?: Pt }> = ({ t, air, batu, tepi, hujan = 0, kering = 0, su = SU_SORE, matahari = MATA }) => (<g>
  <Langit su={su} lx={matahari[0]} ly={matahari[1]} r={1600} t={t} matahari={hujan > 0 ? null : [matahari[0], matahari[1], 70]} awan={0.5 + hujan * 0.4} seed={9} />
  <TepiSeberang t={t} c="#3a2a24" />
  {kering > 0
    ? <Lumpur t={t} y={1060} lx={matahari[0]} seed={9} c="#5a4030" kilap="#f0d0a0" gelembung={0} />
    : <AirLubuk t={t} y0={930} y1={1760} lx={matahari[0]} terang={1.1} pusar={[640, 1260]} warna={['#e8c098', '#8a6450', '#2a1a16']} api="#fff0d0" />}
  {kering > 0 && <g stroke="#1a0e08" strokeLinecap="round" fill="none" opacity={0.75 * kering}>{Array.from({ length: 34 }, (_, i) => {
    const x0 = W * R(i, 51), y0 = 1080 + 820 * R(i, 52) ** 1.3, k = 0.4 + (y0 - 1080) / 820; let d = `M ${x0} ${y0}`, x = x0, y = y0;
    for (let j = 0; j < 4; j++) { x += (R(i * 7 + j, 53) - 0.5) * 140 * k; y += (R(i * 7 + j, 54) - 0.3) * 30 * k; d += ` L ${x} ${y}`; }
    return <path key={i} d={d} strokeWidth={1.5 + 3 * k} />; })}</g>}
  <Kabut t={t} y={968} op={0.25} c="#f0d8c0" />
  {air}
  <Batu x={300} y={1392} w={440} h={152} c="#3a2a20" seed={4} lx={matahari[0]} ly={matahari[1]} tepi="#ffe8c0" />
  {batu}
  <Lumpur t={t} y={1590} lx={matahari[0]} seed={3} gelembung={0} c="#3a2a20" kilap="#f0d8b0" />
  <Rumput t={t} x0={-60} x1={260} y={1610} h={120} n={26} c="#1a100c" seed={8} angin={0.4} />
  {tepi}
  <TanahDepan t={t} y={1886} seed={6} c="#140c08" />
  {hujan > 0 && <g opacity={hujan}>{Array.from({ length: 120 }, (_, i) => { const x = W * R(i, 3) + 200, y = ((t * 1900 + 2000 * R(i, 4)) % 2300) - 200; return <path key={i} d={`M ${x} ${y} l -40 110`} stroke="#e8e0d8" strokeOpacity={0.35} strokeWidth={2.5} />; })}</g>}
</g>);
const TS = '#ffe8c0';
/** 38. KENANGAN: ayah (masih tegap) menuntun Jaka kecil dan Udin kecil ke kedung */
const S38: React.FC<SP> = ({ t, o }) => {
  const u = p_(o), x = mix(220, 470, u);
  return (<Kenangan><Pandang cx={360} cy={1500} z={2.0}>
    <DuniaSore t={t} tepi={<Sil L={MATA} c={[x, 1500]} w={TS}>
      <Orang3 x={x} y={1680} s={0.26} t={t} jenis="ayah" dir={1} jarak={x * 1.2} henti={0} caping pose={{ ...GESTUR.diam, A: { b: -20, s: 10, g: 0, h: 'genggam' }, B: { b: 20, s: 10, g: 0, h: 'genggam' } }} angguk={8} seed={7} pendar={0} />
      <Orang3 x={x + 70} y={1694} s={0.15} t={t} jenis="anakJ" dir={1} jarak={x * 1.3} henti={0} pose={{ ...GESTUR.diam, B: { b: 150, s: 10, g: 0, h: 'genggam' } }} noleh={0.3} seed={2} pendar={0} />
      <Orang3 x={x - 80} y={1698} s={0.15} t={t} jenis="anakU" dir={1} jarak={x * 1.3 + 30} henti={0} pose={{ ...GESTUR.diam, A: { b: 150, s: 10, g: 0, h: 'genggam' } }} seed={5} pendar={0} />
    </Sil>} />
  </Pandang></Kenangan>);
};
/** 39. CU ayah terdiam, menunduk, lampu di bawah wajahnya */
const S39: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_LUAR} lx={300} ly={1600} r={1300} t={t} />
  <Kabur b={14}><TepiSeberang t={t} c="#160f11" /></Kabur>
  <Pendar x={260} y={1650} r={900} c="#ffae5c" t={t} op={0.75} />
  <ProfilDekat3 x={640} y={980} s={1.0} t={t} jenis="ayah" dir={-1} tunduk={mix(4, 16, sm(cl(ts_(o) / 2)))} lirik={-0.4} tepi={TEPI} />
</g>);
/** 40. Jaka gemetar, tangan mengepal */
const S40: React.FC<SP> = ({ t, o }) => {
  const L: Pt = [1000, 1900];
  const kepal: Pose = { ...GESTUR.diam, A: { b: -8, s: 14, g: 40, h: 'kepal' }, B: { b: -6, s: 10, g: 36, h: 'kepal' }, angguk: 10 };
  return (<g>
    <Langit su={SU_LUAR} lx={L[0]} ly={L[1]} r={1300} t={t} bulan={[220, 360, 50]} awan={0.4} seed={21} bintang={1} />
    <Kabur b={10}><Beringin t={t} x={900} y={1400} s={0.8} c="#120c0e" sisi={-1} /></Kabur>
    <Sil L={L} c={[540, 1300]} tb={7}><Orang3 x={520} y={2520} s={1.55} t={t} jenis="jaka" dir={1} pose={kepal} gemetar={1} angguk={12} seed={1} pendar={0} /></Sil>
    <Pendar x={1040} y={1900} r={900} c="#ffae5c" t={t} op={0.6} />
  </g>);
};
/** 41. CU Jaka berkata dengan mata basah */
const S41: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_LUAR} lx={1000} ly={1500} r={1300} t={t} />
  <Kabur b={14}><AirLubuk t={t} y0={1300} y1={H} lx={1000} warna={['#a8847a', '#4a363a', '#161216']} /></Kabur>
  <Pendar x={1060} y={1550} r={900} c="#ffae5c" t={t} op={0.7} />
  <ProfilDekat3 x={400} y={1160} s={0.8} t={t} jenis="jaka" dir={1} tangis={0.8} mulut={bicara(o, 7)} tunduk={-14} lirik={1} tepi={TEPI} />
</g>);
/** 42. KENANGAN: dua anak mendorong punggung ibu dari batu ke air */
const S42: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), d = sm(cl((ts - 0.3) / 0.9)), jt = cl((ts - 1.0) / 0.6);
  const ix = mix(400, 470, d), iy = JAKA[1] + 260 * jt * jt;
  return (<Kenangan><Pandang cx={380} cy={1180} z={3.0}>
    <DuniaSore t={t} air={jt > 0.5 ? <g><Riak x={500} y={1300} t={ts} t0={1.3} n={3} s={1.3} c="#fff0d8" />
      {Array.from({ length: 12 }, (_, i) => { const u = cl((ts - 1.3) * 1.5 + R(i, 2) * 0.2); return <ellipse key={i} cx={500 + (R(i, 3) - 0.5) * 200 * u} cy={1300 - 160 * u + 260 * u * u} rx={4} ry={7} fill="#fff0d8" opacity={0.8 * (1 - u)} />; })}</g> : null}
      batu={<Sil L={MATA} c={[400, 1150]} w={TS}>
        <g transform={`rotate(${60 * jt * jt} ${ix} ${iy})`}><Orang3 x={ix} y={iy} s={0.2} t={t} jenis="ibu" dir={1} pose={jt > 0 ? GESTUR.kaget : GESTUR.diam} condong={20 * d} seed={9} pendar={0} /></g>
        <Orang3 x={mix(290, 350, d)} y={JAKA[1]} s={0.14} t={t} jenis="anakJ" dir={1} pose={GESTUR.raih} condong={30} seed={2} pendar={0} />
        <Orang3 x={mix(250, 310, d)} y={JAKA[1] + 4} s={0.14} t={t} jenis="anakU" dir={1} pose={GESTUR.raih} condong={34} seed={5} pendar={0} />
      </Sil>} tepi={<Sil L={MATA} c={[210, 1200]} w={TS}><Orang3 x={210} y={JAKA[1] - 4} s={0.2} t={t} jenis="ayah" dir={1} caping pose={GESTUR.tunjukJauh} condong={-4} seed={7} pendar={0} /></Sil>} />
  </Pandang></Kenangan>);
};
/** 43. CU Udin menjerit (menghadap Jaka) */
const S43: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_LUAR} lx={60} ly={1500} r={1300} t={t} />
  <Kabur b={14}><Bambu t={t} x={900} y={1900} s={1.2} c="#120c0d" seed={11} n={7} /></Kabur>
  <Pendar x={20} y={1600} r={900} c="#ffae5c" t={t} op={0.7} />
  <g transform={`translate(${10 * sn(t * 15)} 0)`}><ProfilDekat3 x={700} y={1180} s={0.72} t={t} jenis="udin" dir={-1} mulut={0.85 + 0.15 * sn(t * 10)} belalak={1} keringat={1} tunduk={-10} lirik={1} tepi={TEPI} /></g>
  {/* bahu dan kepala Jaka di depan, kabur, membelakangi kamera */}
  <Kabur b={9}><ProfilDekat3 x={-40} y={1640} s={1.5} t={t} jenis="jaka" dir={1} lirik={1} tunduk={4} terang={0.4} tepi={TEPI} /></Kabur>
</g>);
/** 44. Udin menerjang ke arah Jaka */
const S44: React.FC<SP> = ({ t, o }) => {
  const L = lampuAyah(AYAH[0]), u = sm(cl(ts_(o) / 0.9)), x = mix(UDIN_TEPI[0], 660, u);
  return (<Pandang cx={600} cy={1540} z={2.2}>
    <DuniaMalam t={t} L={L} api={0} batu={<JakaBatu t={t} L={L} dir={1} pose={GESTUR.kaget} />} tepi={<g>
      <Sil L={L} c={[AYAH[0], 1500]}><AyahL t={t} x={AYAH[0] - 20} dir={1} pose={GESTUR.larang} /></Sil>
      <UdinTepi t={t} L={L} x={x} duduk={mix(0.55, 0.1, u)} condong={mix(18, 34, u)} pose={GESTUR.cakar} jarak={x} henti={u > 0.95 ? 1 : 0} gemetar={1} /></g>} />
  </Pandang>);
};

// ---------------- k34 - k59: lampu jatuh menyala di lumpur, arwah muncul ----------------
const L3 = API_JT;
/** 45. ECU tangan ayah melepas lampu minyak */
const S45: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), lepas = cl((ts - 0.15) / 0.12), j = Math.max(0, ts - 0.2);
  const ly = 1000 + 2400 * j * j;
  return (<g>
    <Layar su={SU_LUAR} lx={540} ly={ly} r={1200} t={t} />
    <Kabur b={14}><AirLubuk t={t} y0={1200} y1={H} lx={540} warna={['#a8847a', '#4a363a', '#161216']} /></Kabur>
    <path d="M 1300 120 L 700 560 L 760 690 L 1300 360 Z" fill={HITAM} />
    <g transform="translate(680 640) rotate(55)"><Tangan h={lepas > 0.5 ? 'terbuka' : 'genggam'} p={380} c={HITAM} t={t} seed={7} kurus={0.9} /></g>
    <LampuMinyak x={600} y={ly} t={t} s={1.6} ayun={-30 * j * 3} seed={4} />
  </g>);
};
/** 46. lampu menghantam lumpur, kaca pecah, minyak menyala */
const S46: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), jt = cl(ts / 0.35);
  return (<g>
    <Layar su={SU_LUAR} lx={540} ly={1500} r={1300} t={t} />
    <Kabur b={10}><Batu x={300} y={1150} w={700} h={260} c="#1a1210" seed={4} lx={540} ly={1500} tepi={TEPI} /></Kabur>
    <Lumpur t={t} y={1180} lx={540} seed={5} gelembung={0.3} kilap="#c89a70" />
    <LampuJatuh x={540} y={1560} t={t} s={2.4} jatuh={jt} tumpah={cl((ts - 0.3) / 0.8)} seed={5} />
  </g>);
};
/** 47. sudut rendah dari lampu di lumpur: ayah, Jaka di batu, Udin, semua disinari dari bawah */
const S47: React.FC<SP> = ({ t, o }) => {
  const L: Pt = [540, 1840];
  return (<g>
    <Langit su={SU_LUAR} lx={L[0]} ly={L[1]} r={1300} t={t} bulan={[820, 300, 44]} awan={0.4} seed={24} bintang={1} />
    <TepiSeberang t={t} c="#140c0e" />
    <Batu x={220} y={1500} w={520} h={200} c="#1a1210" seed={4} lx={L[0]} ly={L[1]} tepi={TEPI} />
    <Sil L={L} c={[540, 1300]} tb={6}>
      <Orang3 x={220} y={1350} s={0.42} t={t} jenis="jaka" dir={1} pose={GESTUR.kaget} seed={1} pendar={0} />
      <AyahL t={t} x={560} y={1660} s={0.78} dir={-1} lampu={false} pose={GESTUR.kaget} pendar={0} />
      <Orang3 x={900} y={1690} s={0.7} t={t} jenis="udin" dir={-1} duduk={0.55} kursi={-60} condong={18} pose={GESTUR.pelukDiri} basah={1} gemetar={0.6} seed={4} pendar={0} />
    </Sil>
    <Lumpur t={t} y={1660} lx={L[0]} seed={7} gelembung={0} kilap="#c89a70" />
    <LampuJatuh x={540} y={1900} t={t} s={2.6} seed={5} />
  </g>);
};
/** 48. CU ayah berteriak membela diri, wajah disinari api dari bawah */
const S48: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_LUAR} lx={900} ly={1700} r={1300} t={t} />
  <Kabur b={14}><Beringin t={t} x={200} y={1500} s={0.7} c="#140e10" /></Kabur>
  <Pendar x={900} y={1800} r={900} c="#ff9a48" t={t} op={0.8} />
  <ProfilDekat3 x={320} y={980} s={1.05} t={t} jenis="ayah" dir={1} mulut={0.25 + 0.75 * bicara(o, 9)} belalak={0.6} tunduk={-6} lirik={1} keringat={1} tepi="#ffc890" />
</g>);
/** 49. KENANGAN malam: ibu menulis surat di bawah lampu minyak di rumah bilik bambu */
const Gedek: React.FC<{ lx: number; ly: number }> = ({ lx, ly }) => (<g>
  {Array.from({ length: 40 }, (_, r) => Array.from({ length: 16 }, (_, c) => <rect key={`${r}-${c}`} x={c * 72 + (r % 2) * 36 - 30} y={r * 48} width={66} height={42} fill="#3a2818" opacity={0.25 + 0.2 * R(r * 16 + c, 3)} />))}
  {Array.from({ length: 6 }, (_, i) => <rect key={i} x={i * 220 - 20} y={0} width={30} height={H} fill="#1a1008" />)}
</g>);
const S49: React.FC<SP> = ({ t, o }) => {
  const L: Pt = [700, 1130];
  const tulis: Pose = { ...GESTUR.diam, A: { b: 50, s: 60, g: 40, h: 'genggam' }, B: { b: 40, s: 50, g: 20, h: 'santai' }, angguk: 24 + 4 * sn(t * 1.3), condong: 18 };
  return (<Kenangan><g>
    <Layar su={SU_MALAM} lx={L[0]} ly={L[1]} r={1100} t={t} />
    <Gedek lx={L[0]} ly={L[1]} />
    <Pendar x={L[0]} y={L[1]} r={900} c="#ffae5c" t={t} op={0.9} />
    <Sil L={L} c={[420, 1200]} tb={5}><Orang3 x={360} y={1560} s={0.62} t={t} jenis="ibu" dir={1} duduk={1} kursi={-40} pose={tulis} seed={9} pendar={0} /></Sil>
    {/* meja papan */}
    <rect x={360} y={1250} width={760} height={34} fill="#1a100a" /><rect x={420} y={1284} width={26} height={420} fill="#120a06" /><rect x={1000} y={1284} width={26} height={420} fill="#120a06" />
    <LampuMinyak x={L[0]} y={L[1]} t={t} s={0.95} tangkai={false} seed={4} />
    <Surat x={560} y={1244} s={0.55} t={t} baris={sm(cl(ts_(o) / 3))} rot={-4} />
    <rect y={1700} width={W} height={300} fill="#0c0806" />
  </g></Kenangan>);
};
/** 50. Udin jatuh berlutut di lumpur, menangis */
const S50: React.FC<SP> = ({ t, o }) => (<Pandang cx={780} cy={1600} z={3.2}>
  <DuniaMalam t={t} L={L3} api={0} jatuh tepi={<UdinTepi t={t} L={L3} duduk={1} condong={26} angguk={24} pose={GESTUR.seka} gemetar={0.7} />} />
</Pandang>);
/** 51. CU Udin menangis memohon */
const S51: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_LUAR} lx={100} ly={1700} r={1300} t={t} />
  <Pendar x={60} y={1760} r={900} c="#ff9a48" t={t} op={0.7} />
  <ProfilDekat3 x={680} y={1010} s={1.0} t={t} jenis="udin" dir={-1} tangis={1} mulut={0.2 + 0.6 * bicara(o, 11)} tunduk={10} lirik={0.4} keringat={1} tepi={TEPI} />
</g>);
/** 52. KENANGAN: ayah membungkuk, telunjuk di bibir, menyuruh Udin kecil diam */
const S52: React.FC<SP> = ({ t, o }) => {
  const sst: Pose = { ...GESTUR.larang, B: { b: 20, s: 120, g: 60, h: 'tunjuk' }, angguk: 22 };
  return (<Kenangan><Pandang cx={560} cy={1560} z={3.3}>
    <DuniaSore t={t} tepi={<Sil L={MATA} c={[560, 1500]} w={TS}>
      <Orang3 x={470} y={1690} s={0.26} t={t} jenis="ayah" dir={1} pose={sst} condong={28} seed={7} pendar={0} />
      <Orang3 x={640} y={1700} s={0.15} t={t} jenis="anakU" dir={-1} pose={GESTUR.tutupMulut} gemetar={0.6} angguk={10} seed={5} pendar={0} />
    </Sil>} />
  </Pandang></Kenangan>);
};
/** 53. WS ketiganya di sekitar lampu yang menyala di lumpur */
const S53: React.FC<SP> = ({ t, o }) => (<Pandang cx={520} cy={1440} z={1.55}>
  <DuniaMalam t={t} L={L3} api={0} jatuh batu={<JakaBatu t={t} L={L3} dir={1} pose={GESTUR.diam} angguk={10} />} tepi={<g>
    <Sil L={L3} c={[AYAH[0], 1500]}><AyahL t={t} x={AYAH[0] + 20} dir={-1} lampu={false} pose={GESTUR.seka} angguk={14} pendar={0} /></Sil>
    <UdinTepi t={t} L={L3} duduk={1} condong={26} angguk={24} pose={GESTUR.seka} /></g>} />
</Pandang>);

/** 54. gelembung naik dari dasar, cahaya dingin di bawah permukaan */
const S54: React.FC<SP> = ({ t, o }) => (<Pandang cx={620} cy={1240} z={3.6}>
  <DuniaMalam t={t} L={L3} api={0} jatuh dingin={0.6} tenang={0.6} air={<g>
    <Halo x={620} y={1270} rx={110} ry={26} c={GAIB} op={0.5} />
    <Gelembung x={620} y0={1300} y1={1262} t={t} n={14} sebar={70} s={0.35} seed={3} />
    <Riak x={620} y={1262} t={t} ulang={0.8} n={3} s={0.7} c={GAIB} /></g>} />
</Pandang>);
/** 55. di bawah air: sosok pucat berambut panjang tegak di dasar kedung (hening) */
const S55: React.FC<SP> = ({ t, o }) => (<g>
  <rect width={W} height={H} fill="#061010" />
  <Halo x={540} y={1000} rx={520} ry={800} c="#4a7468" op={0.3} />
  <Berkas pts={[[380, -100], [700, -100], [760, H], [300, H]]} c="#8aaaa0" op={0.2} t={t} />
  <Kabur b={7}><g opacity={0.8}>
    <RambutMelayang x={540} y={1080} t={t} s={1.3} n={40} seed={6} c="#020404" kilap="#5a7a70" />
    <WajahArwah3 x={540} y={1080} s={0.5} t={t} seed={4} pejam={1} pucat={1} kusut={0.7} memar={0.5} />
    <path d={halus([[400, 1250], [680, 1250], [760, 1900], [320, 1900]])} fill="#0c1614" />
  </g></Kabur>
  <Gelembung x={540} y0={1000} y1={-50} t={t} n={10} sebar={120} s={1.4} seed={9} laju={0.6} />
  <rect width={W} height={H} fill="#0a2a22" opacity={0.25} />
</g>);
/** 56. permukaan air bergetar halus saat suara "Bohong..." terdengar */
const S56: React.FC<SP> = ({ t, o }) => (<g>
  <AirLubuk t={t} y0={-100} y1={H} lx={200} terang={1.2} pusar={[540, 980]} bulan={760} warna={['#5a5a5c', '#1a1820', '#050507']} tenang={0.7} api="#ff9a48" />
  <Pendar x={120} y={1900} r={900} c="#ff9a48" t={t} op={0.4} />
  {Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx={540} cy={980} rx={80 + i * 120 + 4 * sn(t * 30 + i)} ry={(80 + i * 120) * 0.3} fill="none" stroke={GAIB} strokeOpacity={0.35 - i * 0.04} strokeWidth={3} />)}
  <Halo x={540} y={1000} rx={300} ry={90} c={GAIB} op={0.3} />
</g>);
/** 57. ketiganya membeku (dilihat dari arah air) */
const S57: React.FC<SP> = ({ t, o }) => (<Pandang cx={560} cy={1500} z={2.0}>
  <DuniaMalam t={t} L={L3} api={0} jatuh dingin={0.8} tenang={1} batu={<JakaBatu t={t} L={L3} dir={1} pose={GESTUR.kaget} />} tepi={<g>
    <Sil L={L3} c={[AYAH[0], 1500]}><AyahL t={t} x={AYAH[0] + 20} dir={1} lampu={false} pose={GESTUR.kaget} pendar={0} /></Sil>
    <UdinTepi t={t} L={L3} duduk={0.9} dir={1} pose={GESTUR.kaget} gemetar={1} /></g>} />
</Pandang>);
/** rambut basah yang mengambang menyebar di permukaan air di sekitar kepala */
const RambutAir: React.FC<{ x: number; y: number; t: number; s: number; seed?: number }> = ({ x, y, t, s, seed = 4 }) => (<g>
  {Array.from({ length: 30 }, (_, i) => { const a = mix(-0.15, 1.15, i / 29) * Math.PI, l = (260 + 220 * R(i, seed)) * s, w = 3 * sn(t * 0.9 + i);
    const ex = x + Math.cos(a) * l * 1.6, ey = y + 4 * s + Math.sin(a) * l * 0.18;
    const sx = x + Math.cos(a) * 200 * s, sy = y + 2, mx = (sx + ex) / 2, my = (sy + ey) / 2, ox = -Math.sin(a) * 40 * s * (1 + w), oy = 10 * s;
    return <path key={i} d={`M ${sx} ${sy} C ${mx * 0.6 + sx * 0.4 + ox} ${my - oy} ${mx * 0.6 + ex * 0.4 - ox} ${my + oy} ${ex} ${ey}`} stroke="#0c0b0a" strokeWidth={(2 + 3 * R(i, seed + 1)) * s * 4} strokeLinecap="round" fill="none" opacity={0.75} />; })}
</g>);
/** 58. ubun-ubun berambut basah naik pelan dari air */
const KepalaNaik: React.FC<{ t: number; o: SP['o']; g0: number; g1: number }> = ({ t, o, g0, g1 }) => {
  const s = 0.17, gA = 1268, g = mix(g0, g1, sm(p_(o))), y = gA - g * s;
  return (<g>
    <RambutAir x={620} y={gA} t={t} s={s} />
    <WajahArwah3 x={620} y={y} s={s} t={t} seed={4} lampu={-1} garisAir={(gA - y) / s} kusut={0.7} />
    <Riak x={620} y={gA + 2} t={t} ulang={1.2} n={2} s={0.6} c={GAIB} />
  </g>);
};
const S58: React.FC<SP> = ({ t, o }) => (<Pandang cx={620} cy={1230} z={3.4}>
  <DuniaMalam t={t} L={L3} api={0} jatuh dingin={1} tenang={0.8} air={<KepalaNaik t={t} o={o} g0={-430} g1={-300} />} />
</Pandang>);
/** 59. lebih dekat: dahi pucat dan rambut basah naik sampai alis */
const S59: React.FC<SP> = ({ t, o }) => (<Pandang cx={620} cy={1225} z={6.5}>
  <DuniaMalam t={t} L={L3} api={0} jatuh dingin={1} tenang={0.8} air={<g><KepalaNaik t={t} o={o} g0={-300} g1={-110} /><Tetes x={620} y={1170} t={t} h={90} n={5} sebar={40} s={0.25} c={GAIB} /></g>} />
</Pandang>);
/** 60. KEJUT: wajah perempuan terangkat dari air, mata putih susu, memar */
const S60: React.FC<SP> = ({ t, o }) => {
  const u = sm(cl(ts_(o) / 0.7)), y = mix(1180, 900, u), s = 1.05, gA = 1300;
  return (<g>
    <Layar su={SU_GAIB} lx={200} ly={1700} r={1500} t={t} />
    <Pendar x={160} y={1750} r={800} c="#ff9a48" t={t} op={0.5} />
    <Halo x={540} y={1000} rx={600} ry={700} c={GAIB} op={0.2} />
    <WajahArwah3 x={540} y={y} s={s} t={t} seed={4} lampu={-1} garisAir={(gA - y) / s} kusut={0.55} />
    <AirLubuk t={t} y0={gA} y1={H} lx={200} pusar={[540, 1500]} warna={['#6a7a74', '#1a2220', '#040606']} api="#ff9a48" />
    <Riak x={540} y={gA + 10} t={t} ulang={0.9} n={3} s={2.2} c={GAIB} />
    <Tetes x={540} y={y + 360} t={t} h={gA - y - 360} n={6} sebar={500} s={1.4} c={GAIB} />
  </g>);
};
/** 61. dari belakang Udin: perempuan itu berdiri setinggi pinggang di air */
const S61: React.FC<SP> = ({ t, o }) => (<g>
  <Pandang cx={600} cy={1190} z={2.6}><DuniaMalam t={t} L={L3} api={0} jatuh dingin={1} tenang={0.8} air={<ArwahAir x={620} y={1290} t={t} s={0.27} naik={1} seed={4} lampu={-1} />} /></Pandang>
  <Kabur b={12}><Orang3 x={180} y={2500} s={1.7} t={t} jenis="udin" dir={1} noleh={1} duduk={0.5} kursi={-60} pose={GESTUR.pelukDiri} gemetar={1} basah={1} seed={4} pendar={0} c="#040303" /></Kabur>
</g>);
/** 62. ECU mata putih susu tanpa kedip */
const S62: React.FC<SP> = ({ t, o }) => (<g>
  <rect width={W} height={H} fill="#0a0d0c" />
  <WajahArwah3 x={540} y={1260} s={2.6} t={t} seed={4} lampu={-1} kusut={0.4} lirik={mix(-0.3, 0.5, p_(o))} />
</g>);
/** 63. Udin beringsut mundur di lumpur sambil menggeleng */
const S63: React.FC<SP> = ({ t, o }) => {
  const u = sm(cl(p_(o))), x = mix(UDIN_TEPI[0] - 40, UDIN_TEPI[0] + 50, u);
  return (<Pandang cx={760} cy={1590} z={2.7}>
    <DuniaMalam t={t} L={L3} api={0} jatuh dingin={1} tenang={0.8} air={<ArwahAir x={640} y={1300} t={t} s={0.27} naik={1} seed={4} />} tepi={<UdinTepi t={t} L={L3} x={x} duduk={1} dir={-1} condong={-10} pose={{ ...GESTUR.larang, miring: 14 * sn(t * 7) }} gemetar={1} />} />
  </Pandang>);
};
/** 64. CU Udin menggeleng: "Tidak... tidak..." */
const S64: React.FC<SP> = ({ t, o }) => {
  const g = sn(t * 6.5);
  return (<g>
    <Layar su={SU_GAIB} lx={100} ly={900} r={1300} t={t} />
    <Halo x={60} y={900} rx={500} ry={800} c={GAIB} op={0.3} />
    <Pendar x={900} y={1900} r={700} c="#ff9a48" t={t} op={0.45} />
    <g transform="translate(460 880) scale(2.05) translate(-350 -825)"><g transform={`translate(${30 * g} 0) rotate(${5 * g} 600 1000)`}><ProfilDekat3 x={620} y={1000} s={1.08} t={t} jenis="udin" dir={-1} tangis={0.7} belalak={0.9} mulut={0.15 + 0.5 * bicara(o, 13)} lirik={mix(1, 0.2, 0.5 + 0.5 * g)} keringat={1} tepi={GAIB} /></g></g>
  </g>);
};
/** 65. perempuan itu meluncur mendekat ke tepi tanpa riak */
const S65: React.FC<SP> = ({ t, o }) => {
  const u = sm(p_(o)), y = mix(1300, 1420, u), x = mix(650, 700, u);
  return (<Pandang cx={560} cy={1360} z={1.75}>
    <DuniaMalam t={t} L={L3} api={0} jatuh dingin={1} tenang={1} air={<ArwahAir x={x} y={y} t={t} s={mix(0.27, 0.32, u)} naik={1} seed={4} tangan={u} />}
      batu={<JakaBatu t={t} L={L3} dir={1} pose={GESTUR.kaget} />} tepi={<g><Sil L={L3}><AyahL t={t} x={AYAH[0] - 40} dir={1} lampu={false} pose={GESTUR.kaget} pendar={0} /></Sil><UdinTepi t={t} L={L3} x={UDIN_TEPI[0] + 50} duduk={1} pose={GESTUR.pelukDiri} gemetar={1} /></g>} />
  </Pandang>);
};
/** 66. CU perempuan berbicara pelan, air menetes dari dagu */
const S66: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_GAIB} lx={240} ly={1800} r={1500} t={t} />
  <Pendar x={200} y={1850} r={800} c="#ff9a48" t={t} op={0.45} />
  <Halo x={540} y={900} rx={600} ry={700} c={GAIB} op={0.18} />
  <WajahArwah3 x={540} y={900} s={1.0} t={t} seed={4} lampu={-1} mulut={0.6 * bicara(o, 15)} kusut={0.5} lirik={0.3} />
  <Tetes x={540} y={1260} t={t} h={600} n={4} sebar={160} s={1.2} c={GAIB} />
</g>);
/** 67. KENANGAN: tangan ibu menggapai keluar dari air, dua pasang tangan kecil menekannya kembali ke bawah */
const LenganKecil: React.FC<{ s: Pt; e: Pt; p: Pt; t: number; seed: number; c?: string }> = ({ s, e, p, t, seed, c = '#24160e' }) => {
  const a = (Math.atan2(p[1] - e[1], p[0] - e[0]) * 180) / Math.PI - 90, gm = 3 * sn(t * 9 + seed);
  return (<g>
    <path d={`M ${s[0]} ${s[1]} L ${e[0]} ${e[1]} L ${p[0] + gm} ${p[1]}`} stroke={c} strokeWidth={86} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d={`M ${e[0]} ${e[1]} L ${p[0] + gm} ${p[1]}`} stroke={c} strokeWidth={66} strokeLinecap="round" fill="none" />
    <g transform={`translate(${p[0] + gm} ${p[1]}) rotate(${a})`}><Tangan h="genggam" p={190} c={c} t={t} seed={seed} /></g>
  </g>);
};
const S67: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), u = sm(cl(ts / 1.0)), tekan = 70 * u;
  return (<Kenangan><g>
    <AirLubuk t={t} y0={-100} y1={H} lx={800} terang={1.2} pusar={[540, 1250]} warna={['#e8c098', '#8a6450', '#2a1a16']} api="#fff0d8" arus={2} />
    <Pendar x={860} y={200} r={900} c="#fff0d0" t={t} op={0.45} />
    {/* tangan ibu: pucat, jari terbuka mencakar udara, makin terdorong ke bawah */}
    <TanganPucat x={540} y={1380 + tekan} t={t} s={1.6} sudut={6 * sn(t * 7)} naik={1} cakar={0.3 + 0.6 * u} seed={8} tepi="#fff0d8" />
    <rect x={0} y={1380} width={W} height={H} fill="#5a3e2e" opacity={0.6} />
    <Riak x={540} y={1380} t={t} ulang={0.5} n={3} s={2.6} c="#fff0d8" />
    {Array.from({ length: 14 }, (_, i) => { const v = (t * 2 + R(i, 2)) % 1; return <ellipse key={i} cx={540 + (R(i, 3) - 0.5) * 360 * v} cy={1380 - 220 * v + 340 * v * v} rx={5} ry={9} fill="#fff0d8" opacity={0.8 * (1 - v)} />; })}
    {/* dua anak kecil dari atas: satu menekan pergelangan, satu menekan telapak */}
    <LenganKecil s={[-60, 300]} e={[250, 620 + tekan * 0.4]} p={[455, 900 + tekan]} t={t} seed={3} />
    <LenganKecil s={[1140, 260]} e={[850, 560 + tekan * 0.4]} p={[630, 780 + tekan]} t={t} seed={5} />
  </g></Kenangan>);
};
/** 68. CU Jaka terbelalak menatap Udin */
const S68: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_GAIB} lx={1000} ly={1600} r={1300} t={t} />
  <Pendar x={960} y={1750} r={800} c="#ff9a48" t={t} op={0.6} />
  <g transform="translate(560 860) scale(2.1) translate(-615 -760)"><ProfilDekat3 x={300} y={1000} s={1.25} t={t} jenis="jaka" dir={1} belalak={mix(0.2, 1, sm(cl(ts_(o) / 0.5)))} lirik={1} keringat={1} tepi={TEPI} /></g>
</g>);
/** 69. Jaka turun dari batu dan mencengkeram kerah Udin */
const S69: React.FC<SP> = ({ t, o }) => {
  const u = sm(cl(ts_(o) / 0.6)), jx = mix(620, 730, u);
  return (<Pandang cx={760} cy={1560} z={3.0}>
    <DuniaMalam t={t} L={L3} api={0} jatuh dingin={0.6} tepi={<Sil L={L3} c={[780, 1550]}>
      <Orang3 x={jx} y={UDIN_TEPI[1]} s={0.26} t={t} jenis="jaka" dir={1} jarak={jx} henti={u} pose={GESTUR.raih} condong={22} gemetar={0.6} seed={1} pendar={0} />
      <Orang3 x={UDIN_TEPI[0]} y={UDIN_TEPI[1]} s={0.26} t={t} jenis="udin" dir={-1} duduk={mix(1, 0.4, u)} kursi={-60} condong={-14} pose={GESTUR.kaget} basah={1} gemetar={1} seed={4} pendar={0} />
    </Sil>} />
  </Pandang>);
};
/** 70. CU Jaka berteriak dengan air mata */
const S70: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_GAIB} lx={60} ly={1700} r={1300} t={t} />
  <Pendar x={40} y={1760} r={800} c="#ff9a48" t={t} op={0.7} />
  <g transform={`translate(${8 * sn(t * 14)} 0)`}><ProfilDekat3 x={720} y={980} s={1.1} t={t} jenis="jaka" dir={-1} tangis={1} belalak={1} mulut={0.35 + 0.65 * bicara(o, 17)} tunduk={-8} lirik={1} tepi={TEPI} /></g>
</g>);
/** 71. Udin memegang kepala, dilihat dari bawah, langit dan bulan */
const S71: React.FC<SP> = ({ t, o }) => {
  const L: Pt = [220, 1900];
  return (<g>
    <Langit su={SU_LUAR} lx={L[0]} ly={L[1]} r={1400} t={t} bulan={[760, 420, 64]} awan={0.45} seed={27} bintang={1} />
    <Kelelawar t={t} x={600} y={500} n={5} s={1.3} seed={7} />
    <Sil L={L} c={[540, 1300]} tb={7}><Orang3 x={540} y={2200} s={1.25} t={t} jenis="udin" dir={-1} pose={GESTUR.pegangKepala} angguk={-16} gemetar={1} basah={1} seed={4} pendar={0} /></Sil>
    <Pendar x={200} y={1950} r={900} c="#ff9a48" t={t} op={0.6} />
  </g>);
};
/** 72. Udin berteriak membela diri */
const S72: React.FC<SP> = ({ t, o }) => (<Pandang cx={800} cy={1540} z={6.2}>
  <DuniaMalam t={t} L={L3} api={0} jatuh dingin={0.6} tepi={<UdinTepi t={t} L={L3} duduk={0.4} condong={4} angguk={-10} pose={jalankanGestur([[0, 'dada'], [1.2, 'jelaskan']], ts_(o), { seed: 4 })} gemetar={1} />} />
</Pandang>);
/** 73. KENANGAN: Udin kecil menangis sendirian di tepi kedung sore itu */
const S73: React.FC<SP> = ({ t, o }) => (<Kenangan><Pandang cx={640} cy={1560} z={3.6}>
  <DuniaSore t={t} tenang tepi={<Sil L={MATA} c={[640, 1600]} w={TS}><Orang3 x={640} y={1700} s={0.15} t={t} jenis="anakU" dir={-1} duduk={1} kursi={-60} condong={24} angguk={24} pose={GESTUR.seka} gemetar={0.5} seed={5} pendar={0} /></Sil>} />
</Pandang></Kenangan>);
/** 74. CU perempuan itu tersenyum (hening) */
const S74: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_GAIB} lx={300} ly={1800} r={1500} t={t} />
  <Pendar x={240} y={1850} r={800} c="#ff9a48" t={t} op={0.4} />
  <g transform="rotate(-5 540 1000)"><WajahArwah3 x={560} y={1060} s={1.6} t={t} seed={4} lampu={-1} senyum={sm(cl((ts_(o) - 0.3) / 1.4))} kusut={0.5} lirik={0.6} /></g>
</g>);
/** 75. ECU bibir pecah membiru berbisik */
const S75: React.FC<SP> = ({ t, o }) => (<g>
  <rect width={W} height={H} fill="#0a0c0b" />
  <WajahArwah3 x={540} y={600} s={2.9} t={t} seed={4} lampu={-1} mulut={0.5 * bicara(o, 19)} kusut={0.3} />
</g>);
/** 76. tahun-tahun berikutnya: Udin dewasa datang di tengah hujan, melempar batu ke kedung */
const S76: React.FC<SP> = ({ t, o }) => {
  const u = cl(ts_(o) / 0.8), lempar: Pose = { ...GESTUR.diam, A: { b: mix(-60, 120, u), s: 20, g: 10, h: u > 0.6 ? 'terbuka' : 'genggam' }, angguk: 6 };
  return (<Kenangan><Pandang cx={420} cy={1500} z={2.3}>
    <DuniaSore t={t} hujan={1} su={SU_PAGI} matahari={[700, 500]} air={u > 0.7 ? <Riak x={560} y={1380} t={ts_(o)} t0={0.9} n={3} s={0.6} c="#e8e8e8" /> : null}
      tepi={<Sil L={[700, 500]} c={[300, 1600]} w="#e8e0d8"><Orang3 x={300} y={1690} s={0.26} t={t} jenis="udin" dir={1} pose={lempar} condong={10} seed={4} pendar={0} basah={1} /></Sil>} />
  </Pandang></Kenangan>);
};
/** 77. musim kemarau: kedung mengering, Udin menusuk-nusuk lumpur retak dengan galah */
const S77: React.FC<SP> = ({ t, o }) => {
  const tk = 30 * Math.max(0, sn(t * 4)), x = 420, y = 1690, s = 0.26;
  return (<Kenangan><Pandang cx={500} cy={1450} z={2.0}>
    <DuniaSore t={t} kering={1} matahari={[900, 500]} tepi={<Sil L={[900, 500]} c={[420, 1500]} w={TS}>
      <Orang3 x={x} y={y} s={s} t={t} jenis="udin" dir={1} pose={{ ...GESTUR.diam, A: { b: 40, s: 30, g: 10, h: 'genggam' }, B: { b: 30, s: 50, g: 10, h: 'genggam' }, angguk: 26 }} condong={20} seed={4} pendar={0} />
      <path d={`M ${x - 40} ${y - 220 - tk * 0.5} L ${x + 260} ${y - 20 + tk}`} stroke={HITAM} strokeWidth={6} strokeLinecap="round" />
    </Sil>} />
  </Pandang></Kenangan>);
};
/** 78. senja: Udin dewasa berdiri di tepi, menoleh ke kanan-kiri memastikan tak ada orang */
const S78: React.FC<SP> = ({ t, o }) => {
  const n = 0.5 + 0.5 * sn(t * 1.6);
  return (<Kenangan><Pandang cx={560} cy={1450} z={1.9}>
    <DuniaSore t={t} matahari={[540, 900]} tepi={<Sil L={[540, 900]} c={[560, 1500]} w={TS}><Orang3 x={560} y={1690} s={0.26} t={t} jenis="udin" dir={n > 0.5 ? 1 : -1} noleh={0.3 * n} pose={GESTUR.pinggang} seed={4} pendar={0} /></Sil>} />
  </Pandang></Kenangan>);
};

// ---------------- k54 - k59: air bergolak, tangan-tangan pucat, ayah ditarik ----------------
/** 79. KEJUT: seluruh kedung bergolak hebat */
const S79: React.FC<SP> = ({ t, o }) => (<Pandang cx={540} cy={1250} z={1.25}>
  <DuniaMalam t={t} L={L3} api={0} jatuh golak={1} dingin={0.8} kabut={0.5}
    batu={<JakaBatu t={t} L={L3} dir={1} pose={GESTUR.kaget} />} tepi={<g><Sil L={L3}><AyahL t={t} x={AYAH[0] - 20} dir={1} lampu={false} pose={GESTUR.kaget} pendar={0} /></Sil><UdinTepi t={t} L={L3} x={UDIN_TEPI[0] + 50} duduk={1} pose={GESTUR.pelukDiri} gemetar={1} /></g>} />
</Pandang>);
/** 80. CU gelembung besar meletup di permukaan dekat api lampu */
const S80: React.FC<SP> = ({ t, o }) => (<g>
  <AirLubuk t={t} y0={-100} y1={H} lx={300} terang={1.3} golak={1} pusar={[540, 900]} warna={['#6a5a58', '#1e1a1e', '#050507']} api="#ff9a48" />
  <Pendar x={200} y={1800} r={900} c="#ff9a48" t={t} op={0.6} />
  {Array.from({ length: 9 }, (_, i) => { const per = 0.7 + 0.5 * R(i, 4), u = ((t + per * R(i, 5) * 3) % per) / per, x = 120 + 840 * R(i, 6), y = 500 + 1200 * R(i, 7), r = 40 + 80 * R(i, 8);
    return <g key={i} opacity={1 - u * 0.6}><ellipse cx={x} cy={y - r * 0.3 * Math.sin(u * Math.PI)} rx={r * (0.5 + u)} ry={r * 0.5 * Math.sin(u * Math.PI) + 2} fill="#2a2a30" stroke={GAIB} strokeOpacity={0.55} strokeWidth={3} /></g>; })}
  <Riak x={540} y={1000} t={t} ulang={0.5} n={4} s={3} c={GAIB} />
</g>);
/** tangan-tangan pucat yang muncul dari seluruh permukaan */
const TanganBanyak: React.FC<{ t: number; ts: number; n?: number; y0?: number; y1?: number; s0?: number; seed?: number }> = ({ t, ts, n = 26, y0 = 1080, y1 = 1500, s0 = 0.1, seed = 0 }) => (<g>
  {Array.from({ length: n }, (_, i) => { const y = mix(y0, y1, R(i, seed + 2) ** 0.8), x = 60 + 980 * R(i, seed + 3), k = mix(0.5, 1.3, (y - y0) / (y1 - y0)), nk = sm(cl((ts - R(i, seed + 4) * 1.4) / 0.8));
    const jauh = (y1 - y) / (y1 - y0);
    return <TanganPucat key={i} x={x} y={y} t={t} s={s0 * k} sudut={(R(i, seed + 5) - 0.5) * 80} naik={nk * (0.55 + 0.45 * R(i, seed + 6))} cakar={0.3 + 0.7 * Math.abs(sn(t * 2.4 + i))} gelap={0.15 + 0.5 * jauh} seed={i} tepi={GAIB} />; })}
</g>);
/** 81. WS: puluhan tangan pucat mencuat dari air */
const S81: React.FC<SP> = ({ t, o }) => (<Pandang cx={560} cy={1260} z={1.35}>
  <DuniaMalam t={t} L={L3} api={0} jatuh golak={0.8} dingin={1} kabut={0.45} air={<TanganBanyak t={t} ts={ts_(o)} />}
    batu={<JakaBatu t={t} L={L3} dir={1} pose={GESTUR.kaget} />} tepi={<UdinTepi t={t} L={L3} x={UDIN_TEPI[0] + 50} duduk={1} pose={GESTUR.pelukDiri} gemetar={1} />} />
</Pandang>);
/** 82. lebih dekat: tangan-tangan mencakar udara, jari panjang, kuku hitam */
const S82: React.FC<SP> = ({ t, o }) => (<Pandang cx={660} cy={1300} z={3.2}>
  <DuniaMalam t={t} L={L3} api={0} jatuh golak={0.8} dingin={1} air={<TanganBanyak t={t} ts={ts_(o) + 1.4} n={34} y0={1200} y1={1460} s0={0.12} seed={7} />} />
</Pandang>);
/** 83. ayah berlari di sepanjang tepi (kamera mengikuti) */
const xLari = (u: number) => mix(AYAH[0] - 20, 180, u);
const S83: React.FC<SP> = ({ t, o }) => {
  const u = cl(p_(o)), x = xLari(u);
  return (<Pandang cx={x - 40} cy={1560} z={2.6}>
    <DuniaMalam t={t} L={L3} api={0} jatuh golak={0.8} dingin={1} air={<TanganBanyak t={t} ts={3} n={14} y0={1250} y1={1500} s0={0.13} seed={3} />}
      tepi={<Sil L={L3} c={[x, 1550]}><Orang3 x={x} y={AYAH[1]} s={0.26} t={t} jenis="ayah" dir={-1} jarak={(AYAH[0] - x) * 1.6} henti={0} condong={16} pose={GESTUR.kaget} seed={7} pendar={0} /></Sil>} />
  </Pandang>);
};
/** 84. tangan pucat dari lumpur menyambar pergelangan kaki ayah, ia tersungkur */
const S84: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), raih = sm(cl(ts / 0.3)), jatuh = sm(cl((ts - 0.35) / 0.5));
  return (<g>
    <Layar su={SU_LUAR} lx={1000} ly={1600} r={1300} t={t} />
    <Kabur b={12}><AirLubuk t={t} y0={700} y1={1250} lx={1000} golak={0.8} warna={['#6a5a58', '#1e1a1e', '#050507']} /></Kabur>
    <Lumpur t={t} y={1250} lx={1000} seed={11} gelembung={0.6} kilap="#a87a58" />
    <g transform={`translate(${-20 * jatuh} ${70 * jatuh}) rotate(${-28 * jatuh} 580 1580)`}><Sil L={[1000, 1600]} c={[540, 1100]} tb={6}><Orang3 x={540} y={1600} s={1.1} t={t} jenis="ayah" dir={-1} jarak={400 + 600 * ts} henti={jatuh} condong={20} pose={GESTUR.kaget} seed={7} pendar={0} /></Sil></g>
    <TanganPucat x={850} y={1800} t={t} s={0.6} sudut={-58} naik={raih} cakar={0.3 + 0.7 * raih} seed={5} tepi={GAIB} />
    <Pendar x={1060} y={1650} r={700} c="#ff9a48" t={t} op={0.6} />
  </g>);
};
/** 85. CU ayah menjerit, wajah di lumpur, jari mencakar tanah */
const S85: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_LUAR} lx={1000} ly={1500} r={1300} t={t} />
  <Pendar x={1040} y={1500} r={800} c="#ff9a48" t={t} op={0.7} />
  <Lumpur t={t} y={1300} lx={1000} seed={13} gelembung={0.5} kilap="#a87a58" />
  <g transform={`translate(${-60 * p_(o)} 0)`}>
    <ProfilDekat3 x={430} y={1030} s={0.9} t={t} jenis="ayah" dir={1} mulut={0.8 + 0.2 * sn(t * 9)} belalak={1} tunduk={-30} keringat={1} tepi="#ffc890" />
    {[0, 1].map((i) => <g key={i} transform={`translate(${760 + i * 150} ${1380 + 20 * sn(t * 5 + i)}) rotate(${150 + 10 * i})`}><Tangan h="cakar" p={240} c={HITAM} t={t} seed={i + 1} /></g>)}
    {[0, 1].map((i) => <path key={`g${i}`} d={`M ${760 + i * 150} ${1400} l ${-120 - 200 * p_(o)} 10`} stroke="#050302" strokeWidth={8} strokeLinecap="round" />)}
  </g>
</g>);
/** 86. ayah ditarik ke dalam air, hanya tangannya yang terakhir tampak */
const S86: React.FC<SP> = ({ t, o }) => {
  const u = sm(cl(ts_(o) / 2.2)), y = mix(1380, 1520, u);
  return (<Pandang cx={360} cy={1380} z={3.6}>
    <DuniaMalam t={t} L={L3} api={0} jatuh golak={0.5} dingin={1} air={<g>
      <DalamAir garis={1420} x={360} t={t} s={1.6}><g transform={`translate(360 ${y}) rotate(${10 * sn(t * 4)})`}><path d="M -10 0 L -8 -80 L 10 -80 L 12 0 Z" fill={HITAM} /><g transform="translate(0 -80) rotate(180)"><Tangan h="cakar" p={50} c={HITAM} t={t} seed={3} /></g></g></DalamAir>
      {Array.from({ length: 8 }, (_, i) => { const v = (t * 1.6 + R(i, 3)) % 1; return <ellipse key={i} cx={360 + (R(i, 4) - 0.5) * 80 * v} cy={1420 - 50 * v + 80 * v * v} rx={2} ry={3.5} fill={GAIB} opacity={0.8 * (1 - v)} />; })}</g>} />
  </Pandang>);
};
/** 87. permukaan menutup, gelembung terakhir, air kembali diam */
const S87: React.FC<SP> = ({ t, o }) => (<Pandang cx={400} cy={1400} z={2.4}>
  <DuniaMalam t={t} L={L3} api={0} jatuh tenang={sm(p_(o))} dingin={1} air={<g><Gelembung x={360} y0={1440} y1={1420} t={t} n={5} sebar={30} s={0.3} seed={5} laju={0.6} /><Riak x={360} y={1420} t={ts_(o)} n={3} s={0.9} c={GAIB} /></g>} />
</Pandang>);
/** 88. ECU wajah perempuan setengah di air, berbisik, lalu gelap */
const S88: React.FC<SP> = ({ t, o }) => {
  const s = 1.6, y = 900, gA = 1240;
  return (<g>
    <Layar su={SU_GAIB} lx={200} ly={1700} r={1500} t={t} />
    <WajahArwah3 x={540} y={y} s={s} t={t} seed={4} lampu={-1} garisAir={(gA - y) / s} mulut={0.45 * bicara(o, 21)} kusut={0.5} lirik={0.8} />
    <AirLubuk t={t} y0={gA} y1={H} lx={200} tenang={0.8} warna={['#6a7a74', '#1a2220', '#040606']} api="#ff9a48" />
    <rect width={W} height={H} fill="#000" opacity={sm(cl((p_(o) - 0.75) / 0.25))} />
  </g>);
};

// ---------------- k60 - k70: pagi berkabut ----------------
const MPAGI: Pt = [250, 860];
const UDIN_PAGI: Pt = [600, 1714];
const WARGA3: { x: number; dir: 1 | -1; caping: boolean }[] = [{ x: 170, dir: 1, caping: true }, { x: 250, dir: 1, caping: false }, { x: 330, dir: 1, caping: false }, { x: 980, dir: -1, caping: true }];
const DuniaPagi: React.FC<{ t: number; air?: React.ReactNode; tepi?: React.ReactNode; depan?: React.ReactNode; kabut?: number }> = ({ t, air, tepi, depan, kabut = 0.7 }) => (<g>
  <Langit su={SU_PAGI} lx={MPAGI[0]} ly={MPAGI[1]} r={1500} t={t} matahari={[MPAGI[0], MPAGI[1], 70]} awan={0.5} seed={31} />
  <TepiSeberang t={t} c="#3e343c" />
  <AirLubuk t={t} y0={930} y1={1760} lx={MPAGI[0]} terang={0.9} tenang={0.9} pusar={[640, 1260]} warna={['#d8ccc4', '#6a6066', '#1a181c']} api="#fff0d8" />
  <Kabut t={t} y={968} op={kabut} c="#e8e0e0" />
  {air}
  <Batu x={300} y={1392} w={440} h={152} c="#2a2226" seed={4} lx={MPAGI[0]} ly={MPAGI[1]} tepi="#ffe8d0" />
  <Kabut t={t} y={1300} op={kabut * 0.6} c="#e0d8d8" seed={3} laju={1.3} />
  <Lumpur t={t} y={1590} lx={MPAGI[0]} seed={3} gelembung={0} c="#2a2226" kilap="#e8dcd0" />
  <Rumput t={t} x0={-60} x1={260} y={1610} h={120} n={26} c="#141012" seed={8} angin={0.3} />
  {tepi}
  <TanahDepan t={t} y={1886} seed={6} c="#100c0e" />
  {depan}
</g>);
const UdinPagi: React.FC<{ t: number; pose?: Pose; angguk?: number; x?: number }> = ({ t, pose, angguk = 22, x = UDIN_PAGI[0] }) =>
  <Orang3 x={x} y={UDIN_PAGI[1]} s={0.26} t={t} jenis="udin" dir={-1} duduk={1} kursi={-60} condong={14} angguk={angguk} pose={pose ?? GESTUR.pelukDiri} uban={1} basah={0.4} seed={4} pendar={0} />;
const Warga: React.FC<{ t: number; i: number; x?: number; pose?: Pose; condong?: number; duduk?: number }> = ({ t, i, x, pose, condong = 6, duduk = 0 }) => {
  const w = WARGA3[i];
  return <Orang3 x={x ?? w.x} y={1700 + 6 * (i % 2)} s={0.25} t={t} jenis="warga" dir={w.dir} caping={w.caping} pose={pose ?? (i % 2 ? GESTUR.tutupMulut : GESTUR.tunggu)} condong={condong} duduk={duduk} kursi={-60} angguk={10} seed={30 + i} pendar={0} />;
};
const TP = '#ffe8d0';
/** 89. ESW pagi berkabut: warga di tepi, Udin duduk sendirian membelakangi mereka */
const S89: React.FC<SP> = ({ t, o }) => (<Pandang cx={540} cy={1160} z={1.12}>
  <DuniaPagi t={t} tepi={<Sil L={MPAGI} c={[540, 1600]} w={TP}>{[0, 1, 2, 3].map((i) => <Warga key={i} t={t} i={i} />)}<UdinPagi t={t} /></Sil>} />
</Pandang>);
/** 90. dari belakang kerumunan warga, Udin kecil di kejauhan */
const S90: React.FC<SP> = ({ t, o }) => (<g>
  <Pandang cx={560} cy={1520} z={2.2}><DuniaPagi t={t} tepi={<Sil L={MPAGI} c={[560, 1600]} w={TP}><UdinPagi t={t} /></Sil>} /></Pandang>
  <Kabur b={10}><g>{[[120, 1.6], [420, 1.75], [860, 1.55]].map(([x, s], i) => <Orang3 key={i} x={x} y={2500 + i * 40} s={s} t={t} jenis="warga" dir={1} noleh={1} caping={i === 1} pose={GESTUR.tunggu} seed={40 + i} pendar={0} c="#080607" />)}</g></Kabur>
</g>);
/** 91. CU profil Udin: rambut memutih, mata kosong */
const S91: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_PAGI} lx={120} ly={800} r={1400} t={t} />
  <Kabur b={14}><Bambu t={t} x={900} y={1900} s={1.2} c="#5a5058" seed={11} n={7} /></Kabur>
  <Kabut t={t} y={1300} op={0.6} c="#f0e8e8" />
  <ProfilDekat3 x={640} y={980} s={1.05} t={t} jenis="udin" dir={-1} uban={1} kosong={1} tunduk={6} lirik={0.2} tepi={TP} c="#1a1618" />
</g>);
/** 92. ECU mata Udin yang kosong, iris pudar */
const S92: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_PAGI} lx={0} ly={700} r={1400} t={t} />
  <ProfilDekat3 x={1000} y={1300} s={2.3} t={t} jenis="udin" dir={-1} uban={1} kosong={1} tunduk={4} tepi={TP} c="#1a1618" />
</g>);
/** 93. seorang warga berjongkok di samping Udin */
const S93: React.FC<SP> = ({ t, o }) => {
  const u = sm(cl(ts_(o) / 1.4));
  return (<Pandang cx={560} cy={1560} z={3.0}>
    <DuniaPagi t={t} kabut={0.55} tepi={<Sil L={MPAGI} c={[560, 1600]} w={TP}><Warga t={t} i={1} x={440} duduk={u * 0.7} condong={6 + 14 * u} pose={GESTUR.tanya} /><UdinPagi t={t} /></Sil>} />
  </Pandang>);
};
/** 94. Udin pelan mengangkat tangan menunjuk ke dalam air */
const S94: React.FC<SP> = ({ t, o }) => {
  const u = sm(cl((ts_(o) - 0.3) / 1.2)), tunjuk: Pose = { ...GESTUR.tunjukJauh, angguk: mix(22, 0, u) };
  return (<Pandang cx={620} cy={1540} z={3.4}>
    <DuniaPagi t={t} kabut={0.55} tepi={<Sil L={MPAGI} c={[600, 1600]} w={TP}><Warga t={t} i={1} x={440} duduk={0.7} condong={20} pose={GESTUR.tunggu} /><UdinPagi t={t} pose={u > 0.1 ? tunjuk : GESTUR.pelukDiri} angguk={mix(22, 4, u)} /></Sil>} />
  </Pandang>);
};
/** 95. air kedung berkabut yang ditunjuk: tenang, gelap di tengah */
const S95: React.FC<SP> = ({ t, o }) => (<Pandang cx={660} cy={1150} z={2.4}>
  <DuniaPagi t={t} kabut={0.8} air={<Halo x={640} y={1250} rx={260} ry={60} c="#0a080a" op={0.5} />} />
</Pandang>);
/** 96. warga bertanya, kening berkerut */
const S96: React.FC<SP> = ({ t, o }) => (<g>
  <Pandang cx={480} cy={1520} z={3.6}><DuniaPagi t={t} kabut={0.5} tepi={<Sil L={MPAGI} c={[480, 1600]} w={TP}><Warga t={t} i={2} x={470} pose={GESTUR.tanya} condong={14} /></Sil>} /></Pandang>
</g>);
/** 97. CU Udin menangis tanpa suara, rambut putih */
const S97: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_PAGI} lx={1000} ly={800} r={1400} t={t} />
  <Kabut t={t} y={1200} op={0.6} c="#f0e8e8" />
  <Kabur b={6}><AirLubuk t={t} y0={1380} y1={H} lx={1000} tenang={1} warna={['#d8ccc8', '#6a6268', '#1a181c']} /></Kabur>
  <ProfilDekat3 x={460} y={1260} s={0.76} t={t} jenis="udin" dir={1} uban={1} kosong={0.7} tangis={1} tunduk={22} mulut={0.15} tepi={TP} c="#1a1618" />
</g>);
/** 98. MCU Udin berbicara pelan dengan kepala tertunduk */
const S98: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_PAGI} lx={MPAGI[0]} ly={MPAGI[1]} r={1400} t={t} />
  <Kabur b={10}><DuniaPagi t={t} kabut={0.8} /></Kabur>
  <Sil L={[100, 700]} c={[600, 1100]} w={TP} tb={7}><Orang3 x={620} y={2250} s={2.3} t={t} jenis="udin" dir={-1} duduk={1} kursi={-60} condong={14} angguk={24} uban={1} pose={GESTUR.pelukDiri} seed={4} pendar={0} /></Sil>
</g>);
/** 99. di dasar kedung: tujuh jasad terbalut kain melayang dalam gelap */
const S99: React.FC<SP> = ({ t, o }) => {
  const J: [number, number, number, number][] = [[200, 760, 0.3, -12], [430, 980, 0.36, 8], [680, 720, 0.28, 16], [880, 1020, 0.34, -6], [320, 1360, 0.42, 4], [620, 1300, 0.46, -10], [900, 1520, 0.4, 12]];
  return (<g>
    <rect width={W} height={H} fill="#050b0a" />
    <Halo x={560} y={900} rx={620} ry={900} c="#5a8478" op={0.35} />
    <Berkas pts={[[300, -100], [700, -100], [900, H], [100, H]]} c="#8aaaa0" op={0.2} t={t} />
    {J.map(([x, y, s, m], i) => <g key={i} opacity={mix(0.55, 1, (y - 700) / 820)}><JasadBalut x={x} y={y + 20 * sn(t * 0.6 + i)} t={t} s={s} miring={m + 4 * sn(t * 0.4 + i)} seed={i} tepi="#8aa8a0" /></g>)}
    <Gelembung x={540} y0={1800} y1={-50} t={t} n={12} sebar={400} s={1.2} seed={4} laju={0.5} />
    <rect width={W} height={H} fill="#0a2a22" opacity={0.22} />
  </g>);
};
/** 100. warga mencondongkan badan ke air */
const S100: React.FC<SP> = ({ t, o }) => (<Pandang cx={380} cy={1530} z={2.8}>
  <DuniaPagi t={t} kabut={0.6} tepi={<Sil L={MPAGI} c={[380, 1600]} w={TP}><Warga t={t} i={0} x={300} condong={mix(6, 30, sm(p_(o)))} pose={GESTUR.raih} /><Warga t={t} i={2} x={420} condong={18} pose={GESTUR.tutupMulut} /><UdinPagi t={t} /></Sil>} />
</Pandang>);
/** 101. riak kecil muncul sendiri di tengah air */
const S101: React.FC<SP> = ({ t, o }) => (<g>
  <AirLubuk t={t} y0={-100} y1={H} lx={200} terang={1} tenang={1} pusar={[540, 1000]} warna={['#c8bcb8', '#5a5258', '#121014']} api="#fff0d8" />
  <Kabut t={t} y={400} op={0.6} c="#f0e8e8" />
  <Riak x={540} y={1000} t={ts_(o)} t0={0.2} n={4} s={3} c="#f8f0f0" />
</g>);
/** 102. air gelap tanpa dasar, suara anak kecil (hening) */
const S102: React.FC<SP> = ({ t, o }) => (<g>
  <rect width={W} height={H} fill="#0a1613" />
  <Halo x={540} y={1250} rx={420} ry={760} c="#5a8a7c" op={0.4} />
  <Berkas pts={[[440, -100], [640, -100], [700, H], [380, H]]} c="#8aaaa0" op={0.22} t={t} />
  <Kabur b={8}><g opacity={0.3 + 0.6 * sm(p_(o))}><Orang3 x={540} y={1500} s={0.5} t={t} jenis="anakJ" dir={1} pose={GESTUR.diam} angguk={10} seed={2} pendar={0} c="#050c0a" /></g></Kabur>
  <Gelembung x={540} y0={1600} y1={-50} t={t} n={6} sebar={60} s={1.2} seed={8} laju={0.5} />
</g>);
/** 103. CU Udin menunduk, matanya turun ke kakinya (hening) */
const S103: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_PAGI} lx={120} ly={800} r={1400} t={t} />
  <Kabut t={t} y={1300} op={0.6} c="#f0e8e8" />
  <ProfilDekat3 x={660} y={940} s={1.15} t={t} jenis="udin" dir={-1} uban={1} kosong={0.6} belalak={sm(cl((ts_(o) - 0.6) / 0.4))} lirik={-0.2} tunduk={mix(4, 26, sm(cl(ts_(o) / 1.4)))} tepi={TP} c="#1a1618" />
</g>);
/** 104. kamera turun ke kaki telanjang Udin di lumpur basah */
const S104: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_PAGI} lx={200} ly={500} r={1400} t={t} />
  <Kabur b={8}><AirLubuk t={t} y0={300} y1={900} lx={200} tenang={1} warna={['#c8bcb8', '#5a5258', '#121014']} /></Kabur>
  <Lumpur t={t} y={900} lx={300} seed={15} gelembung={0.3} c="#2a2226" kilap="#e8dcd0" />
  <KakiLumpur x={540} y={1300} t={t} s={0.8} tepi={TP} />
</g>);
/** 105. KEJUT: tangan kecil pucat mencuat dari lumpur dan mencengkeram pergelangan kaki Udin, lalu gelap */
const S105: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), r = sm(cl(ts / 0.2)), n = sm(cl((ts - 0.1) / 0.35));
  return (<g>
    <Layar su={SU_PAGI} lx={200} ly={500} r={1400} t={t} />
    <Kabur b={8}><AirLubuk t={t} y0={300} y1={900} lx={200} tenang={1} warna={['#c8bcb8', '#5a5258', '#121014']} /></Kabur>
    {/* lebih dekat dari shot 104: pergelangan kaki kanan dan tangan yang keluar dari retakan */}
    <g transform="translate(560 1150) scale(1.9) translate(-700 -1180)">
    <Lumpur t={t} y={900} lx={300} seed={15} gelembung={0.3} c="#2a2226" kilap="#e8dcd0" retak={r} retakX={790} />
    <g transform={`translate(0 ${30 * n})`}><GenggamKaki x={684} y={1186} t={t} s={0.8} k={n} lapis="belakang" /></g>
    <KakiLumpur x={540} y={1300} t={t} s={0.8} tepi={TP} tarik={n} />
    <g transform={`translate(0 ${30 * n})`}><GenggamKaki x={684} y={1186} t={t} s={0.8} k={n} lapis="depan" tepi={TP} /></g>
    </g>
    <rect width={W} height={H} fill="#000" opacity={sm(cl((p_(o) - 0.7) / 0.3))} />
  </g>);
};

// ---------------- daftar shot, irama dan gerak kamera ----------------
type G = NonNullable<CeritaIrama['shots'][number]['gerak']>;
const dr = (x: number, y: number, z = 0.07): G => [{ jenis: 'dorong', ke: [x, y], z }];
const md = (x: number, y: number, z = 0.08): G => [{ jenis: 'mundur', dari: [x, y], z }];
const gg = (k = 0.5): G => [{ jenis: 'genggam', kuat: k }];
const SHOTS_KEDUNG3: CeritaIrama['shots'] = [
  { k: 0, set: 's1', cam: 'ECU DORONG', isi: 'Air hitam, bulan pecah, rambut melayang naik', gerak: dr(540, 1000, 0.08) },
  { k: 1, b: 1.2, set: 's2', cam: 'ESW MUNDUR', isi: 'ESW kedung malam, Udin di air, Jaka di batu, riak menyebar', gerak: md(560, 1300, 0.1) },
  { k: 1, b: 0.8, set: 's3', cam: 'WS GESER', isi: 'Bambu seberang bergoyang, riak merambat', gerak: [{ jenis: 'geser', dx: -40 }] },
  { k: 2, set: 's4', cam: 'MS GENGGAM', isi: 'Udin meronta di air', gerak: gg(1) },
  { k: 3, b: 1.1, set: 's5', cam: 'SISIP DORONG', isi: 'Garis air: tangan pucat di pergelangan Udin', gerak: dr(540, 1200, 0.08) },
  { k: 3, b: 0.9, set: 's6', cam: 'ECU KERAS', isi: 'ECU tangan pucat mencengkeram, gelembung', potong: 'keras', gerak: [{ jenis: 'getar', pada: 0.1, kuat: 4, lama: 0.5 }] },
  { k: 4, set: 's7', cam: 'CU', isi: 'CU Udin berteriak menoleh', gerak: gg(0.8) },
  { k: 5, b: 1.1, set: 's8', cam: 'BELAKANG DORONG', isi: 'Dari belakang Udin: Jaka di batu dekat obor', gerak: dr(320, 1150, 0.08) },
  { k: 5, b: 0.9, set: 's9', cam: 'CU TAHAN', isi: 'CU Jaka tersenyum, cahaya obor dari bawah', tahan: 0.6, gerak: dr(540, 900, 0.06) },
  { k: 6, set: 's10', cam: 'MS', isi: 'Udin mengulurkan tangan ke Jaka', gerak: gg(0.6) },
  { k: 7, set: 's11', cam: 'LOW', isi: 'Sudut rendah: Jaka menunduk, obor di belakang', gerak: dr(540, 900, 0.05) },
  { k: 8, b: 1, set: 's12', cam: 'BAHU', isi: 'Dari bahu Jaka melihat Udin di bawah', gerak: dr(700, 1300, 0.05) },
  { k: 8, b: 1, set: 's13', cam: 'CU', isi: 'CU Jaka berbicara, mata dingin', gerak: dr(700, 1000, 0.05) },
  { k: 9, set: 's14', cam: 'MS TAHAN', isi: 'Udin berhenti meronta, air diam', tahan: 0.5, gerak: dr(700, 1300, 0.05) },
  { k: 10, set: 's15', cam: 'CU HENING', isi: 'CU Udin pucat membelalak', hening: 0.8, gerak: [{ jenis: 'dorong', ke: [540, 950], z: 0.1, ease: 'lin' }] },
  { k: 11, set: 's16', cam: 'MCU', isi: 'Udin gemetar, telapak melarang', gerak: gg(0.7) },
  { k: 12, set: 's17', cam: 'LOW', isi: 'Jaka tertawa di batu, bulan besar', gerak: [{ jenis: 'genggam', kuat: 0.5 }, { jenis: 'miring', sudut: 2 }] },
  { k: 13, set: 's18', cam: 'CU', isi: 'CU Jaka condong ke depan', gerak: dr(560, 950, 0.08) },
  { k: 14, b: 1.1, set: 's19', cam: 'WS', isi: 'Permukaan air menjadi tenang, bulan utuh', gerak: md(540, 1250, 0.06) },
  { k: 14, b: 0.9, set: 's20', cam: 'SISIP', isi: 'Api obor padam jadi bara', gerak: dr(470, 1150, 0.08) },
  { k: 15, set: 's21', cam: 'WS TAHAN HENING', isi: 'Air kosong, gelembung terakhir', tahan: 0.8, hening: 1, gerak: [{ jenis: 'dorong', ke: [600, 1300], z: 0.05, ease: 'lin' }] },
  { k: 16, set: 's22', cam: 'ESW', isi: 'Cahaya kecil muncul di sela bambu', gerak: dr(300, 1100, 0.06) },
  { k: 17, b: 1.1, set: 's23', cam: 'LOW KEJUT', isi: 'KEJUT: ayah dari bawah, lampu terangkat', kejut: true, gerak: [{ jenis: 'hentak', pada: 0.05, z: 0.06 }] },
  { k: 17, b: 0.9, set: 's24', cam: 'ECU', isi: 'Lampu minyak berayun, api berkedip', gerak: dr(540, 900, 0.05) },
  { k: 18, set: 's25', cam: 'MS', isi: 'Udin di tepi menoleh ke belakang', gerak: gg(0.5) },
  { k: 19, b: 1.1, set: 's26', cam: 'FS GESER', isi: 'Ayah di antara bambu memegang lampu', gerak: [{ jenis: 'geser', dy: -50 }] },
  { k: 19, b: 0.9, set: 's27', cam: 'SISIP', isi: 'Bayangan panjang ayah di tanah', gerak: [{ jenis: 'geser', dx: 30 }] },
  { k: 20, set: 's28', cam: 'CU TAHAN', isi: 'CU wajah ayah, lampu dari bawah', tahan: 0.6, gerak: dr(450, 950, 0.07) },
  { k: 21, set: 's29', cam: 'MS', isi: 'Udin bertanya, telapak terbuka', gerak: gg(0.5) },
  { k: 22, set: 's30', cam: 'POV', isi: 'Pandangan ayah ke Udin dan Jaka', gerak: gg(0.7) },
  { k: 23, set: 's31', cam: 'FS IKUT', isi: 'Ayah berjalan mendekat, lampu berayun', gerak: gg(0.4) },
  { k: 24, set: 's32', cam: 'MCU DORONG', isi: 'MCU ayah, lampu dekat wajah', gerak: dr(540, 950, 0.08) },
  { k: 25, b: 1, set: 's33', cam: 'ECU', isi: 'Mata Jaka penuh benci', gerak: dr(540, 960, 0.06) },
  { k: 25, b: 1, set: 's34', cam: 'MS DUA', isi: 'Jaka dan ayah berhadapan', gerak: gg(0.4) },
  { k: 26, set: 's35', cam: 'BAHU', isi: 'Dari bahu ayah: Jaka bertanya', gerak: dr(330, 1170, 0.04) },
  { k: 27, set: 's36', cam: 'MS GETAR', isi: 'Ayah menunjuk membentak', gerak: [{ jenis: 'getar', pada: 0.3, kuat: 4, lama: 0.4 }] },
  { k: 28, b: 0.8, set: 's37', cam: 'MS', isi: 'Jaka berbicara', gerak: gg(0.5) },
  { k: 28, b: 1.2, set: 's38', cam: 'KENANGAN', isi: 'Kenangan: ayah menggandeng dua anak ke kedung', potong: 'fade', tahan: 0.4, gerak: md(600, 1400, 0.08) },
  { k: 29, set: 's39', cam: 'CU TAHAN HENING', isi: 'CU ayah diam, api berkedip', potong: 'fade', tahan: 0.7, hening: 0.8, gerak: dr(450, 950, 0.05) },
  { k: 30, set: 's40', cam: 'MCU', isi: 'Jaka gemetar menahan marah', gerak: gg(0.8) },
  { k: 31, b: 0.9, set: 's41', cam: 'CU', isi: 'Jaka berbicara dengan air mata', gerak: dr(540, 950, 0.05) },
  { k: 31, b: 1.1, set: 's42', cam: 'KENANGAN KERAS', isi: 'Kenangan: dua anak mendorong ibu dari batu', potong: 'keras', gerak: [{ jenis: 'getar', pada: 0.9, kuat: 4, lama: 0.4 }] },
  { k: 32, set: 's43', cam: 'CU', isi: 'CU Udin menjerit', gerak: gg(1) },
  { k: 33, set: 's44', cam: 'MS GETAR', isi: 'Udin menerjang ke arah Jaka', gerak: [{ jenis: 'getar', pada: 0.2, kuat: 5, lama: 0.5 }] },
  { k: 34, b: 0.7, set: 's45', cam: 'ECU KERAS', isi: 'Tangan ayah melepas lampu', potong: 'keras', gerak: dr(540, 900, 0.05) },
  { k: 34, b: 0.8, set: 's46', cam: 'SISIP GETAR', isi: 'Lampu jatuh, kaca pecah, minyak menyala', gerak: [{ jenis: 'getar', pada: 0.15, kuat: 6, lama: 0.5 }] },
  { k: 34, b: 1.1, set: 's47', cam: 'LOW', isi: 'Dari dekat lampu: tiga tokoh di atas', gerak: gg(0.5) },
  { k: 35, b: 1, set: 's48', cam: 'CU', isi: 'CU ayah berteriak', gerak: gg(0.8) },
  { k: 35, b: 1, set: 's49', cam: 'KENANGAN', isi: 'Kenangan: ibu menulis surat di bawah lampu', potong: 'fade', gerak: dr(540, 1100, 0.06) },
  { k: 36, set: 's50', cam: 'MS', isi: 'Udin berlutut menutup wajah', potong: 'fade', gerak: dr(800, 1560, 0.05) },
  { k: 37, b: 1, set: 's51', cam: 'CU', isi: 'CU Udin menangis', gerak: dr(560, 950, 0.06) },
  { k: 37, b: 1.2, set: 's52', cam: 'KENANGAN', isi: 'Kenangan: ayah menyuruh Udin kecil diam', potong: 'fade', gerak: dr(560, 1300, 0.06) },
  { k: 37, b: 1, set: 's53', cam: 'WS', isi: 'Tiga tokoh di dekat lampu yang jatuh', potong: 'fade', gerak: md(540, 1500, 0.06) },
  { k: 38, b: 0.9, set: 's54', cam: 'SISIP', isi: 'Gelembung naik, cahaya dingin', gerak: dr(540, 1000, 0.06) },
  { k: 38, b: 1.1, set: 's55', cam: 'BAWAH AIR HENING', isi: 'Di bawah air: wajah pucat dan rambut', hening: 0.7, gerak: [{ jenis: 'dorong', ke: [540, 1000], z: 0.08, ease: 'lin' }] },
  { k: 39, set: 's56', cam: 'SISIP', isi: 'Permukaan air bergetar oleh bisikan', gerak: [{ jenis: 'getar', pada: 0.1, kuat: 2, lama: 0.8 }] },
  { k: 40, set: 's57', cam: 'WS TAHAN', isi: 'Tiga siluet membeku', tahan: 0.6, gerak: dr(540, 1450, 0.04) },
  { k: 41, b: 1, set: 's58', cam: 'MS', isi: 'Ubun-ubun berambut basah naik dari air', gerak: dr(640, 1300, 0.05) },
  { k: 41, b: 1, set: 's59', cam: 'CU', isi: 'Dahi dan rambut basah, air mengalir', gerak: dr(640, 1300, 0.05) },
  { k: 42, set: 's60', cam: 'CU KEJUT', isi: 'KEJUT: wajah arwah ibu terangkat, mata membuka', kejut: true, gerak: [{ jenis: 'hentak', pada: 0.05, z: 0.08 }] },
  { k: 43, b: 1.1, set: 's61', cam: 'BELAKANG', isi: 'Dari belakang Udin: arwah setinggi pinggang', gerak: dr(620, 1250, 0.05) },
  { k: 43, b: 0.9, set: 's62', cam: 'ECU', isi: 'Mata arwah yang putih', gerak: [{ jenis: 'dorong', ke: [540, 1260], z: 0.08, ease: 'lin' }] },
  { k: 44, set: 's63', cam: 'MS GETAR', isi: 'Udin beringsut mundur di lumpur', gerak: [{ jenis: 'getar', pada: 0.1, kuat: 3, lama: 1 }] },
  { k: 45, set: 's64', cam: 'CU', isi: 'CU Udin menggeleng', gerak: gg(0.7) },
  { k: 46, set: 's65', cam: 'WS', isi: 'Arwah meluncur mendekat', gerak: dr(600, 1350, 0.08) },
  { k: 47, b: 1.2, set: 's66', cam: 'CU', isi: 'CU arwah berbicara', gerak: [{ jenis: 'dorong', ke: [540, 900], z: 0.08, ease: 'lin' }] },
  { k: 47, b: 0.8, set: 's67', cam: 'KENANGAN KERAS', isi: 'Kenangan: tangan kecil menekan tangan ibu', potong: 'keras', gerak: gg(0.8) },
  { k: 48, set: 's68', cam: 'CU', isi: 'CU Jaka membelalak', potong: 'keras', gerak: dr(300, 950, 0.06) },
  { k: 49, b: 1, set: 's69', cam: 'MS GETAR', isi: 'Jaka mencengkeram kerah Udin', gerak: [{ jenis: 'getar', pada: 0.4, kuat: 5, lama: 0.4 }] },
  { k: 49, b: 1, set: 's70', cam: 'CU', isi: 'CU Jaka berteriak', gerak: gg(0.9) },
  { k: 50, set: 's71', cam: 'LOW', isi: 'Udin memegang kepala, dari bawah', gerak: [{ jenis: 'genggam', kuat: 0.6 }, { jenis: 'miring', sudut: -2 }] },
  { k: 51, b: 1, set: 's72', cam: 'MS', isi: 'Udin berteriak membela diri', gerak: gg(0.7) },
  { k: 51, b: 1, set: 's73', cam: 'KENANGAN', isi: 'Kenangan: Udin kecil menangis sendirian', potong: 'fade', gerak: dr(640, 1550, 0.05) },
  { k: 52, set: 's74', cam: 'CU HENING', isi: 'CU arwah tersenyum', potong: 'fade', hening: 0.7, gerak: [{ jenis: 'dorong', ke: [540, 880], z: 0.08, ease: 'lin' }] },
  { k: 53, b: 1.4, set: 's75', cam: 'ECU', isi: 'Bibir arwah berbisik', gerak: dr(540, 1000, 0.04) },
  { k: 53, b: 1, set: 's76', cam: 'KENANGAN', isi: 'Udin dewasa di kedung saat hujan, melempar batu', potong: 'fade', gerak: md(420, 1500, 0.06) },
  { k: 53, b: 1, set: 's77', cam: 'KENANGAN', isi: 'Kemarau: Udin menusuk lumpur dengan galah', potong: 'fade', gerak: [{ jenis: 'geser', dx: 30 }] },
  { k: 53, b: 1, set: 's78', cam: 'KENANGAN', isi: 'Senja: Udin menoleh memastikan sepi', potong: 'fade', gerak: dr(560, 1500, 0.05) },
  { k: 54, b: 1.1, set: 's79', cam: 'WS KEJUT', isi: 'KEJUT: kedung bergolak', potong: 'keras', kejut: true, gerak: [{ jenis: 'getar', pada: 0.05, kuat: 6, lama: 0.8 }] },
  { k: 54, b: 0.9, set: 's80', cam: 'SISIP', isi: 'Gelembung besar pecah dekat lampu', gerak: gg(0.6) },
  { k: 55, b: 1.1, set: 's81', cam: 'WS', isi: 'Puluhan tangan pucat naik dari air', gerak: md(560, 1260, 0.08) },
  { k: 55, b: 0.9, set: 's82', cam: 'MS', isi: 'Hutan tangan, jari melengkung', gerak: dr(660, 1300, 0.05) },
  { k: 56, b: 1, set: 's83', cam: 'FS IKUT', isi: 'Ayah berlari, kamera ikut', gerak: gg(0.8) },
  { k: 56, b: 1, set: 's84', cam: 'MS GETAR', isi: 'Tangan pucat menarik kaki ayah, ia jatuh', gerak: [{ jenis: 'getar', pada: 0.4, kuat: 6, lama: 0.5 }] },
  { k: 57, set: 's85', cam: 'CU', isi: 'CU ayah berteriak, mencakar lumpur', gerak: gg(1) },
  { k: 58, b: 1.1, set: 's86', cam: 'MS', isi: 'Ayah ditarik ke air, tinggal tangan', gerak: dr(360, 1400, 0.05) },
  { k: 58, b: 0.9, set: 's87', cam: 'WS', isi: 'Permukaan menutup, gelembung terakhir', gerak: md(400, 1400, 0.05) },
  { k: 59, set: 's88', cam: 'ECU', isi: 'Wajah arwah setengah di air berbisik, lalu gelap', gerak: [{ jenis: 'dorong', ke: [540, 950], z: 0.1, ease: 'lin' }] },
  { k: 60, b: 1.1, set: 's89', cam: 'ESW', isi: 'Pagi berkabut: warga di tepi, Udin duduk sendirian', potong: 'gelap', gerak: md(540, 1300, 0.06) },
  { k: 60, b: 0.9, set: 's90', cam: 'BELAKANG', isi: 'Dari belakang warga ke arah Udin', gerak: dr(560, 1500, 0.05) },
  { k: 61, b: 1.1, set: 's91', cam: 'CU', isi: 'CU profil Udin, rambut putih, mata kosong', gerak: dr(600, 950, 0.06) },
  { k: 61, b: 0.9, set: 's92', cam: 'ECU', isi: 'Mata Udin yang kosong', gerak: [{ jenis: 'dorong', ke: [800, 1100], z: 0.06, ease: 'lin' }] },
  { k: 62, b: 1, set: 's93', cam: 'MS', isi: 'Warga berjongkok di samping Udin', gerak: gg(0.4) },
  { k: 62, b: 1, set: 's94', cam: 'MS', isi: 'Udin pelan menunjuk ke air', gerak: dr(620, 1500, 0.04) },
  { k: 63, set: 's95', cam: 'WS', isi: 'Air berkabut yang ditunjuk', gerak: dr(660, 1200, 0.06) },
  { k: 64, set: 's96', cam: 'MS', isi: 'Warga bertanya', gerak: gg(0.4) },
  { k: 65, set: 's97', cam: 'CU', isi: 'CU Udin menangis tanpa suara', gerak: dr(400, 950, 0.05) },
  { k: 66, b: 0.9, set: 's98', cam: 'MCU', isi: 'Udin berbicara pelan, tertunduk', gerak: dr(600, 1100, 0.04) },
  { k: 66, b: 1.1, set: 's99', cam: 'BAWAH AIR GESER TAHAN', isi: 'Di dasar kedung: tujuh jasad terbalut kain', tahan: 0.6, gerak: [{ jenis: 'geser', dx: -60 }] },
  { k: 67, b: 1, set: 's100', cam: 'MS', isi: 'Warga condong ke air', gerak: gg(0.4) },
  { k: 67, b: 1, set: 's101', cam: 'SISIP', isi: 'Riak kecil muncul sendiri', gerak: dr(540, 1000, 0.05) },
  { k: 68, set: 's102', cam: 'BAWAH AIR HENING', isi: 'Air gelap, bayang anak kecil di kedalaman', hening: 0.8, gerak: [{ jenis: 'dorong', ke: [540, 1300], z: 0.08, ease: 'lin' }] },
  { k: 69, set: 's103', cam: 'CU TAHAN HENING', isi: 'CU Udin membeku, mata turun', tahan: 0.6, hening: 0.6, gerak: dr(660, 950, 0.05) },
  { k: 70, b: 1.3, set: 's104', cam: 'SISIP TURUN', isi: 'Kamera turun ke kaki Udin di lumpur', gerak: [{ jenis: 'geser', dy: 80 }] },
  { k: 70, b: 0.8, set: 's105', cam: 'SISIP KEJUT', isi: 'KEJUT: tangan anak pucat mencengkeram kaki Udin, lalu gelap', kejut: true, gerak: [{ jenis: 'getar', pada: 0.1, kuat: 5, lama: 0.5 }] },
];
// Kamera irama menaruh titik fokus dorong/mundur di tengah layar. Set sudah membingkai tokohnya sendiri,
// jadi titik fokus hanya ditarik sedikit ke arah tokoh (25%) supaya gambar tidak bergeser jauh dan tidak terpotong zoom aman.
const fokus = (p: [number, number]): [number, number] => [540 + (p[0] - 540) * 0.25, 960 + (p[1] - 960) * 0.25];
SHOTS_KEDUNG3.forEach((sh) => {
  sh.gerak = (sh.gerak ?? []).map((g) => g.jenis === 'dorong' ? { ...g, ke: fokus(g.ke), pusat: g.pusat ?? 0 } : g.jenis === 'mundur' ? { ...g, dari: fokus(g.dari), pusat: g.pusat ?? 0 } : g);
});

/** framing tiap shot (urut), dipakai cek framing */
const bk = (ukuran: Bingkai['ukuran'], sudut: Bingkai['sudut'], subjek: string, tempat: string): Bingkai => ({ ukuran, sudut, subjek, tempat });
export const BINGKAI_KEDUNG3: Bingkai[] = [
  bk('ECU', 'atas', 'air', 'kedung'), bk('ESW', 'mata', 'kedung', 'kedung'), bk('WS', 'mata', 'seberang', 'kedung'), bk('WS', 'mata', 'udin', 'kedung'),
  bk('SISIP', 'mata', 'kaki', 'kedung'), bk('ECU', 'mata', 'tangan', 'bawahair'), bk('CU', 'profil', 'udin', 'kedung'), bk('FS', 'belakang', 'jaka', 'kedung'),
  bk('CU', 'rendah', 'jaka', 'kedung'), bk('MS', 'tinggi', 'udin', 'kedung'), bk('FS', 'rendah', 'jaka', 'kedung'), bk('MS', 'bahu', 'udin', 'kedung'),
  bk('CU', 'profil', 'jaka', 'kedung'), bk('WS', 'mata', 'udin', 'kedung'), bk('CU', 'mata', 'udin', 'kedung'), bk('MCU', 'mata', 'udin', 'kedung'),
  bk('FS', 'rendah', 'jaka', 'kedung'), bk('CU', 'mata', 'jaka', 'kedung'), bk('WS', 'tinggi', 'air', 'kedung'), bk('SISIP', 'mata', 'obor', 'kedung'),
  bk('WS', 'atas', 'air', 'kedung'), bk('ESW', 'belakang', 'bambu', 'kedung'), bk('FS', 'rendah', 'ayah', 'kedung'), bk('ECU', 'mata', 'lampu', 'kedung'),
  bk('MCU', 'profil', 'udin', 'kedung'), bk('WS', 'mata', 'ayah', 'bambu'), bk('SISIP', 'atas', 'bayangan', 'kedung'), bk('CU', 'profil', 'ayah', 'kedung'),
  bk('MS', 'profil', 'udin', 'kedung'), bk('WS', 'pov', 'udin', 'kedung'), bk('FS', 'mata', 'ayah', 'kedung'), bk('MCU', 'mata', 'ayah', 'kedung'),
  bk('ECU', 'mata', 'jaka', 'kedung'), bk('MS', 'profil', 'dua', 'kedung'), bk('MS', 'bahu', 'jaka', 'kedung'), bk('MS', 'rendah', 'ayah', 'kedung'),
  bk('MS', 'mata', 'jaka', 'kedung'), bk('WS', 'mata', 'kenangan', 'kenangan'), bk('CU', 'rendah', 'ayah', 'kedung'), bk('MCU', 'mata', 'jaka', 'kedung'),
  bk('MCU', 'rendah', 'jaka', 'kedung'), bk('WS', 'mata', 'kenangan', 'kenangan'), bk('MCU', 'bahu', 'udin', 'kedung'), bk('FS', 'mata', 'udin', 'kedung'),
  bk('ECU', 'mata', 'tangan', 'kedung'), bk('SISIP', 'tinggi', 'lampu', 'kedung'), bk('FS', 'rendah', 'tiga', 'kedung'), bk('CU', 'rendah', 'ayah', 'kedung'),
  bk('MS', 'mata', 'kenangan', 'rumah'), bk('FS', 'mata', 'udin', 'lumpur'), bk('CU', 'tinggi', 'udin', 'kedung'), bk('MS', 'mata', 'kenangan', 'kenangan'),
  bk('WS', 'mata', 'tiga', 'kedung'), bk('SISIP', 'mata', 'air', 'kedung'), bk('MS', 'mata', 'arwah', 'bawahair'), bk('SISIP', 'mata', 'air', 'kedung'),
  bk('WS', 'mata', 'tiga', 'kedung'), bk('MS', 'mata', 'arwah', 'kedung'), bk('MCU', 'mata', 'arwah', 'kedung'), bk('CU', 'rendah', 'arwah', 'kedung'),
  bk('FS', 'belakang', 'arwah', 'kedung'), bk('ECU', 'mata', 'arwah', 'kedung'), bk('MS', 'tinggi', 'udin', 'kedung'), bk('ECU', 'mata', 'udin', 'kedung'),
  bk('WS', 'mata', 'arwah', 'kedung'), bk('MCU', 'mata', 'arwah', 'kedung'), bk('SISIP', 'atas', 'kenangan', 'kenangan'), bk('ECU', 'mata', 'jaka', 'kedung'),
  bk('MS', 'mata', 'dua', 'kedung'), bk('CU', 'profil', 'jaka', 'kedung'), bk('FS', 'rendah', 'udin', 'kedung'), bk('MS', 'mata', 'udin', 'kedung'),
  bk('ESW', 'mata', 'kenangan', 'kenangan'), bk('CU', 'rendah', 'arwah', 'kedung'), bk('ECU', 'mata', 'mulut', 'kedung'), bk('FS', 'mata', 'kenangan', 'kenangan'),
  bk('FS', 'tinggi', 'kenangan', 'kenangan'), bk('FS', 'rendah', 'kenangan', 'kenangan'), bk('WS', 'mata', 'kedung', 'kedung'), bk('SISIP', 'atas', 'air', 'kedung'),
  bk('WS', 'mata', 'tangan', 'kedung'), bk('MS', 'mata', 'tangan', 'kedung'), bk('FS', 'mata', 'ayah', 'kedung'), bk('MS', 'rendah', 'ayah', 'kedung'),
  bk('CU', 'profil', 'ayah', 'lumpur'), bk('MS', 'mata', 'tangan', 'kedung'), bk('WS', 'mata', 'air', 'kedung'), bk('CU', 'mata', 'arwah', 'kedung'),
  bk('ESW', 'mata', 'kedung', 'pagi'), bk('WS', 'belakang', 'udin', 'pagi'), bk('CU', 'profil', 'udin', 'pagi'), bk('ECU', 'profil', 'udin', 'pagi'),
  bk('MS', 'mata', 'dua', 'pagi'), bk('FS', 'profil', 'udin', 'pagi'), bk('WS', 'mata', 'air', 'pagi'), bk('MS', 'mata', 'warga', 'pagi'),
  bk('MCU', 'tinggi', 'udin', 'pagi'), bk('MCU', 'mata', 'udin', 'pagi'), bk('WS', 'mata', 'jasad', 'bawahair'), bk('FS', 'mata', 'warga', 'pagi'),
  bk('SISIP', 'atas', 'air', 'pagi'), bk('MS', 'mata', 'anak', 'bawahair'), bk('CU', 'mata', 'udin', 'pagi'), bk('SISIP', 'tinggi', 'kaki', 'pagi'),
  bk('SISIP', 'tinggi', 'tangan', 'pagi'),
];

/** kejadian suara latar per shot (shot ke-n, detik di dalam shot). Tanpa bunyi langkah. */
export const SUARA_KEDUNG3 = {
  kejadian: [
    { shot: 1, t: 0.1, jenis: 'gelembung' }, { shot: 2, t: 0.2, jenis: 'ciprat' }, { shot: 4, t: 0.1, jenis: 'ciprat' }, { shot: 4, t: 0.9, jenis: 'ciprat' },
    { shot: 6, t: 0.05, jenis: 'hentak' }, { shot: 6, t: 0.2, jenis: 'gelembung' }, { shot: 10, t: 0.3, jenis: 'ciprat' }, { shot: 17, t: 0.1, jenis: 'tawa' },
    { shot: 20, t: 0.3, jenis: 'apiPadam' }, { shot: 21, t: 0.4, jenis: 'gelembung' }, { shot: 23, t: 0.05, jenis: 'kejut' }, { shot: 24, t: 0.1, jenis: 'derit' },
    { shot: 36, t: 0.3, jenis: 'hentak' }, { shot: 42, t: 0.9, jenis: 'ceburBesar' }, { shot: 44, t: 0.2, jenis: 'ciprat' },
    { shot: 45, t: 0.3, jenis: 'lepas' }, { shot: 46, t: 0.15, jenis: 'kacaPecah' }, { shot: 46, t: 0.3, jenis: 'apiMenyala' },
    { shot: 54, t: 0.1, jenis: 'gelembung' }, { shot: 56, t: 0.1, jenis: 'bisik' }, { shot: 58, t: 0.2, jenis: 'airNaik' }, { shot: 60, t: 0.05, jenis: 'kejut' },
    { shot: 65, t: 0.1, jenis: 'airNaik' }, { shot: 67, t: 0.05, jenis: 'hentak' }, { shot: 67, t: 0.1, jenis: 'gelembung' }, { shot: 69, t: 0.4, jenis: 'hentak' },
    { shot: 76, t: 0.1, jenis: 'hujan' }, { shot: 76, t: 0.9, jenis: 'ciprat' }, { shot: 79, t: 0.05, jenis: 'kejut' }, { shot: 79, t: 0.1, jenis: 'golak' },
    { shot: 80, t: 0.2, jenis: 'gelembung' }, { shot: 81, t: 0.2, jenis: 'airNaik' }, { shot: 84, t: 0.4, jenis: 'hentak' }, { shot: 84, t: 0.75, jenis: 'jatuhLumpur' },
    { shot: 86, t: 0.2, jenis: 'ceburBesar' }, { shot: 87, t: 0.2, jenis: 'gelembung' }, { shot: 88, t: 0.2, jenis: 'bisik' },
    { shot: 89, t: 0.1, jenis: 'pagi' }, { shot: 101, t: 0.2, jenis: 'riak' }, { shot: 102, t: 0.2, jenis: 'tawaAnak' }, { shot: 104, t: 0.3, jenis: 'lumpur' },
    { shot: 105, t: 0.05, jenis: 'kejut' }, { shot: 105, t: 0.1, jenis: 'lumpur' },
  ],
};

export const KEDUNG3: CeritaIrama = {
  id: 'Kedung3', judul: 'Kedung 3', bagian: 'Rahasia yang dikubur di dasar kedung', audio: 'vo/kedung3-campur.mp3', judulAtas: true, ekor: 2.2,
  kalimat: KALIMAT_KEDUNG3, label: { Jaka: 'JAKA', Udin: 'UDIN', Ayah: 'AYAH', Warga: 'WARGA' }, gaib: ['Suara', 'Anak'],
  shots: SHOTS_KEDUNG3,
  sets: { s1: S1, s2: S2, s3: S3, s4: S4, s5: S5, s6: S6, s7: S7, s8: S8, s9: S9, s10: S10, s11: S11, s12: S12, s13: S13, s14: S14, s15: S15, s16: S16, s17: S17, s18: S18, s19: S19, s20: S20, s21: S21, s22: S22, s23: S23, s24: S24, s25: S25, s26: S26, s27: S27, s28: S28, s29: S29, s30: S30, s31: S31, s32: S32, s33: S33, s34: S34, s35: S35, s36: S36, s37: S37, s38: S38, s39: S39, s40: S40, s41: S41, s42: S42, s43: S43, s44: S44, s45: S45, s46: S46, s47: S47, s48: S48, s49: S49, s50: S50, s51: S51, s52: S52, s53: S53, s54: S54, s55: S55, s56: S56, s57: S57, s58: S58, s59: S59, s60: S60, s61: S61, s62: S62, s63: S63, s64: S64, s65: S65, s66: S66, s67: S67, s68: S68, s69: S69, s70: S70, s71: S71, s72: S72, s73: S73, s74: S74, s75: S75, s76: S76, s77: S77, s78: S78, s79: S79, s80: S80, s81: S81, s82: S82, s83: S83, s84: S84, s85: S85, s86: S86, s87: S87, s88: S88, s89: S89, s90: S90, s91: S91, s92: S92, s93: S93, s94: S94, s95: S95, s96: S96, s97: S97, s98: S98, s99: S99, s100: S100, s101: S101, s102: S102, s103: S103, s104: S104, s105: S105 },
};
