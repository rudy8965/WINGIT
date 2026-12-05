import React from 'react';
import { Sequence, useVideoConfig } from 'remotion';
import T from './timings.json';
import { SHOTS } from './shots';
import { Bed, Cue, LEVEL } from '../life/Sfx';

// SFX hemat untuk "Rumah yang Menyimpan Arwah". Waktu diturunkan dari timings.json (kalimat k, pecahan = posisi dalam kalimat).
const tm = T as { start: number; end: number }[];
const at = (k: number, off = 0) => { const i = Math.floor(k), f = k - i; return tm[i].start + f * (tm[i].end - tm[i].start) + off; };
const spanOf = (pred: (sh: (typeof SHOTS)[number]) => boolean) => {
  const o: [number, number][] = [];
  for (const sh of SHOTS) if (pred(sh)) { const a = tm[sh.r[0]].start, b = sh.r[1] + 1 < tm.length ? tm[sh.r[1] + 1].start : tm[tm.length - 1].end;
    if (o.length && a - o[o.length - 1][1] < 0.5) o[o.length - 1][1] = b; else o.push([a, b]); }
  return o;
};
const OUT = ['house', 'yard', 'village', 'door'];
const CUES: [string, number, number][] = [ // [file, detik, volume]
  ['thunder', at(49, 0.5), 0.3], ['click', at(50.6), 0.28],
  ['creak', at(23, 0.2), 0.34], ['step0', at(57, 0.35), 0.3], ['step1', at(58, 0.35), 0.3], ['step2', at(59, 0.35), 0.3],
  ['lock', at(61, 0.4), 0.28],
  ['step0', at(104, 0.6), 0.2], ['step1', at(104, 1.4), 0.2], ['step2', at(104, 2.2), 0.2],
  ['thud', at(122, 0.5), 0.3], ['thud', at(122, 1.3), 0.26], ['creak', at(128, 0.3), 0.3], ['creak', at(133, 0.2), 0.36],
  ['thud', at(160, 0.9), 0.3], ['hammer', at(176, 0.4), 0.3], ['hammer', at(176, 1.1), 0.3], ['hammer', at(176, 1.8), 0.3],
  ['hammer', at(182, 0.3), 0.3], ['hammer', at(182, 1.2), 0.3], ['hammer', at(182, 2.1), 0.3], ['hammer', at(182, 3.0), 0.3],
  ['heartbeat', at(131), 0.18], ['heartbeat', at(131, 1.0), 0.16], ['heartbeat', at(131, 2.0), 0.14],
  ['click', at(267, 1.5), 0.2], ['click', at(267, 2.1), 0.2], ['click', at(267, 2.5), 0.2],
];
// ketukan dari prop 'tok' pada shot (indeks kalimat pecahan)
for (const sh of SHOTS) for (const p of sh.p ?? []) if (p[0] === 'tok') for (const k of p.slice(1) as number[]) CUES.push(['tok1', at(k), 0.42]);

export const SariSfx: React.FC = () => {
  const { fps } = useVideoConfig();
  const bed = (file: 'wind' | 'crickets' | 'rain', vol: number, spans: [number, number][]) => spans.map(([a, b], i) => (
    <Sequence key={file + i} from={Math.round(a * fps)} durationInFrames={Math.round((b - a) * fps)} layout="none"><Bed file={file as 'wind'} vol={vol} dur={b - a} fade={1.5} /></Sequence>));
  return (<>
    {bed('wind', LEVEL.wind, spanOf((s) => s.m === 'night' || s.m === 'dark' || s.m === 'rain'))}
    {bed('crickets', LEVEL.bed, spanOf((s) => s.m === 'night' && OUT.includes(s.bg)))}
    {bed('rain', 0.1, spanOf((s) => s.m === 'rain'))}
    {CUES.map(([f, t, v], i) => <Cue key={i} file={f} at={t} vol={v} />)}
  </>);
};
