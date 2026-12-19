import {breakfast} from './breakfast.mjs';
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
let dome;
// A miniature photographic studio with luminous overhead strips and bounce cards.
export function softboxes(){
 if(dome)return dome;
 const c=document.createElement('canvas');c.width=512;c.height=256;
 const p=c.getContext('2d'),g=p.createLinearGradient(0,0,0,256);
 ['#faf8ff','#8a90af','#141024','#958283','#382739'].forEach((s,i)=>g.addColorStop(i/4,s));
 p.fillStyle=g;p.fillRect(0,0,512,256);
 for(const [x,y,w,h] of [[12,50,75,56],[148,18,166,34],[322,48,14,95],[395,40,74,68],[380,140,125,5]]){
 p.fillStyle='#fffef5';p.fillRect(x,y,w,h)}
 dome=new T.CanvasTexture(c);dome.mapping=T.EquirectangularReflectionMapping;dome.colorSpace=T.SRGBColorSpace;return dome
}
// The far field is a film matte. Everything crossing the focal plane is geometry.
export function setStage(scene,hero,size,opts,host,renderer){
 const n=opts.chapter,aspect=host.clientWidth/host.clientHeight,wide=aspect>=1.15;
 const camera=new T.PerspectiveCamera(35,aspect,.08,26);
 const width=Math.min(wide?1.49:1.01,aspect*(wide?1.22:1.95));
 const unit=width/1.65,d=4.5;
 camera.setViewOffset(1000*aspect,1000,wide?-157*aspect:0,wide?34:21,1000*aspect,1000);
 hero.scale.setScalar(width/Math.max(size.x,size.y));
 scene.environment=softboxes();scene.environmentIntensity=.62;
 const [key,fill,rim]=scene.children.slice(2);
 const colors=[
 [0xffdfae,0x8bdcff,0xff571c],[0xffe0b7,0xc4edff,0xffafa3],
 [0xffd5a1,0xbfd6ff,0xffedca],[0xfff0cc,0x73b7ff,0xffcf85],
 [0xffbe70,0x8dbbff,0xff913d],[0xd9ecff,0xa8c4dd,0xff5b1a]
 ][n];
 [key,fill,rim].forEach((l,i)=>{l.color.set(colors[i]);l.intensity=[2.75,1.1,4.3][i]});
 scene.children[1].intensity=[.98,.83,.68,.83,.74,.62][n];
 if(n===2||n===5){fill.position.set(-4,0,2);fill.intensity=.73}
 if(n===4)rim.color.set(0xffb358);
 key.position.set(n===5||n===2?3:-3,3.4,n===5?1.6:3.4);if(n!==2&&n!==5)fill.position.set(4,.6,2);
 rim.position.set(n===5?4:1,n===5?-1:2,n===5?-.65:-3);
 if(n===5)rim.intensity=2.4;
 renderer.shadowMap.enabled=opts.rich;
 if(opts.rich){
 key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.normalBias=.0016;key.shadow.bias=-.00018;
 Object.assign(key.shadow.camera,{left:-1.3,right:1.3,top:1.3,bottom:-1.3,near:1,far:10});key.shadow.camera.updateProjectionMatrix()
 }
 function finish(hero,gilt=opts.gilt){hero.traverse(o=>{
 if(!o.isMesh||!o.material.isMeshStandardMaterial)return;
 o.castShadow=o.receiveShadow=opts.rich;
 const m=o.material;m.roughness=[.27,.44,.62,.52,.6,.77][n];m.envMapIntensity=.5;
 if(n>0){
  // Preserve hue in bright facets. Fine surface variation stays on the
  // physical frame as it turns, never on the print or the sample photo.
  m.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec3 surfacePoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n surfacePoint=position;');
   shader.fragmentShader='varying vec3 surfacePoint;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    float peak=max(max(outgoingLight.r,outgoingLight.g),outgoingLight.b);
    float shoulder=max(peak-.69,0.);
    outgoingLight*=(peak-shoulder+shoulder/(1.+3.3*shoulder))/max(.0001,peak);
    vec3 cell=fract(floor(surfacePoint*6200.)*.1031);
    cell+=dot(cell,cell.yzx+33.33);
    float tooth=fract((cell.x+cell.y)*cell.z)-.5;
    outgoingLight*=1.+tooth*.059;
    #include <opaque_fragment>`);
  }
 }
 if(gilt&&m.name==='Antique gold'){m.metalness=.57;m.roughness=.32;m.envMapIntensity=1.1}
 })}
 finish(hero);
 if(n===0&&!opts.original){
  const film=breakfast(scene,hero,size,opts,aspect,camera,renderer);
  const light=film.finish;film.finish=g=>{finish(g);light(g)};return film
 }
 const cabin=null;
 const field=new T.Group();scene.add(field);field.scale.setScalar(unit);
 let seed=n+41;const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const actors=[],mat=(color,metalness=0,roughness=.54)=>new T.MeshStandardMaterial({color,metalness,roughness,side:T.DoubleSide});
 const brass=mat(0xffb94c,.81,.23),silver=mat(0xe3ecff,.92,.17),pearl=mat(0xffefdf,.28,.17),red=mat(0xff4112,.17,.28);
 function mesh(parent,g,m,x=0,y=0,z=0){const a=new T.Mesh(g,m);a.position.set(x,y,z);parent.add(a);return a}
 function actor(x,y,z,s,angle,kind){
 const a=new T.Group();field.add(a);
 actors.push({a,x,y,z,s,angle,kind,q:rnd()});return a
 }
 const sphere=new T.SphereGeometry(1,n===1?12:22,n===1?8:16);
 function ball(a,m,x,y,z,s){mesh(a,sphere,m,x,y,z).scale.setScalar(s)}
 function rod(a,m,p,q,r){
 const v=new T.Vector3(...p),u=new T.Vector3(...q),axis=u.clone().sub(v);
 const b=mesh(a,new T.CylinderGeometry(r,r,axis.length(),9),m);
 b.position.copy(v.lerp(u,.5));b.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),axis.normalize())
 }
 function facet(a,m,...p){
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p.flat(),3));g.computeVertexNormals();mesh(a,g,m)
 }
 if(n===0){
 const sat=actor(cabin&&!wide?.87:1.04,cabin&&!wide?.98:.72,.36,.17,-.58,'orbit');
 ball(sat,silver,0,0,0,1);
 mesh(sat,new T.TorusGeometry(1,.055,8,44),red).rotation.x=1.4;
 for(let j=0;j<4;j++){
 const x=Math.sin(j*1.57+.58),z=Math.cos(j*1.57+.58);
 rod(sat,silver,[x*.8,-.44,z*.8],[x*1.45,-2.48,z*1.45],.032);
 ball(sat,red,x*1.45,-2.48,z*1.45,.074)
 }
 ball(sat,red,0,1,0,.12);
 if(!cabin){const ring=actor(0,0,-2.24,1,.32,'halo');
 for(const radius of [1.35,1.42])mesh(ring,new T.TorusGeometry(radius,.009,6,100),radius>1.4?brass:silver).rotation.x=1.02;
 for(let j=0;j<8;j++)ball(actor(-1.02-rnd()*.65,-.55+rnd()*.68,rnd(),.018+rnd()*.075,0,'orbit'),j%3?silver:red,0,0,0,1)}
 }
 if(n===1||n===3||n===4){
 const petals=[mat(n===4?0xcb2012:n===1?0xff7692:0xf72669),mat(n===4?0xeb6415:n===1?0xffb6a4:0xb70b53)];
 const leaf=new T.SphereGeometry(1,10,8).scale(.61,1,.061),p=leaf.attributes.position;
 for(let j=0;j<p.count;j++)p.setZ(j,p.getZ(j)+.45*p.getX(j)**2+.24*p.getY(j)**2);
 leaf.computeVertexNormals();
 for(let j=0;j<(opts.rich?17:9);j++){
 const t=rnd()*Math.PI*2,r=1.12+rnd()*.8;
 const a=actor(r*Math.cos(t),r*Math.sin(t),rnd()*1.8-.7,.018+rnd()**3*.069,rnd()*6,'wind');
 if(n===4){
 for(let k=-2;k<3;k++){const blade=mesh(a,leaf,petals[j%2],Math.sin(k*.58)*.48,Math.cos(k*.58)*.48,0);blade.scale.set(.27,.65,.36);blade.rotation.z=-k*.58}
 }else mesh(a,leaf,petals[j%2])
 }
 }
 if(n===1){
 for(let j=0;j<17;j++){
 const t=j/16,theta=3.37+2.03*t;
 ball(actor(1.43*Math.cos(theta),1.12*Math.sin(theta)+.055*Math.sin(11*t),.1+t*.5,.012+.011*t,0,'strand'),pearl,0,0,0,1)
 }
 for(let j=0;j<6;j++)ball(actor(.84+rnd()*.77,-.63+rnd()*1.6,rnd()*.96,.018+rnd()*.026,0,'stone'),j%4?pearl:brass,0,0,0,1)
 }
 if(n===4){
 const paper=mat(n===4?0xffe3af:0xfffdf0),fold=mat(n===4?0xd47c28:0x699abb);
 for(const [x,y,z,s,r] of [[.9,-.74,.22,.115,-.26]]){
 const a=actor(x,y,z,s,r,'flight');
 for(const side of [-1,1]){
 const b=[0,-.22,0],h=[.75,0,0],p=[-.38,.28,.4*side],tip=[-1.23,.99,side*1.32];
 facet(a,paper,b,h,p);facet(a,paper,p,h,tip);facet(a,fold,b,p,[-1.21,-.12,0]);
 if(n===4){facet(a,paper,h,[.94,.84,0],[.54,.02,.21*side]);facet(a,fold,[.94,.84,0],[1.26,.61,0],[.88,.61,side*.14])}
 }
 }
 }
 if(n===2||n===5){
 const chalk=mat(n===2?0xe3c496:0x797779,.03,.86),dark=mat(n===2?0x8a6646:0x24292e,.08,.82);
 for(let j=0;j<(opts.rich?28:15);j++){
 const theta=rnd()*6.28,r=1.14+rnd()*1.21;
 const a=actor(Math.cos(theta)*r,Math.sin(theta)*r,rnd()*1.8-.85,.012+rnd()**4*.079,rnd()*6,'stone');
 const g=n===2?new T.IcosahedronGeometry(1,1):new RoundedBoxGeometry(1.55,.88,1.18,1,.035);
 const pos=g.attributes.position;
 for(let k=0;k<pos.count;k++){
 const x=pos.getX(k),y=pos.getY(k),z=pos.getZ(k);
 const r=1+(n===2?.21:.021)*Math.cos(7*x+3*z)*Math.sin(9*y+3*x);
 pos.setXYZ(k,x*r,y*r,z*r)
 }
 g.computeVertexNormals();
 mesh(a,g,j%3?chalk:dark).scale.y=.48+rnd()
 }
 }
 // Batch repeated petals and pearls without changing the actors' paths.
 const repeated=new Map(),batches=[];
 for(const {a} of actors)for(const mesh of a.children){
  const id=mesh.geometry.uuid+mesh.material.uuid;
  if(!repeated.has(id))repeated.set(id,[]);
  repeated.get(id).push({a,mesh})
 }
 for(const list of repeated.values()){
  if(list.length<2)continue;
  const {geometry,material}=list[0].mesh;
  const batch=new T.InstancedMesh(geometry,material,list.length);
  batch.frustumCulled=false;batch.instanceMatrix.setUsage(T.DynamicDrawUsage);
  field.add(batch);batches.push({list,batch});
  for(const {a,mesh} of list){mesh.updateMatrix();a.remove(mesh)}
 }
 const local=new T.Matrix4();
 const dust=[],spark=new T.BufferGeometry();
 for(let i=0;i<155;i++){let t=6.28*rnd(),r=1+rnd()*1.65;dust.push(r*Math.sin(t),r*Math.cos(t),rnd()*2-1)}
 spark.setAttribute('position',new T.Float32BufferAttribute(dust,3));
 const motes=new T.Points(spark,new T.PointsMaterial({color:colors[0],size:.012,opacity:.73,transparent:true}));field.add(motes);
 const projected=new T.Vector3();
 const tilt=[-.21,.065,-.057,.043,-.07,.09][n],yaw=[-.31,.16,-.19,.13,-.18,.22][n];
 function pose(px,py,t=1){
 const f=1-t,turn=[1,-1,1,-1,-1,1][n];
 const sweep=Math.sin(t*Math.PI);
 camera.position.set(px*.43+turn*f*[.84,.64,.29,1.24,.49,.28][n],py*.32+f*[.3,-.6,-.72,.37,.46,-.55][n],d+f*[.49,-.3,.74,.55,.35,.6][n]);
 cabin?.pose(px,py,f);camera.lookAt(0,0,0);camera.updateMatrixWorld();
 hero.rotation.set(.08+py*.045+f*[.44,-.18,.89,.14,-.19,-.72][n],
 yaw+px*.19+turn*f*[1.46,.91,.56,1.14,.75,.46][n],
 tilt+f*[.49,-.29,.22,-.17,.46,-.25][n]+sweep*[.22,.15,-.11,.08,-.21,.08][n],'YXZ');
 hero.position.set(f*[-.34,.16,-.14,.48,-.35,.04][n]*unit,f*f*[-.46,.24,.58,-.12,-.22,-.53][n],0);
 field.rotation.set(-py*.044,-px*.082,0);motes.rotation.z=f*.6;
 const strength=Math.min(1,8*Math.hypot(px,py))*t;
 if(strength)field.updateMatrixWorld();
 for(const {a,x,y,z,s,angle,kind,q} of actors){
 let X=x,Y=y,Z=z,roll=angle;
 if(kind==='orbit'||kind==='halo'){X-=f*(kind==='halo'?0:1.3);Y+=f*.56;roll-=f*1.8;Z-=f*2}
 if(kind==='wind'||kind==='flight'){X-=f*(1+q*2);Y+=f*(kind==='wind'?1.4:-.62)+.4*Math.sin(f*5+q)-.4*Math.sin(q);roll+=f*(kind==='flight'?1:4)}
 if(kind==='stone'||kind==='steel'){X*=1-.75*f;Y=Y*(1-.79*f)+.64*t*f;Z-=f*.96;roll+=f*3.7}
 if(kind==='strand'){X+=f*.42;Y+=f*2;Z-=f*1.2}
 if(strength && kind!=='halo'){
  projected.set(x,y,z).applyMatrix4(field.matrixWorld).project(camera);
  const dx=(projected.x*.5-px)*aspect,dy=projected.y*.5+py;
  const influence=strength*Math.exp(-32*(dx*dx+dy*dy));
  const light=kind==='wind'||kind==='flight';
  const lift=influence*(light?.48:kind==='strand'?.16:.25);
  X+=lift*dx;Y+=lift*dy;roll+=influence*dx*(light?1.3:.43)
 }
 a.position.set(X,Y,Z);a.scale.setScalar(s);a.rotation.set(kind==='wind'?q*2.3+f*5:f*.9,kind==='flight'?.61:q*.79+f,roll)
 }
 for(const {list,batch} of batches){
  list.forEach(({a,mesh},i)=>{a.updateMatrix();batch.setMatrixAt(i,local.multiplyMatrices(a.matrix,mesh.matrix))});
  batch.instanceMatrix.needsUpdate=true
 }
 }
 const ambient=scene.children[1],dayKey=key.color.clone(),dayFill=fill.color.clone();
 const startX=key.position.x,base=ambient.intensity,baseFill=fill.intensity;
 const moon=new T.Color([0,0x97b2ff,0x98c4ff,0x95bfff,0xc2d4ff,0xa2baff][n]);
 const glow=new T.Color([0,0xffb167,0xffbd76,0xffbb69,0xff8e3c,0xff723b][n]);
 let phase=Number(opts.night),cycle;
 function illuminate(t){
  phase=t;key.position.x=startX*Math.cos(t*Math.PI);
  key.color.copy(dayKey).lerp(moon,t);fill.color.copy(dayFill).lerp(glow,t);
  fill.intensity=baseFill+.4*t;ambient.intensity=base*(1-.31*t);
  scene.environmentIntensity=.62-.21*t;rim.intensity=(n===5?2.4:4.3)*(1+.28*t)
 }
 illuminate(phase);
 function changeLight(dark,motion,request){
  cancelAnimationFrame(cycle);
  const from=phase,start=performance.now();
  function step(now){
   const t=motion?Math.min(1,Math.max(0,(now-start)/730)):1;
   illuminate(from+(Number(dark)-from)*t*t*(3-2*t));request();
   if(t<1)cycle=requestAnimationFrame(step)
  }
  step(start)
 }
 return {camera,pose,finish,changeLight,clear(){cancelAnimationFrame(cycle);cabin?.clear();spark.dispose();motes.material.dispose();key.shadow.dispose()}}
}
