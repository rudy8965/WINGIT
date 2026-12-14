# Ritme dan gerak kamera: alur suara

Dipakai mulai video sesudah Pak Sastro, bersama mesin `remotion/src/studio/irama/`.

1. Tulis storyboard dengan tanda ritme dan gerak kamera di `Ep.tsx` video (lihat `docs/PANDUAN_RITME_KAMERA.md`).
2. Buat garis waktu (dari folder `remotion`):

   ```
   npx tsx ../scripts/irama/garis_waktu.ts src/studio/<video>/Ep.tsx <EKSPOR> ../out/<video>/garis_waktu.json
   ```

3. Sisipkan jeda ke voice over supaya VO berhenti tepat di momen yang ditahan:

   ```
   python3 scripts/irama/sambung_vo.py vo_asli.wav out/<video>/garis_waktu.json remotion/public/vo/<video>.wav
   ```

4. Buat suara latar yang membaca garis waktu yang sama (contoh: `scripts/suara_latar/jembatan.py`), lalu campur dengan
   `scripts/suara_latar/campur.py`. Hening otomatis menurunkan suasana, kejutan mendapat hentakan tepat di potongan keras.

Karena gambar, VO dan suara latar membaca satu garis waktu, ketiganya tetap sinkron walaupun shot ditahan atau disisipi shot diam.
