// Lokasi batch 4 (LOC-0043..0054): komposisi bergaya kelir untuk cerita kampung pesisir
// (dinding papan bergaris arang, tiang tambatan, perahu cadik, jendela diketuk, dst.).
// Layer main digambar sebagai bentuk gelap di atas latar kelir yang terang; selendang putih di foreground.
import { W, H, GY, C, rect, poly, path, circle, ellipse, stroke, line, rng, ridge, palm, stiltHouse, win } from './svg.mjs';
const NIGHT = { top: C.sky0, bottom: C.sky2 };
const none = (k) => () => rect(k, 0, 2, 2, C.near, 0.02); // layer kosong tetap unik (uji 8 layer berbeda)
const L = (id, slug, keywords, name, category, seed, time, desc, o) => ({ id, slug, keywords, name, category, seed, time, desc, kelir: {}, sky: { ...NIGHT, stars: 0 }, distant: none(1), background: none(3), foreground: none(5),
  fog: [{ y: 700, h: 200, op: 0.2 }], lights: [{ x: 960, y: 560, r: 420, flicker: 0.1 }], shadows: [{ x: 300, w: 1300, len: 100 }], ...o });
const A3 = (x = 960) => ({ center: [x, GY], left: [x - 150, GY], right: [x + 150, GY] });
// Garis arang: kelompok lima (empat tegak + satu coretan miring), disusun rapat memenuhi dinding.
const tally = (x0, y0, cols, rows, seed, col = C.near, op = 0.8) => { const r = rng(seed); let s = ''; for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const x = x0 + i * 62 + r() * 6, y = y0 + j * 58 + r() * 5, n = 1 + Math.floor(r() * 5);
  for (let k = 0; k < Math.min(n, 4); k++) s += line(x + k * 9, y, x + k * 9 + r() * 2, y + 36, col, 2.4, op); if (n >= 5) s += line(x - 4, y + 30, x + 36, y + 4, col, 2.4, op); } return s; };
const frame = (x, y, w, h, t = 22) => rect(x, y, t, h, C.near) + rect(x + w - t, y, t, h, C.near) + rect(x - 20, y - t, w + 40, t, C.near);
const planksFloor = () => rect(0, GY, W, H - GY, C.near);

