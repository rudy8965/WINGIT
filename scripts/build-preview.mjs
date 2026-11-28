// Membangun app/index.html: preview animasi mandiri (rig + motion + UI di-inline, tanpa server).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const strip = (src) => src.replace(/^export /gm, '');

export function buildPreviewHtml(root = ROOT) {
  const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
  const rigs = JSON.parse(read('data/characters.json')).items.map((c) => JSON.parse(read(c.rig)));
  const data = JSON.stringify(rigs).replace(/</g, '\\u003c');
  const script = `const RIGS = ${data};\n${strip(read('engine/character-animation/rig.mjs'))}\n${strip(read('engine/character-animation/motion.mjs'))}\n${read('app/preview-ui.js')}`;
  return `<!doctype html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>RH STORY — Preview Animasi</title>
<style>:root{color-scheme:dark;--bg:#120b07;--fg:#e9d9bd}body{margin:0;background:var(--bg);color:var(--fg);font:14px system-ui,sans-serif}
header{padding:10px 14px;font-weight:600;letter-spacing:.04em}#stage{width:100%;max-width:960px;margin:0 auto;aspect-ratio:16/9;background:#1b120b}
#stage svg{width:100%;height:100%;display:block}.bar{display:flex;flex-wrap:wrap;gap:8px;padding:10px 14px;align-items:center;max-width:960px;margin:0 auto}
select,button,input{background:#2a190e;color:var(--fg);border:1px solid #5a3b1f;border-radius:6px;padding:6px 10px;font:inherit}
#info{padding:0 14px 14px;max-width:960px;margin:0 auto;opacity:.85}</style></head>
<body><header>RH STORY — Preview Animasi</header><div id="stage"></div>
<div class="bar"><label>Karakter <select id="char"></select></label> <label>Gerakan <select id="motion"></select></label>
<button id="play">Jeda</button><button id="prev">◀ Frame</button><button id="next">Frame ▶</button>
<label>Kecepatan <input id="speed" type="range" min="0.1" max="2" step="0.05" value="1"></label><button id="flip">Balik arah</button></div>
<div id="info"></div>
<script>
${script}
</script></body></html>
`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  fs.writeFileSync(path.join(ROOT, 'app/index.html'), buildPreviewHtml());
  console.log('app/index.html ditulis.');
}
