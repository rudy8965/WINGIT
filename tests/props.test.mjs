import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { PROP_DEFS } from '../engine/props/props-defs.mjs';
import { renderProp, propStateAt, validateProp } from '../engine/props/props.mjs';
import { analyzeStory } from '../engine/narrative/analyzer.mjs';
import { loadLibrary } from '../engine/narrative/library.mjs';
import { loadAssets } from '../engine/storyboard/assets.mjs';
import { createStoryboard, extrasFrom, renderScene, makeLib } from '../engine/storyboard/storyboard.mjs';
import { renderActorGroup } from '../engine/character-animation/rig.mjs';
import { samplePose, MOTIONS } from '../engine/character-animation/motion.mjs';
import { renderFrame } from '../engine/renderer/frame.mjs';
import { checkSvg } from '../scripts/validate.mjs';

const library = loadLibrary('.'), assets = loadAssets('.'), ex = extrasFrom(library, assets);
const A = (t) => analyzeStory(t, library), sbOf = (t) => createStoryboard(A(t), ex);
const propsOf = (t) => A(t).scenes[0].props;

test('library memuat 27 properti dengan file, kata kunci unik, dan state default', () => {
  assert.equal(library.props.length, 50); assert.equal(PROP_DEFS.length, 50);
  const seen = new Map();
  for (const p of library.props) {
    assert.ok(fs.existsSync(p.prop) && p.states.includes('default'), p.id);
    for (const k of p.keywords) { assert.ok(!seen.has(k), `"${k}" dipakai ${seen.get(k)} dan ${p.id}`); seen.set(k, p.id); }
    assert.deepEqual(validateProp(JSON.parse(fs.readFileSync(p.prop, 'utf8'))), [], p.id);
  }
});

test('semua properti dan semua state menghasilkan SVG valid, tanpa opacity atribut (resvg)', () => {
  for (const d of Object.values(assets.props)) for (const st of Object.keys(d.states)) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-300 -500 600 600">${renderProp(d, st, { t: 1.3 })}</svg>`;
    assert.deepEqual(checkSvg(svg), [], `${d.id} ${st}`);
    assert.ok(!/ opacity="/.test(svg), `${d.id} ${st} memakai opacity`);
  }
});

test('properti dengan sway bergerak mengikuti waktu; tanpa sway diam', () => {
  const cloth = assets.props['PRP-0023'], door = assets.props['PRP-0002'];
  assert.notEqual(renderProp(cloth, 'default', { t: 0.4 }), renderProp(cloth, 'default', { t: 1.1 }));
  assert.equal(renderProp(door, 'default', { t: 0.4 }), renderProp(door, 'default', { t: 1.1 }));
});

test('analyzer: properti library ditandai tersedia; properti tak dikenal tetap tidak tersedia', () => {
  const p = propsOf('Rudi berjalan di desa. Ada lemari dan tongkat.');
  assert.deepEqual(p.map((x) => [x.name, x.available]), [['lemari', true], ['tongkat', false]]);
});

test('state properti dari kata keadaan: pintu terbuka, lampu padam, ember jatuh', () => {
  assert.equal(propsOf('Rudi berdiri di desa. Pintu terbuka.')[0].state, 'open');
  assert.equal(propsOf('Rudi berdiri di desa. Lampu minyak padam.')[0].state, 'unlit');
  const e = propsOf('Rudi berdiri di desa. Ember jatuh.');
  assert.equal(e[0].state, 'fallen');
  assert.ok(!A('Rudi berdiri di desa. Ember jatuh.').scenes[0].actions.some((a) => a.motion === 'fall'), '"Ember jatuh" bukan aksi tokoh');
});

test('aksi membuka pintu: pintu mulai tertutup lalu berubah terbuka pada waktu aksi', () => {
  const u = A('Rudi membuka pintu.'), p = u.scenes[0].props.find((x) => x.name === 'pintu'), act = u.scenes[0].actions.find((a) => a.motion === 'door_open');
  assert.equal(p.state, 'default'); assert.equal(p.changes.length, 1); assert.equal(p.changes[0].state, 'open');
  assert.ok(p.changes[0].at > act.start && p.changes[0].at < act.end);
  assert.equal(propStateAt(p, 0), 'default'); assert.equal(propStateAt(p, act.end + 0.1), 'open');
});

test('tokoh duduk di kursi: tepat satu kursi di bawah tokoh (eksplisit atau tersirat)', () => {
  for (const t of ['Rudi duduk di kursi.', 'Rudi duduk.']) {
    const s = sbOf(t).scenes[0], chairs = s.props.filter((p) => p.asset_id === 'PRP-0004');
    assert.equal(chairs.length, 1, t); assert.ok(Math.abs(chairs[0].x - s.characters[0].x) < 2, t);
  }
});

test('"di balik pohon": pohon di layer depan dekat tokoh; pohon biasa di layer belakang', () => {
  const front = sbOf('Rudi berdiri di desa. Sesosok perempuan berdiri di balik pohon.').scenes.flatMap((s) => s.props).find((p) => p.asset_id === 'PRP-0001');
  assert.equal(front.layer, 'front');
  const back = sbOf('Rudi berdiri di desa. Ada pohon.').scenes[0].props.find((p) => p.asset_id === 'PRP-0001');
  assert.equal(back.layer, 'back');
});

test('urutan gambar: properti layer back di belakang tokoh, layer front di depan tokoh (cek lewat penanda)', () => {
  const sb = sbOf('Rudi berdiri di desa. Rudi berdiri di balik pohon.'), s = sb.scenes[0];
  s.props = [{ key: 'a', asset_id: 'PRP-0004', x: 400, layer: 'back', flip: false, state: 'default', changes: [] }, { key: 'b', asset_id: 'PRP-0001', x: 500, layer: 'front', flip: false, state: 'default', changes: [] }];
  const svg = renderScene(s, { assets, deps: { samplePose, renderActorGroup, MOTIONS, renderProp }, lib: makeLib(library, MOTIONS), cache: new Map() });
  const gy = assets.locations[s.location_id].meta.ground_y, iBack = svg.indexOf(`translate(400 ${gy}`), iActor = svg.indexOf(`translate(${s.characters[0].x} ${gy})`), iFront = svg.indexOf(`translate(500 ${gy}`);
  assert.ok(iBack > 0 && iActor > 0 && iFront > 0); assert.ok(iBack < iActor, 'properti belakang sebelum tokoh'); assert.ok(iFront > iActor, 'properti depan setelah tokoh');
});

test('frame renderer menggambar properti dan state berubah menurut waktu', () => {
  const u = A('Rudi membuka pintu di desa.'), sb = createStoryboard(u, ex), s = sb.scenes[0];
  const ctx = { sb, u, assets, presets: Object.fromEntries(library.camera_presets.map((p) => [p.id, p.params])), fmt: { name: 'long', w: 1920, h: 1080 }, style: null, cues: [], title: null };
  const f0 = renderFrame(ctx, 0, 0.01, { noOverlays: true }).svg, f1 = renderFrame(ctx, 0, s.duration - 0.01, { noOverlays: true }).svg;
  assert.deepEqual(checkSvg(f0), []); assert.notEqual(f0, f1);
});
