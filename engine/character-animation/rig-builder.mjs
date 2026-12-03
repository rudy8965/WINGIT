// Membangun rig berlapis (tulang + bentuk SVG) dari definisi karakter. Node saja.
import { REQUIRED_BONES, solveFK, pointOf } from './rig.mjs';

const r2 = (n) => Math.round(n * 100) / 100;
const ell = (cx, cy, rx, ry) => `M${r2(cx - rx)} ${r2(cy)}A${r2(rx)} ${r2(ry)} 0 1 1 ${r2(cx + rx)} ${r2(cy)}A${r2(rx)} ${r2(ry)} 0 1 1 ${r2(cx - rx)} ${r2(cy)}Z`;
const poly = (pts) => `M${pts.map((p) => `${r2(p[0])} ${r2(p[1])}`).join('L')}Z`;
const capsule = (len, w0, w1) => `M${r2(-w0 / 2)} 0A${r2(w0 / 2)} ${r2(w0 / 2)} 0 0 1 ${r2(w0 / 2)} 0L${r2(w1 / 2)} ${r2(len)}A${r2(w1 / 2)} ${r2(w1 / 2)} 0 0 1 ${r2(-w1 / 2)} ${r2(len)}Z`;

export const PALETTE = { near: '#140c07', far: '#2b190d', cloth: '#3b2412', accent: '#e8a33a', pale: '#cfc2a6', pale2: '#a99d83', hair: '#0a0604', ash: '#5d5a55' };

const DEFAULT_BASE = { headR: 12, neckLen: 6, torsoLen: 48, thigh: 40, shin: 40, upperArm: 28, lowerArm: 28,
  shoulderW: 12, waistW: 10, hipW: 10, limbW: 8, footLen: 14 };

const item = (bone, z, d, fill = 'near', opacity) => ({ bone, z, paths: [{ d, fill, ...(opacity != null ? { opacity } : {}) }] });

