import React from 'react';
import { KDefs, W, H } from './art';
import * as N from './semua';
const ALL: Record<string, any> = { ...N };
export const RUMAH = ['Gubuk','Saung','RumahPanggung','RumahJoglo','RumahJogloAsli','RumahLimasan','RumahKampungJawa','RumahSunda','RumahBaduy','RumahLimasSumsel','RumahRakit','RumahGadang','RumahBolon','RumahBetang','RumahLamin','RumahTambi','RumahBale','RumahMusalaki','RumahHonai','RumahBelanda','RumahKontrakan','RumahSusun','RumahGedongTua','RumahTembok','RumahKolonial','RumahBambu','RumahPohon','RumahSakitTua','Lumbung','Langgar','Pendopo','GubukRoboh'];
export const AsetSheet17: React.FC<{ t?: number; p?: number; bg?: string; sc?: number }> = ({ t = 1, p = 0, bg = '#46567a', sc = 0.3 }) => {
  const items = RUMAH.slice(p * 12, p * 12 + 12);
  return (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><KDefs /><rect width={W} height={H} fill={bg} />
    {items.map((n, i) => { const C = ALL[n]; const cx = 190 + (i % 3) * 350, cy = 400 + Math.floor(i / 3) * 440;
      return <g key={n}><C x={cx} y={cy} s={sc} t={t} lit /><text x={cx - 150} y={cy + 36} fontSize={22} fill="#e8e0c8">{n}</text></g>; })}
  </svg>);
};
