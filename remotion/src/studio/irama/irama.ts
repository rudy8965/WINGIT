import type { Cerita, Kalimat, Shot } from '../tipe';
import { rapikan } from '../waktu';
import type { Gerak } from './kamera';

// RITME CERITA (dipakai mulai video sesudah Pak Sastro).
//
// Masalah lama: panjang shot mengikuti kalimat narasi dan hampir sama semua, tidak ada napas sebelum momen seram.
// Di sini storyboard bisa menandai ketukan per shot, dan garis waktu dihitung ulang tetap sinkron dengan voice over:
//   tahan  : shot ditahan sekian detik setelah kalimatnya selesai. Narasi berhenti selama itu (VO disisipi jeda).
//   diam   : shot tanpa narasi yang berdiri sendiri di jeda sepanjang `diam` detik (reaksi, ruang kosong, sisipan).
//   hening : detik terakhir shot itu sunyi: suara latar turun hampir habis, vinyet merapat. Dipakai tepat sebelum kejutan.
//   kejut  : shot dibuka dengan potongan keras + hentakan suara + getar kamera + hentak zoom.
//   dur    : panjang tetap (detik) untuk potongan cepat di dalam kalimat; sisa kalimat dibagi ke shot lain menurut bobot b.
//   potong : cara masuk shot: 'lembut' (bawaan, silang 0,2 dtk), 'fade' (0,8 dtk), 'keras' (tanpa silang), 'gelap' (lewat hitam).
// Jeda disisipkan di batas kata (dari waktu kata VO), jadi VO dipotong di sela kata, bukan di tengah kata.
// Suara latar dan penyambungan VO membaca garis waktu yang sama (scripts/irama/garis_waktu.ts), jadi semuanya tetap sinkron.

export type Potong = 'lembut' | 'fade' | 'keras' | 'gelap';
export type ShotIrama = Shot & {
  tahan?: number; diam?: number; hening?: number; kejut?: boolean; dur?: number; potong?: Potong;
  /** gerak kamera shot ini; kosong = dari kode cam */
  gerak?: Gerak[];
};
export type CeritaIrama = Omit<Cerita, 'shots'> & { shots: ShotIrama[] };

export type Jeda = { /** detik di VO asli tempat jeda disisipkan */ asal: number; /** detik di video */ baru: number; panjang: number; shot: number };
export type RentangShot = {
  no: number; set: string; cam: string; isi: string;
  /** detik video: awal dan akhir shot */
  a: number; b: number;
  /** detik VO asli yang dicakup shot ini (sama bila shot diam) */
  asalA: number; asalB: number;
  potong: Potong; masuk: number;
  hening?: [number, number]; kejut?: number;
};
export type GarisWaktu = { kalimat: Kalimat[]; shot: RentangShot[]; jeda: Jeda[]; durasi: number; durasiAsal: number };

const PANJANG_POTONG: Record<Potong, number> = { lembut: 0.2, fade: 0.8, keras: 0, gelap: 0.6 };

