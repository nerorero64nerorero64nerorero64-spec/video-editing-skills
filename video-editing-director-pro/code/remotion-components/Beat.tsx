import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

/**
 * أدوات المونتاج على الإيقاع. الضربات تجي من tools/beats.py (beats_frames / downbeats_frames / strong_frames).
 * القاعدة: القطع على الضربة أو قبلها بإطار واحد يحس "أدق" (العين أبطأ من الأذن قليلًا).
 */

/** آخر ضربة مرت قبل الإطار الحالي (أو -1) */
const lastBeat = (beats: number[], f: number) => {
  let r = -1;
  for (const b of beats) { if (b <= f) r = b; else break; }
  return r;
};

/**
 * يقطع بين اللقطات على الضربات. every = كل كم ضربة قطعة (1 سريع جدًا، 2 عادي، 4 هادئ).
 * offset = كم إطار يقطع قبل الضربة (1 موصى به).
 */
export const BeatCuts: React.FC<{beats: number[]; clips: React.ReactNode[]; every?: number; offset?: number}> = ({beats, clips, every = 2, offset = 1}) => {
  const f = useCurrentFrame();
  const cutPoints = beats.filter((_, i) => i % every === 0).map((b) => b - offset);
  const idx = cutPoints.filter((c) => c <= f).length;
  return <AbsoluteFill>{clips[idx % clips.length]}</AbsoluteFill>;
};

/** نبضة تكبير صغيرة على كل ضربة (Beat pulse / bump zoom) */
export const BeatPulse: React.FC<{beats: number[]; amount?: number; decay?: number; children: React.ReactNode}> = ({beats, amount = 0.04, decay = 8, children}) => {
  const f = useCurrentFrame();
  const b = lastBeat(beats, f);
  const s = b < 0 ? 1 : 1 + amount * interpolate(f - b, [0, decay], [1, 0], {extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{transform: `scale(${s})`}}>{children}</AbsoluteFill>;
};

/** فلاش أبيض سريع على الضربات القوية (الـdrop أو أول كل بار) */
export const BeatFlash: React.FC<{hits: number[]; frames?: number; strength?: number; color?: string}> = ({hits, frames = 5, strength = 0.55, color = '#fff'}) => {
  const f = useCurrentFrame();
  const b = lastBeat(hits, f);
  const o = b < 0 ? 0 : strength * interpolate(f - b, [0, frames], [1, 0], {extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{background: color, opacity: o, pointerEvents: 'none'}} />;
};

/** اهتزاز كاميرا خفيف على الضربات القوية (Camera shake) */
export const BeatShake: React.FC<{hits: number[]; px?: number; frames?: number; children: React.ReactNode}> = ({hits, px = 18, frames = 6, children}) => {
  const f = useCurrentFrame();
  const b = lastBeat(hits, f);
  const k = b < 0 ? 0 : interpolate(f - b, [0, frames], [1, 0], {extrapolateRight: 'clamp'});
  const x = Math.sin(f * 2.7) * px * k, y = Math.cos(f * 3.1) * px * k;
  return <AbsoluteFill style={{transform: `translate(${x}px, ${y}px)`}}>{children}</AbsoluteFill>;
};
