import React from 'react';
import { L, W, SC, R, Motes } from './art';
import * as X from './semua';

// KOMPOSISI ADEGAN SIAP PAKAI: tiap komposisi minimal 4 lapis, 1 benda bintang + 6 pendukung, 1 elemen hidup.
// Pakai di dalam <svg> 1080x1920 (area adegan 0..SC). Opsi umum: t (detik), night, lit.
type P = { t: number; night?: boolean; lit?: boolean };
const ink = (n?: boolean) => (n ? '#05070c' : '#120a06');
const mid = (n?: boolean) => (n ? '#0a1020' : '#241608');
const sky = (n?: boolean) => (n ? ['#0a1228', '#1a2a4a'] : ['#e0903c', '#6a2a10']);
const Langit: React.FC<{ n?: boolean; id: string }> = ({ n, id }) => (<g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky(n)[0]} /><stop offset="1" stopColor={sky(n)[1]} /></linearGradient></defs><rect width={W} height={SC} fill={`url(#${id})`} /></g>);

export const KRumahMalam: React.FC<P & { rumah?: 'joglo' | 'panggung' | 'bambu' | 'limasan' | 'kampung' }> = ({ t, night = true, lit = true, rumah = 'joglo' }) => { const c = ink(night), GY = 1100; return (<g>
  <Langit n={night} id="kc1" />{night && <><X.Bintang t={t} y0={0} y1={700} n={60} /><X.BulanSabit x={820} y={240} /></>}
  <L k="far"><X.Gunung y={GY - 120} col={mid(night)} h={300} seed={4} op={0.9} /><X.Cemara x={140} y={GY - 40} s={0.45} col={mid(night)} /><X.Pinus x={960} y={GY - 40} s={0.4} col={mid(night)} /></L>
  <L k="back"><rect y={GY} width={W} height={SC - GY} fill={c} />
    {rumah === 'joglo' && <X.RumahJogloAsli x={540} y={GY} s={0.95} lit={lit} col={c} />}{rumah === 'panggung' && <X.RumahSunda x={540} y={GY} s={1.05} lit={lit} col={c} />}{rumah === 'bambu' && <X.RumahBaduy x={540} y={GY} s={1.1} lit={lit} col={c} />}{rumah === 'limasan' && <X.RumahLimasan x={540} y={GY} s={1} lit={lit} col={c} />}{rumah === 'kampung' && <X.RumahKampungJawa x={540} y={GY} s={1.1} lit={lit} col={c} />}
    <X.BambuRumpun x={90} y={GY + 20} s={0.7} col={c} t={t} /><X.PohonPisang x={960} y={GY + 20} s={0.8} col={c} t={t} /><X.PagarBambu x={200} y={GY + 30} s={0.8} col={c} n={5} /><X.Sumur x={880} y={GY + 40} s={0.6} col={c} /><X.Gentong x={780} y={GY + 40} s={0.6} col={c} /></L>
  <L k="near"><X.Lentera x={300} y={GY + 100} s={0.7} t={t} col={c} /><X.Ilalang x={0} y={GY + 160} s={1.2} t={t} col={c} w={500} /><X.Ilalang x={600} y={GY + 160} s={1.2} t={t} col={c} w={480} /><X.Kunang t={t} y0={GY - 300} y1={GY + 100} n={14} /><Motes t={t} n={8} y0={300} y1={1000} /></L></g>); };

export const KKamarHoror: React.FC<P> = ({ t, lit = true }) => { const c = '#07080d'; return (<g>
  <rect width={W} height={SC} fill="#0e1018" /><X.DindingPapan h={900} col="#1a1510" /><X.LantaiPerspektif y={900} h={SC - 900} w={W} col="#120d09" garis={12} />
  <L k="back"><X.JendelaKisi x={200} y={720} s={1.2} col={c} cahaya="#223a6a" /><X.LukisanMata x={880} y={600} s={1} t={t} col={c} /><X.Dipan x={640} y={1000} s={1.2} col={c} /><X.Lemari x={90} y={1020} s={1} col={c} /><X.RakToples x={760} y={560} s={0.0} col={c} /></L>
  <L k="back"><X.KursiGoyang x={140} y={1180} s={0.8} t={t} col={c} /><X.Kandil x={470} y={1020} s={1} t={t} col={c} /><X.Cermin x={420} y={800} s={1.1} col={c} retak /><X.LoncengAngin x={520} y={0} t={t} s={1} col={c} /><X.SarangLaba x={0} y={0} /></L>
  <X.CahayaJendela x={130} y={520} w={160} h={560} op={0.12} /><L k="near"><X.AsapTipis x={820} y={1180} t={t} /><X.MataGelap x={110} y={1150} t={t} /><X.Embun n={20} /></L></g>); };

