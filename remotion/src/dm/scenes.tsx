import React from 'react';
import { W, H, R, L, Motes, Kabut } from './dart';
import { Mtn, Pohon, Cemara, LampuJalan, DRumah, Warga, Anak, Truk } from './parts';
type Opt = Record<string, any>;
const sn = Math.sin;

// ---------- 1. desa di lembah: sore, malam ramai, kosong, padam ----------
export const DDesa: React.FC<{ t: number; o: Opt }> = ({ t, o }) => {
  const m = o.m ?? 'malam', sore = m === 'sore', padam = m === 'padam', kosong = m === 'kosong', ramai = m === 'ramai' || m === 'rekam';
  const lit = padam ? 0 : sore ? 0.2 : 1;
  const warga = ramai || m === 'malam' && !kosong;
  return (<g>
    <defs>
      <linearGradient id="ddS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sore ? '#2a2850' : '#04060e'} /><stop offset="0.6" stopColor={sore ? '#d8723a' : '#0e1830'} /><stop offset="1" stopColor={sore ? '#f4b05a' : '#1c2a4c'} /></linearGradient>
      <linearGradient id="ddG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sore ? '#2a1c14' : '#0a1018'} /><stop offset="1" stopColor="#020306" /></linearGradient>
    </defs>
    <rect width={W} height={H} fill="url(#ddS)" />
    {sore ? <g><circle cx={1280} cy={560} r={92} fill="#ffe2a0" opacity={0.95} /><circle cx={1280} cy={560} r={300} fill="url(#dglow)" opacity={0.7} /></g>
      : <g><circle cx={1500} cy={150} r={58} fill="#b8c6e4" opacity={0.6} /><circle cx={1500} cy={150} r={160} fill="url(#dcold)" opacity={0.2} />{Array.from({ length: 50 }, (_, i) => <circle key={i} cx={R(i, 1) * W} cy={R(i, 2) * 420} r={1 + R(i, 3) * 1.5} fill="#dde6ff" opacity={0.2 + 0.5 * R(i, 4) * (0.7 + 0.3 * sn(t * 2 + i))} />)}</g>}
    <L k="far"><Mtn seed={2} y={600} amp={230} col={sore ? '#5a3040' : '#0a1224'} op={1} step={160} /><Mtn seed={7} y={680} amp={170} col={sore ? '#3a2234' : '#070d1a'} step={130} /></L>
    <L k="back">
      <Mtn seed={11} y={780} amp={90} col={sore ? '#22141c' : '#050912'} step={100} />
      {[100, 330, 560, 760, 1010, 1180, 1420, 1650, 1830].map((x, i) => <Cemara key={i} x={x} y={770 + 10 * (i % 3)} s={0.5 + 0.12 * (i % 3)} col={sore ? '#1c1018' : '#04070f'} />)}
      {[160, 430, 700, 1050, 1330, 1620, 1860].map((x, i) => <DRumah key={i} x={x} y={820 + 14 * (i % 2)} s={0.62 + 0.06 * (i % 3)} col={sore ? '#1a0e10' : '#05070e'} lit={lit * (i === 3 && kosong ? 0.7 : 1)} t={t} seed={i} />)}
    </L>
    {/* pos ronda dan kentongan */}
    <g transform="translate(1160 900)"><g fill={sore ? '#12090a' : '#03050a'}><rect x={-80} y={-110} width={10} height={110} /><rect x={70} y={-110} width={10} height={110} /><rect x={-80} y={-20} width={160} height={14} /><path d="M -110 -108 L 0 -176 L 110 -108 Z" /></g>{lit > 0 && <ellipse cx={0} cy={-70} rx={90} ry={50} fill="url(#dglow)" opacity={0.6 * lit} />}
      {warga && lit > 0 && [-30, 24].map((wx, i) => <Warga key={i} x={wx} y={-14} s={0.55} duduk pucat={m === 'rekam'} />)}</g>
    <rect y={900} width={W} height={H - 900} fill="url(#ddG)" />
    <path d="M 700 1080 Q 920 960 1060 900 L 1180 900 Q 1100 980 1280 1080 Z" fill={sore ? '#3a2a1c' : '#101828'} opacity={0.9} />
    {[300, 1500].map((x, i) => <LampuJalan key={i} x={x} y={1010} s={1.0} t={t} on={!padam && !sore} />)}
    {warga && !padam && <g>{[240, 520, 800, 1380, 1700].map((x, i) => <Warga key={i} x={x} y={968} s={0.8 + 0.05 * (i % 2)} duduk pucat={m === 'ramai' && o.dekat} i={i} />)}
      {[0, 1, 2, 3].map((i) => <Anak key={i} x={950 + i * 90} y={1020 + 6 * (i % 2)} s={0.8} t={t} i={i} pucat={m === 'rekam'} />)}</g>}
    {kosong && <g>{[380, 880, 1420].map((x, i) => <g key={i} fill="#04050a"><rect x={x} y={930} width={64} height={10} /><rect x={x + 4} y={940} width={8} height={40} /><rect x={x + 52} y={940} width={8} height={40} /><rect x={x + 4} y={888} width={8} height={42} /></g>)}</g>}
    {o.berhenti && <g><rect x={0} y={1010} width={W} height={8} fill="#c8c0a0" opacity={0.4} /></g>}
    <Kabut t={t} k={sore ? 0.35 : 1} y={720} />
    <Motes t={t} n={16} y0={200} y1={900} />
  </g>);
};

