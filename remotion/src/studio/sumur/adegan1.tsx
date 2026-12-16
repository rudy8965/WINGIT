import React from 'react';
import type { SP } from '../tipe';
import { W, H, sn, cl, sm, mix, R } from '../visual/alat';
import { Pendar, Kabur } from '../visual/cahaya';
import { GESTUR, jalankanGestur, mulutBicara } from '../visual/gestur';
import { HITAM, SU_SERAMBI, SU_SIANG, LangitBasah, KabutTipis, TetesAtap, RiakGenangan, RumputBasah, LampuGantung, lampuSurau, Surau, Sumur, Kamboja, Pisang, PagarBambu, Genangan, TanahBecek, Nisan, DesaJauh } from './alam';
import { Orang, TanganPucat, ProfilDekat, POSE_KITAB } from './tokoh';
import { Kenangan, RambutJuntai, Embun, Serambi, TanganKecil, PintuDekat } from './bantu';

// Adegan 1 sampai 18 (kalimat 0 sampai 11): pembuka seram, cerita mundur ke desa, Sekar mengunci surau.
// Satu cahaya hangat per shot: lampu minyak serambi surau (atau siang sepia di kenangan).

const ts_ = (o: Record<string, any>) => o._ts ?? 0;
const p_ = (o: Record<string, any>) => o._p ?? 0;