export const KLorongRS: React.FC<P> = ({ t }) => (<g>
  <X.Koridor h={SC} t={t} lampu /><L k="back"><X.RanjangRS x={180} y={1100} s={0.9} col="#04050a" /><X.Infus x={400} y={1110} s={0.8} col="#04050a" /><X.KursiRoda x={860} y={1130} s={0.8} col="#04050a" /><X.PapanTulis x={140} y={700} s={0.0} /></L>
  <L k="near"><X.Percikan t={t} x={540} y={400} n={6} /><X.Embun n={16} /></L></g>);

export const KHalamanKeramat: React.FC<P> = ({ t, night = true }) => { const c = ink(night), GY = 1080; return (<g>
  <Langit n={night} id="kc4" />{night && <X.Bintang t={t} y0={0} y1={600} n={50} />}<X.BulanSabit x={200} y={260} r={80} />
  <L k="far"><X.Siluet y={GY - 40} col={mid(night)} n={22} h={280} /></L>
  <L k="back"><rect y={GY} width={W} height={SC - GY} fill={c} /><X.PohonKeramat x={560} y={GY} s={0.95} col={c} t={t} /><X.Cungkup x={170} y={GY + 20} s={0.9} col={c} /><X.Nisan x={760} y={GY + 20} s={0.8} col={c} /><X.Nisan x={860} y={GY + 30} s={0.7} jenis={1} col={c} /><X.Nisan x={940} y={GY + 20} s={0.8} col={c} /><X.Menhir x={380} y={GY + 20} s={0.8} col={c} /></L>
  <L k="near"><X.Dupa x={420} y={GY + 140} t={t} s={1.2} col={c} /><X.Sesaji x={500} y={GY + 150} s={1.2} col={c} /><X.BungaTujuh x={640} y={GY + 150} s={1} col={c} /><X.RumputTinggi x={0} y={GY + 220} s={1.5} t={t} col={c} w={460} /><X.RumputTinggi x={620} y={GY + 220} s={1.5} t={t} col={c} w={460} /><X.Kunang t={t} y0={GY - 200} y1={GY + 150} n={16} /><X.KabutTebal t={t} y={GY - 60} /></L></g>); };

export const KSawahMalam: React.FC<P> = ({ t, night = true }) => { const c = ink(night); return (<g>
  <Langit n={night} id="kc5" />{night && <X.Bintang t={t} y0={0} y1={600} n={60} />}<X.BulanSabit x={880} y={220} />
  <L k="far"><X.Gunung y={760} col={mid(night)} h={340} seed={7} /></L>
  <L k="back"><X.SawahTeras y={760} n={7} col={night ? '#0e1620' : '#2a1a0c'} /><X.OrangOrangan x={300} y={1060} s={1.2} col={c} t={t} /><X.Saung x={800} y={1020} s={0.9} col={c} /><X.PohonKelapa x={120} y={1000} s={0.9} col={c} t={t} /><X.PohonKelapa x={980} y={1000} s={0.8} col={c} t={t} /><X.Padi x={0} y={1160} s={1.4} col={c} w={500} t={t} /></L>
  <L k="near"><X.Padi x={500} y={1300} s={1.8} col={c} w={600} t={t} /><X.Kunang t={t} y0={900} y1={1300} n={18} /><X.Pelita x={560} y={1060} s={1} t={t} col={c} /></L></g>); };

export const KPasarMalam: React.FC<P> = ({ t }) => { const c = '#0a0806'; return (<g>
  <Langit n id="kc6" /><L k="far"><X.Siluet y={760} col="#0a0e1a" n={20} h={260} /></L>
  <L k="back"><rect y={1000} width={W} height={SC - 1000} fill={c} /><X.Pasar x={540} y={1060} s={1.8} lit col={c} /><X.RumahKolonial x={140} y={1000} s={0.4} col={c} lit /><X.Pasar x={160} y={1180} s={0.9} lit col={c} /></L>
  <L k="back"><X.TendaPasar x={860} y={1130} s={1} lit col={c} /><X.Angkringan x={300} y={1200} s={0.9} col={c} t={t} /><X.LampuJalan x={60} y={1100} s={0.8} t={t} col={c} /></L>
  <L k="near"><X.Lampion x={200} y={0} s={0.8} t={t} /><X.Lampion x={540} y={0} s={0.9} t={t} /><X.Lampion x={880} y={0} s={0.8} t={t} /><X.Percikan t={t} x={520} y={1300} /></L></g>); };

