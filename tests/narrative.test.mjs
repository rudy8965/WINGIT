import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { analyzeStory } from '../engine/narrative/analyzer.mjs';
import { loadLibrary } from '../engine/narrative/library.mjs';
import { validateUnderstanding } from '../engine/narrative/validate-understanding.mjs';
import { MOTIONS } from '../engine/character-animation/motion.mjs';

const lib = loadLibrary('.');
const A = (t, o) => analyzeStory(t, lib, o);
const acts = (u) => u.scenes.flatMap((s) => s.actions);
const motions = (u) => acts(u).map((a) => a.motion);
const example = fs.readFileSync('examples/rudi-desa.txt', 'utf8');

test('contoh dari spesifikasi: 4 scene sesuai peristiwa cerita', () => {
  const u = A(example), [s1, s2, s3, s4] = u.scenes;
  assert.equal(u.scenes.length, 4);
  assert.deepEqual(s1.actions.map((a) => [a.motion, a.implied]), [['walk', false], ['idle', true], ['look_back', true]]);
  assert.equal(s1.location.id, 'LOC-0013'); assert.equal(s1.time_of_day, 'malam');
  assert.deepEqual(s2.camera.shots.map((x) => x.preset), ['reveal']); assert.equal(s2.characters[0].asset_name, 'Siluet Perempuan Misterius'); const sil = u.characters.find((c) => c.asset_name === 'Siluet Perempuan Misterius'); assert.equal(sil.confidence, 'low'); assert.equal(sil.generic, true);
  assert.ok(s2.props.some((p) => p.name === 'pohon' && p.staging === 'behind'));
  assert.deepEqual(s3.actions.map((a) => a.motion), ['run', 'sprint']); assert.equal(s3.actions[0].emotion, 'fear'); assert.equal(s3.actions[0].abrupt, true);
  assert.deepEqual(s3.actions[0].transition.path, ['RUN']);
  assert.equal(s3.location.id, 'LOC-0013', 'tujuan belum tercapai, lokasi belum berganti');
  assert.equal(s4.location.id, 'LOC-0004'); assert.equal(s4.environment.fog_density, 0.8); assert.deepEqual(s4.actions.map((a) => a.motion), ['fear']);
  assert.equal(s4.transition_in, 'fade_through_black');
});

test('hasil memenuhi validator: id aset, motion, waktu menyambung, bukti narasi, preset kamera', () => {
  assert.deepEqual(validateUnderstanding(A(example), lib), []);
});

test('validator menolak hasil rusak', () => {
  const base = () => structuredClone(A(example));
  const a = base(); a.scenes[0].actions[0].motion = 'terbang'; assert.ok(validateUnderstanding(a, lib).some((e) => e.includes('motion')));
  const b = base(); b.scenes[1].start += 2; assert.ok(validateUnderstanding(b, lib).some((e) => e.includes('menyambung')));
  const c = base(); c.scenes[0].actions[0].evidence = 'terbang ke bulan'; assert.ok(validateUnderstanding(c, lib).some((e) => e.includes('bukti')));
  const d = base(); d.scenes[0].camera.shots[0].preset = 'helikopter'; assert.ok(validateUnderstanding(d, lib).some((e) => e.includes('preset')));
  const e = base(); e.scenes[0].location.id = 'LOC-9999'; assert.ok(validateUnderstanding(e, lib).some((x) => x.includes('LOC-9999')));
  const f = base(); f.scenes[0].actions[0].character = 'name:Hantu'; assert.ok(validateUnderstanding(f, lib).some((x) => x.includes('tidak ada di scene')));
});

test('negasi dan keinginan tidak menjadi aksi', () => {
  for (const t of ['Rudi tidak berlari.', 'Rudi ingin berlari tetapi tubuhnya kaku.', 'Rudi belum berjalan.']) assert.deepEqual(motions(A(t)), [], t);
  assert.ok(A('Rudi tidak berlari.').warnings.some((w) => w.code === 'action_cancelled'));
  assert.deepEqual(motions(A('Rudi berhenti berlari.')), ['idle']);
});

