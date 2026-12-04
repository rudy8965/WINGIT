// Alur produksi otomatis: naskah (+audio) → analisis → storyboard → subtitle → render → QC → thumbnail → metadata.
// Pakai: node scripts/produce.mjs naskah.txt --format long|shorts [--fps 24] [--audio narasi.wav] [--out folder] [--cast Nama=CHR-0001] [--title "Judul"]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { analyzeStory, splitSentences, splitBeats, splitLines, countWords } from '../engine/narrative/analyzer.mjs';
import { loadLibrary } from '../engine/narrative/library.mjs';
import { generateMetadata } from '../engine/narrative/metadata.mjs';
import { createStoryboard, extrasFrom, makeLib, validateStoryboard, quantizeToFps } from '../engine/storyboard/storyboard.mjs';
import { loadAssets } from '../engine/storyboard/assets.mjs';
import { getFormat, safeRect } from '../engine/safe-area/safe-area.mjs';
import { kelirCueStyle, kelirEndCard } from '../engine/renderer/kelir.mjs';
import { defaultStyle, timelineCues, snapCues, toSrt } from '../engine/subtitles/subtitles.mjs';
import { parseWav, envelope, detectSpeech, alignSentences } from '../engine/audio-sync/wav.mjs';
import { renderVideo, clipKey } from '../engine/renderer/render.mjs';
import { detectTools, requireTools, rasterize, muxAudio, probe, decodeCheck } from '../engine/renderer/video.mjs';
import { makeThumbnail, THUMB_FORMATS } from '../engine/thumbnail-generator/thumbnail.mjs';
import { spawnSync } from 'node:child_process';
import { runQC, formatReport } from '../engine/quality-control/qc.mjs';
import { MOTIONS } from '../engine/character-animation/motion.mjs';

