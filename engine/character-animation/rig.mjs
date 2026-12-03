// Rig 2D: forward kinematics, grounding, dan render SVG.
// Murni (tanpa import) supaya bisa dipakai di Node dan di browser (preview).
export const REQUIRED_BONES = ['hips', 'torso', 'neck', 'head', 'armU_far', 'armL_far', 'armU_near', 'armL_near',
  'thigh_far', 'shin_far', 'thigh_near', 'shin_near'];

const IDENT = [1, 0, 0, 1, 0, 0];
const f2 = (n) => Math.round(n * 100) / 100;

export function mul(m, n) {
  return [
    m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1],
    m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3],
    m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5],
  ];
}

export function localMatrix(offset, deg, sx = 1, sy = 1) {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return mul([1, 0, 0, 1, offset[0], offset[1]], mul([c, s, -s, c, 0, 0], [sx, 0, 0, sy, 0, 0]));
}

export function pointOf(m, p) {
  return [m[0] * p[0] + m[2] * p[1] + m[4], m[1] * p[0] + m[3] * p[1] + m[5]];
}

/** Hitung matriks dunia tiap tulang. dy = geseran vertikal akar. */
export function solveFK(rig, sample = {}, dy = 0) {
  const angles = sample.angles ?? {}, scales = sample.scales ?? {}, root = sample.root ?? [0, 0];
  const byId = Object.fromEntries(rig.bones.map((b) => [b.id, b]));
  const world = {};
  const visit = (id) => {
    if (world[id]) return world[id];
    const b = byId[id];
    const parent = b.parent ? visit(b.parent) : IDENT;
    const off = b.parent ? b.offset : [b.offset[0] + root[0], b.offset[1] + root[1] + dy];
    const sc = scales[id] ?? [1, 1];
    world[id] = mul(parent, localMatrix(off, angles[id] ?? 0, sc[0], sc[1]));
    return world[id];
  };
  rig.bones.forEach((b) => visit(b.id));
  return world;
}

const lowest = (rig, world) => Math.max(...rig.ground.map((g) => pointOf(world[g.bone], g.p)[1]));

/** Posisi y (pose diam) titik kontak terendah. */
export function restFootY(rig) { return lowest(rig, solveFK(rig, {})); }

/** Geseran vertikal agar titik kontak terendah menyentuh tanah. */
export function groundOffset(rig, sample) {
  return restFootY(rig) - lowest(rig, solveFK(rig, sample));
}

/** Titik-titik tubuh (pinggul, lutut, kaki, siku, tangan, kepala, bahu) untuk grounding seluruh tubuh (duduk, jatuh, merangkak). */
export function bodyPoints(rig) {
  const m = rig.metrics, hw = m.hipW ?? 10, hr = m.headR ?? 12, ft = (rig.ground[0]?.p ?? [4, 45]);
  return [
    { bone: 'hips', p: [0, hw * 0.75] }, { bone: 'hips', p: [-hw, 0] }, { bone: 'hips', p: [hw, 0] },
    ...['near', 'far'].flatMap((s) => [
      { bone: `shin_${s}`, p: [0, 0] }, { bone: `shin_${s}`, p: [ft[0], m.leg ? m.leg / 2 + 5 : 45] },
      { bone: `armL_${s}`, p: [0, 0] }, { bone: `armL_${s}`, p: [0, (m.lowerArm ?? 28) + 3] }, { bone: `armU_${s}`, p: [0, 0] },
    ]),
    ...[-1, 1].flatMap((k) => [{ bone: 'torso', p: [k * (m.shoulderW ?? 12), -(m.torsoLen ?? 48) * 0.9] }, { bone: 'torso', p: [k * (m.shoulderW ?? 12) * 0.8, -(m.torsoLen ?? 48) * 0.5] }]),
    { bone: 'head', p: [0, -hr * 0.95 + hr] }, { bone: 'head', p: [0, -hr * 0.95 - hr] },
  ];
}
// Titik kaki sesungguhnya: ujung shin (rig.ground) — digabung agar pose berdiri identik dengan mode 'fix'.
const lowestBody = (rig, world) => Math.max(lowest(rig, world), ...bodyPoints(rig).map((g) => pointOf(world[g.bone], g.p)[1]));

export function poseWorld(rig, sample = {}) {
  const unit = rig.metrics.leg / 80, mode = sample.ground ?? 'fix';
  const dy = mode === 'fix'
    ? groundOffset(rig, sample) - (sample.air ?? 0) * unit
    : mode === 'body' ? restFootY(rig) - lowestBody(rig, solveFK(rig, sample)) - (sample.air ?? 0) * unit
    : (sample.rootY ?? 0) * unit;
  return { world: solveFK(rig, sample, dy), dy };
}

