// Definisi 27 properti. Satuan rig (orang dewasa ±160), (0,0) = dasar tengah, atas = y negatif. Siluet gelap dengan aksen amber.
import { PROP_TONES as T } from './props.mjs';
import { PROP_DEFS_B } from './props-defs-b.mjs';
const n1 = (n) => Math.round(n * 10) / 10;
const R = (x, y, w, h, f = T.near, o) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" fill="${f}"${o != null ? ` fill-opacity="${o}"` : ''}/>`;
const P = (pts, f = T.near, o) => `<path d="M${pts.map((p) => `${n1(p[0])} ${n1(p[1])}`).join('L')}Z" fill="${f}"${o != null ? ` fill-opacity="${o}"` : ''}/>`;
const E = (cx, cy, rx, ry, f = T.near, o) => `<ellipse cx="${n1(cx)}" cy="${n1(cy)}" rx="${n1(rx)}" ry="${n1(ry)}" fill="${f}"${o != null ? ` fill-opacity="${o}"` : ''}/>`;
const L = (x1, y1, x2, y2, w = 2, f = T.near) => `<path d="M${n1(x1)} ${n1(y1)}L${n1(x2)} ${n1(y2)}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round"/>`;
const Q = (d, f = T.near, w = 2) => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round"/>`;
const glow = (cx, cy, r) => E(cx, cy, r * 2.2, r * 2.2, T.amber, 0.14) + E(cx, cy, r * 1.4, r * 1.4, T.amber, 0.28);

const flame = (cx, cy, h) => P([[cx - h * 0.28, cy], [cx, cy - h], [cx + h * 0.28, cy]], T.amber) + E(cx, cy, h * 0.28, h * 0.18, T.amber);
const tree = () => { let s = P([[-16, 0], [-9, -170], [9, -170], [16, 0]], T.near) + L(-4, -150, -62, -214, 9) + L(4, -140, 70, -200, 8) + L(0, -170, 12, -260, 8);
  for (const [x, y, rx, ry] of [[-70, -250, 60, 40], [60, -240, 66, 44], [0, -318, 78, 50], [-10, -268, 90, 46]]) s += E(x, y, rx, ry);
  return s; };

