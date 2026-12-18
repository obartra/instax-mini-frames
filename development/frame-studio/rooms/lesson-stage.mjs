import {castStage} from './cast-stage.mjs';
import {rococoStage} from './rococo-stage.mjs';
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

// Scene units here are millimetres. Guides reuse the frame's decoded geometry.
// All mutable materials belong to the guide and are released on step changes.
export function lessonStage(model,meta,mode,data,retain){
 const root=new T.Group();root.scale.setScalar(.001);
 const actors=[],step=fn=>actors.push(fn),clamp=x=>Math.min(1,Math.max(0,x));
 const clay=0xde794a,blue=0x57baad,cream=0xfff0cd,dark=0x264450,gold=0xfbc254,steel=0xb6c3cc;
 const material=(color,metalness=0)=>new T.MeshStandardMaterial({color,metalness,roughness:metalness?.31:.64});
 function add(g,m,x=0,y=0,z=0,parent=root){
  const o=new T.Mesh(g,m);o.position.set(x,y,z);parent.add(o);return o
 }
 const box=(w,h,d,x,y,z,c,parent,r=1)=>add(new RoundedBoxGeometry(w,h,d,2,Math.min(r,d/2,h/2,w/2)),material(c),x,y,z,parent);
 function drum(rt,rb,h,x,y,z,c,parent,metal=0){
  const o=add(new T.CylinderGeometry(rt,rb,h,48).rotateX(Math.PI/2),material(c,metal),x,y,z,parent);return o
 }
 function ring(r,t,x,y,z,c,parent){return add(new T.TorusGeometry(r,t,8,56),material(c),x,y,z,parent)}
 function group(x=0,y=0,z=0){const g=new T.Group();root.add(g);g.position.set(x,y,z);return g}
 function pan(w,h,z,c){
  const g=group(0,0,z);box(w,h,3,0,0,-1.5,c,g);
  for(const s of [-1,1]){box(w,3,9,0,s*(h-3)/2,4,c,g);box(3,h-4,9,s*(w-3)/2,0,4,c,g)}
  return g
 }
 function brush(y,z){
  const g=group(0,y,z);box(15,4,10,0,0,5,cream,g);box(16,5,7,0,0,13,steel,g);
  drum(2,4,37,0,0,34,clay,g);g.rotation.y=.38;g.rotation.x=-.24;
  step(t=>{g.position.x=25*Math.sin(t*Math.PI*3);g.position.y=y;g.position.z=z+4*Math.abs(Math.cos(t*3*Math.PI))})
 }
 function cup(x,y,r,h,color){
  const g=group(x,y,0);
  const glass=drum(r,r*.79,h,0,0,h/2,0xdaf9fa,g);
  Object.assign(glass.material,{transparent:true,opacity:.25,depthWrite:false,side:T.DoubleSide});
  ring(r,.9,0,0,h,cream,g);ring(.79*r,.7,0,0,0,steel,g);
  for(let i=1;i<6;i++)box(i%2?4:7,1,.65,0,-r*(.79+.21*i/6),h*i/6,cream,g);
  const fluid=drum(.94*r,.77*r,1,0,0,.5,color,g);
  const level=h=>{fluid.scale.z=h;fluid.position.z=h/2};
  level(h*.66);return {g,fluid,level}
 }
 let yaw=-.26,pitch=-.55,span=165;
 const [cx,cy,,w,h]=meta.sheet;
 const backView=['back','magnets','jig'].includes(mode);
 const cast=['tools','cavity','lid','fill','release','jig','close'].includes(mode);
 const mix=['cement','resin','silicone'].includes(mode);
 const cloth=['linen','cut'].includes(mode);
 const isTile=meta.key.startsWith('mediterranean');
 if(mix){
  pitch=-.92;span=149;
  const cement=mode==='cement',resin=mode==='resin';
  box(127,78,5,0,0,-5,dark,root,4);
  const base=cement?0xc9bbab:resin?0xffc052:0x6ccebd;
  const a=cup(-33,0,18,40,base),b=cup(18,-6,23,48,cream);
  const stick=cement?drum(1.5,1.5,65,0,0,0,steel):box(5,2,67,0,0,0,0xdeac69);
  if(cement){drum(7,7,2,0,0,-25,steel,stick);box(6,3,15,0,0,32,dark,stick)}
  const stream=drum(2,2,1,0,0,0,base);
  step(t=>{
   const u=clamp(t*3),v=clamp((t-.28)*2.3),s=clamp((t-.54)*2.2);
   a.g.position.set(-33+17*u,-2,54*u);a.g.rotation.y=1.46*v;
   a.level(26*(1-v)+.4);b.level(13+20*v);
   b.fluid.material.color.set(cream).lerp(new T.Color(base),.35*v+.5*s);
   const top=new T.Vector3(18,0,40).applyQuaternion(a.g.quaternion).add(a.g.position);
   const end=new T.Vector3(18,-6,13+20*v),dir=top.clone().sub(end);
   stream.position.copy(top).lerp(end,.5);stream.scale.z=dir.length();stream.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),dir.normalize());stream.visible=v>.22&&v<.98;
   stick.position.set(18+10*Math.sin(18*s),-6+10*Math.cos(18*s),38+20*(1-clamp(v*2)));stick.rotation.x=.2;stick.rotation.y=.18;stick.rotation.z=40*s
  })
 }else if(['master','face','cure'].includes(mode)){
  // A small test coupon. Each recess is open at the top of the silicone.
  const master=mode==='master',face=mode==='face';
  const mold=pan(94,70,-7,blue),sample=group(0,0,0);
  const c=master?cream:0xb7afa2;
  for(let i=-2;i<=2;i++){
   box(7,64,4,i*16,0,2,blue,mold);
   if(i<2)box(9,64,4,i*16+8,0,-5,c,sample)
  }
  for(const sign of [-1,1])box(8.5,64,4,sign*39.75,0,2,blue,mold);
  box(88,64,4,0,0,-1,c,sample);
  span=135;pitch=-.8;
  if(face){
   const tip=group();box(10,4,12,0,0,6,cream,tip);drum(2,4,35,0,0,27,clay,tip);tip.rotation.y=.45;
   step(t=>{tip.position.set(-24+48*t,24*Math.sin(t*4*Math.PI),-3+4*t);tip.visible=t<.99;
    sample.scale.z=.02+.98*t;sample.position.z=-7*(1-sample.scale.z)})
  }else step(t=>{sample.position.z=31*t;sample.rotation.x=1.06*t})
 }else if(cast){
  ({yaw,pitch,span}=castStage(mode,data,{root,step,clamp,clay,blue,cream,dark,gold,steel,material,add,box,drum,ring,group,pan,brush,cup}));
 }else{
  model.updateMatrixWorld(true);
  const carrier=group();carrier.scale.setScalar(1000);
  const parts=[],matOnly=cloth;
  for(const child of model.children){
   const name=child.name;
   if(!name||name.startsWith('Back')!==backView)continue;
   if(matOnly&&!name.startsWith('Mat'))continue;
   if(!matOnly&&mode!=='mat'&&name.startsWith('Mat'))continue;
   if((mode==='tile'||mode==='print'&&isTile)&&!name.startsWith('Wall'))continue;
   if(mode==='shutters'&&!/^(Wall|Shutter|Pivot)/.test(name))continue;
   if(mode==='trim'&&isTile&&/^(Rail|Slab)/.test(name))continue;
   const o=child.clone(true);carrier.add(o);
   o.traverse(m=>{if(m.isMesh){retain(m.geometry);m.material=m.material.clone();


   }});
   parts.push(o)
  }
  root.updateMatrixWorld(true);
  const bounds=new T.Box3().setFromObject(carrier,true),center=bounds.getCenter(new T.Vector3()).multiplyScalar(1000);
  const dims=bounds.getSize(new T.Vector3()).multiplyScalar(1000);
  carrier.position.copy(center).negate();
  const z=dims.z/2,ax=cx-center.x,ay=cy-center.y;
  span=Math.max(dims.x,dims.y)*1.38+14;
  if(backView){
   pitch=-.39;yaw=2.83;span=137;
   if(mode==='magnets')for(const [a,b] of [[36,0],[-36,18],[-36,-18]]){
    const [mx,my]=w>h?[a,b]:meta.reverseBack?[b,-a]:[-b,a];
    const disc=drum(3,3,3,ax+mx,ay+my,-z,steel,root,.78);
    step(t=>{disc.position.z=-z+1.6-25*(1-t)})
   }
   if(mode==='back')step(t=>carrier.parent.rotation.y=.65*(t-.5))
  }else if(['print','tile','bands'].includes(mode)){
   pitch=-.88;

   const head=group();box(13,12,9,0,0,10,steel,head);drum(4,.8,6,0,0,3,gold,head);
   // Keep the visible top closed as each course rises. The colors are
   // sampled from this frame, including any personal filament mapping.
   const level={value:0};
   const bands=[];
   for(const o of parts)o.traverse(m=>{if(m.isMesh){
    m.geometry.computeBoundingBox();
    const {min,max}=m.geometry.boundingBox;
    bands.push({height:min.z*1000,top:max.z*1000,ink:m.material.color.clone(),mesh:m});
    m.material.customProgramCacheKey=()=> 'print-course';
    m.material.onBeforeCompile=s=>{
     s.uniforms.buildZ=level;
     s.vertexShader='uniform float buildZ;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.z=min(transformed.z,buildZ*.001);')
    }
   }});
   bands.sort((a,b)=>a.height-b.height);
   step(t=>{
    level.value=center.z-z+.02+(.065+.935*t)*dims.z;
    const band=bands.filter(b=>b.height<=level.value+.001).at(-1);
    for(const b of bands){
     b.mesh.material.color.copy(b.height>level.value+.001&&band?band.ink:b.ink)
    }
   });
   step(t=>{head.position.set(dims.x*.37*Math.sin(t*25),dims.y*.39,-z+(.065+.935*t)*dims.z);head.visible=t<.99})
  }else if(cloth||['mask','size','leaf','seal'].includes(mode)){
   rococoStage(mode,{root,step,clamp,clay,blue,cream,dark,gold,steel,material,add,box,drum,ring,group,pan,brush,cup,parts,carrier,dims,center,z,ax,ay,w,h,meta})
  }else if(mode==='brush'){
   brush(dims.y*.39,z)
  }else if(mode==='shutters'){
   pitch=-.16;yaw=-.13;
   for(const o of parts.filter(o=>/^(Shutter|Pivot-cap)/.test(o.name))){
    const right=new T.Box3().setFromObject(o).getCenter(new T.Vector3()).x>0;
    const mirror=new T.Matrix4().makeScale(right?-1:1,1,1);
    const pivot=(x,z,a)=>new T.Matrix4().makeTranslation(x,0,z).multiply(new T.Matrix4().makeRotationY(-a*Math.PI/180)).multiply(new T.Matrix4().makeTranslation(-x,0,-z));
    const pose=(a,f)=>{const m=pivot(-.0236,.00875,a);if(/inner|Pivot-cap/.test(o.name))m.multiply(pivot(-.0116,.0067,-f));return mirror.clone().multiply(m).multiply(mirror)};
    const reset=pose(145,180).invert().multiply(o.matrix);o.matrixAutoUpdate=false;
    step(t=>{o.matrix.copy(pose(160*clamp(t/.7),180*clamp((t-.7)/.3)).multiply(reset));o.matrixWorldNeedsUpdate=true})
   }
  }else if(mode==='mat'||mode==='rail'||mode==='trim'&&isTile){
   if(mode==='mat'){yaw=2.55;pitch=-.37}
   for(const o of parts){
    const take=mode==='mat'?/^Mat/:mode==='rail'?/^(Rail|Slab)/:/^(?!Wall|Rail|Slab|Shutter|Pivot)/;
    if(take.test(o.name)){const base=o.position.z;step(t=>o.position.z=base+(mode==='mat'?-.045:.033)*(1-t))}
   }
  }else step(t=>root.rotation.y=(t-.5)*1.75)
 }
 return {root,span,yaw,pitch,update(t){for(const fn of actors)fn(t)}}
}
