import React from 'react';
import { TokohBaru as Tokoh, TokohBaruP as TokohP, Busana } from './tokohBaru';
import { TokohKertas, TokohKertasP } from './tokohKertas';

// WARGA KAMPUNG BARU (desain WINGIT sendiri, gaya siluet kelir: hitam datar, tanpa garis tepi, pakaian kampung Jawa).
// Semua memakai rig <TokohBaru> (tokohBaru.tsx + gerak.ts) (jalan menapak, kain dan rambut ikut bergerak). (x,y) = telapak kaki, s skala (0.42 normal).
// Untuk jalan tanpa kaki meluncur: beri walk (tempo) + jarak (px ditempuh) + laju (px/detik), lihat jejak() di gerak.ts.
type B = Omit<TokohP, 'x' | 'y'> & { x: number; y: number };
const K = '#120a06', K2 = '#1c120a';
const W = (base: Partial<TokohP>, busana?: (b: Busana) => React.ReactNode) => Object.assign((p: B) => <Tokoh rim={false} polos {...base} pakaian={busana} {...p} />, { base, busana });

/** kain panjang yang tersampir dan berayun: dari titik a, menjuntai sepanjang len, tertinggal ke belakang saat jalan */
const Juntai: React.FC<{ a: [number, number]; len: number; w0: number; w1: number; b: Busana; k?: number; c?: string }> = ({ a, len, w0, w1, b, k = 1, c = K }) => {
  const dr = (b.jalan ? -Math.min(40, b.spd * 0.06) : 0) * k + 6 * b.lag * k + 4 * Math.sin(b.t * 1.1 + a[0]) ;
  const m = [a[0] + dr * 0.35, a[1] + len * 0.5], e = [a[0] + dr, a[1] + len];
  return <path d={`M ${a[0] - w0} ${a[1]} C ${m[0] - w0} ${m[1]} ${e[0] - w1 - dr * 0.2} ${e[1] - len * 0.2} ${e[0] - w1} ${e[1]} L ${e[0] + w1} ${e[1] + 6} C ${e[0] + w1 - dr * 0.2} ${e[1] - len * 0.2} ${m[0] + w0} ${m[1]} ${a[0] + w0} ${a[1]} Z`} fill={c} />;
};

/** Mbok jamu gendong: kebaya, jarik, sanggul, bakul di punggung diikat selendang di dada */
export const MbokJamu = W({ w: true, umur: 46, fat: 1.04, tall: 0.95, lean: 4, arm: [14, 24] }, (b) => <g>
  <path d="M -40 -808 C -10 -760 30 -700 52 -640" fill="none" stroke={K2} strokeWidth={22} strokeLinecap="round" />
  <g transform={`rotate(${b.lag * 1.2} -60 -720)`} opacity={Math.max(0, 1 - 2 * b.baring)}><path d="M -150 -820 C -156 -760 -150 -640 -120 -600 L -40 -600 C -28 -650 -26 -760 -36 -820 Z" fill={K} />
    <path d="M -156 -822 L -30 -822 L -36 -840 L -150 -840 Z" fill={K} />{[-134, -110, -86, -62].map((xx, i) => <rect key={i} x={xx} y={-890 + (i % 2) * 14} width={14} height={60} rx={5} fill={K} />)}</g>
  <Juntai a={[50, -640]} len={150} w0={10} w1={7} b={b} k={0.8} c={K2} /></g>);

/** Juru kunci makam: lelaki tua, blangkon, surjan, jarik, kain sampir di bahu, bertongkat */
export const JuruKunci = W({ umur: 68, hat: 'blangkon', sarung: true, lean: 7, tall: 0.95, fat: 0.94, hold: 'tongkat', arm: [26, 14] }, (b) => <g>
  <Juntai a={[-60, -800]} len={330} w0={18} w1={15} b={b} k={1} c={K} />
  <path d="M -40 -810 C -10 -820 30 -820 48 -806 L 40 -770 C 10 -782 -20 -782 -36 -776 Z" fill={K} /></g>);

