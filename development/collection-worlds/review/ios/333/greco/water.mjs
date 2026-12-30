import {Geometry,Attribute,Mesh,Plane,Shader,Texture,V,Group} from '../island-engine.js?v=222'
import {batch} from '../cast/foundry.mjs?v=338'

// Periodic slopes and curvature. Integer wave numbers keep the texture
// seamless. Two moving samples give the short waves a changing profile.
async function ripples(open,pause){
 const canvas=document.createElement('canvas'),n=256
 canvas.width=canvas.height=n
 const ctx=canvas.getContext('2d'),image=ctx.createImageData(n,n)
 const h=new Float32Array(n*n)
 const spectrum=[[2,3,1],[-3,4,.83],[1,6,.68],[5,4,.49],[-6,7,.37],[3,11,.27],[-4,13,.18],[11,8,.16],[6,19,.11],[-13,17,.08],[9,27,.05]]
 if(open){
  // Spread the sea energy over many bearings to avoid static bands at grazing angles.
  spectrum.length=0
  for(let i=0;i<96;i++){
   const angle=i*2.39996323,r=3+((i*37)%97)*.19
   spectrum.push([Math.round(r*Math.sin(angle)),Math.round(r*Math.cos(angle)),1.63/r])
  }
 }
 let next=performance.now()+4
 for(const [x,y,a] of spectrum){
  if(performance.now()>=next){await pause();next=performance.now()+4}
  const cycle=Float32Array.from({length:n},(_,i)=>a*Math.sin(2*Math.PI*i/n+x))
  for(let j=0;j<n;j++)for(let i=0;i<n;i++)h[j*n+i]+=cycle[(i*x+j*y)&255]
 }
 await pause()
 for(let i=0;i<h.length;i++){
  const l=h[i%256?i-1:i+255],r=h[i%256===255?i-255:i+1]
  const u=h[(i-256)&65535],d=h[(i+256)&65535]
  const k=4*i
  image.data[k]=128+180*(r-l)
  image.data[k+1]=128+120*(d-u)
  image.data[k+2]=128+880*(4*h[i]-l-r-u-d)
  image.data[k+3]=255
 }
 ctx.putImageData(image,0,0)
 const map=new Texture(canvas)
 map.wrapS=map.wrapT=1000
 map.anisotropy=4
 map.needsUpdate=true
 return map
}
const common=`
 uniform sampler2D slopes;
 uniform float t,night;
 uniform vec3 beam,radiance,source;
 varying vec2 v;
 varying vec3 eye;
 vec3 waves(vec2 p){
  vec3 a=texture2D(slopes,p+vec2(.024,-.042)*t).rgb;
  vec3 b=texture2D(slopes,mat2(.81,.69,-.69,.81)*p*1.41+vec2(-.035,.051)*t).rgb;
  return a+b-1.;
 }
 float glitter(vec2 normal,vec2 dir,float spread){
  float offset=dot(dir,vec2(-beam.y,beam.x))+normal.x*spread;
  float width=mix(.108,.038,beam.z);
  float mask=width*width/(width*width+offset*offset);
  return mask*smoothstep(.72,1.,dot(dir,beam.xy))*source.z;
 }
`
// Amplitude, planar wave vector, angular speed and phase. Use the same
// profile for the displaced vertices, lighting gradients and both hulls.
const swells=[
 [.105,.56,.67,1.64,.35],
 [.058,1.39,.54,2.13,1.76],
 [.034,-.48,1.95,2.48,3.54],
 [.022,2.14,1.8,2.88,2.69]
]
const profile=swells.map(([h,x,y,s,p])=>
 `wave(vec2(${x},${y}),${h},${s},${p});`).join('\n')
function surfaceHeight(x,y,t){
 let z=0
 for(const [h,k,l,s,p] of swells){
  const u=Math.sin(k*x+l*y-s*t+p)
  z+=h*(u+.19*u*u)
 }
 return z*.74
}
const vertex=`
 uniform float t;
 #ifdef OPEN_SEA
 varying vec3 swellField;
 void wave(vec2 k,float h,float rate,float phase){
  float a=dot(position.xy,k)-t*rate+phase;
  float u=sin(a);
  swellField+=h*vec3(k*cos(a)*(1.+.38*u),u+.19*u*u);
 }
 #endif
 varying vec2 v;
 varying vec3 eye;
 void main(){
  v=position.xy;
  vec3 relative=cameraPosition-modelMatrix[3].xyz;
  eye=vec3(relative.x,-relative.z,relative.y);
  vec3 p=position;
  #ifdef OPEN_SEA
   swellField=vec3(0.);
   ${profile}
   // Suppress unresolved waves on the horizon and keep the quay dry.
   float r=length(v);
   swellField*=.74*smoothstep(9.6,12.,r)*(1.-smoothstep(32.,63.,r));
   p.z=swellField.z;
  #else
   p.z=.005*sin(v.x*6.+t)*cos(v.y*7.-t);
  #endif
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`

