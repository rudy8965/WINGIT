# QC report: Lentera Pak Wardi · Bagian 1

PASS 47 / WARN 1 / FAIL 0

| check | status | detail |
|---|---|---|
| container.format | PASS | 1080x1920 @ 30/1 |
| container.audio | PASS | audio stream present |
| container.duration | PASS | 60.77s vs plan 60.78s |
| scene1.palette[malam] | PASS | luma 42 (ref 40, ok 22-59), warmth 12 (ref 17) |
| scene1.motion | PASS | mean abs diff 25%->75%: 1.49 |
| scene1.subtitle | PASS | 2 line(s), visible-text ratio 0.040 |
| scene2.palette[malam] | PASS | luma 49 (ref 40, ok 22-59), warmth 21 (ref 17) |
| scene2.motion | PASS | mean abs diff 25%->75%: 2.84 |
| scene2.subtitle | PASS | 2 line(s), visible-text ratio 0.030 |
| scene3.palette[malam] | PASS | luma 40 (ref 40, ok 22-59), warmth 10 (ref 17) |
| scene3.motion | PASS | mean abs diff 25%->75%: 1.44 |
| scene3.subtitle | PASS | 2 line(s), visible-text ratio 0.045 |
| scene4.palette[malam] | PASS | luma 56 (ref 40, ok 22-59), warmth 26 (ref 17) |
| scene4.motion | PASS | mean abs diff 25%->75%: 4.34 |
| scene4.subtitle | PASS | 1 line(s), visible-text ratio 0.057 |
| scene5.palette[malam] | PASS | luma 40 (ref 40, ok 22-59), warmth 11 (ref 17) |
| scene5.motion | PASS | mean abs diff 25%->75%: 2.53 |
| scene5.subtitle | PASS | 2 line(s), visible-text ratio 0.042 |
| scene6.palette[malam] | PASS | luma 38 (ref 40, ok 22-59), warmth 9 (ref 17) |
| scene6.motion | PASS | mean abs diff 25%->75%: 3.07 |
| scene6.subtitle | PASS | 2 line(s), visible-text ratio 0.041 |
| scene7.palette[malam] | PASS | luma 35 (ref 40, ok 22-59), warmth 8 (ref 17) |
| scene7.motion | PASS | mean abs diff 25%->75%: 1.23 |
| scene7.subtitle | PASS | 2 line(s), visible-text ratio 0.031 |
| scene8.palette[malam] | PASS | luma 35 (ref 40, ok 22-59), warmth 7 (ref 17) |
| scene8.motion | PASS | mean abs diff 25%->75%: 2.48 |
| scene8.subtitle | PASS | 2 line(s), visible-text ratio 0.044 |
| scene9.palette[malam] | PASS | luma 42 (ref 40, ok 22-59), warmth 7 (ref 17) |
| scene9.motion | PASS | mean abs diff 25%->75%: 0.95 |
| scene9.subtitle | PASS | 1 line(s), visible-text ratio 0.025 |
| scene10.palette[malam] | WARN | luma 60 (ref 40, ok 22-59), warmth 6 (ref 17) |
| scene10.motion | PASS | mean abs diff 25%->75%: 1.84 |
| scene10.subtitle | PASS | 2 line(s), visible-text ratio 0.037 |
| scene11.palette[malam] | PASS | luma 53 (ref 40, ok 22-59), warmth 6 (ref 17) |
| scene11.motion | PASS | mean abs diff 25%->75%: 1.27 |
| scene11.subtitle | PASS | 1 line(s), visible-text ratio 0.025 |
| scene12.palette[malam] | PASS | luma 36 (ref 40, ok 22-59), warmth 5 (ref 17) |
| scene12.motion | PASS | mean abs diff 25%->75%: 1.61 |
| scene12.subtitle | PASS | 1 line(s), visible-text ratio 0.026 |
| scene13.palette[malam] | PASS | luma 51 (ref 40, ok 22-59), warmth 7 (ref 17) |
| scene13.motion | PASS | mean abs diff 25%->75%: 0.78 |
| scene13.subtitle | PASS | 2 line(s), visible-text ratio 0.052 |
| character.anak | PASS | IoU wide/close 0.963, silhouette hash f0ccf69c799e |
| character.pak_wardi | PASS | IoU wide/close 0.971, silhouette hash 51bd72eea940 |
| character.pocong | PASS | IoU wide/close 0.979, silhouette hash ba5bb9afcf38 |
| style.malam | PASS | histogram distance to reference 0.178 (0=identical) |
| audio.level | PASS | rms 0.082, peak 0.78 |
| audio.voice_per_scene | PASS | every subtitled scene has voice |