/** Gadis desa: rambut panjang tergerai sampai pinggang, kebaya, jarik, selendang di satu bahu */
export const GadisDesa = W({ w: true, umur: 18, rambut: 'tergerai', tall: 0.97, fat: 0.92 }, (b) => <g>
  <Juntai a={[34, -800]} len={260} w0={14} w1={11} b={b} k={1.2} c={K2} />
  <path d="M -44 -900 C -40 -960 -6 -990 26 -984 C 6 -970 -20 -950 -30 -890 Z" fill={K} /></g>);

/** Bocah angon: kaus, celana pendek, caping kecil, ranting penggiring di tangan */
export const BocahAngon = W({ umur: 9, tall: 0.62, fat: 0.82, celana: 'pendek', hat: 'caping', arm: [30, 40] }, (b) => <g>
  <path d={`M ${b.h1[0]} ${b.h1[1] + 40} L ${b.h1[0] + 260} ${b.h1[1] - 220 + 10 * Math.sin(b.t * 2.2)}`} stroke={K} strokeWidth={10} strokeLinecap="round" />
  <path d={`M ${b.h1[0] + 200} ${b.h1[1] - 170} l 40 -10 M ${b.h1[0] + 150} ${b.h1[1] - 120} l 30 6`} stroke={K} strokeWidth={6} strokeLinecap="round" /></g>);

/** Pemuda bersarung kalung: celana panjang, sarung dilingkarkan di bahu dan menjuntai di punggung */
export const PemudaSarung = W({ umur: 22, rambut: 'pendek', fat: 0.95 }, (b) => <g>
  <path d="M -54 -820 C -30 -846 30 -846 60 -812 L 52 -770 C 20 -800 -20 -800 -48 -776 Z" fill={K} />
  <Juntai a={[-62, -790]} len={280} w0={26} w1={24} b={b} k={1} c={K} /></g>);

/** Mbah dukun bayi: nenek sangat tua, bungkuk, kerudung kain menutup kepala menjuntai ke punggung, bertongkat */
export const MbahDukunBayi = W({ w: true, umur: 80, lean: 16, tall: 0.86, fat: 0.88, hold: 'tongkat', arm: [34, 20] }, (b) => <g>
  <path d="M -66 -880 C -76 -960 -40 -1008 14 -1004 C 52 -1000 70 -976 64 -944 L 46 -930 C 30 -970 -10 -980 -36 -960 Z" fill={K} />
  <Juntai a={[-56, -900]} len={300} w0={22} w1={26} b={b} k={0.9} c={K} /></g>);

export const WARGA_BARU = { MbokJamu, JuruKunci, GadisDesa, BocahAngon, PemudaSarung, MbahDukunBayi };

/** Versi wayang kertas (gaya potongan kertas di balik kelir) dari warga yang sama: rig dan pakaian sama, bentuk badan sederhana. */
const keKertas = (C: { base: Partial<TokohP>; busana?: (b: Busana) => React.ReactNode }) => {
  const b = C.base;
  const kp: Partial<TokohKertasP> = { w: b.w, sarung: b.sarung, umur: b.umur, fat: b.fat, tall: b.tall, lean: b.lean, arm: b.arm, hold: b.hold === 'tongkat' ? 'tongkat' : 'none',
    hat: b.hat === 'caping' || b.hat === 'blangkon' ? b.hat : 'none', rambut: b.rambut === 'tergerai' ? 'tergerai' : b.w ? 'sanggul' : 'cepak' };
  return Object.assign((p: Omit<TokohKertasP, 'x' | 'y'> & { x: number; y: number }) => <TokohKertas {...kp} pakaian={C.busana} {...p} />, { base: kp });
};
export const WARGA_KERTAS = Object.fromEntries(Object.entries(WARGA_BARU).map(([k, C]) => [k, keKertas(C)])) as Record<keyof typeof WARGA_BARU, ReturnType<typeof keKertas>>;
