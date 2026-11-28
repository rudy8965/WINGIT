import test from 'node:test';
import assert from 'node:assert/strict';
import { MOTIONS, samplePose, STATES } from '../engine/character-animation/motion.mjs';
import { DEFS } from '../engine/character-animation/character-defs.mjs';

const phasesSeen = (key, style = {}) => {
  const seen = new Set(), m = MOTIONS[key];
  for (let i = 0; i < 400; i++) seen.add(samplePose(key, (i / 400) * (m.duration / (style.speed ?? 1)) * 0.9999, style).phase);
  return seen;
};
const cycleMax = (key, bone, style) => { let mx = 0; for (let t = 0; t < 1.5; t += 0.01) mx = Math.max(mx, Math.abs(samplePose(key, t, style).angles[bone])); return mx; };

test('setiap motion mempunyai metadata lengkap dan state yang dikenal', () => {
  for (const [k, m] of Object.entries(MOTIONS)) {
    assert.ok(m.label && m.duration > 0 && m.phases.length && STATES.includes(m.state), k);
    assert.ok(['basic', 'supernatural'].includes(m.category), k);
  }
});

test('semua fase yang dijanjikan metadata benar-benar muncul dalam satu siklus', () => {
  for (const [k, m] of Object.entries(MOTIONS)) assert.deepEqual([...phasesSeen(k)].sort(), [...m.phases].sort(), k);
});

test('walking cycle punya contact, down, passing, up; running cycle punya anticipation, stride, airborne, landing, recovery', () => {
  assert.deepEqual(MOTIONS.walk.phases, ['contact', 'down', 'passing', 'up']);
  assert.deepEqual(MOTIONS.run.phases, ['anticipation', 'stride', 'airborne', 'landing', 'recovery']);
});

test('gerakan berulang mulus: pose di t dan t+durasi sama', () => {
  for (const [k, m] of Object.entries(MOTIONS).filter(([, x]) => x.loop)) for (const d of DEFS) {
    const T = m.duration / d.style.speed, a = samplePose(k, 0.137, d.style), b = samplePose(k, 0.137 + T, d.style);
    for (const bone of Object.keys(a.angles)) assert.ok(Math.abs(a.angles[bone] - b.angles[bone]) < 1e-6, `${k} ${d.id} ${bone}`);
    assert.ok(Math.abs(a.air - b.air) < 1e-6);
  }
});

test('kaki bergantian: kaki far setengah siklus di belakang kaki near', () => {
  const T = MOTIONS.walk.duration;
  for (const t of [0, 0.11, 0.31, 0.77]) {
    const a = samplePose('walk', t).angles, b = samplePose('walk', t + T / 2).angles;
    assert.ok(Math.abs(a.thigh_far - b.thigh_near) < 1e-6 && Math.abs(a.shin_far - b.shin_near) < 1e-6);
  }
});

test('tangan berayun berlawanan dengan kaki', () => {
  for (const t of [0.05, 0.2, 0.4]) { const a = samplePose('walk', t).angles; assert.ok(a.thigh_near * a.armU_near <= 0); }
});

test('berjalan tidak melayang; berlari punya fase terbang', () => {
  for (let t = 0; t < 1; t += 0.02) assert.equal(samplePose('walk', t).air, 0);
  let mx = 0; for (let t = 0; t < 0.64; t += 0.01) mx = Math.max(mx, samplePose('run', t).air);
  assert.ok(mx > 8);
});

test('berlari lebih besar ayunannya dan lebih cepat daripada berjalan; sprint lebih cepat dari lari', () => {
  assert.ok(cycleMax('run', 'thigh_near') > cycleMax('walk', 'thigh_near'));
  assert.ok(MOTIONS.sprint.duration < MOTIONS.run.duration);
  assert.ok(samplePose('sprint', 0.1).travel > samplePose('run', 0.1).travel && samplePose('run', 0.1).travel > samplePose('walk', 0.1).travel);
});

test('gerakan disesuaikan dengan karakter: kakek, ibu, dan pemuda berjalan berbeda', () => {
  const st = (id) => DEFS.find((d) => d.id === id).style;
  const [ayah, kakek, ibu, pemuda] = ['CHR-0001', 'CHR-0003', 'CHR-0002', 'CHR-0005'].map(st);
  assert.ok(cycleMax('walk', 'thigh_near', kakek) < cycleMax('walk', 'thigh_near', ayah));
  assert.ok(cycleMax('walk', 'thigh_near', ibu) < cycleMax('walk', 'thigh_near', ayah));
  assert.ok(cycleMax('walk', 'thigh_near', pemuda) > cycleMax('walk', 'thigh_near', ayah));
  assert.ok(samplePose('walk', 0.3, kakek).angles.torso > samplePose('walk', 0.3, ayah).angles.torso + 8);
});

test('mengendap-endap merunduk: badan condong dan lutut menekuk', () => {
  const s = samplePose('sneak', 0.2).angles, w = samplePose('walk', 0.2).angles;
  assert.ok(s.torso > w.torso + 10 && s.shin_near > w.shin_near + 15);
});

test('menengok ke belakang: kepala berbalik lalu kembali, tidak berulang', () => {
  const sx = (t) => samplePose('look_back', t).scales.head[0];
  assert.ok(sx(0) > 0.99); assert.ok(sx(0.9) < -0.99); assert.ok(sx(1.8) > 0.99); assert.ok(sx(99) > 0.99);
  assert.equal(samplePose('look_back', 0.1).phase, 'turn'); assert.equal(samplePose('look_back', 0.9).phase, 'hold'); assert.equal(samplePose('look_back', 1.7).phase, 'return');
});

test('ketakutan gemetar: sudut bergetar terhadap waktu', () => {
  const v = [0.01, 0.02, 0.03, 0.04].map((t) => samplePose('fear', t).angles.head);
  assert.ok(new Set(v.map((x) => x.toFixed(3))).size > 2);
});

test('gerakan supernatural berbeda dari manusia: melayang tanpa tumpuan, melompat', () => {
  assert.equal(samplePose('float', 0.5).ground, 'free'); assert.ok(samplePose('float', 0.5).rootY < -8);
  assert.equal(samplePose('walk', 0.5).ground, 'fix');
  let mx = 0; for (let t = 0; t < 1.1; t += 0.01) mx = Math.max(mx, samplePose('hop', t).air); assert.ok(mx > 12);
});

test('motion tidak dikenal melempar error', () => assert.throws(() => samplePose('terbang', 0)));
