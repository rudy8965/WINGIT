import React from 'react';
import type { SP } from '../tipe';
import { W, sn, cl, sm, mix, R } from '../visual/alat';
import { Pendar, Kabur, Teplok, BayangLantai } from '../visual/cahaya';
import { GESTUR, jalankanGestur, mulutBicara } from '../visual/gestur';
import { HITAM, SU_RUMAH, SU_PAGI, SU_DINGIN, LangitBasah, KabutTipis, RumputBasah, lampuSurau, Surau, Sumur, Kamboja, Pisang, PagarBambu, Genangan, TanahBecek, JejakKaki, RumahNenek, DesaJauh } from './alam';
import { Orang, ProfilDekat, PerempuanSumur, POSE_KITAB, POSE_TEPLOK } from './tokoh';
import { Kenangan } from './bantu';

// Adegan 36 sampai 51 (kalimat 27 sampai 37): Sekar berlari pulang, cerita nenek, jejak kaki pagi, penutup.

const ts_ = (o: Record<string, any>) => o._ts ?? 0;
const p_ = (o: Record<string, any>) => o._p ?? 0;

/** cipratan air di kaki pelari */
const Ciprat: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => (<g fill="#e8d8c0">
  {Array.from({ length: 8 }, (_, i) => { const ph = (t * 2.2 + R(i, 3)) % 1; return <ellipse key={i} cx={x + (R(i, 4) - 0.7) * 160 * ph * s} cy={y - 140 * s * ph * (1 - ph) * 4 * R(i, 5)} rx={4 * s} ry={7 * s} opacity={0.7 * (1 - ph)} />; })}
</g>);

/** 36. Sekar berlari di jalan basah dari samping, Al-Qur'an didekap, air terciprat (kamera ikut cepat, latar bergeser) */
export const C36: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), jalan = 900 * ts, x = 420;
  return (<g>
    <LangitBasah lx={-400} ly={900} r={1400} t={t} bulan={[820, 330]} awan={0.7} />
    <g transform={`translate(${-jalan * 0.15} 0)`}><DesaJauh t={t} y={1480} sawah={false} /></g>
    <g transform={`translate(${-jalan * 0.6} 0)`}>{[0, 1, 2, 3].map((i) => <Pisang key={i} t={t} x={300 + i * 900} y={1500} s={0.6} seed={i} />)}</g>
    <TanahBecek y={1500} t={t} lx={-400} />
    <g transform={`translate(${-((jalan) % 1400)} 0)`}>{[0, 1, 2].map((i) => <Genangan key={i} x={300 + i * 1400} y={1640} rx={240} ry={34} t={t} px={-200} seed={i} />)}</g>
    <Orang x={x} y={1560} s={0.62} t={t} jenis="sekar" jarak={jalan * 0.9} henti={0} condong={14} pose={POSE_KITAB} bawa="kitab" seed={4} />
    <Ciprat x={x} y={1560} t={t} s={0.9} />
    <g transform={`translate(${-((jalan * 1.6) % 2200)} 0)`}><PagarBambu x0={-200} x1={4000} y={1930} h={300} seed={5} /></g>
  </g>);
};

/** 37. WS jalan desa, rumah nenek dengan pintu terang di ujung, Sekar kecil berlari ke arahnya */
export const C37: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), x = 160 + 190 * ts;
  return (<g>
    <LangitBasah su={SU_RUMAH} lx={760} ly={1200} r={1100} t={t} bulan={[200, 300]} awan={0.7} />
    <Kamboja t={t} x={1000} y={1300} s={0.6} seed={3} />
    <RumahNenek x={760} y={1320} s={0.5} t={t} />
    <TanahBecek y={1310} t={t} lx={760} />
    <Orang x={x} y={1480} s={0.3} t={t} jenis="sekar" jarak={190 * ts * 1.6} henti={0} condong={14} pose={POSE_KITAB} bawa="kitab" seed={4} />
    <Genangan x={420} y={1640} rx={260} ry={40} t={t} px={760} />
    <RumputBasah t={t} x0={-20} x1={1100} y={1930} h={180} seed={7} />
  </g>);
};