export const PROP_DEFS = [
  { id: 'PRP-0001', slug: 'pohon', name: 'Pohon', category: 'nature', keywords: ['pohon', 'pohon besar', 'pohon tua', 'pohon beringin'], layer: 'back', height: 380, anchor_hints: ['tree_left', 'tree_right', 'beringin'], states: { default: tree } },
  { id: 'PRP-0002', slug: 'pintu', name: 'Pintu', category: 'architecture', keywords: ['pintu'], layer: 'back', height: 175, anchor_hints: ['front_door', 'house_door', 'back_door', 'hut_door', 'factory_door', 'shrine_door', 'door'], default_state: 'default',
    states: { default: () => R(-40, -175, 80, 175) + R(-34, -168, 68, 160, T.wood) + R(-34, -96, 68, 3, T.near) + E(24, -86, 4, 4, T.amber, 0.8),
      open: () => R(-40, -175, 80, 175) + R(-34, -168, 68, 160, '#0a0604') + P([[-40, -175], [-8, -165], [-8, -10], [-40, 0]], T.wood) + R(-36, -172, 3, 172, T.near) + E(30, -90, 20, 40, T.amber, 0.12) } },
  { id: 'PRP-0003', slug: 'jendela', name: 'Jendela', category: 'architecture', keywords: ['jendela'], layer: 'back', height: 85, lift: 88, anchor_hints: ['window'], default_state: 'default',
    states: { default: () => R(-36, -85, 72, 85) + R(-30, -79, 60, 73, '#0a0604') + L(0, -79, 0, -6, 3) + L(-30, -42, 30, -42, 3),
      lit: () => R(-36, -85, 72, 85) + R(-30, -79, 60, 73, T.amber, 0.85) + L(0, -79, 0, -6, 3) + L(-30, -42, 30, -42, 3) } },
  { id: 'PRP-0004', slug: 'kursi-kayu', name: 'Kursi Kayu', category: 'furniture', keywords: ['kursi', 'kursi kayu', 'bangku'], layer: 'back', height: 90, anchor_hints: ['bench', 'chair'], default_state: 'default',
    states: { default: () => R(-34, -44, 66, 7) + R(-30, -38, 6, 38) + R(24, -38, 6, 38) + R(-34, -92, 6, 50) + R(-34, -90, 4, 2) + R(-34, -80, 24, 4) + R(-34, -66, 24, 4),
      geser: () => `<g transform="rotate(-14 0 0) translate(16 0)">${R(-34, -44, 66, 7) + R(-30, -38, 6, 38) + R(24, -38, 6, 38) + R(-34, -92, 6, 50) + R(-34, -80, 24, 4) + R(-34, -66, 24, 4)}</g>` } },
  { id: 'PRP-0005', slug: 'meja', name: 'Meja', category: 'furniture', keywords: ['meja', 'meja kayu'], layer: 'back', height: 58, anchor_hints: ['table', 'lamp_table'], states: { default: () => R(-64, -58, 128, 8) + R(-56, -50, 8, 50) + R(48, -50, 8, 50) + R(-48, -28, 96, 4) } },
  { id: 'PRP-0006', slug: 'lemari', name: 'Lemari', category: 'furniture', keywords: ['lemari', 'lemari tua'], layer: 'back', height: 175, anchor_hints: ['wardrobe'],
    states: { default: () => R(-46, -175, 92, 175) + R(-40, -168, 38, 150, T.wood) + R(2, -168, 38, 150, T.wood) + E(-6, -96, 2.5, 4, T.amber, 0.7) + E(6, -96, 2.5, 4, T.amber, 0.7) + R(-50, -182, 100, 8) + R(-46, -12, 92, 12) } },
  { id: 'PRP-0007', slug: 'tempat-tidur', name: 'Tempat Tidur', category: 'furniture', keywords: ['tempat tidur', 'dipan', 'ranjang', 'kasur'], layer: 'back', height: 120, anchor_hints: ['bed'],
    states: { default: () => R(-100, -48, 200, 14) + R(-100, -34, 200, 34, T.mid, 0.0) + R(-104, -120, 7, 120) + R(97, -120, 7, 120) + R(-100, -60, 196, 16, T.cloth) + E(-76, -68, 20, 8, T.pale2) + P([[-104, -120], [104, -120], [96, -58], [-96, -58]], T.pale2, 0.22) + R(-104, -126, 208, 6) } },
  { id: 'PRP-0008', slug: 'lampu-minyak', name: 'Lampu Minyak', category: 'lighting', keywords: ['lampu minyak', 'lampu teplok', 'teplok', 'pelita'], layer: 'back', height: 34, lift: 0, anchor_hints: ['lamp_table', 'table'], default_state: 'default',
    states: { default: () => glow(0, -26, 12) + E(0, -9, 9, 8) + R(-3, -22, 6, 12) + R(-7, -4, 14, 4) + flame(0, -24, 14), unlit: () => E(0, -9, 9, 8) + R(-3, -22, 6, 12) + R(-7, -4, 14, 4) } },
  { id: 'PRP-0009', slug: 'lentera-berdiri', name: 'Lentera Berdiri', category: 'lighting', keywords: ['lentera berdiri', 'lampu jalan', 'lampu taman'], layer: 'back', height: 120, anchor_hints: ['street_lamp'], default_state: 'default',
    states: { default: () => glow(0, -104, 14) + R(-2, -100, 4, 100) + R(-8, -6, 16, 6) + P([[-9, -118], [9, -118], [11, -90], [-11, -90]]) + P([[-12, -120], [0, -132], [12, -120]]) + E(0, -104, 4, 8, T.amber),
      unlit: () => R(-2, -100, 4, 100) + R(-8, -6, 16, 6) + P([[-9, -118], [9, -118], [11, -90], [-11, -90]]) + P([[-12, -120], [0, -132], [12, -120]]) } },
  { id: 'PRP-0010', slug: 'obor', name: 'Obor', category: 'lighting', keywords: ['obor', 'api unggun'], layer: 'back', height: 125, anchor_hints: ['torch'], default_state: 'default', sway: { amp: 1.2, period: 1.4, pivot: 0 },
    states: { default: () => glow(0, -132, 18) + L(0, 0, 0, -108, 5, T.wood) + P([[-6, -104], [6, -104], [8, -120], [-8, -120]], T.near) + flame(0, -118, 28) + P([[-4, -120], [0, -146], [4, -120]], T.ember),
      unlit: () => L(0, 0, 0, -108, 5, T.wood) + P([[-6, -104], [6, -104], [8, -120], [-8, -120]], T.near) } },
  { id: 'PRP-0011', slug: 'cermin-tua', name: 'Cermin Tua', category: 'furniture', keywords: ['cermin', 'cermin tua', 'kaca besar'], layer: 'back', height: 160, anchor_hints: ['mirror'],
    states: { default: () => E(0, -100, 34, 52) + E(0, -100, 28, 46, '#1d2a3a') + E(-8, -116, 8, 20, T.pale2, 0.18) + R(-30, -52, 6, 52) + R(24, -52, 6, 52) + R(-34, -6, 68, 6) } },
  { id: 'PRP-0012', slug: 'sumur', name: 'Sumur', category: 'structure', keywords: ['sumur', 'sumur tua'], layer: 'back', height: 150, anchor_hints: ['well'],
    states: { default: () => E(0, -66, 46, 10) + R(-46, -66, 92, 66) + E(0, -66, 38, 7, '#0a0604') + R(-50, -150, 6, 88) + R(44, -150, 6, 88) + P([[-62, -150], [0, -184], [62, -150]]) + L(0, -150, 0, -88, 2) + E(0, -84, 8, 7, T.wood) } },
  { id: 'PRP-0013', slug: 'gentong', name: 'Gentong', category: 'household', keywords: ['gentong', 'tempayan', 'guci'], layer: 'back', height: 60, anchor_hints: ['jar'],
    states: { default: () => P([[-14, -60], [14, -60], [30, -34], [26, -8], [18, 0], [-18, 0], [-26, -8], [-30, -34]]) + R(-18, -66, 36, 7) + E(0, -62, 14, 3, T.wood) } },
  { id: 'PRP-0014', slug: 'kendi', name: 'Kendi', category: 'household', keywords: ['kendi', 'teko tanah'], layer: 'back', height: 32, anchor_hints: ['table', 'jar'],
    states: { default: () => E(0, -14, 12, 13) + R(-3, -34, 6, 14) + P([[10, -20], [22, -26], [22, -22], [12, -12]]) + P([[-12, -18], [-20, -28], [-16, -28], [-8, -16]]) } },
  { id: 'PRP-0015', slug: 'tikar', name: 'Tikar', category: 'household', keywords: ['tikar', 'tikar pandan'], layer: 'back', height: 8, anchor_hints: ['mat'],
    states: { default: () => R(-70, -5, 140, 5, T.cloth) + R(-70, -2, 140, 2, T.near) + R(-60, -5, 2, 5, T.amber, 0.35) + R(-20, -5, 2, 5, T.amber, 0.35) + R(24, -5, 2, 5, T.amber, 0.35) + R(60, -5, 2, 5, T.amber, 0.35) } },
  { id: 'PRP-0016', slug: 'peti-kayu', name: 'Peti Kayu', category: 'household', keywords: ['peti', 'peti kayu', 'peti tua', 'kotak kayu'], layer: 'back', height: 50, anchor_hints: ['chest'],
    states: { default: () => R(-44, -48, 88, 48) + P([[-46, -48], [-40, -62], [40, -62], [46, -48]]) + R(-44, -30, 88, 4, T.metal) + R(-4, -40, 8, 12, T.amber, 0.7) } },
  { id: 'PRP-0017', slug: 'batu-nisan', name: 'Batu Nisan', category: 'cemetery', keywords: ['nisan', 'batu nisan', 'makam kecil'], layer: 'back', height: 75, anchor_hints: ['grave_left', 'grave'],
    states: { default: () => P([[-16, 0], [-16, -62], [-8, -76], [8, -76], [16, -62], [16, 0]]) + R(-12, -48, 24, 2, T.wood) + R(-1, -64, 2, 22, T.wood) + E(0, -3, 22, 5, T.mid) } },
  { id: 'PRP-0018', slug: 'boneka', name: 'Boneka', category: 'toy', keywords: ['boneka', 'boneka kain'], layer: 'back', height: 36, anchor_hints: ['toy'],
    states: { default: () => E(0, -28, 7, 7, T.pale2) + R(-8, -22, 16, 18, T.cloth) + L(-8, -20, -16, -8, 3, T.pale2) + L(8, -20, 16, -10, 3, T.pale2) + L(-4, -4, -5, 0, 3, T.pale2) + L(4, -4, 5, 0, 3, T.pale2) + E(-2.5, -29, 1, 1.4) + E(2.5, -29, 1, 1.4) } },
  { id: 'PRP-0019', slug: 'keris', name: 'Keris', category: 'weapon', keywords: ['keris', 'keris pusaka'], layer: 'back', height: 44, anchor_hints: ['altar'],
    states: { default: () => P([[-1.5, -40], [1.5, -40], [3.5, -14], [0, -10], [-3.5, -14]], T.metal) + R(-5, -12, 10, 3, T.amber, 0.8) + P([[-3, -9], [3, -9], [4, 0], [-4, 0]], T.wood) } },
  { id: 'PRP-0020', slug: 'cangkul', name: 'Cangkul', category: 'tool', keywords: ['cangkul', 'pacul'], layer: 'back', height: 112, anchor_hints: ['tool'],
    states: { default: () => `<g transform="rotate(8 0 0)">${L(0, 0, 0, -108, 4, T.wood) + P([[-1, -108], [-30, -104], [-28, -90], [-1, -96]], T.metal)}</g>` } },
  { id: 'PRP-0021', slug: 'sepeda-tua', name: 'Sepeda Tua', category: 'vehicle', keywords: ['sepeda', 'sepeda tua', 'sepeda onthel'], layer: 'back', height: 95, anchor_hints: ['bike'],
    states: { default: () => Q('M-58 -30m-30 0a30 30 0 1 0 60 0a30 30 0 1 0 -60 0', T.near, 3) + Q('M28 -30m-30 0a30 30 0 1 0 60 0a30 30 0 1 0 -60 0', T.near, 3) + L(-58, -30, -22, -74, 3) + L(-22, -74, 20, -74, 3) + L(20, -74, 28, -30, 3) + L(-58, -30, -6, -30, 3) + L(-6, -30, -22, -74, 3) + L(20, -74, 14, -92, 3) + L(8, -92, 24, -94, 3) + R(-32, -80, 22, 5) } },
  { id: 'PRP-0022', slug: 'gerobak', name: 'Gerobak', category: 'vehicle', keywords: ['gerobak', 'gerobak kayu', 'pedati'], layer: 'back', height: 100, anchor_hints: ['cart'],
    states: { default: () => R(-70, -64, 120, 8) + P([[-72, -64], [-74, -96], [-66, -96], [-62, -64]]) + P([[46, -64], [50, -92], [58, -92], [54, -64]]) + L(50, -60, 104, -54, 4) + Q('M-10 -26m-26 0a26 26 0 1 0 52 0a26 26 0 1 0 -52 0', T.near, 5) + L(-10, -52, -10, 0, 2) + L(-36, -26, 16, -26, 2) } },
  { id: 'PRP-0023', slug: 'kain-putih', name: 'Kain Putih', category: 'cloth', keywords: ['kain putih', 'kain kafan'], layer: 'front', height: 135, anchor_hints: ['hanging'], sway: { amp: 3.5, period: 2.6, pivot: -135 },
    states: { default: () => L(-24, -135, 24, -135, 3) + P([[-22, -134], [22, -134], [26, -80], [20, -20], [8, -4], [-4, -22], [-14, -4], [-24, -60]], T.pale, 0.92) } },
  { id: 'PRP-0024', slug: 'foto-keluarga', name: 'Foto Keluarga', category: 'decoration', keywords: ['foto keluarga', 'bingkai foto'], layer: 'back', height: 52, lift: 110, anchor_hints: ['photo_wall'],
    states: { default: () => R(-34, -52, 68, 52) + R(-29, -47, 58, 42, '#2a2118') + E(-12, -26, 5, 6, T.pale2, 0.5) + E(2, -26, 5, 6, T.pale2, 0.5) + E(16, -24, 4, 5, T.pale2, 0.5) + R(-14, -20, 10, 14, T.pale2, 0.4) + R(0, -20, 10, 14, T.pale2, 0.4) } },
  { id: 'PRP-0025', slug: 'ember', name: 'Ember', category: 'household', keywords: ['ember', 'timba'], layer: 'back', height: 30, anchor_hints: ['well'], default_state: 'default',
    states: { default: () => P([[-12, -28], [12, -28], [9, 0], [-9, 0]]) + Q('M-12 -28Q0 -44 12 -28', T.near, 2) + E(0, -28, 12, 2.5, '#0a0604'),
      fallen: () => `<g transform="translate(0 -9) rotate(-86 0 9)">${P([[-12, -28], [12, -28], [9, 0], [-9, 0]]) + E(0, -28, 12, 2.5, '#0a0604')}</g>` + E(-26, -2, 30, 3, T.water, 0.5) } },
  { id: 'PRP-0026', slug: 'tirai', name: 'Tirai', category: 'decoration', keywords: ['tirai', 'gorden', 'kelambu'], layer: 'front', height: 150, lift: 24, anchor_hints: ['window'], sway: { amp: 2.2, period: 3.2, pivot: -150 },
    states: { default: () => R(-44, -154, 88, 4) + P([[-42, -150], [-8, -150], [-14, -90], [-10, -10], [-26, -2], [-34, -60]], T.cloth, 0.9) + P([[8, -150], [42, -150], [36, -62], [30, -2], [14, -8], [12, -90]], T.cloth, 0.9) } },
  { id: 'PRP-0027', slug: 'golok', name: 'Golok', category: 'weapon', keywords: ['golok', 'parang'], layer: 'back', height: 56, anchor_hints: ['tool'],
    states: { default: () => P([[-3, -54], [8, -52], [9, -22], [-3, -18]], T.metal) + R(-4, -18, 6, 16, T.wood) + R(-6, -20, 10, 3, T.near) } },
];
PROP_DEFS.push(...PROP_DEFS_B);
