#!/usr/bin/env python3
"""
كشف الـBPM والضربات (beats) والضربات القوية (onsets) من أي ملف صوت أو فيديو.
الاستخدام:  python3 beats.py music.mp3 [--fps 30] [--out beats.json]
يطبع BPM وأوقات الضربات بالثواني وبالإطارات، ويحفظ JSON تقدر تستخدمه في Remotion أو CapCut.
يحتاج: pip install librosa
"""
import argparse, json, subprocess, tempfile, os
import numpy as np, librosa

ap = argparse.ArgumentParser()
ap.add_argument("src"); ap.add_argument("--fps", type=int, default=30); ap.add_argument("--out", default="beats.json")
a = ap.parse_args()

# أي فيديو/صوت → wav أحادي عبر ffmpeg
tmp = tempfile.NamedTemporaryFile(suffix=".wav", delete=False).name
subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", a.src, "-vn", "-ac", "1", "-ar", "22050", tmp], check=True)
y, sr = librosa.load(tmp, sr=22050); os.remove(tmp)

tempo, beats = librosa.beat.beat_track(y=y, sr=sr, units="time")
bpm = float(np.atleast_1d(tempo)[0])
# الضربات القوية: أعلى 25% من قوة الـonset (مناسبة للقطعات الكبيرة/الفلاش)
env = librosa.onset.onset_strength(y=y, sr=sr)
on = librosa.onset.onset_detect(onset_envelope=env, sr=sr, units="frames")
strong = [float(t) for f, t in zip(on, librosa.frames_to_time(on, sr=sr)) if env[f] >= np.percentile(env[on], 75)] if len(on) else []
# الضربة الأولى في كل "بار" (كل 4 ضربات) = أفضل مكان لقطعة رئيسية
downbeats = [float(b) for b in beats[::4]]

res = {"bpm": round(bpm, 1), "beat_sec": round(60 / bpm, 3) if bpm else None,
       "beats": [round(float(b), 3) for b in beats], "downbeats": [round(b, 3) for b in downbeats],
       "strong_hits": [round(t, 3) for t in strong], "fps": a.fps,
       "beats_frames": [int(round(b * a.fps)) for b in beats], "downbeats_frames": [int(round(b * a.fps)) for b in downbeats],
       "strong_frames": [int(round(t * a.fps)) for t in strong]}
json.dump(res, open(a.out, "w"), indent=1)
print(f"BPM: {res['bpm']}  (ضربة كل {res['beat_sec']} ث)  | ضربات: {len(beats)} | ضربات قوية: {len(strong)}")
print("أول 8 ضربات (ث):", res["beats"][:8])
print("محفوظ في", a.out)
