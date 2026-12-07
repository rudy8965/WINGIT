// Panggil Aki: r = [mulai, akhir) indeks kalimat 0-basis (boleh pecahan). Cast: s = skala Tokoh.
export type Opt = Record<string, any>;
export type Cast = { x: number | [number, number]; y: number; s: number; dir?: 1 | -1; vis?: [number, number]; tidur?: boolean; maung?: boolean; op?: number; [k: string]: any };
export type PShot = { r: [number, number]; sc: string; o?: Opt; c?: Cast[]; lum?: number; z?: [number, number]; ox?: number; oy?: number; hard?: boolean; pan?: [number, number]; dim?: number };
const GR = 1180, FL = 1190;
const P = (x: Cast['x'], y: number, s: number, o: Partial<Cast> = {}): Cast => ({ x, y, s, dir: 1, ...o });
const yoga = (x: Cast['x'], y = GR, s = 0.45, o: Partial<Cast> = {}) => P(x, y, s, { utama: true, ...o });
const mang = (x: Cast['x'], y = GR, s = 0.45, o: Partial<Cast> = {}) => P(x, y, s, { hat: 'kopiah', sarung: true, ...o });
const abah = (x: Cast['x'], y = FL, s = 0.62, o: Partial<Cast> = {}) => P(x, y, s, { hat: 'sorban', hold: 'tongkat', lean: 6, tall: 0.95, sarung: true, ...o });
const ona = (x: Cast['x'], y = GR, s = 0.45, o: Partial<Cast> = {}) => P(x, y, s, { w: true, hijab: true, tall: 0.95, ...o });
const kakek = (x: Cast['x'], y = GR, s = 0.4, o: Partial<Cast> = {}) => P(x, y, s, { hat: 'kopiah', hold: 'tongkat', sarung: true, op: 0.55, ...o });
const maung = (x: Cast['x'], y: number, s: number, o: Partial<Cast> = {}): Cast => ({ x, y, s, dir: 1, maung: true, walk: 1, ...o });
const KECIL = new Set(['jpolos', 'jjalan']);
const S = (r: [number, number], sc: string, o: Opt = {}, c: Cast[] = [], z: [number, number] = [1.02, 1.1], extra: Partial<PShot> = {}): PShot => {
  // editor: tokoh jangan memenuhi layar — kecilkan tokoh besar di latar polos/jalan dan lembutkan zoom
  if (KECIL.has(sc) && c.some((q) => q.s >= 0.85)) { c = c.map((q) => (q.s >= 0.85 ? { ...q, s: q.s * 0.68 } : q)); z = [1 + (z[0] - 1) * 0.5, 1 + (z[1] - 1) * 0.5]; }
  return { r, sc, o, c, z, ...extra }; };
