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
  step(t=>{g.position.x=41*Math.sin(t*Math.PI*3);g.position.y=y+32*(1-2*t);g.position.z=z+4*Math.abs(Math.cos(t*3*Math.PI))})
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
 const cast=['tools','cavity','lid','fill','release','jig'].includes(mode);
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
 }else if(cast){
  pitch=-.63;
  if(data){
   const src=new T.BufferGeometry();src.setAttribute('position',new T.Float32BufferAttribute(data[0],3));src.setIndex(data[1]);
   const geom=src.toNonIndexed();src.dispose();geom.computeVertexNormals();geom.computeBoundingBox();
   const max=geom.boundingBox.max.z;
   const part=add(geom,material(mode==='fill'?gold:mode==='release'?cream:blue));
   if(mode==='tools'){
    box(128,104,3,0,0,-2,dark);
    for(let i=-5;i<=5;i++){box(120,.24,.1,0,i*10,-.4,steel);box(.24,100,.1,i*10,0,-.4,steel)}
    step(t=>part.scale.z=.03+.97*t)
   }else if(mode==='cavity'||mode==='lid'){
    const liquid=box(111,87,1,0,0,3,0x9ae7da);Object.assign(liquid.material,{transparent:true,opacity:.75,depthWrite:false});
    const stream=drum(1.5,1.5,1,45,30,0,0xb2f5ed);
    const c=cup(53,26,11,24,0x9ae7da);c.g.rotation.y=-1.24;c.g.position.set(67,30,38);
    step(t=>{const h=2+t*(max-2);liquid.scale.z=Math.max(.1,h-2);liquid.position.z=(h+2)/2;stream.position.z=(h+36)/2;stream.scale.z=36-h;stream.visible=c.g.visible=t<.99})
   }else{
    const tray=pan(121,94,-4,mode==='jig'?0xc2b193:dark);
    if(mode==='jig')box(86,54,6,0,0,0,cream,tray);
    if(mode==='fill'){
     // The tool's actual cast outline stays visible behind the applicator.
     const tip=group();
     drum(1,.42,10,0,0,5,steel,tip);drum(4,3,22,0,0,21,cream,tip);
     drum(5,5,1,0,0,32,clay,tip);tip.rotation.y=.26;
     const path=[[-38,-26],[38,-26],[41,-20],[41,20],[38,26],[-38,26],[-41,20],[-41,-20],[-38,-26]];
     step(t=>{
      const q=t*(path.length-1),i=Math.min(path.length-2,Math.floor(q)),mix=j=>T.MathUtils.lerp(path[i][j],path[i+1][j],q-i);
      tip.position.set(mix(0),mix(1),5+5*t);tip.visible=t<.995
     })
    }
    step(t=>{part.position.z=mode==='jig'?3+32*(1-t):mode==='release'?2+35*t:2;part.scale.z=mode==='fill'?.04+.96*t:1})
   }
  }
 }else if(mode==='close'){
  span=193;pitch=-.69;
  box(128,102,5,0,0,-13,dark);box(118,94,12,0,0,-4,blue);
  const lid=group(-59,0,2);box(118,94,10,59,0,5,0x9ad8c0,lid);
  for(let j=0;j<7;j++)drum(2,2,1,19+j*13,31,10,dark,lid);
  const plate=box(128,102,5,0,0,15,dark);
  for(const x of [-53,53])for(const y of [-42,42])drum(3,3,28,x,y,3,steel);
  step(t=>{lid.rotation.y=-1.08*(1-clamp(t*1.5));plate.position.z=15+47*(1-clamp((t-.68)/.32));plate.visible=t>.67})
 }else{
  model.updateMatrixWorld(true);
  const carrier=group();carrier.scale.setScalar(1000);
  const parts=[],matOnly=cloth,master=['master','face'].includes(mode);
  for(const child of model.children){
   const name=child.name;
   if(!name||name.startsWith('Back')!==backView)continue;
   if(matOnly&&!name.startsWith('Mat'))continue;
   if(!matOnly&&mode!=='mat'&&name.startsWith('Mat'))continue;
   if((mode==='tile'||mode==='print'&&isTile)&&!name.startsWith('Wall'))continue;
   const o=child.clone(true);carrier.add(o);
   o.traverse(m=>{if(m.isMesh){retain(m.geometry);m.material=m.material.clone();
    if(master||mode==='cure')m.material.color.set(mode==='master'?cream:0xafaaa0);
    if(mode==='leaf'||mode==='seal'){m.material.color.set(gold);m.material.metalness=.74;m.material.roughness=.3}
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
   for(const [a,b] of [[36,0],[-36,18],[-36,-18]]){
    const [mx,my]=w>h?[a,b]:meta.reverseBack?[b,-a]:[-b,a];
    const disc=drum(3,3,3,ax+mx,ay+my,-z,steel,root,.78);
    step(t=>{disc.position.z=-z+1.6-(mode==='magnets'?25*(1-t):0)})
   }
   if(mode==='back')step(t=>carrier.parent.rotation.y=.65*(t-.5))
  }else if(['print','tile','bands'].includes(mode)){
   pitch=-.88;
   const bed=box(dims.x+10,dims.y+10,2,0,0,-z-1.2,dark);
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
    level.value=center.z-z+.02+t*dims.z;
    const band=bands.filter(b=>b.height<=level.value+.001).at(-1);
    for(const b of bands){
     b.mesh.material.color.copy(b.height>level.value+.001&&band?band.ink:b.ink)
    }
   });
   step(t=>{head.position.set(dims.x*.37*Math.sin(t*25),dims.y*.39,-z+t*dims.z);head.visible=t<.99})
  }else if(master){
   pan(dims.x+12,dims.y+12,-z-.5,blue);
   step(t=>{carrier.position.z=-center.z+(mode==='master'?32*t:0);if(mode==='face')carrier.scale.z=1000*(.15+.85*t)});
   if(mode==='face')brush(0,z+1)
  }else if(cloth){
   const a=dims.x+20,b=dims.y+20;
   box(a+8,b+8,3,0,0,-z-2,dark);
   const fabric=box(a,b,.4,0,0,z+1,0xfffbec);
   for(const x of [-1,1])for(const y of [-1,1]){
    const disc=drum(5,5,4,x*(a/2-6),y*(b/2-6),z+4,clay);
    step(t=>disc.position.z=z+3+(mode==='cut'?t:1-t)*27)
   }
   const threads=[];
   for(let i=-20;i<=20;i++)threads.push(box(.18,b,.08,i*a/42,0,z+1.22,0xd6caba));
   step(t=>{fabric.visible=mode!=='cut'||t<.76;threads.forEach(o=>o.visible=fabric.visible);fabric.material.transparent=true;fabric.material.opacity=mode==='cut'?1-clamp(t*1.5):.65});
   if(mode==='cut'){const blade=box(4,3,28,0,0,z+15,clay);blade.rotation.y=.35;step(t=>{blade.position.x=ax+(w/2-4)*Math.sin(t*6.28);blade.position.y=ay+(h/2-4)*Math.cos(t*6.28)})}
  }else if(mode==='mask'||mode==='leaf'||mode==='brush'||mode==='seal'){
   if(mode==='mask'||mode==='leaf'){
    box(w,h,.45,ax,ay,z+.8,cream);
    for(let i=0;i<4;i++){
     const side=i%2,s=i<2?1:-1;
     const strip=box(side?5:w+5,side?h+5:5,.3,ax+(side?s*w/2:0),ay+(side?0:s*h/2),z+1.3,0x4899ad);
     step(t=>strip.position.z=z+1.3+(mode==='mask'?24*(1-clamp(t*4-i)):0))
    }
   }
   if(mode==='leaf'){
    for(const o of parts)o.traverse(m=>{if(m.isMesh)step(t=>{m.material.metalness=.14+t*.72;m.material.color.set(0xd8ab6b).lerp(new T.Color(gold),t)})});
    const foil=box(36,32,.23,-dims.x*.31,15,z+2,gold);foil.material.metalness=.87;
    const paper=box(37,33,.15,0,0,0,cream);
    step(t=>{foil.position.z=z+2+35*(1-clamp(t*1.6));paper.position.copy(foil.position);paper.position.z+=.4+25*clamp((t-.62)*3);paper.rotation.y=clamp((t-.62)*3);paper.visible=t<.97})
   }else if(mode!=='mask')brush(0,z+1)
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
   for(const o of parts){
    const take=mode==='mat'?/^Mat/:mode==='rail'?/^(Rail|Slab)/:/^(?!Wall|Rail|Slab|Shutter|Pivot)/;
    if(take.test(o.name)){const base=o.position.z;step(t=>o.position.z=base+(mode==='mat'?-.045:.033)*(1-t))}
   }
  }else step(t=>root.rotation.y=(t-.5)*1.75)
 }
 return {root,span,yaw,pitch,update(t){for(const fn of actors)fn(t)}}
}