/** 38. ambang pintu: Sekar memeluk nenek, nenek mengangkat teplok */
export const C38: React.FC<SP> = ({ t, o }) => {
  const p = p_(o), dekat = sm(cl(p * 2));
  return (<g>
    <LangitBasah su={SU_RUMAH} lx={540} ly={900} r={1200} t={t} awan={0.4} />
    <RumahNenek x={540} y={1900} s={2.6} t={t} />
    <Orang x={680} y={1860} s={0.95} t={t} jenis="nenek" dir={-1} pose={POSE_TEPLOK} bawa="teplok" angguk={16} seed={2} />
    <Orang x={mix(300, 540, dekat)} y={1880} s={0.62} t={t} jenis="sekar" dir={1} pose={campur(dekat)} condong={12 * dekat} angguk={-6} seed={4} />
  </g>);
};
const campur = (u: number) => (u > 0.5 ? GESTUR.raih : POSE_KITAB);

/** 39. CU nenek menatap ke arah surau di kejauhan, teplok di samping wajah */
export const C39: React.FC<SP> = ({ t, o }) => (<g>
  <LangitBasah su={SU_RUMAH} lx={860} ly={1300} r={1200} t={t} awan={0.3} />
  <Pendar x={860} y={1300} r={800} t={t} op={0.6} />
  <ProfilDekat x={560} y={1020} s={1.2} t={t} jenis="nenek" dir={-1} lirik={0.9} tunduk={4} />
  <Teplok x={880} y={1480} s={1.6} t={t} />
</g>);

/** sumur siang mendung untuk cerita nenek (dingin) */
const SumurSiang: React.FC<{ t: number; children?: React.ReactNode; tali?: number; timba?: number | null }> = ({ t, children, tali = 0, timba = 120 }) => (<g>
  <LangitBasah su={SU_DINGIN} lx={700} ly={300} r={1500} t={t} awan={0.8} />
  <Kamboja t={t} x={940} y={1360} s={0.85} c="#1c2224" bunga="#dfe4e0" tepi="#cfd8d4" />
  <rect x={-100} y={1350} width={W + 200} height={700} fill="#1c2224" />
  <Sumur x={520} y={1460} s={0.85} t={t} lx={700} papan={false} timba={timba} tali={tali} c="#141a1c" tepi="#cfd8d4" />
  {children}
  <RumputBasah t={t} x0={-20} x1={1100} y={1940} h={140} c="#0e1214" seed={4} />
</g>);

/** 40. kenangan dingin: perempuan menimba, tali putus, ia tercebur (potong cepat) */
export const C40: React.FC<SP> = ({ t, o }) => {
  const p = p_(o), jatuh = sm(cl((p - 0.45) / 0.4));
  return (<Kenangan t={t} jenis="dingin">
    <SumurSiang t={t} timba={jatuh > 0 ? null : 160}>
      <g transform={`rotate(${50 * jatuh} 600 1360)`} opacity={1 - sm(cl((p - 0.8) / 0.2))}><g transform={`translate(${30 * jatuh} ${260 * jatuh * jatuh})`}>
        <Orang x={720} y={1470} s={0.5} t={t} jenis="ibu" dir={-1} condong={20 + 30 * jatuh} pose={GESTUR.raih} seed={6} c="#141a1c" /></g></g>
    </SumurSiang>
  </Kenangan>);
};

/** 41. kenangan: perempuan menimba air, seorang balita menunggu di dekatnya */
export const C41: React.FC<SP> = ({ t, o }) => (<Kenangan t={t} jenis="dingin">
  <SumurSiang t={t} tali={ts_(o) * 40} timba={80 + 60 * sn(ts_(o) * 1.4)}>
    <Orang x={720} y={1470} s={0.5} t={t} jenis="ibu" dir={-1} condong={14} pose={jalankanGestur([[0, 'raih'], [1, 'diam'], [2, 'raih']], ts_(o) % 3)} seed={6} c="#141a1c" />
    <Orang x={250} y={1560} s={0.26} t={t} jenis="anak" seed={9} c="#141a1c" angguk={-8} />
  </SumurSiang>
</Kenangan>);

/** 42. malam: perempuan sumur berdiri di samping sumur memegang tali, menunggu, rambut menetes (mundur, hening) */
export const C42: React.FC<SP> = ({ t }) => {
  const [lx, ly] = [-300, 900];
  return (<g>
    <LangitBasah su={SU_DINGIN} lx={lx} ly={ly} r={1200} t={t} bulan={[820, 360]} awan={0.7} />
    <Pendar x={600} y={1200} r={700} c="#7a9ab4" t={t} op={0.35} />
    <Pisang t={t} x={980} y={1400} s={0.8} seed={6} />
    <TanahBecek y={1390} t={t} lx={lx} kilau="#b8c8d0" />
    <Sumur x={420} y={1520} s={0.85} t={t} lx={lx} papan timba={null} tepi="#b8c8d0" />
    <PerempuanSumur x={700} y={1560} s={0.62} t={t} dir={-1} kilap="#9fb0ac" seed={5} />
    <KabutTipis t={t} y={1540} op={0.45} c="#98a8b0" />
    <RumputBasah t={t} x0={-20} x1={1100} y={1930} h={160} seed={13} />
  </g>);
};

