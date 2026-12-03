import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createStoryboard, extrasFrom, makeLib, validateStoryboard, renderAll, renderScene, setLocation, setCharacterAsset, setMotion, setCamera, setDuration, moveScene, deleteScene, sceneHash } from '../engine/storyboard/storyboard.mjs';
import { loadAssets } from '../engine/storyboard/assets.mjs';
import { loadLibrary } from '../engine/narrative/library.mjs';
import { renderActorGroup } from '../engine/character-animation/rig.mjs';
import { renderProp } from '../engine/props/props.mjs';
import { samplePose, MOTIONS } from '../engine/character-animation/motion.mjs';
import { analyzeStory } from '../engine/narrative/analyzer.mjs';
import { buildStoryboard } from '../scripts/build-storyboard.mjs';
import { checkSvg } from '../scripts/validate.mjs';

const library = loadLibrary('.'), lib = makeLib(library, MOTIONS), assets = loadAssets('.');
const understanding = JSON.parse(fs.readFileSync('examples/rudi-desa.understanding.json', 'utf8'));
const mkctx = () => ({ assets, deps: { samplePose, renderActorGroup, MOTIONS, renderProp }, lib, cache: new Map() });
const extras = extrasFrom(library, assets), base = () => createStoryboard(understanding, extras);

test('storyboard dari contoh: 4 scene valid, urutan dan durasi mengikuti hasil analisis', () => {
  const sb = base();
  assert.deepEqual(validateStoryboard(sb, lib), []);
  assert.deepEqual(sb.scenes.map((s) => s.scene_id), ['SC-001', 'SC-002', 'SC-003', 'SC-004']);
  assert.equal(sb.scenes.at(-1).end, understanding.duration);
});

test('pemilihan gerakan kunci, posisi, dan kamera per scene', () => {
  const [a, b, c, d] = base().scenes;
  assert.equal(a.characters[0].motion, 'walk'); assert.equal(c.characters[0].motion, 'sprint'); assert.equal(d.characters[0].motion, 'fear');
  assert.deepEqual([b.characters[0].x, b.characters[0].flip], [1300, true], 'sosok supernatural menghadap tokoh di luar layar');
  assert.deepEqual(a.camera, { preset: 'wide', follow: 'name:Rudi' }); assert.equal(b.camera.preset, 'reveal');
  const tree = b.props.find((p) => p.asset_id === 'PRP-0001'); assert.ok(tree && tree.layer === 'front', 'pohon "di balik" digambar di depan tokoh'); assert.ok(Math.abs(tree.x - b.characters[0].x) <= 100);
});

test('dua tokoh saling berhadapan dan tidak keluar kanvas', () => {
  const u = analyzeStory('Rudi dan Ibu berlari di desa.', library), sb = createStoryboard(u);
  const [x, y] = sb.scenes[0].characters; assert.ok(x.x < y.x); assert.equal(x.flip, false); assert.equal(y.flip, true);
  assert.deepEqual(validateStoryboard(sb, lib), []);
});

test('validateStoryboard menolak storyboard rusak', () => {
  const m = () => structuredClone(base());
  const a = m(); a.scenes[0].location_id = 'LOC-9999'; assert.ok(validateStoryboard(a, lib).some((e) => e.includes('LOC-9999')));
  const b = m(); b.scenes[1].camera.preset = 'helikopter'; assert.ok(validateStoryboard(b, lib).some((e) => e.includes('helikopter')));
  const c = m(); c.scenes[0].characters[0].x = 5000; assert.ok(validateStoryboard(c, lib).some((e) => e.includes('di luar kanvas')));
  const d = m(); d.scenes[2].start += 3; assert.ok(validateStoryboard(d, lib).some((e) => e.includes('tidak menyambung')));
  const e = m(); e.scenes[0].characters[0].motion = 'terbang'; assert.ok(validateStoryboard(e, lib).some((x) => x.includes('terbang')));
});

