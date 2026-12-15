import React from 'react';
import type { SP } from '../tipe';
import { W, H, mix, sm, cl, sn, R, uid } from '../visual/alat';
import { Layar, Pendar, Siluet, BayangDinding, BayangLantai, Kabur, Halo } from '../visual/cahaya';
import { GESTUR, Tangan, jalankanGestur, mulutBicara, type Pose } from '../visual/gestur';
import type { CeritaIrama } from '../irama/irama';
import { KALIMAT_TELEPON } from './kalimat';
import { HITAM, SU_SENTER, SU_DESA, SU_DALAM, SU_GAIB, halus, gumpal, LangitMalam, RumpunBambu, Pisang, Beringin, BatuMalam, AirMalam, Riak, Gelembung, Tetes, KabutMalam, Ilalang, TanahDepan, Sawah, Kunang, BerkasSenter, Kamboja } from './alam';
import { Cempor, Gedek, Balai, HP, Tirai, RumahPanggung, AmbangPintu, Makam, Senter } from './rumah';
import { Sosok, SosokDepan, titikTangan, POSE_SENTER, POSE_SENTER_TINGGI, POSE_OBOR, POSE_TELEPON, POSE_PANGGIL, POSE_PELUK_LUTUT, POSE_TERTAWA } from './tokoh';
import { WajahLaki, Profil, WajahIbuJaka, WajahIbuUdin, TanganAir } from './wajah';

// VIDEO: "Kedung 2: Telepon dari Jaka". Semua tokoh, tempat dan benda baru (folder telepon/).
// Satu sumber cahaya hangat per tempat: obor warga (desa), lampu cempor (rumah Udin), lentera (makam), senter Udin (kedung).
// Storyboard per kalimat: docs/storyboard-telepon-kedung.md (71 shot).

type Pt = [number, number];
const TEPI = '#ffd89a', TEPI_C = '#ffc27a';
const ts_ = (o: SP['o']) => (o._ts ?? 0) as number;
const dur_ = (o: SP['o']) => (o._dur ?? 1) as number;
/** mulut bergerak selama shot (dialog), dari a detik sampai (dur + b) */
const bicara = (o: SP['o'], a = 0.12, b = -0.2, seed = 0) => mulutBicara(ts_(o), [[a, dur_(o) + b]], seed);

/** kamera dunia: titik (cx, cy) tampil di tengah layar dengan zoom z */
const Lihat: React.FC<{ cx: number; cy: number; z: number; children: React.ReactNode }> = ({ cx, cy, z, children }) =>
  <g transform={`translate(${W / 2} ${H / 2}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>;

/** nada kenangan baru: sepia kehijauan pudar, goresan film, vinyet gelap */
const Sepia: React.FC<{ t: number; children: React.ReactNode }> = ({ t, children }) => {
  const id = uid('sp');
  return (<g>
    <defs><filter id={id} x="0" y="0" width={W} height={H} filterUnits="userSpaceOnUse"><feColorMatrix type="matrix" values="0.45 0.52 0.12 0 0.04  0.38 0.48 0.1 0 0.03  0.27 0.36 0.08 0 0.01  0 0 0 1 0" /></filter>
      <radialGradient id={id + 'v'} cx="0.5" cy="0.42" r="0.7"><stop offset="0.5" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#140c06" stopOpacity={0.9} /></radialGradient></defs>
    <g filter={`url(#${id})`}>{children}</g>
    <rect width={W} height={H} fill={`url(#${id}v)`} />
    {Array.from({ length: 3 }, (_, i) => { const x = (R(Math.floor(t * 8), i) * W); return <rect key={i} x={x} y={0} width={1.5} height={H} fill="#f0e0c0" opacity={0.12 * R(Math.floor(t * 8), i + 5)} />; })}
    <rect width={W} height={H} fill="#e8d0a0" opacity={0.05 + 0.02 * sn(t * 23)} />
  </g>);
};

// =====================================================================================
// DUNIA KEDUNG MALAM (cahaya: senter Udin). Dunia 1080x1920: air mulai y 1000, batu Jaka (620, 1250), tepi dekat y > 1500.
// =====================================================================================
const BATU_JAKA: Pt = [610, 1262];
const HANTU: Pt = [800, 1088];
const DuniaKedung: React.FC<{ t: number; lx: number; ly: number; r?: number; golak?: number; kabut?: number; tengah?: React.ReactNode; depan?: React.ReactNode; hantu?: React.ReactNode; refl?: number; bulan?: boolean; batuJaka?: boolean; angin?: number }> = ({ t, lx, ly, r = 1250, golak = 0, kabut = 0.5, tengah, depan, hantu, refl = 1, bulan = true, batuJaka = true, angin = 0.25 }) => (<g>
  <LangitMalam su={SU_SENTER} lx={lx} ly={ly} r={r} t={t} bulan={bulan ? [880, 330, 40] : null} bintang={0.4} awan={0.35} seed={3} />
  {/* tepi seberang: bambu, beringin, semak */}
  <g fill="#22161c">
    <path d={halus([[-200, 1010], [-100, 930], [80, 950], [240, 900], [420, 960], [600, 930], [760, 950], [940, 900], [1280, 960], [1280, 1040], [-200, 1040]])} />
  </g>
  <RumpunBambu x={90} y={1000} s={0.62} t={t} c="#1e141a" seed={4} condong={0.9} kuat={angin} />
  <RumpunBambu x={430} y={990} s={0.4} t={t} c="#24181e" seed={9} n={6} condong={-0.4} kuat={angin} />
  <Beringin x={990} y={1005} s={0.62} t={t} c="#1c1218" seed={2} sisi={-1} />
  <AirMalam t={t} y0={995} lx={lx} terang={refl} golak={golak} seed={2} />
  <KabutMalam t={t} y={1010} op={kabut} c="#e0c0a8" />
  {hantu}
  {batuJaka && <BatuMalam x={BATU_JAKA[0]} y={BATU_JAKA[1] + 18} w={330} h={92} lx={lx} ly={ly + 300} seed={5} />}
  <BatuMalam x={980} y={1300} w={260} h={70} lx={lx} ly={ly + 300} seed={8} />
  <Riak x={BATU_JAKA[0]} y={BATU_JAKA[1] + 18} t={t} ulang={2.6} s={0.5} op={0.35} />
  {tengah}
  <KabutMalam t={t} y={1330} op={kabut * 0.55} c="#d8b8a8" seed={5} laju={1.3} />
  {/* tepi dekat: batu besar dan tanah berilalang */}
  <path d={halus([[-200, 1560], [120, 1500], [360, 1540], [520, 1600], [700, 1640], [1300, 1660], [1300, 2200], [-200, 2200]])} fill="#0c0608" />
  <BatuMalam x={250} y={1590} w={520} h={150} lx={lx} ly={ly} seed={11} c="#120a0c" />
  <Ilalang x0={-60} x1={W + 60} y={1650} t={t} h={150} n={40} c="#070304" seed={6} kuat={angin} />
  {depan}
</g>);

/** hantu berdiri di atas air dengan riak di kakinya */
const HantuAir: React.FC<{ t: number; x?: number; y?: number; s?: number; angkat?: number; wajah?: React.ReactNode; angin?: number; lx: number; ly: number }> = ({ t, x = HANTU[0], y = HANTU[1], s = 0.16, angkat = 0, wajah, angin = 1, lx, ly }) => (<g>
  <Riak x={x} y={y} t={t} ulang={2.2} s={s * 2.4} op={0.5} />
  <ellipse cx={x} cy={y + 4} rx={60 * s * 6} ry={8 * s * 6} fill="#000" opacity={0.25} />
  <Siluet cx={x} cy={y - 500 * s} lx={lx} ly={ly} warna="#f0e6d0" tebal={3} kuat={0.7}>
    <Sosok x={x} y={y} s={s} t={t} dir={-1} jenis="hantu" angkat={angkat} pose={GESTUR.diam} basah={1} wajah={wajah} angin={angin} seed={4} />
  </Siluet>
  {/* pantulan terbalik di air */}
  <g opacity={0.22} transform={`translate(0 ${2 * y}) scale(1 -1)`}><Sosok x={x} y={y} s={s} t={t} dir={-1} jenis="hantu" angkat={angkat} basah={1} angin={angin} seed={4} c="#2a2228" /></g>
</g>);

// =====================================================================================
// DESA MALAM (cahaya: obor warga)
// =====================================================================================
/** 1. ESW sawah malam, barisan warga kecil berobor menyisir pematang, satu memanggil */
const S1: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), ox = 520 + 30 * ts;
  return (<g>
    <LangitMalam su={SU_DESA} lx={ox} ly={1080} r={1300} t={t} bulan={[200, 380, 34]} bintang={0.6} />
    {/* desa jauh: deret rumah dan pohon */}
    <g fill="#2a161a">
      {Array.from({ length: 9 }, (_, i) => { const x = -60 + i * 150 + 40 * R(i, 2), h = 60 + 30 * R(i, 3); return <path key={i} d={`M ${x} 1040 L ${x} ${1040 - h} L ${x + 50} ${1040 - h - 40} L ${x + 100} ${1040 - h} L ${x + 100} 1040 Z`} />; })}
      {Array.from({ length: 12 }, (_, i) => <path key={`p${i}`} d={halus(gumpal(-40 + i * 100, 990, 70, 60, 10, i + 4, 0.3))} />)}
    </g>
    {[[180, 1010], [760, 1020]].map(([x, y], i) => <rect key={i} x={x} y={y - 22} width={14} height={14} fill="#ffb060" opacity={0.7} />)}
    <RumpunBambu x={1000} y={1060} s={0.55} t={t} c="#1a0e10" seed={7} condong={-0.8} />
    <Sawah t={t} y0={1050} y1={1720} lx={ox} seed={3} c="#0e0608" />
    <Siluet cx={540} cy={1150} lx={ox} ly={1080} warna={TEPI_C} tebal={2.5}>
      {[0, 1, 2, 3, 4].map((i) => { const x = 220 + i * 120 + 40 * ts * 0.6, panggil = i === 2;
        return <Sosok key={i} x={x} y={1190 + 4 * sn(i)} s={0.12} t={t} dir={1} jenis="warga" jarak={x * 2} henti={panggil ? 1 : 0} bawa={panggil ? null : 'obor'} pose={panggil ? POSE_PANGGIL : POSE_OBOR} pendar={0.55} seed={i * 5} />; })}
    </Siluet>
    {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={220 + i * 120 + 40 * ts * 0.6 + (i > 1 ? 120 : 0) + 30} cy={1210} rx={60} ry={10} fill="#ffb060" opacity={0.25} />)}
    <TanahDepan y={1740} t={t} c="#060203" seed={4} />
  </g>);
};
/** 2. Kenangan: dari dalam rumah Jaka, tiga perempuan berwajah sama di ambang pintu */
const S2: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), lx = 240, ly = 900;
  return (<Sepia t={t}><g>
    <Gedek lx={lx} ly={ly} t={t} tiang={[60]} seed={2} />
    {/* malam di luar pintu: langit pucat */}
    <rect x={380} y={560} width={460} height={860} fill="#5a4a50" />
    <rect x={380} y={560} width={460} height={860} fill="#c8a888" opacity={0.35} />
    <KabutMalam t={t} y={1250} op={0.5} c="#d8c8b8" />
    <Siluet cx={610} cy={1100} lx={lx} ly={ly} warna={TEPI_C} tebal={4}>
      {[0, 1, 2].map((i) => <Sosok key={i} x={480 + i * 130} y={1420} s={0.62 - i * 0.02} t={t} dir={-1} jenis="kembar" pose={jalankanGestur([[0, 'diam']], t + i * 0.7, { seed: i })} angguk={6 + 4 * sn(t * 0.6 + i)} seed={3} />)}
    </Siluet>
    <AmbangPintu x={380} y={1420} w={460} h={860} buka={1} t={t} c="#0c0604" />
    <Cempor x={lx} y={980} s={0.9} t={t} angin={0.4 * sn(t * 1.3)} />
    <rect x={120} y={980} width={240} height={18} fill={HITAM} />
    <BayangLantai x={610} y={1420} lx={lx} panjang={1.2} op={0.5}><rect x={460} y={1000} width={300} height={420} /></BayangLantai>
    {/* Jaka dari belakang, besar di depan kiri */}
    <SosokDepan x={210 - 10 * ts} y={2050} s={1.25} t={t} jenis="jaka" belakang />
  </g></Sepia>);
};

