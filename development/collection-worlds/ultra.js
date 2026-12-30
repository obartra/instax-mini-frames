import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {galleryLens} from './framing.mjs'

// Keep the static architecture independently replaceable by a calibrated SPZ.
function assemble(root){
 const batches=new Map(),set=new T.Group()
 root.updateMatrixWorld()
 root.traverse(o=>{
  if(!o.isMesh)return
  const m=o.material
  if(!batches.has(m))batches.set(m,[])
  batches.get(m).push(o.geometry.applyMatrix4(o.matrixWorld))
 })
 for(const [material,pieces] of batches){
  material.side=T.FrontSide
  set.add(new T.Mesh(mergeGeometries(pieces),material))
 }
 return set
}
export async function studio(){
 const loader=new GLTFLoader()
 const [room,counter,env]=await Promise.all(['room','counter'].map(n=>loader.loadAsync('ultra/'+n+'.glb')).concat(new T.TextureLoader().loadAsync('booth.webp')))
 const scene=new T.Scene()
 env.colorSpace=T.SRGBColorSpace;env.mapping=T.EquirectangularReflectionMapping
 scene.environment=env;scene.environmentIntensity=1.34
 const shell=assemble(room.scene),table=assemble(counter.scene)
 scene.add(shell,table,new T.HemisphereLight(0xffe8ce,0x672616,.72))
 const sun=new T.DirectionalLight(0xffdabc,1.7);sun.position.set(-4,7,4);scene.add(sun)
 for(const [x,y,z,color,p] of [[-3.05,.18,-.36,0xffad50,8],[4.26,.68,-2.61,0xffa849,9],[0,3,-6,0x6ecbff,46],[-9,3,-8,0xff6f21,47],[10,3,-8,0xff7e35,42]]){
  const light=new T.PointLight(color,p,14);light.position.set(x,y,z);scene.add(light)
 }
 for(const [x,y,z] of [[-3.05,.48,-.36],[4.26,.93,-2.61]]){
  const rim=new T.Mesh(new T.TorusGeometry(.934,.027,10,96),new T.MeshBasicMaterial({color:0xffdf94}))
  rim.position.set(x,y,z);rim.rotation.x=-Math.PI/2;scene.add(rim)
 }
 const atlas=env.clone();atlas.mapping=T.UVMapping;atlas.repeat.set(.244,.169);atlas.offset.set(.292,.842);atlas.needsUpdate=true
 const sky=new T.Mesh(new T.PlaneGeometry(55,12),new T.MeshBasicMaterial({map:atlas}))
 sky.position.set(6,3.65,-15);scene.add(sky)
 const c=document.createElement('canvas');c.width=c.height=256
 const ctx=c.getContext('2d'),g=ctx.createRadialGradient(128,128,16,128,128,128)
 g.addColorStop(0,'#160508');g.addColorStop(.56,'#200806be');g.addColorStop(1,'#13050200');ctx.fillStyle=g;ctx.fillRect(0,0,256,256)
 const ao=new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false})
 for(const [x,z,r] of [[0,0,2.2],[-3.05,-.36,.94],[4.26,-2.61,1],[2.6,1.08,1.1],[-3.7,1.46,1.1],[2.2,-.59,.67]]){
  const o=new T.Mesh(new T.PlaneGeometry(r*2,r*(x?2:1.08)),x?ao:ao.clone())
  o.position.set(x,-1.733,z);o.rotation.x=-Math.PI/2;scene.add(o)
  if(!x)table.userData.shadow=o
 }
 const halo=new T.PointLight(0xff872f,0,5)
 halo.position.set(0,-1.2,.98);scene.add(halo)
 const wave=new T.Mesh(new T.TorusGeometry(1.53,.014,8,128),new T.MeshBasicMaterial({color:0xffdea1,transparent:true}))
 wave.rotation.x=Math.PI/2;scene.add(wave)
 const clip=new T.Plane(new T.Vector3(0,-1,0),0)
 let elapsed=0,last,done=location.hash&&location.hash!=='#gallery'||matchMedia('(prefers-reduced-motion: reduce)').matches
 function update(cam,v,height,redraw,zoom=1,shift=0,wide=0,rise=0){
  const crop=wide||.77
  if(shift||rise)cam.setViewOffset(cam.aspect,1,-shift*cam.aspect,rise,cam.aspect,1)
  else cam.clearViewOffset()
  cam.position.set(0,0,6.4);cam.lookAt(0,0,0)
  cam.fov=2*Math.atan(crop*.5)*180/Math.PI;cam.updateProjectionMatrix()
  wave.visible=false;halo.intensity=0;table.userData.shadow.material.opacity=1
  return 1
 }
 function arrive(cam,now,skip){
  if(skip)done=true
  if(done)return false
  if(last)elapsed+=Math.min(310,now-last)
  last=now
  const p=Math.min(1,elapsed/2600)
  const smooth=T.MathUtils.smoothstep
  const t=smooth(p,0,.86),a=Math.sin(Math.PI*t),k=smooth(p,.45,.98)
  const lens=galleryLens(cam.aspect),w=smooth(p,.3,1)
  update(cam,1,1,null,1,lens.shift*w,T.MathUtils.lerp(1,lens.crop,w))
  cam.position.set(-6.35*(1-t)+1.23*a,1.87*(1-t)-.55*a,8.95-2.55*t-.65*a)
  cam.lookAt(0,0,0)
  const beam=smooth(p,.22,.49)*(1-smooth(p,.76,1))
  wave.visible=beam>0;wave.material.opacity=beam;wave.position.y=clip.constant=-1.721+3.58*k
  wave.scale.setScalar(.72+.28*smooth(p,.22,.49))
  halo.position.y=wave.position.y+.15;halo.intensity=13*beam
  table.userData.shadow.material.opacity=smooth(p,.4,.64)
  done=p>=1
  return !done
 }
 return {scene,update,arrive,clip,draw:photographicSet(scene,wave)}
}

