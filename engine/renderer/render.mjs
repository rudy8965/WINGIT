// Render video per scene dengan cache klip: hanya scene yang berubah yang dirender ulang.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { renderFrame, RENDER_VERSION } from './frame.mjs';
import { rasterize, encodeClip, concatClips } from './video.mjs';

const sha = (x) => crypto.createHash('sha1').update(typeof x === 'string' ? x : JSON.stringify(x)).digest('hex').slice(0, 16);

export function framePlan(sb, fps) {
  return sb.scenes.map((s) => ({ id: s.scene_id, from: Math.round(s.start * fps), to: Math.round(s.end * fps) }));
}

/** Kunci cache klip: semua yang memengaruhi piksel scene itu. */
export function clipKey(ctx, i, fps) {
  const { sb, u, assets, fmt } = ctx, s = sb.scenes[i], us = u.scenes.find((x) => x.scene_id === s.scene_id), n = framePlan(sb, fps)[i];
  const loc = s.location_id ? assets.locations[s.location_id] : null;
  // titik tengah cue menentukan kepemilikan scene (perbandingan batas langsung rentan derau floating-point)
  const cues = ctx.cues.filter((c) => (c.start + c.end) / 2 >= s.start && (c.start + c.end) / 2 < s.end).map((c) => [Math.round((c.start - s.start) * fps), Math.round((c.end - s.start) * fps), c.lines, c.speaker ?? null, !!c.dialog]); // dalam indeks frame (waktu cue sudah di grid frame)
  return sha([RENDER_VERSION, fmt, fps, n.to - n.from, { ...s, start: 0, end: 0, index: 0, notes: 0, narration: 0 }, us.actions, us.start, us.end, sb.scenes[i + 1]?.transition_in ?? null,
    i === 0, i === sb.scenes.length - 1, i === 0 ? ctx.title : null, ctx.look ?? null, ctx.bare ?? null, ctx.series ?? null, ctx.handle ?? null, ctx.handle ? s.start : 0, cues, ctx.style, ctx.presets[s.camera.preset],
    loc ? sha(loc.layers) + sha(loc.meta) : null, s.characters.map((c) => sha(assets.rigs[c.asset_id])), (s.props ?? []).map((p) => sha(assets.props?.[p.asset_id] ?? null))]);
}
const r = (x) => Math.round(x * 1000) / 1000;

/** Render semua scene menjadi klip (memakai cache), lalu gabungkan menjadi satu video tanpa audio. */
export async function renderVideo(ctx, { tools, fps, cacheDir, out, width, log = () => {}, maxFrames = Infinity }) {
  fs.mkdirSync(cacheDir, { recursive: true });
  const plan = framePlan(ctx.sb, fps), clips = [], report = [];
  for (let i = 0; i < plan.length; i++) {
    const p = plan[i], key = clipKey(ctx, i, fps), clip = path.join(cacheDir, `clip-${key}.mp4`);
    if (fs.existsSync(clip) && fs.statSync(clip).size > 0) { clips.push(clip); report.push({ id: p.id, frames: p.to - p.from, cached: true, ms: 0 }); log(`  ${p.id}: dari cache (${p.to - p.from} frame)`); continue; }
    const t0 = Date.now(), s = ctx.sb.scenes[i], total = Math.min(p.to - p.from, maxFrames);
    async function* frames() {
      for (let f = 0; f < total; f++) {
        const tau = Math.min(Math.max(0, (p.from + f) / fps - s.start), s.duration - 1e-6), { svg } = renderFrame(ctx, i, tau);
        yield Buffer.from(rasterize(tools, svg, width ?? ctx.fmt.w).render().asPng());
        // Beri event loop satu putaran per frame: finalizer native rasterizer hanya berjalan di macrotask.
        // Tanpa ini memori bocor ±9 MB/frame (1920×1080) dan proses dibunuh sistem pada video yang cukup panjang.
        await new Promise((r) => setImmediate(r));
        if ((f + 1) % 24 === 0) log(`  ${p.id}: ${f + 1}/${total} frame`);
      }
    }
    const tmp = `${clip}.part.mp4`;
    await encodeClip(tools, frames(), { fps, out: tmp });
    fs.renameSync(tmp, clip);
    clips.push(clip); report.push({ id: p.id, frames: total, cached: false, ms: Date.now() - t0 }); log(`  ${p.id}: dirender ${total} frame (${((Date.now() - t0) / 1000).toFixed(1)} dtk)`);
  }
  await concatClips(tools, clips, out);
  return { scenes: report, totalFrames: plan.at(-1).to };
}