test('konteks, bukan sekadar kata: "jalan desa" adalah lokasi, bukan aksi berjalan', () => {
  const u = A('Rudi melihat jalan desa yang sepi.');
  assert.deepEqual(motions(u), []); assert.equal(u.scenes[0].location.id, 'LOC-0013');
});

test('kata keterangan memilih varian gerakan', () => {
  assert.deepEqual(motions(A('Rudi berjalan perlahan di desa.')), ['walk_slow']);
  assert.deepEqual(motions(A('Rudi berlari sekuat tenaga.')), ['sprint']);
  assert.deepEqual(motions(A('Rudi mengendap-endap di hutan bambu.')), ['sneak']);
  assert.deepEqual(motions(A('Rudi menoleh ke belakang.')), ['look_back']);
});

test('satu aksi tidak digandakan: kata kerja lemah dibuang bila ada kata kerja utama', () => {
  assert.equal(acts(A('Rudi berjalan melewati jalan desa.')).length, 1);
  assert.deepEqual(motions(A('Rudi melewati jalan desa.')), ['walk']);
});

test('gerakan yang belum tersedia ditandai jujur, bukan dipalsukan', () => {
  const u = A('Pocong menyerang Rudi.'), a = acts(u)[0];
  assert.equal(a.supported, false); assert.equal(a.motion, 'idle'); assert.equal(a.label, 'attack');
  assert.ok(u.warnings.some((w) => w.code === 'unsupported_action'));
  const v = A('Rudi duduk di kursi.');
  assert.equal(acts(v)[0].supported, true); assert.equal(acts(v)[0].motion, 'sit');
});

test('karakter supernatural bergerak sesuai sifatnya', () => {
  assert.deepEqual(motions(A('Pocong melompat.')), ['hop']);
  assert.deepEqual(motions(A('Pocong berlari.')), ['hop']);
  assert.deepEqual(motions(A('Kuntilanak berjalan di sawah.')), ['float']);
  const j = acts(A('Rudi melompat.'))[0]; assert.equal(j.supported, false);
});

test('koreferensi: "Dia" dan "Ia" merujuk tokoh terakhir; subjek jamak', () => {
  const u = A('Rudi berjalan. Dia berhenti.'); assert.deepEqual(acts(u).map((a) => a.character), ['name:Rudi', 'name:Rudi']);
  const m = A('Rudi dan Ibu berlari.'); assert.deepEqual(acts(m).map((a) => a.character).sort(), ['CHR-0002', 'name:Rudi']);
});

test('lokasi bertahan sampai berubah; perubahan lokasi memecah scene', () => {
  const u = A('Rudi berjalan di desa. Rudi berhenti. Rudi masuk ke dapur. Rudi terdiam.');
  assert.equal(u.scenes.length, 2); assert.equal(u.scenes[0].location.id, 'LOC-0001'); assert.equal(u.scenes[1].location.id, 'LOC-0012');
  assert.equal(u.scenes[0].location.source, 'mentioned'); assert.deepEqual(u.scenes[0].boundary_reasons, ['awal cerita']);
});

test('tujuan ("menuju X") baru menjadi lokasi pada kalimat berikutnya', () => {
  const u = A('Rudi berjalan di desa. Rudi berlari menuju sekolah. Ia berhenti.');
  assert.equal(u.scenes.length, 3); assert.equal(u.scenes[1].location.id, 'LOC-0001'); assert.equal(u.scenes[2].location.id, 'LOC-0006');
});

test('waktu: perubahan waktu memecah scene; "penjaga malam" bukan penanda waktu', () => {
  const u = A('Pagi itu Rudi berjalan di desa. Malam harinya Rudi berhenti.');
  assert.deepEqual(u.scenes.map((s) => s.time_of_day), ['pagi', 'malam']);
  const p = A('Penjaga malam berjalan di desa.');
  assert.equal(p.scenes[0].time_source, 'assumed'); assert.ok(p.warnings.some((w) => w.code === 'time_assumed'));
  assert.equal(p.scenes[0].characters[0].asset_name, 'Penjaga Malam');
});