const KN = { dipan: true, lampu: false };
const N = { night: true };
const PS0: PShot[] = [
  // ===== Bagian 1 =====
  S([0, 1], 'pkampung', {}, [], [1.02, 1.1]),
  S([1, 2], 'phutan', { night: false }, [], [1.02, 1.12]),
  S([2, 3], 'pkampung', {}, [yoga([90, 520], GR, 0.3, { walk: 0.8 })], [1.04, 1.1]),
  S([3, 4], 'prumah', { s: 1.1 }, [yoga([120, 330], GR, 0.38, { walk: 0.7 })], [1.0, 1.08]),
  S([4, 4.5], 'jjalan', {}, [mang(700, GR, 0.55, { dir: -1, arm: [100, 0] }), yoga(340, GR, 0.55)], [1.04, 1.12]),
  S([4.5, 5], 'jjalan', {}, [mang(620, GR, 0.8, { dir: -1, arm: [100, 0] })], [1.3, 1.45], { ox: 620, oy: 900 }),
  S([5, 6], 'jjalan', {}, [yoga(500, GR, 0.7, { arm: [30, 30] })], [1.1, 1.25], { ox: 500, oy: 900 }),
  S([6, 7], 'jjalan', {}, [mang(540, GR, 0.7, { look: 0.2 })], [1.05, 1.15], { ox: 540, oy: 900 }),
  S([7, 8], 'phutan', { night: false }, [], [1.05, 1.3], { lum: 0.15 }),
  S([8, 8.5], 'kamar', KN, [yoga(640, 1006, 0.62, { tidur: true })], [1.02, 1.1], { lum: 0.5 }),
  S([8.5, 9], 'kamar', KN, [yoga(640, 1006, 0.62, { tidur: true })], [1.5, 1.7], { lum: 0.5, ox: 700, oy: 1100 }),
  S([9, 9.4], 'prumah', N, [maung([100, 900], 1190, 0.55)], [1.0, 1.06]),
  S([9.4, 9.8], 'prumah', { ...N, s: 1.5 }, [maung([960, 180], 1230, 0.7, { dir: -1 })], [1.1, 1.2], { ox: 540, oy: 900 }),
  S([9.8, 10], 'pkampung', { ...N, rx: 700, rs: 0.7 }, [maung([50, 450], 1180, 0.4)], [1.0, 1.1]),
  S([10, 10.5], 'pjendela', {}, [], [1.3, 1.45], { ox: 540, oy: 680, lum: 0.2 }),
  S([10.5, 11], 'phalaman', { night: true, jejak: 0 }, [], [1.02, 1.1]),
  S([11, 11.5], 'phalaman', { night: true, jejak: 4 }, [], [1.05, 1.2]),
  S([11.5, 12.2], 'phalaman', { night: true, jejak: 7 }, [], [1.2, 1.4], { ox: 540, oy: 1050 }),
  S([12.2, 13], 'phalaman', { night: true, jejak: 9, arah: 40 }, [], [1.0, 1.2]),
  S([13, 14], 'jjalan', {}, [yoga(500, GR, 0.7, { arm: [40, 6] })], [1.05, 1.2], { ox: 500, oy: 900 }),
  S([14, 15.5], 'phalaman', { jejak: 5 }, [mang(620, 1180, 0.75, { lean: 55, arm: [60, 40] })], [1.1, 1.25], { ox: 620, oy: 900 }),
  S([15.5, 16], 'phalaman', { jejak: 5 }, [], [1.5, 1.7], { ox: 540, oy: 1050 }),
  S([16, 17], 'jjalan', {}, [mang(540, GR, 0.75, { look: 0.4 })], [1.15, 1.3], { ox: 540, oy: 900, lum: 0.2 }),
  S([17, 19], 'jjalan', {}, [mang(540, GR, 0.8, { look: 0.6 })], [1.3, 1.5], { ox: 540, oy: 900, lum: 0.3 }),
  // ===== Bagian 2 =====
  S([19, 19.6], 'prumah', N, [maung([150, 420], 1190, 0.6)], [1.0, 1.08]),
  S([19.6, 20], 'ppintu', N, [], [1.02, 1.12], { lum: 0.1 }),
  S([20, 21], 'pkampung', { ...N, rx: 720, rs: 0.7 }, [maung([100, 600], 1180, 0.45)], [1.0, 1.08]),
  S([21, 22], 'phutan', { night: true, putih: true }, [maung([200, 700], 1160, 0.7, { putih: true, walk: 0.4 })], [1.02, 1.14]),
  S([22, 24], 'phutan', { night: true, sesaji: true }, [], [1.02, 1.14], { pan: [-50, 0] }),
  S([24, 25], 'jjalan', { night: true }, [mang(540, GR, 0.9, { arm: [150, 120], look: 0.2, lampu: true })], [1.3, 1.5], { ox: 540, oy: 800, lum: 0.3 }),
  S([25, 25.5], 'prumah', N, [maung([150, 930], 1190, 0.55)], [1.0, 1.06]),
  S([25.5, 26], 'prumah', N, [maung([930, 150], 1190, 0.55, { dir: -1 })], [1.1, 1.2], { ox: 540, oy: 950 }),
  S([26, 26.5], 'jwarung', {}, [yoga(330, GR, 0.42, { sit: true }), ona(570, GR, 0.45, { dir: -1 })], [1.04, 1.12]),
  S([26.5, 27], 'jwarung', {}, [yoga(330, GR, 0.55, { sit: true, arm: [50, 20] })], [1.4, 1.55], { ox: 400, oy: 1000 }),
  S([27, 27.4], 'phalaman', { jejak: 5 }, [], [1.2, 1.35], { ox: 540, oy: 1000 }),
  S([27.4, 28], 'jwarung', {}, [yoga(330, GR, 0.5, { sit: true, arm: [60, 20] }), ona(570, GR, 0.45, { dir: -1 })], [1.3, 1.45], { ox: 450, oy: 1000 }),
  S([28, 29], 'jwarung', {}, [ona(580, GR, 0.7, { dir: -1, arm: [100, 20] })], [1.2, 1.4], { ox: 580, oy: 950 }),
  // ===== Bagian 3 =====
  S([29, 29.5], 'kamar', KN, [yoga(900, 1192, 0.62, { sit: true, dir: -1, arm: [80, 88] })], [1.04, 1.14], { lum: 0.5 }),
  S([29.5, 30], 'kamar', KN, [yoga(900, 1192, 0.75, { sit: true, dir: -1, arm: [80, 88] })], [1.2, 1.4], { lum: 0.5, ox: 880, oy: 850 }),
  S([30, 30.5], 'prumah', N, [maung([150, 930], 1190, 0.55), maung([930, 150], 1190, 0.55, { dir: -1, vis: [30.3, 31] })], [1.0, 1.06]),
  S([30.5, 31], 'kamar', KN, [], [1.4, 1.6], { lum: 0.5, ox: 300, oy: 700 }),
  S([31, 33], 'pjendela', { jari: true }, [], [1.02, 1.14], { lum: 0.2 }),
  S([33, 34], 'pjendela', { muka: true, lampu: true, gemetar: true }, [], [1.02, 1.12]),
  S([34, 36], 'jjalan', { night: true }, [mang(540, GR, 0.62, { arm: [78, 56], lampu: true, fear: 0.6 })], [1.35, 1.6], { ox: 840, oy: 760, lum: 0.25 }),
  S([36, 37], 'jjalan', { night: true }, [mang(540, GR, 0.75, { lampu: true, look: 0.3 })], [1.1, 1.25], { ox: 540, oy: 900, lum: 0.3 }),
  S([37, 38], 'kamar', { ...KN, doorLit: true }, [yoga([700, 300], FL, 0.62, { dir: -1, walk: 0.6 })], [1.02, 1.1], { lum: 0.4 }),
  S([38, 38.5], 'ppintu', { ...N, sudut: -4, gembok: true }, [], [1.2, 1.4], { ox: 740, oy: 690, lum: 0.1 }),
  S([38.5, 39], 'jjalan', { night: true }, [yoga([100, 900], GR, 0.5, { walk: 1 }), mang([20, 820], GR, 0.5, { walk: 1, lampu: true })], [1.04, 1.1], { lum: 0.2 }),
  S([39, 40], 'jpolos', { cool: true }, [mang(300, FL, 0.62, { sit: true }), yoga(760, FL, 0.62, { sit: true, dir: -1 })], [1.04, 1.14], { lum: 0.2 }),
  S([40, 41], 'pkampung', { ...N, rx: 740, rs: 0.8 }, [maung(700, 1170, 0.3, { walk: 0 })], [1.0, 1.25], { ox: 740, oy: 900 }),
  S([41, 41.5], 'ppintu', { ...N, sudut: 3, dalam: true, cakar: 0.3 }, [], [1.02, 1.1], { lum: 0.1 }),
  S([41.5, 42], 'ppintu', { ...N, sudut: 5, dalam: true, cakar: 0.9 }, [], [1.1, 1.3], { lum: 0.1, ox: 500, oy: 900 }),
  S([42, 43], 'jpolos', { cool: true }, [mang(540, FL, 0.9, { look: 0.4 })], [1.3, 1.5], { ox: 540, oy: 800, lum: 0.3 }),
  S([43, 44], 'prumah', { fajar: true, s: 1.15 }, [], [1.0, 1.12], { ox: 540, oy: 800 }),
  // ===== Bagian 4 =====
  S([44, 45], 'pkampung', {}, [yoga([80, 400], GR, 0.3, { walk: 0.8 }), mang([20, 340], GR, 0.3, { walk: 0.8 }), P([-40, 280], GR, 0.3, { hat: 'caping', walk: 0.8 })], [1.04, 1.1]),
  S([45, 45.5], 'prumah', { rebah: 1 }, [], [1.0, 1.1]),
  S([45.5, 46], 'prumah', { rebah: 1 }, [], [1.6, 1.8], { ox: 540, oy: 1100 }),
  S([46, 47], 'phalaman', { jejak: 4 }, [], [1.1, 1.3], { ox: 540, oy: 1000 }),
  S([47, 48], 'ppintu', { pagi: true }, [], [1.02, 1.12]),
  S([48, 48.5], 'ppintu', { pagi: true, gembok: true }, [], [1.3, 1.5], { ox: 720, oy: 700 }),
  S([48.5, 49], 'ppintu', { pagi: true, buka: 0.5 }, [], [1.02, 1.12]),
  S([49, 50], 'ppintu', { sudut: -3, pagi: true, dalam: true, cakar: 0.9 }, [], [1.02, 1.1]),
  S([50, 51], 'ppintu', { sudut: 4, pagi: true, dalam: true, cakar: 1 }, [], [1.2, 1.4], { ox: 400, oy: 900 }),
  S([51, 52], 'ppintu', { sudut: -5, pagi: true, dalam: true, cakar: 1 }, [], [1.3, 1.5], { ox: 400, oy: 760 }),
  S([52, 53], 'plorong', { buka: 0 }, [yoga(540, 1250, 0.35, { dir: -1, look: 0.6 })], [1.0, 1.1]),
  S([53, 55], 'plorong', { buka: 1 }, [], [1.0, 1.3], { ox: 540, oy: 770 }),
  S([55, 56], 'plorong', { buka: 1 }, [mang(300, 1300, 0.7, { dir: 1 })], [1.02, 1.1]),
  S([56, 57], 'plorong', { buka: 1 }, [mang(300, 1300, 0.9)], [1.2, 1.4], { ox: 300, oy: 1000 }),
  S([57, 58], 'plorong', { buka: 1 }, [yoga(540, 1350, 0.8, { dir: 1, fear: 0.8 })], [1.1, 1.3], { ox: 540, oy: 1000 }),
  S([58, 59], 'prumah', { buka: 0.5, s: 1.1 }, [yoga(540, 1190, 0.5, { fear: 0.8 })], [1.0, 1.1], { hard: true }),
  S([59, 60], 'prumah', { bangku: 'jatuh' }, [yoga(380, 1190, 0.5, { walk: 1, dir: -1 })], [1.5, 1.7], { ox: 760, oy: 1100 }),
  // ===== Bagian 5 =====
  S([60, 61], 'pabah', {}, [mang([80, 380], GR, 0.3, { walk: 0.8 }), yoga([20, 320], GR, 0.3, { walk: 0.8 })], [1.04, 1.1]),
  S([61, 62.4], 'jpolos', {}, [abah(760, FL, 0.62, { sit: true, dir: -1 }), yoga(300, FL, 0.62, { sit: true }), mang(180, FL, 0.62, { sit: true })], [1.04, 1.12]),
  S([62.4, 63], 'jpolos', {}, [abah(700, FL, 1.0, { sit: true, dir: -1 })], [1.3, 1.5], { ox: 700, oy: 800 }),
  S([63, 65], 'plorong', { buka: 1, papan: true }, [maung(540, 1010, 0.3, { walk: 0 })], [1.0, 1.25], { ox: 540, oy: 770 }),
  S([65, 67], 'jpolos', {}, [yoga(380, FL, 0.9, { sit: true, lean: 6 }), abah(800, FL, 0.6, { sit: true, dir: -1 })], [1.2, 1.35], { ox: 380, oy: 800 }),
  S([67, 68], 'prumah', { ...N, buka: 0.3 }, [], [1.0, 1.35], { ox: 540, oy: 900, lum: 0.1 }),
  S([68, 69], 'plorong', { buka: 1 }, [P(540, 1010, 0.45, { op: 0.55, hat: 'none' })], [1.0, 1.2], { ox: 540, oy: 780 }),
  S([69, 70], 'ppintu', { ...N, sudut: 3, dalam: true }, [], [1.1, 1.3], { ox: 540, oy: 700 }),
  S([70, 73], 'ppintu', { ...N, sudut: -4, dalam: true, cakar: 0.6, getar: true }, [], [1.02, 1.14], { lum: 0.15 }),
  S([73, 74], 'jpolos', {}, [yoga(540, FL, 0.95, { look: 0.3 })], [1.2, 1.35], { ox: 540, oy: 780 }),
  S([74, 75], 'jpolos', {}, [abah(540, FL, 0.9, { dir: 1, look: 0 })], [1.2, 1.35], { ox: 540, oy: 780 }),
  S([75, 76], 'kamar', KN, [yoga(700, 1192, 0.6, { sit: true, dir: -1 }), P(860, 1192, 0.6, { sit: true, dir: -1, op: 0.45 })], [1.04, 1.14], { lum: 0.5 }),
  S([76, 77.5], 'jjalan', { night: true }, [yoga([100, 900], GR, 0.4, { walk: 1 }), P([-40, 760], GR, 0.4, { walk: 1, op: 0.35 })], [1.04, 1.1], { lum: 0.2 }),
  S([77.5, 78], 'jjalan', { night: true }, [yoga(540, GR, 0.8, { walk: 0.6 })], [1.2, 1.35], { ox: 540, oy: 900, lum: 0.2 }),
  // ===== Bagian 6 =====
  S([78, 79], 'jpolos', { cool: true }, [mang(260, FL, 0.55, { sit: true }), yoga(540, FL, 0.55, { sit: true }), abah(820, FL, 0.55, { sit: true, dir: -1 })], [1.04, 1.12], { lum: 0.2 }),
  S([79, 80], 'pkampung', { ...N, rx: 740, rs: 0.8 }, [maung(700, 1170, 0.3, { walk: 0 })], [1.0, 1.2], { ox: 740, oy: 900 }),
  S([80, 82], 'jpolos', { cool: true }, [yoga(540, FL, 1.0, { look: 0.5 })], [1.4, 1.55], { ox: 540, oy: 760, lum: 0.3 }),
  S([82, 83], 'jpolos', { cool: true }, [mang(540, FL, 0.9, { arm: [140, 140], look: 0.5 })], [1.3, 1.45], { ox: 540, oy: 760, lum: 0.3 }),
  S([83, 84], 'prumah', { fajar: true }, [], [1.0, 1.1]),
  S([84, 85], 'prumah', { fajar: true, buka: 0.4 }, [kakek(540, 1115, 0.4, { dir: 1 })], [1.1, 1.3], { ox: 540, oy: 900 }),
  S([85, 86], 'jpolos', {}, [yoga(540, FL, 0.8, { look: 0 })], [1.0, 1.25], { ox: 540, oy: 600 }),
  S([86, 86.5], 'pfoto', {}, [], [1.0, 1.3], { ox: 540, oy: 700 }),
  S([86.5, 87], 'pmakam', {}, [], [1.02, 1.12]),
  S([87, 88.5], 'prumah', { fajar: true, buka: 0.3 }, [yoga(540, 1190, 0.5, { dir: 1 }), abah(700, 1190, 0.45, { dir: -1, arm: [70, 0] })], [1.05, 1.15]),
  S([88.5, 89], 'prumah', { fajar: true, buka: 0.3 }, [yoga(540, 1190, 0.5), abah(700, 1190, 0.45, { dir: -1, arm: [70, 0] })], [1.5, 1.7], { ox: 600, oy: 1000 }),
  S([89, 90.5], 'jpolos', {}, [abah(540, FL, 1.0, { look: 0.2 })], [1.2, 1.4], { ox: 540, oy: 760 }),
  S([90.5, 93], 'prumah', N, [kakek(400, 1128, 0.36, { sit: true, op: 0.9 })], [1.3, 1.0], { ox: 400, oy: 1000, lum: 0.1 }),
  S([93, 94], 'jpolos', {}, [yoga(540, FL, 1.0, { look: 0.2 })], [1.2, 1.35], { ox: 540, oy: 760 }),
  S([94, 95], 'prumah', { s: 1.2 }, [yoga(300, 1190, 0.2, { dir: 1 }), kakek(740, 1128, 0.36, { sit: true, op: 0.9 })], [1.0, 1.1], { lum: 0.05 }),
  S([95, 96], 'prumah', { s: 1.2 }, [yoga(300, 1190, 0.2), kakek(740, 1128, 0.36, { sit: true, op: 0.9 })], [1.3, 1.5], { ox: 560, oy: 1000 }),
  S([96, 97], 'jpolos', {}, [yoga(540, FL, 1.0, { look: 0.4, arm: [40, 30] })], [1.3, 1.5], { ox: 540, oy: 780 }),
  S([97, 99], 'jpolos', {}, [abah(540, FL, 1.1, { look: 0.1 })], [1.3, 1.55], { ox: 540, oy: 700 }),
  S([99, 100], 'prumah', { retak: 1, s: 1.25 }, [], [1.3, 1.0], { ox: 540, oy: 900 }),
  S([100, 102], 'jpolos', {}, [abah(700, FL, 0.9, { dir: -1, arm: [30, 40] }), yoga(280, FL, 0.62)], [1.2, 1.35], { ox: 640, oy: 800 }),
  S([102, 105], 'jpolos', {}, [yoga(540, FL, 0.9, { look: 0.2 })], [1.2, 1.4], { ox: 540, oy: 780 }),
  S([105, 106], 'jjalan', { night: true }, [yoga([100, 800], GR, 0.32, { walk: 0.8, lampu: true })], [1.04, 1.1], { lum: 0.2 }),
  S([106, 107], 'jjalan', { night: true }, [yoga(540, GR, 0.55, { walk: 0.6, lampu: true })], [1.15, 1.3], { ox: 540, oy: 900, lum: 0.2 }),
  S([107, 108], 'prumah', N, [maung([500, 160], 1190, 0.6, { dir: -1 }), yoga(850, 1190, 0.45, { dir: -1, lampu: true })], [1.0, 1.1]),
  S([108, 110], 'prumah', N, [yoga(540, 1190, 0.55, { lampu: true, dir: 1, arm: [20, 20] })], [1.1, 1.35], { ox: 540, oy: 950, lum: 0.1 }),
  S([110, 113], 'ppintu', { ...N, sudut: 5, getar: true }, [], [1.02, 1.14], { lum: 0.1 }),
  S([113, 114], 'ppintu', { ...N, sudut: -6, gembok: true }, [], [1.4, 1.6], { ox: 720, oy: 690, lum: 0.1 }),
  S([114, 115], 'ppintu', { ...N, sudut: 3, gembok: false }, [], [1.0, 1.1], { lum: 0.1 }),
  S([115, 117], 'ppintu', { ...N, sudut: -3, buka: 0.9 }, [], [1.0, 1.5], { ox: 540, oy: 720, lum: 0.1 }),
  S([117, 119], 'prumah', { ...N, buka: 0.8 }, [yoga(540, 1190, 0.45, { lampu: true })], [1.02, 1.12]),
  S([119, 121], 'prumah', { ...N, buka: 0.8 }, [yoga(540, 1190, 0.55, { lampu: true })], [1.3, 1.5], { ox: 540, oy: 950 }),
  S([121, 122], 'prumah', { ...N, buka: 0.8 }, [yoga(540, 1190, 0.55, { lampu: true, dir: -1 })], [1.1, 1.3], { ox: 540, oy: 950 }),
  S([122, 123], 'phalaman', { night: true, jejak: 0 }, [], [1.02, 1.2], { lum: 0.2 }),
  S([123, 124], 'prumah', N, [yoga(540, 1190, 0.55, { dir: -1, lampu: true })], [1.15, 1.3], { ox: 540, oy: 950 }),
  S([124, 124.5], 'prumah', N, [yoga(540, 1190, 0.5, { dir: -1 }), maung([120, 960], 1250, 0.95, { op: 0.9 })], [1.0, 1.08]),
  S([124.5, 125], 'plorong', { buka: 1, papan: true }, [], [1.0, 1.15], { ox: 540, oy: 900 }),
  S([125, 126], 'ppintu', { ...N, dalam: true, buka: 0.3 }, [], [1.1, 1.3], { lum: 0.2 }),
  S([126, 127], 'jgelap', {}, [], [1, 1], { hard: true }),
  S([127, 128], 'phalaman', { night: true, jejak: 0 }, [yoga([760, 160], 1150, 0.5, { tidur: true })], [1.0, 1.15], { lum: 0.15 }),
  S([128, 129], 'pkampung', { rx: 740, rs: 0.8 }, [mang([40, 300], GR, 0.3, { walk: 0.8 }), P([-60, 220], GR, 0.3, { hat: 'caping', walk: 0.8 }), ona([-130, 160], GR, 0.3, { walk: 0.8 })], [1.04, 1.1]),
  S([129, 130], 'ppintu', { pagi: true, dalam: true, cakar: 1 }, [], [1.02, 1.12]),
  S([130, 132], 'phalaman', { jejak: 3 }, [], [1.1, 1.3], { ox: 540, oy: 1000 }),
  S([132, 133], 'plorong', { buka: 1 }, [], [1.0, 1.1]),
  S([133, 134], 'prumah', {}, [mang(840, 1190, 0.5, { lean: 30, dir: -1 })], [1.04, 1.12]),
  S([134, 136], 'prumah', {}, [mang(840, 1190, 0.8, { dir: -1, arm: [30, 40] })], [1.3, 1.5], { ox: 720, oy: 1000 }),
  S([136, 137], 'prumah', { rebah: 1 }, [], [1.7, 1.9], { ox: 540, oy: 1100 }),
  S([137, 138], 'prumah', { ...N, rebah: 1 }, [], [1.0, 1.08], { lum: 0.05 }),
  S([138, 139], 'prumah', { ...N, rebah: 1 }, [yoga(800, 1128, 0.36, { sit: true, dir: -1 })], [1.1, 1.3], { ox: 800, oy: 1000, lum: 0.05 }),
  S([139, 140], 'prumah', { ...N, rebah: 1 }, [yoga(800, 1128, 0.36, { sit: true, dir: -1 })], [1.3, 1.5], { ox: 800, oy: 1000, lum: 0.1 }),
];

// editor: shot berurutan di adegan yang sama dibuat berbeda framing-nya (zoom & titik fokus bergantian)
const xs = (c: Cast[] = []) => c.map((q) => (Array.isArray(q.x) ? (q.x[0] + q.x[1]) / 2 : q.x));
export const PS: PShot[] = PS0.map((sh, i, a) => {
  let k = 0; while (i - k - 1 >= 0 && a[i - k - 1].sc === sh.sc && a[i - k - 1].r[1] === a[i - k].r[0]) k++;
  if (k === 0 || sh.ox !== undefined || (sh.z && sh.z[0] >= 1.15)) return sh;
  const v = xs(sh.c), cx = v.length ? v.reduce((p, q) => p + q, 0) / v.length : null;
  if (k % 2 === 1) return { ...sh, z: [1.22, 1.1] as [number, number], ox: cx === null ? 540 + 170 : Math.max(380, Math.min(780, 0.5 * 540 + 0.5 * cx)), oy: 780 };
  return { ...sh, z: [1.07, 1.2] as [number, number], ox: cx === null ? 540 - 150 : Math.max(380, Math.min(780, 0.4 * 540 + 0.6 * cx)), oy: 740 };
});
