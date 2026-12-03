// Tampilan "kelir" (layar wayang): latar amber bercahaya, siluet nyaris hitam, bidang gelap di bawah tempat subtitle,
// header seri, label pembicara, dialog berwarna amber, watermark opsional, dan kartu penutup.
// Murni (tanpa I/O): semua fungsi mengembalikan string SVG. Hanya memakai fill-opacity/stroke-opacity (resvg).
const r1 = (n) => Math.round(n * 10) / 10;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const KELIR = {
  serif: 'Crimson Text, DejaVu Serif, serif',
  sans: 'Fira Sans Medium, Fira Sans, DejaVu Sans, sans-serif',
  cream: '#f3e9d2', amber: '#e8b25c', tan: '#c9b48c',
  groundAt: 0.62, // pada format vertikal, garis tanah berada di 62% tinggi frame; sisanya bidang gelap untuk subtitle
};

const PAL = {
  day: { top: '#a38660', mid: '#d9b47c', glow: '#f3d9a2', far: '#9a7a50', bg: '#5d4125', main: '#15100a', fg: '#090604', ground: ['#2b1d11', '#0a0604'] },
  dusk: { top: '#7b5430', mid: '#d38d43', glow: '#f7c576', far: '#8a5a2e', bg: '#4d2f14', main: '#120b06', fg: '#080503', ground: ['#241408', '#0a0604'] },
  night: { top: '#0b0705', mid: '#2d1a0b', glow: '#b8742a', far: '#2a1a0c', bg: '#1b1008', main: '#0b0705', fg: '#060403', ground: ['#140c06', '#060403'] },
};
export const toneOf = (time) => (['pagi', 'siang'].includes(time) ? 'day' : ['sore', 'subuh'].includes(time) ? 'dusk' : 'night');
export const palette = (tone) => PAL[tone] ?? PAL.night;

