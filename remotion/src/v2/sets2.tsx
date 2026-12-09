import React from 'react';
import { W, H, R, sn, cl, sm, Layer, Bintang, Bulan, Punggung, Bambu, Awan, Kabut, Api } from './base';
import { mh, Opt } from './sets1';
import { CastLayer } from './cast';
type SP = { t: number; o: Opt };

// pohon besar siluet bertajuk lebat
const PohonB: React.FC<{ x: number; y: number; s?: number; col: string; seed?: number; t?: number }> = ({ x, y, s = 1, col, seed = 1, t = 0 }) => (<g transform={`translate(${x} ${y}) scale(${s})`} fill={col}><path d="M -24 0 Q -16 -200 -12 -420 L 14 -420 Q 20 -200 30 0 Z" />
  {[[-110, -470, 140, 70], [90, -500, 150, 80], [0, -580, 170, 90], [-190, -400, 100, 55], [200, -420, 110, 60], [0, -430, 200, 70]].map(([cx, cy, rx, ry], i) => <ellipse key={i} cx={cx + 3 * sn((t ?? 0) * 0.6 + i)} cy={cy} rx={rx} ry={ry} />)}</g>);

// ===== D. Jalur gunung: tikungan, jembatan batu, pohon besar, pagar bambu =====
export const SetD: React.FC<SP> = ({ t, o }) => {
  const nt = o.night ?? 0.85, kb = o.kabut ?? 0.55, bas = o.basah ?? 0.6, tx = o.trukX ?? -1, lampu = o.lampu ?? 1;
  const rc = mh('#3a3028', '#101a2a', nt), tc = mh('#1a1014', '#03060c', nt);
  return (<g>
    <defs><linearGradient id="vdS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mh('#2e2a5c', '#03050d', nt)} /><stop offset="0.7" stopColor={mh('#d6683a', '#0b1530', nt)} /><stop offset="1" stopColor={mh('#e8a050', '#16243e', nt)} /></linearGradient></defs>
    <Layer d={0.1}><rect x={-600} y={-300} width={W + 1200} height={H + 600} fill="url(#vdS)" /><Bintang t={t} k={nt} n={50} /><Bulan x={400} y={160} r={46} /></Layer>
    <Layer d={0.3}><Punggung seed={51} y={560} amp={200} col={mh('#4a2a3a', '#091226', nt)} step={240} /></Layer>
    <Layer d={0.5}><Punggung seed={53} y={680} amp={150} col={mh('#33202c', '#060d1a', nt)} step={200} /><Kabut t={t} k={kb * 0.8} y={560} /></Layer>
    <Layer d={0.8}>
      {[60, 330, 1480, 1740, 2000].map((x, i) => <PohonB key={i} x={x} y={880} s={0.55 + 0.1 * (i % 3)} col={tc} seed={i} t={t} />)}
      {/* jembatan batu melengkung di kanan */}
      <g transform="translate(1320 850)"><rect x={-260} y={-70} width={520} height={44} fill={mh('#2a2220', '#0a1220', nt)} /><path d="M -260 -26 L 260 -26 L 260 120 L 190 120 Q 0 -80 -190 120 L -260 120 Z" fill={mh('#1e1816', '#070d18', nt)} />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={-250 + i * 58} y={-96} width={36} height={28} fill={mh('#2a2220', '#0a1220', nt)} />)}<path d="M -200 120 Q 0 -50 200 120" fill="none" stroke="#000" strokeOpacity={0.4} strokeWidth={6} /></g>
    </Layer>
    <Layer d={1}>
      <rect x={-600} y={880} width={W + 1200} height={400} fill={mh('#1a1210', '#04080f', nt)} />
      {/* jalan berkelok: tiga potongan perspektif */}
      <path d="M -300 1120 Q 700 1000 900 930 Q 1120 880 1500 880 L 1620 900 Q 1180 930 1060 990 Q 880 1090 760 1200 Z" fill={rc} />
      <path d="M 1380 880 Q 1700 870 2100 920 L 2200 960 Q 1740 930 1480 920 Z" fill={rc} />
      <path d="M -300 1110 Q 700 990 900 924 Q 1120 876 1500 876" stroke={mh('#6a5a48', '#324868', nt)} strokeWidth={4} fill="none" opacity={bas} />
      {bas > 0.2 && <ellipse cx={900} cy={990} rx={240} ry={22} fill={mh('#8a6a48', '#3a5a88', nt)} opacity={0.3 * bas} />}
      {o.desa && <g><ellipse cx={1820} cy={780} rx={220} ry={90} fill="url(#vwarm)" opacity={0.6} />{[0, 1, 2].map((i) => <rect key={i} x={1760 + i * 40} y={760 + 6 * i} width={22} height={18} fill="#ffc660" opacity={0.9} />)}</g>}
      {tx >= 0 && <g transform={`translate(${mixx(tx)} ${mixy(tx)}) scale(${0.5 + (1 - tx) * 0.25})`}><TrukMini lampu={lampu > 0} t={t} nt={nt} /></g>}
    </Layer>
    <Layer d={1.4}>
      {Array.from({ length: 12 }, (_, i) => <g key={i}><rect x={-350 + i * 250} y={900} width={10} height={170} fill="#020308" /><rect x={-350 + i * 250 - 70} y={950} width={150} height={6} fill="#020308" /></g>)}
      <rect x={-600} y={1040} width={W + 1200} height={200} fill="#010206" opacity={0.7} />
    </Layer>
    <Kabut t={t} k={kb} y={800} />
  </g>);
};
const mixx = (u: number) => 200 + u * 1500, mixy = (u: number) => 1010 - 60 * Math.sin(u * Math.PI);
const TrukMini: React.FC<{ lampu: boolean; t: number; nt: number }> = ({ lampu, t, nt }) => (<g>
  <g fill="#03050a"><rect x={-300} y={-200} width={330} height={80} /><rect x={-306} y={-210} width={340} height={12} /><path d="M 40 -120 L 40 -250 Q 60 -290 130 -292 L 205 -292 Q 232 -290 244 -246 L 270 -200 L 290 -190 L 296 -120 Z" /><rect x={-300} y={-130} width={600} height={30} />
    {[-210, 190].map((wx) => <circle key={wx} cx={wx} cy={-56} r={58} />)}</g>
  <path d="M 96 -274 L 196 -274 Q 214 -272 224 -240 L 232 -214 L 96 -214 Z" fill="#14203a" />
  {lampu && <g><rect x={254} y={-168} width={30} height={22} rx={4} fill="#fff4c8" /><polygon points="284,-166 1000,-360 1000,80 284,-146" fill="#ffe9a8" opacity={0.22} style={{ mixBlendMode: 'screen' }} /><ellipse cx={300} cy={-156} rx={120} ry={90} fill="url(#vwarm)" opacity={0.8} /></g>}
</g>);

