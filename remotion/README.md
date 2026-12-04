# Remotion (RH STORY)
Terpasang terpisah dari pipeline utama (yang tetap hanya bergantung pada `@resvg/resvg-js`).
```
cd remotion && npm install
npm run studio     # pratinjau interaktif
npm run render     # out/hello.mp4 (komposisi uji 1080x1920)
```

Catatan: unduhan browser bawaan Remotion (remotion.media) diblokir di lingkungan terbatas, jadi skrip `render` memakai Google Chrome sistem
(`CHROME_PATH` untuk jalur lain). Terverifikasi: komposisi uji 90 frame terender ke MP4 1080x1920.

## Komposisi `Episode` (perakit video kelir)
Pipeline merender klip scene **tanpa overlay** lalu Remotion menambah crossfade 0,35 dtk, punch-in perlahan (lebih kuat saat dialog), header seri, subtitle (krem/amber + label pembicara), handle, butiran film, audio, dan kartu penutup.
```
node scripts/produce.mjs naskah.txt --format shorts --fps 30 --lines --look kelir --remotion --series "..." --end-card \
  --audio narasi.wav --timings waktu.json --out /tmp/ep --cast ...
cd remotion && npm run episode        # → remotion/out/episode.mp4
```
Pratinjau cepat: tambahkan `--scale=0.5 --frames=0-89` pada perintah render.

## Three.js (3D)
Terpasang: `three`, `@react-three/fiber`, `@remotion/three`, `@types/three`. Pakai `<ThreeCanvas>` dari `@remotion/three` di dalam komposisi; render butuh `--gl=angle` (sudah di skrip `episode`). Contoh: `src/ThreeTest.tsx` (komposisi `ThreeTest`).

## Render di GitHub Actions
Workflow **Render Remotion** (Actions → Run workflow): isi `composition` (mis. `JonoWave1`), `scale` (1 = penuh), `crf`. Hasil = artifact berformat .mp4 (14 hari). Aset (audio di `remotion/public/`, font, timings) harus sudah ada di repositori.