const run = (cmd, args) => { const r = spawnSync(cmd, args, { encoding: 'utf8', maxBuffer: 1 << 28 }); if (r.status !== 0) throw new Error(`${path.basename(cmd)} gagal: ${(r.stderr || '').slice(-400)}`); return r; };
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Menjalankan seluruh alur untuk satu format. Mengembalikan ringkasan jujur; tidak melempar bila QC gagal. */
export async function produce({ text, format = 'long', fps = 24, audio = null, outDir, cast = {}, title = null, beats = true, lines = false, look = null, series = null, handle = null, endCard = null, timings = null, remotion = false, width = null, log = console.log, tools = null }) {
  const t0 = Date.now(), fmt = getFormat(format);
  tools ??= await detectTools(); requireTools(tools);
  fs.mkdirSync(outDir, { recursive: true });
  const library = loadLibrary(ROOT), lib = makeLib(library, MOTIONS), assets = loadAssets(ROOT);
  const result = { format, outDir, steps: [], files: {} }, step = (name, info = '') => { result.steps.push(name); log(`[${result.steps.length}] ${name}${info ? ' — ' + info : ''}`); };

  // Penanda pembicara: "[NAMA] teks" = dialog NAMA; baris tanpa penanda = narasi. Penanda dibuang sebelum analisis.
  const marks = [], lineLocs = [], lineCast = []; let curLoc = null;
  text = text.split('\n').map((l) => { const lm = /^\s*\{(LOC-\d{4})\}\s*/.exec(l); if (lm) { curLoc = lm[1]; l = l.slice(lm[0].length); } const cm = /^\s*<([^>]*)>\s*/.exec(l); let cast0 = null; if (cm) { cast0 = cm[1].trim() === '-' ? [] : cm[1].split('+').map((x) => x.trim()).filter(Boolean); l = l.slice(cm[0].length); } if (l.trim()) { lineLocs.push(curLoc); lineCast.push(cast0); } return l; }).map((l) => { const m = /^\s*\[([^\]]+)\]\s*(.*)$/.exec(l); if (m) { marks.push({ text: m[2].trim(), speaker: m[1].trim() }); return m[2]; } return l; }).join('\n');
  const splitter = lines ? splitLines : beats ? splitBeats : splitSentences;
  // 1–2. Audio (opsional) → timing kalimat; analisis naskah
  let opts = { cast, beats, lines, ...(lines && lineCast.some(Boolean) ? { line_cast: lineCast } : {}), ...(lines && lineLocs.some(Boolean) ? { line_locations: lineLocs.map((x, i) => (x !== lineLocs[i - 1] ? x : null)) } : {}) }, audioInfo = { path: null };
  if (audio) {
    const wav = parseWav(fs.readFileSync(audio)), seg = detectSpeech(envelope(wav)), al = alignSentences(splitter(text).map(countWords), seg, wav.duration);
    opts.sentence_timings = al.timings; audioInfo = { path: audio, duration: wav.duration, method: al.method, warnings: al.warnings };
    step('Analisis audio narasi', `${wav.duration.toFixed(2)} dtk, ${seg.length} segmen suara, penyelarasan ${al.method}`);
    for (const w of al.warnings) log(`    peringatan: ${w}`);
  }
  if (timings) { opts.sentence_timings = timings; audioInfo.method ??= 'timings eksternal'; }
  const u = analyzeStory(text, library, opts); step('Narrative Understanding + scene breakdown', `${u.scenes.length} scene, ${u.duration} dtk, timing ${u.source.timing}`);
  const sb = quantizeToFps(createStoryboard(u, extrasFrom(library, assets)), fps), sbErr = validateStoryboard(sb, lib);
  if (sbErr.length) throw new Error(`Storyboard tidak valid: ${sbErr.join('; ')}`);
  step('Storyboard', `${sb.scenes.length} scene`);
  const meta = generateMetadata(u, { format }), style = look === 'kelir' ? kelirCueStyle(defaultStyle(fmt), fmt) : defaultStyle(fmt);
  let cues = snapCues(timelineCues(sb, u, style, fmt), fps);
  if (look === 'kelir') cues = cues.map((c) => { const t = c.lines.join(' '), m = marks.find((k) => k.text.includes(t)), dialog = !!m; return { ...c, ...(m ? { speaker: m.speaker, dialog } : {}) }; });
  step('Subtitle + safe area', `${cues.length} cue, area aman ${JSON.stringify(safeRect(fmt))}`);

  // 3. Render video (per scene, dengan cache klip)
  const presets = Object.fromEntries(library.camera_presets.map((p) => [p.id, p.params]));
  const ctx = { sb, u, assets, presets, fmt, style, cues, title: title ?? meta.overlay_title, ...(look ? { look, series, handle } : {}), ...(remotion ? { bare: true } : {}) };
  const raw = path.join(outDir, 'video-tanpa-audio.mp4'), final = path.join(outDir, 'video.mp4');
  const rr = await renderVideo(ctx, { tools, fps, cacheDir: path.join(outDir, 'cache'), out: raw, width, log });
  const dur = sb.scenes.at(-1).end;
  if (remotion) { // klip tanpa overlay + episode.json → dirakit Remotion (crossfade, punch-in, subtitle, header, grain, kartu penutup)
    const pub = path.join(ROOT, 'remotion', 'public', 'episode'); fs.rmSync(pub, { recursive: true, force: true }); fs.mkdirSync(pub, { recursive: true });
    const scenes = sb.scenes.map((sc, i) => { const f = `clip-${i}.mp4`; fs.copyFileSync(path.join(outDir, 'cache', `clip-${clipKey(ctx, i, fps)}.mp4`), path.join(pub, f)); return { file: `episode/${f}`, start: sc.start, end: sc.end, dialog: cues.some((c) => c.dialog && (c.start + c.end) / 2 >= sc.start && (c.start + c.end) / 2 < sc.end) }; });
    if (audio) fs.copyFileSync(audio, path.join(pub, 'audio.wav'));
    const ep = { fps, width: fmt.w, height: fmt.h, duration: dur, audio: audio ? 'episode/audio.wav' : null, series, handle, endCard: endCard ? { title: endCard.title ?? 'Tamat', note: endCard.note ?? null, secs: endCard.secs ?? 4 } : null, scenes, cues: cues.map((c) => ({ start: c.start, end: c.end, lines: c.lines, speaker: c.speaker ?? null, dialog: !!c.dialog })) };
    fs.writeFileSync(path.join(pub, 'episode.json'), JSON.stringify(ep)); fs.writeFileSync(path.join(outDir, 'episode.json'), JSON.stringify(ep, null, 1));
    log(`[Remotion] episode.json + ${scenes.length} klip → remotion/public/episode (render: cd remotion && npm run episode)`);
    return { out: outDir, remotion: true };
  }
  let total = dur;
  if (look === 'kelir') { // butiran film halus + kartu penutup opsional (dirakit ulang dengan filter concat)
    const mixed = path.join(outDir, 'video-mix.mp4'), card = endCard ? { title: endCard.title ?? 'Tamat', secs: endCard.secs ?? 4 } : null;
    await muxAudio(tools, { video: raw, audio, duration: dur, out: mixed });
    const args = ['-y', '-hide_banner', '-loglevel', 'error', '-i', mixed];
    let fc = '[0:v]noise=alls=5:allf=t,setsar=1,format=yuv420p[v0]';
    if (card) {
      const png = path.join(outDir, 'kartu-penutup.png'); fs.writeFileSync(png, rasterize(tools, kelirEndCard({ W: fmt.w, H: fmt.h, title: card.title, note: endCard.note ?? null, handle }), fmt.w).render().asPng());
      args.push('-loop', '1', '-framerate', String(fps), '-t', String(card.secs), '-i', png, '-f', 'lavfi', '-t', String(card.secs), '-i', 'anullsrc=r=44100:cl=stereo');
      fc += `;[1:v]scale=${width ?? fmt.w}:${Math.round((width ?? fmt.w) * fmt.h / fmt.w / 2) * 2},setsar=1,format=yuv420p,fade=t=in:d=0.6[v1];[0:a]aresample=44100,aformat=channel_layouts=stereo[a0];[2:a]aformat=channel_layouts=stereo[a1];[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]`; total = dur + card.secs;
    } else fc += ';[0:a]anull[a];[v0]null[v]';
    args.push('-filter_complex', fc, '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-preset', 'veryfast', '-crf', '27', '-r', String(fps), '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', final);
    await run(tools.ffmpeg, args); fs.rmSync(mixed, { force: true });
  } else await muxAudio(tools, { video: raw, audio, duration: dur, out: final });
  fs.rmSync(raw, { force: true });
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
  const qc = runQC({ library, understanding: u, storyboard: sb, cues, style, fmt, ctx, tools, video: { path: final, probe: pr, decode: dec, expectedDuration: total }, thumbnail: thumb, audio: audioInfo, fps, previewWidth: width });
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
    const r = await produce({ text: fs.readFileSync(file, 'utf8'), format: f, fps: Number(get('--fps', 24)), audio: get('--audio'), beats: !a.includes('--no-beats'), outDir: formats.length > 1 ? path.join(base, f) : base, cast, title: get('--title'), lines: a.includes('--lines'), remotion: a.includes('--remotion'), look: get('--look'), series: get('--series'), handle: get('--handle'), endCard: a.includes('--end-card') ? { title: get('--end-title', 'Tamat'), note: get('--end-note') } : null, timings: get('--timings') ? JSON.parse(fs.readFileSync(get('--timings'), 'utf8')) : null, width: get('--width') ? Number(get('--width')) : null });
    if (r.remotion) { console.log(`\nKlip + episode.json siap di remotion/public/episode. Render akhir: cd remotion && npm run episode`); continue; }
    console.log('\n' + formatReport(r.qc) + `\n\nSelesai ${f} dalam ${r.seconds} dtk. Video: ${r.files.video}`);
    if (!r.passed) { failed = true; console.error(`QC ${f} GAGAL — video tidak dinyatakan siap.`); }
    else if (!r.final) console.log(`Catatan: ${f} adalah PRATINJAU resolusi rendah, bukan hasil akhir.`);
  }
  process.exit(failed ? 1 : 0);
}
