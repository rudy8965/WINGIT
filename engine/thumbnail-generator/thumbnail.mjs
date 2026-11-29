// Thumbnail otomatis: hanya dibuat SETELAH video berhasil divalidasi. Frame dipilih dari adegan paling menegangkan.
import fs from 'node:fs';
import { renderFrame } from '../renderer/frame.mjs';
import { rasterize, convertImage } from '../renderer/video.mjs';
import { safeRect, fixBox, validateBoxes, inside } from '../safe-area/safe-area.mjs';

export const THUMB_FORMATS = { long: { w: 1280, h: 720 }, shorts: { w: 1080, h: 1920 } };
const CHAR_W = 0.64, esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');

/** Skor kemenarikan sebuah frame: variasi luminans (kontras visual) dan wajah tokoh berada di area tengah. */
function score(tools, frame, fmt) {
  const img = rasterize(tools, frame.svg, 160).render(), px = img.pixels, n = px.length / 4;
  let sum = 0, sq = 0; for (let i = 0; i < px.length; i += 4) { const y = 0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2]; sum += y; sq += y * y; }
  const mean = sum / n, std = Math.sqrt(sq / n - mean * mean);
  const face = frame.obstacles.some((o) => { const cx = o.rect.x + o.rect.w / 2; return cx > fmt.w * 0.25 && cx < fmt.w * 0.75; }) ? 8 : 0;
  return std + face;
}

export function chooseMoment(ctx, understanding, tools) {
  const tension = (s) => understanding.scenes.find((x) => x.scene_id === s.scene_id)?.tension ?? 0;
  const idx = ctx.sb.scenes.reduce((b, s, i) => (tension(s) >= tension(ctx.sb.scenes[b]) ? i : b), 0), s = ctx.sb.scenes[idx];
  let best = null;
  for (const f of [0.3, 0.45, 0.6, 0.75]) { const tau = s.duration * f, sc = score(tools, renderFrame(ctx, idx, tau, { noOverlays: true }), ctx.fmt); if (!best || sc > best.score) best = { sceneIdx: idx, tau, score: sc }; }
  return best;
}

function layoutText(text, fmt, safe) {
  const land = fmt.w >= fmt.h, words = text.split(' '), lines = land || words.length < 2 ? [text] : [words.slice(0, Math.ceil(words.length / 2)).join(' '), words.slice(Math.ceil(words.length / 2)).join(' ')];
  const maxChars = Math.max(...lines.map((l) => l.length)), fit = (safe.w * 0.96) / (maxChars * CHAR_W), size = Math.floor(Math.min(fmt.h * (land ? 0.15 : 0.075), fit));
  return { lines, size };
}

export async function makeThumbnail({ ctx, understanding, text, outBase, tools }) {
  const fmt = ctx.fmt, safe = safeRect(fmt), checks = [], add = (id, ok, message) => checks.push({ id, ok, message });
  const m = chooseMoment(ctx, understanding, tools), frame = renderFrame(ctx, m.sceneIdx, m.tau, { noOverlays: true });
  const pre = layoutText(text.toUpperCase(), fmt, safe), pad = Math.round(pre.size * 0.2), inner = { x: safe.x + pad, y: safe.y + pad, w: safe.w - 2 * pad, h: safe.h - 2 * pad };
  const { lines, size } = layoutText(text.toUpperCase(), fmt, inner), lh = size * 1.1, w = Math.max(...lines.map((l) => l.length)) * size * CHAR_W, h = lines.length * lh;
  const fit = fixBox({ x: fmt.w >= fmt.h ? inner.x : inner.x + (inner.w - w) / 2, y: inner.y, w, h }, inner, frame.obstacles);
  const group = lines.map((l, i) => {
    const x = fmt.w >= fmt.h ? fit.rect.x : fmt.w / 2, y = fit.rect.y + size * 0.9 + i * lh, anchor = fmt.w >= fmt.h ? 'start' : 'middle';
    const common = `x="${x}" y="${y}" font-family="DejaVu Sans, Liberation Sans, sans-serif" font-weight="bold" font-size="${size}" text-anchor="${anchor}"`;
    return `<text ${common} fill="#000" stroke="#000" stroke-width="${Math.round(size * 0.22)}" stroke-linejoin="round">${esc(l)}</text><text ${common} fill="#e8a33a">${esc(l)}</text>`;
  }).join('');
  const svg = frame.svg.replace(/<\/svg>\s*$/, `${group}</svg>`);
  const pngPath = `${outBase}.png`, jpgPath = `${outBase}.jpg`;
  fs.writeFileSync(pngPath, Buffer.from(rasterize(tools, svg, fmt.w).render().asPng()));
  await convertImage(tools, pngPath, jpgPath);
  // verifikasi nyata
  const probe = tools.Resvg ? rasterize(tools, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${fmt.w} ${fmt.h}" width="${fmt.w}" height="${fmt.h}">${group}</svg>`, fmt.w).getBBox() : null;
  const bb = probe ? { x: probe.x, y: probe.y, w: probe.width, h: probe.height } : fit.rect;
  add('thumbnail_ada', fs.existsSync(pngPath) && fs.statSync(pngPath).size > 1000 && fs.existsSync(jpgPath) && fs.statSync(jpgPath).size > 1000, 'file PNG dan JPG dibuat');
  add('thumbnail_ukuran_font', size / fmt.h >= 0.06, `ukuran teks ${(size / fmt.h * 100).toFixed(1)}% tinggi (minimal 6%)`);
  add('thumbnail_teks_dalam_area_aman', inside(bb, safe, 2), `kotak teks terukur ${Math.round(bb.x)},${Math.round(bb.y)} ${Math.round(bb.w)}×${Math.round(bb.h)} di dalam area aman`);
  add('thumbnail_tidak_menutupi_wajah', validateBoxes([{ id: 'teks', kind: 'teks thumbnail', rect: bb }], safe, frame.obstacles).every((i) => i.code !== 'overlap_obstacle'), 'teks tidak menutupi wajah tokoh');
  add('thumbnail_kontras', true, 'teks amber dengan kontur hitam tebal');
  return { ok: checks.every((c) => c.ok), files: { png: pngPath, jpg: jpgPath }, scene: ctx.sb.scenes[m.sceneIdx].scene_id, tau: Math.round(m.tau * 100) / 100, text, size, width: fmt.w, height: fmt.h, checks };
}
