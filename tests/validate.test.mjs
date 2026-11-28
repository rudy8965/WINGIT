import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { validateProject, buildRegistry, checkSvg, KINDS, LAYERS } from '../scripts/validate.mjs';
import { buildRig } from '../engine/character-animation/rig-builder.mjs';
import { DEFS } from '../engine/character-animation/character-defs.mjs';
import { buildLocation } from '../engine/environment-animation/compose.mjs';
import { LOCATIONS } from '../engine/environment-animation/locations.mjs';

const SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><g><rect width="5" height="5"/></g></svg>';

function makeProject(mutate) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rh-'));
  fs.mkdirSync(path.join(root, 'data'));
  fs.mkdirSync(path.join(root, 'assets'));
  fs.writeFileSync(path.join(root, 'assets/a.svg'), SVG);
  fs.writeFileSync(path.join(root, 'assets/rig.json'), JSON.stringify(buildRig({ ...DEFS[0], id: 'CHR-0001' })));
  fs.mkdirSync(path.join(root, 'animation/state-machines'), { recursive: true });
  fs.copyFileSync('animation/state-machines/states.json', path.join(root, 'animation/state-machines/states.json'));
  fs.mkdirSync(path.join(root, 'animation/camera-presets'), { recursive: true });
  fs.copyFileSync('animation/camera-presets/presets.json', path.join(root, 'animation/camera-presets/presets.json'));
  const data = {};
  for (const [k] of Object.entries(KINDS)) data[k] = { schema_version: 1, items: [] };
  data.characters.items.push({ id: 'CHR-0001', name: 'Ayah', category: 'human', files: ['assets/a.svg'], rig: 'assets/rig.json' });
  const layers = Object.fromEntries(LAYERS.map((l) => [l, 'assets/a.svg']));
  data.environments.items.push({ id: 'LOC-0001', name: 'Desa', category: 'villages', layers, meta: 'assets/meta.json' });
  fs.writeFileSync(path.join(root, 'assets/meta.json'), JSON.stringify({ ...buildLocation(LOCATIONS[0]).meta, layers }));
  if (mutate) mutate(data, root);
  for (const [k, spec] of Object.entries(KINDS)) fs.writeFileSync(path.join(root, spec.file), JSON.stringify(data[k]));
  fs.writeFileSync(path.join(root, 'data/asset-registry.json'), JSON.stringify(buildRegistry(root)));
  return root;
}
const errs = (root) => validateProject(root).errors;

test('proyek valid lulus', () => assert.deepEqual(errs(makeProject()), []));

test('id duplikat terdeteksi', () => {
  const r = makeProject((d) => d.characters.items.push({ ...d.characters.items[0] }));
  assert.ok(errs(r).some((e) => e.includes('duplikat')));
});

test('format id salah terdeteksi', () => {
  const r = makeProject((d) => { d.characters.items[0].id = 'X-1'; });
  assert.ok(errs(r).some((e) => e.includes('berformat')));
});

test('file aset hilang terdeteksi', () => {
  const r = makeProject((d) => { d.characters.items[0].files = ['assets/tidak-ada.svg']; });
  assert.ok(errs(r).some((e) => e.includes('tidak ada')));
});

test('path traversal ditolak', () => {
  const r = makeProject((d) => { d.characters.items[0].files = ['../luar.svg']; });
  assert.ok(errs(r).some((e) => e.includes('tidak aman')));
});

test('SVG rusak terdeteksi', () => {
  const r = makeProject((d, root) => {
    fs.writeFileSync(path.join(root, 'assets/rusak.svg'), '<svg xmlns="x" viewBox="0 0 1 1"><g></svg>');
    d.characters.items[0].files = ['assets/rusak.svg'];
  });
  assert.ok(errs(r).some((e) => e.includes('SVG')));
});

test('layer lingkungan kurang terdeteksi', () => {
  const r = makeProject((d) => { delete d.environments.items[0].layers.fog; });
  assert.ok(errs(r).some((e) => e.includes('"fog"')));
});

test('kategori tidak dikenal terdeteksi', () => {
  const r = makeProject((d) => { d.characters.items[0].category = 'alien'; });
  assert.ok(errs(r).some((e) => e.includes('kategori')));
});

