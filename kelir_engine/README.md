# KELIR ENGINE: narration to vertical shadow-puppet horror video

A reusable production engine for the **RH POCONG UNIVERSE**. You write a story in plain Indonesian text, and the engine produces a finished 1080×1920 video with narration, dialogue, music, ambience, SFX and subtitles. Every episode uses the visual DNA learned from the master reference (*Minta Kepala · Bagian 1*): backlit kelir silhouettes, sunset, lamp and night moods, film grain, and the same typography.

Everything is free and runs offline: Python 3 + NumPy + Pillow + FFmpeg, with TTS from espeak-ng + MBROLA (or edge-tts when online).

## Quick start

```bash
# one-time setup (Ubuntu / Debian)
sudo apt-get install -y ffmpeg espeak-ng mbrola mbrola-id1
pip install numpy pillow            # optional: pip install edge-tts (online neural voices)

cd kelir_engine
python3 -m engine produce stories/01_lentera_pak_wardi.txt
# -> output/01_lentera_pak_wardi/01_lentera_pak_wardi.mp4  + qc_report.md + contact_sheet.jpg
```

Other commands:

| Command | What it does |
|---|---|
| `python3 -m engine preview stories/x.txt` | builds the plan and one still per scene (`preview_sheet.jpg`, about 10 s). Use it to check a story before rendering. |
| `python3 -m engine plan stories/x.txt` | writes `output/x/plan.json` only (voice-timed). You can edit shots, camera, actors and duration in it. |
| `python3 -m engine render output/x/plan.json` | renders an edited plan into video + mix + QC |
| `python3 -m engine library` | lists the characters, locations and inserts you can use |
| `python3 tests/test_engine.py` | automated tests (also `pytest tests/`) |
| `python3 reference/render.py stills 13 27` | the shot-matched reconstruction of the master reference |

## Writing a story

```text
judul: Lentera Pak Wardi
bagian: Bagian 1
tokoh: Pak Wardi, Pocong, Raka=anak         <- names; "Name=id" maps a new name to a library character
penutup: Bersambung | Bagian 2: Yang Takut Gelap
---
[lokasi: pos_ronda] [waktu: malam]           <- optional directives
Malam itu, Pak Wardi berjaga sendirian di pos ronda.
PAK WARDI: Siapa yang ronda selain saya?     <- dialogue: NAME: line
Tiba-tiba, sebuah pocong muncul di depannya.
```

* Each sentence or dialogue line becomes one shot. Sentences longer than two subtitle lines are split at commas.
* **Location** comes from keywords (`kuburan`, `hutan`, `sumur`, `warung`, `dapur`…) or from `[lokasi: id]`. A `[lokasi]` directive stays in force until the next `[lokasi]`.
* **Time** comes from keywords (`malam`, `pagi`, `besoknya`, `senja`, `magrib`…) or from `[waktu: senja|pagi|malam]`. Night interiors automatically use the `lampu` mood.
* **Who is in the shot**: the names from `tokoh`, generic words (`pocong`, `warga`, `nenek`…), and pronouns (`ia`, `dia`, `-nya`) referring to the last character. A generic word refers to the named cast member of that kind ("pocong itu" means the pocong named in `tokoh`).
* **Action** comes from the verb (`berjalan`, `berlari`, `melompat`, `duduk`, `tidur`, `muncul`, `menghilang`, `menatap`…). The pocong turns walking into hopping.
* **Shot and camera**: a new location gets a wide shot. Dialogue gets medium or close. Scare words (`tiba-tiba`, `muncul`, `menoleh`, `di belakang`…) get a close push-in or rack focus plus a sound sting. Walking actors get a tracking shot. Object sentences with no character get an insert (lamp, window, hand, footprints, water, door, gravestone).
* Director overrides per line: `[skala: 1.3]` scales the actors, `[x: 380, 640]` places them (world px, one value per actor). Together with `[shot]` and `[gerak]` they let a story be directed shot by shot, as in `stories/00_minta_kepala.txt`, which re-tells the reference video through the engine.
* **Your own narration**: `python3 -m engine produce stories/<file>.txt --narasi narasi.wav` times the scenes to an existing recording (`engine/align.py`: pauses are detected, each sentence is matched to a pause by dynamic programming, long sentences share their block by text length). No speech recognition is used, so the story text must be the narration text, sentence for sentence.
* More director directives: `[hanya: Ardi, Ibu]` (exactly who is in the shot, `-` for nobody), `[aksi: park, walk]` (one action per actor; `ride` and `park` put a character on the motorbike), `[hadap: 1, -1]`, `[x: 380, 150>330]` (`a>b` = moves), and `[tetap: hanya=Ardi ; aksi=ride]` for settings that stay until `[tetap: -]`.
* Optional per-line overrides: `[shot: wide|medium|close]`, `[gerak: push_in|pull_out|pan_left|pan_right|track|rack_focus|static]`, `[insert: lampu|jendela|tangan|tanah|air|pintu|nisan]`.

