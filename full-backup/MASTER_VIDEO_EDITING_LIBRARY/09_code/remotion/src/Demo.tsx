import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {WordCaptions, evenWords} from './captions/WordCaptions';
import {Footage} from './components/Footage';
import {FlashTransition} from './components/FlashTransition';
import {SplitScreen} from './components/SplitScreen';
import {CommentHook} from './components/CommentHook';
import {BeforeAfter} from './components/BeforeAfter';
import {StripeCurtain} from './components/Backgrounds';
import {BigStatement, CTA, PromptCard, SeriesTitle} from './components/Titles';
import {fonts} from './fonts';

/**
 * فيديو تجريبي يجمع كل الستايلات المتعلمة بالترتيب المستخلص:
 * Hook ← وعد ← خطوات ← قبل/بعد ← CTA. قطعة/حركة كل 1-4 ثواني.
 * mySrc: اسم فيديوك داخل public (اختياري).
 */
export const Demo: React.FC<{mySrc?: string}> = ({mySrc}) => {
  const me = (label: string) => <Footage src={mySrc} label={label} />;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* 1) Hook: رد على تعليق سلبي (raw.to.reel) 0-3 ث */}
      <Sequence durationInFrames={90}>
        <StripeCurtain />
        <CommentHook comment="Claude made this? Total trash." title="CLAUDE" subtitle="did this?" />
      </Sequence>

      {/* 2) كابشن kevinqvd أعلى الشاشة: sans + serif مائل + ذهبي 3-7 ث */}
      <Sequence from={90} durationInFrames={120}>
        {me('kevinqvd style')}
        <WordCaptions style="kevinSerif" words={evenWords('i can add fancy *captions like ^this.', 0.2, 0.42)} />
      </Sequence>

      {/* 3) جملة ضخمة بملء الشاشة 7-8.5 ث */}
      <Sequence from={210} durationInFrames={45}>
        <BigStatement accent="zero" rest={['editing', 'experience.']} />
      </Sequence>

      {/* 4) شاشة منقسمة بزوايا دائرية + كابشن monospace (mr_pynk) 8.5-13 ث */}
      <Sequence from={255} durationInFrames={135}>
        <SplitScreen top={<AbsoluteFill style={{background: '#16161a'}}><SeriesTitle title="SKILL" sub="of the week" /></AbsoluteFill>} bottom={me('mr_pynk style')} />
        <WordCaptions style="pynkMono" words={evenWords('this skill makes motion graphics completely free', 0.1, 0.5)} />
      </Sequence>
      {/* وميض أبيض فوق نقطة القطع */}
      <Sequence from={384} durationInFrames={12}><FlashTransition /></Sequence>

      {/* 5) عربي: حد ضبابي + عنوان قسم + كابشن عربي/إنجليزي (abdallah) 13-15.5 ث */}
      <Sequence from={390} durationInFrames={75}>
        <SplitScreen edge="blur" ratio={0.45}
          top={<AbsoluteFill style={{background: '#fff', alignItems: 'center', paddingTop: 140}}>
            <div style={{fontFamily: fonts.arabic, fontWeight: 800, fontSize: 110, color: '#111', direction: 'rtl'}}>أدوات المونتاج</div>
            <div style={{fontFamily: fonts.sans, fontWeight: 700, fontSize: 28, letterSpacing: 6, color: '#888'}}>THE EDITING STACK</div>
          </AbsoluteFill>}
          bottom={me('abdallah style')} />
        <WordCaptions style="arabicBilingual" words={evenWords('كيف تسوي Reels باستخدام Claude', 0.2, 0.42)} />
      </Sequence>

      {/* 6) بطاقة Prompt مرقمة تُكتب حرفًا حرفًا 15.5-18 ث */}
      <Sequence from={465} durationInFrames={75}>
        <AbsoluteFill style={{background: '#0b0b0b'}} />
        <PromptCard n={2} label="your taste" text="Study each reel frame by frame: pacing, captions, colors." highlight="Take inspiration, but don't copy." />
      </Sequence>

      {/* 7) قبل/بعد + كلمة عملاقة متوهجة (raw.to.reel) 18-21.5 ث */}
      <Sequence from={540} durationInFrames={105}>
        <StripeCurtain />
        <BeforeAfter before={<Footage src={mySrc} zoom={false} tint="#555" />} after={<AbsoluteFill>{me('')}<WordCaptions style="glowBig" maxWidth={480} words={evenWords('days offers strategy win', 0.2, 0.7)} /></AbsoluteFill>} top={520} />
      </Sequence>

      {/* 8) CTA بكلمة واحدة 21.5-24 ث */}
      <Sequence from={645} durationInFrames={75}>
        {me('CTA')}
        <CTA word="EDIT" line="اكتب في التعليقات" rtl />
      </Sequence>
    </AbsoluteFill>
  );
};
