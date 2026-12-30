import numpy as np,oidn as o,sys
from PIL import Image
dev=o.NewDevice();o.CommitDevice(dev)
for i in map(int,sys.argv[1:]):
 im=np.array(Image.open('/tmp/cine/%02d.png'%i),np.float32)/255
 h,w=im.shape[:2];dst=np.zeros_like(im)
 f=o.NewFilter(dev,'RT')
 for name,buf in [('color',im),('output',dst)]:o.SetSharedFilterImage(f,name,buf,o.FORMAT_FLOAT3,w,h)
 o.CommitFilter(f);o.ExecuteFilter(f);o.ReleaseFilter(f)
 assert dst.max()>.55
 Image.fromarray(np.uint8(np.clip(dst*255,0,255))).save('dist/film/%02d.webp'%i,quality=90 if i in [0,60] else 84,method=5)
 print(i,flush=True)
o.ReleaseDevice(dev)
