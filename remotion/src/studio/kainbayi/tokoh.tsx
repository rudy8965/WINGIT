import React from 'react';
import { sn, cl, mix, rad, R } from '../visual/alat';
import { Lengan, Pose, GESTUR, sudutPose, selesaikanLg } from '../visual/gestur';
import { Api, Pendar } from '../visual/cahaya';
import { kibar } from '../angin';
import { HITAM, halus } from './alam';

/**
 * TOKOH BARU untuk "Kain Bayi Jangan Dibiarkan di Luar Saat Maghrib". Semua digambar baru di file ini.
 *  - aminah: perempuan tua kurus agak bungkuk, kebaya panjang, jarik, sanggul beruban dengan helai lepas.
 *  - rani: ibu muda, rambut dikuncir panjang yang berayun, daster selutut di atas jarik, selendang gendong bayi.
 *  - siti: tetangga bertubuh gemuk, kerudung segi empat yang ujungnya berkibar, kebaya pendek, sarung.
 *  - arman: suami muda, kemeja lengan panjang digulung, celana kain, sandal, rambut pendek.
 *  - lastri: perempuan dalam kenangan, rambut panjang terurai, baju kurung, kain panjang (hanya di adegan kenangan).
 * Satuan: tinggi orang 1000, (0,0) = tengah telapak kaki, tokoh menghadap kanan (+x); dir = -1 membalik.
 * Kepala selalu bergerak (napas, angguk dari pose, toleh), rambut/kerudung/kain ikut angin.
 */
export type Jenis = 'aminah' | 'rani' | 'siti' | 'arman' | 'lastri';
export type Sikap = 'berdiri' | 'lesehan' | 'berlutut' | 'jongkok';
type Pt = [number, number];

export type OrangP = {
  x: number; y: number; s?: number; t: number; jenis: Jenis; dir?: 1 | -1; c?: string;
  pose?: Pose; sikap?: Sikap;
  /** fase langkah (radian, naik terus saat berjalan) dan kekuatan langkah 0..1 */
  langkah?: number; jalan?: number;
  /** 0 menghadap arah dir, 1 kepala menoleh ke belakang (dibalik halus) */
  toleh?: number;
  /** benda di tangan depan (ruang lokal tangan) */
  bawa?: React.ReactNode; bawaB?: React.ReactNode;
  gendong?: boolean; karung?: boolean; tas?: boolean;
  angin?: number; seed?: number;
  /** warna motif tipis kain (dipakai sangat samar) */
  motif?: string;
};

const KEPALA: Record<Jenis, Pt[]> = {
  // profil kepala menghadap +x, (0,0) = tengah tengkorak
  aminah: [[-52, -30], [-30, -62], [6, -70], [38, -52], [50, -22], [53, -10], [66, 10], [54, 16], [55, 24], [51, 30], [53, 36], [44, 50], [22, 56], [4, 48], [-20, 46], [-44, 26]],
  rani: [[-54, -30], [-30, -64], [8, -70], [40, -50], [50, -22], [52, -10], [64, 10], [53, 17], [57, 24], [53, 30], [56, 36], [46, 52], [20, 58], [2, 50], [-22, 46], [-46, 24]],
  siti: [[-56, -28], [-30, -64], [8, -70], [42, -50], [52, -22], [54, -10], [66, 12], [55, 18], [58, 26], [54, 32], [56, 40], [44, 58], [16, 64], [0, 54], [-24, 48], [-48, 24]],
  arman: [[-56, -30], [-30, -66], [10, -72], [44, -50], [54, -22], [56, -10], [70, 12], [57, 18], [60, 26], [56, 32], [58, 40], [50, 58], [22, 64], [4, 56], [-22, 50], [-48, 26]],
  lastri: [[-52, -30], [-30, -64], [8, -70], [40, -50], [50, -22], [52, -10], [63, 10], [53, 17], [56, 24], [52, 30], [55, 36], [45, 52], [20, 57], [2, 50], [-22, 46], [-46, 24]],
};