// Each wedge shares the original surface and shader. Store indices in bearing
// order twice so the visible arc can cross north in a single draw.
function sectorDraw(mesh,cols,rows){
 const g=mesh.geometry,n=48,step=cols/n,span=step*rows*6
 // Same winding as PlaneGeometry, written straight into bearing order.
 const order=new Uint16Array(cols*rows*12)
 let cursor=0
 for(let start=0;start<cols;start+=step){
  for(let row=0;row<rows;row++){
   for(let i=0;i<step;i++){
    const a=row*(cols+1)+start+i,b=a+cols+1
    order[cursor++]=a;order[cursor++]=b;order[cursor++]=a+1
    order[cursor++]=b;order[cursor++]=b+1;order[cursor++]=a+1
   }
  }
 }
 order.copyWithin(cursor,0,cursor)
 g.setIndex(new Attribute(order,1))
 g.setDrawRange(0,cursor)
 const clip=mesh.matrix.clone(),bounds=[]
 const xy=g.attributes.position
 // Enclose all original vertices and both extrema of the animated height.
 const height=swells.reduce((sum,[h])=>sum+Math.abs(h)*1.19*.74,0)+.001
 for(let i=0;i<n;i++){
  let l=Infinity,r=-Infinity,b=Infinity,t=-Infinity
  // Each spoke is monotone in radius. Its two ends bound all rows.
  for(let col=i*step;col<=(i+1)*step;col++)for(const j of [col,col+rows*(cols+1)]){
   const x=xy.getX(j),y=xy.getY(j)
   l=Math.min(l,x);r=Math.max(r,x);b=Math.min(b,y);t=Math.max(t,y)
  }
  bounds.push({l,r,b,t})
 }
 // Reject only if the entire box is beyond one clip plane. This also
 // handles the offset camera in the workshop and the moving entrance.
 mesh.onBeforeRender=(_,scene,camera)=>{
  const e=clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(mesh.matrixWorld).elements
  let first=-1,last=-1,skip=0,start=0
  sector:for(let i=0;i<n;i++){
   const {l,r,b,t}=bounds[i]
   for(let j=0;j<6;j++){
    const axis=j>>1,s=j%2?1:-1
    const x=e[3]+s*e[axis],y=e[7]+s*e[4+axis],z=e[11]+s*e[8+axis]
    if(x*(x>0?r:l)+y*(y>0?t:b)+height*Math.abs(z)+e[15]+s*e[12+axis]<-.001)continue sector
   }
   if(first<0)first=i
   else if(i-last-1>skip){skip=i-last-1;start=i}
   last=i
  }
  if(first<0)return g.setDrawRange(0,0)
  if(first+n-last-1>=skip){skip=first+n-last-1;start=first}
  g.setDrawRange(start*span,(n-skip)*span)
 }
}