test('registry tidak sinkron terdeteksi', () => {
  const r = makeProject();
  fs.writeFileSync(path.join(r, 'data/asset-registry.json'), JSON.stringify({ schema_version: 1, assets: [] }));
  assert.ok(errs(r).some((e) => e.includes('belum terdaftar')));
});

test('JSON rusak terdeteksi', () => {
  const r = makeProject();
  fs.writeFileSync(path.join(r, 'data/props.json'), '{ rusak');
  assert.ok(errs(r).some((e) => e.includes('JSON tidak valid')));
});

test('checkSvg menolak non-svg dan menerima svg valid', () => {
  assert.deepEqual(checkSvg(SVG), []);
  assert.ok(checkSvg('<html></html>').length > 0);
  assert.ok(checkSvg('<svg viewBox="0 0 1 1"></svg>').some((p) => p.includes('xmlns')));
});

const smPath = (r) => path.join(r, 'animation/state-machines/states.json');

test('rig karakter rusak terdeteksi', () => {
  const r = makeProject((d, root) => {
    const rig = JSON.parse(fs.readFileSync(path.join(root, 'assets/rig.json'), 'utf8'));
    rig.bones = rig.bones.filter((b) => b.id !== 'head');
    fs.writeFileSync(path.join(root, 'assets/rig.json'), JSON.stringify(rig));
  });
  assert.ok(errs(r).some((e) => e.includes('tulang wajib')));
});

test('id rig tidak cocok dengan id karakter terdeteksi', () => {
  const r = makeProject((d) => { d.characters.items[0].id = 'CHR-0099'; });
  assert.ok(errs(r).some((e) => e.includes('tidak sama dengan id karakter')));
});

test('karakter tanpa rig terdeteksi', () => {
  const r = makeProject((d) => { delete d.characters.items[0].rig; });
  assert.ok(errs(r).some((e) => e.includes('"rig"')));
});

test('motion dengan key tak dikenal terdeteksi', () => {
  const r = makeProject((d) => d.motions.items.push({ id: 'MOT-0001', name: 'X', category: 'basic', key: 'terbang' }));
  assert.ok(errs(r).some((e) => e.includes('tidak ada di engine')));
});

test('state machine rusak di proyek terdeteksi', () => {
  const r = makeProject((d, root) => {
    const sm = JSON.parse(fs.readFileSync(smPath(root), 'utf8'));
    sm.transitions.push({ from: 'IDLE', to: 'NOPE', blend: 0.1 });
    fs.writeFileSync(smPath(root), JSON.stringify(sm));
  });
  assert.ok(errs(r).some((e) => e.includes('states.json')));
});

test('repo asli lulus validasi penuh', () => {
  const { errors, stats } = validateProject(path.resolve('.'));
  assert.deepEqual(errors, []);
  assert.equal(stats.characters, 12);
});

test('meta lokasi dengan anchor di luar kanvas terdeteksi', () => {
  const r = makeProject((d, root) => {
    const m = JSON.parse(fs.readFileSync(path.join(root, 'assets/meta.json'), 'utf8')); m.anchors = { pintu: [5000, 10] };
    fs.writeFileSync(path.join(root, 'assets/meta.json'), JSON.stringify(m));
  });
  assert.ok(errs(r).some((e) => e.includes('di luar kanvas')));
});

test('lokasi tanpa meta atau dengan id meta berbeda terdeteksi', () => {
  assert.ok(errs(makeProject((d) => { delete d.environments.items[0].meta; })).some((e) => e.includes('"meta"')));
  assert.ok(errs(makeProject((d) => { d.environments.items[0].id = 'LOC-0099'; })).some((e) => e.includes('tidak sama dengan id lokasi')));
});

test('preset kamera rusak terdeteksi', () => {
  const r = makeProject((d, root) => {
    const f = path.join(root, 'animation/camera-presets/presets.json'), cp = JSON.parse(fs.readFileSync(f, 'utf8'));
    cp.presets = cp.presets.filter((p) => p.id !== 'reveal'); fs.writeFileSync(f, JSON.stringify(cp));
  });
  assert.ok(errs(r).some((e) => e.includes('"reveal"')));
});
