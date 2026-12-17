from pathlib import Path
import numpy as np,json,shutil,os
from PIL import Image,ImageOps
dest=Path(os.getenv("DEST","../rooms/.sites-checkout/dist"))
(dest/'small').mkdir(exist_ok=True)
for k in json.load(open('data.json'))['designs']:
 key=k['key'];a=np.asarray(Image.open('out/'+key+'0.png'))
 # Indexed region and UV maps must use discrete samples.
 for size,sub in [(232,'small'),(112,'small/icon')]:
  i=((np.arange(size)+.5)*len(a)/size).astype(int)
  p=dest/sub;p.mkdir(exist_ok=True)
  Image.fromarray(a[i[:,None],i]).save(p/(key+'0.png'),optimize=True)
for file in Path('mobile').glob('*.glb'):shutil.copy(file,dest/'small'/file.name)
for label,w,h in [('wide',360,267),('tall',267,360)]:ImageOps.fit(Image.open('coast.png').convert('RGB'),(w,h)).save(dest/('coast-'+label+'.jpg'),quality=83,optimize=True)

# A missing filmstrip map triggers a full-resolution retry in the viewer.
for row in json.load(open('data.json'))['designs']:
 name=row['key']
 for prefix,suffix in [('small/icon/','0.png'),('small/','0.png'),('','.glb'),('','0.png'),('','1.png'),('','2.png')]+([('small/','.glb')] if row['family']=='rococo' else []):
  asset=dest/(prefix+name+suffix)
  if not asset.is_file() or not asset.stat().st_size:raise FileNotFoundError(asset)
