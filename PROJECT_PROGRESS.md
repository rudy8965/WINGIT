# PROJECT PROGRESS

Terakhir diperbarui: 2026-11-28

Pengujian: `npm test` → 141 tes lulus (termasuk produksi video nyata; lokal dengan `REQUIRE_RENDER=1`); `npm run validate` lulus (lokal, belum terlihat hasil CI di GitHub).

## PHASE 1 — Foundation: SELESAI
- Struktur folder, skema data, Asset Registry otomatis, validator, CI, dokumentasi.
- Belum ada LICENSE (menunggu keputusan pemilik repo).

## PHASE 2 — Character Library: SEBAGIAN (12 dari 80 karakter)
Selesai:
- Character DNA + rig berlapis 12 tulang + 12 karakter unik (8 manusia, 4 supernatural), semuanya divalidasi (rig, id, SVG).
- Verifikasi visual: `docs/contact-sheet-*.png`.
Belum:
- 68 karakter lagi (22 manusia, 26 supernatural, 20 pendukung).
- Tampak depan/belakang/tiga perempat, ekspresi wajah.

## PHASE 3 — Rigging and Motion: SEBAGIAN (10 dari 30+ gerakan)
Selesai:
- Forward kinematics, grounding, walking cycle (contact/down/passing/up), running cycle (anticipation/stride/airborne/landing/recovery), personalisasi gerak per karakter.
- Gerakan: idle, walk, walk_slow, sneak, run, sprint, look_back, fear, float, hop.
- State machine 17 status dengan validasi; 8 status sudah punya gerakan.
- Preview interaktif `app/index.html` (dites dengan lingkungan DOM tiruan; belum dilihat langsung di browser sungguhan).
Belum:
- 20+ gerakan lagi (merangkak, jatuh, duduk, berlutut, menunjuk, buka pintu, dst.) dan gerakan supernatural lain (meluncur, kepala berputar, muncul, menghilang, berubah bentuk).
- Foot lock, blending antar-gerakan, interaksi properti.

## PHASE 4 — Environment Library: SEBAGIAN (14 dari 320 lokasi)
Selesai:
- Sistem 8 layer per lokasi (sky, distant, background, main, foreground, fog, lighting, shadow), parallax, metadata (garis tanah, lampu, anchor), preview dan thumbnail, validasi.
- Batch 1: 14 lokasi dengan komposisi berbeda, satu per kategori (lihat `docs/environment-system.md`; contact sheet `docs/environments-*.png`).
Belum:
- 306 lokasi lagi (dikerjakan per batch 10–20); tiap kategori baru punya 1 lokasi dari target 15–30.
- PNG transparan per layer, animasi lingkungan (kabut bergerak, nyala api, pohon bergoyang), elemen interaktif (pintu, tirai).
- Karakter belum ditempatkan di lokasi (penggabungan terjadi di Phase 7/9).
## PHASE 5 — Props and Effects: BELUM DIMULAI (0 properti di library, 0 efek terdaftar)
- Tiga efek lingkungan hidup sudah ada **di dalam renderer** (kabut melayang, lampu berkedip, pudar gelap) tetapi belum terdaftar sebagai aset efek; efek lain (hujan, petir, hantu muncul/menghilang, dll.) belum ada.
- Naskah yang menyebut properti (mis. "pohon") hanya dilaporkan sebagai belum tersedia.

## PHASE 8 — Audio and Subtitle: SEBAGIAN BESAR
Selesai: safe area (long, Shorts, rasio lain) dengan validasi dan perbaikan otomatis; subtitle (≤2 baris, SRT + tertanam, diukur nyata); impor audio WAV, deteksi jeda, penyelarasan kalimat, timing menyetir scene; penempatan judul; generator metadata (judul, deskripsi, tag, hashtag, judul thumbnail; judul YouTube dipisah dari judul overlay).
Belum: format audio selain WAV (PCM16/float32), TTS/pembuatan narasi, musik latar dan efek suara, pengenalan suara (ASR), track subtitle lunak, pengaturan gaya subtitle lewat CLI/editor.

## PHASE 9 — Rendering and Thumbnail: SEBAGIAN BESAR
Selesai: renderer frame (animasi tokoh + blending, kamera bergerak, parallax, kabut/lampu hidup, transisi); MP4 H.264 + AAC untuk long 1920×1080 dan Shorts 1080×1920; render per scene dengan cache klip; thumbnail otomatis (hanya setelah video lulus uji dekode); QC 30 pemeriksaan. Contoh nyata di `examples/output/`.
Belum: musik/efek suara, crossfade sungguhan (saat ini pudar gelap singkat), hanya shot kamera pertama per scene, komposisi vertikal asli (Shorts = potongan dari 16:9), uji di pemutar/platform nyata, 30 fps belum dijalankan penuh.

## PHASE 10 — Final Integration: SEBAGIAN
Selesai: `npm run produce` menghubungkan semua modul dan diuji dengan cerita contoh serta cerita sintetis (long, Shorts, dengan/tanpa audio), termasuk tes yang membuktikan QC menolak hasil rusak.
Belum: diuji pada banyak cerita nyata yang beragam; editor storyboard belum terhubung ke `produce` (perubahan di editor belum bisa dirender langsung); aset terlalu sedikit untuk cerita bebas.

