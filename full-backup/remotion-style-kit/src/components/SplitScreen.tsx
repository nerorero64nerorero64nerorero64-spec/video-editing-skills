import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * شاشة منقسمة (mr_pynk و abdallah): المحتوى فوق، والمتحدث تحت.
 * edge="rounded" إطار بزوايا دائرية (mr_pynk) | edge="blur" حد ضبابي متدرج (abdallah)
 */
export const SplitScreen: React.FC<{top: React.ReactNode; bottom: React.ReactNode; edge?: 'rounded' | 'blur'; bg?: string; ratio?: number}> = ({top, bottom, edge = 'rounded', bg = '#0d0d0f', ratio = 0.5}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame, fps, config: {stiffness: 170, damping: 26}});
  const topH = 1920 * ratio;
  if (edge === 'blur') {
    return (
      <AbsoluteFill style={{background: bg}}>
        <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: topH + 120, overflow: 'hidden'}}>{top}</div>
        <div style={{position: 'absolute', top: topH - 60, left: 0, right: 0, bottom: 0, overflow: 'hidden',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0, black 160px)'}}>{bottom}</div>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{background: bg}}>
      <div style={{position: 'absolute', top: 80, left: 40, right: 40, height: topH - 120, borderRadius: 36, overflow: 'hidden',
        transform: `scale(${interpolate(s, [0, 1], [0.85, 1])})`, opacity: s}}>{top}</div>
      <div style={{position: 'absolute', top: topH, left: 40, right: 40, bottom: 120, borderRadius: 44, overflow: 'hidden'}}>{bottom}</div>
    </AbsoluteFill>
  );
};
