import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { FORMATS, safeRect, validateBoxes, fixBox, inside, overlaps, getFormat, orientation } from '../engine/safe-area/safe-area.mjs';
import { defaultStyle, makeCues, validateCues, toSrt, parseSrt, cueOverlay, wrapText, maxCharsPerLine } from '../engine/subtitles/subtitles.mjs';
import { parseWav, envelope, detectSpeech, alignSentences } from '../engine/audio-sync/wav.mjs';
import { generateMetadata } from '../engine/narrative/metadata.mjs';
import { analyzeStory, splitSentences, countWords } from '../engine/narrative/analyzer.mjs';
import { loadLibrary } from '../engine/narrative/library.mjs';
import { checkSvg } from '../scripts/validate.mjs';

const lib = loadLibrary('.');
const understanding = JSON.parse(fs.readFileSync('examples/rudi-desa.understanding.json', 'utf8'));

// ---- Safe area
test('safe area: Shorts menyisakan ruang di kanan dan bawah untuk antarmuka; long lebih longgar', () => {
  const s = safeRect(FORMATS.shorts), l = safeRect(FORMATS.long);
  assert.ok(FORMATS.shorts.h - (s.y + s.h) >= FORMATS.shorts.h * 0.2); assert.ok(FORMATS.shorts.w - (s.x + s.w) > s.x);
  assert.ok((FORMATS.long.h - (l.y + l.h)) / FORMATS.long.h < 0.12);
  for (const r of [s, l]) assert.ok(r.w > 0 && r.h > 0 && r.x > 0 && r.y > 0);
  assert.equal(orientation({ w: 1000, h: 1000 }), 'square'); assert.ok(safeRect({ w: 1000, h: 1000 }).w < 1000);
  assert.throws(() => getFormat('tiktok'));
});
test('safe area: validateBoxes mendeteksi keluar area, bertumpuk, dan menutupi wajah', () => {
  const safe = safeRect(FORMATS.long), ok = { id: 'a', kind: 'subtitle', rect: { x: safe.x + 10, y: safe.y + 10, w: 200, h: 60 } };
  assert.deepEqual(validateBoxes([ok], safe), []);
  assert.ok(validateBoxes([{ ...ok, rect: { x: 0, y: 0, w: 100, h: 50 } }], safe).some((i) => i.code === 'outside_safe'));
  assert.ok(validateBoxes([ok, { id: 'b', rect: { ...ok.rect, x: ok.rect.x + 50 } }], safe).some((i) => i.code === 'overlap_box'));
  assert.ok(validateBoxes([ok], safe, [{ id: 'wajah', rect: { x: ok.rect.x, y: ok.rect.y, w: 30, h: 30 } }]).some((i) => i.code === 'overlap_obstacle'));
});
test('safe area: fixBox memperbaiki posisi otomatis atau melapor gagal', () => {
  const safe = safeRect(FORMATS.long);
  const out = fixBox({ x: -50, y: 2000, w: 300, h: 80 }, safe); assert.ok(out.moved && out.ok && inside(out.rect, safe));
  const face = { id: 'wajah', rect: { x: 900, y: safe.y + safe.h - 120, w: 120, h: 120 } };
  const f = fixBox({ x: 860, y: safe.y + safe.h - 100, w: 200, h: 80 }, safe, [face]); assert.ok(f.ok && !overlaps(f.rect, face.rect) && inside(f.rect, safe));
  assert.equal(fixBox({ x: 0, y: 0, w: safe.w + 500, h: 50 }, safe).ok, false);
});

