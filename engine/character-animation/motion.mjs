// Motion library: sampel pose per waktu. Murni (tanpa import). Sudut dalam derajat SVG,
// karakter menghadap kanan. Positif = searah jarum jam. Paha ke depan = negatif, lutut menekuk ke belakang = positif.
export const STATES = ['IDLE', 'WALK', 'RUN', 'SPRINT', 'SNEAK', 'CRAWL', 'JUMP', 'FALL', 'SIT', 'STAND', 'TURN',
  'LOOK', 'FEAR', 'ATTACK', 'INTERACT', 'FLOAT', 'DISAPPEAR'];

const WALK_PH = ['contact', 'down', 'passing', 'up'];
const RUN_PH = ['anticipation', 'stride', 'airborne', 'landing', 'recovery'];

export const MOTIONS = {
  idle: { label: 'Idle', category: 'basic', state: 'IDLE', loop: true, duration: 3, phases: ['inhale', 'exhale'] },
  walk: { label: 'Berjalan', category: 'basic', state: 'WALK', loop: true, duration: 1, phases: WALK_PH },
  walk_slow: { label: 'Berjalan perlahan', category: 'basic', state: 'WALK', loop: true, duration: 1.5, phases: WALK_PH },
  sneak: { label: 'Mengendap-endap', category: 'basic', state: 'SNEAK', loop: true, duration: 1.6, phases: WALK_PH },
  run: { label: 'Berlari', category: 'basic', state: 'RUN', loop: true, duration: 0.64, phases: RUN_PH },
  sprint: { label: 'Berlari kencang', category: 'basic', state: 'SPRINT', loop: true, duration: 0.5, phases: RUN_PH },
  look_back: { label: 'Menengok ke belakang', category: 'basic', state: 'LOOK', loop: false, duration: 1.8, phases: ['turn', 'hold', 'return'] },
  fear: { label: 'Ketakutan', category: 'basic', state: 'FEAR', loop: true, duration: 0.7, phases: ['tremble'] },
  float: { label: 'Melayang', category: 'supernatural', state: 'FLOAT', loop: true, duration: 2.4, phases: ['ascend', 'descend'] },
  hop: { label: 'Melompat (pocong)', category: 'supernatural', state: 'FLOAT', loop: true, duration: 1.1, phases: ['crouch', 'launch', 'airborne', 'land'] },
};

