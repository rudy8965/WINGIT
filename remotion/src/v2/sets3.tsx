import React from 'react';
import { W, H, R, sn, cl, sm, Layer, Bintang, Bulan, Punggung, Kabut, Api, Panggung } from './base';
import { mh, Opt } from './sets1';
import { CastLayer } from './cast';
type SP = { t: number; o: Opt };
const SkyN: React.FC<{ t: number; id: string; moon?: [number, number] }> = ({ t, id, moon = [1560, 150] }) => (<Layer d={0.1}><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#03050d" /><stop offset="0.7" stopColor="#0c1630" /><stop offset="1" stopColor="#1a2a4a" /></linearGradient><rect x={-600} y={-300} width={W + 1200} height={H + 600} fill={`url(#${id})`} /><Bintang t={t} n={60} /><Bulan x={moon[0]} y={moon[1]} r={50} /></Layer>);

// ===== G. Warung depan: meja kayu, petromak, tungku, gelas, bangku =====
export const SetG: React.FC<SP> = ({ t, o }) => {
  const pg = o.petromak ?? 1, fl = pg * (0.9 + 0.08 * sn(t * 9) * sn(t * 2.7)), kb = o.kabut ?? 0.25, gelap = o.gelap ?? 0;
  return (<g>
    <SkyN t={t} id="vgS" moon={[1620, 140]} />
    <Layer d={0.35}><Punggung seed={71} y={560} amp={170} col="#08101e" step={230} /></Layer>
    <Layer d={0.65}>{[1300, 1560, 1820, 2080].map((x, i) => <Panggung key={i} x={x} y={770} s={0.46} col="#04060c" lit={o.lit ?? 1} t={t} seed={i + 3} lbr={280} />)}
      <g transform="translate(1400 880)"><ellipse cx={60} cy={-330} rx={280} ry={220} fill="url(#vwarm)" opacity={0.55 * (1 - gelap)} /><rect x={-6} y={-360} width={12} height={360} fill="#020308" /></g></Layer>
    <Layer d={1}>
      <rect x={-600} y={800} width={W + 1200} height={500} fill="#0a0f19" /><path d="M -600 1100 L 300 940 L 1700 940 L 2500 1100 Z" fill="#202c44" opacity={0.9} />
      {/* bangunan warung */}
      <g transform="translate(560 940)"><g fill="#07090e"><rect x={-420} y={-440} width={840} height={440} /><path d="M -500 -430 L -380 -600 L 380 -600 L 500 -430 Z" /><rect x={-520} y={-440} width={1040} height={16} /></g>
        {Array.from({ length: 22 }, (_, i) => <line key={i} x1={-410 + i * 38} y1={-436} x2={-410 + i * 38} y2={0} stroke="#000" strokeOpacity={0.5} strokeWidth={2} />)}
        <g><rect x={-360} y={-330} width={720} height={230} fill="#1a0f08" /><rect x={-340} y={-312} width={680} height={196} fill="#ffb450" opacity={0.18 * fl} /><rect x={-380} y={-108} width={760} height={26} fill="#0a0604" /><rect x={-370} y={-82} width={740} height={82} fill="#080504" />
          {[-250, -190, -130, 150, 220, 290].map((gx, i) => <g key={i}><rect x={gx - 16} y={-148} width={32} height={40} rx={4} fill="#2a1c10" opacity={0.9} /><rect x={gx - 12} y={-142} width={24} height={30} rx={3} fill="#ffcf80" opacity={0.28 * fl} /></g>)}
          {[-60, 20, 100].map((gx, i) => <ellipse key={i} cx={gx} cy={-112} rx={26} ry={10} fill="#1c120a" />)}</g>
        {/* petromak */}
        <g transform="translate(0 -330)"><line x1={0} y1={-90} x2={0} y2={0} stroke="#050302" strokeWidth={5} /><rect x={-14} y={-4} width={28} height={50} rx={6} fill="#0a0604" /><ellipse cx={0} cy={30} rx={380 * fl} ry={320 * fl} fill="url(#vwarm)" opacity={0.85 * pg} /><ellipse cx={0} cy={26} rx={14} ry={18} fill="#fff4cc" opacity={pg} /></g>
        {/* tungku di kanan */}
        <g transform="translate(300 0)"><rect x={-50} y={-70} width={100} height={70} fill="#050302" /><ellipse cx={0} cy={-76} rx={44} ry={9} fill="#2a1408" />{o.tungku !== false && <ellipse cx={0} cy={-34} rx={30} ry={20} fill="#ff8a30" opacity={0.7 + 0.15 * sn(t * 12)} />}{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={10 * sn(t * 0.9 + i)} cy={-130 - i * 44} rx={20 + i * 8} ry={14 + i * 4} fill="#aab4cc" opacity={0.16 - i * 0.03} />)}</g>
      </g>
      {/* bangku dan meja panjang */}
      <g transform="translate(940 972)"><rect x={-240} y={-86} width={480} height={14} fill="#4a2c16" /><rect x={-240} y={-86} width={480} height={4} fill="#c8905a" opacity={0.55} /><rect x={-220} y={-72} width={12} height={72} fill="#2a190c" /><rect x={208} y={-72} width={12} height={72} fill="#2a190c" /></g>
      <g transform="translate(980 920)"><rect x={-250} y={-92} width={500} height={14} fill="#3a2212" /><rect x={-250} y={-92} width={500} height={4} fill="#d8a066" opacity={0.6} /><rect x={-230} y={-78} width={14} height={80} fill="#22140a" /><rect x={216} y={-78} width={14} height={80} fill="#22140a" />{o.gelas !== false && <g><rect x={-90} y={-132} width={26} height={40} rx={5} fill="#2a1c10" /><rect x={-86} y={-126} width={18} height={26} rx={3} fill="#ffcf80" opacity={0.3 * fl} />{[0, 1].map((i) => <ellipse key={i} cx={-77 + 6 * sn(t + i)} cy={-150 - i * 26} rx={9 - i * 2} ry={13} fill="#c8d0e0" opacity={0.14} />)}</g>}</g>
      <CastLayer cast={o.cast} t={t} p={o._p ?? 0} />
    </Layer>
    <Layer d={1.4}>{Array.from({ length: 8 }, (_, i) => <rect key={i} x={-250 + i * 340} y={1030} width={9} height={120} fill="#010207" />)}</Layer>
    <Kabut t={t} k={kb} y={820} />
    {gelap > 0 && <rect x={-600} y={-300} width={W + 1200} height={H + 600} fill="#000" opacity={gelap} />}
  </g>);
};

