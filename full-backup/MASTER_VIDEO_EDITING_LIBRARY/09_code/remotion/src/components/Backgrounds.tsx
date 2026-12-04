import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

/** خلفية الستارة/الخطوط العمودية بتدرج أزرق-بنفسجي (raw.to.reel) */
export const StripeCurtain: React.FC<{from?: string; to?: string}> = ({from = '#0a1430', to = '#5b34b0'}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${from} 0%, #1a2b7a 50%, ${to} 100%)`}}>
      <AbsoluteFill style={{backgroundImage: 'repeating-linear-gradient(90deg, rgba(0,0,0,.55) 0 14px, rgba(255,255,255,.05) 14px 22px, rgba(0,0,0,.2) 22px 34px)', backgroundPositionX: f * 0.6}} />
      <AbsoluteFill style={{background: 'radial-gradient(70% 50% at 50% 45%, transparent 0%, rgba(0,0,0,.65) 100%)'}} />
    </AbsoluteFill>
  );
};

/** خلفية سوداء مع توهج أصفر ضبابي في الأطراف (abdallah) */
export const GlowDark: React.FC<{glow?: string}> = ({glow = '#f5d90a'}) => (
  <AbsoluteFill style={{background: `radial-gradient(60% 35% at 0% 100%, ${glow}55 0%, transparent 70%), radial-gradient(50% 30% at 100% 0%, ${glow}33 0%, transparent 70%), #0b0b0b`}} />
);
