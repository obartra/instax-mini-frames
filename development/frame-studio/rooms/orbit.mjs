import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

let cache;
export function releaseCabin(){cache?.dispose();cache=null}
function illuminate(hero,scene,rich){
 hero.traverse(o=>{
 if(!o.isMesh||!o.material.isMeshStandardMaterial)return;
 const old=o.material;

 const m=rich?new T.MeshPhysicalMaterial({color:old.color,clearcoat:.24,clearcoatRoughness:.32,side:old.side}):new T.MeshStandardMaterial({color:old.color,side:old.side});
 m.name=old.name;m.roughness=.36;m.envMapIntensity=.64;
 o.material=m;old.dispose()
 });
 const [hemi,key,fill,rim]=scene.children.slice(1,5);
 hemi.intensity=1.06;hemi.color.set(0xe1edff);hemi.groundColor.set(0xf5ada0);
 key.position.set(-3.8,4.4,3);key.color.set(0xffedd7);key.intensity=2.27;
 fill.color.set(0x94e6fc);fill.intensity=1.05;rim.position.set(-2,1,-3);rim.intensity=4.9;rim.color.set(0xff972d);
}
// All coordinates are in the same miniature world as the frame. Set dimensions
// are tied to the resting frustum so a portrait phone gets a taller cabin.
export function orbit(scene,hero,camera,opts,aspect){
 const rich=opts.rich,wide=aspect>=1.15,H=1.419,W=H*aspect,cx=wide?-.314*W:0;
 illuminate(hero,scene,rich);
 const code=aspect+'-'+rich;
 if(cache?.code===code){scene.add(cache.root);return cache.api}
 releaseCabin();
 const root=new T.Group();scene.add(root);
 let seed=813;const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const steel=(color,metalness=.12,roughness=.34)=>new T.MeshStandardMaterial({color,metalness,roughness});
 const enamel=steel(0xad2309,.38,.17),cream=steel(0xead8ac,.14,.28),nickel=steel(0xbccad0,.93,.22),seal=steel(0x10171a,.13,.5),gun=steel(0x243237,.65,.39);
 const lamp=c=>new T.MeshBasicMaterial({color:c}),amber=lamp(0xffba48),mint=lamp(0x9dfff1);
 const textures=[];
 function texture(data,w,h){
 const m=new T.DataTexture(data,w,h,T.RGBAFormat);m.needsUpdate=true;m.magFilter=T.LinearFilter;m.minFilter=T.LinearMipmapLinearFilter;m.generateMipmaps=true;m.wrapS=m.wrapT=T.RepeatWrapping;textures.push(m);return m
 }
 const grain=new Uint8Array(128*128*4);
 for(let j=0;j<grain.length;j+=4){let k=135+rand()*49+9*Math.sin(j/512*3.3);grain.set([k,k,k,255],j)}
 const micro=texture(grain,128,128);micro.repeat.set(3,3);
 for(const m of [enamel,nickel,cream,gun]){m.roughnessMap=micro;m.roughness*=1.44}
 // Combine pieces by finish. No draw loop per fastener or gauge mark.
 const buckets=new Map();
 function solid(geo,m,x=0,y=0,z=0,rz=0,rx=0,ry=0){
 const g=geo.index?geo.toNonIndexed():geo;
 g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz,'ZXY')).setPosition(x,y,z));
 if(!buckets.has(m))buckets.set(m,[]);buckets.get(m).push(g)
 }
 function obj(geo,m,parent=root){const mesh=new T.Mesh(geo,m);parent.add(mesh);return mesh}
 function box(m,x,y,z,w,h,d,r=0,rot=0){
 solid(r?new RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d),m,x,y,z,rot)
 }
 function disc(m,x,y,z,r,h=.012,segments=24){
 solid(new T.CylinderGeometry(r,r,h,segments),m,x,y,z,0,Math.PI/2)
 }
 // Layered pressure seal. Smooth per-profile normals and crisp material seams.
 const N=rich?144:88;
 function edge(i,s,z){
 const angle=i/N*6.2831853,a=Math.cos(angle),b=Math.sin(angle),curve=v=>Math.sign(v)*Math.pow(Math.abs(v),.59);
 return [cx+W*curve(a)*s,H*curve(b)*s*.94,z]
 }
 function shell(mat,profile){
 const pos=[],idx=[],uv=[];
 profile.forEach(([s,z],k)=>{for(let i=0;i<=N;i++){
  pos.push(...edge(i,s,z));uv.push(i/N*8,k*.38);
  const j=k*(N+1)+i;if(i<N&&k)idx.push(j-N-1,j,j+1,j-N-1,j+1,j-N)
 }});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();mat.side=T.DoubleSide;solid(g,mat)
 }
 shell(seal,[[.84,-.38],[.853,-.21],[.88,-.12]]);
 shell(nickel,[[.875,-.13],[.89,-.082],[.905,-.09]]);
 shell(gun,[[.9,-.1],[.923,-.07],[.945,-.06]]);
 shell(enamel,[[.941,-.065],[.952,-.02],[.97,.015],[1.01,.038],[1.11,.022],[1.3,-.06],[1.7,-.14]]);
 shell(cream,[[1.045,.038],[1.057,.04]]);
 for(let i=0;i<32;i++){let [x,y]=edge(i*N/32,.989,.04);disc(nickel,x,y,.04,.013,.009,8);disc(seal,x,y,.046,.006,.003,6)}
 // Two angled banks of mechanical dials, inset switches and illuminated scales.
 for(const side of [-1,1]){
 const s=Math.min(.85,W*.55),z=.82,x0=cx*.82+side*(W*.715),y0=-H*.55,a=side*.27;
 function at(x,y,d){return [x0+s*(x*Math.cos(a)-y*Math.sin(a)),y0+s*(x*Math.sin(a)+y*Math.cos(a)),z+s*d]}
 function block(m,x,y,d,w,h,t,r=0,b=0){box(m,...at(x,y,d),w*s,h*s,t*s,r*s,b+a)}
 function dial(m,x,y,d,r,h=.012,k=24){disc(m,...at(x,y,d),r*s,h*s,k)}
 block(enamel,0,0,0,1.27,.69,.33,.096);
 block(nickel,0,.035,.17,1.17,.526,.033,.016);
 block(side<0?cream:gun,0,.035,.19,1.145,.502,.028,.014);
 for(let i=0;i<2;i++){
 const X=side*(.065-i*.349),Y=.067,R=i?.135:.164;
 dial(seal,X,Y,.214,R+.019,.034);dial(nickel,X,Y,.237,R,.017);
 dial(i&&side>0?cream:seal,X,Y,.25,R-.014);
 for(let k=0;k<19;k++){
 const b=(k-9)*.238,l=k%3?.016:.032;
 block(i&&side>0?gun:cream,X+(R-.039)*Math.sin(b),Y+(R-.039)*Math.cos(b),.261,.006,l,.006,0,-b)
 }
 const b=side*(i?.76:-.65);
 block(amber,X+Math.sin(b)*R*.31,Y+Math.cos(b)*R*.31,.269,.012,R*.9,.008,0,-b);
 dial(nickel,X,Y,.273,.021);
 }
 for(let j=0;j<6;j++){
 block(seal,side*.394,.218-.054*j,.209,.187,.043,.018);
 block(j===1||j===4?amber:mint,side*.394,.22-.054*j,.22,j%2?.132:.16,.013,.012)
 }
 for(let j=0;j<8;j++)block(j===3?enamel:side<0?gun:cream,(j-3.5)*.117,-.165,.229,.086,.05,.066,.01);
 for(let i=0;i<9;i++)block(i%2?gun:seal,-side*(.585+.032*i),-.205,.105,.05,.215,.212,.022);
 for(const dx of [-.53,.53])for(const dy of [-.17,.24])dial(nickel,dx,dy,.209,.016,.02,8)
 }
 for(const [mat,geos] of buckets){
 const g=mergeGeometries(geos);obj(g,mat);geos.forEach(o=>o.dispose())
 }
 // Physical gas giant with oblique translucent dust bands. Bake turbulent
 // atmospheric streaks at startup rather than paying for noise every pixel.
 const tw=rich?512:256,th=tw/2,clouds=new Uint8Array(tw*th*4);
 for(let j=0;j<th;j++)for(let i=0;i<tw;i++){
 const x=i/tw*Math.PI*2,y=j/th;
 const w=y+.016*Math.sin(x*3+y*15)+.005*Math.cos(x*9-y*32)+.002*Math.sin(x*21+y*90);
 const mix=.48+.19*Math.sin(36*w)+.13*Math.cos(112*w)+.11*Math.sin(248*w)+.075*Math.sin(w*814)+.06*rand();
 const c=Math.min(1,Math.max(0,mix));const k=(j*tw+i)*4;clouds[k]=126+129*c;clouds[k+1]=36+171*c;clouds[k+2]=24+130*c;clouds[k+3]=255
 }
 const map=texture(clouds,tw,th);map.colorSpace=T.SRGBColorSpace;
 const system=new T.Group();root.add(system);
 const planet=obj(new T.SphereGeometry(1,rich?64:40,rich?40:24),new T.MeshLambertMaterial({map,emissive:0x4b1b09}),system);
 const atlas=new Uint8Array(512*4);
 for(let i=0;i<512;i++){
 const l=125+Math.sin(i*.09)*33+rand()*93;
 atlas.set([l,l*.81,l*.57,((i>261&&i<283)||i<12||i>500)?0:100+rand()*129],i*4)
 }
 const band=new T.RingGeometry(1.21,2.34,rich?144:88,1),pos=band.attributes.position;
 for(let i=0;i<pos.count;i++)band.attributes.uv.setXY(i,(Math.hypot(pos.getX(i),pos.getY(i))-1.21)/1.13,.5);
 obj(band,new T.MeshBasicMaterial({map:texture(atlas,512,1),transparent:true,side:T.DoubleSide,depthWrite:false}),system).rotation.x=1.4;
 system.rotation.set(-.13,0,-.26);system.scale.setScalar(wide?2.23:1.52);
 system.position.set((cx+W*(wide?.71:.54))*3.15,wide?3.81:3.36,-9.7);
 // An actual displaced moon, with impact bowls and a cool, raking terminator.
 const landscape=new T.SphereGeometry(1,rich?184:104,rich?112:60).rotateX(1.17),p=landscape.attributes.position;
 const craters=Array.from({length:35},()=>[rand()*1.4-.7,rand()*.69,.022+rand()*.099]);
 for(let i=0;i<p.count;i++){
 const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
 let s=1+.004*Math.sin(x*62+z*94)+.002*Math.sin(z*110-x*120)+.009*Math.sin(x*311+y*91+z*221);
 if(y>.48)for(const [a,b,r] of craters){
 const l=((x-a)**2+(z-b)**2)/(r*r);
 if(l<1.55)s+=r*(l<1?-.29*(1-l):.07*(1-(l-1)/.55))
 }
 p.setXYZ(i,x*s,y*s,z*s)
 }
 landscape.computeVertexNormals();
 // Tiled lunar relief, with asymmetric crater lips under a grazing sun.
 const dust=new Uint8Array(256*256*4);
 for(let i=0;i<dust.length;i+=4){
 const h=rand()*78+rand()*58+52;
 dust[i]=h;dust[i+1]=h;dust[i+2]=h;dust[i+3]=255
 }
 for(let k=0;k<145;k++){
 const cx=rand()*256|0,cy=rand()*256|0,r=2+Math.floor(rand()**4*18);
 for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){
 const d=(x*x+y*y)/(r*r);if(d>1)continue;
 const i=4*(((cy+y+256)%256)*256+(cx+x+256)%256);
 const v=Math.min(255,Math.max(6,dust[i]+(d<.65?-55:37)+(d<.65?1:-1)*x/r*112));
 dust[i]=dust[i+1]=dust[i+2]=v
 }}
 const rock=texture(dust,256,256);rock.repeat.set(6,3);
 const moon=obj(landscape,new T.MeshStandardMaterial({color:0x68697b,roughness:1,map:rock,bumpMap:rock,bumpScale:.095,envMapIntensity:.06}));moon.scale.set(8,6,7);moon.position.set(cx*3-W*2,-7.6,-9);
 moon.rotation.z=-.28;
 // Additive, soft-edged lens glare at the sun just above the near limb.
 const flare=obj(new T.PlaneGeometry(5,5),new T.ShaderMaterial({
 transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 vertexShader:'varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 v;void main(){
 float d=length(v);float rays=pow(abs(cos(5.*atan(v.y,v.x))),16.);
 float l=exp(-d*10.)*.61+exp(-d*36.)*1.65+exp(-d*14.)*rays*.44;
 l+=exp(-abs(v.y)*270.-abs(v.x)*8.)*.5;
 gl_FragColor=vec4(vec3(1.,.52,.24)*l+vec3(1.,1.,.86)*(1.-smoothstep(.01,.032,d)),1.-smoothstep(.37,.5,d));}`
 }));
 flare.position.set((cx-W*(wide?.13:.623))*2.35,wide?-.84:-1.047,-6.1);
 const bounce=new T.PointLight(0xff7d32,3.9,5,2);bounce.position.set(cx-W*.74,-.38,-.68);root.add(bounce);
 
 const skyGeo=new T.SphereGeometry(21,28,18);
 const sky=obj(skyGeo,new T.ShaderMaterial({side:T.BackSide,depthWrite:false,
 vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 v;void main(){
 vec3 ray=normalize(v);float edge=exp(-abs(ray.y+.13+ray.x*.14)*5.);
 vec3 c=mix(vec3(.001,.003,.009),vec3(.004,.053,.068),edge);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}));
 sky.renderOrder=-10;
 const points=[],colors=[];
 for(let i=0;i<(rich?2300:1050);i++){
 points.push(cx*4+W*(rand()-.5)*12,(rand()-.5)*13,-12-rand()*3);
 const a=rand()**4*.86+.032;colors.push(a*.82,a*.91,a)
 }
 const starGeo=new T.BufferGeometry();starGeo.setAttribute('position',new T.Float32BufferAttribute(points,3));starGeo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 const stars=new T.Points(starGeo,new T.PointsMaterial({size:.052,vertexColors:true}));root.add(stars);
 const api={
 pose(x,y,f){planet.rotation.y=.45*f;system.rotation.z=-.18+.02*x;root.rotation.y=.004*x;root.rotation.x=-.003*y},
 clear(){root.removeFromParent()}
 };
 cache={code,root,api,dispose(){
 root.removeFromParent();textures.forEach(t=>t.dispose());
 root.traverse(o=>{o.geometry?.dispose();o.material?.dispose()})
 }};
 return api
}
