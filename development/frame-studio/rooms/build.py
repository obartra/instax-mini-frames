from pathlib import Path
import json,shutil,os,re,subprocess
from casting import prepare_casting
import sys
sys.path.insert(0,str(Path('../../tools').resolve()))
from shared_palette import COLORS, TILE_FINISH
src=Path('rooms')
dest=Path(os.getenv('DEST','../rooms/.sites-checkout/dist'))
s=Path('out/index.html').read_text()
s=s.replace("'Terracotta','Honey wood','Harvest gold','Dark brown'", "'Terracotta','Honey wood','Pale yellow','Dark brown','Brick red','White'")
s=s.replace('after layer 3 (0.36 mm)','after layer 32 (2.68 mm)')
s=s.replace('before layer 4.','before layer 33.')
s=s.replace('Separate mat','Integrated mat')
s=s.replace('Print the separate mat and the first three layers of the front in this color.','Use this color for layers 1–32 of the front.')
# The exported geometry keeps its original material IDs. Give Rococo a separate
# white mat in the browser so a warm ivory pin cannot tint it accidentally.
tiles=json.loads((src/'tiles.json').read_text())
def update_catalog(match):
 name,raw=match.groups()
 catalog=json.loads(raw)
 if name=='data':
  catalog['colors'].update({k:COLORS[k] for k in TILE_FINISH.values()})
  catalog['colors']['White']=['#FFFFFF','Matte White','Neutral white for mats and limewashed plaster']
  for frame in catalog['designs']:
   if frame['key'] in tiles:
    for field in ('recipe','spools'):frame[field]=tiles[frame['key']][field]
   if frame['family']=='rococo':
    assert frame['recipe']['Front']=='Antique gold'
    frame['recipe']['Mat']='White'
    frame['recipe']['Back']='White'
    frame['spools']=['Antique gold','White']
  planner=dest.parent/'filaments/index.html'
  if planner.exists():
   production=json.JSONDecoder().raw_decode(planner.read_text().split('const data=',1)[1])[0]
   catalog['presets']=production['presets']
 else:
  for key,asset in catalog.items():
   # Quarter-turn direction of the installed standard back, from kit registration.
   if key in {'brutalist-B02','brutalist-B07','brutalist-B08','greco-roman-G01','rococo-segmental-arch'}:
    asset['reverseBack']=True
   if key in tiles:
    asset['groups']=tiles[key]['groups']
    if key[-3:] in TILE_FINISH:
     asset.setdefault('aliases',{})['Harvest gold']=TILE_FINISH[key[-3:]]
    asset['download']='../downloads/files/'+asset['download'].split('/')[-1].split('?')[0]+'?v=square104c'
   if key.startswith('rococo-'):
    asset['download']='../downloads/files/'+key+'-kit.zip?v=integrated1'
    asset['groups']=[{'Warm ivory':'White','back:Charcoal':'back:White'}.get(g,g) for g in asset['groups']]
 return 'const '+name+'='+json.dumps(catalog)+';'
# The first wall band is now the terracotta edge. Judge contrast against the plaster.
s=s.replace("const wall=tones('Wall')[0]", "const wall=tones('Wall')[1]").replace("r.recipe.Wall.match(pattern)[0]", "r.recipe.Wall.match(pattern)[1]").replace("add(tones('Wall')[0],tones('Wall')[1],'wall trim',.4);","add(tones('Wall')[0],wall,'tile edge',.4);add(wall,tones('Wall')[2],'wall trim',.4);")
s,n=re.subn(r'^const (data|assets)=(.+);$',update_catalog,s,flags=re.M)
assert n==2
s=s.replace("['Antique gold','Warm ivory']","['Antique gold','White']").replace("rococo:['Honey wood','Warm ivory']","rococo:['Honey wood','White']")
s=s.replace("map['Warm ivory']","map[r.recipe.Mat]").replace("const mat=match(r,'Warm ivory')","const mat=match(r,r.recipe.Mat)").replace("const mat=match(x,'Warm ivory')","const mat=match(x,x.recipe.Mat)")
s=s.replace('const escapeText=',"""function migrateMat(key,map){
 if(key.startsWith('rococo-')&&map?.['back:Charcoal']){
  map['back:White']??=map['back:Charcoal'];delete map['back:Charcoal']
 }
 if(key.startsWith('rococo-')&&map?.['Warm ivory']){
  map.White??=map['Warm ivory'];delete map['Warm ivory']
 }
}
for(const [key,map] of Object.entries(state.local))migrateMat(key,map);
const escapeText=""")
s=s.replace("if(location.protocol!=='file:'){const res=await fetch(k+'.glb')","if(location.protocol!=='file:'){const res=await fetch((matchMedia('(max-width:760px),(pointer:coarse)').matches&&k.startsWith('rococo')?'small/':'')+k+'.glb')")
s=s.replace("imageLoad(r.key+view+'.png')","imageLoad((view==='icon'?'small/icon/':view==='small'?'small/':'')+r.key+(typeof view==='string'?0:view)+'.png')")
s=s.replace("const frame=img;","const frame=img;").replace("canvas.setAttribute('aria-label',r.title);","if(!canvas.hasAttribute('aria-hidden'))canvas.setAttribute('aria-label',r.title);")
s=s.replace('for(let i=0;i<p.length;i+=4){','''if(canvas.id==='poster'){
  const mask=new Uint8Array(size*size);for(let i=0;i<mask.length;i++)mask[i]=p[4*i];
  canvas.pick=(x,y)=>meta.groups[mask[y*size+x]-1];canvas.dataset.mask=r.key;
 }
 for(let i=0;i<p.length;i+=4){''')
