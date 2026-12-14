# Suara latar video kelir

Suara latar (suasana + efek kejadian) dibuat dengan kode, tanpa sampel dari luar, lalu dicampur di bawah voice over
menjadi satu trek yang dipakai komposisi Remotion.

- `sintesis.py`: bahan suara (jangkrik, kodok, burung, angin, daun, api obor, gumam warga, nada ruang, dengung,
  kentongan, ketukan kayu, derit bambu, kain, langkah, detak jam, hentakan rendah) dan gema.
- `waktu_shot.py`: rentang tiap shot dari `waktu.ts` dan `Ep.tsx`, sama persis dengan `rentangShot` di `Cerita.tsx`.
- `lampor.py`: daftar suara Lampor. Lapisan suasana dinyalakan per adegan; efek ditaruh di detik kejadian yang dihitung
  dari rumus gerak di kode set (mis. pukulan kentongan, langkah lari, ketukan pintu). Suara latar di-duck di bawah VO.
- `campur.py`: VO dikompres ringan + suara latar, dinaikkan ke -14 LUFS dengan pembatas puncak.

Menjalankan dari akar repo (butuh numpy, scipy, soundfile, ffmpeg):

    python3 scripts/suara_latar/lampor.py remotion out/suara_latar
    python3 scripts/suara_latar/campur.py out/suara_latar/vo_48k.wav out/suara_latar/latar_lampor.wav remotion/public/vo/lampor-campur.mp3

Daftar suara per detik: `lampor-daftar.md`. Untuk video baru, salin `lampor.py` dan isi daftar suaranya sesuai storyboard.
