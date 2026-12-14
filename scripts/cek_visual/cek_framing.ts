// Cek variasi framing dari daftar shot (JSON: array Bingkai).
// Pakai: npx tsx scripts/cek_visual/cek_framing.ts daftar_shot.json
// Keluar dengan kode 1 jika ada temuan tingkat 'gagal'.
import fs from 'node:fs';
import { cekFraming, laporanFraming, type Bingkai } from '../../remotion/src/studio/visual/framing';

const f = process.argv[2];
if (!f) { console.error('Pakai: npx tsx scripts/cek_visual/cek_framing.ts daftar_shot.json'); process.exit(2); }
const shots = JSON.parse(fs.readFileSync(f, 'utf8')) as Bingkai[];
console.log(laporanFraming(shots));
process.exit(cekFraming(shots).some((t) => t.tingkat === 'gagal') ? 1 : 0);
