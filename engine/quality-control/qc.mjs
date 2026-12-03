// Quality Control: memeriksa hasil produksi dan melaporkan lulus/gagal per kategori. Tidak pernah mengklaim berhasil bila ada kegagalan.
import { validateUnderstanding } from '../narrative/validate-understanding.mjs';
import { validateCues } from '../subtitles/subtitles.mjs';
import { safeRect, validateBoxes, inside } from '../safe-area/safe-area.mjs';
import { renderFrame } from '../renderer/frame.mjs';
import { cueOverlay } from '../subtitles/subtitles.mjs';
import { rasterize } from '../renderer/video.mjs';
import { MOTIONS, samplePose } from '../character-animation/motion.mjs';
import { poseWorld, pointOf, restFootY } from '../character-animation/rig.mjs';

export function runQC(inp) {
  const { library, understanding: u, storyboard: sb, cues, style, fmt, ctx, tools, video, thumbnail, audio, fps, previewWidth = null } = inp;
  const checks = [], add = (category, id, ok, message, level = 'error') => checks.push({ category, id, level, ok: !!ok, message });
  const safe = safeRect(fmt);

  // ---- Visual
  const assetByKey = new Map(); let inconsistent = [];
  for (const s of sb.scenes) for (const c of s.characters) { if (assetByKey.has(c.key) && assetByKey.get(c.key) !== c.asset_id) inconsistent.push(c.key); assetByKey.set(c.key, c.asset_id); }
  add('visual', 'karakter_konsisten', !inconsistent.length, inconsistent.length ? `karakter berganti desain antar-scene: ${[...new Set(inconsistent)].join(', ')}` : 'setiap tokoh memakai aset yang sama di semua scene');
  const noLoc = sb.scenes.filter((s) => !s.location_id).map((s) => s.scene_id);
  add('visual', 'lokasi_tersedia', !noLoc.length, noLoc.length ? `scene tanpa lokasi: ${noLoc.join(', ')}` : 'semua scene punya lokasi');
  let locDrift = [];
  sb.scenes.forEach((s, i) => { const us = u.scenes.find((x) => x.scene_id === s.scene_id), prev = i ? u.scenes.find((x) => x.scene_id === sb.scenes[i - 1].scene_id) : null;
    if (prev && us.location.id === prev.location.id && s.location_id !== sb.scenes[i - 1].location_id) locDrift.push(s.scene_id); });
  add('visual', 'lokasi_konsisten', !locDrift.length, locDrift.length ? `lokasi berubah tanpa perubahan di naskah: ${locDrift.join(', ')}` : 'lokasi yang sama dipertahankan selama naskah tidak menggantinya', 'warning');
  const unsup = u.scenes.flatMap((s) => s.actions.filter((a) => !a.supported).map((a) => a.label));
  add('visual', 'gerakan_sesuai_narasi', !unsup.length, unsup.length ? `gerakan belum tersedia, diganti idle: ${[...new Set(unsup)].join(', ')}` : 'semua aksi naskah punya gerakan', 'warning');
  const props = [...new Set(u.scenes.flatMap((s) => s.props.filter((p) => !p.available).map((p) => p.name)))];
  add('visual', 'properti_tersedia', !props.length, props.length ? `properti disebut naskah tetapi belum ada di library: ${props.join(', ')}` : 'semua properti tersedia', 'warning');

  // ---- Animasi
  const used = new Set(sb.scenes.flatMap((s) => s.characters.map((c) => `${c.asset_id}|${c.motion}`)).concat(u.scenes.flatMap((s) => s.actions.map((a) => { const c = s.characters.find((x) => x.key === a.character); return `${c.asset_id}|${a.motion}`; }))));
  let detached = 0, penetrate = 0;
  for (const k of used) {
    const [id, m] = k.split('|'), rig = ctx.assets.rigs[id], mo = MOTIONS[m];
    for (let i = 0; i < 40; i++) {
      const smp = samplePose(m, (i / 40) * mo.duration * 1.5, rig.style), w = poseWorld(rig, smp).world;
      for (const b of rig.bones.filter((x) => x.parent)) { const e = pointOf(w[b.parent], b.offset), c = pointOf(w[b.id], [0, 0]); if (Math.hypot(e[0] - c[0], e[1] - c[1]) > 1e-6) detached++; }
      if (smp.ground === 'fix' && Math.max(...rig.ground.map((g) => pointOf(w[g.bone], g.p)[1])) > restFootY(rig) + 1e-6) penetrate++;
    }
  }
  add('animation', 'tidak_ada_anggota_terlepas', detached === 0, detached ? `${detached} sendi terlepas` : `${used.size} kombinasi karakter×gerakan diperiksa, semua sendi terhubung`);
  add('animation', 'kaki_tidak_menembus_tanah', penetrate === 0, penetrate ? `${penetrate} frame menembus tanah` : 'kaki tidak menembus tanah');
  const badTr = u.scenes.flatMap((s) => s.actions.filter((a) => a.transition && a.transition.path === null));
  add('animation', 'transisi_gerakan_valid', !badTr.length, badTr.length ? `${badTr.length} transisi tanpa jalur state machine` : 'semua transisi gerakan punya jalur valid');

  // ---- Narasi
  const ue = validateUnderstanding(u, library);
  add('narration', 'scene_sesuai_naskah', !ue.length, ue.length ? ue.slice(0, 3).join('; ') : 'scene, aksi (dengan bukti kutipan), kamera, dan waktu valid');
  const odd = sb.scenes.filter((s) => s.duration < 1 || s.duration > 60).map((s) => s.scene_id);
  add('narration', 'durasi_scene_masuk_akal', !odd.length, odd.length ? `durasi di luar 1–60 dtk: ${odd.join(', ')}` : 'durasi tiap scene 1–60 dtk', 'warning');
  const text = sb.scenes.flatMap((s) => u.scenes.find((x) => x.scene_id === s.scene_id).narration).join(' ').replace(/\s+/g, ' ');
  add('narration', 'tidak_ada_kejadian_tambahan', u.scenes.every((s) => s.actions.every((a) => a.implied ? a.rule : a.evidence)), 'setiap aksi punya bukti di naskah atau aturan tersirat yang tercatat');

  // ---- Audio & subtitle
  const ce = validateCues(cues, style, fmt);
  add('audio_subtitle', 'cue_valid', !ce.length, ce.length ? ce.slice(0, 3).join('; ') : `${cues.length} cue, maks. 2 baris, tidak bertumpuk`);
  add('audio_subtitle', 'subtitle_sesuai_narasi', cues.map((c) => c.lines.join(' ')).join(' ').replace(/\s+/g, ' ') === text, 'teks subtitle persis sama dengan narasi');
  add('audio_subtitle', 'subtitle_mencakup_durasi', (understandingTiming(u) === 'audio' ? cues.at(-1).end <= sb.scenes.at(-1).end + 0.02 && cues[0].start < sb.scenes[0].end : Math.abs(cues.at(-1).end - sb.scenes.at(-1).end) < 0.02 && cues[0].start < 0.02), 'subtitle dari awal sampai akhir video');
  add('audio_subtitle', 'timing_dari_audio', understandingTiming(u) === 'audio', understandingTiming(u) === 'audio' ? 'timing scene dan subtitle dari audio narasi' : 'tidak ada audio narasi: timing hanya estimasi dari jumlah kata (sinkronisasi ulang setelah audio dimasukkan)', 'warning');

  // ---- Safe area: ukur nyata dengan rasterizer + uji frame terkirim
  let outside = 0, unmeasured = 0;
  for (const c of cues) {
    const o = cueOverlay(c, style, fmt), r = tools.Resvg ? rasterize(tools, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${fmt.w} ${fmt.h}" width="${fmt.w}" height="${fmt.h}">${o.svg}</svg>`, fmt.w).getBBox() : null;
    if (!r) { unmeasured++; continue; }
    if (!inside({ x: r.x, y: r.y, w: r.width, h: r.height }, safe, 2)) outside++;
  }
  add('safe_area', 'subtitle_terukur_dalam_area_aman', outside === 0 && !unmeasured, unmeasured ? 'rasterizer tidak tersedia untuk mengukur' : outside ? `${outside} cue keluar area aman (terukur)` : `semua ${cues.length} cue terukur berada di dalam area aman`);
  let issues = [];
  for (let t = 0; t < sb.scenes.at(-1).end; t += 0.5) {
    const i = Math.max(0, sb.scenes.findIndex((s) => t >= s.start && t < s.end)), s = sb.scenes[i], f = renderFrame(ctx, i, Math.min(t - s.start, s.duration - 1e-3));
    const boxes = [f.rects.subtitle && { id: 'subtitle', kind: 'subtitle', rect: f.rects.subtitle }, f.rects.title && { id: 'judul', kind: 'judul', rect: f.rects.title }].filter(Boolean);
    for (const iss of validateBoxes(boxes, safe, f.obstacles)) { const b = boxes.find((x) => x.id === iss.id)?.rect; issues.push(`${t.toFixed(1)}s ${iss.message}${b ? ` [kotak ${Math.round(b.x)},${Math.round(b.y)} ${Math.round(b.w)}×${Math.round(b.h)}; area aman ${safe.x},${safe.y} ${safe.w}×${safe.h}]` : ''}`); }
  }
  add('safe_area', 'judul_subtitle_aman_dan_tidak_menutupi_wajah', !issues.length, issues.length ? `${issues.length} masalah, mis. ${issues[0]}` : 'diperiksa tiap 0,5 dtk: judul/subtitle di area aman, tidak bertumpuk, tidak menutupi wajah');

  // ---- Video
  if (!video) add('video', 'video_ada', false, 'video belum dibuat');
  else {
    const p = video.probe, exp = video.expectedDuration, v = p.video;
    const ew = previewWidth ?? fmt.w, eh = previewWidth ? Math.round((previewWidth * fmt.h) / fmt.w) : fmt.h;
    add('video', 'resolusi', v.width === ew && v.height === eh, `${v.width}×${v.height} (diharapkan ${ew}×${eh})`);
    add('video', 'resolusi_akhir', !previewWidth, previewWidth ? `mode PRATINJAU ${ew}×${eh}: bukan hasil akhir; render ulang tanpa --width untuk ${fmt.w}×${fmt.h}` : `resolusi akhir ${fmt.w}×${fmt.h}`, 'warning');
    add('video', 'fps', Math.abs(v.fps - fps) < 0.01, `${v.fps} fps (diharapkan ${fps})`);
    add('video', 'kodek', v.codec === 'h264' && v.pix_fmt === 'yuv420p' && p.audio?.codec === 'aac', `video ${v.codec}/${v.pix_fmt}, audio ${p.audio?.codec ?? 'tidak ada'}`);
    add('video', 'durasi', Math.abs(p.duration - exp) <= 2 / fps + 0.05, `${p.duration.toFixed(2)} dtk (diharapkan ${exp.toFixed(2)})`);
    add('video', 'audio_sepanjang_video', !!p.audio && Math.abs((p.audio.duration ?? p.duration) - p.duration) < 0.15, 'trek audio sepanjang video');
    add('video', 'dapat_didekode_penuh', video.decode.ok, video.decode.ok ? 'seluruh video didekode tanpa error' : `error dekode: ${video.decode.message}`);
    add('video', 'audio_narasi', !!audio?.path, audio?.path ? 'audio narasi dimasukkan' : 'tidak ada audio narasi: trek AAC senyap', 'warning');
  }
  // ---- Thumbnail
  if (!thumbnail) add('thumbnail', 'thumbnail_dibuat', false, 'thumbnail belum dibuat');
  else for (const c of thumbnail.checks) add('thumbnail', c.id, c.ok, c.message);

  const errors = checks.filter((c) => c.level === 'error' && !c.ok), warnings = checks.filter((c) => c.level === 'warning' && !c.ok);
  return { passed: errors.length === 0, summary: { checks: checks.length, errors: errors.length, warnings: warnings.length }, checks };
}
const understandingTiming = (u) => u.source.timing;

export function formatReport(r) {
  const out = [`QC: ${r.passed ? 'LULUS' : 'GAGAL'} — ${r.summary.checks} pemeriksaan, ${r.summary.errors} kegagalan, ${r.summary.warnings} peringatan`];
  for (const c of r.checks) out.push(`  [${c.ok ? 'ok' : c.level === 'error' ? 'GAGAL' : 'peringatan'}] ${c.category}/${c.id}: ${c.message}`);
  return out.join('\n');
}