// =====================================================================================
// RUMAH UDIN (cahaya: lampu cempor)
// =====================================================================================
/** 3. ESW rumah panggung Udin di antara pisang dan bambu, satu jendela menyala */
const S3: React.FC<SP> = ({ t }) => (<g>
  <LangitMalam su={SU_DESA} lx={700} ly={900} r={1250} t={t} bulan={[220, 320, 38]} bintang={0.7} />
  <g fill="#1e1014">{Array.from({ length: 10 }, (_, i) => <path key={i} d={halus(gumpal(-60 + i * 130, 1120, 90, 90, 10, i + 9, 0.3))} />)}</g>
  <RumpunBambu x={1010} y={1340} s={0.75} t={t} c="#140a0c" seed={12} condong={-0.7} />
  <RumahPanggung x={520} y={1330} s={0.82} t={t} jendela={1} />
  <Pisang x={110} y={1360} s={0.9} t={t} c="#100608" seed={3} />
  <Kunang t={t} x={100} y={1150} w={880} h={260} n={9} seed={2} />
  <path d={halus([[-200, 1330], [400, 1320], [1300, 1340], [1300, 2100], [-200, 2100]])} fill="#0a0406" />
  <Ilalang x0={-40} x1={W + 40} y={1360} t={t} h={110} n={36} c="#0a0406" seed={3} />
  <TanahDepan y={1720} t={t} c="#050203" seed={9} />
</g>);

/** kamar Udin: dinding gedek, balai, cempor; anak = isi tambahan */
const LX_K = 770, LY_K = 1200;
const Kamar: React.FC<{ t: number; children?: React.ReactNode; redup?: number; angin?: number; tirai?: boolean }> = ({ t, children, redup = 0, angin = 0, tirai = true }) => (<g>
  <Gedek lx={LX_K} ly={LY_K - 160} t={t} tiang={[70, 1020]} r={1150 * (1 - 0.25 * redup)} />
  {tirai && <Tirai x={180} y={520} w={250} h={760} t={t} c="#2a0e08" lx={LX_K} />}
  {children}
</g>);
/** 4. MS Udin duduk di balai dekat cempor, HP bergetar di tikar */
const S4: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), lirik = sm(cl((ts - 0.6) / 0.5));
  const ud = { x: 430, y: 1560, s: 0.62, t, jenis: 'udin' as const, duduk: 1, kursi: 300, pose: GESTUR.tunggu, angguk: 10 * lirik, seed: 2 };
  return (<Kamar t={t}>
    <BayangDinding lx={LX_K} ly={LY_K} m={1.8} op={0.5}><Sosok {...ud} /></BayangDinding>
    <Balai x={150} y={1420} w={840} lx={LX_K} />
    <Siluet cx={430} cy={1250} lx={LX_K} ly={LY_K} warna={TEPI_C} tebal={5}><Sosok {...ud} /></Siluet>
    <Cempor x={LX_K} y={1385} s={1.05} t={t} />
    <HP x={630} y={1378} s={0.3} rot={-84} t={t} layar="panggil" getar={1} />
  </Kamar>);
};
/** 5. Sisip HP di tikar: "JAKA memanggil", bergetar, cempor kabur di belakang */
const S5: React.FC<SP> = ({ t }) => (<g>
  <rect width={W} height={H} fill="#2a120a" />
  {/* tikar pandan dari dekat */}
  {Array.from({ length: 40 }, (_, i) => <path key={i} d={`M -100 ${i * 52} L ${W + 100} ${i * 52 + 120}`} stroke="#5a3418" strokeWidth={24} opacity={0.55} />)}
  {Array.from({ length: 40 }, (_, i) => <path key={`b${i}`} d={`M -100 ${i * 52 + 26} L ${W + 100} ${i * 52 + 146}`} stroke="#140804" strokeWidth={3} opacity={0.6} />)}
  <Kabur b={28}><Cempor x={880} y={620} s={2.2} t={t} /></Kabur>
  <Pendar x={880} y={400} r={900} c="#ffa050" t={t} op={0.6} />
  <ellipse cx={560} cy={1060} rx={360} ry={90} fill="#000" opacity={0.5} />
  <HP x={540} y={900} s={1.55} rot={-10} t={t} layar="panggil" getar={1} />
</g>);
/** 6. CU tangan gemetar meraih HP */
const S6: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), u = sm(cl(ts / 1.1)), tx = mix(980, 620, u), ty = mix(420, 800, u), g = 7 * sn(t * 34);
  // lengan bawah meruncing dari pojok kanan atas ke pergelangan, kulit sawo matang gelap dengan tepi cahaya cempor
  const bx = 1250, by = ty - 700, nx = -(ty - by), ny = tx - bx, nl = Math.hypot(nx, ny), kx = nx / nl, ky = ny / nl;
  return (<g>
    <rect width={W} height={H} fill="#2a120a" />
    {Array.from({ length: 40 }, (_, i) => <path key={i} d={`M -100 ${i * 60} L ${W + 100} ${i * 60 + 140}`} stroke="#5a3418" strokeWidth={28} opacity={0.5} />)}
    <Kabur b={30}><Cempor x={140} y={700} s={2.4} t={t} /></Kabur>
    <Pendar x={140} y={460} r={1000} c="#ffa050" t={t} op={0.7} />
    <HP x={520} y={1020} s={1.2} rot={-12} t={t} layar="panggil" getar={1} />
    <ellipse cx={tx - 60} cy={ty + 360} rx={200} ry={60} fill="#000" opacity={0.3 * u} />
    <g transform={`translate(${g} ${g * 0.6})`}>
      <path d={`M ${bx + kx * 110} ${by + ky * 110} L ${tx + kx * 46} ${ty + ky * 46} Q ${tx} ${ty + 10} ${tx - kx * 46} ${ty - ky * 46} L ${bx - kx * 120} ${by - ky * 120} Z`} fill="#24100a" />
      <path d={`M ${bx - kx * 120} ${by - ky * 120} L ${tx - kx * 46} ${ty - ky * 46}`} stroke={TEPI_C} strokeOpacity={0.55} strokeWidth={8} />
      <path d={`M ${tx + kx * 40} ${ty + ky * 40} L ${mix(tx, bx, 0.3) + kx * 70} ${mix(ty, by, 0.3) + ky * 70}`} stroke="#000" strokeOpacity={0.3} strokeWidth={10} />
      <g transform={`translate(${tx} ${ty}) rotate(${(Math.atan2(tx - bx, by - ty) * 180) / Math.PI + 180 + 6 * sn(t * 29)})`}><Tangan h="terbuka" p={330} c="#24100a" t={t} seed={3} /></g>
    </g>
  </g>);
};
/** 7. MCU profil Udin menempelkan HP ke telinga, cempor tampak di kiri bawah */
const S7: React.FC<SP> = ({ t, o }) => (<g>
  <Gedek lx={180} ly={1000} t={t} tiang={[960]} />
  <Cempor x={160} y={1420} s={1.3} t={t} />
  <Profil x={620} y={900} s={1.25} t={t} jenis="udin" dir={-1} hp kaget={0.3 * sm(cl(ts_(o) / 1))} angguk={-2} />
</g>);
/** 8. CU wajah Udin, mata melebar mendengar suara Jaka */
const S8: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), kg = sm(cl((ts - 0.3) / 0.6));
  return (<g>
    <Layar su={SU_DALAM} lx={120} ly={800} r={1500} t={t} />
    <Kabur b={24}><Cempor x={40} y={1400} s={2} t={t} /></Kabur>
    <WajahLaki x={560} y={880} s={0.95} t={t} jenis="udin" kaget={0.3 + 0.5 * kg} keringat={0.3} mulut={0.15 * kg} lirik={0.2} />
    {/* HP di telinga jauh (kanan) */}
    <path d="M 860 640 L 940 630 L 980 1080 L 900 1090 Z" fill="#0a0606" />
    <path d="M 900 1090 C 880 1200 840 1300 780 1400 L 900 1440 C 950 1340 990 1220 980 1080 Z" fill="#160a06" />
  </g>);
};
/** 9. WS Udin berdiri mendadak dari balai, bayangan besar di dinding */
const S9: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), du = 1 - sm(cl(ts / 0.45));
  const ud = { x: 450, y: 1560, s: 0.66, t, jenis: 'udin' as const, duduk: du, kursi: 300, pose: jalankanGestur([[0, POSE_TELEPON], [0.5, POSE_TELEPON]], ts, { bicara: [[0.4, 1.8]], seed: 3 }), seed: 2, condong: -4 * (1 - du) };
  return (<Kamar t={t}>
    <BayangDinding lx={LX_K} ly={LY_K} m={2.1} op={0.55}><Sosok {...ud} /></BayangDinding>
    <Balai x={120} y={1430} w={520} lx={LX_K} />
    <rect x={640} y={1420} width={360} height={30} fill={HITAM} />
    <Cempor x={LX_K} y={1415} s={1} t={t} angin={0.5 * (1 - du)} />
    <Siluet cx={450} cy={1200} lx={LX_K} ly={LY_K} warna={TEPI_C} tebal={5}><Sosok {...ud} /></Siluet>
    <BayangLantai x={450} y={1560} lx={LX_K} op={0.6}><Sosok {...ud} /></BayangLantai>
  </Kamar>);
};
/** 10. Sisip: kedung malam kosong, kabut tebal, bulan rendah kemerahan di balik bambu */
const S10: React.FC<SP> = ({ t }) => (<Lihat cx={560} cy={1080} z={1.25}>
  <LangitMalam su={SU_SENTER} lx={560} ly={930} r={900} t={t} bulan={[560, 900, 70]} awan={0.5} />
  <Pendar x={560} y={900} r={500} c="#ffb070" t={t} op={0.7} />
  <g fill="#1a1016"><path d={halus([[-200, 1010], [100, 940], [300, 980], [560, 930], [800, 970], [1280, 950], [1280, 1040], [-200, 1040]])} /></g>
  <RumpunBambu x={240} y={1000} s={0.55} t={t} c="#160c12" seed={21} condong={0.6} />
  <Beringin x={900} y={1010} s={0.5} t={t} c="#140a10" seed={6} sisi={-1} />
  <AirMalam t={t} y0={995} lx={560} terang={0.8} seed={6} />
  <KabutMalam t={t} y={1020} op={0.7} c="#e8c8b0" />
  <KabutMalam t={t} y={1200} op={0.5} c="#d0b0a0" seed={4} />
  <Gelembung x={600} y={1150} t={t} n={3} sebar={60} s={0.6} />
</Lihat>);
/** 11. dari ambang pintu kamar: Udin di balai melirik ke arah pintu, tirai di depan kamera bergerak */
const S11: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), lr = sm(cl((ts - 0.2) / 0.5));
  return (<Kamar t={t} tirai={false}>
    <Balai x={260} y={1380} w={600} lx={LX_K} s={0.85} />
    <Cempor x={760} y={1355} s={0.85} t={t} />
    <Siluet cx={470} cy={1150} lx={760} ly={1200} warna={TEPI_C} tebal={4}>
      <Sosok x={470} y={1470} s={0.5} t={t} dir={1} jenis="udin" duduk={1} kursi={280} pose={POSE_TELEPON} noleh={0} angguk={-4} seed={2} />
    </Siluet>
    {/* kepala menoleh ke kamera: dibalik sesaat */}
    <Kabur b={10}><Tirai x={-80} y={-40} w={420} h={2000} t={t} kuat={0.35} sibak={0.25 * sm(cl((ts - 0.4) / 1))} c="#1e0a06" /></Kabur>
    <Kabur b={10}><Tirai x={760} y={-40} w={420} h={2000} t={t} kuat={0.35} sibak={-0.2 * lr} c="#1e0a06" seed={3} /></Kabur>
  </Kamar>);
};
/** 12. dari belakang bahu Udin: kepala dan HP di telinga, cempor di depannya */
const S12: React.FC<SP> = ({ t, o }) => (<Kamar t={t} tirai={false}>
  <Balai x={200} y={1280} w={700} lx={600} s={0.9} />
  <Cempor x={600} y={1250} s={1.1} t={t} />
  <Siluet cx={300} cy={1500} lx={600} ly={1100} warna={TEPI_C} tebal={6}>
    <SosokDepan x={300} y={2350} s={1.55} t={t} jenis="udin" belakang lenganA={68} tekukA={124} lenganB={8} bawaA={<rect x={-24} y={10} width={48} height={110} rx={8} fill={HITAM} />} />
  </Siluet>
</Kamar>);
/** 13. ECU HP di telinga, layar berkedip, api cempor merunduk */
const S13: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), rd = sm(cl((ts - 0.6) / 1.2));
  return (<g>
    <Gedek lx={940} ly={1100} t={t} tiang={[]} r={1000 * (1 - 0.3 * rd)} />
    <Cempor x={950} y={1480} s={1.4} t={t} angin={-1.2 * rd} redup={0.5 * rd} />
    <Profil x={330} y={850} s={2.4} t={t} jenis="udin" dir={1} hp kaget={0.5} mata={1} />
    <rect x={200} y={600} width={110} height={360} rx={14} fill="#8ab4e0" opacity={0.08 + 0.08 * Math.max(0, sn(t * 9))} style={{ mixBlendMode: 'screen' }} />
  </g>);
};
/** 14. MS Udin membeku dengan HP di telinga, bayangannya memanjang, api meredup */
const S14: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), m = mix(1.9, 2.5, sm(cl(ts / dur_(o))));
  const ud = { x: 480, y: 1580, s: 0.68, t, jenis: 'udin' as const, pose: POSE_TELEPON, gemetar: 0.6, seed: 2, angguk: 4 };
  return (<Kamar t={t} redup={0.3}>
    <BayangDinding lx={LX_K} ly={LY_K + 80} m={m} op={0.6}><Sosok {...ud} /></BayangDinding>
    <rect x={620} y={1440} width={380} height={30} fill={HITAM} />
    <Cempor x={LX_K} y={1440} s={1} t={t} redup={0.35} angin={-0.6} />
    <Siluet cx={480} cy={1250} lx={LX_K} ly={LY_K} warna={TEPI_C} tebal={5}><Sosok {...ud} /></Siluet>
    <BayangLantai x={480} y={1580} lx={LX_K} op={0.6}><Sosok {...ud} /></BayangLantai>
  </Kamar>);
};
/** 15. Sisip: HP jatuh ke tikar, "Panggilan berakhir" */
const S15: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), j = sm(cl(ts / 0.35)), lt = Math.max(0, 1 - Math.abs(ts - 0.35) / 0.15);
  return (<g>
    <rect width={W} height={H} fill="#2a120a" />
    {Array.from({ length: 40 }, (_, i) => <path key={i} d={`M -100 ${i * 52} L ${W + 100} ${i * 52 + 120}`} stroke="#5a3418" strokeWidth={24} opacity={0.55} />)}
    <Kabur b={28}><Cempor x={160} y={600} s={2.2} t={t} redup={0.3} /></Kabur>
    <Pendar x={160} y={400} r={800} c="#ffa050" t={t} op={0.55} />
    <ellipse cx={560} cy={1080} rx={300} ry={70} fill="#000" opacity={0.5 * j} />
    <HP x={560} y={mix(600, 920, j) - 30 * lt} s={mix(1.9, 1.45, j)} rot={mix(-40, 8, j)} t={t} layar="akhir" detik={14} />
  </g>);
};
/** 16. CU wajah Udin berkeringat, mata cekung, menyadari */
const S16: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_DALAM} lx={980} ly={700} r={1400} t={t} />
  <Kabur b={22}><Cempor x={1040} y={1300} s={2} t={t} redup={0.2} /></Kabur>
  <WajahLaki x={520} y={900} s={1.05} t={t} jenis="udin" lampu={1} kaget={0.45} keringat={1} lirik={-0.3} lirikY={0.5} terang={0.9} />
