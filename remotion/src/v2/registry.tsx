import React from 'react';
import { W, H, Layer } from './base';
import { SetA, SetB, SetC, SetF } from './sets1';
import { SetD, SetE, SetK } from './sets2';
import { SetG, SetH, SetI, SetJ } from './sets3';
import { SetL, SetM, SetN, SetO, SetP } from './sets4';
const SetX: React.FC<any> = () => (<g><rect x={-600} y={-300} width={W + 1200} height={H + 600} fill="#07090f" /><text x={960} y={540} textAnchor="middle" fill="#334" fontSize={60} fontFamily="Alegreya">set belum dibuat</text></g>);
export const SETS: Record<string, React.FC<any>> = { A: SetA, B: SetB, C: SetC, F: SetF, D: SetD, E: SetE, K: SetK, G: SetG, H: SetH, I: SetI, J: SetJ, L: SetL, M: SetM, N: SetN, O: SetO, P: SetP, X: SetX };
