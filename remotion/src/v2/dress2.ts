import { addDress, Dress } from './shots';
// Pemeran dan keadaan set untuk shot 13-213. Koordinat dunia 1920x1080; f = titik fokus zoom; pan = geser kamera (px layar).
const J = (x: any, y: number, s: any, e: any = {}) => ({ who: 'jat', x, y, s, ...e });
const N = (x: any, y: number, s: any, e: any = {}) => ({ who: 'nenek', x, y, s, ...e });
const PT = (x: any, y: number, s: any, e: any = {}) => ({ who: 'petugas', x, y, s, ...e });
const TU = (x: any, y: number, s: any, e: any = {}) => ({ who: 'tua', x, y, s, ...e });
const PR = (x: any, y: number, s: any, e: any = {}) => ({ who: 'perempuan', x, y, s, ...e });
// warung: bangku di y=886, Jatmiko duduk kanan, nenek duduk kiri
const JS = (e: any = {}) => J(1090, 1047, 0.62, { sit: true, dir: -1, ...e });
const NS = (e: any = {}) => N(780, 1040, 0.6, { sit: true, dir: 1, ...e });
const JT = (x: any = 1300, e: any = {}) => J(x, 1010, 0.62, { dir: -1, ...e });
const NT = (e: any = {}) => N(780, 1010, 0.6, { dir: 1, ...e });
const G = (cast: any[], extra: Dress = {}): Dress => ({ o: { petromak: 1, ...(extra.o ?? {}) }, cast, ...extra, });
const D: Record<number, Dress> = {
  // --- Perkenalan Jatmiko (13-19)
  13: { o: { night: 0.5, trukXR: [0.02, 0.22], kabut: 0.4 }, z: [1.0, 1.22], f: [900, 960] },
  14: { o: { night: 0.55, trukXR: [0.22, 0.56], kabut: 0.4 }, pan: [-180, 0, 200, 0], z: [1.18, 1.18], f: [960, 900] },
  15: { o: { night: 0.6, trukXR: [0.56, 0.72], kabut: 0.45 }, pan: [0, 140, 0, -120], z: [1.28, 1.28], f: [1320, 850] },
  16: { o: { night: 0.7, trukXR: [0.72, 0.92], kabut: 0.5 }, z: [1.34, 1.05], f: [960, 800] },
  17: { o: { view: 'dash', sopir: true, luar: 'jalan', hujan: false, jam: '09.10' }, z: [1.08, 1.25], f: [360, 520] },
  18: { o: { night: 1, kabut: 0.85, basah: 0.8 }, z: [1.1, 1.6], f: [900, 940], ease: 'out' },
  19: { o: { night: 1, kabut: 0.8, trukXR: [0.2, 0.9] }, z: [1.0, 1.0], f: [960, 900], pan: [60, 0, -60, 0] },
  // --- Malam itu (20-26)
  20: { o: { view: 'samping', xR: [400, 1520], tiang: false, kabut: 0.4 }, pan: [-120, 0, 160, 0], z: [1.14, 1.14], f: [960, 900] },
  21: { o: { view: 'dash', luar: 'kabut', jam: '22.30', hujan: false }, z: [1.1, 1.55], f: [1100, 700] },
  22: { o: { night: 1, kabut: 1, basah: 1 }, z: [1.05, 1.3], f: [960, 900] },
  23: { o: { view: 'sopir', sopir: true, luar: 'kabut', hujan: false, jam: '22.30' }, z: [1.1, 1.8], f: [300, 450], ease: 'out' },
  24: { o: { night: 1, kabut: 0.75, trukXR: [0.1, 0.5], desa: false }, pan: [-150, 0, 170, 0], z: [1.2, 1.2], f: [960, 900] },
  25: { o: { night: 1, kabut: 0.6, desa: true }, pan: [0, 120, 0, -120], z: [1.35, 1.35], f: [1800, 780] },
  26: { o: { sun: 1, night: 1, lit: 1, kabutR: [0.95, 0.3] }, z: [1.0, 1.3], f: [1000, 760], ease: 'io' },
  // --- Desa ramai (27-33)
  27: { o: { night: 0.95, lit: 1, kabut: 0.5 }, z: [1.0, 1.5], f: [700, 740] },
  28: { o: { lit: 1, siluet: true }, z: [1.05, 1.34], f: [900, 640], pan: [-60, 0, 90, 0] },
  29: { o: { ramai: 1 }, pan: [-220, 0, 220, 0], z: [1.2, 1.2], f: [960, 900] },
  30: { o: { ramai: 1 }, z: [1.2, 1.5], f: [1000, 1000], fd: [0.7, 1.4], rk: 7 },
  31: { o: { ramai: 1, kentong: true }, z: [1.6, 1.1], f: [1560, 860] },
  32: { o: { view: 'sopir', sopir: true, luar: 'desa', hujan: false, jam: '22.34' }, z: [1.08, 1.12], f: [300, 520] },
  33: { o: { ramai: 1, lit: 1 }, z: [1.04, 1.4], f: [300, 700] },
  // --- Warung (34-43)
  34: { o: { view: 'samping', xR: [-200, 960], tiang: true, kabut: 0.3 }, pan: [-100, 0, 120, 0], z: [1.14, 1.14], f: [960, 900] },
  35: G([NS(), JT(1700)], { z: [1.05, 1.34], f: [760, 760], pan: [140, 0, -80, 0] }),
  36: G([NS(), JT(1700)], { z: [1.2, 1.55], f: [780, 580], fd: [0.6, 1.0], rk: 6 }),
  37: G([NS(), JT([1500, 1180], { walk: 0.5 })], { z: [1.35, 1.6], f: [1100, 880] }),
  38: G([NS(), JT(1180)], { z: [1.3, 2.1], f: [780, 570], ease: 'io' }),
  39: G([NS({ aksi: 'tunjuk', ap: 1 }), JT(1180)], { z: [1.1, 1.14], f: [900, 840] }),
  40: G([NS(), JT([1180, 1090], { walk: 0.3 })], { z: [1.4, 1.1], f: [960, 900] }),
  41: { o: { state: 'tuang', isiR: [0.1, 1] }, z: [1.05, 1.3], f: [900, 560] },
  42: { o: { state: 'taruh' }, pan: [0, 100, 0, -80], z: [1.15, 1.15], f: [1000, 600] },
  43: G([NS(), JS()], { pan: [-110, 0, 110, 0], z: [1.2, 1.3], f: [940, 900] }),
  // --- Keanehan (44-50)
  44: { o: { ramai: 1 }, pan: [-110, 0, 130, 0], z: [1.14, 1.14], f: [960, 900], fd: [1, 1] },
  45: { o: { ramai: 1, pucat: true }, z: [1.3, 2.1], f: [1180, 900] },
  46: { o: { ramai: 1, pucat: true }, z: [1.4, 1.46], f: [1420, 900] },
  47: { o: { ramai: 0.6, pucat: true }, pan: [160, 0, -160, 0], z: [1.2, 1.2], f: [960, 950] },
  48: { o: { kosong: true }, pan: [0, -140, 0, 100], z: [1.3, 1.3], f: [960, 1000] },
  49: G([NS(), JS()], { z: [1.2, 1.24], f: [1090, 880] }),
  50: G([NS(), JS()], { z: [1.5, 1.06], f: [960, 900] }),
  // --- Percakapan nenek (51-66)
  51: { o: { state: 'kosong' }, z: [1.1, 1.5], f: [900, 600] },
  52: G([NS({ aksi: 'tunjuk', ap: 0 }), JS()], { z: [1.2, 1.24], f: [940, 880] }),
  53: { o: { state: 'kosong' }, z: [1.3, 1.9], f: [1100, 560], ease: 'out' },
  54: G([NS({ look: 1 }), JS()], { z: [1.3, 1.9], f: [780, 570] }),
  55: G([NS(), JS()], { z: [1.16, 1.2], f: [880, 880] }),
  56: G([NS(), JS({ fear: 0.5 })], { z: [1.3, 2.0], f: [1090, 560], ease: 'out' }),
  57: G([NS(), JS({ lean: 10 })], { z: [1.2, 1.7], f: [1000, 600] }),
  58: G([NS(), JS()], { o: { gelap: 0.12 }, z: [1.2, 1.24], f: [780, 880] }),
  59: G([NS({ aksi: 'tunjuk', ap: 1 }), JS()], { pan: [-80, 0, 100, 0], z: [1.3, 1.3], f: [800, 880] }),
  60: { o: { kabut: 0.7, dekat: 0 }, z: [1.0, 1.4], f: [1300, 900], cast: [] },
  61: { o: { kabut: 0.5, dekatR: [0, 1] }, pan: [0, 130, 0, -130], z: [1.3, 1.3], f: [1380, 760] },
  62: G([NS({ aksi: 'tunjuk', ap: 0.6 }), JS()], { z: [1.2, 1.24], f: [900, 880] }),
  63: G([NS(), JS({ fear: 0.7 })], { z: [1.3, 1.9], f: [1090, 560] }),
  64: G([NS(), JS()], { z: [1.2, 1.24], f: [1000, 880] }),
  65: G([NS({ lean: 24 }), JS()], { z: [1.2, 1.9], f: [780, 570] }),
  66: G([NS({ lean: 28 }), JS({ fear: 0.8 })], { z: [1.4, 2.4], f: [780, 560], ease: 'out' }),
  // --- Suara memanggil (67-89)
  67: G([NS(), JS({ look: 1 })], { z: [1.1, 1.3], f: [1500, 860], pan: [200, 0, 80, 0] }),
  68: { o: { dekat: 0, kabut: 0.5 }, cast: [TU(1190, 960, 0.7, { shadow: true })], z: [1.0, 1.1], f: [1190, 760] },
  69: G([NS(), JS({ fear: 0.4 })], { o: { gelap: 0.1 }, z: [1.2, 1.24], f: [1090, 880] }),
  70: G([NS(), JS({ look: 1 })], { z: [1.2, 1.6], f: [1090, 560] }),
  71: { o: {}, cast: [TU(1190, 960, 0.7, { shadow: true })], pan: [-80, 0, 100, 0], z: [1.2, 1.2], f: [1120, 800] },
  72: { o: {}, cast: [TU(1190, 960, 0.7, { shadow: true })], z: [1.1, 1.5], f: [1190, 480] },
  73: { o: {}, cast: [TU(1190, 960, 0.7, { shadow: true })], pan: [0, 120, 0, -120], z: [1.4, 1.4], f: [1190, 400] },
  74: { o: {}, cast: [TU(1190, 960, 0.7, { shadow: true })], z: [1.6, 2.2], f: [1190, 330], ease: 'out' },
  75: { o: {}, cast: [TU(1190, 960, 0.7, { shadow: true })], z: [1.5, 1.58], f: [1190, 330] },
  76: G([NS(), JS({ fear: 0.6 })], { z: [1.2, 1.5], f: [1090, 580] }),
  77: G([N(780, 1010, 0.6, { dir: 1, aksi: 'takut' }), JS({ fear: 0.6 })], { pan: [-60, 0, 60, 0], z: [1.3, 1.3], f: [800, 880] }),
  78: G([N(780, 1010, 0.62, { dir: 1, aksi: 'tunjuk', ap: 1 }), JS()], { z: [1.5, 2.1], f: [780, 500], ease: 'out' }),
  79: G([NT(), JS({ fear: 0.4 })], { z: [1.2, 1.24], f: [940, 880] }),
  80: { o: {}, cast: [TU([1190, 900], 960, 0.7, { shadow: true, walk: 0.6 })], z: [1.3, 1.1], f: [1100, 800] },
  81: { o: {}, cast: [TU([900, 700], 960, 0.7, { shadow: true, walk: 0.6 })], z: [1.15, 1.15], f: [900, 780], fd: [0.8, 1.4], rk: 6 },
  82: { o: {}, cast: [TU(620, 960, 0.7, { shadow: true })], z: [1.5, 2.2], f: [620, 330], ease: 'out' },
  83: G([NT(), JS({ fear: 1, lean: -6 })], { z: [1.4, 2.0], f: [1090, 560], ease: 'out' }),
  84: G([NT(), JS({ fear: 0.8 })], { z: [1.2, 1.7], f: [1090, 580] }),
  85: G([NT(), JS({ fear: 0.8 })], { z: [1.5, 1.56], f: [1050, 900] }),
  86: G([NT(), J([1090, 1260], 1010, 0.62, { dir: -1, walk: 0.5 })], { z: [1.4, 1.1], f: [960, 900] }),
  87: G([NT(), JT(1260, { fear: 0.6 })], { z: [1.2, 1.26], f: [1200, 880] }),
  88: G([N([780, 1100], 1010, 0.6, { dir: 1, walk: 0.6 }), JT(1260)], { pan: [-60, 0, 120, 0], z: [1.3, 1.3], f: [1000, 880] }),
  89: G([NT({ aksi: 'tunjuk', ap: 1 }), JT(1260)], { z: [1.4, 2.0], f: [780, 500], ease: 'out' }),
  // --- Lampu padam (90-95)
  90: { o: { lit: 1, night: 1 }, z: [1.0, 1.0], f: [960, 700] },
  91: { o: { lit: 1, padamR: [0, 1] }, z: [1.0, 1.12], f: [960, 700], ease: 'lin' },
  92: { o: { kosong: true, lit: 0 }, z: [1.3, 1.0], f: [960, 800] },
  93: { o: { kosong: true, lit: 0 }, pan: [-140, 0, 140, 0], z: [1.2, 1.2], f: [960, 950] },
  94: { o: { kosong: true, lit: 0 }, z: [1.05, 1.4], f: [1100, 900] },
  95: { o: { kosong: true, lit: 0, kentong: true }, pan: [160, 0, -160, 0], z: [1.3, 1.3], f: [1560, 860] },
  // --- Kabur ke mobil (96-101)
  96: G([J([1160, 1600], 1010, 0.66, { dir: 1, walk: 1 })], { o: { gelap: 0.6, petromak: 0.3 }, pan: [0, 0, 280, 0], z: [1.1, 1.1], f: [960, 900], ease: 'out' }),
  97: { o: { view: 'samping', x: 960, mesin: false, lampu: false }, cast: [J([1500, 1160], 1010, 0.66, { dir: -1, walk: 1 })], shake: 1, z: [1.2, 1.4], f: [1160, 900] },
  98: { o: { view: 'dash', sopir: true, luar: 'gelap', gemetar: 0.7, hujan: false, jam: '22.58' }, shake: 1, z: [1.3, 2.0], f: [560, 900] },
  99: { o: { view: 'sopir', sopir: true, luar: 'gelap', gemetar: 0.4, hujan: false, jam: '22.58' }, z: [1.4, 1.05], f: [400, 560] },
  100: { o: { view: 'kaca', tok: true }, z: [1.0, 1.1], f: [960, 520] },
  101: { o: { view: 'sopir', sopir: true, luar: 'gelap', menoleh: 1, gemetar: 0.3, hujan: false }, z: [1.1, 1.5], f: [300, 470], fd: [0.6, 1.2], rk: 6 },
  // --- Nenek di jendela (102-110)
  102: { o: { view: 'kaca', wajahR: [0, 1] }, z: [1.05, 1.3], f: [960, 520] },
  103: { o: { view: 'kaca', wajah: 1 }, z: [1.4, 2.0], f: [960, 480], ease: 'out' },
  104: G([], { o: { gelap: 0.7, petromak: 0 }, pan: [-80, 0, 80, 0], z: [1.15, 1.15], f: [900, 900] }),
  105: { o: { view: 'kaca', wajah: 1 }, z: [1.2, 1.26], f: [960, 520] },
  106: { o: { view: 'sopir', sopir: true, luar: 'gelap', gemetar: 0.3, hujan: false }, z: [1.5, 2.0], f: [300, 440], ease: 'out' },
  107: { o: { view: 'sopir', sopir: true, luar: 'gelap', hujan: false }, z: [1.2, 1.26], f: [300, 480] },
  108: { o: { view: 'samping', x: 700, lampu: false, mesin: false }, cast: [N(1500, 1000, 0.7, { dir: -1, aksi: 'tunjuk', ap: 1 })], pan: [-80, 0, 60, 0], z: [1.3, 1.3], f: [1300, 900] },
  109: { o: { view: 'kaca', wajah: 1 }, z: [1.1, 1.5], f: [960, 480] },
  110: { o: { view: 'sopir', sopir: true, luar: 'gelap', hujan: false, penumpang: 'duduk', pvR: [0, 1] }, pan: [-300, 0, 400, 0], z: [1.2, 1.3], f: [900, 760] },
  // --- Perempuan basah (111-120)
  111: { o: { view: 'sopir', sopir: true, luar: 'gelap', hujan: false, penumpang: 'duduk', pv: 1 }, z: [1.4, 1.9], f: [300, 440], ease: 'out' },
  112: { o: { view: 'dash', luar: 'gelap', hujan: false, penumpang: 'duduk', pv: 1 }, pan: [520, 0, 520, 0], z: [1.2, 1.7], f: [1560, 760] },
  113: { o: { view: 'dash', luar: 'gelap', hujan: false, penumpang: 'duduk', pv: 1 }, pan: [520, 120, 520, -120], z: [1.8, 1.8], f: [1560, 640] },
  114: { o: { view: 'dash', luar: 'gelap', hujan: false, penumpang: 'duduk', pv: 1 }, pan: [520, 0, 520, 0], z: [1.7, 2.3], f: [1560, 860], ease: 'out' },
  115: { o: { view: 'dash', luar: 'gelap', hujan: false, penumpang: 'none' }, pan: [520, 0, 520, 0], z: [1.6, 1.1], f: [1560, 760] },
  116: { o: { view: 'dash', luar: 'gelap', hujan: false, penumpang: 'angkat', pv: 1 }, pan: [520, 0, 520, 0], z: [1.2, 2.0], f: [1560, 700] },
  117: { o: { view: 'dash', luar: 'gelap', hujan: false, penumpang: 'angkat', pv: 1 }, pan: [520, 0, 520, 0], z: [1.5, 2.3], f: [1560, 640] },
  118: { o: { view: 'dash', luar: 'gelap', hujan: false, penumpang: 'angkat', pv: 1 }, pan: [520, 0, 520, 0], z: [1.9, 1.96], f: [1560, 640] },
  119: { o: { view: 'sopir', sopir: true, luar: 'jalan', hujan: false, gemetar: 1, penumpang: 'angkat' }, shake: 1, z: [1.2, 1.1], f: [960, 800] },
  120: { o: { view: 'samping', xR: [500, 2400], lampu: true, kabut: 0.5 }, pan: [0, 0, 360, 0], z: [1.1, 1.1], f: [960, 900], ease: 'out' },
  // --- Pelarian (121-127)
  121: { o: { night: 1, trukXR: [0.1, 0.8], kabut: 0.7, desa: true }, pan: [200, 0, -200, 0], z: [1.18, 1.18], f: [960, 900] },
  122: { o: { view: 'dash', luar: 'jalan', hujan: false, sopir: true, penumpang: 'angkat', gemetar: 0.4 }, z: [1.0, 1.06], f: [960, 560], shake: 0.5 },
  123: { o: { view: 'sopir', sopir: true, luar: 'jalan', hujan: false, gemetar: 0.6, menoleh: -1 }, shake: 1, z: [1.2, 1.3], f: [300, 480] },
  124: { o: { view: 'dash', luar: 'jalan', hujan: false, penumpang: 'angkat', gemetar: 0.8, sopir: true }, pan: [520, 0, 520, 0], shake: 1, z: [1.3, 1.42], f: [1560, 760] },
  125: { o: { night: 0.9, trukXR: [0.1, 0.9], kabut: 0.35 }, z: [1.0, 1.3], f: [1500, 900] },
  126: { o: { truk: true }, cast: [], z: [1.0, 1.3], f: [960, 700] },
  127: { o: { truk: true }, cast: [J([420, 940], 1010, 0.66, { dir: 1, walk: 0.8, fear: 0.5 })], pan: [-80, 0, 200, 0], z: [1.15, 1.15], f: [800, 940] },
};
export const DRESS2 = D;
addDress(D);
