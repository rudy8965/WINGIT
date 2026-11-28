// Lokasi batch 1, bagian A (7 dari 14).
import { W, H, GY, C, rect, poly, path, circle, ellipse, stroke, line, rng, ridge, leaf, tree, deadTree, palm, bamboo, grass, stiltHouse, win } from './svg.mjs';
const NIGHT = { top: C.sky0, bottom: C.sky2 };

export const LOCATIONS_A = [
  { id: 'LOC-0001', slug: 'desa-terpencil', keywords: ['desa', 'kampung', 'perkampungan', 'dusun', 'warung', 'rumah panggung'], name: 'Desa Terpencil', category: 'villages', seed: 11, time: 'malam',
    desc: 'Jalan setapak tanah di antara rumah panggung bambu, warung dengan lentera, dan kebun kelapa; gunung gelap di kejauhan.',
    sky: { ...NIGHT, moon: { x: 1480, y: 210, r: 66 }, stars: 70, clouds: 3 },
    distant: () => ridge(11, 650, 130, C.far) + poly([[300, 700], [640, 340], [940, 700]], C.far, 0.85),
    background: () => { const r = rng(21); let s = ridge(23, 780, 60, C.mid); for (let i = 0; i < 10; i++) { const x = 70 + i * 190 + r() * 40; s += rect(x, 760, 90, 46, C.mid) + poly([[x - 8, 762], [x + 45, 715], [x + 98, 762]], C.mid); if (i % 3 === 0) s += win(x + 30, 772, 14, 16); if (i % 2) s += palm(x + 130, 800, 150 + r() * 40, C.mid, 5 + i); } return s; },
    main: () => { let s = rect(0, GY, W, H - GY, C.near) + poly([[760, H], [1160, H], [1040, GY], [900, GY]], C.mid);
      s += stiltHouse(210, GY, 310, 140, 120, C.near, [[50, 40, 40, 50], [200, 40, 40, 50]]) + stiltHouse(1430, GY, 250, 120, 100, C.near, [[40, 36, 36, 46]]);
      s += rect(1100, GY - 130, 8, 130, C.near) + rect(1210, GY - 130, 8, 130, C.near) + poly([[1085, GY - 128], [1160, GY - 190], [1235, GY - 128]], C.near) + rect(1100, GY - 78, 118, 10, C.near) + line(1160, GY - 160, 1160, GY - 118, C.near, 3) + circle(1160, GY - 108, 9, C.amber);
      for (let x = 560; x < 740; x += 24) s += poly([[x, GY], [x + 5, GY - 90 - (x % 7) * 4], [x + 10, GY]], C.near); s += rect(556, GY - 60, 190, 6, C.near);
      return s + palm(1790, GY, 380, C.near, 9); },
    foreground: () => { let s = grass(31, H, 0, 700, 70, 150, C.front) + grass(32, H, 1250, W, 60, 130, C.front); for (let i = 0; i < 5; i++) s += leaf(110, H - 40, -Math.PI / 2 + (i - 2) * 0.55, 250 - Math.abs(i - 2) * 30, 34, C.front); return s; },
    fog: [{ y: 700, h: 260, op: 0.45 }, { y: 560, h: 160, op: 0.2 }],
    lights: [{ x: 1160, y: GY - 108, r: 300, flicker: 0.4 }, { x: 290, y: GY - 270, r: 150, flicker: 0.2 }, { x: 1530, y: GY - 260, r: 120, flicker: 0.2 }],
    shadows: [{ x: 210, w: 310, len: -180 }, { x: 1430, w: 250, len: -150 }],
    anchors: { house_door: [330, GY - 130], warung: [1160, GY - 70], village_gate: [650, GY] } },

  { id: 'LOC-0002', slug: 'rumah-joglo-tua', keywords: ['joglo', 'pendopo', 'rumah joglo', 'rumah tua', 'rumah adat'], name: 'Rumah Joglo Tua', category: 'traditional-houses', seed: 12, time: 'malam',
    desc: 'Pendopo joglo berundak tiga dengan soko guru, pintu tengah bercahaya redup, dan gapura kebun di belakang.',
    sky: { ...NIGHT, moon: { x: 330, y: 190, r: 52, phase: 'crescent' }, stars: 90 },
    distant: () => ridge(14, 700, 90, C.far) + tree(260, 700, 260, C.far, 2) + tree(1650, 700, 300, C.far, 3),
    background: () => { let s = rect(0, 740, W, 140, C.mid); s += poly([[120, 740], [120, 650], [260, 650], [260, 740]], C.mid) + poly([[100, 650], [190, 600], [280, 650]], C.mid); for (let i = 0; i < 5; i++) s += palm(1500 + i * 85, 760, 260 + (i % 2) * 50, C.mid, 20 + i); return s + tree(560, 760, 230, C.mid, 7); },
    main: () => { let s = rect(0, GY, W, H - GY, C.near) + rect(150, GY - 46, 1620, 46, C.near);
      for (let x = 190; x <= 1770; x += 160) s += rect(x, GY - 52, 120, 8, C.near, 0.0);
      for (let i = 0; i < 6; i++) s += rect(300 + i * 264, GY - 320, 28, 276, C.near);
      s += rect(330, GY - 300, 1260, 250, C.near);
      s += poly([[90, GY - 300], [1830, GY - 300], [1690, GY - 430], [230, GY - 430]], C.near) + poly([[300, GY - 430], [1620, GY - 430], [1480, GY - 570], [440, GY - 570]], C.near) + poly([[570, GY - 570], [1350, GY - 570], [1200, GY - 750], [720, GY - 750]], C.near) + poly([[800, GY - 750], [1120, GY - 750], [960, GY - 850]], C.near);
      s += poly([[80, GY - 296], [96, GY - 322], [120, GY - 300]], C.near) + poly([[1840, GY - 296], [1824, GY - 322], [1800, GY - 300]], C.near);
      s += rect(900, GY - 215, 120, 169, C.amber, 0.38) + rect(896, GY - 220, 8, 175, C.near) + rect(1016, GY - 220, 8, 175, C.near);
      for (const x of [520, 1280]) s += win(x, GY - 200, 70, 90, 0.18);
      s += line(960, GY - 300, 960, GY - 250, C.near, 3) + circle(960, GY - 238, 12, C.amber);
      for (let i = 0; i < 4; i++) s += rect(840 - i * 10, GY - 12 * (i + 1) + 0, 240 + i * 20, 12, C.near);
      return s; },
    foreground: () => { let s = grass(41, H, 0, W, 50, 120, C.front, 18); s += ellipse(1620, H - 70, 70, 80, C.front) + rect(1585, H - 160, 70, 24, C.front) + ellipse(1760, H - 50, 50, 56, C.front); s += poly([[90, H], [130, H - 150], [330, H - 150], [370, H]], C.front, 0.0) + rect(120, H - 160, 220, 18, C.front) + rect(130, H - 160, 14, 160, C.front) + rect(310, H - 160, 14, 160, C.front); return s; },
    fog: [{ y: 760, h: 200, op: 0.35 }],
    lights: [{ x: 960, y: GY - 238, r: 360, flicker: 0.3 }, { x: 960, y: GY - 130, r: 200, flicker: 0.15 }],
    shadows: [{ x: 300, w: 1260, len: 160 }],
    anchors: { front_door: [960, GY - 46], pendopo_center: [960, GY], gate: [190, 740] } },

  { id: 'LOC-0003', slug: 'hutan-bambu', keywords: ['hutan bambu', 'rumpun bambu', 'bambu', 'hutan'], name: 'Hutan Bambu', category: 'forests', seed: 13, time: 'malam',
    desc: 'Rumpun bambu rapat dengan jalan tanah sempit di tengah; cahaya bulan menembus dari celah atas.',
    sky: { ...NIGHT, moon: { x: 980, y: 120, r: 60 }, stars: 40 },
    distant: () => { const r = rng(31); let s = ''; for (let i = 0; i < 46; i++) s += bamboo(r() * W, 760, 540 + r() * 220, 9 + r() * 6, C.far, 100 + i, null, 40); return s; },
    background: () => { const r = rng(32); let s = ''; for (let i = 0; i < 26; i++) s += bamboo(r() * W, GY - 40, 760 + r() * 200, 16 + r() * 8, C.mid, 200 + i, '#2f1d0e'); return s; },
    main: () => { let s = rect(0, GY, W, H - GY, C.near) + poly([[860, H], [1060, H], [990, 700], [930, 700]], C.mid) + poly([[700, GY + 10], [1240, GY + 10], [1210, GY + 40], [730, GY + 40]], C.mid, 0.0);
      for (const x of [90, 190, 300, 1560, 1670, 1790, 1880]) s += bamboo(x, GY + 20, 900, 30, C.near, 300 + x, '#24160a');
      for (const [x, y, a] of [[1280, GY + 30, -0.12], [560, GY + 36, 0.1]]) s += stroke(`M${x} ${y}L${x + 260} ${y + a * 260}`, C.near, 20);
      return s; },
    foreground: () => bamboo(40, H + 20, 1100, 64, C.front, 401, '#160d06') + bamboo(1880, H + 20, 1100, 70, C.front, 402, '#160d06') + grass(51, H, 120, 1800, 40, 110, C.front, 20),
    fog: [{ y: 640, h: 340, op: 0.6 }, { y: 360, h: 220, op: 0.25 }],
    lights: [{ x: 980, y: 140, r: 420, color: C.moon }], beams: [{ x: 980, top: 140, topW: 80, bottomW: 520, h: 740 }],
    shadows: [{ x: 90, w: 60, len: 260 }, { x: 1560, w: 90, len: -240 }],
    anchors: { path_start: [960, H - 40], path_end: [960, 700], clearing: [960, GY] } },

  { id: 'LOC-0004', slug: 'kuburan-desa', keywords: ['kuburan desa', 'kuburan', 'makam', 'pemakaman', 'pekuburan', 'nisan'], name: 'Kuburan Desa', category: 'cemeteries', seed: 14, time: 'malam',
    desc: 'Barisan nisan batu dan kayu di bawah pohon kamboja tua; sebatang lilin menyala di salah satu makam.',
    sky: { ...NIGHT, moon: { x: 1350, y: 250, r: 78, phase: 'crescent' }, stars: 110, clouds: 4 },
    distant: () => ridge(41, 690, 110, C.far) + deadTree(420, 700, 330, C.far, 4) + deadTree(1500, 700, 280, C.far, 5),
    background: () => { let s = rect(0, 770, W, 110, C.mid); for (let x = 0; x < W; x += 30) s += rect(x, 740 - (x % 60 ? 0 : 20), 18, 140, C.mid); s += rect(0, 765, W, 10, C.mid); s += poly([[120, 880], [120, 690], [150, 690], [150, 880]], C.mid) + poly([[300, 880], [300, 690], [330, 690], [330, 880]], C.mid) + poly([[110, 700], [225, 650], [340, 700]], C.mid); return s; },
    main: () => { const r = rng(43); let s = rect(0, GY, W, H - GY, C.near);
      for (let row = 0; row < 3; row++) for (let i = 0; i < 7; i++) { const x = 380 + i * 170 + row * 60 + r() * 30, y = GY - 20 + row * 32, h = 60 + r() * 50 - row * 6, t = Math.floor(r() * 3);
        s += ellipse(x, y + 4, 62, 12, C.mid);
        if (t === 0) s += path(`M${x - 24} ${y}L${x - 24} ${y - h}Q${x} ${y - h - 34} ${x + 24} ${y - h}L${x + 24} ${y}Z`, C.near);
        else if (t === 1) s += rect(x - 6, y - h - 14, 12, h + 14, C.near) + rect(x - 24, y - h * 0.8, 48, 11, C.near);
        else s += rect(x - 3, y - h - 8, 6, h + 8, C.near) + poly([[x - 3, y - h - 4], [x + 38, y - h + 6], [x - 3, y - h + 28]], C.paper, 0.7); }
      s += tree(1560, GY, 560, C.near, 6) + stroke(`M1560 ${GY - 300}Q1420 ${GY - 360} 1300 ${GY - 330}`, C.near, 16) + stroke(`M1560 ${GY - 320}Q1700 ${GY - 400} 1800 ${GY - 360}`, C.near, 14);
      s += circle(792, GY - 18, 8, C.amber) + rect(789, GY - 16, 6, 16, C.bone, 0.9); return s; },
    foreground: () => { let s = grass(61, H, 0, W, 60, 170, C.front, 16); s += poly([[1490, H], [1520, H - 210], [1550, H - 215], [1560, H]], C.front) + poly([[1470, H - 150], [1590, H - 230], [1596, H - 214], [1480, H - 140]], C.front); for (let i = 0; i < 18; i++) s += circle(300 + i * 70 + (i % 3) * 20, H - 20 - (i % 4) * 14, 5, C.bone, 0.5); return s; },
    fog: [{ y: 600, h: 220, op: 0.3 }],
    lights: [{ x: 792, y: GY - 18, r: 220, flicker: 0.6 }],
    shadows: [{ x: 380, w: 1000, len: -200 }],
    anchors: { candle_grave: [792, GY], gate: [225, GY - 190], kamboja_tree: [1560, GY] } },

  { id: 'LOC-0005', slug: 'rumah-sakit-terbengkalai', keywords: ['rumah sakit', 'rumah sakit tua', 'rumah sakit terbengkalai'], name: 'Rumah Sakit Terbengkalai', category: 'abandoned-buildings', seed: 15, time: 'malam',
    desc: 'Gedung tiga lantai berjendela pecah dengan tanda palang di atap; satu jendela masih berpendar redup.',
    sky: { ...NIGHT, moon: { x: 250, y: 160, r: 44 }, stars: 60, clouds: 5 },
    distant: () => ridge(51, 700, 80, C.far) + tree(1700, 720, 380, C.far, 8),
    background: () => { let s = ''; for (let i = 0; i < 9; i++) s += tree(60 + i * 230, 800, 260 + (i % 3) * 60, C.mid, 30 + i); return s; },
    main: () => { let s = rect(0, GY, W, H - GY, C.near) + rect(340, 330, 1240, GY - 330, C.near) + rect(300, 300, 1320, 40, C.near) + rect(860, 190, 200, 112, C.near) + rect(1240, 230, 120, 70, C.near) + rect(1260, 200, 80, 34, C.near);
      s += rect(938, 210, 44, 12, C.mid, 0.0) + rect(950, 205, 20, 70, C.mid) + rect(925, 230, 70, 20, C.mid);
      const lit = new Set(['1-6', '2-3']);
      for (let f = 0; f < 3; f++) for (let c = 0; c < 10; c++) { const x = 390 + c * 118, y = 380 + f * 150; if (c === 4 || c === 5) { if (f === 2) continue; }
        if (lit.has(`${f}-${c}`)) s += win(x, y, 64, 84, 0.55); else s += rect(x, y, 64, 84, C.front, 0.0) + poly([[x, y], [x + 64, y], [x + 64, y + 84], [x, y + 84]], C.mid, 0.0) + rect(x + 6, y + 6, 52, 72, C.mid, 0.9) + (c % 3 === 0 ? poly([[x + 6, y + 6], [x + 34, y + 6], [x + 6, y + 40]], C.near) : ''); }
      for (const x of [700, 820, 1100, 1220]) s += rect(x, GY - 220, 40, 220, C.near);
      s += poly([[640, GY - 230], [1280, GY - 230], [1240, GY - 275], [680, GY - 275]], C.near) + rect(840, GY - 190, 240, 190, C.front);
      s += poly([[320, 330], [346, 300], [372, 330]], C.mid, 0.0);
      for (let i = 0; i < 6; i++) s += stroke(`M${360 + i * 220} ${340}L${350 + i * 220 + (i % 2 ? 30 : -20)} ${GY - 40}`, C.mid, 4, 0.7);
      return s; },
    foreground: () => { let s = grass(71, H, 0, W, 80, 200, C.front, 15); s += circle(1560, H - 70, 52, C.front, 0.0) + stroke(`M1520 ${H - 20}A44 44 0 1 1 1600 ${H - 20}`, C.front, 9) + circle(1540, H - 6, 14, C.front) + circle(1600, H - 6, 14, C.front) + rect(1530, H - 110, 8, 90, C.front) + rect(1530, H - 110, 70, 8, C.front); for (let i = 0; i < 9; i++) s += rect(80 + i * 34, H - 150 + (i % 3) * 14, 7, 150, C.front); return s; },
    fog: [{ y: 780, h: 220, op: 0.4 }],
    lights: [{ x: 1000, y: 480, r: 190, flicker: 0.7 }, { x: 570, y: 650, r: 130, flicker: 0.5 }],
    shadows: [{ x: 340, w: 1240, len: -200 }],
    anchors: { entrance: [960, GY], cross_sign: [960, 250], lit_window: [1000, 480] } },

  { id: 'LOC-0006', slug: 'sekolah-tua', keywords: ['sekolah', 'sekolah tua', 'ruang kelas'], name: 'Sekolah Tua', category: 'public-facilities', seed: 16, time: 'malam',
    desc: 'Bangunan sekolah satu lantai memanjang dengan tiang bendera robek dan lonceng tua di halaman.',
    sky: { ...NIGHT, moon: { x: 1600, y: 200, r: 58 }, stars: 80, clouds: 2 },
    distant: () => ridge(61, 690, 100, C.far),
    background: () => { let s = ''; for (let i = 0; i < 5; i++) s += tree(120 + i * 400, 790, 330, C.mid, 50 + i); return s + rect(0, 780, W, 100, C.mid); },
    main: () => { let s = rect(0, GY, W, H - GY, C.near) + rect(160, 560, 1200, GY - 560, C.near) + poly([[120, 570], [760, 440], [1400, 570]], C.near);
      for (let i = 0; i < 6; i++) { s += rect(210 + i * 190, 650, 90, 120, C.mid, 0.9); s += rect(210 + i * 190, 650, 90, 6, C.near); s += rect(250 + i * 190, 650, 5, 120, C.near); }
      s += win(210 + 190 * 3, 650, 90, 120, 0.5) + rect(1180, 720, 90, 160, C.front);
      s += rect(1560, 360, 12, GY - 360, C.near) + poly([[1572, 380], [1700, 400], [1650, 440], [1700, 480], [1572, 470]], C.paper, 0.8) + circle(1566, 356, 10, C.near);
      s += rect(1420, 640, 10, 240, C.near) + rect(1840, 640, 10, 240, C.near) + rect(1410, 630, 450, 14, C.near) + path(`M1600 650Q1625 700 1650 730L1590 730Q1610 700 1600 650Z`, C.near) + circle(1625, 740, 8, C.near);
      for (let x = 400; x < 1100; x += 90) s += line(x, GY + 24, x + 40, GY + 24, C.mid, 6);
      return s; },
    foreground: () => { let s = grass(81, H, 0, W, 50, 140, C.front, 17); s += rect(300, H - 120, 220, 16, C.front) + rect(310, H - 120, 12, 120, C.front) + rect(490, H - 120, 12, 120, C.front) + rect(300, H - 200, 220, 10, C.front); return s; },
    fog: [{ y: 790, h: 200, op: 0.35 }],
    lights: [{ x: 805, y: 710, r: 170, flicker: 0.6 }],
    shadows: [{ x: 160, w: 1200, len: -230 }],
    anchors: { classroom_door: [1225, GY], flagpole: [1566, GY], bell: [1625, 730] } },

  { id: 'LOC-0007', slug: 'sawah-berkabut', keywords: ['sawah', 'persawahan', 'pematang', 'orang-orangan sawah'], name: 'Sawah Berkabut', category: 'plantations', seed: 17, time: 'subuh',
    desc: 'Sawah bertingkat diselimuti kabut, gubuk di pematang dengan lampu, dan orang-orangan sawah di tengah.',
    sky: { ...NIGHT, bottom: '#6e4520', moon: { x: 400, y: 260, r: 40 }, stars: 30, clouds: 6 },
    distant: () => poly([[600, 700], [1100, 330], [1600, 700]], C.far) + ridge(71, 710, 70, C.far),
    background: () => { let s = ''; for (let i = 0; i < 5; i++) { const y = 700 + i * 36; s += path(`M-20 ${y}Q480 ${y - 24} 960 ${y}T1940 ${y}L1940 ${y + 40}L-20 ${y + 40}Z`, i % 2 ? C.mid : C.far); s += stroke(`M${200 + i * 60} ${y + 18}L${420 + i * 60} ${y + 16}`, C.bone, 2, 0.18); } for (let i = 0; i < 4; i++) s += palm(160 + i * 130, 760, 230, C.mid, 70 + i); return s; },
    main: () => { let s = rect(0, GY, W, H - GY, C.near) + path(`M0 ${GY}Q500 ${GY - 30} 1000 ${GY - 10}T1920 ${GY - 20}L1920 ${GY + 40}L0 ${GY + 40}Z`, C.mid);
      s += rect(1380, GY - 200, 10, 200, C.near) + rect(1560, GY - 200, 10, 200, C.near) + rect(1370, GY - 240, 210, 40, C.near) + poly([[1340, GY - 236], [1475, GY - 330], [1610, GY - 236]], C.near) + rect(1388, GY - 210, 174, 8, C.near) + line(1475, GY - 330, 1475, GY - 290, C.near, 3) + circle(1475, GY - 276, 10, C.amber);
      s += rect(1338, GY - 230, 12, 230, C.near, 0.0) + line(1420, GY, 1440, GY - 200, C.near, 5);
      const sx = 760; s += rect(sx - 4, GY - 250, 8, 250, C.near) + rect(sx - 90, GY - 190, 180, 8, C.near) + poly([[sx - 38, GY - 270], [sx, GY - 340], [sx + 38, GY - 270]], C.near) + circle(sx, GY - 262, 22, C.near) + poly([[sx - 70, GY - 182], [sx - 80, GY - 90], [sx - 40, GY - 150]], C.near) + poly([[sx + 70, GY - 182], [sx + 80, GY - 90], [sx + 40, GY - 150]], C.near);
      return s; },
    foreground: () => { const r = rng(91); let s = ''; for (let i = 0; i < 90; i++) { const x = r() * W, h = 150 + r() * 140; s += stroke(`M${n(x)} ${H}Q${n(x + (r() - 0.5) * 60)} ${n(H - h * 0.6)} ${n(x + (r() - 0.5) * 120)} ${n(H - h)}`, C.front, 5); } return s; },
    fog: [{ y: 640, h: 300, op: 0.65 }, { y: 520, h: 200, op: 0.35 }],
    lights: [{ x: 1475, y: GY - 276, r: 260, flicker: 0.35 }],
    shadows: [{ x: 700, w: 130, len: 190 }],
    anchors: { scarecrow: [760, GY], field_hut: [1475, GY], paddy_bund: [960, GY] } },
];
function n(v) { return Math.round(v * 10) / 10; }
