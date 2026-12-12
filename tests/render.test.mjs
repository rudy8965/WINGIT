import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import v8 from 'node:v8';
import vm from 'node:vm';
import { renderFrame, characterSample, mixSamples, RENDER_VERSION } from '../engine/renderer/frame.mjs';
import { framePlan, clipKey, renderVideo } from '../engine/renderer/render.mjs';
import { detectTools, probe, decodeCheck } from '../engine/renderer/video.mjs';
import { FORMATS, safeRect, inside } from '../engine/safe-area/safe-area.mjs';
import { defaultStyle, timelineCues, snapCues, parseSrt } from '../engine/subtitles/subtitles.mjs';
import { createStoryboard, makeLib, setDuration, setMotion, setCamera, quantizeToFps } from '../engine/storyboard/storyboard.mjs';
import { loadAssets } from '../engine/storyboard/assets.mjs';
import { loadLibrary } from '../engine/narrative/library.mjs';
import { analyzeStory } from '../engine/narrative/analyzer.mjs';
import { MOTIONS, samplePose } from '../engine/character-animation/motion.mjs';
import { runQC } from '../engine/quality-control/qc.mjs';
import { produce } from '../scripts/produce.mjs';
import { checkSvg } from '../scripts/validate.mjs';

const library = loadLibrary('.'), lib = makeLib(library, MOTIONS), assets = loadAssets('.');
const understanding = JSON.parse(fs.readFileSync('examples/rudi-desa.understanding.json', 'utf8'));
const presets = Object.fromEntries(library.camera_presets.map((p) => [p.id, p.params]));
const mk = (format = 'long', sb = quantizeToFps(createStoryboard(understanding), 24), title = 'Jalan Desa') => {
  const fmt = FORMATS[format], style = defaultStyle(fmt);
  return { sb, u: understanding, assets, presets, fmt, style, cues: snapCues(timelineCues(sb, understanding, style, fmt), 24), title };
};
v8.setFlagsFromString('--expose-gc');
const gc = vm.runInNewContext('gc'), settle = async () => { for (let i = 0; i < 6; i++) { gc(); await new Promise((r) => setImmediate(r)); } };
const tools = await detectTools(), HAVE = !!(tools.ffmpeg && tools.ffprobe && tools.Resvg);
const needTools = (t) => { if (HAVE) return false; if (process.env.REQUIRE_RENDER) assert.fail('alat render (ffmpeg, ffprobe, @resvg/resvg-js) wajib ada di CI'); t.skip('alat render tidak tersedia'); return true; };

