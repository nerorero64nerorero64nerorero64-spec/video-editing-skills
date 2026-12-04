import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

/**
 * وميض أبيض-أزرق بين قسمين (ستايل mr_pynk عند 0:21 و 0:28).
 * ضعه في Sequence مدته ~12 إطار فوق نقطة القطع تمامًا (نصفه قبل القطع ونصفه بعده).
 */
export const FlashTransition: React.FC<{durationInFrames?: number; color?: string}> = ({durationInFrames = 12, color = '#eef3ff'}) => {
  const f = useCurrentFrame();
  const mid = durationInFrames / 2;
  const opacity = interpolate(f, [0, mid, durationInFrames], [0, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const blur = interpolate(f, [0, mid, durationInFrames], [0, 30, 0]);
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <AbsoluteFill style={{backdropFilter: `blur(${blur}px)`}} />
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 40%, #fff 0%, ${color} 45%, #a9b8ff 100%)`, opacity}} />
    </AbsoluteFill>
  );
};
