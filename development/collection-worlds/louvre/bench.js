// The writing desk stays fixed while the camera tracks from the press to the felt.
let benchMix=0,benchTarget=0,benchRAF=0,benchDone,benchTravel
function workAtBench(enabled){
 const target=Number(enabled)
 if(target===benchTarget)return benchTravel
 benchTarget=target
 cancelAnimationFrame(benchRAF)
 benchDone?.()
 const from=benchMix
 let previous,elapsed=0
 const duration=Math.max(220,940*Math.abs(target-from))
 benchTravel=new Promise(resolve=>{benchDone=resolve})
 function pan(now){
  // Shader compilation must not skip the middle of the camera move.
  elapsed+=previous===undefined?0:Math.min(80,now-previous)
  previous=now
  const u=quiet.matches?1:dt.clamp(elapsed/duration,0,1)
  benchMix=dt.lerp(from,target,u*u*u*(10+u*(6*u-15)))
  Ee(O)
  if(u<1)benchRAF=requestAnimationFrame(pan)
  else{benchDone();benchDone=benchTravel=null}
 }
 benchRAF=requestAnimationFrame(pan)
 return benchTravel
}
const tableStage=new rt(),labelBody=new rt(),workPanel=Ci('#work')
a.add(tableStage,labelBody)
tableStage.position.set(4.58,1.48,2.47)
tableStage.rotation.set(-Math.PI/2,-Math.PI/2,0,'YXZ')
const taskLamp=new Qn(0xffefd4,1.8)
taskLamp.position.set(3.2,4.2,1.3);a.add(taskLamp)
const shadeCanvas=document.createElement('canvas')
shadeCanvas.width=shadeCanvas.height=128
const shadeCtx=shadeCanvas.getContext('2d')
shadeCtx.filter='blur(6px)';shadeCtx.fillRect(13,14,102,100)
const contactPad=Pi(1.23,1.23,ya(shadeCanvas),{transparent:true,opacity:.63,depthWrite:false,color:0x100904})
contactPad.rotation.x=-Math.PI/2;a.add(contactPad)
const bronze=new Mt({color:0x895732,metalness:.65,roughness:.39,envMap:A.texture})
const support=new Mt({color:0x392012,metalness:.38,roughness:.52,envMap:A.texture})
const slab=new Qe(new qr(1,1,.045,2,.014),bronze)
slab.position.z=-.046;labelBody.add(slab)
for(const side of [-1,1]){
 const foot=new Qe(new Rn(.055,.91,.06),support)
 foot.position.set(.366*side,0,-.088);labelBody.add(foot)
}
const woodShelf=new Qe(new qr(1,.11,1,2,.023),new Mt({map:ya(Ci('#wood')),color:0x815338,roughness:.48}))
a.add(woodShelf)
const legs=[-1,1].map(side=>{
 const leg=new Qe(new gn(.055,.078,1,16),bronze)
 a.add(leg);return {leg,side}
})
let faceMesh=null
async function museumLabel(){
 const img=new Image()
 img.src='./study/plate.webp'
 const [buffer]=await Promise.all([fetch('./study/label.bin').then(r=>r.arrayBuffer()),img.decode()])
 if(closed)return
 const count=new DataView(buffer).getUint32(0,true)
 const vertices=Float32Array.from(new Int16Array(buffer,4,count*3),x=>x/64000)
 const uv=new Float32Array(count*2)
 for(let j=0;j<count;j++){
  uv[j*2]=vertices[j*3]+.5;uv[j*2+1]=vertices[j*3+1]+.5
  vertices[j*3+2]*=.046
 }
 const geometry=new lt()
 geometry.setAttribute('position',new nt(vertices,3))
 geometry.setAttribute('uv',new nt(uv,2))
 geometry.setIndex(new nt(new Uint16Array(buffer,4+count*6),1))
 geometry.computeVertexNormals()
 const map=ya(img)
 const metal=new Mt({map,metalness:.28,roughness:.51,side:2,envMap:A.texture,envMapIntensity:.5,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.42})
 faceMesh=new Qe(geometry,metal)
 labelBody.add(faceMesh)
 Ee(O)
}
function arrangeDesk(active,slide,focal,width,height){
 const show=!!faceMesh&&active&&workPanel.offsetWidth>0
 labelBody.visible=contactPad.visible=woodShelf.visible=show
 for(const {leg} of legs)leg.visible=false
 taskLamp.intensity=active?slide*(.84-phase.value*.15):0
 workPanel.classList.toggle('mounted',show)
 if(!show){
  workPanel.style.transform=''
  if(faceMesh){
   labelBody.visible=true
   labelBody.position.set(4.39,1.63,2.52)
   labelBody.rotation.set(-1.51,-Math.PI/2,.055,'YXZ')
   labelBody.scale.set(1.74,1.04,1)
  }
  return
 }
 // The press has a sloped lectern. On the bench the same bracket folds down.
 // Transform live, selectable labels and their hit targets into the face plane.
 const w=workPanel.offsetWidth,h=workPanel.offsetHeight
 const left=workPanel.offsetLeft,top=workPanel.offsetTop
 const cx=left+w/2,cy=top+h/2
 const dx=(cx-width*(1-l.projectionMatrix.elements[8])/2)/focal
 const dy=(height*(1+l.projectionMatrix.elements[9])/2-cy)/focal
 const tilt=-.036
 const depth=dt.lerp(3.24-l.position.x,(4.81-1.76)/(.925-.381*dy),slide)
 const dist=Math.max(1.6,depth)
 const ratio=.965*dist/focal
 labelBody.position.set(dx*dist,dy*dist,-dist).applyQuaternion(l.quaternion).add(l.position)
 // The bracket dips below the sightline while it slides along the desk.
 const travel=4*slide*(1-slide)
 labelBody.position.y-=.26*travel
 labelBody.position.x-=.15*travel
 labelBody.quaternion.copy(l.quaternion)
 labelBody.rotateX(tilt)
 labelBody.scale.set(w*ratio,h*ratio,1)
 labelBody.updateMatrixWorld(true)
 const deckY=dt.lerp(labelBody.position.y-h*ratio*.5-.06,1.435,slide)
 woodShelf.position.set(labelBody.position.x-.045,deckY,labelBody.position.z)
 woodShelf.scale.set(dt.lerp(.76,h*ratio+.23,slide),1,w*ratio+.16)
 for(const {leg,side} of legs){
  leg.visible=deckY>1.55
  if(leg.visible){
   leg.scale.y=deckY-1.42
   leg.position.set(woodShelf.position.x+.22,(deckY+1.42)/2,woodShelf.position.z+side*woodShelf.scale.z*.36)
  }
 }
 contactPad.position.copy(woodShelf.position);contactPad.position.y+=.059
 contactPad.scale.set(woodShelf.scale.x,woodShelf.scale.z,1)
 const project=(x,y)=>new N(x,y,0).applyMatrix4(labelBody.matrixWorld).sub(l.position).applyQuaternion(l.quaternion.clone().invert())
 const origin=project(-.5,.5),across=project(.5,.5).sub(origin).divideScalar(w),down=project(-.5,-.5).sub(origin).divideScalar(h)
 const ox=width*(1-l.projectionMatrix.elements[8])/2-left,oy=height*(1+l.projectionMatrix.elements[9])/2-top
 const column=v=>[(focal*v.x-ox*v.z)/dist,(-focal*v.y-oy*v.z)/dist,0,-v.z/dist]
 workPanel.style.transform='matrix3d('+[...column(across),...column(down),0,0,1,0,...column(origin)].join(',')+')'
}