/** 43. MCU di ambang pintu: nenek menunduk berbisik ke Sekar */
export const C43: React.FC<SP> = ({ t, o }) => {
  const m = mulutBicara(ts_(o), [[0.2, (o._dur ?? 2.5) - 0.3]], 5);
  return (<g>
    <LangitBasah su={SU_RUMAH} lx={540} ly={800} r={1200} t={t} awan={0.2} />
    <RumahNenek x={540} y={2900} s={4.2} t={t} />
    <ProfilDekat x={300} y={1150} s={0.82} t={t} jenis="nenek" dir={1} tunduk={14} mulut={m * 0.6} lirik={0.7} />
    <ProfilDekat x={860} y={1480} s={0.66} t={t} jenis="sekar" dir={-1} belalak={0.6} lirik={0.9} tangis={0.6} />
  </g>);
};

/** 44. nenek menutup pintu; cahaya teplok menyempit jadi celah (statis, hening) */
export const C44: React.FC<SP> = ({ t, o }) => {
  const b = 1 - sm(cl(p_(o) * 1.3));
  return (<g>
    <LangitBasah su={SU_RUMAH} lx={540} ly={1300} r={900 * (0.4 + 0.6 * b)} t={t} bulan={[220, 320]} awan={0.7} />
    <Kamboja t={t} x={980} y={1420} s={0.7} seed={8} />
    <RumahNenek x={540} y={1460} s={1.05} t={t} buka={b} terang={0.4 + 0.6 * b} />
    <TanahBecek y={1450} t={t} lx={540} />
    <RumputBasah t={t} x0={-20} x1={1100} y={1930} h={170} seed={15} />
  </g>);
};

/** 45. pagi berkabut: warga mengerumuni sumur yang papannya bergeser (fade masuk) */
export const C45: React.FC<SP> = ({ t }) => (<g>
  <LangitBasah su={SU_PAGI} lx={880} ly={760} r={1500} t={t} awan={0.4} />
  <Surau x={60} y={1300} s={0.6} t={t} dir={1} lampu={false} c="#2a2228" tepi="#ffe0b0" />
  <Kamboja t={t} x={980} y={1320} s={0.8} c="#2a2228" bunga="#f4ead8" tepi="#ffe0b0" />
  <TanahBecek y={1300} t={t} lx={880} c="#3a3036" kilau="#ffe8c8" />
  <Sumur x={560} y={1480} s={0.75} t={t} lx={320} papan geser={0.45} timba={null} c="#221c20" tepi="#ffe0b0" />
  <Orang x={300} y={1560} s={0.4} t={t} jenis="warga" caping seed={2} c="#221c20" angguk={10} />
  <Orang x={410} y={1600} s={0.42} t={t} jenis="kakek" seed={3} c="#221c20" angguk={14} pose={GESTUR.tunjuk} />
  <Orang x={790} y={1580} s={0.41} t={t} jenis="warga" dir={-1} seed={5} c="#221c20" angguk={12} />
  <Orang x={900} y={1620} s={0.43} t={t} jenis="warga" dir={-1} caping seed={7} c="#221c20" pose={GESTUR.tutupMulut} />
  <KabutTipis t={t} y={1400} op={0.55} c="#e8dcd0" tebal={360} />
  <RumputBasah t={t} x0={-20} x1={1100} y={1930} h={150} c="#1c181c" seed={16} />
</g>);

/** 46. CU papan penutup bergeser, celah hitam ke dalam sumur (dorong) */
export const C46: React.FC<SP> = ({ t, o }) => (<g>
  <LangitBasah su={SU_PAGI} lx={900} ly={300} r={1500} t={t} awan={0.4} />
  <TanahBecek y={900} t={t} lx={900} c="#3a3036" kilau="#ffe8c8" />
  <Sumur x={440} y={2100} s={2.4} t={t} lx={900} papan geser={0.45 + 0.04 * p_(o)} timba={null} c="#221c20" tepi="#ffe0b0" />
  <KabutTipis t={t} y={900} op={0.4} c="#e8dcd0" />
</g>);

