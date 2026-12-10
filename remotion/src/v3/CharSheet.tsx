import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Tokoh } from '../kelir/tokoh';
import * as T3 from '../kelir/tokoh3';
import { PRE } from '../v2/cast';
const A: [string, React.ComponentType<any>][] = ['Remaja', 'RemajaPutri', 'Dewasa', 'Bapak', 'Kakek', 'Nenek', 'Ibu', 'OrangKurusTinggi', 'OrangGemuk', 'AnakLaki', 'AnakPerempuan', 'Pemuda', 'Keriting'].map((n) => [n, (T3 as any)[n]]);
const B: [string, any][] = Object.entries(PRE).map(([n, p]) => ['cast: ' + n, p]);
export const CharSheet: React.FC = () => {
  const all: { n: string; node: (x: number, y: number) => React.ReactNode }[] = [
    ...A.map(([n, C]) => ({ n, node: (x: number, y: number) => <C x={x} y={y} s={0.255} /> })),
    ...B.map(([n, p]) => ({ n, node: (x: number, y: number) => <Tokoh {...p} x={x} y={y} s={0.255} /> })),
  ];
  const cols = 7, cw = 262, rh = 350;
  return (<AbsoluteFill style={{ background: '#c9a56e' }}><svg width={1920} height={1080}>
    {all.map((c, i) => { const x = 43 + (i % cols) * cw + cw / 2, y = 20 + Math.floor(i / cols) * rh + 290; return <g key={i}><rect x={x - cw / 2 + 8} y={y - 285} width={cw - 16} height={rh - 10} fill="#e8cf9a" opacity={0.6} />{c.node(x, y)}<text x={x} y={y + 38} textAnchor="middle" fontFamily="sans-serif" fontSize={20} fill="#2a1408">{c.n}</text></g>; })}
  </svg></AbsoluteFill>);
};
