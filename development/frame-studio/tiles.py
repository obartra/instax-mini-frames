"""Rebuild Studio tile geometry, recipes and planner masks from the numbered kits."""
from pathlib import Path
import os,json,sys,tempfile,subprocess,zipfile
here=Path(__file__).resolve().parent
os.environ['FRAME_ROOT']=str(here.parents[1])
sys.path.insert(0,str(here.parents[1]/'tools'))
from shared_palette import COLORS,TILE_FINISH
from assemble import build,reduce,np,parse
colors=dict(white='Warm ivory',yellow='Harvest gold',walnut='Dark brown',pine='Honey wood',ochre='Honey wood',stone='Stone gray',cobalt='Cobalt',black='Charcoal',brick='Terracotta',terracotta='Terracotta',umber='Terracotta')
with tempfile.TemporaryDirectory() as tmp:
 os.chdir(tmp)
 for name in ('out','cache','draco'):Path(name).mkdir()
 orig=json.JSONDecoder().raw_decode(zipfile.ZipFile(here/'review-assets/catalog.zip').read('out/index.html').decode().split('const data=')[1])[0]
 orig['colors'].update({k:COLORS[k] for k in TILE_FINISH.values()})
 orig['designs']=[r for r in orig['designs'] if r['family']=='mediterranean-balconies']
 catalog={}
 for row in orig['designs']:
  key=row['key']
  path=next((here.parent/row['family']).glob(key[-2:]+'-*'))
  parts=json.loads((path/'assembly.json').read_text())['parts']
  recipes={'Back':'terracotta',**{p['part']:p['color'] for p in parts}}
  records=[];row['recipe']={};spools=[]
  for part,raw in sorted(recipes.items()):
   src=here.parent/'shared-backs/standard/Back.3mf' if part=='Back' else path/(part+'.3mf')
   bands=[x.split(' to ') for x in raw.split(', then ')]
   levels=[float(x[1].split()[0]) for x in bands[:-1]]
   inks=[TILE_FINISH[key[-3:]] if x[0]=='yellow' else colors[x[0]] for x in bands]
   row['recipe'][part]=inks[0]+''.join(f', then {c} after layer {round((h-.2)/.12)+1}' for c,h in zip(inks[1:],levels))
   spools.extend(inks)
   v,f=next(parse(src.read_bytes()))
   v,f=reduce(v,f,.028,levels)
   file=part+'.npz';np.savez(file,v=v,f=f)
   records.append(dict(role=part,file3d=file,colors=inks,levels=levels))
  row['spools']=list(dict.fromkeys(spools))
  Path('cache/'+key+'.qa').write_text(json.dumps(records))
  build(row)
  scene=json.loads(Path('cache/'+key+'.scene').read_text())
  catalog[key]=dict(recipe=row['recipe'],spools=row['spools'],groups=scene['groups'],axes=[np.array(p['pose'])[:3,2].round(6).tolist() for p in scene['parts']])
 Path('data.json').write_text(json.dumps(orig))
 for cmd in ('pack.mjs','draco.mjs'):subprocess.run(['node',here/cmd],check=True)
 with zipfile.ZipFile(here/'review-assets/mediterranean.zip','w',8) as z:
  for p in sorted(Path('out').glob('*.png')):z.write(p)
  for p in sorted(Path('draco').glob('*.glb')):z.write(p,'out/'+p.name)
 (here/'rooms/tiles.json').write_text(json.dumps(catalog,indent=1)+'\n')
