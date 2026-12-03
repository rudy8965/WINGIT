import test from 'node:test';
import assert from 'node:assert/strict';
import { kelirTint, kelirSubtitle, kelirBackdrop, kelirEndCard, toneOf } from '../engine/renderer/kelir.mjs';
import { splitLines } from '../engine/narrative/analyzer.mjs';

test('kelirTint mengganti warna tapi mempertahankan aksen amber', () => {
  const out = kelirTint('<rect fill="#336699"/><rect fill="#e8b25c"/>', '#111111');
  assert.match(out, /#111111/); assert.match(out, /#e8b25c/); assert.doesNotMatch(out, /#336699/);
});
test('subtitle kelir: dialog amber + label pembicara, memudar di tepi cue', () => {
  const fmt = { w: 1080, h: 1920 }, cue = { start: 0, end: 3, lines: ['Satu garis.'], speaker: 'Mama Selfi', dialog: true };
  assert.match(kelirSubtitle(cue, 1.5, fmt).svg, /MAMA SELFI/);
  assert.equal(kelirSubtitle(cue, 0, fmt).svg, '');
});
test('nada waktu, backdrop dan kartu penutup berupa SVG tanpa atribut opacity', () => {
  assert.equal(toneOf('pagi'), 'day'); assert.equal(toneOf('malam'), 'night');
  assert.doesNotMatch(kelirBackdrop('dusk', true) + kelirEndCard({ W: 1080, H: 1920, handle: '@x' }), / opacity=/);
});
test('splitLines: satu baris naskah = satu kalimat', () => {
  assert.deepEqual(splitLines('A. B.\n\nC'), ['A. B.', 'C']);
});
