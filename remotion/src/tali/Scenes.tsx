import React from 'react';
import { C, W, H, rnd, mix, sm, clamp, Sky, Forest, Mist, Limb } from '../jono/lib';
import { Walker } from '../pintu/Walker';
import { House, WoodWall, Floor, BoySit, Bed } from '../larangan/parts';
import { Frame, useT, Room, FLOOR } from '../larangan/Wave1';
import { Pocong, Elder, Warung, Rope } from './parts';

const Dawn: React.FC<{ y?: number }> = ({ y = 1230 }) => (<g><Sky mx={820} my={420} top="#4a3a30" bot="#e6b878" /><rect y={y - 180} width={W} height={180} fill="#9a7a58" opacity={0.25} /><rect y={y} width={W} height={H - y} fill="#3a2a1d" /><rect y={y} width={W} height={8} fill="#c9a06a" opacity={0.6} /></g>);
const Steam: React.FC<{ t: number; x: number; y: number }> = ({ t, x, y }) => (<g>{[0, 1, 2, 3, 4].map(i => <ellipse key={i} cx={x + Math.sin(t * 2 + i) * 14} cy={y - ((t * 50 + i * 40) % 200)} rx={26} ry={16} fill="#f0ead8" opacity={0.22 * (1 - ((t * 50 + i * 40) % 200) / 200)} />)}</g>);
const Cust: React.FC<{ x: number; y: number; t: number; s?: number; flip?: boolean; c?: string }> = ({ x, y, t, s = 1, flip, c }) => <Walker x={x} y={y} s={s} t={0.02} lantern={false} cap={false} flip={flip} lean={2 + Math.sin(t * 2 + x) * 1} c={c} />;
const NightOut: React.FC<{ t: number }> = ({ t }) => (<g><Sky mx={800} my={330} /><Forest off={0} base={1160} /><rect y={1260} width={W} height={H - 1260} fill="#0a0f12" /><Mist t={t} y={1240} op={0.2} /></g>);
const Bubble: React.FC<{ x: number; y: number; r: number; t: number }> = ({ x, y, r, t }) => <g />;

// 1 Wahyu menyelipkan tali pocong di bawah bantal.
const T0: React.FC = () => { const { t } = useT(); const k = sm(t, 0.3, 2.2); return (<Frame><rect width={W} height={H} fill="#07090b" /><WoodWall h={H} tone={0.5} />
  <path d="M-40 1200 L1120 1200 L1120 1920 L-40 1920 Z" fill="#3a3a44" /><path d="M-40 1200 L1120 1200" stroke="#6a6a78" strokeWidth={4} />
  <path d={`M180 820 Q540 ${760 - k * 40} 900 840 L940 1180 Q540 1220 140 1180 Z`} fill="#c9c4b4" /><path d={`M180 820 Q540 ${760 - k * 40} 900 840 L${900 + k * 80} ${880 - k * 60} Q540 ${850 - k * 80} ${180 - k * 20} ${870 - k * 50} Z`} fill="#8d8878" />
  <Rope x={mix(1120, 520, k)} y={mix(1060, 960, k)} s={1.5} draw={1} rot={-8} /><path d={`M${mix(1300, 760, k)} 1150 Q${mix(1100, 700, k)} 1010 ${mix(880, 560, k) + 60} 990 L${mix(880, 560, k) + 70} 1070 Q${mix(1100, 760, k)} 1090 ${mix(1300, 860, k)} 1230 Z`} fill={C.ink} />
  <rect width={W} height={H} fill="#06070a" opacity={0.25} /></Frame>); };
