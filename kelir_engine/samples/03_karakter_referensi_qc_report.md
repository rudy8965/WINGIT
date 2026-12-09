# QC report: Karakter dari Referensi · Bagian 1

PASS 40 / WARN 0 / FAIL 0

| check | status | detail |
|---|---|---|
| container.format | PASS | 1080x1920 @ 30/1 |
| container.audio | PASS | audio stream present |
| container.duration | PASS | 36.50s vs plan 36.50s |
| scene1.palette[senja] | PASS | luma 80 (ref 72, ok 39-104), warmth 117 (ref 97) |
| scene1.motion | PASS | mean abs diff 25%->75%: 2.75 |
| scene1.subtitle | PASS | 2 line(s), visible-text ratio 0.029 |
| scene2.palette[senja] | PASS | luma 73 (ref 72, ok 39-104), warmth 107 (ref 97) |
| scene2.motion | PASS | mean abs diff 25%->75%: 1.98 |
| scene2.subtitle | PASS | 1 line(s), visible-text ratio 0.036 |
| scene3.palette[senja] | PASS | luma 80 (ref 72, ok 39-104), warmth 116 (ref 97) |
| scene3.motion | PASS | mean abs diff 25%->75%: 4.23 |
| scene3.subtitle | PASS | 2 line(s), visible-text ratio 0.037 |
| scene4.palette[senja] | PASS | luma 80 (ref 72, ok 39-104), warmth 117 (ref 97) |
| scene4.motion | PASS | mean abs diff 25%->75%: 5.07 |
| scene4.subtitle | PASS | 2 line(s), visible-text ratio 0.029 |
| scene5.palette[senja] | PASS | luma 74 (ref 72, ok 39-104), warmth 110 (ref 97) |
| scene5.motion | PASS | mean abs diff 25%->75%: 8.48 |
| scene5.subtitle | PASS | 1 line(s), visible-text ratio 0.026 |
| scene6.palette[lampu] | PASS | luma 87 (ref 83, ok 45-120), warmth 86 (ref 82) |
| scene6.motion | PASS | mean abs diff 25%->75%: 2.42 |
| scene6.subtitle | PASS | 1 line(s), visible-text ratio 0.028 |
| scene7.palette[lampu] | PASS | luma 99 (ref 83, ok 45-120), warmth 99 (ref 82) |
| scene7.motion | PASS | mean abs diff 25%->75%: 1.36 |
| scene7.subtitle | PASS | 1 line(s), visible-text ratio 0.025 |
| scene8.palette[lampu] | PASS | luma 84 (ref 83, ok 45-120), warmth 80 (ref 82) |
| scene8.motion | PASS | mean abs diff 25%->75%: 3.47 |
| scene8.subtitle | PASS | 2 line(s), visible-text ratio 0.029 |
| scene9.palette[lampu] | PASS | luma 101 (ref 83, ok 45-120), warmth 100 (ref 82) |
| scene9.motion | PASS | mean abs diff 25%->75%: 1.84 |
| scene9.subtitle | PASS | 2 line(s), visible-text ratio 0.034 |
| character.anak | PASS | IoU wide/close 0.962, silhouette hash 3d60298d1507 |
| character.bapak | PASS | IoU wide/close 0.967, silhouette hash 05869ebc5f69 |
| character.ibu | PASS | IoU wide/close 0.991, silhouette hash 40a8611dfb44 |
| character.kuli | PASS | IoU wide/close 0.973, silhouette hash ec06f6e63aa7 |
| character.mandor | PASS | IoU wide/close 0.995, silhouette hash c61bdfb62dc2 |
| character.nenek | PASS | IoU wide/close 0.971, silhouette hash cfc2c08d772f |
| style.senja | PASS | histogram distance to reference 0.106 (0=identical) |
| style.lampu | PASS | histogram distance to reference 0.151 (0=identical) |
| audio.level | PASS | rms 0.074, peak 0.91 |
| audio.voice_per_scene | PASS | every subtitled scene has voice |