test('operasi edit tidak mengubah storyboard asli dan memvalidasi masukan', () => {
  const sb = base(), snap = JSON.stringify(sb);
  const e1 = setLocation(sb, 2, 'LOC-0003', lib), e2 = setCamera(sb, 0, 'close_up', lib), e3 = setMotion(sb, 0, 'name:Rudi', 'run', lib), e4 = setCharacterAsset(sb, 0, 'name:Rudi', 'CHR-0001', lib);
  assert.equal(JSON.stringify(sb), snap);
  assert.equal(e1.scenes[2].location_id, 'LOC-0003'); assert.equal(e2.scenes[0].camera.preset, 'close_up'); assert.equal(e3.scenes[0].characters[0].motion, 'run'); assert.equal(e4.scenes[0].characters[0].asset_id, 'CHR-0001');
  assert.throws(() => setLocation(sb, 0, 'LOC-9999', lib)); assert.throws(() => setCamera(sb, 0, 'x', lib)); assert.throws(() => setMotion(sb, 0, 'name:Rudi', 'x', lib));
  assert.throws(() => setMotion(sb, 0, 'name:Hantu', 'run', lib)); assert.throws(() => setCharacterAsset(sb, 0, 'name:Rudi', 'CHR-9999', lib));
  assert.throws(() => setDuration(sb, 0, 0.1)); assert.throws(() => setDuration(sb, 9, 3));
  assert.equal(setLocation(sb, 0, null, lib).scenes[0].location_id, null);
});

test('durasi dan urutan: waktu dihitung ulang dan tetap menyambung', () => {
  const sb = base(), d = setDuration(sb, 0, 10);
  assert.equal(d.scenes[0].end, 10); assert.equal(d.scenes[1].start, 10); assert.deepEqual(validateStoryboard(d, lib), []);
  const mv = moveScene(sb, 3, 0);
  assert.deepEqual(mv.scenes.map((s) => s.scene_id), ['SC-004', 'SC-001', 'SC-002', 'SC-003']); assert.deepEqual(mv.scenes.map((s) => s.index), [1, 2, 3, 4]);
  assert.deepEqual(validateStoryboard(mv, lib), []); assert.equal(mv.scenes.at(-1).end, sb.scenes.at(-1).end);
  assert.equal(deleteScene(sb, 1).scenes.length, 3); assert.throws(() => deleteScene(deleteScene(deleteScene(deleteScene(sb, 0), 0), 0), 0));
  assert.throws(() => moveScene(sb, 0, 9));
});

test('render ulang per scene: hanya scene yang berubah yang dirender', () => {
  const ctx = mkctx(); let sb = base();
  assert.deepEqual(renderAll(sb, ctx).rendered, ['SC-001', 'SC-002', 'SC-003', 'SC-004']);
  assert.deepEqual(renderAll(sb, ctx).rendered, []);
  sb = setCamera(sb, 1, 'close_up', lib); assert.deepEqual(renderAll(sb, ctx).rendered, ['SC-002']);
  sb = setLocation(sb, 2, 'LOC-0003', lib); assert.deepEqual(renderAll(sb, ctx).rendered, ['SC-003']);
  sb = setMotion(sb, 0, 'name:Rudi', 'run', lib); assert.deepEqual(renderAll(sb, ctx).rendered, ['SC-001']);
  sb = setDuration(sb, 0, 9); assert.deepEqual(renderAll(sb, ctx).rendered, [], 'durasi tidak mengubah gambar');
  sb = moveScene(sb, 3, 0); assert.deepEqual(renderAll(sb, ctx).rendered, [], 'urutan tidak mengubah gambar');
  assert.notEqual(sceneHash(base().scenes[0]), sceneHash(setMotion(base(), 0, 'name:Rudi', 'run', lib).scenes[0]));
});