</g>);
/** 17. Kenangan: makam ibu Jaka, nisan kayu, kamboja berguguran, lentera kecil */
const S17: React.FC<SP> = ({ t }) => (<Sepia t={t}><g>
  <LangitMalam su={SU_DESA} lx={480} ly={1180} r={1100} t={t} awan={0.5} bulan={null} />
  <g fill="#1e1014">{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${80 + i * 170} 1240 L ${80 + i * 170} 1150 Q ${110 + i * 170} 1120 ${140 + i * 170} 1150 L ${140 + i * 170} 1240 Z`} />)}</g>
  <Kamboja x={860} y={1360} s={1.05} t={t} c="#100608" gugur={10} />
  <Makam x={480} y={1380} s={0.9} t={t} c="#0c0506" lx={330} />
  <Cempor x={330} y={1300} s={0.75} t={t} />
  <TanahDepan y={1600} t={t} c="#050203" seed={12} />
</g></Sepia>);
/** 18. MS Udin keluar pintu rumah panggung, menyalakan senter */
const S18: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), nyala = ts > 0.55 ? 1 : ts > 0.45 ? 0.4 : 0, jl = sm(cl(ts / 1.4));
  const ud = { x: mix(420, 300, jl), y: 1220, s: 0.48, t, dir: -1 as const, jenis: 'udin' as const, jarak: -mix(420, 300, jl) * 2, henti: 1 - 0.8 * Math.sin(Math.PI * jl), bawa: 'senter' as const, pose: POSE_SENTER, senterArah: 120, seed: 2 };
  const tg = titikTangan(ud);
  return (<Lihat cx={540} cy={980} z={1}>
    <LangitMalam su={SU_DESA} lx={560} ly={900} r={1100} t={t} bulan={[900, 300, 34]} />
    <RumahPanggung x={560} y={1500} s={1.5} t={t} jendela={1} pintu={1} />
    <Pisang x={980} y={1600} s={1.1} t={t} c="#0c0608" seed={5} />
    {nyala > 0 && <BerkasSenter x={tg[0]} y={tg[1]} sudut={120} pj={900} lebar={24} t={t} op={nyala} />}
    <Siluet cx={ud.x} cy={1000} lx={560} ly={800} warna={TEPI_C} tebal={4}><Sosok {...ud} /></Siluet>
    <TanahDepan y={1640} t={t} c="#050203" seed={7} />
  </Lihat>);
};
/** 19. ESW jalan setapak di bawah rumpun bambu, titik senter kecil berjalan */
const jalan19 = (ts: number) => 380 + 60 * ts;
const S19: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), x = jalan19(ts), y = 1300;
  const ud = { x, y, s: 0.22, t, dir: 1 as const, jenis: 'udin' as const, jarak: x, henti: 0, bawa: 'senter' as const, pose: POSE_SENTER, senterArah: 12, seed: 2 };
  const tg = titikTangan(ud);
  return (<g>
    <LangitMalam su={SU_SENTER} lx={x + 200} ly={1220} r={900} t={t} bulan={[820, 260, 30]} bintang={0.6} />
    <RumpunBambu x={140} y={1280} s={1.1} t={t} c="#120a0e" seed={31} condong={1.4} n={11} />
    <RumpunBambu x={980} y={1280} s={1.05} t={t} c="#120a0e" seed={33} condong={-1.4} n={11} />
    <path d={`M -100 1300 Q 540 1240 1200 1290 L 1200 1400 Q 540 1330 -100 1420 Z`} fill="#2a1a18" opacity={0.6} />
    <BerkasSenter x={tg[0]} y={tg[1]} sudut={8} pj={620} lebar={26} t={t} />
    <Siluet cx={x} cy={1200} lx={x + 300} ly={1200} warna={TEPI} tebal={2}><Sosok {...ud} /></Siluet>
    <path d={halus([[-200, 1340], [300, 1320], [800, 1360], [1300, 1330], [1300, 2100], [-200, 2100]])} fill="#070304" />
    <Ilalang x0={-40} x1={W + 40} y={1380} t={t} h={160} n={44} c="#070304" seed={8} />
    <Kunang t={t} x={100} y={1000} w={880} h={260} n={6} seed={7} />
  </g>);
};
/** 20. dari belakang Udin: berkas senter menyapu bambu ke tepi kedung */
const S20: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), a = mix(-60, -38, sm(cl(ts / dur_(o)))), sx = 640, sy = 1500;
  const ex = sx + Math.cos((a * Math.PI) / 180) * 900, ey = sy + Math.sin((a * Math.PI) / 180) * 900;
  return (<g>
    <LangitMalam su={SU_SENTER} lx={ex} ly={ey + 200} r={1000} t={t} bulan={[200, 300, 30]} />
    <RumpunBambu x={60} y={1300} s={1} t={t} c="#140a0e" seed={41} condong={1.2} />
    <RumpunBambu x={1080} y={1250} s={0.8} t={t} c="#140a0e" seed={42} condong={-1.2} />
    <AirMalam t={t} y0={1080} y1={1400} lx={ex} terang={0.7} seed={4} />
    <KabutMalam t={t} y={1100} op={0.55} c="#e0c0a8" />
    <BerkasSenter x={sx} y={sy} sudut={a} pj={1000} lebar={24} t={t} />
    <path d={halus([[-200, 1380], [300, 1360], [700, 1400], [1300, 1370], [1300, 2100], [-200, 2100]])} fill="#080406" />
    <Siluet cx={420} cy={1700} lx={ex} ly={ey} warna={TEPI} tebal={6}><SosokDepan x={420} y={2500} s={1.7} t={t} jenis="udin" belakang lenganA={70} /></Siluet>
    <g transform={`translate(${sx} ${sy}) rotate(${a})`}><path d="M -200 -26 L -10 -26 L -10 26 L -200 26 Z" fill={HITAM} /></g>
  </g>);
};
/** 21. WS berkas senter menangkap punggung orang duduk di batu tepi air */
const S21: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), op = sm(cl(ts / 0.5));
  return (<Lihat cx={560} cy={1180} z={1.35}>
    <DuniaKedung t={t} lx={BATU_JAKA[0]} ly={1100} r={900} refl={op} tengah={<g>
      <Siluet cx={BATU_JAKA[0]} cy={1180} lx={160} ly={1560} warna={TEPI} tebal={3}><SosokDepan x={BATU_JAKA[0]} y={1262} s={0.15} t={t} jenis="jaka" belakang duduk={1} basah={1} /></Siluet>
    </g>} depan={<BerkasSenter x={120} y={1560} sudut={-37} pj={680} lebar={22} t={t} op={op} />} />
  </Lihat>);
};
/** 22. MS punggung Jaka: rambut basah, bahu kurus, menetes */
const S22: React.FC<SP> = ({ t }) => (<g>
  <Layar su={SU_SENTER} lx={540} ly={760} r={1100} t={t} />
  <AirMalam t={t} y0={900} lx={540} terang={0.9} seed={8} />
  <KabutMalam t={t} y={920} op={0.55} c="#e8c8b0" />
  <Siluet cx={540} cy={1200} lx={300} ly={1800} warna={TEPI} tebal={7}><SosokDepan x={540} y={1820} s={0.95} t={t} jenis="jaka" belakang duduk={1} basah={1} lenganA={20} lenganB={20} /></Siluet>
  <BatuMalam x={540} y={1900} w={1000} h={260} lx={200} ly={1500} seed={4} />
  <Tetes x={540} y={1200} t={t} h={500} n={5} sebar={260} s={1.4} />
</g>);
/** 23. MCU Udin dari depan, senter terarah, memanggil "Jaka?" */
const S23: React.FC<SP> = ({ t, o }) => (<g>
  <LangitMalam su={SU_SENTER} lx={980} ly={900} r={1300} t={t} awan={0.3} />
  <Kabur b={16}><RumpunBambu x={140} y={1500} s={0.9} t={t} c="#1a1014" seed={51} condong={0.8} /></Kabur>
  <WajahLaki x={520} y={860} s={0.78} t={t} jenis="udin" lampu={1} cahaya="#ffe0a0" kaget={0.25} mulut={bicara(o, 0.15, -0.3)} lirik={-0.4} terang={0.85} />
  <g transform={`translate(${880 + 4 * sn(t * 3)} 1420) rotate(-20)`}><Senter x={0} y={0} arah={0} s={1.6} t={t} /></g>
  <BerkasSenter x={900} y={1400} sudut={-28} pj={500} lebar={30} t={t} op={0.7} />
</g>);
/** 24. CU kepala Jaka menoleh perlahan ke arah senter: belakang kepala memipih, lalu profil membuka */
const S24: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), u = sm(cl((ts - 0.3) / Math.max(0.6, dur_(o) - 0.6))), a = cl(u / 0.5), b = cl((u - 0.5) / 0.5), tukar = sm(cl((u - 0.45) / 0.1));
  return (<g>
    <Layar su={SU_SENTER} lx={180} ly={1000} r={1400} t={t} />
    <AirMalam t={t} y0={1300} lx={200} terang={0.7} seed={12} />
    <KabutMalam t={t} y={1300} op={0.5} c="#e8c8b0" />
    <g opacity={1 - tukar} transform={`translate(${560 - 30 * a} 880) scale(${1 - 0.35 * a} 1)`}>
      <path d="M -330 1100 C -300 700 -200 500 -120 420 L 140 420 C 220 500 320 700 340 1100 Z" fill={HITAM} />
      <ellipse cx={0} cy={0} rx={300} ry={360} fill={HITAM} />
      {Array.from({ length: 26 }, (_, i) => <path key={i} d={`M ${-290 + i * 23} -200 q ${-6 + 12 * R(i, 3)} 400 ${3 * sn(t + i)} ${640 + 80 * R(i, 4)}`} stroke={HITAM} strokeWidth={18} fill="none" strokeLinecap="round" />)}
      <path d="M -300 -100 Q -340 300 -200 620" stroke={TEPI} strokeWidth={6} fill="none" opacity={0.6} />
    </g>
    <g opacity={tukar} transform={`translate(${mix(560, 0, 1)} 0)`}><g transform={`translate(560 880) scale(${mix(0.65, 1, b)} 1) translate(-560 -880)`}><Profil x={560} y={880} s={1.5} t={t} jenis="jaka" dir={-1} basah={1} terang={0.9} cahaya="#ffe0a8" /></g></g>
    <Tetes x={480} y={1150} t={t} h={400} n={4} sebar={200} s={1.2} />
  </g>);
};
/** 25. CU wajah Jaka pucat basah di cahaya senter */
const S25: React.FC<SP> = ({ t }) => (<g>
  <Layar su={SU_SENTER} lx={150} ly={700} r={1500} t={t} />
  <WajahLaki x={560} y={880} s={1} t={t} jenis="jaka" basah={1} pucat={0.55} cahaya="#ffe2ac" lirik={-0.6} kedipan={false} />
</g>);
/** 26. MS Jaka duduk di batu, tersenyum lemah: "akhirnya kamu datang" */
const S26: React.FC<SP> = ({ t, o }) => {
  const s = 0.9;
  return (<g>
    <Layar su={SU_SENTER} lx={260} ly={900} r={1300} t={t} />
    <AirMalam t={t} y0={1040} lx={300} terang={0.8} seed={14} />
    <KabutMalam t={t} y={1060} op={0.5} c="#e8c8b0" />
    <Siluet cx={560} cy={1300} lx={200} ly={1000} warna={TEPI} tebal={6}><SosokDepan x={560} y={1870} s={s} t={t} jenis="jaka" duduk={1} basah={1} lenganA={14} lenganB={14} /></Siluet>
    <WajahLaki x={560} y={1870 - 250 * s - 300 * s - 100 * s + 8} s={0.205 * s} t={t} jenis="jaka" basah={1} pucat={0.55} senyum={0.45} mulut={bicara(o, 0.1, -0.3) * 0.6} cahaya="#ffe2ac" lirik={-0.5} />
    <BatuMalam x={560} y={1960} w={1100} h={240} lx={200} ly={1400} seed={6} />
  </g>);
};
/** 27. WS samping: Udin melangkah cepat di antara batu menuju Jaka */
const jalan27 = (ts: number) => 160 + 170 * ts;
const S27: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), x = Math.min(jalan27(ts), 520);
  const ud = { x, y: 1300, s: 0.3, t, dir: 1 as const, jenis: 'udin' as const, jarak: x * 1.5, henti: x >= 520 ? 1 : 0, bawa: 'senter' as const, pose: POSE_SENTER, senterArah: 20, seed: 2, condong: 6 };
  const tg = titikTangan(ud);
  return (<g>
    <LangitMalam su={SU_SENTER} lx={800} ly={1100} r={1100} t={t} bulan={[200, 280, 32]} />
    <RumpunBambu x={60} y={1080} s={0.7} t={t} c="#1c1218" seed={61} condong={1} />
    <AirMalam t={t} y0={1060} lx={800} terang={0.8} seed={16} />
    <KabutMalam t={t} y={1080} op={0.5} c="#e8c8b0" />
    <BerkasSenter x={tg[0]} y={tg[1]} sudut={18} pj={600} lebar={24} t={t} />
    <BatuMalam x={830} y={1310} w={320} h={110} lx={tg[0]} ly={tg[1]} seed={21} />
    <Siluet cx={820} cy={1150} lx={tg[0]} ly={tg[1]} warna={TEPI} tebal={3}><Sosok x={820} y={1260} s={0.28} t={t} dir={-1} jenis="jaka" duduk={1} kursi={110} pose={POSE_PELUK_LUTUT} basah={1} seed={5} /></Siluet>
    {[[200, 1330, 260], [480, 1350, 300]].map(([bx, by, bw], i) => <BatuMalam key={i} x={bx} y={by} w={bw} h={70} lx={tg[0]} ly={tg[1] - 200} seed={30 + i} />)}
    <Siluet cx={x} cy={1150} lx={800} ly={1100} warna={TEPI} tebal={3}><Sosok {...ud} /></Siluet>
    <TanahDepan y={1700} t={t} c="#060203" seed={14} />
  </g>);
};
/** 28. Two-shot MS: Udin berdiri memarahi, Jaka duduk */
const S28: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), ps = jalankanGestur([[0, 'tanya'], [1.2, 'tunjuk'], [2.2, 'tanya']], ts, { bicara: [[0.1, dur_(o) - 0.2]], seed: 4 });
  return (<g>
    <Layar su={SU_SENTER} lx={720} ly={1100} r={1200} t={t} />
    <AirMalam t={t} y0={1050} lx={720} terang={0.8} seed={18} />
    <KabutMalam t={t} y={1070} op={0.5} c="#e8c8b0" />
    <BerkasSenter x={330} y={1150} sudut={30} pj={520} lebar={26} t={t} op={0.8} />
    <BatuMalam x={680} y={1560} w={560} h={150} lx={400} ly={1200} seed={23} />
    <Siluet cx={540} cy={1200} lx={720} ly={1100} warna={TEPI} tebal={5}>
      <Sosok x={330} y={1580} s={0.56} t={t} dir={1} jenis="udin" pose={ps} seed={2} condong={6} />
      <Sosok x={730} y={1440} s={0.5} t={t} dir={-1} jenis="jaka" duduk={1} kursi={130} pose={POSE_PELUK_LUTUT} basah={1} angguk={-10} seed={5} />
    </Siluet>
    <TanahDepan y={1700} t={t} c="#050203" seed={16} />
  </g>);
};
/** 29. CU tangan Jaka pucat basah menarik pergelangan Udin ke bawah */
const S29: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), u = sm(cl((ts - 0.2) / 0.6)), dy = 160 * u, id = 'tj29';
  return (<g>
    <defs><linearGradient id={id} x1="1200" y1="1600" x2="600" y2="800" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#3a4038" /><stop offset="0.6" stopColor="#a8ae9e" /><stop offset="1" stopColor="#e4e8da" /></linearGradient>
      <linearGradient id={id + 'u'} x1="300" y1="0" x2="560" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#8a5430" /><stop offset="0.4" stopColor="#4a2814" /><stop offset="1" stopColor="#1a0c06" /></linearGradient></defs>
    <Layar su={SU_SENTER} lx={200} ly={500} r={1500} t={t} />
    <AirMalam t={t} y0={1300} lx={240} terang={0.6} seed={22} />
    {/* lengan Udin dari atas: kulit sawo matang, cahaya senter dari kiri */}
    <path d={`M 290 -100 C 370 300 450 ${600 + dy} 520 ${840 + dy} L 690 ${800 + dy} C 620 ${560 + dy} 570 300 540 -100 Z`} fill={`url(#${id}u)`} />
    <path d={`M 290 -100 C 370 300 450 ${600 + dy} 520 ${840 + dy}`} stroke={TEPI} strokeWidth={8} fill="none" opacity={0.6} />
    <g transform={`translate(600 ${860 + dy}) rotate(-18)`}><Tangan h="cakar" p={250} c="#2a140a" t={t} seed={3} /></g>
    {/* lengan Jaka pucat dari kanan bawah, telapak di belakang pergelangan, jari melingkar di depan */}
    <path d={`M 1240 ${1560 + dy * 0.4} C 1000 ${1260 + dy} 820 ${950 + dy} 700 ${760 + dy} L 610 ${840 + dy} C 720 ${1000 + dy} 900 ${1330 + dy} 1120 ${1680 + dy * 0.4} Z`} fill={`url(#${id})`} />
    {Array.from({ length: 3 }, (_, i) => <path key={i} d={`M ${1150 - i * 30} ${1500 + dy * 0.4 - i * 20} Q ${950 - i * 20} ${1200 + dy} ${780 - i * 10} ${900 + dy}`} stroke="#5a6a5e" strokeWidth={3} fill="none" opacity={0.5} />)}
    {[3, 2, 1, 0].map((i) => { const y0 = 730 + i * 34 + dy, L = [0.9, 1, 0.95, 0.8][i] * 190; const d = `M 640 ${y0} C ${640 - L * 0.45} ${y0 - 40} ${640 - L * 0.9} ${y0 - 10} ${640 - L} ${y0 + 30}`;
      return <g key={i}><path d={d} stroke="#1e2420" strokeWidth={34 - i * 3} fill="none" strokeLinecap="round" /><path d={d} stroke="#c4c8ba" strokeWidth={28 - i * 3} fill="none" strokeLinecap="round" /><path d={`M ${640 - L + 8} ${y0 + 22} l -6 20`} stroke="#141010" strokeWidth={11} strokeLinecap="round" /></g>; })}
    <Tetes x={760} y={900 + dy} t={t} h={400} n={5} sebar={200} s={1.3} />
  </g>);
};
/** 30. MCU Jaka berbisik dengan mata melirik ke air, Udin kabur di belakang */
const S30: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_SENTER} lx={300} ly={1300} r={1300} t={t} />
  <Kabur b={18}><AirMalam t={t} y0={1100} lx={300} terang={0.8} seed={24} /></Kabur>
  <Kabur b={8}><Profil x={900} y={700} s={0.85} t={t} jenis="udin" dir={-1} kaget={0.3} terang={0.6} cahaya="#ffe2ac" /></Kabur>
  <WajahLaki x={430} y={980} s={0.72} t={t} jenis="jaka" basah={0.8} pucat={0.55} lirik={1} lirikY={0.4} mulut={bicara(o, 0.1, -0.2, 3) * 0.45} cahaya="#ffe2ac" />
