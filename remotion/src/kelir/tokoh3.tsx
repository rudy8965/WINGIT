import React from 'react';
import { Tokoh, TokohP } from './tokoh';
import { TokohKertasLama } from './tokohLamaKertas';
const TokohRig = Tokoh;

// VARIASI MANUSIA + EKSPRESI GERAK. Semua memakai bentuk kertas (TokohKertasLama), rig gerak.ts. (x,y)=kaki; s skala (0.42 normal).
type B = Omit<TokohP, 'x' | 'y'> & { x: number; y: number };
const M = (base: Partial<TokohP>) => (p: B) => <TokohKertasLama {...base} {...p} />;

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
export const Kaget = (p: B & { t0?: number }) => { const k = sm(cl(((p.t ?? 0) - (p.t0 ?? 0)) / 0.18)); return <TokohKertasLama {...p} lean={-9 * k} arm={[150 * k + 4 * (1 - k), 40 * k + 10 * (1 - k)]} aksi="takut" fear={k} />; };
/** mundur perlahan sambil menoleh ke depan */
export const Mundur = (p: B) => <TokohKertasLama {...p} dir={(p.dir ?? 1) as 1 | -1} walk={0.6} lean={-5} look={-1} arm={[40, 30]} />;
/** mengintip: badan condong ke depan, kepala menoleh */
export const Mengintip = (p: B) => <TokohKertasLama {...p} lean={14} look={1} arm={[70, 40]} aksi="menoleh" ap={0.5} />;
/** tutup mulut / terkejut: satu tangan naik ke wajah */
export const TutupMulut = (p: B) => <TokohKertasLama {...p} lean={-3} arm={[112, 118]} />;
/** memeluk diri (kedinginan/ketakutan) */
export const PeluKDiri = (p: B) => <TokohKertasLama {...p} lean={5} arm={[35, 130]} aksi="takut" fear={0.5} />;
/** membungkuk / terjatuh lutut */
export const Membungkuk = (p: B) => <TokohKertasLama {...p} lean={20} arm={[40, 20]} />;
/** menunjuk sesuatu */
export const Menunjuk = (p: B) => <TokohKertasLama {...p} aksi="tunjuk" arm={[86, 2]} />;
/** menoleh perlahan ke belakang (animasi memakai ap 0..1) */
export const MenolehPelan = (p: B & { ap?: number }) => <TokohKertasLama {...p} aksi="menoleh" ap={p.ap ?? Math.min(1, (p.t ?? 0) / 2)} />;
/** berbisik: miring ke lawan bicara */
export const Berbisik = (p: B) => <TokohKertasLama {...p} lean={9} look={1} arm={[20, 100]} />;
/** berjalan pelan mengendap */
export const Mengendap = (p: B) => <TokohKertasLama {...p} walk={0.45} lean={12} arm={[30, 40]} />;
/** lari panik */
export const LariPanik = (p: B) => <TokohKertasLama {...p} walk={1.6} lean={16} arm={[60, 50]} aksi="takut" fear={0.4} />;
/** duduk meringkuk ketakutan */
export const Meringkuk = (p: B) => <TokohKertasLama {...p} sit lean={22} arm={[60, 130]} aksi="takut" fear={0.8} />;

// ---- PERALIHAN HALUS ANTAR POSE ----
export const ease = sm;
export type PoseP = { lean?: number; look?: number; fear?: number; arm?: [number, number] };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
/** Campur dua pose dengan easing. Waktu t (detik) dari adegan; t0 mulai, dur lama peralihan. */
export const Peralihan = (p: B & { dari: PoseP; ke: PoseP; t0: number; dur?: number; aksi?: TokohP['aksi'] }) => {
  const k = sm(cl(((p.t ?? 0) - p.t0) / (p.dur ?? 0.6))), a = p.dari, b = p.ke;
  const A0 = a.arm ?? [4, 10], A1 = b.arm ?? [4, 10];
  const { dari, ke, t0, dur, ...rest } = p;
  return <TokohKertasLama {...rest} lean={mix(a.lean ?? 0, b.lean ?? 0, k)} look={mix(a.look ?? 0, b.look ?? 0, k)} fear={mix(a.fear ?? 0, b.fear ?? 0, k)} arm={[mix(A0[0], A1[0], k), mix(A0[1], A1[1], k)]} />;
};
export const POSE: Record<string, PoseP> = { diam: {}, kaget: { lean: -9, fear: 1, arm: [150, 40] }, mengintip: { lean: 14, look: 1, arm: [70, 40] }, takut: { lean: 5, fear: 0.5, arm: [35, 130] }, menunjuk: { arm: [86, 2] }, tutupMulut: { lean: -3, arm: [112, 118] }, membungkuk: { lean: 20, arm: [40, 20] } };