// 2 Warung bakso diserbu pembeli.
const T1: React.FC = () => { const { t } = useT(); return (<Frame z={1 + t * 0.012}><Dawn /><Warung x={560} y={1300} s={1.35} t={t} />
  <Walker x={400} y={1300} s={1.2} t={0.02} lantern={false} cap={false} flip lean={0} />
  {[0, 1, 2, 3, 4].map(i => <Cust key={i} x={mix(-120, 140, clamp(t / 2, 0, 1)) + 190 - i * 170 + 640 * 0} y={1470 + (i % 2) * 20} t={t} s={1.1} />)}
  {[0, 1, 2].map(i => <Cust key={'r' + i} x={1000 - i * 140} y={1480 + (i % 2) * 18} t={t} s={1.0} flip />)}<Steam t={t} x={430} y={1170} /></Frame>); };
// 3 Habis sebelum jam 10: panci kosong, papan HABIS, jam 9.55.
const T2: React.FC = () => { const { t } = useT(); const flip = sm(t, 0.6, 1.4); return (<Frame z={1.15 + t * 0.01} ox={560} oy={1100}><Dawn /><Warung x={560} y={1300} s={1.35} t={t} empty={1} sign={flip > 0.5 ? 'HABIS' : 'BAKSO'} />
  <g transform="translate(900 700)"><circle r={90} fill="#241811" stroke="#5a4129" strokeWidth={6} /><circle r={78} fill="#d9cfb0" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-2} y={-72} width={4} height={i % 3 === 0 ? 14 : 8} fill="#2a1d12" transform={`rotate(${i * 30})`} />)}<rect x={-3} y={-40} width={6} height={40} fill="#1a120b" transform="rotate(298)" /><rect x={-2.5} y={-62} width={5} height={62} fill="#1a120b" transform="rotate(330)" /></g>
  <Walker x={330} y={1320} s={1.3} t={t / 1.4} lantern={false} cap={false} flip lean={2} /></Frame>); };
// 4 Minggu kedua: teman yang dulu berutang datang sendiri.
const T3: React.FC = () => { const { t } = useT(); return (<Frame><Dawn /><Warung x={760} y={1300} s={1.2} t={t} /><Walker x={mix(-100, 420, clamp(t / 4, 0, 1))} y={1480} s={1.4} t={t / 1.0} lantern={false} cap={false} lean={6} /><Walker x={560} y={1480} s={1.4} t={0.02} lantern={false} cap={false} flip /></Frame>); };
// 5 Bayar lunas: teman menyerahkan uang.
const T4: React.FC = () => { const { t } = useT(); const k = sm(t, 0.3, 1.2); return (<Frame z={1.25} ox={540} oy={1100}><Dawn /><Walker x={300} y={1480} s={1.5} t={0.02} lantern={false} cap={false} lean={8} /><Walker x={760} y={1480} s={1.5} t={0.02} lantern={false} cap={false} flip />
  <Limb pts={[[360, 1120], [450, 1180], [mix(470, 640, k), 1170]]} w={28} /><g transform={`translate(${mix(480, 650, k)} 1160)`}><rect x={-34} y={-18} width={68} height={34} rx={4} fill="#cdd9a8" /><rect x={-26} y={-12} width={52} height={22} fill="#9fb27a" opacity={0.6} /></g></Frame>); };
// 6 Minggu keempat: cicilan rumah ibu beres, surat LUNAS.
const T5: React.FC = () => { const { t } = useT(); return (<Frame z={1 + t * 0.01}><Dawn /><House x={540} y={1300} s={1.15} lit={0.4} door={0.5} t={t} />
  <Walker x={mix(1100, 800, sm(t, 0, 2))} y={1480} s={1.3} t={t / 1.2} lantern={false} cap={false} flip /><Walker x={420} y={1480} s={1.3} t={0.02} lantern={false} cap={false} c="#3a2a24" />
  <g transform={`translate(${mix(1000, 600, sm(t, 0.8, 2.6))} 1190) rotate(-6)`}><rect x={-90} y={-60} width={180} height={120} fill="#e6dcc0" /><path d="M-70 -30 h140 M-70 -10 h120 M-70 10 h100" stroke="#7a6a50" strokeWidth={4} /><g opacity={sm(t, 2.4, 3.0)} transform="rotate(-14)"><rect x={-60} y={10} width={120} height={36} fill="none" stroke="#a3231b" strokeWidth={5} /><text y={40} x={0} textAnchor="middle" fontSize={30} fill="#a3231b" fontFamily="Crimson" letterSpacing={4}>LUNAS</text></g></g></Frame>); };
