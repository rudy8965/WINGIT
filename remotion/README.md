# Remotion (RH STORY)
Terpasang terpisah dari pipeline utama (yang tetap hanya bergantung pada `@resvg/resvg-js`).
```
cd remotion && npm install
npm run studio     # pratinjau interaktif
npm run render     # out/hello.mp4 (komposisi uji 1080x1920)
```

Catatan: unduhan browser bawaan Remotion (remotion.media) diblokir di lingkungan terbatas, jadi skrip `render` memakai Google Chrome sistem
(`CHROME_PATH` untuk jalur lain). Terverifikasi: komposisi uji 90 frame terender ke MP4 1080x1920.
