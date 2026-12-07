import React from 'react';
import { KDefs, W, H } from './art';
import * as N9 from './aset9';
import * as N10 from './aset10';
import * as N11 from './aset11';
const ALL: Record<string, any> = { ...N10, ...N11, ...N9 };
// [nama, skala, offset y tambahan]
const REG: [string, number, number][] = [
 ['PohonCemara',.45,0],['PohonBeringinMuda',.45,0],['PohonRasamala',.35,0],['PohonDamar',.38,0],['PohonKaret',.35,0],
 ['PohonAren',.45,0],['PohonSagu',.5,0],['PohonBakau',.5,0],['PohonBengkok',.45,0],['PohonBelah',.4,0],
 ['PohonTerbakar',.45,0],['PohonBerlubang',.4,0],['PohonBerwajah',.4,0],['PohonCabang',.45,0],['PohonTunas',.8,0],
 ['BambuMuda',.45,0],['BambuPatah',.5,0],['BambuKuning',.45,0],['RotanMelilit',.5,0],['PalemKipas',.55,0],
 ['PisangHutan',.55,0],['Nipah',.6,0],['Pandan',.7,0],['AlangAlang',1,0],['TalasHutan',1,0],
 ['PakuTiang',.8,0],['AnggrekHutan',1,0],['KantongSemar',1,0],['BungaBangkai',.55,0],['LumutHamparan',1,0],
 ['Semanggi',1.3,0],['Kecubung',1,0],['PutriMalu',1,0],['DaunLebar',.9,0],['AkarTunjang',.7,0],['SulurMenjalar',.6,0],
 ['BatuPipih',.7,0],['MenhirBatu',.5,0],['BatuBertumpuk',.7,0],['LubangTanah',.8,0],['GuaMulut',.4,0],
 ['TebingKecil',.45,0],['GundukanTanah',.8,0],['KuburanTua',1,0],['BatuBerukir',.6,0],['AkarTerangkat',.6,0],
 ['KayuBakar',.8,0],['PapanLapuk',.8,0],['PagarRoboh',.7,0],['GubukRoboh',.6,0],['JeratBinatang',.45,0],
 ['TanggaAkar',.25,0],['JembatanTali',.35,0],['Kentongan',.5,0],['Sesajen',.8,0],['OborTancap',.5,0],
 ['JamurPayung',1,0],['JamurTiram',.9,0],['JamurMerah',1.6,0],['LumutDinding',.6,0],['SarangLebah',.5,0],
 ['SarangBurung',.8,0],['Kepompong',.5,0],['TelurLaba',1,0],
 ['BurungHantuHutan',.7,0],['KelelawarTerbang',.9,60],['KelelawarGantung',.8,0],['UlarMelilit',.7,0],['KatakPohon',1.6,0],
 ['Kunang2',.7,0],['JangkrikRumput',2,0],['LaboLaba',.7,0],['JaringLaba',.5,0],['BurungGagak',1,0],
 ['BurungTerbang',1.4,60],['TikusHutan',1.8,0],['Tawon',3,40],['CacingTanah',1.8,0],['BelalangSembah',1.2,0],
 ['KabutPekat',.35,0],['SinarMiring',.3,0],['BulanTertutup',.7,60],['AwanGelap',.3,40],['HujanTipis',.35,0],
 ['DaunJatuh',.5,0],['UapTanah',.35,0],['KilatJauh',.5,0],['SiluetCakrawala',.3,0],['SumberCahaya',.6,60],
 ['MataDiGelap',1,0],['SosokTinggi',.4,0],['BayanganMerayap',.7,0],['TanganDariTanah',1.2,0],['BonekaJerami',.7,0],
 ['LenteraTergantung',.7,0],['BoneStengkorak',2.2,0],['JejakKakiGaib',.7,0],['LingkaranGaib',1,0],['PintuHutan',.5,0],['SemakDuriHutan',1.2,0],
];
export const ASET_REG = REG;
export const AsetSheet15: React.FC<{ t?: number; p?: number; bg?: string }> = ({ t = 1, p = 0, bg = "#c98a3c" }) => {
  const items = REG.slice(p * 25, p * 25 + 25);
  return (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><KDefs /><rect width={W} height={H} fill={bg} />
    {items.map(([n, sc, dy], i) => { const C = ALL[n]; const cx = 110 + (i % 5) * 215, cy = 310 + Math.floor(i / 5) * 370;
      return <g key={n}><C x={cx} y={cy + dy} s={sc} t={t} lit />
        <text x={cx - 100} y={cy + 40} fontSize={21} fill="#1a0e06">{n}</text></g>; })}
  </svg>);
};