// 7/8 Budi dan Wahyu di warung.
const Duo: React.FC<{ t: number; asks?: boolean; ghost?: number }> = ({ t, asks, ghost = 0 }) => (<g><Dawn />
  <rect x={0} y={1280} width={W} height={H - 1280} fill="#2a1d12" /><rect x={300} y={1280} width={480} height={26} fill="#6a4d30" /><rect x={330} y={1306} width={16} height={190} fill="#1c130c" /><rect x={730} y={1306} width={16} height={190} fill="#1c130c" />
  <g transform="translate(540 1272)"><ellipse rx={50} ry={14} fill="#e8e4d6" /><ellipse rx={50} ry={8} cy={-4} fill="#c9a070" opacity={0.7} /></g><Steam t={t} x={540} y={1250} />
  <g transform="translate(250 1500) scale(1.25)"><BoySit x={0} y={0} t={t} head={asks ? -2 * Math.sin(t * 7) : 0} lean={asks ? 8 : 4} /></g>
  <g transform="translate(830 1500) scale(-1.25 1.25)"><BoySit x={0} y={0} t={t} head={asks ? 6 : 14 + Math.sin(t) * 2} lean={asks ? 2 : -6} /></g>
  <g opacity={ghost}><Pocong x={900} y={1250} s={0.9} t={t} op={0.35} /></g></g>);
const T6: React.FC = () => { const { t } = useT(); return (<Frame z={1.05} ox={540} oy={1300}><Duo t={t} asks /></Frame>); };
const T7: React.FC = () => { const { t } = useT(); return (<Frame z={1.1} ox={760} oy={1300}><Duo t={t} ghost={sm(t, 1, 2.5)} /></Frame>); };
// 9 bau yang sama lewat jam 2: Wahyu terjaga, bau melati menyebar.
const T8: React.FC = () => { const { t } = useT(); return (<Frame z={1.06 + t * 0.006} ox={560} oy={1300}><Room t={t} clockH={2} clockM={12} noDoor><Bed x={-60} y={1510} t={t} /><BoySit x={470} y={1425} s={1.05} t={t} head={-6 + Math.sin(t * 2) * 3} lean={10} />
  {Array.from({ length: 10 }, (_, i) => <g key={i} transform={`translate(${620 + Math.sin(t * 1.2 + i) * 70 + i * 12} ${1380 - ((t * 60 + i * 80) % 800)}) rotate(${t * 40 + i * 50})`} opacity={0.8 * (1 - ((t * 60 + i * 80) % 800) / 800)}>{[0, 1, 2, 3, 4].map(k => <ellipse key={k} cx={0} cy={-9} rx={5} ry={9} fill="#f1ecdc" transform={`rotate(${k * 72})`} />)}<circle r={3} fill="#e0b050" /></g>)}</Room></Frame>); };
// 10 kain diseret di luar jendela.
const T9: React.FC = () => { const { t } = useT(); const p = (t * 90) % 1500; return (<Frame z={1.05} oy={1100}><Room t={t} clockH={2} clockM={14} noDoor>
  <rect x={560} y={520} width={340} height={520} fill="#0b0705" /><rect x={572} y={532} width={316} height={496} fill="#1d2d36" /><rect x={572} y={532} width={316} height={496} fill="#bcd0d4" opacity={0.12} /><rect x={722} y={532} width={8} height={496} fill="#0b0705" /><rect x={572} y={780} width={316} height={8} fill="#0b0705" />
  <rect x={572} y={940} width={316} height={88} fill="#0a1114" /><path d={`M${572 + (p % 600) - 200} 990 Q${572 + (p % 600) - 100} 960 ${572 + (p % 600)} 986 L${572 + (p % 600)} 1000 L${572 + (p % 600) - 200} 1004 Z`} fill="#ebe7da" opacity={0.85} /><Mist t={t} y={1000} op={0.2} />
  </Room></Frame>); };
