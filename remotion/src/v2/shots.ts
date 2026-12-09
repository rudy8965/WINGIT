// Desa Sebelum Magrib V2: 213 shot dari docs/DESA_MAGRIB_V2.shotlist.md (rows.json dibuat dari tabelnya)
import rows from './rows.json';
export type Opt = Record<string, any>;
export type Cam = { z: [number, number]; f: [number, number]; pan: [number, number, number, number]; ease: 'io' | 'out' | 'lin'; shake: number; fd: [number, number]; rk: number };
export type Tr = 'DISOLV' | 'MATCH' | 'KABUT' | 'PUSH' | 'GELAP' | 'LAMPU' | 'WHIP' | 'HARD';
export type Shot = { no: number; r: [number, number]; set: string; cam: Cam; tr: Tr; o: Opt; cast?: any[]; isi: string };
export const TRD: Record<Tr, number> = { DISOLV: 0.42, MATCH: 0.3, KABUT: 0.8, PUSH: 0.4, GELAP: 0.6, LAMPU: 0.5, WHIP: 0.34, HARD: 0 };
const parseTr = (s: string): Tr => { const u = s.toUpperCase(); for (const k of ['KABUT', 'GELAP', 'LAMPU', 'WHIP', 'MATCH', 'PUSH', 'DISOLV', 'HARD'] as Tr[]) if (u.startsWith(k)) return k; return u.startsWith('STATIK') ? 'HARD' : 'DISOLV'; };
const parseCam = (s: string): Cam => {
  const u = s.toUpperCase(), c: Cam = { z: [1.04, 1.08], f: [960, 560], pan: [0, 0, 0, 0], ease: 'io', shake: 0, fd: [1, 1], rk: 0 };
  const right = /KIRI→KANAN|KANAN\b/.test(u) && !/KANAN→KIRI/.test(u), left = /KANAN→KIRI|KIRI\b/.test(u) && !/KIRI→KANAN/.test(u);
  if (u.includes('DOLLY-IN')) c.z = [1.06, 1.3];
  if (u.includes('DOLLY-OUT')) c.z = [1.34, 1.06];
  if (u.includes('PUSH-ZOOM')) { c.z = [1.1, 1.7]; c.ease = 'out'; }
  if (u.startsWith('PAN') || u.includes('PAN ')) { const d = left ? -1 : 1; c.pan = [-d * 150, 0, d * 150, 0]; c.z = [1.16, 1.16]; }
  if (u.includes('TILT')) { const dn = /BAWAH|TURUN/.test(u); c.pan = [0, dn ? -120 : 120, 0, dn ? 120 : -120]; c.z = [1.2, 1.2]; }
  if (u.includes('ORBIT')) { c.pan = [-110, 20, 110, -20]; c.z = [1.2, 1.3]; }
  if (u.includes('HANDHELD')) c.shake = 1;
  if (u.includes('WHIP')) { c.pan = [-60, 0, 260, 0]; c.ease = 'out'; c.z = [1.1, 1.1]; }
  if (u.includes('RACK')) { c.fd = [0.5, 1.5]; c.rk = 7; }
  return c;
};
// Penyesuaian per shot: o = pilihan set, oR = pilihan yang berubah selama shot [awal, akhir], f/z/pan/fd/rk menimpa kamera
export type Dress = { o?: Opt; oR?: Record<string, [number, number]>; f?: [number, number]; z?: [number, number]; pan?: [number, number, number, number]; fd?: [number, number]; rk?: number; ease?: Cam['ease']; shake?: number; cast?: any[] };
export const DRESS: Record<number, Dress> = {};
export const addDress = (d: Record<number, Dress>) => Object.assign(DRESS, d);
export const build = (): Shot[] => (rows as any[]).map((r) => {
  const d = DRESS[r.no] ?? {}, cam = parseCam(r.cam);
  if (d.f) cam.f = d.f; if (d.z) cam.z = d.z; if (d.pan) cam.pan = d.pan; if (d.fd) cam.fd = d.fd; if (d.rk !== undefined) cam.rk = d.rk; if (d.ease) cam.ease = d.ease; if (d.shake !== undefined) cam.shake = d.shake;
  return { no: r.no, r: r.r, set: r.set, cam, tr: parseTr(r.tr), o: { ...(d.o ?? {}) }, cast: d.cast, isi: r.isi };
});
