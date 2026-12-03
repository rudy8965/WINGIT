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


// ---- Batch 2: 20 gerakan tambahan (duduk, jatuh, merangkak, interaksi, supernatural) ----
const BASE = { torso: 0, head: 0, armU_near: 5, armU_far: 3, armL_near: -6, armL_far: -6, thigh_near: 1, thigh_far: -1, shin_near: 0, shin_far: 0 };
const lerp = (a, b, t) => a + (b - a) * t;
const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return (x - Math.floor(x)) * 2 - 1; }; // deterministik, -1..1
const ph = (u, list) => (list.find(([thr]) => u < thr) ?? list[list.length - 1])[1];
/** Interpolasi keyframe: frames = [[t, {tulang: sudut}], ...] (t naik, 0..1). Tulang yang tak disebut mengikuti BASE. */
function K(u, frames) {
  const x = clamp01(u);
  let i = 0; while (i < frames.length - 2 && x > frames[i + 1][0]) i++;
  const [t0, a] = frames[i], [t1, b] = frames[i + 1], w = t1 === t0 ? 1 : sstep(t0, t1, x);
  const out = {};
  for (const k of new Set([...Object.keys(BASE), ...Object.keys(a), ...Object.keys(b)])) out[k] = lerp(a[k] ?? BASE[k] ?? 0, b[k] ?? BASE[k] ?? 0, w);
  return out;
}
const SIT = { thigh_near: -90, thigh_far: -88, shin_near: 90, shin_far: 90, torso: 2, armU_near: -22, armU_far: -18, armL_near: -62, armL_far: -60, head: 2 };
const FLOOR = { thigh_near: -86, thigh_far: -84, shin_near: 6, shin_far: 14, torso: 2, armU_near: -22, armU_far: -16, armL_near: -48, armL_far: -40, head: 4 };
const KNEEL = { thigh_near: -4, thigh_far: -2, shin_near: 88, shin_far: 90, torso: 2, armU_near: -20, armU_far: -16, armL_near: -66, armL_far: -62, head: 10 };
const LIE = { hips: 88, torso: 0, head: -12, thigh_near: 2, thigh_far: 5, shin_near: 6, shin_far: 10, armU_near: -170, armU_far: -164, armL_near: -8, armL_far: -12 };
const CROUCH = { torso: 38, head: -18, thigh_near: -48, thigh_far: -40, shin_near: 58, shin_far: 50, armU_near: -38, armU_far: -34, armL_near: -8, armL_far: -8 };

Object.assign(MOTIONS, {
  sit: { label: 'Duduk di kursi', category: 'basic', state: 'SIT', loop: false, duration: 1.1, phases: ['lower', 'seated'] },
  sit_floor: { label: 'Duduk di lantai', category: 'basic', state: 'SIT', loop: false, duration: 1.3, phases: ['lower', 'seated'] },
  stand_up: { label: 'Berdiri', category: 'basic', state: 'STAND', loop: false, duration: 1.0, phases: ['lean', 'rise', 'settle'] },
  kneel: { label: 'Berlutut', category: 'basic', state: 'SIT', loop: false, duration: 1.2, phases: ['lower', 'kneeling'] },
  fall: { label: 'Jatuh', category: 'basic', state: 'FALL', loop: false, duration: 1.1, phases: ['stumble', 'fall', 'impact'] },
  get_up: { label: 'Bangkit dari jatuh', category: 'basic', state: 'STAND', loop: false, duration: 1.8, phases: ['push', 'rise', 'stand'] },
  crawl: { label: 'Merangkak', category: 'basic', state: 'CRAWL', loop: true, duration: 1.4, phases: ['reach', 'pull'] },
  point: { label: 'Menunjuk', category: 'basic', state: 'INTERACT', loop: false, duration: 1.2, phases: ['raise', 'hold'] },
  raise_hand: { label: 'Mengangkat tangan', category: 'basic', state: 'INTERACT', loop: false, duration: 1.3, phases: ['raise', 'hold'] },
  pickup: { label: 'Mengambil benda', category: 'basic', state: 'INTERACT', loop: false, duration: 1.8, phases: ['bend', 'grasp', 'rise'] },
  door_open: { label: 'Membuka pintu', category: 'basic', state: 'INTERACT', loop: false, duration: 1.6, phases: ['reach', 'pull', 'release'] },
  door_close: { label: 'Menutup pintu', category: 'basic', state: 'INTERACT', loop: false, duration: 1.6, phases: ['reach', 'push', 'release'] },
  surprise: { label: 'Terkejut', category: 'basic', state: 'FEAR', loop: false, duration: 0.9, phases: ['startle', 'recoil'] },
  look_up: { label: 'Menengadah', category: 'basic', state: 'LOOK', loop: false, duration: 1.6, phases: ['tilt', 'hold'] },
  look_down: { label: 'Menunduk', category: 'basic', state: 'LOOK', loop: false, duration: 1.6, phases: ['tilt', 'hold'] },
  walk_back: { label: 'Mundur', category: 'basic', state: 'WALK', loop: true, duration: 1.3, phases: WALK_PH },
  glide: { label: 'Meluncur', category: 'supernatural', state: 'FLOAT', loop: true, duration: 3, phases: ['sway-in', 'sway-out'] },
  head_spin: { label: 'Kepala berputar', category: 'supernatural', state: 'LOOK', loop: false, duration: 2.4, phases: ['still', 'spin', 'settle'] },
  twitch: { label: 'Tubuh tersentak-sentak', category: 'supernatural', state: 'FEAR', loop: true, duration: 1.2, phases: ['jerk'] },
  creep: { label: 'Merayap', category: 'supernatural', state: 'CRAWL', loop: true, duration: 2.2, phases: ['reach', 'drag'] },
});