export async function waters(room,orbit,night,radius,floor,pause){
 const {source,radiance,beam}=orbit
 const uniforms={t:{value:0},night,source,radiance,beam,slopes:{value:await ripples(false,pause)},
  studio:{value:null},columns:{value:null},poolRadius:{value:radius},caustics:{value:null},tiles:{value:null},elevation:{value:null},moonlit:{value:null},
  nearShip:{value:new V()},farShip:{value:new V()}}
 const pool=new Shader({uniforms,vertexShader:vertex,fragmentShader:common+`
 uniform sampler2D vapourMap;
 uniform float poolRadius;
 uniform vec2 columns[11];
 uniform sampler2D caustics,tiles,elevation,moonlit,studio;
 void main(){
  if(length(v)>poolRadius)discard;
  vec3 wave=waves(v*.32);
  vec3 N=normalize(vec3(wave.xy*.108,1.));
  vec3 view=normalize(eye-vec3(v,0.));
  vec3 ray=refract(-view,N,.7519);
  // Intersect the refracted ray with the floor or the cylindrical lining.
  // A submerged sitting ledge wraps the inside of the bath.
  float ledge=.32;
  float depth=length(v+ray.xy*ledge/max(.01,-ray.z))>poolRadius-.39?ledge:.73;
  float a=max(dot(ray.xy,ray.xy),.00001),b=dot(v,ray.xy);
  float side=(sqrt(b*b+a*(poolRadius*poolRadius-dot(v,v)))-b)/a;
  float bottom=depth/max(.01,-ray.z);
  float path=min(side,bottom);
  vec3 hit=vec3(v,0.)+ray*path;
  vec2 uv=hit.xy*.25;
  if(side<bottom)uv=vec2(atan(hit.y,hit.x)*1.114,hit.z*.25);
  vec3 stone=texture2D(tiles,uv).rgb;
  float sky=smoothstep(.02,.94,night),dusk=sin(3.14159*night);
  // The earlier green pool photograph supplies only the pattern of
  // focused light, advected across the refracted mosaic in world space.
  vec2 bed=hit.xy+hit.z*beam.xy*.12;
  vec2 flow=waves(.133*bed).xy;
  vec2 lens=.295*bed+.034*flow+.019*wave.xy;
  vec3 lace=texture2D(caustics,lens).rgb;
  vec3 trans=exp(-path*vec3(1.38,.42,.31));
  vec3 water=mix(vec3(.006,.24,.21),stone*vec3(1.,1.21,.84),trans);
  water*=.33+1.22*lace.g;
  water+=lace*vec3(.48,.54,.52);
  water*=mix(.21,1.,smoothstep(.0,.48,poolRadius-length(v)));
  water*=mix(vec3(1.),vec3(.1,.27,.39),sky)*mix(vec3(1.),vec3(1.,.62,.45),dusk);
  vec3 refl=reflect(-view,N);
  vec2 wallHit=v+refl.xy*(5.498625-v.y)/max(.001,refl.y);
  float y=refl.z*(5.498625-v.y)/max(.001,refl.y);
  vec2 wall=clamp(vec2(.5+wallHit.x*.077,.055+y*.14),vec2(.235,.05),vec2(.765,.724));
  float face=(1.-smoothstep(2.5,3.8,abs(wallHit.x)))*(1.-smoothstep(4.5,5.48,y))*step(.01,refl.y);
  vec3 tile=mix(texture2D(elevation,wall).rgb,texture2D(moonlit,wall).rgb,sky);
  vec3 env=mix(vec3(.38,.66,.91),vec3(.024,.043,.1),sky);
  env=mix(env,vec3(.12,.21,.23)*(1.-.85*sky),smoothstep(.59,.87,refl.z));
  // Project the rippled reflection onto the colonnade drum.
  float aa=max(.00001,dot(refl.xy,refl.xy)),bb=dot(v,refl.xy);
  float span=(sqrt(bb*bb+aa*(7.55*7.55-dot(v,v)))-bb)/aa;
  vec2 drum=(v+refl.xy*span)/7.55;
  float height=span*refl.z,nearest=2.;
  for(int i=0;i<11;i++)nearest=min(nearest,distance(drum,columns[i]));
  float shaft=1.-smoothstep(.032,.048,nearest);
  vec3 marble=vec3(.63,.49,.32)*mix(vec3(1.),vec3(.095,.14,.245),sky);
  env=mix(env,marble*(.42+.58*shaft),max(shaft,smoothstep(4.99,5.08,height)));
  env=mix(env,marble*.32,smoothstep(5.69,5.8,height));
  // Intersect the actual workshop plane in its local coordinates.
  vec2 axis=vec2(.8660254,-.5),across=vec2(axis.y,-axis.x);
  float toward=dot(refl.xy,axis);
  float run=(8.35-dot(v,axis))/max(.001,toward);
  float sx=dot(v+refl.xy*run,across),sy=run*refl.z;
  float shop=step(.01,toward)*(1.-smoothstep(4.5,5.27,abs(sx)));
  vec2 st=clamp(vec2(.5+sx/8.98,(sy-.28)/4.286),0.,1.);
  vec3 glass=texture2D(studio,vec2(.121,.057)+st*vec2(.754,.773)).rgb;
  glass*=mix(vec3(.86,.92,.93),vec3(.17,.25,.35),sky);
  float border=max(smoothstep(4.4,4.52,abs(sx)),smoothstep(4.53,4.65,sy));
  // Above the cornice the ray sees the vault, continuous around the
  // room. Let the refracted floor dominate toward the centre.
  shop*=1.-smoothstep(4.62,5.89,sy);
  env=mix(env,mix(glass,marble*.28,border),shop*(1.-shaft));
  float grazing=smoothstep(.55,.995,length(v)/poolRadius);
  float fresnel=.022+.68*pow(1.-clamp(dot(N,view),0.,1.),4.);
  vec3 col=mix(water,mix(env,tile,face),min(.86,fresnel+.15*max(face,shop)*grazing+.29*smoothstep(.15,.55,1.-view.z)*mix(.16,1.,grazing)));
  col+=radiance*glitter(wave.xy,normalize(v-eye.xy),.21)*smoothstep(.2,.82,1.-view.z)*(.07+.64*smoothstep(-.1,.4,wave.y));
  // The diffuse light from the oculus lands on the rippling surface.
  float patchLight=1.-smoothstep(.83,1.72,length(v+2.286*beam.xy+wave.xy*.14));
  col+=patchLight*source.z*mix(vec3(.091,.24,.14),vec3(.017,.085,.131),sky)*(.48+lace.g);
  // Sample vapour at three heights above this water fragment. The
  // surface bounds and depth test stop mist spilling over the coping.
  float steam=0.;
  for(int i=0;i<3;i++){
   float k=float(i),height=.078+.133*k;
   vec2 p=v+view.xy*(height/max(.09,view.z));
   vec2 mistUV=p*vec2(.18,-.34)+vec2(-.017,.006)*t+vec2(.034,.009)*k;
   float n=texture2D(vapourMap,mistUV).r;
   float curl=texture2D(vapourMap,mistUV*2.7+vec2(.022*t,.17*k)).r;
   steam+=smoothstep(.425+.057*k,.735+.057*k,n*.73+curl*.32)*(.35-.07*k);
  }
  steam*=smoothstep(.02,.48,poolRadius-length(v))*mix(.09,.54,sky);
  col=mix(col,mix(vec3(.86,.99,1.),vec3(.135,.28,.36),sky),steam);
  // A narrow, broken glint at the wet stone softens the contact line.
  float gap=poolRadius-length(v);
  float lip=1.-smoothstep(.0,.03,abs(gap-.04-.018*wave.x));
  col*=.58+.42*smoothstep(.0,.12,gap);
  col+=lip*(.4+.3*wave.y)*mix(vec3(.25,.38,.34),vec3(.04,.09,.11),sky);
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
 }`})
 const sea=new Shader({uniforms:{...uniforms,slopes:{value:await ripples(true,pause)}},defines:{OPEN_SEA:1},vertexShader:vertex,fragmentShader:common+`
 varying vec3 swellField;
 uniform vec3 nearShip,farShip;
 void wake(inout vec3 c,vec3 ship,vec2 slope,float day){
  vec2 axis=normalize(ship.xy);
  vec2 delta=v-ship.xy;
  float x=dot(delta,vec2(axis.y,-axis.x))*ship.z;
  float z=dot(delta,axis);
  // Only shade the narrow patch of water touched by this vessel.
  if(abs(z)>17.||x>2.7||x< -6.)return;
  float tail=max(0.,.75-x);
  float side=abs(z+.082*slope.y);
  float chine=.34*sqrt(max(0.,1.-x*x));
  float spread=.12+.23*tail;
  float foam=abs(side-max(chine,spread));
  float froth=clamp(.58+.86*slope.x+.25*sin(16.*tail+4.*t+7.*slope.y),0.,1.);
  float trail=(1.-smoothstep(.01,.13+.025*tail,foam))*(1.-smoothstep(.56,5.4,tail))*(1.-smoothstep(.64,.89,x));
  float contact=(1.-smoothstep(chine,chine+.17,side))*(1.-smoothstep(.76,1.12,abs(x)));
  c*=1.-.76*contact;
  c+=vec3(.59,.81,.86)*trail*(.17+.46*froth)*day;
  if(z>.06||x< -2.7)return;
  // The yard slopes from the high stern to the low bow. Project the
  // reflected view onto that plane, then break it along wave facets.
  float run=max(0.,-z);
  float height=run*eye.z/max(1.,length(v-eye.xy))+slope.y*.46+swellField.z;
  float across=x+slope.x*(.33+.48*height);
  float cut=ship.z>0.?1.:.82;
  float h=(height-.46)/(1.46*cut);
  float edge=.84-1.82*h;
  float sail=smoothstep(-.96,-.74,across)*(1.-smoothstep(edge-.09,edge+.09,across));
  sail*=smoothstep(-.07,.08,h)*(1.-smoothstep(.84,1.,h));
  c=mix(c,mix(vec3(.94,.78,.54),vec3(.21,.32,.48),night),sail*.34*froth*(1.-smoothstep(10.,16.,run)));
  float lamp=abs(across+.79+.22*slope.y);
  c+=vec3(1.,.44,.10)*night*night*(1.-smoothstep(.01,.17,lamp))*froth*(1.-smoothstep(.2,3.9,run))*.76;
 }
 void main(){
  vec2 dir=normalize(v-eye.xy);
  float range=length(v-eye.xy);
  vec3 chop=waves(v*.084);
  vec3 fine=waves(v*.31+chop.xy*.021);
  vec2 micro=chop.xy*.081+fine.xy*.082;
  vec2 slope=swellField.xy+micro*1.35;
  vec3 n=normalize(vec3(-slope,1.));
  vec3 view=normalize(eye-vec3(v,swellField.z));
  vec3 reflection=reflect(-view,n);
  float sky=smoothstep(.02,.94,night),dusk=sin(night*3.14159);
  float day=1.-.93*sky;
  float crest=smoothstep(-.105,.18,swellField.z);
  float facing=clamp(dot(n,view),.0,1.);
  float fresnel=.06+.68*pow(1.-facing,3.8);
  vec3 body=mix(vec3(.007,.062,.18),vec3(.015,.194,.343),crest);
  body*=vec3(day,day,1.-.86*sky)*(.91+.25*dot(n.xy,beam.xy));
  // Wave faces alternate between the pale horizon and the deeper blue
  // overhead. The lee of a crest reflects neighbouring water.
  vec3 horizon=mix(vec3(.26,.555,.94),vec3(.018,.049,.107),sky);
  vec3 overhead=mix(vec3(.03,.207,.5),vec3(.002,.009,.029),sky);
  vec3 env=mix(horizon,overhead,smoothstep(.0,.6,reflection.z));
  env=mix(body*1.12,env,smoothstep(-.16,.135,reflection.z));
  vec3 c=mix(body,env,fresnel);
  c=mix(c,horizon*.59,smoothstep(29.,136.,range)*.88);
  c=mix(c,c*vec3(1.,.54,.48)+vec3(.23,.067,.041),dusk*dusk);
  c=mix(c,mix(vec3(.61,.76,.93),vec3(.044,.088,.15),sky),.51*smoothstep(42.,135.,range));
  float alignment=dot(reflection,normalize(vec3(beam.xy,.282*beam.z)));
  float shine=pow(max(0.,alignment),306.);
  c+=radiance*source.z*shine*(.15+.99*smoothstep(-.15,.42,fine.z));
  vec2 w=micro*4.+swellField.xy;
  wake(c,nearShip,w.xy,day);
  wake(c,farShip,w.xy,day);
  // Extinguish even the specular peaks before reaching the panorama.
  vec3 coast=mix(vec3(.42,.633,.824),vec3(.027,.059,.113),sky);
  coast+=vec3(.32,.092,.048)*dusk*dusk;
  c=mix(c,coast,smoothstep(51.,137.,range));
  float shallows=1.-smoothstep(10.3,14.,length(v)+.64*chop.x);
  c=mix(c,c*vec3(.62,.85,.91)+vec3(.014,.09,.067)*day,shallows);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
 }`})
 function surface(geometry,material,y){
  const mesh=new Mesh(geometry,material)
  mesh.rotation.x=-Math.PI/2
  mesh.position.y=y
  room.add(mesh)
  return mesh
 }
 const level=floor-.18
 function build(){
  surface(new Plane(radius*2,radius*2,36,36),pool,floor-.085)
  const g=new Geometry(),p=new Float32Array(289*89*3)
  const radii=Float64Array.from({length:89},(_,j)=>{
   const v=Math.fround(1-j/88)
   return 9.54+25*v+116.2*Math.pow(v,8)
  })
  for(let i=0;i<=288;i++){
   const angle=Math.fround(i/288)*Math.PI*2,x=Math.sin(angle),y=Math.cos(angle)
   for(let j=0;j<=88;j++){
    const k=3*(j*289+i)
    p[k]=x*radii[j];p[k+1]=y*radii[j]
   }
  }
  g.setAttribute('position',new Attribute(p,3))
  sectorDraw(surface(g,sea,level),288,88)
 }
 return {pool,build,level}
}

