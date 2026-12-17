from pathlib import Path
import json,shutil,os,re
src=Path('rooms')
dest=Path(os.getenv('DEST','../rooms/.sites-checkout/dist'))
s=Path('out/index.html').read_text()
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
planner=s.replace("function render(){","function render(){ $('again').textContent=shopping()?'‹ Rooms without proposed purchases':'‹ Rooms';").replace('<main>','<a id="again" style="display:inline-block;padding:14px 5%;color:inherit;font-weight:700" href="./">‹ Rooms</a><main>').replace('render();\n$(\'plan\').hidden',"""$('again').onclick=e=>{
 e.preventDefault();const u=new URL('index.html',location.href);
 const f=$('family').value;if(f!=='all')u.searchParams.set('collection',f);
 try{localStorage.setItem('studio-mode',JSON.stringify(state.mode==='My spools'&&state.stock.length?'shelf':'planner'))}catch{}
 location.href=u.href
};
render();
if(url().searchParams.get('edit')==='1')stock();
$('plan').hidden""")
(dest/'planner.html').write_text(planner)
s=s.replace('<title>Filament planner · Instax Mini Frames</title>','<title>Six rooms · Instax Mini Frames</title>').replace('</head>','<style>'+ (src/'room.css').read_text()+(src/'game.css').read_text()+'</style></head>')
s=s.replace('<main>',(src/'room.html').read_text().replace('<!--GAME-->',(src/'game.html').read_text())+'<main hidden>').replace("render();\n$('plan').hidden=false;\n$('startup').hidden=true;", "$('startup').hidden=true;\n"+(src/'room.js').read_text().replace('/*GAME*/',(src/'game.js').read_text()+(src/'compare.js').read_text()))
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
 path.write_text(page)
