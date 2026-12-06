import React from 'react';
import { AbsoluteFill } from 'remotion';
import { KDefs, W, H } from './art';
import { Orang } from './orang';
export const OrangTest: React.FC = () => (<AbsoluteFill style={{ background: '#c07a30' }}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><KDefs />
  <rect width={W} height={H} fill="url(#kskyD)" />
  <Orang k="wiryo" x={180} y={720} s={1.5} t={1} />
  <Orang k="wiryo" x={470} y={720} s={1.5} t={0.35} pose="jalan" walk={0.8} hold="senter" arm={[70, 15]} />
  <Orang k="nenek" x={800} y={720} s={1.5} t={2} hold="palu" arm={[150, -10]} />
  <Orang k="wiryo" x={230} y={1330} s={1.5} t={1} pose="duduk" arm={[20, 60]} />
  <Orang k="nenek" x={760} y={1330} s={1.5} t={1} turn={1} />
  <Orang k="wiryo" x={540} y={1920} s={3.6} t={1} rim="f" /></svg></AbsoluteFill>);