const rgb = (h) => [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
const lum = ([r, g, b]) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
const isAmber = ([r, g, b]) => r > 190 && g > 110 && b < 120 && r - b > 90;

/** Warnai ulang semua warna heks (kecuali aksen amber, dan — jika keepLight — warna terang seperti kain putih) menjadi satu nada. */
export function kelirTint(svg, to, keepLight = false) {
  return svg.replace(/#([0-9a-fA-F]{6})\b/g, (m, h) => { const c = rgb(h); return isAmber(c) || (keepLight && lum(c) > 0.62) ? m : to; });
}

/** Latar kelir pada koordinat dunia 1920×1080 (diperluas jauh ke segala arah). Interior diberi garis papan vertikal. */
export function kelirBackdrop(tone, interior = false, glowX = 960) {
  const p = palette(tone), gl = tone === 'night' ? 0.55 : 0.9;
  const planks = interior ? Array.from({ length: 26 }, (_, i) => `<rect x="${i * 76 - 20}" y="-300" width="3" height="1400" fill="#000" fill-opacity="0.16"/>`).join('') : '';
  return `<defs><linearGradient id="kbg" gradientUnits="userSpaceOnUse" x1="0" y1="-120" x2="0" y2="900"><stop offset="0" stop-color="${p.top}"/><stop offset="1" stop-color="${p.mid}"/></linearGradient>`
    + `<radialGradient id="kglow" gradientUnits="userSpaceOnUse" cx="${r1(glowX)}" cy="700" r="980"><stop offset="0" stop-color="${p.glow}" stop-opacity="${gl}"/><stop offset="1" stop-color="${p.glow}" stop-opacity="0"/></radialGradient></defs>`
    + `<rect x="-3000" y="-2400" width="7920" height="4800" fill="url(#kbg)"/><rect x="-3000" y="-2400" width="7920" height="4800" fill="url(#kglow)"/>${planks}`;
}

/** Bidang tanah gelap di bawah garis tanah gy (meluas ke bawah supaya aman untuk bingkai vertikal). */
export function kelirGround(tone, gy) {
  const p = palette(tone);
  return `<defs><linearGradient id="kgnd" gradientUnits="userSpaceOnUse" x1="0" y1="${gy}" x2="0" y2="${gy + 760}"><stop offset="0" stop-color="${p.ground[0]}"/><stop offset="1" stop-color="${p.ground[1]}"/></linearGradient></defs>`
    + `<rect x="-3000" y="${gy}" width="7920" height="2400" fill="url(#kgnd)"/>`
    + `<rect x="-3000" y="${gy - 3}" width="7920" height="4" fill="${p.glow}" fill-opacity="${tone === 'night' ? 0.12 : 0.28}"/>`;
}

/** Vinyet + bidang gelap bawah (koordinat piksel keluaran). */
export function kelirVignette(W, H, land) {
  const from = land ? 0.78 : KELIR.groundAt + 0.04;
  return `<defs><radialGradient id="kvig" cx="0.5" cy="0.45" r="0.78"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.5"/></radialGradient>`
    + `<linearGradient id="kplate" x1="0" y1="${from}" x2="0" y2="${r1(from + 0.2)}"><stop offset="0" stop-color="#0a0604" stop-opacity="0"/><stop offset="1" stop-color="#0a0604" stop-opacity="0.78"/></linearGradient></defs>`
    + `<rect width="${W}" height="${H}" fill="url(#kvig)"/><rect y="${r1(H * from)}" width="${W}" height="${r1(H * (1 - from))}" fill="url(#kplate)"/>`;
}

const spaced = (text, em) => ({ text: esc(text), ls: em });

/** Header seri di atas (mis. "ANGIN DARI LAUT · BAGIAN 5 / 5") dan watermark opsional. */
export function kelirHeader({ W, H, series, handle, t }) {
  const land = W >= H, size = Math.round((land ? H : W) * (land ? 0.028 : 0.024)), y = Math.round(H * (land ? 0.075 : 0.071));
  let s = '';
  if (series) s += `<text x="${r1(W / 2)}" y="${y}" font-family="${KELIR.serif}" font-size="${size}" text-anchor="middle" letter-spacing="${r1(size * 0.2)}" fill="${KELIR.tan}" fill-opacity="0.62">${esc(String(series).toUpperCase())}</text>`;
  if (handle) {
    const right = Math.floor(t / 9) % 2 === 1, fs = Math.round((land ? H : W) * 0.028), x = right ? W - Math.round(W * 0.04) : Math.round(W * 0.04), a = right ? 'end' : 'start', yy = y + Math.round(size * 2.1);
    s += `<text x="${x}" y="${yy}" font-family="${KELIR.sans}" font-size="${fs}" text-anchor="${a}" fill="#ffffff" fill-opacity="0.34">${esc(handle)}</text>`;
  }
  return s;
}

/** Subtitle kelir: narasi krem, dialog amber, label pembicara huruf kapital berjarak di atas baris pertama. Fade 0,25 dtk. */
export function kelirSubtitle(cue, t, fmt) {
  const W = fmt.w, H = fmt.h, land = W >= H, size = Math.round(land ? H * 0.05 : W * 0.037), lh = size * 1.28;
  const fade = clamp((t - cue.start) / 0.25, 0, 1) * clamp((cue.end - t) / 0.25, 0, 1);
  if (fade <= 0.004) return { svg: '', rect: null };
  const y1 = Math.round(H * (land ? 0.87 : 0.737)), cx = W / 2, color = cue.dialog ? KELIR.amber : KELIR.cream, widest = Math.max(...cue.lines.map((l) => l.length)) * size * 0.5;
  const fo = r1(fade * 100) / 100;
  let svg = '';
  if (cue.speaker) svg += `<text x="${r1(cx)}" y="${r1(y1 - size * 1.35)}" font-family="${KELIR.serif}" font-size="${r1(size * 0.5)}" text-anchor="middle" letter-spacing="${r1(size * 0.12)}" fill="${KELIR.amber}" fill-opacity="${r1(fo * 0.9 * 100) / 100}">${esc(cue.speaker.toUpperCase())}</text>`;
  svg += cue.lines.map((l, i) => {
    const y = r1(y1 + i * lh), c = `x="${r1(cx)}" y="${y}" font-family="${KELIR.sans}" font-size="${size}" text-anchor="middle"`;
    return `<text ${c} fill="#000" fill-opacity="${r1(fo * 0.4 * 100) / 100}" transform="translate(0 2)">${esc(l)}</text>`
      + `<text ${c} fill="${color}" fill-opacity="${fo}">${esc(l)}</text>`;
  }).join('');
  const rect = { x: cx - widest / 2, y: y1 - size * 1.5, w: widest, h: cue.lines.length * lh + size * 0.6 };
  return { svg: `<g class="subtitle">${svg}</g>`, rect };
}

/** Kartu penutup layar penuh (mis. "Tamat" + catatan + handle). */
export function kelirEndCard({ W, H, title = 'Tamat', note = null, handle = null }) {
  const big = Math.round(Math.min(W, H) * 0.058), small = Math.round(Math.min(W, H) * 0.021), cy = Math.round(H * 0.54);
  let s = `<rect width="${W}" height="${H}" fill="#050302"/><text x="${r1(W / 2)}" y="${cy}" font-family="${KELIR.serif}" font-size="${big}" text-anchor="middle" fill="${KELIR.cream}">${esc(title)}</text>`;
  if (note) s += `<text x="${r1(W / 2)}" y="${r1(cy + big * 1.05)}" font-family="${KELIR.serif}" font-size="${small}" text-anchor="middle" letter-spacing="${r1(small * 0.1)}" fill="${KELIR.tan}" fill-opacity="0.8">${esc(String(note).toUpperCase())}</text>`;
  if (handle) s += `<text x="${r1(W / 2)}" y="${r1(cy + big * 1.05 + small * 2.2)}" font-family="${KELIR.serif}" font-size="${Math.round(small * 1.5)}" text-anchor="middle" fill="${KELIR.cream}" fill-opacity="0.9">${esc(handle)}</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${s}</svg>`;
}

/** Gaya subtitle untuk makeCues pada mode kelir: baris lebih lebar daripada default (≈31 huruf pada 1080 px). */
export function kelirCueStyle(base, fmt) {
  const land = fmt.w >= fmt.h, size = Math.round(land ? fmt.h * 0.05 : fmt.w * 0.037);
  return { ...base, size, maxWidthFrac: land ? 0.6 : 0.86 };
}
