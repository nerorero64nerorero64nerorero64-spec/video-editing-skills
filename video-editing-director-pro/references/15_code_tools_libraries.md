# 15 · الأكواد والأدوات والمكتبات — الحالة: مُختبَر في هذه البيئة
- **FFmpeg/ffprobe:** 24 أمراً مختبراً PASS في ../COMMANDS.md (تحليل، سرعة، ألوان، انتقالات، صوت، J/L، كابشن عربي). إعادة الاختبار: `bash 09_code/tests/run.sh`.
- **Remotion 4.0.548** (React 19، TypeScript): 09_code/remotion — 12 ملف مكونات، compositions: Demo، AdDemo، Round3/7/8Demo، EduDemo. الرندر يحتاج `--browser-executable` لكروم headless محلي إن لم يتوفر.
- **Python:** tools/beats.py (librosa)، توليد LUT بـ numpy، fontTools لتثبيت وزن Cairo 800.
- **Bash:** tools/clean-voice.sh، tools/export-social.sh.
- **تحليل مراجع الويب:** tools/browser-video-analyzer.js — يعمل داخل المتصفح (قطعات، طول اللقطات، سطوع/تشبع/دفء، dB، صور اللقطات). حدوده: لا يرى القطع داخل نفس الكادر؛ صوت تيك توك غير قابل للقياس.
- **غير متاح هنا:** Whisper (التفريغ)، تنزيل فيديوهات الويب.
- **مخطط:** @remotion/motion-blur، @remotion/transitions، Blender bpy (للـ3D).

## أدوات v1.2.0 (09_code/tools/uploaded/، مختبرة)
inspect_media.py (metadata + لقطات) · render_timeline.py (قص خشن من JSON) · export_video.py (حجم محدد بمرورين؛ صوته مرور واحد −16 فأعد الصوت بسلسلتنا −14) · rectify_screen.py (OpenCV، يحتاج opencv-python-headless).

## qa_video.py (v1.6.0، مستوحى من video-qa في agents-video-editing-skills، MIT، الكود مكتوب من جديد)
أمر واحد يفحص: الأبعاد الزوجية والهدف، fps ثابت (r مقابل avg)، yuv420p، H.264/AAC، faststart، المدة ±1ث، الحجم، LUFS وTrue Peak، أسود ≥0.5ث، صمت ≥1.5ث، تجمّد ≥2ث، ولوحة لقطات. أول تشغيل على 9 ديموهات المكتبة كشف: 8 بصيغة yuvj420p، 5 تحت −14 LUFS، مدة ديمو Mixkit الحقيقية 27.2ث (كانت مسجلة 24.9ث خطأً). كلها صُلّحت وأعيد فحصها.