Object.assign(FNS, {
  sit: (u) => ({
    angles: K(u, [[0, {}], [0.3, { ...CROUCH, torso: 18, head: -6 }], [0.7, { ...SIT, torso: 8 }], [1, SIT]]),
    ground: 'fix', phase: ph(u, [[0.7, 'lower'], [1.01, 'seated']]), travel: 0,
  }),
  sit_floor: (u) => ({
    angles: K(u, [[0, {}], [0.3, { ...CROUCH, torso: 22 }], [0.65, { ...FLOOR, torso: 14, thigh_near: -50, shin_near: 60, thigh_far: -45, shin_far: 56 }], [1, FLOOR]]),
    ground: 'body', phase: ph(u, [[0.65, 'lower'], [1.01, 'seated']]), travel: 0,
  }),
  stand_up: (u) => ({
    angles: K(u, [[0, SIT], [0.35, { ...CROUCH, torso: 26, thigh_near: -70, thigh_far: -66, shin_near: 76, shin_far: 74 }], [0.75, { torso: 8, thigh_near: -12, shin_near: 16, thigh_far: -8, shin_far: 12 }], [1, {}]]),
    ground: 'fix', phase: ph(u, [[0.35, 'lean'], [0.75, 'rise'], [1.01, 'settle']]), travel: 0,
  }),
  kneel: (u) => ({
    angles: K(u, [[0, {}], [0.4, { ...CROUCH, torso: 14, thigh_near: -35, shin_near: 80, thigh_far: -30, shin_far: 80 }], [1, KNEEL]]),
    ground: 'fix', phase: ph(u, [[0.7, 'lower'], [1.01, 'kneeling']]), travel: 0,
  }),
  fall: (u) => ({
    angles: K(u, [[0, {}], [0.25, { hips: 14, torso: 10, thigh_near: -25, thigh_far: 10, shin_near: 20, shin_far: 30, armU_near: -80, armU_far: -70, armL_near: -20, armL_far: -20 }],
      [0.55, { hips: 55, torso: 6, thigh_near: -20, thigh_far: 15, shin_near: 40, shin_far: 35, armU_near: -100, armU_far: -95, armL_near: -10, armL_far: -10 }], [0.8, { ...LIE, hips: 86 }], [1, LIE]]),
    ground: 'body', phase: ph(u, [[0.25, 'stumble'], [0.8, 'fall'], [1.01, 'impact']]), travel: 0,
  }),
  get_up: (u) => ({
    angles: K(u, [[0, LIE], [0.3, { ...LIE, hips: 68, armU_near: -68, armU_far: -64, armL_near: -4, armL_far: -4, head: -20, thigh_near: 8, shin_near: 30 }],
      [0.6, { hips: 36, torso: 24, head: -16, thigh_near: -60, shin_near: 92, thigh_far: -8, shin_far: 30, armU_near: -60, armU_far: -50, armL_near: -6, armL_far: -6 }],
      [0.85, { ...CROUCH, torso: 24, thigh_near: -34, thigh_far: -30, shin_near: 44, shin_far: 40 }], [1, {}]]),
    ground: 'body', phase: ph(u, [[0.3, 'push'], [0.75, 'rise'], [1.01, 'stand']]), travel: 0,
  }),
  crawl: (u) => {
    const s = Math.sin(u * TAU), c = Math.cos(u * TAU);
    return {
      angles: { torso: 68, head: -42, armU_near: -66 + 22 * s, armU_far: -66 - 22 * s, armL_near: -10 - 8 * Math.max(0, c), armL_far: -10 - 8 * Math.max(0, -c),
        thigh_near: -34 - 14 * c, thigh_far: -34 + 14 * c, shin_near: 100 - 10 * c, shin_far: 100 + 10 * c },
      ground: 'body', phase: s >= 0 ? 'reach' : 'pull', travel: 55,
    };
  },
  point: (u) => ({
    angles: { ...K(u, [[0, {}], [0.35, { armU_near: -88, armL_near: -4, torso: 3, head: 3 }], [1, { armU_near: -86, armL_near: -3, torso: 3, head: 2 }]]) },
    ground: 'fix', phase: ph(u, [[0.35, 'raise'], [1.01, 'hold']]), travel: 0,
  }),
  raise_hand: (u) => ({
    angles: { ...K(u, [[0, {}], [0.3, { armU_near: -168, armL_near: -8, head: -3 }], [1, { armU_near: -168, armL_near: -8, head: -3 }]]), armL_near: -8 + Math.sin(u * TAU * 3) * 4 * sstep(0.3, 0.4, u) },
    ground: 'fix', phase: ph(u, [[0.3, 'raise'], [1.01, 'hold']]), travel: 0,
  }),
  pickup: (u) => ({
    angles: K(u, [[0, {}], [0.4, { torso: 40, head: -14, thigh_near: -45, shin_near: 55, thigh_far: -35, shin_far: 45, armU_near: -42, armU_far: -36, armL_near: -8, armL_far: -8 }],
      [0.55, { torso: 42, head: -16, thigh_near: -48, shin_near: 58, thigh_far: -38, shin_far: 48, armU_near: -46, armU_far: -36, armL_near: -10, armL_far: -8 }],
      [0.85, { torso: 8, thigh_near: -6, shin_near: 8, armU_near: -50, armL_near: -72 }], [1, { torso: 4, armU_near: -50, armL_near: -74 }]]),
    ground: 'fix', phase: ph(u, [[0.4, 'bend'], [0.6, 'grasp'], [1.01, 'rise']]), travel: 0,
  }),
  door_open: (u) => ({
    angles: K(u, [[0, {}], [0.3, { armU_near: -80, armL_near: -5, torso: 4, thigh_near: -10, thigh_far: 6 }], [0.7, { armU_near: -48, armL_near: -42, torso: -2, thigh_near: -4, thigh_far: 2 }], [1, { armU_near: -30, armL_near: -30 }]]),
    ground: 'fix', phase: ph(u, [[0.3, 'reach'], [0.7, 'pull'], [1.01, 'release']]), travel: 0,
  }),
  door_close: (u) => ({
    angles: K(u, [[0, { armU_near: -30, armL_near: -30 }], [0.3, { armU_near: -78, armL_near: -30, torso: 2 }], [0.7, { armU_near: -86, armL_near: -3, torso: 8, thigh_near: -12, thigh_far: 6 }], [1, {}]]),
    ground: 'fix', phase: ph(u, [[0.3, 'reach'], [0.7, 'push'], [1.01, 'release']]), travel: 0,
  }),
  surprise: (u) => {
    const k = sstep(0, 0.15, u), tr = Math.sin(u * TAU * 8) * 1.5 * sstep(0.15, 0.3, u);
    return {
      angles: { torso: -14 * k + tr, head: -6 * k, armU_near: lerp(5, -40, k), armU_far: lerp(3, -45, k), armL_near: lerp(-6, -92, k), armL_far: lerp(-6, -88, k), thigh_near: 6 * k, thigh_far: -14 * k, shin_near: 6 * k, shin_far: 20 * k },
      ground: 'fix', air: 3 * Math.sin(Math.PI * clamp01(u / 0.3)), phase: u < 0.2 ? 'startle' : 'recoil', travel: 0,
    };
  },
  look_up: (u) => ({ angles: K(u, [[0, {}], [0.4, { head: -26, torso: -3 }], [1, { head: -26, torso: -3 }]]), ground: 'fix', phase: ph(u, [[0.4, 'tilt'], [1.01, 'hold']]), travel: 0 }),
  look_down: (u) => ({ angles: K(u, [[0, {}], [0.4, { head: 28, torso: 7 }], [1, { head: 28, torso: 7 }]]), ground: 'fix', phase: ph(u, [[0.4, 'tilt'], [1.01, 'hold']]), travel: 0 }),
  walk_back: (u, st) => {
    const r = locomote({ base: 'walk', ampT: 0.7, ampArm: 0.5, baseTorso: -2, baseHead: -2, travel: 45 }, u, st);
    return { ...r, travel: -Math.abs(r.travel) };
  },
  glide: (u) => {
    const s = Math.sin(u * TAU);
    return {
      angles: { thigh_near: 14 + s * 3, thigh_far: 10 - s * 3, shin_near: 18, shin_far: 22, torso: 12 + s * 1.5, head: -6, armU_near: 38 + s * 4, armU_far: 32 - s * 4, armL_near: -10, armL_far: -10 },
      rootY: -(18 + 2 * s), ground: 'free', phase: s >= 0 ? 'sway-in' : 'sway-out', travel: 95,
    };
  },
  head_spin: (u) => {
    const k = sstep(0.25, 0.75, u);
    return {
      angles: { torso: 0, armU_near: 4, armU_far: 3, armL_near: -6, armL_far: -6, head: Math.sin(TAU * 6 * u) * 3 * (1 - k) },
      scales: { head: [Math.cos(TAU * 2 * k), 1] }, ground: 'fix', phase: ph(u, [[0.25, 'still'], [0.75, 'spin'], [1.01, 'settle']]), travel: 0,
    };
  },
  twitch: (u) => {
    const i = Math.floor(wrap(u) * 12);
    return {
      angles: { torso: hash(i) * 5, head: hash(i + 17) * 12, armU_near: 5 + hash(i + 31) * 14, armU_far: 3 + hash(i + 47) * 14, armL_near: -6 + hash(i + 5) * 20, armL_far: -6 + hash(i + 9) * 20,
        thigh_near: hash(i + 71) * 6, thigh_far: hash(i + 83) * 6, shin_near: Math.abs(hash(i + 29)) * 8, shin_far: Math.abs(hash(i + 61)) * 8 },
      ground: 'fix', phase: 'jerk', travel: 0,
    };
  },
  creep: (u) => {
    const s = Math.sin(u * TAU), c = Math.cos(u * TAU);
    return {
      angles: { torso: 78, head: -56, armU_near: -98 + 24 * s, armU_far: -74 - 24 * s, armL_near: -6 - 6 * Math.max(0, c), armL_far: -6 - 6 * Math.max(0, -c),
        thigh_near: -30 - 12 * c, thigh_far: -28 + 12 * c, shin_near: 100, shin_far: 104 },
      ground: 'body', phase: s >= 0 ? 'reach' : 'drag', travel: 40,
    };
  },
});

export const DEFAULT_STYLE = { speed: 1, stride: 1, armSwing: 1, lean: 0, hunch: 0 };

/** Sampel pose gerakan `name` pada waktu t (detik), dipersonalisasi oleh style karakter. */
export function samplePose(name, t, style = {}) {
  const m = MOTIONS[name];
  if (!m) throw new Error(`Motion tidak dikenal: ${name}`);
  const st = { ...DEFAULT_STYLE, ...style };
  const u = m.loop ? (t * st.speed) / m.duration : clamp01((t * st.speed) / m.duration);
  const raw = MODS[name] ? locomote(MODS[name], u, st) : FNS[name](u, st);
  const a = { ...raw.angles };
  a.torso = (a.torso ?? 0) + st.lean + st.hunch * 0.6;
  a.neck = (a.neck ?? 0) + st.hunch * 0.5;
  a.head = (a.head ?? 0) - st.hunch * 0.3;
  return {
    motion: name, t, u, phase: raw.phase, angles: a, scales: raw.scales ?? {}, air: raw.air ?? 0,
    rootY: raw.rootY ?? 0, ground: raw.ground ?? 'fix', travel: raw.travel ?? 0, root: [0, 0],
  };
}
