// Kamar Kosong: r = [mulai, akhir) indeks kalimat (boleh pecahan). Sesuai docs/KAMAR_KOSONG.shotlist.md
import type { PShot, Cast } from '../pa/shots';
export type { PShot, Cast };
const GR = 1190;
const P = (x: Cast['x'], y: number, s: number, o: Partial<Cast> = {}): Cast => ({ x, y, s, dir: 1, ...o });
const arga = (x: Cast['x'], y = GR, s = 0.55, o: Partial<Cast> = {}) => P(x, y, s, { utama: true, ...o });
const kos = (x: Cast['x'], y = GR, s = 0.6, o: Partial<Cast> = {}) => P(x, y, s, { w: true, umur: 60, tall: 0.92, ...o });
const S = (r: [number, number], sc: string, o: Record<string, any> = {}, c: Cast[] = [], z: [number, number] = [1.02, 1.1], extra: Partial<PShot> = {}): PShot => ({ r, sc, o, c, z, ...extra });
export const PS: PShot[] = [
  // 1 kampung tua (kalimat 0)
  S([0, 0.5], 'kgang', {}, [], [1.0, 1.06], { pan: [0, 40] }),
  S([0.5, 1], 'kgang', { kedip: true }, [], [1.1, 1.3], { ox: 540, oy: 940 }),
  // 2 kamar nomor tujuh (kalimat 1)
  S([1, 2], 'klorong', {}, [], [1.02, 1.3], { ox: 540, oy: 800 }),
  // 3 Arga datang (2-3)
  S([2, 3], 'kgang', {}, [arga([120, 470], 1130, 0.5, { walk: 0.9, hold: 'tas' })], [1.04, 1.18], { ox: 400, oy: 1000 }),
  S([3, 4], 'kteras', {}, [arga([160, 330], GR, 0.7, { walk: 0.5 }), kos(700, GR, 0.7, { dir: -1 })], [1.02, 1.1]),
  // 4 peringatan pemilik kos (4-6)
  S([4, 5], 'kteras', {}, [kos(560, 1250, 0.95, { dir: -1, arm: [80, 10] })], [1.1, 1.3], { ox: 560, oy: 700 }),
  S([5, 6], 'kteras', {}, [kos(780, GR, 0.8, { dir: -1, arm: [100, 20] }), arga(250, 1230, 0.95, { dir: 1, lean: 8 })], [1.0, 1.1]),
  S([6, 7], 'kteras', {}, [arga(540, 1260, 1.25, { dir: 1, look: 0.4 })], [1.12, 1.35], { ox: 540, oy: 620 }),
  // 5 Arga mengabaikan (7-8)
  S([7, 8], 'kkamar', { jam: 9 }, [arga(Math.max(660, 620), 1056, 0.62, { sit: true, lean: 9, dir: -1 })], [1.04, 1.14]),
  S([8, 9], 'kkamar', { jam: 10 }, [arga(Math.max(660, 620), 1056, 0.62, { sit: true, lean: 9, dir: -1 })], [1.3, 1.55], { ox: 620, oy: 800 }),
  // 6 ketukan tiga kali (9-10)
  S([9, 10], 'kkamar', { jam: 12, redup: 0.8 }, [arga(Math.max(660, 560), 1056, 0.62, { sit: true, lean: 9, dir: -1, fear: 0.4 })], [1.0, 1.12], { lum: 0.15 }),
  S([10, 11], 'kpintu', { getar: true }, [], [1.2, 1.9], { ox: 770, oy: 700 }),
  // 7 suara ibu (11-14)
  S([11, 12], 'kkamar', { jam: 12, redup: 0.75 }, [arga(Math.max(660, 560), 1140, 1.0, { sit: true, lean: 9, dir: -1, fear: 0.5 })], [1.15, 1.4], { ox: 560, oy: 640, lum: 0.2 }),
  S([12, 14], 'kkamar', { jam: 12, redup: 0.7 }, [arga(760, GR, 0.7, { dir: -1, look: 0.6, fear: 0.6 })], [1.02, 1.12], { lum: 0.25 }),
  S([14, 15], 'kpintu', { celah: true }, [], [1.0, 1.25], { ox: 540, oy: 1100 }),
  // 8 mendekati pintu (15-18)
  S([15, 16], 'kkamar', { jam: 12, redup: 0.7 }, [arga([700, 300], GR, 0.7, { dir: -1, walk: 0.5, fear: 0.6 })], [1.02, 1.1], { lum: 0.25 }),
  S([16, 18], 'kpintu', { celah: true, tangan: [380, 780] }, [], [1.3, 1.8], { ox: 770, oy: 740 }),
  S([18, 19], 'kponsel', { layar: 'telp', getar: true }, [], [1.02, 1.12]),
  // 9 telepon dari ibu (19-21)
  S([19, 20], 'kponsel', { layar: 'telp' }, [], [1.1, 1.3], { ox: 540, oy: 690 }),
  S([20, 22], 'kkamar', { jam: 12, redup: 0.6 }, [arga(Math.max(660, 600), 1096, 0.8, { sit: true, lean: 9, dir: -1, arm: [40, 120], fear: 0.5 })], [1.04, 1.2], { ox: 600, oy: 850, lum: 0.3 }),
  // 10 dua suara yang sama (22-28)
  S([22, 24], 'kponsel', { layar: 'telp', getar: false }, [], [1.15, 1.35], { ox: 540, oy: 690 }),
  S([24, 26], 'kkamar', { jam: 12, redup: 0.6 }, [arga(Math.max(660, 620), 1096, 0.8, { sit: true, lean: 9, dir: -1, arm: [40, 120], turn: 0.7, fear: 0.7 })], [1.1, 1.3], { ox: 620, oy: 850, lum: 0.3 }),
  S([26, 28], 'kpintu', { celah: true }, [], [1.1, 1.4], { ox: 540, oy: 1100 }),
  S([28, 29], 'kkamar', { jam: 12, redup: 0.55 }, [arga(640, GR, 0.8, { dir: -1, fear: 0.8 })], [1.02, 1.12], { lum: 0.3 }),
  // 11 gagang bergerak (29-31)
  S([29, 30], 'kpintu', { gagang: 0.5, celah: true }, [], [1.2, 1.7], { ox: 770, oy: 700 }),
  S([30, 31], 'kpintu', { gagang: 1, celah: true, getar: true, kedip: true }, [], [1.5, 2.0], { ox: 770, oy: 700 }),
  S([31, 32], 'kkamar', { jam: 12, kedip: true, redup: 0.6 }, [arga(Math.max(660, 640), 1118, 0.9, { sit: true, lean: 9, dir: -1, fear: 1 })], [1.04, 1.2], { lum: 0.3 }),
  // 12 tawa perempuan (32)
  S([32, 33], 'kpintu', { siluet: 1, gagang: 0.3 }, [], [1.15, 1.45], { ox: 540, oy: 760, dim: 32.8 }),
  // 13 pagi harinya (33-35)
  S([33, 34], 'klorong', { pagi: true }, [kos(220, GR, 0.8, { dir: 1 })], [1.0, 1.3], { ox: 540, oy: 800 }),
  S([34, 35], 'kkamar', { pagi: true, jam: 7, ponselKasur: true }, [], [1.02, 1.2], { ox: 880, oy: 1060 }),
  S([35, 36], 'kkamar', { pagi: true, jam: 7, ponselKasur: true }, [], [1.2, 1.6], { ox: 880, oy: 1060 }),
  // 14 pesan suara (36-37)
  S([36, 37], 'kponsel', { layar: 'pesan', prog: 0.4, gel: 0 }, [], [1.05, 1.25], { ox: 540, oy: 690 }),
  S([37, 38], 'kponsel', { layar: 'pesan', prog: 0.8, gel: 1 }, [], [1.25, 1.5], { ox: 540, oy: 690 }),
  // 15 plot twist (38-40)
  S([38, 40], 'klorong', { arga: 0.35 }, [], [1.35, 1.0], { ox: 540, oy: 800 }),
];
