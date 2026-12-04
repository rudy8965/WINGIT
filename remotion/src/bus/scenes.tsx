import React from 'react';
import { useCurrentFrame } from 'remotion';
import { ease } from '../kit';
import { Svg, Sky, Forest, Road, BusSide, Beam, Ghost, Driver, Cab, RearSeats, K, W, H } from './art';

type P = { dur: number };
const Night: React.FC<{ f: number; speed?: number; children?: React.ReactNode }> = ({ f, speed = 0, children }) => (<g><Sky /><Forest f={f} speed={speed} /><Road f={f} speed={speed} />{children}</g>);
const Fog: React.FC<{ f: number; y?: number; op?: number }> = ({ f, y = 1000, op = 0.18 }) => (<g opacity={op}>{[0, 1, 2].map(i => <ellipse key={i} cx={(f * (0.6 + i * 0.3) + i * 400) % 1500 - 200} cy={y + i * 60} rx={420} ry={50} fill="#9fb2b6" />)}</g>);
const flick = (f: number, a: number) => (f > a && f < a + 4) || (f > a + 9 && f < a + 11) ? 0.2 : 1;

// 0 — bus terakhir melaju di jalan hutan
const S0: React.FC<P> = () => { const f = useCurrentFrame(); return (<Svg z={1.05}><Night f={f} speed={2} /><Beam x={ease(f, 0, 200, -420, 740) + 330} y={1140} len={300} /><BusSide x={ease(f, 0, 200, -420, 740)} y={1180} s={1.1} f={f} /><Fog f={f} /></Svg>); };
// 1 — tangan di kemudi, 15 tahun
const S1: React.FC<P> = () => { const f = useCurrentFrame(); return (<Svg z={1 + f / 900}><Cab f={f} speed={5}><Driver x={470} y={1650} s={1.55} lean={-1 + Math.sin(f / 25)} /><path d="M330 1500 Q420 1420 560 1450 M640 1440 Q700 1470 770 1520" stroke="#06090b" strokeWidth={40} fill="none" strokeLinecap="round" /></Cab></Svg>); };
// 2 — satu aturan: kabin dengan tulisan peringatan samar
const S2: React.FC<P> = () => { const f = useCurrentFrame(); return (<Svg z={1.1 - f / 1500}><Cab f={f} speed={5} dim={0.15}><Driver x={470} y={1650} s={1.55} /><rect x={760} y={640} width={200} height={130} fill="#10181c" stroke={K.amber} strokeWidth={3} opacity={0.7} /><path d="M790 680 h140 M790 710 h110 M790 740 h130" stroke={K.amber} strokeWidth={5} opacity={0.6} /></Cab></Svg>); };
// 3 — kursi paling belakang, gelap
const S3: React.FC<P> = () => { const f = useCurrentFrame(); return (<Svg z={1 + f / 700} oy={800}><rect width={W} height={H} fill="#06090b" />
  <path d="M0 900 L1080 900 L1080 1920 L0 1920 Z" fill="#0b1013" />
  {[0, 1, 2, 3].map(r => [0, 1].map(c => <rect key={`${r}${c}`} x={140 + c * 480 + r * 12} y={400 + r * 160} width={300 - r * 20} height={200 - r * 14} rx={26} fill={`rgb(${12 + r * 3},${18 + r * 3},${22 + r * 3})`} />))}
  <rect x={0} y={330} width={W} height={20} fill={K.amber} opacity={0.15 + 0.08 * Math.sin(f / 8)} />
  <ellipse cx={540} cy={440} rx={260} ry={70} fill="#000" opacity={0.6} /></Svg>); };
// 4 — bus berhenti, perempuan melambai di pinggir jalan
const S4: React.FC<P> = () => { const f = useCurrentFrame(); const bx = ease(f, 0, 70, -500, -40); return (<Svg><Night f={f} speed={f < 70 ? 4 : 0}><Beam x={bx + 330} y={1160} len={500} /><BusSide x={bx} y={1220} s={1.2} f={f} /></Night>
  <Ghost x={800} y={1230} s={1.1} arm={-130 + 20 * Math.sin(f / 5)} /><Fog f={f} y={1150} /></Svg>); };
