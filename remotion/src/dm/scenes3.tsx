import React from 'react';
import { W, H, R, Motes, Kabut } from './dart';
import { DDesa, DJalan, DKabin } from './scenes';
import { DWarung, DLampu, DPom } from './scenes2';
type Opt = Record<string, any>;
const sn = Math.sin;

// ---------- 7. ponsel: foto papan nama desa, telepon, rekaman ----------
const Foto: React.FC<{ t: number; o: Opt }> = ({ t, o }) => {
  const pr = o.orang ?? 1;
  const row = Array.from({ length: 13 }, (_, i) => ({ x: 40 + i * 30 + (i > 6 ? 40 : 0), s: 0.55 + 0.05 * R(i, 2) }));
  return (<g>
    <rect width={440} height={780} fill="#06091a" /><rect y={430} width={440} height={350} fill="#0a0e18" />
    {[40, 120, 260, 360].map((x, i) => <circle key={i} cx={x} cy={80 + 40 * R(i, 1)} r={1.6} fill="#dde6ff" opacity={0.6} />)}
    <rect y={400} width={440} height={60} fill="#b8c8e8" opacity={0.16} filter="url(#db7)" />
    {/* papan nama desa pada dua tiang */}
    <g><rect x={30} y={420} width={10} height={200} fill="#03050a" /><rect x={400} y={420} width={10} height={200} fill="#03050a" /><rect x={20} y={330} width={400} height={100} fill="#1a120c" /><rect x={26} y={336} width={388} height={88} fill="none" stroke="#6a5a3a" strokeWidth={2} />
      <text x={220} y={394} textAnchor="middle" fontFamily="'Special Elite',serif" fontSize={44} fill="#c8b890" opacity={0.82} letterSpacing={4}>D E S A</text><path d="M 60 410 L 380 410" stroke="#7a6a4a" strokeWidth={3} opacity={0.5} /></g>
    {/* orang berjajar di belakang papan: wajah pucat */}
    <g opacity={pr}>{row.map((p, i) => <g key={i} transform={`translate(${p.x} 600) scale(${p.s})`}><path d="M -14 -150 Q -20 -90 -14 -70 L -12 0 L -2 0 L 0 -62 L 2 0 L 12 0 L 14 -70 Q 20 -90 14 -150 Z" fill="#05060c" /><ellipse cx={0} cy={-168} rx={13} ry={16} fill="#05060c" /><ellipse cx={0} cy={-166} rx={9} ry={12} fill="#cfd2dc" opacity={0.8} /></g>)}</g>
    {/* Jatmiko: pakaian sama, wajah pucat, mata hitam seluruhnya */}
    <g transform="translate(204 610) scale(0.78)" opacity={pr}><path d="M -26 -170 Q -34 -100 -26 -80 L -22 0 L -4 0 L 0 -70 L 4 0 L 22 0 L 26 -80 Q 34 -100 26 -170 Z" fill="#0a0a12" /><path d="M -28 -196 Q 0 -222 28 -196 L 28 -186 L -28 -186 Z" fill="#0a0a12" /><ellipse cx={0} cy={-190} rx={22} ry={28} fill="#d4d8e2" />
      <ellipse cx={-8} cy={-194} rx={6} ry={8} fill="#000" /><ellipse cx={9} cy={-194} rx={6} ry={8} fill="#000" /><path d="M -8 -178 q 8 4 16 0" stroke="#3a3a44" strokeWidth={2} fill="none" /></g>
    {/* perempuan berambut panjang di sebelahnya, tersenyum */}
    <g transform="translate(262 612) scale(0.8)" opacity={pr}><path d="M -26 -170 Q -34 -90 -28 -70 L -30 0 L 30 0 L 28 -70 Q 34 -90 26 -170 Z" fill="#0a0e1a" /><path d="M -30 -200 Q -34 -240 0 -246 Q 34 -240 30 -200 Q 38 -100 22 -60 L 10 -60 Q 12 -130 0 -150 Q -12 -130 -10 -60 L -22 -60 Q -38 -100 -30 -200 Z" fill="#020204" /><ellipse cx={0} cy={-192} rx={20} ry={26} fill="#d4d8e2" /><path d="M -10 -180 Q 0 -168 10 -180" stroke="#0a0a12" strokeWidth={3} fill="none" /><path d="M -9 -182 Q 0 -171 9 -182 L 7 -178 Q 0 -168 -7 -178 Z" fill="#f4f4f8" /></g>
    <rect width={440} height={780} fill="#040610" opacity={0.18} />
  </g>);
};
export const DPonsel: React.FC<{ t: number; o: Opt }> = ({ t, o }) => {
  const m = o.m ?? 'foto', pr = (t * 1.3) % 1, z = o.zoom ?? 0;
  const sx = 960 - 220, sy = 100;
  return (<g>
    <defs><radialGradient id="dpoG" cx="0.5" cy="0.5" r="0.55"><stop offset="0" stopColor="#bcd4ff" stopOpacity="0.5" /><stop offset="1" stopColor="#4a6ab0" stopOpacity="0" /></radialGradient><clipPath id="dpoC"><rect x={sx} y={sy} width={440} height={780} rx={14} /></clipPath></defs>
    <rect width={W} height={H} fill="#030408" />
    <ellipse cx={960} cy={500} rx={760} ry={520} fill="url(#dpoG)" opacity={0.6} />
    {/* tangan Jatmiko memegang ponsel dari bawah */}
    <g fill="#020204" opacity={0.95}><path d="M 700 1080 Q 740 860 840 820 L 860 900 Q 820 960 840 1080 Z" /><path d="M 1220 1080 Q 1180 860 1080 820 L 1060 900 Q 1100 960 1080 1080 Z" /></g>
    <g transform={`translate(${o.gemetar ? 3 * sn(t * 40) : 0} 0)`}>
      <rect x={sx - 22} y={sy - 26} width={484} height={832} rx={52} fill="#020204" /><rect x={sx - 18} y={sy - 22} width={476} height={824} rx={48} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={2} />
      <g clipPath="url(#dpoC)"><rect x={sx} y={sy} width={440} height={780} fill="#06091a" />
        {m === 'foto' && <g transform={`translate(${sx} ${sy}) translate(${-220 * z * 1.6} ${-540 * z * 1.6}) scale(${1 + z * 1.6})`}><Foto t={t} o={o} /></g>}
        {m === 'telp' && <g transform={`translate(${sx} ${sy})`}><rect width={440} height={780} fill="#0b1426" />{[0, 1, 2].map((i) => { const k = (pr + i / 3) % 1; return <circle key={i} cx={220} cy={250} r={70 + k * 150} fill="none" stroke="#9fd0ff" strokeWidth={4} opacity={0.5 * (1 - k)} />; })}<circle cx={220} cy={250} r={76} fill="#26406a" /><text x={220} y={274} textAnchor="middle" fontFamily="'Alegreya',sans-serif" fontSize={70} fill="#c0d4f0">?</text>
          <text x={220} y={450} textAnchor="middle" fontFamily="'Alegreya',sans-serif" fontSize={40} fill="#eaf4ff" fontWeight={600}>Nomor tidak dikenal</text><text x={220} y={496} textAnchor="middle" fontFamily="'Alegreya',sans-serif" fontSize={26} fill="#9bb4d4">panggilan masuk</text>
          <circle cx={110} cy={650} r={52} fill="#c8402e" /><circle cx={330} cy={650} r={52} fill="#38a85a" /><path d="M 306 652 q 14 -26 40 0" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" /></g>}
        {m === 'rekam' && <g transform={`translate(${sx} ${sy})`}><rect width={440} height={780} fill="#04060e" />
          {Array.from({ length: 6 }, (_, i) => <g key={i} transform={`translate(${30 + i * 76} 520)`}><rect x={-30} y={-80} width={60} height={80} fill="#05070c" /><path d="M -40 -80 L 0 -120 L 40 -80 Z" fill="#05070c" /><rect x={-20} y={-60} width={14} height={20} fill="#ffc660" opacity={0.9} /><rect x={6} y={-60} width={14} height={20} fill="#ffc660" opacity={0.8} /></g>)}
          <rect y={520} width={440} height={260} fill="#080c16" /><path d="M 160 780 L 200 520 L 240 520 L 300 780 Z" fill="#101828" />
          {Array.from({ length: 5 }, (_, i) => <g key={i} transform={`translate(${60 + i * 82} 560)`}><ellipse cx={0} cy={-60} rx={10} ry={12} fill="#05070c" /><ellipse cx={0} cy={-58} rx={7} ry={9} fill="#c8ccd6" opacity={0.7} /><rect x={-12} y={-48} width={24} height={50} rx={8} fill="#05070c" /></g>)}
          {/* perempuan mendekat: membesar */}
          <g transform={`translate(220 ${600 + (o.dekat ?? 0.3) * 260}) scale(${0.5 + (o.dekat ?? 0.3) * 2.6})`}><path d="M -26 -170 Q -34 -90 -28 -70 L -30 0 L 30 0 L 28 -70 Q 34 -90 26 -170 Z" fill="#0a0e1a" /><path d="M -30 -200 Q -34 -240 0 -246 Q 34 -240 30 -200 Q 38 -100 22 -60 L 10 -60 Q 12 -130 0 -150 Q -12 -130 -10 -60 L -22 -60 Q -38 -100 -30 -200 Z" fill="#020204" /><ellipse cx={0} cy={-192} rx={20} ry={26} fill="#d4d8e2" opacity={o.wajah ?? 0.4} />{(o.senyum ?? 0) > 0 && <path d={`M -12 -182 Q 0 ${-166 - 6 * o.senyum} 12 -182 L 10 -178 Q 0 ${-160 - 6 * o.senyum} -10 -178 Z`} fill="#f4f4f8" />}</g>
          <circle cx={30} cy={36} r={8} fill="#e02020" opacity={0.6 + 0.4 * Math.abs(sn(t * 3))} /><text x={48} y={44} fontFamily="'Special Elite',monospace" fontSize={22} fill="#fff">REC</text><text x={400} y={44} textAnchor="end" fontFamily="'Special Elite',monospace" fontSize={22} fill="#fff" opacity={0.9}>{'00:02:' + String(Math.floor(30 + (o.dekat ?? 0.3) * 24)).padStart(2, '0')}</text></g>}
        <rect x={sx} y={sy} width={440} height={780} fill="#fff" opacity={m === 'telp' ? 0.02 : 0.015} />
      </g>
      <rect x={sx + 170} y={sy + 8} width={100} height={22} rx={11} fill="#000" />
    </g>
    <Motes t={t} n={6} y0={200} y1={900} />
  </g>);
};

// ---------- 8. kaca belakang truk penuh telapak tangan basah ----------
export const DKaca: React.FC<{ t: number; o: Opt }> = ({ t, o }) => {
  const fl = 0.95 + 0.04 * sn(t * 9), wj = o.wajah ?? 0;
  const palm = (x: number, y: number, s: number, r: number, i: number) => (<g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={0.5}><ellipse cx={0} cy={0} rx={34} ry={42} fill="#cfdcf4" />{[-30, -14, 2, 18, 34].map((fx, j) => <ellipse key={j} cx={fx * 0.9} cy={-54 - (j === 0 || j === 4 ? -10 : 8) - (j === 2 ? 6 : 0)} rx={7} ry={22 - (j === 4 ? 4 : 0)} fill="#cfdcf4" transform={`rotate(${(j - 2) * 8} ${fx * 0.9} -30)`} />)}<path d="M 0 40 q 4 70 0 140" stroke="#cfdcf4" strokeWidth={5} opacity={0.5} fill="none" /></g>);
  return (<g>
    <defs><linearGradient id="dkcS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#03050c" /><stop offset="1" stopColor="#0c1428" /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#dkcS)" />
    <rect y={900} width={W} height={180} fill="#080c16" /><ellipse cx={960} cy={980} rx={900} ry={60} fill="#f0d890" opacity={0.07} />
    {/* bodi belakang kabin truk */}
    <rect x={250} y={80} width={1420} height={880} rx={50} fill="#06080e" /><rect x={250} y={80} width={1420} height={880} rx={50} fill="none" stroke="#fff" strokeOpacity={0.08} strokeWidth={3} />
    <rect x={430} y={190} width={1060} height={460} rx={26} fill="#0a1020" /><rect x={430} y={190} width={1060} height={460} rx={26} fill="#cfdcf4" opacity={0.07} />
    {/* perempuan di dalam, terlihat dari balik kaca */}
    {wj > 0 && <g transform="translate(960 640)" opacity={wj}><path d="M -230 0 Q -230 -250 -110 -290 L 110 -290 Q 230 -250 230 0 Z" fill="#050810" /><path d="M -120 -330 Q -130 -470 0 -480 Q 130 -470 120 -330 Q 150 -120 100 0 L 50 0 Q 60 -200 0 -260 Q -60 -200 -50 0 L -100 0 Q -150 -120 -120 -330 Z" fill="#010103" /><ellipse cx={0} cy={-370} rx={84} ry={104} fill="#d4d8e2" opacity={0.92} />
      <ellipse cx={-30} cy={-388} rx={9} ry={11} fill="#020203" /><ellipse cx={30} cy={-388} rx={9} ry={11} fill="#020203" /><path d="M -46 -330 Q 0 -280 46 -330 L 40 -322 Q 0 -266 -40 -322 Z" fill="#f4f4f8" /><path d="M -46 -330 Q 0 -280 46 -330" stroke="#020203" strokeWidth={5} fill="none" /></g>}
    {/* telapak tangan basah, tetesan air */}
    {[[540, 300, 1.6, -12], [720, 480, 1.4, 14], [900, 260, 1.3, -6], [1180, 400, 1.7, 10], [1380, 300, 1.5, -18], [1300, 560, 1.3, 6], [640, 580, 1.2, -4], [1060, 220, 1.1, 20]].map(([x, y, s, r], i) => palm(x, y, s, r, i))}
    {Array.from({ length: 30 }, (_, i) => <ellipse key={i} cx={440 + R(i, 1) * 1040} cy={200 + R(i, 2) * 440 + ((t * 20 * (0.4 + R(i, 3))) % 80)} rx={3} ry={8} fill="#cfdcf4" opacity={0.3} />)}
    {/* lampu belakang merah, bak kosong */}
    <rect x={290} y={780} width={70} height={90} rx={10} fill="#c81818" opacity={0.85 * fl} /><ellipse cx={325} cy={825} rx={150} ry={110} fill="#c81818" opacity={0.18} /><rect x={1560} y={780} width={70} height={90} rx={10} fill="#c81818" opacity={0.85 * fl} /><ellipse cx={1595} cy={825} rx={150} ry={110} fill="#c81818" opacity={0.18} />
    <Kabut t={t} k={0.4} y={820} /><Motes t={t} n={8} y0={200} y1={900} />
  </g>);
};

export const DSCENES: Record<string, React.FC<{ t: number; o: Opt }>> = { ddesa: DDesa, djalan: DJalan, dkabin: DKabin, dwarung: DWarung, dlampu: DLampu, dpom: DPom, dponsel: DPonsel, dkaca: DKaca };
