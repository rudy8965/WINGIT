import React from 'react';
import type { SP } from '../tipe';
import { W, sn, cl, sm, mix, R } from '../visual/alat';
import { Pendar, Kabur, BayangLantai, Teplok } from '../visual/cahaya';
import { GESTUR, jalankanGestur } from '../visual/gestur';
import { HITAM, SU_SIANG, SU_RUMAH, LangitBasah, KabutTipis, RumputBasah, LampuGantung, lampuSurau, Surau, Sumur, Kamboja, Pisang, PagarBambu, Genangan, TanahBecek, AliranAir, RumahNenek, RiakGenangan } from './alam';
import { Orang, TanganPucat, ProfilDekat, PerempuanSumur, POSE_KITAB } from './tokoh';
import { WajahSumur } from './wajah';
// shot 24 memakai ProfilDekat dengan mata terpejam (wajah depan Sekar terlihat seperti topeng)
import { Kenangan, RambutJuntai, Embun, Serambi } from './bantu';

// Adegan 19 sampai 35 (kalimat 12 sampai 26): bunyi timba, Sekar menahan napas, berjalan tanpa menoleh, byur, suara di telinga.

const ts_ = (o: Record<string, any>) => o._ts ?? 0;
const p_ = (o: Record<string, any>) => o._p ?? 0;

/** 19. WS sumur dalam gelap di belakang surau: tali timba turun ke celah papan, kerekan berputar sendiri */
export const B19: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), [lx, ly] = lampuSurau(-150, 1300, 0.8, 1);
  return (<g>
    <LangitBasah lx={lx} ly={ly} r={1000} t={t} bulan={[860, 280]} awan={0.75} />
    <Pisang t={t} x={1000} y={1300} s={0.9} seed={5} />
    <Kamboja t={t} x={160} y={1300} s={0.75} sisi={1} seed={2} />
    <TanahBecek y={1290} t={t} lx={lx} />
    <Sumur x={600} y={1480} s={0.95} t={t} lx={lx - 600} putar={-170 * ts} tali={ts * 60} papan timba={null} tali_tegang={1} />
    <KabutTipis t={t} y={1460} op={0.3} />
    <RumputBasah t={t} x0={-20} x1={1100} y={1930} h={170} seed={14} />
  </g>);
};

/** 20. ECU tali ijuk menggesek kayu kerekan, serat tali, air menetes */
export const B20: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o);
  return (<g>
    <LangitBasah lx={-300} ly={700} r={1400} t={t} awan={0.4} />
    <g transform="rotate(-8 540 960)"><Sumur x={380} y={3700} s={5.2} t={t} lx={-1500} putar={-150 * ts} tali={ts * 50} timba={null} tali_tegang={1} /></g>
    {[0, 1, 2].map((i) => { const ph = ((ts * 0.9 + i * 0.33) % 1); return <ellipse key={i} cx={700 + 14 * i} cy={mix(980, 1900, ph * ph)} rx={8} ry={15} fill="#d8d0c0" opacity={0.8 * (1 - ph)} />; })}
  </g>);
};

/** 21. kenangan sepia siang: warga memaku papan di atas sumur, Sekar kecil bergandeng tangan dengan nenek */
export const B21: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), palu = sn(ts * 9) > 0 ? 1 : 0;
  return (<Kenangan t={t}>
    <LangitBasah su={SU_SIANG} lx={760} ly={300} r={1500} t={t} awan={0.4} />
    <Kamboja t={t} x={900} y={1340} s={0.9} c="#2a1a10" bunga="#f4ead8" tepi="#ffe0a0" />
    <rect x={-100} y={1330} width={W + 200} height={700} fill="#3c2818" />
    <Sumur x={560} y={1440} s={0.8} t={t} lx={760} papan timba={null} c="#22140c" tepi="#ffe0a0" />
    <Orang x={380} y={1460} s={0.46} t={t} jenis="warga" seed={3} condong={22} pose={palu ? GESTUR.ancam : GESTUR.diam} c="#22140c" />
    <Orang x={760} y={1460} s={0.46} t={t} jenis="warga" dir={-1} caping seed={5} condong={18} pose={GESTUR.raih} c="#22140c" />
    <Orang x={150} y={1640} s={0.56} t={t} jenis="nenek" seed={2} c="#22140c" pose={GESTUR.diam} />
    <Orang x={250} y={1640} s={0.36} t={t} jenis="anak" seed={6} c="#22140c" />
    <RumputBasah t={t} x0={-20} x1={1100} y={1940} h={130} c="#1a0e08" seed={2} />
  </Kenangan>);
};

