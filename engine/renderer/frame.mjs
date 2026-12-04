// Renderer frame: satu frame SVG pada waktu tertentu (tokoh beranimasi, kamera bergerak, parallax,
// kabut dan cahaya hidup, transisi, judul, subtitle). Murni terhadap masukan; tanpa I/O.
import { samplePose } from '../character-animation/motion.mjs';
import { poseWorld, renderActorGroup, pointOf } from '../character-animation/rig.mjs';
import { renderEffect } from '../effects/effects.mjs';
import { renderProp, propStateAt } from '../props/props.mjs';
import { lightingLayer, PARALLAX } from '../environment-animation/compose.mjs';
import { safeRect } from '../safe-area/safe-area.mjs';
import { cueOverlay } from '../subtitles/subtitles.mjs';
import { KELIR, toneOf, palette, kelirTint, kelirBackdrop, kelirGround, kelirVignette, kelirHeader, kelirSubtitle } from './kelir.mjs';

export const RENDER_VERSION = 6; // naikkan jika tampilan frame berubah (membatalkan cache klip)
export const FOLLOW_PX_PER_TRAVEL = 0.35;
const r1 = (n) => Math.round(n * 10) / 10;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (x) => { const k = clamp(x, 0, 1); return k * k * (3 - 2 * k); };
const inner = (svg) => svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');

export function mixSamples(a, b, w) {
  const angles = {};
  for (const k of new Set([...Object.keys(a.angles), ...Object.keys(b.angles)])) angles[k] = lerp(a.angles[k] ?? 0, b.angles[k] ?? 0, w);
  return { ...b, angles, air: lerp(a.air, b.air, w), rootY: lerp(a.rootY, b.rootY, w), travel: lerp(a.travel, b.travel, w) };
}

/** Pose satu tokoh pada waktu cerita tU (detik, waktu hasil analisis). Mengikuti linimasa aksi dengan blending. */
export function characterSample(c, uScene, tU, rig) {
  const style = rig.style, ph = c.phase ?? 0, tScene = Math.max(0, tU - uScene.start) + ph;
  if (c.motion !== c.auto_motion) return samplePose(c.motion, tScene, style); // gerakan diubah pengguna: berulang sepanjang scene
  const acts = uScene.actions.filter((a) => a.character === (c.group_of ?? c.key)).sort((a, b) => a.start - b.start);
  if (!acts.length) return samplePose('idle', tScene, style);
  let idx = 0; acts.forEach((a, i) => { if (a.start <= tU + 1e-9) idx = i; });
  const cur = acts[idx], t = Math.max(0, tU - cur.start), sample = samplePose(cur.motion, t + ph, style), bl = cur.transition?.blend ?? 0.2;
  if (idx > 0 && bl > 0 && t < bl) return mixSamples(samplePose(acts[idx - 1].motion, tU - acts[idx - 1].start + ph, style), sample, ease(t / bl));
  return sample;
}

const toU = (s, u, tau) => u.start + (s.duration > 0 ? (tau / s.duration) * (u.end - u.start) : 0);

function drift(c, s, u, rig, tau) {
  let d = 0; const dt = 0.2;
  for (let x = 0; x < tau; x += dt) d += characterSample(c, u, toU(s, u, x), rig).travel * FOLLOW_PX_PER_TRAVEL * Math.min(dt, tau - x);
  return d * (c.flip ? -1 : 1);
}

function fadeAlpha(s, next, tau, isFirst, isLast) {
  let a = 0;
  const din = isFirst ? 0.5 : s.transition_in === 'fade_through_black' ? 0.6 : s.transition_in === 'crossfade' ? 0.3 : 0;
  if (din > 0) a = Math.max(a, (1 - tau / din) * (s.transition_in === 'crossfade' && !isFirst ? 0.55 : 1));
  const dout = isLast ? 0.8 : next?.transition_in === 'fade_through_black' ? 0.6 : 0;
  if (dout > 0) a = Math.max(a, 1 - (s.duration - tau) / dout);
  return clamp(a, 0, 1);
}

const noise = (t, i) => (Math.sin(t * 7.3 + i * 1.7) + Math.sin(t * 13.1 + i * 0.9) * 0.6 + Math.sin(t * 3.1 + i)) / 2.6;

/**
 * ctx: { sb, u, assets, presets (id→params), fmt, style, cues (global), title, fonts? }
 * Mengembalikan { svg, rects: {subtitle, title}, obstacles }.
 */
