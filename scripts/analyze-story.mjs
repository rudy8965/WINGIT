// Analisis naskah → Story Understanding Data (JSON).
// Pakai: node scripts/analyze-story.mjs naskah.txt [--cast Nama=CHR-0001]... [--timings timings.json] [--out hasil.json]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { analyzeStory } from '../engine/narrative/analyzer.mjs';
import { loadLibrary } from '../engine/narrative/library.mjs';
import { validateUnderstanding } from '../engine/narrative/validate-understanding.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export function analyzeFile(file, opts = {}) {
  const lib = loadLibrary(ROOT);
  const u = analyzeStory(fs.readFileSync(file, 'utf8'), lib, opts);
  const errs = validateUnderstanding(u, lib);
  if (errs.length) throw new Error(`Hasil analisis tidak valid:\n - ${errs.join('\n - ')}`);
  return u;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), file = args.find((a) => !a.startsWith('--') && !args[args.indexOf(a) - 1]?.startsWith('--'));
  if (!file) { console.error('Pakai: node scripts/analyze-story.mjs naskah.txt [--cast Nama=CHR-0001] [--timings t.json] [--out hasil.json]'); process.exit(2); }
  const opts = { cast: {} };
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--cast') { const [n, v] = args[++i].split('='); opts.cast[n] = v; }
    if (args[i] === '--timings') opts.sentence_timings = JSON.parse(fs.readFileSync(args[++i], 'utf8'));
  }
  const out = args.includes('--out') ? args[args.indexOf('--out') + 1] : null;
  const u = analyzeFile(file, opts), json = JSON.stringify(u, null, 2) + '\n';
  if (out) { fs.writeFileSync(out, json); console.log(`Ditulis: ${out} (${u.scenes.length} scene, ${u.duration} dtk, ${u.warnings.length} peringatan)`); } else process.stdout.write(json);
}
