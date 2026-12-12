import React, { createContext, useContext } from 'react';
// Angin bersama untuk semua aset latar studio WINGIT: pohon, daun, rumput, kain, air, kabut dan api memakai
// satu angin yang sama, jadi seluruh adegan bergerak senada. Kuatnya mengikuti narasi:
//   tenang 0.1 · pelan 0.25 (bawaan, narasi santai: daun bergerak pelan) · sedang 0.5 · kencang 0.85 (hanya bila
//   narasi menyebut angin kencang atau suasananya mencekam).
// Pakai: <SuasanaAngin kuat={ANGIN.kencang}>...adegan...</SuasanaAngin>. Tiap aset juga menerima prop angin untuk
// mengganti kuatnya sendiri (mis. tirai di dalam rumah lebih tenang daripada pohon di luar).

const sn = Math.sin;
export type Angin = { kuat: number; arah: 1 | -1 };
export const ANGIN = { tenang: 0.1, pelan: 0.25, sedang: 0.5, kencang: 0.85 } as const;
export const AnginCtx = createContext<Angin>({ kuat: ANGIN.pelan, arah: 1 });

/** Set angin satu adegan. arah 1 = bertiup ke kanan. */
export const SuasanaAngin: React.FC<{ kuat: number; arah?: 1 | -1; children?: React.ReactNode }> = ({ kuat, arah = 1, children }) =>
  React.createElement(AnginCtx.Provider, { value: { kuat, arah } }, children);

/** Angin yang berlaku di aset ini: dari <SuasanaAngin>, atau dari prop angin bila diberi. */
export const useAngin = (kuat?: number): Angin => { const a = useContext(AnginCtx); return kuat === undefined ? a : { ...a, kuat }; };

/** Hembusan: nilai halus kira-kira −1..1 yang merambat menyusuri x (benda di kiri bergoyang lebih dulu bila angin ke kanan),
 *  dengan tiupan kuat sesekali. Makin kuat angin, makin cepat iramanya. */
export const hembus = (t: number, x: number, kuat: number, seed = 0, arah: 1 | -1 = 1) => {
  const sp = 0.55 + kuat * 1.5, kx = 0.0028 * arah;
  const g = 0.5 * sn(t * 1.13 * sp - x * kx + seed) + 0.3 * sn(t * 2.31 * sp - x * kx * 1.7 + seed * 1.7) + 0.2 * sn(t * 0.41 * sp + seed * 2.9);
  const tiup = Math.pow(Math.max(0, sn(t * 0.27 * sp - x * kx * 0.6 + seed * 0.7)), 3);
  return g * (0.6 + 0.9 * tiup);
};

/** Condong tetap searah angin: hampir nol saat pelan, nyata saat kencang. */
export const condongAngin = (a: Angin) => a.arah * a.kuat * a.kuat;

/** Kibar cepat untuk ujung kain dan daun: u = posisi sepanjang benda 0..1 (gelombang merambat ke ujung). */
export const kibar = (t: number, u: number, kuat: number, seed = 0) => sn(t * (3.2 + kuat * 9) - u * 4.2 + seed) * 0.7 + sn(t * (5.1 + kuat * 13) - u * 7 + seed * 1.9) * 0.3;