## Architecture (the 9 engines)

| # | Engine | File |
|---|---|---|
| 1 | MASTER VISUAL DNA | `dna/master_visual_dna.json`, `dna/reference_stats.json`, `docs/STYLE_BIBLE.md` |
| 2 | CHARACTER LIBRARY | `engine/characters.py` (+ human builder `engine/core.py: figure, CAST`) and reference sprites `engine/sprites.py` + `assets/sprites/` |
| 3 | ENVIRONMENT LIBRARY | `engine/environments.py`: 12 locations + 7 inserts |
| 4 | CAMERA ENGINE | `engine/camera.py` |
| 5 | ANIMATION ENGINE | `engine/animation.py` |
| 6 | STORY-TO-SCENE ENGINE | `engine/story.py` |
| 7 | AUDIO ENGINE | `engine/audio.py`: TTS narrator and character voices, mood drone, ambience, SFX, ducking |
| 8 | RENDER ENGINE | `engine/render.py`: multiprocess frames into FFmpeg H.264, then mux |
| 9 | QUALITY CONTROL | `engine/qc.py`: format, palette vs reference, motion, subtitles, character IoU, audio, style distance, contact sheet |

Pipeline: `story.txt → story.plan_story → audio.voice_scenes (TTS, retime) → plan.json → render.render_video → audio.build_mix → ffmpeg mux → qc.run_qc`.

## Extending

* **Reference sprites**: `tools/extract_sprites.py <reference.mp4>` cuts the real characters out of the master reference video (Mandor Joko, Ilham walking, Ibu, Pak Sarmin walking with helmet and sitting with watch, Mbah Rasimah). `engine/sprites.py: SPRITE_MAP` says which character uses which sprite for which pose; every other pose falls back to the procedural figure. Add a sprite by adding a spec (video time, bounding box, seed point) to `SPECS` in the tool.
* **New character**: add an entry to `CHARACTERS` in `engine/characters.py`. Humans reuse `core.CAST` wardrobe flags (`helmet`, `cap`, `peci`, `bun`, `scarf`, `skirt`, `mustache`, `hair_long`, `watch`). Pocong-type characters add a `POCONG_VARIANTS` entry. Then run the tests: the IoU check confirms the new silhouette is consistent across scales.
* **New location**: write `def my_place(ctx)` in `engine/environments.py`. Draw distant things on `ctx.far` and near things on `ctx.sil`, and add lamps to `ctx.lights`. Register it in `LOCATIONS` with keywords and add actor slots to `story.SLOTS`.
* **New voice**: add it to `audio.VOICES`.
* **Look changes**: edit `dna/master_visual_dna.json`. Every episode picks the change up.

## Honest limits

* Offline TTS (MBROLA) is intelligible but robotic. When `edge-tts` can reach Microsoft's servers, neural id-ID voices are used automatically. You can also replace `output/<ep>/voice/line_XXX.wav.npy` with recorded voice and run `render` again.
* Characters are 2D silhouettes. Poses that exist in the master reference use the real silhouettes cut from it (`assets/sprites/`, one fixed pose each, scaled and mirrored). All other poses are generated by code (`figure()`).
* The story parser is rule-based (keywords and verbs). Ambiguous sentences may need a `[lokasi]`, `[shot]` or `[insert]` hint. Check with `preview` before rendering.
* Render speed is about 7 frames/s on 4 CPU cores, so a 60 s episode takes about 4–5 minutes.
