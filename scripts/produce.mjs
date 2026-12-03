// Alur produksi otomatis: naskah (+audio) → analisis → storyboard → subtitle → render → QC → thumbnail → metadata.
// Pakai: node scripts/produce.mjs naskah.txt --format long|shorts [--fps 24] [--audio narasi.wav] [--out folder] [--cast Nama=CHR-0001] [--title "Judul"]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { analyzeStory, splitSentences, splitBeats, countWords } from '../engine/narrative/analyzer.mjs';
import { loadLibrary } from '../engine/narrative/library.mjs';
import { generateMetadata } from '../engine/narrative/metadata.mjs';
import { createStoryboard, extrasFrom, makeLib, validateStoryboard, quantizeToFps } from '../engine/storyboard/storyboard.mjs';
import { loadAssets } from '../engine/storyboard/assets.mjs';
import { getFormat, safeRect } from '../engine/safe-area/safe-area.mjs';
import { defaultStyle, timelineCues, snapCues, toSrt } from '../engine/subtitles/subtitles.mjs';
import { parseWav, envelope, detectSpeech, alignSentences } from '../engine/audio-sync/wav.mjs';
import { renderVideo } from '../engine/renderer/render.mjs';
import { detectTools, requireTools, muxAudio, probe, decodeCheck } from '../engine/renderer/video.mjs';
import { makeThumbnail, THUMB_FORMATS } from '../engine/thumbnail-generator/thumbnail.mjs';
import { runQC, formatReport } from '../engine/quality-control/qc.mjs';
import { MOTIONS } from '../engine/character-animation/motion.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Menjalankan seluruh alur untuk satu format. Mengembalikan ringkasan jujur; tidak melempar bila QC gagal. */
export async function produce({ text, format = 'long', fps = 24, audio = null, outDir, cast = {}, title = null, beats = true, width = null, log = console.log, tools = null }) {
  const t0 = Date.now(), fmt = getFormat(format);
  tools ??= await detectTools(); requireTools(tools);
  fs.mkdirSync(outDir, { recursive: true });
  const library = loadLibrary(ROOT), lib = makeLib(library, MOTIONS), assets = loadAssets(ROOT);
  const result = { format, outDir, steps: [], files: {} }, step = (name, info = '') => { result.steps.push(name); log(`[${result.steps.length}] ${name}${info ? ' — ' + info : ''}`); };

  // 1–2. Audio (opsional) → timing kalimat; analisis naskah
  let opts = { cast, beats }, audioInfo = { path: null };
  if (audio) {
    const wav = parseWav(fs.readFileSync(audio)), seg = detectSpeech(envelope(wav)), al = alignSentences((beats ? splitBeats : splitSentences)(text).map(countWords), seg, wav.duration);
    opts.sentence_timings = al.timings; audioInfo = { path: audio, duration: wav.duration, method: al.method, warnings: al.warnings };
    step('Analisis audio narasi', `${wav.duration.toFixed(2)} dtk, ${seg.length} segmen suara, penyelarasan ${al.method}`);
    for (const w of al.warnings) log(`    peringatan: ${w}`);
  }
  const u = analyzeStory(text, library, opts); step('Narrative Understanding + scene breakdown', `${u.scenes.length} scene, ${u.duration} dtk, timing ${u.source.timing}`);
  const sb = quantizeToFps(createStoryboard(u, extrasFrom(library, assets)), fps), sbErr = validateStoryboard(sb, lib);
  if (sbErr.length) throw new Error(`Storyboard tidak valid: ${sbErr.join('; ')}`);
  step('Storyboard', `${sb.scenes.length} scene`);
  const meta = generateMetadata(u, { format }), style = defaultStyle(fmt), cues = snapCues(timelineCues(sb, u, style, fmt), fps);
  step('Subtitle + safe area', `${cues.length} cue, area aman ${JSON.stringify(safeRect(fmt))}`);

  // 3. Render video (per scene, dengan cache klip)
  const presets = Object.fromEntries(library.camera_presets.map((p) => [p.id, p.params]));
  const ctx = { sb, u, assets, presets, fmt, style, cues, title: title ?? meta.overlay_title };
  const raw = path.join(outDir, 'video-tanpa-audio.mp4'), final = path.join(outDir, 'video.mp4');
  const rr = await renderVideo(ctx, { tools, fps, cacheDir: path.join(outDir, 'cache'), out: raw, width, log });
  const dur = sb.scenes.at(-1).end;
  await muxAudio(tools, { video: raw, audio, duration: dur, out: final }); fs.rmSync(raw, { force: true });
  const pr = probe(tools, final), dec = decodeCheck(tools, final);
  step('Render video', `${rr.scenes.filter((s) => s.cached).length}/${rr.scenes.length} scene dari cache, ${pr.video.width}×${pr.video.height} ${pr.video.fps}fps ${pr.duration.toFixed(2)} dtk, dekode ${dec.ok ? 'ok' : 'GAGAL'}`);

  // 4. Thumbnail — hanya setelah video ada dan dapat didekode
  let thumb = null;
  if (dec.ok) {
    const tf = THUMB_FORMATS[format], tctx = { ...ctx, fmt: tf, style: defaultStyle(tf) };
    thumb = await makeThumbnail({ ctx: tctx, understanding: u, text: meta.thumbnail_text, outBase: path.join(outDir, 'thumbnail'), tools });
    step('Thumbnail', `${thumb.scene} @${thumb.tau}s "${thumb.text}" ${thumb.ok ? 'ok' : 'GAGAL'}`);
  } else step('Thumbnail dilewati', 'video tidak dapat didekode');

  // 5. QC
  const qc = runQC({ library, understanding: u, storyboard: sb, cues, style, fmt, ctx, tools, video: { path: final, probe: pr, decode: dec, expectedDuration: dur }, thumbnail: thumb, audio: audioInfo, fps, previewWidth: width });
  step('Quality Control', `${qc.passed ? 'LULUS' : 'GAGAL'} (${qc.summary.errors} kegagalan, ${qc.summary.warnings} peringatan)`);

  const w = (n, d) => { fs.writeFileSync(path.join(outDir, n), typeof d === 'string' ? d : JSON.stringify(d, null, 2) + '\n'); return path.join(outDir, n); };
  result.files = { video: final, srt: w('video.srt', toSrt(cues)), understanding: w('understanding.json', u), storyboard: w('storyboard.json', sb), metadata: w('metadata.json', meta), qc: w('qc-report.json', qc), thumbnail: thumb?.files ?? null };
  Object.assign(result, { final: !width, passed: qc.passed, qc, probe: pr, scenes: rr.scenes, thumbnail: thumb, seconds: Math.round((Date.now() - t0) / 100) / 10 });
  return result;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const a = process.argv.slice(2), get = (k, d = null) => (a.includes(k) ? a[a.indexOf(k) + 1] : d);
  const file = a.find((x, i) => !x.startsWith('--') && !(a[i - 1] ?? '').startsWith('--'));
  if (!file) { console.error('Pakai: node scripts/produce.mjs naskah.txt --format long|shorts|both [--fps 24] [--audio narasi.wav] [--out folder] [--cast Nama=CHR-0001] [--title "Judul"]'); process.exit(2); }
  const cast = {}; a.forEach((x, i) => { if (x === '--cast') { const [n, v] = a[i + 1].split('='); cast[n] = v; } });
  const formats = get('--format', 'long') === 'both' ? ['long', 'shorts'] : [get('--format', 'long')], base = get('--out', 'out/produksi');
  let failed = false;
  for (const f of formats) {
    const r = await produce({ text: fs.readFileSync(file, 'utf8'), format: f, fps: Number(get('--fps', 24)), audio: get('--audio'), beats: !a.includes('--no-beats'), outDir: formats.length > 1 ? path.join(base, f) : base, cast, title: get('--title'), width: get('--width') ? Number(get('--width')) : null });
    console.log('\n' + formatReport(r.qc) + `\n\nSelesai ${f} dalam ${r.seconds} dtk. Video: ${r.files.video}`);
    if (!r.passed) { failed = true; console.error(`QC ${f} GAGAL — video tidak dinyatakan siap.`); }
    else if (!r.final) console.log(`Catatan: ${f} adalah PRATINJAU resolusi rendah, bukan hasil akhir.`);
  }
  process.exit(failed ? 1 : 0);
}