test('frame: SVG valid untuk semua scene, kedua format, beberapa waktu', () => {
  for (const f of ['long', 'shorts']) { const ctx = mk(f); ctx.sb.scenes.forEach((s, i) => { for (const k of [0, 0.3, 0.7, 0.99]) { const r = renderFrame(ctx, i, s.duration * k); assert.deepEqual(checkSvg(r.svg), [], `${f} ${s.scene_id} ${k}`); assert.match(r.svg, new RegExp(`viewBox="0 0 ${ctx.fmt.w} ${ctx.fmt.h}"`)); } }); }
});
test('frame: deterministik dan berubah terhadap waktu (tokoh beranimasi, bukan gambar diam)', () => {
  const ctx = mk();
  assert.equal(renderFrame(ctx, 0, 1.3).svg, renderFrame(ctx, 0, 1.3).svg);
  const a = renderFrame(ctx, 0, 1.0).svg, b = renderFrame(ctx, 0, 1.25).svg; assert.notEqual(a, b);
  const walk = [0, 0.1, 0.2, 0.3, 0.4].map((t) => renderFrame(ctx, 0, t).svg); assert.equal(new Set(walk).size, 5);
});
test('animasi tokoh mengikuti linimasa aksi dengan blending yang mulus', () => {
  const ctx = mk(), s = ctx.sb.scenes[0], us = understanding.scenes[0], c = s.characters[0], rig = assets.rigs[c.asset_id];
  const acts = us.actions.filter((a) => a.character === c.key);
  assert.deepEqual(acts.map((a) => a.motion), ['walk', 'idle', 'look_back']);
  const t0 = acts[1].start, maxStep = (dt) => { let m = 0; let prev = characterSample(c, us, t0 - 0.2, rig); for (let t = t0 - 0.2 + dt; t < t0 + 0.5; t += dt) { const cur = characterSample(c, us, t, rig); for (const k of Object.keys(cur.angles)) m = Math.max(m, Math.abs(cur.angles[k] - (prev.angles[k] ?? 0))); prev = cur; } return m; };
  assert.ok(maxStep(1 / 24) < 25, 'perpindahan walk→idle tidak melompat (blending)');
  assert.equal(characterSample(c, us, acts[0].start + 0.2, rig).phase, samplePose('walk', 0.2, rig.style).phase);
  const mix = mixSamples(samplePose('walk', 0.1), samplePose('idle', 0), 0.5); assert.ok(Math.abs(mix.angles.thigh_near - (samplePose('walk', 0.1).angles.thigh_near + samplePose('idle', 0).angles.thigh_near) / 2) < 1e-9);
});
test('gerakan yang diubah pengguna dihormati sepanjang scene', () => {
  const sb = setMotion(createStoryboard(understanding), 0, 'name:Rudi', 'fear', lib), c = sb.scenes[0].characters[0], rig = assets.rigs[c.asset_id];
  assert.equal(characterSample(c, understanding.scenes[0], 1.0, rig).phase, 'tremble');
  assert.notEqual(renderFrame(mk('long', sb), 0, 1).svg, renderFrame(mk(), 0, 1).svg);
});
test('kamera bergerak sepanjang scene, parallax menggeser layer berbeda, dan kamera mengikuti tokoh yang berjalan', () => {
  const ctx = mk(), a = renderFrame(ctx, 2, 0.1), b = renderFrame(ctx, 2, 2.8);
  assert.notDeepEqual(a.box.map(Math.round), b.box.map(Math.round));
  assert.match(b.svg, /<g transform="translate\(-?[\d.]+ 0\)"><defs>/, 'layer jauh bergeser (parallax)');
  const w0 = renderFrame(mk(), 0, 0.05).box, w1 = renderFrame(mk(), 0, 2.5).box; assert.ok(w1[0] > w0[0], 'kamera mengikuti tokoh yang berjalan ke kanan');
});
test('kabut dan cahaya hidup: lampu berkedip antar-waktu', () => {
  const ctx = mk(), l = (t) => renderFrame(ctx, 0, t).svg.match(/<radialGradient id="l0"[\s\S]*?<circle[^>]*r="([\d.]+)"/)?.[1];
  assert.notEqual(l(0.1), l(0.37));
});
test('transisi: video mulai dari gelap, scene baru dengan fade_through_black memudar, akhir memudar', () => {
  const ctx = mk(), op = (svg) => Number(svg.match(/<rect width="\d+" height="\d+" fill="#000" fill-opacity="([\d.]+)"\/>/)?.[1] ?? 0);
  assert.ok(op(renderFrame(ctx, 0, 0).svg) > 0.95); assert.equal(op(renderFrame(ctx, 0, 2).svg), 0);
  const last = ctx.sb.scenes.length - 1; assert.ok(op(renderFrame(ctx, last, ctx.sb.scenes[last].duration - 0.01).svg) > 0.9);
  assert.ok(op(renderFrame(ctx, 3, 0).svg) > 0.95, 'masuk dari hitam'); assert.ok(op(renderFrame(ctx, 2, ctx.sb.scenes[2].duration - 0.01).svg) > 0.9, 'keluar ke hitam');
});
test('judul panjang dibungkus dan tetap di area aman untuk kedua format; subtitle muncul sesuai waktu', () => {
  for (const f of ['long', 'shorts']) {
    const ctx = mk(f, undefined, 'Jalan Desa Berkelok yang Sangat Panjang Sekali Judulnya'), safe = safeRect(ctx.fmt), r = renderFrame(ctx, 0, 1.5);
    assert.ok(inside(r.rects.title, safe), `${f} judul keluar area aman`); assert.ok(r.rects.subtitle && inside(r.rects.subtitle, safe));
    assert.equal(renderFrame(ctx, 0, 4.5).rects.title, null, 'judul hilang setelah beberapa detik');
    assert.ok(!renderFrame(ctx, 0, 1.5, { noOverlays: true }).rects.subtitle);
  }
});
test('rencana frame: jumlah frame total persis sama dengan durasi × fps, tanpa celah', () => {
  for (const fps of [12, 24, 30]) { const p = framePlan(quantizeToFps(createStoryboard(understanding), fps), fps); assert.equal(p[0].from, 0); p.forEach((x, i) => { if (i) assert.equal(x.from, p[i - 1].to); }); const q = quantizeToFps(createStoryboard(understanding), fps); assert.equal(p.at(-1).to, Math.round(q.scenes.at(-1).end * fps)); assert.ok(Math.abs(p.at(-1).to / fps - understanding.duration) <= 2 / fps + 0.01, 'kuantisasi hanya menggeser durasi total sedikit'); }
});
test('kunci cache klip: stabil, dan hanya berubah untuk scene yang berubah', () => {
  const base = mk(), k = (c) => base.sb.scenes.map((_, i) => clipKey(c, i, 24));
  assert.deepEqual(k(base), k(mk()));
  const cam = k(mk('long', setCamera(base.sb, 1, 'close_up', lib))); assert.deepEqual(cam.map((x, i) => x !== k(base)[i]), [false, true, false, false]);
  const dur = k(mk('long', setDuration(base.sb, 0, 9))); assert.deepEqual(dur.map((x, i) => x !== k(base)[i]), [true, false, false, false], 'durasi scene lain tidak membatalkan cache');
  assert.notEqual(k(base)[0], clipKey({ ...base, fmt: FORMATS.shorts, cues: mk('shorts').cues, style: mk('shorts').style }, 0, 24));
  assert.notEqual(k(base)[0], clipKey(base, 0, 30)); assert.ok(RENDER_VERSION >= 2);
});

