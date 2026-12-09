# Test report: KELIR ENGINE v1 (2026-12-09)

All results below were produced by commands run in this repository; nothing is estimated.

## 1. Unit tests: `python3 tests/test_engine.py`

```
PASS test_dna
PASS test_characters_consistent        (all 18 library characters, silhouette IoU wide vs close >= 0.95)
PASS test_story_to_scene
PASS test_keyword_location_without_directive
PASS test_unknown_cast
PASS test_wrap
PASS test_every_location_and_insert_renders   (12 locations + 7 inserts)
7 tests passed
```

## 2. Master reference reconstruction (`reference/`)

24 shots, cut-matched to the reference. Reference frame vs reconstruction at 24 timestamps
(`reference/reconstruction_qc.txt`): mean luma correlation **0.62**, mean colour difference **8.8 / 255**.

## 3. Mandatory test: two new stories, same visual system

| | Story 1 | Story 2 |
|---|---|---|
| File | `stories/01_lentera_pak_wardi.txt` | `stories/02_sumur_tua.txt` |
| Plot | night watchman meets a pocong who is afraid of the dark | girl, Kiko and Melati at a whispering old well |
| Cast | Pak Wardi, Dimas, Raka (anak) | Sari (anak_pr), Nenek, Kiko, Melati |
| Locations | pos_ronda, jalan_desa, kuburan_keramat + nisan insert | desa_sukamati, sumur_tua, dapur + jendela insert |
| Moods | malam | senja → lampu → malam |
| Scenes / length | 13 / 58.5 s | 13 / 58.1 s |
| TTS | espeak-ng + MBROLA id1 (offline) | same |
| Render time | 277 s (4 CPU) | 265 s |
| **QC** | **47 PASS / 1 WARN / 0 FAIL** | **51 PASS / 0 WARN / 0 FAIL** |
| Style distance to reference | malam 0.179 | senja 0.075, lampu 0.188, malam 0.131 |

Remaining WARN (story 1, scene 10): close-up of Dimas. Mean luma 60 vs the 22–59 accepted for `malam`,
because the ivory shroud fills the frame. Accepted as a deliberate scare shot.

Previews (540×960) + contact sheets + QC reports + plans are in `samples/`.

## 4. Errors found by QC and fixed before sign-off

| Found | Cause | Fix |
|---|---|---|
| 12–13 subtitle FAILs per episode (first run) | QC measured text on a 108-px thumbnail, where thin glyphs blur below the threshold. The subtitles were present (verified on the contact sheet). | QC now samples at 540×960 |
| Night scenes too bright (luma 60–77 vs reference 40) | `malam` palette too light | `malam` stops darkened in the DNA; night shroud opacity 0.78 |
| Window insert almost black (luma 17) | room around the window drawn as pure silhouette | dim lamp-lit room (as in reference shot S21), mood `malam` |
| Pocong shroud covered the subtitles in close-ups | ghost drawn full-strength to the frame bottom | shroud fades towards the ground (kelir ghost look) |
| "pocong itu" spawned a second generic pocong | generic words were not linked to the named cast | generic word → last named cast member of the same kind |
| `[waktu]` locked the time for the whole story | directive persisted | time directive applies once; keywords (`besoknya`…) still advance time |
| Kiko tiny in wide shots | 110 px figure | height 135 px + automatic medium framing for small characters |
| Knocking at a well produced a *door* insert | `mengetuk` was a door keyword | removed; the knock SFX is still triggered by the text |

## 5. Known limits

* The offline voice is intelligible but robotic. edge-tts neural voices are used automatically when the network allows.
* `bapak`, `pemuda` and `warga` share one silhouette. Give them distinct wardrobe flags if they appear together.
* Full-quality episode files are large (about 110 MB per minute at CRF 22, because film grain is expensive to encode). Change the `-crf` in `engine/render.py` to trade quality for size.
