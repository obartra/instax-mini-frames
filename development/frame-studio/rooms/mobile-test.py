from verify import check
from pathlib import Path
import numpy as np,json
for p in sorted(Path('mobile').glob('*.glb')):
 def mesh(n):
  v=np.fromfile('cache/'+p.stem+'.'+n,'f').reshape(-1,3)
  return v,np.arange(len(v)).reshape(-1,3)
 v,f=mesh('draco');a,b=mesh('mobile')
 print(p.stem,len(f),len(b),Path('draco',p.name).stat().st_size,p.stat().st_size,*check(v,f,a,b),flush=True)
