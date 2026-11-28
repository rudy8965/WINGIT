# Animation System

Kode: `engine/character-animation/` (rig.mjs, motion.mjs, state-machine.mjs). Semua murni (tanpa dependensi), jalan di Node dan browser.

## Motion library (10 dari target 30+)

idle, walk, walk_slow, sneak, run, sprint, look_back, fear, float (supernatural), hop (supernatural, pocong).

- Walk: lintasan satu kaki lewat 8 kunci (contact, down, passing, up, lalu kaki berikutnya); kaki lain = lintasan yang sama bergeser setengah siklus; tangan berayun berlawanan.
- Run: 10 kunci (anticipation, stride, airborne, landing, recovery, lalu kaki berikutnya) dengan fase terbang.
- Interpolasi: spline Catmull-Rom periodik, sehingga siklus mulus.
- Personalisasi: `samplePose(motion, t, style)` menyesuaikan kecepatan, panjang langkah, ayunan tangan, condong, dan bungkuk per karakter.
- Grounding: kaki terendah selalu menempel tanah pada gerakan menapak (bobot tubuh naik-turun muncul dari geometri). `air` mengangkat tubuh saat fase terbang; gerakan `float` memakai mode bebas.

## State machine

`animation/state-machines/states.json`: 17 status (IDLE … DISAPPEAR). 8 status sudah punya gerakan; 9 lainnya (CRAWL, JUMP, FALL, SIT, STAND, TURN, ATTACK, INTERACT, DISAPPEAR) baru terdaftar dengan transisi, belum ada gerakannya. `plan()` mencari jalur transisi terpendek (mis. IDLE → WALK → RUN).

## Preview

`npm run build` menulis `app/index.html` (mandiri, buka langsung di browser): pilih karakter dan gerakan, putar/jeda, frame stepping, kecepatan, balik arah.

## Batasan

- Belum ada kunci kaki ke tanah (foot lock): kaki bisa sedikit tergelincir terhadap tanah yang bergulir.
- Belum ada blending antar-gerakan (nilai `blend` di state machine baru tercatat).
- Belum ada IK, gerakan menyentuh/berinteraksi dengan properti, atau animasi kamera.
