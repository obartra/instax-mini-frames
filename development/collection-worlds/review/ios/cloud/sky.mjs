// One reversible phase for the two horizons, luminaires and reflected light.
import {Shader,V,Texture} from '../island-engine.js?v=222'
import {smooth} from '../cast/path.mjs?v=269'

// Convert the same orbital position to the cylindrical sky and to the
// horizontal plane of the pool. Reversing time retraces the same path.
export const bayCentre=236,baySpan=172
export function bathLight(phase){
 const source={value:new V()},beam={value:new V()},radiance={value:new V()}
 function set(amount){
  phase.value=amount
  const arc=Math.sin((amount-.5)*2.55),altitude=Math.abs(arc)
  const u=.344+.027*arc,angle=(bayCentre+(u-.5)*baySpan)*Math.PI/180
  const visible=smooth((altitude-.21)/.31)
  source.value.set(u,.431+.20*altitude,visible)
  beam.value.set(Math.sin(angle),Math.cos(angle),altitude)
  const warm=.69*Math.sin(Math.PI*amount)
  const [r,g,b]=amount<.5?[1,.83,.46]:[.91,.95,1]
  radiance.value.set(r+(1-r)*warm,g+(.32-g)*warm,b+(.08-b)*warm)
 }
 set(phase.value)
 return {set,source,beam,radiance}
}
export function horizon(gallery,phase,{source,radiance},weather){
 return new Shader({
  uniforms:{...weather,phase,source,radiance,dayMap:{value:null},nightMap:{value:null}},
  defines:{GALLERY:gallery?1:0},
  vertexShader:`varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 v;
   uniform sampler2D dayMap,nightMap,inlay;
   uniform float phase,wind;uniform sampler2D clouds;
   uniform vec3 source,radiance;
   void main(){
    vec3 d=texture2D(dayMap,v).rgb;
    vec3 n=texture2D(nightMap,v).rgb;
    float dusk=sin(phase*3.14159);
    float sky=smoothstep(.02,.94,phase);
    float lamps=smoothstep(.47,.86,phase);
    float emit=smoothstep(.04,.28,n.r-n.b);
    vec3 c=mix(d,n,mix(sky,lamps,emit));
    c*=mix(vec3(1.),vec3(1.02,.65,.47),dusk*dusk);
    #if GALLERY
     vec2 st=(v-vec2(.226,.05))/vec2(.548,.671);
     float edge=min(min(st.x,1.-st.x),min(st.y,1.-st.y));
     vec3 enamel=texture2D(inlay,vec2(.121,.057)+st*vec2(.754,.773)).rgb;
     c=mix(c,enamel*vec3(.12,.29,.66),sky);
     c*=.43+.56*smoothstep(.0,.062,edge);
     c+=vec3(.132,.043,.009)*lamps*exp(-length((st-vec2(step(.5,st.x),.68))*vec2(16.,7.)));
    #else
     // Only the main bay carries the moving light. Its centre crosses
     // the strip of open water between the headland and distant island.
     float line=.431;
     vec2 offset=(v-source.xy)*vec2(2.1,1.);
     // Long clouds behind the headlands, low mist in front. Use the
     // daytime sky colour as a stable mask even during a phase reversal.
     vec2 p=vec2(v.x*2.7-wind*.0026,(v.y-line)*3.95);
     float broad=texture2D(clouds,p).r;
     float detail=texture2D(clouds,2.63*p+vec2(.16+.002*wind,.25)).r;
     float f=.76*broad+.34*detail;
     float openSky=smoothstep(.46,.79,d.b)*smoothstep(.055,.15,v.y-line);
     float cover=smoothstep(.438,.71,f)*openSky;
     float glow=source.z*exp(-length(offset)*8.);
     vec3 silver=mix(vec3(.99,.949,.864),vec3(.072,.111,.19),sky);
     silver+=radiance*glow*mix(.58,.21,sky);
     silver+=vec3(.48,.16,.042)*dusk*dusk;
     c=mix(c,silver*(1.15-.53*smoothstep(.56,.85,f)),cover*.77);
     float drift=texture2D(clouds,vec2(p.x*1.4-wind*.001,(v.y-line)*13.)).r;
     float mist=(.17+.55*smoothstep(.32,.79,drift))*(1.-smoothstep(.003,.084,abs(v.y-line-.009)));
     vec3 haze=mix(vec3(.7,.82,.96),vec3(.047,.095,.16),sky);
     c=mix(c,haze+glow*radiance*.21,mist*(1.-.86*emit*sky));
     c+=glow*radiance*mix(.16,.065,sky)*(1.-.65*cover);
     vec2 q=offset/mix(.015,.026,step(.5,phase));
     float dist=length(q);
     c+=radiance*source.z*(1.-sky)*.59*exp(-length(offset)*32.);
     float disk=1.-smoothstep(.95,1.04,dist);
     float grain=sin(q.x*4.2+sin(q.y*5.7))*sin(q.y*3.6+q.x);
     float lunar=.69+.085*grain+.038*sin(10.*q.x+3.*sin(q.y*4.));
     vec3 light=radiance*source.z;
     c+=light*(disk*mix(1.,lunar,step(.5,phase))+.22/(1.+dist*dist));
     c+=vec3(.52,.15,.045)*dusk*dusk*exp(-abs(v.y-line)*9.);
     // Match the distant wave field at the cylindrical backdrop. The
     // narrow band tracks the actual water elevation in panorama UVs.
     vec3 coast=mix(vec3(.42,.633,.824),vec3(.027,.059,.113),sky);
     coast+=vec3(.32,.092,.048)*dusk*dusk;
     c=mix(coast,c,smoothstep(.0,.016,abs(v.y-line)));
    #endif
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`
 })
}
// One periodic density map shared by the coast and the oculus. Generate
// the octaves once, so wind only costs filtered texture reads per frame.
export function cloudMap(){
 const n=256,canvas=document.createElement('canvas')
 canvas.width=canvas.height=n
 const ctx=canvas.getContext('2d'),image=ctx.createImageData(n,n)
 const field=new Float32Array(n*n)
 let seed=425
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)-.5
 for(let size=4,weight=.66;size<=128;size*=2,weight*=.6){
  const grid=Float32Array.from({length:size*size},random)
  const at=(x,y)=>grid[(y%size)*size+x%size]
  for(let y=0;y<n;y++){
   const j=y*size/n,b=Math.floor(j),fy=smooth(j-b)
   for(let x=0;x<n;x++){
    const i=x*size/n,a=Math.floor(i),fx=smooth(i-a)
    const lo=at(a,b)*(1-fx)+at(a+1,b)*fx
    const hi=at(a,b+1)*(1-fx)+at(a+1,b+1)*fx
    field[y*n+x]+=weight*(lo*(1-fy)+hi*fy)
   }
  }
 }
 // R keeps the original water and sky noise. Store the unoccluded
 // light from either side in G/B so each density lookup also carries
 // a soft shadow. Wrap across the edges just like the sampler.
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const i=y*n+x
  image.data[4*i]=128+255*field[i]
  for(let side=0;side<2;side++){
   let depth=0
   for(let d=2;d<=32;d*=2){
    const sample=field[((y-d)&255)*n+((x+(side?d:-d))&255)]
    depth+=Math.max(0,sample-.018)
   }
   image.data[4*i+1+side]=255*Math.exp(-1.85*depth)
  }
  image.data[4*i+3]=255
 }
 ctx.putImageData(image,0,0)
 const map=new Texture(canvas)
 map.wrapS=map.wrapT=1000
 map.needsUpdate=true
 return map
}
export function skylight({phase,wind,clouds}){
 return new Shader({side:2,uniforms:{phase,wind,clouds},
  vertexShader:`varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 p;uniform float phase,wind;uniform sampler2D clouds;
   void main(){
    float f=texture2D(clouds,.165*p+vec2(.31-.003*wind,.64)).r;
    float cover=smoothstep(.398,.76,f);
    vec3 day=mix(vec3(.21,.56,.98),vec3(.99,.95,.86),cover);
    vec3 night=mix(vec3(.006,.016,.046),vec3(.068,.102,.17),cover);
    vec3 c=mix(day,night,phase);
    c+=vec3(.29,.094,.035)*pow(sin(phase*3.14159),2.);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`})
}