// 11 Malam ke-39: Wahyu berjalan ke rumah Mbah Karto.
const T10: React.FC = () => { const { t } = useT(); return (<Frame><NightOut t={t} /><House x={820} y={1290} s={1.0} lit={1} door={1} t={t} /><Walker x={mix(-120, 560, clamp(t / 5, 0, 1))} y={1500} s={1.45} t={t / 1.1} cap={false} lean={6} /></Frame>); };
// 12-15 Di rumah Mbah Karto.
const Mbah: React.FC<{ t: number; lean?: number; point?: number; rope?: boolean; ghost?: number; wh?: number }> = ({ t, lean = 0, point = 0, rope, ghost = 0, wh = 0 }) => (<g>
  <rect width={W} height={H} fill="#0a0705" /><WoodWall y={-200} h={1900} tone={0.95} /><rect y={1500} width={W} height={H} fill="#1a110b" /><rect y={1500} width={W} height={8} fill="#6a4d30" opacity={0.6} />
  <defs><radialGradient id="lm"><stop offset="0" stopColor="#ffc060" stopOpacity="0.85" /><stop offset="0.3" stopColor="#f09030" stopOpacity="0.4" /><stop offset="1" stopColor="#f09030" stopOpacity="0" /></radialGradient></defs>
  <circle cx={540} cy={1380} r={460 + Math.sin(t * 7) * 18} fill="url(#lm)" />
  <rect x={510} y={1420} width={60} height={80} rx={8} fill="#2a1d12" /><path d={`M540 ${1400 + Math.sin(t * 9) * 3} q-14 -26 0 -52 q14 26 0 52`} fill="#ffcf7a" />
  <g transform="translate(300 1500) scale(1.2)"><BoySit x={0} y={0} t={t} head={wh} lean={6} /></g>
  <g transform="translate(860 1500) scale(-1.0 1.0)"><Elder x={0} y={0} s={1.25} t={t} lean={lean} point={point} /></g>
  {rope && <Rope x={380} y={1330} s={0.8} />}<g opacity={ghost}><Pocong x={150} y={1500} s={1.3} t={t} op={0.5} /></g></g>);
const T11: React.FC = () => { const { t } = useT(); return (<Frame z={1 + t * 0.006} ox={540} oy={1300}><Mbah t={t} rope /></Frame>); };
const T12: React.FC = () => { const { t } = useT(); return (<Frame z={1.25} ox={760} oy={1200}><Mbah t={t} lean={10} /></Frame>); };
const T13: React.FC = () => { const { t } = useT(); return (<Frame z={1.25} ox={300} oy={1200}><Mbah t={t} wh={14} rope /></Frame>); };
const T14: React.FC = () => { const { t } = useT(); return (<Frame z={1.12} ox={540} oy={1250}><Mbah t={t} lean={sm(t, 0.5, 1.5) * 22} point={sm(t, 0.5, 1.5)} wh={16} ghost={sm(t, 3.5, 6.5)} /></Frame>); };
// 16 pulang: tanah basah di depan pintu.
const T15: React.FC = () => { const { t } = useT(); return (<Frame><NightOut t={t} /><House x={780} y={1290} s={1.0} lit={0.2} door={0.2} t={t} />
  <rect y={1330} width={W} height={H - 1330} fill="#0a1013" /><ellipse cx={560} cy={1560} rx={300} ry={40} fill="#16242a" opacity={0.8} /><ellipse cx={560} cy={1556} rx={220} ry={14} fill="#9fb4ba" opacity={0.15} />
  <Walker x={mix(-100, 480, clamp(t / 4.2, 0, 1))} y={1470} s={1.5} t={t / 1.0} cap={false} lean={8} /></Frame>); };