/** 1. ECU tangan pucat mencengkeram tali ijuk yang tegang di bibir sumur; lampu serambi jauh di kanan atas */
export const A1: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o);
  return (<g>
    <LangitBasah lx={930} ly={220} r={900} t={t} awan={0.3} />
    <Kabur b={10}><LampuGantung x={930} y={140} s={0.42} t={t} rantai={120} /></Kabur>
    <Pendar x={930} y={240} r={420} t={t} op={0.7} />
    {/* bibir sumur bata di bawah, kabur karena dekat */}
    <Kabur b={6}><g fill={HITAM}><path d={`M -100 1640 Q 540 1540 1180 1640 L 1180 2100 L -100 2100 Z`} />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-60 + i * 150} ${1640 - 50 * sn((i / 8) * Math.PI)} l 130 0`} stroke="#3a2418" strokeWidth={4} />)}</g></Kabur>
    <TanganPucat x={560} y={980} s={1.12} t={t} tarik={ts * 70} lampu={1} />
  </g>);
};

/** 2. CU Sekar membeku, mata terbelalak ke depan, napas berembun; di belakang bahunya rambut basah menjuntai dari gelap */
export const A2: React.FC<SP> = ({ t, o }) => {
  const p = p_(o);
  return (<g>
    <LangitBasah lx={1060} ly={620} r={1200} t={t} awan={0.2} />
    <Pendar x={1080} y={600} r={600} t={t} op={0.5} />
    <Pendar x={120} y={620} r={640} c="#7a9ab0" t={t} op={0.7} />
    <Kabur b={9}><RambutJuntai x={150} y0={-100} y1={1100 + 120 * sm(p)} lebar={300} t={t} seed={3} kilap="#9ab0b8" /></Kabur>
    <ProfilDekat x={560} y={1020} s={1.02} t={t} jenis="sekar" belalak={0.85} lirik={0.9} napasTahan={1} keringat={0.6} />
    <Embun x={990} y={1030} t={t + 0.6} s={1.1} />
  </g>);
};

/** 3. ECU belakang kepala Sekar: helai rambut basah hitam menyentuh kerudung dari belakang, tetes air jatuh ke bahu */
export const A3: React.FC<SP> = ({ t, o }) => {
  const p = p_(o), ts = ts_(o);
  return (<g>
    <LangitBasah lx={900} ly={760} r={1300} t={t} awan={0.2} />
    <Pendar x={560} y={820} r={700} c="#7a9ab0" t={t} op={0.6} />
    <ProfilDekat x={330} y={1180} s={0.9} t={t} jenis="sekar" belalak={0.7} lirik={1} napasTahan={1} />
    <RambutJuntai x={60} y0={-120} y1={470 + 220 * sm(p)} lebar={300} t={t} seed={7} kilap="#a8bcc4" />
    {[0, 1, 2].map((i) => { const ph = ((ts + i * 0.55) % 1.6) / 1.6; return <ellipse key={i} cx={60 + 60 * i} cy={mix(760, 1400, ph * ph)} rx={7} ry={13} fill="#c8d4cc" opacity={0.8 * (1 - ph)} />; })}
  </g>);
};

/** 4. kenangan sepia siang: makam ibu, nisan kayu dan kamboja; Sekar kecil menabur bunga, nenek di belakangnya */
export const A4: React.FC<SP> = ({ t, o }) => (<Kenangan t={t}>
  <LangitBasah su={SU_SIANG} lx={820} ly={380} r={1500} t={t} awan={0.4} />
  <DesaJauh t={t} y={1050} sawah={false} c="#4a3420" c2="#3a2818" />
  <Kamboja t={t} x={900} y={1440} s={1.15} c="#2a1a10" bunga="#f4ead8" tepi="#ffe0a0" />
  <rect x={-100} y={1400} width={W + 200} height={700} fill="#3a2616" />
  <Nisan x={560} y={1460} s={2.2} t={t} c="#22140c" />
  <Nisan x={190} y={1420} s={0.8} t={t} c="#22140c" seed={3} />
  <Orang x={250} y={1560} s={0.62} t={t} jenis="nenek" angguk={18} c="#22140c" seed={2} />
  <Orang x={800} y={1600} s={0.46} t={t} jenis="sekar" dir={-1} angguk={26} pose={GESTUR.raih} c="#22140c" seed={4} />
  {Array.from({ length: 10 }, (_, i) => { const ph = ((ts_(o) * 0.8 + R(i)) % 1); return <circle key={i} cx={690 - 90 * ph + 40 * R(i, 2)} cy={1420 + 140 * ph} r={6} fill="#f0d8c0" opacity={1 - ph} />; })}
  <RumputBasah t={t} x0={-20} x1={1100} y={1940} h={120} c="#1a0e08" />
</Kenangan>);

/** 5. kembali: mata Sekar berkaca-kaca, bibir gemetar (dorong ke mata) */
export const A5: React.FC<SP> = ({ t, o }) => (<g>
  <LangitBasah lx={1080} ly={640} r={1300} t={t} awan={0.2} />
  <ProfilDekat x={420} y={1100} s={1.5} t={t} jenis="sekar" belalak={0.4} lirik={0.8} tangis={sm(p_(o) * 1.4)} mulut={0.05 + 0.04 * sn(t * 30)} />
</g>);

/** 6. CU kerekan kayu di atas sumur berputar sendiri, tali bergerak (kejut di "Kriet") */
export const A6: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), putar = 260 * ts - 120 * Math.max(0, ts - 0.9);
  return (<g>
    <LangitBasah lx={-200} ly={900} r={1300} t={t} awan={0.6} />
    <Sumur x={560} y={2300} s={2.6} t={t} lx={-600} putar={putar} timba={null} tali={ts * 140} tali_tegang={1} />
  </g>);
};

/** 7. ESW desa malam dari atas bukit: sawah basah memantulkan langit, surau kecil dengan satu lampu */
export const A7: React.FC<SP> = ({ t }) => {
  const [lx, ly] = lampuSurau(610, 1230, 0.2);
  return (<g>
    <LangitBasah lx={lx} ly={ly} r={700} t={t} bulan={[280, 420]} awan={0.6} />
    <DesaJauh t={t} y={1180} />
    <Surau x={610} y={1230} s={0.2} t={t} />
    <Pendar x={lx} y={ly} r={160} t={t} op={0.8} />
    <KabutTipis t={t} y={1240} op={0.35} />
    <Kamboja t={t} x={-60} y={1960} s={1.0} sisi={1} seed={4} />
    <RumputBasah t={t} x0={-40} x1={1120} y={1960} h={240} n={60} seed={3} />
  </g>);
};

/** 8. WS belakang surau: sumur bata berlumut ditutup papan diikat tali, kamboja miring, rumpun pisang */
export const A8: React.FC<SP> = ({ t }) => {
  const [lx, ly] = lampuSurau(90, 1420, 0.7, 1);
  return (<g>
    <LangitBasah lx={lx} ly={ly} r={1100} t={t} bulan={[880, 300]} awan={0.7} />
    <Pisang t={t} x={980} y={1380} s={0.85} seed={2} />
    <Kamboja t={t} x={820} y={1420} s={0.8} sisi={-1} seed={6} />
    <Surau x={90} y={1420} s={0.7} t={t} dir={1} />
    <TanahBecek y={1400} t={t} lx={lx} />
    <Sumur x={640} y={1500} s={0.72} t={t} lx={lx - 640} papan putar={0} timba={null} />
    <Genangan x={420} y={1640} rx={180} ry={30} t={t} px={lx} />
    <RumputBasah t={t} x0={-20} x1={1100} y={1920} h={150} seed={9} />
  </g>);
};

/** 9. serambi surau: dua kakek di lincak di bawah lampu minyak, satu mengangkat telunjuk ke anak-anak yang berdiri */
export const A9: React.FC<SP> = ({ t, o }) => {
  const lx = 430, ly = 640, pose = jalankanGestur([[0, 'diam'], [0.4, 'tunjuk']], ts_(o), { seed: 2 });
  return (<g>
    <Serambi t={t} y={1460} lx={lx} ly={ly} lincak={[150, 600]} />
    <LampuGantung x={lx} y={560} s={0.9} t={t} rantai={300} />
    <Pendar x={lx} y={ly} r={900} t={t} op={0.55} />
    <Orang x={230} y={1460} s={0.66} t={t} jenis="kakek" duduk={1} seed={3} angguk={6} />
    <Orang x={480} y={1460} s={0.66} t={t} jenis="kakek" duduk={1} seed={5} pose={pose} />
    <Orang x={740} y={1600} s={0.5} t={t} jenis="anak" dir={-1} seed={6} />
    <Orang x={860} y={1630} s={0.48} t={t} jenis="sekar" dir={-1} seed={7} pose={POSE_KITAB} bawa="kitab" />
    <Orang x={990} y={1600} s={0.5} t={t} jenis="anak" dir={-1} seed={8} />
  </g>);
};

/** 10. MCU kakek berbicara, wajah keriput disinari lampu dari samping */
export const A10: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), m = mulutBicara(ts, [[0.1, (o._dur ?? 2) - 0.2]], 3);
  return (<g>
    <Serambi t={t} y={2200} lx={1000} ly={500} bedug={false} lincak={null} />
    <Pendar x={1050} y={520} r={800} t={t} op={0.6} />
    <ProfilDekat x={420} y={1080} s={1.15} t={t} jenis="kakek" mulut={m} lirik={0.7} />
  </g>);
};

/** 11. anak berjalan kaku di jalan gelap tanpa menoleh, sumur samar di belakangnya (kamera ikut) */
export const jalan11 = (ts: number) => 260 + 150 * ts;
export const A11: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), x = jalan11(ts), [lx, ly] = lampuSurau(-200, 1340, 0.6);
  return (<g>
    <LangitBasah lx={lx} ly={ly} r={1100} t={t} bulan={[900, 300]} awan={0.7} />
    <Kabur b={5}><Sumur x={170} y={1330} s={0.5} t={t} lx={-300} papan timba={null} /></Kabur>
    <Kamboja t={t} x={980} y={1340} s={0.7} seed={9} />
    <TanahBecek y={1320} t={t} lx={lx} />
    <Orang x={x} y={1500} s={0.55} t={t} jenis="anak" jarak={150 * ts} henti={0} seed={11} />
    <Genangan x={600} y={1600} rx={200} ry={30} t={t} px={lx} />
    <PagarBambu x0={-20} x1={1100} y={1880} h={260} />
  </g>);
};

/** 12. serambi malam dari depan: anak-anak lain berlari pulang ke kiri, Sekar masih memasang sandal di tangga */
export const A12: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), [lx, ly] = lampuSurau(520, 1500, 0.85, 1);
  return (<g>
    <LangitBasah lx={lx} ly={ly} r={1200} t={t} awan={0.5} />
    <Surau x={520} y={1500} s={0.85} t={t} />
    <TanahBecek y={1490} t={t} lx={lx} />
    {[0, 1, 2].map((i) => <Orang key={i} x={420 - 260 * ts - 90 * i} y={1560 + 10 * i} s={0.3} t={t} jenis="anak" dir={-1} jarak={260 * ts + 60 * i} henti={0} seed={20 + i} />)}
    <Orang x={700} y={1560} s={0.34} t={t} jenis="sekar" angguk={28} condong={14} pose={POSE_KITAB} bawa="kitab" seed={4} />
    <Genangan x={760} y={1700} rx={200} ry={34} t={t} px={lx} />
    <RumputBasah t={t} x0={-20} x1={1100} y={1930} h={130} seed={12} />
  </g>);
};

/** 13. sisipan: tetes air jatuh dari ujung atap ke genangan, riak memantulkan lampu */
export const A13: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o);
  return (<g>
    <LangitBasah lx={760} ly={1300} r={1100} t={t} awan={0.3} />
    {/* ujung atap sirap di atas */}
    <path d="M -100 0 L 1180 0 L 1180 330 L -100 420 Z" fill={HITAM} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${-100 + i * 110} ${410 - i * 7.5} l 110 -8 l 0 30 l -110 8 Z`} fill="#160c08" stroke="#ffc27a" strokeWidth={2} strokeOpacity={0.3} />)}
    <TetesAtap x0={460} x1={620} y={380} h={1080} n={3} t={t} seed={4} s={2.2} />
    <Genangan x={540} y={1520} rx={520} ry={130} t={t} px={760} terang={1.2} />
    <RiakGenangan x={540} y={1500} t={t} ulang={1.1} t0={ts > 0 ? 0 : 0} s={2} />
    <Pendar x={760} y={1500} r={400} t={t} op={0.4} />
    <RumputBasah t={t} x0={-20} x1={1100} y={1930} h={200} n={50} seed={5} />
  </g>);
};

