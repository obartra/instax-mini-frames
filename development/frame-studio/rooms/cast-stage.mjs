import * as T from 'three';

// Integer keys are the order in casting.py. Checks/S-* are registered to the
// same split plane. Rotate about X once so the deep half opens towards +Z.
export function castStage(mode,data,helpers){
 const {root,step,clamp,clay,blue,cream,dark,gold,steel,material,add,box,drum,ring,group,cup}=helpers;
 const silicone=0x89dfcf,base=0x3a736f;
 const progress=(t,a,b)=>clamp((t-a)/(b-a));
 const view={yaw:-.22,pitch:-.55,span:158};
 function mesh(id,color,parent=root){
  const [v,f]=data[id],src=new T.BufferGeometry();
  src.setAttribute('position',new T.Float32BufferAttribute(v,3));src.setIndex(f);
  const g=src.toNonIndexed();src.dispose();g.computeVertexNormals();g.computeBoundingBox();
  return add(g,material(color),0,0,0,parent)
 }
 function flipped(id,color,parent=root){
  const m=mesh(id,color,parent);m.rotation.x=Math.PI;return m
 }
 // Cap the visible surface as the build/pour rises. Keep the contours at
 // their true XY positions, including keyed details, throughout the reveal.
 function rise(m,initial){
  const height={value:initial};
  m.material.customProgramCacheKey=()=> 'cast-height';
  m.material.onBeforeCompile=s=>{
   s.uniforms.riseHeight=height;
   s.vertexShader='uniform float riseHeight;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.z=min(transformed.z,riseHeight);')
  };
  return height
 }
 if(mode==='tools'){
  const part=mesh(0,blue),height=rise(part,.2);
  box(128,104,3,0,0,-1.65,dark);
  for(let i=-5;i<=5;i++){box(120,.24,.1,0,i*10,-.11,steel);box(.24,100,.1,i*10,0,-.11,steel)}
  const head=group();
  box(13,12,9,0,0,10,steel,head);drum(4,.8,6,0,0,3,gold,head);
  step(t=>{
   height.value=.2+17.8*t;
   head.position.set(Math.sin(t*24)*57,-45.5,height.value);
   head.visible=t<.995
  })
 }else if(mode==='cavity'||mode==='lid'){
  const lid=mode==='lid',tray=mesh(lid?1:0,dark);
  const max=tray.geometry.boundingBox.max.z;
  // Pattern floors are 4 mm above the print bed. The lid pattern is
  // inverted relative to the mold's installed coordinate system.
  const liquid=lid?flipped(5,silicone):mesh(4,silicone);
  liquid.position.z=4;
  Object.assign(liquid.material,{transparent:true,opacity:.82,depthWrite:false});
  const height=rise(liquid,0);
  if(lid){
   liquid.material.customProgramCacheKey=()=> 'cast-lid-height';
   liquid.material.onBeforeCompile=s=>{
    s.uniforms.riseHeight=height;
    s.vertexShader='uniform float riseHeight;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.z=max(transformed.z,-riseHeight);')
   }
  }
  const stream=drum(1.4,1.4,1,0,0,0,silicone);
  const c=cup(0,0,10,23,silicone);
  c.g.rotation.y=-1.24;
  const lip=new T.Vector3(-10,0,23).applyQuaternion(c.g.quaternion);
  c.g.position.set(48-lip.x,23,36-lip.z);
  step(t=>{
   const u=progress(t,0,.62),release=progress(t,.72,1);
   height.value=(max-4)*u;
   const surface=4+height.value;
   c.level(15*(1-u)+.2);
   stream.position.set(48,23,(surface+36)/2);
   stream.scale.z=36-surface;
   stream.visible=c.g.visible=u<1;
   liquid.visible=t>.002;
   liquid.position.z=4+27*release;
   tray.position.z=-11*release;
   liquid.material.opacity=.8+.2*release
  });
  view.pitch=-.68;view.span=174
 }else if(mode==='fill'||mode==='release'){
  const fill=mode==='fill';
  flipped(4,base);
  const cast=flipped(fill?9:2,fill?gold:cream);
  if(fill){
   // Keep the applicator over real fork pairs, spring ends and pockets.
   // Travel between targets above the mold, then withdraw from each recess.
   const tip=group();
   drum(.5,.3,10,0,0,5,steel,tip);drum(3.3,2.7,19,0,0,19.5,cream,tip);
   drum(4,4,1,0,0,29,clay,tip);
   const points=[];
   for(const x of [-30,30])for(const y of [-29,29])for(const d of [-1.2,1.2])points.push([x+d,y,-6.9]);
   for(const s of [-1,1])for(const r of [-1,1])points.push([11*s,28*r,.3],[25*s,28*r,.3]);
   points.push([-36,18,-2.3],[-36,-18,-2.3],[36,0,-2.3]);
   const rail=[[-30,-29],[-36,-26],[-41,-21],[-42.6,-15],[-42.6,15],[-41,21],[-36,26],[-30,29],[30,29],[36,26],[41,21],[42.6,15],[42.6,-15],[41,-21],[36,-26],[30,-29],[-30,-29]];
   const path=[];
   for(const [x,y,z] of points)path.push([x,y,4],[x,y,z],[x,y,4]);
   for(const [x,y] of rail)path.push([x,y,1]);
   // The highlighted shape is a guide to the flow path, not a simulation.
   cast.position.z=.16;
   step(t=>{
    const q=t*(path.length-1),i=Math.min(path.length-2,Math.floor(q));
    const mix=j=>T.MathUtils.lerp(path[i][j],path[i+1][j],q-i);
    tip.position.set(mix(0),mix(1),mix(2));tip.visible=t<.998
   });
   view.pitch=-.31;view.span=137
  }else{
   step(t=>{cast.position.z=.12+29*t;cast.rotation.y=.08*t})
  }
 }else if(mode==='close'){
  view.span=180;view.pitch=-.73;
  flipped(4,base);flipped(2,gold);
  const hinge=group(-56,0,0);
  const lid=flipped(5,silicone,hinge);lid.position.x=56;
  const lower=mesh(6,dark),upper=mesh(6,dark);
  lower.position.z=-20;
  for(const x of [-65,65])for(const y of [-36,36]){
   const stop=mesh(7,clay);stop.position.set(x,y,-14);
   drum(2.5,2.5,45,x,y,-.5,steel);
   drum(5,5,1,x,y,-20.5,steel);drum(4.8,4.8,3,x,y,-22.5,dark);
   const washer=drum(5,5,1,x,y,14.5,steel),nut=drum(4.8,4.8,4,x,y,17,dark);
   step(t=>{
    washer.visible=nut.visible=t>.86;
    const lift=13*(1-progress(t,.86,1));washer.position.z=14.5+lift;nut.position.z=17+lift
   })
  }
  step(t=>{
   hinge.rotation.y=-.86*(1-progress(t,0,.61));
   upper.visible=t>.62;
   upper.position.z=8+35*(1-progress(t,.62,.86))
  })
 }else if(mode==='jig'){
  view.span=129;view.pitch=-.52;
  flipped(9,blue);
  const guide=flipped(8,cream);
  // Locator and plunger heads print against the plate, facing away from
  // the back in use. Both shoulders bear on the top of the guide at +7.
  const centers=[[36,0],[-36,18],[-36,-18]];
  const locators=centers.slice(1).map(([x,y])=>{
   const pin=flipped(10,clay);pin.position.set(x,y,10);return pin
  });
  const magnets=centers.map(([x,y])=>drum(3,3,3,x,y,0,steel,root,.67));
  const stop=flipped(11,gold);
  step(t=>{
   const removal=progress(t,.9,1);
   guide.position.z=24*(1-progress(t,0,.15))+21*removal;
   locators.forEach((pin,i)=>{
    const out=progress(t,.45+.2*i,.5+.2*i);
    pin.visible=out<1;
    pin.position.z=10+38*(1-progress(t,.11,.24))+19*out
   });
   stop.visible=false;
   magnets.forEach((disc,i)=>{
    const u=progress(t,.25+.2*i,.45+.2*i);
    disc.visible=u>0;
    disc.position.z=-1.54+17*(1-progress(u,0,.62));
    if(u>.14&&u<1){
     const [x,y]=centers[i];stop.visible=true;
     stop.position.set(x,y,11+20*(1-progress(u,.14,.62))+20*progress(u,.69,1))
    }
   })
  })
 }
 return view
}
