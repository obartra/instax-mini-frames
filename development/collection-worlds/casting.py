from zipfile import ZipFile
from io import BytesIO
import xml.etree.ElementTree as E, numpy as np
with ZipFile('dist/cast.zip') as archive:
 for i,name in enumerate(['Standard/01-Cavity','Checks/S-As-cast','Standard/02-Lid','Standard/03-Bond-and-magnet-guide']):
  with ZipFile(BytesIO(archive.read(name+'.3mf'))) as part:
   mesh=E.fromstring(part.read(next(s for s in part.namelist() if s.endswith('.model'))))
   v=np.array([[float(p.get(c)) for c in 'xyz'] for p in mesh.iterfind('.//{*}vertex')])
   f=np.array([[int(p.get(c)) for c in ['v1','v2','v3']] for p in mesh.iterfind('.//{*}triangle')])
   print(i,v.shape,v.min(0),v.max(0))
   assert len(v)<65536 and np.abs(v).max()<327
   with open(f'dist/cast{i}.bin','wb') as output:
    np.array([len(v)],'<u4').tofile(output)
    np.round(v*100).astype('<i2').tofile(output)
    f.astype('<u2').tofile(output)
