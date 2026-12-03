// Lokasi batch 2 (14 lokasi, satu tambahan per kategori). Semua versi malam.
import { W, H, GY, C, rect, poly, path, circle, ellipse, stroke, line, rng, ridge, leaf, tree, deadTree, palm, bamboo, grass, stiltHouse, win } from './svg.mjs';
const NIGHT = { top: C.sky0, bottom: C.sky2 };
const room = (id, seedHue) => ({ defs: `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a0e07"/><stop offset="1" stop-color="${seedHue}"/></linearGradient>`,
  svg: `<rect width="1920" height="1080" fill="url(#${id})"/>` + Array.from({ length: 48 }, (_, i) => rect(i * 40, 0, 4, GY, i % 2 ? '#3a2412' : '#120a05', 0.6)).join('') });

export const LOCATIONS_C = [
  { id: 'LOC-0015', slug: 'gerbang-desa', keywords: ['gerbang desa', 'gapura desa', 'gapura', 'pintu masuk desa'], name: 'Gerbang Desa', category: 'villages', seed: 31, time: 'malam',
    desc: 'Gapura batu berundak dengan dua lentera di batas desa, pagar bambu di kedua sisi, dan jalan tanah yang menghilang ke dalam gelap.',
    sky: { ...NIGHT, moon: { x: 1500, y: 200, r: 58 }, stars: 80, clouds: 2 },
    distant: () => ridge(41, 680, 110, C.far) + tree(280, 700, 300, C.far, 4) + tree(1640, 700, 260, C.far, 5),
    background: () => { const r = rng(42); let s = ridge(43, 790, 50, C.mid); for (let i = 0; i < 8; i++) { const x = 60 + i * 240 + r() * 40; s += rect(x, 770, 80, 40, C.mid) + poly([[x - 8, 772], [x + 40, 730], [x + 88, 772]], C.mid); } return s; },
    main: () => { let s = rect(0, GY, W, H - GY, C.near) + poly([[700, H], [1220, H], [1080, GY], [840, GY]], C.mid);
      for (const x of [620, 1240]) s += rect(x, GY - 380, 60, 380, C.near) + rect(x - 14, GY - 404, 88, 26, C.near) + poly([[x - 8, GY - 404], [x + 30, GY - 474], [x + 68, GY - 404]], C.near) + rect(x - 10, GY - 34, 80, 34, C.near);
      s += rect(600, GY - 340, 740, 30, C.near) + poly([[590, GY - 340], [960, GY - 430], [1350, GY - 340]], C.near);
      for (const x of [650, 1270]) s += line(x, GY - 310, x, GY - 270, C.near, 3) + circle(x, GY - 256, 12, C.amber);
      for (let x = 60; x < 580; x += 34) s += rect(x, GY - 110 - (x % 3) * 8, 10, 110 + (x % 3) * 8, C.near);
      for (let x = 1330; x < 1880; x += 34) s += rect(x, GY - 110 - (x % 3) * 8, 10, 110 + (x % 3) * 8, C.near);
      return s + rect(40, GY - 70, 540, 8, C.near) + rect(1330, GY - 70, 550, 8, C.near); },
    foreground: () => grass(61, H, 0, W, 60, 140, C.front, 16) + palm(90, H + 20, 520, C.front, 8),
    fog: [{ y: 720, h: 260, op: 0.4 }, { y: 520, h: 160, op: 0.18 }],
    lights: [{ x: 650, y: GY - 256, r: 260, flicker: 0.35 }, { x: 1270, y: GY - 256, r: 260, flicker: 0.35 }],
    shadows: [{ x: 620, w: 720, len: 160 }],
    anchors: { gate_center: [960, GY], gate_left: [650, GY], gate_right: [1270, GY] } },

  { id: 'LOC-0016', slug: 'gubuk-reyot', keywords: ['gubuk reyot', 'gubuk', 'pondok', 'rumah kayu', 'rumah bambu'], name: 'Gubuk Reyot di Pinggir Hutan', category: 'traditional-houses', seed: 32, time: 'malam',
    desc: 'Gubuk kayu beratap rumbia miring dengan pintu bercahaya redup, tumpukan kayu bakar, dan pepohonan rapat di belakangnya.',
    sky: { ...NIGHT, moon: { x: 400, y: 170, r: 50, phase: 'crescent' }, stars: 70 },
    distant: () => { const r = rng(51); let s = ridge(52, 700, 80, C.far); for (let i = 0; i < 9; i++) s += tree(100 + i * 210 + r() * 60, 720, 260 + r() * 100, C.far, 10 + i); return s; },
    background: () => { const r = rng(53); let s = ''; for (let i = 0; i < 8; i++) s += tree(60 + i * 250 + r() * 80, 800, 380 + r() * 120, C.mid, 20 + i); return s + rect(0, 780, W, 120, C.mid); },
    main: () => { let s = rect(0, GY, W, H - GY, C.near) + rect(640, GY - 230, 520, 230, C.near) + poly([[590, GY - 226], [900, GY - 400], [1220, GY - 206]], C.near);
      for (let i = 0; i < 9; i++) s += line(620 + i * 70, GY - 224 - i * 6, 640 + i * 68, GY - 196, C.mid, 3);
      s += rect(850, GY - 160, 100, 160, C.amber, 0.5) + rect(846, GY - 164, 8, 164, C.near) + rect(946, GY - 164, 8, 164, C.near) + rect(1020, GY - 170, 70, 60, C.amber, 0.3) + rect(660, GY - 12, 90, 12, C.near);
      for (let i = 0; i < 5; i++) s += rect(1220 + (i % 2) * 8, GY - 20 * (i + 1), 150 - (i % 2) * 20, 20, C.near);
      return s + rect(1500, GY - 100, 160, 16, C.near) + rect(1520, GY - 100, 12, 100, C.near) + rect(1630, GY - 100, 12, 100, C.near); },
    foreground: () => grass(71, H, 0, W, 50, 120, C.front, 15) + tree(1840, H + 40, 640, C.front, 9),
    fog: [{ y: 760, h: 220, op: 0.35 }],
    lights: [{ x: 900, y: GY - 80, r: 330, flicker: 0.5 }],
    shadows: [{ x: 640, w: 520, len: -170 }],
    anchors: { hut_door: [900, GY], woodpile: [1290, GY], bench: [1580, GY] } },

  { id: 'LOC-0017', slug: 'hutan-jati', keywords: ['hutan jati', 'jati', 'hutan lebat', 'rimba', 'tengah hutan'], name: 'Hutan Jati Berkabut', category: 'forests', seed: 33, time: 'malam',
    desc: 'Batang jati tinggi dan lurus berjajar dalam kabut, daun kering di tanah, dan balok kayu tumbang melintang di jalan setapak.',
    sky: { ...NIGHT, moon: { x: 1100, y: 130, r: 56 }, stars: 30 },
    distant: () => { const r = rng(81); let s = ''; for (let i = 0; i < 40; i++) s += rect(r() * W, 300, 10 + r() * 8, 460, C.far); return s + ridge(82, 780, 40, C.far); },
    background: () => { const r = rng(83); let s = ''; for (let i = 0; i < 18; i++) { const x = r() * W; s += rect(x, 120, 22 + r() * 12, 680, C.mid) + ellipse(x + 14, 130, 120 + r() * 60, 40, C.mid, 0.9); } return s; },
    main: () => { let s = rect(0, GY, W, H - GY, C.near) + poly([[780, H], [1120, H], [1020, GY + 10], [900, GY + 10]], C.mid);
      for (const x of [140, 330, 1560, 1720]) s += rect(x, 0, 60, GY + 20, C.near) + ellipse(x + 30, 10, 190, 60, C.near);
      s += stroke(`M560 ${GY + 30}L1340 ${GY + 42}`, C.near, 34) + circle(560, GY + 30, 17, C.mid) + circle(1340, GY + 42, 17, C.mid);
      for (let i = 0; i < 40; i++) s += ellipse(100 + i * 46, GY + 10 + (i % 4) * 6, 12, 4, C.mid, 0.8);
      return s; },
    foreground: () => rect(20, 0, 90, H, C.front) + rect(1840, 0, 80, H, C.front) + grass(91, H, 100, 1840, 30, 90, C.front, 18),
    fog: [{ y: 560, h: 380, op: 0.55 }, { y: 260, h: 240, op: 0.3 }],
    lights: [{ x: 1100, y: 150, r: 460, color: C.moon }], beams: [{ x: 1100, top: 130, topW: 70, bottomW: 480, h: 750 }],
    shadows: [{ x: 140, w: 60, len: 240 }, { x: 1560, w: 60, len: -240 }],
    anchors: { path_center: [960, GY], fallen_log: [950, GY + 36], tree_left: [170, GY] } },

  { id: 'LOC-0018', slug: 'makam-keramat', keywords: ['makam keramat', 'pesarean', 'kuburan tua', 'bukit makam', 'cungkup'], name: 'Makam Keramat di Bukit', category: 'cemeteries', seed: 34, time: 'malam',
    desc: 'Cungkup kecil beratap tumpang di puncak bukit dengan anak tangga batu, pohon kamboja, dan dupa yang masih berasap.',
    sky: { ...NIGHT, moon: { x: 1600, y: 180, r: 64 }, stars: 85, clouds: 3 },
    distant: () => ridge(101, 640, 140, C.far) + ridge(102, 720, 70, C.far, 0.8),
    background: () => { let s = ridge(103, 790, 60, C.mid); for (const x of [200, 520, 1500, 1760]) s += tree(x, 800, 240, C.mid, 30 + (x % 7)); return s; },
    main: () => { let s = rect(0, GY, W, H - GY, C.near);
      for (let i = 0; i < 6; i++) s += rect(720 + i * 8, GY - 14 * (i + 1) + 14, 480 - i * 16, 14, C.near);
      s += rect(820, GY - 300, 280, 220, C.near) + poly([[780, GY - 300], [960, GY - 400], [1140, GY - 300]], C.near) + poly([[830, GY - 396], [960, GY - 470], [1090, GY - 396]], C.near) + rect(920, GY - 240, 80, 160, C.amber, 0.35);
      for (const [x, h] of [[240, 110], [380, 90], [520, 120], [1420, 100], [1560, 120], [1700, 90]]) s += poly([[x, GY], [x + 4, GY - h], [x + 40, GY - h - 8], [x + 44, GY]], C.near);
      s += line(960, GY - 100, 960, GY - 130, C.near, 3) + ellipse(960, GY - 136, 14, 5, C.amber, 0.5);
      return s + deadTree(110, GY, 360, C.near, 6, 5); },
    foreground: () => grass(111, H, 0, W, 40, 100, C.front, 14) + deadTree(1830, H + 10, 420, C.front, 7, 5),
    fog: [{ y: 740, h: 240, op: 0.4 }],
    lights: [{ x: 960, y: GY - 160, r: 260, flicker: 0.3 }, { x: 960, y: GY - 136, r: 90, flicker: 0.6 }],
    shadows: [{ x: 820, w: 280, len: 150 }],
    anchors: { shrine_door: [960, GY - 84], steps_bottom: [960, GY], grave_left: [380, GY] } },

  { id: 'LOC-0019', slug: 'pabrik-gula', keywords: ['pabrik gula', 'pabrik', 'pabrik tua', 'gudang', 'cerobong'], name: 'Pabrik Gula Terbengkalai', category: 'abandoned-buildings', seed: 35, time: 'malam',
    desc: 'Cerobong tinggi dan aula pabrik beratap bolong dengan jendela pecah; hanya satu jendela yang menyala samar. Rel lori berkarat di depannya.',
    sky: { ...NIGHT, moon: { x: 300, y: 220, r: 54 }, stars: 55, clouds: 4 },
    distant: () => ridge(121, 690, 100, C.far) + rect(1480, 220, 70, 500, C.far) + rect(1470, 210, 90, 24, C.far),
    background: () => { let s = ridge(122, 800, 40, C.mid); for (let i = 0; i < 6; i++) s += rect(100 + i * 300, 700, 140, 100, C.mid) + poly([[90 + i * 300, 702], [170 + i * 300, 660], [250 + i * 300, 702]], C.mid); return s; },
    main: () => { let s = rect(0, GY, W, H - GY, C.near) + rect(360, GY - 420, 900, 420, C.near) + poly([[330, GY - 420], [520, GY - 540], [800, GY - 470], [1000, GY - 560], [1290, GY - 420]], C.near);
      for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) s += rect(420 + i * 170, GY - 360 + j * 130, 70, 90, '#0a0604', 0.9);
      s += win(930, GY - 360, 60, 80, 0.55) + rect(1300, GY - 700, 90, 700, C.near) + rect(1288, GY - 716, 114, 28, C.near) + poly([[1500, GY], [1500, GY - 150], [1540, GY - 150], [1540, GY]], C.near);
      s += rect(0, GY + 10, W, 8, C.mid) + rect(0, GY + 36, W, 8, C.mid); for (let x = 20; x < W; x += 60) s += rect(x, GY + 6, 14, 42, C.mid);
      s += rect(1100, GY + 4 - 70, 160, 60, C.near) + circle(1130, GY - 2, 16, C.near) + circle(1230, GY - 2, 16, C.near);
      return s; },
    foreground: () => grass(131, H, 0, W, 40, 110, C.front, 16) + poly([[1700, H], [1760, H - 220], [1800, H - 200], [1840, H]], C.front) + rect(1720, H - 340, 16, 140, C.front),
    fog: [{ y: 700, h: 280, op: 0.4 }, { y: 400, h: 150, op: 0.15 }],
    lights: [{ x: 960, y: GY - 320, r: 190, flicker: 0.6 }],
    shadows: [{ x: 360, w: 900, len: 200 }],
    anchors: { factory_door: [800, GY], rail_track: [600, GY + 8], chimney_base: [1345, GY] } },

  { id: 'LOC-0020', slug: 'pos-ronda', keywords: ['pos ronda', 'pos kamling', 'gardu ronda', 'gardu', 'kentongan'], name: 'Pos Ronda', category: 'public-facilities', seed: 36, time: 'malam',
    desc: 'Pos ronda kayu berlantai tinggi dengan kentongan tergantung, lampu teplok, dan tikar di dalamnya; jalan desa lengang di depannya.',
    sky: { ...NIGHT, moon: { x: 1450, y: 160, r: 56 }, stars: 75, clouds: 2 },
    distant: () => ridge(141, 680, 110, C.far) + palm(260, 700, 300, C.far, 11) + palm(1700, 700, 280, C.far, 12),
    background: () => { const r = rng(143); let s = ridge(144, 790, 50, C.mid); for (let i = 0; i < 7; i++) { const x = 80 + i * 270 + r() * 40; s += rect(x, 765, 90, 45, C.mid) + poly([[x - 6, 767], [x + 45, 725], [x + 96, 767]], C.mid); } return s; },
    main: () => { let s = rect(0, GY, W, H - GY, C.near) + rect(0, GY + 20, W, 60, C.mid, 0.6);
      s += rect(700, GY - 200, 520, 16, C.near);
      for (const x of [710, 1190]) s += rect(x, GY - 200, 14, 200, C.near);
      for (const x of [716, 1196]) s += rect(x, GY - 440, 14, 240, C.near);
      s += poly([[670, GY - 440], [960, GY - 560], [1250, GY - 440]], C.near) + rect(724, GY - 340, 466, 12, C.near) + rect(760, GY - 205, 400, 8, C.mid);
      s += rect(1000, GY - 440, 6, 100, C.near) + ellipse(1003, GY - 340, 28, 20, C.near) + line(900, GY - 440, 900, GY - 400, C.near, 3) + circle(900, GY - 386, 10, C.amber) + rect(780, GY - 230, 360, 26, C.paper, 0.5);
      s += rect(520, GY - 80, 100, 10, C.near) + rect(530, GY - 80, 8, 80, C.near) + rect(600, GY - 80, 8, 80, C.near);
      return s; },
    foreground: () => grass(151, H, 0, W, 50, 130, C.front, 15) + palm(1840, H + 20, 560, C.front, 13),
    fog: [{ y: 740, h: 240, op: 0.35 }],
    lights: [{ x: 900, y: GY - 386, r: 320, flicker: 0.45 }],
    shadows: [{ x: 700, w: 520, len: -180 }],
    anchors: { post_floor: [960, GY - 200], post_steps: [960, GY], kentongan: [1003, GY - 340] } },

  { id: 'LOC-0021', slug: 'kebun-karet', keywords: ['kebun karet', 'kebun', 'perkebunan', 'kebun teh', 'ladang'], name: 'Kebun Karet Malam Hari', category: 'plantations', seed: 37, time: 'malam',
    desc: 'Barisan pohon karet bergaris sadapan dengan mangkuk penampung getah, jalan tanah di tengah, dan gubuk penjaga di kejauhan.',
    sky: { ...NIGHT, moon: { x: 900, y: 160, r: 52 }, stars: 50 },
    distant: () => { const r = rng(161); let s = ridge(162, 700, 90, C.far); for (let i = 0; i < 30; i++) s += rect(r() * W, 540, 7, 180, C.far); return s; },
    background: () => { let s = ''; for (let i = 0; i < 20; i++) { const x = 40 + i * 98 + (i % 3) * 12; s += rect(x, 460, 16, 340, C.mid) + ellipse(x + 8, 450, 70, 40, C.mid); } return s + rect(0, 790, W, 100, C.mid); },
    main: () => { let s = rect(0, GY, W, H - GY, C.near) + poly([[820, H], [1100, H], [1000, GY], [920, GY]], C.mid);
      for (const x of [180, 420, 640, 1280, 1520, 1740]) { s += poly([[x - 16, GY], [x - 10, 100], [x + 10, 100], [x + 16, GY]], C.near) + ellipse(x, 90, 150, 52, C.near);
        s += line(x - 10, GY - 260, x + 14, GY - 180, C.mid, 3) + ellipse(x + 14, GY - 176, 14, 6, C.mid); }
      return s; },
    foreground: () => grass(171, H, 0, W, 40, 100, C.front, 14) + rect(30, 0, 70, H, C.front),
    fog: [{ y: 640, h: 320, op: 0.5 }],
    lights: [{ x: 900, y: 180, r: 420, color: C.moon }], beams: [{ x: 900, top: 160, topW: 60, bottomW: 440, h: 720 }],
    shadows: [{ x: 180, w: 80, len: 200 }, { x: 1520, w: 80, len: -200 }],
    anchors: { path_center: [960, GY], row_left: [420, GY], row_right: [1520, GY] } },

  { id: 'LOC-0022', slug: 'telaga-angker', keywords: ['telaga', 'telaga angker', 'kolam tua', 'danau', 'tepi telaga'], name: 'Telaga Angker', category: 'waterways', seed: 38, time: 'malam',
    desc: 'Telaga tenang memantulkan bulan, dikelilingi alang-alang dan batu besar; sebuah perahu kecil terikat di tepinya.',
    sky: { ...NIGHT, moon: { x: 1300, y: 200, r: 66 }, stars: 90, clouds: 2 },
    distant: () => ridge(181, 600, 150, C.far) + ridge(182, 680, 80, C.far, 0.8),
    background: () => { let s = ridge(183, 740, 50, C.mid); s += rect(0, 740, W, 150, C.water); for (let i = 0; i < 12; i++) s += ellipse(1300 + (i - 6) * 8, 760 + i * 10, 150 - i * 8, 4, C.moon, 0.16); return s; },
    main: () => { let s = rect(0, GY + 20, W, H - GY - 20, C.near) + poly([[0, GY + 20], [0, GY - 60], [400, GY - 20], [700, GY + 20]], C.near) + poly([[1300, GY + 20], [1600, GY - 40], [1920, GY - 70], [1920, GY + 20]], C.near);
      s += ellipse(260, GY - 10, 130, 70, C.mid) + ellipse(1700, GY - 14, 150, 80, C.mid);
      s += poly([[900, GY + 20], [1100, GY + 20], [1160, GY - 10], [860, GY - 10]], C.near) + line(1000, GY - 10, 1000, GY - 90, C.near, 5);
      for (let i = 0; i < 24; i++) s += line(120 + i * 12 + (i % 2) * 400, GY + 10, 130 + i * 12 + (i % 2) * 400 + (i % 3) * 6, GY - 90 - (i % 5) * 14, C.near, 3);
      return s; },
    foreground: () => { let s = ''; for (let i = 0; i < 30; i++) s += line(1700 + i * 7, H, 1700 + i * 7 + (i % 3) * 10 - 10, H - 150 - (i % 7) * 18, C.front, 4); return s + grass(191, H, 0, 600, 60, 140, C.front, 12); },
    fog: [{ y: 700, h: 260, op: 0.5 }, { y: 560, h: 140, op: 0.25 }],
    lights: [{ x: 1300, y: 220, r: 440, color: C.moon }],
    shadows: [{ x: 250, w: 200, len: 120 }],
    anchors: { lakeshore: [960, GY], boat: [1000, GY - 10], rock_left: [260, GY - 40] } },

  { id: 'LOC-0023', slug: 'candi-runtuh', keywords: ['candi', 'reruntuhan candi', 'candi runtuh', 'punden', 'petilasan'], name: 'Candi Runtuh', category: 'spiritual-places', seed: 39, time: 'malam',
    desc: 'Reruntuhan candi batu berundak dengan arca tanpa kepala, akar pohon menjalar di dindingnya, dan sesajen berpendar di anak tangga.',
    sky: { ...NIGHT, moon: { x: 1550, y: 190, r: 62 }, stars: 95, clouds: 2 },
    distant: () => ridge(201, 650, 130, C.far) + poly([[300, 720], [420, 500], [540, 720]], C.far, 0.8),
    background: () => { let s = ridge(202, 790, 50, C.mid); for (const x of [150, 380, 1500, 1780]) s += tree(x, 800, 300, C.mid, 40 + (x % 9)); return s; },
    main: () => { let s = rect(0, GY, W, H - GY, C.near);
      for (let i = 0; i < 5; i++) s += rect(560 + i * 40, GY - 60 * (i + 1), 800 - i * 80, 60, C.near);
      s += rect(860, GY - 420, 200, 120, C.near) + poly([[840, GY - 420], [960, GY - 520], [1080, GY - 420]], C.near) + rect(920, GY - 340, 80, 60, '#0a0604', 0.9);
      for (const [x, y, w] of [[440, 40, 90], [1400, 56, 110], [1520, 30, 80]]) s += rect(x, GY - y, w, y, C.near) + rect(x + 10, GY - y - 24, w - 30, 24, C.near);
      s += rect(300, GY - 150, 60, 150, C.near) + ellipse(330, GY - 150, 34, 18, C.near) + rect(1660, GY - 210, 70, 210, C.near) + rect(1650, GY - 226, 90, 18, C.near);
      s += stroke(`M1000 ${GY - 60}Q1040 ${GY - 160} 1010 ${GY - 260}`, C.mid, 10) + stroke(`M880 ${GY - 120}Q840 ${GY - 220} 870 ${GY - 330}`, C.mid, 8);
      for (const x of [880, 960, 1040]) s += circle(x, GY - 66, 8, C.amber, 0.8) + ellipse(x, GY - 62, 18, 6, C.amber, 0.25);
      return s; },
    foreground: () => grass(211, H, 0, W, 40, 100, C.front, 14) + deadTree(80, H + 20, 520, C.front, 21, 5),
    fog: [{ y: 740, h: 250, op: 0.4 }],
    lights: [{ x: 960, y: GY - 66, r: 300, flicker: 0.5 }],
    shadows: [{ x: 560, w: 800, len: 140 }],
    anchors: { altar: [960, GY - 300], steps_bottom: [960, GY], statue: [330, GY] } },

  { id: 'LOC-0024', slug: 'lereng-gunung', keywords: ['lereng gunung', 'lereng', 'jurang', 'tebing', 'jalan pendakian'], name: 'Lereng Gunung Gelap', category: 'caves-mountains', seed: 40, time: 'malam',
    desc: 'Jalan setapak sempit di lereng curam dengan jurang di satu sisi, batu besar berserakan, dan pohon mati di tepi tebing.',
    sky: { ...NIGHT, moon: { x: 400, y: 160, r: 60 }, stars: 110, clouds: 3 },
    distant: () => poly([[0, 760], [260, 380], [520, 600], [840, 260], [1180, 560], [1500, 340], [1920, 640], [1920, H], [0, H]], C.far) + ridge(221, 760, 80, C.far, 0.8),
    background: () => poly([[0, 800], [380, 560], [760, 720], [1180, 520], [1560, 700], [1920, 600], [1920, H], [0, H]], C.mid),
    main: () => { let s = poly([[0, H], [0, GY - 30], [500, GY - 10], [1100, GY + 10], [1920, GY - 40], [1920, H]], C.near);
      s += poly([[1250, GY + 20], [1920, GY - 30], [1920, 300], [1700, 480], [1480, 640], [1340, 800]], C.near);
      for (const [x, y, r] of [[300, GY - 20, 70], [620, GY - 12, 50], [1000, GY + 4, 64]]) s += ellipse(x, y, r * 1.3, r * 0.8, C.mid);
      return s + deadTree(1580, 560, 330, C.near, 31, 5); },
    foreground: () => poly([[0, H], [0, H - 140], [200, H - 90], [320, H]], C.front) + ellipse(1700, H - 20, 220, 90, C.front) + grass(231, H, 400, 1500, 30, 80, C.front, 18),
    fog: [{ y: 700, h: 300, op: 0.5 }, { y: 420, h: 220, op: 0.3 }],
    lights: [{ x: 400, y: 180, r: 420, color: C.moon }],
    shadows: [{ x: 1250, w: 600, len: -120 }],
    anchors: { trail_center: [900, GY], cliff_edge: [1280, GY + 10], boulder: [620, GY - 12] } },

  { id: 'LOC-0025', slug: 'pantai-karang', keywords: ['pantai karang', 'tepi pantai', 'karang', 'bibir pantai', 'bangkai kapal'], name: 'Pantai Karang Malam', category: 'coastal', seed: 41, time: 'malam',
    desc: 'Pantai berkarang tajam dengan ombak memecah, bangkai perahu kayu setengah terkubur pasir, dan cahaya mercusuar jauh di kejauhan.',
    sky: { ...NIGHT, moon: { x: 1450, y: 200, r: 60, phase: 'crescent' }, stars: 100, clouds: 2 },
    distant: () => rect(0, 620, W, 300, C.far) + rect(300, 470, 40, 150, C.far) + poly([[290, 470], [320, 430], [350, 470]], C.far),
    background: () => { let s = rect(0, 700, W, 190, C.water); for (let i = 0; i < 14; i++) s += stroke(`M${i * 150} ${730 + (i % 3) * 30}q40 -16 80 0t80 0`, C.far, 4, 0.6); return s; },
    main: () => { let s = poly([[0, H], [0, GY - 20], [600, GY], [1300, GY + 8], [1920, GY - 6], [1920, H]], C.near);
      for (const [x, y, r] of [[200, GY - 10, 90], [420, GY - 4, 60], [1550, GY - 6, 110], [1750, GY, 70]]) s += poly([[x - r, GY + 10], [x - r * 0.5, y - r * 1.1], [x + r * 0.2, y - r * 1.5], [x + r, GY + 10]], C.mid);
      s += poly([[900, GY + 6], [960, GY - 120], [1080, GY - 150], [1240, GY - 60], [1280, GY + 6]], C.near) + line(1040, GY - 140, 1060, GY - 280, C.near, 8) + line(1120, GY - 130, 1100, GY - 240, C.near, 6);
      for (let i = 0; i < 6; i++) s += line(940 + i * 52, GY - 30 - i * 6, 950 + i * 52, GY + 4, C.mid, 4);
      return s; },
    foreground: () => poly([[0, H], [0, H - 90], [300, H - 50], [600, H]], C.front) + poly([[1400, H], [1700, H - 100], [1920, H - 60], [1920, H]], C.front),
    fog: [{ y: 690, h: 220, op: 0.4 }],
    lights: [{ x: 320, y: 440, r: 220, color: C.amber, flicker: 0.1 }, { x: 1450, y: 220, r: 380, color: C.moon }],
    shadows: [{ x: 900, w: 380, len: 140 }],
    anchors: { shore: [960, GY + 20], wreck: [1090, GY - 20], rocks: [200, GY] } },

  { id: 'LOC-0026', slug: 'kamar-tidur-tua', keywords: ['kamar tidur', 'kamar', 'ruang tidur', 'kelambu', 'kamar tua'], name: 'Kamar Tidur Tua', category: 'interiors', seed: 42, time: 'malam',
    desc: 'Kamar berdinding papan dengan dipan berkelambu, lemari kayu, jendela terbuka yang meneteskan cahaya bulan, dan lampu teplok di meja.',
    sky: room('w2', '#2a190c'),
    distant: () => rect(1260, 240, 340, 420, C.near) + rect(1276, 256, 308, 388, '#161d2a') + line(1430, 256, 1430, 644, C.near, 6) + line(1276, 450, 1584, 450, C.near, 6),
    background: () => rect(140, 180, 300, 440, C.mid) + rect(160, 200, 260, 190, '#120a05', 0.7) + line(290, 200, 290, 620, C.mid, 4) + poly([[540, 160], [600, 150], [600, 330], [540, 330]], C.mid, 0.6),
    main: () => { let s = rect(0, GY, W, H - GY, C.near) + rect(520, GY - 150, 520, 150, C.near) + rect(520, GY - 180, 520, 40, C.mid) + rect(520, GY - 520, 14, 370, C.near) + rect(1026, GY - 520, 14, 370, C.near) + rect(510, GY - 530, 540, 14, C.near);
      s += poly([[524, GY - 520], [1036, GY - 520], [1090, GY - 170], [470, GY - 170]], C.mid, 0.45);
      s += rect(1100, GY - 90, 120, 90, C.near) + rect(1130, GY - 120, 60, 30, C.near) + line(1160, GY - 122, 1160, GY - 150, C.near, 3) + circle(1160, GY - 164, 12, C.amber);
      s += rect(1640, GY - 470, 220, 470, C.near) + rect(1660, GY - 450, 80, 420, C.mid, 0.6) + rect(1760, GY - 450, 80, 420, C.mid, 0.6);
      return s; },
    foreground: () => ellipse(140, H - 30, 220, 80, C.front) + rect(60, H - 200, 12, 200, C.front) + rect(60, H - 210, 220, 12, C.front) + rect(260, H - 210, 12, 210, C.front),
    fog: [{ y: 700, h: 200, op: 0.15 }],
    lights: [{ x: 1160, y: GY - 164, r: 420, flicker: 0.5 }], beams: [{ x: 1430, top: 256, topW: 200, bottomW: 440, h: 620, color: '#8fa0b8' }],
    shadows: [{ x: 520, w: 520, len: 200 }],
    anchors: { bed: [780, GY - 150], window: [1430, 450], lamp_table: [1160, GY - 90], wardrobe: [1750, GY] } },

  { id: 'LOC-0027', slug: 'rel-kereta', keywords: ['rel kereta', 'stasiun', 'stasiun tua', 'perlintasan kereta', 'rel'], name: 'Rel Kereta Sepi', category: 'roads-transport', seed: 43, time: 'malam',
    desc: 'Rel kereta lurus menembus gelap, tiang sinyal dengan lampu amber, papan nama stasiun kecil, dan tiang telegraf bergaris kabel.',
    sky: { ...NIGHT, moon: { x: 300, y: 170, r: 56 }, stars: 85, clouds: 3 },
    distant: () => ridge(241, 680, 120, C.far) + rect(1400, 560, 220, 130, C.far) + poly([[1380, 562], [1510, 510], [1640, 562]], C.far),
    background: () => { let s = ridge(242, 790, 50, C.mid); for (let i = 0; i < 6; i++) s += palm(100 + i * 330, 800, 200 + (i % 2) * 60, C.mid, 50 + i); return s; },
    main: () => { let s = rect(0, GY, W, H - GY, C.near) + rect(0, GY - 6, W, 8, C.mid);
      for (let x = 0; x < W; x += 46) s += rect(x, GY + 8, 30, 26, C.mid); s += rect(0, GY + 20, W, 6, C.near) + rect(0, GY + 50, W, 6, C.near);
      for (const x of [260, 900, 1580]) s += rect(x, GY - 480, 14, 480, C.near) + rect(x - 60, GY - 480, 134, 10, C.near) + rect(x - 40, GY - 440, 94, 8, C.near);
      s += line(200, GY - 476, 1640, GY - 476, C.near, 2) + line(200, GY - 436, 1640, GY - 436, C.near, 2);
      s += rect(1200, GY - 340, 12, 340, C.near) + rect(1170, GY - 360, 70, 40, C.near) + circle(1190, GY - 340, 10, C.ember) + circle(1220, GY - 340, 10, C.amber, 0.3);
      s += rect(1400, GY - 160, 8, 160, C.near) + rect(1560, GY - 160, 8, 160, C.near) + rect(1380, GY - 200, 208, 44, C.near) + rect(1396, GY - 192, 176, 28, C.paper, 0.35);
      return s; },
    foreground: () => grass(251, H, 0, W, 40, 100, C.front, 14) + rect(0, H - 40, W, 40, C.front),
    fog: [{ y: 740, h: 240, op: 0.35 }],
    lights: [{ x: 1190, y: GY - 340, r: 260, color: C.ember, flicker: 0.3 }, { x: 1480, y: GY - 178, r: 120, flicker: 0.2 }],
    shadows: [{ x: 1380, w: 210, len: -100 }],
    anchors: { track_center: [960, GY], signal: [1206, GY], station_sign: [1480, GY] } },

  { id: 'LOC-0028', slug: 'pasar-malam-gaib', keywords: ['pasar malam', 'pasar gaib', 'pasar setan', 'pasar hantu', 'lapak'], name: 'Pasar Malam Gaib', category: 'fantasy-horror', seed: 44, time: 'malam',
    desc: 'Deretan lapak berkain dengan lentera merah dan jingga menyala tanpa penjual, tali bendera lusuh, dan kabut tebal; tak ada satu pun orang terlihat.',
    sky: { ...NIGHT, moon: { x: 1000, y: 140, r: 70 }, stars: 60, clouds: 5 },
    distant: () => ridge(261, 650, 120, C.far) + poly([[200, 720], [300, 520], [400, 720]], C.far, 0.7) + poly([[1500, 720], [1620, 500], [1740, 720]], C.far, 0.7),
    background: () => { let s = ridge(262, 790, 50, C.mid); for (let i = 0; i < 9; i++) s += circle(120 + i * 210, 560 + (i % 3) * 30, 14, C.ember, 0.55) + line(120 + i * 210, 500, 120 + i * 210, 546 + (i % 3) * 30, C.mid, 2); return s; },
    main: () => { let s = rect(0, GY, W, H - GY, C.near);
      for (const x of [140, 560, 980, 1400]) { s += rect(x, GY - 200, 10, 200, C.near) + rect(x + 250, GY - 200, 10, 200, C.near) + poly([[x - 30, GY - 196], [x + 130, GY - 270], [x + 290, GY - 196]], C.near) + rect(x, GY - 90, 260, 14, C.near) + rect(x + 20, GY - 80, 220, 80, C.mid);
        s += line(x + 130, GY - 190, x + 130, GY - 160, C.near, 3) + circle(x + 130, GY - 148, 13, x % 2 ? C.ember : C.amber) + circle(x + 60, GY - 112, 7, C.amber, 0.9) + circle(x + 200, GY - 112, 7, C.amber, 0.9); }
      s += line(0, GY - 330, W, GY - 300, C.near, 3); for (let i = 0; i < 22; i++) s += poly([[40 + i * 86, GY - 330 + i * 1.4], [60 + i * 86, GY - 330 + i * 1.4], [50 + i * 86, GY - 290 + i * 1.4]], i % 2 ? C.ember : C.near, 0.8);
      return s; },
    foreground: () => grass(271, H, 0, W, 30, 80, C.front, 16) + rect(0, H - 30, W, 30, C.front),
    fog: [{ y: 640, h: 340, op: 0.55 }, { y: 420, h: 200, op: 0.3 }],
    lights: [{ x: 270, y: GY - 148, r: 220, flicker: 0.5 }, { x: 690, y: GY - 148, r: 220, flicker: 0.5, color: C.ember }, { x: 1110, y: GY - 148, r: 220, flicker: 0.5 }, { x: 1530, y: GY - 148, r: 220, flicker: 0.5, color: C.ember }],
    shadows: [{ x: 140, w: 1400, len: 90 }],
    anchors: { stall_1: [270, GY], stall_2: [690, GY], stall_3: [1110, GY], stall_4: [1530, GY] } },
];
