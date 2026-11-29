// Lokasi batch 1, bagian B (7 dari 14).
import { W, H, GY, C, rect, poly, path, circle, ellipse, stroke, line, rng, ridge, leaf, tree, palm, bamboo, grass, win, mixHex } from './svg.mjs';
const NIGHT = { top: C.sky0, bottom: C.sky2 };
const n = (v) => Math.round(v * 10) / 10;

export const LOCATIONS_B = [
  { id: 'LOC-0008', slug: 'jembatan-bambu', keywords: ['jembatan', 'jembatan bambu', 'sungai'], name: 'Jembatan Bambu di Atas Sungai Gelap', category: 'waterways', seed: 18, time: 'malam',
    desc: 'Jembatan bambu melengkung di atas sungai hitam yang tenang; alang-alang di tepi dan lentera di tengah jembatan.',
    sky: { ...NIGHT, moon: { x: 1450, y: 190, r: 54, phase: 'crescent' }, stars: 100 },
    distant: () => ridge(81, 640, 120, C.far),
    background: () => { let s = ridge(83, 700, 50, C.mid) + rect(0, 700, W, 400, C.water); for (let i = 0; i < 7; i++) s += tree(60 + i * 90, 720, 220, C.mid, 80 + i) + tree(1300 + i * 100, 720, 240, C.mid, 90 + i); for (let i = 0; i < 14; i++) s += line(100 + i * 130, 760 + (i % 3) * 30, 190 + i * 130, 760 + (i % 3) * 30, C.fog, 2, 0.12); return s; },
    main: () => { let s = poly([[0, 660], [380, 690], [380, H], [0, H]], C.near) + poly([[1540, 690], [W, 660], [W, H], [1540, H]], C.near);
      s += path(`M330 650Q960 540 1590 650L1590 690Q960 590 330 690Z`, C.near) + stroke(`M340 600Q960 490 1580 600`, C.near, 8) + stroke(`M340 640Q960 530 1580 640`, C.near, 6);
      for (let i = 0; i <= 12; i++) { const x = 360 + i * 100, y = 652 - 112 * Math.sin((i / 12) * Math.PI) * 0.92; s += rect(x - 4, y - 70, 8, 72, C.near); }
      for (let i = 0; i < 8; i++) s += rect(420 + i * 150, 690 - 10 * Math.sin((i / 7) * Math.PI), 10, 400 - i * 6, C.mid);
      s += line(960, 550, 960, 600, C.near, 3) + circle(960, 612, 11, C.amber);
      for (let i = 0; i < 12; i++) s += stroke(`M${480 + i * 80} ${760 + (i % 4) * 40}h${50 + (i % 3) * 20}`, C.fog, 2, 0.1);
      return s; },
    foreground: () => { const r = rng(101); let s = ''; for (const x0 of [0, 1560]) for (let i = 0; i < 20; i++) { const x = x0 + r() * 360, h = 200 + r() * 260; s += stroke(`M${n(x)} ${H}Q${n(x + (r() - 0.5) * 50)} ${n(H - h * 0.6)} ${n(x + (r() - 0.5) * 90)} ${n(H - h)}`, C.front, 4); if (i % 4 === 0) s += ellipse(x + (r() - 0.5) * 60, H - h, 7, 24, C.front); } return s + ellipse(900, H - 8, 160, 40, C.front); },
    fog: [{ y: 740, h: 260, op: 0.5 }],
    lights: [{ x: 960, y: 612, r: 330, flicker: 0.4 }],
    shadows: [{ x: 0, w: 380, len: 140 }],
    anchors: { bridge_center: [960, 560], left_bank: [200, 660], right_bank: [1720, 660] } },

  { id: 'LOC-0009', slug: 'beringin-keramat', keywords: ['beringin', 'pohon beringin', 'pohon keramat', 'sesajen'], name: 'Pohon Beringin Keramat', category: 'spiritual-places', seed: 19, time: 'malam',
    desc: 'Beringin raksasa berakar gantung dengan kain kuning melilit batang dan sesajen bernyala di kakinya.',
    sky: { ...NIGHT, moon: { x: 1550, y: 150, r: 50 }, stars: 60 },
    distant: () => ridge(91, 690, 100, C.far),
    background: () => { let s = ''; for (let i = 0; i < 8; i++) s += tree(80 + i * 250, 800, 280 + (i % 3) * 50, C.mid, 110 + i); return s; },
    main: () => { let s = rect(0, GY, W, H - GY, C.near);
      s += path(`M560 ${GY}Q640 ${GY - 120} 700 ${GY - 360}Q720 ${GY - 560} 640 ${GY - 700}L900 ${GY - 700}Q820 ${GY - 560} 860 ${GY - 360}Q900 ${GY - 120} 1000 ${GY}Z`, C.near);
      s += ellipse(780, 200, 760, 210, C.near) + ellipse(450, 250, 380, 150, C.near) + ellipse(1150, 270, 420, 160, C.near) + ellipse(780, 120, 520, 120, C.near);
      const r = rng(191); for (let i = 0; i < 38; i++) { const x = 100 + r() * 1400, len = 160 + r() * 520; s += line(x, 260, x + (r() - 0.5) * 24, 260 + len, C.near, 3 + r() * 3); }
      s += poly([[640, GY - 300], [880, GY - 300], [880, GY - 270], [640, GY - 270]], C.amber, 0.55) + poly([[648, GY - 292], [872, GY - 292], [872, GY - 278], [648, GY - 278]], C.paper, 0.0);
      s += rect(1060, GY - 40, 170, 40, C.mid) + rect(1085, GY - 100, 120, 60, C.near) + poly([[1070, GY - 100], [1145, GY - 150], [1220, GY - 100]], C.near) + rect(1105, GY - 55, 80, 16, C.near);
      s += circle(1118, GY - 112, 7, C.amber) + circle(1160, GY - 60, 6, C.amber, 0.9) + line(1080, GY - 22, 1070, GY - 70, C.bone, 2, 0.55);
      for (let i = 0; i < 4; i++) s += rect(1000 + i * 12, GY - 12 * (i + 1), 260 - i * 24, 12, C.near);
      return s; },
    foreground: () => { const r = rng(192); let s = grass(111, H, 0, W, 50, 130, C.front, 18); for (const x0 of [0, 1500]) for (let i = 0; i < 9; i++) { const x = x0 + r() * 420; s += line(x, 0, x + (r() - 0.5) * 30, 280 + r() * 380, C.front, 4 + r() * 3); } s += ellipse(1180, H - 24, 50, 18, C.front) + ellipse(1280, H - 18, 36, 14, C.front); return s; },
    fog: [{ y: 700, h: 260, op: 0.4 }, { y: 200, h: 340, op: 0.18 }],
    lights: [{ x: 1118, y: GY - 112, r: 230, flicker: 0.6 }, { x: 1160, y: GY - 60, r: 150, flicker: 0.5 }],
    shadows: [{ x: 560, w: 440, len: -250 }],
    anchors: { shrine: [1145, GY - 40], trunk_base: [780, GY], offering: [1160, GY - 60] } },

  { id: 'LOC-0010', slug: 'gua-tersembunyi', keywords: ['gua', 'goa', 'mulut gua'], name: 'Gua Tersembunyi', category: 'caves-mountains', seed: 20, time: 'tanpa-waktu',
    desc: 'Mulut gua lebar dengan stalaktit dan stalagmit; lorong di tengah berpendar samar dan kolam kecil di lantai.',
    sky: { defs: '<radialGradient id="c" cx="0.5" cy="0.52" r="0.55"><stop offset="0" stop-color="#8a5a24"/><stop offset="0.35" stop-color="#3a2210"/><stop offset="1" stop-color="#090503"/></radialGradient>', svg: '<rect width="1920" height="1080" fill="url(#c)"/>' },
    distant: () => { const r = rng(201); let s = poly([[0, 0], [W, 0], [W, 300], ...Array.from({ length: 24 }, (_, i) => [W - i * 80, 300 + (i % 2 ? 180 : 30) + r() * 120]), [0, 330]], C.far); return s + poly([[0, H], [0, 760], ...Array.from({ length: 24 }, (_, i) => [i * 80, 760 - (i % 2 ? 90 : 10) - r() * 60]), [W, 760], [W, H]], C.far); },
    background: () => { const r = rng(202); let s = ''; for (let i = 0; i < 22; i++) { const x = 40 + r() * 1840, h = 80 + r() * 260; s += poly([[x - 24, 0], [x, h], [x + 24, 0]], C.mid); } for (let i = 0; i < 14; i++) { const x = 40 + r() * 1840, h = 60 + r() * 150; s += poly([[x - 28, 800], [x, 800 - h], [x + 28, 800]], C.mid); } return s + rect(0, 800, W, 80, C.mid); },
    main: () => { let s = rect(0, GY, W, H - GY, C.near) + poly([[0, 300], [420, 360], [620, 520], [560, GY], [0, GY]], C.near) + poly([[W, 280], [1500, 380], [1290, 540], [1360, GY], [W, GY]], C.near);
      s += poly([[0, 0], [W, 0], [W, 230], [1700, 330], [1400, 210], [1100, 330], [960, 250], [800, 340], [500, 210], [200, 320], [0, 240]], C.near);
      s += ellipse(1100, GY + 70, 300, 38, C.water) + ellipse(1100, GY + 70, 300, 38, C.moon, 0.0) + line(900, GY + 66, 1060, GY + 66, C.fog, 2, 0.2);
      return s; },
    foreground: () => poly([[0, H], [0, 760], [180, 840], [300, 1000], [260, H]], C.front) + poly([[W, H], [W, 720], [1740, 820], [1640, 980], [1680, H]], C.front) + poly([[300, 0], [340, 220], [372, 0]], C.front) + poly([[1500, 0], [1560, 320], [1620, 0]], C.front) + poly([[1000, 0], [1030, 160], [1060, 0]], C.front),
    fog: [{ y: 600, h: 300, op: 0.3 }],
    lights: [{ x: 960, y: 560, r: 400, color: '#c98a3c', flicker: 0.15 }],
    shadows: [{ x: 0, w: 620, len: 260 }],
    anchors: { tunnel_mouth: [960, 560], pool: [1100, GY + 70], cave_entrance: [200, GY] } },

  { id: 'LOC-0011', slug: 'dermaga-tua', keywords: ['dermaga', 'pelabuhan', 'pantai', 'laut'], name: 'Dermaga Tua', category: 'coastal', seed: 21, time: 'malam',
    desc: 'Dermaga kayu panjang menjorok ke laut di bawah bulan besar; perahu tertambat dan lentera di ujung dermaga.',
    sky: { ...NIGHT, moon: { x: 1250, y: 290, r: 110 }, stars: 60, clouds: 3 },
    distant: () => poly([[0, 640], [300, 600], [520, 640], [760, 626], [900, 640]], C.far) + rect(0, 640, W, 20, C.far),
    background: () => { let s = rect(0, 640, W, 440, C.water); for (let i = 0; i < 16; i++) s += rect(1250 - 150 + (i % 4) * 8, 660 + i * 16, 300 - i * 12, 5, C.moon, 0.32 - i * 0.015); for (let i = 0; i < 18; i++) s += stroke(`M${60 + i * 105} ${680 + (i % 5) * 36}q18 -8 36 0t36 0`, C.fog, 2, 0.15); return s; },
    main: () => { let s = rect(560, GY - 70, W - 560, 26, C.near) + rect(560, GY - 44, W - 560, 8, C.mid);
      for (let i = 0; i < 12; i++) { const x = 600 + i * 112; s += rect(x, GY - 70, 14, 230 + (i % 3) * 20, C.near); s += rect(x - 6, GY - 76, 26, 10, C.near); }
      s += rect(1800, GY - 250, 10, 180, C.near) + rect(1770, GY - 256, 70, 8, C.near) + line(1805, GY - 246, 1805, GY - 214, C.near, 3) + circle(1805, GY - 200, 11, C.amber) + rect(1700, GY - 100, 20, 30, C.near);
      s += path(`M120 ${GY - 30}Q220 ${GY + 60} 460 ${GY + 30}L500 ${GY - 70}L110 ${GY - 70}Z`, C.near) + rect(300, GY - 360, 8, 300, C.near) + poly([[308, GY - 340], [420, GY - 120], [308, GY - 120]], C.near) + line(120, GY - 60, 300, GY - 340, C.mid, 3) + line(540, GY - 66, 300, GY - 340, C.mid, 3);
      return s; },
    foreground: () => { let s = path(`M0 ${H}L0 ${H - 90}Q120 ${H - 140} 240 ${H - 80}Q330 ${H - 150} 420 ${H - 60}L420 ${H}Z`, C.front); for (let i = 0; i < 6; i++) s += rect(1380 + i * 6, H - 140 + i * 18, 150, 22, C.front); s += rect(1540, H - 160, 120, 100, C.front) + rect(1580, H - 220, 100, 70, C.front) + stroke(`M1700 ${H - 20}q30 -60 60 0t60 0`, C.front, 12); return s; },
    fog: [{ y: 720, h: 200, op: 0.3 }],
    lights: [{ x: 1805, y: GY - 200, r: 280, flicker: 0.4 }],
    shadows: [{ x: 560, w: 1360, len: -60 }],
    anchors: { pier_end: [1805, GY - 70], boat: [300, GY - 70], pier_start: [600, GY - 70] } },

  { id: 'LOC-0012', slug: 'dapur-tradisional', keywords: ['dapur', 'tungku'], name: 'Dapur Tradisional', category: 'interiors', seed: 22, time: 'malam',
    desc: 'Dapur berdinding anyaman bambu dengan tungku menyala, rak peralatan, dan pintu belakang yang terbuka ke gelap.',
    sky: { defs: '<linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a0e07"/><stop offset="1" stop-color="#2f1c0d"/></linearGradient>', svg: '<rect width="1920" height="1080" fill="url(#w)"/>' + Array.from({ length: 64 }, (_, i) => rect(i * 30, 0, 3, GY, i % 2 ? '#3a2412' : '#120a05', 0.7)).join('') },
    distant: () => rect(1380, 300, 300, 420, C.near) + rect(1396, 316, 268, 388, '#211409') + line(1530, 316, 1530, 704, C.near, 6) + line(1396, 510, 1664, 510, C.near, 6),
    background: () => { let s = rect(180, 330, 560, 14, C.mid) + rect(180, 480, 560, 14, C.mid); for (let i = 0; i < 6; i++) s += ellipse(230 + i * 90, 316, 34, 14 + (i % 3) * 8, C.mid) + rect(200 + i * 90, 320, 60, 10, C.mid) + ellipse(240 + i * 88, 466, 30, 12 + (i % 2) * 10, C.mid); for (let i = 0; i < 7; i++) s += line(800 + i * 36, 150, 800 + i * 36, 230 + (i % 3) * 40, C.mid, 3) + ellipse(800 + i * 36, 236 + (i % 3) * 40, 10, 14, C.mid); return s; },
    main: () => { let s = rect(0, GY, W, H - GY, C.near) + rect(780, GY - 210, 320, 210, C.near) + ellipse(940, GY - 218, 150, 26, C.near) + poly([[880, GY - 200], [1000, GY - 200], [980, GY - 120], [900, GY - 120]], C.ember, 0.95) + poly([[910, GY - 190], [970, GY - 190], [955, GY - 140], [925, GY - 140]], C.amber);
      s += poly([[930, GY - 232], [960, GY - 232], [1010, GY - 440], [980, GY - 440]], C.mid, 0.5);
      s += rect(180, GY - 220, 420, 20, C.near) + rect(200, GY - 200, 18, 200, C.near) + rect(560, GY - 200, 18, 200, C.near) + ellipse(300, GY - 238, 40, 18, C.near) + rect(260, GY - 240, 80, 20, C.near);
      for (let i = 0; i < 6; i++) s += rect(1160 + (i % 2) * 14, GY - 24 * (i + 1), 200 - (i % 2) * 28, 24, C.near);
      s += rect(1660, GY - 520, 14, 520, C.near) + rect(1760, GY - 520, 14, 520, C.near) + rect(1650, GY - 530, 134, 14, C.near);
      return s; },
    foreground: () => { let s = ellipse(240, H - 80, 120, 90, C.front) + rect(140, H - 180, 200, 36, C.front) + ellipse(240, H - 190, 100, 18, C.front); s += poly([[1500, H], [1520, H - 140], [1700, H - 140], [1720, H]], C.front) + rect(1520, H - 160, 180, 22, C.front); s += ellipse(1000, H - 20, 60, 20, C.front) + stroke(`M880 ${H - 30}l-60 -20`, C.front, 10); return s; },
    fog: [{ y: 340, h: 300, op: 0.25 }],
    lights: [{ x: 940, y: GY - 150, r: 480, flicker: 0.8 }],
    beams: [{ x: 1530, top: 316, topW: 200, bottomW: 460, h: 560, color: '#8fa0b8' }],
    shadows: [{ x: 780, w: 320, len: 220 }],
    anchors: { stove: [940, GY], back_door: [1530, GY], shelf: [460, 330] } },

  { id: 'LOC-0013', slug: 'jalan-desa-berkelok', keywords: ['jalan desa', 'jalan raya', 'jalan aspal', 'jalan', 'halte', 'tiang listrik'], name: 'Jalan Desa Berkelok', category: 'roads-transport', seed: 23, time: 'malam',
    desc: 'Jalan aspal sempit berkelok ke arah gunung, tiang listrik berkabel melengkung, halte kayu, dan satu lampu jalan.',
    sky: { ...NIGHT, moon: { x: 1500, y: 170, r: 56 }, stars: 80, clouds: 2 },
    distant: () => ridge(131, 620, 150, C.far) + poly([[700, 640], [1000, 400], [1300, 640]], C.far),
    background: () => { let s = rect(0, 620, W, 260, C.mid); for (let i = 0; i < 9; i++) s += tree(40 + i * 120, 650, 200, C.mid, 140 + i) + tree(1000 + i * 100, 650, 230, C.mid, 160 + i); for (let i = 0; i < 6; i++) { const x = 1180 - i * 160 + i * i * 10, y = 650 + i * 40, h = 300 - i * 30; s += rect(x, y - h, 8, h, C.mid) + rect(x - 40, y - h + 20, 90, 6, C.mid); } return s; },
    main: () => { let s = path(`M940 640Q1100 700 800 760Q500 820 520 ${GY}L-20 ${H}L1940 ${H}L1160 640Z`, C.near, 0.0) + poly([[930, 640], [1010, 640], [1440, H], [260, H]], C.near);
      s += path(`M960 650Q1000 740 900 800Q760 850 760 ${H}`, 'none', 0.0) + stroke(`M972 660Q980 740 930 800Q860 870 800 ${H}`, C.mid, 5, 0.8);
      s += rect(300, 340, 12, 540, C.near) + poly([[300, 345], [250, 330], [250, 322], [312, 330], [372, 322], [372, 330], [312, 345]], C.near) + path(`M312 360Q160 360 250 300`, 'none', 0.0) + circle(262, 336, 15, C.amber) + line(262, 322, 262, 336, C.near, 3);
      s += rect(1500, GY - 210, 10, 210, C.near) + rect(1700, GY - 210, 10, 210, C.near) + poly([[1480, GY - 206], [1605, GY - 262], [1730, GY - 206]], C.near) + rect(1490, GY - 90, 230, 10, C.near) + rect(1500, GY - 150, 210, 6, C.near);
      s += rect(1380, GY - 70, 36, 70, C.near) + circle(1398, GY - 78, 12, C.near);
      return s; },
    foreground: () => { let s = grass(171, H, 0, 300, 90, 200, C.front, 14) + grass(172, H, 1500, W, 90, 220, C.front, 14); s += rect(120, H - 330, 10, 330, C.front) + rect(60, H - 340, 130, 90, C.front) + poly([[1730, H], [1750, H - 100], [1790, H - 100], [1810, H]], C.front, 0.0); return s; },
    fog: [{ y: 640, h: 300, op: 0.45 }],
    lights: [{ x: 262, y: 336, r: 360, flicker: 0.25 }],
    beams: [{ x: 262, top: 340, topW: 40, bottomW: 400, h: 540, color: C.amber }],
    shadows: [{ x: 300, w: 12, len: 300 }],
    anchors: { street_lamp: [262, GY], bus_stop: [1605, GY], road_center: [970, GY + 80] } },

  { id: 'LOC-0014', slug: 'gerbang-alam-gaib', keywords: ['alam gaib', 'gerbang gaib', 'dunia lain', 'gunungan'], name: 'Gerbang Alam Gaib', category: 'fantasy-horror', seed: 24, time: 'tanpa-waktu',
    desc: 'Gunungan raksasa berbentuk gerbang berputar bercahaya amber, di antara pulau batu melayang dan pohon terbalik.',
    sky: { defs: '<radialGradient id="p" cx="0.5" cy="0.45" r="0.7"><stop offset="0" stop-color="#8a4a18"/><stop offset="0.5" stop-color="#3a1d0b"/><stop offset="1" stop-color="#080403"/></radialGradient>', svg: '<rect width="1920" height="1080" fill="url(#p)"/>' + [260, 380, 500].map((r, i) => `<circle cx="960" cy="480" r="${r}" fill="none" stroke="${C.amber}" stroke-width="${2 + i}" stroke-opacity="${0.35 - i * 0.08}"/>`).join('') },
    distant: () => { const r = rng(241); let s = ''; for (let i = 0; i < 7; i++) { const x = 140 + i * 270 + r() * 60, y = 220 + r() * 300, w = 90 + r() * 120; s += poly([[x - w, y], [x + w, y], [x + w * 0.6, y + 30], [x + w * 0.2, y + 70 + r() * 60], [x - w * 0.4, y + 40]], C.far); } return s; },
    background: () => { const r = rng(242); let s = ''; for (let i = 0; i < 12; i++) { const x = 60 + i * 160 + r() * 60, h = 180 + r() * 220; s += poly([[x - 8, 0], [x + 8, 0], [x + 3, h]], C.mid) + ellipse(x, h + 20, 40 + r() * 30, 28, C.mid); } return s + ridge(243, 820, 90, C.mid); },
    main: () => { let s = rect(0, GY, W, H - GY, C.near); const x = 960;
      s += path(`M${x - 340} ${GY}Q${x - 380} ${GY - 300} ${x - 200} ${GY - 520}Q${x - 120} ${GY - 640} ${x} ${GY - 800}Q${x + 120} ${GY - 640} ${x + 200} ${GY - 520}Q${x + 380} ${GY - 300} ${x + 340} ${GY}Z`, C.near);
      s += path(`M${x - 230} ${GY}Q${x - 250} ${GY - 260} ${x - 130} ${GY - 440}Q${x - 70} ${GY - 540} ${x} ${GY - 640}Q${x + 70} ${GY - 540} ${x + 130} ${GY - 440}Q${x + 250} ${GY - 260} ${x + 230} ${GY}Z`, '#a35d1c', 0.95);
      for (let i = 0; i < 6; i++) s += ellipse(x, GY - 250 - i * 55, 190 - i * 28, 70 - i * 9, i % 2 ? C.amber : C.ember, 0.55);
      for (let i = 0; i < 7; i++) { const y = GY - 80 - i * 95, d = i % 2 ? 1 : -1; s += stroke(`M${x - 340 + i * 30} ${y}q${d * 50} -40 ${d * 20} -80`, C.near, 7) + stroke(`M${x + 340 - i * 30} ${y}q${-d * 50} -40 ${-d * 20} -80`, C.near, 7); }
      for (let i = 0; i < 6; i++) s += rect(x - 300 - i * 24, GY - 14 * (i + 1) + 0, 600 + i * 48, 14, C.near);
      s += circle(560, 420, 12, C.amber) + circle(1360, 360, 12, C.amber) + line(560, 380, 560, 408, C.near, 2) + line(1360, 320, 1360, 348, C.near, 2);
      return s; },
    foreground: () => { const r = rng(244); let s = ''; for (let i = 0; i < 26; i++) { const x = r() * W; s += poly([[x, H], [x + 10, H - 90 - r() * 130], [x + 20, H]], C.front); } for (let i = 0; i < 16; i++) s += ellipse(r() * W, 760 + r() * 280, 6 + r() * 6, 3, C.amber, 0.35 + r() * 0.3); s += stroke(`M0 ${H - 120}q220 -160 480 -70t520 -40`, C.front, 10, 0.9); return s; },
    fog: [{ y: 700, h: 320, op: 0.35 }, { y: 420, h: 200, op: 0.15 }],
    lights: [{ x: 960, y: 520, r: 560, flicker: 0.3 }, { x: 560, y: 420, r: 120, flicker: 0.5 }, { x: 1360, y: 360, r: 120, flicker: 0.5 }],
    shadows: [{ x: 620, w: 680, len: 0 }],
    anchors: { portal_center: [960, 560], steps: [960, GY], floating_lantern: [560, 420] } },
];
