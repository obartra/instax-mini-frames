import * as T from 'three'
// Camera intrinsics, extrinsics and shutter positions shared with shoot.py.
// A decoded window travels with the playhead. Only one film texture is resident on the GPU.
export async function cinema(direct=false){
 const blobs=[],cache=new Map(),pending=new Set(),scene=new T.Scene()
 const texture=new T.Texture()
 texture.minFilter=T.LinearFilter;texture.generateMipmaps=false;texture.colorSpace=T.SRGBColorSpace
 const mat=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{rise:{value:0},film:{value:texture},shift:{value:0},crop:{value:new T.Vector2()}},
 vertexShader:`varying vec2 st;uniform float shift,rise;uniform vec2 crop;void main(){st=(uv-0.5-vec2(shift,rise))*crop+0.5;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`uniform sampler2D film; varying vec2 st;
 void main(){vec2 dc=clamp(st,0.,1.);float edge=length(st-dc);
 gl_FragColor=texture2D(film,dc);gl_FragColor.rgb*=exp(-edge*23.);
 #include <colorspace_fragment>
 }`})
 const screen=new T.Mesh(new T.PlaneGeometry(2,2),mat);screen.frustumCulled=false;scene.add(screen)
 let total=0,focus=0,current=-1,last=0,dir=1
 async function fetchFrame(i){
  const r=await fetch('film/'+String(i).padStart(2,'0')+'.webp'+window.rev)
  if(!r.ok)throw Error('Film unavailable. Reload to retry.')
  blobs[i]=await r.blob();total+=blobs[i].size
 }
 function decode(i){
  if(cache.has(i))return cache.get(i).ready
  const rec={},image=new Image(),url=URL.createObjectURL(blobs[i])
  image.src=url
  rec.ready=image.decode().then(()=>{rec.image=image}).finally(()=>{URL.revokeObjectURL(url);pending.delete(i)})
  cache.set(i,rec);pending.add(i);return rec.ready
 }
 const first=direct?60:0
 await fetchFrame(first);await decode(first)
 let pendingFilm
 function fullFilm(){return pendingFilm??=(async()=>{
  if(direct){
   await fetchFrame(0);await decode(0)
  }
  const response=await fetch('film/shot.bin'+window.rev)
  if(!response.ok)throw Error('Film unavailable. Reload to retry.')
  const bytes=await response.arrayBuffer(),view=new DataView(bytes)
  total+=bytes.byteLength
  let pos=0
  for(let i=1;i<=60;i++){
   const n=view.getUint32(pos,true);pos+=4
   blobs[i]=new Blob([new Uint8Array(bytes,pos,n)],{type:'image/webp'});pos+=n
  }
  await Promise.all((direct?[59,58,57,56,55,54]:[1,2,3,4,5,6,7,8,9,60]).map(decode))
 })().catch(err=>{pendingFilm=null;throw err})}
 function prepare(i,step){
  focus=i
  for(const k of cache.keys())if(k!==0&&k!==60&&(Math.abs(k-i)>10||(k-i)*step< -3)&&!pending.has(k))cache.delete(k)
  for(let n=0;n<10;n++){
   const k=i+n*step;if(k<0||k>60||!blobs[k]||pending.size>=6)break
   decode(k)
  }
 }
 function update(cam,v,height,redraw,zoom=1,shift=0,wide=0,rise=0){
  const index=Math.round(v*60)
  if(index!==last){dir=Math.sign(index-last);last=index}
  prepare(index,dir)
  if(!cache.get(index)?.image&&blobs[index]){
   decode(index).then(()=>{if(focus===index&&current!==index)redraw()})
  }
  let i=index
  if(!cache.get(i)?.image){
   i=0
   for(const [k,r] of cache)if(r.image&&Math.abs(index-k)<Math.abs(index-i))i=k
  }
  if(current!==i){
   const src=cache.get(i).image
   if(texture.image&&texture.image.width!==src.width)texture.dispose()
   texture.image=src;texture.needsUpdate=true;current=i
  }
  let u=i/60,t=u*u*(3-2*u),arc=Math.sin(Math.PI*t)
  cam.position.set(-6.35*(1-t)+1.23*arc,1.87*(1-t)-.55*arc,8.95-2.55*t-.65*arc)
  cam.lookAt(0,0,0)
  mat.uniforms.shift.value=shift;mat.uniforms.rise.value=rise
  const crop=wide||(1/zoom)*Math.min(1.12,Math.max(.61+(height/5.87-.61)*t,Math.min(1,1.33333/cam.aspect)*(.96-.24*t)))
  mat.uniforms.crop.value.set(crop*cam.aspect*.75,crop)
  if(shift||rise)cam.setViewOffset(cam.aspect,1,-shift*cam.aspect,rise,cam.aspect,1)
  else if(cam.view?.enabled)cam.clearViewOffset()
  cam.fov=2*Math.atan(crop*.5)*180/Math.PI;cam.updateProjectionMatrix()
  return t
 }
 return {scene,get ready(){return fullFilm()},update,seek:v=>decode(Math.round(v*60)),trim(){for(const k of cache.keys())if(k!==0&&k!==60&&k!==current&&!pending.has(k))cache.delete(k)},get bytes(){return total},get index(){return current},get decoded(){let bytes=0;for(const r of cache.values())if(r.image)bytes+=r.image.width*r.image.height*4;return bytes}}
}
