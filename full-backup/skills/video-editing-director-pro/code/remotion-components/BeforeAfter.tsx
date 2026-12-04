import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {fonts} from '../fonts';

/** بطاقتان مائلتان BEFORE (صغيرة) و AFTER (كبيرة) — ستايل raw.to.reel و kevinqvd */
export const BeforeAfter: React.FC<{before: React.ReactNode; after: React.ReactNode; top?: number}> = ({before, after, top = 760}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s1 = spring({frame, fps, config: {stiffness: 170, damping: 26}});
  const s2 = spring({frame: frame - 6, fps, config: {stiffness: 170, damping: 26}});
  const Tag: React.FC<{t: string}> = ({t}) => (
    <div style={{position: 'absolute', top: 18, left: 18, zIndex: 2, fontFamily: fonts.sans, fontWeight: 800, fontSize: 24, letterSpacing: 2, color: '#fff', background: 'rgba(0,0,0,.55)', padding: '6px 12px', borderRadius: 8}}>{t}</div>
  );
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 50, top: top + 120, width: 360, height: 640, borderRadius: 28, overflow: 'hidden', transform: `rotate(-5deg) scale(${s1})`, boxShadow: '0 20px 60px rgba(0,0,0,.6)', border: '3px solid #ffffff30'}}>
        <Tag t="BEFORE" />{before}
      </div>
      <div style={{position: 'absolute', right: 50, top, width: 560, height: 990, borderRadius: 32, overflow: 'hidden', transform: `rotate(3deg) scale(${s2})`, boxShadow: '0 30px 80px rgba(0,0,0,.7)', border: '3px solid #ffffff40'}}>
        <Tag t="AFTER" />{after}
      </div>
    </AbsoluteFill>
  );
};
