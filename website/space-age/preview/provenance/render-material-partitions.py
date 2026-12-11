from pathlib import Path
import sys,json,math,hashlib,io,base64,ast
import numpy as np,trimesh
from PIL import Image
from shapely import wkt,affinity,contains_xy,prepare
H=Path('/Users/os/Documents/Codex/2026-11-18/new-realtime-voice-chat/output/space-age-refresh-2026-12-10/meshy-functional-v4')
sys.path.insert(0,str(H));from source_mesh import prior as b
SID=sys.argv[1];root=Path(next(r for r in json.loads((H/'CURRENT-COLLECTION.json').read_text())['rows']if r['id']==SID)['root'])
record=json.loads((root/'traces'/f'{SID}.json').read_text());original=json.loads((H.parent/'height-architecture-v3/traces'/f'{SID}.json').read_text())
b.OUT=root/'parts';b.ROWS={SID:record};b.shape=lambda r,k:wkt.loads(r[k+'_wkt']);b.deliver=b.delivery
# Register the original color courses to the current photo opening. No geometry changes.
s=float(record.get('mesh_source',{}).get('whole_source_uniform_factor',1.))
oldcenter=np.array(wkt.loads(original['sight_wkt']).bounds).reshape(2,2).mean(0)
newcenter=np.array(wkt.loads(record['sight_wkt']).bounds).reshape(2,2).mean(0)
shift=newcenter-oldcenter*s
palette=[original['base_color']];regions=[]
for row in original['layers']+original['accents']:
 c=row['color']
 if c not in palette:palette.append(c)
 g=wkt.loads(row.get('out_wkt',row.get('shape_wkt')))
 if row.get('cut_wkt'):g=g.difference(wkt.loads(row['cut_wkt']))
 g=affinity.translate(affinity.scale(g,s,s,origin=(0,0)),*shift);prepare(g);regions.append((g,palette.index(c)))
def colored(mesh):
 xy=mesh.triangles_center[:,:2]*[1,-1];ids=np.zeros(len(mesh.faces),int)
 for g,i in regions:ids[contains_xy(g,xy[:,0],xy[:,1])]=i
 for i,c in enumerate(palette):
  keep=np.flatnonzero(ids==i)
  if len(keep):yield trimesh.Trimesh(mesh.vertices.copy(),mesh.faces[keep].copy(),process=False),c
record['palette']=palette
sys.path.insert(0,'/Users/os/repos/baroque-instax-frames/source')
from frame_lightweight_mesh_preview import renderer,Sink
E,helpers=renderer();E['BG']=np.array([.963,.952,.925]);OUT=root/'views'
PHOTO=Path('/Users/os/repos/baroque-instax-frames/assets/brand/simulated-coastal-photo.png')
VIEWS={'Front':(0,0),'Oblique':(.48,-.18),'Opposed':(.48,.45),'Low':(1.13,0),'Rear':(math.pi,0)}
source=(H/'render_collection.py').read_text();tree=ast.parse(source)
defs=[source.splitlines(keepends=True)[n.lineno-1:n.end_lineno]for n in tree.body if isinstance(n,ast.FunctionDef)and n.name in ['color','pose','render']]
text=''.join(''.join(d)+'\n'for d in defs)
old="""for m,col in zip(b.c.f.read(b.OUT/f'{sid}-{part}.3mf'),colors[part]):
   m.apply_translation([0,0,shift]);parts.append((m,color(col)))"""
new="""for mi,m in enumerate(b.c.f.read(b.OUT/f'{sid}-{part}.3mf')):
   direct=[record['base_color']]+[r['color']for r in record['layers']]
   colored_parts=([(m,direct[mi])]if SID in ['R05','R10']else list(colored(m)))if part=='Front'else[(m,'#343a36'if part=='Back'else'#555b51')]
   for m,col in colored_parts:
    m.apply_translation([0,0,shift]);parts.append((m,color(col)))"""
assert old in text;text=text.replace(old,new)
text=text.replace("image.save(dest,quality=91)","buffer=io.BytesIO();image.save(buffer,format='JPEG',quality=91)")
text=text.replace("print(sid,view,flush=True);return result","return dict(view=view,data=base64.b64encode(buffer.getvalue()).decode(),sha256=hashlib.sha256(buffer.getvalue()).hexdigest(),camera=result['camera_matrix'],bounds=result['world_bounds'])")
text=text.replace("b.c.f.sha(dest)","hashlib.sha256(buffer.getvalue()).hexdigest()")
__file__=str(H/'render_collection.py')
exec(compile(text,'palette-preview-renderer','exec'))
names=sys.argv[2].split(',')
results=[render(SID,name)for name in names]
print(json.dumps(dict(id=SID,palette=palette,color_transform=dict(scale=s,translation=shift.tolist()),views=results,geometry_sha256=json.loads((b.OUT/f'{SID}-PAIR.json').read_text())['files']['Front']['sha256']),separators=(',',':')))
