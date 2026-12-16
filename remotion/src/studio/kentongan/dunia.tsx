import React from 'react';
import type { SP } from '../tipe';
import { W, H, mix, sm, cl, sn, R, uid } from '../visual/alat';
import { Pendar, Siluet, BayangLantai } from '../visual/cahaya';
import { mulutBicara } from '../visual/gestur';
import { HITAM, TEPI, SU_DESA, LangitDesa, KabutRendah, RumahPapan, Bambu, Pisang, Beringin, PagarBambu, Rumput, JalanTanah, mulus, gerumbul } from './alam';
import { POS, LampuLentera, titikApi, Kentongan, Pemukul, PosRonda, TanahPos, Ngengat } from './pos';

// DUNIA "Kentongan Tiga Kali": satu dunia malam di pos ronda Desa Wonokerto yang dipakai banyak shot dengan zoom berbeda.
// Pos di kiri, jalan desa menghilang ke kanan belakang ke beringin di ujung jalan, rumah warga di seberang,
// rumpun bambu di belakang pos, pohon pisang di kanan depan. Satu sumber cahaya hangat: lampu minyak di tiang kanan pos.

export type Pt = [number, number];
export const Pandang: React.FC<{ cx: number; cy: number; z: number; children: React.ReactNode }> = ({ cx, cy, z, children }) =>
  <g transform={`translate(${W / 2} ${H / 2}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>;
export const ts_ = (o: SP['o']) => (o._ts ?? 0) as number;
export const p_ = (o: SP['o']) => (o._p ?? 0) as number;
export const dur_ = (o: SP['o']) => (o._dur ?? 3) as number;
/** mulut bergerak sepanjang shot (tokoh yang sedang bicara) */
export const bicara = (o: SP['o'], seed = 0, a = 0.08, b = 0.15) => mulutBicara(ts_(o), [[a, dur_(o) - b]], seed);

/** skala lampu, titik kait dan titik api di dunia pos */
export const LAMPU_S = 0.5;
export const apiPos = (ayun = 0): Pt => titikApi(POS.paku[0], POS.paku[1], LAMPU_S, ayun, 124);
/** posisi tokoh di dunia pos */
export const RUSMAN: Pt = [230, POS.tanah], DARTO: Pt = [410, POS.tanah];
export const S_ORANG = 0.4;
/** ujung jalan (titik hilang) dan beringin di sana */
export const UJUNG: Pt = [930, 1330];

export const Sil: React.FC<{ L: Pt; c?: Pt; w?: string; tb?: number; kuat?: number; children: React.ReactNode }> = ({ L, c = [540, 1300], w = TEPI, tb = 3, kuat = 0.85, children }) =>
  <Siluet cx={c[0]} cy={c[1]} lx={L[0]} ly={L[1]} warna={w} tebal={tb} kuat={kuat}>{children}</Siluet>;

/** nada kenangan (tiga puluh tahun lalu): sepia hangat + vinyet */
export const Kenangan: React.FC<{ children: React.ReactNode; panas?: number }> = ({ children, panas = 0 }) => {
  const id = uid('knk');
  return (<g>
    <defs><filter id={id} x="0" y="0" width={W} height={H} filterUnits="userSpaceOnUse"><feColorMatrix type="matrix" values={`${0.56 + 0.1 * panas} 0.66 0.14 0 -0.04  0.43 0.6 0.13 0 -0.045  0.29 0.46 0.12 0 -0.05  0 0 0 1 0`} /></filter>
      <radialGradient id={id + 'v'} cx="0.5" cy="0.5" r="0.72"><stop offset="0.5" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#170c05" stopOpacity={0.9} /></radialGradient></defs>
    <g filter={`url(#${id})`}>{children}</g>
    <rect width={W} height={H} fill={`url(#${id}v)`} />
    {Array.from({ length: 30 }, (_, i) => <rect key={i} x={R(i, 3) * W} y={0} width={1.5} height={H} fill="#f2dcae" opacity={0.04 * R(i, 4)} />)}
  </g>);
};

/** desa di seberang jalan: rumah-rumah papan dengan jendela tertutup, pagar bambu */
export const DesaSeberang: React.FC<{ t: number; L: Pt; tutup?: number; cahaya?: number; c?: string }> = ({ t, L, tutup = 1, cahaya = 0.2, c = '#120c0e' }) => (<g>
  <RumahPapan x={760} y={1352} s={0.34} t={t} c={c} seed={2} cahaya={cahaya} tutup={tutup} tepiOp={0.18} />
  <RumahPapan x={1040} y={1372} s={0.42} t={t} c={c} seed={5} cahaya={cahaya * 0.7} tutup={tutup} dir={-1} tepiOp={0.14} />
  <RumahPapan x={560} y={1330} s={0.26} t={t} c={c} seed={8} cahaya={cahaya * 0.5} tutup={tutup} tepiOp={0.1} />
  <PagarBambu x0={640} x1={880} y={1366} h={46} c={c} t={t} />
</g>);

