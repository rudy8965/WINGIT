import React from 'react';
// Tipe data mesin video umum (studio). Satu video = satu objek Cerita.

/** Satu kalimat narasi dengan waktunya (detik). speech = rentang suara sebenarnya, wt = peta [pecahan teks, detik] per kata. */
export type Kalimat = { start: number; end: number; text: string; speaker?: string; speech?: [number, number]; wt?: [number, number][]; k?: number };
/** Kamera: zoom [awal, akhir], titik fokus zoom, geser [x0, y0, x1, y1], easing */
export type Kam = { z: [number, number]; f: [number, number]; pan: [number, number, number, number]; ease?: 'io' | 'lin' };
/**
 * Satu shot storyboard. k = nomor kalimat (mulai 0). Beberapa shot boleh berbagi satu kalimat: kalimat dibagi
 * berurutan menurut bobot b (bawaan 1), mengikuti waktu kata bila ada.
 * cam: kode kamera storyboard (WIDE/DI = dorong masuk, DO = mundur, PAN KIRI/KANAN, TILT NAIK/TURUN, CU, STATIK, + FADE).
 * set: kunci set di Cerita.sets; o: opsi tampilan yang diteruskan ke set (nilai berakhiran R = [awal, akhir] dianimasikan sepanjang shot).
 */
export type Shot = { k: number; b?: number; set: string; cam: string; isi: string; o?: Record<string, any>; kam?: Partial<Kam> };
/** props untuk setiap set: t = detik video, o = opsi shot ditambah _p (kemajuan shot 0..1) */
export type SP = { t: number; o: Record<string, any> };
export type Cerita = {
  id: string; judul: string;
  fps?: number; lebar?: number; tinggi?: number;
  /** berkas di remotion/public (mis. 'vo/judul.wav'); null = pratinjau tanpa suara */
  audio?: string | null;
  kalimat: Kalimat[]; shots: Shot[]; sets: Record<string, React.FC<SP>>;
  /** label pembicara untuk dialog, mis. { Darto: 'PAK DARTO' }; pembicara 'Narator' tanpa label */
  label?: Record<string, string>;
  /** pembicara yang subtitlenya miring (suara gaib) */
  gaib?: string[];
  /** detik tambahan setelah kalimat terakhir */
  ekor?: number;
  /** tampilkan judul di atas (bawaan: ya) */
  judulAtas?: boolean;
  /** baris kecil di bawah judul, mis. 'BAGIAN 1' */
  bagian?: string;
  /** kartu penutup saat ekor, mis. 'Bersambung' */
  penutup?: string;
};
