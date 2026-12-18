import * as T from 'three';
import {softboxes} from './scenery.mjs';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const finishes={
 // plaster, cabinetry, trim, enamel
 C01:[0x914530,0x492417,0xe2ad56,0x215153],
 C02:[0xc4a784,0x261e1b,0xbb9154,0x9d341c],
 C03:[0xffe2ac,0x985b31,0xe8ba71,0x176965],
 C04:[0xffefcf,0x70513a,0x27549a,0x1268b2],
 C05:[0x588795,0x683420,0xde9846,0xa7410f],
 C06:[0x2b695a,0x442521,0xc49b50,0xe5aa14],
 C07:[0xc8845e,0x924e2f,0xffc077,0x992f2b],
 C08:[0xdcce93,0x40543b,0xbb8e45,0x357255],
 'space-age':[0xe7dbc5,0x633924,0xbdb6a8,0xfa580c],
 rococo:[0x163a42,0x411e19,0xe2aa51,0x951832],
 kumiko:[0xf2ca8a,0x713719,0xd7924b,0xb73012],
 brutalist:[0x676869,0x333437,0x929598,0xfb600e],
 'greco-roman':[0xead7b6,0xb3a084,0xffebbd,0x367587]
};

export const roomNames=Object.keys(finishes);
const pi=Math.PI;
function grain(random){
 const size=256,pixels=new Uint8Array(size*size*4);
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const i=4*(y*size+x),v=207+26*random()+19*Math.sin(y*2+.7*Math.sin(x*.049)+Math.sin(y*.14));
  pixels.set([v,v,v,255],i)
 }
 const tex=new T.DataTexture(pixels,size,size);
 tex.generateMipmaps=true;tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.needsUpdate=true;return tex
}

