// Efek visual lingkungan. Murni (tanpa import), deterministik terhadap (t, seed), jalan di Node dan browser.
// Semua digambar di koordinat dunia 1920×1080 dan hanya memakai fill-opacity/stroke-opacity (resvg panik pada opacity di luar kanvas).
const FXW = 1920, FXH = 1080;

const fx_f1 = (n) => Math.round(n * 10) / 10;
const fx_hash = (i, k = 0) => { const x = Math.sin(i * 127.1 + k * 311.7 + 17.3) * 43758.5453; return x - Math.floor(x); }; // 0..1
const fx_wrap = (v, m) => ((v % m) + m) % m;
const fx_circ = (x, y, r, f, o) => `<circle cx="${fx_f1(x)}" cy="${fx_f1(y)}" r="${fx_f1(r)}" fill="${f}" fill-opacity="${fx_f1(o * 100) / 100}"/>`;
const fx_ell = (x, y, rx, ry, f, o) => `<ellipse cx="${fx_f1(x)}" cy="${fx_f1(y)}" rx="${fx_f1(rx)}" ry="${fx_f1(ry)}" fill="${f}" fill-opacity="${fx_f1(o * 100) / 100}"/>`;
const fx_ln = (x1, y1, x2, y2, c, w, o) => `<path d="M${fx_f1(x1)} ${fx_f1(y1)}L${fx_f1(x2)} ${fx_f1(y2)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-opacity="${fx_f1(o * 100) / 100}" stroke-linecap="round"/>`;
const fx_bird = (x, y, s, flap, c) => { const w = Math.sin(flap) * 0.6; return `<path d="M${fx_f1(x - s)} ${fx_f1(y - s * w)}Q${fx_f1(x - s * 0.4)} ${fx_f1(y - s * 0.4)} ${fx_f1(x)} ${fx_f1(y)}Q${fx_f1(x + s * 0.4)} ${fx_f1(y - s * 0.4)} ${fx_f1(x + s)} ${fx_f1(y - s * w)}" fill="none" stroke="${c}" stroke-width="${fx_f1(s * 0.28)}" stroke-linecap="round"/>`; };

