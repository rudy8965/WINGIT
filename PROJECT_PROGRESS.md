# PROJECT PROGRESS

Terakhir diperbarui: 2026-11-28

Pengujian: `npm test` → 108 tes lulus; `npm run validate` lulus (lokal, belum terlihat hasil CI di GitHub).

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
## PHASE 5 — Props and Effects (target 100 properti, 20 efek): BELUM DIMULAI (0)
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
## PHASE 8 — Audio and Subtitle: BELUM DIMULAI
## PHASE 9 — Rendering and Thumbnail: BELUM DIMULAI (video belum bisa dirender)
## PHASE 10 — Final Integration: BELUM DIMULAI

## Kendala
- FFmpeg dan renderer rasterisasi belum menjadi bagian repo (resvg dipakai di luar repo hanya untuk verifikasi visual).
- Skala target (80 karakter, 320 lokasi, 100 properti) tidak realistis dalam satu sesi; dikerjakan bertahap.

## Langkah berikutnya
Pilihan: Phase 8 (audio, subtitle, safe area), Phase 9 (render video: butuh FFmpeg dan rasterizer di pipeline), properti dan efek (Phase 5), atau menambah aset (karakter, gerakan, lokasi) yang paling sering dilaporkan 'belum tersedia' oleh Narrative Engine. Urutan ditentukan pemilik proyek.
