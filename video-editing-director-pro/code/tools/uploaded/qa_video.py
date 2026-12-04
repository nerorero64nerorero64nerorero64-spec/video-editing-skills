#!/usr/bin/env python3
"""qa_video.py — فحص جودة آلي قبل التسليم (مستوحى من مهارة video-qa، MIT؛ الكود مكتوب من جديد).
الاستعمال:
  python3 qa_video.py final.mp4 [--w 1080 --h 1920 --fps 30 --dur 25 --max-mb 50 --lufs -14 --sheet sheet.jpg]
يطبع تقرير PASS/WARN/FAIL ويخرج بكود 1 لو فيه FAIL.
الفحوص: الأبعاد، fps ثابت، yuv420p، H.264+AAC، faststart، المدة، الحجم، الصوت (LUFS و True Peak)،
إطارات سوداء ≥0.5ث، صمت ≥1.5ث، تجمّد ≥2ث، ولوحة لقطات (contact sheet) لتفقدها بالعين.
"""
import argparse, json, re, subprocess, sys

def run(cmd):
    return subprocess.run(cmd, stdin=subprocess.DEVNULL, capture_output=True, text=True)

def probe(path):
    r = run(['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', path])
    if r.returncode: sys.exit(f'FAIL: ffprobe لم يفتح الملف: {r.stderr.strip()}')
    return json.loads(r.stdout)

def ffstats(path, vf=None, af=None):
    cmd = ['ffmpeg', '-hide_banner', '-nostats', '-i', path]
    cmd += (['-vf', vf, '-an'] if vf else ['-af', af, '-vn'])
    return run(cmd + ['-f', 'null', '-']).stderr

def main():
    a = argparse.ArgumentParser()
    a.add_argument('path'); a.add_argument('--w', type=int); a.add_argument('--h', type=int)
    a.add_argument('--fps', type=float); a.add_argument('--dur', type=float); a.add_argument('--max-mb', type=float)
    a.add_argument('--lufs', type=float, default=-14.0); a.add_argument('--sheet')
    a.add_argument('--allow-silence', action='store_true', help='للفيديو الصامت عمداً أو النهاية الصامتة')
    o = a.parse_args()
    res = []
    add = lambda lvl, name, msg: res.append((lvl, name, msg))

    info = probe(o.path)
    v = next((s for s in info['streams'] if s['codec_type'] == 'video'), None)
    au = next((s for s in info['streams'] if s['codec_type'] == 'audio'), None)
    dur = float(info['format'].get('duration', 0)); mb = int(info['format']['size']) / 1e6
    if not v: add('FAIL', 'video', 'لا يوجد مسار فيديو'); v = {}
    w, h = v.get('width', 0), v.get('height', 0)
    add('FAIL' if (w % 2 or h % 2) else 'PASS', 'dims', f'{w}x{h}')
    if o.w and (w, h) != (o.w, o.h): add('FAIL', 'dims-target', f'المطلوب {o.w}x{o.h}')
    num, den = map(int, v.get('r_frame_rate', '0/1').split('/')); rf = num / den if den else 0
    an, ad = map(int, v.get('avg_frame_rate', '0/1').split('/')); af_ = an / ad if ad else 0
    add('WARN' if abs(rf - af_) > 0.05 else 'PASS', 'fps', f'r={rf:.3f} avg={af_:.3f}' + (' (VFR محتمل: -fps_mode cfr)' if abs(rf - af_) > 0.05 else ''))
    if o.fps and abs(rf - o.fps) > 0.01: add('FAIL', 'fps-target', f'المطلوب {o.fps}')
    add('PASS' if v.get('pix_fmt') == 'yuv420p' else 'FAIL', 'pix_fmt', str(v.get('pix_fmt')))
    add('PASS' if v.get('codec_name') == 'h264' else 'WARN', 'vcodec', str(v.get('codec_name')))
    if not au: add('WARN' if o.allow_silence else 'FAIL', 'audio', 'لا يوجد مسار صوت')
    else: add('PASS' if au['codec_name'] == 'aac' else 'WARN', 'acodec', f"{au['codec_name']} {au.get('sample_rate')}Hz")
    with open(o.path, 'rb') as f: head = f.read(1 << 20)
    moov, mdat = head.find(b'moov'), head.find(b'mdat')
    add('PASS' if moov != -1 and (mdat == -1 or moov < mdat) else 'WARN', 'faststart', 'moov في البداية' if moov != -1 and (mdat == -1 or moov < mdat) else 'أضف -movflags +faststart')
    if o.dur: add('PASS' if abs(dur - o.dur) <= 1 else 'FAIL', 'duration', f'{dur:.2f}s (المطلوب {o.dur})')
    else: add('PASS', 'duration', f'{dur:.2f}s')
    if o.max_mb: add('PASS' if mb <= o.max_mb else 'FAIL', 'size', f'{mb:.1f}MB ≤ {o.max_mb}')
    else: add('PASS', 'size', f'{mb:.1f}MB')

    if au:
        e = ffstats(o.path, af='ebur128=peak=true')
        I = re.findall(r'I:\s+(-?[\d.]+) LUFS', e); TP = re.findall(r'Peak:\s+(-?[\d.]+) dBFS', e)
        if I:
            li = float(I[-1]); tp = float(TP[-1]) if TP else 0
            add('PASS' if abs(li - o.lufs) <= 1 else 'FAIL', 'loudness', f'{li} LUFS (الهدف {o.lufs}±1)')
            add('PASS' if tp <= -1 else 'FAIL', 'true-peak', f'{tp} dBTP (≤ -1)')
        s = ffstats(o.path, af='silencedetect=noise=-40dB:d=1.5')
        sil = re.findall(r'silence_start: (-?[\d.]+)', s)
        if sil: add('PASS' if o.allow_silence else 'WARN', 'silence', 'صمت ≥1.5ث عند ' + ', '.join(f'{float(x):.1f}s' for x in sil[:6]))
    b = ffstats(o.path, vf='blackdetect=d=0.5:pix_th=0.10')
    bl = re.findall(r'black_start:([\d.]+) black_end:([\d.]+)', b)
    add('WARN' if bl else 'PASS', 'black', ('أسود: ' + ', '.join(f'{float(x):.1f}-{float(y):.1f}s' for x, y in bl[:6])) if bl else 'لا يوجد')
    fz = ffstats(o.path, vf='freezedetect=n=-60dB:d=2')
    fr = re.findall(r'freeze_start: ([\d.]+)', fz)
    add('WARN' if fr else 'PASS', 'freeze', ('تجمّد عند ' + ', '.join(f'{float(x):.1f}s' for x in fr[:6])) if fr else 'لا يوجد')
    if o.sheet:
        step = max(dur / 20, 0.5)
        r = run(['ffmpeg', '-y', '-v', 'error', '-i', o.path, '-vf', f'fps=1/{step},scale=270:-1,tile=5x4', '-frames:v', '1', o.sheet])
        add('PASS' if r.returncode == 0 else 'WARN', 'sheet', o.sheet + ' (افحصها بعينك: نص خارج الإطار، حواف سوداء، عربي مقطّع)')

    for lvl, name, msg in res: print(f'{lvl:4} {name:12} {msg}')
    fails = sum(l == 'FAIL' for l, *_ in res); warns = sum(l == 'WARN' for l, *_ in res)
    print(f'== {"FAIL" if fails else "PASS"}: {fails} فشل، {warns} تحذير. لم يُفحص آلياً: الإيقاع، صحة المعلومة الطبية، الإملاء، الترخيص.')
    sys.exit(1 if fails else 0)

if __name__ == '__main__':
    main()
