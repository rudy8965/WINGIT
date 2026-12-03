// Storyboard: model, operasi penyuntingan, dan render per scene.
// Murni, tanpa import (jalan di Node dan browser). Dependensi animasi dilewatkan lewat ctx.deps
// = { samplePose, renderActorGroup, MOTIONS, renderProp }.
export const CANVAS = { w: 1920, h: 1080 };
const r2 = (n) => Math.round(n * 100) / 100;
const r4 = (n) => Math.round(n * 10000) / 10000;
const KEY_U = { idle: 0, walk: 0.25, walk_slow: 0.4, sneak: 0.4, run: 0.35, sprint: 0.3, look_back: 0.55, fear: 0.1, float: 0.6, hop: 0.5,
  sit: 1, sit_floor: 1, stand_up: 1, kneel: 1, fall: 1, get_up: 0.9, crawl: 0.2, point: 0.8, raise_hand: 0.8, pickup: 0.5, door_open: 0.45, door_close: 0.6,
  surprise: 0.25, look_up: 0.8, look_down: 0.8, walk_back: 0.25, glide: 0.25, head_spin: 0.5, twitch: 0.3, creep: 0.2 };

function layout(n) {
  if (n === 1) return [960];
  if (n === 2) return [620, 1300];
  return Array.from({ length: n }, (_, i) => Math.round(480 + (i * 960) / (n - 1)));
}

function pickMotion(actions, key) {
  const mine = actions.filter((a) => a.character === key);
  const pool = mine.filter((a) => !a.implied).length ? mine.filter((a) => !a.implied) : mine;
  if (!pool.length) return 'idle';
  return pool.reduce((b, a) => (a.end - a.start >= b.end - b.start ? a : b)).motion;
}

function recalc(scenes) {
  let t = 0;
  return scenes.map((s, i) => { const d = r4(s.duration); const o = { ...s, index: i + 1, start: r4(t), end: r4(t + d), duration: d }; t += d; return o; });
}

const SLOTS = [260, 1660, 440, 1480, 640, 1280, 140, 1790];
const CHAIR = 'PRP-0004';

/** Data tambahan untuk penempatan properti: petunjuk anchor tiap properti dan anchor tiap lokasi. */
export function extrasFrom(library, assets) {
  return { groups: Object.fromEntries((library.characters ?? []).filter((c) => c.members).map((c) => [c.id, c.members])), props: Object.fromEntries((library.props ?? []).map((p) => [p.id, { name: p.name, layer: p.layer, hints: p.anchor_hints ?? [] }])),
    anchors: Object.fromEntries(Object.entries(assets.locations).map(([id, l]) => [id, l.meta.anchors ?? {}])) };
}

/** Menempatkan properti scene: anchor lokasi (anchor_hints), "di balik" → layer depan di dekat tokoh, kursi di bawah tokoh yang duduk. */
export function placeProps(us, chars, ex, locId) {
  if (!ex) return [];
  const anchors = ex.anchors?.[locId] ?? {}, out = [], used = [];
  const free = (x) => chars.every((c) => Math.abs(c.x - x) > 150) && used.every((ux) => Math.abs(ux - x) > 130);
  const sitters = chars.filter((c) => c.motion === 'sit');
  const explicitChair = (us.props ?? []).some((p) => p.id === CHAIR);
  for (const p of us.props ?? []) {
    if (!p.id || !ex.props[p.id]) continue;
    const info = ex.props[p.id], c0 = chars[0];
    let x, layer = info.layer, flip = false;
    if (p.staging === 'behind' && c0) { x = c0.x + (c0.flip ? -90 : 90); layer = 'front'; }
    else if (p.id === CHAIR && sitters.length) { x = sitters[0].x; flip = sitters[0].flip; }
    else {
      const hint = info.hints.find((h) => anchors[h] && free(anchors[h][0]));
      x = hint ? anchors[hint][0] : (SLOTS.find((sx) => free(sx)) ?? SLOTS[out.length % SLOTS.length]);
    }
    used.push(x);
    out.push({ key: `prop:${p.id}`, asset_id: p.id, name: p.name, x: Math.round(x), layer, flip, state: p.state ?? 'default', changes: p.changes ?? [], implied: false });
  }
  if (sitters.length && !explicitChair && ex.props[CHAIR]) out.push({ key: `prop:${CHAIR}:implied`, asset_id: CHAIR, name: 'Kursi (tersirat dari tokoh yang duduk)', x: Math.round(sitters[0].x), layer: 'back', flip: sitters[0].flip, state: 'default', changes: [], implied: true });
  return out;
}