</g>);
/** 31. Sisip: permukaan kedung bergelembung pelan dilihat dari atas */
const S31: React.FC<SP> = ({ t }) => (<g>
  <rect width={W} height={H} fill="#0c080c" />
  <AirMalam t={t} y0={0} y1={H} lx={300} terang={0.7} seed={26} warna={['#3a3036', '#1a1418', '#06050a']} />
  {[[520, 820, 1.8], [640, 960, 1.4], [460, 1080, 1.6], [700, 760, 1.1]].map(([x, y, sk], i) => <g key={i}><Gelembung x={x} y={y} t={t + i * 0.4} n={3} sebar={110} s={sk} seed={i * 3} /><Riak x={x} y={y} t={t} t0={i * 0.5} ulang={1.8} s={sk * 0.8} pipih={0.4} op={0.45} /></g>)}
  <KabutMalam t={t} y={600} op={0.3} c="#d8c0b0" />
</g>);
/** 32. CU Udin: "Siapa?" */
const S32: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_SENTER} lx={980} ly={900} r={1400} t={t} />
  <WajahLaki x={540} y={880} s={1} t={t} jenis="udin" lampu={1} cahaya="#ffe0a0" kaget={0.6} mulut={bicara(o, 0.05, -0.1)} lirik={-0.2} keringat={0.5} />
