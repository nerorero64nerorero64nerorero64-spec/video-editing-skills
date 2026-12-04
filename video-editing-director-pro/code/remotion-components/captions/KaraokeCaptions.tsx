import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {fonts} from '../fonts';
import {groupWords, Word} from './types';

/**
 * كابشن "كاريوكي": الجملة كاملة (2-4 كلمات) ظاهرة، والكلمة المنطوقة الآن داخل صندوق ملوّن.
 * أشهر ستايل كابشن في الإعلانات. يدعم العربي (RTL) تلقائيًا.
 * ملاحظة عربية: لا تحرّك الحروف منفردة (الحروف العربية متصلة)، حرّك الكلمة كاملة.
 */
export const KaraokeCaptions: React.FC<{words: Word[]; font?: string; color?: string; boxColor?: string; textOnBox?: string; size?: number; bottom?: number; maxWords?: number}> = ({
  words, font = fonts.arabic, color = '#fff', boxColor = '#f5d90a', textOnBox = '#111', size = 92, bottom = 380, maxWords = 3,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const groups = groupWords(words, maxWords);
  const g = groups.find((gr) => t >= gr[0].start && t < gr[gr.length - 1].end + 0.15);
  if (!g) return null;
  const rtl = /[؀-ۿ]/.test(g.map((w) => w.text).join(''));
  const enter = spring({frame: frame - g[0].start * fps, fps, config: {stiffness: 170, damping: 26}});
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: bottom}}>
      <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '6px 18px', direction: rtl ? 'rtl' : 'ltr', maxWidth: 940,
        transform: `translateY(${interpolate(enter, [0, 1], [40, 0])}px)`, opacity: enter}}>
        {g.map((w, i) => {
          const active = t >= w.start && t < w.end;
          const pop = spring({frame: frame - w.start * fps, fps, config: {stiffness: 320, damping: 30}});
          return (
            <span key={i} style={{fontFamily: font, fontWeight: 800, fontSize: size, lineHeight: 1.35, padding: '0 16px', borderRadius: 14,
              color: active ? textOnBox : color, background: active ? boxColor : 'transparent',
              transform: active ? `scale(${interpolate(pop, [0, 1], [0.85, 1.06])})` : 'scale(1)',
              textShadow: active ? 'none' : '0 4px 0 rgba(0,0,0,.55), 0 0 18px rgba(0,0,0,.5)'}}>{w.text}</span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