/** 22. MS Sekar dari samping, Al-Qur'an didekap erat, bahu gemetar menahan napas */
export const B22: React.FC<SP> = ({ t, o }) => {
  const [lx, ly] = [1060, 420];
  return (<g>
    <LangitBasah lx={lx} ly={ly} r={1200} t={t} awan={0.3} />
    <Kabur b={8}><Surau x={1300} y={1900} s={1.3} t={t} dir={-1} /></Kabur>
    <Pendar x={lx} y={ly} r={700} t={t} op={0.5} />
    <Orang x={540} y={2280} s={1.35} t={t} jenis="sekar" pose={POSE_KITAB} bawa="kitab" angguk={10} gemetar={1} seed={4} />
  </g>);
};

/** 23. kenangan: nenek duduk di amben dengan teplok, menunjuk sambil berbisik kepada Sekar kecil */
export const B23: React.FC<SP> = ({ t, o }) => (<Kenangan t={t}>
  <Serambi t={t} y={1460} lx={420} ly={1180} bedug={false} lincak={[120, 720]} c="#22160e" />
  <Teplok x={640} y={1310} s={1.1} t={t} />
  <Pendar x={640} y={1200} r={800} t={t} op={0.6} />
  <Orang x={360} y={1460} s={0.66} t={t} jenis="nenek" duduk={1} seed={2} pose={jalankanGestur([[0, 'diam'], [0.3, 'larang']], ts_(o), { seed: 3 })} />
  <Orang x={860} y={1560} s={0.42} t={t} jenis="sekar" dir={-1} seed={4} angguk={8} />
</Kenangan>);

/** 24. ECU mata Sekar terpejam rapat (hening) */
export const B24: React.FC<SP> = ({ t, o }) => (<g>
  <LangitBasah lx={1060} ly={700} r={1200} t={t} awan={0.2} />
  <Pendar x={1060} y={700} r={800} t={t} op={0.5} />
  <ProfilDekat x={60} y={1260} s={2.6} t={t} jenis="sekar" pejam={p_(o) > 0.12 ? 1 : 0} napasTahan={1} keringat={1} />
</g>);

/** 25. Sekar berjalan menjauhi surau di jalan basah, lampu serambi di belakang, bayangannya panjang ke depan (ikut) */
export const jalan25 = (ts: number) => 380 + 120 * ts;
export const B25: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), x = jalan25(ts), [lx, ly] = lampuSurau(-80, 1380, 0.7, 1);
  return (<g>
    <LangitBasah lx={lx} ly={ly} r={1100} t={t} bulan={[900, 300]} awan={0.7} />
    <Surau x={-80} y={1380} s={0.7} t={t} />
    <Pisang t={t} x={1020} y={1380} s={0.75} seed={3} />
    <TanahBecek y={1370} t={t} lx={lx} />
    <BayangLantai x={x} y={1560} lx={lx} panjang={1.6} pipih={0.3} op={0.6}><Orang x={x} y={1560} s={0.48} t={t} jenis="sekar" jarak={120 * ts} henti={0} pose={POSE_KITAB} bawa="kitab" seed={4} /></BayangLantai>
    <Orang x={x} y={1560} s={0.48} t={t} jenis="sekar" jarak={120 * ts} henti={0} pose={POSE_KITAB} bawa="kitab" seed={4} />
    <Genangan x={660} y={1700} rx={200} ry={30} t={t} px={lx} />
    <PagarBambu x0={-20} x1={1100} y={1900} h={200} seed={7} />
  </g>);
};

