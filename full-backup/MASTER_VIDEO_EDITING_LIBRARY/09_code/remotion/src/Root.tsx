import {MedIconsDemo, MED_ICONS_FRAMES} from './MedIconsDemo';
import {BgDemo, BG_DEMO_FRAMES} from './BgDemo';
import {Whiteboard, WB_FRAMES} from './Whiteboard';
import {OtcAd, OTC_FRAMES} from './OtcAd';
import React from 'react';
import {AbsoluteFill, Composition} from 'remotion';
import {EduDemo} from './EduDemo';
import {MoaDemo} from './MoaDemo';
import {MixkitDemo, MIXKIT_DEMO_FRAMES} from './MixkitDemo';
import {Demo} from './Demo';
import {AdDemo} from './AdDemo';
import {Round3Demo} from './Round3Demo';
import {Round7Demo} from './Round7Demo';
import {Round8Demo} from './Round8Demo';
import {WordCaptions, evenWords, CaptionStyle} from './captions/WordCaptions';
import {Footage} from './components/Footage';

const W = 1080, H = 1920, FPS = 30; // 9:16 عمودي، 30 إطار/ثانية (مثل كل الفيديوهات المرجعية)

const CaptionPreview: React.FC<{style: CaptionStyle; text: string}> = ({style, text}) => (
  <AbsoluteFill><Footage /><WordCaptions style={style} words={evenWords(text, 0.2, 0.45)} /></AbsoluteFill>
);

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="MixkitDemo" component={MixkitDemo} durationInFrames={MIXKIT_DEMO_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="MoaDemo" component={MoaDemo} durationInFrames={690} fps={FPS} width={W} height={H} />
    <Composition id="EduDemo" component={EduDemo} durationInFrames={480} fps={FPS} width={W} height={H} />
    <Composition id="Round8Demo" component={Round8Demo} durationInFrames={360} fps={FPS} width={W} height={H} />
    <Composition id="Round7Demo" component={Round7Demo} durationInFrames={480} fps={FPS} width={W} height={H} />
    <Composition id="Round3Demo" component={Round3Demo} durationInFrames={510} fps={FPS} width={W} height={H} />
    <Composition id="AdDemo" component={AdDemo} durationInFrames={600} fps={FPS} width={W} height={H} defaultProps={{mySrc: undefined as string | undefined}} />
    <Composition id="Demo" component={Demo} durationInFrames={720} fps={FPS} width={W} height={H} defaultProps={{mySrc: undefined as string | undefined}} />
    <Composition id="Captions-PynkMono" component={CaptionPreview} durationInFrames={120} fps={FPS} width={W} height={H} defaultProps={{style: 'pynkMono' as CaptionStyle, text: 'this skill makes motion graphics free'}} />
    <Composition id="Captions-KevinSerif" component={CaptionPreview} durationInFrames={120} fps={FPS} width={W} height={H} defaultProps={{style: 'kevinSerif' as CaptionStyle, text: 'need any *changes? just ^ask.'}} />
    <Composition id="Captions-ArabicBilingual" component={CaptionPreview} durationInFrames={120} fps={FPS} width={W} height={H} defaultProps={{style: 'arabicBilingual' as CaptionStyle, text: 'كيف تسوي Reels باستخدام Claude'}} />
    <Composition id="Captions-GlowBig" component={CaptionPreview} durationInFrames={120} fps={FPS} width={W} height={H} defaultProps={{style: 'glowBig' as CaptionStyle, text: 'paying whisper parakeet over'}} />
      <Composition id="OtcAd" component={OtcAd} durationInFrames={OTC_FRAMES} fps={30} width={1080} height={1920} defaultProps={{}} />
      <Composition id="Whiteboard" component={Whiteboard} durationInFrames={WB_FRAMES} fps={30} width={1080} height={1920} defaultProps={{}} />
      <Composition id="BgDemo" component={BgDemo} durationInFrames={BG_DEMO_FRAMES} fps={30} width={1080} height={1920} defaultProps={{}} />
      <Composition id="MedIconsDemo" component={MedIconsDemo} durationInFrames={MED_ICONS_FRAMES} fps={30} width={1080} height={1920} defaultProps={{}} />
    </>
);
