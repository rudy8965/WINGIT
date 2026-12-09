# KELIR STYLE BIBLE: Master Visual DNA

Source of truth: `dna/master_visual_dna.json` (the engine reads it at render time) and
`dna/reference_stats.json` (statistics measured from the master reference video).
This document explains each rule. If you change the look, change the JSON, not the code.

## 1. Master reference

| Item | Value |
|---|---|
| File | *Minta Kepala · Bagian 1* (81.8 s) |
| Format | 1080×1920 vertical, 30 fps, H.264 + AAC 44.1 kHz |
| Shots | 24 shots, average 3.4 s, hard cuts, one fade to black, black end card |
| Technique | 2D shadow-puppet (*kelir* / *wayang*) silhouettes on backlit, grainy paper |

Shot list and cut times: `reference/STORYBOARD.md`. Reconstruction code: `reference/shots.py`.

## 2. Image construction

1. **Backlit screen.** Every frame is a vertical colour gradient (the lit screen) plus one large soft glow (the light source behind it). No light falls on objects from the front.
2. **Flat silhouettes.** Characters and props have no interior detail. Faces read only through the profile (nose and chin bump, hair bun, cap, peci).
3. **One light accent.** White or ivory is the only colour allowed on a silhouette: a worker's helmet, a watch face, a pocong's shroud. Ghosts are ivory shrouds that **fade towards the ground**, which also keeps subtitles readable.
4. **Depth by haze.** Distant buildings and trees use the same hue as the screen at 40–60 % opacity and are blurred. Closer shots blur them more (depth of field).
5. **Practical lights.** Oil lamps, lanterns and bulbs are small hot cores with a wide warm halo and a 13 Hz + 7.3 Hz flicker.
6. **Texture.** 6-frame film-grain cycle (σ 4.5), oval vignette (0.42), dust motes inside, fog bands outdoors at night.
7. **Layout.** The action sits in the top 65 % of the frame. The ground or floor below it is near-black and carries the subtitles. The story title is at the top (y = 136) in letter-spaced small caps.

## 3. Moods (palettes)

| Mood | Use | Measured from reference: mean luma / warmth (R−B) |
|---|---|---|
| `senja` | outdoors before maghrib, sunset orange | 71.6 / +97 |
| `pagi` | morning, daylight, pale sepia | 91.3 / +61 |
| `lampu` | night interiors lit by a pelita: amber plank wall, black ceiling | 82.7 / +82 |
| `malam` | night outdoors: cold grey screen, warm lamps, blue mist | 40.4 / +17 |
| `malam_jendela` | night sky seen through a window | — |

QC accepts a scene when its mean luma is within ±45 % of its mood's reference value and its warm/cold balance has the same sign.

## 4. Typography

| Element | Font | Size | Position | Colour |
|---|---|---|---|---|
| Header (title · part) | Alegreya SC (lower-case gives small caps), tracking 0.2 em | 41 | y 136 | (206,172,124), 78 % |
| Narration subtitle | Alegreya Sans Medium | 52 | bottom line centred at y 1440, line gap 64, ≤ 34 characters per line, ≤ 2 lines | (246,238,224) + soft shadow |
| Dialogue | same font | 52 | same | orange (234,160,78) |
| Speaker name | Alegreya SC | 30 | 58 px above the first line | (204,132,66) |
| End card | Alegreya Italic 82 + Alegreya SC 34 | — | y 852 / 964 on black | cream / tan |

All fonts are SIL OFL (free), in `fonts/`.

## 5. Camera grammar

| Shot | Zoom | Framing rule |
|---|---|---|
| wide | 1.0 | whole set, ground at about 61 % of frame height |
| medium | 2.1 | actor's torso; ground held at about 67 % |
| close | 3.8 | head at about 40 %; body runs out of frame |
| insert | 1.0 | object close-up set (lamp, window, hand, ground, water, door, gravestone) |

Moves: `push_in` (default, 3.5 %, or 5.6 % on close-ups), `pull_out`, `pan_left`/`pan_right`, `track` (follows a walking actor), `rack_focus` (14 px blur to sharp over 1.4 s, used on scares), `static`.
Background haze uses a parallax camera at 45 % of the main camera's zoom and offset.
Shot length is 2.2–6.5 s: words ÷ 2.4 + 0.9 s, lengthened if the narrator's audio is longer.

## 6. Motion

Walk cycle 0.75 Hz, run 1.5 Hz, pocong hop 1.1 Hz (bounce of 14 % of height plus a sway), idle sway ±1.5°, talking adds a head-bob gesture. Ghosts appear with a 1.2 s fade and vanish with a 1.2 s fade.

## 7. Characters

One builder per family keeps every appearance identical (QC checks the silhouette IoU between scales, which must be at least 0.95):

* Humans: `core.figure()` with the wardrobe table `core.CAST`
* Pocong: `characters.pocong()` (variant `plain`)

Named characters in silhouette form:

| id | Silhouette signature |
|---|---|
| `pocong` | ivory shroud, single knot, neck cord, dark face window, bare dark hands and feet |
| `pak_wardi` | older man, mustache, sarong, carries a lit lantern |

### Reference sprites (v1.2)

The real silhouettes of the master reference are the character source of truth. They are cut out of the video by `tools/extract_sprites.py` and stored in `assets/sprites/*.png` (alpha = silhouette, green channel = white accents such as the helmet and watch face):

| sprite | source | used for |
|---|---|---|
| `joko` | 24.5 s | `mandor` standing / talking (arms folded) |
| `ilham_walk` | 55.0 s | `anak` walking / running |
| `ibu` | 49.0 s | `ibu` standing / walking (kerudung, long skirt) |
| `sarmin_walk` | 7.5 s | `kuli` walking (white helmet, sack on shoulder) |
| `sarmin_sit` | 60.5 s | `bapak` sitting / talking (outstretched arm, watch) |
| `mbah` | 36.0 s | `nenek` sitting (hair bun, bust joined to a skirt mass) |

Each sprite is one fixed pose. It is scaled to the character height and mirrored when the actor faces left. Poses without a sprite use the procedural `figure()`.

### Figure detail (v1.1)

Limbs are tapered (thick near the body, slim at wrist and ankle) with rounded joints. Hands have a palm and thumb, feet are shoes with a heel. Uncovered heads get a hair mass. In `senja`, `lampu` (46 % opacity) and `malam` (30 %) medium and close shots the focus actor also casts a large soft shadow on the wall behind (a 1.35x copy, blurred, 46 % opacity), as in the reference.

## 8. Do / don't

* Do keep every new location as silhouettes plus a haze layer, lit from behind.
* Do keep subtitles on the dark ground band.
* Don't add colour fills to characters, front lighting, gradients on silhouettes, or lens flares.
* Don't use gore. Horror comes from shapes, sound, timing and the light.
