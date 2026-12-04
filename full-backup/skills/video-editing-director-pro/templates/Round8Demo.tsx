import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import beats from './data/music-bed.beats.json';
import {fonts} from './fonts';
import {Footage} from './components/Footage';
import {ColorGrade} from './components/Effects';
import {BeatCuts, BeatFlash, BeatPulse, BeatShake} from './components/Beat';

const Clip: React.FC<{tint: string; word: string}> = ({tint, word}) => (
  <AbsoluteFill>
    <ColorGrade grade="tealOrange"><Footage tint={tint} label="" /></ColorGrade>
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
      <div style={{fontFamily: /[\u0600-\u06FF]/.test(word) ? fonts.arabic : fonts.display, fontWeight: 800, fontSize: 230, color: '#fff', textShadow: '0 10px 40px rgba(0,0,0,.6)'}}>{word}</div>
    </AbsoluteFill>
  </AbsoluteFill>
);

/**
 * مونتاج على الإيقاع (12 ث) باستخدام ضربات محسوبة بـtools/beats.py من music-bed.wav:
 * قطعة كل ضربتين + نبضة تكبير كل ضربة + فلاش واهتزاز على أول كل بار.
 */
export const Round8Demo: React.FC = () => {
  const words = ['CUT', 'ON', 'THE', 'BEAT', 'قص', 'مع', 'الإيقاع', 'BPM'];
  const tints = ['#3b2a5a', '#5a2a2a', '#1f4a5a', '#5a4a1f', '#2a5a3a', '#4a1f5a', '#5a3a1f', '#1f2a5a'];
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Audio src={staticFile('sfx/music-bed.wav')} volume={0.9} />
      <BeatShake hits={beats.downbeats_frames}>
        <BeatPulse beats={beats.beats_frames}>
          <BeatCuts beats={beats.beats_frames} every={2} clips={words.map((w, i) => <Clip key={i} tint={tints[i]} word={w} />)} />
        </BeatPulse>
      </BeatShake>
      <BeatFlash hits={beats.downbeats_frames} />
      <div style={{position: 'absolute', bottom: 330, width: '100%', textAlign: 'center', fontFamily: fonts.mono, fontSize: 40, color: '#fff9'}}>{beats.bpm} BPM</div>
    </AbsoluteFill>
  );
};