// 17 ada bekasnya: dua lingkaran muncul di tanah basah.
const Mud: React.FC<{ t: number; rings: number; shoe?: boolean }> = ({ t, rings, shoe }) => (<g><rect width={W} height={H} fill="#0a0f11" /><rect y={500} width={W} height={H - 500} fill="#1a2327" />{Array.from({ length: 60 }, (_, i) => <ellipse key={i} cx={rnd(i) * W} cy={600 + rnd(i + 4) * 1300} rx={14 + rnd(i + 9) * 40} ry={6 + rnd(i + 2) * 14} fill="#0c1316" opacity={0.6} />)}
  <rect y={500} width={W} height={H - 500} fill="#9fb4ba" opacity={0.04} />
  {shoe && [0, 1, 2].map(i => <g key={i} transform={`translate(${220 + i * 300} ${1150 + (i % 2) * 120}) rotate(-8)`}><path d="M-40 -90 Q40 -100 44 -30 L36 30 Q30 60 -10 60 Q-44 50 -40 0 Z" fill="#0b1114" /><path d="M-30 80 Q0 70 36 82 L30 120 Q0 130 -30 118 Z" fill="#0b1114" /></g>)}
  {[0, 1].map(i => <g key={i} opacity={clamp(rings - i * 0.5, 0, 1)}><ellipse cx={380 + i * 280} cy={1020} rx={100} ry={90} fill="#04070a" /><ellipse cx={380 + i * 280} cy={1020} rx={100} ry={90} fill="none" stroke="#1c2b31" strokeWidth={10} /><ellipse cx={380 + i * 280} cy={1015} rx={80} ry={66} fill="none" stroke="#5c7078" strokeWidth={3} opacity={0.5} /></g>)}</g>);
const T16: React.FC = () => { const { t } = useT(); return (<Frame z={1.1}><Mud t={t} rings={sm(t, 0.2, 1.2) * 1.5} /></Frame>); };
const T17: React.FC = () => { const { t } = useT(); return (<Frame z={1.0 + t * 0.01}><Mud t={t} rings={1.5} shoe /></Frame>); };
// 19 sesuatu mendarat dengan kaki terikat: pocong melompat tiga kali ke arah kamera, tiap pendaratan menekan lingkaran ke tanah basah.
const LAND = [[330, 1400, 0.62], [610, 1500, 0.95], [470, 1640, 1.4]];
const T18: React.FC = () => { const { t } = useT(); const P = 1.9, A = 1.25, T0 = 0.5;
  const hopI = clamp(Math.floor((t - T0) / P), -1, 2), u = hopI < 0 ? 0 : clamp((t - T0 - hopI * P) / A, 0, 1);
  const pa = hopI < 0 ? [140, 1330, 0.5] : hopI === 0 ? [140, 1330, 0.5] : LAND[hopI - 1], pb = hopI < 0 ? LAND[0] : LAND[hopI];
  const air = hopI >= 0 && u < 1, e = air ? u : 1;
  const x = mix(pa[0], pb[0], e), y = mix(pa[1], pb[1], e), sc = mix(pa[2], pb[2], e), h = air ? Math.sin(u * Math.PI) * 190 * sc : 0;
  const since = hopI < 0 ? 9 : t - T0 - hopI * P - A, sq = since >= 0 && since < 0.35 ? 1 - Math.sin((since / 0.35) * Math.PI) * 0.09 : 1;
  const drawn = (i: number) => (hopI > i || (hopI === i && since >= 0));
  return (<Frame z={1.02}><NightOut t={t} /><House x={830} y={1250} s={0.7} lit={0.1} door={0.1} t={t} />
    <defs><linearGradient id="mg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#16212a" /><stop offset="1" stopColor="#05080a" /></linearGradient></defs>
    <rect y={1290} width={W} height={H - 1290} fill="url(#mg)" />
    {Array.from({ length: 26 }, (_, i) => <ellipse key={i} cx={rnd(i + 3) * W} cy={1330 + rnd(i + 7) * 520} rx={30 + rnd(i) * 90} ry={4 + rnd(i + 5) * 10} fill="#7d97a6" opacity={0.07 + rnd(i + 1) * 0.06} />)}
    {LAND.map((p, i) => drawn(i) ? (<g key={i}><ellipse cx={p[0]} cy={p[1]} rx={78 * p[2]} ry={16 * p[2]} fill="#03060809" /><ellipse cx={p[0]} cy={p[1]} rx={72 * p[2]} ry={14 * p[2]} fill="#020405" opacity={0.9} /><ellipse cx={p[0]} cy={p[1] - 2 * p[2]} rx={72 * p[2]} ry={14 * p[2]} fill="none" stroke="#9db4c0" strokeWidth={4 * p[2]} opacity={0.7} /></g>) : null)}
    <g opacity={0.3 + 0.55 * sm(sc, 0.5, 1.2)} style={{ filter: 'brightness(0.62) saturate(0.7)' }}>
      <g transform={`translate(${x} ${y}) scale(1 ${sq}) translate(${-x} ${-y})`}><Pocong x={x} y={y} s={sc * 1.1} t={t} hop={h} tilt={air ? (u < 0.5 ? -5 : 5) * Math.sin(u * Math.PI) : 0} /></g></g>
    {since >= 0 && since < 0.7 && drawn(hopI) && Array.from({ length: 14 }, (_, i) => { const q = since / 0.7, a = (i / 14) * Math.PI, vx = Math.cos(a) * (60 + rnd(i) * 80), vy = -(50 + rnd(i + 3) * 120); return <circle key={i} cx={pb[0] + vx * q * pb[2]} cy={pb[1] + (vy * q + 260 * q * q) * pb[2]} r={(3 + rnd(i + 8) * 4) * pb[2]} fill="#31434d" opacity={1 - q} />; })}
    <Mist t={t} y={1330} op={0.12} /><Mist t={t + 3} y={1560} op={0.05} /></Frame>); };