export function garisWaktu(c: CeritaIrama): GarisWaktu {
  const T = rapikan(c.kalimat), ekor = c.ekor ?? 1.2, akhirAsal = T[T.length - 1].end + ekor;
  // titik batas kata (detik VO asli) untuk menempelkan potongan dan jeda di sela kata
  const batas = T.flatMap((k) => [k.start, ...k.wt.map((w) => w[1]), k.end]).sort((a, b) => a - b);
  const tempel = (x: number) => { let best = x, d = 0.25; for (const b of batas) if (Math.abs(b - x) < d) { d = Math.abs(b - x); best = b; } return best; };
  const tAt = (k: (typeof T)[number], f: number) => { const w = k.wt; if (f <= 0) return w[0][1]; for (let j = 1; j < w.length; j++) if (f <= w[j][0]) { const u = (f - w[j - 1][0]) / Math.max(1e-6, w[j][0] - w[j - 1][0]); return w[j - 1][1] + (w[j][1] - w[j - 1][1]) * u; } return w[w.length - 1][1]; };
  const mulaiK = (k: number) => (k === 0 ? 0 : k >= T.length ? akhirAsal : T[k].start);

  // 1. rentang VO asli per shot biasa: kalimat dibagi menurut bobot (mengikuti waktu kata) atau panjang tetap
  const asal: [number, number][] = c.shots.map(() => [0, 0]);
  const perK = new Map<number, number[]>();
  c.shots.forEach((s, i) => { if (!s.diam) perK.set(s.k, [...(perK.get(s.k) ?? []), i]); });
  const ks = [...perK.keys()].sort((a, b) => a - b);
  const luber: Record<number, number> = {};
  ks.forEach((k, j) => {
    const idx = perK.get(k)!, A = mulaiK(k), B = mulaiK(ks[j + 1] ?? T.length);
    const tetap = idx.reduce((a, i) => a + (c.shots[i].dur ?? 0), 0), berbobot = idx.filter((i) => !c.shots[i].dur);
    const totB = berbobot.reduce((a, i) => a + (c.shots[i].b ?? 1), 0);
    if (!tetap) {
      // seperti mesin lama: posisi pecahan teks -> detik kata
      let acc = 0, x = A;
      idx.forEach((i, n) => { acc += c.shots[i].b ?? 1; const y = n === idx.length - 1 ? B : tempel(tAt(T[k], acc / totB)); asal[i] = [x, y]; x = y; });
      return;
    }
    const sisa = B - A - tetap, perlu = berbobot.length * 0.4;
    if (sisa < perlu) luber[idx[idx.length - 1]] = perlu - sisa; // potongan cepat melebihi kalimat: narasi menunggu
    const skala = Math.max(sisa, perlu) / Math.max(1e-6, totB);
    let x = A;
    idx.forEach((i, n) => { const s = c.shots[i], d = s.dur ?? (s.b ?? 1) * skala; const y = n === idx.length - 1 ? B : Math.min(B, x + d); asal[i] = [x, Math.max(x, y)]; x = Math.max(x, y); });
  });
  // shot diam menempel di akhir shot sebelumnya
  c.shots.forEach((s, i) => { if (s.diam) { const p = i ? asal[i - 1][1] : 0; asal[i] = [p, p]; } });

  // 2. susun ulang di garis waktu video: tiap shot = rentang VO asli + jeda (tahan / diam / luber)
  const jeda: Jeda[] = [], shot: RentangShot[] = [];
  let kursor = 0;
  c.shots.forEach((s, i) => {
    const [x, y] = asal[i], a = kursor;
    let pj = y - x;
    if (s.diam) { jeda.push({ asal: x, baru: a, panjang: s.diam, shot: i + 1 }); pj = s.diam; }
    const ext = (s.tahan ?? 0) + (luber[i] ?? 0);
    if (ext > 0) { jeda.push({ asal: y, baru: a + pj, panjang: ext, shot: i + 1 }); pj += ext; }
    const potong: Potong = s.kejut ? 'keras' : s.potong ?? (s.cam.toUpperCase().includes('FADE') ? 'fade' : 'lembut');
    const b = a + pj;
    shot.push({ no: i + 1, set: s.set, cam: s.cam, isi: s.isi, a, b, asalA: x, asalB: y, potong, masuk: i ? PANJANG_POTONG[potong] : 0,
      hening: s.hening ? [Math.max(a, b - s.hening), b] : undefined, kejut: s.kejut ? a : undefined });
    kursor = b;
  });
  // jeda di titik yang sama digabung urut; peta detik VO asli -> detik video
  const peta = (t: number, sesudah = false) => t + jeda.reduce((acc, j) => acc + (j.asal < t || (sesudah && j.asal === t) ? j.panjang : 0), 0);
  const kalimat: Kalimat[] = T.map((k, ki) => {
    const wt: [number, number][] = [];
    k.wt.forEach(([f, s]) => { const a = peta(s), b = peta(s, true); wt.push([f, a]); if (b !== a) wt.push([f, b]); });
    return { k: ki, text: k.text, speaker: k.speaker, start: peta(k.start, true), end: peta(k.end), speech: [peta(k.speech[0], true), peta(k.speech[1])] as [number, number], wt };
  });
  const durasi = kursor;
  return { kalimat, shot, jeda, durasi, durasiAsal: akhirAsal };
}
