// Lokasi batch 3 (LOC-0029..0042): satu tambahan per kategori, semua versi malam.
import { W, H, GY, C, rect, poly, path, circle, ellipse, stroke, line, rng, ridge, leaf, tree, deadTree, palm, bamboo, grass, stiltHouse, win } from './svg.mjs';
const NIGHT = { top: C.sky0, bottom: C.sky2 };
const room = (id, hue) => ({ defs: `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a0e07"/><stop offset="1" stop-color="${hue}"/></linearGradient>`,
  svg: `<rect width="1920" height="1080" fill="url(#${id})"/>` + Array.from({ length: 48 }, (_, i) => rect(i * 40, 0, 4, GY, i % 2 ? '#3a2412' : '#120a05', 0.6)).join('') });
const L = (id, slug, keywords, name, category, seed, desc, o) => ({ id, slug, keywords, name, category, seed, time: 'malam', desc, ...o });
const mtn = (seed, y) => ridge(seed, y, 90, C.far);

export const LOCATIONS_D = [
  L('LOC-0029', 'balai-desa', ['balai desa', 'kantor desa', 'kelurahan', 'balai warga'], 'Balai Desa', 'villages', 51, 'Pendopo terbuka bertiang kayu dengan atap joglo, lampu gantung temaram, dan bangku panjang kosong.', {
    sky: { ...NIGHT, moon: { x: 300, y: 180, r: 54 }, stars: 70 },
    distant: () => mtn(1101, 700) + tree(1500, 720, 280, C.far, 3),
    background: () => ridge(1102, 800, 40, C.mid) + rect(0, 800, W, 90, C.mid),
    main: () => { let s = rect(0, GY, W, H - GY, C.near) + rect(300, GY - 36, 1320, 36, C.mid) + poly([[260, GY - 330], [960, GY - 520], [1660, GY - 330]], C.near) + rect(260, GY - 336, 1400, 18, C.near);
      for (const x of [340, 720, 1180, 1560]) s += rect(x, GY - 330, 22, 296, C.near);
      s += rect(420, GY - 120, 340, 14, C.near) + rect(440, GY - 106, 10, 70, C.near) + rect(730, GY - 106, 10, 70, C.near) + line(960, GY - 340, 960, GY - 290, C.near, 3) + circle(960, GY - 276, 14, C.amber);
      return s; },
    foreground: () => grass(1103, H, 0, W, 40, 100, C.front, 16),
    fog: [{ y: 760, h: 200, op: 0.3 }], lights: [{ x: 960, y: GY - 276, r: 380, flicker: 0.3 }], shadows: [{ x: 300, w: 1320, len: 120 }],
    anchors: { pavilion: [960, GY], bench: [590, GY], lamp: [960, GY - 276] } }),
  L('LOC-0030', 'rumah-joglo', ['rumah limasan', 'limasan', 'rumah bangsawan', 'rumah juragan'], 'Rumah Joglo', 'traditional-houses', 52, 'Rumah joglo berundak dengan teras luas, pintu utama bercahaya, dan sepasang pot besar di halaman.', {
    sky: { ...NIGHT, moon: { x: 1550, y: 200, r: 52 }, stars: 80, clouds: 2 },
    distant: () => mtn(1111, 690) + tree(200, 700, 260, C.far, 4),
    background: () => { const r = rng(1112); let s = ridge(1113, 790, 40, C.mid); for (let i = 0; i < 6; i++) s += tree(80 + i * 330 + r() * 60, 800, 300 + r() * 80, C.mid, 30 + i); return s; },
    main: () => { let s = rect(0, GY, W, H - GY, C.near) + rect(520, GY - 40, 880, 40, C.mid) + rect(560, GY - 280, 800, 240, C.near) + poly([[500, GY - 280], [960, GY - 470], [1420, GY - 280]], C.near) + poly([[640, GY - 440], [960, GY - 560], [1280, GY - 440]], C.near);
      s += rect(900, GY - 200, 120, 160, C.amber, 0.45) + win(640, GY - 200, 100, 80, 0.5) + win(1180, GY - 200, 100, 80, 0.5);
      for (const x of [580, 780, 1120, 1320]) s += rect(x, GY - 280, 16, 240, C.mid);
      return s + ellipse(450, GY - 30, 40, 30, C.near) + ellipse(1470, GY - 30, 40, 30, C.near); },
    foreground: () => grass(1114, H, 0, W, 50, 110, C.front, 15) + palm(1800, H + 20, 560, C.front, 5),
    fog: [{ y: 740, h: 220, op: 0.3 }], lights: [{ x: 960, y: GY - 130, r: 360, flicker: 0.4 }], shadows: [{ x: 500, w: 920, len: 150 }],
    anchors: { front_door: [960, GY - 40], window: [690, GY - 160], tree_left: [150, GY] } }),
  L('LOC-0031', 'rumpun-bambu-lebat', ['kebun bambu', 'bambu lebat', 'rimbun bambu'], 'Rumpun Bambu Lebat', 'forests', 53, 'Rumpun bambu menjulang rapat, daun bergemerisik di kabut, dan jalan setapak sempit yang berbelok.', {
    sky: { ...NIGHT, moon: { x: 1300, y: 140, r: 50 }, stars: 25 },
    distant: () => { const r = rng(1121); let s = ''; for (let i = 0; i < 26; i++) s += bamboo(40 + i * 75 + r() * 30, 780, 640, 12, C.far, 60 + i); return s; },
    background: () => { const r = rng(1122); let s = ''; for (let i = 0; i < 14; i++) s += bamboo(r() * W, 840, 760, 16, C.mid, 80 + i); return s; },
    main: () => { let s = rect(0, GY, W, H - GY, C.near) + poly([[820, H], [1160, H], [1040, GY], [920, GY]], C.mid); for (let i = 0; i < 6; i++) s += bamboo(150 + i * 70, GY + 20, 800, 24, C.near, 100 + i) + bamboo(1450 + i * 70, GY + 20, 800, 24, C.near, 120 + i); return s; },
    foreground: () => rect(30, 0, 70, H, C.front) + rect(1830, 0, 60, H, C.front) + grass(1123, H, 100, 1830, 30, 80, C.front, 14),
    fog: [{ y: 600, h: 360, op: 0.5 }, { y: 300, h: 220, op: 0.25 }], lights: [{ x: 1300, y: 160, r: 420, color: C.moon }], beams: [{ x: 1300, top: 140, topW: 60, bottomW: 420, h: 740 }],
    shadows: [{ x: 150, w: 420, len: 200 }], anchors: { path_center: [980, GY], bamboo_left: [200, GY], bamboo_right: [1700, GY] } }),
  L('LOC-0032', 'pemakaman-umum', ['pemakaman umum', 'tpu', 'kuburan baru', 'area pemakaman'], 'Pemakaman Umum', 'cemeteries', 54, 'Deretan nisan batu rapi, gundukan tanah baru dengan bunga layu, pagar besi, dan pohon kamboja gundul.', {
    sky: { ...NIGHT, moon: { x: 500, y: 150, r: 62 }, stars: 90 },
    distant: () => mtn(1131, 720) + deadTree(1500, 740, 300, C.far, 7),
    background: () => { let s = ridge(1132, 800, 36, C.mid); for (let x = 40; x < W; x += 56) s += rect(x, 800, 6, 80, C.mid) + poly([[x - 3, 800], [x + 3, 790], [x + 9, 800]], C.mid); return s + line(0, 830, W, 830, C.mid, 4); },
    main: () => { let s = rect(0, GY, W, H - GY, C.near); for (let i = 0; i < 9; i++) { const x = 160 + i * 190, h = 70 + (i % 3) * 20; s += rect(x, GY - h, 56, h, C.near) + ellipse(x + 28, GY - h, 28, 20, C.near) + ellipse(x + 28, GY + 6, 46, 10, C.mid); } return s + deadTree(1700, GY, 420, C.near, 9); },
    foreground: () => grass(1133, H, 0, W, 40, 100, C.front, 15),
    fog: [{ y: 740, h: 240, op: 0.45 }], lights: [{ x: 500, y: 170, r: 440, color: C.moon }], shadows: [{ x: 160, w: 1500, len: 80 }],
    anchors: { grave_row: [900, GY], tree_right: [1700, GY], gravestone: [540, GY] } }),
  L('LOC-0033', 'rumah-sakit-tua', ['bangsal', 'puskesmas lama', 'klinik tua', 'bangsal rumah sakit'], 'Rumah Sakit Terbengkalai', 'abandoned-buildings', 55, 'Bangunan berlantai dua berjendela pecah, lorong gelap, brankar karatan, dan satu lampu yang berkedip.', {
    sky: { ...NIGHT, moon: { x: 1650, y: 150, r: 48 }, stars: 60, clouds: 3 },
    distant: () => mtn(1141, 720),
    background: () => rect(300, 520, 1320, 360, C.mid) + rect(260, 500, 1400, 30, C.mid),
    main: () => { let s = rect(0, GY, W, H - GY, C.near) + rect(240, GY - 420, 1440, 420, C.near) + rect(220, GY - 440, 1480, 30, C.near);
      for (let r = 0; r < 2; r++) for (let i = 0; i < 8; i++) s += rect(300 + i * 170, GY - 370 + r * 170, 90, 110, '#0a0604') + (i % 3 === 0 && r === 0 ? win(304 + i * 170, GY - 366, 82, 100, 0.25) : '');
      s += rect(880, GY - 150, 160, 150, '#0a0604') + rect(1380, GY - 80, 160, 12, C.mid) + rect(1400, GY - 80, 8, 80, C.mid) + rect(1520, GY - 80, 8, 80, C.mid); return s; },
    foreground: () => grass(1142, H, 0, W, 50, 130, C.front, 14) + deadTree(100, H + 30, 540, C.front, 11),
    fog: [{ y: 780, h: 200, op: 0.35 }], lights: [{ x: 960, y: GY - 140, r: 300, flicker: 0.9 }], shadows: [{ x: 240, w: 1440, len: 200 }],
    anchors: { front_door: [960, GY], window: [345, GY - 320], stretcher: [1460, GY] } }),
  L('LOC-0034', 'sekolah-dasar-desa', ['sd inpres', 'sekolah dasar', 'sekolah terbengkalai', 'sekolah desa'], 'Sekolah Dasar Desa', 'public-facilities', 56, 'Sekolah dasar berdinding papan dengan tiang bendera, lonceng di teras, dan lapangan berumput di depannya.', {
    sky: { ...NIGHT, moon: { x: 1450, y: 170, r: 56 }, stars: 75 },
    distant: () => mtn(1151, 700) + tree(300, 710, 260, C.far, 8),
    background: () => ridge(1152, 800, 36, C.mid),
    main: () => { let s = rect(0, GY, W, H - GY, C.near) + rect(420, GY - 230, 1000, 230, C.near) + poly([[390, GY - 230], [920, GY - 330], [1450, GY - 230]], C.near);
      for (let i = 0; i < 5; i++) s += rect(470 + i * 190, GY - 170, 90, 90, '#0a0604') + (i === 2 ? win(474 + i * 190, GY - 166, 82, 82, 0.5) : '');
      s += rect(1540, GY - 360, 8, 360, C.near) + rect(1548, GY - 350, 60, 36, C.mid) + rect(1460, GY - 96, 10, 96, C.near) + circle(1465, GY - 100, 9, C.mid); return s; },
    foreground: () => grass(1153, H, 0, W, 50, 120, C.front, 15),
    fog: [{ y: 760, h: 220, op: 0.3 }], lights: [{ x: 760, y: GY - 120, r: 260, flicker: 0.2 }], shadows: [{ x: 420, w: 1000, len: 140 }],
    anchors: { classroom_door: [920, GY], flagpole: [1544, GY], bell: [1465, GY - 100] } }),
  L('LOC-0035', 'ladang-jagung', ['ladang jagung', 'kebun jagung', 'tegalan'], 'Ladang Jagung', 'plantations', 57, 'Barisan batang jagung setinggi manusia di bawah bulan, orang-orangan sawah di tengah, dan gubuk jaga kecil.', {
    sky: { ...NIGHT, moon: { x: 1000, y: 160, r: 60 }, stars: 85 },
    distant: () => mtn(1161, 710),
    background: () => { let s = ridge(1162, 800, 30, C.mid); for (let x = 0; x < W; x += 36) s += poly([[x, 880], [x + 6, 760], [x + 24, 700], [x + 12, 880]], C.mid); return s; },
    main: () => { let s = rect(0, GY, W, H - GY, C.near) + rect(940, GY - 200, 10, 200, C.near) + rect(880, GY - 150, 130, 10, C.near) + circle(945, GY - 220, 20, C.near) + poly([[905, GY - 238], [945, GY - 290], [985, GY - 238]], C.near);
      s += rect(1500, GY - 150, 200, 14, C.near) + rect(1510, GY - 150, 10, 150, C.near) + rect(1680, GY - 150, 10, 150, C.near) + poly([[1480, GY - 150], [1600, GY - 230], [1720, GY - 150]], C.near);
      for (let x = 20; x < 760; x += 44) s += poly([[x, GY + 6], [x + 8, GY - 220], [x + 40, GY - 270], [x + 18, GY + 6]], C.near); return s; },
    foreground: () => { let s = ''; for (let x = 0; x < W; x += 52) if (x < 160 || x > 1100) s += poly([[x, H], [x + 8, H - 420], [x + 60, H - 520], [x + 26, H]], C.front); return s + grass(1163, H, 0, W, 30, 70, C.front, 18); },
    fog: [{ y: 700, h: 280, op: 0.35 }], lights: [{ x: 1000, y: 180, r: 420, color: C.moon }], shadows: [{ x: 900, w: 120, len: 90 }],
    anchors: { scarecrow: [945, GY], hut_door: [1600, GY], corn_row: [380, GY] } }),
  L('LOC-0036', 'jembatan-sungai', ['jembatan sungai', 'titian', 'jembatan kayu', 'jembatan tua'], 'Jembatan di Atas Sungai', 'waterways', 58, 'Jembatan kayu melengkung di atas sungai hitam berkabut, tiang obor di ujungnya, dan tepi sungai berumput tinggi.', {
    sky: { ...NIGHT, moon: { x: 400, y: 200, r: 58 }, stars: 80, clouds: 2 },
    distant: () => mtn(1171, 700) + tree(1600, 720, 260, C.far, 9),
    background: () => ridge(1172, 780, 40, C.mid) + rect(0, 830, W, 250, '#120a05', 0.8),
    main: () => { let s = rect(0, GY - 20, 420, H, C.near) + rect(1500, GY - 20, 420, H, C.near) + path(`M380 ${GY - 30}Q960 ${GY - 220} 1540 ${GY - 30}L1540 ${GY - 6}Q960 ${GY - 190} 380 ${GY - 6}Z`, C.near);
      for (let i = 0; i < 12; i++) { const x = 420 + i * 92; s += rect(x, GY - 170 + Math.abs(i - 5.5) * 20, 8, 60, C.near); }
      s += line(400, GY - 100, 1520, GY - 100, C.near, 5) + rect(398, GY - 280, 10, 260, C.near) + circle(403, GY - 296, 12, C.amber); return s; },
    foreground: () => grass(1173, H, 0, 440, 100, 220, C.front, 12) + grass(1174, H, 1480, W, 100, 220, C.front, 12),
    fog: [{ y: 780, h: 260, op: 0.5 }], lights: [{ x: 403, y: GY - 296, r: 300, flicker: 0.4 }], shadows: [{ x: 380, w: 1160, len: 100 }],
    anchors: { bridge_center: [960, GY - 130], torch_post: [403, GY], riverbank: [200, GY] } }),
  L('LOC-0037', 'beringin-angker', ['beringin keramat', 'beringin angker', 'beringin raksasa'], 'Beringin Angker', 'spiritual-places', 59, 'Beringin raksasa berakar gantung dengan kain putih terikat di batang, sesajen dan dupa di akarnya.', {
    sky: { ...NIGHT, moon: { x: 1600, y: 160, r: 52 }, stars: 70 },
    distant: () => mtn(1181, 710),
    background: () => ridge(1182, 800, 40, C.mid),
    main: () => { let s = rect(0, GY, W, H - GY, C.near) + poly([[820, GY], [880, GY - 420], [1040, GY - 420], [1100, GY]], C.near) + ellipse(960, GY - 460, 520, 190, C.near) + ellipse(560, GY - 400, 260, 110, C.near) + ellipse(1380, GY - 400, 260, 110, C.near);
      for (let i = 0; i < 18; i++) s += line(500 + i * 56, GY - 360, 500 + i * 56 + (i % 3) * 8, GY - 100 - (i % 4) * 40, C.near, 4);
      s += rect(930, GY - 220, 64, 130, C.pale2 ?? '#cfc2a6', 0.7) + ellipse(960, GY + 4, 90, 12, C.mid) + circle(900, GY - 6, 5, C.amber) + circle(1020, GY - 6, 5, C.amber); return s; },
    foreground: () => grass(1183, H, 0, W, 50, 120, C.front, 14),
    fog: [{ y: 720, h: 260, op: 0.45 }], lights: [{ x: 960, y: GY - 6, r: 200, flicker: 0.6 }], shadows: [{ x: 700, w: 520, len: -160 }],
    anchors: { tree_base: [960, GY], altar: [960, GY], tree_left: [600, GY] } }),
  L('LOC-0038', 'gua-batu', ['gua batu', 'goa gelap', 'gua gelap', 'gua keramat'], 'Mulut Gua Batu', 'caves-mountains', 60, 'Mulut gua menganga di tebing batu, akar menjuntai, stalaktit di langit-langit, dan kegelapan pekat di dalamnya.', {
    sky: { ...NIGHT, moon: { x: 1700, y: 130, r: 46 }, stars: 50 },
    distant: () => ridge(1191, 640, 140, C.far),
    background: () => poly([[0, 880], [0, 360], [380, 180], [900, 300], [1500, 160], [1920, 340], [1920, 880]], C.mid),
    main: () => { let s = rect(0, GY, W, H - GY, C.near) + poly([[0, GY], [0, 300], [420, 140], [760, 330], [1160, 330], [1500, 120], [1920, 300], [1920, GY]], C.near) + path(`M640 ${GY}Q640 340 960 320Q1280 340 1280 ${GY}Z`, '#050302');
      for (let i = 0; i < 8; i++) s += poly([[700 + i * 70, 350], [716 + i * 70, 350 + 50 + (i % 3) * 30], [732 + i * 70, 350]], C.near);
      for (let i = 0; i < 6; i++) s += line(560 + i * 150, 250, 560 + i * 150 + 10, 420 + (i % 3) * 40, C.mid, 4); return s; },
    foreground: () => poly([[0, H], [0, 900], [160, 860], [320, H]], C.front) + poly([[1920, H], [1920, 900], [1700, 870], [1560, H]], C.front) + grass(1192, H, 320, 1560, 20, 60, C.front, 18),
    fog: [{ y: 760, h: 240, op: 0.4 }], lights: [{ x: 960, y: GY - 200, r: 260, color: '#5a3515', flicker: 0.5 }], shadows: [{ x: 620, w: 680, len: 100 }],
    anchors: { cave_mouth: [960, GY], rock_left: [200, GY], rock_right: [1700, GY] } }),
  L('LOC-0039', 'dermaga-kayu', ['dermaga kayu', 'pelabuhan kecil', 'tambatan perahu', 'dermaga tua'], 'Dermaga Kayu', 'coastal', 61, 'Dermaga kayu memanjang ke laut hitam, perahu tertambat, tiang-tiang miring, dan lampu tunggal di ujungnya.', {
    sky: { ...NIGHT, moon: { x: 1500, y: 190, r: 62 }, stars: 95, clouds: 2 },
    distant: () => rect(0, 760, W, 320, '#120a05', 0.9) + ridge(1201, 740, 30, C.far),
    background: () => rect(0, 800, W, 280, '#0d0704', 0.9) + Array.from({ length: 10 }, (_, i) => line(40 + i * 190, 820 + (i % 3) * 30, 140 + i * 190, 820 + (i % 3) * 30, C.mid, 3, 0.6)).join(''),
    main: () => { let s = rect(0, GY - 24, W, 24, C.near); for (let x = 60; x < W; x += 150) s += rect(x, GY, 14, 200, C.near);
      s += poly([[1180, GY - 24], [1360, GY - 24], [1320, GY + 40], [1220, GY + 40]], C.near) + line(1270, GY - 24, 1270, GY - 130, C.near, 4) + rect(1760, GY - 260, 8, 240, C.near) + circle(1764, GY - 276, 13, C.amber); return s; },
    foreground: () => poly([[0, H], [0, 960], [200, 1000], [380, H]], C.front) + Array.from({ length: 8 }, (_, i) => ellipse(500 + i * 170, H - 20, 120, 16, C.front, 0.8)).join(''),
    fog: [{ y: 780, h: 220, op: 0.45 }], lights: [{ x: 1764, y: GY - 276, r: 340, flicker: 0.5 }], shadows: [{ x: 0, w: W, len: 60 }],
    anchors: { pier_end: [1700, GY - 24], boat: [1270, GY - 24], lamp: [1764, GY - 276] } }),
  L('LOC-0040', 'dapur-tua', ['dapur tua', 'dapur rumah', 'ruang dapur', 'dapur jawa'], 'Dapur Tua', 'interiors', 62, 'Dapur berdinding papan hitam jelaga dengan tungku menyala redup, rak piring, dan gentong air.', {
    sky: room('w3', '#2a190c'),
    distant: () => rect(1300, 260, 300, 360, C.near) + rect(1316, 276, 268, 328, '#161d2a') + line(1450, 276, 1450, 604, C.near, 6),
    background: () => rect(140, 240, 420, 14, C.mid) + rect(140, 380, 420, 14, C.mid) + Array.from({ length: 7 }, (_, i) => ellipse(180 + i * 56, 232, 22, 8, C.mid)).join('') + Array.from({ length: 6 }, (_, i) => rect(170 + i * 64, 330, 40, 50, C.mid, 0.8)).join(''),
    main: () => { let s = rect(0, GY, W, H - GY, C.near) + rect(620, GY - 160, 360, 160, C.near) + rect(640, GY - 120, 100, 80, '#0a0604') + circle(690, GY - 84, 20, C.amber, 0.7) + rect(900, GY - 240, 60, 90, C.near);
      s += ellipse(1160, GY - 70, 70, 70, C.near) + rect(1100, GY - 150, 120, 18, C.near) + rect(1560, GY - 130, 240, 130, C.near) + rect(1560, GY - 140, 240, 14, C.mid); return s; },
    foreground: () => rect(40, H - 180, 14, 180, C.front) + rect(40, H - 190, 260, 14, C.front) + ellipse(200, H - 10, 220, 60, C.front),
    fog: [{ y: 700, h: 200, op: 0.2 }], lights: [{ x: 690, y: GY - 84, r: 400, flicker: 0.8 }], beams: [{ x: 1450, top: 276, topW: 160, bottomW: 400, h: 600, color: '#8fa0b8' }], shadows: [{ x: 620, w: 360, len: 180 }],
    anchors: { hearth: [690, GY], table: [1230, GY], window: [1450, 440] } }),
  L('LOC-0041', 'jalan-raya-sepi', ['jalan raya sepi', 'tikungan jalan', 'jalan sepi', 'jalan lintas'], 'Jalan Raya Sepi', 'roads-transport', 63, 'Jalan aspal lengang dengan garis putus pudar, tiang listrik berjajar, dan tikungan yang hilang dalam kabut.', {
    sky: { ...NIGHT, moon: { x: 300, y: 170, r: 54 }, stars: 80 },
    distant: () => mtn(1211, 700) + tree(1400, 720, 240, C.far, 3),
    background: () => ridge(1212, 800, 40, C.mid) + Array.from({ length: 7 }, (_, i) => rect(100 + i * 290, 560, 6, 300, C.mid) + rect(70 + i * 290, 580, 66, 4, C.mid)).join(''),
    main: () => { let s = rect(0, GY, W, H - GY, C.near) + poly([[0, H], [1920, H], [1920, GY + 20], [0, GY + 20]], '#1c130b'); for (let x = 40; x < W; x += 200) s += rect(x, GY + 120, 110, 8, C.amber, 0.25);
      s += rect(1500, GY - 380, 10, 380, C.near) + rect(1470, GY - 360, 70, 6, C.near) + rect(240, GY - 330, 10, 330, C.near) + rect(215, GY - 312, 60, 5, C.near); return s; },
    foreground: () => grass(1213, 960, 0, W, 40, 110, C.front, 14),
    fog: [{ y: 700, h: 280, op: 0.45 }], lights: [{ x: 300, y: 190, r: 420, color: C.moon }], shadows: [{ x: 240, w: 20, len: 160 }],
    anchors: { road_center: [960, GY + 80], pole: [1505, GY], roadside: [120, GY] } }),
  L('LOC-0042', 'alam-gaib', ['dunia gaib', 'dimensi lain', 'alam lain', 'alam kegelapan'], 'Alam Gaib', 'fantasy-horror', 64, 'Dataran hampa berkabut merah dengan pohon-pohon tak berdaun, bulan membesar, dan siluet bangunan melayang di kejauhan.', {
    sky: { top: '#12060a', bottom: '#5a1a12', moon: { x: 960, y: 300, r: 150 }, stars: 40, clouds: 4 },
    distant: () => poly([[200, 640], [300, 520], [360, 640]], C.far) + poly([[1400, 600], [1500, 470], [1560, 600]], C.far) + rect(760, 560, 120, 60, C.far, 0.8),
    background: () => ridge(1221, 800, 50, C.mid) + deadTree(300, 820, 360, C.mid, 14) + deadTree(1600, 820, 380, C.mid, 15),
    main: () => { let s = rect(0, GY, W, H - GY, C.near) + ellipse(960, GY + 40, 700, 40, C.mid); for (let i = 0; i < 12; i++) s += ellipse(160 + i * 150, GY + 24 + (i % 3) * 10, 40, 8, C.mid, 0.8); return s + deadTree(560, GY, 460, C.near, 16) + deadTree(1380, GY, 500, C.near, 17); },
    foreground: () => grass(1222, H, 0, W, 30, 80, C.front, 20),
    fog: [{ y: 600, h: 380, op: 0.5 }, { y: 800, h: 200, op: 0.45 }], lights: [{ x: 960, y: 300, r: 640, color: '#8a2a1a' }], shadows: [{ x: 560, w: 100, len: 200 }],
    anchors: { plain_center: [960, GY], dead_tree_left: [560, GY], dead_tree_right: [1380, GY] } }),
];