/** rambut dan penutup kepala tiap tokoh (ruang lokal kepala) */
const Rambut: React.FC<{ jenis: Jenis; c: string; t: number; ang: number; seed: number; motif?: string }> = ({ jenis, c, t, ang, seed, motif }) => {
  const k = (u: number, j = 0) => kibar(t, u, ang, seed + j);
  if (jenis === 'aminah') return (<g>
    <path d={halus([[-56, -28], [-34, -70], [10, -76], [40, -56], [46, -38], [10, -50], [-20, -40], [-50, -6]])} fill={c} />
    {/* sanggul kecil di tengkuk */}
    <path d={halus([[-50, -10], [-84, -8], [-96, 16], [-82, 38], [-56, 36], [-44, 16]])} fill={c} />
    <path d="M -90 8 Q -70 0 -52 12 M -92 24 Q -72 18 -50 28" stroke="#d8ccbc" strokeOpacity={0.35} strokeWidth={2} fill="none" />
    {/* helai uban lepas, bergerak angin */}
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-30 + i * 18} ${-64 + i * 4} Q ${-40 + i * 16 + 6 * k(0.5, i)} ${-30 + i * 6} ${-46 + i * 12 + 10 * k(1, i)} ${4 + i * 8}`} stroke="#cfc4b4" strokeOpacity={0.5} strokeWidth={1.6} fill="none" />)}
    <path d="M -84 -4 L -104 -30" stroke={c} strokeWidth={4} />
  </g>);
  if (jenis === 'rani' || jenis === 'lastri') {
    const panjang = jenis === 'lastri';
    return (<g>
      <path d={halus([[-58, -26], [-36, -72], [12, -78], [44, -54], [50, -34], [16, -46], [-16, -40], [-48, 0]])} fill={c} />
      {panjang
        ? <path d={halus([[-50, -20], [-62, 40], [-70 + 10 * k(0.4), 140], [-60 + 16 * k(0.8), 230], [-30 + 18 * k(1.2), 250], [-24 + 8 * k(0.6), 160], [-20, 60], [-10, 0]])} fill={c} />
        : <g>
          <circle cx={-56} cy={-20} r={12} fill={c} />
          <path d={`M -58 -24 Q ${-88 + 6 * k(0.3)} ${10} ${-82 + 14 * k(0.7)} ${70} Q ${-74 + 18 * k(1.0)} ${110} ${-70 + 20 * k(1.3)} ${126} Q ${-64 + 10 * k(1.0)} ${100} ${-62 + 6 * k(0.6)} ${60} Q -58 10 -48 -14 Z`} fill={c} />
        </g>}
      {[0, 1, 2].map((i) => <path key={i} d={`M ${30 - i * 10} ${-52 + i * 3} Q ${44 - i * 4 + 4 * k(0.2, i)} ${-36} ${42 - i * 6 + 6 * k(0.5, i)} ${-14 + i * 4}`} stroke={c} strokeWidth={2.4} fill="none" />)}
    </g>);
  }
  if (jenis === 'siti') {
    // kerudung segi empat: membungkus kepala, jatuh ke bahu, ujungnya berkibar
    return (<g>
      <path d={halus([[-66, -24], [-40, -80], [14, -84], [52, -56], [58, -24], [50, 2], [56, 40], [60, 84], [20, 112], [-40, 120 + 8 * k(1.1)], [-96 + 10 * k(1.4), 110 + 10 * k(1.5)], [-84, 50], [-72, 10]])} fill={c} />
      <path d={`M 48 -40 Q 40 0 50 30`} stroke={motif ?? '#e8d8c0'} strokeOpacity={0.18} strokeWidth={3} fill="none" />
      <path d={`M -90 100 Q -60 70 -30 108`} stroke={motif ?? '#e8d8c0'} strokeOpacity={0.15} strokeWidth={3} fill="none" />
    </g>);
  }
  // arman: rambut pendek tebal, jambang
  return (<g>
    <path d={halus([[-60, -24], [-44, -74], [6, -84], [44, -64], [50, -40], [30, -52], [-6, -48], [-28, -30], [-40, 0], [-52, 10]])} fill={c} />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${-30 + i * 14} ${-74 - (i % 2) * 4} l ${6 + 2 * k(0.2, i)} ${-8}`} stroke={c} strokeWidth={4} />)}
    <path d="M -8 -10 L -10 18" stroke={c} strokeWidth={6} />
  </g>);
};

