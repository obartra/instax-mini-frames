import json,numpy as np,struct,sys
from pathlib import Path
root=Path(sys.argv[1] if len(sys.argv)>1 else 'dist/greco')
catalog=json.loads((root/'catalogue.json').read_text())
buf=(root/'frames.bin').read_bytes()
assert len(catalog)==8
pos=tri=0
for i,item in enumerate(catalog):
 x,y,z,w,h=item['photo']
 sx,sy=item['stock']
 for back in (False,True):
  n,k=struct.unpack_from('<II',buf,pos)
  v=np.frombuffer(buf,'<i2',3*n,pos+8).reshape((-1,3))*.004
  f=np.frombuffer(buf,'<u2',k,pos+8+6*n).reshape((-1,3))
  assert f.max()<n
  pos+=8+6*n+2*k;tri+=k//3
  if back:
   center=(v.min(0)+v.max(0))*.5
   assert max(abs(center[:2]-[x+sx,y+sy]))<.12
   assert np.allclose([v[:,2].min(),v[:,2].max()],[-6.4,1.6],atol=.02)
  else:assert abs(v[:,2].min())<.025
  # Raster the actual photo opening, including the relief ribs inside G03.
  t=v[f]
  e=np.roll(t,-1,axis=1)-t
  a=np.cross(e[:,0],e[:,1])
  good=(a[:,2]>1e-9)&(t[:,:,2].max(axis=1)>z)
  t=t[good];e=e[good]
  def visible(px,py):
   d=e[:,:,1]*(px-t[:,:,0])-e[:,:,0]*(py-t[:,:,1])
   return not np.any(np.max(d,axis=1)<=0)
  assert visible(x,y)
  visible_count=sum(visible(x+j*w/11,y+l*h/11)for j in range(-5,6)for l in range(-5,6))
  print(item['key'],'back' if back else 'front',visible_count,'of 121 unobstructed')
  assert visible_count>66
print(len(buf),'bytes',tri,'triangles')
assert tri<=150000 and pos==len(buf)
