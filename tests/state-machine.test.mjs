import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { validateStateMachine, plan, StateMachine } from '../engine/character-animation/state-machine.mjs';

const sm = () => JSON.parse(fs.readFileSync('animation/state-machines/states.json', 'utf8'));

test('state machine di repo valid', () => assert.deepEqual(validateStateMachine(sm()), []));

test('semua 17 status wajib ada', () => assert.equal(sm().states.length, 17));

test('status buntu, status hilang, dan transisi ke status tak dikenal terdeteksi', () => {
  const a = sm(); a.transitions = a.transitions.filter((t) => t.from !== 'CRAWL');
  assert.ok(validateStateMachine(a).some((e) => e.includes('buntu')));
  const b = sm(); b.states = b.states.filter((s) => s.id !== 'FEAR');
  assert.ok(validateStateMachine(b).some((e) => e.includes('"FEAR"')));
  const c = sm(); c.transitions.push({ from: 'IDLE', to: 'TERBANG', blend: 0.1 });
  assert.ok(validateStateMachine(c).some((e) => e.includes('tidak valid')));
});

test('status yang diklaim terimplementasi harus punya motion yang cocok', () => {
  const a = sm(); a.states.find((s) => s.id === 'RUN').motion = 'walk';
  assert.ok(validateStateMachine(a).some((e) => e.includes('milik status WALK')));
  const b = sm(); b.states.find((s) => s.id === 'ATTACK').motion = 'idle';
  assert.ok(validateStateMachine(b).some((e) => e.includes('belum diimplementasi')));
});

test('transisi masuk akal: IDLE ke RUN lewat WALK; SIT harus lewat STAND; tidak ada jalan pintas', () => {
  const m = sm();
  assert.deepEqual(plan(m, 'IDLE', 'RUN'), ['WALK', 'RUN']);
  assert.deepEqual(plan(m, 'SIT', 'IDLE'), ['STAND', 'IDLE']);
  assert.deepEqual(plan(m, 'IDLE', 'IDLE'), []);
  assert.ok(!m.transitions.some((t) => t.from === 'IDLE' && t.to === 'SPRINT'));
});

test('StateMachine menjalankan jalur langkah demi langkah', () => {
  const s = new StateMachine(sm());
  assert.deepEqual(s.request('SPRINT'), { ok: true, path: ['WALK', 'RUN', 'SPRINT'] });
  assert.equal(s.step(), 'WALK'); assert.equal(s.step(), 'RUN'); assert.equal(s.step(), 'SPRINT'); assert.equal(s.step(), 'SPRINT');
});