// ===== K. Mobil bak terbuka dari luar: samping, kaca samping, kaca belakang, ban =====
export const TrukBesar: React.FC<{ t: number; lampu?: boolean; mesin?: boolean; rim?: boolean; basah?: boolean }> = ({ t, lampu = true, mesin = true, rim = true }) => {
  const bob = mesin ? sn(t * 22) * 1.3 : 0, rot = (t * 300) % 360;
  const body = (<g transform={`translate(0 ${bob})`}><g fill="#04060b">
    <rect x={-560} y={-300} width={620} height={150} /><rect x={-566} y={-318} width={632} height={20} />
    {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-552 + i * 38} y={-298} width={5} height={146} fill="#000" opacity={0.55} />)}
    <path d="M 70 -150 L 70 -420 Q 100 -480 220 -484 L 340 -484 Q 390 -480 410 -400 L 470 -330 L 510 -300 Q 530 -230 524 -150 Z" />
    <rect x={-570} y={-168} width={1100} height={52} /><rect x={470} y={-200} width={70} height={60} rx={10} /></g>
    <path d="M 120 -450 L 330 -450 Q 372 -448 392 -392 L 410 -340 L 120 -340 Z" fill="#101c34" /><path d="M 130 -440 L 240 -440 L 190 -346 L 130 -346 Z" fill="#fff" opacity={0.07} />
    <rect x={150} y={-326} width={90} height={9} rx={4} fill="#1a2238" /><circle cx={140} cy={-300} r={7} fill="#1a2238" />
    <rect x={494} y={-250} width={36} height={30} rx={5} fill={lampu ? '#fff4c8' : '#2a2c34'} />
    {lampu && <g><defs><linearGradient id="vtb" x1="0" x2="1"><stop offset="0" stopColor="#ffe9a8" stopOpacity="0.55" /><stop offset="1" stopColor="#ffe9a8" stopOpacity="0" /></linearGradient></defs><polygon points="530,-246 1300,-420 1300,80 530,-214" fill="url(#vtb)" style={{ mixBlendMode: 'screen' }} /><ellipse cx={560} cy={-236} rx={150} ry={110} fill="url(#vwarm)" opacity={0.85} /></g>}
    <rect x={-570} y={-250} width={16} height={34} rx={4} fill={lampu ? '#c81818' : '#2a1010'} />
    {mesin && <g opacity={0.3}>{[0, 1, 2].map((i) => <ellipse key={i} cx={-610 - i * 44 + 8 * sn(t * 3 + i)} cy={-170 - i * 16} rx={26 + i * 10} ry={16 + i * 5} fill="#cfd6e6" />)}</g>}
    {[-380, 330].map((wx) => <g key={wx} transform={`translate(${wx} -78)`}><circle r={84} fill="#020204" /><circle r={52} fill="#14161c" /><g transform={`rotate(${rot})`}>{[0, 60, 120].map((a) => <line key={a} x1={-48} y1={0} x2={48} y2={0} stroke="#4a4e5a" strokeWidth={6} transform={`rotate(${a})`} />)}</g><circle r={13} fill="#6a6e7a" /></g>)}
  </g>);
  return <g>{rim && <g filter="url(#vrim)">{body}</g>}{body}</g>;
};
export const SetK: React.FC<SP> = ({ t, o }) => {
  const nt = o.night ?? 0.92, v = o.view ?? 'samping', kb = o.kabut ?? 0.3, px = o.x ?? 960;
  const bg = (<g><Layer d={0.1}><rect x={-600} y={-300} width={W + 1200} height={H + 600} fill="#03060e" /><Bintang t={t} n={50} /><Bulan x={300} y={150} r={46} /></Layer>
    <Layer d={0.4}><Punggung seed={61} y={620} amp={190} col="#08101e" step={230} /></Layer></g>);
  if (v === 'kaca' || v === 'belakang') {
    // jendela dari luar, dekat: bingkai gelap, kaca dengan butir air; nenek/perempuan di balik kaca via o.wajah
    const bel = v === 'belakang';
    return (<g><rect x={-600} y={-300} width={W + 1200} height={H + 600} fill="#05080f" />
      <g transform="translate(960 520)"><rect x={-640} y={-400} width={1280} height={800} rx={30} fill="#020307" /><rect x={-590} y={-350} width={1180} height={700} rx={16} fill={mh('#0e1830', '#16223c', 0.4)} />
        <linearGradient id="vkg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8aa0d0" stopOpacity="0.18" /><stop offset="0.5" stopColor="#8aa0d0" stopOpacity="0" /><stop offset="1" stopColor="#8aa0d0" stopOpacity="0.1" /></linearGradient><rect x={-590} y={-350} width={1180} height={700} rx={16} fill="url(#vkg)" />
        {o.wajah && <g opacity={cl(o.wajah)}><ellipse cx={0} cy={-60} rx={190} ry={230} fill="#05070c" /><ellipse cx={0} cy={-80} rx={104} ry={134} fill="#c9ccd2" opacity={0.82} /><ellipse cx={-38} cy={-100} rx={14} ry={8} fill="#04050a" /><ellipse cx={38} cy={-100} rx={14} ry={8} fill="#04050a" /><path d="M -56 -30 Q 0 30 56 -30 Q 0 -6 -56 -30 Z" fill="#1a0e10" /></g>}
        {bel && o.tangan && Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${-420 + (i % 5) * 200 + R(i, 1) * 40} ${-230 + Math.floor(i / 5) * 280 + R(i, 2) * 40}) rotate(${-20 + R(i, 3) * 40})`} opacity={cl(o.tangan * 1.2 - i * 0.05)}><path d="M 0 0 Q -34 -10 -36 -60 L -24 -64 L -20 -36 L -14 -70 L -2 -72 L -2 -38 L 6 -72 L 18 -70 L 14 -34 L 24 -58 L 34 -52 Q 30 -10 20 24 Q 8 56 0 70 Q -14 40 0 0 Z" fill="#9db0d4" opacity={0.5} /></g>)}
        {Array.from({ length: 36 }, (_, i) => <g key={i}><ellipse cx={-560 + R(i, 4) * 1120} cy={-330 + R(i, 5) * 660 + ((t * 20 * R(i, 6)) % 40)} rx={4 + R(i, 7) * 5} ry={6 + R(i, 8) * 9} fill="#b8cae8" opacity={0.18 + 0.2 * R(i, 9)} /></g>)}
        {o.tok && <g opacity={cl(1 - ((t * 3) % 1))}><circle cx={0} cy={0} r={cl((t * 3) % 1) * 160} fill="none" stroke="#cfe0ff" strokeWidth={3} /></g>}
      </g><Kabut t={t} k={0.2} y={780} /></g>);
  }
  return (<g>{bg}
    <Layer d={1}><rect x={-600} y={900} width={W + 1200} height={400} fill="#05080f" /><ellipse cx={px - 60} cy={1000} rx={600} ry={34} fill="#6a86b8" opacity={0.18} /><path d="M -600 1010 Q 900 990 2500 1010 L 2500 1100 L -600 1100 Z" fill="#0c1422" />
      <g transform={`translate(${px} 990) scale(0.8)`}><TrukBesar t={t} lampu={o.lampu ?? true} mesin={o.mesin ?? true} /></g>
      {o.tiang && <g transform="translate(1500 980)"><ellipse cx={60} cy={-330} rx={300} ry={240} fill="url(#vwarm)" opacity={0.7} /><rect x={-7} y={-380} width={14} height={380} fill="#020308" /><path d="M -7 -380 Q 40 -400 90 -376 L 90 -364 Q 40 -384 -7 -366 Z" fill="#020308" /><ellipse cx={74} cy={-368} rx={22} ry={8} fill="#fff4c8" /></g>}
    </Layer>
    <Layer d={1}><CastLayer cast={o.cast} t={t} p={o._p ?? 0} /></Layer>
    <Kabut t={t} k={kb} y={820} />
  </g>);
};

// ===== E. Kabin mobil: dashboard, jam digital, setir, wiper, kursi penumpang =====
export const SetE: React.FC<SP> = ({ t, o }) => {
  const v = o.view ?? 'dash', luar = o.luar ?? 'kabut', jam = o.jam ?? '22.30', pen = o.penumpang ?? 'none', gem = o.gemetar ?? 0, menoleh = o.menoleh ?? 0;
  const sh = gem * (3 * sn(t * 41) + 2 * sn(t * 29));
  return (<g transform={`translate(${sh} ${sh * 0.6})`}>
    <defs><linearGradient id="veW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c1424" /><stop offset="0.7" stopColor="#25365a" /><stop offset="1" stopColor="#3a4c74" /></linearGradient><linearGradient id="veD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a0c12" /><stop offset="1" stopColor="#020306" /></linearGradient></defs>
    {/* kaca depan: pemandangan di luar */}
    <g><rect x={-600} y={-300} width={W + 1200} height={H + 600} fill="url(#veW)" />
      <Bintang t={t} n={30} h={300} k={luar === 'kabut' ? 0.4 : 0.8} />
      {luar === 'desa' && <g>{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={640 + i * 130} y={500 + 10 * (i % 2)} width={44} height={36} fill="#ffc660" opacity={0.85} />)}<ellipse cx={940} cy={520} rx={440} ry={90} fill="url(#vwarm)" opacity={0.5} /></g>}
      {luar === 'jalan' && <g><path d="M -200 1000 L 860 520 L 1060 520 L 2120 1000 Z" fill="#161e30" />{Array.from({ length: 7 }, (_, i) => <rect key={i} x={950 + 0} y={540 + i * i * 9} width={10 + i * 4} height={14 + i * 8} fill="#aab6d0" opacity={0.5} />)}</g>}
      {luar === 'jalan' || luar === 'kabut' ? <Kabut t={t} k={0.9} y={430} /> : null}
      {o.hujan !== false && Array.from({ length: 20 }, (_, i) => <ellipse key={i} cx={R(i, 1) * W} cy={R(i, 2) * 560 + ((t * 10 * R(i, 3)) % 30)} rx={3} ry={5} fill="#9db4dc" opacity={0.25} />)}
    </g>
    {/* tiang kaca dan atap */}
    <path d="M -100 -40 L 330 -40 L 40 600 L -100 600 Z" fill="#020306" /><path d="M 2020 -40 L 1590 -40 L 1880 600 L 2020 600 Z" fill="#020306" /><rect x={-100} y={-80} width={2200} height={120} fill="#020306" />
    {/* wiper */}
    <g transform={`rotate(${o.wiper === false ? -40 : -40 + 62 * (0.5 + 0.5 * sn(t * 2.4))} 880 640)`}><rect x={300} y={634} width={580} height={9} fill="#05060a" /></g>
    {/* sopir: kepala dan bahu bayangan di kiri */}
    {(v === 'sopir' || o.sopir) && <g transform={`translate(${o.sx ?? 300} 300) scale(0.9)`}><path d="M -230 700 L -210 120 Q -200 70 -140 60 L 150 60 Q 220 70 240 120 L 260 700 Z" fill="#0b1020" /><g filter="url(#vrim)"><path d="M -200 700 Q -190 230 -90 190 L 90 190 Q 200 230 220 700 Z" fill="#06080e" /><ellipse cx={0} cy={80} rx={96} ry={118} transform={`rotate(${-6 + menoleh * 10})`} fill="#05070c" /></g>
      <path d="M -200 700 Q -190 230 -90 190 L 90 190 Q 200 230 220 700 Z" fill="#06080e" /><ellipse cx={0} cy={80} rx={96} ry={118} fill="#05070c" /><path d={`M 54 60 Q ${96 + 10 * menoleh} 80 76 120 Q 64 140 40 132`} fill="none" stroke="#c9b08a" strokeWidth={4} opacity={0.5} /></g>}
    {/* dashboard */}
    <g><path d="M -100 600 Q 960 520 2020 600 L 2020 1200 L -100 1200 Z" fill="url(#veD)" />
      <path d="M -100 604 Q 960 524 2020 604" stroke="#222a40" strokeWidth={4} fill="none" opacity={0.7} />
      <g transform="translate(520 770)"><rect x={-190} y={-70} width={380} height={140} rx={26} fill="#030408" /><circle cx={-100} cy={0} r={52} fill="#07090f" stroke="#1a2236" strokeWidth={3} /><circle cx={100} cy={0} r={52} fill="#07090f" stroke="#1a2236" strokeWidth={3} />
        <line x1={-100} y1={0} x2={-100 + 40 * Math.cos(-2.2 + 1.2 * sn(t * 0.4))} y2={40 * Math.sin(-2.2 + 1.2 * sn(t * 0.4))} stroke="#ff7a30" strokeWidth={4} /><line x1={100} y1={0} x2={100 + 40 * Math.cos(-2.4)} y2={40 * Math.sin(-2.4)} stroke="#9ae0a0" strokeWidth={4} /></g>
      <g transform="translate(1100 700)"><rect x={-160} y={-48} width={320} height={96} rx={10} fill="#020408" stroke="#1a2236" strokeWidth={4} /><text x={0} y={22} textAnchor="middle" fontFamily="Special Elite" fontSize={74} fill="#8cf0a8" opacity={0.92 + 0.06 * sn(t * 7)}>{jam}</text><ellipse cx={0} cy={0} rx={260} ry={140} fill="#8cf0a8" opacity={0.05} /></g>
    </g>
    {/* setir */}
    <g transform="translate(560 900)"><ellipse cx={0} cy={0} rx={300} ry={250} fill="none" stroke="#030408" strokeWidth={46} /><ellipse cx={0} cy={0} rx={300} ry={250} fill="none" stroke="#1a2236" strokeWidth={4} opacity={0.6} /><rect x={-300} y={-26} width={600} height={52} fill="#030408" /><circle cx={0} cy={0} r={70} fill="#04050a" /><line x1={0} y1={70} x2={0} y2={250} stroke="#030408" strokeWidth={60} /></g>
    {(v === 'sopir' || o.sopir) && <ellipse cx={o.sx ?? 300} cy={470} rx={360} ry={420} fill="#8cf0a8" opacity={0.05} />}
    {/* kursi penumpang di kanan */}
    <g transform="translate(1560 560)"><path d="M -150 500 L -170 90 Q -150 0 -60 -10 L 120 -10 Q 190 0 190 90 L 200 500 Z" fill="#06080e" />{o.kursiRim !== false && <path d="M -170 90 Q -150 0 -60 -10 L 120 -10 Q 190 0 190 90" fill="none" stroke="#9db0d0" strokeWidth={3} opacity={0.35} />}
      {pen !== 'none' && <g opacity={cl(o.pv ?? 1)}>
        <path d="M -90 480 Q -110 220 -70 140 Q 0 100 90 140 Q 140 230 150 480 Z" fill="#0c1524" /><path d="M -70 300 L -90 480 M 90 280 L 130 480" stroke="#1a2a44" strokeWidth={8} opacity={0.6} />
        <path d={`M -80 40 Q -100 140 -90 ${300 + 40 * sn(t * 0.5)} L -30 ${290} L -10 60 Z`} fill="#02030a" /><path d={`M 80 40 Q 110 140 100 ${320 + 30 * sn(t * 0.6)} L 40 300 L 10 60 Z`} fill="#02030a" />
        <ellipse cx={0} cy={30} rx={92} ry={116} fill="#02030a" />
        {pen === 'angkat' && <ellipse cx={0} cy={36} rx={64} ry={88} fill="#c9ccd2" opacity={0.85} />}
        {pen === 'angkat' && <g><ellipse cx={-24} cy={20} rx={10} ry={13} fill="#02030a" /><ellipse cx={26} cy={20} rx={10} ry={13} fill="#02030a" /><path d="M -34 78 Q 0 112 34 78 Q 0 96 -34 78 Z" fill="#0a0508" /></g>}
        {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={-40 + i * 20} cy={380 + ((t * 40 + i * 14) % 100)} rx={3} ry={7} fill="#8aa6d8" opacity={0.35} />)}
      </g>}
    </g>
    <rect width={W} height={H} fill="#000" opacity={0.1} />
  </g>);
};
