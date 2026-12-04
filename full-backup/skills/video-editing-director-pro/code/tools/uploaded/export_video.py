import argparse,json,subprocess,pathlib,tempfile,os
p=argparse.ArgumentParser(); p.add_argument('input'); p.add_argument('output'); p.add_argument('--aspect',choices=['portrait','landscape','square'],default='landscape'); p.add_argument('--target-mb',type=float); p.add_argument('--denoise',action='store_true'); p.add_argument('--preset',choices=['fast','medium','slow'],default='slow'); a=p.parse_args()
src=pathlib.Path(a.input).resolve(); dst=pathlib.Path(a.output).resolve()
if src==dst or dst.exists(): p.error('output must be new')
meta=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_format','-show_streams','-of','json',str(src)])); dur=float(meta['format']['duration']); hasaudio=any(s['codec_type']=='audio' for s in meta['streams']); w,h={'landscape':(1920,1080),'portrait':(1080,1920),'square':(1080,1080)}[a.aspect]; dst.parent.mkdir(parents=True,exist_ok=True)
cmd=['ffmpeg','-v','error','-i',str(src),'-map','0:v:0','-vf',f'scale={w}:{h}:force_original_aspect_ratio=decrease:force_divisible_by=2,pad={w}:{h}:(ow-iw)/2:(oh-ih)/2,setsar=1','-c:v','libx264','-preset',a.preset,'-pix_fmt','yuv420p']; audio=[]
if hasaudio: audio=['-map','0:a:0','-af','highpass=f=65,'+('afftdn=nr=6,' if a.denoise else '')+'loudnorm=I=-16:TP=-1.5:LRA=11','-ar','48000','-c:a','aac','-b:a','128k']
end=['-movflags','+faststart',str(dst)]
if a.target_mb is not None:
 kbps=int(a.target_mb*8000*.96/dur)-(128 if hasaudio else 0)
 if kbps<150: p.error('target too small for this duration')
 with tempfile.TemporaryDirectory() as td:
  log=str(pathlib.Path(td)/'pass'); common=cmd+['-b:v',f'{kbps}k','-passlogfile',log]; subprocess.run(common+['-pass','1','-an','-f','null',os.devnull],check=True); subprocess.run(common+['-pass','2']+audio+end,check=True)
else: subprocess.run(cmd+['-crf','23']+audio+end,check=True)
print(json.dumps({'output':str(dst),'size_mb':round(dst.stat().st_size/1e6,2),'duration_source_s':dur,'dimensions':[w,h]},indent=2))
