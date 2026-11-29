// Primitif SVG untuk membangun lokasi. Murni, deterministik (RNG berbenih).
export const W = 1920, H = 1080, GY = 880;
export const C = { sky0: '#0b0705', sky1: '#27150a', sky2: '#5a3515', moon: '#f1e3c0', far: '#3a2814', mid: '#241608', near: '#140c07',
  front: '#0a0604', amber: '#e8a33a', ember: '#c4621f', bone: '#cfc2a6', paper: '#6b4a28', water: '#17110c', fog: '#b9a584' };
const n1 = (n) => Math.round(n * 10) / 10;
const op = (o) => (o == null ? '' : ` fill-opacity="${o}"`);
const sop = (o) => (o == null ? '' : ` stroke-opacity="${o}"`);
export const rect = (x, y, w, h, f, o) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" fill="${f}"${op(o)}/>`;
export const poly = (pts, f, o) => `<path d="M${pts.map((p) => `${n1(p[0])} ${n1(p[1])}`).join('L')}Z" fill="${f}"${op(o)}/>`;
export const path = (d, f, o) => `<path d="${d}" fill="${f}"${op(o)}/>`;
export const circle = (cx, cy, r, f, o) => `<circle cx="${n1(cx)}" cy="${n1(cy)}" r="${n1(r)}" fill="${f}"${op(o)}/>`;
export const ellipse = (cx, cy, rx, ry, f, o) => `<ellipse cx="${n1(cx)}" cy="${n1(cy)}" rx="${n1(rx)}" ry="${n1(ry)}" fill="${f}"${op(o)}/>`;
export const stroke = (d, c, w, o) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${n1(w)}" stroke-linecap="round"${sop(o)}/>`;
export const line = (x1, y1, x2, y2, c, w, o) => stroke(`M${n1(x1)} ${n1(y1)}L${n1(x2)} ${n1(y2)}`, c, w, o);
export const svgDoc = (inner, defs = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${defs ? `<defs>${defs}</defs>` : ''}${inner}</svg>`;

export function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export function mixHex(a, b, t) {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [x, y] = [p(a), p(b)];
  return `#${x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('')}`;
}