/** 26-27. sisipan rendah: kaki bersandal melangkah di lumpur; kaki kedua menginjak tepi genangan yang beriak */
const Kaki: React.FC<SP & { kedua?: boolean }> = ({ t, o, kedua }) => {
  const ts = ts_(o), s = 4.4, jarak = 180 * ts + (kedua ? 300 : 0);
  return (<g>
    <LangitBasah lx={-200} ly={1300} r={1400} t={t} awan={0.4} />
    <TanahBecek y={1500} t={t} lx={-200} tinggi={60} />
    <Genangan x={kedua ? 640 : 300} y={1760} rx={kedua ? 380 : 220} ry={60} t={t} px={-100} />
    {kedua && <RiakGenangan x={660} y={1740} t={t} ulang={0.9} s={2} />}
    <Orang x={kedua ? 560 : 460} y={1720} s={s} t={t} jenis="sekar" jarak={jarak} henti={0} pose={POSE_KITAB} bawa="kitab" seed={4} />
    <RumputBasah t={t} x0={-20} x1={1100} y={1960} h={140} seed={kedua ? 22 : 21} />
  </g>);
};
export const B26: React.FC<SP> = (p) => <Kaki {...p} />;
export const B27: React.FC<SP> = (p) => <Kaki {...p} kedua />;

/** 28. KEJUT: sumur, air menyembur dari celah papan, timba jatuh tumpah */
export const B28: React.FC<SP> = ({ t, o }) => {
  const ts = ts_(o), [lx, ly] = lampuSurau(-200, 1380, 0.8, 1);
  return (<g>
    <LangitBasah lx={lx} ly={ly} r={1000} t={t} awan={0.7} />
    <Kamboja t={t} x={960} y={1320} s={0.8} sisi={-1} seed={8} />
    <TanahBecek y={1320} t={t} lx={lx} />
    <Sumur x={520} y={1560} s={1.15} t={t} lx={lx - 520} putar={-500 * Math.min(ts, 0.5)} papan byur={cl(ts / 1.1)} timba={null} tali_tegang={1} />
    <RumputBasah t={t} x0={-20} x1={1100} y={1940} h={160} seed={9} />
  </g>);
};

/** 29. tanah basah: aliran air dari arah sumur merayap sampai dekat tumit Sekar */
export const B29: React.FC<SP> = ({ t, o }) => {
  const u = sm(cl(p_(o) * 1.2)), [lx, ly] = [-200, 900];
  return (<g>
    <LangitBasah lx={lx} ly={ly} r={1300} t={t} awan={0.5} />
    <Kabur b={7}><Sumur x={150} y={1160} s={0.55} t={t} lx={-400} papan timba={null} /></Kabur>
    <TanahBecek y={1150} t={t} lx={lx} tinggi={60} />
    <AliranAir x0={180} y0={1200} x1={700} y1={1760} u={u} t={t} lebar={130} />
    <Orang x={860} y={1800} s={1.15} t={t} jenis="sekar" henti={1} pose={POSE_KITAB} bawa="kitab" seed={4} gemetar={0.6} />
  </g>);
};

/** 30. MS Sekar diam dari samping; di gelap tepat di belakangnya perlahan muncul perempuan berambut panjang menunduk ke telinganya */
export const B30: React.FC<SP> = ({ t, o }) => {
  const p = p_(o), mun = sm(cl((p - 0.1) / 0.6));
  return (<g>
    <LangitBasah lx={1080} ly={760} r={1200} t={t} awan={0.4} />
    <Pendar x={1080} y={760} r={700} t={t} op={0.45} />
    <Pendar x={260} y={760} r={600} c="#8aa8c0" t={t} op={0.9 * mun} />
    <g opacity={mun}><PerempuanSumur x={30} y={2000} s={1.4} t={t} condong={30} miring={10} seed={3} kilap="#c4d4d0" /></g>
    <ProfilDekat x={720} y={1280} s={0.9} t={t} jenis="sekar" belalak={0.8} lirik={0.9} napasTahan={1} keringat={1} />
  </g>);
};