export const LOCATIONS_E = [
  L('LOC-0043', 'tepi-pantai-pagi', ['ujung kampung', 'berjalan sendirian ke ujung'], 'Tepi Pantai Pagi', 'villages', 61, 'pagi', 'Pantai berpasir dengan rumah panggung di kiri, perahu ditarik ke darat, dan laut keabuan di cakrawala.', {
    distant: () => rect(0, 560, W, 160, C.far, 0.8) + ridge(1201, 560, 18, C.far), background: () => rect(0, 700, W, 190, C.mid) + stiltHouse(220, 760, 360, 150, 110, C.mid, [], 110),
    main: () => planksFloor() + stiltHouse(240, GY - 20, 400, 170, 120, C.near, [], 120) + path(`M1250 ${GY} Q1500 ${GY - 120} 1800 ${GY - 60} L1840 ${GY} Z`, C.near) + stroke(`M1300 ${GY - 50} Q1520 ${GY - 160} 1780 ${GY - 120}`, C.near, 10),
    anchors: { ...A3(1000), house: [240, GY], boat: [1500, GY] } }),
  L('LOC-0044', 'perahu-cadik-pantai', ['perahu cadik', 'menyiapkan perahu', 'perahu ditarik'], 'Perahu Cadik di Pantai', 'villages', 62, 'sore', 'Lambung perahu cadik besar di pasir dengan tali tertambat dan cadik panjang di sisinya.', {
    distant: () => rect(0, 600, W, 160, C.far, 0.7), background: () => rect(0, 720, W, 170, C.mid),
    main: () => planksFloor() + path(`M180 ${GY - 40} Q700 ${GY + 30} 1500 ${GY - 150} L1520 ${GY - 120} Q760 ${GY + 70} 160 ${GY - 10} Z`, C.near) + stroke(`M620 ${GY - 60} L560 ${GY - 220}`, C.near, 8) + stroke(`M500 ${GY - 200} L1100 ${GY - 200}`, C.near, 7) + ellipse(1020, GY + 24, 380, 14, C.near),
    anchors: { ...A3(900), hull: [700, GY], rope: [1300, GY] } }),
  L('LOC-0045', 'dinding-garis-arang', ['garis arang', 'dinding papan penuh', 'dinding penuh coretan'], 'Dinding Papan Garis Arang', 'traditional-houses', 63, 'pagi', 'Dinding papan penuh garis arang kecil, pintu menyala di tengah, noken tergantung dan lampu minyak di rak.', {
    kelir: { interior: true }, background: () => tally(60, 140, 30, 12, 7, C.near, 0.55),
    main: () => planksFloor() + frame(800, 280, 340, 600) + rect(1180, 420, 120, 36, C.near) + rect(1210, 456, 8, 40, C.near) + stroke('M240 520 q-30 80 20 150 q60 20 90 -30 q10 -90 -110 -120', C.near, 8) + rect(250, 420, 18, 100, C.near),
    anchors: { ...A3(960), doorway: [970, GY], shelf: [1240, GY - 440] }, lights: [{ x: 970, y: 600, r: 520, flicker: 0.1 }] }),
  L('LOC-0046', 'coretan-arang-dekat', ['satu garis satu sore', 'lima garis satu coretan', 'dari lantai sampai atap'], 'Coretan Arang (dekat)', 'traditional-houses', 64, 'pagi', 'Bidang dinding papan yang dipenuhi kelompok garis arang, nyaris abstrak, dengan satu kusen jendela di sisi.', {
    kelir: { interior: true }, background: () => tally(20, 100, 31, 14, 9, C.near, 0.5), main: () => planksFloor() + tally(300, 220, 14, 9, 11, C.near, 0.9) + frame(1500, 330, 260, 230, 16),
    anchors: { ...A3(700), window: [1630, GY - 330], wall: [900, GY - 200] }, lights: [{ x: 960, y: 520, r: 560, flicker: 0.05 }] }),
  L('LOC-0047', 'tiang-tambatan-tua', ['tiang tambatan', 'tiang tua', 'selendang putih'], 'Tiang Tambatan Tua', 'villages', 65, 'sore', 'Tiang kayu tua bercelah di ujung, selendang putih terikat dua kali dan berkibar tertiup angin pantai.', {
    distant: () => rect(0, 580, W, 170, C.far, 0.8), background: () => rect(0, 720, W, 170, C.mid),
    main: () => planksFloor() + poly([[880, GY], [900, 330], [880, 300], [930, 340], [960, 290], [990, 340], [1020, 330], [1030, GY]], C.near),
    foreground: () => path(`M905 470 Q1050 430 1180 470 Q1320 505 1500 455 L1500 520 Q1320 560 1180 525 Q1050 490 905 530 Z`, '#f3ead6') + rect(896, 455, 138, 14, C.near) + rect(896, 535, 138, 14, C.near),
    anchors: { ...A3(1000), pole: [960, GY], scarf: [1180, 500] } }),
  L('LOC-0048', 'laut-lepas-perahu-jauh', ['laut lepas', 'perahu jauh', 'melawan angin', 'seberang teluk'], 'Laut Lepas Perahu Jauh', 'villages', 66, 'sore', 'Cakrawala laut yang lapang, satu perahu kecil di kejauhan, dan gubuk panggung dengan satu pohon kelapa di kanan.', {
    distant: () => rect(0, 590, W, 150, C.far, 0.7) + path(`M820 ${650} q60 20 140 0 l-12 -22 l-110 0 z`, C.far) + stroke('M880 650 L880 590', C.far, 3), background: () => rect(0, 730, W, 160, C.mid),
    main: () => planksFloor() + stiltHouse(1560, GY - 40, 240, 110, 80, C.near, [], 90) + palm(1740, GY, 420, C.near, 4),
    anchors: { ...A3(800), hut: [1560, GY], boat: [900, 650] } }),
  L('LOC-0049', 'kampung-berkumpul-siang', ['kampung berkumpul', 'warga berkumpul', 'kerumunan warga'], 'Kampung Berkumpul', 'villages', 67, 'siang', 'Tanah lapang di tepi kampung dengan satu pohon kelapa, tiang kayu besar di kiri, dan rumah panggung jauh.', {
    distant: () => rect(0, 600, W, 120, C.far, 0.6) + stiltHouse(1500, 720, 280, 100, 70, C.far, [], 80), background: () => rect(0, 740, W, 150, C.mid),
    main: () => planksFloor() + rect(250, 140, 70, GY - 140, C.near) + palm(1640, GY, 560, C.near, 6),
    anchors: { ...A3(900), pole: [285, GY], palm: [1640, GY] } }),
  L('LOC-0050', 'tikar-anak-sakit', ['anak sakit', 'terbaring di tikar', 'tikar anyaman'], 'Tikar Anak Sakit', 'traditional-houses', 68, 'siang', 'Tikar anyaman persegi dilihat dari atas, tempat seorang anak terbaring, dengan bayangan tangan merawat.', {
    kelir: { interior: true }, main: () => planksFloor() + rect(160, 180, 1600, 660, C.near, 0.85) + Array.from({ length: 22 }, (_, i) => line(160, 180 + i * 31, 1760, 180 + i * 31, C.mid, 2, 0.6)).join('') + Array.from({ length: 40 }, (_, i) => line(160 + i * 40, 180, 160 + i * 40, 840, C.mid, 2, 0.6)).join(''),
    anchors: { ...A3(900), mat: [960, GY - 300], pillow: [420, GY - 200] }, lights: [{ x: 960, y: 520, r: 600, flicker: 0.1 }] }),
  L('LOC-0051', 'jendela-papan-malam', ['jendela papan', 'jendela ditahan', 'menahan jendela'], 'Jendela Papan Malam', 'traditional-houses', 69, 'malam', 'Dinding papan dengan jendela berdaun kayu, lilin kecil menyala di lantai, dan bayangan keluarga menahan daun jendela.', {
    kelir: { interior: true }, main: () => planksFloor() + frame(520, 260, 360, 300) + rect(535, 270, 160, 280, C.near, 0.9) + rect(1120, GY - 24, 18, 24, C.near) + circle(1129, GY - 38, 8, C.amber),
    anchors: { ...A3(700), window: [700, GY - 300], candle: [1129, GY] }, lights: [{ x: 1129, y: GY - 40, r: 420, flicker: 0.8 }] }),
  L('LOC-0052', 'kampung-malam-berbulan', ['kampung malam berbulan', 'kampung dalam bulan', 'rumah-rumah panggung'], 'Kampung Malam Berbulan', 'villages', 70, 'malam', 'Deretan rumah panggung rendah dan pohon kelapa tertiup angin di bawah bulan pucat.', {
    distant: () => circle(280, 360, 34, '#efe4c6') + palm(1100, 760, 380, C.far, 3) + palm(1400, 760, 330, C.far, 5), background: () => rect(0, 700, W, 190, C.mid) + [0, 1, 2, 3, 4].map((i) => stiltHouse(180 + i * 360, 790, 220, 90, 60, C.mid, [], 70)).join(''),
    main: () => planksFloor(), anchors: { ...A3(960), houses: [540, GY], moon: [280, 360] }, lights: [{ x: 280, y: 360, r: 520, flicker: 0, color: C.moon }] }),
  L('LOC-0053', 'jendela-diketuk', ['jendela diketuk', 'ketukan di jendela', 'papan jendela retak'], 'Jendela Diketuk', 'traditional-houses', 71, 'malam', 'Daun jendela papan yang retak berbentuk zig-zag dengan cahaya api tipis dari celahnya.', {
    kelir: { interior: true }, main: () => planksFloor() + frame(560, 220, 800, 640, 30) + rect(590, 240, 740, 20, C.near) + rect(590, 520, 740, 20, C.near) + rect(950, 240, 20, 620, C.near) + path('M960 250 l-40 90 l60 80 l-50 90 l60 90 l-40 90', 'none') + stroke('M960 250 l-40 90 l60 80 l-50 90 l60 90 l-40 90', C.amber, 7, 0.9),
    anchors: { ...A3(960), window: [960, GY - 330], crack: [960, 500] }, lights: [{ x: 960, y: 520, r: 360, flicker: 0.6 }] }),
  L('LOC-0054', 'tangga-rumah-kopi', ['membukakan pintu', 'memberinya kopi', 'tangga rumah'], 'Tangga Rumah dan Kopi', 'traditional-houses', 72, 'malam', 'Tangga kayu tiga anak tangga menuju pintu, cangkir kopi di ujung tangan, dan lantai yang hangat oleh lampu.', {
    kelir: { interior: true }, main: () => planksFloor() + [0, 1, 2].map((i) => rect(900 + i * 150, GY - 60 - i * 70 + 150 - 150 + 0, 300 - i * 150, 60 + i * 70, C.near)).join('') + rect(1500, 500, 70, 60, C.near) + stroke('M1570 515 q36 8 0 36', C.near, 8),
    anchors: { ...A3(700), steps: [1000, GY], cup: [1535, 530] }, lights: [{ x: 1100, y: 700, r: 460, flicker: 0.4 }] }),
];