const fillOf = (rig, t) => rig.palette[t] ?? t;

export function renderActorGroup(rig, sample = {}) {
  const { world } = poseWorld(rig, sample);
  return [...rig.draw].sort((a, b) => a.z - b.z).map((it) => {
    const m = world[it.bone];
    const paths = it.paths.map((p) =>
      `<path d="${p.d}" fill="${fillOf(rig, p.fill ?? 'near')}"${p.opacity != null ? ` fill-opacity="${p.opacity}"` : ''}/>`).join('');
    return `<g transform="matrix(${m.map(f2).join(' ')})">${paths}</g>`;
  }).join('');
}

/** Render satu frame SVG. actors: [{rig, sample, x, scale, flip}] */
export function renderFrameSvg({ width = 1920, height = 1080, background = '#1b120b', ground = true, groundY = null, actors = [], extra = '' }) {
  const gy = groundY ?? Math.round(height * 0.82);
  const bg = background ? `<rect width="${width}" height="${height}" fill="${background}"/>` : '';
  const gr = background && ground ? `<rect y="${gy}" width="${width}" height="${height - gy}" fill="#0d0805"/>` : '';
  const body = actors.map((a) => {
    const s = a.scale ?? 1, fx = a.flip ? -1 : 1;
    return `<g transform="translate(${f2(a.x)} ${f2(gy)}) scale(${f2(s * fx)} ${f2(s)}) translate(0 ${f2(-a.rig.metrics.restFootY)})">${renderActorGroup(a.rig, a.sample)}</g>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">${bg}${gr}${extra}${body}</svg>`;
}

export function validateRig(rig) {
  const e = [];
  if (!rig || typeof rig !== 'object') return ['rig bukan objek'];
  if (typeof rig.id !== 'string') e.push('id rig tidak ada');
  if (!Array.isArray(rig.bones)) return [...e, 'bones harus array'];
  const ids = rig.bones.map((b) => b?.id);
  if (new Set(ids).size !== ids.length) e.push('id tulang duplikat');
  for (const req of REQUIRED_BONES) if (!ids.includes(req)) e.push(`tulang wajib "${req}" tidak ada`);
  const roots = rig.bones.filter((b) => !b.parent);
  if (roots.length !== 1) e.push('harus tepat satu tulang akar');
  for (const b of rig.bones) {
    if (b.parent && !ids.includes(b.parent)) e.push(`tulang "${b.id}" punya parent tidak dikenal "${b.parent}"`);
    if (!Array.isArray(b.offset) || b.offset.length !== 2 || b.offset.some((n) => typeof n !== 'number' || !Number.isFinite(n))) e.push(`offset tulang "${b.id}" tidak valid`);
  }
  for (const b of rig.bones) { // deteksi siklus
    let cur = b, depth = 0;
    while (cur?.parent && depth++ < 100) cur = rig.bones.find((x) => x.id === cur.parent);
    if (depth >= 100) { e.push(`siklus parent pada "${b.id}"`); break; }
  }
  if (!Array.isArray(rig.draw) || !rig.draw.length) e.push('draw harus array tidak kosong');
  else rig.draw.forEach((it, i) => {
    if (!ids.includes(it.bone)) e.push(`draw[${i}] merujuk tulang tidak dikenal "${it.bone}"`);
    if (typeof it.z !== 'number') e.push(`draw[${i}] tanpa z`);
    if (!Array.isArray(it.paths) || !it.paths.length) e.push(`draw[${i}] tanpa path`);
    else for (const p of it.paths) if (typeof p.d !== 'string' || !p.d || /NaN|undefined|Infinity/.test(p.d)) e.push(`draw[${i}] punya path rusak`);
  });
  if (!Array.isArray(rig.ground) || !rig.ground.length) e.push('ground harus array tidak kosong');
  else for (const g of rig.ground) if (!ids.includes(g.bone) || !Array.isArray(g.p) || g.p.length !== 2) e.push('titik ground tidak valid');
  if (!rig.palette?.near || !rig.palette?.far) e.push('palette.near dan palette.far wajib');
  if (typeof rig.metrics?.leg !== 'number' || typeof rig.metrics?.restFootY !== 'number') e.push('metrics.leg dan metrics.restFootY wajib');
  return e;
}