// 5 — close: baju putih, rambut menutupi wajah
const S5: React.FC<P> = () => { const f = useCurrentFrame(); return (<Svg z={1 + f / 800} oy={700}><rect width={W} height={H} fill="#0a1016" /><Sky /><Forest f={f} /><rect y={1100} width={W} height={820} fill="#0c1317" /><Beam x={-100} y={1000} len={700} spread={260} op={0.3} />
  <Ghost x={560} y={1500} s={2.4} sway={Math.sin(f / 30) * 1.2} /></Svg>); };
// 6 — pintu bus terbuka
const S6: React.FC<P> = () => { const f = useCurrentFrame(); const o = ease(f, 8, 40, 0, 1); return (<Svg><rect width={W} height={H} fill="#070a0d" /><rect x={160} y={260} width={760} height={1300} fill="#0d1519" stroke="#1d2b31" strokeWidth={10} />
  <rect x={190} y={290} width={700} height={1240} fill="#1c2a30" /><rect x={190} y={290} width={700} height={1240} fill={K.amber} opacity={0.12 * o} />
  <rect x={190 + 350 * (1 - o)} y={290} width={350 * o + 1} height={1240} fill="#070a0d" opacity={1 - 0.3 * o} />
  <rect x={540 + 350 * (o - 1) + 350 * 0} y={290} width={350 * (1 - o)} height={1240} fill="#070a0d" opacity={0} />
  <rect x={140} y={1560} width={800} height={200} fill="#0a0f12" /><path d="M170 1560 h740" stroke={K.amber} strokeWidth={4} opacity={0.5} /></Svg>); };
// 7/8/9 — percakapan di pintu
const Door: React.FC<{ f: number; who: 'jono' | 'ghost'; step?: number }> = ({ f, who, step = 0 }) => (<Svg z={1 + f / 1200}><Night f={f}><rect x={0} y={1180} width={W} height={740} fill="#0b1115" /></Night>
  <rect x={540} y={380} width={520} height={1100} fill="#1c2a30" opacity={0.9} /><rect x={540} y={380} width={520} height={1100} fill={K.amber} opacity={0.14} />
  <Driver x={900} y={1480} s={1.9} lean={-2} head={who === 'jono' ? -6 : 0} />
  <Ghost x={ease(f, 0, 90, 300, 330 + step)} y={1450} s={1.6} sway={Math.sin(f / 30)} />
  <Beam x={540} y={1200} len={-500} dir={-1} spread={160} op={0.2} /><Fog f={f} y={1250} /></Svg>);
const S7: React.FC<P> = () => <Door f={useCurrentFrame()} who="jono" />;
const S8: React.FC<P> = () => <Door f={useCurrentFrame()} who="ghost" />;
const S9: React.FC<P> = () => { const f = useCurrentFrame(); return (<Svg z={1.1 + f / 900} oy={600}><Night f={f}><rect y={1180} width={W} height={740} fill="#0b1115" /></Night><Ghost x={540} y={1700} s={2.6} sway={Math.sin(f / 25)} /><rect width={W} height={H} fill="#050b0e" opacity={0.15} /></Svg>); };
// 10 — kaca spion: bus kosong
const S10: React.FC<P> = () => { const f = useCurrentFrame(); return (<Svg z={1.5} oy={300} ><Cab f={f} speed={6} mirror={<RearSeats />}><Driver x={470} y={1650} s={1.55} head={-3} /></Cab></Svg>); };
// 11 — spion: perempuan di kursi belakang
const S11: React.FC<P> = () => { const f = useCurrentFrame(); return (<Svg z={ease(f, 0, 120, 1.2, 2.2)} oy={260}><Cab f={f} speed={6} mirror={<RearSeats figure="back" flick={flick(f, 20)} />}><Driver x={470} y={1650} s={1.55} /></Cab></Svg>); };
// 12 — padahal kosong: kabin lebar
const S12: React.FC<P> = () => { const f = useCurrentFrame(); return (<Svg z={1.05}><rect width={W} height={H} fill="#06090b" />{[0, 1, 2, 3].map(r => [0, 1].map(c => <rect key={`${r}${c}`} x={140 + c * 480 + r * 12} y={500 + r * 150} width={300 - r * 20} height={190 - r * 12} rx={24} fill="#0d1519" />))}
  <Ghost x={760} y={1020} s={0.7} face="hair" sit color="#8a8878" /><rect y={300} width={W} height={20} fill={K.amber} opacity={0.12} /></Svg>); };
