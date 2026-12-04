import React from 'react';
import {AbsoluteFill, OffthreadVideo, Sequence, staticFile} from 'remotion';

/**
 * Speed ramp: تغيير سرعة اللقطة داخل نفسها (1x ← 4x ← 0.5x ← 1x).
 * steps = قائمة {frames: مدة الجزء في الفيديو النهائي, rate: السرعة}.
 * للنعومة: اجعل الانتقال على درجات (1 ← 2 ← 4 ← 2 ← 1) بدل القفز (1 ← 4 ← 1).
 * السرعات المعتادة: بطيء 0.25x–0.5x، سريع 2x–4x. صوّر بـ60fps إذا ستبطّئ.
 * ضع صوت whoosh عند التسريع، واكتم صوت اللقطة الأصلي (الكلام المسرّع يطلع غريب).
 */
export type RampStep = {frames: number; rate: number};

export const SpeedRamp: React.FC<{src: string; steps: RampStep[]; muted?: boolean}> = ({src, steps, muted = true}) => {
  let outAt = 0; // موضع الجزء في الفيديو النهائي
  let srcAt = 0; // موضع الجزء في اللقطة الأصلية (بالإطارات)
  return (
    <AbsoluteFill>
      {steps.map((s, i) => {
        const el = (
          <Sequence key={i} from={outAt} durationInFrames={s.frames}>
            <OffthreadVideo src={staticFile(src)} trimBefore={Math.round(srcAt)} playbackRate={s.rate} muted={muted} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
          </Sequence>
        );
        outAt += s.frames;
        srcAt += s.frames * s.rate;
        return el;
      })}
    </AbsoluteFill>
  );
};

/** يحسب كم ثانية من اللقطة الأصلية تحتاج لخطوات معينة */
export const sourceSecondsNeeded = (steps: RampStep[], fps = 30) => steps.reduce((a, s) => a + s.frames * s.rate, 0) / fps;