/** Aset kelompok → beberapa tokoh anggota (jarak 105 px, fase gerak berbeda); aset biasa → dirinya sendiri. */
export function expandGroup(c, extras) {
  const m = extras?.groups?.[c.asset_id];
  if (!m) return [c];
  const sp = 105, x0 = c.x - ((m.length - 1) * sp) / 2;
  return m.map((id, i) => ({ ...c, key: `${c.key}#${i + 1}`, group_of: c.key, name: `${c.name} ${i + 1}`, asset_id: id, x: Math.round(Math.min(1800, Math.max(120, x0 + i * sp))), phase: Math.round(i * 0.37 * 100) / 100 }));
}

/** Buat storyboard dari Story Understanding Data. extras (opsional, dari extrasFrom) → penempatan properti. */
export function createStoryboard(u, extras = null) {
  const scenes = u.scenes.map((s) => {
    const n = s.characters.length, xs = layout(n);
    const reveal = n === 1 && s.boundary_reasons.includes('supernatural_intro');
    const shot = s.camera.shots[0];
    const notes = [];
    if (!s.location.id) notes.push('Lokasi belum disebut di naskah: pilih lokasi.');
    if (s.time_of_day !== 'malam' && s.time_of_day !== 'tengah-malam') notes.push(`Waktu "${s.time_of_day}": library baru punya lokasi versi malam.`);
    for (const a of s.actions) if (!a.supported) notes.push(`Gerakan "${a.label}" belum tersedia; ditampilkan idle.`);
    for (const p of s.props) if (!p.available) notes.push(`Properti "${p.name}" belum ada di library; tidak ditampilkan.`);
    for (const e of s.effects_missing) notes.push(`Efek "${e.name}" belum ada di library.`);
    const chars0 = s.characters.map((c, i) => ({ key: c.key, name: c.name, asset_id: c.asset_id, x: reveal ? 1300 : xs[i], flip: reveal ? true : i > 0, motion: pickMotion(s.actions, c.key), auto_motion: pickMotion(s.actions, c.key) }));
    const chars = chars0.flatMap((c) => expandGroup(c, extras));
    const props = placeProps(s, chars0, extras, s.location.id);
    if (props.some((p) => p.implied)) notes.push('Kursi ditambahkan otomatis karena tokoh duduk; hapus atau ganti lewat naskah bila tidak diinginkan.');
    return {
      scene_id: s.scene_id, index: s.index, narration: s.narration, start: s.start, end: s.end, duration: s.duration,
      location_id: s.location.id, time_of_day: s.time_of_day, fog_density: s.environment.fog_density, dark: s.environment.dark,
      characters: chars, props, effects: (s.effects ?? []).map((e) => e.id),
      camera: { preset: shot.preset, follow: shot.follow ?? null }, transition_in: s.transition_in, notes,
    };
  });
  return { schema_version: 1, source_duration: u.duration, scenes: recalc(scenes) };
}

/** Kuantisasi durasi scene ke kelipatan frame agar jumlah frame tiap scene tidak bergantung pada scene lain
 *  (membuat cache klip per scene stabil). Selisih maksimal setengah frame per scene. */
export function quantizeToFps(sb, fps) {
  return { ...sb, scenes: recalc(sb.scenes.map((s) => ({ ...s, duration: Math.max(1, Math.round(s.duration * fps)) / fps }))) };
}

export function makeLib(library, MOTIONS) {
  return { propIds: new Set((library.props ?? []).map((p) => p.id)), characterIds: new Set(library.characters.map((c) => c.id)), locationIds: new Set(library.environments.map((l) => l.id)),
    presets: Object.fromEntries(library.camera_presets.map((p) => [p.id, p.params])), motionKeys: new Set(Object.keys(MOTIONS)) };
}

