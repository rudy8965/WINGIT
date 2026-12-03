// Menulis data/effects.json dari engine/effects/effects.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { EFFECTS, validateEffect } from '../engine/effects/effects.mjs';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export function buildEffects(rootDir = root) {
  const items = Object.entries(EFFECTS).map(([id, e]) => {
    const errs = validateEffect(id); if (errs.length) throw new Error(errs.join('; '));
    return { id, name: e.name, category: e.category, slug: e.slug, keywords: e.keywords, engine: 'engine/effects/effects.mjs', animated: true };
  });
  fs.writeFileSync(path.join(rootDir, 'data/effects.json'), JSON.stringify({ schema_version: 1, items }, null, 2) + '\n');
  return items;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) console.log(`Efek: ${buildEffects().length}`);
