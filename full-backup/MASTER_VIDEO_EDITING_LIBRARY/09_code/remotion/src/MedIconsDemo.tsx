// ديمو v1.9: 6 أيقونات طبية تُرسم باليد بالترتيب، بكود الألوان الثابت.
import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Paper, Grain} from './components/MotionBackgrounds';
import {DrawPath} from './components/HandDrawn';
import {MED_ICONS, MED} from './components/MedicalIcons';
import {Sfx, MusicBed} from './components/Effects';
import {fonts} from './fonts';

const ORDER = ['heart', 'lungs', 'stomach', 'neuron', 'rbc', 'capsule'];
const PER = 44; // إطارات لكل أيقونة
export const MED_ICONS_FRAMES = ORDER.length * PER + 90;
const ar: React.CSSProperties = {fontFamily: fonts.arabic, direction: 'rtl', fontWeight: 800};

const Name: React.FC<{t: string; at: number; x: number; y: number}> = ({t, at, x, y}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - at, fps, config: {stiffness: 170, damping: 26}});
  return <div style={{...ar, position: 'absolute', left: x - 200, top: y, width: 400, textAlign: 'center', fontSize: 46, color: MED.ink, opacity: s, transform: `translateY(${(1 - s) * 16}px)`}}>{t}</div>;
};

const Legend: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - at, fps, config: {stiffness: 170, damping: 26}});
  const items: [string, string][] = [['شريان', MED.artery], ['وريد', MED.vein], ['عصب', MED.nerve], ['دواء', MED.drug]];
  return (
    <div style={{...ar, position: 'absolute', top: 1640, width: '100%', display: 'flex', justifyContent: 'center', gap: 36, opacity: s, transform: `translateY(${(1 - s) * 20}px)`}}>
      {items.map(([t, c]) => <div key={t} style={{display: 'flex', alignItems: 'center', gap: 12, fontSize: 38, color: MED.ink}}><span style={{width: 34, height: 12, borderRadius: 6, background: c}} />{t}</div>)}
    </div>
  );
};

export const MedIconsDemo: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = spring({frame: f, fps, config: {stiffness: 170, damping: 26}});
  return (
    <AbsoluteFill>
      <Paper />
      <div style={{...ar, position: 'absolute', top: 150, width: '100%', textAlign: 'center', fontSize: 70, color: MED.ink, opacity: t}}>رسومات طبية بالكود</div>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute'}}>
        {ORDER.map((k, i) => {
          const ic = MED_ICONS[k];
          const cx = i % 2 === 0 ? 780 : 300; // RTL: الأول يمين
          const cy = 300 + Math.floor(i / 2) * 440;
          const start = 20 + i * PER;
          const per = (PER - 6) / ic.parts.length;
          const tr = `translate(${cx - 170} ${cy}) scale(0.85)` + (ic.mirror ? ' translate(400 0) scale(-1 1)' : '');
          return (
            <g key={k} transform={tr}>
              {ic.parts.map((p, j) => <DrawPath key={j} id={`${k}${j}`} d={p.d} from={start + j * per} dur={per} color={p.color} fill={p.fill} width={(p.width ?? 9) / 0.85} pen={false} />)}
            </g>
          );
        })}
      </svg>
      {ORDER.map((k, i) => <Name key={k} t={MED_ICONS[k].name} at={20 + i * PER + PER - 8} x={i % 2 === 0 ? 780 : 300} y={300 + Math.floor(i / 2) * 440 + 345} />)}
      <Legend at={20 + ORDER.length * PER} />
      <Grain opacity={0.05} />
      {ORDER.map((_, i) => <Sfx key={i} at={20 + i * PER} name="pop" volume={0.45} />)}
      <MusicBed speech={[]} baseDb={-12} />
    </AbsoluteFill>
  );
};
