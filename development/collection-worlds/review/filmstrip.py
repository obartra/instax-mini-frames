"""One timestamped sample per two seconds. Keep the original recording alongside."""
from pathlib import Path
from PIL import Image,ImageDraw
import base64, io, subprocess, sys
from imageio_ffmpeg import get_ffmpeg_exe

root=Path(sys.argv[1])
video,=root.glob('*.webm')
cmd=[get_ffmpeg_exe(),'-loglevel','error','-i',str(video),'-vf','fps=1/2,scale=140:303','-pix_fmt','rgb24','-f','rawvideo','-']
with subprocess.Popen(cmd,stdout=subprocess.PIPE) as proc:
    n=0
    while True:
        buf=proc.stdout.read(140*303*3)
        if not buf:break
        if n%24==0:
            sheet=Image.new('RGB',(840,4*326),'#191919')
            draw=ImageDraw.Draw(sheet)
        x,y=(n%6)*140,(n%24//6)*326
        sheet.paste(Image.frombytes('RGB',(140,303),buf),(x,y))
        draw.text((x+6,y+305),f'{2*n//60:02d}:{2*n%60:02d}')
        n+=1
        if n%24==0:
            sheet.save(root/f'strip-{(n-1)//24:03d}.jpg',quality=90)
    if n%24:sheet.crop((0,0,840,y+326)).save(root/f'strip-{(n-1)//24:03d}.jpg',quality=90)
    assert proc.wait()==0 and n>0
for f in sorted(root.glob('strip-*.jpg')):
    im=Image.open(f)
    im.thumbnail((600,960))
    b=io.BytesIO()
    im.save(b,'JPEG',quality=65)
    print('PREVIEW',f.stem,base64.b64encode(b.getvalue()).decode(),flush=True)
