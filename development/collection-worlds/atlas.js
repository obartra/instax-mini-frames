import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DRACOLoader} from 'three/addons/loaders/DRACOLoader.js'
import {map,flow,names,worlds} from './routes'
const $=id=>document.getElementById(id)
const [data,space]=await Promise.all(['atlas/six.json','frames.json'].map(s=>fetch(s).then(r=>r.json())))
let family=0,at=0,room=false,night=false,page,renderer,mesh,token=0,raf=0,drag=null,angle=0
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const scene=new T.Scene(),camera=new T.PerspectiveCamera(30,1,.02,40)
const draco=new DRACOLoader().setDecoderPath('atlas/').setWorkerLimit(1)
const loader=new GLTFLoader().setDRACOLoader(draco),tex=new T.TextureLoader()
const key=new T.DirectionalLight(0xffedcf,2.65),rim=new T.DirectionalLight(0xabcaff,2),sky=new T.HemisphereLight(0xf6faff,0xdba477,1.5)
key.position.set(-3,4,4);rim.position.set(3,3,-2);scene.add(key,rim,sky)
const photos=['coast','holiday'].map(file=>{const t=tex.load(file+'.webp',()=>draw());t.colorSpace=T.SRGBColorSpace;return t})
const select=(id,values,n)=>{$(id).innerHTML=values.map((v,i)=>'<option value="'+i+'">'+v+'</option>').join('');$(id).value=n}
select('world',names,0)
$('map').innerHTML=map()
$('worlds').innerHTML=names.map((name,i)=>'<button style="--art:url(atlas/'+i+'-set.webp)">'+name+'</button>').join('')
const nav=[...document.querySelectorAll('nav button')]
const menu=[...$('worlds').children]
const item=()=>data[family].items[at]
function go(next,i=family){
 page=next
 if(i!==family){at=0;family=i}
 location.hash=page+'/'+data[i].id
 nav.forEach(b=>b.setAttribute('aria-pressed',b.dataset.page===page))
 menu.forEach((b,j)=>b.setAttribute('aria-pressed',page==='paths'&&j===family))
 $('stage').hidden=page!=='worlds';document.querySelector('main').hidden=page==='worlds'
 $('map').hidden=page!=='pages';$('flow').hidden=page!=='paths'
 $('heading').innerHTML=page==='pages'?'<small>Instax Mini Frames · Site map</small><div class="splash"><h1>Six worlds, 57 frames</h1><p>Choose a scene to follow its workflow. Open a section below to inspect the existing pages.</p></div>':'<small>Proposed workflows</small><div class="splash"><h1>'+names[i]+'</h1><p>Follow one frame from the gallery to the fridge. The last column shows what carries forward.</p></div>'
 if(page==='paths'){
  $('flow').innerHTML=flow(i,data);$('view').onclick=()=>go('worlds')
 }
 if(page==='worlds'){
  $('world').value=i;select('model',data[i].items.map(f=>f.title),at)
  load()
 }else{token++;cancelAnimationFrame(raf)}
 window.scrollTo(0,0)
}
nav.forEach(b=>b.onclick=()=>go(b.dataset.page))
menu.forEach((b,i)=>b.onclick=()=>go('paths',i))
function route(){
 const [tab,id]=location.hash.slice(1).split('/')
 if(tab===page&&id===data[family].id)return
 go(['worlds','pages','paths'].includes(tab)?tab:'pages',Math.max(0,data.findIndex(w=>w.id===id)))
}
window.onhashchange=route
$('world').onchange=e=>go('worlds',+e.target.value)
function change(i){at=(i+data[family].items.length)%data[family].items.length;$('model').value=at;load()}
$('model').onchange=e=>change(+e.target.value)
$('next').onclick=()=>change(at+1);$('prev').onclick=()=>change(at-1)
function background(){
 const w=worlds[family],work=room||night
 const path=work?item().room+'-'+(night?'night':'day'):family+'-'+(innerWidth<innerHeight?'tall':'set')
 $('back').src='atlas/'+path+'.webp'
 $('room').textContent=work?'World':'Workshop'
 $('night').textContent=night?'Day':'Night'
 $('night').hidden=!room
 $('lab').hidden=family!==0;$('lab').href='./?frame='+(at+1)
 $('eyebrow').textContent=(work?w[2]:w[0])+'  /  '+(at+1)+' of '+data[family].items.length
 $('title').textContent=item().title
 $('cue').textContent=w[work?3:1]
 key.color.set(night?0xffc489:0xffedcf);sky.intensity=night?.93:1.6
}
$('room').onclick=()=>{room=!room;night=false;background();play()}
$('night').onclick=()=>{night=!night;background();play()}
function size(){
 if(!renderer||page!=='worlds')return
 const w=$('stage').clientWidth,h=$('stage').clientHeight
 camera.aspect=w/h;camera.position.z=Math.max(4.85,4.35/camera.aspect);camera.updateProjectionMatrix()
 renderer.setPixelRatio(Math.min(2,devicePixelRatio,Math.sqrt(1450000/(w*h))))
 renderer.setSize(w,h,false);draw()
}
window.onresize=()=>{if(page==='worlds'){background();size()}}
function draw(){if(renderer&&page==='worlds')renderer.render(scene,camera)}
function start(){
 const canvas=document.querySelector('canvas')
 renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
 canvas.onpointerdown=e=>{cancelAnimationFrame(raf);canvas.setPointerCapture(e.pointerId);drag=[e.clientX,angle]}
 canvas.onpointermove=e=>{if(!drag||!mesh)return;angle=drag[1]+(e.clientX-drag[0])*.009;mesh.rotation.y=angle;draw()}
 canvas.onpointerup=canvas.onpointercancel=()=>drag=null
}
function play(turn=false){
 if(!mesh)return
 cancelAnimationFrame(raf)
 const start=performance.now(),before=angle,d=turn?800:1330
 const dir=family%2?-1:1
 function show(time){
  const t=reduced.matches?1:Math.max(0,Math.min(1,(time-start)/d)),k=t*t*(3-2*t),f=1-k
  angle=turn?before+Math.PI*k:dir*(.09+f*[.53,.91,.73,.92,.45,.74][family])
  mesh.rotation.set(turn?0:.09*f,angle,turn?0:[-.18,0,.02,0,.07,-.04][family]*f)
  mesh.position.set(turn?0:[-.17,.12,-.32,-.55,0,.22][family]*f,turn?0:[.31,-.3,.05,0,.13,.23][family]*f,turn?0:-f*.48)
  key.position.x=-2.2+(turn?0:5*f)
  if(!turn)mesh.children.forEach(o=>{o.position.z=o.userData.depth+(room&&o.userData.rear?-.32*Math.sin(Math.PI*t):0)})
  draw()
  if(t<1)raf=requestAnimationFrame(show)
 }
 show(start)
}
$('turn').onclick=()=>play(true);$('replay').onclick=()=>play()
function photo(group,position,scale=1){
 const [x,y,z,w,h]=position
 const plane=new T.Mesh(new T.PlaneGeometry(w*scale,h*scale),new T.MeshBasicMaterial({map:photos[+(h>w)]}))
 plane.position.set(x*scale,y*scale,z*scale);group.add(plane)
}
async function spaceModel(i){
 const f=space[i],r=await fetch(String(i+1).padStart(2,'0')+'.bin'),buf=await r.arrayBuffer()
 const n=new Uint32Array(buf,0,1)[0],g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(Float32Array.from(new Int16Array(buf,4,n*3),v=>v/100),3))
 g.setIndex(new T.BufferAttribute(new Uint16Array(buf,4+6*n),1));g.computeVertexNormals()
 const mat=new T.MeshStandardMaterial({roughness:.37})
 mat.onBeforeCompile=s=>{
  s.vertexShader='varying float hZ;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nhZ=position.z;')
  const vec=c=>'vec3('+new T.Color(c).toArray().map(v=>v.toFixed(6)).join(',')+')'
  s.fragmentShader='varying float hZ;\n'+s.fragmentShader.replace('#include <color_fragment>','diffuseColor.rgb='+vec(f.palette[0])+';'+f.levels.map((z,j)=>'if(hZ>'+z.toFixed(5)+')diffuseColor.rgb='+vec(f.palette[j+1])+';').join(''))
 }
 mat.customProgramCacheKey=()=>f.key
 const group=new T.Group();group.add(new T.Mesh(g,mat));photo(group,[0,0,f.photoZ-.02,...(f.orientation==='portrait'?[46,62]:[62,46])])
 return group
}
function dispose(o){o.traverse(n=>{if(n.isMesh){n.geometry.dispose();n.material.dispose()}})}
async function load(){
 const id=++token,current=item(),i=family
 cancelAnimationFrame(raf);background();$('status').textContent='Loading '+current.title
 if(mesh){scene.remove(mesh);dispose(mesh);mesh=null}
 try{
  if(!renderer)start()
  size()
  const group=i?(await loader.loadAsync('atlas/'+current.key+'.glb')).scene:await spaceModel(at)
  if(id!==token){dispose(group);return}
  if(i)photo(group,current.photo,.001)
  group.traverse(o=>{
   if(!o.isMesh)return
   if(i===4&&o.material.name==='Warm ivory')o.material.color.set(0xffffff)
   if(i===4&&o.material.name==='Antique gold'){o.material.metalness=.45;o.material.roughness=.4}
  })
  const box=new T.Box3().setFromObject(group),center=box.getCenter(new T.Vector3()),span=box.getSize(new T.Vector3())
  const unit=1.49/Math.max(span.x,span.y)
  mesh=new T.Group()
  for(const o of [...group.children]){
   mesh.add(o);o.scale.multiplyScalar(unit);o.position.sub(center).multiplyScalar(unit)
   o.userData.depth=o.position.z;o.userData.rear=/back/i.test(o.name)
  }
  scene.add(mesh);$('status').textContent='';play()
 }catch(err){console.error(err);if(id===token)$('status').textContent='3D unavailable · '+current.title}
}
route()
