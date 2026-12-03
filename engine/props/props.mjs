// Props: render, state, validasi. Murni (tanpa import) agar jalan di Node dan browser.
// Koordinat prop: satuan rig (orang dewasa ±160 tinggi), titik (0,0) = tengah dasar prop di tanah, y ke bawah (atas = negatif).
export const PROP_TONES = { near: '#140c07', mid: '#241608', wood: '#2b190d', cloth: '#3b2412', pale: '#cfc2a6', pale2: '#a99d83', amber: '#e8a33a', ember: '#c4621f', water: '#17110c', metal: '#3a3430' };
export const PROP_LAYERS = ['back', 'front'];
const f1 = (n) => Math.round(n * 10) / 10;

/** State prop pada waktu tU (detik cerita): state awal, lalu perubahan terurut. */
export function propStateAt(p, tU) {
  let st = p.state ?? 'default';
  for (const c of [...(p.changes ?? [])].sort((a, b) => a.at - b.at)) if (tU >= c.at - 1e-9) st = c.state;
  return st;
}

/** Gambar prop (grup SVG). def = isi *.prop.json; scale = skala lokasi; t = detik untuk goyangan. */
export function renderProp(def, state, { x = 0, y = 0, scale = 1, flip = false, t = 0 } = {}) {
  const body = def.states[state] ?? def.states[def.default_state ?? 'default'];
  const sway = def.sway ? `rotate(${f1(Math.sin((t / def.sway.period) * Math.PI * 2) * def.sway.amp)} 0 ${def.sway.pivot ?? 0})` : '';
  const lift = def.lift ? -def.lift : 0;
  return `<g transform="translate(${f1(x)} ${f1(y + lift * scale)}) scale(${f1((flip ? -1 : 1) * scale * 100) / 100} ${scale})${sway ? ` ${sway}` : ''}">${body}</g>`;
}

export function validateProp(def) {
  const e = [];
  if (!def || typeof def !== 'object') return ['prop bukan objek'];
  if (typeof def.id !== 'string') e.push('id prop tidak ada');
  if (!def.states || typeof def.states !== 'object' || !def.states.default) e.push('state "default" wajib ada');
  else for (const [k, v] of Object.entries(def.states)) if (typeof v !== 'string' || !v || /NaN|undefined|Infinity/.test(v)) e.push(`state "${k}" rusak`);
  if (!(def.height > 0)) e.push('height harus > 0');
  if (!PROP_LAYERS.includes(def.layer)) e.push('layer harus back atau front');
  if (def.default_state && !def.states?.[def.default_state]) e.push('default_state tidak ada');
  if (def.sway && !(def.sway.amp > 0 && def.sway.period > 0)) e.push('sway tidak valid');
  return e;
}
