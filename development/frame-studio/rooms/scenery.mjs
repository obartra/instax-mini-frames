import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
let dome;
// A miniature photographic studio with luminous overhead strips and bounce cards.
function softboxes(){
 if(dome)return dome;
 const c=document.createElement('canvas');c.width=512;c.height=256;
 const p=c.getContext('2d'),g=p.createLinearGradient(0,0,0,256);
 ['#faf8ff','#8a90af','#141024','#958283','#382739'].forEach((s,i)=>g.addColorStop(i/4,s));
 p.fillStyle=g;p.fillRect(0,0,512,256);
 for(const [x,y,w,h] of [[12,50,75,56],[148,18,166,34],[322,48,14,95],[395,40,74,68],[380,140,125,5]]){
 p.fillStyle='#fffef5';p.fillRect(x,y,w,h)}
 dome=new T.CanvasTexture(c);dome.mapping=T.EquirectangularReflectionMapping;dome.colorSpace=T.SRGBColorSpace;return dome
}
export function setStage(scene,hero,size,opts,host,renderer){
 const n=opts.chapter,rich=opts.rich,aspect=host.clientWidth/Math.max(host.clientHeight,1),narrow=aspect<1.14;
 const camera=new T.PerspectiveCamera(33,aspect,.08,22),root=new T.Group();
 scene.add(root);scene.environment=softboxes();scene.environmentIntensity=.78;
 const d=Math.max(4.4,4.2/aspect),v=d*.296,span=aspect*v;
 const base=-v*.69,center=base+.2;
 const scale=Math.min(1.65,span*1.36)/Math.max(size.x,size.y);
 hero.scale.setScalar(scale);
 const ground=center+size.y*scale*.5+.12+Math.max(0,(size.x-size.y)*scale*.13);
 hero.position.y=ground;
 hero.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=false;
 if(o.material.isMeshStandardMaterial){o.material.roughness=.38;o.material.envMapIntensity=.46;
 if(o.material.name==='Antique gold'&&opts.gilt){o.material.metalness=.45;o.material.roughness=.31}}}});
 const light=scene.children[2];light.position.set(-2.5,4,3);light.intensity=2.55;
 scene.children[1].intensity=1;scene.children[3].intensity=.55;scene.children[4].intensity=2.5;
 renderer.shadowMap.enabled=rich;renderer.shadowMap.type=T.PCFShadowMap;
 if(rich){
 light.castShadow=true;light.shadow.mapSize.set(1024,1024);
 Object.assign(light.shadow.camera,{left:-3,right:3,bottom:-2.8,top:2.8,near:.1,far:12});light.shadow.camera.updateProjectionMatrix();
 light.shadow.normalBias=.006;light.shadow.bias=-.0004
 }
 const wood=n===4,stone=n===5||n===2;
 const noise=document.createElement('canvas');noise.width=noise.height=256;
 const ctx=noise.getContext('2d'),im=ctx.createImageData(256,256);
 for(let i=0;i<65536;i++){
 const x=i%256,y=i>>8,j=i*4;
 const value=wood?216+19*Math.sin(x*.44+Math.sin(y*.058+x*.04)*.75)+16*Math.random():255-Math.random()*(stone?74:18);
 im.data[j]=im.data[j+1]=im.data[j+2]=value;im.data[j+3]=255
 }
 ctx.putImageData(im,0,0);
 const grain=new T.CanvasTexture(noise);grain.wrapS=grain.wrapT=T.RepeatWrapping;
 const material=(color,metalness=0,roughness=.47,mottled=false)=>new T.MeshStandardMaterial({color,metalness,roughness,...(mottled?{map:grain,bumpMap:grain,bumpScale:stone?.009:.003}:{})});
 const finish=material([0x452cc7,0x810d33,0xf2dcc8,0xffd38f,0xe7a45a,0x93918b][n],.04,stone?.77:.35,true);
 const trim=material([0xdce9ff,0xffc063,0xf3b751,0x1358bc,0x763018,0xcaff20][n],n<3?.79:.15,.22);
 const deep=material([0xf95708,0x4b0924,0xb9b4bd,0xfffae1,0x975433,0x343433][n],.07,.34,true);
 const enamel=material(0xfff6e5,.12,.23),chrome=material(0xe7f1ff,.94,.13);
 const pools=new Map(),moving=[];
 function put(geo,m,x,y,z,rot=0,turn=0,free=false){
 const mesh=new T.Mesh(geo,m);mesh.position.set(x,y,z);mesh.rotation.set(turn,0,rot);mesh.castShadow=mesh.receiveShadow=true;
 if(free){root.add(mesh);moving.push([mesh,y]);return mesh}
 mesh.updateMatrix();const g=geo.index?geo.toNonIndexed():geo;g.applyMatrix4(mesh.matrix);
 if(!pools.has(m))pools.set(m,[]);pools.get(m).push(g)
 }
 const box=(m,x,y,z,a,b,c,r=0,tilt=0)=>put(r?new RoundedBoxGeometry(a,b,c,1,r):new T.BoxGeometry(a,b,c),m,x,y,z,tilt);
 const drum=(m,x,y,z,r,h,r2=r)=>put(new T.CylinderGeometry(r,r2,h,rich?64:32),m,x,y,z);
 const ball=(m,x,y,z,r,move=false)=>put(new T.SphereGeometry(r,32,20),m,x,y,z,0,0,move);
 const ring=(m,x,y,z,r,t,angle=0,squash=1)=>put(new T.TorusGeometry(r,t,10,88).scale(1,squash,1),m,x,y,z,angle);
 const floor=base-.16;
 box(finish,0,floor-.09,-1,18,.18,9);
 if(n===5||n===4||n===3){
 box(deep,0,base-.02,0,1.93,.28,1.19,.018);box(trim,0,base+.13,0,1.86,.055,1.14,.01);box(finish,0,base+.18,0,1.89,.05,1.17,.012)
 }else{
 drum(deep,0,base-.02,0,1.04,.28,1.12);drum(trim,0,base+.125,0,1.05,.044);
 drum(finish,0,base+.175,0,1.035,.065);
 }
 const edge=Math.min(2.42,span*(narrow?1.02:.86));
 if(n===0){
 ring(trim,0,.09,-1.17,1.94,.032,.42,.67);ring(enamel,0,.09,-1.21,2.04,.012,.42,.67);
 ball(chrome,-edge*.81,.04,.05,.29,true);ball(deep,edge*.78,.46,-.3,.23,true);
 ball(chrome,edge*.66,-.42,.48,.13,true);ball(enamel,-edge*.65,.8,-.64,.11,true);
 for(let i=0;i<4;i++)drum(i%2?trim:deep,-edge,base+i*.16,-1,.56,.16)
 }
 for(const side of [-1,1]){
 const x=edge*side;
 if(n===1){
 box(deep,x*1.24,0,-1.04,edge*.93,5,.18,.06);
 for(let j=0;j<4;j++){
 box(trim,x*.8+j*.042*side,0,-.91,.023,5,.045,.01);
 ring(trim,x*1.25,0,-.91,.66-j*.04,.022,0,1.76);
 }
 for(let j=0;j<9;j++){
 const angle=j*Math.PI/4;
 const shape=new T.SphereGeometry(.13,14,10).scale(.54,1.46,.48);
 put(shape,trim,x+.14*Math.sin(angle),.13+.14*Math.cos(angle),-.52,-angle)
 }
 ball(enamel,x,.13,-.49,.096);
 for(let j=0;j<3;j++){
 const px=x+side*(j-1)*.21,py=.05+(j===1?.32:0);
 drum(trim,px,base+.3,.04,.039,.86,.08);drum(trim,px,base+.76,.04,.106,.09,.059);
 drum(enamel,px,base+.94,.04,.055,.31+py);
 put(new T.SphereGeometry(.058,12,10).scale(.55,1.5,.55),new T.MeshBasicMaterial({color:0xffed96}),px,base+1.19+py*.5,.04,0,0,true)
 }
 }
 if(n===2){
 for(let j=0;j<2;j++){
 const px=x*(j?.74:1.03),z=j?-1.82:-.36;
 drum(finish,px,.36,z,.225,2.65,.3);
 for(let a=0;a<16;a++)drum(finish,px+.247*Math.cos(a*.393),.33,z+.247*Math.sin(a*.393),.033,2.55,.056);
 for(let a=0;a<4;a++)drum(a===2?trim:finish,px,floor+.06+a*.105,z,.41-a*.036,.11);
 box(finish,px,1.64,z,.86,.23,.85,.026)
 }
 }
 if(n===3){
 const top=.93;
 for(let j=0;j<7;j++){
 const px=x+side*(j-3)*.172;
 box(j%2?deep:trim,px,top,-.59,.173,.12,1,.018);box(j%2?deep:trim,px,top-.12,-.11,.173,.21,.09,.04)
 }
 box(finish,x,-.21,-1,1.36,2.2,.24,.016);
 for(let j=0;j<10;j++)box(trim,x,.58-j*.116,-.844,.95,.079,.1,.012);
 for(let j=0;j<6;j++)drum(trim,x+(j-2.5)*.17,base+.29,-.18,.021,.96);
 box(trim,x,base+.77,-.18,1.13,.05,.08,.02)
 }
 if(n===4){
 for(let j=0;j<5;j++){
 const px=x*.8+side*j*.272;
 box(deep,px,.26,-.88,.039,3.1,.13);
 for(let k=0;k<4;k++)for(const dir of [-1,1])box(finish,px+.135,k*.55-.58,-.86,.034,.61,.057,.004,dir*.46)
 }
 }
 if(n===5){
 for(let j=0;j<6;j++){
 box(j===3?trim:finish,x*.8+side*j*.22,base+.32+j*.21,-1.18+j*.14,.224,1+j*.45,.74,.007)
 }
 box(deep,x,.19,-.18,.85,.9,.92,.02,.24*side)
 }
 }
 for(const [mat,geos] of pools){
 const m=new T.Mesh(mergeGeometries(geos),mat);m.castShadow=true;m.receiveShadow=true;root.add(m);geos.forEach(g=>g.dispose())
 }
 const shade=document.createElement('canvas');shade.width=shade.height=128;
 const p=shade.getContext('2d'),grad=p.createRadialGradient(64,64,1,64,64,64);
 grad.addColorStop(0,'#160c1bcc');grad.addColorStop(.45,'#190d2166');grad.addColorStop(1,'#160b1d00');p.fillStyle=grad;p.fillRect(0,0,128,128);
 const shadow=new T.Mesh(new T.PlaneGeometry(1.72,.86),new T.MeshBasicMaterial({map:new T.CanvasTexture(shade),transparent:true,depthWrite:false}));
 shadow.rotation.x=-Math.PI/2;shadow.position.set(0,center+.012,0);root.add(shadow);
 function pose(a,b){
 camera.position.set(Math.sin(b*.63)*d,v*.74+a*.85,Math.cos(b*.63)*d);
 camera.lookAt(0,v*.14,0);camera.updateProjectionMatrix();
 hero.rotation.set(-a*.33,b*.24,(n===0?-.16:0)+b*.11);
 hero.position.y=ground+Math.abs(b)*.10;
 moving.forEach(([m,y],i)=>{m.position.y=y+.09*Math.sin(b*6+i*2);m.rotation.z=b*.35});
 shadow.scale.x=1-Math.abs(b)*.3
 }
 return {camera,pose,clear(){light.shadow.dispose();grain.dispose()}}
}