## PHASE 6 — Narrative Engine: SEBAGIAN (berbasis aturan)
Selesai:
- Analisis naskah Indonesia → Story Understanding Data: tokoh (ke aset library), lokasi, waktu, aksi (Action Classifier dengan konteks negasi/keterangan), emosi, scene breakdown berdasarkan peristiwa, kamera (16 preset), linimasa, transisi state machine, ketegangan/klimaks, validasi keluaran. CLI `scripts/analyze-story.mjs`, contoh di `examples/`.
- Diuji dengan contoh spesifikasi dan teks pengujian tambahan; 6 cacat yang ditemukan lewat pengujian itu sudah diperbaiki (lihat riwayat commit).
Belum:
- Pemahaman bahasa sesungguhnya (ini pencocokan pola, leksikon kecil); hubungan antartokoh, kilas balik, dialog, emosi bernuansa.
- Continuity lintas-episode lewat Asset Registry penuh; anti-repetition (Phase 19).
- Aset yang disebut naskah tapi belum ada (properti, efek, gerakan, karakter pemudi/pendukung) hanya dilaporkan, belum dibuat.
## PHASE 7 — Storyboard and Camera: SEBAGIAN
Selesai:
- Storyboard dari hasil Narrative Engine: frame visual per scene (lokasi + karakter + pose kunci + potongan kamera), narasi, catatan aset yang kurang.
- Penyuntingan: ganti karakter/lokasi/gerakan/kamera/durasi/urutan, hapus scene; validasi; linimasa dihitung ulang.
- Render ulang hanya scene yang berubah (cache berbasis hash); editor HTML mandiri (`examples/rudi-desa.storyboard.html`).
- 16 preset kamera (Phase 6) dipakai untuk potongan frame.
Belum:
- Gerakan kamera sungguhan (hanya potongan akhir), multi-shot per scene, pemutaran scene/animasi.
- Menambah scene/karakter, menggeser posisi, membuat ulang satu scene dari analisis; editor belum diuji di browser sungguhan.
- Ekspor perubahan editor ke engine render (Phase 9).

## Definition of Done (Bagian 27) — status jujur

| # | Kriteria | Status |
|---|---|---|
| 1 | Karakter dapat ditampilkan dan dipilih | ✅ (12 karakter) |
| 2–3 | Karakter berjalan dan berlari | ✅ |
| 4 | Gerakan lainnya | ⚠️ 10 dari 30+ |
| 5–6 | Lokasi dapat dipilih; layer dapat dipakai | ✅ (14 lokasi, 8 layer) |
| 7–8 | Narasi dianalisis; scene dari peristiwa | ✅ (berbasis aturan, leksikon kecil) |
| 9–10 | Visual dan gerakan mengikuti narasi | ⚠️ ya untuk aksi/aset yang tersedia; sisanya dilaporkan "belum tersedia" |
| 11 | Kamera dapat bergerak | ✅ (satu preset per scene) |
| 12 | Audio dapat disinkronkan | ⚠️ WAV saja |
| 13–15 | Subtitle, safe area, judul | ✅ |
| 16–17 | Render Shorts dan long | ✅ |
| 18 | Thumbnail setelah render berhasil | ✅ |
| 19 | Hasil video dapat diputar | ⚠️ lulus dekode penuh FFmpeg; belum diuji di pemutar/platform |
| 20 | Aset dan metadata dapat dipakai ulang | ✅ (Asset Registry) |

**Kesimpulan:** semua modul ada dan terhubung, tetapi proyek belum memenuhi target kuantitatif spesifikasi (80 karakter, 320 lokasi, 100 properti, 30+ gerakan, 20+ efek). RH STORY belum bisa disebut "siap digunakan" untuk cerita bebas.

## Kendala
- Render ±75 detik per video 21 detik di mesin 1 inti; video panjang akan lama (cache klip membantu).
- **CI GitHub Actions tidak dapat dimulai saat ini** (diperiksa 2026-11-29): job selesai dalam 1–2 detik tanpa runner dan tanpa langkah. Run lama yang dulu sukses (`5d0267a`), dijalankan ulang tanpa perubahan, gagal dengan gejala yang sama, jadi penyebabnya bukan kode atau workflow baru. Kemungkinan: batas/penagihan Actions untuk repo privat atau gangguan layanan; periksa tab Actions dan Settings → Billing. Workflow baru (memasang ffmpeg + font, `REQUIRE_RENDER=1`) **belum terbukti jalan di GitHub**; lokal 141 tes lulus dengan `REQUIRE_RENDER=1`.
- Skala target (80 karakter, 320 lokasi, 100 properti) tidak realistis dalam satu sesi; dikerjakan bertahap.

## Langkah berikutnya
Pilihan: Phase 8 (audio, subtitle, safe area), Phase 9 (render video: butuh FFmpeg dan rasterizer di pipeline), properti dan efek (Phase 5), atau menambah aset (karakter, gerakan, lokasi) yang paling sering dilaporkan 'belum tersedia' oleh Narrative Engine. Urutan ditentukan pemilik proyek.
