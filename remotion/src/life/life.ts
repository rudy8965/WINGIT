// Pustaka "gerak hidup": helper deterministik (tanpa state) untuk berjalan, mulut, rambut/kain, kamera.
export const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
export const ease = (x: number) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
export const mixn = (a: number, b: number, k: number) => a + (b - a) * k;

/** Filter lag eksponensial: fn(t) "tertinggal" dengan konstanta waktu tau (detik). Dasar rambut, kain, kamera. */
export const lag = (fn: (t: number) => number, t: number, tau: number, n = 10) => {
  let s = 0, w = 0;
  for (let i = 0; i < n; i++) { const d = (i * tau * 3) / n, k = Math.exp(-d / tau); s += fn(t - d) * k; w += k; }
  return s / w;
};
/** Kecepatan numerik (satuan/detik). */
export const vel = (fn: (t: number) => number, t: number, h = 0.12) => (fn(t + h / 2) - fn(t - h / 2)) / h;

/** Frekuensi langkah (siklus/detik) agar kaki tumpu TIDAK meluncur: speed = px dunia/detik, s = skala tokoh. */
export const walkHz = (speed: number, stride = 1, s = 1) => Math.abs(speed) / (s * 165.5 * stride);

/** Ambil envelope amplitudo 60 Hz (hasil scripts/make_amp.py) pada waktu t detik -> bukaan mulut 0..1. */
export const ampAt = (arr: number[], t: number) => {
  const f = clamp(t * 60, 0, arr.length - 1), i = Math.floor(f), k = f - i;
  return mixn(arr[i] ?? 0, arr[Math.min(i + 1, arr.length - 1)] ?? 0, k);
};
export const mouthAt = (arr: number[], t: number, gate = 1) => clamp((ampAt(arr, t) - 0.07) / 0.55, 0, 1) * gate;

/** Getar tangan-bebas halus (px, derajat) untuk kamera. */
export const handheld = (t: number, amt = 1) => ({
  x: (Math.sin(t * 1.3) * 3 + Math.sin(t * 2.9 + 1) * 1.5) * amt,
  y: (Math.sin(t * 1.7 + 2) * 2.5 + Math.sin(t * 3.3) * 1.2) * amt,
  r: (Math.sin(t * 0.8 + 0.5) * 0.18 + Math.sin(t * 2.1) * 0.06) * amt,
});

/** Panjang langkah agar kaki tumpu tidak meluncur pada kadens tetap hz (default 0.9 siklus/dtk): berhenti mulus karena stride→0. */
export const strideFor = (speed: number, hz = 0.9, s = 1) => clamp(Math.abs(speed) / (165.5 * hz * s), 0, 1.3);
