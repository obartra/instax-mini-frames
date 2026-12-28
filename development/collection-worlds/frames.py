import numpy as np,fast_simplification as fs,zipfile,re,sys
for i in sys.argv[1:]:
 b=zipfile.ZipFile('/tmp/'+i+'.zip').read('3D/3dmodel.model')
 v=np.array(re.findall(rb'<vertex x="([^"]+)" y="([^"]+)" z="([^"]+)"',b),float)
 f=np.array(re.findall(rb'<triangle v1="(\d+)" v2="(\d+)" v3="(\d+)"',b),np.int32)
 print(i,v.min(0),v.max(0),v[v[:,2]>v[:,2].max()*.8].mean(0),flush=True)
 p,q=fs.simplify(v,f,target_count=12500,agg=5)
 with open('dist/'+i+'.bin','wb') as out:
  np.array([len(p)],'<u4').tofile(out)
  np.round(p*100).astype('<i2').tofile(out)
  q.astype('<u2').tofile(out)
