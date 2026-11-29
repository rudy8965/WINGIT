# Thumbnail Generator

`engine/thumbnail-generator/thumbnail.mjs`. **Hanya dijalankan setelah video berhasil dibuat dan lulus uji dekode**; bila video gagal, thumbnail dilewati dan dilaporkan.

1. Adegan dipilih dari **ketegangan tertinggi** (skor dari Narrative Engine).
2. Dalam adegan itu dicoba 4 momen; dipilih yang punya kontras luminans terbesar, plus bonus bila wajah tokoh di sepertiga tengah (heuristik sederhana, bukan model estetika).
3. Teks pendek dari `generateMetadata` dan hanya dari isi cerita: "SIAPA DIA?" (ada sosok supernatural muncul), "LARI!" (adegan lari), "KETAKUTAN", atau nama lokasi.
4. Teks amber dengan kontur hitam tebal, diberi padding, digeser menjauhi wajah, dan **diukur** (bukan hanya diperkirakan).
5. Keluaran: PNG dan JPG, terpisah dari video. Long 1280×720; Shorts 1080×1920 (vertikal).

Pemeriksaan: file ada, ukuran font ≥ 6% tinggi, kotak teks terukur di dalam area aman, tidak menutupi wajah. Jika ada yang gagal, hasilnya `ok: false` dan QC gagal.

## Batasan
- Satu kompisisi (teks + frame); belum ada pilihan frame/teks lewat editor (fungsi `makeThumbnail` menerima `text`, tetapi belum ada UI).
- Teks thumbnail dipilih dengan aturan sederhana; "tanpa membocorkan seluruh kejutan" hanya dijaga dengan memakai frasa generik.