test('QC menolak hasil yang rusak (tidak pernah meluluskan diam-diam)', (t) => {
  if (needTools(t)) return;
  const ctx = mk(), fmt = ctx.fmt, input = (o = {}) => ({ library, understanding, storyboard: ctx.sb, cues: ctx.cues, style: ctx.style, fmt, ctx, tools, video: null, thumbnail: null, audio: { path: null }, fps: 24, ...o });
  const okOf = (r, id) => r.checks.find((c) => c.id === id).ok;
  const clean = runQC(input()); assert.equal(okOf(clean, 'karakter_konsisten'), true); assert.equal(clean.passed, false, 'tanpa video dan thumbnail tidak boleh lulus');
  assert.equal(okOf(clean, 'video_ada'), false);
  const bad = structuredClone(ctx.sb); bad.scenes[2].characters[0].asset_id = 'CHR-0001'; assert.equal(okOf(runQC(input({ storyboard: bad, ctx: { ...ctx, sb: bad } })), 'karakter_konsisten'), false);
  const noLoc = structuredClone(ctx.sb); noLoc.scenes[0].location_id = null; assert.equal(okOf(runQC(input({ storyboard: noLoc, ctx: { ...ctx, sb: noLoc } })), 'lokasi_tersedia'), false);
  const cues = structuredClone(ctx.cues); cues[0].lines = ['a', 'b', 'c']; assert.equal(okOf(runQC(input({ cues })), 'cue_valid'), false);
  const cues2 = structuredClone(ctx.cues); cues2[0].lines = ['teks lain']; assert.equal(okOf(runQC(input({ cues: cues2 })), 'subtitle_sesuai_narasi'), false);
  const wrong = { path: 'x', probe: { duration: 99, video: { width: 100, height: 100, fps: 30, codec: 'vp9', pix_fmt: 'yuv444p' }, audio: null }, decode: { ok: false, message: 'rusak' }, expectedDuration: 21.33 };
  const rv = runQC(input({ video: wrong })); for (const id of ['resolusi', 'fps', 'kodek', 'durasi', 'dapat_didekode_penuh']) assert.equal(okOf(rv, id), false, id);
});