// 20 Wahyu berlari ke kamar dan mengangkat bantal.
const T19: React.FC = () => { const { t } = useT(); const run = clamp(t / 1.6, 0, 1), lift = sm(t, 1.9, 3.1); return (<Frame z={1.06}><Room t={t} noDoor clockH={3} clockM={0}><Bed x={-60} y={1510} t={t} /><ellipse cx={170} cy={1410} rx={90} ry={30} fill="#9a9482" transform={`rotate(${-lift * 28} 170 1420)`} />
  {t < 1.9 ? <Walker x={mix(980, 360, run)} y={FLOOR} s={1.4} t={t / 0.5} cap={false} lantern={false} flip lean={14} /> : <g><Limb pts={[[360, 1300], [300, 1380], [220, 1400 - lift * 60]]} w={30} /></g>}</Room></Frame>); };
// 21 Tali itu sudah tidak ada: kasur kosong, hanya lekukan.
const T20: React.FC = () => { const { t } = useT(); return (<Frame z={1.15 + t * 0.01}><rect width={W} height={H} fill="#06080a" /><WoodWall h={H} tone={0.4} /><path d="M-40 1150 L1120 1150 L1120 1920 L-40 1920 Z" fill="#3a3a44" />
  <path d={`M180 700 Q540 ${600} 900 690 L930 1000 Q540 1020 150 980 Z`} fill="#a9a490" transform="translate(0 -50) rotate(-9 540 800)" />
  <path d="M260 1330 Q380 1260 480 1320 Q600 1380 700 1300 Q790 1250 860 1320" stroke="#4a4a56" strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.7} />
  <g opacity={sm(t, 0.8, 2.4) * 0.55}><Pocong x={900} y={1220} s={1.1} t={t} /></g><rect width={W} height={H} fill="#000" opacity={0.25 + sm(t, 1.8, 3.0) * 0.4} /></Frame>); };

export const TALI = [T0, T1, T2, T3, T4, T5, T6, T7, T8, T9, T10, T11, T12, T13, T14, T15, T16, T17, T18, T19, T20];