// ---------- 2. jalur pegunungan: tikungan, jembatan, pohon besar ----------
export const DJalan: React.FC<{ t: number; o: Opt }> = ({ t, o }) => {
  const m = o.m ?? 'sore', pagi = m === 'pagi', mal = m === 'malam', sn2 = m === 'senja';
  const sky = pagi ? ['#aab6c8', '#e8ddc4', '#f6e4b8'] : mal ? ['#03050c', '#0a1224', '#16213c'] : ['#2a2c50', '#c8683a', '#f2b058'];
  return (<g>
    <defs><linearGradient id="djS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky[0]} /><stop offset="0.6" stopColor={sky[1]} /><stop offset="1" stopColor={sky[2]} /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#djS)" />
    {!pagi && !mal && <circle cx={1500} cy={520} r={80} fill="#ffe2a0" />}
    {mal && <g>{Array.from({ length: 36 }, (_, i) => <circle key={i} cx={R(i, 1) * W} cy={R(i, 2) * 340} r={1 + R(i, 3) * 1.4} fill="#dde6ff" opacity={0.2 + 0.4 * R(i, 4)} />)}</g>}
    <L k="far"><Mtn seed={3} y={560} amp={240} col={pagi ? '#7a8498' : mal ? '#0a1224' : '#4a2c3a'} step={170} /><Mtn seed={5} y={650} amp={170} col={pagi ? '#5a667c' : mal ? '#070d1a' : '#2e1c2c'} step={130} /></L>
    <L k="back">
      <Mtn seed={9} y={760} amp={110} col={pagi ? '#3a4658' : mal ? '#050912' : '#1c1020'} step={110} />
      {[60, 300, 520, 1420, 1640, 1860].map((x, i) => <Pohon key={i} x={x} y={790} s={0.9 + 0.25 * (i % 3)} col={pagi ? '#222c38' : '#03060c'} seed={i} />)}
    </L>
    {/* jembatan kecil di kejauhan dan tebing */}
    <g fill={pagi ? '#222a36' : '#03050a'}><path d="M 0 700 L 380 760 L 380 1080 L 0 1080 Z" /><rect x={700} y={790} width={620} height={14} /><rect x={700} y={796} width={10} height={60} /><rect x={1310} y={796} width={10} height={60} />{[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={716 + i * 88} y={760} width={8} height={36} />)}<rect x={700} y={760} width={620} height={7} /></g>
    {/* aspal berkelok */}
    <path d={`M -40 940 Q 400 900 800 930 T 1500 880 T ${W + 60} 900 L ${W + 60} ${H} L -40 ${H} Z`} fill={pagi ? '#4a4c54' : '#090d16'} />
    <path d={`M -40 940 Q 400 900 800 930 T 1500 880 T ${W + 60} 900`} stroke={pagi ? '#c8c0a8' : '#a09878'} strokeWidth={4} fill="none" strokeDasharray="60 50" opacity={0.5} />
    <rect y={930} width={W} height={8} fill="#000" opacity={0.25} />
    <L k="near">{[100, 860, 1700].map((x, i) => <g key={i} fill={pagi ? '#161c26' : '#020306'}><rect x={x} y={920} width={10} height={160} /><rect x={x - 60} y={950} width={130} height={8} /></g>)}</L>
    {mal && <g><LampuJalan x={1560} y={940} s={0.8} t={t} on col="#020306" /></g>}
    <Kabut t={t} k={mal ? 1 : pagi ? 0.7 : 0.4} y={760} />
    <Motes t={t} n={14} y0={200} y1={900} col={pagi ? '#fff' : '#dfe8ff'} />
  </g>);
};