</g>);
/** 33. dari belakang Jaka: lengannya menunjuk ke tengah kedung */
const S33: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), u = sm(cl(ts / 0.6)), ex = mix(820, 540, u), ey = mix(1400, 1080, u), ah = (Math.atan2(ex - 940, ey - 1440) * 180) / Math.PI;
  return (<Lihat cx={540} cy={1060} z={1.2}>
    <DuniaKedung t={t} lx={300} ly={1300} r={1000} refl={0.6} batuJaka={false} kabut={0.6} />
    <Siluet cx={760} cy={1500} lx={300} ly={1300} warna={TEPI} tebal={5}>
      <SosokDepan x={860} y={2240} s={1.3} t={t} jenis="jaka" belakang basah={1} lenganA={6} />
      <path d={`M 940 1440 Q ${(940 + ex) / 2} ${(1440 + ey) / 2 - 40} ${ex} ${ey}`} stroke={HITAM} strokeWidth={44} fill="none" strokeLinecap="round" />
      <g transform={`translate(${ex} ${ey}) rotate(${-ah})`}><Tangan h="tunjuk" p={110} c={HITAM} t={t} /></g>
    </Siluet>
  </Lihat>);
};
/** 34. CU senter berputar, berkas menyapu air ke tengah kedung */
const S34: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), a = mix(60, -14, sm(cl(ts / dur_(o))));
  return (<g>
    <Layar su={SU_SENTER} lx={700} ly={1000} r={1200} t={t} />
    <AirMalam t={t} y0={980} lx={mix(400, 900, sm(cl(ts / dur_(o))))} terang={0.9} seed={28} />
    <KabutMalam t={t} y={1000} op={0.6} c="#e8c8b0" />
    <BerkasSenter x={420} y={1140} sudut={a} pj={1100} lebar={22} t={t} />
    <g transform={`translate(420 1140) rotate(${a})`}><Senter x={0} y={0} arah={0} s={1.7} t={t} />
      <g transform="translate(-300 20) rotate(90)"><Tangan h="genggam" p={180} c="#1a0c08" t={t} /></g></g>
    <path d={`M -100 ${1300} L 180 1200 L 260 1400 L -100 1600 Z`} fill="#1a0c08" />
  </g>);
};
/** 35. WS: berkas senter menangkap perempuan berdiri di atas air, dua tokoh kecil di depan */
const S35: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), op = sm(cl(ts / 0.8));
  return (<Lihat cx={600} cy={1150} z={1.15}>
    <DuniaKedung t={t} lx={HANTU[0]} ly={HANTU[1] - 60} r={900} refl={op} batuJaka kabut={0.55}
      hantu={<g opacity={0.4 + 0.6 * op}><HantuAir t={t} lx={300} ly={1300} s={0.17} /></g>}
      tengah={<Siluet cx={560} cy={1150} lx={HANTU[0]} ly={HANTU[1]} warna={TEPI} tebal={3}>
        <Sosok x={540} y={1262} s={0.2} t={t} dir={1} jenis="udin" bawa="senter" pose={POSE_SENTER_TINGGI} senterArah={-8} seed={2} />
        <Sosok x={640} y={1262} s={0.19} t={t} dir={1} jenis="jaka" pose={GESTUR.diam} basah={1} seed={5} />
      </Siluet>}
      depan={<BerkasSenter x={600} y={1182} sudut={-10} pj={240} lebar={26} t={t} op={op} />} />
  </Lihat>);
};
/** 36. MS perempuan: rambut basah menutup wajah, kebaya menempel, riak di kakinya */
const S36: React.FC<SP> = ({ t }) => (<g>
  <Layar su={SU_SENTER} lx={300} ly={900} r={1250} t={t} />
  <AirMalam t={t} y0={1380} lx={360} terang={0.8} seed={30} />
  <KabutMalam t={t} y={1390} op={0.6} c="#e8d0c0" />
  <HantuAir t={t} x={560} y={1520} s={1.05} lx={200} ly={900} angin={0.6} />
  <Tetes x={560} y={1280} t={t} h={240} n={6} sebar={220} s={1.4} />
</g>);
/** 37. sudut rendah: kaki Udin mundur di batu licin */
const S37: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), x = 600 - 160 * ts;
  return (<g>
    <Layar su={SU_SENTER} lx={800} ly={1100} r={1200} t={t} />
    <AirMalam t={t} y0={1120} lx={800} terang={0.8} seed={32} />
    <BatuMalam x={540} y={1720} w={1400} h={260} lx={800} ly={1200} seed={34} basah={1} />
    <Siluet cx={x} cy={1100} lx={800} ly={1100} warna={TEPI} tebal={7}><Sosok x={x} y={1480} s={2.5} t={t} dir={1} jenis="udin" jarak={x * 1.1} henti={0.2} seed={2} /></Siluet>
    <Riak x={x + 160} y={1480} t={t} t0={0.3} n={2} s={0.8} />
  </g>);
};
/** 38. MCU Udin ketakutan, senter gemetar */
const S38: React.FC<SP> = ({ t, o }) => {
  const g = 6 * sn(t * 27);
  return (<g>
    <Layar su={SU_SENTER} lx={1000} ly={700} r={1300} t={t} />
    <WajahLaki x={500} y={860} s={0.8} t={t} jenis="udin" lampu={1} cahaya="#ffe0a0" kaget={0.9} mulut={bicara(o, 0.1, -0.2)} keringat={0.8} lirik={-0.6} />
    <g transform={`translate(${860 + g} ${1380 + g * 0.7}) rotate(${-30 + g * 0.6})`}><Senter x={0} y={0} arah={0} s={1.5} t={t} /></g>
    <BerkasSenter x={880} y={1370} sudut={-36 + g * 0.6} pj={500} lebar={28} t={t} op={0.6} />
  </g>);
};
/** 39. CU profil Jaka mendekat dan berbisik */
const S39: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o);
  return (<g>
    <Layar su={SU_SENTER} lx={100} ly={1300} r={1300} t={t} />
    <Kabur b={20}><AirMalam t={t} y0={1250} lx={200} terang={0.6} seed={36} /></Kabur>
    <Profil x={mix(700, 600, sm(cl(ts / 1.2)))} y={880} s={1.45} t={t} jenis="jaka" dir={-1} basah={1} mulut={bicara(o, 0.9, -0.1) * 0.4} terang={0.85} cahaya="#ffe2ac" />
  </g>);
};
/** 40. ECU mata Jaka menatap air */
const S40: React.FC<SP> = ({ t }) => (<g>
  <Layar su={SU_SENTER} lx={100} ly={800} r={1400} t={t} />
  <Lihat cx={470} cy={820} z={2.6}><WajahLaki x={560} y={880} s={1} t={t} jenis="jaka" basah={1} pucat={0.55} lirik={0.9} sedih={0.4} kedipan={false} cahaya="#ffe2ac" /></Lihat>
</g>);
/** 41. MS Udin membentak, berkas senter bergoyang, perempuan kecil di air belakangnya */
const S41: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), ps = jalankanGestur([[0, 'larang'], [1.1, 'ancam']], ts, { bicara: [[0.05, dur_(o) - 0.1]], seed: 6 }), g = 0.9 * sn(t * 9);
  return (<g>
    <Layar su={SU_SENTER} lx={700} ly={1000} r={1150} t={t} />
    <AirMalam t={t} y0={1100} lx={760} terang={0.8} seed={38} />
    <KabutMalam t={t} y={1120} op={0.55} c="#e8c8b0" />
    <HantuAir t={t} x={860} y={1130} s={0.12} lx={700} ly={1000} />
    <Siluet cx={420} cy={1200} lx={700} ly={1000} warna={TEPI} tebal={5}><Sosok x={420} y={1700} s={0.78} t={t} dir={1} jenis="udin" pose={ps} seed={2} condong={8 + g} /></Siluet>
    <TanahDepan y={1720} t={t} c="#050203" seed={18} />
  </g>);
};
/** 42. CU wajah Jaka, mata berkaca-kaca */
const S42: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_SENTER} lx={160} ly={900} r={1500} t={t} />
  <WajahLaki x={580} y={880} s={1.02} t={t} jenis="jaka" basah={0.6} pucat={0.55} sedih={mix(0.5, 1, sm(cl(ts_(o) / 2)))} lirik={-0.7} cahaya="#ffe2ac" />
</g>);
/** 43. ESW kedung: dua tokoh kecil di batu, perempuan jauh di air */
const S43: React.FC<SP> = ({ t, o }) => (<Lihat cx={540} cy={1120} z={1}>
  <DuniaKedung t={t} lx={BATU_JAKA[0] + 100} ly={1100} r={1000} refl={0.8}
    hantu={<HantuAir t={t} lx={BATU_JAKA[0]} ly={1200} s={0.14} />}
    tengah={<Siluet cx={BATU_JAKA[0]} cy={1180} lx={BATU_JAKA[0] + 200} ly={1100} warna={TEPI} tebal={2.5}>
      <Sosok x={BATU_JAKA[0] - 50} y={1262} s={0.16} t={t} dir={1} jenis="udin" bawa="senter" pose={POSE_SENTER} senterArah={30} seed={2} />
      <Sosok x={BATU_JAKA[0] + 30} y={1262} s={0.15} t={t} dir={-1} jenis="jaka" pose={jalankanGestur([[0, 'tanya']], t, { bicara: [[0, 99]], seed: 1 })} basah={1} seed={5} />
    </Siluet>} depan={<BerkasSenter x={BATU_JAKA[0] - 20} y={1215} sudut={40} pj={160} lebar={30} t={t} op={0.8} />} />
</Lihat>);
/** 44. CU Jaka separuh gelap: "...meminta aku mengakui sesuatu?" */
const S44: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_SENTER} lx={1000} ly={1000} r={1300} t={t} />
  <WajahLaki x={520} y={880} s={1.05} t={t} jenis="jaka" lampu={1} basah={0.6} pucat={0.5} sedih={0.6} terang={0.6} mulut={bicara(o, 0.05, -0.4) * 0.7} lirik={0.5} cahaya="#ffe2ac" />
</g>);
/** 45. MS perempuan mengangkat kepala, rambut tersibak (kejut) */
const S45: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), ak = sm(cl(ts / 0.9));
  return (<g>
    <Layar su={SU_GAIB} lx={360} ly={900} r={1300} t={t} />
    <AirMalam t={t} y0={1400} lx={400} terang={0.6} seed={40} warna={['#4a5048', '#1a1c18', '#060806']} />
    <KabutMalam t={t} y={1400} op={0.6} c="#c8d0c0" />
    <HantuAir t={t} x={560} y={1560} s={1.1} angkat={ak} lx={240} ly={900} angin={1.2}
      wajah={<WajahIbuJaka x={22} y={-6} s={0.15} t={t} seram={0.5} kusut={1} lampu={-1} />} />
  </g>);
};
/** 46. CU wajah ibu Jaka: "Jaka... Nak... pulanglah." */
const S46: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_GAIB} lx={160} ly={800} r={1500} t={t} />
  <WajahIbuJaka x={540} y={860} s={1.02} t={t} seram={0.3} mulut={bicara(o, 0.15, -0.3) * 0.45} lampu={-1} />
</g>);
/** 47. MS Jaka berlutut menangis di batu, bahu berguncang */
const S47: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_SENTER} lx={300} ly={1000} r={1200} t={t} />
  <AirMalam t={t} y0={1160} lx={340} terang={0.8} seed={42} />
  <KabutMalam t={t} y={1170} op={0.5} c="#e8c8b0" />
  <Siluet cx={560} cy={1300} lx={300} ly={1000} warna={TEPI} tebal={5}><Sosok x={600} y={1560} s={0.72} t={t} dir={-1} jenis="jaka" lutut={1} isak={1} pose={GESTUR.seka} basah={1} seed={5} /></Siluet>
  <BatuMalam x={560} y={1700} w={900} h={190} lx={300} ly={1200} seed={44} />
  <Tetes x={560} y={1350} t={t} h={240} n={4} sebar={160} s={1.2} />
