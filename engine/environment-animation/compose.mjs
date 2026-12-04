// Menyusun 8 layer lingkungan, preview gabungan, thumbnail, dan metadata lokasi.
import { W, H, GY, C, rect, circle, ellipse, poly, path, svgDoc, rng } from './svg.mjs';

export const LAYER_ORDER = ['sky', 'distant', 'background', 'main', 'foreground', 'fog', 'lighting', 'shadow'];
// Pengali pergerakan kamera per layer (parallax): makin besar makin dekat ke kamera.
export const PARALLAX = { sky: 0.02, distant: 0.1, background: 0.3, main: 1, foreground: 1.6, fog: 0.5, lighting: 1, shadow: 1 };

export function skyLayer(sky, seed) {
  if (sky.svg) return svgDoc(sky.svg, sky.defs ?? '');
  const r = rng(seed * 7 + 1);
  const defs = `<linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky.top}"/><stop offset="1" stop-color="${sky.bottom}"/></linearGradient>`
    + `<radialGradient id="m"><stop offset="0" stop-color="${C.moon}" stop-opacity="0.55"/><stop offset="1" stop-color="${C.moon}" stop-opacity="0"/></radialGradient>`;
  let s = rect(0, 0, W, H, 'url(#s)');
  for (let i = 0; i < (sky.stars ?? 0); i++) s += circle(r() * W, r() * H * 0.5, 0.8 + r() * 1.4, C.bone, 0.3 + r() * 0.6);
  for (let i = 0; i < (sky.clouds ?? 0); i++) s += ellipse(r() * W, 120 + r() * 320, 200 + r() * 260, 10 + r() * 16, C.near, 0.25 + r() * 0.25);
  if (sky.moon) {
    const { x, y, r: mr, phase } = sky.moon;
    s += circle(x, y, mr * 3.2, 'url(#m)');
    s += phase === 'crescent'
      ? path(`M${x} ${y - mr}A${mr} ${mr} 0 0 0 ${x} ${y + mr}A${mr * 1.3} ${mr * 1.3} 0 0 1 ${x} ${y - mr}Z`, C.moon)
      : circle(x, y, mr, C.moon);
  }
  return svgDoc(s, defs);
}

export function fogLayer(bands, seed) {
  const r = rng(seed * 13 + 5);
  const defs = `<linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.fog}" stop-opacity="0"/><stop offset="0.5" stop-color="${C.fog}" stop-opacity="1"/><stop offset="1" stop-color="${C.fog}" stop-opacity="0"/></linearGradient>`;
  let s = '';
  for (const b of bands) {
    s += rect(0, b.y, W, b.h, 'url(#f)', b.op);
    for (let i = 0; i < 6; i++) s += ellipse(r() * W, b.y + b.h / 2 + (r() - 0.5) * b.h * 0.6, 220 + r() * 300, 18 + r() * 30, C.fog, +(b.op * 0.35).toFixed(3));
  }
  return svgDoc(s, defs);
}

export function lightingLayer(lights, beams = []) {
  let defs = '', s = '';
  lights.forEach((l, i) => {
    const col = l.color ?? C.amber;
    defs += `<radialGradient id="l${i}"><stop offset="0" stop-color="${col}" stop-opacity="0.6"/><stop offset="0.4" stop-color="${col}" stop-opacity="0.22"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient>`;
    s += circle(l.x, l.y, l.r, `url(#l${i})`);
  });
  beams.forEach((b, i) => {
    const col = b.color ?? C.moon;
    defs += `<linearGradient id="b${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity="0.25"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient>`;
    s += poly([[b.x - b.topW / 2, b.top], [b.x + b.topW / 2, b.top], [b.x + b.bottomW / 2, b.top + b.h], [b.x - b.bottomW / 2, b.top + b.h]], `url(#b${i})`);
  });
  return svgDoc(s, defs);
}

export function shadowLayer(shadows) {
  const defs = '<radialGradient id="v" cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.8"/></radialGradient>'
    + '<linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.5"/></linearGradient>';
  let s = rect(0, GY, W, H - GY, 'url(#g)');
  for (const sh of shadows) s += poly([[sh.x, GY], [sh.x + sh.w, GY], [sh.x + sh.w + sh.len, GY + 26], [sh.x + sh.len, GY + 26]], '#000', 0.35);
  return svgDoc(s + rect(0, 0, W, H, 'url(#v)'), defs);
}

const inner = (svg) => svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');

export function buildLocation(L) {
  const layers = {
    sky: skyLayer(L.sky, L.seed), distant: svgDoc(L.distant()), background: svgDoc(L.background()), main: svgDoc(L.main()),
    foreground: svgDoc(L.foreground()), fog: fogLayer(L.fog, L.seed), lighting: lightingLayer(L.lights, L.beams ?? []), shadow: shadowLayer(L.shadows ?? []),
  };
  const body = LAYER_ORDER.map((k) => inner(layers[k])).join('');
  const wrap = (w, h) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${w}" height="${h}">${body}</svg>`;
  const meta = {
    schema_version: 1, id: L.id, name: L.name, category: L.category, size: [W, H], ground_y: GY, character_scale: L.character_scale ?? 2.5,
    time: L.time ?? 'malam', description: L.desc, parallax: PARALLAX, lights: L.lights.map((l) => ({ color: C.amber, flicker: 0, ...l })),
    beams: L.beams ?? [], fog: L.fog, anchors: L.anchors, ...(L.kelir ? { kelir: L.kelir } : {}),
  };
  return { layers, preview: wrap(W, H), thumbnail: wrap(320, 180), meta };
}

/** Validasi metadata lokasi; layerPaths (opsional) = item.layers dari data/environments.json. */
export function validateLocationMeta(meta, layerPaths) {
  const e = [], inside = (x, y) => Number.isFinite(x) && Number.isFinite(y) && x >= 0 && x <= W && y >= 0 && y <= H;
  if (!meta || typeof meta !== 'object') return ['meta bukan objek'];
  if (!Array.isArray(meta.size) || meta.size[0] !== W || meta.size[1] !== H) e.push(`size harus [${W}, ${H}]`);
  if (!(meta.ground_y > 0 && meta.ground_y < H)) e.push('ground_y tidak valid');
  if (!(meta.character_scale > 0)) e.push('character_scale tidak valid');
  for (const k of LAYER_ORDER) if (typeof meta.parallax?.[k] !== 'number') e.push(`parallax "${k}" tidak ada`);
  if (!Array.isArray(meta.lights)) e.push('lights harus array');
  else meta.lights.forEach((l, i) => { if (!inside(l.x, l.y) || !(l.r > 0)) e.push(`lights[${i}] di luar kanvas atau radius tidak valid`); });
  if (!meta.anchors || typeof meta.anchors !== 'object' || !Object.keys(meta.anchors).length) e.push('anchors wajib ada (posisi objek penting untuk continuity)');
  else for (const [k, v] of Object.entries(meta.anchors)) if (!Array.isArray(v) || !inside(v[0], v[1])) e.push(`anchor "${k}" di luar kanvas`);
  if (layerPaths && JSON.stringify(meta.layers ?? layerPaths) !== JSON.stringify(layerPaths)) e.push('layers pada meta tidak sama dengan data/environments.json');
  return e;
}