s=s.replace("variant?.map[name]||match(r,name,part==='Back')","variant?.map[g]||match(r,name,part==='Back')").replace("variant?.map[name]||match(r,name,back)","variant?.map[g]||match(r,name,back)")
s=s.replace("canvas.replaceWith('Preview unavailable')","canvas.title='Preview unavailable'")
s=s.replace('const size=canvas.width=canvas.height=img.width;', 'const size=img.width;if(canvas.width!==size||canvas.height!==size)canvas.width=canvas.height=size;')
s=s.replace(" const [,tex]", " const [,tex]")
s=s.replace("if(!canvas.isConnected||token!==canvas.drawId)return;","if(!canvas.isConnected||token!==canvas.drawId)return;")
s=s.replace('imgCache.size>42','imgCache.size>22')
s=s.replace('ctx.drawImage(frame,0,0)', 'ctx.clearRect(0,0,size,size);ctx.drawImage(frame,0,0)')
s=s.replace("canvas.title='Preview unavailable'", "if(token!==canvas.drawId)return;if(view!==0)return paint(canvas,r,original,variant,0);canvas.title='Preview unavailable'")
# Always show every planner card. The exported catalog also includes a wall view.
s=s.replace('<label><input type="checkbox" id="ready"> Ready only</label>', '')
s=s.replace('wall=true, filterReady=false, ','').replace(';filterReady=false','').replace('filterReady=false;','')
s=s[:s.index(' const toolbar=document.createElement(')]+s[s.index(' const views=document.createElement('):]
s=s.replace(" $('ready').onchange=()=>{filterReady=$('ready').checked;cards()};cards();"," cards();")
s=''.join(line for line in s.splitlines(True) if not any(token in line for token in
    ("$('ready')", "classList.toggle('wall',wall)", "No strong fits here.")))
# Share one cabinet between the collection planner and the individual part editor.
s=s[:s.index("function options(action,")]+(src/'cabinet.js').read_text()+s[s.index("function mapping(parent"):]
s=s.replace("function openPanel(label){","function openPanel(label){$('picker').classList.remove('cab');$('picker').querySelector('form button').textContent='Close';")
s=s.replace('</head>','<style>'+(src/'cabinet.css').read_text()+'</style></head>')
planner=s.replace("function render(){","function render(){ $('again').textContent=shopping()?'‹ Rooms without proposed purchases':'‹ Rooms';").replace('<main>','<a id="again" style="display:inline-block;padding:14px 5%;color:inherit;font-weight:700" href="./">‹ Rooms</a><main>').replace('render();\n$(\'plan\').hidden',"""const incomingPlan=JSON.stringify(state);
$('again').onclick=e=>{
 e.preventDefault();const u=new URL('index.html',location.href);
 const f=$('family').value,params=url().searchParams;
 const frame=data.designs.find(r=>r.key===params.get('frame'));
 const family=f==='all'?frame?.family:f;
 if(family)u.searchParams.set('collection',family);
 if(frame&&frame.family===family)u.searchParams.set('frame',frame.key);
 if(params.get('view')==='grid')u.searchParams.set('view','grid');
 if(JSON.stringify(state)!==incomingPlan)try{localStorage.setItem('studio-mode',JSON.stringify(state.mode==='My spools'&&state.stock.length?'shelf':'planner'))}catch{}
 location.href=u.href
};
render();
if(url().searchParams.get('edit')==='1')stock();
$('plan').hidden""")
a=planner.index('async function mount3D(r)')
b=planner.index('function button(parent',a)
planner=planner[:a]+(src/'planner-view.js').read_text()+planner[b:]
planner=planner.replace('<button id="rotate">Rotate in 3D ↗</button>', '').replace("$('rotate').onclick=()=>{active3D=!active3D;refresh()};",'')
planner=planner.replace('</head>','<style>'+(src/'planner.css').read_text()+'</style></head>').replace(
    '<a id="again" style="display:inline-block;padding:14px 5%;color:inherit;font-weight:700" href="./">‹ Rooms</a>',
    """<script>try{document.body.dataset.light=sessionStorage.getItem('studio-light')||''}catch{}</script>
    <nav id="plannerNav" aria-label="Frame studio"><a id="again" href="./">‹ Rooms</a>
    <a href="../guide/">Guide</a><a href="../casting/">Casting</a><a href="../downloads/">Downloads</a></nav>""")
