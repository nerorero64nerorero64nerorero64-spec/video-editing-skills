# 12 · الخطوط العربية والإنجليزية والكتابة المتحركة — الحالة: مُختبَر (مع إصلاحات حقيقية)
## العربي — قواعد مختبرة بصرياً
1. خطوط proportional فقط، لا monospace للعربي. وزن 700–800 للكابشن. line-height 1.3–1.4.
2. حرّك **كلمات كاملة** لا حروفاً (الحروف المتصلة تنكسر).
3. `direction: rtl` دائماً؛ الأرقام: عربية هندية (٣) أو لاتينية حسب الجمهور — ثابتة في الفيديو.
4. **الحرق بـ FFmpeg:** فلتر `subtitles` لا يشكّل العربي ← استخدم SRT→ASS + فلتر `ass=...:shaping=complex` + ملف TTF **كامل** (المقتطع من Google يعطي مربعات). FontName في ASS = "Cairo". (COMMANDS.md، مختبر.)
5. في Remotion: woff2 محلية + FontFace (Google Fonts يفشل خلف الـ proxy).
6. بطاقة عرض 940px ≈ 22 حرفاً عربياً بحجم 56px (اختبار EduDemo).
7. ثنائي اللغة: الكلمة العربية كبيرة، المصطلح الإنجليزي أصغر تحتها.
8. **لم يُختبر بعد:** التشكيل (الحركات) والكابشن المتزامن بالصوت باللهجة الليبية (Whisper محجوب هنا).
## الخطوط المتوفرة
عربي: Cairo، Tajawal، IBM Plex Sans Arabic، Readex Pro، Almarai · لاتيني: Inter، Instrument Serif، JetBrains Mono، Anton، Silkscreen (07_fonts).
## الكتابة المتحركة
KineticText: maskUp، scaleSlam، slideSide، stretch · WordCaptions: pynkMono، kevinSerif، arabicBilingual، glowBig · KaraokeCaptions.

## عناوين عربية متحركة (v1.3.0، مختبرة) — 08_templates/mixkit_inspired/ArabicTitles.tsx
BoldLowerThird، SplitLineThird، RhombusTitle، DropTitle، GlitchTitle، AccentBanner.
- حرّك كلمات كاملة لا حروفاً (يكسر اتصال الحروف). الدخول من اليمين.
- **في direction:rtl يصبح flex-start = يمين** (flex-end يرمي النص لليسار: خطأ وقع فعلاً).
- الأرقام داخل نص عربي (رقم واتساب): `direction:ltr` على عنصرها.
- مدة القراءة: ≥1.5 ث لكل عنصر؛ 3 ث + 0.5–0.7 ث لكل كلمة للنص الأطول.
- عنوان صغير فوق عنوان كبير: هامش ≥40px وإلا تداخلا (DropTitle).
