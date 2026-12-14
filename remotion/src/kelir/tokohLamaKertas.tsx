import React from 'react';
import type { TokohP } from './tokoh';
import { TokohKertas, TokohKertasP, INK_K } from './tokohKertas';

// KARAKTER LAMA DALAM BENTUK KERTAS: jenis orang dari tokoh3 (Remaja, Bapak, Kakek, Nenek, ...) digambar ulang
// dengan bentuk wayang potongan kertas seperti Raka (kepala dengan rambut datar, leher panjang, badan kotak,
// lengan batang lurus, kain kaku), hitam pekat dan bergaris rinci seperti karakter lama: wajah samping, jari,
// sandal, kerah dan kancing, lipatan kain. Rig gerak sama dengan TokohKertas (gerak.ts).
type Ekstra = Pick<TokohKertasP, 'pose' | 'dari' | 'alih' | 'bangku' | 'jarak' | 'laju' | 'walkDari' | 'jarakDari' | 'lajuDari' | 'warna' | 'lembut'>;
export type TokohLamaP = Omit<TokohP, 'rambut'> & Ekstra & { rambut?: string };

const RAMBUT: Record<string, TokohKertasP['rambut']> = { pendek: 'cepak', poni: 'poni', kuncir: 'kuncir', panjang: 'panjang', keriting: 'keriting', uban: 'uban' };

export const TokohKertasLama: React.FC<TokohLamaP> = ({ x, y, s, dir, t, walk, arm = [4, 10], lean, look, sit, w = false, hijab = false, hat = 'none', fat, tall, bald, sarung, hold = 'none',
  aksi, ap, rambut, umur = 30, rim = true, pose, dari, alih, bangku, jarak, laju, walkDari, jarakDari, lajuDari, warna = INK_K, lembut = 0 }) => {
  const rb: TokohKertasP['rambut'] = bald ? 'botak' : w ? (rambut === 'panjang' ? 'tergerai' : 'sanggul') : RAMBUT[rambut ?? 'pendek'] ?? 'cepak';
  return <TokohKertas bentuk="kertas" x={x} y={y} s={s} dir={dir} t={t} walk={walk} arm={[arm[0] + (hold === 'tongkat' ? 24 : 8), arm[1]]} lean={lean} look={look} w={w} hijab={hijab}
    hat={hat === 'caping' || hat === 'peci' || hat === 'kopiah' || hat === 'sorban' ? hat : 'none'} fat={fat} tall={tall} sarung={sarung} umur={umur} rambut={rb}
    hold={hold === 'tongkat' ? 'tongkat' : 'none'} aksi={aksi === 'menoleh' || aksi === 'takut' ? aksi : 'none'} ap={ap}
    pose={pose ?? (sit ? 'duduk' : undefined)} dari={dari} alih={alih} bangku={bangku} jarak={jarak} laju={laju} walkDari={walkDari} jarakDari={jarakDari} lajuDari={lajuDari} warna={warna} lembut={lembut} rim={rim} />;
};

type B = Omit<TokohLamaP, 'x' | 'y'> & { x: number; y: number };
const M = (base: Partial<TokohLamaP>) => Object.assign((p: B) => <TokohKertasLama {...base} {...p} />, { base });

// jenis orang yang sama dengan tokoh3, bentuk kertas
export const RemajaK = M({ tall: 0.93, fat: 0.92, rambut: 'poni', umur: 16 });
export const RemajaPutriK = M({ w: true, tall: 0.92, fat: 0.9, umur: 16 });
export const DewasaK = M({ rambut: 'pendek', umur: 30 });
export const BapakK = M({ fat: 1.18, tall: 0.97, rambut: 'pendek', umur: 45, hat: 'peci' });
export const KakekK = M({ fat: 0.88, tall: 0.92, rambut: 'uban', umur: 70, lean: 8, hat: 'kopiah', sarung: true, hold: 'tongkat' });
export const NenekK = M({ w: true, fat: 0.9, tall: 0.88, lean: 10, umur: 72 });
export const IbuK = M({ w: true, fat: 1.1, umur: 38 });
export const OrangKurusTinggiK = M({ fat: 0.78, tall: 1.08, rambut: 'panjang', umur: 35 });
export const OrangGemukK = M({ fat: 1.4, tall: 0.95, bald: true, umur: 48 });
export const AnakLakiK = M({ tall: 0.62, fat: 0.8, rambut: 'pendek', umur: 8 });
export const AnakPerempuanK = M({ w: true, tall: 0.62, fat: 0.8, umur: 8 });
export const PemudaK = M({ rambut: 'kuncir', umur: 24 });
export const KeritingK = M({ rambut: 'keriting', umur: 26 });
export const IbuBerhijabK = M({ w: true, hijab: true, fat: 1.05, umur: 40 });
export const PetaniK = M({ hat: 'caping', umur: 40 });
export const DukunK = M({ hat: 'sorban', sarung: true, rambut: 'uban', umur: 65, hold: 'tongkat' });

export const TOKOH_LAMA_KERTAS = { RemajaK, RemajaPutriK, DewasaK, BapakK, KakekK, NenekK, IbuK, OrangKurusTinggiK, OrangGemukK, AnakLakiK, AnakPerempuanK, PemudaK, KeritingK, IbuBerhijabK, PetaniK, DukunK };
