"""Sample connected horizontal contours of the same display meshes used in WebGL."""
from pathlib import Path
import numpy as np
import json,sys
from collections import defaultdict
out=Path('dist/paths')
out.mkdir(exist_ok=True)
parts=['back'] if '--back' in sys.argv else [f'{i:02}' for i in range(1,len(json.load(open('dist/frames.json')))+1)]
for i in parts:
    first=.20 if i=='back' else .18
    data=Path(f'dist/{i}.bin').read_bytes()
    count=int.from_bytes(data[:4],'little')
    xyz=np.frombuffer(data,'<i2',count*3,4).reshape(-1,3)/100
    tri=np.frombuffer(data,'<u2',offset=4+count*6).reshape(-1,3)
    lo=xyz[tri,2].min(1)
    hi=xyz[tri,2].max(1)
    bottom,top=lo.min(),hi.max()
    layers=int(np.ceil((top-bottom-first)/.08-1e-7))+1
    rows=[]
    for j in range(layers):
        z=min(top-.003,bottom+first/2 if j==0 else bottom+first-.04+.08*j)+.00001
        t=tri[(lo<z)&(hi>z)]
        links=defaultdict(list)
        for a,b,c in t.tolist():
            edges=[(min(p,q),max(p,q)) for p,q in ((a,b),(b,c),(c,a)) if (xyz[p,2]<z)!=(xyz[q,2]<z)]
            p,q=edges
            links[p].append(q)
            links[q].append(p)
        loops=[]
        while links:
            k=next(iter(links))
            path=[]
            while k in links:
                path.append(k)
                adj=links.pop(k)
                k=next((v for v in adj if v in links),None)
            if len(path)<4: continue
            a,b=xyz[np.array(path+[path[0]])].transpose(1,0,2)
            pts=(a+(b-a)*((z-a[:,2])/(b[:,2]-a[:,2]))[:,None])[:,:2]
            lengths=np.r_[0,np.cumsum(np.linalg.norm(np.diff(pts,axis=0),axis=1))]
            if lengths[-1]>.01:loops.append((lengths[-1],pts,lengths))
        loops.sort(key=lambda v:-v[0])
        assert loops,(i,j,z)
        paths=[]
        for n,(size,pts,d) in enumerate(loops[:5]):
            if n and size<loops[0][0]*.06:break
            samples=np.linspace(0,size,65 if not n else 33)
            points=np.stack([np.interp(samples,d,p) for p in pts.T],axis=1)
            points=np.roll(points[:-1],-np.argmin(points[:-1,0]),axis=0)
            paths.append(np.vstack([points,points[0]]))
        rows.append(paths)
    with open(out/f'{i}.bin','wb') as fp:
        for row in rows:
            fp.write(bytes([len(row)]))
            for path in row:fp.write(np.round(path*100).astype('<i2').tobytes())
    print(i,len(rows))