</g>);
/** 48. sudut rendah: Jaka berdiri berteriak ke arah air */
const POSE_TERIAK: Pose = { A: { b: 0, s: 0, g: 0, h: 'kepal', ke: [0.18, 0.86], ga: 10 }, B: { b: 0, s: 0, g: 0, h: 'kepal', ke: [0.1, 0.88], ga: 10 }, angguk: -22, miring: 0, condong: -6 };
const S48: React.FC<SP> = ({ t, o }) => (<g>
  <LangitMalam su={SU_SENTER} lx={700} ly={1300} r={1300} t={t} bulan={[300, 400, 50]} awan={0.6} />
  <Beringin x={150} y={1500} s={0.9} t={t} c="#140a10" seed={9} />
  <Siluet cx={600} cy={900} lx={700} ly={1300} warna={TEPI} tebal={6}><Sosok x={620} y={1640} s={1.25} t={t} dir={1} jenis="jaka" pose={POSE_TERIAK} gemetar={1} basah={1} seed={5} /></Siluet>
  <BatuMalam x={560} y={1800} w={1200} h={260} lx={700} ly={1300} seed={46} />
</g>);
/** 49. WS dari atas air: Jaka kecil berteriak di batu, Udin di belakangnya */
const S49: React.FC<SP> = ({ t, o }) => (<Lihat cx={560} cy={1200} z={1.5}>
  <DuniaKedung t={t} lx={BATU_JAKA[0]} ly={1150} r={900} refl={0.8} kabut={0.4}
    tengah={<Siluet cx={BATU_JAKA[0]} cy={1180} lx={BATU_JAKA[0]} ly={1050} warna={TEPI} tebal={2.5}>
      <Sosok x={BATU_JAKA[0] + 20} y={1262} s={0.17} t={t} dir={1} jenis="jaka" pose={POSE_TERIAK} gemetar={1} basah={1} seed={5} />
      <Sosok x={BATU_JAKA[0] - 70} y={1262} s={0.17} t={t} dir={1} jenis="udin" bawa="senter" pose={POSE_SENTER} senterArah={10} seed={2} />
    </Siluet>} />
</Lihat>);
/** 50. air kedung mendadak bergolak di sekitar perempuan (kejut) */
const S50: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), g = sm(cl(ts / 0.3));
  return (<Lihat cx={760} cy={1120} z={1.6}>
    <DuniaKedung t={t} lx={HANTU[0]} ly={1000} r={800} refl={0.9} golak={g} kabut={0.4} batuJaka={false} angin={0.8}
      hantu={<g><HantuAir t={t} lx={500} ly={1100} s={0.16} angin={1.6} /><Gelembung x={HANTU[0]} y={HANTU[1] + 10} t={t} n={14} sebar={320} s={1.1} op={g} /><Gelembung x={HANTU[0] - 120} y={HANTU[1] + 60} t={t} n={10} sebar={260} s={1.4} op={g} seed={4} /><Riak x={HANTU[0]} y={HANTU[1] + 6} t={t} ulang={0.8} s={0.9} op={0.7 * g} /></g>} />
  </Lihat>);
};
/** 51. MCU perempuan, rambut tertiup, menjawab dengan suara berat */
const S51: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_GAIB} lx={900} ly={700} r={1400} t={t} />
  <KabutMalam t={t} y={1300} op={0.5} c="#c8d0c0" />
  <Lihat cx={540} cy={900} z={1}><WajahIbuJaka x={600} y={900} s={0.72} t={t} seram={0.45} mulut={0.15} lampu={1} kusut={1} /></Lihat>
</g>);
/** 52. CU wajah ibu Jaka: "Karena orang yang membunuh Ibu..." */
const S52: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_GAIB} lx={160} ly={800} r={1500} t={t} />
  <WajahIbuJaka x={540} y={880} s={1.12} t={t} seram={mix(0.45, 0.7, sm(cl(ts_(o) / dur_(o))))} mulut={bicara(o, 0.1, -0.2) * 0.55} lampu={-1} />
</g>);
/** 53. POV dari air: Udin dan Jaka berdiri berdampingan di tepi */
const S53: React.FC<SP> = ({ t, o }) => (<g>
  <LangitMalam su={SU_SENTER} lx={420} ly={1150} r={1100} t={t} bulan={[860, 280, 36]} />
  <RumpunBambu x={140} y={1240} s={0.9} t={t} c="#1a1016" seed={71} condong={0.9} />
  <RumpunBambu x={980} y={1240} s={0.8} t={t} c="#1a1016" seed={72} condong={-0.9} />
  <path d={halus([[-200, 1250], [300, 1220], [800, 1240], [1300, 1230], [1300, 1400], [-200, 1400]])} fill="#140a0c" />
  <Siluet cx={540} cy={1000} lx={420} ly={1150} warna={TEPI} tebal={4}>
    <SosokDepan x={400} y={1260} s={0.6} t={t} jenis="udin" lenganA={60} />
    <SosokDepan x={680} y={1260} s={0.58} t={t} jenis="jaka" basah={1} />
  </Siluet>
  <Pendar x={460} y={980} r={300} c="#fff0c0" t={t} op={0.8} />
  <circle cx={462} cy={978} r={16} fill="#fff8e0" />
  {/* permukaan air di depan kamera (kamera setinggi air) */}
  <AirMalam t={t} y0={1330} lx={460} terang={1} seed={44} />
  <Kabur b={8}><path d={`M -100 1360 ${Array.from({ length: 12 }, (_, i) => `q 50 ${-24 * sn(t * 2 + i)} 100 0`).join(' ')} L 1200 2100 L -100 2100 Z`} fill="#0c080c" opacity={0.8} /></Kabur>
</g>);
/** 54. MCU Udin perlahan menoleh ke arah Jaka */
const S54: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), u = sm(cl((ts - 0.2) / 1.6));
  return (<g>
    <Layar su={SU_SENTER} lx={140} ly={900} r={1400} t={t} />
    <Kabur b={26}><rect x={940} y={300} width={300} height={1600} fill={HITAM} /><ellipse cx={1010} cy={520} rx={170} ry={200} fill={HITAM} /></Kabur>
    <WajahLaki x={mix(500, 560, u)} y={880} s={0.95} t={t} jenis="udin" lampu={-1} cahaya="#ffe0a0" kaget={0.5} lirik={mix(-0.3, 1, u)} keringat={0.6} />
  </g>);
};
/** 55. dari bahu Udin ke Jaka: "Jak... apa maksudnya?" */
const S55: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_SENTER} lx={800} ly={900} r={1300} t={t} />
  <WajahLaki x={680} y={820} s={0.62} t={t} jenis="jaka" lampu={1} basah={0.5} pucat={0.6} lirik={-0.8} cahaya="#ffe2ac" kedipan={false} />
  <Kabur b={10}><Siluet cx={200} cy={1300} lx={800} ly={900} warna={TEPI} tebal={6}><SosokDepan x={180} y={2400} s={1.9} t={t} jenis="udin" belakang /></Siluet></Kabur>
</g>);
/** 56. CU senyum tipis Jaka */
const S56: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_SENTER} lx={960} ly={1000} r={1300} t={t} />
  <WajahLaki x={540} y={880} s={1.08} t={t} jenis="jaka" lampu={1} basah={0.5} pucat={0.6} senyum={mix(0, 0.9, sm(cl(ts_(o) / 1.2)))} lirik={-0.4} terang={0.75} cahaya="#ffe2ac" kedipan={false} />
</g>);
/** 57. MS samping dua tokoh, senter terkulai ke batu */
const S57: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_SENTER} lx={600} ly={1500} r={1100} t={t} />
  <AirMalam t={t} y0={1080} lx={600} terang={0.5} seed={48} />
  <KabutMalam t={t} y={1100} op={0.5} c="#e8c8b0" />
  <BerkasSenter x={380} y={1300} sudut={70} pj={320} lebar={30} t={t} op={0.9} />
  <Siluet cx={540} cy={1100} lx={600} ly={1500} warna={TEPI} tebal={5}>
    <Sosok x={340} y={1560} s={0.62} t={t} dir={1} jenis="udin" bawa="senter" pose={{ ...GESTUR.diam, A: { b: 12, s: 16, g: 0, h: 'genggam' } }} senterArah={70} seed={2} />
    <Sosok x={700} y={1560} s={0.6} t={t} dir={-1} jenis="jaka" pose={GESTUR.diam} angguk={-6} condong={6} basah={1} seed={5} />
  </Siluet>
  <BatuMalam x={540} y={1720} w={1100} h={200} lx={400} ly={1400} seed={50} />
</g>);
/** 58. CU Jaka separuh wajah gelap: "Sebenarnya bukan ibuku yang meneleponmu tadi." */
const S58: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_SENTER} lx={1000} ly={1300} r={1200} t={t} />
  <WajahLaki x={500} y={880} s={1.12} t={t} jenis="jaka" lampu={1} basah={0.4} pucat={0.6} senyum={0.35} terang={0.5} mulut={bicara(o, 0.1, -0.3) * 0.5} lirik={-0.5} cahaya="#ffe2ac" kedipan={false} />
</g>);
/** 59. CU Udin: "Lalu siapa?!" */
const S59: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_SENTER} lx={120} ly={1100} r={1400} t={t} />
  <WajahLaki x={560} y={880} s={1.08} t={t} jenis="udin" kaget={1} marah={0.3} mulut={bicara(o, 0.05, -0.1) * 1.1} keringat={1} lirik={0.6} cahaya="#ffe0a0" />
</g>);
/** 60. profil dua kepala: Jaka mendekatkan mulutnya ke telinga Udin */
const S60: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), u = sm(cl(ts / dur_(o)));
  return (<g>
    <Layar su={SU_SENTER} lx={1000} ly={900} r={1300} t={t} />
    <Kabur b={16}><AirMalam t={t} y0={1200} lx={900} terang={0.6} seed={52} /></Kabur>
    <Profil x={700} y={880} s={1.15} t={t} jenis="udin" dir={1} kaget={0.5} terang={0.8} cahaya="#ffe0a0" />
    <Profil x={mix(140, 330, u)} y={mix(820, 860, u)} s={1.1} t={t} jenis="jaka" dir={1} basah={0.5} terang={0.45} cahaya="#ffe2ac" senyum={0.4} />
  </g>);
};
/** 61. ECU bibir Jaka di telinga Udin: "Ayahku." */
const S61: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_SENTER} lx={1000} ly={800} r={1300} t={t} />
  <Profil x={980} y={900} s={2.4} t={t} jenis="udin" dir={1} kaget={0.7} terang={0.8} cahaya="#ffe0a0" />
  <Profil x={180} y={760} s={2.2} t={t} jenis="jaka" dir={1} basah={0.4} terang={0.4} mulut={bicara(o, 0.1, -0.3) * 0.5} senyum={0.3} cahaya="#ffe2ac" />
