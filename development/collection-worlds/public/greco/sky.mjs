// One reversible phase for the two horizons, luminaires and reflected light.
import {Shader} from '../island-engine.js?v=222'
export function horizon(gallery,phase,workshop=false){
 return new Shader({
  uniforms:{phase,dayMap:{value:null},nightMap:{value:null}},
  defines:{GALLERY:gallery?1:0,WORKSHOP:workshop?1:0},
  vertexShader:`varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 v;
   uniform sampler2D dayMap,nightMap;
   uniform float phase;
   void main(){
    vec2 sampleUV=v;
    #if GALLERY
     // Keep the central shell and dolphins clear of the title and theme controls.
     sampleUV.y+=.039*smoothstep(.735,.91,v.y)*(1.-smoothstep(.92,1.,v.y))*(1.-smoothstep(.20,.30,abs(v.x-.5)));
    #endif
    vec3 d=texture2D(dayMap,sampleUV).rgb;
    vec3 n=texture2D(nightMap,sampleUV).rgb;
    float dusk=sin(phase*3.14159);
    float sky=smoothstep(.02,.94,phase);
    float lamps=smoothstep(.47,.86,phase);
    float line=.431;
    float arc=(phase-.5)*2.55;
    float h=abs(sin(arc));
    float night=step(.5,phase);
    float cx=.5+(cos(arc)-.62)*.17*(1.-2.*night);
    float cy=line+h*.286;
    float r=.045;
    float ratio=1.57;
    float windowMask=1.;
    #if GALLERY
     // Remove the baked moon during its transit. It lands at the atlas position.
     vec2 mark=vec2(.9388,.486);
     float mask=1.-smoothstep(.018,.036,length((v-mark)*vec2(2.,1.)));
     n=mix(n,texture2D(nightMap,v-vec2(.022,0.)).rgb,mask);
     line=.327;
     cx=.9388+.022*(cos(arc)-.30);
     cy=line+h*.166;
     r=.016;
     ratio=2.;
     windowMask=smoothstep(.888,.903,v.x)*(1.-smoothstep(.973,.986,v.x))*smoothstep(.29,.32,v.y);
    #else
     #if WORKSHOP
      cx=.806+.037*(cos(arc)-.30);
      cy=line+.08+h*.205;
      r=.03;
      windowMask=smoothstep(.47,.72,h);
     #endif
    #endif
    float emit=smoothstep(.04,.28,n.r-n.b);
    vec3 c=mix(d,n,mix(sky,lamps,emit));
    c*=mix(vec3(1.),vec3(1.02,.65,.47),dusk*dusk);
    vec2 offset=vec2((v.x-cx)*ratio,v.y-cy);
    float dist=length(offset)/r;
    vec3 light=mix(vec3(1.,.83,.46),vec3(.91,.95,1.),night);
    light=mix(light,vec3(1.,.32,.08),dusk*.69);
    float visible=windowMask*smoothstep(.21,.52,h);
    float falloff=1./(1.+dist*dist);
    float disk=1.-smoothstep(.95,1.04,dist);
    // Low-frequency maria follow the moving disc, without a screen-space grid.
    vec2 q=offset/r;
    float grain=sin(q.x*4.2+sin(q.y*5.7))*sin(q.y*3.6+q.x);
    float lunar=.69+.085*grain+.038*sin(10.*q.x+3.*sin(q.y*4.));
    c+=light*visible*(disk*mix(1.,lunar,night)+.22*falloff);
    #if !GALLERY
     float sea=1.-smoothstep(line-.034,line,v.y);
     float width=.018+max(0.,line-v.y)*.12;
     float streak=abs(offset.x+.008*sin(v.y*950.+phase*9.))/width;
     float glint=.065+smoothstep(.02,.35,d.g)*.76;
     c+=light*sea*visible*glint/(1.+streak*streak);
     c+=vec3(.52,.15,.045)*dusk*dusk*exp(-abs(v.y-line)*9.);
    #endif
    #if GALLERY
     // Soften bright reflected caustics only on the inset behind the carvings.
     float inset=(1.-smoothstep(.22,.28,abs(v.x-.5)))*smoothstep(.016,.074,v.y)*(1.-smoothstep(.68,.73,v.y));
     c=mix(c,c*.52+vec3(.001,.007,.012),inset);
     float crest=smoothstep(.68,.77,v.y)*(1.-smoothstep(.23,.3,abs(v.x-.5)));
     c*=1.-.28*crest;
     c*=1.-.26*smoothstep(.28,.4,abs(v.x-.5))*(1.-sky);
    #endif
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`
 })
}
