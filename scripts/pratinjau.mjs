#!/usr/bin/env node
// Pratinjau Remotion tanpa unduh artifact: merender still / klip pendek / contact sheet sesuai pratinjau.json
// dan menaruhnya di folder pratinjau/<komposisi>/ (workflow pratinjau.yml meng-commit folder itu ke branch yang sama).
//
// pratinjau.json:
// { "pekerjaan": [
//     { "komposisi": "UjiStudio", "still": [30, 300, 900], "skala": 0.5 },
//     { "komposisi": "UjiStudio", "klip": [0, 600], "skala": 0.5 },
//     { "komposisi": "UjiStudio", "lembar": 12, "skala": 0.35 },
//     { "komposisi": "UjiStudio-Thumb", "still": [0], "skala": 1 } ] }
// "lembar": N  = contact sheet N frame merata sepanjang komposisi (atau sepanjang "rentang": [a, b]).
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const rem = path.join(root, 'remotion');
const cfgPath = path.resolve(process.argv[2] ?? path.join(root, 'pratinjau.json'));
const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
const chrome = process.env.CHROME_PATH || ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find((p) => fs.existsSync(p));
if (!chrome) { console.error('Tidak ada Chrome/Chromium. Set CHROME_PATH.'); process.exit(2); }
const common = [`--browser-executable=${chrome}`, '--chrome-mode=chrome-for-testing', '--gl=angle', '--timeout=600000', '--log=error'];
const run = (cmd, args, opt = {}) => { console.log('$', cmd, args.join(' ')); const r = spawnSync(cmd, args, { stdio: 'inherit', ...opt }); if (r.status !== 0) throw new Error(`${cmd} gagal (${r.status})`); };
const durasi = (komp) => {
  const r = spawnSync('npx', ['remotion', 'compositions', 'src/index.ts', ...common, '--quiet'], { cwd: rem, encoding: 'utf8' });
  const line = (r.stdout || '').split('\n').find((l) => l.trim().split(/\s+/)[0] === komp);
  const m = line && line.match(/(\d+)\s*\(/); if (m) return Number(m[1]);
  const m2 = line && line.trim().split(/\s+/); return m2 ? Number(m2[3]) : NaN;
};
const laporan = [];
for (const job of cfg.pekerjaan ?? []) {
  const komp = job.komposisi, skala = String(job.skala ?? 0.5), out = path.join(root, 'pratinjau', komp);
  fs.mkdirSync(out, { recursive: true });
  try {
    if (job.still) for (const f of job.still) run('npx', ['remotion', 'still', 'src/index.ts', komp, path.join(out, `f${String(f).padStart(6, '0')}.jpg`), `--frame=${f}`, `--scale=${skala}`, '--image-format=jpeg', '--jpeg-quality=88', ...common], { cwd: rem });
    if (job.klip) { const [a, b] = job.klip; run('npx', ['remotion', 'render', 'src/index.ts', komp, path.join(out, `klip_${a}-${b}.mp4`), `--frames=${a}-${b}`, `--scale=${skala}`, '--crf=30', `--concurrency=${job.konkurensi ?? 2}`, ...common], { cwd: rem }); }
    if (job.lembar) {
      const n = job.lembar, total = job.rentang ? null : durasi(komp), [a, b] = job.rentang ?? [0, (total || 2) - 1];
      const tmp = fs.mkdtempSync(path.join(root, 'out-lembar-'));
      const frames = Array.from({ length: n }, (_, i) => Math.round(a + ((b - a) * (i + 0.5)) / n));
      frames.forEach((f, i) => run('npx', ['remotion', 'still', 'src/index.ts', komp, path.join(tmp, `${String(i).padStart(3, '0')}.jpg`), `--frame=${f}`, `--scale=${skala}`, '--image-format=jpeg', ...common], { cwd: rem }));
      const cols = job.kolom ?? 4, rows = Math.ceil(n / cols);
      run('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '1', '-i', path.join(tmp, '%03d.jpg'), '-vf', `tile=${cols}x${rows}:padding=6:margin=6:color=0x111111`, '-frames:v', '1', '-q:v', '3', path.join(out, `lembar_${a}-${b}.jpg`)]);
      fs.writeFileSync(path.join(out, `lembar_${a}-${b}.txt`), frames.map((f, i) => `${i + 1}: frame ${f}`).join('\n') + '\n');
      fs.rmSync(tmp, { recursive: true, force: true });
    }
    laporan.push(`OK   ${komp} ${JSON.stringify(job)}`);
  } catch (e) { laporan.push(`GAGAL ${komp} ${JSON.stringify(job)}: ${e.message}`); }
}
fs.mkdirSync(path.join(root, 'pratinjau'), { recursive: true });
fs.writeFileSync(path.join(root, 'pratinjau', 'LAPORAN.txt'), `${new Date().toISOString()}\n${laporan.join('\n')}\n`);
console.log(laporan.join('\n'));
if (laporan.some((l) => l.startsWith('GAGAL'))) process.exitCode = 1;