// Local +X is the bow. Lofts taper the hull at both ends and bow the
// linen across the wind. Only the two rigid assemblies move each frame.
export function cutters(room,pool,level){
 // Share the sea clock and sun direction. Cloth bends only between
 // attachment points, with no CPU mesh uploads or separate animation loop.
 function finish(body,variant,cloth=false){
  return new Shader({side:2,uniforms:{night:pool.uniforms.night,t:pool.uniforms.t,beam:pool.uniforms.beam,variant:{value:variant}},
   vertexShader:`varying vec2 st;varying vec3 n,p;uniform float t,variant;
    void main(){
     st=uv;p=position;
     ${cloth?`float loose=(1.-uv.y)*(1.-uv.x);
     p.z+=loose*(.038*sin(4.7*t+9.*uv.x+variant)+.017*sin(8.1*t+16.*uv.x));`:''}
     n=mat3(modelMatrix)*normal;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
   fragmentShader:`varying vec2 st;varying vec3 n,p;uniform float night,t,variant;uniform vec3 beam;
    void main(){
     float u=st.x,v=st.y;
     vec3 sun=normalize(vec3(beam.x,.21+.62*beam.z,-beam.y));
     float light=abs(dot(n,sun))/max(.001,length(n));
     float dusk=sin(3.14159*night);
     vec3 c;
     float flame=0.;
     ${body}
     c*=mix(vec3(1.),vec3(.095,.158,.282),night);
     c*=mix(vec3(1.),vec3(1.,.56,.32),dusk);
     float glow=smoothstep(.38,.88,night)*(.94+.06*sin(t*6.3+variant));
     vec3 offset=p-vec3(-.79,.55,0.);
     c+=vec3(1.,.39,.065)*glow*(flame+ .014/(.032+dot(offset,offset)));
     gl_FragColor=vec4(c,1.);
     #include <colorspace_fragment>
    }`})
 }
 const fleet=[1,-1].map((sign,index)=>{
  const boat=new Group(),cut=index?.82:1
  room.add(boat)
  const wood=finish(`
   float seam=smoothstep(.02,.13,abs(fract(v*6.)-.5));
   float grain=sin(u*38.+v*82.+sin(18.*u));
   c=vec3(.32,.123,.044)*(.67+.33*light+.055*grain)*(.64+.36*seam);
   if(p.y<.24)c=mix(vec3(.014,.042,.052),c,smoothstep(.025,.24,p.y));
   if(p.y>.46)c*=.48;`,sign)
  const trim=finish(`
   c=mix(vec3(.026,.112,.139),vec3(.63,.331,.093),smoothstep(.47,.58,v))*(.57+.65*light);
   if(p.y>.325)c=vec3(.42,.22,.069)*(.6+.5*light);
   if(p.y>.46&&abs(p.x+.79)<.062&&abs(p.z)<.065){c=vec3(.81,.46,.12);flame=3.8;}`,sign)
  const canvas=finish(`
   float seam=abs(fract(u*8.+.5)-.5);
   float ripple=sin(41.*u+v*7.+t*2.1)*.038*(1.-v);
   float hem=min(min(u,v),1.-v);
   vec3 linen=mix(vec3(.76,.55,.32),vec3(1.,.928,.752),.28+.72*v);
   vec3 dye=variant>0.?vec3(.52,.095,.036):vec3(.044,.195,.24);
   float band=variant>0.?abs(u-.165):abs(v-.24);
   linen=mix(linen,dye,1.-smoothstep(.036,.049,band));
   c=linen*(.52+.47*light+.16*sin(3.14159*u)+ripple);
   c*=.79+.21*smoothstep(.0,.092,seam);
   c*=.58+.42*smoothstep(.0,.045,hem);
   c+=vec3(.16,.111,.055)*pow(light,5.);`,sign,true)
  function loft(material,cols,rows,point){
   const g=new Plane(1,1,cols,rows),{position,uv}=g.attributes
   for(let j=0;j<position.count;j++)position.setXYZ(j,...point(uv.getX(j),uv.getY(j)))
   g.computeVertexNormals()
   boat.add(new Mesh(g,material))
  }
  for(const s of [-1,1]){
   const hull=(u,v)=>{
    const x=2*u-1
    return [x*(.79+.23*v),-.18+v*.39+.24*x**4,s*.32*Math.sin(Math.PI*u)*Math.sqrt(v)]
   }
   loft(wood,16,5,hull)
   loft(trim,16,1,(u,v)=>{const [x,y,z]=hull(u,.81+.11*v);return [x,y,z+s*.003]})
  }
  loft(wood,16,1,(u,v)=>[2.04*u-1.02,.21+.24*(2*u-1)**4,(2*v-1)*.32*Math.sin(Math.PI*u)])
  function spar(x,y,z,X,Y,Z,r,material=wood){
   loft(material,6,1,(u,v)=>{
    const a=2*Math.PI*u,angle=Math.atan2(Y-y,X-x)
    return [x+(X-x)*v-r*Math.sin(angle)*Math.cos(a),
     y+(Y-y)*v+r*Math.cos(angle)*Math.cos(a),z+(Z-z)*v+r*Math.sin(a)]
   })
  }
  const peak=.46+1.46*cut
  spar(.12,.21,0,.09,peak-.13,0,.023)
  spar(-1.07,peak+.072*cut,.025,.97,.356,.025,.022)
  spar(-.98,.44,0,.09,peak-.17,0,.007)
  spar(.09,peak-.17,0,1.04,.49,0,.007)
  spar(.09,1.06,0,-.17,.21,.3,.008)
  spar(.09,1.06,0,-.17,.21,-.3,.008)
  // A sheet secures the loose corner and a short staff carries the stern light.
  spar(-.83,.54,.285,-.94,.375,0,.009)
  spar(-.79,.28,0,-.79,.65,0,.017)
  spar(-.79,.49,0,-.79,.61,0,.052,trim)
  for(const side of [-1,1]){
   spar(side*.94,.34,0,side*1.07,.6,0,.032)
   for(let j=0;j<=6;j++){
    const x=(j-3)*.28
    const z=side*.32*Math.cos(1.54*x),y=.21+.24*x**4
    spar(x,y,z,x,y+.09,z,.014)
   }
   loft(trim,16,1,(u,v)=>[2*u-1,.263+.24*(2*u-1)**4+.045*v,side*.32*Math.sin(Math.PI*u)])
  }
  // The upper seam follows the tilted yard. The leech curves inwards
  // and the belly catches the light between the three tied corners.
  loft(canvas,20,12,(u,v)=>{
   const arc=Math.sin(Math.PI*v),foot=Math.sin(Math.PI*u)
   return [.84*u+(1-u)*(-.83-.15*v+.12*arc),
    .46+(1-u)*(.08*(1-v)+1.46*cut*v)-.087*foot*(1-v),
    .025+(1-u)*(.26*(1-v)+.31*arc)+.26*foot*(1-v)]
  })
  batch(boat)
  return {boat,sign,r:index?31:21,track:index?pool.uniforms.farShip:pool.uniforms.nearShip}
 })
 return t=>{
  pool.uniforms.t.value=t
  for(const {boat,sign,r,track} of fleet){
   const angle=(sign===1?200+t*2.15:244-t*1.43)*Math.PI/180
   const x=r*Math.sin(angle),y=r*Math.cos(angle)
   const dx=.72*sign*Math.cos(angle),dy=-.72*sign*Math.sin(angle)
   const bow=surfaceHeight(x+dx,y+dy,t),stern=surfaceHeight(x-dx,y-dy,t)
   const roll=surfaceHeight(x+dy,y-dx,t)-surfaceHeight(x-dy,y+dx,t)
   boat.position.set(x,level+(bow+stern+2*surfaceHeight(x,y,t))/4,-y)
   boat.rotation.set(-.37*roll,-angle+(sign<0?Math.PI:0),Math.atan2(bow-stern,1.44),'YXZ')
   track.value.set(x,y,sign)
  }
 }
}