/** 31. ECU wajah perempuan sumur dekat kerudung Sekar (genggam) */
export const B31: React.FC<SP> = ({ t, o }) => (<g>
  <LangitBasah lx={900} ly={1500} r={1500} t={t} awan={0.2} />
  <Pendar x={900} y={1500} r={800} t={t} op={0.5} />
  <WajahSumur x={470} y={960} s={1.25} t={t} seram={0.75} pucat={1} kusut={0.85} luka lirik={0.8} mulut={0.15 + 0.2 * p_(o)} lampu={1} seed={11} senyum={0.2} />
  <Kabur b={10}><g transform="translate(1040 1200)"><path d="M -60 -500 Q 120 -540 200 -300 L 200 900 L -120 900 Q -180 200 -60 -500 Z" fill="#14121a" /><path d="M -60 -500 Q 120 -540 200 -300" stroke="#ffc27a" strokeWidth={8} fill="none" opacity={0.5} /></g></Kabur>
</g>);

/** 32. tangan pucat terulur dari atas ke bahu Sekar */
export const B32: React.FC<SP> = ({ t, o }) => {
  const u = sm(cl(p_(o) * 1.1));
  return (<g>
    <LangitBasah lx={1080} ly={900} r={1300} t={t} awan={0.3} />
    <ProfilDekat x={760} y={1480} s={1.1} t={t} jenis="sekar" belalak={0.9} lirik={1} napasTahan={1} />
    <TanganPucat x={mix(160, 380, u)} y={mix(560, 820, u)} s={0.8} t={t} tali={false} dari="atas" jari={0.4 + 0.5 * u} lampu={1} />
  </g>);
};

/** 33. CU Sekar menghadap kiri, air mata menetes, mata tetap ke depan (tahan) */
export const B33: React.FC<SP> = ({ t, o }) => (<g>
  <LangitBasah lx={-60} ly={640} r={1300} t={t} awan={0.2} />
  <Pendar x={-60} y={640} r={700} t={t} op={0.5} />
  <ProfilDekat x={640} y={1060} s={1.25} t={t} jenis="sekar" dir={-1} belalak={0.5} lirik={0.9} tangis={1} mulut={0.04} />
</g>);

/** 34. kenangan sepia: ibu tersenyum menyisir rambut Sekar kecil di beranda rumah */
export const B34: React.FC<SP> = ({ t, o }) => (<Kenangan t={t}>
  <LangitBasah su={SU_SIANG} lx={900} ly={400} r={1500} t={t} awan={0.3} />
  <RumahNenek x={540} y={1500} s={1.1} t={t} c="#22140c" tepi="#ffe0a0" terang={0.3} />
  <rect x={-100} y={1490} width={W + 200} height={500} fill="#3a2616" />
  <Orang x={600} y={1560} s={0.62} t={t} jenis="ibu" dir={-1} seed={6} angguk={14} pose={jalankanGestur([[0, 'raih']], ts_(o), { seed: 6 })} c="#22140c" />
  <Orang x={440} y={1560} s={0.4} t={t} jenis="sekar" dir={-1} seed={4} c="#22140c" />
  <Kamboja t={t} x={1000} y={1520} s={0.6} c="#2a1a10" bunga="#f4ead8" tepi="#ffe0a0" />
</Kenangan>);

/** 35. kenangan memudar ke gelap: tinggal sosok ibu yang samar lalu hilang */
export const B35: React.FC<SP> = ({ t, o }) => {
  const p = p_(o);
  return (<g>
    <rect x={-200} y={-200} width={W + 400} height={2400} fill="#060403" />
    <Kenangan t={t} op={1 - sm(p)}>
      <LangitBasah su={SU_SIANG} lx={600} ly={700} r={900} t={t} awan={0.2} />
      <Orang x={560} y={1600} s={0.9} t={t} jenis="ibu" dir={-1} seed={6} angguk={6} c="#22140c" />
    </Kenangan>
  </g>);
};

export const SET2 = { b19: B19, b20: B20, b21: B21, b22: B22, b23: B23, b24: B24, b25: B25, b26: B26, b27: B27, b28: B28, b29: B29, b30: B30, b31: B31, b32: B32, b33: B33, b34: B34, b35: B35 };
