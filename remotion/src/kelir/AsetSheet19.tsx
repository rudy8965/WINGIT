import React from 'react';
import { KDefs, W, H } from './art';
import * as N from './semua';
import * as T3 from './tokoh3';
import * as T2 from './tokoh2';
import * as HT from './hantu';
const ALL: Record<string, any> = { ...N, ...T2, ...T3, ...HT };
export const TOKOH: [string, number][] = [
 ['Bapak',.26],['Ibu',.26],['Kakek',.26],['Nenek',.26],['Pemuda',.26],
 ['Remaja',.26],['RemajaPutri',.26],['Anak',.26],['AnakLaki',.26],['AnakPerempuan',.26],
 ['Dukun',.26],['Kyai',.26],['Petani',.26],['Pedagang',.26],['Nelayan',.26],
 ['Polisi',.26],['Tentara',.26],['IbuHamil',.26],['OrangGemuk',.26],['OrangKurusTinggi',.26],
 ['Pocong',.26],['Kuntilanak',.26],['Tuyul',.26],['Genderuwo',.26],['WeweGombel',.26],
 ['Leak',.26],['Pocong2',.26],['Kuntilanak2',.26],['Genderuwo2',.26],['SundelBolong',.26],
 ['Kuyang',.26],['Banaspati',.26],['PoseJongkok',.26],['PoseBerdoa',.26],['PoseTidur',.2],
 ['Mengintip',.26],['Membungkuk',.26],['PoseMerangkak',.26],['Mengendap',.26],['LariPanik',.26],
];
export const AsetSheet19: React.FC<{ t?: number; p?: number; bg?: string; rim?: boolean }> = ({ t = 1, p = 0, bg = '#46567a', rim }) => {
  const items = TOKOH.slice(p * 20, p * 20 + 20);
  return (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><KDefs /><rect width={W} height={H} fill={bg} />
    {items.map(([n, sc], i) => { const C = ALL[n]; const cx = 110 + (i % 5) * 215, cy = 420 + Math.floor(i / 5) * 430;
      return <g key={n}>{C ? <C x={cx} y={cy} s={sc} t={t} lit rim={rim} /> : null}<text x={cx - 90} y={cy + 36} fontSize={20} fill="#e0d8c0">{n}</text></g>; })}
  </svg>);
};
