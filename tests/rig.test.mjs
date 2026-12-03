import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { solveFK, pointOf, poseWorld, localMatrix, renderFrameSvg, validateRig, restFootY } from '../engine/character-animation/rig.mjs';
import { buildRig } from '../engine/character-animation/rig-builder.mjs';
import { DEFS } from '../engine/character-animation/character-defs.mjs';
import { MOTIONS, samplePose } from '../engine/character-animation/motion.mjs';
import { checkSvg } from '../scripts/validate.mjs';

const rigs = DEFS.map(buildRig);

test('matriks lokal: rotasi 90 derajat memutar titik searah jarum jam (SVG)', () => {
  const p = pointOf(localMatrix([0, 0], 90), [0, 10]);
  assert.ok(Math.abs(p[0] + 10) < 1e-9 && Math.abs(p[1]) < 1e-9);
});

test('semua rig lulus validateRig', () => {
  for (const r of rigs) assert.deepEqual(validateRig(r), [], r.id);
});

test('validateRig menolak rig rusak', () => {
  const r = structuredClone(rigs[0]);
  r.bones = r.bones.filter((b) => b.id !== 'head');
  assert.ok(validateRig(r).some((e) => e.includes('"head"')));
  const r2 = structuredClone(rigs[0]); r2.bones[1].parent = 'hantu';
  assert.ok(validateRig(r2).some((e) => e.includes('parent tidak dikenal')));
  const r3 = structuredClone(rigs[0]); r3.draw[0].paths[0].d = 'M NaN 0Z';
  assert.ok(validateRig(r3).some((e) => e.includes('path rusak')));
});

test('anggota tubuh tidak pernah terlepas: jarak antar-sendi konstan di semua gerakan', () => {
  for (const rig of rigs) for (const key of Object.keys(MOTIONS)) for (let t = 0; t < 2; t += 0.13) {
    const w = poseWorld(rig, samplePose(key, t, rig.style)).world;
    for (const b of rig.bones.filter((x) => x.parent)) {
      const a = pointOf(w[b.parent], [0, 0]), c = pointOf(w[b.id], [0, 0]);
      // sendi anak = titik offset di ruang parent
      const exp = pointOf(w[b.parent], b.offset);
      assert.ok(Math.hypot(c[0] - exp[0], c[1] - exp[1]) < 1e-6, `${rig.id} ${key} ${b.id}`);
      assert.ok(Math.abs(Math.hypot(c[0] - a[0], c[1] - a[1]) - Math.hypot(...b.offset)) < 1e-6);
    }
  }
});

test('grounding: gerakan menapak tidak menembus tanah dan kaki terendah menyentuh tanah', () => {
  for (const rig of rigs) for (const key of ['idle', 'walk', 'walk_slow', 'sneak', 'run', 'sprint', 'fear', 'look_back']) for (let t = 0; t < 2; t += 0.07) {
    const s = samplePose(key, t, rig.style), { world } = poseWorld(rig, s);
    const low = Math.max(...rig.ground.map((g) => pointOf(world[g.bone], g.p)[1]));
    const unit = rig.metrics.leg / 80;
    assert.ok(Math.abs(low - (restFootY(rig) - s.air * unit)) < 1e-6, `${rig.id} ${key} t=${t}`);
    assert.ok(low <= restFootY(rig) + 1e-6, 'tidak boleh menembus tanah');
  }
});

test('melayang: kaki terangkat dari tanah', () => {
  const rig = rigs.find((r) => r.id === 'CHR-0032'), s = samplePose('float', 0.3, rig.style);
  const { world } = poseWorld(rig, s);
  const low = Math.max(...rig.ground.map((g) => pointOf(world[g.bone], g.p)[1]));
  assert.ok(restFootY(rig) - low > 8);
});

test('pocong melompat: terangkat saat airborne, menapak saat crouch', () => {
  const rig = rigs.find((r) => r.id === 'CHR-0031');
  const lift = (u) => { const s = samplePose('hop', u * 1.1, rig.style); const { world } = poseWorld(rig, s);
    return restFootY(rig) - Math.max(...rig.ground.map((g) => pointOf(world[g.bone], g.p)[1])); };
  assert.ok(lift(0.575) > 10); assert.ok(Math.abs(lift(0.1)) < 1e-6);
});

test('render frame menghasilkan SVG valid dan flip memantulkan karakter', () => {
  const rig = rigs[0], s = samplePose('walk', 0.2, rig.style);
  const a = renderFrameSvg({ width: 400, height: 300, actors: [{ rig, sample: s, x: 200 }] });
  const b = renderFrameSvg({ width: 400, height: 300, actors: [{ rig, sample: s, x: 200, flip: true }] });
  assert.deepEqual(checkSvg(a), []); assert.notEqual(a, b); assert.ok(b.includes('scale(-1'));
});

test('tiap karakter punya desain unik (bukan variasi warna)', () => {
  const rigs = DEFS.filter((d) => !d.members).map(buildRig); // aset kelompok memakai rig anggota pertama
  const sig = new Set(rigs.map((r) => JSON.stringify(r.draw.map((d) => d.paths.map((p) => p.d)))));
  assert.equal(sig.size, rigs.length);
  const svgs = new Set(rigs.map((r) => renderFrameSvg({ width: 300, height: 360, background: null, actors: [{ rig: r, sample: samplePose('idle', 0, r.style), x: 150 }] })));
  assert.equal(svgs.size, rigs.length);
});

test('aset di repo konsisten dengan definisi: rig JSON sama dengan hasil buildRig', () => {
  for (const def of DEFS) {
    const file = JSON.parse(fs.readFileSync(`assets/characters/${def.folder}/${def.id}-${def.slug}.rig.json`, 'utf8'));
    assert.deepEqual(file, JSON.parse(JSON.stringify(buildRig(def))), `${def.id} basi, jalankan npm run build`);
  }
});
