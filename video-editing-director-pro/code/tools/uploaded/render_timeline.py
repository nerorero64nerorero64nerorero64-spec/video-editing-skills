import argparse,json,subprocess,tempfile,pathlib,math
p=argparse.ArgumentParser(); p.add_argument('input'); p.add_argument('timeline'); p.add_argument('output'); a=p.parse_args()
src=pathlib.Path(a.input).resolve(); dst=pathlib.Path(a.output).resolve()
if src==dst or dst.exists(): p.error('output must be new and distinct from source')
plan=json.loads(pathlib.Path(a.timeline).read_text()); w,h={'landscape':(1920,1080),'portrait':(1080,1920),'square':(1080,1080)}[plan['aspect']]
meta=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_format','-show_streams','-of','json',str(src)])); dur=float(meta['format']['duration']); audio=any(s['codec_type']=='audio' for s in meta['streams']); segments=plan['segments']
if not segments: p.error('no segments')
with tempfile.TemporaryDirectory() as td:
 for i,s in enumerate(segments):
  st,en=float(s['start']),float(s['end'])
  if not (math.isfinite(st) and math.isfinite(en) and 0<=st<en<=dur+.05): p.error(f'invalid segment {i}')
  cmd=['ffmpeg','-v','error','-ss',str(st),'-i',str(src),'-t',str(en-st),'-map','0:v:0']
  if audio: cmd+=['-map','0:a:0','-c:a','aac','-ar','48000','-ac','2','-b:a','128k']
  cmd+=['-vf',f'scale={w}:{h}:force_original_aspect_ratio=decrease:force_divisible_by=2,pad={w}:{h}:(ow-iw)/2:(oh-ih)/2,setsar=1','-c:v','libx264','-preset','fast','-crf','20','-pix_fmt','yuv420p',f'{td}/{i:04d}.mp4']; subprocess.run(cmd,check=True)
 manifest=pathlib.Path(td)/'concat.txt'; manifest.write_text(''.join(f"file {i:04d}.mp4\n" for i in range(len(segments))))
 dst.parent.mkdir(parents=True,exist_ok=True); subprocess.run(['ffmpeg','-v','error','-f','concat','-safe','1','-i',str(manifest),'-c','copy','-movflags','+faststart',str(dst)],check=True)
print(dst)
