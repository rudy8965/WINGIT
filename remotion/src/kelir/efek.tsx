import React from 'react';
import { W, H } from './art';

// EFEK KAMERA & TRANSISI. Semua murni fungsi waktu (t detik) agar deterministik di Remotion.
const ease = (x: number) => x * x * (3 - 2 * x);
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));

// ---- fungsi kamera: hasilkan {z, ox, oy, rot} untuk dipakai di transform grup adegan ----
export type Cam = { z: number; ox: number; oy: number; rot: number };
export const camDiam: Cam = { z: 1, ox: 0, oy: 0, rot: 0 };
/** zoom tegang perlahan dari z0 ke z1 selama dur detik, dimulai pada t0 */
export const camZoomTegang = (t: number, t0: number, dur: number, z0 = 1, z1 = 1.35): Cam => ({ z: z0 + (z1 - z0) * ease(clamp((t - t0) / dur)), ox: 0, oy: 0, rot: 0 });
/** jumpscare: zoom cepat 0.12 dtk, tahan, lalu getar kuat */
export const camJumpscare = (t: number, t0: number, z1 = 1.8): Cam => { const k = t - t0; if (k < 0) return camDiam; const zi = ease(clamp(k / 0.12)); const sh = k < 0.9 ? Math.sin(k * 90) * 16 * (1 - k / 0.9) : 0; return { z: 1 + (z1 - 1) * zi, ox: sh, oy: Math.cos(k * 77) * 12 * (k < 0.9 ? 1 - k / 0.9 : 0), rot: Math.sin(k * 60) * 1.2 * (k < 0.9 ? 1 - k / 0.9 : 0) }; };
/** getar terus-menerus (gempa/rumah bergetar), amp dalam px */
export const camGetar = (t: number, amp = 8): Cam => ({ z: 1.02, ox: Math.sin(t * 61) * amp, oy: Math.cos(t * 53) * amp, rot: Math.sin(t * 37) * 0.3 });
/** napas: gerak pelan masuk-keluar, seperti kamera genggam */
export const camNapas = (t: number, amp = 6): Cam => ({ z: 1.015 + Math.sin(t * 0.7) * 0.01, ox: Math.sin(t * 0.43) * amp, oy: Math.cos(t * 0.37) * amp, rot: Math.sin(t * 0.3) * 0.2 });
/** dolly-in lurus ke titik fokus (fx, fy) */
export const camDolly = (t: number, t0: number, dur: number, fx: number, fy: number, z1 = 1.6): Cam => { const k = ease(clamp((t - t0) / dur)); return { z: 1 + (z1 - 1) * k, ox: (W / 2 - fx) * (z1 - 1) * k, oy: (H / 2 - fy) * (z1 - 1) * k, rot: 0 }; };
/** pan menyamping */
export const camPan = (t: number, t0: number, dur: number, dx: number): Cam => ({ z: 1.12, ox: dx * ease(clamp((t - t0) / dur)), oy: 0, rot: 0 });
/** miring tak wajar (dutch angle) */
export const camMiring = (a = 6): Cam => ({ z: 1.08, ox: 0, oy: 0, rot: a });

export const Kamera: React.FC<{ cam: Cam; children: React.ReactNode; pusat?: [number, number] }> = ({ cam, children, pusat = [W / 2, H / 2] }) => (
  <g transform={`translate(${pusat[0] + cam.ox} ${pusat[1] + cam.oy}) rotate(${cam.rot}) scale(${cam.z}) translate(${-pusat[0]} ${-pusat[1]})`}>{children}</g>);