</g>);
/** 62. WS Udin berbalik hendak lari */
const S62: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), x = 520 - 120 * sm(cl(ts / 1));
  return (<Lihat cx={560} cy={1200} z={1.55}>
    <DuniaKedung t={t} lx={BATU_JAKA[0] + 60} ly={1120} r={900} refl={0.7} angin={0.4}
      tengah={<Siluet cx={BATU_JAKA[0]} cy={1180} lx={BATU_JAKA[0] + 60} ly={1100} warna={TEPI} tebal={2.5}>
        <Sosok x={x} y={1262} s={0.19} t={t} dir={-1} jenis="udin" jarak={-x * 2} henti={0.1} bawa="senter" pose={GESTUR.kaget} senterArah={160} seed={2} condong={12} />
        <Sosok x={700} y={1262} s={0.18} t={t} dir={-1} jenis="jaka" pose={GESTUR.diam} basah={1} seed={5} />
      </Siluet>} />
  </Lihat>);
};
/** 63. CU tangan pucat dari dalam air mencengkeram kaki Udin (kejut) */
const S63: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), u = sm(cl(ts / 0.25));
  return (<g>
    <Layar su={SU_SENTER} lx={200} ly={600} r={1400} t={t} />
    <TanganAir x={600} y={1000} s={1.25} t={t} u={u} tarik={sm(cl((ts - 0.6) / 1))} />
  </g>);
};
/** 64. sudut rendah: Udin menjerit, senter jatuh berputar */
const S64: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), a = 200 * ts * ts + 30, sy = 1000 + 600 * cl(ts / 1.1) ** 2;
  return (<g>
    <Layar su={SU_SENTER} lx={500} ly={sy} r={1300} t={t} />
    <Profil x={520} y={920} s={1.3} t={t} jenis="udin" dir={-1} menjerit={1} kaget={1} angguk={-14} terang={0.8} cahaya="#ffe0a0" />
    <BerkasSenter x={930} y={sy} sudut={a} pj={700} lebar={26} t={t} op={0.8} />
    <g transform={`translate(930 ${sy}) rotate(${a})`}><Senter x={0} y={0} arah={0} s={1.2} t={t} /></g>
  </g>);
};
/** 65. POV miring: perempuan di air tersenyum */
const S65: React.FC<SP> = ({ t }) => (<g>
  <Layar su={SU_GAIB} lx={420} ly={800} r={1300} t={t} />
  <AirMalam t={t} y0={1420} lx={480} terang={0.6} seed={54} golak={0.3} warna={['#4a5048', '#1a1c18', '#060806']} />
  <HantuAir t={t} x={560} y={1640} s={1.15} angkat={1} lx={300} ly={800} angin={1}
    wajah={<WajahIbuJaka x={22} y={-6} s={0.15} t={t} seram={0.85} mulut={0.25} kusut={0.7} lampu={-1} />} />
</g>);
/** 66. CU wajah perempuan berubah perlahan menjadi wajah ibu Udin */
const S66: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), u = sm(cl((ts - 0.6) / (dur_(o) - 1.2))), gl = Math.max(0, sn(t * 31)) * 30 * Math.sin(Math.PI * u);
  return (<g>
    <Layar su={SU_GAIB} lx={180} ly={800} r={1500} t={t} />
    <g opacity={1 - u} transform={`translate(${gl} 0)`}><WajahIbuJaka x={540} y={880} s={1.05} t={t} seram={0.85} mulut={0.2} lampu={-1} /></g>
    <g opacity={u} transform={`translate(${-gl} 0)`}><WajahIbuUdin x={540} y={880} s={1.05} t={t} seram={0.3} lampu={-1} /></g>
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={0} y={200 + R(Math.floor(t * 12), i) * 1300} width={W} height={4 + 10 * R(i, Math.floor(t * 12))} fill="#d8e0d0" opacity={0.15 * Math.sin(Math.PI * u)} />)}
  </g>);
};
/** 67. ECU ibu Udin, mulut terbuka: "DIN... SEKARANG GILIRANMU PULANG." (kejut) */
const S67: React.FC<SP> = ({ t, o }) => (<g>
  <Layar su={SU_GAIB} lx={160} ly={900} r={1400} t={t} />
  <Lihat cx={520} cy={1000} z={1.45}><WajahIbuUdin x={540} y={880} s={1.05} t={t} seram={0.75} mulut={0.4 + 0.6 * bicara(o, 0, -0.1)} lampu={-1} /></Lihat>
</g>);
/** 68. dari belakang Udin yang terseret ke air: Jaka berdiri di batu tertawa */
const S68: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), sr = sm(cl(ts / dur_(o)));
  return (<g>
    <LangitMalam su={SU_SENTER} lx={600} ly={1200} r={1150} t={t} bulan={[820, 360, 44]} awan={0.5} />
    <Beringin x={980} y={1400} s={0.8} t={t} c="#140a10" seed={13} sisi={-1} />
    <BerkasSenter x={240} y={1560} sudut={-60} pj={700} lebar={28} t={t} op={0.8} />
    <Siluet cx={620} cy={1000} lx={240} ly={1560} warna={TEPI} tebal={5}><Sosok x={620} y={1440} s={0.82} t={t} dir={-1} jenis="jaka" pose={POSE_TERTAWA} tawa={1} basah={1} seed={5} /></Siluet>
    <BatuMalam x={600} y={1500} w={700} h={140} lx={240} ly={1500} seed={56} />
    <AirMalam t={t} y0={1480} lx={300} terang={0.7} golak={0.6} seed={56} />
    {/* Udin terseret: tangan menggapai dari air di depan kamera */}
    <g transform={`translate(${-60 * sr} ${80 * sr})`}>
      <SosokDepan x={330} y={2150} s={1.5} t={t} jenis="udin" belakang lenganA={150} lenganB={130} condong={-10} />
    </g>
    <Riak x={330} y={1700} t={t} ulang={0.9} s={1.4} />
    <g transform="translate(240 1560) rotate(-60)"><Senter x={0} y={0} arah={0} s={0.9} t={t} /></g>
  </g>);
};
/** 69. top shot: riak air, satu wajah muncul perlahan di bawah permukaan */
const S69: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), u = sm(cl((ts - 0.4) / (dur_(o) - 0.6)));
  return (<g>
    <Layar su={SU_GAIB} lx={540} ly={700} r={1300} t={t} />
    <g opacity={0.75}><AirMalam t={t} y0={0} y1={H} lx={540} terang={0.8} seed={58} warna={['#5a6460', '#2a3230', '#0a0c0c']} /></g>
    <Pendar x={540} y={760} r={700} c="#d8e8c8" t={t} op={0.2} />
    <Kabur b={mix(24, 8, u)}><g opacity={0.3 + 0.6 * u}><WajahLaki x={540} y={900} s={0.8} t={t} jenis="ayah" bawahAir={1} pucat={0.7} kedipan={false} pejam={0.3} /></g></Kabur>
    <Riak x={540} y={860} t={t} ulang={1.8} s={2.6} pipih={0.9} op={0.5} />
    <Gelembung x={540} y={700} t={t} n={6} sebar={300} s={1.2} />
  </g>);
};
/** 70. CU wajah ayah Jaka di bawah air, mata terbuka */
const S70: React.FC<SP> = ({ t, o }) => (<g>
  <rect width={W} height={H} fill="#06070a" />
  <Layar su={SU_GAIB} lx={300} ly={500} r={1500} t={t} />
  <Kabur b={3}><WajahLaki x={540} y={880} s={1.1} t={t} jenis="ayah" bawahAir={1} pucat={0.7} kedipan={false} lirik={0} kaget={0.5} cahaya="#e8f0d8" /></Kabur>
  <Gelembung x={480} y={1180} t={t} n={5} sebar={120} s={1.3} />
  <rect width={W} height={H} fill="#1a2a28" opacity={0.25} />
</g>);
/** 71. ESW kedung sepi berkabut, senter tergeletak menyala di batu */
const S71: React.FC<SP> = ({ t, o }) => (<Lihat cx={540} cy={1180} z={1.15}>
  <DuniaKedung t={t} lx={700} ly={1240} r={1000} refl={0.7} kabut={0.75}
    tengah={<g><Riak x={760} y={1150} t={t} ulang={3} s={0.8} op={0.4} /></g>}
    depan={<g><BerkasSenter x={330} y={1512} sudut={-14} pj={560} lebar={20} t={t} op={0.9} /><g transform="translate(330 1512) rotate(-14)"><Senter x={0} y={0} arah={0} s={0.5} t={t} /></g></g>} />
</Lihat>);