export function validateStoryboard(sb, lib) {
  const e = [];
  if (!sb || sb.schema_version !== 1 || !Array.isArray(sb.scenes) || !sb.scenes.length) return ['storyboard kosong atau schema_version salah'];
  const seen = new Set();
  sb.scenes.forEach((s, i) => {
    const at = s.scene_id;
    if (seen.has(at)) e.push(`${at}: scene_id duplikat`); seen.add(at);
    if (s.index !== i + 1) e.push(`${at}: index tidak berurutan`);
    if (!(s.duration > 0)) e.push(`${at}: durasi harus > 0`);
    if (Math.abs(s.end - s.start - s.duration) > 0.011) e.push(`${at}: durasi tidak konsisten`);
    if (i && Math.abs(s.start - sb.scenes[i - 1].end) > 0.011) e.push(`${at}: tidak menyambung`);
    if (s.location_id !== null && !lib.locationIds.has(s.location_id)) e.push(`${at}: lokasi ${s.location_id} tidak ada`);
    if (!lib.presets[s.camera.preset]) e.push(`${at}: preset kamera ${s.camera.preset} tidak ada`);
    for (const p of s.props ?? []) {
      if (lib.propIds && !lib.propIds.has(p.asset_id)) e.push(`${at}: properti ${p.asset_id} tidak ada`);
      if (!(p.x >= 0 && p.x <= CANVAS.w)) e.push(`${at}: posisi properti ${p.key} di luar kanvas`);
    }
    for (const c of s.characters) {
      if (!lib.characterIds.has(c.asset_id)) e.push(`${at}: aset ${c.asset_id} tidak ada`);
      if (!lib.motionKeys.has(c.motion)) e.push(`${at}: motion ${c.motion} tidak ada`);
      if (!(c.x >= 0 && c.x <= CANVAS.w)) e.push(`${at}: posisi ${c.key} di luar kanvas`);
    }
  });
  return e;
}

const upd = (sb, i, fn) => {
  if (!(i >= 0 && i < sb.scenes.length)) throw new Error(`Scene ${i} tidak ada`);
  return { ...sb, scenes: recalc(sb.scenes.map((s, k) => (k === i ? fn(s) : s))) };
};
const mustChar = (s, key) => { const c = s.characters.find((x) => x.key === key); if (!c) throw new Error(`Karakter ${key} tidak ada di ${s.scene_id}`); return c; };

export function setLocation(sb, i, id, lib) { if (id !== null && !lib.locationIds.has(id)) throw new Error(`Lokasi ${id} tidak ada`); return upd(sb, i, (s) => ({ ...s, location_id: id })); }
export function setCharacterAsset(sb, i, key, assetId, lib) {
  if (!lib.characterIds.has(assetId)) throw new Error(`Aset karakter ${assetId} tidak ada`);
  return upd(sb, i, (s) => { mustChar(s, key); return { ...s, characters: s.characters.map((c) => (c.key === key ? { ...c, asset_id: assetId } : c)) }; });
}
export function setMotion(sb, i, key, motion, lib) {
  if (!lib.motionKeys.has(motion)) throw new Error(`Motion ${motion} tidak ada`);
  return upd(sb, i, (s) => { mustChar(s, key); return { ...s, characters: s.characters.map((c) => (c.key === key ? { ...c, motion } : c)) }; });
}
export function setCamera(sb, i, preset, lib) {
  if (!lib.presets[preset]) throw new Error(`Preset kamera ${preset} tidak ada`);
  return upd(sb, i, (s) => ({ ...s, camera: { ...s.camera, preset } }));
}
export function setDuration(sb, i, sec) {
  if (!(sec >= 0.5 && sec <= 120)) throw new Error('Durasi harus antara 0,5 dan 120 detik');
  return upd(sb, i, (s) => ({ ...s, duration: sec }));
}
export function moveScene(sb, from, to) {
  const n = sb.scenes.length;
  if (!(from >= 0 && from < n && to >= 0 && to < n)) throw new Error('Posisi scene di luar jangkauan');
  const arr = [...sb.scenes]; const [m] = arr.splice(from, 1); arr.splice(to, 0, m);
  return { ...sb, scenes: recalc(arr) };
}
export function deleteScene(sb, i) {
  if (sb.scenes.length <= 1) throw new Error('Storyboard harus punya minimal satu scene');
  return { ...sb, scenes: recalc(sb.scenes.filter((_, k) => k !== i)) };
}