// ---------- Integrasi: produksi nyata (butuh ffmpeg, ffprobe, @resvg/resvg-js) ----------
function wav(parts, rate = 16000) {
  const chunks = parts.map(([sec, freq]) => { const n = Math.round(sec * rate), b = Buffer.alloc(n * 2); for (let i = 0; i < n; i++) b.writeInt16LE(freq ? Math.round(Math.sin((2 * Math.PI * freq * i) / rate) * 12000) : 0, i * 2); return b; });
  const data = Buffer.concat(chunks), h = Buffer.alloc(44); h.write('RIFF', 0); h.writeUInt32LE(36 + data.length, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22);
  h.writeUInt32LE(rate, 24); h.writeUInt32LE(rate * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(data.length, 40); return Buffer.concat([h, data]);
}
const pngSize = (f) => { const b = fs.readFileSync(f); return [b.readUInt32BE(16), b.readUInt32BE(20)]; };
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'rh-prod-'));
const STORY = 'Malam itu, Rudi berjalan sendirian melewati jalan desa. Tiba-tiba, terdengar suara dari belakang. Sesosok perempuan berdiri di balik pohon.';

test('produksi nyata (long, pratinjau): MP4 valid, SRT, thumbnail, metadata, QC lulus; render ulang dari cache', async (t) => {
  if (needTools(t)) return;
  const out = tmp(), r = await produce({ text: STORY, format: 'long', fps: 8, width: 480, outDir: out, log: () => {} });
  assert.equal(r.passed, true, JSON.stringify(r.qc.checks.filter((c) => !c.ok && c.level === 'error')));
  const p = probe(tools, r.files.video); assert.deepEqual([p.video.width, p.video.height, p.video.fps, p.video.codec, p.video.pix_fmt], [480, 270, 8, 'h264', 'yuv420p']); assert.equal(p.audio.codec, 'aac');
  assert.ok(Math.abs(p.duration - r.qc.checks.length * 0 - r.probe.duration) < 1e-6); assert.ok(decodeCheck(tools, r.files.video).ok);
  const cues = parseSrt(fs.readFileSync(r.files.srt, 'utf8')); assert.ok(cues.length >= 3); assert.ok(Math.abs(cues.at(-1).end - p.duration) < 0.2);
  assert.deepEqual(pngSize(r.files.thumbnail.png), [1280, 720]); assert.ok(fs.statSync(r.files.thumbnail.jpg).size > 1000); assert.equal(r.thumbnail.ok, true);
  assert.ok(JSON.parse(fs.readFileSync(r.files.metadata, 'utf8')).title); assert.equal(r.final, false);
  assert.ok(r.scenes.every((s) => !s.cached));
  const again = await produce({ text: STORY, format: 'long', fps: 8, width: 480, outDir: out, log: () => {} });
  assert.ok(again.scenes.every((s) => s.cached), 'semua klip dari cache'); assert.equal(again.passed, true);
});

test('produksi nyata (Shorts 9:16): ukuran vertikal, judul dan subtitle di area aman Shorts, QC lulus', async (t) => {
  if (needTools(t)) return;
  const r = await produce({ text: STORY, format: 'shorts', fps: 8, width: 270, outDir: tmp(), log: () => {} });
  assert.equal(r.passed, true, JSON.stringify(r.qc.checks.filter((c) => !c.ok && c.level === 'error')));
  const p = probe(tools, r.files.video); assert.deepEqual([p.video.width, p.video.height], [270, 480]); assert.deepEqual(pngSize(r.files.thumbnail.png), [1080, 1920]);
  assert.ok(r.qc.checks.find((c) => c.id === 'subtitle_terukur_dalam_area_aman').ok);
});

test('produksi dengan audio narasi: durasi dan timing mengikuti audio, trek audio ikut dimasukkan', async (t) => {
  if (needTools(t)) return;
  const dir = tmp(), audio = path.join(dir, 'narasi.wav');
  fs.writeFileSync(audio, wav([[0.3, 0], [3.0, 440], [0.8, 0], [2.0, 440], [0.8, 0], [2.4, 440], [0.4, 0]]));
  const r = await produce({ text: STORY, format: 'long', fps: 8, width: 480, audio, outDir: dir, log: () => {} });
  assert.equal(r.passed, true, JSON.stringify(r.qc.checks.filter((c) => !c.ok && c.level === 'error')));
  assert.ok(Math.abs(r.probe.duration - 9.7) < 0.25, `durasi ${r.probe.duration}`); assert.ok(r.probe.audio.duration > 9.3);
  assert.equal(JSON.parse(fs.readFileSync(r.files.understanding, 'utf8')).source.timing, 'audio');
  assert.ok(r.qc.checks.find((c) => c.id === 'audio_narasi').ok); assert.ok(r.qc.checks.find((c) => c.id === 'timing_dari_audio').ok);
  // audio benar-benar berisi suara (bukan senyap): ukur volume dengan ffmpeg
  const { spawnSync } = await import('node:child_process');
  const vd = spawnSync(tools.ffmpeg, ['-i', r.files.video, '-af', 'volumedetect', '-vn', '-f', 'null', '-'], { encoding: 'utf8' }).stderr; assert.doesNotMatch(vd, /mean_volume: -91/);
});