// =====================================================================================
// STORYBOARD (71 shot) dengan ritme dan gerak kamera
// =====================================================================================
const SHOTS_TELEPON: CeritaIrama['shots'] = [
  { k: 0, b: 1, set: 's1', cam: 'ESW DI', isi: 'ESW sawah malam, warga berobor mencari Jaka', gerak: [{ jenis: 'dorong', ke: [540, 1190], z: 0.08 }] },
  { k: 0, b: 1.15, set: 's2', cam: 'KENANGAN DO', isi: 'Kenangan: tiga perempuan berwajah sama di ambang pintu rumah Jaka', potong: 'fade', gerak: [{ jenis: 'mundur', dari: [610, 1000], z: 0.1 }] },
  { k: 1, b: 0.8, set: 's3', cam: 'ESW DI', isi: 'ESW rumah panggung Udin, jendela menyala', potong: 'fade', gerak: [{ jenis: 'dorong', ke: [640, 900], z: 0.1 }] },
  { k: 1, b: 1, set: 's4', cam: 'MS GESER', isi: 'MS Udin di balai, HP bergetar di tikar', gerak: [{ jenis: 'geser', dx: -30 }, { jenis: 'genggam', kuat: 0.4 }] },
  { k: 1, b: 0.7, set: 's5', cam: 'SISIP', isi: 'Layar HP: JAKA memanggil', gerak: [{ jenis: 'dorong', ke: [540, 880], z: 0.08 }] },
  { k: 2, b: 1, set: 's6', cam: 'CU DI', isi: 'Tangan gemetar meraih HP', gerak: [{ jenis: 'dorong', ke: [560, 960], z: 0.06 }] },
  { k: 2, b: 1, set: 's7', cam: 'MCU GENGGAM', isi: 'MCU profil Udin menempelkan HP ke telinga', gerak: [{ jenis: 'genggam', kuat: 0.6 }, { jenis: 'dorong', ke: [620, 880], z: 0.05 }] },
  { k: 3, set: 's8', cam: 'CU DI', isi: 'CU wajah Udin, mata melebar', tahan: 0.4, gerak: [{ jenis: 'dorong', ke: [560, 840], z: 0.1 }] },
  { k: 4, set: 's9', cam: 'WS GETAR', isi: 'Udin berdiri mendadak, bayangan besar di dinding', potong: 'keras', gerak: [{ jenis: 'getar', pada: 0.15, kuat: 8 }, { jenis: 'genggam', kuat: 0.6 }] },
  { k: 5, b: 0.55, set: 's10', cam: 'SISIP GESER', isi: 'Kedung malam kosong berkabut', gerak: [{ jenis: 'geser', dx: 40 }] },
  { k: 5, b: 0.45, set: 's11', cam: 'CU GENGGAM', isi: 'Udin melirik ke pintu kamar', gerak: [{ jenis: 'genggam', kuat: 0.7 }] },
  { k: 6, set: 's12', cam: 'OTS DI', isi: 'Dari belakang bahu Udin, cempor di depannya', gerak: [{ jenis: 'dorong', ke: [600, 1100], z: 0.08 }] },
  { k: 7, set: 's13', cam: 'ECU DI', isi: 'ECU HP di telinga, api cempor merunduk', hening: 1, gerak: [{ jenis: 'dorong', ke: [330, 800], z: 0.08 }] },
  { k: 8, set: 's14', cam: 'MS DI LAMBAT', isi: 'Udin membeku, bayangan memanjang', tahan: 0.5, gerak: [{ jenis: 'dorong', ke: [480, 1100], z: 0.12 }] },
  { k: 9, set: 's15', cam: 'SISIP KERAS', isi: 'HP jatuh: Panggilan berakhir', potong: 'keras', kejut: true },
  { k: 10, set: 's16', cam: 'CU DI', isi: 'CU Udin berkeringat, menyadari', gerak: [{ jenis: 'dorong', ke: [520, 850], z: 0.08 }] },
  { k: 11, set: 's17', cam: 'KENANGAN DO', isi: 'Kenangan: makam ibu Jaka', potong: 'fade', tahan: 0.4, gerak: [{ jenis: 'mundur', dari: [480, 1200], z: 0.1 }] },
  { k: 12, b: 0.9, set: 's18', cam: 'MS IKUT', isi: 'Udin keluar rumah menyalakan senter', potong: 'gelap', gerak: [{ jenis: 'geser', dx: 30 }] },
  { k: 12, b: 1, set: 's19', cam: 'ESW IKUT', isi: 'Jalan setapak di bawah bambu, titik senter berjalan', gerak: [{ jenis: 'ikut', jalur: (ts) => [jalan19(ts), 1200], kuat: 0.35 }] },
  { k: 13, b: 0.8, set: 's20', cam: 'DARI BELAKANG', isi: 'Berkas senter menyapu bambu ke tepi kedung', gerak: [{ jenis: 'dorong', ke: [700, 1200], z: 0.06 }] },
  { k: 13, b: 1.2, set: 's21', cam: 'WS DI', isi: 'Senter menangkap punggung orang duduk di tepi air', tahan: 0.3, gerak: [{ jenis: 'dorong', ke: [610, 1180], z: 0.1 }] },
  { k: 13, b: 0.9, set: 's22', cam: 'MS DI', isi: 'MS punggung Jaka, rambut basah menetes', gerak: [{ jenis: 'dorong', ke: [540, 1150], z: 0.06 }] },
  { k: 14, set: 's23', cam: 'MCU GENGGAM', isi: 'Udin memanggil: Jaka?', gerak: [{ jenis: 'genggam', kuat: 0.7 }] },
  { k: 15, set: 's24', cam: 'CU DI', isi: 'Kepala Jaka menoleh perlahan', hening: 0.8, gerak: [{ jenis: 'dorong', ke: [560, 880], z: 0.06 }] },
  { k: 16, set: 's25', cam: 'CU KERAS', isi: 'Wajah Jaka pucat basah di cahaya senter', potong: 'keras', tahan: 0.3, gerak: [{ jenis: 'dorong', ke: [560, 860], z: 0.05 }, { jenis: 'hentak', pada: 0, z: 0.03 }] },
  { k: 17, set: 's26', cam: 'MS GENGGAM', isi: 'Jaka tersenyum lemah: akhirnya kamu datang', gerak: [{ jenis: 'genggam', kuat: 0.5 }, { jenis: 'dorong', ke: [560, 1100], z: 0.05 }] },
  { k: 18, set: 's27', cam: 'WS IKUT', isi: 'Udin melangkah cepat menghampiri Jaka', gerak: [{ jenis: 'geser', dx: -50 }] },
  { k: 19, set: 's28', cam: 'MS GESER', isi: 'Udin memarahi, Jaka duduk', gerak: [{ jenis: 'geser', dx: 30 }, { jenis: 'genggam', kuat: 0.4 }] },
  { k: 20, set: 's29', cam: 'CU DI', isi: 'Tangan Jaka pucat menarik pergelangan Udin', gerak: [{ jenis: 'dorong', ke: [640, 900], z: 0.06 }] },
  { k: 21, b: 0.55, set: 's30', cam: 'MCU GENGGAM', isi: 'Dua kepala berdekatan, Jaka berbisik', gerak: [{ jenis: 'genggam', kuat: 0.6 }] },
  { k: 21, b: 0.45, set: 's31', cam: 'SISIP DI', isi: 'Permukaan air bergelembung', gerak: [{ jenis: 'dorong', ke: [600, 1000], z: 0.1 }] },
  { k: 22, set: 's32', cam: 'CU DI', isi: 'Udin: Siapa?', gerak: [{ jenis: 'dorong', ke: [540, 860], z: 0.05 }] },
  { k: 23, set: 's33', cam: 'OTS DI', isi: 'Dari belakang Jaka: menunjuk ke tengah kedung', gerak: [{ jenis: 'dorong', ke: [600, 1000], z: 0.06 }] },
  { k: 24, set: 's34', cam: 'CU GESER', isi: 'Senter berputar, berkas menyapu air', gerak: [{ jenis: 'geser', dx: -40 }] },
  { k: 25, b: 1.1, set: 's35', cam: 'WS DI', isi: 'Senter menangkap perempuan berdiri di atas air', tahan: 0.4, gerak: [{ jenis: 'dorong', ke: [800, 1050], z: 0.1 }] },
  { k: 25, b: 1, set: 's36', cam: 'MS DI LAMBAT', isi: 'MS perempuan, rambut menutup wajah', tahan: 0.4, hening: 1, gerak: [{ jenis: 'dorong', ke: [560, 900], z: 0.1 }] },
  { k: 26, set: 's37', cam: 'LOW GESER', isi: 'Kaki Udin mundur di batu licin', gerak: [{ jenis: 'geser', dx: 40 }] },
  { k: 27, set: 's38', cam: 'MCU GENGGAM', isi: 'Udin ketakutan, senter gemetar', gerak: [{ jenis: 'genggam', kuat: 1 }] },
  { k: 28, set: 's39', cam: 'CU DI', isi: 'Profil Jaka mendekat berbisik', gerak: [{ jenis: 'dorong', ke: [600, 880], z: 0.06 }] },
  { k: 29, set: 's40', cam: 'ECU TAHAN', isi: 'ECU mata Jaka menatap air: Ibuku.', tahan: 0.7, hening: 0.9, gerak: [{ jenis: 'dorong', ke: [540, 900], z: 0.05 }] },
  { k: 30, set: 's41', cam: 'MS GETAR', isi: 'Udin membentak, berkas goyang', gerak: [{ jenis: 'getar', pada: 0.05, kuat: 7 }, { jenis: 'genggam', kuat: 0.6 }] },
  { k: 31, set: 's42', cam: 'CU DI', isi: 'Mata Jaka berkaca-kaca', gerak: [{ jenis: 'dorong', ke: [580, 840], z: 0.08 }] },
  { k: 32, b: 1.2, set: 's43', cam: 'ESW DO', isi: 'ESW kedung: dua tokoh di batu, perempuan jauh', gerak: [{ jenis: 'mundur', dari: [610, 1200], z: 0.1 }] },
  { k: 32, b: 1, set: 's44', cam: 'CU DI', isi: 'Jaka separuh gelap: mengakui sesuatu', hening: 0.8, gerak: [{ jenis: 'dorong', ke: [520, 860], z: 0.08 }] },
  { k: 33, set: 's45', cam: 'MS KEJUT', isi: 'Perempuan mengangkat kepala', kejut: true, potong: 'keras', gerak: [{ jenis: 'dorong', ke: [560, 1000], z: 0.06 }] },
  { k: 34, set: 's46', cam: 'CU DI LAMBAT', isi: 'Wajah ibu Jaka: pulanglah', gerak: [{ jenis: 'dorong', ke: [540, 860], z: 0.08 }] },
  { k: 35, set: 's47', cam: 'MS GENGGAM', isi: 'Jaka berlutut menangis', gerak: [{ jenis: 'genggam', kuat: 0.6 }] },
  { k: 36, b: 1, set: 's48', cam: 'LOW GETAR', isi: 'Jaka berteriak ke arah air', gerak: [{ jenis: 'getar', pada: 0.1, kuat: 10 }, { jenis: 'miring', sudut: -2 }] },
  { k: 36, b: 1, set: 's49', cam: 'WS DO', isi: 'Dari atas air: Jaka kecil berteriak', gerak: [{ jenis: 'mundur', dari: [620, 1200], z: 0.12 }] },
  { k: 37, set: 's50', cam: 'WS KEJUT', isi: 'Air kedung bergolak', kejut: true, potong: 'keras', gerak: [{ jenis: 'genggam', kuat: 1.2 }] },
  { k: 38, set: 's51', cam: 'MCU DI', isi: 'Perempuan menjawab, rambut tertiup', gerak: [{ jenis: 'dorong', ke: [600, 900], z: 0.06 }] },
  { k: 39, b: 1.1, set: 's52', cam: 'CU DI', isi: 'Wajah ibu Jaka: orang yang membunuh Ibu', gerak: [{ jenis: 'dorong', ke: [540, 880], z: 0.1 }] },
  { k: 39, b: 0.9, set: 's53', cam: 'POV DI', isi: 'POV dari air: Udin dan Jaka berdampingan', hening: 0.8, tahan: 0.4, gerak: [{ jenis: 'dorong', ke: [540, 1000], z: 0.1 }] },
  { k: 40, set: 's54', cam: 'MCU GENGGAM', isi: 'Udin perlahan menoleh ke Jaka', gerak: [{ jenis: 'genggam', kuat: 0.5 }] },
  { k: 41, set: 's55', cam: 'OTS DI', isi: 'Dari bahu Udin ke Jaka', gerak: [{ jenis: 'dorong', ke: [680, 820], z: 0.06 }] },
  { k: 42, set: 's56', cam: 'CU DI', isi: 'Senyum tipis Jaka', tahan: 0.4, gerak: [{ jenis: 'dorong', ke: [540, 900], z: 0.08 }] },
  { k: 43, set: 's57', cam: 'MS GESER', isi: 'Dua tokoh dari samping, senter terkulai', gerak: [{ jenis: 'geser', dx: 30 }] },
  { k: 44, set: 's58', cam: 'CU DI', isi: 'Jaka: bukan ibuku yang meneleponmu', gerak: [{ jenis: 'dorong', ke: [500, 860], z: 0.08 }] },
  { k: 45, set: 's59', cam: 'CU GETAR', isi: 'Udin: Lalu siapa?!', gerak: [{ jenis: 'getar', pada: 0.05, kuat: 7 }] },
  { k: 46, set: 's60', cam: 'PROFIL DI', isi: 'Jaka mendekatkan mulut ke telinga Udin', gerak: [{ jenis: 'dorong', ke: [520, 880], z: 0.06 }] },
  { k: 47, set: 's61', cam: 'ECU TAHAN', isi: 'Bisikan: Ayahku.', tahan: 0.8, hening: 1, gerak: [{ jenis: 'dorong', ke: [600, 860], z: 0.04 }] },
  { k: 48, b: 0.8, set: 's62', cam: 'WS IKUT', isi: 'Udin berbalik hendak lari', gerak: [{ jenis: 'geser', dx: 40 }] },
  { k: 48, b: 1.2, set: 's63', cam: 'CU KEJUT', isi: 'Tangan pucat mencengkeram kaki dari dalam air', kejut: true, potong: 'keras' },
  { k: 49, set: 's64', cam: 'LOW GETAR', isi: 'Udin menjerit, senter jatuh berputar', gerak: [{ jenis: 'getar', pada: 0, kuat: 14 }, { jenis: 'miring', sudut: 3 }] },
  { k: 50, set: 's65', cam: 'POV MIRING', isi: 'Perempuan di air tersenyum', gerak: [{ jenis: 'miring', sudut: -4 }, { jenis: 'genggam', kuat: 0.8 }] },
  { k: 51, set: 's66', cam: 'CU DI LAMBAT', isi: 'Wajah berubah menjadi ibu Udin', tahan: 0.4, gerak: [{ jenis: 'dorong', ke: [540, 880], z: 0.1 }] },
  { k: 52, set: 's67', cam: 'ECU KEJUT', isi: 'Ibu Udin: sekarang giliranmu pulang', kejut: true, potong: 'keras' },
  { k: 53, set: 's68', cam: 'DARI BELAKANG DO', isi: 'Udin terseret, Jaka tertawa di batu', gerak: [{ jenis: 'mundur', dari: [620, 1100], z: 0.1 }] },
  { k: 54, set: 's69', cam: 'TOP DI', isi: 'Permukaan kedung, satu wajah muncul', hening: 0.6, gerak: [{ jenis: 'dorong', ke: [540, 880], z: 0.12 }] },
  { k: 55, set: 's70', cam: 'CU KEJUT', isi: 'Wajah ayah Jaka di bawah air', potong: 'keras', kejut: true, tahan: 0.5 },
  { k: 56, set: 's71', cam: 'ESW DO', isi: 'Kedung sepi berkabut, senter tergeletak menyala', potong: 'gelap', gerak: [{ jenis: 'mundur', dari: [540, 1200], z: 0.12, ease: 'out' }] },
];
SHOTS_TELEPON.forEach((sh) => { sh.gerak = (sh.gerak ?? []).map((g) => (g.jenis === 'dorong' || g.jenis === 'mundur') && g.pusat === undefined ? { ...g, pusat: 0 } : g); });

export const TELEPON: CeritaIrama = {
  id: 'TeleponKedung', judul: 'Kedung 2: Telepon dari Jaka', audio: 'vo/telepon-campur.mp3', judulAtas: true, ekor: 2.4,
  kalimat: KALIMAT_TELEPON,
  label: { Jaka: 'JAKA', Udin: 'UDIN' }, gaib: ['Suara'],
  shots: SHOTS_TELEPON,
  sets: { s1: S1, s2: S2, s3: S3, s4: S4, s5: S5, s6: S6, s7: S7, s8: S8, s9: S9, s10: S10, s11: S11, s12: S12, s13: S13, s14: S14, s15: S15, s16: S16, s17: S17, s18: S18, s19: S19, s20: S20, s21: S21, s22: S22, s23: S23, s24: S24, s25: S25, s26: S26, s27: S27, s28: S28, s29: S29, s30: S30, s31: S31, s32: S32, s33: S33, s34: S34, s35: S35, s36: S36, s37: S37, s38: S38, s39: S39, s40: S40, s41: S41, s42: S42, s43: S43, s44: S44, s45: S45, s46: S46, s47: S47, s48: S48, s49: S49, s50: S50, s51: S51, s52: S52, s53: S53, s54: S54, s55: S55, s56: S56, s57: S57, s58: S58, s59: S59, s60: S60, s61: S61, s62: S62, s63: S63, s64: S64, s65: S65, s66: S66, s67: S67, s68: S68, s69: S69, s70: S70, s71: S71 },
};