/** bayi dalam bedongan (digendong). (0,0) = tengah bundel, menghadap +x */
export const BayiBedong: React.FC<{ c?: string; t: number; seed?: number; kain?: string }> = ({ c = HITAM, t, seed = 0, kain = '#efe3cc' }) => (<g>
  <path d={halus([[-70, 10], [-60, -30], [-10, -44], [40, -40], [70, -16], [66, 20], [20, 40], [-40, 36]])} fill={c} />
  <path d={halus([[-64, 8], [-52, -24], [-8, -36], [36, -30], [56, -12], [52, 14], [14, 30], [-36, 28]])} fill={kain} opacity={0.12} />
  {/* kepala bayi dengan topi kecil, sedikit bergerak */}
  <g transform={`rotate(${3 * sn(t * 0.9 + seed)} 64 -26)`}>
    <path d={halus([[48, -40], [66, -56], [88, -52], [98, -36], [94, -22], [84, -14], [64, -14], [52, -24]])} fill={c} />
    <path d="M 92 -34 l 6 4 l -6 2" fill={c} />
  </g>
</g>);

export const Orang: React.FC<OrangP> = ({ x, y, s = 0.3, t, jenis, dir = 1, c = HITAM, pose, sikap = 'berdiri', langkah = 0, jalan = 0, toleh = 0, bawa, bawaB, gendong = false, karung = false, tas = false, angin: ang = 0.25, seed = 0, motif = '#e8d2b0' }) => {
  const p = pose ?? sudutPose(GESTUR.diam);
  const tua = jenis === 'aminah', gemuk = jenis === 'siti', pria = jenis === 'arman';
  const ayun = jalan * sn(langkah), angkat = jalan * Math.max(0, cs2(langkah));
  // tinggi pinggul per sikap
  const hip = sikap === 'berdiri' ? 480 : sikap === 'lesehan' ? 120 : sikap === 'berlutut' ? 250 : 230;
  const bob = sikap === 'berdiri' ? jalan * 8 * Math.abs(sn(langkah)) : 0;
  const hipY = -hip + bob;
  const condong = p.condong + (tua ? 10 : 0) + (sikap === 'jongkok' ? 18 : 0) + jalan * 4;
  const lebar = gemuk ? 1.25 : tua ? 0.92 : 1;
  const tinggiBadan = 300; // pinggul ke bahu
  const bahu: Pt = [4, hipY - tinggiBadan];
  const leherY = bahu[1] - 30, kepalaY = leherY - 82;
  const kt = toleh > 0.5 ? -1 : 1, ks = Math.max(0.12, Math.abs(Math.cos(cl(toleh) * Math.PI)));
  const tKain = (u: number, j = 0) => kibar(t, u, ang, seed + j);

  // badan atas (dalam ruang yang diputar condong di pinggul)
  const torso = (() => {
    const w = lebar * 1.35;
    if (pria) return halus([[-46 * w, hipY + 10], [-52 * w, hipY - 120], [-50 * w, bahu[1] + 20], [-30 * w, bahu[1] - 6], [26, bahu[1] - 10], [52 * w, bahu[1] + 30], [56 * w, hipY - 140], [48 * w, hipY + 14]]);
    if (jenis === 'rani' || jenis === 'lastri') return halus([[-48 * w, hipY + 40], [-46 * w, hipY - 80], [-44 * w, bahu[1] + 20], [-26 * w, bahu[1] - 6], [24, bahu[1] - 10], [50 * w, bahu[1] + 50], [60 * w, bahu[1] + 110], [40 * w, hipY - 120], [62 * w, hipY + 50 + 10 * tKain(0.6)]]);
    // kebaya panjang aminah / kebaya pendek siti
    const hem = tua ? 120 : 50;
    return halus([[-58 * w, hipY + hem + 6 * tKain(1)], [-54 * w, hipY - 60], [-48 * w, bahu[1] + 24], [-26 * w, bahu[1] - 6], [24, bahu[1] - 10], [52 * w, bahu[1] + 50], [62 * w, bahu[1] + 120], [50 * w, hipY - 100], [70 * w, hipY + hem + 10 * tKain(1.2)]]);
  })();

  // kaki / kain bawah
  const bawah = (() => {
    if (sikap === 'lesehan') {
      // duduk bersimpuh, kaki terlipat ke belakang, kain menggunduk
      return <path d={halus([[-90, 0], [-100, -60], [-60, -120], [30, -130], [110, -90], [140, -30], [130, 0]])} fill={c} />;
    }
    if (sikap === 'berlutut') return <g fill={c}>
      {/* satu lutut di tanah (kaki belakang), kaki depan menekuk tegak */}
      <path d={`M -40 ${hipY - 10} L 40 ${hipY - 20} L 150 ${hipY + 10} L 160 ${hipY + 60} L 60 ${hipY + 70} L 10 -6 L -150 -2 L -170 -30 L -60 -40 Z`} />
      <path d={`M 110 ${hipY + 10} L 160 ${hipY + 20} L 168 -4 L 200 -2 L 196 -20 L 130 -24 Z`} />
      {!pria && <path d={halus([[-60, hipY], [60, hipY - 10], [170, hipY + 60], [150, -10], [-170, 0], [-160, -50]])} />}
    </g>;
    if (sikap === 'jongkok') return <g fill={c}>
      <path d={halus([[-70, hipY + 20], [40, hipY - 10], [130, -170], [110, 0], [-60, 0], [-80, -60]])} />
    </g>;
    if (pria) {
      const kaki = (a: number, i: number) => {
        const lutut: Pt = [Math.sin(rad(a)) * 240, hipY + Math.cos(rad(a)) * 240];
        const tk = (i === 0 ? Math.max(0, -ayun) : Math.max(0, ayun)) * 40 + 4;
        const kk: Pt = [lutut[0] + Math.sin(rad(a - tk)) * 240, lutut[1] + Math.cos(rad(a - tk)) * 240];
        const by = Math.min(0, kk[1]);
        return <g key={i}>
          <path d={`M ${-26} ${hipY} L ${lutut[0] - 32} ${lutut[1]} L ${kk[0] - 22} ${by} L ${kk[0] + 22} ${by} L ${lutut[0] + 32} ${lutut[1]} L ${40} ${hipY} Z`} fill={c} />
          <path d={`M ${kk[0] - 22} ${by} L ${kk[0] + 46} ${by} L ${kk[0] + 40} ${by - 16} L ${kk[0] - 16} ${by - 20} Z`} fill={c} />
        </g>;
      };
      return <g>{kaki(-ayun * 26, 1)}{kaki(ayun * 26, 0)}</g>;
    }
    // kain panjang perempuan: jatuh dari pinggul ke mata kaki, langkah membuka sedikit dan ujung kain berayun
    const f = ayun * 34, w = lebar * 1.3;
    return <g fill={c}>
      <path d={halus([[-54 * w, hipY + 10], [-58 * w, hipY + 200], [-50 * w - f * 0.6, -30], [-40 - f, -4 + 4 * tKain(1.8)], [52 + f, -6 + 4 * tKain(2)], [56 * w + f * 0.6, -40], [56 * w, hipY + 200], [52 * w, hipY + 10]])} />
      {[-1, 1].map((sg) => { const fx = sg * f + (sg > 0 ? 34 : -22), fy = -(sg > 0 ? Math.max(0, angkat) : Math.max(0, -cs2(langkah) * jalan)) * 10; return <path key={sg} d={`M ${fx - 16} ${fy} L ${fx + 34} ${fy} L ${fx + 28} ${fy - 12} L ${fx - 12} ${fy - 14} Z`} />; })}
      <path d={`M ${10 * w} ${hipY + 30} Q ${20 + f * 0.3} ${hipY + 240} ${14 + f * 0.5} -20`} stroke={motif} strokeOpacity={0.1} strokeWidth={3} fill="none" />
    </g>;
  })();

  const kepala = (
    <g transform={`translate(10 ${kepalaY}) rotate(${p.angguk * 0.9}) scale(${kt * ks} 1)`}>
      <path d={halus(KEPALA[jenis])} fill={c} />
      <Rambut jenis={jenis} c={c} t={t} ang={ang} seed={seed} motif={motif} />
    </g>
  );

  const aA = (() => { const l = selesaikanLg(p.A, 190, 175); return l.b + l.s + l.g; })(), aB = (() => { const l = selesaikanLg(p.B, 190, 175); return l.b + l.s + l.g; })();
  const tegak = (n: React.ReactNode, a: number) => n ? <g transform={`translate(0 50) rotate(${a - condong})`}>{n}</g> : null;
  const bahuA: Pt = [bahu[0] + 10, bahu[1] + 18], bahuB: Pt = [bahu[0] - 14, bahu[1] + 14];
  const lenganA = <Lengan x={bahuA[0]} y={bahuA[1]} lg={p.A} c={c} t={t} seed={seed + 1} lengan={jenis === 'arman' ? 'panjang' : 'panjang'} kurus={tua ? 0.82 : gemuk ? 1.25 : 0.95} bawa={tegak(bawa, aA)} />;
  const lenganB = <Lengan x={bahuB[0]} y={bahuB[1]} lg={p.B} c={c} t={t} seed={seed + 2} kurus={tua ? 0.82 : gemuk ? 1.25 : 0.95} bawa={tegak(bawaB, aB)} />;

  return (
    <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
      {bawah}
      <g transform={`rotate(${condong} 0 ${hipY})`}>
        {lenganB}
        {tas && <path d={`M -30 ${bahu[1] + 4} L -70 ${hipY + 30} M -100 ${hipY + 10} L -40 ${hipY + 20} L -46 ${hipY + 110} L -110 ${hipY + 100} Z`} stroke={c} strokeWidth={8} fill={c} />}
        <path d={torso} fill={c} />
        {/* leher */}
        <path d={`M -14 ${bahu[1] + 6} L -10 ${leherY - 30} L 24 ${leherY - 30} L 30 ${bahu[1] + 4} Z`} fill={c} />
        {/* garis lipit kain dan kerah, sangat samar */}
        <path d={`M 22 ${bahu[1]} Q 34 ${bahu[1] + 90} ${pria ? 30 : 40} ${hipY + (tua ? 100 : 30)}`} stroke={motif} strokeOpacity={0.08} strokeWidth={3} fill="none" />
        {gendong && <g>
          <path d={`M -36 ${bahu[1] + 4} L 70 ${hipY - 60} L 60 ${hipY - 20} L -46 ${bahu[1] + 30} Z`} fill={c} />
          <g transform={`translate(70 ${bahu[1] + 170}) rotate(-12) scale(1.5)`}><BayiBedong c={c} t={t} seed={seed + 5} /></g>
        </g>}
        {karung && <g transform={`translate(-60 ${bahu[1] - 20}) rotate(-14)`}>
          <path d={halus([[-150, 30], [-170, -20], [-120, -76], [40, -90], [120, -50], [110, 20], [10, 40]])} fill={c} />
          <path d={`M -150 -20 Q -40 -40 90 -60`} stroke={motif} strokeOpacity={0.12} strokeWidth={4} fill="none" />
        </g>}
        {kepala}
        {lenganA}
      </g>
    </g>
  );
};

