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
   uniform sampler2D dayMap,nightMap;
   uniform float phase;
   uniform vec3 source,radiance;
   void main(){
    vec3 d=texture2D(dayMap,v).rgb;
    vec3 n=texture2D(nightMap,v).rgb;
    float dusk=sin(phase*3.14159);
    float sky=smoothstep(.02,.94,phase);
    float lamps=smoothstep(.47,.86,phase);
    #if GALLERY
     // The side window looks away from the bay. Replace the baked lunar
     // disc and its wake with neighbouring sky and waves. Keep the boat.
     vec2 px=v*vec2(1774.,887.);
     vec2 delta=px-vec2(1665.,431.);
     float disc=1.-smoothstep(22.,51.,length(delta));
     // Keep the dark pine branches crossing the outer glow intact.
     disc*=max(1.-smoothstep(15.,18.,length(delta)),smoothstep(.017,.046,n.b));
     float wake=(1.-smoothstep(17.,33.,abs(px.x-1669.)))
                *smoothstep(181.,190.,px.y)*(1.-smoothstep(258.,262.,px.y));
     if(disc+wake>0.){
      vec2 sampleUV=disc>0.
       ? (vec2(1610.,431.)+delta*vec2(.24,.65))/vec2(1774.,887.)
       : vec2((1630.+(px.x-1669.)*.20)/1774.,v.y);
      n=mix(n,texture2D(nightMap,sampleUV).rgb,max(disc,wake));
     }
    #endif
    float emit=smoothstep(.04,.28,n.r-n.b);
    vec3 c=mix(d,n,mix(sky,lamps,emit));
    c*=mix(vec3(1.),vec3(1.02,.65,.47),dusk*dusk);
    #if !GALLERY
     // Only the main bay carries the moving light. Its centre crosses
     // the strip of open water between the headland and distant island.
     float line=.431;
     vec2 offset=(v-source.xy)*vec2(2.1,1.);
     vec2 q=offset/.0315;
     float dist=length(q);
     float disk=1.-smoothstep(.95,1.04,dist);
     float grain=sin(q.x*4.2+sin(q.y*5.7))*sin(q.y*3.6+q.x);
     float lunar=.69+.085*grain+.038*sin(10.*q.x+3.*sin(q.y*4.));
     vec3 light=radiance*source.z;
     c+=light*(disk*mix(1.,lunar,step(.5,phase))+.22/(1.+dist*dist));
     float sea=1.-smoothstep(line-.034,line,v.y);
     float width=.018+max(0.,line-v.y)*.12;
     float streak=abs(offset.x+.008*sin(v.y*950.+phase*9.))/width;
     float glint=.065+smoothstep(.02,.35,d.g)*.76;
     c+=light*sea*glint/(1.+streak*streak);
     c+=vec3(.52,.15,.045)*dusk*dusk*exp(-abs(v.y-line)*9.);
    #endif
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`
 })
}
