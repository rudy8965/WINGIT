import React from 'react';
import { KDefs, W, H } from './art';
import * as N from './semua';
const ALL: Record<string, any> = { ...N };
export const RUMAH: [string, number][] = [
 ['RumahJoglo',.5],['RumahPanggung',.5],['RumahTembok',.55],['RumahKolonial',.4],['RumahBambu',.7],['Gubuk',.7],
 ['RumahJogloAsli',.4],['RumahLimasan',.45],['RumahKampungJawa',.5],['RumahSunda',.5],['RumahBaduy',.5],['RumahBelanda',.4],
 ['RumahGedongTua',.35],['RumahKontrakan',.5],['RumahPohon',.35],['RumahRakit',.5],['Lumbung',.6],['Langgar',.5],
];
export const AsetSheet18: React.FC<{ t?: number; p?: number; bg?: string }> = ({ t = 1, p = 0, bg = '#46567a' }) => {
  const items = RUMAH.slice(p * 12, p * 12 + 12);
  return (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><KDefs /><rect width={W} height={H} fill={bg} />
    {items.map(([n, sc], i) => { const C = ALL[n]; const cx = 270 + (i % 2) * 540, cy = 280 + Math.floor(i / 2) * 300;
      return <g key={n}><C x={cx} y={cy} s={sc} t={t} lit /><text x={cx - 250} y={cy + 30} fontSize={20} fill="#e0d8c0">{n}</text></g>; })}
  </svg>);
};