/** 14. WS jalan setapak basah di samping surau: genangan memantulkan lampu, pagar bambu (kamera geser) */
export const A14: React.FC<SP> = ({ t }) => {
  const [lx, ly] = lampuSurau(820, 1300, 0.75, -1);
  return (<g>
    <LangitBasah lx={lx} ly={ly} r={1000} t={t} bulan={[240, 260]} awan={0.7} />
    <Pisang t={t} x={120} y={1290} s={0.7} seed={8} />
    <Surau x={820} y={1300} s={0.75} t={t} dir={-1} />
    <TanahBecek y={1290} t={t} lx={lx} />
    <Genangan x={420} y={1430} rx={150} ry={22} t={t} px={lx} />
    <Genangan x={330} y={1580} rx={240} ry={38} t={t} px={lx} seed={2} />
    <Genangan x={260} y={1790} rx={320} ry={52} t={t} px={lx} seed={3} />
    <PagarBambu x0={-20} x1={260} y={1700} h={360} seed={4} />
    <TetesAtap x0={560} x1={1000} y={ly - 70} h={500} n={6} t={t} />
  </g>);
};

/** 15. CU lampu minyak gantung, api berkedip; lampu di sebelahnya sudah padam berasap tipis */
export const A15: React.FC<SP> = ({ t }) => (<g>
  <Serambi t={t} y={2300} lx={380} ly={900} bedug={false} lincak={null} />
  <Pendar x={380} y={960} r={900} t={t} op={0.7} />
  <LampuGantung x={380} y={780} s={2.4} t={t} rantai={300} />
  <LampuGantung x={820} y={720} s={2.1} t={t} padam rantai={260} seed={3} />
</g>);

