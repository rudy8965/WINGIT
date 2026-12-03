import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { buildPreviewHtml } from '../scripts/build-preview.mjs';
import { checkSvg } from '../scripts/validate.mjs';
import { MOTIONS } from '../engine/character-animation/motion.mjs';
import fs from 'node:fs';

function makeEl(select) {
  let html = '';
  return { listeners: {}, textContent: '', value: '', addEventListener(n, f) { this.listeners[n] = f; },
    get innerHTML() { return html; }, set innerHTML(v) { html = v; if (select) { const m = /value="([^"]*)"/.exec(v); this.value = m ? m[1] : ''; } } };
}

function boot() {
  const html = buildPreviewHtml();
  const script = /<script>([\s\S]*)<\/script>/.exec(html)[1];
  const els = { char: makeEl(true), motion: makeEl(true), stage: makeEl(), info: makeEl(), play: makeEl(), prev: makeEl(), next: makeEl(), speed: makeEl(), flip: makeEl() };
  const raf = [];
  vm.runInNewContext(script, { document: { getElementById: (id) => els[id] }, requestAnimationFrame: (f) => raf.push(f) });
  return { els, raf, html };
}

test('app/index.html di repo sama dengan hasil build (tidak basi)', () => {
  assert.equal(fs.readFileSync('app/index.html', 'utf8'), buildPreviewHtml());
});

test('preview: semua tombol berfungsi dan semua kombinasi karakter x gerakan dirender tanpa error', () => {
  const { els, raf } = boot();
  const valid = () => { assert.deepEqual(checkSvg(els.stage.innerHTML), []); assert.match(els.info.textContent, /fase: /); };
  valid();
  raf.shift()(0); raf.shift()(500); valid();
  els.play.listeners.click(); assert.equal(els.play.textContent, 'Putar');
  els.next.listeners.click(); els.prev.listeners.click(); els.flip.listeners.click();
  els.speed.listeners.input({ target: { value: '1.5' } });
  const nChars = (els.char.innerHTML.match(/<option/g) || []).length;
  assert.equal(nChars, 23);
  for (let c = 0; c < nChars; c++) for (const k of Object.keys(MOTIONS)) {
    els.char.value = String(c); els.motion.value = k; els.motion.listeners.change(); valid();
    els.next.listeners.click(); valid();
  }
});