const cs2 = Math.cos;

/** pelita dipegang tangan (ruang lokal tangan, menghadap +y). Api asli berkedip. */
export const PelitaTangan: React.FC<{ t: number; c?: string; seed?: number; s?: number; nyala?: number }> = ({ t, c = HITAM, seed = 0, s = 1, nyala = 1 }) => (<g transform={`scale(${s})`}>
  <path d="M -26 10 L -22 -34 Q 0 -42 22 -34 L 26 10 Z" fill={c} />
  <path d="M 24 -20 q 22 4 16 26" stroke={c} strokeWidth={5} fill="none" />
  <rect x={-5} y={-48} width={10} height={14} fill={c} />
  {nyala > 0 && <Api x={0} y={-48} h={40 * nyala} t={t} seed={seed} angin={0.15} />}
  {nyala > 0 && <Pendar x={0} y={-66} r={80} c="#fff0c0" t={t} seed={seed + 1} op={0.8 * nyala} />}
</g>);

/** kain bayi yang sedang dipegang/dilipat (ruang lokal tangan) */
export const KainDiTangan: React.FC<{ t: number; c?: string; w?: number; terjuntai?: number; seed?: number }> = ({ t, c = '#efe3cc', w = 120, terjuntai = 1, seed = 0 }) => (<g>
  <path d={`M ${-w / 2} -6 Q 0 ${-16 + 4 * sn(t * 1.4 + seed)} ${w / 2} -6 L ${w / 2 + 6 * sn(t * 1.1 + seed)} ${-6 + 120 * terjuntai} Q 0 ${4 + 130 * terjuntai} ${-w / 2 + 6 * sn(t * 1.3 + seed)} ${-6 + 120 * terjuntai} Z`} fill={c} opacity={0.9} />
  <path d={`M ${-w / 4} 0 L ${-w / 4 + 4 * sn(t + seed)} ${-6 + 110 * terjuntai}`} stroke="#000" strokeOpacity={0.2} strokeWidth={4} />
</g>);