/** 16. MS Sekar dari samping memasang palang pintu surau */
export const A16: React.FC<SP> = ({ t, o }) => {
  const p = p_(o), lx = 840, ly = 560;
  return (<g>
    <Serambi t={t} y={1520} lx={lx} ly={ly} bedug={false} lincak={null} />
    {/* pintu dua daun di dinding */}
    <rect x={180} y={620} width={460} height={900} fill="#2a1a10" /><rect x={406} y={620} width={8} height={900} fill="#0a0604" />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={180 + i * 76} y={620} width={3} height={900} fill="#120a06" />)}
    <rect x={160} y={600} width={500} height={24} fill={HITAM} />
    <rect x={mix(120, 260, sm(cl((p - 0.35) / 0.5)))} y={1040} width={300} height={34} rx={6} fill="#3a2414" />
    <LampuGantung x={lx} y={480} s={0.9} t={t} rantai={200} />
    <Pendar x={lx} y={ly} r={800} t={t} op={0.5} />
    <Orang x={720} y={1540} s={0.56} t={t} jenis="sekar" dir={-1} pose={jalankanGestur([[0, POSE_KITAB], [0.25, 'raih']], p * (o._dur ?? 2))} seed={4} angguk={8} />
  </g>);
};

/** 17. sisipan: tangan Sekar mendorong palang kayu masuk ke slot */
export const A17: React.FC<SP> = ({ t, o }) => {
  const k = sm(cl(p_(o) / 0.7));
  return (<g>
    <PintuDekat t={t} lx={980} ly={500} kunci={k} />
    <TanganKecil x={mix(-60, 220, k)} y={940} s={1.1} t={t} />
  </g>);
};

/** 18. CU profil Sekar, kepala sedikit terangkat, mata melirik ke samping (hening) */
export const A18: React.FC<SP> = ({ t, o }) => (<g>
  <LangitBasah lx={1100} ly={500} r={1100} t={t} awan={0.2} />
  <ProfilDekat x={480} y={1040} s={1.2} t={t} jenis="sekar" tunduk={-8 * sm(p_(o) * 2)} lirik={mix(0.8, -0.7, sm(cl((p_(o) - 0.3) / 0.4)))} belalak={0.5} napasTahan={1} />
</g>);

export const SET1 = { a1: A1, a2: A2, a3: A3, a4: A4, a5: A5, a6: A6, a7: A7, a8: A8, a9: A9, a10: A10, a11: A11, a12: A12, a13: A13, a14: A14, a15: A15, a16: A16, a17: A17, a18: A18 };
export { SU_SERAMBI, W, H };
