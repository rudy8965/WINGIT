// Menulis 8 layer + preview + thumbnail + meta tiap lokasi, lalu data/environments.json.
import fs from 'node:fs';
import path from 'node:path';
import { LOCATIONS } from '../engine/environment-animation/locations.mjs';
import { buildLocation, LAYER_ORDER } from '../engine/environment-animation/compose.mjs';

export function buildEnvironments(root) {
  const items = LOCATIONS.map((L) => {
    const b = buildLocation(L), dir = `assets/environments/${L.category}/${L.id}-${L.slug}`;
    fs.mkdirSync(path.join(root, dir), { recursive: true });
    const layers = {};
    for (const k of LAYER_ORDER) { layers[k] = `${dir}/${k}.svg`; fs.writeFileSync(path.join(root, layers[k]), b.layers[k] + '\n'); }
    fs.writeFileSync(path.join(root, `${dir}/preview.svg`), b.preview + '\n');
    fs.writeFileSync(path.join(root, `${dir}/thumbnail.svg`), b.thumbnail + '\n');
    b.meta.layers = layers;
    fs.writeFileSync(path.join(root, `${dir}/meta.json`), JSON.stringify(b.meta, null, 2) + '\n');
    return { id: L.id, name: L.name, category: L.category, layers, files: [`${dir}/preview.svg`, `${dir}/thumbnail.svg`], meta: `${dir}/meta.json`, thumbnail: `${dir}/thumbnail.svg`, time: L.time, keywords: L.keywords, description: L.desc };
  });
  fs.writeFileSync(path.join(root, 'data/environments.json'), JSON.stringify({ schema_version: 1, items }, null, 2) + '\n');
  return items;
}
