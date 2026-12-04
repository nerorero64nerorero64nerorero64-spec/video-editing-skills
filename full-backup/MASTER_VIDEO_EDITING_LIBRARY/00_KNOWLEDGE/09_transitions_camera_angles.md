# 09 · الانتقالات وحركة الكاميرا والزوايا — الحالة: مُختبَر
المصادر: Shorts (3 transitions+SFX، match cuts، seamless)، Johnny Harris، config/transitions.json.
## الانتقالات
- **Hard cut** هو الافتراضي. الانتقال المرئي له سبب ومؤثر صوتي.
- **Match cut** 3 أنواع: حركة (نفس الاتجاه والسرعة)، شكل (نفس الموضع والحجم — طابق بـ Opacity 50%)، صوت/فعل.
- **Seamless:** القطع داخل ظلام (dark-object wipe) أو داخل ضبابية الحركة (whip)، صورة في اليد تتحول للمشهد.
- Flash أبيض 0.3 ث، blur/RGB split 0.4 ث، zoom punch، whip، glitch — كلها مختبرة.
- خريطة ← اللقطة الحقيقية لنفس المكان = match جغرافي.
## الكاميرا
- push-in بطيء (scale 1→1.18 على 4 ث، ease in-out) للشرح والعاطفة.
- Fly-over للخرائط (scale + position + rotation خفيف + غيوم أمامية).
- بورتريه ثابت للكاميرا ↔ لقطة حركة (Nike).
- الحوار: shot/reverse-shot 1–2 ث (الدحيح).
- تأطير متماثل للفخامة (Apple: أقواس وأعمدة).
## التطبيق
COMMANDS.md (xfade fadewhite/fadeblack/wipes) · Remotion `FlashTransition`، `WhipIn/Out`، `Glitch`، `ZoomPunch`، `Parallax`.

## حواجز أمان لكل تقنية (v1.2.0، من المهارات المرفوعة)
| التقنية | متى | الحاجز |
|---|---|---|
| Cold open | جملة حقيقية قوية | بلا clickbait ولا تغيير معنى |
| J/L cut | كلام متصل أو B-roll | لا تداخل حوار غير مرتبط |
| Punch-in | جملة مفتاحية | 1.05–1.15x فقط إن سمحت الدقة |
| Chapter card | مفهوم جديد | 1–2 ث بلا توقف زائد |
| Lower third | اسم/لقب مُعطى | لا تخترع ألقاباً |
| Cutaway | تغطية jump cut | مصدر حقيقي ذو صلة |
| Sound bridge | انتقال | لا يغطي الكلام |
| End card | ملخص/CTA | لا وعود صحية مختلقة |

## قانون الوصلة وكتالوج الانتقالات (v1.3.0، من media-production-skills MIT + Mixkit)
- **المحور والاتجاه والسرعة والطور:** x يبقى x، لا عكس للاتجاه، سرعة الدخول = سرعة الخروج (Easing poly(n): السرعة n·D/T؛ D_entry = D_exit × T_entry / T_exit)، والقطع في منتصف الحركة.
- اتجاه سائد واحد للفيلم؛ الأعلى = خلاصة، Z للأمام = تعمّق، Z للخلف = وصول.
- الخروج ≈ 75% من الدخول؛ ميزانية 2–3 أنواع انتقال لكل فيلم (واحد أساسي 60–70% + 1–2 لمسة).
- حسب الطاقة: هادئ crossfade ضبابي 15–24 إطاراً · متوسط push 9–15 · عالي zoom-through 5–9.
- ضباب الوصلة: نص 10px، إطار كامل 18–20px.
- **مكتبة مختبرة:** 08_templates/mixkit_inspired/Transitions.tsx = push, pull, whip, whipUp, spin, light (تسريب ضوء/بوكيه), glitch, liquid (مسح سائل R→L), split (3 أعمدة), stripes (شرائط مائلة بألوان البراند). كل لقطة فوق نسخة ضبابية منها فلا حواف سوداء عند التكبير/التدوير. الديمو: 10_demo_videos/mixkit-transitions-titles-demo.mp4.
