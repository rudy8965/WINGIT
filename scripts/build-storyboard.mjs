// Understanding JSON → storyboard (JSON + frame SVG per scene + editor HTML mandiri).
// Pakai: node scripts/build-storyboard.mjs examples/rudi-desa.understanding.json examples/rudi-desa
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createStoryboard, extrasFrom, makeLib, renderAll, validateStoryboard } from '../engine/storyboard/storyboard.mjs';
import { loadAssets } from '../engine/storyboard/assets.mjs';
import { loadLibrary } from '../engine/narrative/library.mjs';
import { renderEffect } from '../engine/effects/effects.mjs';
import { renderProp } from '../engine/props/props.mjs';
import { renderActorGroup } from '../engine/character-animation/rig.mjs';
import { samplePose, MOTIONS } from '../engine/character-animation/motion.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const strip = (src) => src.replace(/^export /gm, '');
const safe = (obj) => JSON.stringify(obj).replace(/</g, '\\u003c');

export function buildStoryboard(root, understanding) {
  const library = loadLibrary(root), lib = makeLib(library, MOTIONS), assets = loadAssets(root);
  const sb = createStoryboard(understanding, extrasFrom(library, assets));
  const errs = validateStoryboard(sb, lib);
  if (errs.length) throw new Error(`Storyboard tidak valid:\n - ${errs.join('\n - ')}`);
  const { frames } = renderAll(sb, { assets, deps: { samplePose, renderActorGroup, MOTIONS, renderProp, renderEffect }, lib, cache: new Map() });
  const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
  const catalog = {
    characters: library.characters.map((c) => ({ id: c.id, name: c.name })), locations: library.environments.map((l) => ({ id: l.id, name: l.name })), props: (library.props ?? []).map((p) => ({ id: p.id, name: p.name })),
    presets: library.camera_presets.map((p) => ({ id: p.id, label: p.label, params: p.params })),
  };
  const script = `const SB = ${safe(sb)};\nconst ASSETS = ${safe(assets)};\nconst CATALOG = ${safe(catalog)};\n${strip(read('engine/character-animation/rig.mjs'))}\n${strip(read('engine/character-animation/motion.mjs'))}\n${strip(read('engine/props/props.mjs'))}\n${strip(read('engine/effects/effects.mjs'))}\n${strip(read('engine/storyboard/storyboard.mjs'))}\n${read('app/storyboard-ui.js')}`;
  const html = `<!doctype html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>RH STORY — Storyboard</title>
<style>:root{color-scheme:dark}body{margin:0;background:#120b07;color:#e9d9bd;font:14px system-ui,sans-serif}
header{padding:12px 16px;font-weight:600;letter-spacing:.04em}#status,#total{padding:0 16px 8px;opacity:.85}
#root{display:grid;grid-template-columns:repeat(auto-fill,minmax(360px,1fr));gap:14px;padding:0 16px 16px}
.card{background:#1b120b;border:1px solid #3a2414;border-radius:8px;overflow:hidden}.frame svg{width:100%;height:auto;display:block}
.info{padding:10px 12px}.narr{opacity:.9;margin:6px 0 10px}.row{display:flex;gap:8px;align-items:center;margin:6px 0;flex-wrap:wrap}.row>span{min-width:90px;opacity:.75}
select,button,input,textarea{background:#2a190e;color:#e9d9bd;border:1px solid #5a3b1f;border-radius:6px;padding:5px 8px;font:inherit}
.notes{margin:8px 0 0;padding-left:18px;color:#d9a35a;font-size:12px}#tools{padding:0 16px 24px}textarea{width:100%;height:140px;margin-top:8px;box-sizing:border-box}</style></head>
<body><header>RH STORY — Storyboard</header><div id="total"></div><div id="status"></div><div id="root"></div>
<div id="tools"><button id="copy">Tampilkan JSON storyboard</button><textarea id="out" readonly placeholder="JSON storyboard muncul di sini"></textarea></div>
<script>
${script}
</script></body></html>
`;
  return { sb, frames, html };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [inFile, prefix] = process.argv.slice(2);
  if (!inFile || !prefix) { console.error('Pakai: node scripts/build-storyboard.mjs understanding.json prefix-keluaran'); process.exit(2); }
  const u = JSON.parse(fs.readFileSync(inFile, 'utf8'));
  const { sb, frames, html } = buildStoryboard(ROOT, u);
  fs.mkdirSync(`${prefix}.frames`, { recursive: true });
  frames.forEach((f, i) => fs.writeFileSync(`${prefix}.frames/${sb.scenes[i].scene_id}.svg`, f + '\n'));
  fs.writeFileSync(`${prefix}.storyboard.json`, JSON.stringify(sb, null, 2) + '\n');
  fs.writeFileSync(`${prefix}.storyboard.html`, html);
  console.log(`Storyboard: ${sb.scenes.length} scene → ${prefix}.storyboard.html (${Math.round(html.length / 1024)} KB)`);
}