/** Hash isi yang memengaruhi gambar. Durasi dan urutan tidak memengaruhi, jadi tidak memicu render ulang. */
export const sceneHash = (s) => JSON.stringify([s.scene_id, s.location_id, s.fog_density, s.dark, s.characters, s.props ?? [], s.effects ?? [], s.camera]);

function cameraBox(s, ctx, actors) {
  const p = ctx.lib.presets[s.camera.preset] ?? {};
  const z = p.zoom ? p.zoom[1] : 1, pan = p.pan ?? [0, 0], w = CANVAS.w / z, h = CANVAS.h / z;
  const f = actors.find((a) => a.key === s.camera.follow);
  let cx = f ? f.x : actors.length && z > 1 ? actors.reduce((n, a) => n + a.x, 0) / actors.length : CANVAS.w / 2;
  const cy = z > 1 ? 640 : CANVAS.h / 2;
  cx += pan[0] * (z > 1 ? 1 : 0.5);
  const x = Math.max(0, Math.min(CANVAS.w - w, cx - w / 2)), y = Math.max(0, Math.min(CANVAS.h - h, cy + pan[1] * 0.5 - h / 2));
  return [r2(x), r2(y), r2(w), r2(h)];
}

export function renderScene(s, ctx) {
  const { assets, deps } = ctx, loc = s.location_id ? assets.locations[s.location_id] : null, pre = `${s.scene_id}-`;
  const scope = (m) => m.replace(/id="([^"]+)"/g, `id="${pre}$1"`).replace(/url\(#([^)]+)\)/g, `url(#${pre}$1)`);
  let body = '', box = [0, 0, CANVAS.w, CANVAS.h];
  if (!loc) {
    body = '<rect width="1920" height="1080" fill="#120b07"/><text x="960" y="540" fill="#e9d9bd" font-size="48" text-anchor="middle" font-family="sans-serif">Pilih lokasi untuk scene ini</text>';
  } else {
    const L = loc.layers, gy = loc.meta.ground_y, sc = loc.meta.character_scale;
    const actors = s.characters.map((c) => {
      const rig = assets.rigs[c.asset_id], m = deps.MOTIONS[c.motion], speed = rig.style.speed || 1;
      const sample = deps.samplePose(c.motion, (KEY_U[c.motion] ?? 0) * m.duration / speed, rig.style);
      const fx = c.flip ? -1 : 1;
      return { key: c.key, x: c.x, svg: `<g transform="translate(${c.x} ${gy}) scale(${r2(sc * fx)} ${sc}) translate(0 ${-rig.metrics.restFootY})">${deps.renderActorGroup(rig, sample)}</g>` };
    });
    const propSvg = (layerName) => (s.props ?? []).filter((p) => p.layer === layerName && assets.props?.[p.asset_id]).map((p) => deps.renderProp(assets.props[p.asset_id], p.state ?? 'default', { x: p.x, y: gy, scale: sc, flip: p.flip })).join('');
    box = cameraBox(s, ctx, actors);
    const fogOp = s.fog_density == null ? 0.7 : Math.min(1, s.fog_density / 0.8);
    body = scope(L.sky) + scope(L.distant) + scope(L.background) + scope(L.main) + propSvg('back') + actors.map((a) => a.svg).join('') + propSvg('front') + scope(L.foreground)
      + `<g opacity="${r2(fogOp)}">${scope(L.fog)}</g>` + scope(L.lighting) + (deps.renderEffect ? (s.effects ?? []).map((id) => scope(deps.renderEffect(id, 1.0))).join('') : '') + (s.dark ? '<rect width="1920" height="1080" fill="#000" fill-opacity="0.25"/>' : '') + scope(L.shadow);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box.join(' ')}" width="1920" height="1080">${body}</svg>`;
}

/** Render semua scene; hanya scene yang hash-nya belum ada di cache yang dirender ulang. */
export function renderAll(sb, ctx) {
  const rendered = [];
  const frames = sb.scenes.map((s) => {
    const h = sceneHash(s);
    if (!ctx.cache.has(h)) { ctx.cache.set(h, renderScene(s, ctx)); rendered.push(s.scene_id); }
    return ctx.cache.get(h);
  });
  return { frames, rendered };
}
