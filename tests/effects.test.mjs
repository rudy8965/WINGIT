import test from 'node:test';
import assert from 'node:assert/strict';
import { EFFECTS, renderEffect, validateEffect } from '../engine/effects/effects.mjs';

test('12 efek valid, deterministik, dan beranimasi', () => {
  const ids = Object.keys(EFFECTS);
  assert.equal(ids.length, 12);
  for (const id of ids) {
    assert.deepEqual(validateEffect(id), [], id);
    assert.equal(renderEffect(id, 1.3), renderEffect(id, 1.3));
    assert.ok(!/ opacity=/.test(renderEffect(id, 0.7)), `${id} memakai opacity`);
  }
  assert.notEqual(renderEffect('FX-0001', 0), renderEffect('FX-0001', 0.5));
});
