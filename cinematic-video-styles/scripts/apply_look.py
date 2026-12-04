import argparse,pathlib,subprocess
base=pathlib.Path(__file__).resolve().parents[1]; p=argparse.ArgumentParser(); p.add_argument('input'); p.add_argument('output'); p.add_argument('--style',choices=sorted(x.stem for x in (base/'luts').glob('*.cube')),default='medical-clean'); a=p.parse_args()
src=pathlib.Path(a.input).resolve(); dst=pathlib.Path(a.output).resolve()
if src==dst or dst.exists(): p.error('output must be new')
dst.parent.mkdir(parents=True,exist_ok=True)
subprocess.run(['ffmpeg','-v','error','-i',str(src),'-vf',f'lut3d=file=luts/{a.style}.cube:interp=tetrahedral','-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-c:a','aac','-b:a','128k','-movflags','+faststart',str(dst)],cwd=base,check=True)
print(dst)
