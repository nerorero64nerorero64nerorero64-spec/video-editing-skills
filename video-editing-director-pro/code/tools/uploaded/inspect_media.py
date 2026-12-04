import argparse, json, subprocess, pathlib
p=argparse.ArgumentParser(); p.add_argument('input'); p.add_argument('--out',default='inspection'); p.add_argument('--samples',type=int,default=8); a=p.parse_args()
if not 1<=a.samples<=100: p.error('samples must be 1–100')
o=pathlib.Path(a.out); o.mkdir(parents=True,exist_ok=True)
meta=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_format','-show_streams','-of','json',a.input])); (o/'metadata.json').write_text(json.dumps(meta,indent=2)); dur=float(meta['format']['duration'])
for i in range(a.samples):
 t=dur*(i+.5)/a.samples
 subprocess.run(['ffmpeg','-v','error','-ss',str(t),'-i',a.input,'-frames:v','1','-vf','scale=720:720:force_original_aspect_ratio=decrease','-y',str(o/f'{i:02d}_{t:.2f}s.jpg')],check=True)
print(f'{dur:.2f}s; inspection saved in {o}')