// At rest the lens and set are fixed. Reuse their full-resolution render while
// the carousel moves. Refocus continuously during any camera/lighting change.
function photographicSet(set,wave){
 const scene=new T.Scene(),size=new T.Vector2()
 let target,previous
 const uniforms={plate:{value:null},radius:{value:0}}
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  uniforms,depthTest:false,depthWrite:false,
  vertexShader:'varying vec2 st; void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`varying vec2 st; uniform sampler2D plate; uniform float radius;
  void main(){
   vec2 px=1./vec2(textureSize(plate,0));
   float r=radius*(.28+.72*smoothstep(.22,.56,st.y));
   float lod=max(0.,log2(max(1.,r*.66)));
   vec3 c=textureLod(plate,st,lod).rgb*2.;
   for(int i=0;i<6;i++){
    float a=float(i)*1.047198;
    c+=textureLod(plate,st+vec2(cos(a),sin(a))*px*r*.64,lod).rgb;
   }
   c*=.125;
   float edge=smoothstep(.18,.73,length(st-.5));
   gl_FragColor=vec4(c*vec3(.90,.83,.79)*(1.-edge*.52),1.);
   #include <colorspace_fragment>
  }`
 }))
 quad.frustumCulled=false;scene.add(quad)
 function draw(gpu,cam){
  const dest=gpu.getRenderTarget()
  gpu.getDrawingBufferSize(size)
  if(!target||target.width!==size.x||target.height!==size.y){
   target?.dispose()
   target=new T.WebGLRenderTarget(size.x,size.y,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,colorSpace:T.SRGBColorSpace})
   uniforms.plate.value=target.texture
   previous=null
  }
  const key=[...cam.projectionMatrix.elements,...cam.position.toArray(),wave.visible,wave.position.y].join()
  if(key!==previous){
   gpu.setRenderTarget(target);gpu.clear();gpu.render(set,cam);gpu.setRenderTarget(dest)
   previous=key
  }
  uniforms.radius.value=size.y*.005*T.MathUtils.smoothstep(11-cam.position.length(),0,4)
  gpu.clear();gpu.render(scene,cam);gpu.clearDepth()
 }
 return draw
}
