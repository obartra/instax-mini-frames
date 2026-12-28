# Run with the standard Back.3mf from development/shared-backs.
import numpy as np,zipfile,re,sys,hashlib
data=open(sys.argv[1],'rb').read()
assert hashlib.sha1(b'blob '+str(len(data)).encode()+b'\0'+data).hexdigest()=='cd3f3fa062f45fe107459f2d62990dc45dfaa7bb'
x=zipfile.ZipFile(sys.argv[1]).read('3D/3dmodel.model')
a=np.array(re.findall(rb'<vertex x="([^"]+)" y="([^"]+)" z="([^"]+)"',x),float)
f=np.array(re.findall(rb'<triangle v1="(\d+)" v2="(\d+)" v3="(\d+)"',x),int)
with open('dist/back.bin','wb') as out:
 np.array([len(a)],'<u4').tofile(out)
 np.round(a*100).astype('<i2').tofile(out)
 f.astype('<u2').tofile(out)