export const EFFECTS = {
  'FX-0001': { slug: 'hujan', name: 'Hujan', category: 'weather', keywords: ['hujan', 'gerimis', 'hujan deras'], render: (t) => {
    let s = ''; for (let i = 0; i < 140; i++) { const sp = 1100 + fx_hash(i, 1) * 500, x = fx_wrap(fx_hash(i) * (FXW + 300) - t * 260, FXW + 300) - 150, y = fx_wrap(fx_hash(i, 2) * FXH + t * sp, FXH + 120) - 60; s += fx_ln(x, y, x - 14, y + 46, '#b9a584', 1.6, 0.18 + fx_hash(i, 3) * 0.22); }
    return `<rect width="${FXW}" height="${FXH}" fill="#0a0a14" fill-opacity="0.18"/>${s}`; } },
  'FX-0002': { slug: 'petir', name: 'Petir', category: 'weather', keywords: ['petir', 'kilat', 'guntur', 'halilintar'], render: (t) => {
    const per = 5.5, k = Math.floor(t / per), ph = t - k * per, off = 0.6 + fx_hash(k) * 2.4, d = ph - off;
    const fl = d >= 0 && d < 0.5 ? (d < 0.08 ? 1 : d < 0.16 ? 0.25 : d < 0.24 ? 0.9 : Math.max(0, 0.5 - (d - 0.24) * 2)) : 0;
    if (fl <= 0) return '';
    let x = 300 + fx_hash(k, 5) * 1300, y = 0, d2 = ''; for (let i = 0; i < 9; i++) { d2 += `${i ? 'L' : 'M'}${fx_f1(x)} ${fx_f1(y)}`; x += (fx_hash(k, 10 + i) - 0.5) * 140; y += 90 + fx_hash(k, 20 + i) * 40; }
    return `<rect width="${FXW}" height="${FXH}" fill="#dfe6ff" fill-opacity="${fx_f1(fl * 35) / 100}"/><path d="${d2}" fill="none" stroke="#f4f7ff" stroke-width="5" stroke-opacity="${fx_f1(fl * 100) / 100}" stroke-linejoin="round"/>`; } },
  'FX-0003': { slug: 'asap', name: 'Asap', category: 'atmosphere', keywords: ['asap', 'mengepul', 'berasap'], render: (t) => {
    let s = ''; for (let i = 0; i < 9; i++) { const u = fx_wrap(t / 7 + i / 9, 1), x = 1480 + Math.sin(u * 6 + i) * 60 + u * 90, y = 880 - u * 620; s += fx_ell(x, y, 30 + u * 90, 20 + u * 60, '#8a8070', 0.28 * Math.sin(Math.PI * u)); } return s; } },
  'FX-0004': { slug: 'api-dan-bara', name: 'Api dan Bara', category: 'fire', keywords: ['api', 'kobaran', 'bara', 'terbakar'], render: (t) => {
    let s = fx_ell(960, 872, 150, 26, '#e8a33a', 0.12 + 0.05 * Math.sin(t * 9));
    for (let i = 0; i < 44; i++) { const u = fx_wrap(t * (0.25 + fx_hash(i) * 0.3) + fx_hash(i, 1), 1), x = 960 + (fx_hash(i, 2) - 0.5) * 200 + Math.sin(u * 7 + i) * 24, y = 880 - u * 420; s += fx_circ(x, y, 2 + fx_hash(i, 3) * 3 * (1 - u), i % 3 ? '#e8a33a' : '#c4621f', 0.9 * (1 - u)); } return s; } },
  'FX-0005': { slug: 'angin-dan-daun', name: 'Angin dan Daun', category: 'weather', keywords: ['angin', 'berhembus', 'daun berguguran', 'daun kering'], render: (t) => {
    let s = ''; for (let i = 0; i < 22; i++) { const sp = 160 + fx_hash(i) * 200, x = fx_wrap(fx_hash(i, 1) * FXW + t * sp, FXW + 100) - 50, y = 560 + fx_hash(i, 2) * 380 + Math.sin(t * 2 + i) * 40, a = t * 3 + i; s += `<path d="M${fx_f1(x)} ${fx_f1(y)}l${fx_f1(Math.cos(a) * 14)} ${fx_f1(Math.sin(a) * 7)}l${fx_f1(Math.cos(a + 2) * 8)} ${fx_f1(Math.sin(a + 2) * 8)}Z" fill="#241608" fill-opacity="0.8"/>`; } return s; } },
  'FX-0006': { slug: 'kabut-tebal', name: 'Kabut Tebal', category: 'atmosphere', keywords: ['kabut tebal', 'kabut pekat', 'berkabut tebal'], render: (t) => {
    let s = ''; for (let i = 0; i < 7; i++) s += fx_ell(fx_wrap(fx_hash(i) * FXW + t * (8 + i * 3), FXW + 800) - 400, 560 + i * 55, 520 + fx_hash(i, 1) * 300, 60 + fx_hash(i, 2) * 40, '#b9a584', 0.2); return s; } },
  'FX-0007': { slug: 'gagak-terbang', name: 'Gagak Terbang', category: 'animals', keywords: ['gagak', 'burung gagak'], render: (t) => {
    let s = ''; for (let i = 0; i < 6; i++) { const u = fx_wrap(t / 14 + i * 0.07 + 0.1, 1), x = -80 + u * (FXW + 160), y = 160 + i * 38 + Math.sin(u * 9 + i) * 30; s += fx_bird(x, y, 18 + (i % 3) * 5, t * 9 + i, '#0a0604'); } return s; } },
  'FX-0008': { slug: 'kelelawar', name: 'Kelelawar', category: 'animals', keywords: ['kelelawar', 'kalong'], render: (t) => {
    let s = ''; for (let i = 0; i < 7; i++) { const u = fx_wrap(t / 9 + fx_hash(i) , 1), x = (i % 2 ? FXW + 60 - u * (FXW + 120) : -60 + u * (FXW + 120)), y = 180 + fx_hash(i, 1) * 300 + Math.sin(t * 3 + i * 2) * 60; s += fx_bird(x, y, 14 + fx_hash(i, 2) * 8, t * 16 + i, '#0a0604'); } return s; } },
  'FX-0009': { slug: 'kunang-kunang', name: 'Kunang-kunang', category: 'atmosphere', keywords: ['kunang-kunang', 'kunang'], render: (t) => {
    let s = ''; for (let i = 0; i < 26; i++) { const x = fx_hash(i) * FXW + Math.sin(t * 0.6 + i) * 50, y = 520 + fx_hash(i, 1) * 400 + Math.cos(t * 0.5 + i * 2) * 40, o = 0.25 + 0.65 * Math.max(0, Math.sin(t * 2.2 + i * 1.9)); s += fx_circ(x, y, 9, '#e8a33a', o * 0.18) + fx_circ(x, y, 3, '#f4d58a', o); } return s; } },
  'FX-0010': { slug: 'debu-melayang', name: 'Debu Melayang', category: 'atmosphere', keywords: ['debu', 'serbuk'], render: (t) => {
    let s = ''; for (let i = 0; i < 60; i++) s += fx_circ(fx_wrap(fx_hash(i) * FXW + t * (6 + fx_hash(i, 1) * 10), FXW), fx_wrap(fx_hash(i, 2) * FXH + t * (3 + fx_hash(i, 3) * 8), FXH), 1 + fx_hash(i, 4) * 2, '#cfc2a6', 0.15 + fx_hash(i, 5) * 0.25); return s; } },
  'FX-0011': { slug: 'vinyet-gelap', name: 'Vinyet Gelap', category: 'grading', keywords: ['mencekam', 'suasana mencekam'], render: (t) => `<defs><radialGradient id="fxvig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${fx_f1((0.55 + 0.05 * Math.sin(t * 1.3)) * 100) / 100}"/></radialGradient></defs><rect width="${FXW}" height="${FXH}" fill="url(#fxvig)"/>` },
  'FX-0012': { slug: 'lampu-berkedip', name: 'Lampu Berkedip', category: 'grading', keywords: ['berkedip', 'kedip', 'lampu berkedip'], render: (t) => {
    const k = Math.floor(t * 9), dark = fx_hash(k) > 0.72 ? 0.5 : fx_hash(k, 1) > 0.9 ? 0.25 : 0; return dark ? `<rect width="${FXW}" height="${FXH}" fill="#000" fill-opacity="${dark}"/>` : ''; } },
  'FX-0013': { slug: 'gerimis-halus', name: 'Gerimis Halus', category: 'weather', keywords: ['gerimis halus', 'rintik'], render: (t) => {
    let s = ''; for (let i = 0; i < 70; i++) { const x = fx_wrap(fx_hash(i) * FXW - t * 60, FXW + 100) - 50, y = fx_wrap(fx_hash(i, 2) * FXH + t * 520, FXH + 60) - 30; s += fx_ln(x, y, x - 3, y + 18, '#b9c2d0', 1, 0.15 + fx_hash(i, 3) * 0.15); } return s; } },
  'FX-0014': { slug: 'cipratan-air', name: 'Cipratan Air', category: 'weather', keywords: ['cipratan', 'riak', 'percikan air'], render: (t) => {
    let s = ''; for (let i = 0; i < 10; i++) { const u = fx_wrap(t * 0.8 + fx_hash(i), 1); s += `<ellipse cx="${fx_f1(fx_hash(i, 1) * FXW)}" cy="${fx_f1(820 + fx_hash(i, 2) * 200)}" rx="${fx_f1(10 + u * 60)}" ry="${fx_f1(3 + u * 14)}" fill="none" stroke="#cfd8e6" stroke-width="2" stroke-opacity="${fx_f1((1 - u) * 45) / 100}"/>`; } return s; } },
  'FX-0015': { slug: 'bayangan-merayap', name: 'Bayangan Merayap', category: 'supernatural', keywords: ['bayangan merayap', 'bayangan bergerak', 'bayangan hitam'], render: (t) => {
    const x = -300 + fx_wrap(t / 12, 1) * (FXW + 600); return `<ellipse cx="${fx_f1(x)}" cy="780" rx="260" ry="420" fill="#000" fill-opacity="0.35"/><ellipse cx="${fx_f1(x - 90)}" cy="860" rx="140" ry="300" fill="#000" fill-opacity="0.25"/>`; } },
  'FX-0016': { slug: 'mata-menyala', name: 'Mata Menyala', category: 'supernatural', keywords: ['mata menyala', 'mata merah', 'mata bercahaya'], render: (t) => {
    let s = ''; for (let i = 0; i < 4; i++) { const o = 0.5 + 0.5 * Math.max(0, Math.sin(t * 1.6 + i * 2.3)), x = 260 + i * 420 + fx_hash(i) * 80, y = 540 + fx_hash(i, 1) * 120; s += fx_circ(x, y, 14, '#d42a1c', o * 0.25) + fx_circ(x - 18, y, 5, '#ff5a3a', o) + fx_circ(x + 18, y, 5, '#ff5a3a', o); } return s; } },
  'FX-0017': { slug: 'nafas-dingin', name: 'Napas Dingin', category: 'atmosphere', keywords: ['napas dingin', 'hawa dingin', 'dingin menusuk', 'uap napas'], render: (t) => {
    let s = ''; for (let i = 0; i < 8; i++) { const u = fx_wrap(t * 0.5 + i / 8, 1); s += fx_circ(900 + u * 160 + Math.sin(u * 6 + i) * 20, 420 - u * 120, 18 + u * 40, '#dfe6f0', (1 - u) * 0.18); } return s; } },
  'FX-0018': { slug: 'embun-kaca', name: 'Embun Kaca', category: 'grading', keywords: ['embun', 'berembun', 'kabut kaca'], render: (t) => `<rect width="${FXW}" height="${FXH}" fill="#cfd8e6" fill-opacity="${fx_f1(10 + Math.sin(t * 0.8) * 3) / 100}"/>` },
  'FX-0019': { slug: 'percikan-api', name: 'Percikan Api', category: 'fire', keywords: ['percikan api', 'bunga api', 'memercik'], render: (t) => {
    let s = ''; for (let i = 0; i < 30; i++) { const u = fx_wrap(t * 0.9 + fx_hash(i), 1); s += fx_circ(700 + fx_hash(i, 1) * 520 + Math.sin(u * 5 + i) * 40, 900 - u * 520, 2 + fx_hash(i, 2) * 3, '#ffb347', (1 - u) * 0.9); } return s; } },
  'FX-0020': { slug: 'gerhana-merah', name: 'Cahaya Merah Darah', category: 'grading', keywords: ['cahaya merah', 'langit merah', 'bulan darah', 'merah darah'], render: (t) => `<rect width="${FXW}" height="${FXH}" fill="#7a0c0c" fill-opacity="${fx_f1(16 + Math.sin(t * 1.3) * 4) / 100}"/>` },
  'FX-0021': { slug: 'bisikan-asap-hitam', name: 'Asap Hitam', category: 'supernatural', keywords: ['asap hitam', 'kabut hitam', 'asap pekat'], render: (t) => {
    let s = ''; for (let i = 0; i < 9; i++) { const u = fx_wrap(t * 0.18 + i / 9, 1); s += fx_ell(300 + fx_hash(i) * 1300 + Math.sin(t + i) * 60, 980 - u * 520, 180 + u * 140, 80 + u * 70, '#050505', (1 - u) * 0.35); } return s; } },
};

/** Gambar efek `id` pada waktu t (detik). Tidak dikenal → string kosong. */
export function renderEffect(id, t) { const e = EFFECTS[id]; return e ? `<g>${e.render(t)}</g>` : ''; }
export function validateEffect(id) {
  const e = EFFECTS[id], errs = [];
  if (!e) return [`efek ${id} tidak ada di engine`];
  for (const t of [0, 0.37, 1.9, 6.2]) { const s = e.render(t); if (/NaN|undefined|Infinity/.test(s)) errs.push(`${id} t=${t}: keluaran rusak`); if (/ opacity="/.test(s)) errs.push(`${id}: memakai atribut opacity`); }
  return errs;
}