// A narrow shell outside the parapet bounds the cost of the rolling vapour.
// Integrate from the edge out to sea, well inside the nearer boat's orbit.
export function seaClouds(weather,orbit,level){
 return new Shader({side:0,transparent:true,depthWrite:false,
  uniforms:{...weather,beam:orbit.beam,source:orbit.source,level:{value:level}},
  vertexShader:`varying vec3 eye,point;
   void main(){
    eye=cameraPosition-modelMatrix[3].xyz;
    point=position;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
  fragmentShader:`varying vec3 eye,point;
   uniform sampler2D clouds;
   uniform vec3 beam,source;
   uniform float wind,phase,level;
   void main(){
    vec3 ray=(point-eye)/max(.01,length(point.xz-eye.xz));
    float arc=atan(point.x,-point.z)*1.27323954;
    float transmission=1.,light=0.;
    float side=smoothstep(-.35,.35,dot(vec2(ray.z,-ray.x),vec2(beam.x,-beam.y)));
    // Eight repeats close the texture seam. Broad rolls travel radially
    // while the fine curls rise and shear sideways in the breeze.
    for(int i=0;i<6;i++){
     float d=.36+.92*float(i);
     float h=point.y+ray.y*d-level;
     float travel=d-.39*wind;
     vec2 q=vec2(arc*.5-.011*wind,.074*travel-.12*h);
     vec3 bankField=texture2D(clouds,q).rgb;
     float body=bankField.r;
     vec2 fold=vec2(arc+.12*body-.026*wind,.28*h-.046*wind+.083*d);
     vec3 folds=texture2D(clouds,fold).rgb;
     float curl=folds.r;
     float fine=texture2D(clouds,2.*fold+vec2(.09*curl,.06*wind)).r;
     float rise=.32+.165*d+1.23*(body-.42)+.57*(curl-.5);
     float bank=1.-smoothstep(.0,.83,abs(h-rise));
     float w=bank*smoothstep(-.04,.32,h)*(1.-smoothstep(2.4,5.6,d));
     float a=w*smoothstep(.35,.76,.53*body+.32*curl+.15*fine);
     float scatter=1.-exp(-.51*a);
     vec2 sunward=mix(bankField.gb,folds.gb,.54);
     float sun=mix(sunward.x,sunward.y,side);
     float crest=smoothstep(-.5,.57,h-rise+.28*(fine-.5));
     light+=transmission*scatter*(.09+.32*crest+.59*sun);
     transmission*=1.-scatter;
    }
    float silver=light/max(.001,1.-transmission);
    float rim=source.z*pow(max(0.,dot(ray.xz,vec2(beam.x,-beam.y))),9.);
    vec3 color=mix(vec3(.64,.81,.94),vec3(.064,.139,.225),phase);
    color*=.54+.82*silver;
    color+=rim*mix(vec3(.42,.31,.16),vec3(.105,.121,.156),phase);
    color+=sin(phase*3.14159)*vec3(.24,.065,.016);
    float soften=1.-smoothstep(-.105,-.027,ray.y);
    float alpha=soften*(1.-transmission);
    gl_FragColor=vec4(color,alpha);
    #include <colorspace_fragment>
   }`})
}
