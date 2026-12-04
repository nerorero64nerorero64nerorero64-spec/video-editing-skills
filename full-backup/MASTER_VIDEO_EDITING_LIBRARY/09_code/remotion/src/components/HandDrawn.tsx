// رسم يدوي بالكود: (1) خط "مرسوم باليد" يهتز (SVG feTurbulence + feDisplacementMap، "boiling line" بتغيير seed كل 3 إطارات = 8fps مثل الرسوم اليدوية)
// (2) رأس قلم يتبع نهاية الخط بدقة عبر @remotion/paths (getLength/getPointAtLength/getTangentAtLength)
// (3) تعبئة تظهر بعد اكتمال الخط (fill-after-stroke) مثل الرسام: حدود ← تلوين.
import React from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {getLength, getPointAtLength, getTangentAtLength} from '@remotion/paths';

const C = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const RoughFilter: React.FC<{id: string; amount?: number; fpsDraw?: number}> = ({id, amount = 4, fpsDraw = 3}) => {
  const f = useCurrentFrame();
  return (
    <filter id={id} filterUnits="userSpaceOnUse" x="-50" y="-50" width="100000" height="100000">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={2} seed={Math.floor(f / fpsDraw)} result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale={amount} xChannelSelector="R" yChannelSelector="G" />
    </filter>
  );
};

type DrawProps = {d: string; from: number; dur: number; color?: string; width?: number; fill?: string; rough?: boolean; pen?: boolean};

/** مسار يُرسم بالقلم مع رأس قلم وتعبئة لاحقة. ضعه داخل <svg>. */
export const DrawPath: React.FC<DrawProps & {id: string}> = ({id, d, from, dur, color = '#1d2430', width = 8, fill, rough = true, pen = true}) => {
  const f = useCurrentFrame();
  const len = getLength(d);
  const p = interpolate(f, [from, from + dur], [0, 1], {...C, easing: Easing.inOut(Easing.quad)});
  const fillO = interpolate(f, [from + dur, from + dur + 12], [0, 1], C);
  const pt = getPointAtLength(d, Math.max(0.01, p * len)) ?? {x: 0, y: 0};
  const tg = getTangentAtLength(d, Math.max(0.01, p * len)) ?? {x: 1, y: 0};
  const ang = (Math.atan2(tg.y, tg.x) * 180) / Math.PI;
  const drawing = p > 0 && p < 1;
  return (
    <g>
      {rough ? <defs><RoughFilter id={id} /></defs> : null}
      <g filter={rough ? `url(#${id})` : undefined}>
        {fill ? <path d={d} fill={fill} opacity={fillO} /> : null}
        <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len * (1 - p)} opacity={p > 0 ? 1 : 0} />
      </g>
      {pen && drawing ? (
        <g transform={`translate(${pt.x} ${pt.y}) rotate(${ang})`}>
          {/* قلم ماركر مبسط: الرأس على نقطة الرسم والجسم مائل للخلف */}
          <g transform="rotate(-35)">
            <rect x={6} y={-11} width={150} height={22} rx={8} fill="#2b2f3a" />
            <rect x={6} y={-11} width={34} height={22} rx={6} fill={color} />
            <path d="M6 -8 L-6 0 L6 8 Z" fill={color} />
          </g>
        </g>
      ) : null}
    </g>
  );
};
