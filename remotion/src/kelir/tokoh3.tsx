import React from 'react';
import { Tokoh, TokohP } from './tokoh';

// VARIASI MANUSIA + EKSPRESI GERAK. Semua membungkus <Tokoh>. (x,y)=kaki; s skala (0.42 normal).
type B = Omit<TokohP, 'x' | 'y'> & { x: number; y: number };
const M = (base: Partial<TokohP>) => (p: B) => <Tokoh {...base} {...p} />;

// ---- jenis orang (umur / badan / rambut / baju) ----
export const Remaja = M({ tall: 0.93, fat: 0.92, rambut: 'poni', umur: 16 });
export const RemajaPutri = M({ w: true, tall: 0.92, fat: 0.9, umur: 16 });
export const Dewasa = M({ rambut: 'pendek', umur: 30 });
export const Bapak = M({ fat: 1.18, tall: 0.97, rambut: 'pendek', umur: 45, hat: 'peci' });
export const Kakek = M({ fat: 0.88, tall: 0.92, rambut: 'uban', umur: 70, lean: 8, hat: 'kopiah', sarung: true });
export const Nenek = M({ w: true, hijab: false, fat: 0.9, tall: 0.88, lean: 10, umur: 72 });
export const Ibu = M({ w: true, fat: 1.1, umur: 38 });
export const OrangKurusTinggi = M({ fat: 0.78, tall: 1.08, rambut: 'panjang', umur: 35 });
export const OrangGemuk = M({ fat: 1.4, tall: 0.95, bald: true, umur: 48 });
export const AnakLaki = M({ tall: 0.62, fat: 0.8, rambut: 'pendek', umur: 8 });
export const AnakPerempuan = M({ w: true, tall: 0.62, fat: 0.8, umur: 8 });
export const Pemuda = M({ rambut: 'kuncir', umur: 24 });
export const Keriting = M({ rambut: 'keriting', umur: 26 });

// ---- ekspresi / gerak (ap 0..1 = progres animasi bila ada) ----
const sm = (x: number) => x * x * (3 - 2 * x), cl = (x: number) => Math.min(1, Math.max(0, x));
/** kaget: badan condong ke belakang, tangan terangkat */
export const Kaget = (p: B & { t0?: number }) => { const k = sm(cl(((p.t ?? 0) - (p.t0 ?? 0)) / 0.18)); return <Tokoh {...p} lean={-9 * k} arm={[150 * k + 4 * (1 - k), 40 * k + 10 * (1 - k)]} aksi="takut" fear={k} />; };
/** mundur perlahan sambil menoleh ke depan */
export const Mundur = (p: B) => <Tokoh {...p} dir={(p.dir ?? 1) as 1 | -1} walk={0.6} lean={-5} look={-1} arm={[40, 30]} />;
/** mengintip: badan condong ke depan, kepala menoleh */
export const Mengintip = (p: B) => <Tokoh {...p} lean={14} look={1} arm={[70, 40]} aksi="menoleh" ap={0.5} />;
/** tutup mulut / terkejut: satu tangan naik ke wajah */
export const TutupMulut = (p: B) => <Tokoh {...p} lean={-3} arm={[112, 118]} />;
/** memeluk diri (kedinginan/ketakutan) */
export const PeluKDiri = (p: B) => <Tokoh {...p} lean={5} arm={[35, 130]} aksi="takut" fear={0.5} />;
/** membungkuk / terjatuh lutut */
export const Membungkuk = (p: B) => <Tokoh {...p} lean={20} arm={[40, 20]} />;
/** menunjuk sesuatu */
export const Menunjuk = (p: B) => <Tokoh {...p} aksi="tunjuk" arm={[86, 2]} />;
/** menoleh perlahan ke belakang (animasi memakai ap 0..1) */
export const MenolehPelan = (p: B & { ap?: number }) => <Tokoh {...p} aksi="menoleh" ap={p.ap ?? Math.min(1, (p.t ?? 0) / 2)} />;
/** berbisik: miring ke lawan bicara */
export const Berbisik = (p: B) => <Tokoh {...p} lean={9} look={1} arm={[20, 100]} />;
/** berjalan pelan mengendap */
export const Mengendap = (p: B) => <Tokoh {...p} walk={0.45} lean={12} arm={[30, 40]} />;
/** lari panik */
export const LariPanik = (p: B) => <Tokoh {...p} walk={1.6} lean={16} arm={[60, 50]} aksi="takut" fear={0.4} />;
/** duduk meringkuk ketakutan */
export const Meringkuk = (p: B) => <Tokoh {...p} sit lean={22} arm={[60, 130]} aksi="takut" fear={0.8} />;