// 13 — suara: riak dari belakang
const S13: React.FC<P> = () => { const f = useCurrentFrame(); return (<Svg><Cab f={f} speed={6} dim={0.25} mirror={<RearSeats figure="back" />}><Driver x={470} y={1650} s={1.55} lean={-1} />
  {[0, 1, 2, 3].map(i => <circle key={i} cx={540} cy={250} r={((f * 3 + i * 60) % 240) + 20} fill="none" stroke="#cfd8d6" strokeWidth={3} opacity={1 - (((f * 3 + i * 60) % 240) / 240)} />)}</Cab></Svg>); };
// 14/16 — suara perempuan di spion
const S14: React.FC<P> = () => { const f = useCurrentFrame(); return (<Svg z={ease(f, 0, 100, 1.8, 2.3)} oy={260}><Cab f={f} speed={6} mirror={<RearSeats figure="back" />}><Driver x={470} y={1650} s={1.55} head={-4} /></Cab></Svg>); };
// 15 — "Kenapa?": wajah Pak Jono, keringat
const S15: React.FC<P> = () => { const f = useCurrentFrame(); return (<Svg z={1.3 + f / 700} oy={900}><rect width={W} height={H} fill="#0a1114" /><rect width={W} height={H} fill={K.amber} opacity={0.05} /><Driver x={540} y={1650} s={3.8} head={-8 + Math.sin(f / 6) * 1.5} />
  <circle cx={600} cy={ease(f, 0, 60, 760, 900)} r={6} fill="#cfd8d6" opacity={0.6} /></Svg>); };
// 16 — jalan depan: sosok-sosok menunggu
const S16: React.FC<P> = () => { const f = useCurrentFrame(); return (<Svg z={1 + f / 1500}><Cab f={f} speed={7}><Driver x={470} y={1650} s={1.55} />
  {[0, 1, 2, 3, 4].map(i => <g key={i} opacity={ease(f, 20 + i * 12, 60 + i * 12, 0, 0.9)}><ellipse cx={420 + i * 58} cy={760} rx={9} ry={11} fill="#05080a" /><rect x={411 + i * 58} y={769} width={18} height={60} fill="#05080a" /></g>)}</Cab></Svg>); };
// 17 — ngebut
const S17: React.FC<P> = () => { const f = useCurrentFrame(); return (<Svg z={1 + 0.03 * Math.sin(f)} dx={Math.sin(f * 1.3) * 3}><Cab f={f} speed={22}><Driver x={470} y={1650} s={1.55} lean={-3} />
  {Array.from({ length: 12 }, (_, i) => <rect key={i} x={rnd(i) * 1000} y={400 + ((f * 40 + i * 190) % 800)} width={3} height={120} fill="#cfd8d6" opacity={0.25} />)}</Cab></Svg>); };
const rnd = (n: number) => { const x = Math.sin(n * 91.7) * 43758.5; return x - Math.floor(x); };
// 18 — lampu mati
const S18: React.FC<P> = () => { const f = useCurrentFrame(); return (<Svg><Cab f={f} speed={8} dim={ease(f, 10, 30, 0.2, 0.93)}><Driver x={470} y={1650} s={1.55} /></Cab></Svg>); };
// 19 — lampu menyala, kursi kosong
const S19: React.FC<P> = () => { const f = useCurrentFrame(); return (<Svg z={1.7} oy={260}><Cab f={f} speed={6} dim={f < 24 ? 0.9 : 0.1} mirror={<RearSeats flick={flick(f, 26)} />}><Driver x={470} y={1650} s={1.55} /></Cab></Svg>); };
// 20 — menghela napas
const S20: React.FC<P> = () => { const f = useCurrentFrame(); return (<Svg z={1.1}><Cab f={f} speed={6}><Driver x={470} y={ease(f, 10, 50, 1645, 1670)} s={1.55} lean={ease(f, 10, 50, -2, 2)} /></Cab></Svg>); };
// 21 — sesuatu di spion
const S21: React.FC<P> = () => { const f = useCurrentFrame(); return (<Svg z={ease(f, 0, 100, 1.6, 2.4)} oy={260}><Cab f={f} speed={6} mirror={<RearSeats figure="mid" flick={flick(f, 40)} />}><Driver x={470} y={1650} s={1.55} head={-3} /></Cab></Svg>); };
// 22 — duduk tepat di belakang kursi sopir
const S22: React.FC<P> = () => { const f = useCurrentFrame(); const k = ease(f, 0, 140, 0, 1); return (<Svg z={1 + k * 0.1} oy={1000}><rect width={W} height={H} fill="#070a0d" /><rect y={1180} width={W} height={740} fill="#0b1013" />
  <Ghost x={560} y={1500} s={2.4 + k * 0.2} sit face="hair" sway={Math.sin(f / 18) * 1.5} /><rect x={330} y={900} width={420} height={520} rx={40} fill="#05080a" /><Driver x={540} y={1700} s={2.6} lean={0} head={-8} /></Svg>); };
