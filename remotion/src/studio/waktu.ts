import { Kalimat } from './tipe';
// Perkiraan waktu bila voice over belum ada: kecepatan narasi horor ±2,3 kata/detik, jeda antarkalimat 0,55 detik.
export const perkiraanWaktu = (teks: string[], opt: { kps?: number; jeda?: number; mulai?: number } = {}): Kalimat[] => {
  const kps = opt.kps ?? 2.3, jeda = opt.jeda ?? 0.55; let t = opt.mulai ?? 0.4;
  return teks.map((text, k) => {
    const n = text.trim().split(/\s+/).length, koma = (text.match(/[,;:]/g) ?? []).length, d = n / kps + 0.3 * koma + 0.35;
    const a = t, b = t + d; t = b + jeda; return { k, start: Math.max(0, a - 0.2), end: b + jeda * 0.8, text: text.trim(), speaker: 'Narator', speech: [a, b] as [number, number] };
  });
};
/** Lengkapi kalimat dari berbagai sumber (vo_engine, transkrip Whisper, perkiraan): speech dan wt selalu ada. */
export const rapikan = (ks: Kalimat[]): Required<Pick<Kalimat, 'start' | 'end' | 'text' | 'speaker' | 'speech' | 'wt'>>[] => ks.map((c) => {
  const speech = c.speech ?? [c.start, c.end];
  const wt = c.wt && c.wt.length > 1 ? c.wt : [[0, speech[0]], [1, speech[1]]] as [number, number][];
  return { start: c.start, end: c.end, text: c.text, speaker: c.speaker ?? 'Narator', speech, wt };
});
