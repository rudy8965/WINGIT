// Safe Area System. Margin adalah PERKIRAAN konservatif untuk antarmuka YouTube, bukan angka resmi.
export const FORMATS = {
  long: { w: 1920, h: 1080, label: 'YouTube video panjang 16:9' },
  shorts: { w: 1080, h: 1920, label: 'YouTube Shorts 9:16' },
};
export const MARGINS = {
  landscape: { top: 0.06, bottom: 0.10, left: 0.06, right: 0.06 },
  portrait: { top: 0.08, bottom: 0.22, left: 0.06, right: 0.16 }, // Shorts: tombol di kanan, judul/deskripsi di bawah
  square: { top: 0.07, bottom: 0.14, left: 0.07, right: 0.07 },
};

export function getFormat(name) {
  if (!FORMATS[name]) throw new Error(`Format tidak dikenal: ${name} (pilih: ${Object.keys(FORMATS).join(', ')})`);
  return FORMATS[name];
}
export const orientation = (fmt) => (fmt.w > fmt.h * 1.05 ? 'landscape' : fmt.h > fmt.w * 1.05 ? 'portrait' : 'square');

/** Persegi area aman untuk format apa pun (responsif terhadap rasio). */
export function safeRect(fmt) {
  const m = MARGINS[orientation(fmt)], r = Math.round;
  return { x: r(fmt.w * m.left), y: r(fmt.h * m.top), w: r(fmt.w * (1 - m.left - m.right)), h: r(fmt.h * (1 - m.top - m.bottom)) };
}

export const inside = (r, o, eps = 0.5) => r.x >= o.x - eps && r.y >= o.y - eps && r.x + r.w <= o.x + o.w + eps && r.y + r.h <= o.y + o.h + eps;
export const overlaps = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

/** boxes: [{id, kind, rect}]; obstacles: [{id, rect}] (mis. wajah karakter). */
export function validateBoxes(boxes, safe, obstacles = []) {
  const issues = [];
  for (const b of boxes) {
    if (!(b.rect.w > 0 && b.rect.h > 0)) issues.push({ id: b.id, code: 'empty', message: 'kotak teks kosong' });
    if (!inside(b.rect, safe)) issues.push({ id: b.id, code: 'outside_safe', message: `${b.kind ?? 'teks'} keluar dari area aman` });
    for (const o of obstacles) if (overlaps(b.rect, o.rect)) issues.push({ id: b.id, code: 'overlap_obstacle', message: `${b.kind ?? 'teks'} menutupi ${o.id}` });
  }
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) if (overlaps(boxes[i].rect, boxes[j].rect)) issues.push({ id: boxes[i].id, code: 'overlap_box', message: `${boxes[i].id} bertumpuk dengan ${boxes[j].id}` });
  return issues;
}

/** Geser kotak ke dalam area aman dan menjauh dari penghalang. Mengembalikan {rect, moved, ok}. */
export function fixBox(rect, safe, avoid = [], step = 8) {
  const clamp = (r) => ({ ...r, x: Math.min(Math.max(r.x, safe.x), safe.x + safe.w - r.w), y: Math.min(Math.max(r.y, safe.y), safe.y + safe.h - r.h) });
  let r = clamp(rect), moved = r.x !== rect.x || r.y !== rect.y;
  const clash = (q) => avoid.some((o) => overlaps(q, o.rect ?? o));
  if (!clash(r)) return { rect: r, moved, ok: r.w <= safe.w && r.h <= safe.h };
  for (let d = step; d <= safe.h; d += step) for (const s of [-1, 1]) {
    const q = clamp({ ...r, y: r.y + s * d });
    if (!clash(q) && inside(q, safe)) return { rect: q, moved: true, ok: true };
  }
  return { rect: r, moved, ok: false };
}
