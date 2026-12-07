import React from 'react';
import { KDefs, W, H } from './art';
import * as A from './aset4';
const B: React.FC<{ id: string; t: number; children: React.ReactNode }> = ({ children }) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><KDefs /><rect width={W} height={H} fill="#c98a3c" />{children}</svg>;
export const AsetSheet5: React.FC<{ t?: number }> = ({ t = 1 }) => (<B id="5" t={t}>
  <A.Sofa x={140} y={260} s={0.4} /><A.TVTua x={340} y={260} s={0.5} menyala /><A.Kulkas x={450} y={260} s={0.5} /><A.RakBuku x={580} y={260} s={0.45} /><A.MejaTulis x={740} y={260} s={0.45} /><A.KursiSekolah x={900} y={260} s={0.5} /><A.PapanTulis x={1000} y={260} s={0.3} />
  <A.RanjangRS x={140} y={560} s={0.4} /><A.Infus x={270} y={560} s={0.6} /><A.Tirai x={330} y={540} s={0.4} t={t} /><A.KipasAngin x={520} y={560} s={0.7} t={t} /><A.Kompor x={640} y={560} s={0.8} t={t} /><A.Panci x={760} y={560} s={0.8} /><A.Ember x={860} y={560} s={0.8} /><A.BakMandi x={980} y={560} s={0.4} />
  <A.Boneka x={80} y={850} s={0.8} /><A.KursiRoda x={230} y={850} s={0.7} /><A.Tongkat x={330} y={850} s={0.8} /><A.PetiMati x={470} y={850} s={0.5} /><A.AltarLilin x={700} y={850} s={0.5} t={t} /><A.Sajadah x={860} y={830} s={0.6} /><A.Rehal x={1010} y={850} s={0.7} />
  <A.Tasbih x={90} y={1000} s={0.8} /><A.WayangKulit x={190} y={1100} s={0.6} /><A.Gamelan x={380} y={1100} s={0.5} /><A.Golok x={500} y={1100} s={0.7} /><A.Cangkul x={580} y={1100} s={0.6} /><A.Karung x={680} y={1100} s={0.7} /><A.Lesung x={800} y={1100} s={0.6} /><A.Tampah x={920} y={1090} s={0.5} /><A.Bakul x={1020} y={1100} s={0.6} />
  <A.Keris x={80} y={1400} s={0.6} /><A.Gong x={220} y={1400} s={0.5} /><A.Topeng x={340} y={1400} s={0.6} /><A.BungaTujuh x={450} y={1400} s={0.8} /><A.Lampion x={560} y={1250} s={0.6} t={t} /><A.KotakSurat x={650} y={1400} s={0.6} /><A.TeleponUmum x={750} y={1400} s={0.5} /><A.Baliho x={900} y={1400} s={0.45} /><A.TongSampah x={1030} y={1400} s={0.7} />
  <A.LampuJalan x={100} y={1750} s={0.55} t={t} /><A.Angkringan x={330} y={1750} s={0.55} t={t} /><A.GerobakBakso x={600} y={1750} s={0.5} t={t} /><A.SumurTimba x={800} y={1750} s={0.5} t={t} /><A.Pancuran x={950} y={1750} s={0.6} t={t} />
</B>);
export const AsetSheet6: React.FC<{ t?: number }> = ({ t = 1 }) => (<B id="6" t={t}>
  <A.Gunung y={240} /><A.SawahTeras y={260} /><A.Sungai y={560} h={140} t={t} /><A.BulanSabit x={900} y={120} /><A.Bintang t={t} y0={0} y1={200} n={40} />
  <A.Ladang x={30} y={900} s={0.7} t={t} /><A.PagarKawat x={400} y={900} s={0.6} /><A.Getek x={800} y={680} s={0.5} t={t} /><A.Jala x={980} y={900} s={0.6} />
  <A.Kerbau x={100} y={1120} s={0.55} /><A.Kambing x={400} y={1120} s={0.8} /><A.Bebek x={540} y={1120} s={0.8} /><A.Ular x={620} y={1120} s={0.6} t={t} /><A.BurungHantu x={960} y={1120} s={0.8} /><A.Anjing x={150} y={1330} s={0.6} t={t} /><A.Katak x={330} y={1330} s={0.8} /><A.Tikus x={420} y={1330} s={0.8} /><A.Jangkrik x={520} y={1330} s={0.8} /><A.Ngengat x={620} y={1290} s={0.8} t={t} /><A.LabaLaba x={720} y={1150} s={0.8} t={t} /><A.Kupu x={820} y={1290} s={0.7} t={t} />
  <A.TanganMenjulur x={100} y={1700} s={0.6} t={t} /><A.MataGelap x={260} y={1600} t={t} /><A.BayanganPanjang x={400} y={1700} s={0.6} /><A.KainGantung x={620} y={1450} s={0.6} t={t} /><A.JejakKaki x={680} y={1700} s={0.5} /><A.BekasCakar x={900} y={1700} s={0.7} /><A.NodaDarah x={1000} y={1650} s={0.6} /><A.AsapTipis x={160} y={1860} t={t} /><A.RambutPanjang x={540} y={1760} s={0.6} t={t} />
</B>);