// ---- PERALIHAN HALUS ANTAR POSE ----
export const ease = sm;
export type PoseP = { lean?: number; look?: number; fear?: number; arm?: [number, number] };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
/** Campur dua pose dengan easing. Waktu t (detik) dari adegan; t0 mulai, dur lama peralihan. */
export const Peralihan = (p: B & { dari: PoseP; ke: PoseP; t0: number; dur?: number; aksi?: TokohP['aksi'] }) => {
  const k = sm(cl(((p.t ?? 0) - p.t0) / (p.dur ?? 0.6))), a = p.dari, b = p.ke;
  const A0 = a.arm ?? [4, 10], A1 = b.arm ?? [4, 10];
  const { dari, ke, t0, dur, ...rest } = p;
  return <Tokoh {...rest} lean={mix(a.lean ?? 0, b.lean ?? 0, k)} look={mix(a.look ?? 0, b.look ?? 0, k)} fear={mix(a.fear ?? 0, b.fear ?? 0, k)} arm={[mix(A0[0], A1[0], k), mix(A0[1], A1[1], k)]} />;
};
export const POSE: Record<string, PoseP> = { diam: {}, kaget: { lean: -9, fear: 1, arm: [150, 40] }, mengintip: { lean: 14, look: 1, arm: [70, 40] }, takut: { lean: 5, fear: 0.5, arm: [35, 130] }, menunjuk: { arm: [86, 2] }, tutupMulut: { lean: -3, arm: [112, 118] }, membungkuk: { lean: 20, arm: [40, 20] } };

// ---- TIDUR: berbaring telentang di kasur, berselimut, tangan di dada, napas naik-turun. (x,y)=pusat badan di permukaan kasur ----
export const TidurYoga: React.FC<{ x: number; y: number; s?: number; t?: number; dir?: 1 | -1; selimut?: string; miring?: boolean }> = ({ x, y, s = 0.62, t = 0, dir = 1, selimut = '#2c2540' }) => { const br = Math.sin(t * 1.3) * 5, INK = '#120a06', HL = '#6b4a2c';
  return (<g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
    <ellipse cx={0} cy={4} rx={520} ry={14} fill="#000" opacity={0.35} />
    <path d="M -600 0 C -600 -44 -540 -62 -470 -60 C -400 -62 -350 -44 -340 0 Z" fill="#3a3a52" /><path d="M -590 -30 C -540 -52 -400 -56 -350 -34" fill="none" stroke="#6a6a88" strokeWidth={4} opacity={0.6} />
    <g transform="translate(-470 -92) rotate(-4)"><ellipse cx={0} cy={0} rx={78} ry={66} fill={INK} /><path d="M -70 -20 C -60 -64 0 -76 30 -54 C 10 -50 -20 -40 -40 -10 Z" fill="#0a0604" /><path d="M 70 -10 C 82 -18 90 -6 88 6 C 84 14 76 12 70 8 Z" fill={INK} /><path d="M 24 -64 C 32 -92 52 -88 50 -62 Z" fill={INK} /><path d="M 28 -8 q 16 -6 30 0" fill="none" stroke={HL} strokeWidth={3} opacity={0.8} /><path d="M -34 -4 q 8 -8 16 -2" fill="none" stroke={HL} strokeWidth={2.5} opacity={0.6} /></g>
    <path d="M -420 -70 C -400 -50 -380 -40 -340 -34 L -330 -6 L -440 -6 Z" fill={INK} />
    <path d={`M -360 0 C -350 -${96 + br} -250 -${120 + br} -150 -${112 + br} C -60 -${104 + br * 0.6} 20 -${100 + br * 0.4} 120 -90 C 240 -${84} 340 -96 430 -62 C 470 -48 492 -24 496 0 Z`} fill={selimut} />
    <path d={`M -360 0 C -350 -${96 + br} -250 -${120 + br} -150 -${112 + br} C -60 -${104 + br * 0.6} 20 -${100 + br * 0.4} 120 -90`} fill="none" stroke="#8a86b0" strokeWidth={3} opacity={0.55} />
    {[[-250, -100, -230, -10], [-120, -104, -90, -6], [60, -98, 90, -4], [220, -88, 260, -6], [380, -70, 400, -8]].map(([a, b, c, d], i) => <path key={i} d={`M ${a} ${b} C ${a + 18} ${(b + d) / 2} ${c - 18} ${(b + d) / 2} ${c} ${d}`} fill="none" stroke="#14101f" strokeWidth={4} opacity={0.5} />)}
    <g transform="translate(0 16)"><path d="M -330 -92 C -280 -146 -200 -146 -130 -124 C -110 -122 -92 -128 -80 -118 C -88 -104 -110 -98 -134 -102 C -200 -112 -270 -100 -330 -92 Z" fill={INK} /><path d="M -88 -122 q 10 -10 22 -4 M -92 -112 q 8 -8 20 -2" fill="none" stroke={HL} strokeWidth={2.5} opacity={0.7} /></g>
    <path d="M 440 -58 C 470 -80 500 -74 506 -44 C 500 -28 470 -22 450 -30 Z" fill="#1a1428" opacity={0.9} />
  </g>); };
