// Camera sits in the center of the annulus. A single revolution spans
// three station coordinate systems, each with its local forward along -Z.
export const stepAngle=2*Math.PI/3
export const counterGLSL=`
 uniform sampler2D moonBay,barBay;
 uniform float night;
 uniform vec4 printerPads,filePads;
 // Filter the full-size wall smoothly without magnifying a coarse mip.
 vec3 softWall(sampler2D wall,vec2 uv,float edge){
  vec2 d=(1.15+edge*1.6)/vec2(textureSize(wall,0));
  float l=.62+.72*edge;
  vec3 c=textureLod(wall,uv,l).rgb*4.;
  c+=textureLod(wall,uv+d,l).rgb+textureLod(wall,uv-d,l).rgb;
  d.y=-d.y;
  c+=textureLod(wall,uv+d,l).rgb+textureLod(wall,uv-d,l).rgb;
  return c*.125;
 }
 const float sector=2.0943951024;
 // Cylindrical wall inside the diner. The bay edges recede into shared shadow.
 // Sample in angular space so the loop closes exactly.
 vec3 diner(vec2 ray,float bearing){
  float bay=mod(floor(bearing+.5),3.);
  float u=fract(bearing+.5);
  float height=ray.y*inversesqrt(1.+ray.x*ray.x);
  vec2 uv=vec2(u,.5+height/sector*2.);
  // Optical defocus stays fixed in world space, independent of zoom
  // and device pixel ratio. Only the distant wall samples a softer mip.
  float side=abs(u-.5);
  float edge=smoothstep(.30,.5,side);
  vec3 wall=bay<.5?softWall(room,uv,edge):
            bay<1.5?softWall(moonBay,uv,edge):softWall(barBay,uv,edge);
  wall=mix(wall,vec3(dot(wall,vec3(.22,.70,.08))),.14)*.72;
  float lamp=smoothstep(.36,.95,wall.r)*smoothstep(.13,.45,wall.g);
  float sky=smoothstep(.01,.29,wall.b-wall.r*.63);
  vec3 day=wall*vec3(.81,.88,.99)+vec3(.014,.023,.034);
  vec3 late=wall*vec3(.14,.19,.33)+vec3(.004,.008,.021);
  late+=wall*(lamp*vec3(.69,.52,.31)+sky*vec3(.13,.23,.35));
  vec3 c=mix(day,late,night);
  // One continuous, softly lit enclosure behind every view. Fade
  // completely into it before the texture wraps, including tall screens.
  float top=smoothstep(.31,.49,uv.y-.5);
  vec3 shade=mix(vec3(.048,.027,.021),vec3(.012,.015,.029),night);
  shade+=vec3(.12,.063,.024)*bell((uv.y-.76)*6.);
  shade+=vec3(.032,.045,.068)*bell((uv.y-.45)*5.);
  c=mix(c,shade,1.-(1.-edge)*(1.-top));
  return c;
 }
`
export const workshopGLSL=`
  float bearing=dolly+atan(xy.x)/sector;
  float seat=mod(floor(bearing+.5),3.);
  float theta=(fract(bearing+.5)-.5)*sector;
  vec3 col=diner(xy,bearing);
  col*=1.-.26*smoothstep(.25,.76,length(v-.5));
  // Intersect each view ray with the stationary brushed-metal counter.
  float d=1.74/max(.001,-xy.y);
  float radius=d*length(vec2(1.,xy.x));
  vec2 table=vec2(sin(theta)*radius,6.4-cos(theta)*radius);
  float metal=smoothstep(3.03,3.06,radius)*(1.-smoothstep(9.18,9.24,radius));
  float faceDepth=.65/cos(tint)-tan(tint)*xy.x*5.83;
  float grain=hash(gl_FragCoord.xy);
  float w=abs(table.x);
  vec4 pads=seat<1.5?printerPads:filePads;
  float along=clamp((table.x-pads.x)/max(.01,pads.z-pads.x),0.,1.);
  float footprint=seat<.5?1.34:max(.9,(pads.z-pads.x)*.5+.26);
  float edge=seat<.5?.555/cos(tint)-tan(tint)*table.x:mix(pads.y,pads.w,along);
  float base=center.y-1.74*length(vec2(1.,xy.x))*cos(theta)/((6.4-edge)*z);
  float dist=base-v.y;
  if(metal>0.){
   float r=radius;
   float seam=(.5-abs(theta)/sector)*r;
   float angular=6.2831853*bearing;
   float polish=.15+.12*pow(abs(cos(angular*1.5+.53)),12.)+.085*sq(cos(angular*3.));
   float hair=hash(vec2(floor(r*720.),floor(theta*6.)));
   vec3 alloy=mix(vec3(.55,.36,.21),vec3(.125,.135,.19),night);
   vec3 counter=alloy*(polish+.22+.036*hair+.023*grain);
   vec3 gleam=vec3(1.,.58,.26);
   counter+=gleam*(.17*bell((r-8.4)*1.3)+.2*bell((r-4.)*1.55))*(1.-.48*night);
   counter+=vec3(.14,.25,.44)*(.25+.75*night)*bell((theta+.35)*6.);
   // Radial joints, recessed perimeter lights, rolled nickel lips.
   float lip=min(9.22-r,r-3.04);
   float join=min(lip,abs(seam));
   counter*=1.-.84*bell(join*48.);
   counter+=gleam*.44*bell((join-.036)*97.);
   counter+=gleam*(.52+.46*night)*bell((lip-.20)*42.);
   counter+=vec3(1.,.31,.065)*.21*bell((lip-.20)*8.);
   counter+=vec3(.95,.87,.72)*.55*bell((lip-.086)*63.);
   float dash=abs(fract(bearing*120.)-.5);
   counter+=gleam*bell((r-8.79)*57.)*(1.-smoothstep(.14,.21,dash))*.59;
   // Reflections and contact darkening are evaluated in the same local
   // coordinates as the cabinet, including while crossing a bay boundary.
   float dx=seat<.5?table.x:table.x-(pads.x+pads.z)*.5;
   float ao=exp(-sq(sq(dx/footprint))-sq((table.y-edge+.38)/.83));
   float contact;
   if(seat<.5){
    contact=bell((table.y-edge)*6.)*bell(pow(abs(dx)/1.29,5.));
   }else{
    vec2 delta=(table.xy-(along<.5?pads.xy:pads.zw))/vec2(.17,.22);
    float rr=dot(delta,delta);
    contact=.79*exp(-rr)+.21*exp(-rr*.18);
   }
   float presence=land;
   if(build.y<1.&&abs(seat-mod(build.x,3.))<.1)presence*=smoothstep(0.,.35,build.y);
   counter*=(1.-presence*.53*ao)*(1.-presence*.96*contact);
   if(dist>0.&&w<footprint+.38){
    vec2 q=vec2(v.x+(grain-.5)*(.001+.053*dist)/a,base+dist*.86);
    vec4 reflection=plate(q,1.2+dist*24.);
    float weight=.36*presence*exp(-dist*10.)*(1.-smoothstep(footprint-.15,footprint+.38,w));
    counter=mix(counter,reflection.rgb,weight*reflection.a*(1.-contact));
   }
   col=mix(col,counter,metal);
  }
  if(radius<3.06){
   float rim=3.06-radius;
   vec3 front=vec3(.035,.012,.009)+vec3(.86,.57,.29)*(.63*bell((rim-.08)*33.)+.14*bell((rim-.24)*11.));
   front+=vec3(1.,.32,.05)*bell((rim-.34)*68.);
   col=mix(col,front,1.-metal);
  }
`
