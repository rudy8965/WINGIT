// Desa Magrib (16:9). r = [mulai, akhir) indeks kalimat 0-basis. Lihat docs/DESA_MAGRIB.shotlist.md
export type Opt = Record<string, any>;
export type Cast = { x: number | [number, number]; y: number; s: number; dir?: 1 | -1; vis?: [number, number]; truk?: boolean; op?: number; [k: string]: any };
export type PShot = { r: [number, number]; sc: string; o?: Opt; c?: Cast[]; lum?: number; z?: [number, number]; ox?: number; oy?: number; hard?: boolean; pan?: [number, number]; dim?: number };
const GY = 1010;
const P = (x: Cast['x'], y: number, s: number, o: Partial<Cast> = {}): Cast => ({ x, y, s, dir: 1, ...o });
const jat = (x: Cast['x'], y = GY, s = 0.62, o: Partial<Cast> = {}) => P(x, y, s, { utama: true, shirt: '#1a1c26', ...o });
const nenek = (x: Cast['x'], y = GY, s = 0.6, o: Partial<Cast> = {}) => P(x, y, s, { w: true, umur: 70, tall: 0.9, lean: 8, ...o });
const petugas = (x: Cast['x'], y = GY, s = 0.62, o: Partial<Cast> = {}) => P(x, y, s, { hat: 'peci', shirt: '#1c2a40', ...o });
const warga = (x: Cast['x'], y = GY, s = 0.6, o: Partial<Cast> = {}) => P(x, y, s, { hat: 'kopiah', sarung: true, ...o });
const truk = (x: Cast['x'], y: number, s: number, o: Partial<Cast> = {}): Cast => ({ x, y, s, dir: 1, truk: true, ...o });
const S = (r: [number, number], sc: string, o: Opt = {}, c: Cast[] = [], z: [number, number] = [1.02, 1.1], extra: Partial<PShot> = {}): PShot => ({ r, sc, o, c, z, ...extra });
export const PS: PShot[] = [
  // 1-2 desa sore lalu malam
  S([0, 1], 'ddesa', { m: 'sore' }, [], [1.0, 1.1], { pan: [-30, 10] }),
  S([1, 2], 'ddesa', { m: 'malam' }, [], [1.05, 1.18], { ox: 900, oy: 760 }),
  // 3-6 rumah menyala tapi tak ada manusia
  S([2, 3], 'ddesa', { m: 'kosong' }, [], [1.1, 1.3], { ox: 400, oy: 800, pan: [-60, 0] }),
  S([3, 5], 'ddesa', { m: 'kosong' }, [], [1.3, 1.7], { ox: 900, oy: 900 }),
  S([5, 6], 'ddesa', { m: 'kosong', berhenti: true }, [], [1.0, 1.12], { ox: 960, oy: 1000 }),
  // 7-9 Jatmiko melewati jalur pegunungan
  S([6, 7], 'djalan', { m: 'sore' }, [truk([-500, 2300], 940, 0.62, { lampu: false })], [1.0, 1.05], { pan: [0, 0] }),
  S([7, 8], 'djalan', { m: 'sore' }, [truk([-300, 1500], 940, 0.8, { lampu: false })], [1.1, 1.3], { ox: 1000, oy: 800 }),
  S([8, 9], 'djalan', { m: 'sore' }, [truk([900, 2400], 940, 0.62, { lampu: false })], [1.0, 1.08], { pan: [-40, 0] }),
  // 10 malam kabin jam 22.30
  S([9, 9.5], 'dkabin', { v: 'depan', jam: '22.30', kabut: 0.28 }, [], [1.5, 1.7], { ox: 660, oy: 800 }),
  S([9.5, 10], 'dkabin', { v: 'depan', jam: '22.30', kabut: 0.4 }, [], [1.0, 1.1]),
  // 11-12 mencari warung kopi; desa muncul
  S([10, 11], 'dkabin', { v: 'depan', jam: '22.31', kabut: 0.3 }, [], [1.04, 1.14], { ox: 700, oy: 700 }),
  S([11, 12], 'dkabin', { v: 'depan', desa: true, jam: '22.34', kabut: 0.16 }, [], [1.05, 1.25], { ox: 1000, oy: 400 }),
  // 13-16 desa ramai
  S([12, 13], 'ddesa', { m: 'ramai' }, [], [1.0, 1.1], { pan: [-30, 0] }),
  S([13, 14], 'ddesa', { m: 'ramai' }, [], [1.3, 1.6], { ox: 1160, oy: 880 }),
  S([14, 16], 'dkabin', { v: 'depan', desa: true, jam: '22.36', kabut: 0.1 }, [], [1.02, 1.12], { ox: 960, oy: 500 }),
  // 17 berhenti di warung
  S([16, 17], 'dwarung', { lampuJalan: true }, [truk(1500, 1030, 0.7, { dir: -1, lampu: true, mesin: false }), nenek(560, 1005, 0.62, { sit: true, dir: 1 })], [1.0, 1.12], { ox: 700, oy: 800 }),
  // 18-21 dialog warung
  S([17, 19], 'dwarung', {}, [jat([330, 400], GY, 0.72, { walk: 0.4 }), nenek(760, 1015, 0.66, { sit: true, dir: -1 })], [1.0, 1.1]),
  S([19, 21], 'dwarung', {}, [nenek(760, 1077, 0.9, { sit: true, dir: -1 }), jat(430, GY, 0.55)], [1.2, 1.45], { ox: 760, oy: 700 }),
  // 22-26 minum kopi, wajah pucat
  S([21, 22], 'dwarung', {}, [jat(520, 1025, 0.7, { sit: true, dir: 1 }), nenek(940, 1010, 0.62, { dir: -1 })], [1.04, 1.16], { ox: 520, oy: 800 }),
  S([22, 24], 'dwarung', {}, [jat(520, 1077, 0.9, { sit: true, dir: 1, look: 0.4 })], [1.2, 1.4], { ox: 520, oy: 740 }),
  S([24, 26], 'ddesa', { m: 'ramai', dekat: true }, [], [1.5, 1.9], { ox: 520, oy: 940 }),
  // 27-34 tanya jalan keluar
  S([26, 28], 'dwarung', {}, [jat(420, GY, 0.74), nenek(840, GY, 0.68, { dir: -1 })], [1.0, 1.12]),
  S([28, 30], 'dwarung', {}, [nenek(840, GY, 0.95, { dir: -1, arm: [40, 20] })], [1.0, 1.15], { ox: 840, oy: 560 }),
  S([30, 32], 'dwarung', {}, [jat(420, GY, 0.74, { fear: 0.3 }), nenek(840, GY, 0.68, { dir: -1 })], [1.04, 1.14], { ox: 600, oy: 700 }),
  S([32, 34], 'dwarung', {}, [nenek(840, GY, 0.7, { dir: -1, arm: [90, 20] }), jat(420, GY, 0.7)], [1.0, 1.1]),
  // 35-39 jangan lewat jalan beringin
  S([34, 36], 'dwarung', { beringin: true }, [nenek(840, GY, 0.7, { dir: -1, arm: [90, 20] }), jat(420, GY, 0.7)], [1.04, 1.16], { ox: 1200, oy: 500 }),
  S([36, 39], 'dwarung', { beringin: true }, [nenek(560, GY, 0.95, { dir: 1 }), jat(1100, GY, 0.55, { dir: -1, fear: 0.6 })], [1.0, 1.12], { ox: 600, oy: 560 }),
  // 40-50 suara memanggil, laki-laki tua di bawah lampu
  S([39, 41], 'dwarung', {}, [jat(420, GY, 0.74, { dir: -1, look: 0.6 }), nenek(840, GY, 0.68, { dir: -1 })], [1.02, 1.12]),
  S([41, 45], 'dlampu', { dekat: 0, muncul: 1 }, [jat(380, GY, 0.62, { dir: 1, fear: 0.4 })], [1.05, 1.3], { ox: 1200, oy: 600 }),
  S([45, 48], 'dlampu', { dekatR: [45, 48], kedip: true }, [jat(380, GY, 0.62, { fear: 0.5 })], [1.1, 1.4], { ox: 1000, oy: 600 }),
  S([48, 50], 'dlampu', { dekat: 0.2 }, [nenek(260, GY, 0.7, { arm: [80, 10] }), jat(560, GY, 0.62, { fear: 0.6 })], [1.0, 1.12]),
  // 51-58 mendekat, memanggil Miko
  S([50, 53], 'dlampu', { dekatR: [50, 55], kedip: false }, [jat(380, GY, 0.66, { fear: 0.6 })], [1.2, 1.6], { ox: 960, oy: 640 }),
  S([53, 55], 'dlampu', { dekat: 0.8 }, [jat(380, GY, 0.74, { fear: 0.8 })], [1.3, 1.7], { ox: 600, oy: 700 }),
  S([55, 58], 'dlampu', { dekat: 0.7 }, [jat([420, 240], GY, 0.7, { dir: -1, walk: 0.6, fear: 0.8 }), nenek(560, GY, 0.68, { arm: [90, 10] })], [1.0, 1.1]),
  // 59-63 lampu padam
  S([58, 59], 'ddesa', { m: 'ramai' }, [], [1.0, 1.06], { dim: 0 }),
  S([59, 61], 'ddesa', { m: 'padam' }, [], [1.1, 1.3], { ox: 900, oy: 700, lum: 0.2 }),
  S([61, 63], 'ddesa', { m: 'padam' }, [jat([200, 1500], 1010, 0.7, { walk: 1, dir: 1, fear: 1 })], [1.0, 1.1], { lum: 0.3 }),
  // 64-69 mesin, ketukan di kaca
  S([63, 65], 'dkabin', { v: 'tangan', jam: '22.52', gemetar: true, kabut: 0.2 }, [], [1.4, 1.7], { ox: 700, oy: 900 }),
  S([65, 67], 'dkabin', { v: 'samping' }, [], [1.1, 1.3], { ox: 960, oy: 400 }),
  S([67, 69], 'dkabin', { v: 'samping', nenek: true }, [], [1.15, 1.5], { ox: 960, oy: 400 }),
  // 70-76 jangan ajak pulang orang di sebelah
  S([69, 72], 'dkabin', { v: 'samping', nenek: true }, [], [1.05, 1.2], { ox: 960, oy: 420 }),
  S([72, 74], 'dkabin', { v: 'samping', nenek: true }, [], [1.2, 1.4], { ox: 960, oy: 420 }),
  S([74, 76], 'dkabin', { v: 'kursi' }, [], [1.1, 1.3], { ox: 1300, oy: 600 }),
  // 77-82 perempuan di kursi
  S([76, 78], 'dkabin', { v: 'kursi', perempuan: 1 }, [], [1.15, 1.4], { ox: 1320, oy: 640 }),
  S([78, 81], 'dkabin', { v: 'kursi', perempuan: 1, angkat: true, bisik: true }, [], [1.4, 1.8], { ox: 1320, oy: 600 }),
  S([81, 82], 'dkabin', { v: 'kursi', perempuan: 1, angkat: true, bisik: true, kedip: true }, [], [1.6, 1.9], { ox: 1320, oy: 600 }),
  // 83-85 kabur
  S([82, 85], 'djalan', { m: 'malam' }, [truk([-400, 2400], 940, 0.8, { dir: 1, lampu: true })], [1.0, 1.06]),
  // 86-88 pom bensin
  S([85, 88], 'dpom', {}, [truk(1500, 960, 0.8, { dir: -1, lampu: false, mesin: true }), jat([1180, 900], 1010, 0.7, { dir: -1, walk: 0.8 })], [1.0, 1.1]),
  // 89-100 petugas
  S([88, 92], 'dpom', {}, [petugas(700, GY, 0.74, { dir: 1 }), jat(1080, GY, 0.74, { dir: -1, fear: 0.5 })], [1.04, 1.16], { ox: 900, oy: 800 }),
  S([92, 96], 'dpom', {}, [petugas(720, GY, 1.0, { dir: 1 })], [1.25, 1.5], { ox: 720, oy: 650 }),
  S([96, 100], 'dpom', {}, [petugas(700, GY, 0.74, { dir: 1 }), jat(1080, GY, 0.74, { dir: -1, fear: 0.5 })], [1.04, 1.12], { ox: 900, oy: 800 }),
  // 101-106 foto papan nama
  S([100, 103], 'dponsel', { m: 'foto', orang: 0 }, [], [1.0, 1.08]),
  S([103, 106], 'dponsel', { m: 'foto', orang: 0 }, [], [1.1, 1.2], { ox: 960, oy: 400 }),
  // 107-117 orang berjajar, Jatmiko bermata hitam
  S([106, 109], 'dponsel', { m: 'foto', orang: 1, zoomR: [106, 109], gemetar: false }, [], [1.0, 1.05]),
  S([109, 113], 'dponsel', { m: 'foto', orang: 1, zoomR: [109, 113] }, [], [1.1, 1.3], { ox: 960, oy: 500 }),
  S([113, 117], 'dponsel', { m: 'foto', orang: 1, zoom: 0.95 }, [], [1.3, 1.6], { ox: 960, oy: 500 }),
  // 118-120 ponsel jatuh
  S([117, 120], 'dpom', {}, [petugas(700, GY, 0.74, { dir: 1, arm: [60, 20] }), jat([1000, 1300], GY, 0.74, { dir: -1, walk: 0.6, fear: 1 })], [1.0, 1.1]),
  // 121-129 telepon
  S([120, 122], 'dponsel', { m: 'telp', gemetar: true }, [], [1.05, 1.15]),
  S([122, 126], 'dponsel', { m: 'telp' }, [], [1.15, 1.35], { ox: 960, oy: 400 }),
  S([126, 129], 'dpom', {}, [jat(1000, GY, 0.9, { dir: -1, fear: 1 })], [1.2, 1.5], { ox: 1000, oy: 700 }),
  // 130-135 ketukan di kaca belakang
  S([129, 131], 'dpom', {}, [truk(1400, 960, 0.8, { dir: -1, lampu: true, mesin: false }), jat(700, GY, 0.74, { dir: 1, fear: 0.8 })], [1.0, 1.1]),
  S([131, 134], 'dkaca', { wajah: 0 }, [], [1.05, 1.2]),
  S([134, 135], 'dkaca', { wajah: 1 }, [], [1.2, 1.5], { ox: 960, oy: 420 }),
  // 136-141 pagi, mobil terparkir
  S([135, 138], 'djalan', { m: 'pagi' }, [truk(900, 960, 1.0, { dir: -1, lampu: false, mesin: true })], [1.0, 1.1]),
  S([138, 141], 'djalan', { m: 'pagi' }, [truk(900, 960, 1.0, { dir: -1, lampu: false, mesin: true }), warga(300, GY, 0.6, { dir: 1 }), warga(1500, GY, 0.6, { dir: -1 })], [1.15, 1.4], { ox: 900, oy: 800 }),
  // 142-151 rekaman video
  S([141, 144], 'dponsel', { m: 'rekam', dekat: 0.1, wajah: 0.2 }, [], [1.0, 1.1]),
  S([144, 147], 'dponsel', { m: 'rekam', dekatR: [144, 147], wajah: 0.7 }, [], [1.1, 1.3], { ox: 960, oy: 500 }),
  S([147, 151], 'dponsel', { m: 'rekam', dekat: 0.95, wajah: 1, senyum: 1 }, [], [1.3, 1.6], { ox: 960, oy: 400 }),
  // 152-158 desa yang tak muncul di peta
  S([151, 155], 'djalan', { m: 'senja' }, [truk([-400, 1500], 940, 0.62, { lampu: true })], [1.0, 1.08]),
  S([155, 158], 'dwarung', { lampuJalan: true }, [nenek(760, 1015, 0.66, { sit: true, dir: -1 })], [1.05, 1.2], { ox: 760, oy: 800 }),
  // 159-164 malam Jumat: mobil tanpa pengemudi
  S([158, 160], 'dwarung', { lampuJalan: true }, [nenek(760, 1015, 0.66, { sit: true, dir: -1 }), truk([2300, 1500], 1030, 0.75, { dir: -1, lampu: true })], [1.0, 1.06]),
  S([160, 163], 'dwarung', { lampuJalan: true }, [nenek(760, 1015, 0.66, { sit: true, dir: -1 }), truk(1500, 1030, 0.75, { dir: -1, lampu: true, mesin: true })], [1.1, 1.4], { ox: 1500, oy: 800 }),
  S([163, 164], 'dkabin', { v: 'depan', jam: '23.30', kabut: 0.3 }, [], [1.0, 1.12], { dim: 163.4 }),
];
