import React from 'react';
import { KDefs, W, H } from './art';
import * as A from './aset7';
const B: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><KDefs /><rect width={W} height={H} fill="#c98a3c" />{children}</svg>;
export const AsetSheet11: React.FC<{ t?: number }> = ({ t = 1 }) => (<B>
  <A.Harimau x={200} y={260} s={0.4} t={t} /><A.Kuda x={470} y={260} s={0.4} /><A.Sapi x={730} y={260} s={0.4} /><A.BabiHutan x={960} y={260} s={0.5} />
  <A.Rusa x={120} y={520} s={0.6} /><A.Monyet x={300} y={520} s={0.7} /><A.Elang x={500} y={400} s={0.6} t={t} /><A.Bangau x={680} y={520} s={0.7} /><A.Merpati x={800} y={520} s={0.9} /><A.Cicak x={900} y={500} s={0.8} /><A.Kelabang x={20} y={600} s={0.8} t={t} />
  <A.Kalajengking x={420} y={760} s={0.8} /><A.Siput x={560} y={760} s={0.8} /><A.Ikan x={700} y={720} s={0.7} t={t} /><A.KuraKura x={860} y={760} s={0.7} /><A.Belut x={20} y={760} s={0.5} t={t} /><A.Lalat x={1000} y={700} t={t} /><A.Kawanan x={0} y={650} t={t} />
  <A.DindingBilik y={820} h={200} w={340} /><A.DindingPapan y={820} h={200} w={340} /><A.DindingKapurRetak y={820} h={200} w={340} />
  <A.TanggaKayu x={20} y={1260} s={0.5} /><A.TanggaPutar x={380} y={1260} s={0.5} /><A.JendelaBesar x={560} y={1260} s={0.5} t={t} /><A.PintuGanda x={760} y={1260} s={0.5} /><A.PintuGanda x={940} y={1260} s={0.4} buka={0.6} />
  <A.KursiGoyang x={120} y={1500} s={0.6} t={t} /><A.Piano x={320} y={1500} s={0.5} /><A.Gramofon x={500} y={1500} s={0.7} t={t} /><A.KeretaBayi x={680} y={1500} s={0.7} /><A.KudaMainan x={860} y={1500} s={0.7} t={t} /><A.LoncengAngin x={990} y={1300} t={t} s={0.8} />
  <A.LukisanMata x={110} y={1760} s={0.6} t={t} /><A.PatungRusak x={260} y={1760} s={0.6} /><A.KakiMenggantung x={400} y={1760} s={0.4} t={t} /><A.BayanganJendela x={520} y={1760} s={0.7} t={t} /><A.Kandil x={640} y={1500} s={0.7} t={t} />
  <A.RumahBelanda x={160} y={1900} s={0.3} lit /><A.RumahKontrakan x={470} y={1900} s={0.4} lit /><A.RumahSusun x={700} y={1900} s={0.2} lit /><A.RumahGedongTua x={880} y={1900} s={0.3} lit /><A.WarungKopi x={1030} y={1900} s={0.3} t={t} /><A.TendaPasar x={640} y={1900} s={0.4} lit />
</B>);
export const AsetSheet12: React.FC<{ t?: number }> = ({ t = 1 }) => (<B>
  <rect width={W} height={560} fill="#0c0e18" /><A.Koridor w={540} h={560} t={t} lampu /><g transform="translate(540 0)"><A.RuangKelas w={540} h={560} lit /></g>
  <g transform="translate(0 580)"><A.RuangBawahTanah w={540} h={400} t={t} /></g><g transform="translate(540 580)"><A.Loteng w={540} h={400} /></g>
  <A.Batik x={20} y={1000} w={500} h={200} /><A.Parang x={560} y={1000} w={500} h={200} /><A.Tegel x={20} y={1220} w={500} h={200} /><A.UkirKayu x={600} y={1260} w={400} s={1} /><A.Lumut x={600} y={1360} w={400} /><A.Retakan x={100} y={1440} /><A.Retakan x={260} y={1440} s={0.6} /><A.TambalanAtap x={560} y={1400} s={0.8} />
</B>);