// ---- overlay: taruh di atas adegan ----
/** lampu mati-nyala: gelapkan layar mengikuti pola kedip */
export const LampuKedip: React.FC<{ t: number; t0?: number; dur?: number }> = ({ t, t0 = 0, dur = 1.6 }) => { const k = t - t0; if (k < 0 || k > dur) return null; const p = [1, 0, 1, 0.2, 0.9, 0, 0, 0.7, 0, 1][Math.floor((k / dur) * 10) % 10]; return <rect width={W} height={H} fill="#000" opacity={0.85 * (1 - p)} />; };
/** kilatan putih singkat (petir/blitz) */
export const Kilat: React.FC<{ t: number; t0: number; kuat?: number }> = ({ t, t0, kuat = 0.8 }) => { const k = t - t0; if (k < 0 || k > 0.5) return null; const o = k < 0.06 ? 1 : k < 0.14 ? 0.1 : k < 0.2 ? 0.7 : Math.max(0, 0.3 - (k - 0.2)); return <rect width={W} height={H} fill="#e8eeff" opacity={o * kuat} />; };
/** vinyet gelap di tepi; kuat 0..1 */
export const Vinyet: React.FC<{ kuat?: number; id?: string }> = ({ kuat = 0.6, id = 'vin' }) => (<g><defs><radialGradient id={id} cx="50%" cy="50%" r="75%"><stop offset="55%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={kuat} /></radialGradient></defs><rect width={W} height={H} fill={`url(#${id})`} /></g>);
/** vinyet berdenyut (detak jantung) */
export const VinyetDetak: React.FC<{ t: number; bpm?: number; id?: string }> = ({ t, bpm = 90, id = 'vind' }) => { const ph = (t * bpm / 60) % 1, b = Math.exp(-ph * 9) + 0.6 * Math.exp(-Math.abs(ph - 0.22) * 18); return <Vinyet kuat={0.45 + b * 0.35} id={id} />; };
/** glitch: potongan horizontal bergeser + garis scan, aktif pada jendela waktu */
export const Glitch: React.FC<{ t: number; t0: number; dur?: number; children: React.ReactNode }> = ({ t, t0, dur = 0.5, children }) => { const k = t - t0; if (k < 0 || k > dur) return <g>{children}</g>; const n = 5; return (<g>{children}{Array.from({ length: n }, (_, i) => { const y = ((Math.sin(k * 40 + i * 7) * 0.5 + 0.5) * (H - 160)) | 0, h = 40 + ((i * 53) % 90), dx = Math.sin(k * 90 + i * 3) * 50; return <g key={i}><clipPath id={`gl${i}`}><rect x={0} y={y} width={W} height={h} /></clipPath><g clipPath={`url(#gl${i})`} transform={`translate(${dx} 0)`} opacity={0.9}>{children}</g></g>; })}<g opacity={0.15}>{Array.from({ length: 24 }, (_, i) => <rect key={i} y={i * 80} width={W} height={3} fill="#000" />)}</g></g>); };
/** grain film halus bergerak */
export const Grain: React.FC<{ t: number; op?: number }> = ({ t, op = 0.12 }) => (<g opacity={op}>{Array.from({ length: 160 }, (_, i) => { const px = ((i * 977 + Math.floor(t * 24) * 131) % W), py = ((i * 613 + Math.floor(t * 24) * 271) % H); return <rect key={i} x={px} y={py} width={2} height={2} fill={i % 2 ? '#fff' : '#000'} />; })}</g>);

// ---- transisi: progres p 0..1 (0=adegan lama, 1=adegan baru) ----
/** potong keras dengan dip-hitam singkat di tengah */
export const TransisiDip: React.FC<{ p: number }> = ({ p }) => <rect width={W} height={H} fill="#000" opacity={Math.max(0, 1 - Math.abs(p - 0.5) * 4)} />;
/** bayangan menyapu: bentuk hitam organik menutup lalu membuka */
export const TransisiBayangan: React.FC<{ p: number }> = ({ p }) => { const c = p < 0.5 ? ease(p * 2) : 1 - ease((p - 0.5) * 2); const r = 1400 * c; return <g><circle cx={W / 2} cy={H * 0.55} r={r} fill="#000" /><circle cx={W * 0.2} cy={H * 0.7} r={r * 0.7} fill="#000" /><circle cx={W * 0.8} cy={H * 0.4} r={r * 0.8} fill="#000" /></g>; };
/** tirai kabut: kabut tebal lewat */
export const TransisiKabut: React.FC<{ p: number }> = ({ p }) => { const o = Math.sin(clamp(p) * Math.PI); return <g opacity={o}><rect width={W} height={H} fill="#aab6cc" opacity={0.55} filter="url(#kb16)" /></g>; };
/** kilat putih sebagai transisi */
export const TransisiKilat: React.FC<{ p: number }> = ({ p }) => <rect width={W} height={H} fill="#fff" opacity={Math.max(0, 1 - Math.abs(p - 0.5) * 7)} />;
/** menutup seperti mata (iris) menuju titik */
export const TransisiIris: React.FC<{ p: number; cx?: number; cy?: number }> = ({ p, cx = W / 2, cy = H / 2 }) => { const r = (p < 0.5 ? 1 - ease(p * 2) : ease((p - 0.5) * 2)) * 1500; return (<g><defs><mask id="iris"><rect width={W} height={H} fill="#fff" /><circle cx={cx} cy={cy} r={r} fill="#000" /></mask></defs><rect width={W} height={H} fill="#000" mask="url(#iris)" /></g>); };

/** pustaka resep: kombinasi umum */
export const resep = { jumpscare: (t: number, t0: number) => ({ cam: camJumpscare(t, t0), flash: <Kilat t={t} t0={t0} kuat={0.5} /> }) };
