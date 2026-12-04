# سير العمل الإنتاجي (فريق إنتاج كامل في 9 خطوات)
1. **التحليل (المخرج):** الهدف، الجمهور، المنصة، المدة، المادة المتاحة. شاهد/حلل المادة: `ffprobe`، scene detect، loudnorm (COMMANDS.md).
2. **اختيار الأسلوب:** style-selection.md.
3. **السيناريو والمشاهد:** جدول: الوقت | الصورة | النص على الشاشة | الصوت/SFX | المصدر (إلزامي للطبي). خطاف 0–3 ث، منحنى إيقاع (أبطأ ← تسارع ← ختام هادئ).
4. **الكاميرا والانتقالات:** 09_transitions_camera_angles.md — hard cut افتراضي، كل انتقال مرئي بسبب + SFX.
5. **الألوان والخطوط:** 11_color_lighting.md + 12_typography (العربي: Cairo/Tajawal 700–800، RTL، كلمات كاملة).
6. **الصوت:** clean-voice.sh للكلام، ducking 6–12 dB، SFX على الانتقالات، −14 LUFS.
7. **الموشن والمؤثرات:** مكونات Remotion في code/remotion-components، presets في code/motion_presets.json.
8. **التنفيذ:** Remotion للموشن والقوالب (templates/)، FFmpeg للقص/اللون/الصوت/التصدير (code/tools/export-social.sh).
9. **المراجعة:** qa-checklist.md — لا تسليم قبل اجتيازها.
