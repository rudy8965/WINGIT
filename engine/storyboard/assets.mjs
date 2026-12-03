// Memuat aset (layer lokasi + rig karakter) dari repo untuk storyboard. Node saja.
import fs from 'node:fs';
import path from 'node:path';

const inner = (svg) => svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');

export function loadAssets(root) {
  const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
  const locations = {}, rigs = {}, props = {};
  for (const l of JSON.parse(read('data/environments.json')).items) {
    const meta = JSON.parse(read(l.meta));
    locations[l.id] = { meta: { ground_y: meta.ground_y, character_scale: meta.character_scale, lights: meta.lights, beams: meta.beams, anchors: meta.anchors }, layers: Object.fromEntries(Object.entries(l.layers).map(([k, f]) => [k, inner(read(f))])) };
  }
  for (const c of JSON.parse(read('data/characters.json')).items) rigs[c.id] = JSON.parse(read(c.rig));
  for (const p of JSON.parse(read('data/props.json')).items) props[p.id] = JSON.parse(read(p.prop));
  return { locations, rigs, props };
}
