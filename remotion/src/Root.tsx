import React from 'react';
import { TokohSheet, KomposisiSheet, EfekSheet, SatuKomp, ManusiaSheet, GerakUji, HantuSheet, TidurSheet } from './kelir/Sheets13';
import { AsetSheet11, AsetSheet12 } from './kelir/AsetSheet11';
import { AsetSheet13, AsetSheet14 } from './kelir/AsetSheet13';
import { AsetSheet19 } from './kelir/AsetSheet19';
import { AsetSheet18 } from './kelir/AsetSheet18';
import { AsetSheet17 } from './kelir/AsetSheet17';
import { AsetSheet16 } from './kelir/AsetSheet16';
import { AsetSheet15 } from './kelir/AsetSheet15';
import { AsetSheet9, AsetSheet10 } from './kelir/AsetSheet9';
import { AsetSheet7, AsetSheet8 } from './kelir/AsetSheet7';
import { AsetSheet5, AsetSheet6 } from './kelir/AsetSheet5';
import { AsetSheet3, AsetSheet4 } from './kelir/AsetSheet3';
import { AsetSheet2 } from './kelir/AsetSheet2';
import { AsetSheet } from './kelir/AsetSheet';
import { TaliRefEp } from './taliref/Ep';
import { ThumbSari } from './sari/Thumb';
import { LifeDemo } from './life/Demo';
import { LifeCast } from './life/Cast';
import { SariEp, SariEpWide, SARI_DUR } from './sari/Ep';
import { KelirPilot } from './kelir/Pilot';
import { KelirEp, KEL_DUR } from './kelir/Ep';
import { JanganEp, JNG_DUR } from './js/Ep';
import { ThumbPAK } from './kelir/ThumbPAK';
import { ThumbJNG } from './kelir/ThumbJNG';
import { PanggilEp, JNG_DUR as PAK_DUR } from './pa/Ep';
import { KamarEp, KK_DUR } from './km/Ep';
import { ThumbKK } from './km/ThumbKK';
import { DesaEp, DM_DUR } from './dm/Ep';
import { ThumbDM } from './dm/ThumbDM';
import { DesaV2, V2_DUR } from './v2/Ep';
import { ThumbDM2 } from './v2/ThumbDM2';
import { RefNenek } from './v2/RefNenek';
import { CharSheet } from './v3/CharSheet';
import { KepalaSheet } from './v3/Kepala';
import { DesaV3, V3_DUR } from './v3/Ep';
import { Room3D } from './kelir/Room3D';
import { OrangTest } from './kelir/OrangTest';
import { BubrahEp, BubrahEpWide, BUB_DUR } from './bubrah/Ep';
import { SisirEp, SISIR_DUR } from './sisir/Ep';
import { CeritaVideo, durasiCerita } from './studio/Cerita';
import { KENDI } from './studio/kendi/Ep';
import { SampulKendi } from './studio/kendi/Sampul';
import { SAREUPNA } from './studio/sareupna/Ep';
import { SampulSareupna } from './studio/sareupna/Sampul';
import { LAMPOR } from './studio/lampor/Ep';
import { SampulLampor } from './studio/lampor/Sampul';
import { SASTRO } from './studio/sastro/Ep';
import { CONTOH_VISUAL } from './studio/visual/contoh/Ep';
import { CeritaIramaVideo, durasiIrama } from './studio/irama/CeritaIrama';
import { CONTOH_IRAMA } from './studio/irama/contoh/Ep';
import { KEDUNG } from './studio/kedung/Ep';
import { SampulKedung } from './studio/kedung/Sampul';
import { SATE_GAGAK } from './studio/sategagak/Ep';
import { SampulSateGagak } from './studio/sategagak/Sampul';
import { SampulSastro } from './studio/sastro/Sampul';
import { LembarAset } from './studio/LembarAset';
import { LembarAset2 } from './studio/LembarAset2';
const KendiEp: React.FC = () => <CeritaVideo c={KENDI} />;
const SareupnaEp: React.FC = () => <CeritaVideo c={SAREUPNA} />;
const LamporEp: React.FC = () => <CeritaVideo c={LAMPOR} />;
const SastroEp: React.FC = () => <CeritaVideo c={SASTRO} />;
const ContohVisualEp: React.FC = () => <CeritaVideo c={CONTOH_VISUAL} />;
const ContohIramaEp: React.FC = () => <CeritaIramaVideo c={CONTOH_IRAMA} />;
const KedungEp: React.FC = () => <CeritaIramaVideo c={KEDUNG} />;
const SateGagakEp: React.FC = () => <CeritaIramaVideo c={SATE_GAGAK} />;
import { SiulEp, SIUL_DUR } from './siul/Ep';
import { Composition, staticFile } from 'remotion';
import { TokohTest } from './kelir/TokohTest';
import { Hello } from './Hello';
import { Episode, EpisodeData } from './Episode';
import { SceneTally } from './SceneTally';
import { Wave1 } from './scenes/Wave1';
import { BusEpisode } from './bus/BusEpisode';
import { Pintu } from './pintu/Pintu';
import { ThreeTest } from './ThreeTest';
import { JonoWave1 } from './jono/Wave1';
import { LaranganWave1 } from './larangan/Wave1';
import { LaranganEp } from './larangan/Ep';
import { TaliEp } from './tali/Ep';