test('frame berupa SVG valid, id gradien tidak bentrok antar-scene', () => {
  const { frames } = renderAll(base(), mkctx()), seen = new Map();
  frames.forEach((f, i) => {
    assert.deepEqual(checkSvg(f), [], `frame ${i}`);
    for (const m of f.matchAll(/ id="([^"]+)"/g)) { assert.ok(m[1].startsWith(`SC-00${i + 1}-`), m[1]); assert.ok(!seen.has(m[1])); seen.set(m[1], i); }
    for (const m of f.matchAll(/url\(#([^)]+)\)/g)) assert.ok(seen.has(m[1]) && seen.get(m[1]) === i, `url(#${m[1]}) tanpa definisi di frame yang sama`);
  });
});

test('kamera: viewBox tetap 16:9 dan di dalam kanvas untuk semua preset', () => {
  const sb = base(), ctx = mkctx();
  for (const p of library.camera_presets) for (let i = 0; i < sb.scenes.length; i++) {
    const [x, y, w, h] = renderScene(setCamera(sb, i, p.id, lib).scenes[i], ctx).match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
    assert.ok(x >= 0 && y >= 0 && x + w <= 1920.01 && y + h <= 1080.01, `${p.id} scene ${i}`); assert.ok(Math.abs(w / h - 16 / 9) < 0.01);
  }
  assert.match(renderScene(setCamera(sb, 0, 'static', lib).scenes[0], ctx), /viewBox="0 0 1920 1080"/);
  const cu = renderScene(setCamera(sb, 0, 'close_up', lib).scenes[0], ctx).match(/viewBox="([^"]+)"/)[1].split(' ').map(Number); assert.ok(cu[2] < 1100);
});

test('gerakan memengaruhi gambar; kabut dan gelap mengikuti naskah', () => {
  const ctx = mkctx(), sb = base();
  assert.notEqual(renderScene(sb.scenes[0], ctx), renderScene(setMotion(sb, 0, 'name:Rudi', 'run', lib).scenes[0], ctx));
  assert.match(renderScene(sb.scenes[3], ctx), /<g opacity="1">/);
  const dark = { ...sb.scenes[0], dark: true }; assert.match(renderScene(dark, ctx), /fill-opacity="0.25"/);
});

test('scene tanpa lokasi: frame pengganti valid dan ada catatan', () => {
  const u = analyzeStory('Rudi berjalan.', library), sb = createStoryboard(u);
  assert.ok(sb.scenes[0].notes.some((n) => n.includes('Lokasi')));
  const f = renderScene(sb.scenes[0], mkctx()); assert.deepEqual(checkSvg(f), []); assert.match(f, /Pilih lokasi/);
  assert.deepEqual(validateStoryboard(sb, lib), []);
});

test('waktu selain malam diberi catatan jujur', () => {
  const sb = createStoryboard(analyzeStory('Pagi itu Rudi berjalan di desa.', library));
  assert.ok(sb.scenes[0].notes.some((n) => n.includes('versi malam')));
});

function boot() {
  const { html } = buildStoryboard('.', understanding);
  const script = /<script>([\s\S]*)<\/script>/.exec(html)[1];
  const el = () => ({ listeners: {}, innerHTML: '', textContent: '', value: '', addEventListener(n, f) { this.listeners[n] = f; } });
  const els = { root: el(), status: el(), total: el(), copy: el(), out: el() };
  vm.runInNewContext(script, { document: { getElementById: (id) => els[id] } });
  return { els, html };
}
const ev = (op, i, value, k) => ({ target: { dataset: { op, i: String(i), ...(k ? { k } : {}) }, value } });

test('editor HTML: render awal, edit lokasi hanya merender ulang scene itu, durasi/urutan tidak merender ulang', () => {
  const { els } = boot();
  assert.match(els.status.textContent, /SC-001, SC-002, SC-003, SC-004/); assert.match(els.total.textContent, /4 scene · 21.33 dtk/);
  assert.equal((els.root.innerHTML.match(/<section class="card">/g) ?? []).length, 4);
  els.root.listeners.change(ev('loc', 2, 'LOC-0003')); assert.match(els.status.textContent, /^Dirender ulang: SC-003 \(/);
  els.root.listeners.change(ev('cam', 1, 'close_up')); assert.match(els.status.textContent, /^Dirender ulang: SC-002 \(/);
  els.root.listeners.change(ev('dur', 0, '9')); assert.match(els.status.textContent, /Tidak ada scene yang dirender ulang/); assert.match(els.total.textContent, /4 scene · 23.68 dtk/);
  els.root.listeners.click(ev('up', 3)); assert.match(els.status.textContent, /Tidak ada scene/);
  assert.ok(els.root.innerHTML.indexOf('SC-004') < els.root.innerHTML.indexOf('SC-003'));
  els.root.listeners.change(ev('motion', 0, 'run', 'name:Rudi')); els.root.listeners.change(ev('char', 0, 'CHR-0001', 'name:Rudi'));
  assert.match(els.status.textContent, /SC-001/);
});

test('editor HTML: kesalahan ditampilkan tanpa merusak data; hapus dan salin JSON bekerja', () => {
  const { els } = boot();
  els.root.listeners.change(ev('dur', 0, '0.01')); assert.match(els.status.textContent, /Gagal: Durasi/); assert.match(els.total.textContent, /4 scene/);
  els.root.listeners.change(ev('loc', 0, 'LOC-9999')); assert.match(els.status.textContent, /Gagal/);
  els.root.listeners.click(ev('del', 1)); assert.match(els.total.textContent, /3 scene/);
  els.copy.listeners.click(); const out = JSON.parse(els.out.value); assert.equal(out.scenes.length, 3); assert.deepEqual(validateStoryboard(out, lib), []);
});

test('editor HTML: semua lokasi, kamera, dan gerakan dapat dipilih tanpa error', () => {
  const { els } = boot();
  for (const l of library.environments) els.root.listeners.change(ev('loc', 0, l.id));
  for (const p of library.camera_presets) els.root.listeners.change(ev('cam', 1, p.id));
  for (const m of Object.keys(MOTIONS)) els.root.listeners.change(ev('motion', 0, m, 'name:Rudi'));
  assert.doesNotMatch(els.status.textContent, /Gagal/);
});

test('contoh storyboard di repo tidak basi', () => {
  const { sb, frames, html } = buildStoryboard('.', understanding);
  assert.equal(fs.readFileSync('examples/rudi-desa.storyboard.html', 'utf8'), html);
  assert.deepEqual(JSON.parse(fs.readFileSync('examples/rudi-desa.storyboard.json', 'utf8')), sb);
  sb.scenes.forEach((s, i) => assert.equal(fs.readFileSync(`examples/rudi-desa.frames/${s.scene_id}.svg`, 'utf8'), frames[i] + '\n'));
});

test('aset kelompok dipecah menjadi anggota dengan fase gerak berbeda', async () => {
  const { expandGroup } = await import('../engine/storyboard/storyboard.mjs');
  const ex = { groups: { 'CHR-0050': ['CHR-0012', 'CHR-0013', 'CHR-0002'] } };
  const out = expandGroup({ key: 'g', name: 'Warga', asset_id: 'CHR-0050', x: 960, motion: 'walk' }, ex);
  assert.equal(out.length, 3);
  assert.deepEqual(out.map((c) => c.asset_id), ['CHR-0012', 'CHR-0013', 'CHR-0002']);
  assert.equal(new Set(out.map((c) => c.phase)).size, 3);
  assert.ok(out.every((c) => c.group_of === 'g' && c.x >= 120 && c.x <= 1800));
  assert.equal(expandGroup({ key: 'a', asset_id: 'CHR-0001', x: 5 }, ex).length, 1);
});