export function renderFrame(ctx, sceneIdx, tau, opts = {}) {
  const { sb, u, assets, fmt } = ctx, s = sb.scenes[sceneIdx], us = u.scenes.find((x) => x.scene_id === s.scene_id);
  const kel = ctx.look === 'kelir', W = fmt.w, H = fmt.h, land = W >= H, safe = safeRect(fmt), t = s.start + tau, tU = toU(s, us, tau);
  const loc = s.location_id ? assets.locations[s.location_id] : null;
  const rects = { subtitle: null, title: null }, obstacles = [];
  let world = '';
  const kz = kel && !land ? 1.2 : 1; // kelir vertikal: tokoh lebih besar (zoom dasar 1,2×)
  let box = [0, 0, land ? 1920 : 607.5 / kz, 1080 / kz];

  if (!loc) {
    world = '<rect width="1920" height="1080" fill="#120b07"/><text x="960" y="540" fill="#e9d9bd" font-size="48" text-anchor="middle" font-family="DejaVu Sans, sans-serif">Lokasi belum dipilih</text>';
  } else {
    const gy = loc.meta.ground_y, sc = loc.meta.character_scale, L = loc.layers;
    const chars = s.characters.map((c) => ({ c, rig: assets.rigs[c.asset_id], sample: null }));
    for (const a of chars) a.sample0 = characterSample(a.c, us, toU(s, us, 0), a.rig);
    const followKey = s.camera.follow ?? chars.find((a) => a.sample0.travel > 20)?.c.key ?? null;
    for (const a of chars) { a.sample = characterSample(a.c, us, tU, a.rig); a.x = a.c.x + (a.c.key === followKey ? drift(a.c, s, us, a.rig, tau) : 0); }
    if (kel && !land && chars.length > 1) { // kelir vertikal: tokoh dirapatkan agar muat dalam bingkai sempit
      const ord = [...chars].sort((p, q) => p.c.x - q.c.x), mean = ord.reduce((n, a) => n + a.c.x, 0) / ord.length, gap = ord.length <= 2 ? 190 : 150;
      ord.forEach((a, i) => { a.c = { ...a.c, x: Math.round(mean + (i - (ord.length - 1) / 2) * gap) }; a.x = a.c.x; });
    }
    const camAt = (tt) => {
      const pre = ctx.presets[s.camera.preset] ?? {}, [z0, z1] = pre.zoom ?? [1, 1], pan = pre.pan ?? [0, 0], e = s.duration > 0 ? ease(tt / s.duration) : 1;
      let z = lerp(z0, z1, e); if (followKey) z = Math.max(z, 1.12);
      const w = (land ? 1920 : 607.5) / (z * kz), h = 1080 / (z * kz), f = chars.find((a) => a.c.key === followKey);
      const xs = chars.map((a) => (a.c.key === followKey ? a.c.x + drift(a.c, s, us, a.rig, tt) : a.c.x));
      let cx = f ? xs[chars.indexOf(f)] : xs.length && (z > 1 || !land) ? xs.reduce((n, v) => n + v, 0) / xs.length : 960;
      cx += pan[0] * e * (z > 1 ? 1 : 0.5);
      const cy = z > 1 || !land ? 640 : 540;
      if (kel && !land) return [clamp(cx - w / 2, 0, 1920 - w), gy - KELIR.groundAt * h + pan[1] * 0.3 * e, w, h];
      return [clamp(cx - w / 2, 0, 1920 - w), clamp(cy + pan[1] * 0.5 * e - h / 2, 0, 1080 - h), w, h];
    };
    box = camAt(tau); const box0 = camAt(0), dx = box[0] - box0[0];
    const layer = (k) => { const p = PARALLAX[k], off = dx * (1 - p); return Math.abs(off) < 0.05 ? L[k] : `<g transform="translate(${r1(off)} 0)">${L[k]}</g>`; };
    const sx = W / box[2];
    const actorSvg = chars.map((a) => {
      const fx = a.c.flip ? -1 : 1, wd = poseWorld(a.rig, a.sample).world, hr = a.rig.metrics.headR ?? 12;
      const hp = pointOf(wd.head, [0, -hr * 0.95]), X = a.x + sc * fx * hp[0], Y = gy + sc * (hp[1] - a.rig.metrics.restFootY), R = hr * sc * 1.25;
      obstacles.push({ id: `wajah ${a.c.name}`, rect: { x: ((X - R - box[0]) / box[2]) * W, y: ((Y - R - box[1]) / box[3]) * H, w: 2 * R * sx, h: 2 * R * sx } });
      return `<g transform="translate(${r1(a.x)} ${gy}) scale(${r1(sc * fx)} ${sc}) translate(0 ${-a.rig.metrics.restFootY})">${renderActorGroup(a.rig, a.sample)}</g>`;
    }).join('');
    const lights = (loc.meta.lights ?? []).map((l, i) => ({ ...l, r: l.r * (1 + (l.flicker ?? 0) * 0.1 * noise(t, i)) }));
    const flick = Math.max(0, ...(loc.meta.lights ?? []).map((l) => l.flicker ?? 0)), lightOp = 1 - flick * 0.15 * (0.5 + 0.5 * noise(t, 0));
    const fogBase = s.fog_density == null ? 0.7 : Math.min(1, s.fog_density / 0.8), fogOp = clamp(fogBase * (1 + 0.08 * Math.sin(t * 0.5)), 0, 1), fogDx = Math.sin(t * 0.3) * 30 + dx * (1 - PARALLAX.fog);
    const propSvg = (ln) => (s.props ?? []).filter((p) => p.layer === ln && assets.props?.[p.asset_id]).map((p) => renderProp(assets.props[p.asset_id], propStateAt(p, tU), { x: p.x, y: gy, scale: sc, flip: p.flip, t })).join('');
    if (kel) {
      const tone = toneOf(loc.meta.time ?? s.time_of_day ?? 'malam'), P = palette(tone), tint = (x, keep) => kelirTint(x, P.main, keep);
      const interior = loc.meta.kelir?.interior ?? /dalam|ruang|kamar|dapur|balai|sekolah|rumah sakit|gua/i.test(`${loc.name ?? ''}`);
      const actorsK = kelirTint(actorSvg, '#0b0705', true);
      world = kelirBackdrop(tone, interior, box[0] + box[2] / 2) + kelirTint(layer('distant'), P.far, true) + kelirTint(layer('background'), P.bg) + kelirGround(tone, gy) + tint(L.main)
        + tint(propSvg('back'), true) + actorsK + tint(propSvg('front'), true) + kelirTint(layer('foreground'), P.fg, true)
        + `<g opacity="${r1(fogOp * 0.5 * 100) / 100}" transform="translate(${r1(fogDx)} 0)">${kelirTint(L.fog, P.glow)}</g>`
        + (s.effects ?? []).map((id) => renderEffect(id, t)).join('') + (s.dark ? '<rect x="-3000" y="-2400" width="7920" height="4800" fill="#000" fill-opacity="0.25"/>' : '');
    } else
    world = layer('sky') + layer('distant') + layer('background') + L.main + propSvg('back') + actorSvg + propSvg('front') + layer('foreground')
      + `<g opacity="${r1(fogOp * 100) / 100}" transform="translate(${r1(fogDx)} 0)">${L.fog}</g>`
      + `<g opacity="${r1(lightOp * 100) / 100}">${inner(lightingLayer(lights, loc.meta.beams ?? []))}</g>`
      + (s.effects ?? []).map((id) => renderEffect(id, t)).join('')
      + (s.dark ? '<rect width="1920" height="1080" fill="#000" fill-opacity="0.25"/>' : '') + L.shadow;
  }

  let overlay = '';
  if (!opts.noOverlays) {
    const fa = fadeAlpha(s, sb.scenes[sceneIdx + 1], tau, sceneIdx === 0, sceneIdx === sb.scenes.length - 1);
    if (fa > 0.004) overlay += `<rect width="${W}" height="${H}" fill="#000" fill-opacity="${r1(fa * 1000) / 1000}"/>`;
    if (ctx.title && !kel && sceneIdx === 0 && tau > 0.4 && tau < 3.6) {
      const base = Math.round(H * (land ? 0.055 : 0.04)), al = Math.min(1, (tau - 0.4) / 0.5, (3.6 - tau) / 0.5), cx = safe.x + safe.w / 2, words = ctx.title.split(' ');
      let lines = [ctx.title];
      if (ctx.title.length * base * 0.62 > safe.w * 0.94 && words.length > 1) { const k = Math.ceil(words.length / 2); lines = [words.slice(0, k).join(' '), words.slice(k).join(' ')]; }
      const maxLen = Math.max(...lines.map((l) => l.length)), size = Math.min(base, Math.floor((safe.w * 0.94) / (maxLen * 0.62))), tw = maxLen * size * 0.62;
      rects.title = { x: cx - tw / 2, y: safe.y + size * 0.1, w: tw, h: lines.length * size * 1.2 + size * 0.1 };
      const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
      overlay += `<g opacity="${r1(al * 100) / 100}">` + lines.map((l, i) => {
        const y = safe.y + size * 1.1 + i * size * 1.2, c = `x="${r1(cx)}" y="${r1(y)}" font-family="DejaVu Sans, Liberation Sans, sans-serif" font-size="${size}" text-anchor="middle"`;
        return `<text ${c} fill="#000" stroke="#000" stroke-width="${Math.round(size * 0.18)}" stroke-linejoin="round">${esc(l)}</text><text ${c} fill="#e8a33a">${esc(l)}</text>`;
      }).join('') + '</g>';
    }
    const cue = ctx.cues.find((c) => t >= c.start - 1e-9 && t < c.end - 1e-9);
    if (kel) { overlay = kelirVignette(W, H, land) + (ctx.bare ? '' : kelirHeader({ W, H, series: ctx.series, handle: ctx.handle, t })) + overlay; }
    if (kel && cue && !ctx.bare) { const o = kelirSubtitle(cue, t, fmt); rects.subtitle = o.rect; overlay += o.svg; } else
    if (cue && !kel) { const o = cueOverlay(cue, ctx.style, fmt, obstacles); rects.subtitle = o.rect; overlay += o.svg; }
    if (opts.debugSafe) overlay += `<rect x="${safe.x}" y="${safe.y}" width="${safe.w}" height="${safe.h}" fill="none" stroke="#ff3366" stroke-width="3" stroke-dasharray="14 10"/>`;
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#000"/>`
    + `<g transform="scale(${r1((W / box[2]) * 10000) / 10000}) translate(${r1(-box[0])} ${r1(-box[1])})">${world}</g>${overlay}</svg>`;
  return { svg, rects, obstacles, box };
}
