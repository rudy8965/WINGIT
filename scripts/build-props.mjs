// Menulis assets/props/PRP-xxxx-slug.{svg,prop.json} dan data/props.json dari engine/props/props-defs.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PROP_DEFS } from '../engine/props/props-defs.mjs';
import { renderProp, validateProp } from '../engine/props/props.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const write = (rel, text) => { fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true }); fs.writeFileSync(path.join(root, rel), text); };

export function buildProps(rootDir = root) {
  const items = PROP_DEFS.map((d) => {
    const states = Object.fromEntries(Object.entries(d.states).map(([k, fn]) => [k, fn()]));
    const def = { schema_version: 1, id: d.id, name: d.name, category: d.category, keywords: d.keywords, layer: d.layer, height: d.height, lift: d.lift ?? 0,
      default_state: d.default_state ?? 'default', sway: d.sway ?? null, anchor_hints: d.anchor_hints, states };
    const errs = validateProp(def); if (errs.length) throw new Error(`${d.id}: ${errs.join('; ')}`);
    const base = `assets/props/${d.id}-${d.slug}`;
    const prev = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-120 -400 240 420" width="240" height="420">${renderProp(def, def.default_state, { y: 0 })}</svg>`;
    fs.mkdirSync(path.join(rootDir, 'assets/props'), { recursive: true });
    fs.writeFileSync(path.join(rootDir, `${base}.svg`), prev + '\n');
    fs.writeFileSync(path.join(rootDir, `${base}.prop.json`), JSON.stringify(def) + '\n');
    return { id: d.id, name: d.name, category: d.category, files: [`${base}.svg`, `${base}.prop.json`], prop: `${base}.prop.json`, keywords: d.keywords, states: Object.keys(states),
      layer: d.layer, height: d.height, lift: d.lift ?? 0, anchor_hints: d.anchor_hints };
  });
  fs.writeFileSync(path.join(rootDir, 'data/props.json'), JSON.stringify({ schema_version: 1, items }, null, 2) + '\n');
  return items;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) console.log(`Properti: ${buildProps().length}`);
