import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { LOCATIONS } from '../engine/environment-animation/locations.mjs';
import { buildLocation, validateLocationMeta, LAYER_ORDER, PARALLAX } from '../engine/environment-animation/compose.mjs';
import { KINDS, checkSvg } from '../scripts/validate.mjs';

const built = LOCATIONS.map((L) => ({ L, b: buildLocation(L) }));

test('batch 1-4: 54 lokasi, minimal tiga per kategori, id dan slug unik', () => {
  assert.equal(LOCATIONS.length, 54);
  for (const c of KINDS.environments.categories) assert.ok(LOCATIONS.filter((l) => l.category === c).length >= 3, c);
  assert.deepEqual([...new Set(LOCATIONS.map((l) => l.category))].sort(), [...KINDS.environments.categories].sort());
  assert.equal(new Set(LOCATIONS.map((l) => l.id)).size, 54);
  assert.equal(new Set(LOCATIONS.map((l) => l.slug)).size, 54);
});

test('setiap lokasi punya 8 layer SVG valid, dan tiap layer berbeda isinya', () => {
  for (const { L, b } of built) {
    assert.deepEqual(Object.keys(b.layers), LAYER_ORDER, L.id);
    for (const k of LAYER_ORDER) assert.deepEqual(checkSvg(b.layers[k]), [], `${L.id} ${k}`);
    assert.equal(new Set(Object.values(b.layers)).size, 8, L.id);
    assert.deepEqual(checkSvg(b.preview), []); assert.deepEqual(checkSvg(b.thumbnail), []);
    assert.match(b.thumbnail, /width="320" height="180"/);
  }
});

test('desain unik: komposisi background/main/foreground tidak ada yang sama', () => {
  const sig = new Set(built.map(({ b }) => b.layers.distant + b.layers.background + b.layers.main + b.layers.foreground));
  assert.equal(sig.size, 54);
  const mains = new Set(built.map(({ b }) => b.layers.main)); assert.equal(mains.size, 54);
});

test('layer main dan foreground transparan (tidak menutup seluruh kanvas); sky buram', () => {
  const full = /<rect x="0" y="0" width="1920" height="1080" fill="(?!url)/;
  for (const { L, b } of built) {
    assert.ok(!full.test(b.layers.main) && !full.test(b.layers.foreground), L.id);
    assert.match(b.layers.sky, /<rect[^>]*width="1920" height="1080"/);
  }
});

test('metadata lokasi valid: ground_y, lampu, anchor di dalam kanvas', () => {
  for (const { L, b } of built) {
    const meta = { ...b.meta, layers: Object.fromEntries(LAYER_ORDER.map((k) => [k, `x/${k}.svg`])) };
    assert.deepEqual(validateLocationMeta(meta, meta.layers), [], L.id);
    assert.ok(meta.lights.length >= 1 && Object.keys(meta.anchors).length >= 3, L.id);
  }
});

test('validateLocationMeta menolak meta rusak', () => {
  const m = () => structuredClone(built[0].b.meta);
  const a = m(); a.lights[0].x = -5; assert.ok(validateLocationMeta(a).some((e) => e.includes('lights[0]')));
  const b = m(); a.anchors = {}; b.anchors = {}; assert.ok(validateLocationMeta(b).some((e) => e.includes('anchors')));
  const c = m(); delete c.ground_y; assert.ok(validateLocationMeta(c).some((e) => e.includes('ground_y')));
  const d = m(); delete d.parallax.fog; assert.ok(validateLocationMeta(d).some((e) => e.includes('parallax')));
  const e = m(); e.size = [1280, 720]; assert.ok(validateLocationMeta(e).some((x) => x.includes('size')));
});

test('parallax masuk akal: makin dekat ke kamera makin besar', () => {
  assert.ok(PARALLAX.sky < PARALLAX.distant && PARALLAX.distant < PARALLAX.background && PARALLAX.background < PARALLAX.main && PARALLAX.main < PARALLAX.foreground);
});

test('layer lighting menggambar tepat satu cahaya per lampu di metadata', () => {
  for (const { L, b } of built) assert.equal((b.layers.lighting.match(/fill="url\(#l\d+\)"/g) ?? []).length, L.lights.length, L.id);
});

test('build deterministik', () => {
  const again = buildLocation(LOCATIONS[2]);
  assert.deepEqual(again.layers, built[2].b.layers);
});

test('aset di repo tidak basi: sama persis dengan hasil build', () => {
  for (const { L, b } of built) {
    const dir = `assets/environments/${L.category}/${L.id}-${L.slug}`;
    for (const k of LAYER_ORDER) assert.equal(fs.readFileSync(`${dir}/${k}.svg`, 'utf8'), b.layers[k] + '\n', `${L.id} ${k} basi, jalankan npm run build`);
    assert.equal(fs.readFileSync(`${dir}/preview.svg`, 'utf8'), b.preview + '\n');
  }
});

test('bulan sabit digambar sebagai bentuk sabit, bukan bola gelap', () => {
  const sabit = built.filter(({ L }) => L.sky.moon?.phase === 'crescent');
  assert.ok(sabit.length >= 3);
  for (const { b } of sabit) assert.match(b.layers.sky, /A[\d.]+ [\d.]+ 0 0 0 .*A[\d.]+ [\d.]+ 0 0 1/);
});
