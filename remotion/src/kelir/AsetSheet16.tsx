import React from 'react';
import { KDefs, W, H } from './art';
import * as N from './aset12';
const ALL: Record<string, any> = { ...N };
const REG: [string, number][] = [
 ['PintuTerbukaGelap',.55],['PintuRetak',.55],['PintuDiganjal',.55],['JendelaRetak',.7],['JendelaTerbukaGelap',.6],
 ['TiraiRobek',.55],['CerminRetak',.6],['FotoTua',1],['KasurLusuh',.6],['LemariTerbuka',.55],
 ['TeleponPutar',1.6],['BayanganDiLantai',.4],['RakitBambu',.6],['KainKafanMelayang',.6],['BolaApi',1],
 ['Jenglot',1.4],['BonekaSantet',1.3],['KepalaTerbang',1.1],['TaliPocong',2],['TapakTanganHitam',.7],
 ['AsapDupa',.6],['PayungHitamMelayang',.9],['BulanPurnama',.8],['BulanDarah',.8],['GerhanaBulan',.8],
 ['BintangBertabur',.18],['BintangJatuh',.8],['PegununganJauh',.18],['Kerumunan',.35],['WargaBawaObor',.7],
 ['WargaMenunjuk',.7],['WargaBerjongkok',1],['WargaLariPanik',.7],['WargaDudukMenangis',1.1],
];
export const AsetSheet16: React.FC<{ t?: number; p?: number; bg?: string }> = ({ t = 1, p = 0, bg = "#c98a3c" }) => {
  const items = REG.slice(p * 20, p * 20 + 20);
  return (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><KDefs /><rect width={W} height={H} fill={bg} />
    {items.map(([n, sc], i) => { const C = ALL[n]; const cx = 110 + (i % 4) * 280, cy = 400 + Math.floor(i / 4) * 360;
      return <g key={n}><C x={cx} y={cy} s={sc} t={t} lit /><text x={cx - 100} y={cy + 40} fontSize={21} fill="#c8c0a8">{n}</text></g>; })}
  </svg>);
};