test('casting tokoh bernama: otomatis dengan peringatan, atau ditentukan pengguna', () => {
  const auto = A('Rudi berjalan.'); assert.equal(auto.characters[0].asset_id, 'CHR-0005'); assert.ok(auto.warnings.some((w) => w.code === 'auto_cast'));
  assert.equal(auto.warnings.filter((w) => w.code === 'auto_cast').length, 1);
  const set = A('Rudi berjalan.', { cast: { Rudi: 'CHR-0001' } }); assert.equal(set.characters[0].asset_id, 'CHR-0001'); assert.ok(!set.warnings.some((w) => w.code === 'auto_cast'));
  const kw = A('Rudi berjalan.', { cast: { Rudi: 'kakek' } }); assert.equal(kw.characters[0].asset_id, 'CHR-0003');
  assert.ok(A('Rudi berjalan.', { cast: { Rudi: 'CHR-9999' } }).warnings.some((w) => w.code === 'cast_unknown'));
  const f = A('Sari berjalan.'); assert.equal(f.characters[0].asset_name, 'Ibu'); assert.match(f.characters[0].note, /pemudi/);
  const d = A('Dukun Karta berjalan.'); assert.equal(d.characters[0].name, 'Dukun Karta'); assert.equal(d.characters[0].asset_name, 'Dukun');
});

test('tidak menambah tokoh: tokoh bernama harus muncul di naskah', () => {
  const u = A(example);
  for (const c of u.characters.filter((x) => x.kind === 'named')) assert.ok(example.includes(c.name));
  assert.deepEqual(u.scenes[3].characters.map((c) => c.name), ['Rudi']);
  assert.deepEqual(u.scenes[1].offscreen_context, ['name:Rudi']);
});

test('durasi: estimasi dari jumlah kata, scene menyambung, timing audio menggantikan estimasi', () => {
  const u = A('Satu. Dua dua dua dua dua dua dua dua dua dua.');
  assert.equal(u.source.timing, 'estimasi'); assert.equal(u.scenes[0].subtitles[0].end - u.scenes[0].subtitles[0].start, 1.2);
  assert.ok(u.scenes[0].subtitles[1].end - u.scenes[0].subtitles[1].start > 4);
  const t = A('Rudi berjalan. Rudi berlari.', { sentence_timings: [{ start: 0, end: 3.5 }, { start: 3.5, end: 5 }] });
  assert.equal(t.source.timing, 'audio'); assert.deepEqual(t.scenes.map((s) => [s.start, s.end]), [[0, 3.5], [3.5, 5]]); assert.equal(t.duration, 5);
  const bad = A('Rudi berjalan.', { sentence_timings: [] }); assert.equal(bad.source.timing, 'estimasi'); assert.ok(bad.warnings.some((w) => w.code === 'timing_mismatch'));
});

test('kamera mengikuti kebutuhan cerita dan hanya memakai preset yang ada', () => {
  const ids = new Set(lib.camera_presets.map((p) => p.id));
  for (const t of [example, 'Desa itu sunyi.', 'Rudi mengendap-endap di hutan bambu.', 'Pocong muncul di kuburan.']) for (const s of A(t).scenes) for (const sh of s.camera.shots) assert.ok(ids.has(sh.preset), sh.preset);
  assert.equal(A('Desa itu sunyi.').scenes[0].camera.shots[0].preset, 'wide');
  assert.equal(A('Rudi berjalan di desa.').scenes[0].camera.shots[0].follow, 'name:Rudi');
  assert.equal(A('Rudi berlari di desa.').scenes[0].camera.shots[0].preset, 'tracking');
});

test('ketegangan memuncak pada adegan lari/kemunculan; arc menunjuk klimaks', () => {
  const u = A(example), t = u.scenes.map((s) => s.tension);
  assert.ok(t[2] > t[0]); assert.equal(u.arc.climax_scene, 'SC-003'); assert.equal(u.arc.peak_tension, Math.max(...t));
});

test('efek yang ada di library dipetakan; yang belum ada dilaporkan, bukan dipalsukan', () => {
  const u = A('Hujan turun di desa. Rudi berjalan.');
  assert.ok(u.scenes[0].effects.some((e) => e.id === 'FX-0001' && e.available));
  assert.equal(u.scenes[0].effects_missing.length, 0);
});

