// Bantuan hitung umum untuk alat visual baru (berdiri sendiri, tidak mengimpor folder video lain).
export const W = 1080, H = 1920;
export const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const sm = (u: number) => { const x = cl(u); return x * x * (3 - 2 * x); };
export const mix = (a: number, b: number, u: number) => a + (b - a) * u;
export const sn = Math.sin, cs = Math.cos;
/** acak berbenih 0..1 */
export const R = (a: number, b = 0) => { const x = Math.sin(a * 127.1 + b * 311.7 + 7.7) * 43758.5453; return x - Math.floor(x); };
let n = 0;
/** id unik untuk defs SVG */
export const uid = (p = 'v') => `${p}${(n = (n + 1) % 1e9).toString(36)}`;
export const rad = (d: number) => (d * Math.PI) / 180;
/** gerak angin pelan: gabungan tiga gelombang tak sefase (nilai kira-kira -1..1) */
export const angin = (t: number, seed = 0) => 0.6 * sn(t * 0.8 + seed) + 0.3 * sn(t * 1.9 + seed * 1.7) + 0.1 * sn(t * 4.1 + seed * 3.1);
/** denyut api kecil: tak beraturan, sesekali meredup */
export const kedip = (t: number, seed = 0) => 0.92 + 0.05 * sn(t * 8.3 + seed) + 0.035 * sn(t * 18.7 + seed * 1.7) + 0.025 * sn(t * 39 + seed * 2.3) - 0.07 * Math.max(0, sn(t * 1.7 + seed) - 0.88) * 8;