const TAU = Math.PI * 2;
const wrap = (u) => ((u % 1) + 1) % 1;
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const sstep = (a, b, x) => { const k = clamp01((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const phaseOf = (names, x) => names[Math.floor(wrap(x) * names.length)];

/** Spline Catmull-Rom periodik melalui nilai kunci. u dalam siklus. */
function cyc(vals, u) {
  const n = vals.length, p = wrap(u) * n, i = Math.floor(p), t = p - i;
  const p0 = vals[(i + n - 1) % n], p1 = vals[i % n], p2 = vals[(i + 1) % n], p3 = vals[(i + 2) % n];
  return 0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t);
}
const half = (vals, u) => cyc(vals, wrap(u) * 2); // periode setengah siklus

// Lintasan satu kaki (near) sepanjang siklus penuh; kaki far = lintasan yang sama bergeser setengah siklus.
const LOCO = {
  walk: { // 8 kunci: contact, down, passing, up, lalu kaki berikutnya
    T: [-28, -18, -2, 16, 20, 24, -10, -22], S: [4, 16, 6, 10, 10, 28, 50, 34],
    torso: [3, 4, 3, 2], head: [0, 1, 0, -1], air: [0, 0, 0, 0], gain: -0.75, bend: -10, names: WALK_PH, travel: 100,
  },
  run: { // 10 kunci: anticipation, stride, airborne, landing, recovery, lalu kaki berikutnya
    T: [5, 40, 38, 20, -30, -45, -48, -50, -40, -12], S: [30, 8, 70, 100, 95, 45, 20, 15, 22, 50],
    torso: [12, 15, 15, 14, 12], head: [-4, -4, -4, -4, -4], air: [0, 2, 10, 1, 0], gain: -1.1, bend: -85, names: RUN_PH, travel: 260,
  },
};

const MODS = {
  walk: { base: 'walk' },
  walk_slow: { base: 'walk', ampT: 0.8, ampArm: 0.8, baseTorso: 6, baseHead: -3, travel: 55 },
  sneak: { base: 'walk', ampT: 0.6, ampArm: 0.5, baseT: -18, baseS: 34, baseTorso: 20, baseHead: -14, travel: 45 },
  run: { base: 'run' },
  sprint: { base: 'run', ampT: 1.15, baseTorso: 6, airMul: 1.25, travel: 380 },
};

function locomote(mod, u, st) {
  const c = LOCO[mod.base], amp = (mod.ampT ?? 1) * st.stride;
  const tN = cyc(c.T, u) * amp, tF = cyc(c.T, u + 0.5) * amp;
  const sN = cyc(c.S, u) * amp, sF = cyc(c.S, u + 0.5) * amp;
  const bt = mod.baseT ?? 0, bs = mod.baseS ?? 0, sw = st.armSwing * (mod.ampArm ?? 1);
  return {
    angles: {
      thigh_near: bt + tN, thigh_far: bt + tF, shin_near: bs + sN, shin_far: bs + sF,
      armU_near: c.gain * tN * sw, armU_far: c.gain * tF * sw, armL_near: c.bend, armL_far: c.bend,
      torso: half(c.torso, u) + (mod.baseTorso ?? 0), head: half(c.head, u) + (mod.baseHead ?? 0),
    },
    air: Math.max(0, half(c.air, u) * (mod.airMul ?? 1)), ground: 'fix',
    phase: phaseOf(c.names, wrap(u) * 2), travel: (mod.travel ?? c.travel) * st.stride * st.speed,
  };
}

const FNS = {
  idle: (u) => ({
    angles: {
      torso: Math.sin(u * TAU) * 1.2, head: Math.sin(u * TAU + 0.8), armU_near: 5 + Math.sin(u * TAU + 0.3) * 1.2,
      armU_far: 3 + Math.sin(u * TAU + 0.5) * 1.2, armL_near: -6, armL_far: -6, thigh_near: 1, thigh_far: -1,
    },
    ground: 'fix', phase: phaseOf(['inhale', 'exhale'], u), travel: 0,
  }),
  look_back: (u) => {
    const s = sstep(0.15, 0.4, u) - sstep(0.7, 0.95, u);
    return {
      angles: { torso: -4 * s, armU_near: 5, armU_far: 3, armL_near: -6, armL_far: -6 },
      scales: { head: [Math.cos(Math.PI * s), 1] }, ground: 'fix',
      phase: u < 0.4 ? 'turn' : u < 0.7 ? 'hold' : 'return', travel: 0,
    };
  },
  fear: (u) => {
    const tr = (ph) => Math.sin(TAU * 10 * u + ph) * 2.2;
    return {
      angles: {
        thigh_near: -14 + tr(0) * 0.3, thigh_far: -8, shin_near: 32, shin_far: 26, torso: -6 + tr(1), head: -8 + tr(2),
        armU_near: -75 + tr(3), armL_near: -70 + tr(4), armU_far: -55 + tr(5), armL_far: -60 + tr(6),
      },
      ground: 'fix', phase: 'tremble', travel: 0,
    };
  },
  float: (u) => {
    const s = Math.sin(u * TAU);
    return {
      angles: {
        thigh_near: 4 + s * 3, thigh_far: -2 - s * 3, shin_near: 10 + s * 4, shin_far: 14 - s * 4, torso: 2 + s * 1.5,
        head: s * 1.5, armU_near: 16 + s * 4, armU_far: 10 - s * 4, armL_near: -18, armL_far: -14,
      },
      rootY: -(14 + 3 * s), ground: 'free', phase: Math.cos(u * TAU) > 0 ? 'ascend' : 'descend', travel: 30,
    };
  },
  hop: (u) => {
    const x = wrap(u);
    let air = 0, torso, phase;
    if (x < 0.2) { phase = 'crouch'; torso = 8 * sstep(0, 0.2, x); }
    else if (x < 0.35) { phase = 'launch'; torso = 8 - 14 * sstep(0.2, 0.35, x); }
    else if (x < 0.8) { phase = 'airborne'; const k = (x - 0.35) / 0.45; air = 16 * Math.sin(Math.PI * k); torso = -6 + 10 * k; }
    else { phase = 'land'; torso = 4 * (1 - sstep(0.8, 1, x)); }
    return { angles: { torso, armU_near: 8, armU_far: 8, armL_near: -6, armL_far: -6 }, air, ground: 'fix', phase, travel: 60 };
  },
};

export const DEFAULT_STYLE = { speed: 1, stride: 1, armSwing: 1, lean: 0, hunch: 0 };

/** Sampel pose gerakan `name` pada waktu t (detik), dipersonalisasi oleh style karakter. */
export function samplePose(name, t, style = {}) {
  const m = MOTIONS[name];
  if (!m) throw new Error(`Motion tidak dikenal: ${name}`);
  const st = { ...DEFAULT_STYLE, ...style };
  const u = m.loop ? (t * st.speed) / m.duration : clamp01((t * st.speed) / m.duration);
  const raw = MODS[name] ? locomote(MODS[name], u, st) : FNS[name](u);
  const a = { ...raw.angles };
  a.torso = (a.torso ?? 0) + st.lean + st.hunch * 0.6;
  a.neck = (a.neck ?? 0) + st.hunch * 0.5;
  a.head = (a.head ?? 0) - st.hunch * 0.3;
  return {
    motion: name, t, u, phase: raw.phase, angles: a, scales: raw.scales ?? {}, air: raw.air ?? 0,
    rootY: raw.rootY ?? 0, ground: raw.ground ?? 'fix', travel: raw.travel ?? 0, root: [0, 0],
  };
}
