# Subtitle System

`engine/subtitles/subtitles.mjs`.

1. **Cue** dari kalimat narasi: dibungkus ke maksimal 2 baris sesuai lebar area aman; kalimat panjang dipecah **seimbang** (tidak ada cue sisa satu kata) dengan waktu sebanding jumlah huruf.
2. **Teks harus persis narasi**: QC membandingkan gabungan cue dengan naskah.
3. **Waktu** mengikuti timeline storyboard (`timelineCues`) lalu diselaraskan ke grid frame (`snapCues`).
4. **SRT** terpisah (`video.srt`) dan **tertanam** (burned-in) di video. Track subtitle lunak (mov_text) belum dibuat.
5. **Gaya** (`defaultStyle`): font, ukuran, warna, kontur, bayangan, posisi (bottom/center/top), lebar teks, jarak baris, margin, padding. Semuanya objek di kode; belum ada flag CLI atau editor untuk mengubahnya.

## Batasan
- Lebar huruf diperkirakan (0,62 × ukuran font) lalu **diverifikasi** dengan pengukuran nyata di QC; font bawaan DejaVu Sans (harus terpasang, atau set `RH_FONT_FILES`).
- Subtitle mengikuti kalimat dari naskah. Bila audio ada, timing kalimat dari audio; tidak ada pengenalan suara (ASR) — teks tidak diambil dari audio.
