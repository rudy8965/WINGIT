import type { CastItem, Opt } from './scenes';
import TM from '../bubrah/timings.json';
// r = [mulai, akhir) dalam indeks kalimat (boleh pecahan). s pada cast = skala "lama"; Ep mengalikannya (wiryo 0.8, nenek 1.15, duduk 1.4, x1.4 di kamar/belakang).
export type KShot = { r: [number, number]; sc: string; o?: Opt; c?: CastItem[]; lum?: number; z?: [number, number]; ox?: number; oy?: number; hard?: boolean; pan?: [number, number]; dim?: number };
const wy = (x: number | [number, number], y: number, o: Partial<CastItem> = {}): CastItem => ({ k: 'wiryo', x: x as any, y, s: 1.7, dir: 1, ...o });
const dk = (y = 1010, o: Partial<CastItem> = {}): CastItem => ({ k: 'duduk', x: 780, y, s: 1.12, ...o });
const nn = (x: number, y: number, o: Partial<CastItem> = {}): CastItem => ({ k: 'nenek', x, y, s: 1.1, ...o });
// bust: orang besar terpotong bingkai (skala akhir ~3.4 di ruangan)
const bw = (x: number, o: Partial<CastItem> = {}): CastItem => ({ k: 'wiryo', x, y: 1880, s: 3.0, dir: -1, ...o });
const bn = (x: number, o: Partial<CastItem> = {}): CastItem => ({ k: 'nenek', x, y: 1900, s: 1.85, dir: 1, ...o });
const S = (r: [number, number], sc: string, o: Opt = {}, c: CastItem[] = [], z: [number, number] = [1.02, 1.1], extra: Partial<KShot> = {}): KShot => ({ r, sc, o, c, z, ...extra });
const KAM = { bale: true, rak: true, kotak: true, lampu: true };
const KAD = { ...KAM, lampu: false };
const BEL = { furn: true, kotak: true };
const HOLE = { retak: 0.7, lubang: 0.8, cx: 810, cy: 700 };
const KS_BASE: KShot[] = [
  S([0, 0.5], 'desa', {}, [], [1.02, 1.1]),
  S([0.5, 1], 'luar', {}, [], [1.3, 1.18], { ox: 170, oy: 820 }),
  S([1, 2], 'luar', {}, [], [1.42, 1.3], { ox: 420, oy: 470 }),
  S([2, 2.5], 'belakang', BEL, [wy(300, 1190, { s: 2.0, dir: 1, palu: [2, 2.5] })], [1.04, 1.14], { lum: 0.15, ox: 420, oy: 800 }),
  S([2.5, 3], 'luar', { rubble: true }, [], [1.3, 1.1], { ox: 560, oy: 850 }),
  S([3, 4], 'belakang', { ...BEL, retakR: [3.0, 3.8], cx: 560, cy: 700 }, [], [1.2, 1.6], { lum: 0.25, ox: 560, oy: 760 }),
  S([4, 5], 'luar', { rubble: true, roof: 1 }, [], [1.3, 1.0], { ox: 400, oy: 800 }),
  S([5, 6], 'tgagang', { glow: 0.3 }, [], [1.04, 1.16], { lum: 0.1 }),
  S([6, 7], 'luar', {}, [wy(250, 1195, { s: 1.5, dir: 1, look: 0.5 }), wy(380, 1200, { s: 1.4, dir: 1 }), nn(130, 1195, { s: 0.95 })], [1.04, 1.16], { lum: 0.15, ox: 400, oy: 900 }),
  S([7, 8], 'ttanah', {}, [], [1.0, 1.1], { lum: 0.1 }),
  S([8, 9], 'desa', {}, [wy([120, 560], 1140, { s: 1.5, walk: 0.7 })], [1.04, 1.1]),
  S([9, 10], 'luar', { s: 1.3 }, [wy(330, 1160, { s: 2.2 })], [1.3, 1.5], { ox: 330, oy: 900, pan: [50, 0] }),
  S([10, 11], 'pagi', {}, [wy(430, 1150, { dir: -1, s: 2.2 })], [1.04, 1.12]),
  S([11, 11.45], 'luar', { rubble: true }, [wy(300, 1160, { s: 1.6, dir: 1 })], [1.1, 1.2], { ox: 400, oy: 850 }),
  S([11.45, 12], 'belakang', BEL, [wy(300, 1190, { s: 2.0, dir: 1, palu: [11.45, 12] })], [1.1, 1.25], { lum: 0.15, ox: 420, oy: 800 }),
  S([12, 13], 'lorong', { end: 0.5 }, [], [1.02, 1.16], { lum: 0.35 }),
  S([13, 13.5], 'kamar', KAM, [dk()], [1.04, 1.12], { lum: 0.3 }),
  S([13.5, 14], 'kamar', KAM, [bw(640, { rim: 'f' })], [1.06, 1.12], { lum: 0.32 }),
  S([14, 15], 'tpalu', { grow: 0 }, [], [1.0, 1.12], { lum: 0.3 }),
  S([15, 16], 'kamar', KAM, [dk(1010, { lean: -4 })], [1.4, 1.7], { lum: 0.3, ox: 760, oy: 720, pan: [-40, 0] }),
  S([16, 16.6], 'kamar', KAD, [{ k: 'tidur', x: 1000, y: 1012, s: 1.9, vis: [15, 16.35] }, dk(1010, { vis: [16.25, 20] })], [1.04, 1.12], { lum: 0.55 }),
  S([16.6, 17], 'kamar', KAD, [bw(640, { rim: 'f', look: 0.5 })], [1.05, 1.12], { lum: 0.6 }),
  S([17, 18], 'kamar', KAD, [dk(1010, { lean: 6 }), { k: 'hantu', x: 300, y: 1120, s: 0.8, vis: [17.1, 17.7] }], [1.5, 1.8], { lum: 0.6, ox: 780, oy: 740 }),
  S([18, 19], 'tlampu', { on: 1 }, [], [1.1, 1.0], { lum: 0, hard: true }),
  S([19, 20], 'kamar', KAM, [], [1.04, 1.12], { lum: 0.1 }),
  S([20, 21], 'kamar', KAD, [wy(520, 1190, { dir: -1, s: 1.9 })], [1.04, 1.1]),
  S([21, 22], 'belakang', { ...BEL, retakR: [21.0, 21.8], cx: 600, cy: 700 }, [wy(230, 1180)], [1.04, 1.12], { lum: 0.1 }),
  S([22, 23], 'belakang', { ...BEL, jejakR: [22.3, 23.1] }, [wy(260, 1190, { s: 1.9, dir: 1 })], [1.04, 1.25], { lum: 0.15, ox: 560, oy: 760 }),
  S([23, 24], 'belakang', { ...BEL, jejak: 1 }, [], [1.7, 2.0], { lum: 0.2, ox: 420, oy: 640 }),
  S([24, 24.5], 'kamarh', KAD, [{ k: 'tidur', x: 1000, y: 1012, s: 1.9 }], [1.0, 1.08], { lum: 0.6 }),
  S([24.5, 25], 'kamarh', KAD, [dk(1010, { lean: 3 })], [1.06, 1.14], { lum: 0.6 }),
  S([25, 26], 'kamar', KAD, [dk(), nn(920, 1190, { s: 1.0, vis: [25.1, 27.9] })], [1.04, 1.12], { lum: 0.58 }),
  S([26, 27], 'tpalu', { grow: 0 }, [], [1.0, 1.1], { lum: 0.45 }),
  S([27, 28], 'belakang', BEL, [bn(640, { rim: 'b', palu: [27, 28] })], [1.02, 1.1], { lum: 0.5, hard: true }),
  S([28, 29], 'lorong', { end: 0.4 }, [wy([140, 420], 1250, { s: 1.0, torch: true, walk: 0.8 })], [1.02, 1.1], { lum: 0.5 }),
  S([29, 30], 'atas', { walkR: [29, 30] }, [], [1.0, 1.08], { lum: 0.15 }),
  S([30, 31], 'belakang', BEL, [wy([100, 200], 1190, { s: 1.9, torch: true, walk: 0.7 }), nn(680, 1190, { palu: [30, 31] })], [1.02, 1.1], { lum: 0.5 }),
  S([31, 32], 'tpalu', { grow: 0 }, [], [1.0, 1.1], { lum: 0.4 }),
  S([32, 33], 'belakang', { ...BEL, ...HOLE, hit: 22 }, [wy(230, 1190, { s: 1.9, torch: true }), nn(680, 1190, { palu: [32, 33] })], [1.12, 1.25], { lum: 0.5, ox: 560, oy: 800, pan: [-50, 0] }),
  S([33, 34], 'belakang', { ...BEL, ...HOLE }, [bw(380, { dir: 1, torch: true, rim: 'f', fear: 0.5 })], [1.04, 1.1], { lum: 0.5 }),
  S([34, 35], 'belakang', { ...BEL, ...HOLE }, [wy(250, 1190, { s: 1.9, torch: true }), nn(680, 1190)], [1.12, 1.25], { lum: 0.5, ox: 450, oy: 800 }),
  S([35, 36], 'belakang', { ...BEL, ...HOLE }, [bn(600, { rim: 'b', palu: [35, 35.05] })], [1.0, 1.1], { lum: 0.5, ox: 600, oy: 1000 }),
  S([36, 37], 'belakang', { ...BEL, ...HOLE }, [bn(600, { rim: 'b', turn: [36.3, 37.0] })], [1.1, 1.35], { lum: 0.5, ox: 600, oy: 1050 }),
  S([37, 38], 'belakang', { ...BEL, ...HOLE }, [bn(660, { rim: 'b', turn: [37, 38] })], [1.02, 1.1], { lum: 0.5 }),
  S([38, 40], 'wajah', { smlR: [39.4, 40] }, [], [1.0, 1.06], { lum: 0 }),
  S([40, 42], 'wajah', { smlR: [40.0, 40.9] }, [], [1.18, 1.3], { lum: 0, ox: 540, oy: 940 }),
  S([42, 43], 'belakang', { ...BEL, ...HOLE }, [bw(380, { dir: 1, torch: true, rim: 'f', fear: 1 })], [1.04, 1.12], { lum: 0.5 }),
  S([43, 44], 'belakang', { ...BEL, ...HOLE }, [wy(250, 1190, { s: 1.9, torch: true, fear: 0.8 }), nn(680, 1190, { turn: 1, point: true })], [1.7, 2.1], { lum: 0.5, ox: 600, oy: 760, pan: [-60, 0] }),
  S([44, 45], 'belakang', { ...BEL, ...HOLE }, [wy(250, 1190, { s: 1.9, torch: true, fear: 1 }), nn(680, 1190, { turn: 1, point: true })], [1.15, 1.3], { lum: 0.5, ox: 560, oy: 780 }),
  S([45, 45.5], 'tpalu', { grow: 1 }, [], [1.0, 1.1], { lum: 0.45 }),
  S([45.5, 46], 'belakang', { ...BEL, jejak: 1 }, [], [1.5, 1.8], { lum: 0.2, ox: 420, oy: 640 }),
  S([46, 47], 'pagi', {}, [], [1.02, 1.1], { hard: true }),
  S([47, 48], 'luar', {}, [], [1.38, 1.2], { ox: 720, oy: 1000 }),
  S([48, 49], 'kamar', KAD, [], [1.04, 1.12]),
  S([49, 50], 'belakang', BEL, [wy(300, 1190, { s: 1.6, fear: 1, dir: 1 }), wy(420, 1190, { s: 1.5, fear: 0.8, dir: 1 })], [1.04, 1.2], { lum: 0.3, ox: 400, oy: 800 }),
  S([50, 51], 'belakang', { ...BEL, tulisanR: [50.4, 51.1] }, [], [1.15, 1.3], { lum: 0.25, ox: 540, oy: 760 }),
  S([51, 52], 'belakang', { ...BEL, tulisan: 1 }, [], [1.3, 1.5], { lum: 0.25, ox: 470, oy: 700 }),
  S([52, 53], 'desa', {}, [wy([480, 40], 1150, { s: 1.3, dir: -1, walk: 0.6 }), wy([560, 140], 1160, { s: 1.2, dir: -1, walk: 0.6 }), wy([650, 260], 1155, { s: 1.15, dir: -1, walk: 0.6 })], [1.02, 1.08], { lum: 0.15 }),
  S([53, 54], 'luar', { night: true }, [], [1.04, 1.12], { lum: 0.25 }),
  S([54, 55], 'luar', { night: true, lit: true }, [], [1.3, 1.5], { lum: 0.3, ox: 610, oy: 1000 }),
  S([55, 56], 'luar', { night: true, lit: true }, [], [1.22, 1.06], { lum: 0.3, ox: 560, oy: 650 }),
  S([56, 57], 'kamar', KAD, [], [1.02, 1.2], { lum: 0.5, ox: 540, oy: 800 }),
  S([57, 58], 'tpalu', { grow: 0.6 }, [], [1.0, 1.12], { lum: 0.45 }),
  S([58, 59], 'belakang', BEL, [bn(640, { rim: 'b', palu: [58, 59] })], [1.02, 1.12], { lum: 0.5 }),
  S([59, 60], 'lorong', { end: 0.3 }, [{ k: 'hantu', x: 540, y: 880, s: 0.5, vis: [59, 59.8] }], [1.02, 1.12], { lum: 0.6 }),
  S([60, 61], 'luar', { night: true, lit: true, tambahR: [60, 60.7], hx: 290, s: 1.25 }, [], [1.28, 1.04], { lum: 0.35, ox: 700, oy: 900, dim: 60.55 }),
];

