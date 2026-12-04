# 13 · تصميم المشاهد والخلفيات والعناصر — الحالة: قواعد + مكونات مختبرة
- خلفية ورقية كريمية #F5F0E6 + بطاقات بيضاء radius 24–36 + ظل ناعم (Ali Abdaal/Vox) — مختبر في EduDemo.
- خلفية داكنة متوهجة بلون هوية (1maro: أخضر؛ Pharmedex: بنفسجي/وردي نيون من الشعار) — `GlowDark`.
- تدرج داكن أسفل الإطار لفصل المتحدث وإفساح مكان للنص (brancmotion).
- فضاء: تدرج radial بنفسجي→أسود + نجوم نقطية + توهج حول الكوكب (EduDemo).
- رسم بياني: خطوط شبكة رمادية فاتحة، خط بيانات أسود سميك يُرسم، تظليل أصفر شفاف 55%.
- واجهات برامج عائمة 3D حول النص = "أنا مونتير" (1maro).
- عناصر مرجعية: StripeCurtain، GlowDark، Card3D، Parallax (09_code/remotion).

## خلفيات متحركة بالكود (v1.8.0، مختبرة: components/MotionBackgrounds.tsx → 10_demo_videos/backgrounds-drawing-demo.mp4)
| الخلفية | التقنية | متى |
|---|---|---|
| MeshGradient | 4 بقع ضخمة blur ≈12% من العرض + mix-blend screen، تدور بدورة 12 ث | إعلان تقني/علامة تجارية، خلف عنوان كبير |
| Aurora | 3 أشرطة linear-gradient مائلة skewY متموجة sin + blur 60 | هادئ/فخم، فواصل فصول |
| DotGrid | 3 طبقات radial-gradient بأحجام وسرعات مختلفة (parallax) + vignette | تقني/بيانات/شرح |
| FloatingCells | دوائر radial-gradient بمواقع random(seed)، الأكبر أقرب: أسرع وأكثر ضبابية | طبي (خلايا/دم)، بوكيه |
| LightRays | repeating-conic-gradient يدور 0.15°/إطار + توهج علوي | كشف منتج، لحظة "الحل" |
| Paper | لون ورق + شبكة + vignette دافئ | سبورة، شرح |
- قواعد: كل قيمة من رقم الإطار + random(seed) (لا Math.random: وميض بين الرندرات)؛ الخلفية أبطأ من المحتوى (دورة 6–20 ث)؛ Grain (feTurbulence، seed كل إطارين، overlay 4–8%) فوق التدرجات يمنع banding بعد ضغط H.264؛ BgIn (تلاشي + scale 1.06→1، 8–12 إطار) عند تبديل الخلفية.
- HTML = Remotion: أي CSS/SVG يعمل في Chromium يصير فيديو؛ تجنب ما يعتمد على الوقت الحقيقي (CSS animation/transition، setTimeout) لأنه لا يتبع رقم الإطار.
