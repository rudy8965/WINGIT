# Narrative Engine

Mengubah naskah berbahasa Indonesia menjadi **Story Understanding Data** (JSON): tokoh, lokasi, waktu, aksi, emosi, scene, kamera, dan linimasa, dengan memakai aset yang benar-benar ada di library.

```
node scripts/analyze-story.mjs naskah.txt --out hasil.json [--cast Rudi=CHR-0001] [--timings timings.json]
npm run example      # menganalisis examples/rudi-desa.txt
```

Kode: `engine/narrative/` (lexicon.mjs, analyzer.mjs, library.mjs, validate-understanding.mjs, camera-presets.mjs). Contoh masukan/keluaran: `examples/rudi-desa.txt` → `examples/rudi-desa.understanding.json`.

## Cara kerja (berbasis aturan, bukan model bahasa)

1. Naskah dipecah menjadi kalimat; durasi diestimasi dari jumlah kata (≈2,3 kata/detik) atau diambil dari `sentence_timings` (audio).
2. Tiap kalimat dipindai dengan leksikon: karakter dan lokasi dicocokkan dengan **kata kunci di metadata aset** (`data/characters.json`, `data/environments.json`), lalu waktu, properti, suara, arah, atmosfer, emosi, dan kata kerja (74 pola, 18 di antaranya dikenali tetapi belum punya gerakan).
3. **Action Classifier**: kata kerja dipetakan ke motion library. Konteks diperhitungkan: negasi/keinginan ("tidak berlari", "ingin berlari") membatalkan aksi; "berhenti berlari" menjadi berhenti; kata keterangan memilih varian ("perlahan" → walk_slow, "sekuat tenaga" → sprint); "jalan desa" adalah lokasi, bukan aksi; kata kerja lemah ("melewati") dibuang bila ada kata kerja utama.
4. **Subjek**: tokoh terdekat sebelum kata kerja, subjek jamak ("A dan B"), koreferensi "ia/dia" dan "mereka", sapaan + nama ("Pak Budi"), peran + nama ("Dukun Karta").
5. **Scene** dipecah saat: lokasi berganti, waktu berganti, tokoh supernatural pertama kali muncul, atau tokoh mulai berlari. Tujuan ("menuju X") baru menjadi lokasi pada kalimat berikutnya; asal ("dari X") dan penghalang ("di balik X") bukan lokasi tokoh.
6. Tiap scene mendapat: tokoh, aksi berwaktu (dengan jalur transisi state machine), ekspresi, properti, atmosfer (kabut dll.), shot kamera dari 16 preset, efek suara, subtitle, transisi masuk, dan skor ketegangan. `arc` menunjuk klimaks (ketegangan tertinggi).
7. Keluaran divalidasi (`validate-understanding.mjs`): ID aset ada, motion ada, waktu menyambung, setiap aksi punya bukti kutipan di narasi, preset kamera dikenal.

## Aturan "jangan menambah aksi"

Aksi hanya dibuat jika ada kata kerja di naskah (disimpan di `evidence`). Satu-satunya pengecualian adalah aturan tersirat `sound_reaction`: suara dari belakang tanpa sumber tokoh membuat tokoh terakhir berhenti lalu menoleh (sesuai contoh spesifikasi). Aksi ini bertanda `implied: true` dan dapat dihapus di storyboard.

## Kejujuran data

- Gerakan yang belum ada (duduk, jatuh, membuka pintu, dst.) ditandai `supported: false` dengan peringatan, sementara dipetakan ke idle.
- Properti dan efek yang belum ada di library (pohon, pintu, hujan, dst.) ditandai `available: false`.
- Tokoh bernama yang tidak ada di library di-cast otomatis (laki-laki → Pemuda, perempuan → Ibu) dengan peringatan; ganti lewat `--cast`.
- "Sosok perempuan" dipetakan ke Kuntilanak dengan keyakinan rendah dan peringatan.
- Kata kerja tidak dikenal dilaporkan (`unknown_verb`), tidak diabaikan diam-diam.

## Batasan

- Ini pencocokan pola, bukan pemahaman bahasa sesungguhnya. Leksikon kecil (74 kata kerja, kata kunci aset 40+57); kalimat majemuk rumit, kiasan, dan dialog langsung belum ditangani.
- Hubungan antartokoh, kronologi non-linear (kilas balik), dan emosi yang bernuansa belum diekstrak.
- Gerakan "berjalan cepat" belum punya varian; karakter pemudi/anak perempuan/pendukung belum ada.
- Deteksi nama diri memakai huruf kapital dan daftar nama kecil; nama yang diawali kata umum bisa terlewat.
- Durasi tanpa audio hanya estimasi; sinkronisasi gerakan dengan ucapan nyata menunggu Phase 8.
- Satu kamera shot per kalimat berdasarkan aturan sederhana; belum ada pencegahan pengulangan (Phase 19).
