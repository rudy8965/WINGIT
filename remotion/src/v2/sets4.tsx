import React from 'react';
import { W, H, R, sn, cl, sm, mixc, Layer, Bintang, Bulan, Punggung, Kabut, Api, Panggung, Orang } from './base';
import { mh, Opt } from './sets1';
import { TrukBesar } from './sets2';
import { CastLayer } from './cast';
type SP = { t: number; o: Opt };
const SkyN: React.FC<{ t: number; id: string; moon?: [number, number] }> = ({ t, id, moon = [1560, 150] }) => (<Layer d={0.1}><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#03050d" /><stop offset="0.7" stopColor="#0c1630" /><stop offset="1" stopColor="#1a2a4a" /></linearGradient><rect x={-600} y={-300} width={W + 1200} height={H + 600} fill={`url(#${id})`} /><Bintang t={t} n={60} /><Bulan x={moon[0]} y={moon[1]} r={50} /></Layer>);

// ===== L. Pom bensin: kanopi neon, pompa, kantor kaca, aspal basah =====
export const SetL: React.FC<SP> = ({ t, o }) => {
  const fl = 0.94 + 0.06 * sn(t * 11) * sn(t * 3.7), kb = o.kabut ?? 0.18;
  return (<g>
    <SkyN t={t} id="vlS" moon={[1700, 140]} />
    <Layer d={0.4}><Punggung seed={101} y={600} amp={150} col="#08101e" step={230} /></Layer>
    <Layer d={0.8}>
      {/* kanopi */}
      <g transform="translate(960 300)"><rect x={-900} y={-30} width={1800} height={60} fill="#06090f" /><rect x={-900} y={20} width={1800} height={8} fill="#8ad8e8" opacity={0.85 * fl} /><rect x={-900} y={26} width={1800} height={36} fill="#8ad8e8" opacity={0.1 * fl} />
        {[-700, -240, 240, 700].map((x, i) => <rect key={i} x={x - 14} y={30} width={28} height={640} fill="#07090e" />)}
        <text x={0} y={-60} textAnchor="middle" fontFamily="Special Elite" fontSize={52} letterSpacing={14} fill="#9ae0ee" opacity={0.7 * fl}>P O M   B E N S I N</text></g>
      <rect x={-600} y={900} width={W + 1200} height={400} fill="#0a1019" />
    </Layer>
    <Layer d={1}>
      <path d="M -600 1120 L 200 930 L 1700 930 L 2500 1120 Z" fill="#1e2b42" /><path d="M -300 1080 Q 960 1000 2200 1080 L 2200 1120 L -300 1120 Z" fill="#8ad8e8" opacity={0.06} />
      {/* pompa */}
      {[640, 1180].map((x, i) => <g key={i} transform={`translate(${x} 960)`}><rect x={-44} y={-250} width={88} height={250} rx={8} fill="#080b12" /><rect x={-34} y={-228} width={68} height={52} rx={4} fill="#9ae0ee" opacity={0.5 * fl} /><rect x={-34} y={-160} width={68} height={22} fill="#1a2438" /><path d="M 44 -150 Q 100 -140 90 -60" stroke="#050810" strokeWidth={8} fill="none" /><ellipse cx={0} cy={4} rx={120} ry={16} fill="#8ad8e8" opacity={0.1} /></g>)}
      {/* kantor kaca dengan lampu hangat */}
      <g transform="translate(1560 940)"><rect x={-200} y={-300} width={420} height={300} fill="#070a10" /><rect x={-180} y={-270} width={380} height={170} fill="#ffc870" opacity={0.7 * fl} /><ellipse cx={10} cy={-190} rx={320} ry={200} fill="url(#vwarm)" opacity={0.5} /><rect x={-180} y={-270} width={380} height={170} fill="none" stroke="#06080e" strokeWidth={8} /><line x1={10} y1={-270} x2={10} y2={-100} stroke="#06080e" strokeWidth={6} /><rect x={-220} y={-310} width={460} height={20} fill="#050810" /></g>
      {o.truk !== false && <g transform="translate(330 1000) scale(0.52)"><TrukBesar t={t} lampu={false} mesin={false} /></g>}
      <CastLayer cast={o.cast} t={t} p={o._p ?? 0} />
    </Layer>
    <Kabut t={t} k={kb} y={850} />
  </g>);
};

// ===== M. Layar ponsel: foto papan, foto diperbesar, panggilan masuk =====
const FotoIsi: React.FC<{ t: number; wajah?: number }> = ({ t }) => (<g>
  <rect x={-400} y={-400} width={800} height={800} fill="#070b16" /><rect x={-400} y={-400} width={800} height={420} fill="#0c1630" /><Bintang t={t} n={30} h={380} /><Bulan x={250} y={-300} r={30} />
  <rect x={-400} y={40} width={800} height={360} fill="#0a0f19" /><path d="M -400 400 L -90 40 L 90 40 L 400 400 Z" fill="#26324c" />
  {/* orang berjajar di belakang papan */}
  <g>{[-340, -270, -200, -130, 130, 200, 270, 340].map((x, i) => <Orang key={i} x={x} y={36} s={0.7} pucat dir={i % 2 ? 1 : -1} t={t} i={i} />)}
    {/* Jatmiko: kemeja gelap, wajah pucat, mata hitam */}
    <g transform="translate(-40 36) scale(0.7)"><path d="M -24 -146 Q -30 -90 -22 -66 L -20 0 L -4 0 L 0 -60 L 4 0 L 20 0 L 22 -66 Q 28 -90 22 -146 Z" fill="#1a1c26" /><ellipse cx={0} cy={-166} rx={15} ry={18} fill="#cfd3dc" /><ellipse cx={-6} cy={-170} rx={4.4} ry={6} fill="#000" /><ellipse cx={7} cy={-170} rx={4.4} ry={6} fill="#000" /></g>
    {/* perempuan rambut panjang tersenyum */}
    <g transform="translate(40 36) scale(0.7)"><path d="M -22 -146 Q -30 -90 -26 -50 L -30 0 L 30 0 L 26 -50 Q 30 -90 22 -146 Z" fill="#2a3a52" /><path d="M -22 -176 Q -34 -120 -30 -40 L 30 -40 Q 34 -120 22 -176 Q 0 -196 -22 -176 Z" fill="#02030a" /><ellipse cx={0} cy={-162} rx={13} ry={17} fill="#cfd3dc" /><path d="M -8 -154 Q 0 -146 8 -154" stroke="#02030a" strokeWidth={2} fill="none" /></g></g>
  <g transform="translate(0 40)"><rect x={-300} y={-250} width={600} height={140} rx={6} fill="#2a1a10" /><rect x={-300} y={-250} width={600} height={140} fill="none" stroke="#0a0604" strokeWidth={7} /><text x={0} y={-176} textAnchor="middle" fontFamily="Special Elite" fontSize={52} letterSpacing={5} fill="#c9a070" opacity={0.85}>SELAMAT DATANG</text><rect x={-310} y={-250} width={14} height={260} fill="#0a0604" /><rect x={296} y={-250} width={14} height={260} fill="#0a0604" /></g>
</g>);
export const SetM: React.FC<SP> = ({ t, o }) => {
  const m = o.layar ?? 'foto', zm = o.zm ?? 1, zx = o.zx ?? 0, zy = o.zy ?? 0, ring = 0.5 + 0.5 * sn(t * 7);
  return (<g>
    <rect x={-600} y={-300} width={W + 1200} height={H + 600} fill="#04060a" /><ellipse cx={960} cy={540} rx={900} ry={520} fill="#9ab4e8" opacity={0.06} />
    <g transform={`translate(960 540) rotate(${o.rot ?? 0})`}>
      <rect x={-330} y={-520} width={660} height={1040} rx={64} fill="#020308" /><rect x={-318} y={-508} width={636} height={1016} rx={54} fill="#0a0e18" />
      <defs><clipPath id="vmc"><rect x={-300} y={-480} width={600} height={960} rx={36} /></clipPath></defs>
      <g clipPath="url(#vmc)">
        {(m === 'foto' || m === 'zoom') && <g transform={`translate(0 -40) scale(${0.75 * zm}) translate(${-zx} ${-zy})`}><FotoIsi t={t} /></g>}
        {m === 'telepon' && <g><rect x={-300} y={-480} width={600} height={960} fill="#0a1220" /><text x={0} y={-220} textAnchor="middle" fontFamily="Alegreya" fontSize={34} fill="#9ab4e8" opacity={0.8}>Panggilan masuk</text><text x={0} y={-150} textAnchor="middle" fontFamily="Alegreya" fontSize={52} fill="#e8f0ff">Nomor tidak dikenal</text><circle cx={0} cy={-20} r={70 + 8 * ring} fill="#9ab4e8" opacity={0.08 + 0.1 * ring} /><circle cx={0} cy={-20} r={60} fill="#1a2438" /><circle cx={-110} cy={300} r={62 + 4 * ring} fill="#3aa860" /><circle cx={110} cy={300} r={58} fill="#c03a3a" /></g>}
        {m === 'rekam' && <g><rect x={-300} y={-480} width={600} height={960} fill="#05080f" /></g>}
        <rect x={-300} y={-480} width={600} height={960} fill="#9ab4e8" opacity={0.05} />
      </g>
      <rect x={-60} y={-500} width={120} height={20} rx={10} fill="#020308" />
    </g>
    <Kabut t={t} k={0.1} y={800} />
  </g>);
};

// ===== N. Jalan gunung pagi: mobil ditemukan, embun, tebing =====
export const SetN: React.FC<SP> = ({ t, o }) => {
  const kb = o.kabut ?? 0.6;
  return (<g>
    <defs><linearGradient id="vnS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6a7a9c" /><stop offset="0.6" stopColor="#b8b4b4" /><stop offset="1" stopColor="#e8d0b0" /></linearGradient></defs>
    <Layer d={0.1}><rect x={-600} y={-300} width={W + 1200} height={H + 600} fill="url(#vnS)" /><circle cx={300} cy={560} r={300} fill="url(#vwarm)" opacity={0.5} /><circle cx={300} cy={560} r={52} fill="#fff4d0" opacity={0.85} /></Layer>
    <Layer d={0.3}><Punggung seed={111} y={620} amp={210} col="#6a6c84" step={240} /></Layer>
    <Layer d={0.5}><Punggung seed={113} y={700} amp={150} col="#4c4e66" step={220} /><Kabut t={t} k={kb} y={560} /></Layer>
    <Layer d={0.85}><Punggung seed={117} y={800} amp={90} col="#2e3044" step={200} />{[1500, 1760, 2000].map((x, i) => <g key={i} transform={`translate(${x} 830) scale(${0.7 + 0.1 * i})`} fill="#1c1e2c"><path d="M -16 0 L -10 -300 L 12 -300 L 18 0 Z" />{[[-90, -330, 110, 60], [80, -350, 120, 70], [0, -420, 130, 70]].map(([cx, cy, rx, ry], j) => <ellipse key={j} cx={cx} cy={cy} rx={rx} ry={ry} />)}</g>)}</Layer>
    <Layer d={1}>
      <rect x={-600} y={850} width={W + 1200} height={500} fill="#2a2c3a" /><path d="M -600 1100 L 400 900 L 1600 900 L 2500 1100 Z" fill="#4a4c5e" />
      <path d="M -300 1110 Q 700 960 1500 940" stroke="#7a7c90" strokeWidth={4} fill="none" opacity={0.5} />
      {o.palang && <g transform="translate(1100 930)"><rect x={-18} y={-150} width={20} height={170} fill="#2a1c14" /><rect x={-420} y={-120} width={640} height={22} fill="#3a2418" /><rect x={-420} y={-70} width={640} height={22} fill="#3a2418" /></g>}
      {o.truk !== false && <g transform={`translate(${o.x ?? 960} 1010) scale(0.8)`}><TrukBesar t={t} lampu={false} mesin={o.mesin ?? true} rim={false} /></g>}
      {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={200 + R(i, 1) * 1500} cy={930 + R(i, 2) * 120} r={2 + R(i, 3) * 2} fill="#e8f0ff" opacity={0.3 + 0.4 * R(i, 4)} />)}
      <CastLayer cast={o.cast} t={t} p={o._p ?? 0} />
    </Layer>
    <Layer d={1.4}>{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${-200 + i * 380} 1120 q 10 -80 -20 -160 q 40 50 40 160 Z`} fill="#14151e" />)}</Layer>
    <Kabut t={t} k={kb * 0.7} y={880} />
  </g>);
};

// ===== O. Rekaman video: bingkai ponsel, butiran, REC, jam, desa dari tengah jalan =====
export const SetO: React.FC<SP> = ({ t, o }) => {
  const dk = o.dekat ?? 0, fl = 0.92 + 0.08 * sn(t * 9), sec = Math.floor((o.waktu ?? 0) + t * 0) , ph = o.pucat !== false;
  const tc = `00:${String(Math.floor(((o._p ?? 0) * 40 + (o.t0 ?? 0)) % 60)).padStart(2, '0')}`;
  return (<g>
    <SkyN t={t} id="voS" moon={[1500, 150]} />
    <Layer d={0.4}><Punggung seed={121} y={580} amp={160} col="#08101e" step={230} /></Layer>
    <Layer d={0.7}>{[-200, 260, 720, 1180, 1640, 2100].map((x, i) => <Panggung key={i} x={x} y={800} s={0.62} col="#04060c" lit={1} t={t} seed={i + 4} lbr={290} />)}</Layer>
    <Layer d={1}>
      <rect x={-600} y={800} width={W + 1200} height={500} fill="#0a0f19" /><path d="M -600 1100 L 700 850 L 1220 850 L 2520 1100 Z" fill="#26324c" />
      {[200, 460, 1480, 1740].map((x, i) => <Orang key={i} x={x} y={920 + 10 * (i % 2)} s={0.8} duduk={i % 2 === 0} pucat={ph} kopiah={i % 2 === 1} t={t} i={i} rim />)}
      {[260, 1620].map((x, i) => <g key={i} transform={`translate(${x} 960)`}><ellipse cx={60} cy={-340} rx={260} ry={210} fill="url(#vwarm)" opacity={0.7 * fl} /><rect x={-7} y={-380} width={14} height={380} fill="#020308" /><path d="M -7 -380 Q 40 -400 90 -376 L 90 -364 Q 40 -384 -7 -366 Z" fill="#020308" /><ellipse cx={74} cy={-368} rx={22} ry={8} fill="#fff4c8" /></g>)}
      <CastLayer cast={o.cast} t={t} p={o._p ?? 0} />
    </Layer>
    <Kabut t={t} k={0.25} y={840} />
    {/* tampilan kamera ponsel */}
    <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#6aa0ff" opacity={0.05} />
    {Array.from({ length: 54 }, (_, i) => <rect key={i} x={0} y={i * 20 + ((t * 40) % 20)} width={W} height={2} fill="#000" opacity={0.1} />)}
    <g transform="translate(90 84)"><circle cx={0} cy={0} r={14} fill="#e83030" opacity={0.6 + 0.4 * Math.abs(sn(t * 3))} /><text x={30} y={10} fontFamily="Special Elite" fontSize={34} fill="#f0e8e0" opacity={0.9}>REC  {tc}</text></g>
    <g fill="none" stroke="#f0e8e0" strokeWidth={3} opacity={0.5}><path d="M 70 130 V 70 H 130" /><path d="M 1790 70 H 1850 V 130" /><path d="M 70 950 V 1010 H 130" /><path d="M 1790 1010 H 1850 V 950" /></g>
  </g>);
};

// ===== P. Warung tua malam Jumat: mobil tanpa pengemudi, lampu padam-hidup =====
export const SetP: React.FC<SP> = ({ t, o }) => {
  const nyala = o.nyala ?? 1, tf = nyala * (Math.sin(t * 17) * Math.sin(t * 5.3) > -0.55 ? 1 : 0.15), mx = o.mobilX ?? mixc(-900, 1020, 1), kb = o.kabut ?? 0.5;
  return (<g>
    <SkyN t={t} id="vpS" moon={[300, 150]} />
    <Layer d={0.4}><Punggung seed={131} y={600} amp={150} col="#08101e" step={230} /><Kabut t={t} k={kb * 0.6} y={560} /></Layer>
    <Layer d={1}>
      <rect x={-600} y={850} width={W + 1200} height={500} fill="#0a0f19" /><path d="M -600 1100 L 300 920 L 1700 920 L 2500 1100 Z" fill="#202c44" opacity={0.9} />
      {/* warung tua: atap bolong, dinding miring */}
      <g transform="translate(1380 940) rotate(-1.4)"><g fill="#06080d"><rect x={-330} y={-400} width={660} height={400} /><path d="M -400 -390 L -300 -540 L -60 -520 L -20 -470 L 40 -540 L 300 -540 L 400 -390 Z" /></g>{Array.from({ length: 16 }, (_, i) => <line key={i} x1={-320 + i * 41} y1={-396} x2={-320 + i * 41 + (i % 3) * 3} y2={0} stroke="#000" strokeOpacity={0.55} strokeWidth={2} />)}
        <rect x={-290} y={-300} width={580} height={190} fill="#120a05" /><rect x={-290} y={-108} width={580} height={22} fill="#0a0604" />
        <g transform="translate(-110 -330)"><line x1={0} y1={-70} x2={0} y2={0} stroke="#050302" strokeWidth={5} /><rect x={-13} y={-4} width={26} height={44} rx={6} fill="#0a0604" /><ellipse cx={0} cy={26} rx={300 * tf} ry={260 * tf} fill="url(#vwarm)" opacity={0.85 * tf} /><ellipse cx={0} cy={22} rx={12} ry={16} fill="#fff4cc" opacity={tf} /></g>
        <g transform="translate(150 20)"><rect x={-130} y={-72} width={260} height={14} fill="#05070c" /><rect x={-110} y={-58} width={12} height={58} fill="#05070c" /><rect x={98} y={-58} width={12} height={58} fill="#05070c" /></g></g>
      <g transform="translate(300 900)"><ellipse cx={60} cy={-330} rx={280} ry={220} fill="url(#vwarm)" opacity={0.7 * tf} /><rect x={-7} y={-380} width={14} height={380} fill="#020308" /><path d="M -7 -380 Q 40 -400 90 -376 L 90 -364 Q 40 -384 -7 -366 Z" fill="#020308" /><ellipse cx={74} cy={-368} rx={22} ry={8} fill="#fff4c8" opacity={tf} /></g>
      <g transform={`translate(${mx} 1030) scale(0.78)`}><TrukBesar t={t} lampu mesin /></g>
      <CastLayer cast={o.cast} t={t} p={o._p ?? 0} />
    </Layer>
    <Layer d={1.4}>{Array.from({ length: 8 }, (_, i) => <rect key={i} x={-250 + i * 340} y={1040} width={9} height={110} fill="#010207" />)}</Layer>
    <Kabut t={t} k={kb} y={840} />
  </g>);
};
