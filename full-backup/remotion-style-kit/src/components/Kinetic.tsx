import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {fonts} from '../fonts';

/**
 * Kinetic typography: كل سطر يدخل بطريقة مختلفة. type:
 * - "maskUp": يطلع من تحت خط مخفي (أنظف حركة، الأكثر استخدامًا)
 * - "scaleSlam": يدخل كبير جدًا ثم "يضرب" في مكانه (مع صوت hit)
 * - "slideSide": ينزلق من الجانب
 * - "stretch": يتمدد عرضيًا (letter-spacing) ثم يستقر — للإنجليزي فقط (العربي متصل)
 * stagger = فرق الإطارات بين الأسطر.
 */
export type KLine = {text: string; type?: 'maskUp' | 'scaleSlam' | 'slideSide' | 'stretch'; color?: string; size?: number; font?: string; italic?: boolean};

const Line: React.FC<{l: KLine; delay: number; rtl: boolean}> = ({l, delay, rtl}) => {
  const f = useCurrentFrame() - delay;
  const {fps} = useVideoConfig();
  const size = l.size ?? 150;
  const base: React.CSSProperties = {fontFamily: l.font ?? (rtl ? fonts.arabic : fonts.sans), fontWeight: 800, fontSize: size, color: l.color ?? '#fff', fontStyle: l.italic ? 'italic' : 'normal', lineHeight: 1.15, whiteSpace: 'nowrap', direction: rtl ? 'rtl' : 'ltr'};
  const ease = interpolate(f, [0, 12], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  switch (l.type ?? 'maskUp') {
    case 'scaleSlam': {
      const s = spring({frame: f, fps, config: {stiffness: 320, damping: 30}});
      return <div style={{...base, transform: `scale(${interpolate(s, [0, 1], [3, 1])})`, opacity: f < 0 ? 0 : Math.min(1, f / 3)}}>{l.text}</div>;
    }
    case 'slideSide':
      return <div style={{...base, transform: `translateX(${(1 - ease) * (rtl ? 1 : -1) * 900}px)`, opacity: ease}}>{l.text}</div>;
    case 'stretch':
      return <div style={{...base, letterSpacing: interpolate(ease, [0, 1], [60, 0]), opacity: ease, filter: `blur(${(1 - ease) * 12}px)`}}>{l.text}</div>;
    default:
      return (
        <div style={{overflow: 'hidden', paddingBottom: size * 0.1}}>
          <div style={{...base, transform: `translateY(${(1 - ease) * 110}%)`}}>{l.text}</div>
        </div>
      );
  }
};

export const KineticText: React.FC<{lines: KLine[]; stagger?: number; align?: 'center' | 'start'}> = ({lines, stagger = 6, align = 'center'}) => {
  const rtl = /[؀-ۿ]/.test(lines.map((l) => l.text).join(''));
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: align === 'center' ? 'center' : rtl ? 'flex-end' : 'flex-start', padding: 70}}>
      {lines.map((l, i) => <Line key={i} l={l} delay={i * stagger} rtl={/[؀-ۿ]/.test(l.text)} />)}
    </AbsoluteFill>
  );
};
