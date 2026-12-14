# Panduan visual baru (video berikutnya)

Alat dan aturan ini dibuat setelah evaluasi video Pak Sastro: terlalu gelap, shot berulang, wajah close-up datar, tokoh kaku.
Video yang sudah jadi (termasuk Pak Sastro) tidak diubah. Semua alat ada di `remotion/src/studio/visual/` sebagai file baru.

## 1. Cahaya (`visual/cahaya.tsx`)
- Layar latar harus terang dan terbaca di ponsel. Tokoh adalah siluet gelap di depan bidang terang, bukan gelap di atas gelap.
- Tetap satu sumber cahaya hangat yang terlihat (teplok, lampu, jendela). Cahaya dingin bulan hanya pengisi.
- Pakai `Layar` dengan pusat terang di posisi lampu, `Teplok`/`Api` untuk lampu (api berlapis, tidak pernah lingkaran putih).
- Bungkus tokoh dengan `Siluet` supaya ada garis tepi cahaya di sisi lampu.
- Bayangan selalu menjauhi lampu: `BayangLantai` untuk lantai, `BayangDinding` untuk bayangan besar di dinding.
- `Halo` di belakang kepala tokoh yang sedang bicara, `Berkas` untuk sinar jendela berdebu, `Kabur` untuk lapis depan.
- Suasana siap pakai: `SUASANA.malamDalam`, `malamLuar`, `senja`, `subuh`, `gaib`.

## 2. Wajah close-up (`visual/wajah.tsx`)
- `WajahSeram` menggantikan wajah oval polos. Pencahayaan Rembrandt: sisi lampu terang, sisi jauh tenggelam, segitiga terang di pipi jauh.
- Detail: rongga mata cekung, keriput timbul tak beraturan, bintik kulit, gumpalan rambut, leher dalam bayang.
- `seram` 0..1 mengubah wajah biasa ke wujud asli (kulit pucat kehijauan, urat, mata melotot, seringai). Bisa dianimasikan dalam satu shot.
- Opsi: `rambut` uban/hitam, `kusut`, `keriput`, `luka`, `lirik`, `mulut`, `lampu` (-1 lampu di kiri, 1 di kanan).

## 3. Gestur dan pose (`visual/gestur.tsx`)
- 18 gestur siap pakai di `GESTUR`: diam, tunggu, tunjuk, tunjukJauh, ancam, larang, tanya, jelaskan, dada, tutupMulut, pegangKepala, pelukDiri, kaget, raih, doa, seka, pinggang, cakar.
- `jalankanGestur(urutan, t, { bicara, gemetar })` mengganti gestur sepanjang shot dengan transisi halus, napas, ketukan saat bicara, dan gemetar.
- Tangan punya bentuk: santai, terbuka, tunjuk, kepal, cakar, genggam, tangkup. Lengan memakai IK sehingga tangan bisa diarahkan ke titik tertentu.
- Aturan: tokoh yang bicara selalu bergerak (minimal ganti gestur sekali per kalimat). Tangan jangan masuk ke dalam badan, karena hilang di siluet.

## 4. Framing (`visual/framing.ts`)
- Beri setiap shot label `Bingkai` (ukuran, sudut, subjek, tempat).
- `cekFraming` menolak: shot sama persis berturut-turut, kombinasi ukuran+sudut+subjek lebih dari 2 kali per video, lebih dari 3 shot dekat berturut-turut. Saran: shot lebar tiap 8 shot, satu ukuran maksimal 35%.
- `saranDialog` memberi urutan bingkai untuk dialog dua tokoh (bahu, rendah, dua tokoh, CU, belakang, sisipan, tinggi) supaya tidak bolak-balik kepala profil.

## 5. Pemeriksaan sebelum kirim pratinjau
- Framing: `npx tsx scripts/cek_visual/cek_framing.ts daftar_shot.json`
- Kecerahan dan shot mirip: `python3 scripts/cek_visual/cek_visual.py <folder gambar shot>` atau lembar kontak `--grid 8x8 --jumlah 64`. Ambang: terang >= 0.12, hitam <= 0.55, sorot >= 0.30, pisah >= 0.22.

## Contoh
Komposisi `ContohVisualBaru` (`visual/contoh/Ep.tsx`): 7 shot dengan tokoh baru (Mbah Wiji, Gilang) dan latar baru (dapur papan, pohon asam). Semua shot lolos kedua pemeriksaan.
Tokoh contoh `visual/contoh/tokoh.tsx` hanya untuk contoh; video baru tetap membuat tokoh dan aset baru sendiri.