export const KSungaiKabut: React.FC<P> = ({ t }) => (<g>
  <Langit n id="kc7" /><X.BulanSabit x={760} y={260} r={90} />
  <L k="far"><X.Gunung y={800} col="#0a0e1a" h={300} seed={3} /></L>
  <L k="back"><X.Sungai y={900} h={420} t={t} col="#0d1626" /><X.JembatanBatu x={80} y={900} s={1.5} col="#05070c" /><X.Getek x={760} y={1100} s={1.1} col="#05070c" t={t} /></L>
  <L k="near"><X.PohonMati x={120} y={1500} s={0.9} col="#04060a" /><X.Ilalang x={0} y={1500} t={t} s={1.5} col="#04060a" w={500} /><X.Ilalang x={560} y={1500} t={t} s={1.4} col="#04060a" w={520} /><X.KabutTebal t={t} y={880} op={0.35} /></L></g>);

export const KDapurTua: React.FC<P> = ({ t }) => { const c = '#080604'; return (<g>
  <X.DindingBilik h={1000} /><X.LantaiPerspektif y={1000} h={SC - 1000} w={W} col="#1a1008" />
  <L k="back"><X.Pawon x={260} y={1020} s={1.5} t={t} col={c} /><X.Panci x={640} y={760} s={1.2} col={c} /><X.RakToples x={540} y={700} s={0.55} col={c} /><X.Ember x={880} y={1060} s={1} col={c} /><X.Tampah x={820} y={760} s={0.8} col={c} /></L>
  <L k="back"><X.Lesung x={720} y={1120} s={1} col={c} /><X.Bakul x={420} y={1130} s={1} col={c} /><X.Pelita x={600} y={760} s={1.2} t={t} col={c} /></L><L k="near"><X.SarangLaba x={0} y={0} s={2} /><X.MejaLilin x={140} y={1400} s={0} /></L></g>); };

export const KMakamTua: React.FC<P> = ({ t }) => { const c = '#04060a', GY = 1100; return (<g>
  <Langit n id="kc9" /><X.Bintang t={t} y0={0} y1={600} /><X.BulanSabit x={540} y={260} r={90} />
  <L k="far"><X.PohonKeramat x={200} y={GY - 40} s={0.7} col="#0a1020" /></L>
  <L k="back"><rect y={GY} width={W} height={SC - GY} fill={c} />{Array.from({ length: 8 }, (_, i) => <X.Nisan key={i} x={100 + i * 120} y={GY + 30 + (i % 3) * 40} s={0.7 + (i % 3) * 0.1} jenis={i % 2} col={c} />)}<X.Cungkup x={820} y={GY + 20} s={1} col={c} /><X.Gapura x={300} y={GY} s={0.9} col={c} /></L>
  <L k="near"><X.Kelelawar x={200} y={400} t={t} s={1.2} col="#020306" /><X.Kelelawar x={800} y={520} t={t + 1} s={1} col="#020306" /><X.KabutTebal t={t} y={GY - 40} op={0.35} /><X.Embun n={18} /></L></g>); };

export const KRumahTerbengkalai: React.FC<P & { jenis?: 'joglo' | 'kampung' | 'limasan' | 'panggung' | 'bambu' }> = ({ t, jenis = 'joglo' }) => { const c = '#04060a', GY = 1100; return (<g>
  <Langit n id="kc10" /><X.Bintang t={t} y0={0} y1={600} /><X.BulanSabit x={880} y={220} />
  <L k="far"><X.PohonMati x={120} y={GY - 20} s={1} col="#0a1020" /><X.PohonMati x={980} y={GY - 20} s={0.8} col="#0a1020" /></L>
  <L k="back"><rect y={GY} width={W} height={SC - GY} fill={c} />{jenis === 'joglo' && <X.HororJogloTerbengkalai x={540} y={GY} s={0.9} col={c} />}{jenis === 'kampung' && <X.HororKampungSederhana x={540} y={GY} s={1.2} col={c} />}{jenis === 'limasan' && <X.HororLimasanTua x={540} y={GY} s={1} col={c} />}{jenis === 'panggung' && <X.HororPanggungKayu x={540} y={GY} s={1.1} col={c} />}{jenis === 'bambu' && <X.HororBambuTerpencil x={540} y={GY} s={1.2} col={c} />}</L>
  <L k="near"><X.Ilalang x={0} y={GY + 200} t={t} s={1.6} col={c} w={500} /><X.Ilalang x={600} y={GY + 200} t={t} s={1.6} col={c} w={480} /><X.Gagak x={200} y={GY - 600} s={0.9} col={c} /><X.Gagak x={800} y={400} s={0.7} col={c} t={t} terbang /><X.AsapTipis x={540} y={GY} t={t} /><X.MataGelap x={540} y={GY - 100} t={t} /></L></g>); };

export const KOMPOSISI: Record<string, React.FC<any>> = { rumahmalam: KRumahMalam, kamarhoror: KKamarHoror, lorongrs: KLorongRS, halamankeramat: KHalamanKeramat, sawahmalam: KSawahMalam, pasarmalam: KPasarMalam, sungaikabut: KSungaiKabut, dapurtua: KDapurTua, makamtua: KMakamTua, terbengkalai: KRumahTerbengkalai };
