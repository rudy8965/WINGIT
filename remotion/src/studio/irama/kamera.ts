// GERAK KAMERA PER SHOT (dipakai mulai video sesudah Pak Sastro).
//
// Masalah lama: kamera hampir diam, hanya zoom linear kecil per shot.
// Alat ini memberi gerak kamera yang bisa dipasang per shot di storyboard, digabung bebas:
//   dorong  : kamera mendekat pelan ke satu titik (wajah, tangan, pintu), titik itu bergeser ke tengah layar
//   mundur  : kebalikan dorong, dunia terbuka pelan (cocok untuk penutup atau rasa sendirian)
//   geser   : kamera bergeser sejajar (truck/pedestal), dx dy dalam piksel layar
//   ikut    : kamera mengikuti tokoh yang berjalan, dengan sedikit telat seperti juru kamera sungguhan
//   getar   : guncangan saat kaget, kuat lalu mereda dalam ±0,6 detik, ada sedikit putaran
//   hentak  : zoom cepat 0,12 detik saat kejutan (crash zoom kecil), lalu tertahan
//   genggam : goyang tangan halus terus-menerus (tegang, mengendap)
//   miring  : kamera miring pelan (dutch), rasa tidak beres
// Semua gerak halus: dorong biasa 6-14%, getar 8-18 px, miring 1-3 derajat.
// Layar tidak pernah memperlihatkan tepi gambar: zoom aman dihitung sekali per shot (tetap selama shot, tidak ikut bergoyang).

export type Titik = [number, number];
export type Lengkung = 'io' | 'in' | 'out' | 'lin';
type Rentang = { /** awal dan akhir gerak, pecahan shot 0..1 (bawaan 0 dan 1) */ mulai?: number; akhir?: number; ease?: Lengkung };

export type Gerak =
  | ({ jenis: 'dorong'; ke: Titik; z?: number; pusat?: number } & Rentang)
  | ({ jenis: 'mundur'; dari: Titik; z?: number; pusat?: number } & Rentang)
  | ({ jenis: 'geser'; dx?: number; dy?: number } & Rentang)
  | { jenis: 'ikut'; jalur: (t: number) => Titik; layar?: Titik; telat?: number; kuat?: number }
  | { jenis: 'getar'; pada?: number; kuat?: number; lama?: number }
  | { jenis: 'hentak'; pada?: number; z?: number; ke?: Titik }
  | { jenis: 'genggam'; kuat?: number }
  | ({ jenis: 'miring'; sudut: number } & Rentang);

export type Pose = { z: number; fx: number; fy: number; tx: number; ty: number; rot: number };

const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a: number, b: number, u: number) => a + (b - a) * u;
const lengkung = (u: number, e: Lengkung = 'io') => {
  const x = cl(u);
  if (e === 'lin') return x;
  if (e === 'in') return x * x * x;
  if (e === 'out') return 1 - (1 - x) ** 3;
  return x * x * (3 - 2 * x);
};
const kemajuan = (g: Rentang, p: number) => lengkung((p - (g.mulai ?? 0)) / Math.max(1e-6, (g.akhir ?? 1) - (g.mulai ?? 0)), g.ease);
/** derau halus berbenih (nilai kira-kira -1..1), dipakai untuk getar dan genggam */
const derau = (t: number, s: number) => 0.55 * Math.sin(t * 1.0 + s * 1.7) + 0.3 * Math.sin(t * 2.3 + s * 4.1) + 0.15 * Math.sin(t * 5.3 + s * 2.9);

/**
 * Pose kamera pada detik ts di dalam shot (0..dur). W H = ukuran layar.
 * Hasilnya dipakai sebagai: layar = pusat + (dunia - f) * z + (tx, ty), lalu diputar rot derajat di tengah layar.
 */
