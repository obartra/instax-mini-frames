"""Pack the six Meshy exports from a supplied directory into mobile assets."""
from pathlib import Path
import io,struct,json,sys
import numpy as np
from PIL import Image
def clip(poly,level,sign):
 result=[]
 for a,b in zip(poly,poly[1:]+poly[:1]):
  inside=(a[1]-level)*sign>=0
  if inside:result.append(a)
  if inside!=((b[1]-level)*sign>=0):
   result.append(a+(b-a)*((level-a[1])/(b[1]-a[1])))
 return result

def courses(pos,norm,uv,idx):
 vertices=np.column_stack((pos,norm,uv)).astype('d')
 tris=vertices[idx.reshape(-1,3)]
 parts=[]
 for low,high in zip(np.linspace(-.21,.415,21)[:-1],np.linspace(-.21,.415,21)[1:]):
  faces=[]
  for tri in tris[(tris[:,:,1].max(1)>low)&(tris[:,:,1].min(1)<high)]:
   poly=clip(clip(list(tri),low,1),high,-1)
   for i in range(2,len(poly)):faces.extend([poly[0],poly[i-1],poly[i]])
  parts.append(np.array(faces))
 data,indices=np.unique(np.vstack(parts).round(6),axis=0,return_inverse=True)
 assert len(data)<65536 and all(len(f)>0 for f in parts)
 return data[:,:3],data[:,3:6],data[:,6:],indices.ravel(),[len(f) for f in parts]

out=Path("dist/garden")
out.mkdir(exist_ok=True)
assets=dict(rock=256,tree=384,peak=640,lantern=512,roof=640,isle=512)
if '--printer' in sys.argv:assets={'printer':768}
if '--cast-printer' in sys.argv:assets={'cast-printer':1024}
if '--tide-printer' in sys.argv:assets={'tide-printer':2048}
for name,size in assets.items():
 with (Path(sys.argv[1])/(name+'.glb')).open('rb') as f:
  f.seek(12)
  n,t=struct.unpack('<II',f.read(8))
  doc=json.loads(f.read(n))
  f.read(8)
  data=f.read()
 def view(i):
  v=doc['bufferViews'][i];a=v.get('byteOffset',0)
  return data[a:a+v['byteLength']]
 def read(i):
  v=doc['accessors'][i]
  return np.frombuffer(view(v['bufferView']),{5126:'<f4',5125:'<u4',5123:'<u2'}[v['componentType']],offset=v.get('byteOffset',0)).reshape(v['count'],-1)
 section,=doc['meshes'][0]['primitives']
 a=section['attributes']
 pos,norm,uv=[read(a[k]) for k in ['POSITION','NORMAL','TEXCOORD_0']]
 idx=read(section['indices'])
 assert idx.max()<len(pos)<65536 and abs(pos).max()<1.0001
 mat=doc['materials'][section['material']]['pbrMetallicRoughness']
 image=doc['images'][doc['textures'][mat['baseColorTexture']['index']]['source']]
 im=Image.open(io.BytesIO(view(image['bufferView'])))
 # Remove the generated pavilion's lower room. The workshop owns its joinery.
 triangles=idx.reshape(-1,3)
 if name in ('printer','cast-printer'):
  from printer_repair import trim
  pos,norm,uv,idx=trim(name,pos,norm,uv,idx)
  triangles=idx.reshape(-1,3)
 if name=='cast-printer':
  # Seat the generated upper plate below the live bed at y=.1775. Leave roof and feed guide fixed.
  pos=pos.copy()
  pos[:,1]=np.interp(pos[:,1],[-1,-.952,-.455,.56,1],[-1,-.952,-.543,.56,1])
 if name=='tide-printer':
  pos=pos.copy()
  pos[:,[0,2]]*=.69
  pos[:,1]=np.interp(pos[:,1],[-.952,-.492,.952],[-.952,-.545,.72])
 if name=='roof':
  idx=triangles[pos[triangles,1].mean(1)>-.196].flatten()
 if name=='tree':
  # Drop flat pink foliage cards. Their centres instead anchor the petal sprays.
  coords=uv[triangles].mean(1)
  sample=np.array(im.convert('RGB'))[(coords[:,1]*(im.height-1)).astype(int),(coords[:,0]*(im.width-1)).astype(int)]
  y=pos[triangles,1].mean(1)
  area=np.linalg.norm(np.cross(pos[triangles[:,1]]-pos[triangles[:,0]],pos[triangles[:,2]]-pos[triangles[:,0]]),axis=1)
  petals=(y>-.117)&((sample[:,0]>133)&(sample[:,2]>80)|(area>.0028))
  centres=pos[triangles[petals]].mean(1)
  np.rint(centres*32767).astype('<i2').tofile(out/'buds.bin')
  # Weld UV seams for connectivity only. Discard isolated single-card
  # remnants left behind when the surrounding foliage was removed.
  from scipy.sparse import coo_matrix
  from scipy.sparse.csgraph import connected_components
  kept=triangles[~petals]
  _,keys=np.unique((np.rint(pos*32767)/32767).round(3),axis=0,return_inverse=True)
  a=keys.ravel()[kept]
  graph=coo_matrix((np.ones(a.size),(a.ravel(),np.roll(a,1,axis=1).ravel())),shape=(keys.max()+1,)*2)
  _,labels=connected_components(graph,directed=False)
  component=labels[a[:,0]]
  idx=kept[np.bincount(component)[component]>10].flatten()
 if name=='peak':
  pos=pos.copy()
  pos[:,1]-=np.maximum(0,(np.abs(pos[:,0])-.33)*6)**2*.25
 idx,reverse=np.unique(idx.ravel(),return_inverse=True)
 pos,norm,uv=pos[idx],norm[idx],uv[idx]
 idx=reverse.ravel()
 if name in ('peak','rock','lantern','tree','printer','cast-printer','tide-printer'):
  folder=Path(sys.argv[1])
  np.savez(folder/(name+'-mesh.npz'),pos=pos,norm=norm,uv=uv,idx=idx)
  reduced=folder/(name+'-small.npz')
  if name in ('printer','cast-printer','tide-printer') and not reduced.exists():continue
  if reduced.exists():
   mesh=np.load(reduced)
   pos,norm,uv,idx=(mesh[k] for k in ('pos','norm','uv','idx'))
 if name=='printer':
  from printer_repair import cedar_normals
  pos,norm,uv,idx=cedar_normals(pos,norm,uv,idx)
 if name=='roof':pos,norm,uv,idx,ranges=courses(pos,norm,uv,idx)
 im.thumbnail((size,size),Image.Resampling.LANCZOS)
 with (out/(name+'.bin')).open('wb') as buf:
  buf.write(struct.pack('<II',len(pos),len(idx)))
  buf.write(np.rint(pos*32767).astype('<i2').tobytes())
  buf.write(np.rint(norm*127).astype('i1').tobytes())
  if len(pos)%2:buf.write(b'\0')
  buf.write(np.rint(uv*65535).astype('<u2').tobytes())
  buf.write(idx.astype('<u2').tobytes())
  if name=="roof":buf.write(struct.pack("<20H",*ranges))
  im.save(buf,'WEBP',quality=88 if name=='tide-printer' else 74,method=5)
  print(name,len(pos),len(idx)//3,np.round(pos.min(0),3),np.round(pos.max(0),3),buf.tell())
