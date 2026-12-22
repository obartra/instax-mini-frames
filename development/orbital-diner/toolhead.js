import * as T from 'three'
import {decodePaths,samplePath,pathFile} from './paths.mjs'
const cache=new Map()
export function loadPaths(i){
 if(!cache.has(i))cache.set(i,fetch(pathFile(i)).then(r=>r.arrayBuffer()).then(decodePaths))
 return cache.get(i)
}
export function texture(plate){
 const c=document.createElement('canvas');c.width=c.height=512
 const ctx=c.getContext('2d')
 ctx.fillStyle=plate?'#393330':'#3c302a';ctx.fillRect(0,0,512,512)
 let seed=19
 function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 for(let j=0;j<28000;j++){
  ctx.fillStyle=rand()>.5?'#ffdbaf30':'#140a0260'
  ctx.fillRect(rand()*512,rand()*512,plate?1.8:12,1)
 }
 if(plate){
  for(let x=16;x<512;x+=24){
   ctx.fillStyle=x%120===16?'#fdd49c87':'#ebdfac38'
   ctx.fillRect(x,16,1,480);ctx.fillRect(16,x,480,1)
  }
  ctx.strokeStyle='#e7be89';ctx.lineWidth=4;ctx.strokeRect(8,8,496,496)
  ctx.fillStyle='#f2c478';ctx.font='900 17px monospace';ctx.fillText('SA · 01   ///   PEI',26,486)
 }else{
  ctx.fillStyle='#ef6623';ctx.fillRect(0,0,512,102)
  ctx.fillStyle='#ffeca9';ctx.font='900 67px monospace';ctx.fillText('SA   0.4',70,77)
  for(let j=0;j<5;j++){ctx.fillStyle='#100a07';ctx.fillRect(65,173+59*j,384,31)}
 }
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return new T.MeshStandardMaterial({map,metalness:.36,roughness:.52})
}
export function toolhead({bed,head,gantry,carriage,box,mesh,disk,brass,silver,dark,candy,group,wake}){
 const plate=texture(true),motor=texture(false)
 mesh(bed,new T.PlaneGeometry(1.50,1.13),plate,0,.001,0).rotation.x=-Math.PI/2
 for(const sign of [-1,1]){
  box(carriage,dark,.114,1.19,.09,.012,.807*sign,.017,-.136)
  box(carriage,candy,.14,.115,.13,.018,.807*sign,.623,-.106)
  box(gantry,brass,.111,.133,.152,.01,.805*sign,.111,-.082)
  box(gantry,dark,.109,.065,.158,.01,.805*sign,.113,-.075)
  disk(gantry,silver,.019,.012,.805*sign,.114,.011)
  for(const z of [-1,1]){
   box(bed,brass,.092,.03,.08,.006,.645*sign,.008,.536*z)
   mesh(bed,new T.CylinderGeometry(.024,.024,.028,12),silver,.645*sign,.03,.536*z)
  }
 }
 box(gantry,dark,1.6,.087,.04,.005,0,.115,-.117)
 box(gantry,brass,1.63,.012,.014,.003,0,.067,-.084)
 mesh(head,new T.PlaneGeometry(.186,.146),motor,0,.157,.231)
 disk(head,dark,.068,.021,0,.147,.244)
 disk(head,brass,.056,.024,0,.147,.248)
 const fan=group(head,0,.147,.263)
 for(let j=0;j<6;j++){
  const a=Math.PI*j/3
  box(fan,dark,.031,.044,.004,.002,.033*Math.sin(a),.033*Math.cos(a),0).rotation.z=.4-a
 }
 disk(head,silver,.016,.014,0,.147,.267)
 const line=new T.BufferGeometry(),points=new Float32Array(3*2*208)
 const attr=new T.BufferAttribute(points,3).setUsage(T.DynamicDrawUsage)
 line.setAttribute('position',attr)
 const bead=new T.LineSegments(line,new T.LineBasicMaterial({color:0xffc566}))
 bead.frustumCulled=false;bed.add(bead)
 let layers,active,previous=-1,settled=0
 function load(i){
  if(i===active)return
  active=i;layers=null;previous=-1;bead.visible=false
  loadPaths(i).then(rows=>{if(active===i){layers=rows;wake()}}).catch(console.error)
 }
 const local=new T.Vector3()
 function move(model,face,elevation,layer,build,color,now,animate){
  const row=layers?.[layer-1]
  if(build!==previous){previous=build;settled=now}
  const elapsed=now-settled
  // Complete one contour at the selected height, then let the GPU idle.
  const pass=animate?T.MathUtils.smoothstep(elapsed,100,2650):0
  const u=(build*5+pass)%1
  const point=row?samplePath(row,u):{x:0,y:0,n:0,travel:true}
  const k=model.scale.x
  const tx=(point.x+face.position.x)*k,tz=-(point.y+face.position.y)*k
  const lift=(elevation-face.geometry.boundingBox.min.z)*k
  local.set(tx,lift+.03+(point.travel?.026:0),tz).applyQuaternion(bed.quaternion).add(bed.position)
  head.position.set(local.x,0,local.z-.15)
  gantry.position.y=local.y
  fan.rotation.z=build*180+pass*48
  bead.visible=!!row
  if(!row)return
  bead.material.color.set(color).multiplyScalar(1.7)
  let n=0
  const mark=p=>attr.setXYZ(n++,(p.x+face.position.x)*k,lift+.004,-(p.y+face.position.y)*k)
  for(let j=1;j<=point.n;j++)if(!row.lines[j].travel){
   mark(row.lines[j-1]);mark(j===point.n?point:row.lines[j])
  }
  attr.needsUpdate=true;line.setDrawRange(0,n)
  return animate&&elapsed<2650
 }
 return {load,move}
}
