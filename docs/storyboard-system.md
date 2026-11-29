# Storyboard System

Mengubah Story Understanding Data (hasil Narrative Engine) menjadi storyboard visual yang dapat diperiksa dan diedit sebelum animasi dan render.

```
npm run example     # naskah contoh → understanding → storyboard
node scripts/build-storyboard.mjs hasil.understanding.json prefix   # → prefix.storyboard.html/.json + prefix.frames/SC-xxx.svg
```

Kode: `engine/storyboard/` (storyboard.mjs: model, operasi, render; assets.mjs: pemuat aset), `app/storyboard-ui.js` (editor). Contoh hasil: `examples/rudi-desa.storyboard.html` (buka langsung di browser, file mandiri), `.storyboard.json`, `.frames/`, dan `docs/storyboard-contoh.png`.

## Isi satu scene

Nomor scene, frame visual (lokasi dengan 8 layer + karakter dengan pose kunci + kamera), narasi, karakter (aset, posisi, arah hadap, gerakan), lokasi, aksi, kamera, durasi, transisi masuk, dan **catatan** (aset yang belum ada, waktu selain malam, lokasi belum dipilih).

## Penyuntingan

Ganti karakter, lokasi, gerakan, kamera, durasi, urutan, dan hapus scene. Semua operasi tidak mengubah data lama (immutable), memvalidasi masukan (aset/gerakan/preset harus ada), dan menghitung ulang linimasa agar tetap menyambung. Kesalahan ditampilkan tanpa merusak storyboard.

## Render ulang per scene

Tiap scene punya hash dari isi yang memengaruhi gambar (lokasi, kabut, karakter, kamera). Hanya scene dengan hash baru yang dirender ulang; mengubah durasi atau urutan tidak merender ulang apa pun. Editor menampilkan scene mana yang dirender ulang. Id gradien di tiap frame diberi awalan scene agar beberapa frame dalam satu halaman tidak saling mengganggu.

## Batasan saat ini

- Satu pose kunci per scene (bukan animasi); belum ada pemutaran scene.
- Kamera hanya ditampilkan sebagai potongan akhir (zoom/pan) dari shot pertama; shot kedua dan seterusnya, serta gerakan kamera, belum dirender. Itu pekerjaan Phase 9.
- Editor belum bisa menambah scene atau karakter, menggeser posisi karakter, atau membuat ulang satu scene dari analisis naskah; editor juga belum diuji di browser sungguhan (diuji dengan DOM tiruan).
- Properti, efek yang belum ada di library, dan lokasi versi siang tidak ditampilkan (hanya dicatat).
- Perubahan di editor belum diekspor kembali ke engine render; saat ini JSON dapat disalin lewat tombol "Tampilkan JSON storyboard".