/** 47-49. jejak kaki kecil basah: dari bibir sumur, menyusuri jalan setapak, berhenti di depan pintu rumah nenek */
export const C47: React.FC<SP> = ({ t, o }) => (<g>
  <LangitBasah su={SU_PAGI} lx={900} ly={400} r={1500} t={t} awan={0.4} />
  <TanahBecek y={700} t={t} lx={900} c="#3a3036" kilau="#ffe8c8" tinggi={60} />
  <Sumur x={260} y={1050} s={1.3} t={t} lx={900} papan geser={0.5} timba={null} c="#221c20" tepi="#ffe0b0" />
  <JejakKaki x0={420} y0={1180} x1={760} y1={1900} n={9} u={sm(cl(p_(o) * 1.5))} s0={2.2} s1={4} t={t} c="#140e10" kilau="#ffe8c8" />
  <KabutTipis t={t} y={900} op={0.35} c="#e8dcd0" />
</g>);
export const C48: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), g = 160 * ts;
  return (<g>
    <LangitBasah su={SU_PAGI} lx={900} ly={500} r={1500} t={t} awan={0.4} />
    <g transform={`translate(${-g * 0.3} 0)`}><DesaJauh t={t} y={1000} sawah c="#4a4048" c2="#3a3038" kilau="#ffe8c8" /></g>
    <TanahBecek y={1000} t={t} lx={900} c="#3a3036" kilau="#ffe8c8" />
    <g transform={`translate(${-g} 0)`}>
      <JejakKaki x0={-100} y0={1500} x1={1600} y1={1420} n={14} u={1} s0={2.6} s1={2.6} t={t} c="#140e10" kilau="#ffe8c8" />
      <Genangan x={600} y={1700} rx={260} ry={40} t={t} px={900} kilau="#ffe8c8" />
    </g>
    <g transform={`translate(${-g * 1.5} 0)`}><PagarBambu x0={-200} x1={2200} y={1900} h={320} c="#1c181c" tepi="#ffe8c8" /></g>
  </g>);
};
export const C49: React.FC<SP> = ({ t, o }) => (<g>
  <LangitBasah su={SU_PAGI} lx={900} ly={600} r={1500} t={t} awan={0.4} />
  <RumahNenek x={540} y={1420} s={1.15} t={t} buka={0} terang={0} c="#221c20" tepi="#ffe0b0" />
  <TanahBecek y={1410} t={t} lx={900} c="#3a3036" kilau="#ffe8c8" />
  <JejakKaki x0={520} y0={1960} x1={540} y1={1450} n={8} u={sm(cl(p_(o) * 1.4))} s0={4} s1={2} t={t} c="#140e10" kilau="#ffe8c8" />
  <KabutTipis t={t} y={1350} op={0.3} c="#e8dcd0" />
</g>);

/** 50. malam ini: surau gelap, lampu serambi tinggal kedip kecil, sumur di belakangnya (mundur pelan, hening) */
export const C50: React.FC<SP> = ({ t }) => {
  const [lx, ly] = lampuSurau(380, 1400, 0.72, 1);
  return (<g>
    <LangitBasah lx={lx} ly={ly} r={600} t={t} bulan={[180, 300]} awan={0.8} />
    <Sumur x={860} y={1300} s={0.45} t={t} lx={lx - 860} papan geser={0.45} timba={null} />
    <Surau x={380} y={1400} s={0.72} t={t} redup={0.75} />
    <TanahBecek y={1390} t={t} lx={lx} />
    <KabutTipis t={t} y={1380} op={0.4} />
    <RumputBasah t={t} x0={-20} x1={1100} y={1930} h={200} seed={17} />
  </g>);
};

/** 51. kerekan berputar sendiri, tali turun ke celah papan; lalu potong gelap */
export const C51: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), p = p_(o);
  return (<g>
    <LangitBasah lx={-400} ly={1500} r={1300} t={t} awan={0.7} />
    <g transform="rotate(4 540 960)"><Sumur x={600} y={2050} s={1.75} t={t} lx={-900} putar={-200 * ts} tali={ts * 80} papan geser={0.45} timba={null} tali_tegang={1} /></g>
    <KabutTipis t={t} y={1700} op={0.4} />
    <rect x={-200} y={-200} width={W + 400} height={2400} fill="#000" opacity={sm(cl((p - 0.75) / 0.25))} />
  </g>);
};

export const SET3 = { c36: C36, c37: C37, c38: C38, c39: C39, c40: C40, c41: C41, c42: C42, c43: C43, c44: C44, c45: C45, c46: C46, c47: C47, c48: C48, c49: C49, c50: C50, c51: C51 };
