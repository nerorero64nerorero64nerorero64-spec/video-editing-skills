import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {fonts} from '../fonts';

/**
 * Hook "الرد على تعليق" (raw.to.reel): فقاعة تعليق سلبي ← "Oh, really?" ← عنوان كروم ضخم ← سطر serif مائل.
 */
export const CommentHook: React.FC<{user?: string; comment: string; reply?: string; title: string; subtitle?: string}> = ({user = 'some_editor', comment, reply = 'Oh, really?', title, subtitle}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const a = (d: number) => spring({frame: frame - d, fps, config: {stiffness: 320, damping: 30}});
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 110}}>
      <div style={{background: '#fff', borderRadius: 60, padding: '16px 34px 16px 18px', display: 'flex', gap: 18, alignItems: 'center',
        transform: `scale(${a(0)})`, boxShadow: '0 10px 40px rgba(0,0,0,.4)'}}>
        <div style={{width: 64, height: 64, borderRadius: '50%', background: '#9aa0ab'}} />
        <div style={{fontFamily: fonts.sans}}>
          <div style={{fontSize: 24, color: '#666'}}>{user} · 2m</div>
          <div style={{fontSize: 38, fontWeight: 800, color: '#111'}}>{comment}</div>
        </div>
      </div>
      <div style={{fontFamily: fonts.sans, fontWeight: 700, fontSize: 52, color: '#fff', marginTop: 26, opacity: a(12)}}>{reply}</div>
      <div style={{fontFamily: fonts.display, fontSize: 230, lineHeight: 1, marginTop: 6, letterSpacing: 2,
        backgroundImage: 'linear-gradient(180deg,#ffffff 0%,#c9ced6 40%,#6f7682 52%,#eef1f5 70%,#9aa1ac 100%)', WebkitBackgroundClip: 'text', color: 'transparent',
        transform: `translateY(${interpolate(a(18), [0, 1], [80, 0])}px)`, opacity: a(18)}}>{title}</div>
      {subtitle ? <div style={{fontFamily: fonts.serif, fontStyle: 'italic', fontSize: 64, color: '#fff', opacity: a(26)}}>{subtitle}</div> : null}
    </AbsoluteFill>
  );
};