// ---------- 3. kabin truk: kaca depan, dashboard, setir, jam, kursi penumpang ----------
export const DKabin: React.FC<{ t: number; o: Opt }> = ({ t, o }) => {
  const v = o.v ?? 'depan', fl = 0.92 + 0.06 * sn(t * 7) * sn(t * 2.1) + (o.kedip ? 0.1 * sn(t * 31) : 0);
  const WS = 'M 330 70 L 1590 70 L 1850 650 L 70 650 Z';
  const siluetJat = <g fill="#030307"><ellipse cx={330} cy={470} rx={72} ry={88} /><path d="M 240 650 Q 232 540 290 520 L 380 520 Q 440 540 430 650 Z" /><path d="M 262 400 q 70 -64 138 0 l 8 22 l -150 0 Z" /></g>;
  return (<g>
    <defs>
      <radialGradient id="dkJ" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ff9a30" stopOpacity="0.55" /><stop offset="1" stopColor="#ff9a30" stopOpacity="0" /></radialGradient>
      <linearGradient id="dkW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a1224" /><stop offset="1" stopColor="#24355a" /></linearGradient>
      <linearGradient id="dkD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#14161e" /><stop offset="1" stopColor="#040509" /></linearGradient>
      <clipPath id="dkC"><path d={WS} /></clipPath>
    </defs>
    <rect width={W} height={H} fill="#030409" />
    {(v === 'depan' || v === 'kursi' || v === 'tangan') && <g>
      <path d={WS} fill="url(#dkW)" />
      <g clipPath="url(#dkC)">
        <Mtn seed={4} y={470} amp={90} col="#070d1a" step={140} />
        {o.desa && <g>{[560, 780, 1040, 1300].map((x, i) => <DRumah key={i} x={x} y={560} s={0.5} col="#04060c" lit={1} t={t} seed={i} />)}<LampuJalan x={1560} y={600} s={0.7} t={t} on /></g>}
        <rect x={0} y={560} width={W} height={100} fill="#0a0f1a" />
        <rect width={W} height={700} fill="#cfd8ea" opacity={o.kabut ?? 0.28} />
        {Array.from({ length: 46 }, (_, i) => <ellipse key={i} cx={100 + R(i, 1) * 1700} cy={90 + R(i, 2) * 540} rx={3 + R(i, 3) * 4} ry={5 + R(i, 4) * 9} fill="#cfdcf4" opacity={0.22} />)}
        <path d="M 1300 640 L 960 120" stroke="#050810" strokeWidth={8} opacity={0.8} /><path d="M 560 640 L 880 140" stroke="#050810" strokeWidth={8} opacity={0.8} />
      </g>
      <path d="M 0 0 L 330 70 L 70 650 L 0 700 Z M 1920 0 L 1590 70 L 1850 650 L 1920 700 Z M 0 0 L 1920 0 L 1590 70 L 330 70 Z" fill="#05070c" />
      {siluetJat && (v === 'depan' || v === 'tangan') && <g><g filter="url(#prim)">{siluetJat}</g>{siluetJat}</g>}
    </g>}
    {v === 'samping' && <g>
      <rect x={400} y={100} width={1120} height={620} fill="url(#dkW)" />
      {o.nenek && <g transform={`translate(${960 + 6 * sn(t * 1.2)} 240)`}><ellipse cx={0} cy={160} rx={150} ry={190} fill="#e6edff" opacity={0.08} filter="url(#db40)" />
        <path d="M -190 640 Q -190 360 -90 330 L 90 330 Q 190 360 190 640 Z" fill="#06070c" /><ellipse cx={0} cy={210} rx={84} ry={104} fill="#cdd2dc" opacity={0.9} /><path d="M -90 190 Q -100 90 0 76 Q 100 90 90 190 Q 70 120 0 114 Q -70 120 -90 190 Z" fill="#9aa0ae" opacity={0.9} />
        <ellipse cx={-30} cy={196} rx={11} ry={7} fill="#050506" /><ellipse cx={34} cy={196} rx={11} ry={7} fill="#050506" /><path d="M -46 262 Q 0 296 48 262 Q 0 322 -46 262 Z" fill="#f0f0f4" opacity={0.9} /><path d="M -46 262 Q 0 316 48 262" stroke="#050506" strokeWidth={6} fill="none" /></g>}
      <rect x={400} y={100} width={1120} height={620} fill="#cfd8ea" opacity={0.14} />
      {Array.from({ length: 34 }, (_, i) => <ellipse key={i} cx={420 + R(i, 1) * 1080} cy={120 + R(i, 2) * 580} rx={3 + R(i, 3) * 4} ry={6 + R(i, 4) * 9} fill="#cfdcf4" opacity={0.22} />)}
      <rect x={380} y={80} width={1160} height={30} fill="#05070c" /><rect x={380} y={700} width={1160} height={24} fill="#05070c" /><rect x={380} y={80} width={30} height={640} fill="#05070c" /><rect x={1510} y={80} width={30} height={640} fill="#05070c" /></g>}
    {/* dashboard dengan panel instrumen dan jam: satu cahaya hangat */}
    <path d="M 0 1080 L 0 650 Q 480 612 960 626 Q 1440 612 1920 650 L 1920 1080 Z" fill="url(#dkD)" />
    <path d="M 0 650 Q 480 612 960 626 Q 1440 612 1920 650" stroke="#fff" strokeOpacity={0.1} strokeWidth={3} fill="none" />
    <ellipse cx={560} cy={760} rx={520} ry={190} fill="url(#dkJ)" opacity={fl} />
    <g transform="translate(560 720)"><rect x={-300} y={-70} width={600} height={140} rx={46} fill="#020203" /><rect x={-290} y={-60} width={580} height={120} rx={40} fill="#0a0c12" />
      <g transform="translate(-190 0)"><circle r={50} fill="#05060a" stroke="#ffb347" strokeOpacity={0.5} strokeWidth={3} />{Array.from({ length: 9 }, (_, i) => <line key={i} x1={0} y1={-44} x2={0} y2={-36} stroke="#ffb347" strokeWidth={2} opacity={0.7} transform={`rotate(${-120 + i * 30})`} />)}<line x1={0} y1={0} x2={22} y2={-30} stroke="#ff8a30" strokeWidth={4} /></g>
      <g transform="translate(190 0)"><circle r={50} fill="#05060a" stroke="#ffb347" strokeOpacity={0.5} strokeWidth={3} /><path d="M -34 24 A 40 40 0 1 1 34 24" stroke="#ffb347" strokeWidth={3} fill="none" opacity={0.7} /><line x1={0} y1={0} x2={-10} y2={-28} stroke="#ff8a30" strokeWidth={4} /></g>
      <rect x={-84} y={-34} width={168} height={68} rx={8} fill="#120a04" /><text x={0} y={16} textAnchor="middle" fontFamily="'Special Elite','Alegreya',monospace" fontSize={44} fill="#ffb347" opacity={fl}>{o.jam ?? '22.30'}</text></g>
    {/* setir dan tangan */}
    {(v === 'depan' || v === 'tangan') && <g transform={`translate(560 ${v === 'tangan' ? 940 : 900}) rotate(-8)`}>
      <ellipse cx={0} cy={0} rx={250} ry={116} fill="none" stroke="#020204" strokeWidth={36} /><ellipse cx={0} cy={0} rx={250} ry={116} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={5} transform="translate(0 -14)" />
      <path d="M -230 10 L -40 40 M 230 10 L 40 40 M 0 112 L 0 50" stroke="#020204" strokeWidth={26} /><ellipse cx={0} cy={30} rx={58} ry={34} fill="#05060a" stroke="#fff" strokeOpacity={0.14} strokeWidth={3} />
      <g transform={`translate(${o.gemetar ? 3 * sn(t * 45) : 0} 0)`} fill="#020204" stroke="#e6e8ee" strokeOpacity={0.35} strokeWidth={2}><path d="M -240 -16 q 24 -44 70 -32 l 30 22 q -14 46 -60 44 Z" /><path d="M 240 -16 q -24 -44 -70 -32 l -30 22 q 14 46 60 44 Z" /></g></g>}
    {v === 'kursi' && <g>
      <rect x={1230} y={560} width={420} height={560} rx={70} fill="#0a0b12" /><rect x={1260} y={440} width={360} height={170} rx={70} fill="#0d0e16" /><rect x={1230} y={560} width={420} height={560} rx={70} fill="url(#dcold)" opacity={0.07} />
      {o.perempuan && <g transform={`translate(${o.bisik ? 1380 : 1440} ${o.bisik ? 520 : 540}) rotate(${o.bisik ? -16 : 0})`} opacity={o.perempuan}>
        <path d="M -170 600 Q -190 220 -80 170 L 80 170 Q 190 220 170 600 Z" fill="#060a16" />
        <ellipse cx={0} cy={0} rx={100} ry={120} fill="#0b0d14" />
        <path d="M -116 -10 Q -122 -158 0 -170 Q 122 -158 116 -10 Q 132 240 90 440 L 44 440 Q 58 230 0 140 Q -58 230 -44 440 L -90 440 Q -132 240 -116 -10 Z" fill="#020204" />
        {Array.from({ length: 14 }, (_, i) => <line key={i} x1={-104 + i * 15} y1={-120} x2={-110 + i * 15 + 4 * sn(i)} y2={420} stroke="#3a4660" strokeWidth={2} opacity={0.32} />)}
        {o.angkat && <g><ellipse cx={0} cy={-6} rx={60} ry={80} fill="#cfd4de" opacity={0.9} /><ellipse cx={-22} cy={-22} rx={8} ry={10} fill="#020203" /><ellipse cx={22} cy={-22} rx={8} ry={10} fill="#020203" /></g>}
        {Array.from({ length: 7 }, (_, i) => <circle key={i} cx={-130 + i * 44} cy={470 + 14 * (i % 2)} r={4} fill="#7a96d0" opacity={0.7} />)}</g>}</g>}
    <Motes t={t} n={8} y0={300} y1={900} />
  </g>);
};