export function poseKamera(gerak: Gerak[], ts: number, dur: number, W: number, H: number): Pose {
  const p = cl(ts / Math.max(0.05, dur)), c: Titik = [W / 2, H / 2];
  let z = 1, f: Titik = c, tx = 0, ty = 0, rot = 0, punyaFokus = false;
  for (const g of gerak) {
    if (g.jenis === 'dorong' || g.jenis === 'mundur') {
      const e = kemajuan(g, p), titik = g.jenis === 'dorong' ? g.ke : g.dari, a = g.z ?? 0.1, u = g.jenis === 'dorong' ? e : 1 - e;
      z *= 1 + a * u;
      // titik fokus tetap di tempatnya saat zoom, lalu digeser ke arah tengah layar sebanyak `pusat`
      f = titik; punyaFokus = true;
      const pu = (g.pusat ?? 0.35) * u; tx += (c[0] - titik[0]) * pu; ty += (c[1] - titik[1]) * pu;
    } else if (g.jenis === 'geser') {
      const e = kemajuan(g, p); tx += (g.dx ?? 0) * e; ty += (g.dy ?? 0) * e;
    } else if (g.jenis === 'ikut') {
      // telat: kamera melihat posisi tokoh rata-rata beberapa saat ke belakang (seperti juru kamera yang menyusul)
      const tl = g.telat ?? 0.35, n = 8; let sx = 0, sy = 0, sw = 0;
      for (let i = 0; i < n; i++) { const w = Math.exp(-i / 2.5), q = g.jalur(Math.max(0, ts - (tl * i) / (n - 1))); sx += q[0] * w; sy += q[1] * w; sw += w; }
      const lay = g.layar ?? c, k = g.kuat ?? 1;
      tx += (lay[0] - sx / sw) * k; ty += (lay[1] - sy / sw) * k;
    } else if (g.jenis === 'miring') {
      rot += g.sudut * kemajuan(g, p);
    }
  }
  // efek sesaat (dalam detik, bukan pecahan shot)
  for (const g of gerak) {
    if (g.jenis === 'getar') {
      const d = ts - (g.pada ?? 0), lama = g.lama ?? 0.6;
      if (d >= 0 && d < lama * 1.6) {
        const amp = (g.kuat ?? 12) * Math.exp(-d / (lama * 0.35)) * cl(d / 0.02);
        tx += amp * derau(d * 38, 1); ty += amp * 0.8 * derau(d * 41, 7); rot += amp * 0.05 * derau(d * 29, 3);
      }
    } else if (g.jenis === 'hentak') {
      const d = ts - (g.pada ?? 0);
      if (d > 0) { const u = lengkung(d / 0.12, 'out'); z *= 1 + (g.z ?? 0.06) * u; if (g.ke && !punyaFokus) { f = g.ke; punyaFokus = true; } }
    } else if (g.jenis === 'genggam') {
      const k = g.kuat ?? 1; tx += 3.2 * k * derau(ts * 0.9, 11); ty += 2.6 * k * derau(ts * 0.8, 23); rot += 0.12 * k * derau(ts * 0.6, 5);
    }
  }
  return { z, fx: f[0], fy: f[1], tx, ty, rot };
}

/** zoom tambahan supaya tepi gambar tidak pernah terlihat selama shot (dihitung dari sampel, tetap sepanjang shot) */
export function zoomAman(gerak: Gerak[], dur: number, W: number, H: number, sampel = 32): number {
  const pose = Array.from({ length: sampel + 1 }, (_, i) => poseKamera(gerak, (dur * i) / sampel, dur, W, H));
  const muat = (E: number) => pose.every((q) => {
    const r = (q.rot * Math.PI) / 180, cs = Math.cos(r), sn = Math.sin(r);
    return ([[0, 0], [W, 0], [0, H], [W, H]] as Titik[]).every(([sx, sy]) => {
      // batalkan putaran di tengah layar, lalu: dunia = f + ((layar - pusat) / E - t) / z
      const ux = (sx - W / 2) * cs + (sy - H / 2) * sn, uy = -(sx - W / 2) * sn + (sy - H / 2) * cs;
      const wx = q.fx + (ux / E - q.tx) / q.z, wy = q.fy + (uy / E - q.ty) / q.z;
      return wx >= -1 && wx <= W + 1 && wy >= -1 && wy <= H + 1;
    });
  });
  if (muat(1)) return 1;
  let lo = 1, hi = 1.6;
  for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; if (muat(m)) hi = m; else lo = m; }
  return hi;
}

/** transform SVG untuk satu pose kamera; ekstra = zoom aman shot ini (di tengah layar) */
export const transformKamera = (q: Pose, W: number, H: number, ekstra = 1) =>
  `rotate(${q.rot.toFixed(3)} ${W / 2} ${H / 2}) translate(${W / 2} ${H / 2}) scale(${ekstra}) translate(${q.tx.toFixed(2)} ${q.ty.toFixed(2)}) scale(${q.z.toFixed(5)}) translate(${(-q.fx).toFixed(2)} ${(-q.fy).toFixed(2)})`;

/**
 * Gerak bawaan dari kode kamera storyboard lama (WIDE, DI, DO, PAN KIRI/KANAN, TILT NAIK/TURUN, CU, STATIK),
 * dipakai bila shot tidak memberi `gerak` sendiri. Lebih pelan dan berease, bukan zoom linear.
 */
export function gerakDariKode(cam: string, dur: number, W: number, H: number): Gerak[] {
  const u = cam.toUpperCase(), c: Titik = [W / 2, H * 0.48], laju = Math.min(0.14, 0.018 * dur + 0.02);
  if (u.startsWith('STATIK')) return [{ jenis: 'genggam', kuat: 0.5 }];
  if (u.startsWith('PAN')) { const d = u.includes('KIRI') ? -1 : 1; return [{ jenis: 'geser', dx: -d * W * 0.12, ease: 'io' }, { jenis: 'dorong', ke: c, z: 0.03, pusat: 0 }]; }
  if (u.startsWith('TILT')) { const d = u.includes('NAIK') ? 1 : -1; return [{ jenis: 'geser', dy: d * H * 0.06, ease: 'io' }, { jenis: 'dorong', ke: c, z: 0.03, pusat: 0 }]; }
  if (u.startsWith('DO')) return [{ jenis: 'mundur', dari: c, z: laju, pusat: 0, ease: 'out' }];
  return [{ jenis: 'dorong', ke: c, z: laju, pusat: 0, ease: u.startsWith('CU') ? 'io' : 'lin' }];
}

export { mix as campur };