export function makeInterior(key){
 let done;
 const ready=new Promise(resolve=>{done=resolve});
 const manager=new T.LoadingManager(()=>done(true));
 manager.onError=()=>done(false);
 const room=new T.Scene(),[wall,wood,trim,accent]=finishes[key];
 room.environment=softboxes();
 const space=key==='space-age',factory=key==='brutalist',roman=key==='greco-roman',japan=key==='kumiko',gold=key==='rococo';
 let seed=roomNames.indexOf(key)+1,disposed=false;
 const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const timber=grain(random),batches=new Map(),materials={
  plaster:new T.MeshStandardMaterial({vertexColors:true,roughness:.86}),
  timber:new T.MeshStandardMaterial({vertexColors:true,roughness:.52,map:timber}),
  metal:new T.MeshStandardMaterial({vertexColors:true,metalness:.48,roughness:.3}),
  glass:new T.MeshStandardMaterial({vertexColors:true,roughness:.23}),
  lamp:new T.MeshBasicMaterial({vertexColors:true})
 };
 function put(g,x,y,z,color,type='plaster',rz=0,ry=0,rx=0){
  const shape=g.index?g.toNonIndexed():g;
  shape.rotateX(rx);shape.rotateZ(rz);shape.rotateY(ry);shape.translate(x,y,z);
  const rgb=new T.Color(color),count=shape.attributes.position.count,colors=new Float32Array(count*3);
  for(let i=0;i<count;i++)rgb.toArray(colors,i*3);
  shape.setAttribute('color',new T.BufferAttribute(colors,3));
  if(!batches.has(type))batches.set(type,[]);
  batches.get(type).push(shape)
 }
 const box=(x,y,z,w,h,d,c,m,r,a)=>put(new T.BoxGeometry(w,h,d),x,y,z,c,m,r,a);
 const round=(x,y,z,w,h,d,b,c,m)=>put(new RoundedBoxGeometry(w,h,d,2,b),x,y,z,c,m);
 const cyl=(x,y,z,r,s,h,c,m,a)=>put(new T.CylinderGeometry(r,s,h,24),x,y,z,c,m,a);
 const ring=(x,y,z,r,t,c,arc=2*pi)=>put(new T.TorusGeometry(r,t,8,48,arc),x,y,z,c,'metal');
 const frame=space||factory?'metal':'timber';
 // Walkable shell, coffered ceiling and paneled side walls.
 box(0,-.11,0,9,.2,10,wood);
 for(let i=0;i<20;i++)box(0,0,i*.5-4.75,9,.04,.492,new T.Color(factory?wall:wood).multiplyScalar(.8+.38*random()),frame);
 box(0,4.35,0,9,.2,10,wall);box(0,2.1,5,9,4.3,.22,wall);
 for(let i=-4;i<=4;i++)box(0,4.17,i,9,.22,.14,wood,frame);
 for(const s of [-1,1]){
  box(4.5*s,2.1,0,.22,4.3,10,wall);
  for(let i=-4;i<=4;i++){
   box(4.32*s,2.1,i,.14,4.25,.14,wood,frame);
   for(const y of [.25,1.1,3.8])box(s*4.3,y,i,.16,.08,1,trim,'metal')
  }
 }
 // A real opening with a view into the adjoining studio.
 box(0,.35,-3.65,9,.7,.32,wall);
 for(const s of [-1,1])box(s*3.45,2.45,-3.65,2.1,3.6,.32,wall);
 box(0,3.96,-3.65,5,.68,.32,wall);
 const maps=['day','night'].map(time=>{
  const tex=new T.TextureLoader(manager).load((space?'hours/orbit':'hours/work/'+key)+'-'+time+'.webp');
  if(roman){tex.repeat.set(.58,.74);tex.offset.set(.36,.22)}
  if(space){tex.repeat.set(.286,.39);tex.offset.set(.042,.494)}
  tex.colorSpace=T.SRGBColorSpace;
  return tex
 });
 const view=maps.map((map,i)=>{
  const plane=new T.Mesh(new T.PlaneGeometry(9.6,4.8),new T.MeshBasicMaterial({map,transparent:!!i}));
  plane.position.set(0,1.58,-5.1+i*.01);room.add(plane);return plane
 });
 box(0,.74,-3.4,5.2,.14,.7,wood,frame);
 if(space){
  const panel=new T.Shape();
  panel.moveTo(-2.53,.43);panel.lineTo(2.53,.43);panel.lineTo(2.53,4.2);panel.lineTo(-2.53,4.2);panel.closePath();
  const port=new T.Path();port.absarc(0,2.23,1.39,0,pi*2,true);panel.holes.push(port);
  put(new T.ExtrudeGeometry(panel,{depth:.14,bevelEnabled:false,curveSegments:40}),0,0,-3.48,wall,'metal');
  for(let i=0;i<3;i++)ring(0,2.23,-3.29+i*.05,1.64-i*.125,.082,i===1?accent:trim);
  for(let i=0;i<20;i++){
   const a=i*pi/10;
   put(new T.SphereGeometry(.03,8,6),1.64*Math.cos(a),2.23+1.64*Math.sin(a),-3.213,wood,'metal')
  }

  box(1.75,2.89,-.34,.083,1.39,.083,accent,'metal',-.72);
  box(1.64,3.64,-.34,.087,1.45,.08,accent,'metal',.88);
  for(let n=0;n<18;n++)box(1.63,1.0,.48+n*.025,.48,.012,.012,0x171311,'metal');
 }else if(factory||japan){
  for(let i=-6;i<=6;i++)box(i*.397,2.18,-3.37,.044,3,.1,wood,frame);
  for(let i=0;i<=8;i++)box(0,.78+i*.35,-3.36,4.85,.032,.09,wood,frame);
  if(factory){
   for(let y of [3.64,3.98])box(0,y,-2.88,9,.09,.25,accent,'metal');
   for(let i=-10;i<=10;i++)box(i*.41,3.81,-2.88,.06,.53,.07,accent,'metal',i%2?.9:-.9)
  }
 }else{
  for(const x of [-1.6,0,1.6]){
   const arch=new T.Shape();
   arch.moveTo(-.8,0);arch.lineTo(-.8,.93);arch.lineTo(.8,.93);arch.lineTo(.8,0);
   arch.absarc(0,0,.8,0,pi,false);
   put(new T.ExtrudeGeometry(arch,{bevelEnabled:false,depth:.18}),x,2.78,-3.65,wall);
   ring(x,2.78,-3.4,.795,.086,trim,pi);
   ring(x,2.78,-3.4,.70,.026,trim,pi);
   if(!roman)for(let j=-2;j<=2;j++){
    box(x+j*.25,1.8,-3.47,.022,2.05,.04,wood,frame);
    const a=j*.58;
    box(x+.34*Math.sin(a),2.78+.34*Math.cos(a),-3.47,.022,.71,.04,trim,'metal',-a)
   }
   box(x,2.78,-3.44,1.6,.042,.1,trim,'metal');
   if(gold||key==='C06')for(let j=0;j<12;j++)ring(x+.52*Math.cos(j*pi/11),2.78+.52*Math.sin(j*pi/11),-3.32,.077,.025,j%2?trim:accent)
  }
  for(const x of [-2.4,-.8,.8,2.4]){
   cyl(x,1.78,-3.35,.078,.103,2.04,roman?wall:wood,frame);
   for(const y of [.83,.93,2.63,2.71,2.77])cyl(x,y,-3.35,.145,.148,.056,trim,'metal');
   if(roman)for(let i=0;i<16;i++)cyl(x+.097*Math.cos(i*pi/8),1.78,-3.35+.097*Math.sin(i*pi/8),.018,.021,1.72,wall)
  }
 }
 // Recessed cabinets, individual volumes, ceramics and stores.
 for(const s of [-1,1]){
  const x=3.36*s;
  box(x,1.86,-3.25,1.68,3.72,.18,wood,frame);
  for(const dx of [-.81,.81])box(x+dx,1.86,-3,.09,3.72,.62,wood,frame);
  for(let i=0;i<6;i++){
   const y=.3+i*.61;
   box(x,y,-3,1.68,.065,.63,wood,frame);
   box(x,y,-2.68,1.66,.024,.018,trim,'metal');
   if(i===5)continue;
   if(key==='C01'||key==='C02'||japan||gold){
    for(let j=-5;j<=5;j++){
     const h=.29+random()*.23,b=x+j*.134;
     box(b,y+.04+h/2,-2.93,.128,h,.36,[accent,wood,wall,0x382621,0x575338][Math.floor(random()*5)],'timber');
     for(let dy of [.055,h-.055])box(b,y+.04+dy,-2.743,.123,.012,.011,trim,'metal')
    }
   }else for(let j=-2;j<=2;j++){
    const h=.18+.19*random(),u=x+j*.3;
    cyl(u,y+.04+h/2,-2.95,.106,.12,h,j%2?accent:wall,'glass');
    cyl(u,y+.04+h,-2.95,.065,.106,.073,trim,'metal')
   }
  }
 }
 // Bench, joinery, local light fixture and tools.
 const top=space?0xebe1ce:roman?wall:factory?0x75777b:wood;
 for(const x of [-2.05,2.05])for(const z of [-.85,.85])box(x,.47,z,.19,.94,.19,wood,frame);
 round(0,.89,0,4.65,.18,2.22,.07,top,space?'glass':frame);
 box(0,.82,1.11,4.46,.024,.016,trim,'metal');

 const lampX=1.17;
 if(key==='C07'||key==='C03'){
  for(let i=0;i<6;i++){
   const x=.75+i*.2;
   cyl(x,1.125,.62,.077,.077,.26,i%2?accent:0xd99852,'timber');
   for(let y of [1.0,1.26])cyl(x,y,.62,.084,.084,.02,wood,'timber')
  }
 }
 if(key==='C01'||key==='C02'||key==='C05'){
  for(let i=0;i<4;i++)box(.52,.989+i*.008,.29,.82,.006,.53,0xedd5a8,'timber',0,.055*i-.2);
  for(let i=0;i<2;i++)cyl(.88,1.04,.46+i*.08,.019,.019,.68,accent,'timber',1.64)
 }
 if(key==='C04'||key==='C08'||key==='C06'){
  cyl(-2.24,2.41,-2.72,.016,.024,2.8,0x405125);
  for(let i=0;i<23;i++){
   const x=-2.24+(i%2?.049:-.049),y=1.26+random()*2.47;
   put(new T.SphereGeometry(.071,8,5).scale(1,1.84,.45),x,y,-2.73,i%4===0?0xf62a71:0x427236,'glass',i%2?.68:-.68)
  }
 }
 cyl(lampX,3.33,-.27,.014,.014,1.88,wood,'metal');
 cyl(lampX,2.52,-.27,.09,.36,.33,accent,'glass');
 cyl(lampX,2.35,-.27,.354,.354,.032,trim,'metal');
 cyl(lampX,2.33,-.27,.337,.337,.014,0xffe8b2,'lamp');
 cyl(1.28,1.14,-.36,.124,.109,.32,trim,'metal');
 for(let j=0;j<14;j++)cyl(1.28+random()*.14-.07,1.34,-.43+random()*.14,.009,.012,.37+random()*.22,j%2?wood:accent,frame,random()*.38-.19);
 if(!space)for(let j=0;j<4;j++)box(.87,1.01+j*.045,-.52,.42,.044,.38,j%2?accent:wall,'timber',0,random()*.3);
 for(let j=0;j<3;j++)cyl(1.02+j*.14,1.045,.18,.061,.061,.13,[accent,wall,trim][j],'glass');
 if(gold||key==='C04'||key==='C06'){
  for(let s of [-1,1])for(let i=0;i<12;i++){
   const x=s*(2.56+i*.14);
   ring(x,3.87,-3.08,.088,.013,trim);
   box(x,3.87,-3.09,.09,.09,.036,accent,'glass',pi/4)
  }
 }
 for(const [type,list] of batches){
  const mesh=new T.Mesh(mergeGeometries(list),materials[type]);
  mesh.castShadow=type!=='lamp';mesh.receiveShadow=true;room.add(mesh)
 }
 batches.clear();
 // A soft contact shadow under the model, independent of shadow map resolution.
 const canvas=document.createElement('canvas');canvas.width=canvas.height=96;
 const ctx=canvas.getContext('2d'),gradient=ctx.createRadialGradient(48,48,0,48,48,48);
 gradient.addColorStop(0,'rgba(28,11,4,.62)');gradient.addColorStop(1,'rgba(28,11,4,0)');
 ctx.fillStyle=gradient;ctx.fillRect(0,0,96,96);
 const shadow=new T.Mesh(new T.PlaneGeometry(space?2.7:1.19,.68),new T.MeshBasicMaterial({transparent:true,map:new T.CanvasTexture(canvas),depthWrite:false}));
 shadow.rotation.x=-pi/2;shadow.position.set(space?0:-1.03,.982,-.38);room.add(shadow);
 const sun=new T.DirectionalLight(0xffe4bf,2.3),sky=new T.HemisphereLight(0xfff6eb,0xe6b490,1.55);
 sun.position.set(-2.9,3.45,2.8);sun.castShadow=true;sun.shadow.mapSize.setScalar(matchMedia("(pointer:coarse)").matches?512:1024);
 Object.assign(sun.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.1,far:14});
 sun.shadow.normalBias=.012;sun.shadow.bias=-.0003;
 const bulb=new T.PointLight(0xffbd71,3,6);
 bulb.position.set(lampX,2.22,-.27);const fill=new T.PointLight(0xffcf95,2.7,5);
 fill.position.set(-1.42,2.65,.94);room.add(sun,sky,bulb,fill);
 const moon=new T.Color(0x799cff),day=new T.Color(0xffe4bf);
 function light(t){
  room.environmentIntensity=.44-.24*t;
  sun.color.copy(day).lerp(moon,t);sun.intensity=2.58-t*1.33;
  sky.intensity=1.7-.98*t;bulb.intensity=1.6+t*4.3;fill.intensity=2.5+2*t;
  view[1].material.opacity=t
 }
 function release(root){
  root.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.map?.image?.close?.();o.material.map?.dispose();o.material.dispose()}})
 }
 new GLTFLoader(manager).load('hours/work/'+key+'.glb',({scene})=>{
  if(disposed){release(scene);return}
  const bounds=new T.Box3().setFromObject(scene),size=bounds.getSize(new T.Vector3()),mid=bounds.getCenter(new T.Vector3());
  const scale=(space?2.08:key==='C05'?1.73:1.03)/Math.max(...size.toArray());
  scene.scale.setScalar(scale);
  if(factory)scene.rotation.y=2.64;
  scene.position.set((space?0:-1.03)-mid.x*scale,.983-bounds.min.y*scale,-.38-mid.z*scale);
  scene.traverse(o=>{
   if(!o.isMesh)return;
   o.castShadow=o.receiveShadow=true;
   if(roman){
    o.material.map?.image?.close?.();o.material.map?.dispose();o.material.map=null;o.material.color.set(0xf1dfc9);
    o.material.roughness=.72;o.material.metalness=0
   }
  });
  room.add(scene)
 },undefined,()=>console.warn('Missing workshop prop',key));
 return {room,light,ready,dispose(){disposed=true;release(room);sun.shadow.dispose();timber.dispose()}}
}