test('deterministik, dapat diserialisasi, dan naskah kosong ditolak', () => {
  assert.equal(JSON.stringify(A(example)), JSON.stringify(A(example)));
  assert.throws(() => A('   '));
});

test('semua motion pada hasil ada di motion library', () => {
  for (const m of motions(A(example))) assert.ok(MOTIONS[m]);
});

test('contoh di repo tidak basi: sama dengan hasil analisis saat ini', () => {
  assert.deepEqual(JSON.parse(fs.readFileSync('examples/rudi-desa.understanding.json', 'utf8')), JSON.parse(JSON.stringify(A(example))));
});

test('kata kunci library: tiap aset punya kata kunci dan tidak ada yang bentrok', () => {
  for (const [name, items] of [['karakter', lib.characters], ['lokasi', lib.environments]]) {
    const seen = new Map();
    for (const it of items) {
      assert.ok((it.keywords ?? []).length + (it.keywords_low ?? []).length >= 1, `${it.id} tanpa keywords`);
      for (const k of [...(it.keywords ?? []), ...(it.keywords_low ?? [])]) { assert.ok(!seen.has(k), `${name}: "${k}" dipakai ${seen.get(k)} dan ${it.id}`); seen.set(k, it.id); }
    }
  }
});

test('sapaan + nama menjadi satu tokoh; nama pendek merujuk tokoh yang sama', () => {
  const u = A('Pak Budi dan Bu Sari tinggal di kampung. Pak Budi berjalan. Budi berhenti.');
  assert.deepEqual(u.characters.map((c) => [c.name, c.asset_name]), [['Pak Budi', 'Ayah'], ['Bu Sari', 'Ibu']]);
  assert.deepEqual(acts(u).map((a) => a.character), ['name:Pak Budi', 'name:Pak Budi']);
});

test('asal suara/gerak ("dari kuburan") dan penghalang ("di balik pohon beringin") bukan lokasi tokoh', () => {
  const a = A('Rudi berjalan di desa. Ia mendengar tawa dari kuburan.');
  assert.equal(a.scenes.length, 1); assert.equal(a.scenes[0].location.id, 'LOC-0001'); assert.ok(a.scenes[0].sound_effects.some((x) => x.cue === 'laugh'));
  assert.equal(A('Genderuwo muncul dari balik pohon beringin.').scenes[0].location.id, null);
});

test('"mereka" merujuk dua tokoh terakhir', () => {
  const u = A('Anak laki-laki berjalan. Kakek berhenti. Mereka berlari.');
  assert.deepEqual(acts(u).filter((a) => a.motion === 'run').map((a) => a.character).sort(), ['CHR-0003', 'CHR-0006']);
  assert.ok(A('Rudi berjalan. Mereka berlari.').warnings.some((w) => w.code === 'ambiguous_group'));
});

test('kata kerja tidak dikenal dilaporkan, bukan diam-diam diabaikan', () => {
  const u = A('Rudi bermain di sawah.');
  assert.deepEqual(motions(u), []); assert.ok(u.warnings.some((w) => w.code === 'unknown_verb' && w.message.includes('bermain')));
});

test('aksi identik berurutan digabung; aksi berbeda yang belum didukung tidak ikut tergabung', () => {
  const u = A('Rudi berjalan. Rudi berjalan. Rudi berjalan.');
  assert.equal(acts(u).length, 1); assert.equal(acts(u)[0].merged, 3); assert.equal(acts(u)[0].end, u.duration);
  const d = A('Dukun membuka pintu lalu duduk.');
  assert.deepEqual(acts(d).map((a) => a.motion), ['door_open', 'sit']);
});

test('sumber suara adalah tokoh: tokoh lain tidak bereaksi tanpa diminta naskah', () => {
  const u = A('Rudi berjalan. Kakek berteriak dari belakang.');
  assert.ok(!acts(u).some((a) => a.implied)); assert.ok(u.scenes.flatMap((s) => s.sound_effects).some((x) => x.cue === 'scream' && x.direction === 'belakang'));
});