// ---- Subtitle
test('subtitle: maksimal 2 baris, tidak terpotong, waktu menyambung dan sesuai kalimat', () => {
  for (const f of ['long', 'shorts']) {
    const fmt = FORMATS[f], st = defaultStyle(fmt), sents = understanding.scenes.flatMap((s) => s.subtitles);
    const cues = makeCues(sents, st, fmt);
    assert.deepEqual(validateCues(cues, st, fmt), [], f);
    assert.equal(cues.map((c) => c.lines.join(' ')).join(' ').replace(/\s+/g, ' '), sents.map((s) => s.text).join(' ').replace(/\s+/g, ' '), 'teks cue harus persis narasi');
    assert.equal(cues[0].start, sents[0].start); assert.equal(cues.at(-1).end, sents.at(-1).end);
  }
});
test('subtitle: kalimat panjang dipecah jadi beberapa cue 2 baris; Shorts membungkus lebih sempit dari long', () => {
  const fmt = FORMATS.shorts, st = defaultStyle(fmt), long = 'Kata '.repeat(60).trim();
  const cues = makeCues([{ start: 0, end: 30, text: long }], st, fmt);
  assert.ok(cues.length > 1); assert.ok(cues.every((c) => c.lines.length <= 2)); assert.deepEqual(validateCues(cues, st, fmt), []);
  assert.ok(maxCharsPerLine(defaultStyle(FORMATS.long), safeRect(FORMATS.long)) > maxCharsPerLine(st, safeRect(fmt)) * 0.9);
  assert.deepEqual(wrapText('satu dua tiga empat', 8), ['satu dua', 'tiga', 'empat']);
});
test('subtitle: validateCues menolak cue rusak', () => {
  const fmt = FORMATS.long, st = defaultStyle(fmt);
  assert.ok(validateCues([{ index: 1, start: 0, end: 2, lines: ['a', 'b', 'c'] }], st, fmt).some((e) => e.includes('1–2 baris')));
  assert.ok(validateCues([{ index: 1, start: 0, end: 2, lines: ['x'] }, { index: 2, start: 1, end: 3, lines: ['y'] }], st, fmt).some((e) => e.includes('tumpang tindih')));
  assert.ok(validateCues([{ index: 1, start: 0, end: 0.2, lines: ['x'] }], st, fmt).some((e) => e.includes('singkat')));
});
test('SRT: round-trip menjaga teks dan waktu', () => {
  const cues = [{ index: 1, start: 0, end: 3.5, lines: ['Halo', 'dunia'] }, { index: 2, start: 3661.123, end: 3665, lines: ['Akhir'] }];
  const srt = toSrt(cues); assert.match(srt, /00:00:00,000 --> 00:00:03,500/); assert.match(srt, /01:01:01,123/);
  assert.deepEqual(parseSrt(srt), cues);
});
test('overlay subtitle: SVG valid, di dalam area aman, menghindari wajah, teks di-escape', () => {
  for (const f of ['long', 'shorts']) {
    const fmt = FORMATS[f], st = defaultStyle(fmt), safe = safeRect(fmt);
    const o = cueOverlay({ index: 1, start: 0, end: 3, lines: ['Rudi & "Ibu" <berlari>', 'di jalan desa yang sepi'] }, st, fmt);
    assert.ok(inside(o.rect, safe)); assert.ok(o.ok); assert.match(o.svg, /&amp;/); assert.match(o.svg, /&lt;berlari&gt;/);
    assert.deepEqual(checkSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${fmt.w} ${fmt.h}">${o.svg}</svg>`), []);
    const face = { id: 'wajah', rect: { x: o.rect.x, y: o.rect.y, w: o.rect.w, h: o.rect.h } };
    const moved = cueOverlay({ index: 1, start: 0, end: 3, lines: ['Halo'] }, st, fmt, [face]); assert.ok(moved.ok && !overlaps(moved.rect, face.rect) && inside(moved.rect, safe));
  }
});

// ---- Audio
function wav(parts, rate = 16000) {
  const chunks = parts.map(([sec, freq]) => { const n = Math.round(sec * rate), b = Buffer.alloc(n * 2); for (let i = 0; i < n; i++) b.writeInt16LE(freq ? Math.round(Math.sin((2 * Math.PI * freq * i) / rate) * 12000) : 0, i * 2); return b; });
  const data = Buffer.concat(chunks), h = Buffer.alloc(44);
  h.write('RIFF', 0); h.writeUInt32LE(36 + data.length, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22);
  h.writeUInt32LE(rate, 24); h.writeUInt32LE(rate * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(data.length, 40);
  return Buffer.concat([h, data]);
}
test('WAV: durasi, laju sampel, dan format tak didukung ditolak jelas', () => {
  const w = parseWav(wav([[1.5, 440]])); assert.equal(w.sampleRate, 16000); assert.ok(Math.abs(w.duration - 1.5) < 1e-6);
  assert.throws(() => parseWav(Buffer.from('bukan wav sama sekali, hanya teks biasa yang cukup panjang untuk lewat cek ukuran minimal')), /WAV/);
  const bad = wav([[0.1, 440]]); bad.writeUInt16LE(24, 34); assert.throws(() => parseWav(bad), /belum didukung/);
});
test('deteksi jeda: tiga ucapan dipisah dua jeda', () => {
  const w = parseWav(wav([[0.3, 0], [1.0, 440], [0.6, 0], [2.0, 440], [0.5, 0], [1.2, 440], [0.4, 0]]));
  const seg = detectSpeech(envelope(w));
  assert.equal(seg.length, 3);
  const near = (a, b) => Math.abs(a - b) < 0.06;
  assert.ok(near(seg[0].start, 0.3) && near(seg[0].end, 1.3) && near(seg[1].start, 1.9) && near(seg[1].end, 3.9) && near(seg[2].start, 4.4) && near(seg[2].end, 5.6));
  assert.deepEqual(detectSpeech(envelope(parseWav(wav([[2, 0]])))), [], 'hening tidak menghasilkan segmen');
});
test('penyelarasan kalimat: segmen = kalimat → timing menyambung dan memotong di tengah jeda', () => {
  const w = parseWav(wav([[0.3, 0], [1.0, 440], [0.6, 0], [2.0, 440], [0.5, 0], [1.2, 440], [0.4, 0]]));
  const a = alignSentences([3, 6, 4], detectSpeech(envelope(w)), w.duration);
  assert.equal(a.method, 'segmen'); assert.equal(a.timings[0].start, 0); assert.equal(a.timings.at(-1).end, Math.round(w.duration * 1000) / 1000);
  a.timings.forEach((t, i) => { assert.ok(t.end > t.start); if (i) assert.equal(t.start, a.timings[i - 1].end); });
  assert.ok(Math.abs(a.timings[0].end - 1.6) < 0.08, 'batas di tengah jeda 1.3–1.9');
  const p = alignSentences([3, 3, 3, 3], detectSpeech(envelope(w)), w.duration); assert.equal(p.method, 'proporsional'); assert.equal(p.warnings.length, 1);
  assert.throws(() => alignSentences([1], [], 1));
});
test('timing audio dipakai Narrative Engine: scene mengikuti ucapan sebenarnya', () => {
  const text = 'Rudi berjalan di desa. Rudi berlari.', n = splitSentences(text).map(countWords);
  const w = parseWav(wav([[0.2, 0], [2.0, 440], [0.8, 0], [1.0, 440], [0.2, 0]])), al = alignSentences(n, detectSpeech(envelope(w)), w.duration);
  const u = analyzeStory(text, lib, { sentence_timings: al.timings });
  assert.equal(u.source.timing, 'audio'); assert.equal(u.duration, Math.round(w.duration * 100) / 100);
});

// ---- Metadata
test('metadata: judul relevan, tidak menyesatkan, dan terpisah dari judul overlay', () => {
  const m = generateMetadata(understanding);
  assert.ok(m.title.length <= 70); assert.match(m.title, /Sosok Misterius/); assert.doesNotMatch(m.title, /Kuntilanak/, 'cast keyakinan rendah tidak boleh muncul di judul');
  assert.ok(m.notes.length === 1); assert.equal(m.thumbnail_text, 'LARI!'); assert.notEqual(m.overlay_title, m.title);
  assert.ok(m.description.includes(m.opening_line)); assert.ok(m.hashtags.includes('#RHStory') && !m.hashtags.includes('#Shorts'));
});
test('metadata: Shorts membatasi judul dan menambah #Shorts; tokoh yakin boleh disebut; tidak ada supernatural → tidak mengarang', () => {
  const s = generateMetadata(understanding, { format: 'shorts' }); assert.ok(s.title.length <= 60 && s.hashtags.includes('#Shorts'));
  const sure = generateMetadata(analyzeStory('Pocong melompat di kuburan.', lib)); assert.match(sure.title, /Pocong di Kuburan Desa/);
  const none = generateMetadata(analyzeStory('Rudi berjalan di desa.', lib)); assert.doesNotMatch(none.title + none.tags.join(), /pocong|kuntilanak|genderuwo|tuyul|hantu/i);
});

test('subtitle: pemecahan seimbang — tidak ada cue sisa satu kata yang terlalu singkat', () => {
  const fmt = FORMATS.shorts, st = defaultStyle(fmt);
  const cues = makeCues([{ start: 0, end: 2.4, text: 'Di sana, kabut tebal menyelimuti nisan-nisan tua.' }], st, fmt);
  assert.ok(cues.length >= 2); assert.ok(cues.every((c) => c.end - c.start >= 0.5), JSON.stringify(cues));
  const words = cues.map((c) => c.lines.join(' ').split(' ').length); assert.ok(Math.max(...words) - Math.min(...words) <= 3, 'isi cue seimbang');
});