// ---- TIDUR: 4 posisi. (x,y)=pusat badan di permukaan kasur ----
export type PosTidur = 'telentang' | 'miring' | 'gelisah' | 'bangun';
const BantalTidur = () => <g><path d="M -600 0 C -600 -44 -540 -62 -470 -60 C -400 -62 -350 -44 -340 0 Z" fill="#3a3a52" /><path d="M -590 -30 C -540 -52 -400 -56 -350 -34" fill="none" stroke="#6a6a88" strokeWidth={4} opacity={0.6} /></g>;
export const TidurYoga: React.FC<{ x: number; y: number; s?: number; t?: number; dir?: 1 | -1; selimut?: string; pose?: PosTidur }> = ({ x, y, s = 0.62, t = 0, dir = 1, selimut = '#2c2540', pose = 'telentang' }) => { const br = Math.sin(t * 1.3) * 5, INK = '#120a06', HL = '#6b4a2c', FL = '#14101f';
  const Kepala = (rot: number, dx = 0, dy = 0) => <g transform={`translate(${-470 + dx} ${-92 + dy}) rotate(${rot})`}><ellipse cx={0} cy={0} rx={78} ry={66} fill={INK} /><path d="M -70 -20 C -60 -64 0 -76 30 -54 C 10 -50 -20 -40 -40 -10 Z" fill="#0a0604" /><path d="M 70 -10 C 82 -18 90 -6 88 6 C 84 14 76 12 70 8 Z" fill={INK} /><path d="M 24 -64 C 32 -92 52 -88 50 -62 Z" fill={INK} /><path d="M 28 -8 q 16 -6 30 0" fill="none" stroke={HL} strokeWidth={3} opacity={0.8} /><path d="M -34 -4 q 8 -8 16 -2" fill="none" stroke={HL} strokeWidth={2.5} opacity={0.6} /></g>;
  const Lipat = (pts: number[][]) => pts.map(([a, b, c, d], i) => <path key={i} d={`M ${a} ${b} C ${a + 18} ${(b + d) / 2} ${c - 18} ${(b + d) / 2} ${c} ${d}`} fill="none" stroke={FL} strokeWidth={4} opacity={0.5} />);
  const Wrap = (c: React.ReactNode) => <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}><ellipse cx={0} cy={4} rx={520} ry={14} fill="#000" opacity={0.35} />{c}</g>;
  if (pose === 'bangun') { const sw = Math.sin(t * 6) * 1.5; return (<g><defs><clipPath id="cp-bgn"><rect x={-3000} y={y - 3000} width={6000} height={3000 + 2} /></clipPath></defs><g clipPath={`url(#cp-bgn)`}><TokohRig x={x - 60 * s * dir} y={y + 150 * s / 0.62} s={s * 0.78} dir={dir} t={t} utama sit lean={6 + sw} arm={[58, 36]} aksi="takut" fear={0.7} look={1} /></g>
    <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}><BantalTidur /><path d="M -20 0 C 0 -92 100 -128 210 -118 C 320 -110 410 -92 470 -50 C 494 -34 500 -16 500 0 Z" fill={selimut} /><path d="M -20 0 C 0 -92 100 -128 210 -118 C 320 -110 410 -92 470 -50" fill="none" stroke="#8a86b0" strokeWidth={3} opacity={0.55} />{Lipat([[120, -112, 150, -6], [280, -108, 320, -6], [400, -84, 430, -6]])}</g></g>); }
  if (pose === 'miring') return Wrap(<g><BantalTidur />{Kepala(-18, 0, 4)}<path d={`M -400 -40 C -380 -${70 + br} -300 -${96 + br} -200 -${96 + br} C -80 -${104 + br * 0.6} 40 -${110 + br * 0.5} 150 -${120 + br * 0.5} C 230 -${150} 300 -${176} 340 -${140} C 400 -${96} 380 -40 330 0 L -400 0 Z`} fill={selimut} /><path d="M 150 -120 C 230 -150 300 -176 340 -140 C 400 -96 380 -40 330 0" fill="none" stroke="#8a86b0" strokeWidth={3} opacity={0.5} />{Lipat([[-200, -96, -170, -6], [0, -108, 30, -6], [160, -122, 200, -8]])}<path d="M 420 0 C 440 -40 480 -44 500 -14 L 504 0 Z" fill="#1a1428" /><path d="M -400 -80 C -340 -130 -250 -126 -190 -110 C -170 -104 -160 -98 -170 -86 C -220 -86 -330 -70 -400 -80 Z" fill={INK} /></g>);
  if (pose === 'gelisah') {
    const k = Math.max(0, Math.sin(t * 2.2)), hd = Math.sin(t * 1.8) * 9, ar = Math.sin(t * 2.6), b2 = Math.sin(t * 2.2) * 5;
    const tap = (x0: number, y0: number, x1: number, y1: number, w0: number, w1: number) => { const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l; return `M ${x0 + nx * w0 / 2} ${y0 + ny * w0 / 2} L ${x1 + nx * w1 / 2} ${y1 + ny * w1 / 2} L ${x1 - nx * w1 / 2} ${y1 - ny * w1 / 2} L ${x0 - nx * w0 / 2} ${y0 - ny * w0 / 2} Z`; };
    const sx = -330, sy = -86, ex = -352 + ar * 10, ey = -196 - ar * 14, hx = -446 + ar * 6, hy = -146 - ar * 6;
    const kx = 120, ky = -(110 + k * 62);
    return Wrap(<g><BantalTidur />
      <g transform={`translate(-470 -62) rotate(${hd})`}>
                <ellipse cx={0} cy={0} rx={54} ry={50} fill={INK} />
        <path d="M -52 -8 C -50 -48 -10 -62 30 -44 C 10 -40 -14 -30 -30 -4 C -34 8 -48 8 -52 -8 Z" fill="#0a0604" />
        <ellipse cx={46} cy={8} rx={8} ry={12} fill={INK} />
        <path d="M 8 -2 q 10 -6 20 0" stroke="#6b4a2c" strokeWidth={3} fill="none" strokeLinecap="round" />
        <path d="M 12 4 q 8 5 16 0" stroke="#6b4a2c" strokeWidth={2.5} fill="none" opacity={0.0} />
        <path d="M 14 26 q 10 6 22 0" stroke="#6b4a2c" strokeWidth={3} fill="none" strokeLinecap="round" />
      </g>
      <path d="M -440 0 C -430 -70 -380 -98 -320 -98 C -250 -98 -200 -92 -170 -70 L -170 0 Z" fill={INK} />
      <path d={tap(sx, sy, ex, ey, 40, 32)} fill={INK} /><circle cx={ex} cy={ey} r={17} fill={INK} /><circle cx={sx} cy={sy} r={21} fill={INK} />
      <path d={tap(ex, ey, hx, hy, 30, 22)} fill={INK} />
      <ellipse cx={hx} cy={hy} rx={20} ry={16} fill={INK} transform={`rotate(-30 ${hx} ${hy})`} />
      {[-0.7, -0.3, 0.1].map((a, q) => <path key={q} d={`M ${hx - 8 + q * 7} ${hy + 8} l ${-4 + q * 2} 14`} stroke={INK} strokeWidth={6} strokeLinecap="round" />)}
      <path d="M -440 0 C -430 -70 -380 -98 -320 -98 C -240 -96 -150 -80 -60 -76 C 10 -74 30 -50 20 -20 C 16 -8 0 0 -10 0 Z" fill={INK} />
      <path d={tap(-20, -46, 330, -30, 64, 34)} fill={INK} />
      <path d="M 326 -48 C 366 -50 392 -40 396 -22 C 396 -12 386 -8 370 -8 L 326 -10 Z" fill={INK} />
      <path d={tap(-10, -52, kx + 40, ky + 30, 62, 44)} fill={INK} stroke="#3a2c44" strokeWidth={2.5} strokeLinejoin="round" /><circle cx={kx + 40} cy={ky + 30} r={22} fill={INK} />
      <path d={tap(kx + 40, ky + 30, 250, -18, 42, 28)} fill={INK} stroke="#3a2c44" strokeWidth={2.5} strokeLinejoin="round" />
      <path d="M 232 -28 C 276 -30 300 -20 302 -6 L 232 -4 Z" fill={INK} />
      <path d="M -300 -92 C -200 -84 -100 -74 -20 -70" fill="none" stroke="#6b4a2c" strokeWidth={3} opacity={0.5} />
    </g>);
  }
  return Wrap(<g><BantalTidur />{Kepala(-4)}<path d="M -420 -70 C -400 -50 -380 -40 -340 -34 L -330 -6 L -440 -6 Z" fill={INK} /><path d={`M -360 0 C -350 -${96 + br} -250 -${120 + br} -150 -${112 + br} C -60 -${104 + br * 0.6} 20 -${100 + br * 0.4} 120 -90 C 240 -84 340 -96 430 -62 C 470 -48 492 -24 496 0 Z`} fill={selimut} /><path d={`M -360 0 C -350 -${96 + br} -250 -${120 + br} -150 -${112 + br} C -60 -${104 + br * 0.6} 20 -${100 + br * 0.4} 120 -90`} fill="none" stroke="#8a86b0" strokeWidth={3} opacity={0.55} />{Lipat([[-250, -100, -230, -10], [-120, -104, -90, -6], [60, -98, 90, -4], [220, -88, 260, -6], [380, -70, 400, -8]])}<g transform="translate(0 16)"><path d="M -330 -92 C -280 -146 -200 -146 -130 -124 C -110 -118 -92 -124 -80 -114 C -88 -100 -110 -94 -134 -98 C -200 -108 -270 -96 -330 -92 Z" fill={INK} /><path d="M -88 -118 q 10 -10 22 -4 M -92 -108 q 8 -8 20 -2" fill="none" stroke={HL} strokeWidth={2.5} opacity={0.7} /></g><path d="M 440 -58 C 470 -80 500 -74 506 -44 C 500 -28 470 -22 450 -30 Z" fill="#1a1428" opacity={0.9} /></g>); };