// ===== H. Meja warung dekat: gelas, uap, gorengan, tangan, teko =====
export const SetH: React.FC<SP> = ({ t, o }) => {
  const st = o.state ?? 'taruh', fl = 0.92 + 0.08 * sn(t * 9);
  return (<g>
    <rect x={-600} y={-300} width={W + 1200} height={H + 600} fill="#0a0604" />
    <Layer d={0.3}><g>{Array.from({ length: 10 }, (_, i) => <circle key={i} cx={100 + R(i, 1) * 1700} cy={80 + R(i, 2) * 440} r={30 + R(i, 3) * 90} fill="#ffb450" opacity={0.05 + 0.1 * R(i, 4) * fl} />)}<ellipse cx={960} cy={300} rx={700} ry={360} fill="url(#vwarm)" opacity={0.45 * fl} /></g></Layer>
    <Layer d={1}>
      <path d="M -600 660 L 2500 660 L 2500 1300 L -600 1300 Z" fill="#150c06" />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M -600 ${690 + i * 70} Q 960 ${676 + i * 70} 2500 ${700 + i * 70}`} stroke="#050302" strokeWidth={3} fill="none" opacity={0.6} />)}
      <ellipse cx={920} cy={660} rx={420} ry={46} fill="#ffb450" opacity={0.12 * fl} />
      {/* gelas kopi */}
      <g transform="translate(900 664)"><path d="M -78 0 L -64 -250 L 64 -250 L 78 0 Z" fill={st === 'kosong' ? '#3a2a1a' : '#2a1a10'} stroke="#e8c088" strokeWidth={5} opacity={0.97} /><path d="M -60 -230 L -48 -10" stroke="#fff0d0" strokeWidth={6} opacity={0.35} />{st !== 'kosong' && <rect x={-60} y={-226 + (st === 'tuang' ? 200 - 200 * cl(o.isi ?? 0.5) : 0)} width={120} height={st === 'tuang' ? 200 * cl(o.isi ?? 0.5) : 200} fill="#0a0402" />}<path d="M -64 -250 L -62 -236 L 62 -236 L 64 -250" fill="#ffd89a" opacity={0.2} />
        {st !== 'kosong' && [0, 1, 2, 3].map((i) => <path key={i} d={`M ${-24 + i * 16} -262 q ${14 * sn(t * 1.1 + i)} -40 ${-6 * sn(t * 0.9 + i)} -88 q 12 -40 0 -80`} stroke="#d8e0f0" strokeWidth={10} fill="none" opacity={0.22} />)}</g>
      {/* piring gorengan */}
      <g transform="translate(1400 676)"><ellipse cx={0} cy={0} rx={190} ry={36} fill="#0a0603" stroke="#6a4a2a" strokeWidth={3} />{[-80, -10, 60, -40, 30].map((gx, i) => <ellipse key={i} cx={gx} cy={-20 - (i > 2 ? 22 : 0)} rx={52} ry={28} fill="#3a1e0a" />)}<ellipse cx={-20} cy={-44} rx={50} ry={10} fill="#ffb450" opacity={0.16} /></g>
      {/* teko dan aliran kopi */}
      {st === 'tuang' && <g transform="translate(1000 140) rotate(-24)"><path d="M -90 0 L -70 -150 L 80 -150 L 100 0 Q 110 60 20 70 L -60 70 Q -110 50 -90 0 Z" fill="#06090f" stroke="#7a8aa8" strokeWidth={3} opacity={0.95} /><path d="M -90 -10 L -150 -50 L -130 -66 L -80 -30 Z" fill="#06090f" /><path d="M 100 -100 Q 170 -90 160 0 Q 150 60 100 40" fill="none" stroke="#06090f" strokeWidth={14} /></g>}
      {st === 'tuang' && <path d="M 820 220 Q 830 360 880 470 L 905 470 Q 884 360 842 224 Z" fill="#1a0a04" opacity={0.95} />}
      {/* tangan nenek: keriput, bergerak */}
      {st !== 'tuang' && <g transform={`translate(${1100 - 140 * (st === 'taruh' ? sm(cl(o._p ?? 0)) : 0)} ${520 + 16 * sn(t * 0.8)})`}><path d="M 400 80 Q 200 40 120 20 Q 70 8 50 -10 L 28 -44 L 44 -52 L 64 -26 L 60 -70 L 78 -76 L 88 -34 L 96 -80 L 114 -80 L 114 -34 L 130 -70 L 146 -64 L 134 -14 Q 190 -20 260 10 Q 360 30 420 -10 L 440 140 Z" fill="#2a1a16" stroke="#e0c098" strokeWidth={4} opacity={0.95} /><path d="M 120 20 Q 260 20 330 40" stroke="#fff0d0" strokeWidth={4} opacity={0.3} fill="none" /></g>}
    </Layer>
    <Kabut t={t} k={0.15} y={500} />
  </g>);
};

// ===== I. Jalan belakang warung menuju beringin =====
export const SetI: React.FC<SP> = ({ t, o }) => {
  const kb = o.kabut ?? 0.6, dk = o.dekat ?? 0;
  return (<g>
    <SkyN t={t} id="viS" moon={[500, 150]} />
    <Layer d={0.4}><Punggung seed={81} y={600} amp={150} col="#08101e" step={230} /><Kabut t={t} k={kb * 0.6} y={560} /></Layer>
    <Layer d={0.8}>
      <g transform={`translate(1380 940) scale(${1 + dk * 0.4})`} fill="#020308"><path d="M -150 0 Q -120 -240 -90 -420 L 90 -420 Q 120 -240 170 0 Z" />{[[-80, -480, 260, 120], [100, -510, 280, 130], [0, -600, 240, 90], [-230, -420, 150, 80], [260, -430, 160, 80]].map(([cx, cy, rx, ry], i) => <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} />)}{Array.from({ length: 16 }, (_, i) => <path key={i} d={`M ${-300 + i * 40} -420 Q ${-300 + i * 40 + 8 * sn(t * 0.6 + i)} -250 ${-300 + i * 40 + 4 * sn(t * 0.7 + i * 2)} ${-100 - R(i, 5) * 160}`} stroke="#020308" strokeWidth={4 + R(i, 6) * 5} fill="none" />)}</g>
    </Layer>
    <Layer d={1}>
      <rect x={-600} y={880} width={W + 1200} height={400} fill="#05080f" />
      <path d="M -200 1180 Q 500 1000 960 940 Q 1180 910 1380 930 L 1400 960 Q 1160 960 1020 1000 Q 760 1080 640 1180 Z" fill="#26324c" opacity={0.95} />
      <g transform="translate(-40 900)"><g fill="#07090e"><rect x={-60} y={-440} width={300} height={440} /><path d="M -80 -430 L 40 -580 L 260 -430 Z" /></g><g transform="translate(150 -250)"><ellipse cx={0} cy={0} rx={170} ry={200} fill="url(#vwarm)" opacity={0.5} /><rect x={-24} y={-70} width={48} height={90} fill="#ffc660" opacity={0.7} /></g></g>
      {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={300 + R(i, 1) * 1300 + 24 * sn(t * 0.5 + i)} cy={700 + R(i, 2) * 260 + 16 * sn(t * 0.7 + i * 2)} r={2.4} fill="#d8f0a0" opacity={0.3 + 0.5 * Math.abs(sn(t * 1.3 + i * 3))} />)}
      <CastLayer cast={o.cast} t={t} p={o._p ?? 0} />
    </Layer>
    <Kabut t={t} k={kb} y={820} />
  </g>);
};

// ===== J. Tiang lampu di seberang jalan: lelaki tua berbaju putih =====
export const SetJ: React.FC<SP> = ({ t, o }) => {
  const nd = o.dekat ?? 0, kb = o.kabut ?? 0.4, fl = 0.9 + 0.1 * sn(t * 7) * sn(t * 2.2);
  return (<g>
    <SkyN t={t} id="vjS" moon={[300, 150]} />
    <Layer d={0.35}><Punggung seed={91} y={560} amp={170} col="#08101e" step={230} /></Layer>
    <Layer d={0.7}>{[-100, 300, 1500, 1900].map((x, i) => <Panggung key={i} x={x} y={780} s={0.5} col="#04060c" lit={0.0} t={t} seed={i + 7} lbr={290} />)}</Layer>
    <Layer d={1}>
      <rect x={-600} y={820} width={W + 1200} height={500} fill="#0a0f19" /><path d="M -600 1100 L 500 850 L 1500 850 L 2500 1100 Z" fill="#1e2a42" opacity={0.9} />
      <g transform="translate(1120 960)"><polygon points="60,-380 -200,0 320,0" fill="#ffe0a0" opacity={0.16 * fl} style={{ mixBlendMode: 'screen' }} /><ellipse cx={60} cy={-330} rx={300 * fl} ry={240 * fl} fill="url(#vwarm)" opacity={0.85} /><ellipse cx={60} cy={4} rx={260} ry={34} fill="#ffe0a0" opacity={0.22 * fl} /><rect x={-7} y={-380} width={14} height={380} fill="#020308" /><path d="M -7 -380 Q 40 -400 90 -376 L 90 -364 Q 40 -384 -7 -366 Z" fill="#020308" /><ellipse cx={74} cy={-368} rx={22} ry={8} fill="#fff4c8" /></g>
      <CastLayer cast={o.cast} t={t} p={o._p ?? 0} />
    </Layer>
    <Kabut t={t} k={kb} y={820} />
  </g>);
};