type DP = {
  t: number; L?: Pt; ayun?: number; padam?: number; kabut?: number; jam?: [number, number];
  /** lapis di belakang pos (mis. tokoh di jalan) */ jauh?: React.ReactNode;
  /** tokoh di dalam pos (di depan bale-bale, di belakang tiang depan) */ dalam?: React.ReactNode;
  /** lapis paling depan */ depan?: React.ReactNode;
  kentongan?: { ayun?: number; getar?: number } | null;
  lampu?: boolean; tutupJendela?: number; cahayaRumah?: number; benda?: boolean;
  /** pemukul tergantung di paku samping kentongan: sudut ayun (derajat), null = tidak ada */ pemukul?: number | null;
};
/** dunia pos ronda utuh */
export const DuniaPos: React.FC<DP> = ({ t, L: L0, ayun = 0, padam = 0, kabut = 0.45, jam = [1, 40], jauh, dalam, depan, kentongan = {} as { ayun?: number; getar?: number }, lampu = true, tutupJendela = 1, cahayaRumah = 0.15, benda = true, pemukul }) => {
  const pm = pemukul === undefined ? 3 * sn(t * 0.9 + 1) : pemukul;
  const L = L0 ?? apiPos(ayun);
  return (<g>
    <LangitDesa t={t} lx={L[0]} ly={L[1]} r={1500} su={SU_DESA} bulan={[820, 300, 40]} awan={0.35} bintang={0.7} seed={3} />
    {/* bukit dan pepohonan jauh */}
    <path d={mulus([[-100, 1300], [120, 1190], [380, 1230], [620, 1170], [900, 1210], [1180, 1160], [1180, 1400], [-100, 1400]])} fill="#1a1418" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={mulus(gerumbul(-60 + i * 110, 1230 - 20 * R(i, 4), 80, 60, 10, i + 3, 0.3, true))} fill="#161015" />)}
    <Beringin x={UJUNG[0] + 60} y={UJUNG[1] + 20} s={0.55} t={t} c="#120c10" seed={4} />
    <DesaSeberang t={t} L={L} tutup={tutupJendela} cahaya={cahayaRumah} />
    <KabutRendah y={1330} t={t} op={kabut} c="#9a8e98" tebal={120} seed={2} />
    <JalanTanah vx={UJUNG[0]} vy={UJUNG[1] + 10} lebar={1500} t={t} lx={L[0]} seed={5} />
    <Bambu x={40} y={1250} s={0.75} t={t} c="#0e090b" n={9} seed={6} condong={0.5} />
    <Bambu x={240} y={1240} s={0.5} t={t} c="#120c0e" n={6} seed={9} condong={-0.3} />
    {jauh}
    <TanahPos t={t} L={L} y={POS.tanah} />
    <PosRonda t={t} L={L} jam={jam} benda={benda} tepiOp={1 - padam} />
    {dalam}
    {kentongan && <Kentongan x={POS.kentongan[0]} y={POS.kentongan[1]} s={0.62} t={t} ayun={kentongan.ayun ?? 0.6 * sn(t * 0.8)} getar={kentongan.getar ?? 0} lx={L[0]} ly={L[1]} />}
    {pm !== null && <g><circle cx={POS.kentongan[0] + 58} cy={POS.kentongan[1] + 8} r={5} fill={HITAM} /><path d={`M ${POS.kentongan[0] + 58} ${POS.kentongan[1] + 8} l 0 16`} stroke={HITAM} strokeWidth={4} /><g transform={`rotate(${pm} ${POS.kentongan[0] + 58} ${POS.kentongan[1] + 8})`}><Pemukul x={POS.kentongan[0] + 58} y={POS.kentongan[1] + 34} s={0.6} sudut={0} tepi={0.6} /></g></g>}
    {lampu && <LampuLentera x={POS.paku[0]} y={POS.paku[1]} s={LAMPU_S} t={t} ayun={ayun} padam={padam} pendar={1.1} seed={2} />}
    {lampu && padam < 1 && <Ngengat x={L[0]} y={L[1] - 20} t={t} n={3} r={60} />}
    <Pisang x={1070} y={1780} s={0.55} t={t} c="#0a0607" seed={3} />
    <Rumput x0={-60} x1={320} y={1690} h={90} n={30} c="#0a0607" t={t} seed={7} />
    <Rumput x0={760} x1={1140} y={1740} h={110} n={30} c="#0a0607" t={t} seed={9} />
    {depan}
  </g>);
};

/** bayangan tokoh di tanah menjauhi lampu */
export const Bayang: React.FC<{ x: number; L: Pt; y?: number; children: React.ReactNode; op?: number }> = ({ x, L, y = POS.tanah, children, op = 0.5 }) =>
  <BayangLantai x={x} y={y} lx={L[0]} panjang={0.9} pipih={0.22} op={op}>{children}</BayangLantai>;

export { HITAM, TEPI, POS, mix, sm, cl, sn, R, uid, Pendar };