// 23/24 — wajah penuh luka
const S23: React.FC<P> = () => { const f = useCurrentFrame(); return (<Svg z={1 + f / 500} oy={700}><rect width={W} height={H} fill="#050809" /><Ghost x={540} y={1650} s={3.8} face="scar" sway={Math.sin(f / 22)} /><rect width={W} height={H} fill="#000" opacity={0.18} /></Svg>); };
// 25 — rem mendadak
const S25: React.FC<P> = () => { const f = useCurrentFrame(); const k = ease(f, 0, 14, 0, 1); return (<Svg dy={-30 * k * (f < 20 ? 1 : 0.2)} z={1 + 0.04 * k}><Cab f={f} speed={Math.max(0, 14 - f * 0.4)} dim={0.1}><Driver x={470} y={1650} s={1.55} lean={ease(f, 0, 12, 0, 9)} /><path d="M830 1700 L900 1620 L960 1700 Z" fill="#c33" opacity={0.6} /></Cab></Svg>); };
// 26 — pengeras suara
const S26: React.FC<P> = () => { const f = useCurrentFrame(); return (<Svg><rect width={W} height={H} fill="#06090b" /><rect y={0} width={W} height={380} fill="#0b1114" /><rect x={420} y={150} width={240} height={110} rx={16} fill="#121b20" stroke="#2a3a40" strokeWidth={5} />
  {[0, 1, 2, 3, 4].map(i => <circle key={i} cx={540} cy={205} r={((f * 2 + i * 40) % 200) + 30} fill="none" stroke={K.amber} strokeWidth={3} opacity={0.5 - (((f * 2 + i * 40) % 200) / 400)} />)}
  {[0, 1, 2, 3].map(r => [0, 1].map(c => <rect key={`${r}${c}`} x={140 + c * 480 + r * 12} y={600 + r * 150} width={300 - r * 20} height={190 - r * 12} rx={24} fill="#0d1519" />))}</Svg>); };
// 27 — bus rusak di hutan, penumpang berdiri
const S27: React.FC<P> = () => { const f = useCurrentFrame(); return (<Svg z={1 + f / 1500}><Sky /><Forest f={f} /><rect y={1180} width={W} height={740} fill="#0b1115" />
  <g transform="rotate(-9 540 1180)"><BusSide x={540} y={1240} s={1.3} lit={false} /></g><path d="M200 1180 Q300 1150 400 1190" stroke="#5a2a2a" strokeWidth={4} fill="none" opacity={0.5} />
  {[0, 1, 2, 3, 4, 5].map(i => <Ghost key={i} x={120 + i * 170} y={1560 + (i % 2) * 40} s={0.9} face="hair" color="#cdd4d0" sway={Math.sin(f / 25 + i) * 1.2} />)}
  <Fog f={f} y={1250} op={0.25} /></Svg>); };
// 28 — bersambung
const S28: React.FC<P> = () => { const f = useCurrentFrame(); return (<Svg z={1 + f / 900}><Night f={f} /><Ghost x={540} y={1300} s={1.1} face="back" /><rect width={W} height={H} fill="#000" opacity={ease(f, 0, 50, 0.1, 0.55)} /></Svg>); };

export const BUS_SCENES: React.FC<P>[] = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S23, S25, S26, S27, S28];