(dest/'planner.html').write_text(planner)
s=s.replace('<title>Filament planner · Instax Mini Frames</title>','<title>Six rooms · Instax Mini Frames</title>').replace('</head>','<style>'+ (src/'room.css').read_text()+(src/'game.css').read_text()+(src/'hours.css').read_text()+(src/'orbital.css').read_text()+(src/'gallery.css').read_text()+(src/'journey.css').read_text()+'</style></head>')
s=s.replace('<main>',(src/'room.html').read_text().replace('<!--GAME-->',(src/'game.html').read_text()+(src/'hours.html').read_text())+'<main hidden>').replace("render();\n$('plan').hidden=false;\n$('startup').hidden=true;", "$('startup').hidden=true;\n"+(src/'room.js').read_text().replace('/*GAME*/',(src/'gallery.js').read_text()+(src/'game.js').read_text()+(src/'hours.js').read_text()+(src/'lessons.js').read_text()+(src/'journey.js').read_text()+(src/'note.js').read_text()+(src/'compare.js').read_text()))
# Keep the world switcher independent of the full-size backgrounds and WebGL.
import io,base64
from PIL import Image,ImageOps
thumbs=[]
for i in range(6):
 with Image.open(src/(f'tall{i}.webp' if i else 'breakfast.webp')) as scene:
  # The open middle is reserved for the model. Show the set around it.
  crop=[(0,.24,.62,.58),(.57,.24,1,.47),(0,0,.65,.26),(0,.08,.65,.4),(.46,.03,1,.35),(0,.02,.68,.36)][i]
  detail=scene.crop(tuple(round(v*scene.size[j%2]) for j,v in enumerate(crop)))
  thumb=ImageOps.fit(detail,(152,84),method=Image.Resampling.LANCZOS)
  buf=io.BytesIO()
  thumb.save(buf,'WEBP',quality=78)
  thumbs.append(f'--world{i}:url(data:image/webp;base64,'+base64.b64encode(buf.getvalue()).decode()+')')
s=s.replace('</head>','<style>#destinations{'+ ';'.join(thumbs)+'}</style></head>')
s=s.replace('initial-scale=1','initial-scale=1,viewport-fit=cover')
(dest/'index.html').write_text(s)
shutil.copytree(src/'hours',dest/'hours',dirs_exist_ok=True)
prepare_casting(dest)
subprocess.run(['node',src/'bake-pour.mjs',dest/'casting'],check=True)
shutil.copy(src/'grain.svg',dest)
ids=re.findall(' id="([^"]+)"',s.split('<script>\nconst data=')[0]);print('duplicate ids',[x for x in ids if ids.count(x)>1])
assert 'function renderWall(startScene=true)' in s and 'studio-mode' in planner
shutil.copytree(src/'plates',dest/'plates',dirs_exist_ok=True)
for image in ['title.svg','diner.webp','breakfast.webp','holiday.webp','concept.webp']:shutil.copy(src/image,dest/image)

for name in ['index.html','planner.html']:
 path=dest/name
 path.write_text(path.read_text().replace("textures[ratio]={c,p:", "textures[ratio]={c:ratio==='holiday'?img:c,p:").replace("const ratio=assets[r.key].photo[3]>50?'wide':'tall';","const ratio=r.family==='space-age'&&assets[r.key].photo[3]<50?'holiday':assets[r.key].photo[3]>50?'wide':'tall';").replace("imageLoad('coast-'+ratio+'.jpg')","imageLoad(ratio==='holiday'?'holiday.webp':'coast-'+ratio+'.jpg')"))
for i in range(1,6):
 for image in (f'mark{i}.svg',f'tall{i}.webp',f'set{i}.webp'):shutil.copy(src/image,dest/image)

