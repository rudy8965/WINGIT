// Subtitle Generator: cue dari kalimat narasi, SRT, dan overlay SVG yang menghormati area aman.
import { safeRect, fixBox, orientation } from '../safe-area/safe-area.mjs';

const CHAR_W = 0.62; // perkiraan lebar rata-rata huruf relatif ke ukuran font (Open Sans); diverifikasi QC dengan pengukuran nyata
const r1 = (n) => Math.round(n * 10) / 10;
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function defaultStyle(fmt) {
  const land = orientation(fmt) === 'landscape', size = Math.round(fmt.h * (land ? 0.043 : 0.030));
  return { font: 'DejaVu Sans', size, color: '#fff4dc', outline: '#000000', outlineWidth: Math.max(3, Math.round(size * 0.09)),
    shadow: { dx: 2, dy: 3, opacity: 0.55 }, position: 'bottom', maxWidthFrac: 0.92, lineSpacing: 1.25, margin: Math.round(fmt.h * 0.02), padding: Math.round(size * 0.35) };
}
export const maxCharsPerLine = (style, safe) => Math.max(8, Math.floor((safe.w * style.maxWidthFrac) / (style.size * CHAR_W)));

export function wrapText(text, maxChars) {
  const lines = []; let cur = '';
  for (const w of text.trim().split(/\s+/)) {
    if (cur && (cur + ' ' + w).length > maxChars) { lines.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w;
  }
  if (cur) lines.push(cur);
  return lines;
}

/** Pecah teks menjadi cue (maks. 2 baris) dengan isi seimbang, agar tidak ada cue sisa yang terlalu singkat. */
function balancedChunks(text, maxChars) {
  const lines = wrapText(text, maxChars);
  if (lines.length <= 2) return [lines];
  const k = Math.ceil(lines.length / 2), words = text.trim().split(/\s+/), total = words.join(' ').length, groups = [];
  let cur = [], len = 0;
  for (const w of words) { cur.push(w); len += w.length + 1; if (groups.length < k - 1 && len >= total / k) { groups.push(cur); cur = []; len = 0; } }
  if (cur.length) groups.push(cur);
  const out = groups.map((g) => wrapText(g.join(' '), maxChars));
  if (out.every((l) => l.length <= 2)) return out;
  const pairs = []; for (let i = 0; i < lines.length; i += 2) pairs.push(lines.slice(i, i + 2));
  return pairs;
}

/** sentences: [{start,end,text}] → cue maksimal 2 baris, waktu dibagi sebanding jumlah huruf. */
export function makeCues(sentences, style, fmt) {
  const safe = safeRect(fmt), maxChars = maxCharsPerLine(style, safe), cues = [];
  for (const s of sentences) {
    const chunks = balancedChunks(s.text, maxChars);
    const total = chunks.reduce((n, c) => n + c.join(' ').length, 0); let t = s.start;
    chunks.forEach((c, k) => { const end = k === chunks.length - 1 ? s.end : t + ((s.end - s.start) * c.join(' ').length) / total; cues.push({ index: cues.length + 1, start: Math.round(t * 1000) / 1000, end: Math.round(end * 1000) / 1000, lines: c }); t = end; });
  }
  return cues;
}

export function validateCues(cues, style, fmt) {
  const e = [], safe = safeRect(fmt), maxChars = maxCharsPerLine(style, safe);
  cues.forEach((c, i) => {
    const at = `cue ${c.index}`;
    if (c.lines.length < 1 || c.lines.length > 2) e.push(`${at}: harus 1–2 baris (ada ${c.lines.length})`);
    for (const l of c.lines) if (l.length > maxChars + 1) e.push(`${at}: baris terlalu panjang (${l.length} > ${maxChars})`);
    if (!(c.end > c.start)) e.push(`${at}: waktu tidak valid`);
    if (i && c.start < cues[i - 1].end - 0.001) e.push(`${at}: tumpang tindih dengan cue sebelumnya`);
    if (c.end - c.start < 0.5) e.push(`${at}: terlalu singkat untuk dibaca (<0,5 dtk)`);
  });
  return e;
}

const ts = (s) => { const ms = Math.round(s * 1000), h = Math.floor(ms / 3600000), m = Math.floor((ms % 3600000) / 60000), sec = Math.floor((ms % 60000) / 1000);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')},${String(ms % 1000).padStart(3, '0')}`; };
export const toSrt = (cues) => cues.map((c) => `${c.index}\n${ts(c.start)} --> ${ts(c.end)}\n${c.lines.join('\n')}\n`).join('\n');
export function parseSrt(text) {
  const p = (t) => { const m = /(\d+):(\d+):(\d+),(\d+)/.exec(t); return (+m[1] * 3600 + +m[2] * 60 + +m[3]) + +m[4] / 1000; };
  return text.trim().split(/\n\s*\n/).map((b) => { const l = b.split('\n'), [a, z] = l[1].split(' --> '); return { index: +l[0], start: p(a), end: p(z), lines: l.slice(2) }; });
}

/** Overlay SVG (koordinat piksel keluaran). Mengembalikan {svg, rect}. */
export function cueOverlay(cue, style, fmt, obstacles = []) {
  const safe = safeRect(fmt), pad = style.padding, widest = Math.max(...cue.lines.map((l) => l.length)) * CHAR_W;
  let size = style.size; if (widest * size + 2 * pad > safe.w) size = Math.max(10, Math.floor(((safe.w - 2 * pad) / widest) * 0.99)); // jangan pernah melebihi area aman
  const w = Math.max(...cue.lines.map((l) => l.length)) * size * CHAR_W + 2 * pad, h = cue.lines.length * size * style.lineSpacing + pad;
  const y0 = style.position === 'top' ? safe.y + style.margin : style.position === 'center' ? safe.y + (safe.h - h) / 2 : safe.y + safe.h - h - style.margin;
  const fit = fixBox({ x: safe.x + (safe.w - w) / 2, y: y0, w, h }, safe, obstacles);
  const rect = fit.rect, cx = rect.x + rect.w / 2;
  const text = cue.lines.map((l, i) => {
    const y = rect.y + pad / 2 + size * style.lineSpacing * i + size * 0.95, common = `x="${r1(cx)}" y="${r1(y)}" font-family="${style.font}, Liberation Sans, sans-serif" font-size="${size}" text-anchor="middle"`;
    return `<text ${common} fill="#000" fill-opacity="${style.shadow.opacity}" transform="translate(${style.shadow.dx} ${style.shadow.dy})">${esc(l)}</text>`
      + `<text ${common} fill="${style.outline}" stroke="${style.outline}" stroke-width="${style.outlineWidth * 2}" stroke-linejoin="round">${esc(l)}</text><text ${common} fill="${style.color}">${esc(l)}</text>`;
  }).join('');
  return { svg: `<g class="subtitle">${text}</g>`, rect, ok: fit.ok };
}

/** Cue global untuk seluruh storyboard: waktu kalimat dipetakan dari waktu analisis ke linimasa storyboard. */
export function timelineCues(sb, u, style, fmt) {
  const sentences = sb.scenes.flatMap((s) => {
    const us = u.scenes.find((x) => x.scene_id === s.scene_id), k = s.duration / (us.end - us.start);
    return us.subtitles.map((sub) => ({ start: s.start + (sub.start - us.start) * k, end: s.start + (sub.end - us.start) * k, text: sub.text }));
  });
  return makeCues(sentences, style, fmt);
}

/** Selaraskan waktu cue ke grid frame (kelipatan 1/fps). Urutan terjaga; tiap cue minimal 1 frame. */
export function snapCues(cues, fps) {
  const snap = (t) => Math.round(t * fps) / fps;
  return cues.map((c) => { const start = snap(c.start); return { ...c, start, end: Math.max(snap(c.end), start + 1 / fps) }; });
}
