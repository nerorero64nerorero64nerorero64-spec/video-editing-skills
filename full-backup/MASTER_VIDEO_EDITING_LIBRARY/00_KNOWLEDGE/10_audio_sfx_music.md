# 10 · هندسة الصوت والمؤثرات والموسيقى — الحالة: مُختبَر
المصادر: 10-audio-cleanup-loudness.md، 14-beat-sync-editing.md، قياسات كل المراجع.
## القواعد
- التصدير: **−14 LUFS، −1 dBTP** (السوشيال). مُقاس: IMG_6053 = −14.0 بالضبط.
- سلسلة تنظيف الصوت: highpass 80 → afftdn → EQ → deesser → compressor → loudnorm مرتين (tools/clean-voice.sh مختبر).
- Ducking الموسيقى 6–12 dB تحت الكلام (MusicBed).
- مدى الصوت: سوشيال 9–15 dB (مضغوط)، تريلر 32 dB (ديناميكي). اختر حسب المنصة.
- مؤثر صوتي على كل انتقال (whoosh، hit، pop، riser).
- Dip الموسيقى لحظة قبل كل فصل جديد (Apple)؛ صمت قبل الضربة الأخيرة (Netflix)؛ صمت مع الشعار.
- Beat sync: tools/beats.py (librosa) — لكن المتحدث يُقطع على الكلام لا على الإيقاع.
## التطبيق
tools/clean-voice.sh · tools/beats.py · 05_audio/sfx · config/audio.json · Remotion `Sfx`، `MusicBed`.
