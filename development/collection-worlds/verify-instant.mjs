import * as T from 'three'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {instantFilm} from './instant-film.mjs'
import {loungeLens,workLens} from './framing.mjs'
import {stage} from './float-path.mjs'
const frames=JSON.parse(fs.readFileSync('dist/frames.json'))
const {smoothstep:s,lerp}=T.MathUtils
let flashes=0
globalThis.document={body:{append(){flashes++}},createElement:()=>({style:{},setAttribute(){},remove(){flashes--}})}
let margin=1,bad=''
for(const [i,f] of frames.entries()){
 const bytes=fs.readFileSync('dist/'+String(i+1).padStart(2,'0')+'.bin')
 const vertices=new Int16Array(bytes.buffer,bytes.byteOffset+4,bytes.readUInt32LE()*3)
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(Float32Array.from(vertices,x=>x/100),3))
 g.computeBoundingBox()
 const center=g.boundingBox.getCenter(new T.Vector3()),dims=g.boundingBox.getSize(new T.Vector3())
 const left=f.loading==='left'
 assert.equal(left,f.orientation==='landscape')
 for(const [w,h] of [[320,568],[402,662],[430,932],[820,1180],[1363,936],[844,390]]){
  for(const mode of ['gallery','drawer'])for(const [wide,sourceRight] of [[true,true],[true,false],[false,false]]){
   const gallery=mode==='gallery',a=w/h
   const {crop,shift}=gallery?loungeLens(a):{crop:workLens(a,0),shift:0}
   const cam=new T.PerspectiveCamera(2*Math.atan(crop/2)*180/Math.PI,a,.1,80)
   cam.position.z=6.4;cam.setViewOffset(a,1,-shift*a,gallery?.046*s(a,.86,1.48):.012,a,1);cam.updateMatrixWorld()
   const rig=new T.Group(),model=new T.Group(),image=new T.Mesh(new T.PlaneGeometry(left?62:46,left?46:62)),mat=image.material
   rig.add(model);model.add(new T.Mesh(g),image)
   if(gallery){
    rig.rotation.y=-lerp(.29,.385,s(a,.83,1.65))
    rig.position.set(-.33*Math.tan(rig.rotation.y),.24,.838).applyQuaternion(rig.quaternion)
   }else{rig.position.set(0,.24,.86);model.position.y=.37;model.rotation.x=-.055}
   model.scale.setScalar(Math.min(1.55/dims.x,1.39/dims.y)*(gallery?1:.547))
   image.position.copy(center).negate();image.position.z+=f.photoZ-.02
   const home=model.position.clone(),fx=instantFilm(cam,()=>{})
   fx.start(image,left,mode,false,wide,f.wideRight,sourceRight)
   if(f.wideRight)assert.equal(image.children[0].children[0].position.x,8)
   const sheet=image.children[0]
   for(let ms=0;ms<2120;ms+=20){
    fx.tick(ms);rig.updateMatrixWorld()
    for(const x of f.wideRight?[-35,51]:left?[-51,35]:[-27,27])for(const y of left?[-27,27]:[-51,35]){
     const v=new T.Vector3(x,y,0).applyMatrix4(sheet.matrixWorld).project(cam)
     const clearance=Math.min(1-Math.abs(v.x),1-v.y,(gallery?2*stage(w,h).cut/h-1:1)+v.y)
     if(clearance<margin){margin=clearance;bad=[i+1,w,h,mode,ms,v.x,v.y].join(' ')}
    }
    if(ms===1660){
     assert.ok(Math.abs(left?sheet.position.y:sheet.position.x)<1e-5)
     assert.ok((left?sheet.position.x:sheet.position.y)<0)
    }
   }
   fx.tick(2119)
   assert.ok(sheet.position.length()<.01&&Math.abs(sheet.scale.x-1)<1e-6)
   fx.tick(2120)
   assert.equal(image.material,mat);assert.deepEqual(model.position,home);assert.equal(image.children.length,0)
   const before=model.quaternion.clone()
   fx.start(image,left,mode,true);fx.tick(0);fx.tick(890)
   assert.equal(flashes,0);assert.ok(model.quaternion.angleTo(before)>2)
   fx.finish();assert.ok(model.quaternion.equals(before))
   fx.start(image,left,mode);fx.tick(0);fx.tick(1140);fx.finish()
   assert.equal(image.material,mat);assert.deepEqual(model.position,home);assert.equal(flashes,0)
  }
 }
}
console.log('Minimum projected margin',margin,bad)
assert.ok(margin>0)