export function ridge(seed, y0, amp, fill, o) {
  const r = rng(seed), p = [r() * 6, r() * 6, r() * 6], f = [0.0042 + r() * 0.002, 0.011 + r() * 0.004, 0.027 + r() * 0.01], pts = [];
  for (let x = -40; x <= W + 40; x += 20) pts.push([x, y0 - amp * (0.55 * Math.sin(x * f[0] + p[0]) + 0.3 * Math.sin(x * f[1] + p[1]) + 0.15 * Math.sin(x * f[2] + p[2]) + 0.5)]);
  return poly([...pts, [W + 40, H], [-40, H]], fill, o);
}
export function leaf(x, y, ang, len, wd, fill) {
  const tx = x + Math.cos(ang) * len, ty = y + Math.sin(ang) * len, mx = (x + tx) / 2, my = (y + ty) / 2, nx = -Math.sin(ang) * wd, ny = Math.cos(ang) * wd;
  return poly([[x, y], [mx + nx, my + ny], [tx, ty], [mx - nx, my - ny]], fill);
}
export function tree(x, by, h, fill, seed = 1) {
  const r = rng(seed * 131 + Math.round(x)), tw = h * 0.045;
  let s = poly([[x - tw, by], [x - tw * 0.5, by - h * 0.55], [x + tw * 0.5, by - h * 0.55], [x + tw, by]], fill);
  for (let i = 0; i < 7; i++) s += ellipse(x + (r() - 0.5) * h * 0.55, by - h * 0.7 + (r() - 0.5) * h * 0.3, h * (0.14 + r() * 0.1), h * (0.1 + r() * 0.08), fill);
  return s;
}
export function deadTree(x, by, h, color, seed = 1, depth = 5) {
  const r = rng(seed * 977 + Math.round(x));
  const rec = (px, py, ang, len, w, d) => {
    if (d === 0 || len < 6) return '';
    const nx = px + Math.cos(ang) * len, ny = py + Math.sin(ang) * len;
    let s = line(px, py, nx, ny, color, w);
    s += rec(nx, ny, ang - 0.25 - r() * 0.5, len * (0.68 + r() * 0.12), w * 0.7, d - 1);
    s += rec(nx, ny, ang + 0.25 + r() * 0.5, len * (0.62 + r() * 0.12), w * 0.7, d - 1);
    return s;
  };
  return rec(x, by, -Math.PI / 2 + (r() - 0.5) * 0.2, h * 0.32, h * 0.045, depth);
}
export function palm(x, by, h, fill, seed = 1) {
  const r = rng(seed * 53 + Math.round(x)), lean = (r() - 0.5) * h * 0.35, tx = x + lean, ty = by - h;
  let s = stroke(`M${n1(x)} ${n1(by)}Q${n1(x + lean * 0.2)} ${n1(by - h * 0.55)} ${n1(tx)} ${n1(ty)}`, fill, Math.max(4, h * 0.035));
  for (let i = 0; i < 7; i++) { const a = -Math.PI + (i / 6) * Math.PI + (r() - 0.5) * 0.2; s += stroke(`M${n1(tx)} ${n1(ty)}Q${n1(tx + Math.cos(a) * h * 0.22)} ${n1(ty + Math.sin(a) * h * 0.2 - h * 0.08)} ${n1(tx + Math.cos(a) * h * 0.38)} ${n1(ty + Math.sin(a) * h * 0.12 + h * 0.1)}`, fill, Math.max(3, h * 0.02)); }
  return s;
}
export function bamboo(x, by, h, w, fill, seed = 1, nodeColor = null, top = 0) {
  const r = rng(seed * 211 + Math.round(x)), lean = (r() - 0.5) * h * 0.07, yt = Math.max(top, by - h);
  const xa = (y) => x + lean * ((by - y) / h);
  let s = poly([[x - w / 2, by], [xa(yt) - w / 2, yt], [xa(yt) + w / 2, yt], [x + w / 2, by]], fill);
  if (nodeColor) for (let y = by - h / 9; y > yt; y -= h / 9) s += rect(xa(y) - w * 0.68, y, w * 1.36, Math.max(2, w * 0.3), nodeColor);
  if (yt === by - h) for (let i = 0; i < 4; i++) s += leaf(xa(yt), yt + i * 14, -Math.PI / 2 + (r() - 0.5) * 2.6, 60 + r() * 50, 7, fill);
  return s;
}
export function grass(seed, y, x0, x1, hMin, hMax, fill, step = 14) {
  const r = rng(seed); let s = '';
  for (let x = x0; x < x1; x += step * (0.6 + r() * 0.8)) { const h = hMin + r() * (hMax - hMin), d = (r() - 0.5) * h * 0.5; s += poly([[x, y], [x + d, y - h], [x + 5, y]], fill); }
  return s;
}
// Rumah panggung: tiang, lantai, dinding, atap pelana. lit: jendela menyala.
export function stiltHouse(x, gy, w, wallH, roofH, fill, lit = [], st = 110) {
  let s = '';
  for (let i = 0; i < 4; i++) s += rect(x + 12 + (i * (w - 36)) / 3, gy - st, 10, st, fill);
  s += rect(x, gy - st - 12, w, 14, fill) + rect(x + 14, gy - st - 12 - wallH, w - 28, wallH, fill);
  s += poly([[x - w * 0.1, gy - st - 8 - wallH], [x + w / 2, gy - st - wallH - roofH], [x + w * 1.1, gy - st - 8 - wallH]], fill);
  for (const l of lit) s += rect(x + l[0], gy - st - 12 - wallH + l[1], l[2], l[3], C.amber, 0.9);
  s += line(x + w * 0.45, gy, x + w * 0.5, gy - st - 6, fill, 5) + line(x + w * 0.55, gy, x + w * 0.58, gy - st - 6, fill, 5);
  return s;
}
export const win = (x, y, w, h, o = 0.9) => rect(x, y, w, h, C.amber, o);
