# Storyboard & shot matching — "Minta Kepala · Bagian 1"

Reference: `Jembatan_itu_belum_jadi_...mp4` — 1080×1920, 30 fps, H.264 + AAC, 81.8 s.
Style: 2D shadow-puppet (*kelir*) silhouettes on backlit grainy paper; warm sunset orange → lamp-lit amber interiors → cold grey night; serif small-caps header, Alegreya-Sans subtitles, dialogue in orange with a small-caps speaker name.

Cut times were measured by frame differencing the reference at 10 fps (`ffmpeg … scene` + a NumPy diff of the full frame and the subtitle band). Every shot below starts exactly on the measured cut.

| # | Time (s) | Reference frame content | Camera | Light | Subtitle |
|---|---|---|---|---|---|
| 01 | 0.0–4.0 | Wide: unfinished pillar inside scaffold, two workers (one hammering on level 2, one carrying a sack), lamp post, grassy mound foreground left | slow push-in 3.5 % | sunset orange, glow left | *Jembatan itu belum jadi. Tapi sudah...* |
| 02 | 4.0–5.8 | Close: pillar top, rebar, hanging lamp, scaffold poles | push-in 4 % | orange glow behind | *minta kepala.* |
| 03 | 5.8–8.7 | Pak Sarmin (white helmet) walks along the plank carrying a sack; tracking shot, scaffold slides left | lateral track | orange | *Bapaknya Ilham kuli di proyek itu.* |
| 04 | 8.7–11.7 | His arm grips a pole; wristwatch (ticking second hand) | slight push | hot orange, blurred scaffold | *Jam tangannya tidak pernah lepas.* |
| 05 | 11.7–15.2 | Slametan: villagers seated in a row, offerings, incense smoke, pillar behind | push-in | horizon glow | *Waktu tiang pertama / dipasang, warga slametan.* |
| 06 | 15.2–18.3 | Two arms lower the buffalo head into the pit → hands release → shovel buries it | static | orange pit glow, light shaft | *Kepala kerbau ditanam di bawahnya.* |
| 07 | 18.3–21.2 | Pale morning, pillar, two workers walking | slow push | sepia mist | *Paginya, kepala kerbau itu hilang.* |
| 08 | 21.2–23.7 | Pillar surface, dust; crack grows from the ground with branches | push | grey-sepia | *Tiangnya retak.* |
| 09 | 23.7–26.5 | Mandor Joko (cap, arms folded), blurred worker passing left | push | cream backlight | **MANDOR JOKO** *Nggak mau kepala kerbau.* |
| 10 | 26.5–31.7 | Kitchen: Mbah Rasimah on a stool before the cold stove, water jar, oil lamp on a shelf, dust motes | push-in 5 % | amber lamp | *Malamnya, Mbah Rasimah duduk lama / di depan tungku yang sudah dingin.* |
| 11 | 31.7–33.8 | Through the doorway: Mbah + Ilham half-asleep on the mat | slow push | amber | *Ilham setengah tidur di tikar.* |
| 12 | 33.8–38.4 | Close-up Mbah in profile; light dims at 36.7 | push | amber → dim | *Lalu Mbah bicara pelan sekali...* / *entah kepada siapa.* |
| 13 | 38.4–43.0 | Lit doorway in darkness, focus pull from blurred to sharp | slight push, rack focus | lamp inside | **MBAH RASIMAH** *Jembatan itu minta kepala rumah.* |
| 14 | 43.0–48.2 | Village: houses in haze, warung, villagers whispering; fade to black | push | yellow-sepia | *Besoknya, desas-desus / menyebar ke seluruh kampung.* |
| 15 | 48.2–50.3 | Mother (kerudung) pulls a boy home at the door | push | orange | *Jembatan itu minta kepala.* |
| 16 | 50.3–53.1 | Children walk home along the embankment, scaffold & cracked pillar right | slight push | low sunset | *Anak-anak disuruh / pulang sebelum magrib.* |
| 17 | 53.1–56.3 | Ilham runs past blurred cracked pillars, grass | fast lateral track | orange | *Ilham ikut berlari, / lewat tiang yang retak.* |
| 18 | 56.3–59.3 | Home: Pak Sarmin & Ilham on the floor, helmet on wall, oil lamp, night window | push | amber + blue window | **ILHAM** *Pak... kepalaku nanti diambil?* |
| 19 | 59.3–62.6 | Close-up father, outstretched arm with watch, Ilham at right edge, lantern | push | amber | **PAK SARMIN** *Nggak ada yang bakal / ambil kepalamu, Le.* |
| 20 | 62.6–67.0 | Father's hand strokes Ilham's head (watch visible) | pull-back from 1.14× | amber | *Bapak mengusap kepala Ilham.* → *Lama... tapi matanya / tidak lepas dari jembatan.* |
| 21 | 67.0–70.2 | Dark room, window at night, distant pillar lamp, blurred head foreground | slow push | blue night + lamp | (continues) |
| 22 | 70.2–74.8 | Night: pillar in scaffold, two lamps, mist, ripples on water below | push | cold grey + warm lamps | *Malam itu, dari bawah tiang / yang retak, terdengar sesuatu.* |
| 23 | 74.8–78.6 | Close: lamp cone over water, cracked wall, ripples grow | push | lamp cone | *Ada yang memanggil.* |
| 24 | 78.6–81.8 | Black end card | — | — | *Bersambung* / BAGIAN 2: DIPANGGIL DARI SUNGAI |

## Consistency system

* **Characters** are produced by one function, `figure()` in `src/kelir.py`, using the `CAST` table
  (head ratio, helmet / cap / hair bun / kerudung / skirt / watch). The same entry is reused in every shot:
  * `sarmin`: Ilham's father, white helmet and wristwatch (S03, S04, S18–S20)
  * `ilham`: boy, larger head ratio (S11, S15, S17–S21)
  * `mbah`: Mbah Rasimah, hair bun, long skirt (S10–S13)
  * `joko`: Mandor Joko, cap, broader shoulders (S09)
  * `worker`, `man`, `woman`, `ibu`, `kid`: villagers and labourers
* **Props** are shared functions: `scaffold`, `rebar`, `pelita` (oil lamp), `lantern`, `shelf`, `lamp_shade`, `watch`, `grass`, `crack_path`.
* **Palette** is centralised: `SIL` silhouette, `WHITE` accents, `ORANGE` / `PALE` / `WALL` background ramps, and fixed text colours.
* **Finish**: every frame goes through the same vignette and 6-frame film-grain cycle, plus the same header and subtitle layout (single line centre y = 1440, two-line 1376/1440, speaker name 58 px above).
