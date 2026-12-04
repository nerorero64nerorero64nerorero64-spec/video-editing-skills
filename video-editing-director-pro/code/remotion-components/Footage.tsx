import React from 'react';
import {AbsoluteFill, OffthreadVideo, interpolate, staticFile, useCurrentFrame} from 'remotion';

/**
 * لقطتك: ضع ملف الفيديو في مجلد public ومرّر اسمه في src (مثل "me.mp4").
 * بدون src يظهر مشهد بديل (Placeholder) للتجربة فقط.
 * zoom: تكبير بطيء (Ken Burns) حتى لا تبقى الصورة ثابتة أبدًا.
 */
export const Footage: React.FC<{src?: string; zoom?: boolean; tint?: string; label?: string}> = ({src, zoom = true, tint = '#2a2f3a', label}) => {
  const frame = useCurrentFrame();
  const scale = zoom ? interpolate(frame, [0, 300], [1, 1.08], {extrapolateRight: 'clamp'}) : 1;
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${scale})`}}>
        {src ? (
          <OffthreadVideo src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        ) : (
          <AbsoluteFill style={{background: `radial-gradient(120% 80% at 50% 35%, #c98a4b 0%, ${tint} 55%, #0c0d10 100%)`}}>
            {/* مجسّم متحدث بسيط */}
            <div style={{position: 'absolute', left: '50%', top: '30%', width: 330, height: 330, marginLeft: -165, borderRadius: '50%', background: '#e2b48d'}} />
            <div style={{position: 'absolute', left: '50%', top: '47%', width: 760, height: 1100, marginLeft: -380, borderRadius: '380px 380px 0 0', background: '#1b1b1f'}} />
            {label ? <div style={{position: 'absolute', bottom: 40, width: '100%', textAlign: 'center', color: '#ffffff55', fontSize: 28, fontFamily: 'monospace'}}>{label}</div> : null}
          </AbsoluteFill>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
