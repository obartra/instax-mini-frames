import json,shutil,sys,re
from pathlib import Path
work,studio=map(Path,sys.argv[1:]);out=Path('dist/atlas');out.mkdir(exist_ok=True)
def copy(a,b):shutil.copyfile(a,out/b)
names=['space-age','greco-roman','mediterranean-balconies','brutalist','rococo','kumiko']
models=json.loads((studio/'manifest.json').read_text())['frames']
art=work/'development/frame-studio/rooms'
for i,n in enumerate([0,2,3,5,1,4]):
 for fmt in ['set','tall']:
  copy(art/(f'{fmt}{n}.webp' if n else 'hours/'+('orbit' if fmt=='set' else 'tall')+'-day.webp'),f'{i}-{fmt}.webp')
for p in (art/'hours/work').glob('*.webp'):
 if '-entry' not in p.name:copy(p,p.name)
for p in ['Notices.txt','CC0.txt']:copy(studio/p,p)
copy(work/'LICENSE','LICENSE.txt')
for k in ['draco_decoder.wasm','draco_wasm_wrapper.js']:
 copy(Path('../node_modules/three/examples/jsm/libs/draco/gltf')/k,k)
data=[]
for i,name in enumerate(names):
 rows=[]
 for f in models:
  if not f['key'].startswith(name+'-'):continue
  key=f['key']
  if i:copy(studio/(key+'.glb'),key+'.glb')
  rows.append(dict(title=f['title'],key=key,photo=f['photo'],room=key[-3:] if i==2 else name))
 data.append(dict(id=name,items=rows))
(out/'six.json').write_text(json.dumps(data,ensure_ascii=False))
print([(w['id'],len(w['items'])) for w in data])