// ---- pemecah shot panjang: shot > 5 dtk dipecah per jeda berpikir dengan pembingkaian berbeda (potongan keras, adegan sama) ----
const TT = TM as { start: number; end: number }[], DUR_END = 242.49;
const tOf = (k: number) => { const i = Math.floor(k); return i >= TT.length ? DUR_END : TT[i].start + (TT[i].end - TT[i].start) * (k - i); };
const kOf = (t: number) => { for (let i = 0; i < TT.length; i++) if (t < TT[i].end) return i + Math.max(0, Math.min(1, (t - TT[i].start) / (TT[i].end - TT[i].start))); return TT.length; };
const CLOSE_SC = (sc: string) => sc.startsWith('t') || sc === 'wajah';
const expand = (L: KShot[]): KShot[] => L.flatMap((sh, idx) => {
  const t0 = tOf(sh.r[0]), t1 = sh.r[1] >= TT.length ? DUR_END : tOf(sh.r[1]), d = t1 - t0;
  if (d <= 5.2) return [sh];
  const n = d > 9 ? 3 : 2, out: KShot[] = [], z0 = sh.z ?? [1.02, 1.1];
  for (let j = 0; j < n; j++) {
    const a = j === 0 ? sh.r[0] : kOf(t0 + (d * j) / n), b = j === n - 1 ? sh.r[1] : kOf(t0 + (d * (j + 1)) / n);
    if (j === 0) { out.push({ ...sh, r: [a, b], z: [z0[0], (z0[0] + z0[1]) / 2], dim: undefined }); continue; }
    const first = (sh.c ?? []).find((c) => c.vis === undefined && c.k !== 'hantu' && (typeof c.x === 'number' || Array.isArray(c.x)));
    let v: Partial<KShot>;
    if (CLOSE_SC(sh.sc)) v = { z: [z0[1], z0[0]] };
    else if (first) { const fx = Array.isArray(first.x) ? (first.x[0] + first.x[1]) / 2 : (first.x as number); v = { z: [1.28 + 0.06 * (j - 1), 1.42 + 0.06 * (j - 1)], ox: fx, oy: Math.max(700, first.y - 430) }; }
    else v = { z: [1.18, 1.32], ox: j % 2 ? 330 : 760, oy: 900 };
    out.push({ ...sh, ...v, r: [a, b], dim: j === n - 1 ? sh.dim : undefined, pan: undefined });
  }
  return out;
});
export const KS: KShot[] = expand(KS_BASE);