const empty: EpisodeData = { fps: 30, width: 1080, height: 1920, duration: 1, audio: null, series: null, handle: null, endCard: null, scenes: [], cues: [] };

export const Root: React.FC = () => (
  <>
    <Composition id="TokohTest" component={TokohTest} durationInFrames={120} fps={60} width={1080} height={1920} />
    <Composition id="Hello" component={Hello} durationInFrames={90} fps={30} width={1080} height={1920} />
    <Composition id="SceneTally" component={SceneTally} durationInFrames={120} fps={30} width={1080} height={1920} />
    <Composition id="Wave1" component={Wave1} durationInFrames={Math.round(64.4 * 30)} fps={30} width={1080} height={1920} />
    <Composition id="PakJono" component={BusEpisode} durationInFrames={Math.round(117.49 * 30)} fps={30} width={1080} height={1920} />
    <Composition id="Pintu" component={Pintu} durationInFrames={150} fps={30} width={1080} height={1920} />
    <Composition id="ThreeTest" component={ThreeTest} durationInFrames={90} fps={30} width={1080} height={1920} />
    <Composition id="JonoWave1" component={JonoWave1} durationInFrames={Math.round(46.48 * 60)} fps={60} width={1080} height={1920} />
    <Composition id="LaranganWave1" component={LaranganWave1} durationInFrames={Math.round(40.85 * 60)} fps={60} width={1080} height={1920} />
    <Composition id="LaranganWave2" component={LaranganEp} defaultProps={{ from: 9, to: 32 }} durationInFrames={Math.round((117.74 - 40.85) * 60)} fps={60} width={1080} height={1920} />
    <Composition id="LaranganFull" component={LaranganEp} defaultProps={{ from: 0, to: 32 }} durationInFrames={Math.round(117.74 * 60)} fps={60} width={1080} height={1920} />
    <Composition id="TaliPocong" component={TaliEp} durationInFrames={Math.round(88.25 * 60)} fps={60} width={1080} height={1920} />
    <Composition id="TaliRef" component={TaliRefEp} durationInFrames={Math.round(89.25 * 60)} fps={60} width={1080} height={1920} />
    {(["sawah", "hutan", "makam"] as const).map((th) => <Composition key={th} id={`Life-${th}`} component={LifeDemo} defaultProps={{ theme: th }} durationInFrames={720} fps={60} width={1280} height={720} />)}
    <Composition id="LifeMen" component={LifeCast} defaultProps={{ men: true }} durationInFrames={300} fps={60} width={1920} height={720} />
    <Composition id="LifeCast" component={LifeCast} durationInFrames={300} fps={60} width={1920} height={720} />
    <Composition id="LifeDemo" component={LifeDemo} durationInFrames={720} fps={60} width={1280} height={720} />
    <Composition id="ThumbSari" component={ThumbSari} durationInFrames={1} fps={60} width={1280} height={720} />
    <Composition id="RumahSari169" component={SariEpWide} durationInFrames={Math.round(SARI_DUR * 60)} fps={60} width={1920} height={1080} />
    <Composition id="KelirPilot1" component={KelirPilot} defaultProps={{ scene: 1 }} durationInFrames={180} fps={60} width={1080} height={1920} />
    <Composition id="KelirPilot2" component={KelirPilot} defaultProps={{ scene: 2 }} durationInFrames={180} fps={60} width={1080} height={1920} />
    <Composition id="KelirPilot3" component={KelirPilot} defaultProps={{ scene: 3 }} durationInFrames={180} fps={60} width={1080} height={1920} />
    <Composition id="OrangTest" component={OrangTest} durationInFrames={60} fps={60} width={1080} height={1920} />
    <Composition id="Kelir3DTest" component={Room3D} durationInFrames={360} fps={60} width={1080} height={1920} />
    <Composition id="ThumbJNG" component={ThumbJNG} durationInFrames={1} fps={60} width={1080} height={1920} />
    <Composition id="ThumbPAK" component={ThumbPAK} durationInFrames={1} fps={60} width={1080} height={1920} />
    <Composition id="ThumbKK" component={ThumbKK} durationInFrames={1} fps={60} width={1080} height={1920} />
    <Composition id="ThumbDM" component={ThumbDM} durationInFrames={1} fps={60} width={1920} height={1080} />
    <Composition id="DesaV3" component={DesaV3} durationInFrames={Math.round(V3_DUR * 60)} fps={60} width={1080} height={1920} />
    <Composition id="KepalaSheet" component={KepalaSheet} durationInFrames={1} fps={60} width={1920} height={1300} />
    <Composition id="CharSheet" component={CharSheet} durationInFrames={1} fps={60} width={1920} height={1080} />
    <Composition id="RefNenek" component={RefNenek} durationInFrames={360} fps={60} width={1080} height={1920} />
    <Composition id="ThumbDM2" component={ThumbDM2} durationInFrames={1} fps={60} width={1920} height={1080} />
    <Composition id="DesaV2" component={DesaV2} durationInFrames={Math.round(V2_DUR * 60)} fps={60} width={1920} height={1080} />
    <Composition id="DesaMagrib" component={DesaEp} durationInFrames={Math.round(DM_DUR * 60)} fps={60} width={1920} height={1080} />
    <Composition id="KamarKosong" component={KamarEp} durationInFrames={Math.round(KK_DUR * 60)} fps={60} width={1080} height={1920} />
    <Composition id="PanggilKelir" component={PanggilEp} durationInFrames={Math.round(PAK_DUR * 60)} fps={60} width={1080} height={1920} />
    <Composition id="JanganKelir" component={JanganEp} durationInFrames={Math.round(JNG_DUR * 60)} fps={60} width={1080} height={1920} />
    <Composition id="AsetSheet" component={AsetSheet} durationInFrames={1} fps={60} width={1080} height={1920} />
    <Composition id="AsetSheet2" component={AsetSheet2} durationInFrames={1} fps={60} width={1080} height={1920} />
    <Composition id="AsetSheet3" component={AsetSheet3} durationInFrames={1} fps={60} width={1080} height={1920} />
    <Composition id="AsetSheet4" component={AsetSheet4} durationInFrames={1} fps={60} width={1080} height={1920} />
    <Composition id="AsetSheet5" component={AsetSheet5} durationInFrames={1} fps={60} width={1080} height={1920} />
    <Composition id="AsetSheet6" component={AsetSheet6} durationInFrames={1} fps={60} width={1080} height={1920} />
    <Composition id="AsetSheet7" component={AsetSheet7} durationInFrames={1} fps={60} width={1080} height={1920} />
    <Composition id="AsetSheet8" component={AsetSheet8} durationInFrames={1} fps={60} width={1080} height={1920} />
    <Composition id="AsetSheet9" component={AsetSheet9} durationInFrames={1} fps={60} width={1080} height={1920} />
    <Composition id="AsetSheet10" component={AsetSheet10} durationInFrames={1} fps={60} width={1080} height={1920} />
    <Composition id="AsetSheet11" component={AsetSheet11} durationInFrames={1} fps={60} width={1080} height={1920} />
    <Composition id="AsetSheet14" component={AsetSheet14} durationInFrames={1} fps={60} width={1080} height={1920} />
    <Composition id="AsetSheet13" component={AsetSheet13} durationInFrames={1} fps={60} width={1080} height={1920} />
    <Composition id="AsetSheet15" component={AsetSheet15} durationInFrames={1} fps={60} width={1080} height={1920} defaultProps={{ p: 0 }} />
    <Composition id="AsetSheet16" component={AsetSheet16} durationInFrames={1} fps={60} width={1080} height={1920} defaultProps={{ p: 0 }} />
    <Composition id="AsetSheet18" component={AsetSheet18} durationInFrames={1} fps={60} width={1080} height={1920} defaultProps={{ p: 0 }} />
    <Composition id="AsetSheet19" component={AsetSheet19} durationInFrames={1} fps={60} width={1080} height={1920} defaultProps={{ p: 0 }} />
    <Composition id="AsetSheet17" component={AsetSheet17} durationInFrames={1} fps={60} width={1080} height={1920} defaultProps={{ p: 0 }} />
    <Composition id="AsetSheet12" component={AsetSheet12} durationInFrames={1} fps={60} width={1080} height={1920} />
    <Composition id="TokohSheet" component={TokohSheet} durationInFrames={1} fps={60} width={1080} height={1920} />
    <Composition id="KomposisiSheet" component={KomposisiSheet} durationInFrames={1} fps={60} width={1080} height={1920} />
    <Composition id="EfekSheet" component={EfekSheet} durationInFrames={1} fps={60} width={1080} height={1920} />
    <Composition id="SatuKomp" component={SatuKomp} durationInFrames={1} fps={60} width={1080} height={1920} />
    <Composition id="ManusiaSheet" component={ManusiaSheet} durationInFrames={1} fps={60} width={1080} height={1920} />
    <Composition id="GerakUji" component={GerakUji} durationInFrames={240} fps={60} width={1080} height={1920} />
    <Composition id="TidurSheet" component={TidurSheet} durationInFrames={1} fps={60} width={1080} height={1920} />
    <Composition id="HantuSheet" component={HantuSheet} durationInFrames={1} fps={60} width={1080} height={1920} />
    <Composition id="BubrahKelir" component={KelirEp} durationInFrames={Math.round(KEL_DUR * 60)} fps={60} width={1080} height={1920} />
    <Composition id="KandangBubrah169" component={BubrahEpWide} durationInFrames={Math.round(BUB_DUR * 60)} fps={60} width={1920} height={1080} />
    <Composition id="KandangBubrah" component={BubrahEp} durationInFrames={Math.round(BUB_DUR * 60)} fps={60} width={1080} height={1920} />
    <Composition id="RumahSari" component={SariEp} durationInFrames={Math.round(SARI_DUR * 60)} fps={60} width={1080} height={1920} />
    <Composition id="SisirTengahMalam" component={SisirEp} durationInFrames={Math.round(SISIR_DUR * 60)} fps={60} width={1080} height={1920} />
    <Composition id="SiulBersiul" component={SiulEp} durationInFrames={Math.round(SIUL_DUR * 60)} fps={60} width={1080} height={1920} />
    <Composition id="KendiDepanTangga" component={KendiEp} durationInFrames={Math.round(durasiCerita(KENDI) * 60)} fps={60} width={1080} height={1920} />
    <Composition id="SampulKendi" component={SampulKendi} durationInFrames={1} fps={60} width={1080} height={1920} />
    <Composition id="LayanganSareupna" component={SareupnaEp} durationInFrames={Math.round(durasiCerita(SAREUPNA) * 60)} fps={60} width={1080} height={1920} />
    <Composition id="SampulSareupna" component={SampulSareupna} durationInFrames={1} fps={60} width={1080} height={1920} />
    <Composition id="Lampor" component={LamporEp} durationInFrames={Math.round(durasiCerita(LAMPOR) * 60)} fps={60} width={1080} height={1920} />
    <Composition id="SampulLampor" component={SampulLampor} durationInFrames={1} fps={60} width={1080} height={1920} />
    <Composition id="Sastro" component={SastroEp} durationInFrames={Math.round(durasiCerita(SASTRO) * 60)} fps={60} width={1080} height={1920} />
    <Composition id="ContohVisualBaru" component={ContohVisualEp} durationInFrames={Math.round(durasiCerita(CONTOH_VISUAL) * 60)} fps={60} width={1080} height={1920} />
    <Composition id="ContohIrama" component={ContohIramaEp} durationInFrames={Math.round(durasiIrama(CONTOH_IRAMA) * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Kedung" component={KedungEp} durationInFrames={Math.round(durasiIrama(KEDUNG) * 60)} fps={60} width={1080} height={1920} />
    <Composition id="SampulKedung" component={SampulKedung} durationInFrames={1} fps={60} width={1080} height={1920} />
    <Composition id="SateGagak" component={SateGagakEp} durationInFrames={Math.round(durasiIrama(SATE_GAGAK) * 60)} fps={60} width={1080} height={1920} />
    <Composition id="SampulSateGagak" component={SampulSateGagak} durationInFrames={1} fps={60} width={1080} height={1920} />
    <Composition id="SampulSastro" component={SampulSastro} durationInFrames={1} fps={60} width={1080} height={1920} />
    <Composition id="LembarAsetStudio" component={LembarAset} durationInFrames={120} fps={60} width={1080} height={1920} />
    <Composition id="LembarAsetStudio2" component={LembarAset2} durationInFrames={120} fps={60} width={1080} height={1920} />
    <Composition id="Episode" component={Episode} durationInFrames={30} fps={30} width={1080} height={1920} defaultProps={{ data: empty }}
      calculateMetadata={async () => {
        const data: EpisodeData = await (await fetch(staticFile('episode/episode.json'))).json();
        return { fps: data.fps, width: data.width, height: data.height, durationInFrames: Math.round((data.duration + (data.endCard?.secs ?? 0)) * data.fps), props: { data } };
      }} />
  </>
);
