from pathlib import Path
import numpy as np,json,shutil,os
from PIL import Image,ImageOps
dest=Path(os.getenv("DEST","../rooms/.sites-checkout/dist"))
(dest/'small').mkdir(exist_ok=True)
for k in json.load(open('data.json'))['designs']:
 key=k['key'];a=np.asarray(Image.open('out/'+key+'0.png'))
 # Indexed region and UV maps must use discrete samples.
 for size,sub in [(232,'small'),(68,'small/icon')]:
  if size==68 and key not in ['rococo-acanthus-gallery','space-age-R08','brutalist-B01','greco-roman-G04','kumiko-K1','mediterranean-balconies-C03']:continue
  i=((np.arange(size)+.5)*len(a)/size).astype(int)
  p=dest/sub;p.mkdir(exist_ok=True)
  Image.fromarray(a[i[:,None],i]).save(p/(key+'0.png'),optimize=True)
for file in Path('mobile').glob('*.glb'):shutil.copy(file,dest/'small'/file.name)
for label,w,h in [('wide',360,267),('tall',267,360)]:ImageOps.fit(Image.open('coast.png').convert('RGB'),(w,h)).save(dest/('coast-'+label+'.jpg'),quality=83,optimize=True)
