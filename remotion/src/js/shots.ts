import type { Opt } from './scenes';
// r = [mulai, akhir) indeks kalimat (boleh pecahan). Cast: s = skala Tokoh langsung (tinggi ≈ 1000·s px).
export type Cast = { x: number | [number, number]; y: number; s: number; dir?: 1 | -1; vis?: [number, number]; tidur?: boolean; giant?: boolean; [k: string]: any };
export type JShot = { r: [number, number]; sc: string; o?: Opt; c?: Cast[]; lum?: number; z?: [number, number]; ox?: number; oy?: number; hard?: boolean; pan?: [number, number]; dim?: number };
const FL = 1190, GR = 1180;
const P = (x: Cast['x'], y: number, s: number, o: Partial<Cast> = {}): Cast => ({ x, y, s, dir: 1, ...o });
const dodi = (x: Cast['x'], y = FL, s = 0.62, o: Partial<Cast> = {}) => P(x, y, s, { utama: true, ...o });
const sumi = (x: Cast['x'], y = FL, s = 0.6, o: Partial<Cast> = {}) => P(x, y, s, { w: true, tall: 0.96, lean: 4, ...o });
const narto = (x: Cast['x'], y = FL, s = 0.62, o: Partial<Cast> = {}) => P(x, y, s, { hat: 'caping', ...o });
const rt = (x: Cast['x'], y = FL, s = 0.62, o: Partial<Cast> = {}) => P(x, y, s, { hat: 'peci', fat: 1.15, ...o });
const warga = (x: Cast['x'], y: number, s: number, o: Partial<Cast> = {}) => P(x, y, s, { hat: 'kopiah', ...o });
const S = (r: [number, number], sc: string, o: Opt = {}, c: Cast[] = [], z: [number, number] = [1.02, 1.1], extra: Partial<JShot> = {}): JShot => ({ r, sc, o, c, z, ...extra });
const KM = { bale: true, lampu: true }, KN = { bale: true, lampu: false };
export const JS: JShot[] = [
  // 1-5 pembuka
  S([0, 0.5], 'jrumah', {}, [warga([60, 200], GR, 0.2, { walk: 0.7 }), warga([1000, 880], GR, 0.18, { dir: -1, walk: 0.7 })], [1.02, 1.1]),
  S([0.5, 1], 'jrumah', {}, [], [1.3, 1.18], { ox: 600, oy: 760 }),
  S([1, 1.45], 'jrumah', {}, [narto(240, 790, 0.2, { aksi: 'palu', hold: 'palu', ap: 0 })], [1.05, 1.15], { ox: 230, oy: 800, pan: [30, 0] }),
  S([1.45, 2], 'jrumah', {}, [narto(240, 790, 0.22, { hold: 'palu', arm: [60, 0] })], [1.4, 1.5], { ox: 240, oy: 820 }),
  S([2, 3], 'jtoko', {}, [warga(260, 1150, 0.5, { dir: 1 }), P(820, 1150, 0.55, { w: true, dir: -1, lean: 3 })], [1.04, 1.12], { ox: 540, oy: 900 }),
  S([3, 3.5], 'jrumah', { nop: true }, [warga([980, 760], GR, 0.14, { dir: -1, walk: 0.7 }), warga([90, 200], GR, 0.13, { walk: 0.7 })], [1.0, 1.06], { ox: 600, oy: 1106 }),
  S([3.5, 4], 'jrumah', { nop: true }, [], [1.15, 1.5], { ox: 600, oy: 380 }),
  S([4, 4.5], 'jrumah', { rx: 0 }, [], [1.1, 1.3], { ox: 200, oy: 1050 }),
  S([4.5, 5], 'jrangka', { rows: 0, bata: 0.4 }, [narto(300, 1130, 0.4, { hold: 'palu', arm: [100, 0] })], [1.02, 1.15], { ox: 300, oy: 900 }),
  // 6-7 Dodi pulang
  S([5, 5.6], 'jjalan', { rumahKecil: true }, [dodi([140, 520], GR, 0.3, { walk: 0.8 })], [1.04, 1.1]),
  S([5.6, 6], 'jjalan', { rumahKecil: true }, [dodi(540, 1250, 0.55, { dir: 1, walk: 0.8 })], [1.1, 1.3], { ox: 540, oy: 1050, pan: [-40, 0] }),
  S([6, 7], 'jrumah', {}, [dodi(330, 1170, 0.4, { dir: 1, look: 0.2 })], [1.2, 1.35], { ox: 330, oy: 1050 }),
  // 8-10 ruang tengah
  S([7, 7.5], 'jpolos', {}, [dodi(300, FL, 0.62, { dir: 1, arm: [10, 6] }), sumi(800, FL, 0.6, { dir: -1 })], [1.04, 1.1]),
  S([7.5, 8], 'jpolos', {}, [dodi(400, FL, 0.8, { dir: 1, arm: [10, 6] })], [1.4, 1.55], { ox: 400, oy: 760 }),
  S([8, 8.55], 'jpolos', {}, [dodi(330, FL, 0.8, { arm: [86, 0] }), sumi(820, FL, 0.62, { dir: -1 })], [1.04, 1.12]),
  S([8.55, 9], 'jpolos', {}, [dodi(330, FL, 1.0, { arm: [95, 0] })], [1.3, 1.45], { ox: 360, oy: 800 }),
  S([9, 10], 'jpolos', {}, [sumi(760, FL, 0.8, { dir: -1, arm: [30, 40] }), dodi(260, FL, 0.62, { arm: [6, 8] })], [1.12, 1.3], { ox: 740, oy: 760 }),
  // 11-14 foto
  S([10, 10.5], 'jpolos', { pita: true }, [], [1.1, 1.3], { ox: 540, oy: 700 }),
  S([10.5, 11], 'jbingkai', {}, [], [1.0, 1.2], { ox: 540, oy: 600 }),
  S([11, 12], 'jbingkai', {}, [], [1.2, 1.5], { ox: 480, oy: 660 }),
  S([12, 12.4], 'jbingkai', {}, [], [1.8, 2.1], { ox: 480, oy: 690 }),
  S([12.4, 13], 'jbingkai', {}, [], [2.4, 2.7], { ox: 485, oy: 660 }),
  S([13, 13.5], 'jpolos', {}, [dodi(300, FL, 0.62, { dir: 1, look: 0.4 }), sumi(780, FL, 0.6, { dir: -1 })], [1.04, 1.12]),
  S([13.5, 14], 'jpolos', {}, [dodi(300, FL, 0.62, { look: 0.5 }), sumi(780, FL, 0.6, { dir: -1 })], [1.3, 1.45], { ox: 540, oy: 800 }),
  // 15 kosong
  S([14, 14.5], 'jjalan', { night: true }, [], [1.02, 1.08], { lum: 0.2 }),
  S([14.5, 15], 'jrumah', { night: true }, [], [1.08, 1.2], { lum: 0.3, ox: 600, oy: 900 }),
  // 16-17 malam
  S([15, 15.6], 'kamar', KN, [P(930, 1012, 0.62, { utama: true, tidur: true })], [1.02, 1.1], { lum: 0.5 }),
  S([15.6, 16], 'kamar', KN, [P(930, 1012, 0.62, { utama: true, tidur: true })], [1.3, 1.5], { lum: 0.5, ox: 930, oy: 1000 }),
  S([16, 16.5], 'kamar', KN, [dodi(900, 1012, 0.62, { sit: true, dir: -1, look: 0.7 })], [1.1, 1.3], { lum: 0.5, ox: 880, oy: 800 }),
  S([16.5, 17], 'kamar', { ...KN, doorLit: true }, [dodi(900, 1012, 0.62, { sit: true, dir: -1, look: 0.9 })], [1.0, 1.1], { lum: 0.5 }),
  S([17, 17.5], 'kamar', { ...KN, doorLit: true }, [], [1.5, 1.7], { lum: 0.4, ox: 250, oy: 700, hard: true }),
  S([17.5, 18], 'kamar', KN, [dodi(900, 1012, 0.9, { sit: true, dir: -1, look: 0.9 })], [1.4, 1.6], { lum: 0.45, ox: 800, oy: 800 }),
  // 19-20 pelita
  S([18, 18.5], 'kamar', KN, [dodi(760, 1012, 0.62, { sit: true, dir: -1, arm: [30, 20] })], [1.04, 1.16], { lum: 0.5 }),
  S([18.5, 19], 'kamar', KM, [dodi(760, 1012, 0.7, { sit: true, dir: -1, arm: [50, 20], lampu: true })], [1.1, 1.3], { lum: 0.25, ox: 760, oy: 780 }),
  S([19, 19.5], 'kamar', { ...KN, doorLit: true }, [dodi([700, 340], FL, 0.62, { dir: -1, walk: 0.5, lampu: true, arm: [40, 20] })], [1.04, 1.12], { lum: 0.3 }),
  S([19.5, 20], 'kamar', { ...KN, doorLit: true }, [dodi(300, FL, 0.9, { dir: -1, lampu: true, arm: [40, 20] })], [1.0, 1.08], { lum: 0.3, hard: true }),
  // 21-23
  S([20, 21], 'jgelap', { garis: true }, [], [1, 1], { hard: true }),
  S([21, 22], 'jgelap', { garis: true }, [P(540, 2400, 2.6, { giant: true, hold: 'palu', arm: [150, 0], dir: -1 })], [1.0, 1.05], { hard: true }),
  S([22, 22.5], 'kamar', { ...KN, doorLit: true }, [dodi(700, FL, 0.62, { dir: -1, fear: 0.8, look: 0.5 }), sumi(180, FL, 0.62, { dir: 1, arm: [70, 10] })], [1.04, 1.12], { lum: 0.45 }),
  S([22.5, 23], 'kamar', KN, [sumi(300, FL, 1.0, { dir: 1, arm: [80, 10] })], [1.3, 1.5], { lum: 0.45, ox: 300, oy: 760 }),
  // 24-27
  S([23, 24], 'jrangka', { rows: 0, bata: 0.5 }, [], [1.0, 1.08], { ox: 540, oy: 700 }),
  S([24, 24.6], 'jrangka', { rows: 2, bata: 0.5 }, [], [1.1, 1.3], { ox: 300, oy: 900, pan: [-60, 0] }),
  S([24.6, 25], 'jbata', {}, [], [1.0, 1.1], { oy: 700 }),
  S([25, 25.7], 'jrumah', {}, [], [1.05, 1.2], { ox: 700, oy: 900 }),
  S([25.7, 26], 'jrangka', { rows: 2, bata: 0.5 }, [], [1.0, 1.1]),
  S([26, 27], 'jrangka', { rows: 1, bata: 0.4 }, [], [1.1, 1.25], { ox: 540, oy: 400 }),
  // 28 perjanjian, 29-31 kerja
  S([27, 28], 'jtoko', {}, [], [1.0, 1.15], { ox: 540, oy: 700 }),
  S([28, 28.5], 'jrangka', { rows: 2, bata: 0.6 }, [narto(300, 1130, 0.4, { hold: 'palu', arm: [110, 0] }), P(520, 1130, 0.4, { hat: 'kopiah', walk: 0.6, arm: [40, 5] })], [1.04, 1.14], { ox: 400, oy: 950 }),
  S([28.5, 29], 'jbata', {}, [P([200, 700], 1150, 0.5, { hat: 'caping', walk: 0.6, arm: [50, 5] })], [1.04, 1.12]),
  S([29, 30], 'jbata', {}, [P(540, 1150, 0.7, { hat: 'caping', lean: 25, arm: [30, 40], dir: 1 })], [1.3, 1.5], { ox: 540, oy: 900 }),
  S([30, 30.6], 'jrumah', {}, [narto(240, 790, 0.25, { hold: 'palu', arm: [120, 0] })], [1.1, 1.0], { ox: 230, oy: 700 }),
  S([30.6, 31], 'jrumah', {}, [narto(240, 790, 0.25, { hold: 'palu', arm: [150, 0] })], [1.4, 1.6], { ox: 240, oy: 700 }),
  S([31, 32], 'jrumah', { rx: 0 }, [P(600, 2000, 2.4, { giant: true, dir: -1 })], [1.0, 1.05], { oy: 700 }),
  // 33 toko, 34-36 Pak RT
  S([32, 33], 'jtoko', {}, [dodi(300, 1150, 0.6, { arm: [60, 10] }), sumi(780, 1150, 0.55, { dir: -1 })], [1.04, 1.12]),
  S([33, 33.5], 'jwarung', {}, [dodi(340, GR, 0.4, { sit: true, dir: 1 }), rt(480, GR, 0.4, { sit: true, dir: -1 })], [1.04, 1.12]),
  S([33.5, 34], 'jwarung', {}, [dodi(340, GR, 0.5, { sit: true })], [1.4, 1.55], { ox: 400, oy: 1000 }),
  S([34, 35], 'jwarung', {}, [dodi(340, GR, 0.4, { sit: true }), rt(480, GR, 0.4, { sit: true, dir: -1 })], [1.3, 1.5], { ox: 480, oy: 1000 }),
  S([35, 36], 'jwarung', {}, [rt(560, GR, 0.55, { dir: 1, look: 0.8 })], [1.2, 1.4], { ox: 560, oy: 950 }),
  // 37-40 minta Pak Narto
  S([36, 36.5], 'jjalan', {}, [sumi([300, 800], GR, 0.2, { dir: 1, walk: 0.7 })], [1.04, 1.1]),
  S([36.5, 37], 'jrumah', {}, [dodi(520, 1190, 0.3, { arm: [100, 0] }), narto(240, 790, 0.22, { hold: 'palu' })], [1.1, 1.2], { ox: 400, oy: 900 }),
  S([37, 38], 'jrumah', {}, [dodi(520, 1190, 0.45, { arm: [95, 0] }), narto(300, 1190, 0.45, { hold: 'palu' })], [1.2, 1.5], { ox: 420, oy: 1000 }),
  S([38, 38.5], 'jrumah', {}, [dodi(520, 1190, 0.6, { arm: [95, 0] }), narto(250, 1190, 0.6, { dir: 1, look: 0.4 })], [1.3, 1.5], { ox: 400, oy: 950 }),
  S([38.5, 39], 'jpolos', { cool: false }, [narto(540, FL, 1.0, { dir: 1, look: 0.6 })], [1.3, 1.5], { ox: 540, oy: 800 }),
  S([39, 40], 'jpolos', {}, [dodi(540, FL, 1.0, { dir: -1, arm: [10, 10] })], [1.2, 1.4], { ox: 540, oy: 800 }),
  // 41-43 jadi
  S([40, 40.5], 'jrangka', { rows: 5, bata: 1, jadi: true }, [], [1.02, 1.12]),
  S([40.5, 41], 'jrumah', { nop: true }, [], [1.05, 1.15], { ox: 600, oy: 900 }),
  S([41, 42], 'jrangka', { rows: 5, bata: 1, jadi: true }, [narto(700, 1130, 0.45, { hold: 'palu', arm: [10, 30] })], [1.2, 1.4], { ox: 700, oy: 900 }),
  S([42, 43], 'jrumah', { nop: true }, [sumi([900, 560], 1190, 0.3, { dir: -1, walk: 0.7 })], [1.04, 1.1]),
  S([43, 44], 'jpolos', {}, [sumi(540, FL, 0.8, { dir: 1, look: 0, arm: [8, 8] })], [1.1, 1.25], { ox: 540, oy: 800 }),
  // 44 duduk lama, 45 bicara
  S([44, 45], 'jwarung', {}, [sumi(380, GR, 0.45, { sit: true, dir: 1 })], [1.04, 1.1]),
  S([45, 46], 'jpolos', {}, [sumi(700, FL, 0.9, { dir: -1, arm: [30, 30] }), dodi(260, FL, 0.62, { look: 0.3 })], [1.2, 1.4], { ox: 700, oy: 800 }),
  S([46, 47], 'kamar', KN, [sumi(300, FL, 0.7, { dir: 1 })], [1.02, 1.08], { lum: 0.5 }),
  S([47, 48], 'jrumah', { night: true }, [], [1.0, 1.06], { lum: 0.4 }),
  // 48-50
  S([48, 48.5], 'kamar', { ...KN, doorLit: true }, [dodi(700, FL, 0.62, { dir: -1, lean: 3 })], [1.04, 1.12], { lum: 0.5 }),
  S([48.5, 49], 'kamar', { ...KN, doorLit: true }, [dodi(700, FL, 0.62, { dir: -1, lean: 3 })], [1.4, 1.6], { lum: 0.5, ox: 700, oy: 750 }),
  S([49, 49.5], 'kamar', { ...KN, doorLit: true }, [dodi([520, 820], FL, 0.62, { dir: 1, walk: 0.4, look: 0.5, lean: -3 })], [1.04, 1.12], { lum: 0.5 }),
  S([49.5, 50], 'kamar', { ...KN, doorLit: true }, [dodi(820, FL, 0.9, { look: 0.5 })], [1.3, 1.45], { lum: 0.5, ox: 800, oy: 800 }),
  // 51-52 toko sepi, rumah dijual
  S([50, 50.5], 'jtoko', { kosong: false }, [], [1.02, 1.1]),
  S([50.5, 51], 'jtoko', { kosong: true }, [], [1.02, 1.1]),
  S([51, 51.5], 'jtoko', { kosong: true }, [], [1.2, 1.4], { ox: 540, oy: 900 }),
  S([51.5, 52], 'jrumah', { papan: true, nop: true }, [], [1.1, 1.3], { ox: 600, oy: 950 }),
  // 52 pindah
  S([52, 52.6], 'jjalan', { rumahKecil: true }, [dodi([120, 480], GR, 0.28, { walk: 0.8 }), sumi([60, 420], GR, 0.26, { w: true, walk: 0.8 })], [1.04, 1.1]),
  S([52.6, 53], 'jjalan', { rumahKecil: true }, [dodi([120, 480], GR, 0.28, { walk: 0.8 }), sumi([60, 420], GR, 0.26, { walk: 0.8 })], [1.3, 1.4], { ox: 800, oy: 1000 }),
  // 54 kamar belakang kosong
  S([53, 53.5], 'kamar', { ...KM, doorLit: true }, [dodi([300, 700], FL, 0.62, { walk: 0.6, dir: 1 })], [1.02, 1.1]),
  S([53.5, 54], 'jbata', {}, [dodi(700, FL, 0.62, { dir: -1, look: 0.3 })], [1.1, 1.2], { ox: 700, oy: 900 }),
  S([54, 54.6], 'jbata', {}, [dodi(500, FL, 0.62, { dir: 1, lean: 8, arm: [20, 25] })], [1.2, 1.55], { ox: 700, oy: 1050 }),
  S([54.6, 55], 'jbata', { }, [], [1.6, 1.8], { ox: 880, oy: 1100 }),
  S([55, 56], 'jpolos', {}, [dodi(540, FL, 0.9, { hold: 'palu', arm: [100, 20], dir: 1 })], [1.4, 1.6], { ox: 540, oy: 900 }),
  // 56-58 ibu dan palu
  S([56, 56.5], 'jpolos', {}, [dodi(300, FL, 0.62, { hold: 'palu', arm: [60, 20] }), sumi(820, FL, 0.6, { dir: -1 })], [1.04, 1.12]),
  S([56.5, 57], 'jpolos', {}, [sumi(540, FL, 0.9, { dir: 1, look: 0.2 })], [1.3, 1.5], { ox: 540, oy: 800 }),
  S([57, 57.7], 'jpolos', {}, [sumi(540, FL, 1.0, { dir: 1, hold: 'palu', arm: [70, 20] })], [1.1, 1.3], { ox: 540, oy: 800 }),
  S([57.7, 58], 'jpolos', {}, [sumi(540, FL, 1.4, { dir: 1, hold: 'palu', arm: [150, 20] })], [1.4, 1.7], { ox: 540, oy: 700 }),
  S([58, 59], 'jpolos', { cool: true }, [sumi(540, FL, 0.8, { dir: 1, hold: 'palu', arm: [150, 20] })], [1.02, 1.1], { lum: 0.4 }),
];