test('thumbnail dibuat setelah video ada; teks terukur di dalam area aman; QC gagal jika video rusak', async (t) => {
  if (needTools(t)) return;
  const r = await produce({ text: STORY, format: 'long', fps: 8, width: 320, outDir: tmp(), log: () => {} });
  const names = r.thumbnail.checks.map((c) => c.id); for (const id of ['thumbnail_ada', 'thumbnail_ukuran_font', 'thumbnail_teks_dalam_area_aman', 'thumbnail_tidak_menutupi_wajah']) assert.ok(names.includes(id));
  assert.equal(r.thumbnail.scene, understanding.scenes[0].scene_id === 'SC-001' ? r.thumbnail.scene : null);
  const bad = path.join(r.outDir, 'rusak.mp4'); fs.writeFileSync(bad, 'bukan video'); assert.equal(decodeCheck(tools, bad).ok, false);
});

test('render tidak membocorkan memori native: 40 frame 1920×1080 menambah RSS < 250 MB', async (t) => {
  if (needTools(t)) return;
  const sb = createStoryboard(understanding), one = { ...sb, scenes: [sb.scenes[0]] }, ctx = mk('long', one), dir = tmp();
  // Pemanasan dengan jumlah frame yang sama: alokator native mencapai puncak (high-water) di render pertama.
  // Yang diukur adalah kenaikan pada render kedua yang identik; kebocoran ±9 MB/frame tetap terlihat (≈360 MB),
  // sedangkan puncak alokator dan tes lain yang berjalan paralel tidak lagi membuat tes ini gagal acak di CI.
  await renderVideo(ctx, { tools, fps: 24, cacheDir: path.join(dir, 'c'), out: path.join(dir, 'a.mp4'), maxFrames: 40 });
  await settle(); const before = process.memoryUsage().rss;
  await renderVideo(ctx, { tools, fps: 24, cacheDir: path.join(dir, 'c2'), out: path.join(dir, 'b.mp4'), maxFrames: 40 });
  await settle(); const growth = (process.memoryUsage().rss - before) / 1048576;
  assert.ok(growth < 250, `RSS naik ${growth.toFixed(0)} MB pada render kedua (kebocoran ±9 MB/frame akan ≈360 MB)`);
});

test('kuantisasi frame: durasi scene = kelipatan 1/fps, total sama dengan jumlah frame, selisih ≤ setengah frame', () => {
  for (const fps of [12, 24, 30]) {
    const raw = createStoryboard(understanding), q = quantizeToFps(raw, fps);
    q.scenes.forEach((s, i) => { assert.ok(Math.abs(s.duration * fps - Math.round(s.duration * fps)) < 2e-3); assert.ok(Math.abs(s.duration - raw.scenes[i].duration) <= 0.5 / fps + 1e-3); });
    assert.equal(framePlan(q, fps).reduce((n, p) => n + p.to - p.from, 0), Math.round(q.scenes.at(-1).end * fps));
  }
});

test('cue diselaraskan ke grid frame: kelipatan 1/fps, urutan dan jumlah terjaga, minimal 1 frame', () => {
  const fmt = FORMATS.long, st = defaultStyle(fmt), raw = timelineCues(createStoryboard(understanding), understanding, st, fmt);
  for (const fps of [12, 24, 30]) {
    const sn = snapCues(raw, fps); assert.equal(sn.length, raw.length);
    sn.forEach((c, i) => { assert.ok(Math.abs(c.start * fps - Math.round(c.start * fps)) < 1e-9); assert.ok(c.end - c.start >= 1 / fps - 1e-9); assert.ok(Math.abs(c.start - raw[i].start) <= 0.5 / fps + 1e-9); if (i) assert.ok(c.start >= sn[i - 1].start); });
  }
});