shutil.copy(src/'snapshots.webp',dest)
for name in ['index.html','planner.html']:
 path=dest/name
 page=path.read_text().replace("async function getPhoto(r){", """let snapshots;
async function getPhoto(r){
 const index=['rococo','greco-roman','kumiko','brutalist'].indexOf(r.family);
 if(index>=0){
  const [,,,w,h]=assets[r.key].photo, k=r.family+(w>h?'Wide':'Tall');
  if(textures[k])return textures[k];
  const img=await (snapshots??=imageLoad('snapshots.webp').catch(()=>{snapshots=null;return null}));
  if(img){
   if(textures[k])return textures[k];
   const c=document.createElement('canvas');c.width=c.height=256;
   const ctx=c.getContext('2d'),half=img.width/2,unit=(half-10)/Math.max(w,h);
   const x=half*(index%2)+(half-w*unit)/2,y=half*(index>>1)+(half-h*unit)*(index===1?.08:.39);
   const headroom=index===1?Math.round(256*(w>h?.22:.16)):0;
   if(headroom)ctx.drawImage(img,x,y,w*unit,6,0,0,256,headroom);
   ctx.drawImage(img,x,y,w*unit,h*unit,0,headroom,256,256);
   return textures[k]={c,p:ctx.getImageData(0,0,256,256).data}
  }
 }
""")
 page=page.replace("+'.jpg'),c=document.createElement('canvas');c.width=c.height=256;","+'.jpg');if(textures[ratio])return textures[ratio];const c=document.createElement('canvas');c.width=c.height=256;")
 path.write_text(page)

# Project a warm morning disk and sky onto the corresponding Kumiko plate.
for suffix,w,h,x,y,r in [('wide',1672,941,1343,96,46),('tall',863,1822,651,198,49)]:
 (dest/'hours'/('dawn-'+suffix+'.svg')).write_text(f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">
 <defs>
 <radialGradient id="mist"><stop stop-color="#ffcb88" stop-opacity=".85"/><stop offset=".51" stop-color="#ffad6a" stop-opacity=".5"/><stop offset="1" stop-color="#ffaa76" stop-opacity="0"/></radialGradient>
 <radialGradient id="sun"><stop stop-color="#fffff0"/><stop offset=".15" stop-color="#fff4c5"/><stop offset=".16" stop-color="#ffca74" stop-opacity=".84"/><stop offset="1" stop-color="#ffac5b" stop-opacity="0"/></radialGradient>
 </defs>
 <ellipse cx="{w*.62}" cy="{h*.44}" rx="{w*.55}" ry="{h*.61}" fill="url(#mist)"/>
 <circle cx="{x}" cy="{y}" r="{r*6.65}" fill="url(#sun)"/></svg>''')

shutil.copy(src/'lessons.js',dest/'lessons.js')
shutil.copy(src/'worlds.js',dest/'worlds.js')
studio_data=json.loads(re.search(r'^const data=(.+);$',s,re.M)[1])
studio_assets=json.loads(re.search(r'^const assets=(.+);$',s,re.M)[1])
def preview_color(group):
    color=studio_data['colors'][group.split(':')[-1]][0]
    return list(bytes.fromhex(color.lstrip('#')))
paints={k:[v['photo'][3]>50,[preview_color(g) for g in v['groups']]] for k,v in studio_assets.items()}
(dest/'journeys.html').write_text((src/'journeys.html').read_text()
    .replace('/*frames*/',json.dumps(studio_data['designs']))
    .replace('/*paints*/',json.dumps(paints)))

tour_frames=[]
for frame in studio_data['designs']:
    key=frame['key']
    asset=studio_assets[key]
    colors={g:studio_data['colors'][g.split(':')[-1]][0] for g in asset['groups']}
    world=frame['family']
    room=key[-3:] if world=='mediterranean-balconies' else world
    tour_frames.append(dict(asset,family=world,room=room,colors=colors))
(dest/'tour.html').write_text((src/'tour.html').read_text().replace('/*models*/',json.dumps(tour_frames)))
(dest/'interiors.html').write_text((src/'interiors.html').read_text().replace('/*models*/',json.dumps([{k:f[k] for k in ('family','room','key')} for f in tour_frames])))
shutil.copytree(src/"reel",dest/"reel",dirs_exist_ok=True)
# Share the workshop's slot ordering and layer changes with the jukebox.
catalog={'colors':{k:v[0] for k,v in studio_data['colors'].items()},
         'models':{f['key']:{'groups':studio_assets[f['key']]['groups'],'photo':studio_assets[f['key']]['photo'],'sheet':studio_assets[f['key']]['sheet'],'recipe':f['recipe']}
                   for f in studio_data['designs'] if f['family']=='space-age'}}
(dest/'cabin.html').write_text((src/'cabin.html').read_text().replace('/*catalog*/',json.dumps(catalog)))
