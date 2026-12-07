import React from 'react';
import { KDefs, W, H } from './art';
import * as N from './semua';
const ALL: Record<string, any> = { ...N };
export const RUMAH: [string, number][] = [
 ['RumahJoglo',.5],['RumahPanggung',.5],['RumahTembok',.55],['RumahKolonial',.4],['RumahBambu',.7],['Gubuk',.7],
 ['RumahJogloAsli',.4],['RumahLimasan',.45],['RumahKampungJawa',.5],['RumahSunda',.5],['RumahBaduy',.5],['RumahBelanda',.4],
 ['RumahGedongTua',.35],['RumahKontrakan',.5],['RumahPohon',.35],['RumahRakit',.5],['Lumbung',.6],['Langgar',.5],
 ['RumahJogloAsli',.8],['RumahLimasan',.85],['RumahSunda',.8],['RumahBaduy',.9],
];
export const AsetSheet18: React.FC<{ t?: number; p?: number; bg?: string }> = ({ t = 1, p = 0, bg = '#46567a' }) => {
  if (p === 9) { const L2: [string, number][] = [['RumahKampungJawa',.55],['RumahLimasSumsel',.5],['RumahGadang',.45],['RumahBolon',.45],['RumahBetang',.4],['RumahLamin',.45],['RumahTambi',.5],['RumahBale',.5],['RumahMusalaki',.5],['RumahHonai',.55],['RumahBelanda',.5],['TaneyanLanjhang',.4]]; return (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><KDefs /><rect width={W} height={H} fill={bg} />{L2.map(([n, sc], i) => { const C = ALL[n]; const cx = 270 + (i % 2) * 540, cy = 280 + Math.floor(i / 2) * 300; return <g key={n}><C x={cx} y={cy} s={sc} t={t} lit /><text x={cx - 250} y={cy + 30} fontSize={20} fill="#e0d8c0">{n}</text></g>; })}</svg>); }
  const big = p >= 2; const items = big ? RUMAH.slice(18, 22) : RUMAH.slice(p * 12, p * 12 + 12);
  return (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><KDefs /><rect width={W} height={H} fill={bg} />
    {items.map(([n, sc], i) => { const C = ALL[n]; const cx = big ? 270 + (i % 2) * 540 : 270 + (i % 2) * 540, cy = big ? 520 + Math.floor(i / 2) * 700 : 280 + Math.floor(i / 2) * 300;
      return <g key={n}><C x={cx} y={cy} s={sc} t={t} lit /><text x={cx - 250} y={cy + 30} fontSize={20} fill="#e0d8c0">{n}</text></g>; })}
  </svg>);
};
