// Membangun aset turunan: rig + SVG karakter, data/characters.json, data/motions.json, dan registry.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildRig } from '../engine/character-animation/rig-builder.mjs';
import { DEFS } from '../engine/character-animation/character-defs.mjs';
import { MOTIONS, samplePose } from '../engine/character-animation/motion.mjs';
import { renderFrameSvg } from '../engine/character-animation/rig.mjs';
import { buildRegistry, REGISTRY_FILE } from './validate.mjs';
import { buildEnvironments } from './build-environments.mjs';
import { buildEffects } from './build-effects.mjs';
import { buildProps } from './build-props.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const write = (rel, text) => { fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true }); fs.writeFileSync(path.join(root, rel), text); };

const characters = DEFS.map((def) => {
  const rig = buildRig(def);
  const base = `assets/characters/${def.folder}/${def.id}-${def.slug}`;
  write(`${base}.rig.json`, JSON.stringify(rig));
  const svg = renderFrameSvg({ width: 300, height: 360, background: null, groundY: 330, actors: [{ rig, sample: samplePose('idle', 0, def.style), x: 150, scale: 1.5 }] });
  write(`${base}.svg`, svg + '\n');
  return {
    id: def.id, name: def.name, category: def.category, files: [`${base}.svg`, `${base}.rig.json`], rig: `${base}.rig.json`,
    views: ['side'], keywords: def.keywords, keywords_low: def.keywords_low, ciri_khas: def.ciri_khas, proportions: { ...rig.metrics, ...def.base },
    accessories: (def.accessories ?? []).map((a) => a[0]), palette: rig.palette, motion_style: def.style, default_motion: def.default_motion, ...(def.generic ? { generic: true } : {}), ...(def.members ? { group: true, members: def.members } : {}),
  };
});
write('data/characters.json', JSON.stringify({ schema_version: 1, items: characters }, null, 2) + '\n');

const motions = Object.entries(MOTIONS).map(([key, m], i) => ({
  id: `MOT-${String(i + 1).padStart(4, '0')}`, name: m.label, key, category: m.category, state: m.state, loop: m.loop, duration: m.duration, phases: m.phases,
}));
write('data/motions.json', JSON.stringify({ schema_version: 1, items: motions }, null, 2) + '\n');

const envs = buildEnvironments(root);
const props = buildProps(root), effects = buildEffects(root);
write(REGISTRY_FILE, JSON.stringify(buildRegistry(root), null, 2) + '\n');
console.log(`Karakter: ${characters.length}, lokasi: ${envs.length}, properti: ${props.length}, efek: ${effects.length}, motion: ${motions.length}, registry diperbarui.`);
