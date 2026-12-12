// MESIN GERAK TOKOH: siklus jalan dengan kaki menapak (tidak meluncur), tumit-telapak-jinjit, IK lutut,
// naik-turun pinggul dari jangkauan kaki, ayunan lengan berlawanan dengan kaki, tempo dan langkah menurut umur/kain.
// Satuan lokal Tokoh: menghadap +x, y ke bawah, pinggul di (0,-560), paha 300, betis 270.
export type P = [number, number];
const rad = (d: number) => (d * Math.PI) / 180;
export const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const sm = (u: number) => { const x = cl(u); return x * x * (3 - 2 * x); };
const mix = (a: number, b: number, u: number) => a + (b - a) * u;
const frac = (v: number) => v - Math.floor(v);
/** putar titik p sebesar deg (arah rotate() SVG) di sekitar c */
export const rotP = (p: P, deg: number, c: P = [0, 0]): P => { const r = rad(deg), cs = Math.cos(r), sn = Math.sin(r), dx = p[0] - c[0], dy = p[1] - c[1]; return [c[0] + dx * cs - dy * sn, c[1] + dx * sn + dy * cs]; };

export const L1 = 300, L2 = 270, HIP_Y = -560;
const LR = (L1 + L2) * 0.994;

/** IK dua tulang: lutut selalu menekuk ke depan (+x). Mengembalikan [lutut, pergelangan]. */
export const ik = (h: P, a: P): [P, P] => {
  const dx = a[0] - h[0], dy = a[1] - h[1]; let d = Math.hypot(dx, dy) || 1; let A = a;
  const dmax = (L1 + L2) * 0.999, dmin = Math.abs(L1 - L2) + 30;
  if (d > dmax) { A = [h[0] + (dx / d) * dmax, h[1] + (dy / d) * dmax]; d = dmax; }
  if (d < dmin) { A = [h[0] + (dx / d) * dmin, h[1] + (dy / d) * dmin]; d = dmin; }
  const base = Math.atan2(A[1] - h[1], A[0] - h[0]), al = Math.acos(cl((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1));
  return [[h[0] + L1 * Math.cos(base - al), h[1] + L1 * Math.sin(base - al)], A];
};

/** pose tubuh. 'jalan' = siklus jalan/lari (pakai walk); lainnya pose diam dengan napas pelan. */
export type Pose = 'berdiri' | 'jalan' | 'duduk' | 'lesehan' | 'jongkok' | 'tidur';
export type GerakIn = { s?: number; t?: number; walk?: number; sit?: boolean; w?: boolean; sarung?: boolean; umur?: number; fat?: number; jarak?: number; laju?: number; bawa?: number; tongkat?: boolean;
  /** pose tujuan; dari = pose asal; alih 0..1 = kemajuan perpindahan dari `dari` ke `pose` (1 = sudah sampai) */
  pose?: Pose; dari?: Pose; alih?: number; /** tinggi dudukan bangku (satuan lokal, dari tanah) untuk pose duduk */ bangku?: number;
  /** untuk perpindahan jalan->lari: tempo, jarak dan laju segmen sebelumnya */ walkDari?: number; jarakDari?: number; lajuDari?: number };
export type Gerak = {
  jalan: boolean; gy: number; dy: number; rot: number; hip: P;
  k1: P; a1: P; f1: number; k2: P; a2: P; f2: number;
  /** tambahan sudut lengan [bahu, siku] untuk lengan dekat (1) dan jauh (2) */
  arm1: [number, number]; arm2: [number, number];
  head: number; ph: number; spd: number; lag: number; cane: P | null; run: number;
  /** geser badan atas (x); bobot sudut lengan bawaan tokoh (0 saat pose diam); 1 = berbaring; 1 = tongkat diangkat (lari) */
  dx: number; armW: number; baring: number; caneLift: number;
  /** kain/sarung digambar mengikuti rantai kaki (duduk, jongkok, tidur) */
  kainRantai: boolean;
};

/** Hitung pose kaki/pinggul/lengan untuk satu frame.
 *  walk = tempo (siklus per detik, 1 siklus = 2 langkah). Tanpa `jarak`: jalan di tempat (kamera mengikuti).
 *  jarak = jarak tempuh di layar (px) sejak awal shot; laju = rata-rata px/detik. Dengan jarak, fase langkah
 *  diturunkan dari jarak sehingga telapak yang menapak diam di tanah. */
const gerakDasar = (p: GerakIn): Gerak => {
  const { s = 0.42, t = 0, walk = 0, sit = false, w = false, sarung = false, umur = 30, fat = 1, jarak, laju, bawa = 0, tongkat = false } = p;
  const sk = w || sarung, gy = sk ? 0 : 40;
  const ka = cl((umur - 50) / 25), kid = umur < 13 ? 1 : 0;
  const ws = Math.sin(t * 0.45);
  if (sit || !(walk > 0)) {
    // berdiri: kedua telapak menapak, berat badan bergeser pelan
    const hip: P = [0, HIP_Y], sway = Math.sin(t * 0.37 + 0.8);
    const a1: P = [14 + 2 * sway, gy - 34], a2: P = [-12 + 2 * sway, gy - 34];
    const [k1, A1] = ik([hip[0] + 3 * sway, hip[1]], a1), [k2, A2] = ik([hip[0] + 3 * sway, hip[1]], a2);
    return { jalan: false, gy, dy: 0, rot: ws * 0.7, hip: [3 * sway, HIP_Y], k1, a1: A1, f1: 0, k2, a2: A2, f2: 0, arm1: [Math.sin(t * 0.9) * 2.2, Math.sin(t * 0.9 - 1) * 3], arm2: [Math.sin(t * 0.8 + 1) * 1.8, Math.sin(t * 0.8) * 2], head: 0, ph: 0, spd: 0, lag: 0, cane: null, run: 0, dx: 0, armW: 1, baring: 0, caneLift: 0, kainRantai: false };
  }
  const c0 = walk * (1 - 0.2 * ka) * (kid ? 1.15 : 1);
  const run = cl((walk - 1.15) / 0.5) * (1 - 0.5 * ka);
  const beta = 0.62 - 0.24 * run + 0.05 * ka;
  const stepS = ((1 - 0.42 * ka) * (sk ? 0.78 : 1) * (kid ? 0.9 : 1)) / Math.max(0.6, fat); // fat melebarkan x: kompensasi supaya kaki tidak mengangkang
  const D0 = 660 * stepS * (1 + 0.55 * run);
  const u = s * fat;
  let D = D0, ph: number, cad = c0;
  if (jarak !== undefined) {
    if (laju && laju > 0) { D = cl(laju / u / Math.max(0.2, c0), 0.6 * D0, 1.18 * D0); cad = laju / u / D; }
    ph = Math.abs(jarak) / (u * D) + 0.3;
  } else ph = t * c0 + 0.3;
  const spd = D * cad; // satuan lokal per detik
  const lift = (58 - 30 * ka) * (1 + 1.9 * run) * (sk ? 0.75 : 1);
  const toe = (36 - 24 * ka) * (1 + 0.2 * run), heel = 14 - 9 * ka;
  const hr = 0.1, tr = 0.24 * (beta / 0.62);
  const a = (D * beta) / 2 - 26 - 0.03 * D;
  const stance = (uu: number): { an: P; ang: number } => {
    const hx = a - D * uu;
    if (uu < hr) { const th = -heel * (1 - sm(uu / hr)); const v = rotP([26, -34], th); return { an: [hx + v[0], gy + v[1]], ang: th }; }
    if (uu < beta - tr) return { an: [hx + 26, gy - 34], ang: 0 };
    const k = cl((uu - (beta - tr)) / tr), th = toe * Math.pow(k, 1.5), v = rotP([-50, -34], th);
    return { an: [hx + 76 + v[0], gy + v[1]], ang: th };
  };
  const S0 = stance(beta), S1 = stance(0), m = -D * (1 - beta);
  const foot = (uIn: number): { an: P; ang: number } => {
    const uu = frac(uIn); if (uu < beta) return stance(uu);
    const q = (uu - beta) / (1 - beta), q2 = q * q, q3 = q2 * q;
    const x = (2 * q3 - 3 * q2 + 1) * S0.an[0] + (q3 - 2 * q2 + q) * m + (-2 * q3 + 3 * q2) * S1.an[0] + (q3 - q2) * m;
    const y = mix(S0.an[1], S1.an[1], q) - lift * Math.pow(Math.sin(Math.PI * Math.pow(q, 0.8)), 1.2);
    const ang = toe * (1 - sm(q * 1.6)) - heel * sm((q - 0.55) / 0.45) - 8 * Math.sin(Math.PI * q) * (1 - ka);
    return { an: [x, y], ang };
  };
  const F1 = foot(ph), F2 = foot(ph + 0.5);
  // pinggul: turun saat dua kaki menapak, naik saat melewati; tidak pernah membuat kaki menapak terangkat
  const Hs = HIP_Y + 8 * (1 - run);
  const bobA = D * 0.03 * (1 - 0.4 * ka) * (1 + 0.8 * run);
  const cw = Math.cos(4 * Math.PI * (ph - 0.05));
  let hipY = Hs + bobA * (run > 0.5 ? 0.5 - 0.5 * Math.cos(4 * Math.PI * (ph - 0.2)) : 0.5 + 0.5 * cw);
  for (const F of [F1, F2]) { const dx = F.an[0]; if (Math.abs(dx) < LR) hipY = Math.max(hipY, F.an[1] - Math.sqrt(LR * LR - dx * dx)); }
  const hip: P = [0, hipY];
  const [k1, A1] = ik(hip, F1.an), [k2, A2] = ik(hip, F2.an);
  // badan condong sedikit saat berjalan, mengangguk kecil tiap langkah
  const rot = (2 + 10 * run) * cl(cad / 0.9, 0.4, 1.3) + 0.9 * cw;
  // lengan: berlawanan dengan kaki di sisi yang sama, sedikit terlambat
  const amp = (19 - 9 * ka) * (1 + 1.1 * run) * (sk ? 0.9 : 1) * cl(0.55 + 0.5 * cad, 0.6, 1.25);
  const pa = 2 * Math.PI * (ph - 0.05), sv1 = -amp * Math.cos(pa) * (bawa > 0 ? 0.25 : tongkat ? 0.5 : 1), sv2 = amp * Math.cos(pa);
  const elb = (sv: number) => 6 + 0.8 * Math.max(0, sv) + 3 * Math.sin(2 * Math.PI * (ph - 0.15)) + run * 70;
  const arm1: [number, number] = [sv1 - rot * 0.4 - 8 * run, elb(sv1)], arm2: [number, number] = [sv2 - rot * 0.4 - 8 * run, elb(sv2)];
  const head = -0.7 * 0.9 * cw - rot * 0.35;
  const lag = Math.sin(4 * Math.PI * (ph - 0.16));
  let cane: P | null = null;
  if (tongkat) cane = [F2.an[0] + 60, gy - Math.max(0, gy - 34 - F2.an[1]) * 0.6];
  return { jalan: true, gy, dy: hipY - HIP_Y, rot, hip, k1, a1: A1, f1: F1.ang, k2, a2: A2, f2: F2.ang, arm1, arm2, head, ph, spd, lag, cane, run, dx: 0, armW: 1, baring: 0, caneLift: tongkat ? cl((run - 0.2) / 0.25) : 0, kainRantai: false };
};

/** Kerangka pose diam (duduk, lesehan, jongkok, tidur) di bidang tanah; lutut dan pergelangan ditentukan langsung. */
const poseDiam = (pose: Pose, p: GerakIn): Gerak => {
  const { t = 0, w = false, sarung = false, umur = 30, bangku } = p;
  const sk = w || sarung, gy = sk ? 0 : 40, ga = gy - 34, ka = cl((umur - 50) / 25);
  const br = Math.sin(t * 1.15), br2 = Math.sin(t * 0.37 + 1.3);
  let hip: P, k1: P, a1: P, k2: P, a2: P, f1 = 0, f2 = 0, rot = 0, head = 0, baring = 0;
  let arm1: [number, number] = [0, 0], arm2: [number, number] = [0, 0];
  if (pose === 'duduk') {
    // duduk di bangku: paha mendatar, betis turun, telapak menapak bila sampai
    const hy = bangku !== undefined ? -bangku - 55 : ga - 268;
    hip = [-110, hy];
    const t1: P = [hip[0] + 326, Math.min(ga, hy + 262)], t2: P = [hip[0] + 296, Math.min(ga, hy + 266)];
    [k1, a1] = ik(hip, t1); [k2, a2] = ik(hip, t2);
    if (a1[1] < ga - 2) { f1 = 18; f2 = 22; }
    rot = 5 + 8 * ka + 0.8 * br2; head = -2 - 4 * ka;
    arm1 = [34, 40]; arm2 = [26, 46];
  } else if (pose === 'lesehan') {
    if (w) {
      // timpuh / bersimpuh: lutut di lantai di depan, kaki terlipat di bawah pinggul
      hip = [-90, gy - 150]; k1 = [hip[0] + 284, gy - 50]; a1 = [k1[0] - 262, gy - 40]; k2 = [hip[0] + 270, gy - 56]; a2 = [k2[0] - 262, gy - 44];
      f1 = 168; f2 = 172; rot = 3 + 6 * ka + 0.7 * br2; arm1 = [28, 52]; arm2 = [22, 56];
    } else {
      // bersila (tampak samping: paha memendek ke samping)
      hip = [-60, gy - 96]; k1 = [hip[0] + 246, gy - 84]; a1 = [hip[0] + 96, gy - 48]; k2 = [hip[0] + 222, gy - 100]; a2 = [hip[0] + 160, gy - 44];
      f1 = -14; f2 = -8; rot = 6 + 6 * ka + 0.7 * br2; arm1 = [46, 30]; arm2 = [40, 34];
    }
    head = -2;
  } else if (pose === 'jongkok') {
    hip = [-40, ga - 150 - 12 * ka];
    [k1, a1] = ik(hip, [44, ga]); [k2, a2] = ik(hip, [14, ga]);
    f1 = 0; f2 = 0; rot = 26 + 6 * ka + 1.2 * br2; head = -20;
    arm1 = [38, 72]; arm2 = [32, 78];
  } else {
    // tidur telentang: badan mendatar, kepala ke belakang (-x), napas pelan
    baring = 1;
    hip = [0, gy - 58];
    [k1, a1] = ik(hip, [hip[0] + 538, gy - 30]); [k2, a2] = ik(hip, [hip[0] + 524, gy - 38]);
    f1 = -78; f2 = -70; rot = -90 + 0.6 * br; head = 0;
    arm1 = [2, 26]; arm2 = [-4, 12];
  }
  const breathe = baring ? 0 : 1.6 * br;
  arm1 = [arm1[0] + 1.2 * br2, arm1[1]]; arm2 = [arm2[0] + 1 * br, arm2[1]];
  return { jalan: false, gy, dy: hip[1] - HIP_Y - breathe, rot, hip, k1, a1, f1, k2, a2, f2, arm1, arm2, head, ph: 0, spd: 0, lag: 0, cane: null, run: 0, dx: hip[0], armW: 0, baring, caneLift: 0, kainRantai: true };
};

const RENDAH: Record<Pose, number> = { berdiri: 0, jalan: 0, duduk: 0.6, lesehan: 1, jongkok: 1, tidur: 1 };
const mixP = (a: P, b: P, u: number): P => [mix(a[0], b[0], u), mix(a[1], b[1], u)];

/** Kepala hidup: tiap tokoh melirik naik/turun pelan bergantian (sasaran berganti tiap beberapa detik, beda per tokoh),
 *  bergetar kecil saat bernapas, dan mengangguk mengikuti tiap langkah saat jalan/lari. Saat berbaring hampir diam. */
const acak = (k: number) => { const v = Math.sin(k * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
export const kepalaHidup = (p: GerakIn, G: Gerak) => {
  const t = p.t ?? 0, seed = (p.umur ?? 30) * 0.613 + (p.fat ?? 1) * 3.7 + (p.w ? 1.9 : 0);
  const seg = 3.6 + 2.4 * acak(seed), q = (t + seed * 1.3) / seg, k = Math.floor(q), u = (q - k) * seg;
  const sasaran = (i: number) => (acak(i + seed * 7.3) * 2 - 1) * 12 + 2;
  const lirik = mix(sasaran(k - 1), sasaran(k), sm(cl(u / 0.9)));
  const napas = 1.1 * Math.sin(t * 1.7 + seed) + 0.6 * Math.sin(t * 0.63 + seed * 2);
  const angguk = G.jalan ? (2.4 + 2.2 * G.run) * Math.sin(4 * Math.PI * (G.ph - 0.08)) : 0;
  const bobot = (G.jalan ? 0.6 * (1 - 0.6 * G.run) : 1) * (1 - 0.85 * G.baring);
  return (lirik + napas) * bobot + angguk * (1 - G.baring);
};

/** Hitung kerangka satu frame: jalan/lari, berdiri, pose diam, dan perpindahan halus di antaranya. */
export const gerakTokoh = (p: GerakIn): Gerak => { const G = gerakInti(p); return { ...G, head: G.head + kepalaHidup(p, G) }; };
const gerakInti = (p: GerakIn): Gerak => {
  const tujuan: Pose = p.pose ?? (p.sit ? 'duduk' : p.walk && p.walk > 0 ? 'jalan' : 'berdiri');
  const kr = (q: Pose) => (q === 'berdiri' ? gerakDasar({ ...p, walk: 0, sit: false }) : q === 'jalan' ? gerakDasar({ ...p, sit: false, walk: p.walk && p.walk > 0 ? p.walk : 0.8 }) : poseDiam(q, p));
  const B = kr(tujuan);
  if (!p.dari || (p.dari === tujuan && !(tujuan === 'jalan' && p.walkDari)) || p.alih === undefined || p.alih >= 1) return B;
  const A = p.dari === 'jalan' && p.walkDari ? gerakDasar({ ...p, sit: false, walk: p.walkDari, jarak: p.jarakDari ?? p.jarak, laju: p.lajuDari ?? p.laju }) : kr(p.dari);
  const x = cl(p.alih), u = x * x * x * (x * (6 * x - 15) + 10);
  const g = (a: number, b: number) => mix(a, b, u);
  // turun/naik: badan condong ke depan dan pinggul mundur di tengah gerakan (seperti orang sungguhan)
  const dRendah = Math.abs(RENDAH[tujuan] - RENDAH[p.dari]), bump = Math.sin(Math.PI * x) * (A.baring || B.baring ? 0.4 : 1) * dRendah;
  const hip = mixP(A.hip, B.hip, u); hip[0] -= 30 * bump;
  let k1 = mixP(A.k1, B.k1, u), a1 = mixP(A.a1, B.a1, u), k2 = mixP(A.k2, B.k2, u), a2 = mixP(A.a2, B.a2, u);
  const tegak = (q: Pose) => q === 'berdiri' || q === 'jalan';
  if (tegak(p.dari) && tegak(tujuan)) {
    // mulai/berhenti jalan: kaki yang pindah jauh diangkat melengkung (tidak diseret), lutut dihitung ulang
    const ang = (a: P, b: P, ph0: number) => { const dd = Math.hypot(b[0] - a[0], b[1] - a[1]); return Math.min(70, dd * 0.4) * Math.sin(Math.PI * cl((x - ph0) / 0.65)); };
    const d1 = Math.hypot(B.a1[0] - A.a1[0], B.a1[1] - A.a1[1]), d2 = Math.hypot(B.a2[0] - A.a2[0], B.a2[1] - A.a2[1]);
    const lead = d1 >= d2; // kaki yang pindah paling jauh melangkah lebih dulu
    const u1 = sm((x - (lead ? 0 : 0.35)) / 0.65), u2 = sm((x - (lead ? 0.35 : 0)) / 0.65);
    a1 = mixP(A.a1, B.a1, u1); a2 = mixP(A.a2, B.a2, u2);
    a1[1] -= ang(A.a1, B.a1, lead ? 0 : 0.35); a2[1] -= ang(A.a2, B.a2, lead ? 0.35 : 0);
    [k1, a1] = ik(hip, a1); [k2, a2] = ik(hip, a2);
  }
  return { jalan: u < 0.5 ? A.jalan : B.jalan, gy: B.gy, dy: g(A.dy, B.dy), rot: g(A.rot, B.rot) + 22 * bump, hip,
    k1, a1, f1: g(A.f1, B.f1), k2, a2, f2: g(A.f2, B.f2),
    arm1: [g(A.arm1[0], B.arm1[0]) + 18 * bump, g(A.arm1[1], B.arm1[1])], arm2: [g(A.arm2[0], B.arm2[0]) + 14 * bump, g(A.arm2[1], B.arm2[1])],
    head: g(A.head, B.head) - 14 * bump, ph: A.ph, spd: g(A.spd, B.spd), lag: g(A.lag, B.lag), cane: u < 0.5 ? A.cane : B.cane, run: g(A.run, B.run),
    dx: g(A.dx, B.dx) - 30 * bump, armW: g(A.armW, B.armW), baring: g(A.baring, B.baring), caneLift: g(A.caneLift, B.caneLift), kainRantai: A.kainRantai || B.kainRantai };
};

/** Bantu adegan: jarak tempuh & laju untuk tokoh yang bergerak dari x0 ke x1 (posisi saat ini x), lama shot dur detik. */
export const jejak = (x0: number, x1: number, x: number, dur: number) => ({ jarak: Math.abs(x - x0), laju: Math.abs(x1 - x0) / Math.max(0.1, dur) });

/** Satu langkah adegan: aksi 'jalan'/'lari' bergerak ke x `ke`; aksi pose lain diam di tempat. alih = lama perpindahan masuk (detik). */
export type Langkah = { aksi: Pose | 'lari'; dur: number; ke?: number; walk?: number; alih?: number };
export type Jadwal = { x: number; dir: 1 | -1; pose: Pose; dari: Pose; alih: number; walk: number; jarak: number; laju: number; walkDari?: number; jarakDari?: number; lajuDari?: number };
/** Susun props <TokohBaru> dari daftar langkah (mulai, berhenti, duduk, tidur, lari...).
 *  Posisi berjalan dipercepat di awal dan diperlambat di akhir; fase langkah ikut jarak sehingga telapak tidak meluncur. */
export const jadwal = (x0: number, daftar: Langkah[], t: number, dir0: 1 | -1 = 1): Jadwal => {
  let x = x0, t0 = 0, prev: Pose = 'berdiri', dir = dir0, prevMove: { walk: number; jarak: number; laju: number } | null = null;
  for (let i = 0; i < daftar.length; i++) {
    const L = daftar[i], gerak = L.aksi === 'jalan' || L.aksi === 'lari', pose: Pose = gerak ? 'jalan' : (L.aksi as Pose);
    const dur = Math.max(0.05, L.dur), walk = L.walk ?? (L.aksi === 'lari' ? 1.7 : 0.85), x1 = gerak ? L.ke ?? x : x;
    const dist = Math.abs(x1 - x), d: 1 | -1 = gerak && x1 !== x ? (x1 > x ? 1 : -1) : dir;
    // profil kecepatan trapesium: percepat ra dari awal, perlambat ra di akhir (hanya bila sebelum/sesudahnya diam)
    const nextMove = daftar[i + 1] && (daftar[i + 1].aksi === 'jalan' || daftar[i + 1].aksi === 'lari');
    const ra = prev === 'jalan' ? 0 : 0.18, rb = nextMove ? 0 : 0.18, vmax = dist / dur / (1 - ra / 2 - rb / 2);
    const tot = 1 - ra / 2 - rb / 2;
    const posAt = (tt: number) => { const u = cl(tt / dur); let q: number;
      if (u < ra) q = (u * u) / (2 * ra); else if (u > 1 - rb) { const r = 1 - u; q = tot - (r * r) / (2 * rb); } else q = u - ra / 2;
      return q / tot; };
    const last = i === daftar.length - 1;
    if (t < t0 + dur || last) {
      const lt = Math.max(0, t - t0), f = dist > 0 ? cl(posAt(lt), 0, 1) : 0, jarak = f * dist;
      const alihDur = L.alih ?? (gerak ? (prev === 'jalan' ? 0.35 : 0.25) : prev === 'jalan' ? 0.4 : 0.9);
      return { x: x + (x1 - x) * f, dir: d, pose, dari: prev, alih: alihDur > 0 ? cl(lt / alihDur) : 1, walk, jarak, laju: vmax,
        ...(prevMove ? { walkDari: prevMove.walk, jarakDari: prevMove.jarak + (gerak ? jarak : 0), lajuDari: prevMove.laju } : {}) };
    }
    prevMove = gerak ? { walk, jarak: dist, laju: vmax } : null;
    x = x1; dir = d; prev = pose; t0 += dur;
  }
  return { x, dir, pose: prev, dari: prev, alih: 1, walk: 0, jarak: 0, laju: 0 };
};
