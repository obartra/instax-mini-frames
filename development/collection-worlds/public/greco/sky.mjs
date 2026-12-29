// One reversible phase for the two horizons, luminaires and reflected light.
import {Shader,V} from '../island-engine.js?v=222'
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
export function horizon(gallery,phase,{source,radiance}){
 return new Shader({
  uniforms:{phase,source,radiance,dayMap:{value:null},nightMap:{value:null}},
  defines:{GALLERY:gallery?1:0},
  vertexShader:`varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 v;
   uniform sampler2D dayMap,nightMap,inlay;
   uniform float phase;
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
     vec2 q=offset/mix(.015,.026,step(.5,phase));
     float dist=length(q);
     c+=radiance*source.z*(1.-sky)*.59*exp(-length(offset)*32.);
     float disk=1.-smoothstep(.95,1.04,dist);
     float grain=sin(q.x*4.2+sin(q.y*5.7))*sin(q.y*3.6+q.x);
     float lunar=.69+.085*grain+.038*sin(10.*q.x+3.*sin(q.y*4.));
     vec3 light=radiance*source.z;
     c+=light*(disk*mix(1.,lunar,step(.5,phase))+.22/(1.+dist*dist));
     c+=vec3(.52,.15,.045)*dusk*dusk*exp(-abs(v.y-line)*9.);
    #endif
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`
 })
}
