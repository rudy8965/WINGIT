// Aturan variasi framing untuk video baru.
// Setiap shot diberi label Bingkai. cekFraming() memeriksa daftar shot sebelum render,
// supaya shot yang sama (misalnya kepala profil tokoh yang sama, atau pohon + rumah dari sudut yang sama)
// tidak muncul berulang-ulang seperti di video Pak Sastro.

export type Ukuran = 'ESW' | 'WS' | 'FS' | 'MS' | 'MCU' | 'CU' | 'ECU' | 'SISIP';
export type Sudut = 'mata' | 'rendah' | 'tinggi' | 'atas' | 'belakang' | 'bahu' | 'pov' | 'profil';

export type Bingkai = {
  ukuran: Ukuran; // seberapa dekat kamera
  sudut: Sudut; // dari mana kamera melihat
  subjek: string; // tokoh atau benda utama, misalnya 'nenek', 'gilang', 'pohon-asam'
  sisi?: 'kiri' | 'kanan' | 'tengah'; // posisi subjek di layar
  tempat?: string; // latar, misalnya 'dapur', 'halaman'
};

export type Temuan = { shot: number; tingkat: 'gagal' | 'saran'; pesan: string };

const DEKAT: Ukuran[] = ['CU', 'ECU', 'SISIP'];
const LEBAR: Ukuran[] = ['ESW', 'WS', 'FS'];
const kunci = (b: Bingkai) => `${b.ukuran}|${b.sudut}|${b.subjek}`;

export const ATURAN = {
  maksKombinasiSama: 2, // kombinasi ukuran + sudut + subjek yang sama paling banyak 2 kali per video
  maksDekatBeruntun: 3, // paling banyak 3 shot CU/ECU/SISIP berturut-turut
  lebarTiap: 8, // paling lambat tiap 8 shot ada shot lebar (ESW/WS/FS) untuk mengingatkan tempat
  maksPorsiUkuran: 0.35, // satu ukuran shot paling banyak 35% dari seluruh shot
  maksTempatBeruntun: 6, // tempat dan sudut yang sama paling banyak 6 shot beruntun
};

export function cekFraming(shots: Bingkai[]): Temuan[] {
  const hasil: Temuan[] = [];
  const hitung = new Map<string, number[]>();
  let dekat = 0, sejakLebar = 0;
  shots.forEach((b, i) => {
    const n = i + 1, sebelum = shots[i - 1];
    if (sebelum && kunci(sebelum) === kunci(b)) hasil.push({ shot: n, tingkat: 'gagal', pesan: `sama persis dengan shot ${n - 1} (${b.ukuran} ${b.sudut} ${b.subjek}); ganti ukuran atau sudut` });
    if (sebelum && sebelum.ukuran === b.ukuran && sebelum.subjek !== b.subjek && sebelum.sudut === b.sudut && sebelum.sisi && sebelum.sisi === b.sisi) hasil.push({ shot: n, tingkat: 'saran', pesan: `subjek beda tapi bingkai sama dengan shot ${n - 1}; pindahkan sisi atau ubah ukuran` });
    const k = kunci(b); hitung.set(k, [...(hitung.get(k) ?? []), n]);
    dekat = DEKAT.includes(b.ukuran) ? dekat + 1 : 0;
    if (dekat === ATURAN.maksDekatBeruntun + 1) hasil.push({ shot: n, tingkat: 'gagal', pesan: `${dekat} shot dekat berturut-turut; sisipkan shot sedang atau lebar` });
    sejakLebar = LEBAR.includes(b.ukuran) ? 0 : sejakLebar + 1;
    if (sejakLebar === ATURAN.lebarTiap) hasil.push({ shot: n, tingkat: 'saran', pesan: `sudah ${sejakLebar} shot tanpa shot lebar; penonton bisa lupa tempatnya` });
  });
  hitung.forEach((nomor, k) => {
    if (nomor.length > ATURAN.maksKombinasiSama) hasil.push({ shot: nomor[ATURAN.maksKombinasiSama], tingkat: 'gagal', pesan: `kombinasi ${k.replace(/\|/g, ' ')} dipakai ${nomor.length} kali (shot ${nomor.join(', ')}); maksimal ${ATURAN.maksKombinasiSama}` });
  });
  const perUkuran = new Map<Ukuran, number>();
  shots.forEach((b) => perUkuran.set(b.ukuran, (perUkuran.get(b.ukuran) ?? 0) + 1));
  if (shots.length >= 8) perUkuran.forEach((j, u) => {
    if (j / shots.length > ATURAN.maksPorsiUkuran) hasil.push({ shot: 0, tingkat: 'saran', pesan: `ukuran ${u} dipakai ${j} dari ${shots.length} shot; campur dengan ukuran lain` });
  });
  let beruntun = 1;
  for (let i = 1; i < shots.length; i++) {
    const a = shots[i - 1], b = shots[i];
    beruntun = a.tempat && a.tempat === b.tempat && a.sudut === b.sudut ? beruntun + 1 : 1;
    if (beruntun === ATURAN.maksTempatBeruntun + 1) hasil.push({ shot: i + 1, tingkat: 'saran', pesan: `${beruntun} shot beruntun di ${b.tempat} dari sudut ${b.sudut}; pindah sudut atau sisipkan detail` });
  }
  return hasil.sort((a, b) => a.shot - b.shot);
}

// Urutan bingkai untuk dialog dua tokoh, supaya tidak bolak-balik kepala profil yang sama.
// Pakai giliran ke-i untuk tokoh yang sedang bicara.
export function saranDialog(giliran: number, pembicara: string, lawan: string): Bingkai {
  const pola: Array<Omit<Bingkai, 'subjek'> & { lawan?: boolean }> = [
    { ukuran: 'MS', sudut: 'bahu' },
    { ukuran: 'MCU', sudut: 'rendah' },
    { ukuran: 'FS', sudut: 'mata', lawan: true },
    { ukuran: 'CU', sudut: 'mata' },
    { ukuran: 'MS', sudut: 'belakang', lawan: true },
    { ukuran: 'SISIP', sudut: 'atas' },
    { ukuran: 'MCU', sudut: 'tinggi' },
  ];
  const p = pola[giliran % pola.length];
  return { ukuran: p.ukuran, sudut: p.sudut, subjek: p.lawan ? `${pembicara}+${lawan}` : pembicara };
}

export function laporanFraming(shots: Bingkai[]): string {
  const t = cekFraming(shots);
  if (!t.length) return `Framing lolos: ${shots.length} shot, tidak ada pengulangan.`;
  return t.map((x) => `${x.tingkat === 'gagal' ? 'GAGAL' : 'saran'} ${x.shot ? `shot ${x.shot}` : 'umum'}: ${x.pesan}`).join('\n');
}