// Aksesori: (dimensi, parameter) => daftar item gambar.
const ACC = {
  peci: ({ hr, top }) => [item('head', 24, poly([[-0.8 * hr, top + 0.35 * hr], [-0.72 * hr, top - 0.45 * hr], [0.72 * hr, top - 0.45 * hr], [0.8 * hr, top + 0.35 * hr]]))],
  blangkon: ({ hr, top }) => [{ bone: 'head', z: 24, paths: [
    { d: `M${r2(-0.86 * hr)} ${r2(top + 0.5 * hr)}Q${r2(-0.95 * hr)} ${r2(top - 0.6 * hr)} 0 ${r2(top - 0.6 * hr)}Q${r2(0.95 * hr)} ${r2(top - 0.6 * hr)} ${r2(0.86 * hr)} ${r2(top + 0.5 * hr)}Z`, fill: 'near' },
    { d: ell(-0.95 * hr, top + 0.45 * hr, 0.3 * hr, 0.34 * hr), fill: 'near' }] }],
  caping: ({ hr, top }) => [item('head', 25, `M${r2(-2.1 * hr)} ${r2(top + 0.45 * hr)}L0 ${r2(top - 1.1 * hr)}L${r2(2.1 * hr)} ${r2(top + 0.45 * hr)}Q0 ${r2(top + 0.8 * hr)} ${r2(-2.1 * hr)} ${r2(top + 0.45 * hr)}Z`)],
  sanggul: ({ hr, top, cy }, p) => [{ bone: 'head', z: 24, paths: [
    { d: `M${r2(-0.82 * hr)} ${r2(cy)}Q${r2(-0.85 * hr)} ${r2(top - 0.1 * hr)} 0 ${r2(top - 0.05 * hr)}Q${r2(0.6 * hr)} ${r2(top)} ${r2(0.55 * hr)} ${r2(top + 0.6 * hr)}L${r2(-0.1 * hr)} ${r2(cy - 0.2 * hr)}Z`, fill: 'hair' },
    { d: ell(-0.8 * hr, top + 0.2 * hr, (p?.small ? 0.38 : 0.52) * hr, (p?.small ? 0.36 : 0.48) * hr), fill: 'hair' }] }],
  hair_long: ({ hr, top, cy }, p) => { const L = p?.len ?? 110, hf = p?.tone ?? 'hair'; return [{ bone: 'head', z: 26, paths: [
    { d: `M${r2(0.45 * hr)} ${r2(top + 0.1 * hr)}Q${r2(-0.9 * hr)} ${r2(top - 0.2 * hr)} ${r2(-0.95 * hr)} ${r2(cy)}L${r2(-1.2 * hr)} ${r2(L * 0.4)}Q${r2(-1.5 * hr)} ${r2(L * 0.7)} ${r2(-0.9 * hr)} ${r2(L)}Q${r2(-0.7 * hr)} ${r2(L * 0.85)} ${r2(-0.45 * hr)} ${r2(L)}Q${r2(-0.3 * hr)} ${r2(L * 0.6)} ${r2(0.1 * hr)} ${r2(cy + 0.3 * hr)}Z`, fill: hf },
    { d: `M${r2(0.7 * hr)} ${r2(top + 0.4 * hr)}Q${r2(0.9 * hr)} ${r2(cy)} ${r2(0.5 * hr)} ${r2(cy + 0.9 * hr)}L${r2(-0.3 * hr)} ${r2(cy)}Z`, fill: hf }] }]; },
  jambul: ({ hr, top, cy }) => [{ bone: 'head', z: 24, paths: [
    { d: `M${r2(-0.5 * hr)} ${r2(top + 0.3 * hr)}Q${r2(0.1 * hr)} ${r2(top - 0.9 * hr)} ${r2(hr)} ${r2(top - 0.1 * hr)}Q${r2(0.5 * hr)} ${r2(top + 0.1 * hr)} ${r2(0.55 * hr)} ${r2(top + 0.55 * hr)}Z`, fill: 'hair' },
    { d: `M${r2(-0.85 * hr)} ${r2(cy)}Q${r2(-0.9 * hr)} ${r2(top)} ${r2(-0.1 * hr)} ${r2(top + 0.1 * hr)}L${r2(-0.2 * hr)} ${r2(cy - 0.3 * hr)}Z`, fill: 'hair' }] }],
  poni: ({ hr, top, cy }) => [item('head', 24, `M${r2(-0.9 * hr)} ${r2(cy + 0.1 * hr)}Q${r2(-hr)} ${r2(top - 0.1 * hr)} 0 ${r2(top - 0.1 * hr)}Q${r2(hr)} ${r2(top - 0.1 * hr)} ${r2(0.95 * hr)} ${r2(cy - 0.2 * hr)}L${r2(0.2 * hr)} ${r2(cy - 0.55 * hr)}L${r2(-0.5 * hr)} ${r2(cy - 0.2 * hr)}Z`, 'hair')],
  beard: ({ hr, cy }) => [item('head', 24, poly([[0.3 * hr, cy + 0.75 * hr], [0.45 * hr, cy + 1.7 * hr], [0.05 * hr, cy + 0.9 * hr]]), 'far')],
  eye_glow: ({ hr, cy }) => [{ bone: 'head', z: 30, paths: [
    { d: ell(0.45 * hr, cy - 0.1 * hr, 0.3 * hr, 0.24 * hr), fill: 'accent', opacity: 0.3 },
    { d: ell(0.45 * hr, cy - 0.1 * hr, 0.14 * hr, 0.1 * hr), fill: 'accent' }] }],
  ears_pointed: ({ hr, cy }) => [item('head', 22, poly([[-0.2 * hr, cy - 0.1 * hr], [-0.85 * hr, cy - 1.0 * hr], [-0.55 * hr, cy + 0.2 * hr]]))],
  fangs: ({ hr, cy }) => [item('head', 30, poly([[0.55 * hr, cy + 0.45 * hr], [0.65 * hr, cy + 0.9 * hr], [0.75 * hr, cy + 0.45 * hr]]), 'pale')],
  spiky_hair: ({ hr, top, cy }) => [item('head', 24, poly([[-0.9 * hr, cy], [-1.1 * hr, top], [-0.6 * hr, top + 0.3 * hr], [-0.5 * hr, top - 0.5 * hr], [0, top + 0.15 * hr], [0.2 * hr, top - 0.6 * hr], [0.5 * hr, top + 0.3 * hr], [0.9 * hr, top - 0.1 * hr], [0.7 * hr, cy]]), 'hair')],
  pocong_head: ({ hr, top, cy }) => [{ bone: 'head', z: 30, paths: [
    { d: poly([[-3, top + 1], [0, top - 0.75 * hr], [3, top + 1]]), fill: 'pale' },
    { d: ell(0.25 * hr, cy - 0.15 * hr, 0.17 * hr, 0.24 * hr), fill: 'near' },
    { d: ell(-0.3 * hr, cy - 0.15 * hr, 0.17 * hr, 0.24 * hr), fill: 'near' }] }],
  sarung: (b, p) => { const d = p?.drop ?? 56, fl = p?.flare ?? 1.2, w = b.hipW;
    return [item('hips', 35, `M${r2(-w * fl)} -2L${r2(w * fl)} -2L${r2(w * (fl + 0.2))} ${d}Q${r2(w * 0.3)} ${d + 4} ${r2(-w * 0.2)} ${d}Q${r2(-w * 0.8)} ${d - 4} ${r2(-w * (fl + 0.2))} ${d}Z`, 'cloth')]; },
  jarik: (b, p) => { const d = p?.drop ?? 76, fl = p?.flare ?? 0.85, w = b.hipW;
    return [{ bone: 'hips', z: 35, paths: [
      { d: `M${r2(-w * (fl + 0.15))} -2L${r2(w * (fl + 0.15))} -2L${r2(w * (fl + 0.25))} ${d}L${r2(-w * (fl + 0.25))} ${d}Z`, fill: 'cloth' },
      { d: `M${r2(-w * (fl + 0.25))} ${d - 9}L${r2(w * (fl + 0.25))} ${d - 9}L${r2(w * (fl + 0.25))} ${d - 5}L${r2(-w * (fl + 0.25))} ${d - 5}Z`, fill: 'accent', opacity: 0.8 }] }]; },
  tongkat: (b, p) => { const len = p?.len ?? b.lowerArm + (b.thigh + b.shin) * 0.85;
    return [{ bone: 'armL_near', z: 36, paths: [{ d: poly([[-1.6, b.lowerArm * 0.6], [1.6, b.lowerArm * 0.6], [1.4, len], [-1.4, len]]), fill: 'near' }, { d: ell(0, b.lowerArm * 0.6, 3.2, 3.2), fill: 'near' }] }]; },
  lentera: (b) => { const h = b.lowerArm;
    return [{ bone: 'armL_near', z: 36, paths: [
      { d: ell(0, h + 18, 11, 11), fill: 'accent', opacity: 0.25 }, { d: ell(0, h + 18, 7, 8), fill: 'accent', opacity: 0.4 },
      { d: poly([[-0.8, h], [0.8, h], [0.8, h + 10], [-0.8, h + 10]]), fill: 'near' },
      { d: poly([[-5, h + 10], [5, h + 10], [6, h + 26], [-6, h + 26]]), fill: 'near' },
      { d: ell(0, h + 18, 2.8, 5), fill: 'accent' }] }]; },
  jubah: (b) => { const s = b.shoulderW, tl = b.torsoLen, L = (b.thigh + b.shin) * 0.8;
    return [item('torso', 25, `M${r2(-s * 0.9)} ${r2(-tl + 2)}L${r2(s * 0.5)} ${r2(-tl + 2)}L${r2(s * 0.9)} ${r2(L)}L${r2(-s * 2.1)} ${r2(L)}Q${r2(-s * 1.5)} ${r2(L * 0.4)} ${r2(-s * 0.9)} ${r2(-tl + 2)}Z`, 'cloth')]; },
  selendang: (b) => { const s = b.shoulderW, tl = b.torsoLen;
    return [item('torso', 26, poly([[-s * 0.8, -tl + 8], [-s * 0.3, -tl + 4], [s * 0.8, -2], [s * 0.4, 3]]), 'accent', 0.9)]; },
  ransel: (b) => { const s = b.shoulderW, tl = b.torsoLen;
    return [item('torso', 24, poly([[-s - 3, -tl + 8], [-s - 3, -tl + 34], [-s + 8, -tl + 34], [-s + 8, -tl + 8]]), 'cloth')]; },
  fur_torso: (b) => { const L = [], R = [], n = 7;
    for (let i = 0; i <= n; i++) { const y = 2 - (b.torsoLen + 2) * i / n, w = b.waistW + (b.shoulderW - b.waistW) * i / n, o = i % 2 ? 5 : 2; L.push([-(w + o), y]); R.push([w + o, y]); }
    return [item('torso', 27, poly([...L, [0, -b.torsoLen - 4], ...R.reverse()]))]; },
  ponytail: ({ hr, top, cy }) => [{ bone: 'head', z: 24, paths: [
    { d: `M${r2(-0.9 * hr)} ${r2(cy + 0.1 * hr)}Q${r2(-hr)} ${r2(top - 0.1 * hr)} 0 ${r2(top - 0.1 * hr)}Q${r2(hr * 0.9)} ${r2(top - 0.1 * hr)} ${r2(0.85 * hr)} ${r2(cy - 0.3 * hr)}L${r2(0.1 * hr)} ${r2(cy - 0.7 * hr)}L${r2(-0.6 * hr)} ${r2(cy - 0.2 * hr)}Z`, fill: 'hair' },
    { d: `M${r2(-0.8 * hr)} ${r2(cy - 0.5 * hr)}Q${r2(-2.0 * hr)} ${r2(cy - 0.2 * hr)} ${r2(-1.9 * hr)} ${r2(cy + 2.2 * hr)}Q${r2(-1.3 * hr)} ${r2(cy + 1.2 * hr)} ${r2(-0.6 * hr)} ${r2(cy - 0.1 * hr)}Z`, fill: 'hair' }] }],
  braids: ({ hr, top, cy }) => [{ bone: 'head', z: 24, paths: [
    { d: `M${r2(-0.9 * hr)} ${r2(cy + 0.1 * hr)}Q${r2(-hr)} ${r2(top - 0.1 * hr)} 0 ${r2(top - 0.1 * hr)}Q${r2(hr)} ${r2(top - 0.1 * hr)} ${r2(0.9 * hr)} ${r2(cy - 0.2 * hr)}L${r2(0.2 * hr)} ${r2(cy - 0.6 * hr)}L${r2(-0.5 * hr)} ${r2(cy - 0.2 * hr)}Z`, fill: 'hair' },
    ...[0, 1, 2, 3].map((i) => ({ d: ell(-0.95 * hr - i * 0.06 * hr, cy + (0.7 + i * 0.75) * hr, 0.3 * hr, 0.42 * hr), fill: 'hair' }))] }],
  udeng: ({ hr, top, cy }) => [{ bone: 'head', z: 24, paths: [
    { d: `M${r2(-0.88 * hr)} ${r2(cy - 0.3 * hr)}L${r2(-0.9 * hr)} ${r2(top + 0.2 * hr)}L${r2(0.9 * hr)} ${r2(top + 0.2 * hr)}L${r2(0.86 * hr)} ${r2(cy - 0.3 * hr)}Z`, fill: 'near' },
    { d: poly([[0.5 * hr, top + 0.2 * hr], [0.9 * hr, top - 0.9 * hr], [1.15 * hr, top + 0.2 * hr]]), fill: 'near' },
    { d: poly([[-0.88 * hr, cy - 0.3 * hr], [-0.9 * hr, top + 0.2 * hr], [-0.7 * hr, top + 0.2 * hr], [-0.7 * hr, cy - 0.3 * hr]]), fill: 'accent', opacity: 0.8 }] }],
  hair_cap: ({ hr, top, cy }) => [item('head', 24, `M${r2(-0.88 * hr)} ${r2(cy)}Q${r2(-hr)} ${r2(top - 0.2 * hr)} 0 ${r2(top - 0.2 * hr)}Q${r2(0.95 * hr)} ${r2(top - 0.2 * hr)} ${r2(0.82 * hr)} ${r2(cy - 0.45 * hr)}L${r2(-0.1 * hr)} ${r2(cy - 0.55 * hr)}Z`, 'hair')],
  kacamata: ({ hr, cy }) => [{ bone: 'head', z: 31, paths: [
    { d: ell(0.45 * hr, cy - 0.05 * hr, 0.32 * hr, 0.3 * hr), fill: 'pale', opacity: 0.55 }, { d: ell(-0.1 * hr, cy - 0.05 * hr, 0.26 * hr, 0.3 * hr), fill: 'pale', opacity: 0.4 },
    { d: poly([[0.15 * hr, cy - 0.15 * hr], [0.2 * hr, cy - 0.05 * hr], [-0.05 * hr, cy - 0.05 * hr]]), fill: 'pale', opacity: 0.6 }] }],
  veil: ({ hr, top, cy }) => [item('head', 27, `M${r2(0.2 * hr)} ${r2(top - 0.15 * hr)}Q${r2(-1.1 * hr)} ${r2(top)} ${r2(-1.25 * hr)} ${r2(cy + 0.5 * hr)}L${r2(-1.6 * hr)} ${r2(cy + 2.6 * hr)}L${r2(-0.1 * hr)} ${r2(cy + 2.4 * hr)}L${r2(0.55 * hr)} ${r2(cy + 0.4 * hr)}Q${r2(0.9 * hr)} ${r2(top + 0.3 * hr)} ${r2(0.2 * hr)} ${r2(top - 0.15 * hr)}Z`, 'cloth')],
  beskap: (b) => { const s = b.shoulderW, tl = b.torsoLen;
    return [{ bone: 'torso', z: 26, paths: [
      { d: `M${r2(-b.waistW - 1.5)} 4L${r2(-s - 2)} ${r2(-tl + 6)}L${r2(-3)} ${r2(-tl + 1)}L${r2(0)} ${r2(-tl * 0.45)}L${r2(3)} ${r2(-tl + 1)}L${r2(s + 2)} ${r2(-tl + 6)}L${r2(b.waistW + 1.5)} 4Z`, fill: 'cloth' },
      { d: poly([[-1.2, -tl + 4], [1.2, -tl + 4], [1.2, 3], [-1.2, 3]]), fill: 'accent', opacity: 0.7 }] }]; },
  pikulan: (b) => { const s = b.shoulderW, tl = b.torsoLen, y = -tl + 5;
    return [{ bone: 'torso', z: 38, paths: [
      { d: poly([[-s * 4.2, y - 3], [s * 4.2, y + 3], [s * 4.2, y + 5], [-s * 4.2, y - 1]]), fill: 'near' },
      { d: poly([[-s * 4, y], [-s * 4 - 1, y + 28], [-s * 4 + 1, y + 28]]), fill: 'near' }, { d: poly([[s * 4.2, y + 5], [s * 4.2 - 1, y + 36], [s * 4.2 + 1, y + 36]]), fill: 'near' },
      { d: ell(-s * 4, y + 36, 16, 8), fill: 'cloth' }, { d: ell(s * 4.2, y + 44, 16, 8), fill: 'cloth' }] }]; },
  cangkul_pundak: (b) => { const s = b.shoulderW, tl = b.torsoLen;
    return [{ bone: 'torso', z: 37, paths: [
      { d: poly([[-s - 10, -tl + 38], [-s - 7, -tl + 40], [s + 22, -tl - 34], [s + 19, -tl - 36]]), fill: 'near' },
      { d: poly([[s + 14, -tl - 38], [s + 34, -tl - 28], [s + 30, -tl - 18], [s + 18, -tl - 30]]), fill: 'near' }] }]; },
  tas_buku: (b) => { const s = b.shoulderW, tl = b.torsoLen;
    return [{ bone: 'torso', z: 24, paths: [{ d: poly([[-s - 6, -tl + 10], [-s - 6, -tl + 30], [-s + 6, -tl + 30], [-s + 6, -tl + 10]]), fill: 'cloth' },
      { d: poly([[-s - 6, -tl + 15], [-s + 6, -tl + 15], [-s + 6, -tl + 17], [-s - 6, -tl + 17]]), fill: 'accent', opacity: 0.7 }] }]; },
  stump: ({ hr, cy }) => [{ bone: 'neck', z: 24, paths: [{ d: ell(0, -3, 4.5, 3), fill: 'far' }, { d: ell(0, -3.5, 2.2, 1.4), fill: 'accent', opacity: 0.55 }] }],
  head_held: (b) => { const h = b.lowerArm + 8, hr = b.hr;
    return [{ bone: 'armL_near', z: 36, paths: [{ d: ell(0, h + hr * 0.6, hr * 0.8, hr), fill: 'near' }, { d: ell(hr * 0.35, h + hr * 0.45, 3.4, 2.6), fill: 'accent', opacity: 0.5 }, { d: ell(hr * 0.35, h + hr * 0.45, 1.5, 1.2), fill: 'accent' }] }]; },
  lubang: (b) => { const s = b.shoulderW, tl = b.torsoLen;
    return [{ bone: 'torso', z: 38, paths: [{ d: ell(-s * 0.55, -tl * 0.5, 6.5, 15), fill: 'accent', opacity: 0.25 }, { d: ell(-s * 0.55, -tl * 0.5, 4.8, 12), fill: 'near' }] }]; },
  pocong_body: (b) => { const bw = b.shoulderW * 1.15, top = -b.torsoLen - b.neckLen, bot = b.thigh + b.shin + 7;
    return [{ bone: 'torso', z: 40, paths: [
      { d: `M${r2(-bw)} ${r2(top)}Q${r2(-bw * 1.2)} ${r2(bot * 0.3)} ${r2(-bw * 0.8)} ${r2(bot)}L${r2(bw * 0.8)} ${r2(bot)}Q${r2(bw * 1.2)} ${r2(bot * 0.3)} ${r2(bw)} ${r2(top)}Z`, fill: 'pale' },
      { d: poly([[-bw * 0.8, bot], [-bw * 1.2, bot + 9], [-bw * 0.4, bot + 4], [0, bot + 10], [bw * 0.4, bot + 4], [bw * 1.2, bot + 9], [bw * 0.8, bot]]), fill: 'pale' }] }]; },
  gown: (b, p) => { const sW = b.shoulderW, hw = b.hipW, tl = b.torsoLen, gl = b.thigh + b.shin + 14;
    return [item('hips', 36, `M${r2(-sW)} ${r2(-tl + 4)}Q${r2(-sW * 1.15)} ${r2(-tl * 0.3)} ${r2(-hw * 1.2)} 0L${r2(-hw * 2.3)} ${gl}Q${r2(-hw * 1.6)} ${gl - 6} ${r2(-hw * 1.1)} ${gl + 2}Q${r2(-hw * 0.4)} ${gl - 5} ${r2(hw * 0.2)} ${gl + 3}Q${r2(hw * 0.9)} ${gl - 5} ${r2(hw * 1.5)} ${gl + 1}L${r2(hw * 2.1)} ${gl}L${r2(hw * 1.2)} 0Q${r2(sW * 1.15)} ${r2(-tl * 0.3)} ${r2(sW)} ${r2(-tl + 4)}Z`, p?.tone ?? 'pale')]; },
};

