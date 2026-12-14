// Garis waktu satu cerita berirama sebagai JSON, untuk suara latar dan penyambung VO (dibaca Python).
// Pakai (dari folder remotion):  npx tsx ../scripts/irama/garis_waktu.ts src/studio/<video>/Ep.tsx <EKSPOR> <keluar.json>
// Isi: durasi, kalimat (waktu video, sudah digeser jeda), shot (a, b, potong, hening, kejut), jeda (detik VO asli dan video),
// dan, bila modul mengekspor SUARA_<...>, angka gerak untuk bunyi kejadian (mis. langkah kaki).
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { garisWaktu } from '../../remotion/src/studio/irama/irama';

const [modul, ekspor, keluar] = process.argv.slice(2);
if (!modul || !ekspor) { console.error('pakai: garis_waktu.ts <modul Ep.tsx> <EKSPOR> [keluar.json]'); process.exit(1); }
const m = await import(pathToFileURL(path.resolve(modul)).href);
const c = m[ekspor];
const g = garisWaktu(c);
const angka = Object.fromEntries(Object.entries(m).filter(([k]) => k.startsWith('SUARA_')));
const r = (x: number) => Math.round(x * 1000) / 1000;
const hasil = {
  id: c.id, durasi: r(g.durasi), durasiAsal: r(g.durasiAsal), ekor: c.ekor ?? 1.2,
  kalimat: g.kalimat.map((k, i) => ({ i, start: r(k.start), end: r(k.end), speech: k.speech?.map(r), text: k.text, speaker: k.speaker })),
  shot: g.shot.map((s) => ({ no: s.no, set: s.set, cam: s.cam, isi: s.isi, a: r(s.a), b: r(s.b), potong: s.potong, masuk: r(s.masuk), hening: s.hening?.map(r) ?? null, kejut: s.kejut !== undefined ? r(s.kejut) : null })),
  jeda: g.jeda.map((j) => ({ asal: r(j.asal), baru: r(j.baru), panjang: r(j.panjang), shot: j.shot })),
  angka,
};
const teks = JSON.stringify(hasil, null, 1);
if (keluar) fs.writeFileSync(keluar, teks); else console.log(teks);