export const ACCESSORY_NAMES = Object.keys(ACC);

export function buildRig(def) {
  const b = { ...DEFAULT_BASE, ...def.base };
  const hr = b.headR, cy = -hr * 0.95, top = -hr * 1.95, dims = { ...b, hr, cy, top };
  const tones = { arms: 'near', legs: 'near', head: 'near', neck: 'near', ...def.tones };
  const far = (t) => (t === 'pale' ? 'pale2' : t === 'near' ? 'far' : t);
  const hide = new Set(def.hide ?? []);
  const lw = b.limbW;
  const bones = [
    { id: 'hips', parent: null, offset: [0, 0] }, { id: 'torso', parent: 'hips', offset: [0, 2] },
    { id: 'neck', parent: 'torso', offset: [0, -b.torsoLen] }, { id: 'head', parent: 'neck', offset: [0, -b.neckLen] },
    ...['far', 'near'].flatMap((s) => [
      { id: `armU_${s}`, parent: 'torso', offset: [0, -b.torsoLen + 7] }, { id: `armL_${s}`, parent: `armU_${s}`, offset: [0, b.upperArm] },
      { id: `thigh_${s}`, parent: 'hips', offset: [0, 4] }, { id: `shin_${s}`, parent: `thigh_${s}`, offset: [0, b.thigh] },
    ]),
  ];
  const draw = [];
  const add = (it) => { if (!hide.has(it.bone)) draw.push(it); };
  for (const s of ['far', 'near']) {
    const zl = s === 'far' ? 10 : 30, za = s === 'far' ? 11 : 31;
    const lt = s === 'far' ? far(tones.legs) : tones.legs, at = s === 'far' ? far(tones.arms) : tones.arms;
    add(item(`thigh_${s}`, zl, capsule(b.thigh, lw * 1.15, lw * 0.9), lt));
    add({ bone: `shin_${s}`, z: zl, paths: [{ d: capsule(b.shin, lw * 0.9, lw * 0.7), fill: lt },
      { d: poly([[-lw * 0.45, b.shin - 4], [lw * 0.45, b.shin - 4], [b.footLen, b.shin + 3], [b.footLen, b.shin + 5], [-lw * 0.45, b.shin + 5]]), fill: lt }] });
    add(item(`armU_${s}`, za, capsule(b.upperArm, lw * 0.85, lw * 0.7), at));
    add({ bone: `armL_${s}`, z: za, paths: [{ d: capsule(b.lowerArm, lw * 0.7, lw * 0.55), fill: at }, { d: ell(0, b.lowerArm + 1, lw * 0.38, lw * 0.42), fill: at }] });
  }
  add(item('hips', 20, ell(0, 0, b.hipW, b.hipW * 0.75), tones.legs));
  add(item('torso', 21, `M${-b.waistW} 2L${-b.shoulderW} ${-b.torsoLen + 6}Q${-b.shoulderW} ${-b.torsoLen} 0 ${-b.torsoLen}Q${b.shoulderW} ${-b.torsoLen} ${b.shoulderW} ${-b.torsoLen + 6}L${b.waistW} 2Z`, def.torsoTone ?? tones.legs));
  add(item('neck', 22, poly([[-3, 2], [-3, -b.neckLen - 1], [3, -b.neckLen - 1], [3, 2]]), tones.neck));
  const headPaths = [{ d: ell(0, cy, hr * 0.82, hr), fill: tones.head }];
  if (def.nose !== false) headPaths.push({ d: poly([[hr * 0.75, cy - 1], [hr * 1.1, cy + hr * 0.25], [hr * 0.7, cy + hr * 0.3]]), fill: tones.head });
  add({ bone: 'head', z: 23, paths: headPaths });
  for (const [name, p] of def.accessories ?? []) {
    if (!ACC[name]) throw new Error(`Aksesori tidak dikenal: ${name}`);
    ACC[name](dims, p).forEach(add);
  }
  const ground = def.ground === 'body'
    ? [{ bone: 'torso', p: [0, b.thigh + b.shin + 17] }]
    : ['near', 'far'].map((s) => ({ bone: `shin_${s}`, p: [b.footLen * 0.3, b.shin + 5] }));
  const rig = {
    schema_version: 1, id: def.id, name: def.name, style: def.style ?? {}, palette: { ...PALETTE, ...def.palette },
    metrics: { leg: b.thigh + b.shin, restFootY: 0, headR: b.headR, torsoLen: b.torsoLen, upperArm: b.upperArm, lowerArm: b.lowerArm, shoulderW: b.shoulderW, hipW: b.hipW },
    hidden: def.hide ?? [], bones, draw, ground,
  };
  const w = solveFK(rig, {});
  rig.metrics.restFootY = r2(Math.max(...ground.map((g) => pointOf(w[g.bone], g.p)[1])));
  return rig;
}
export { REQUIRED_BONES };
