import {lightProfile} from './surfaces.mjs?v=227'
import {cruiseAt} from './inertia.js?v=38'
const canvas=document.querySelector('canvas'),gl=canvas.getContext('webgl',{alpha:false,antialias:false})
const modes=document.querySelector('#modes'),label=document.querySelector('output'),plan=document.querySelector('#plan')
const sun=document.querySelector('#sun'),lights=document.querySelector('#lights')
const program=gl?.createProgram()
const slots=[]
let lens,star,sources,spin,life,flyby,orbitView,formation
if(gl){
function attach(type,code){
 const shader=gl.createShader(type);gl.shaderSource(shader,code);gl.compileShader(shader)
 // Check both stages at link time to avoid a GPU round trip per shader.
 gl.attachShader(program,shader)
}
attach(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 ray;void main(){ray=p;gl_Position=vec4(p,0.,1.);}')
attach(gl.FRAGMENT_SHADER,`precision highp float;
varying vec2 ray;
uniform vec4 lens,formation;
uniform sampler2D station;
uniform sampler2D wall,late,instant;uniform vec4 printInfo;uniform vec2 star;uniform vec3 sources;
uniform sampler2D clouds,hatch;
uniform float spin,flyby,orbitView;
uniform vec4 life;
uniform float passage,dispenser;
uniform sampler2D cafe,rings;
const float tau=6.28318530718;
${lightProfile}

float noiseAt(vec2 p){
 vec3 v=fract(p.xyx*.1031);
 v+=dot(v,v.yzx+33.33);
 return fract((v.x+v.y)*v.z);
}
float oval(vec2 p,vec2 r){return 1.-smoothstep(.9,1.,length(p/r));}
float gaussian(vec2 v){return exp(-dot(v,v));}
// Expose each complete bay as a unit. Keep the varnish and chrome readable
// under warm cove light as the daylight falls away.
vec3 expose(vec3 albedo,float fill,float lamp){
 vec3 day=albedo*vec3(1.01,1.06,1.11);
 vec3 dusk=albedo*(vec3(.105,.115,.155)+lamp*vec3(.72,.46,.24));
 return mix(dusk,day,fill);
}
vec3 booth(float x,float y,float fill){
 float row=2.,u=0.;
 if(x< -120.){row=0.;u=(x+171.)/51.;}
 else if(x< -60.)u=(x+120.)/60.;
 else if(x<0.){row=1.;u=(x+60.)/60.;}
 else if(x<60.)u=1.-x/60.;
 else if(x<118.)u=0.;
 else {row=3.;u=(x-117.)/44.;}
 float v=.066-y*.063;
 vec2 uv=vec2(clamp(u,.002,.998),.25*(row+clamp(v,.005,.994)));
 // Booth artwork is arranged in four strips, 2048 x 512 each.
 vec2 px=vec2(u*2048.,v*512.);
 if(row==0.){
  // Expansion is confined to the sleeping cat's ribs. The seat and paws stay put.
  vec2 rib=(px-vec2(1042.,165.))/vec2(95.,55.);
  float weight=1.-smoothstep(.12,1.,length(rib));
  uv.y+=life.z*weight*(3.4/2048.);
 }
 vec3 leather=texture2D(cafe,uv).rgb;
 if(row==0.||row==3.){
  // Use the clear tabletop in the cat booth. Keep the strap and its shadow
  // on the left table by the sweater, one upholstery rib closer to the end.
  vec2 local=abs(px-vec2(row==0.?706.:672.,148.));
  float patch=(1.-smoothstep(74.,85.,local.x))*(1.-smoothstep(37.,46.,local.y));
  vec2 source=row==0.?uv+vec2(0.,.5):uv+vec2(32./2048.,-.75);
  leather=mix(leather,texture2D(cafe,source).rgb,patch);
 }
 if(row==1.){
  // Recess the bag behind the right-hand table, retaining the foreground lip.
  vec2 d=abs(px-vec2(1024.,181.));
  float clear=(1.-smoothstep(117.,138.,d.x))*(1.-smoothstep(82.,100.,d.y));
  vec3 empty=texture2D(cafe,uv+vec2(0.,.25)).rgb;
  leather=mix(leather,empty,clear);
  vec2 bag=px-vec2(1214.,175.);
  float alpha=(1.-smoothstep(104.,124.,abs(bag.x)))*(1.-smoothstep(73.,88.,abs(bag.y)));
  float lip=sqrt(max(0.,1.-pow(clamp((1345.-px.x)/173.,0.,1.),2.)));
  float table=smoothstep(1170.,1174.,px.x)*smoothstep(170.-12.*lip,173.-12.*lip,px.y)*(1.-smoothstep(184.+13.*lip,186.+13.*lip,px.y));
  vec3 luggage=texture2D(cafe,uv-vec2(190.,-6.)/2048.).rgb;
  leather=mix(leather,luggage,alpha*(1.-table));
 }
 // Keep the chrome profile continuous across the whole circumference.
 // The inward-facing wall receives direct light opposite the star.
 float theta=radians(x-star.x);
 float incident=max(0.,-cos(theta))*sources.x;
 float skyBounce=.5+.5*cos(theta);
 float edge=min(u,1.-u);
 float left=1.-smoothstep(.135,.143,u);
 float right=smoothstep(.821,.831,u);
 float wallMask=max(left,right)*(1.-smoothstep(.675,.702,v));
 float ao=exp(-max(.139-u,u-.825)*22.);
 float shade=1.-.24*min(1.,ao)*smoothstep(.108,.29,v);
 vec3 plaster=vec3(.786,.684,.593)*shade*(1.-.075*v);
 plaster*=1.-.085*exp(-max(0.,v-.12)*30.);
 // Preserve the ribbed corners and their grounding shadows.
 leather=mix(leather,plaster,wallMask);
 float glare=smoothstep(.73,.87,u)*(1.-smoothstep(.79,.86,v));
 leather.gb*=1.-.37*glare*(1.-wallMask)*smoothstep(.18,.48,leather.r-leather.b);
 // Sample the shaded baseboard and floor past the outermost pedestal.
 // Keep the vertical reflections beneath each seat.
 if(v>.675){
  float end=1.-smoothstep(.145,.30,edge);
  float sampleU=.055;
  float floorV=mix(v,.937+.028*sin(15.*v),smoothstep(.77,.86,v));
  vec3 neutral=texture2D(cafe,vec2(sampleU,.25*(2.+floorV))).rgb;
  vec3 toe=texture2D(cafe,vec2(.066,.25*(2.+v))).rgb;
  float base=(1.-smoothstep(.708,.72,v))*smoothstep(.69,.705,v);
  neutral=mix(neutral,plaster,1.-smoothstep(.685,.71,v));
  neutral=mix(neutral,toe,base*.22);
  neutral*=1.-.32*min(1.,ao)*exp(-abs(v-.756)*18.);
  float flank=max(left,right)*(1.-smoothstep(.777,.812,v));
  leather=mix(leather,neutral,max(flank,end*smoothstep(.746,.793,v)));
 }
 // Both sides of a join use the identical vertical sample, including
 // the narrow brushed metal kick strip below the plaster.
 float seam=1.-smoothstep(.02,.128,edge);
 vec3 baseTrim=texture2D(cafe,vec2(.055,.25*(2.+min(v,.797)))).rgb;
 leather=mix(leather,baseTrim,seam*smoothstep(.695,.714,v)*(1.-smoothstep(.756,.794,v)));
 leather=mix(leather,vec3(.628,.552,.49),seam*smoothstep(.756,.806,v));
 vec3 sill=texture2D(cafe,vec2(.46+.07*cos(radians(x)),.25*(2.+v))).rgb;
 float chrome=1.-smoothstep(.113,.13,v);
 leather=mix(leather,sill,chrome);
 float lamp=.18+.7*gaussian(vec2((u-.5)*2.7,(v-.44)*2.6));
 vec3 c=expose(leather,fill,lamp);
 c*=mix(1.,.89+.055*skyBounce,fill);
 c+=incident*vec3(.18,.139,.092)*leather;
 // Cove bounce follows the booth, with a tighter lobe on rolled trim.
 float lightPool=band(u-.50,.48);
 float kick=band(v-.759,.087)*smoothstep(.10,.24,edge);
 float vinyl=band(v-.31,.27)*smoothstep(.06,.21,leather.r-leather.b);
 float streak=band(v-.158,.053)+.59*band(v-.462,.037);
 float glass=band(v-.106,.027);
 float spill=band(v-.14,.54);
 vec3 cove=mix(vec3(1.,.51,.21),vec3(.87,.86,.74),fill);
 c*=1.-.56*kick-.14*band(v-.12,.092);
 c+=cove*lightPool*(.34-.18*fill)*(spill*leather+.56*streak*vinyl);
 c+=vec3(.21,.60,.79)*(.042+.15*skyBounce)*vinyl;
 c+=glass*cove*(.38+.35*lightPool)+chrome*vec3(.06,.13,.16)*skyBounce;
 if(row==3.){
  float flash=exp(-life.y*7.)*(1.-exp(-life.y*64.));
  c+=flash*(.25*gaussian((px-vec2(655.,140.))/vec2(200.,100.))+1.4*gaussian((px-vec2(655.,140.))/vec2(12.,6.)));
 }
 return c;
}
vec3 counter(vec2 q,float fill){
 vec3 tile=texture2D(hatch,vec2(q.x,.5*q.y)).rgb;
 float lamp=gaussian(vec2((q.x-.5)*2.,(q.y-.32)*3.));
 vec3 light=expose(tile,fill,.17+lamp);
 // Coordinates relative to the shutter header in the counter artwork.
 vec2 p=q*vec2(2048.,1024.)-vec2(625.,384.);
 if(abs(p.x)<176.&&abs(p.y)<118.){
  float open=smoothstep(0.,1.,dispenser);
  vec2 inset=abs(p-vec2(1.,54.))-vec2(112.,36.);
  float hole=1.-smoothstep(17.,19.,length(max(inset,0.)));
  if(hole>0.){
   // The shelf stays fixed while the shutter slides into the wall.
   vec2 shelf=clamp((p+vec2(129.,0.))/vec2(260.,108.),.003,.997);
   vec3 packet=texture2D(hatch,(vec2(1536.,1096.)+shelf*vec2(504.,210.))/2048.).rgb;
   float edge=110.-112.*open-p.y;
   vec2 lidPixel=vec2(clamp(p.x,-119.,119.),clamp(78.-edge*.66,5.,78.));
   vec3 lid=texture2D(hatch,(vec2(625.,384.)+lidPixel)/2048.,-2.).rgb;
   lid=expose(lid,fill,.17+lamp)*(.68+.32*smoothstep(0.,20.,p.y));
   lid+=vec3(.32,.27,.2)*exp(-abs(edge-2.));
   float shade=smoothstep(0.,16.,-edge);
   packet*=(.18+.82*shade)*(.63+.37*fill)*(.6+.4*open);
   vec3 face=mix(packet,lid,smoothstep(-.8,.8,edge));
   face*=.62+.38*smoothstep(0.,5.,18.-length(max(inset,0.)));
   light=mix(light,face,hole);
  }
  float r=length(p-vec2(157.,19.));
  float moving=smoothstep(0.,.09,dispenser)*(1.-smoothstep(.91,1.,dispenser));
  vec3 indicator=mix(mix(vec3(.22,.98,.56),vec3(.14,.78,1.),open),vec3(1.,.47,.06),moving);
  light=mix(light,indicator*(1.-.33*r/10.)+.35*exp(-r*.34),1.-smoothstep(8.,10.,r));
  light+=indicator*(.16-.09*fill)*exp(-r*.053);
 }
 return light;
}
// The same 54 x 86 card and off-centre 46 x 62 image as the printer.
vec3 miniPrint(vec2 card){
 vec2 uv=(card*vec2(54.,86.)-4.)/vec2(46.,62.);
 float border=max(abs(uv.x-.5),abs(uv.y-.5));
 if(printInfo.z>0.)uv=vec2(uv.y,1.-uv.x);
 if(printInfo.z<0.)uv=vec2(1.-uv.y,uv.x);
 vec3 photo=texture2D(instant,.5+(clamp(uv,0.,1.)-.5)*printInfo.xy).rgb;
 return mix(photo,vec3(1.,.953,.839),smoothstep(.492,.508,border));
}
vec3 airlock(vec2 q,float fill){
 vec3 door=texture2D(hatch,vec2(.625*q.x,.5+.5*q.y)).rgb;
 float lamp=gaussian((q-vec2(.674,.129))*vec2(4.,4.));
 vec3 c=expose(door,fill,.22+lamp);
 vec2 pane=vec2(abs(q.x-.682)-.101,q.y-.312);
 float glass=1.-smoothstep(.022,.026,length(vec2(pane.x,max(0.,abs(pane.y)-.078)*.81)));
 // One uninterrupted 16:9 pass, with the enamel and reflections in front.
 float visitor=0.;
 if(glass>0.&&passage!=0.){
  float height=.195;
  float width=height*(16./9.)*(28.6/.92)*(.784/31.);
  vec2 uv=vec2(.5+passage*(q.x-.682)/width,(q.y-.221)/height);
  // The movie lives in the unused corner of the hatch texture at level zero.
  vec2 pixel=vec2(1280.,1536.)+clamp(uv*vec2(320.,180.),vec2(.5),vec2(319.5,179.5));
  visitor=texture2D(hatch,pixel/2048.,-12.).r*mix(.52,.67,fill);
 }
 vec3 glassLight=vec3(.075,.264,.29)*(.72+.49*fill);
 vec3 reflection=door*(.36+.33*fill)*(1.-.74*visitor);
 c=mix(c,reflection+glassLight*(1.-.91*visitor),glass);
 c+=vec3(.98,.64,.28)*gaussian((q-vec2(.68,.13))*vec2(6.,88.))*(1.-fill);
 // One continuous sheet, masked by the glass rim and opaque housing.
 if(life.w>=0.&&life.w<3600.&&printInfo.w>0.){
  const float w=.0612;
  const float h=w*(31./.784)*(.92/28.6)*(86./54.);
  const float lip=.716;
  float u=clamp(life.w/2.55,0.,1.);
  float top=mix(.125,lip,smoothstep(0.,1.,u));
  float v=max(0.,(q.y-lip)/h);
  vec2 card=vec2(.5+((q.x-.296)/w+.011*v)/(1.+.009*v),(q.y-top)/h+.004*v*v);
  card.y+=.018*(card.x-.5)*v;
  float rim=max(abs(card.x-.5),abs(card.y-.5))-.5;
  float glassMask=smoothstep(.26,.279,q.y)*(1.-smoothstep(.578,.595,q.y));
  if(glassMask>0.&&rim<.02){
   float sheen=smoothstep(.31,.64,door.g);
   vec3 behind=miniPrint(card)*vec3(.68,.79,.80)+door*(.28+.42*sheen);
   c=mix(c,expose(behind,fill,.23),glassMask*(1.-smoothstep(-.011,.008,rim)));
  }
  if(q.y>=lip){
   float shade=max(abs(card.x-.53-.045*v)-.49,card.y-1.015-.048*v);
   c*=1.-.68*(1.-smoothstep(-.012,.035+.11*v,shade));
   if(rim<.02){
    vec3 paper=miniPrint(card)*(.90+.11*card.x-.006*v*v);
    paper+=.125*exp(-abs(v-.22-.12*card.x)*10.);
    paper*=.32+.68*smoothstep(0.,.115,v);
    c=mix(c,expose(paper,fill,.34),1.-smoothstep(-.01,.008,rim));
   }
  }
 }
 return c;
}
// Sky coordinates are in degrees, so the dust and stars stay registered
// across the curved window and through changes in field of view.
float dustNoise(vec2 p){
 vec2 b=floor(p),u=fract(p);
 u=u*u*(3.-2.*u);
 return mix(mix(noiseAt(b),noiseAt(b+vec2(1.,0.)),u.x),
            mix(noiseAt(b+vec2(0.,1.)),noiseAt(b+1.),u.x),u.y);
}
vec3 nightBand(vec2 sky){
 vec2 p=sky-vec2(124.5,7.4);
 vec2 q=mat2(.83,.56,-.56,.83)*p;
 float broad=dustNoise(q*vec2(.2,.31)+31.);
 float knots=dustNoise(q*vec2(.39,.87)+23.);
 float fine=dustNoise(q*vec2(1.6,2.7));
 float v=q.y+2.6*(broad-.5)+.83*(knots-.5);
 float band=exp(-.064*v*v);
 float cut=v+.38*sin(q.x*.65)+.4*fine;
 float extinction=1.-.82*exp(-cut*cut*1.75);
 float cloud=band*extinction*(.25+.54*knots+.36*fine)*(.48+.9*broad);
 vec3 light=mix(vec3(.13,.21,.32),vec3(.39,.26,.20),smoothstep(.32,.94,broad))*cloud;
 // Small blue-white associations, with occasional amber giants.
 vec2 cell=sky*2.35,id=floor(cell);
 vec2 pos=fract(cell)-.18-.64*vec2(noiseAt(id+14.),noiseAt(id+82.));
 float r2=dot(pos,pos),power=noiseAt(id-47.);
 vec3 tint=mix(vec3(.64,.82,1.),vec3(1.,.78,.54),smoothstep(.70,.97,noiseAt(id+38.)));
 light+=tint*(.12+.86*pow(power,15.))*(.25+cloud)*(exp(-r2*95.)+.10*exp(-r2*18.));
 vec2 binary=p-vec2(-2.3,2.1);
 light+=vec3(.68,.85,1.)*(gaussian(binary/.1)+.18*gaussian(binary/.48));
 light+=vec3(.95,.71,.47)*gaussian((binary-vec2(.62,.37))/.082);
 return light;
}
vec3 outside(vec2 sky,float fill){
 vec2 s=radians(sky);
 vec3 ray3=vec3(sin(s.x)*cos(s.y),sin(s.y),cos(s.x)*cos(s.y));
 float dx=mod(sky.x-star.x+180.,360.)-180.;
 float sunDist=length(vec2(dx*.99,sky.y-star.y));
 vec2 cell=(sky+vec2(180.,0.))*1.5;
 float sparkle=noiseAt(floor(cell));
 float point=(1.-smoothstep(.025,.10,length(fract(cell)-.5)))*step(.978,sparkle);
 vec3 deep=vec3(.008,.018,.038)+point*.71;
 // The star is eclipsed at night. Local glare from the service bay
 // and the airlock still reduces contrast near the ends of the glass.
 if(fill<.76&&sky.x>116.&&sky.x<158.){
  float dark=1.-smoothstep(.02,.76,fill);
  float glass=smoothstep(116.,121.,sky.x)*(1.-smoothstep(147.,158.,sky.x));
  deep+=nightBand(sky)*dark*glass*(1.-.85*sources.x);
 }
 vec3 blue=mix(vec3(.039,.108,.219),vec3(.18,.45,.63),exp(-.11*(sky.y>=0.?sky.y:3.*(exp(sky.y/3.)-1.))));
 blue+=vec3(.39,.48,.56)*exp(-sunDist*.037);
 vec3 col=mix(deep,blue,fill)+vec3(.19,.26,.34)*point*fill;

 col+=vec3(1.,.8,.58)*exp(-sunDist*.39)*sources.x;
 col=mix(col,vec3(1.,.99,.91),1.-smoothstep(1.36,1.61,sunDist));

 // All orbiting bodies lie in the forward hemisphere.
 if(ray3.z<0.)return col;
 // Unit sphere at the same apparent radius as the layout study.
 vec3 center=normalize(vec3(-.10453,-.065,.99452))*2.2826;
 vec3 axis=normalize(vec3(.31,1.,-.27));
 float z=dot(center,ray3);
 vec3 lateral=z*ray3-center;
 float rr=dot(lateral,lateral);
 float depth=sqrt(max(0.,1.-rr));
 if(z>0.&&rr<1.012){
  vec3 n=normalize(lateral-depth*ray3);
  vec3 east=normalize(cross(axis,center));
  float lat=asin(clamp(dot(axis,n),-1.,1.));
  float longitude=atan(dot(n,east),dot(n,cross(axis,east)));
  float u=longitude/tau+.5+spin+.008*sin(lat*27.+spin*tau*2.);
  vec2 st=vec2(fract(u),.5-lat/3.14159);
  // Overlap the two ends of the painted cloud map at its meridian.
  vec3 gas=texture2D(clouds,vec2(.1+st.x*.9,st.y)).rgb;
  if(st.x>.89)gas=mix(gas,texture2D(clouds,vec2(st.x*.9-.8,st.y)).rgb,smoothstep(.89,1.,st.x));
  float rim=pow(1.-depth,3.);
  vec3 key=normalize(vec3(.79,.34,-.46));
  float illumination=smoothstep(-.48,.85,dot(key,n));
  vec3 sunlit=gas*mix(vec3(.24,.46,.55),vec3(1.08,1.06,1.),illumination);
  sunlit*=.79+.18*illumination;
  sunlit+=vec3(.15,.43,.58)*rim*(.67+.33*n.x);
  vec3 shadow=gas*vec3(.015,.08,.092)*(.6+.4*n.x)+vec3(.09,.69,.88)*rim*(.28+.72*max(.0,n.x)) +gas*vec3(.027,.105,.17)*illumination;
  col=mix(col,mix(shadow,sunlit,fill),1.-smoothstep(.995,1.01,rr));
 }
 // Intersect the tilted annulus, rejecting the section hidden by the planet.
 float denom=dot(ray3,axis);
 if(denom<-.001){
  float t=dot(center,axis)/denom;
  float radius=length(t*ray3-center);
  vec3 profile=texture2D(rings,vec2(clamp((radius-1.045)/.695,0.,1.),.5)).rgb;
  if(radius>1.045&&radius<1.74&&(rr>1.||t<z-depth)){
   vec3 dust=mix(vec3(.65,.84,.92),vec3(1.,.78,.59),profile.g);
   float feather=smoothstep(1.045,1.17,radius)*(1.-smoothstep(1.59,1.74,radius));
   float path=(1.-exp(-profile.r*.93/max(.31,abs(denom))))*feather;
   vec3 lightDir=normalize(vec3(.79,.34,-.46));
   vec3 local=t*ray3-center;
   float shade=smoothstep(.93,1.12,length(local-lightDir*min(dot(lightDir,local),0.)));
   vec3 ice=dust*(.64+.4*profile.b)*mix(vec3(.17,.23,.31),vec3(1.),fill)*mix(.48,1.,shade);
   ice+=vec3(.04,.13,.16)*exp(-5.*(radius-1.045));
   col=mix(col,ice,path);
  }
 }
 // A moon drifts in front of the rings, with a rare passenger craft behind it.
 vec2 moon=sky-vec2(-39.+6.*sin(spin*tau),6.3+sin(spin*tau));
 vec2 m=moon/.79;
 if(dot(m,m)<1.){
  vec3 n=vec3(m,sqrt(max(0.,1.-dot(m,m))));
  float sun=max(0.,dot(n,normalize(vec3(.92,.43,-.23))));
  vec3 rock=texture2D(clouds,vec2(.66,.37)+n.xy*.061).rgb;
  vec3 surface=vec3(.76,.65,.54)*(.52+.68*rock.r)*sqrt(sun)+vec3(.044,.098,.13)*(.52-.4*n.x);
  col=mix(col,surface*(.49+.51*fill),oval(m,vec2(1.)));
 }
 if(flyby<6.){
  vec2 ship=sky-vec2(22.-10.*flyby,6.+.66*flyby);
  col=mix(col,vec3(.18,.24,.29),oval(ship,vec2(1.32,.34)));
  col+=vec3(1.,.63,.24)*exp(-length(ship-vec2(1.1,0.))*3.);
 }
 return col;
}
// The cat booth spans the longitude seam. Rectify the photographed cove
// before wrapping it around the room, with a metal return at the next pane.
vec3 routeMap(float u,float y,float fill){
 float x=u*.94+.06*smoothstep(.73,1.,u);
 float top=47.-62.*(x-.18)*(x-.18);
 vec2 pixel=vec2(1288.+clamp(x*752.,2.,749.),1792.+mix(204.,top,y/14.));
 vec3 enamel=texture2D(hatch,pixel/2048.).rgb;
 vec3 plate=mix(enamel,enamel*vec3(.69,.57,.46)+vec3(.30,.34,.36),fill);
 float stop=length((pixel-vec2(1618.,1907.))/vec2(8.,8.));
 float lamp=exp(-.13*(14.-y))+exp(-stop*stop);
 plate*=mix(.46,1.,fill)+(.32*lamp)*(1.-fill);
 plate+=vec3(.24,.12,.03)*exp(-stop*stop);
 float rim=(1.-u)*51.;
 vec3 trim=vec3(.32,.26,.21)*(.65+.7*fill)*(.57+.76*exp(-abs(rim-.7)*9.));
 return mix(trim,plate,smoothstep(.88,1.02,rim));
}
vec3 interior(vec2 sky,float fill,float warm){
 float x=sky.x,y=sky.y;
 float u=.5+.066*sin(radians(x*6.));
 float v=.426-y*.0162;
 float curve;
 if(y>0.){
  u=.5+.46*cos(radians((x+52.)*2.));
  curve=2.*u-1.;
  float lip=.232-.062*curve*curve;
  v=lip*max(.015,1.-(y-14.)/18.);

 }
 v=min(v,.996);
 vec3 day=warm>=1.&&fill==0.&&sources.x==0.?vec3(0.):texture2D(wall,vec2(u,v)).rgb;
 vec3 dim=texture2D(late,vec2(u,v)).rgb;
 float light=mix(.64*sources.x+.36*fill,1.-warm,smoothstep(.09,.5,dim.r-dim.b));
 vec3 color=mix(dim,day,light);
 if(y>14.){
  float reflection=exp(-.006*(y-22.)*(y-22.));
  // Soft reflection of the illuminated cove across the ceiling.
  color*=.81;
  color+=mix(vec3(.35,.158,.055),vec3(.15,.113,.071),fill)*band(y-14.,7.);
  color+=vec3(.045,.109,.16)*band(y-17.,9.)*max(0.,cos(radians(x+6.)));
  float crown=smoothstep(27.,33.,y);
  color=mix(color,mix(vec3(.045,.035,.03),vec3(.36,.42,.46),fill)*(.82+.16*cos(radians(y*17.))),crown);
  color+=reflection*(vec3(.035,.095,.10)*fill*max(0.,cos(radians(x+6.)))+vec3(.24,.19,.12)*sources.x*exp(-abs(mod(x-star.x+180.,360.)-180.)*.085));
 }
 return color;
}
// A narrow ionized edge precedes the solid surface. Break it up at two
// scales, keeping each cell attached to the surface throughout the scan.
vec3 formSurface(vec3 behind,vec3 solid,float distance,vec2 coord,float day){
 float fleck=noiseAt(floor(coord*vec2(760.,540.)));
 float grain=noiseAt(floor(coord*vec2(150.,190.)));
 float d=distance+.028*(grain-.5)+.018*(fleck-.5);
 float edge=exp(-abs(d)*105.);
 float embers=step(.945,fleck)*exp(-abs(d+.03)*20.);
 vec3 light=mix(vec3(.24,.96,.95),vec3(1.,.79,.41),smoothstep(-.018,.012,d));
 float glow=.20*exp(-abs(distance)*23.)+edge+embers;
 return mix(behind,solid,smoothstep(-.021,.028,d))+glow*light*(.66+.34*day);
}
void main(){
 vec2 p=ray*lens.xy;
 float up=cos(lens.w)*p.y+sin(lens.w);
 float f=cos(lens.w)-sin(lens.w)*p.y;
 vec2 uv=vec2(fract(.5+(lens.z+atan(p.x,f))/tau),.5-atan(up,length(vec2(p.x,f)))/3.14159265);
 vec2 sky=vec2((uv.x-.5)*360.,(.5-uv.y)*180.);
 if(orbitView>0.){
  // Use the same planet, occluded rings, moon and star as the diner windows.
  float daylight=clamp((sources.y-.2)/.8,0.,1.);
  gl_FragColor=vec4(outside(sky,daylight)*mix(vec3(.77,.81,.88),vec3(1.),daylight),1.);
  return;
 }
 float warm=(sources.z-.21)/.79;
 float fill=clamp((sources.y-.2)/.8,0.,1.);
 vec3 color;
 bool mapWall=sky.x>=-171.&&sky.x< -120.;
 float x=sky.x< -171.?sky.x+360.:sky.x;
 float y=sky.y;
 // Opaque parts of the bar and hatch completely replace their background.
 // Leave the feathered edges and baseboards on the original blended path.
 bool covered=y<14.&&((x>66.3&&x<110.7&&y> -10.9)||(x>160.6&&x<186.4&&y> -11.7));
 if(covered)color=vec3(0.);
 else if(y<=0.&&y>= -12.58)color=booth(x,y,fill);
 else if(mapWall&&sky.y>0.&&sky.y<14.)color=routeMap((sky.x+171.)/51.,sky.y,fill);
 else if(sky.y>0.&&sky.y<14.){
  color=outside(sky,fill);
  // Curved window reveals, recessed rubber and polished inner edges.
  float span=sky.x<0.?60.:sky.x>116.?42.:61.;
  float bay=sky.x>116.?sky.x-116.:mod(sky.x,span);
  float side=min(bay,span-bay);
  float cap=min(sky.y,14.-sky.y);
  float edge=min(side,cap);
  float lip=length(max(vec2(1.58-side,1.58-cap),vec2(0.)));
  float trim=1.58-lip;
  vec3 rail=mix(vec3(.135,.099,.085),vec3(.58,.54,.49),fill);
  rail+=vec3(.8,.71,.55)*band(trim-.21,.14);
  rail+=vec3(.16,.33,.41)*band(trim-.52,.11);
  rail*=1.-.82*band(trim-.44,.17);
  color*=.71+.29*smoothstep(.55,2.1,edge);
  color+=vec3(.13,.185,.21)*band(sky.y-14.,5.)*(1.-.65*fill);
  color+=vec3(.11,.048,.018)*band(sky.y,3.);
  // Pale oblique traces of the opposite sill, bounded by the gasket.
  float streak=bay-.34*sky.y;
  color+=vec3(.095,.12,.14)*(.43+.57*fill)*
     (band(streak-3.,3.4)+.48*band(streak-7.5,.65)+.39*band(streak-span+9.,5.));
  color=mix(rail,color,smoothstep(.53,.67,trim));
 }
 else {
  color=interior(sky,fill,warm);
  if(y< -12.58&&y> -14.6)color=mix(booth(x,y,fill),color,smoothstep(12.58,14.55,-y));
 }
 // The bar and hatch run from the ceiling lip down to the landing.
 if(x>61.&&x<116.&&y<14.4&&y> -14.38){
  vec2 q=vec2(.029+(x-61.)*.953/55.,(14.4-y)/28.8);
  color=mix(color,counter(q,fill),smoothstep(0.,.21+5.*smoothstep(9.7,12.2,-y),min(x-61.,116.-x))*(1.-smoothstep(10.97,14.36,-y)));
 }
 if(x>158.&&x<189.&&y<14.7&&y> -13.9){
  vec2 q=vec2(.158+(x-158.)*.784/31.,.075+(14.7-y)*.92/28.6);
  color=mix(color,airlock(q,fill),smoothstep(0.,.17+2.3*smoothstep(10.45,12.2,-y),min(x-158.,189.-x))*(1.-smoothstep(11.72,13.88,-y)));
 }
 // Occlusion where the service walls meet the sill and ceiling.
 if(y<16.){
  float joint=min(min(abs(x-61.),abs(x-116.)),min(abs(x-158.),abs(x-189.)));
  float skirt=1.-smoothstep(9.8,12.4,-y);
  color*=1.-.32*exp(-joint*1.9)*skirt*(1.-smoothstep(14.,15.5,y));
 }
 vec3 tint=mix(vec3(.77,.81,.88),vec3(1.),fill);
 // Continuous warm task strip following the underside of the soffit.
 color+=mix(vec3(.98,.56,.23),vec3(.45,.32,.18),fill)*
     (band(y-14.28,.19)+.28*band(y-14.28,1.13));
 color*=tint;
 if(formation.x<0.){
  float t=formation.y;
  vec2 q=mix(p,ray*formation.w*vec2(lens.x/lens.y,1.),t);
  float tilt=mix(lens.w,-.13,t);
  float ahead=cos(tilt)-sin(tilt)*q.y;
  float rise=cos(tilt)*q.y+sin(tilt);
  float delta=mod(lens.z-formation.z+3.14159265,tau)-3.14159265;
  float bearing=formation.z+delta*(1.-t)*step(-1.5,formation.x);
  vec2 world=degrees(vec2(bearing+atan(q.x,ahead),atan(rise,length(vec2(q.x,ahead)))));
  color=mix(color,outside(world,fill)*tint,t);
 }
 if(formation.x>0.){
  float t=formation.x;
  // The camera settles into the selected bearing as the hull takes shape.
  float push=smoothstep(0.,.66,t);
  vec2 start=ray*formation.w*vec2(lens.x/lens.y,1.);
  vec2 rp=mix(start,p,push);
  float tilt=mix(-.13,lens.w,push);
  float ahead=cos(tilt)-sin(tilt)*rp.y;
  float rise=cos(tilt)*rp.y+sin(tilt);
  float delta=mod(lens.z-formation.z+3.14159265,tau)-3.14159265;
  // Avoid a whip pan on direct links to the far side of the ship.
  float bearing=formation.z+clamp(delta,-.65,.65)*push;
  vec2 world=degrees(vec2(bearing+atan(rp.x,ahead),atan(rise,length(vec2(rp.x,ahead)))));
  vec3 space=outside(world,fill)*tint;
  float curve=ray.x*ray.x;
  float deck=ray.y+.09*curve;
  float roof=.49-ray.y+.06*curve;
  float sweep=mix(-1.21,.51,smoothstep(.04,.74,t));
  float seam=sweep-min(deck,roof);
  float windowBand=mapWall?0.:step(.0,y)*step(y,14.)*(1.-step(61.,x)*step(x,116.))*(1.-step(158.,x)*step(x,189.));
  vec3 hull=formSurface(space,color,seam,ray,fill);
  // The glass stays clear. No bright line passing through the planet.
  color=mix(hull,mix(space,color,smoothstep(.46,.73,t)),windowBand);
  if(formation.y>.5){
   vec2 st=ray*.5+.5;
   vec4 equipment=texture2D(station,st);
   float build=mix(-1.24,1.18,smoothstep(.34,1.,t));
   float line=build-ray.y-.065*curve;
   color=mix(color,formSurface(color,equipment.rgb,line,st,fill),equipment.a);
  }
 }
 gl_FragColor=vec4(color,1.);
}
`)
gl.linkProgram(program)
if(window.frameElement?.id==='space-flight'){
 const parallel=gl.getExtension('KHR_parallel_shader_compile')
 const deadline=performance.now()+2200
 if(parallel)do{
  await new Promise(resolve=>requestAnimationFrame(resolve))
 }while(!gl.getProgramParameter(program,parallel.COMPLETION_STATUS_KHR)&&performance.now()<deadline&&!gl.isContextLost())
}
if(gl.getProgramParameter?.(program,gl.LINK_STATUS)===false){
 window.dinerIssue?.('Room shader link failed')
 throw Error('Room shader link failed')
}
gl.useProgram(program)
const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer)
gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
const p=gl.getAttribLocation(program,'p');lens=gl.getUniformLocation(program,'lens')
gl.enableVertexAttribArray(p);gl.vertexAttribPointer(p,2,gl.FLOAT,false,0,0)


for(const [i,name] of ['wall','late','clouds','hatch','cafe','rings'].entries()){
 gl.uniform1i(gl.getUniformLocation(program,name),i)
 // Supply complete samplers even when a room asset is still in flight.
 gl.activeTexture(gl.TEXTURE0+i)
 slots[i]=gl.createTexture()
 gl.bindTexture(gl.TEXTURE_2D,slots[i])
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(i===5?[98,127,198,255]:[145,204,213,255]))
}
formation=gl.getUniformLocation(program,'formation')
orbitView=gl.getUniformLocation(program,'orbitView')
life=gl.getUniformLocation(program,'life')
flyby=gl.getUniformLocation(program,'flyby')
spin=gl.getUniformLocation(program,'spin')

star=gl.getUniformLocation(program,'star')
sources=gl.getUniformLocation(program,'sources')
}
const textures=[],rad=Math.PI/180
// Keep a single viewpoint. Offset the resting bearings using the projected
// half-width so a desktop composition survives a window resize.
function framing(){
 // An embedded browser can report 0 × 0 before its first layout.
 // Seed finite station bearings and wait for a real viewport before drawing.
 const aspect=innerWidth>0&&innerHeight>0?innerWidth/innerHeight:1
 const h=Math.max(.59,.67/aspect,.72*(1-smooth((aspect-1.32)/.2))),halfWidth=aspect*h
 const wide=smooth((innerWidth-740)/240)*smooth((aspect-1)/.32)
 const orbit=Math.min(12,Math.atan(.19*halfWidth)/rad)
 const guide=Math.min(19,Math.atan(.32*halfWidth)/rad)
 return {range:3+4*wide,capture:25+7*wide,h,pitch:-6+4*wide,stops:[341+(13-orbit)*wide,55+(guide-6)*wide]}
}
let {range,capture,h,pitch,stops}=framing(),destination
const wrap=x=>((x%360)+360)%360
const arc=(from,to)=>wrap(to-from+180)-180
const degreesPerPixel=()=>65/Math.min(innerWidth,innerHeight)
function initialLighting(){
 if(window.collectionTheme)return Number(window.collectionTheme.night)
 const q=new URLSearchParams(location.search)
 if(q.has('night'))return 1
 if(q.has('day'))return 0
 let sky=q.get('sky')
 try{sky??=localStorage.getItem('diner.sky')}catch{}
 return Number(sky?sky==='night':matchMedia('(prefers-color-scheme: dark)').matches)
}
let mode=0,yaw=stops[0],drag,wheel,raf,blend=initialLighting(),fade,dark=blend
function mark(list,index){[...list.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)))}
const meters=lights?.querySelectorAll('meter')??[]
function smooth(x){
 const u=Math.max(0,Math.min(1,x))
 return u*u*(3-2*u)
}
// Angular radius and elevation from the Blender sphere at (123, -8), radius 54.
function track(t){
 const f=smooth(t),az=22.5-9*f,alt=8.7-4*f
 const sep=Math.acos(Math.cos(alt*rad)*Math.cos(-3.72*rad)*Math.cos((az+6)*rad)+Math.sin(alt*rad)*Math.sin(-3.72*rad))/rad
 const direct=(1-.22*f)*smooth((sep-25.98+1.5)/3)
 return [az,alt,direct,1-.8*(.30*t+.70*f),.21+.79*f]
}
const still=matchMedia('(prefers-reduced-motion: reduce)')
let printTexture,loadedPrint,printPending=false,releasedAt=null
function unloadPrint(){
 releasedAt=null
 loadedPrint=null
 foreground?.discard?.()
 if(!printTexture)return
 gl.uniform4f(gl.getUniformLocation(program,'printInfo'),0,0,0,0)
 gl.uniform1i(gl.getUniformLocation(program,'instant'),0)
 gl.deleteTexture(printTexture)
 printTexture=null
}
function loadPrint(){
 const item=foreground?.print?.()
 if(!gl||!item?.photo?.image)return false
 const {photo,frame}=item
 printTexture??=gl.createTexture()
 gl.activeTexture(gl.TEXTURE0+6)
 gl.bindTexture(gl.TEXTURE_2D,printTexture)
 const tile=document.createElement('canvas')
 tile.width=tile.height=512
 tile.getContext('2d').drawImage(photo.image,0,0,512,512)
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,tile)
 gl.generateMipmap(gl.TEXTURE_2D)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
 gl.uniform1i(gl.getUniformLocation(program,'instant'),6)
 const rotation=frame.loading==='left'?(frame.wideRight?1:-1):0
 loadedPrint={photo,rotation}
 gl.uniform4f(gl.getUniformLocation(program,'printInfo'),photo.repeat.x,photo.repeat.y,rotation,1)
 return true
}
const triggers={camera:-1e6,tube:-1e6,ship:-1e6}
const dispenser=gl&&gl.getUniformLocation(program,'dispenser')
let travelStart=0,travelFrom=0,travelTo=0
function hatchPosition(now){
 if(still.matches)return travelTo
 const distance=Math.min(Math.abs(travelTo-travelFrom),Math.max(0,now-travelStart)/1150)
 return travelFrom+Math.sign(travelTo-travelFrom)*distance
}
const passage=gl&&gl.getUniformLocation(program,'passage')
let nextVisit=performance.now()+1000*(location.search.includes('view=door')?6+Math.random()*7:30+Math.random()*40)
const visitors=['heavyweight','avian','passenger']
let visitorIndex=0
let clipURL,passenger,active=false,direction=1,lastFrame=-1
function finishVisit(){
 if(clipURL){URL.revokeObjectURL(clipURL);clipURL=null}
 visitorIndex=(visitorIndex+1)%visitors.length
 active=false
 lastFrame=-1
 nextVisit=performance.now()+1000*(43+30*Math.random())
 direction=Math.random()<.5?-1:1
}
function passerby(now,inView){
 if(!inView||still.matches||document.hidden||mode>=2){
  if(active){passenger.pause();finishVisit()}
  return 0
 }
 if(!active){
  if(now<nextVisit)return 0
  if(!passenger){
   passenger=document.createElement('video')
   passenger.muted=true
   passenger.playsInline=true
   passenger.onended=finishVisit
  }
  const index=visitorIndex,src='study/'+visitors[index]+'.mp4?v=38'
  active=true
  const play=blob=>{
   if(!active||index!==visitorIndex)return
   passenger.src=blob?(clipURL=URL.createObjectURL(blob)):src
   passenger.currentTime=0
   passenger.play().catch(()=>{if(active&&index===visitorIndex)finishVisit()})
  }
  const staged=foreground?.claimAsset?.(src)
  if(staged)staged.then(play)
  else play(null)
 }
 if(passenger.readyState<2||passenger.paused)return 0
 const frame=Math.floor(passenger.currentTime*24)
 if(frame!==lastFrame){
  gl.activeTexture(gl.TEXTURE3)
  gl.bindTexture(gl.TEXTURE_2D,textures[3])
  gl.texSubImage2D(gl.TEXTURE_2D,0,1280,1536,gl.RGBA,gl.UNSIGNED_BYTE,passenger)
  lastFrame=frame
 }
 return direction
}
let lastPlanet=-1e6,renderedLens
function target(e){
 if(mode===0&&foreground){
  const route=foreground.hit(e.clientX*2/innerWidth-1,1-e.clientY*2/innerHeight)
  if(route)return route
 }
 const {zoom,tilt}=renderedLens?.yaw===yaw?renderedLens:{zoom:h,tilt:pitch}
 const x=(2*e.clientX-innerWidth)*zoom/innerHeight,y=(1-2*e.clientY/innerHeight)*zoom
 const c=Math.cos(tilt*rad),s=Math.sin(tilt*rad)
 const bearing=arc(0,yaw+Math.atan2(x,c-s*y)/rad)
 const elevation=Math.atan2(c*y+s,Math.hypot(x,c-s*y))/rad
 if(elevation< -12||elevation>14)return
 if(Math.abs(bearing-77)<5.3&&Math.abs(elevation-2.1)<2.6)return 'replicator'
 if(Math.abs(bearing-131.1)<2.3&&elevation<.4&&elevation> -8)return 'camera'
 if(Math.abs(bearing-163.4)<5)return 'tube'
 if(elevation>0&&Math.hypot(bearing+6,elevation+3.72)<26&&(mode===1||Math.abs(bearing+6)>17))return 'planet'
}
function interact(e){
 const hit=target(e),now=performance.now()
 if(!hit||!gl)return
 if(hit.startsWith('pick:'))return foreground.pick(Number(hit.slice(5)))
 if(hit==='next'||hit==='prev')return foreground.step(hit==='next'?1:-1)
 if(hit==='export')return document.querySelector('#exports [data-scope=frame]').click()
 if(hit==='bench')return turn(stops[1])
 if(hit==='palace-preview')return arriveSalon()
 if(hit==='inspect'&&browsing())return foreground.motion('frontVisible')?foreground.changePhoto?.():foreground.motion('faceFront')
 if(hit==='gallery'||hit==='color')return
 if(hit==='replicator'){
  travelFrom=hatchPosition(now)
  travelStart=now
  travelTo=1-travelTo
  if(still.matches)travelFrom=travelTo
 }else if(hit==='planet'){
  if(now-lastPlanet<450)triggers.ship=now
  lastPlanet=now
 }else{
  if(hit==='tube'){
   if(releasedAt!==null||printPending&&!still.matches)return
   if(triggers.tube>=0){
    if(still.matches||now-triggers.tube>=2550){
     printPending=false
     triggers.tube=-1e6
     if(still.matches)unloadPrint()
     else {releasedAt=now;foreground?.eject?.(loadedPrint)}
     draw()
    }
    return
   }
   printPending=!loadPrint()
  }
  triggers[hit]=now
 }
 draw()
}
let cloudFrame,lastCloud=0
function drift(now){
 cloudFrame=undefined
 // Camera interpolation already redraws the whole scene. Avoid submitting
 // another full GPU pass at the old pose before the camera callback.
 if(destination!==undefined||visiting)return
 // The crop editor and film exchange render only their own changes.
 if(document.querySelector('#instant[open]')?.open)return
 if(releasedAt!==null||now-lastCloud>=(slowShelf?110:1000/24)){lastCloud=now;draw()}
 else cloudFrame=requestAnimationFrame(drift)
}
let foreground
window.dinerState=()=>({
 mode:['stations','room','plan','lighting'][mode],blend,sky:dark?'night':'day',
 entering:!!entry,flightMs:entry?.elapsed??0, ready:!!foreground?.ready(),camera:[yaw,pitch,h].map(n=>Number(n.toFixed(3))),
 textures:textures.filter(Boolean).length,renderer:gl?'WebGL':'2D',
 buffers:[canvas,foreground?.canvas].filter(Boolean).map(c=>[c.width,c.height]),
 step:document.querySelector('#guide small')?.textContent?.slice(0,55)
})
const splash=document.querySelector('#startup')
let projection=0,projectedAt=0,projectionFrame,readyShown=false
function project(){
 const guide=document.querySelector('#guide')
 const now=performance.now()
 // Keep the pane readable across the whole occupied counter. Playback
 // still depends on focus at the current stop, independent of visibility.
 const span=arc(printerYaw,workView(innerWidth/innerHeight).yaw)
 const along=arc(printerYaw,yaw)
 const drift=Math.max(0,Math.min(span,along))
 const distance=Math.abs(along-drift)
 const across=span>0?drift/span:0
 // Let the file finish glowing before introducing the guide over the machine.
 const landed=foreground.station&&along<0?smooth((along+4)/3):1
 const target=resting()&&distance<=range+1&&!gridMix&&foreground.ready()&&!document.querySelector('dialog[open]')?.open?landed*(1-smooth((distance-range)/11)):0
 const delta=Math.min(.06,Math.max(0,(now-projectedAt)/1000))
 projectedAt=now
 if(still.matches||mode!==0)projection=target
 else projection+=Math.sign(target-projection)*Math.min(Math.abs(target-projection),delta/(target>projection?1.14:.46))
 const power=projection
 guide.hidden=power===0
 if(!guide.hidden){
  guide.inert=power<.9
  const expand=.88+.12*smooth((power-.22)/.55)
  const text=smooth((power-.64)/.26)
  guide.style.setProperty('--expand',expand)
  guide.style.setProperty('--rise',smooth((power-.22)/.48))
  guide.style.setProperty('--burst',smooth((power-.50)/.18)*(1-smooth((power-.68)/.24)))
  guide.style.setProperty('--text',text)
  guide.style.setProperty('--power',power)
  guide.style.setProperty('--drift',(-(along-drift)*.6-53*across)+'vw')
 }
 if(target!==projection&&!projectionFrame)projectionFrame=requestAnimationFrame(()=>{projectionFrame=0;draw()})
}
let orbitFrame,orbitStart,modelProgress=0,shownProgress=0
function progress(value=modelProgress){
 if(readyShown||!splash?.style?.setProperty)return
 modelProgress=Math.max(modelProgress,value)
 const room=textures.reduce((n,tex,i)=>n+(tex?[.109,.049,.030,.022,.088,.002][i]:0),0)
 const fraction=room*1.64+.438*modelProgress+(foreground?.ready() ? .07 : 0)
 if(fraction<=shownProgress)return
 shownProgress=Math.min(1,fraction)
 window.dinerProgress?.()
 splash.style.setProperty('--loaded',String(shownProgress))
}
function arrival(a,complete){
 const now=performance.now()
 orbitStart??=now
 const dt=still.matches?0:(now-orbitStart)/1000
 const tangent=Math.max(.74,.75/a)
 gl.uniform1f(orbitView,1)
 gl.uniform4f(lens,tangent*a,tangent,(-9+2*Math.sin(dt*.24))*rad,-.13)
 const [az,alt,direct,fill,lamps]=track(blend)
 gl.uniform2f(star,az,alt)
 gl.uniform3f(sources,direct,fill,lamps)
 gl.uniform1f(spin,still.matches?0:(now%240000)/240000)
 gl.uniform1f(flyby,90)
 gl.drawArrays(gl.TRIANGLES,0,3)
 gl.uniform1f(orbitView,0)
 splash.classList.add('orbit')
 progress()
 if(!complete&&!document.hidden&&!still.matches&&!orbitFrame){
  orbitFrame=setTimeout(()=>{orbitFrame=0;if(!readyShown)requestAnimationFrame(draw)},50)
 }
}
let assembly=null
function finishAssembly(){
 const sequence=assembly
 assembly=null
 if(!sequence)return
 cancelAnimationFrame(sequence.raf)
 gl.uniform4f(formation,0,0,0,0)
 if(sequence.texture){
  gl.uniform1i(gl.getUniformLocation(program,'station'),0)
  gl.deleteTexture(sequence.texture)
 }
 splash.removeEventListener('pointerdown',skipAssembly)
 reveal()
}
function skipAssembly(){
 finishAssembly()
 draw()
}
function rearLens(a){
 return a<1.04?{zoom:.55/a,tilt:19}:{zoom:Math.min(.62,.88/a),tilt:17}
}
function stationLens(a,offset,pose){
 const weight=mode===0?smooth(pan)*(1-smooth((Math.abs(offset)-range)/26)):0
 const work=workView(a)
 // In portrait, keep the lens on the table and lift the working scene
 // into the upper half. Keep this framing through the automatic pan.
 const along=arc(printerYaw,yaw)
 const distance=Math.max(0,-along,along-arc(printerYaw,work.yaw))
 const portrait=a<=1&&mode===0?1-smooth((distance-range)/38):0
 const mobileZoom=Math.max(.98,.59/a)
 const emitterY=portrait?((document.querySelector('#exports')?.offsetTop||innerHeight-72)-35)/innerHeight:.85
 const mobileTilt=(Math.atan((emitterY-.5)*2*mobileZoom)-Math.atan(1.888/3.38))/rad
 const baseZoom=a<=1?h+(mobileZoom-h)*portrait:h+(work.h-h)*weight
 const baseTilt=a<=1?pitch+(mobileTilt-pitch)*portrait:pitch+(work.pitch-pitch)*weight
 const zoom=baseZoom+((pose?.zoom??baseZoom)-baseZoom)*gridMix,tilt=baseTilt+((pose?pose.tilt/rad:baseTilt)-baseTilt)*gridMix
 // Keep the upper row in view without lifting the camera past the booth.
 const fromRear=arc(180,yaw)
 const lift=mode===0?smooth(1-Math.abs(fromRear)/(fromRear>0?78:44)):0
 const rear=rearLens(a)
 return {zoom:zoom+(rear.zoom-zoom)*lift,tilt:tilt+(rear.tilt-tilt)*lift,portrait,weight}
}
function materialize(a,pose){
 if(!assembly){
  const start=performance.now(),bearing=(-9+2*Math.sin((start-orbitStart)*.00024))*rad
  const [az,alt,direct,fill,lamps]=track(blend)
  const {zoom,tilt,portrait,weight}=stationLens(a,arc(stops[1],yaw),pose)
  const state={yaw,gridMix,pitch:tilt,h:zoom,a,fill,direct,az,alt,focused:false,projection:0,stationYaw:printerYaw,
   portrait,assemblyWeight:weight,journey:arc(stops[0],printerYaw),departure:arc(stops[0],yaw),bench:workView(a).yaw,gridYaw:collectionYaw()}
  const sequence=assembly={state,bearing,width:canvas.width,height:canvas.height,mode,raf:0}
  if(mode===0){
   // Capture once at the destination camera. Keep the live Three scene
   // hidden until the very last scan line has cleared the tallest object.
   foreground.render(state)
   sequence.texture=gl.createTexture()
   gl.activeTexture(gl.TEXTURE0+7)
   gl.bindTexture(gl.TEXTURE_2D,sequence.texture)
   gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true)
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,foreground.canvas)
   gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
   gl.uniform1i(gl.getUniformLocation(program,'station'),7)
  }
  gl.uniform2f(star,az,alt)
  gl.uniform3f(sources,direct,fill,lamps)
  gl.uniform4f(lens,a*zoom,zoom,yaw*rad,tilt*rad)
  gl.uniform4f(life,0,3600,0,3600)
  gl.uniform1f(flyby,90)
  splash.style.setProperty('--loaded','1')
  splash.classList.add('forming')
  splash.addEventListener('pointerdown',skipAssembly)
  sequence.start=performance.now()
 }
 const now=performance.now(),seq=assembly,t=(now-seq.start)/(mode===0&&yaw===overviewYaw()?940:1580)
 if(t>=1||still.matches||mode!==seq.mode||canvas.width!==seq.width||canvas.height!==seq.height){
  finishAssembly()
  return false
 }
 gl.uniform1f(spin,(now%240000)/240000)
 gl.uniform4f(formation,Math.max(.00001,t),mode===0?1:0,seq.bearing,Math.max(.74,.75/a))
 gl.drawArrays(gl.TRIANGLES,0,3)
 if(!seq.raf)seq.raf=requestAnimationFrame(()=>{seq.raf=0;draw()})
 return true
}
// A shared link or refresh must never replay a world transition.
const fromRococo=window.frameElement?.id==='space-flight'&&typeof window.frameElement.departure==='function'
function reveal(){
 window.dinerReady?.()
 if(!readyShown&&splash?.classList){
  splash.style?.setProperty?.('--loaded','1')
  readyShown=true
  // Reserve the launch now. Grid and asset callbacks may already be
  // queued for this frame, before the departure callback runs.
  if(mode===0&&fromRococo)awaitingLaunch=true
  if(mode===0&&fromRococo)requestAnimationFrame(()=>{
   const begin=()=>{
   awaitingLaunch=false
   const source=window.frameElement?.departure?.()
   if(!source)return
   splash.remove()
   if(yaw===180&&!drag&&!entry&&foreground?.stationAnchor())enterWorld(source)
   source?.commit()
   }
   const ready=window.frameElement?.waitForStation?.(foreground?.stationFlight?.pending?.())
   if(ready)ready.then(begin,begin);else begin()
  })
  if(mode===0&&location.search.includes('view=gallery'))requestAnimationFrame(()=>turn(collectionYaw()))
  if(mode===0&&location.search.includes('view=casting'))requestAnimationFrame(()=>foreground?.castStart(Math.min(7,Math.max(0,parseInt(new URLSearchParams(location.search).get('phase'))||0))))
  if(mode===0&&location.search.includes('view=assembly'))requestAnimationFrame(()=>foreground?.assemblyStart())
  splash.classList.add('ready')
  const warm=()=>{if(visiting||entry||awaitingLaunch)return;foreground?.warmWorlds?.(innerWidth/innerHeight);resumeAssets()}
  if(window.requestIdleCallback)window.requestIdleCallback(warm,{timeout:650})
  else setTimeout(warm,80)
  setTimeout(()=>splash.remove(),470)
 }
}
function failed(reason){
 if(window.dinerUnavailable)return window.dinerUnavailable(reason||'Scene load failed')
 window.dinerIssue?.(reason||'Scene load failed')
 if(!splash?.classList)return
 splash.querySelector('span').textContent='Could not load the diner'
 splash.querySelector('button').hidden=false
}
let printerYaw=stops[1],pan=0,panTime=0,panFrame
function workView(aspect){
 const wide=aspect>1
 const h=wide?Math.max(.397,.69/aspect):Math.max(.68,.40/aspect)
 return {h,pitch:wide?-3:10,yaw:132-(wide?Math.atan(.48*aspect*h)/rad:0)}
}
function followAssembly(){
 const goal=foreground?.assembling?.()?1:0
 const now=performance.now(),dt=Math.min(50,now-panTime)
 panTime=now
 // A gesture may interrupt the automatic camera move. Keep its current
 // bearing as the snap target until the user releases the panorama.
 if(goal===pan||drag||wheel||destination!==undefined)return
 const offset=arc(stops[1],yaw)
 const tracking=mode===0&&Math.abs(offset)<=range+1
 pan=still.matches||!tracking?goal:pan+Math.sign(goal-pan)*Math.min(Math.abs(goal-pan),dt/1490)
 stops[1]=printerYaw+(workView(innerWidth/innerHeight).yaw-printerYaw)*smooth(pan)
 if(tracking)yaw=wrap(stops[1]+offset)
 if(goal!==pan&&!panFrame)panFrame=requestAnimationFrame(()=>{panFrame=0;draw()})
}
let gridMix=0,gridStart=null,gridFrame
function resting(){
 return !entry&&mode===0&&!wheel&&destination===undefined&&(!drag||!drag.moved)
}
function overviewYaw(){return 268}
function collectionYaw(){
 const w=innerWidth,h=innerHeight
 return wrap(w<=720&&h>w?-55:-36-Math.atan(.54*Math.min(.52*w/h,.96))/rad)
}
function collectionPose(){
 const center=collectionYaw(),distance=arc(center,yaw)
 const span=arc(center,stops[0])-Math.max(range,8)
 // A sweep through this sector never rewrites yaw or consumes leftover motion.
 const phone=innerWidth<=720&&innerHeight>innerWidth
 // Clear the grid before the cat comes into the center of the view.
 // The lens can return to room framing once the last column clears the edge.
 const overview=overviewYaw(),spanLeft=arc(overview,center)
 const expanded=smooth(-distance/spanLeft)
 const shelf=mode===0&&Math.abs(arc(180,yaw))<42&&!!foreground?.ready()
 const exit=spanLeft+47
 const amount=mode===0?Math.max(0,Math.min(1,(span-distance)/span,(exit+30+distance)/30)):0
 const away=Math.max(0,-distance-spanLeft-2)
 const t=away/43
 const shift=innerWidth*(phone?t*(.28+.72*t):t)
 // A pass through the grid is scenery, even if it crosses the exact snap angle.
 const landed=resting()&&Math.abs(distance)<.05
 const now=performance.now()
 gridStart=landed?(gridStart??now):null
 const signal=landed?(still.matches?1:smooth((now-gridStart)/380)):0
 if(landed&&signal<1&&!gridFrame)gridFrame=requestAnimationFrame(()=>{gridFrame=0;draw()})
 const full=resting()&&Math.abs(arc(overview,yaw))<.05
 const pose=foreground?.gallery?.(shelf?1:amount,shelf?overview:arc(0,yaw)-.55*Math.max(0,distance)*amount,shelf?0:shift,signal,shelf?1:expanded,full)
 if(shelf){
  // Keep the grid in its arrival pose for the miniature, with its DOM
  // controls outside the viewport for the entire pass through the aisle.
  if(pose?.group)pose.group.visible=false
  const field=document.querySelector('.collection-grid')
  if(field)field.style.translate=innerWidth+'px 0'
  gridMix=0
  return
 }
 gridMix=pose?.mix||0
 return pose
}
let pendingGrid
function refreshGrid(){
 if(!pendingGrid)pendingGrid=requestAnimationFrame(()=>{pendingGrid=0;draw()})
}
let entry
function resumeAssets(){
 if(readyShown&&!visiting&&!entry&&!document.hidden&&mode===0)
  foreground?.warmAssets?.([...refinements.map(item=>item.src),
   ...still.matches?[]:visitors.map(name=>'study/'+name+'.mp4?v=38')])
}
function pauseAssets(){foreground?.warmAssets?.(null)}
window.addEventListener?.('pagehide',pauseAssets)
window.addEventListener?.('pageshow',resumeAssets)
window.addEventListener?.('offline',pauseAssets)
window.addEventListener?.('online',resumeAssets)
document.addEventListener?.('visibilitychange',()=>document.hidden?pauseAssets():resumeAssets())
let openSalon,visiting=false
function arriveSalon(){
 if(entry||visiting||!openSalon)return
 interrupt()
 pauseAssets()
 // Move the presented WebGL layers together, without copying
 // the entire phone framebuffer through a 2D canvas on tap.
 visiting=true
 openSalon(dark>.5,(fly,source)=>{
  visiting=false
  foreground.invalidate()
  if(fly&&source){
   if(!foreground.ready()||gl?.isContextLost?.()||foreground.contextLost?.())throw Error('Station renderer unavailable')
   enterWorld(source)
   source.commit()
  }else{draw();resumeAssets()}
 },()=>{if(!still.matches){foreground.stationFlight?.prepare?.();return foreground.stationFlight?.pending?.()}},()=>foreground.orbitSalon?.())
}
window.addEventListener?.('visit-salon',()=>{
 if(document.querySelector('#island-portal')?.trip){
  islandActive=false;visiting=false
 }
 arriveSalon()
})
window.addEventListener?.('resume-diner',()=>{
 const trip=document.querySelector('#island-portal')?.trip
 if(!trip)return
 trip.claimed=true
 islandActive=true
 const fly=foreground?.stationFlight
 if(!still.matches)fly?.prepare?.()
 const limit=new Promise(resolve=>setTimeout(resolve,6500))
 Promise.all([trip.lead,Promise.race([Promise.resolve(fly?.pending?.()).catch(()=>{}),limit])]).then(()=>{
  if(!trip.active())return
  trip.freeze()
  visiting=false;islandActive=false
  if(!still.matches&&foreground?.ready()){
   enterWorld({anchor:trip.anchor})
  }else{interrupt();yaw=stops[0];draw();resumeAssets()}
  trip.reveal()
 })
})
let islandActive=false
window.addEventListener?.('kumiko-open',event=>{
 // The portal owns the render clock. Never run a synchronous draw from tap.
 islandActive=!event.detail?.composite
 visiting=true;openSalon?.cool?.();pauseAssets()
})
window.addEventListener?.('kumiko-live',()=>{islandActive=true})
window.addEventListener?.('kumiko-light',e=>toggle(Number(e.detail)))
window.addEventListener?.('kumiko-close',()=>{
 islandActive=false
 visiting=false;draw();resumeAssets()
})
function enterWorld(source){
 if(entry||!foreground?.ready())return
 interrupt()
 pauseAssets()
 const fly=still.matches?null:foreground.stationFlight(source?.anchor)
 const duration=still.matches?480:fly?3600:1250
 // Match both renderers before the first blur pass, which bypasses render().
 const fromSalon=!!source&&!!fly
 if(fromSalon)sizeFlight(innerWidth<=720?.56:.72)
 const previous=document.createElement('canvas')
 const layer=foreground.canvas
 if(!source){
 previous.width=layer.width;previous.height=layer.height
 const ctx=previous.getContext('2d')
 if(fly){
  // The panorama drawing buffer is transient. Recapture it in this task,
  // then composite only the neighbours. The station itself stays live.
  gl.drawArrays(gl.TRIANGLES,0,3)
  ctx.drawImage(canvas,0,0,previous.width,previous.height)
 }
 foreground.captureShelf(!!fly)
 ctx.drawImage(layer,0,0)
 }
 if(fly&&!source)fly.depart(previous)
 previous.style.pointerEvents='none'
 if(!fly&&!source)layer.after(previous)
 document.body.classList.add('boarding')
 // The live station owns the foreground. Detach the picker overlays
 // before the first hull draw, including when resuming an embedded room.
 window.castSlot?.(null)
 window.kumikoSlot?.(null)
 entry={fly,fromSalon,previous,anchor:source?.anchor??foreground.stationAnchor(),duration,start:performance.now(),elapsed:0,frame:0}
 if(fromSalon&&entry.anchor?.flightRadius){
  const active=entry
  active.anchor.paintHull=travel=>{
   if(entry!==active)return
   active.anchor.travel=travel
   active.elapsed=Math.max(active.elapsed,14)
   active.last=performance.now()
   boarding()
  }
 }
 draw()
 // Start timing after the first composite. A cold shader compile must
 // never consume the approach on slower phones.
 if(entry&&fly)entry.start=entry.last=performance.now()
}
function endEntry(dest){
 const {previous,frame,fromSalon}=entry
 entry.fly?.dispose?.()
 cancelAnimationFrame(frame)
 previous.remove()
 document.body.classList.remove('boarding')
 foreground.canvas.style.opacity=''
 foreground.invalidate()
 gl.uniform4f(formation,0,0,0,0)
 entry=null
 if(fromSalon){scaled=false;slowTicks=0;setResolution(1)}
 yaw=dest
 resumeAssets()
}
function sizeFlight(factor){
 const ratio=Math.min(devicePixelRatio||1,innerWidth<=720?2.5:2,Math.sqrt(3600000/(innerWidth*innerHeight)))
 const scale=Math.min(1,Math.sqrt(820000/(innerWidth*innerHeight))/ratio)
 setResolution(scale*factor)
 foreground?.flightSize?.(canvas.width,canvas.height)
}
function boarding(){
 const now=performance.now(),e=entry
 // Only a presented animation tick advances the camera. A texture decode,
 // GPU stall or background tab must not spend the rest of the flight.
 if(!e.frame)e.frame=requestAnimationFrame(function advance(){
  if(entry!==e)return
  e.frame=0
  const tick=performance.now()
  if(e.fromSalon&&e.anchor?.waiting){
   // The shared handoff submits the hull. Start the alien orbit afterwards.
   e.start=e.last=tick
   e.frame=requestAnimationFrame(advance)
   return
  }
  const delta=Math.max(0,tick-(e.last??e.start))
  if(e.fromSalon&&delta>96){
   e.slow=(e.slow||0)+1
   if(e.slow===2)sizeFlight(innerWidth<=720?.38:.48)
   if(delta>300&&e.slow>=2)e.stalled=true
  }
  // Bound individual jumps without stretching a 4 s path to a minute.
  const limit=e.stalled?64:e.slow>=2?50:40
  e.elapsed+=Math.min(e.elapsed<850?32:limit,delta)
  e.last=tick
  draw()
 })
 const a=innerWidth/innerHeight
 // Carry the bank through the first arc. Integrate the extra speed
 // continuously so the live orbit never eases to a stop at the counter.
 const bankProgress=Math.min(1,e.elapsed/460)
 const travel=e.elapsed+(e.anchor?.flightRadius?10*(1-(1-bankProgress)**3):0)
 let t=e.fly?e.fly.progress(travel,now-e.start):e.elapsed/e.duration
 if(t===null){
  // The download failed. Capture the moving portrait at its current scale
  // and continue with the same sky reveal used on a model-free device.
  gl.drawArrays(gl.TRIANGLES,0,3)
  const snapshot=document.createElement('canvas'),layer=foreground.canvas
  snapshot.width=layer.width;snapshot.height=layer.height
  const ctx=snapshot.getContext('2d')
  ctx.drawImage(canvas,0,0,snapshot.width,snapshot.height)
  e.fly(e.lastPose??0,a,track(blend)[3])
  ctx.drawImage(layer,0,0)
  e.fly.dispose()
  e.fly=null
  e.previous=snapshot
  snapshot.style.pointerEvents='none'
  layer.after(snapshot)
  e.duration=1500;e.elapsed=0;e.last=performance.now()
  t=0
 }
 if(t>=1){endEntry(overviewYaw());return false}
 e.lastPose=t
 const approach=e.fly ? 1 : .39
 const land=e.fly?0:smooth((t-approach)/(1-approach))
 const fade=smooth(t/(e.fly ? .12 : .37))
 if(!e.fly&&!still.matches&&e.anchor){
  const {cx,cy}=e.anchor
  e.previous.style.transformOrigin=cx*100+'% '+cy*100+'%'
  e.previous.style.transform='translate('+(50-cx*100)*fade+'%,'+(50-cy*100)*fade+'%) scale('+(1+.65*fade)+')'
 }
 e.previous.style.opacity=String(1-fade)
 if(t<approach){
  const u=t/approach
  const [az,alt,direct,fill,lamps]=track(blend)
  gl.uniform2f(star,az,alt)
  gl.uniform3f(sources,direct,fill,lamps)
  gl.uniform1f(spin,still.matches?0:(now%240000)/240000)
  // Start the distant panorama on the same turn before changing layers.
  // Match its projection across the first frame of the room.
  const sky=smooth((u-.52)/.48)
  const skyYaw=(-9+arc(-9,overviewYaw())*sky)*rad
  const skyZoom=Math.max(.74,.75/a)*(1-sky)+Math.min(.52,.91/a)*sky
  if(e.fly){
   e.arrival=e.fly(u,a,fill,{yaw:overviewYaw(),pitch:0,h:Math.min(.52,.91/a)})
   if(e.arrival){
    yaw=overviewYaw()
    e.arrival.sky={yaw:skyYaw,tilt:-.13*(1-sky),zoom:skyZoom}
    gl.uniform4f(formation,-1,1-smooth((u-.74)/.115),skyYaw,skyZoom)
    return false
   }
  }
  if(e.fromSalon&&e.fly){
   // The sky completely covers the diner. Use the same cheap pass as
   // first launch and keep it on screen between sky updates.
   if(sky>0||!e.skyAt||now-e.skyAt>=64||e.skyWidth!==canvas.width||e.skyHeight!==canvas.height){
    gl.uniform1f(orbitView,1)
    gl.uniform4f(lens,skyZoom*a,skyZoom,skyYaw,-.13*(1-sky))
    gl.drawArrays(gl.TRIANGLES,0,3)
    gl.uniform1f(orbitView,0)
    e.skyAt=now;e.skyWidth=canvas.width;e.skyHeight=canvas.height
   }
  }else{
   gl.uniform4f(formation,-2,fade,-9*rad,Math.max(.74,.75/a))
   gl.drawArrays(gl.TRIANGLES,0,3)
  }
  foreground.canvas.style.opacity=e.fly?'':'0'
  return true
 }
 yaw=overviewYaw()
 foreground.canvas.style.opacity=String(smooth((land-.26)/.74))
 gl.uniform4f(formation,still.matches?-2:-1,1-land,-9*rad,Math.max(.74,.75/a))
 return false
}

let shelfPose,slowShelf=false,shelfRefresh=0
// Group arriving textures and model callbacks into a single shelf paint.
// Input, resize and theme transitions still call draw directly.
let arrivalDraw=0,awaitingLaunch=false
function assetPaint(){
 if(awaitingLaunch)return
 if(fromRococo&&!still.matches&&!entry&&!readyShown){
  if(!arrivalDraw)arrivalDraw=requestAnimationFrame(()=>{arrivalDraw=0;draw()})
  return
 }
 if(visiting&&!islandActive)return
 if(destination!==undefined&&!entry)return
 if(!slowShelf||yaw!==180||entry||islandActive)return draw()
 if(visiting||shelfRefresh)return
 shelfRefresh=requestAnimationFrame(()=>{
  shelfRefresh=0
  if(!visiting&&yaw===180&&!entry)draw()
 })
}
let lastMotion=0,slowTicks=0,scaled=false,restoreFrame
function motionResolution(){
 if(entry?.fromSalon)return
 if(!gl||!readyShown||still.matches||assembly||document.hidden)return
 const now=performance.now()
 if(entry||drag?.moved||wheel||destination!==undefined){
  const gap=now-lastMotion
  if(gap<6)return
  lastMotion=now
  slowTicks=gap>25?slowTicks+1:0
  if(!scaled&&(slowTicks>=5||innerWidth<=720&&destination!==undefined)&&canvas.width*canvas.height>540000){
   scaled=true
   setResolution(innerWidth<=720?.62:.78)
  }
  if(scaled){
   clearTimeout(restoreFrame)
   restoreFrame=setTimeout(()=>{
    restoreFrame=0
    if(visiting||entry||assembly||destination!==undefined)return
    scaled=false;slowTicks=0;setResolution(1);draw()
   },240)
  }
 }else if(scaled&&!restoreFrame){scaled=false;setResolution(1)}
}
function draw(){
 if(window.castCovered||awaitingLaunch)return
 // The flight has its own animation callback. Background drift, asset loads
 // and dialog close events must not redraw a pose that is already queued.
 if((visiting&&!islandActive)||entry?.fromSalon&&entry.frame)return

 if(!entry&&(yaw===180||destination===180)&&(slowShelf||window.slowShelf?.())){
  slowShelf=true
  clearTimeout(restoreFrame);restoreFrame=0;scaled=true
  setResolution((yaw===180?.85:.65)/Math.min(2.5,Math.max(1,devicePixelRatio||1)))
 }else{slowShelf=false;motionResolution()}
 if(entry&&boarding())return
 if(!innerWidth||!innerHeight)return
 if(![yaw,pitch,h,projection,pan,...stops].every(Number.isFinite)){
  window.dinerIssue?.('Invalid camera reset',false)
  interrupt();drag=null;pan=projection=0
  ;({range,capture,h,pitch,stops}=framing())
  printerYaw=stops[1];yaw=stops[0]
 }
 if(assembly&&materialize(innerWidth/innerHeight))return
 followAssembly()
 // Measure the grid against the visible toolbar even on a single,
 // reduced-motion draw with no later drift frame to correct the bounds.
 if(foreground)document.querySelector('#exports').hidden=mode!==0||!foreground.ready()||Math.abs(arc(yaw,180))<32
 // Keep gallery controls unmounted during the planet-only pass.
 const canStage=readyShown||!gl||!splash?.classList||textures.filter(Boolean).length===6
 const pose=canStage?collectionPose():null
 if(readyShown&&!entry&&yaw!==180&&yaw!==overviewYaw()&&refinements.length){
  for(const item of refinements.splice(0))item.upgrade()
 }
 const offset=arc(stops[1],yaw)
 const focused=mode===0&&!gridMix&&Math.abs(offset)<=range+1&&!!foreground?.ready()&&!drag&&!wheel&&destination===undefined
 if(foreground){
  if(readyShown||!splash?.classList)project()
  foreground.canvas.hidden=mode!==0&&(mode!==1||releasedAt===null)
 }
 if(mode>=2){reveal();if(active)passerby(0,false);return}
 const a=innerWidth/innerHeight
 if(gl&&!readyShown&&splash?.classList){
  const complete=textures.filter(Boolean).length===6&&(mode===1||foreground?.ready())
  // Hold the sky color until the planet can appear with its clouds and rings.
  if(!textures[2]||!textures[5])return
  if(!complete){if(!fromRococo&&!orbitFrame)arrival(a,false);return}
  if(fromRococo&&!still.matches)sizeFlight(innerWidth<=720?.56:.72)
  if(!still.matches&&!fromRococo&&orbitStart!==undefined&&materialize(a,pose))return
  // A reduced-motion deep link may never schedule another frame.
  if(still.matches&&mode===0)project()
 }
 if(gl?textures.filter(Boolean).length<6:!textures[mode+dark*2]){label.textContent='Loading…';return}
 const day=textures[mode]||textures[mode+2],evening=textures[mode+2]||day
 const [az,alt,direct,fill,lamps]=track(blend)
 label.textContent='←  Scroll horizontally  →'
 if(!gl){
  // Cylindrical panorama fallback, with the same light tracks and bearing.
  const ctx=canvas.getContext('2d'),w=canvas.width,hpx=canvas.height
  const width=Math.round(Math.PI*hpx/h),scale=width/360
  const top=hpx/2-(90-pitch)*scale
  const left=Math.round(w/2-width*(.5+yaw/360))
  ctx.save()
  for(let x=left-Math.ceil(left/width)*width;x<w;x+=width){
   ctx.globalAlpha=1;ctx.drawImage(day,x,top,width,width/2)
   ctx.globalAlpha=blend;ctx.drawImage(evening,x,top,width,width/2)
  }
  ctx.globalAlpha=direct;ctx.fillStyle='#fffae3'
  ctx.beginPath();ctx.arc(w/2+arc(yaw,az)*scale,hpx/2-(alt-pitch)*scale,1.5*scale,0,Math.PI*2);ctx.fill()
  ctx.restore()
  reveal();return
 }
 const now=performance.now()
 if(printPending&&loadPrint()){printPending=false;triggers.tube=now}
 // In Stations all four corners have cleared the return at 1.1 s.
 // Retire the sheet before it can reappear through the open aisle.
 // The room-only camera has no table, so continue below the portrait view.
 if(releasedAt!==null&&now-releasedAt>=(mode===0?1100:1700)){unloadPrint();if(mode===1&&foreground)foreground.canvas.hidden=true}
 const age=k=>Math.min(3600,(now-triggers[k])/1000)
 const visible=(bearing,extra)=>Math.abs(arc(yaw,bearing))<Math.atan(a*h)/rad+extra
 const phase=now*.00183+.17*Math.sin(now*.00079)
 const breath=still.matches?0:Math.pow(.5-.5*Math.cos(phase),1.45)
 gl.uniform4f(life,still.matches?0:(now/1000)%3600,age('camera'),breath,triggers.tube<0?3600:still.matches?3:Math.min(3,age('tube')))
 gl.uniform1f(dispenser,hatchPosition(now))
 gl.uniform1f(passage,passerby(now,visible(179,6)))
 gl.uniform1f(flyby,age('ship'))
 gl.uniform1f(spin,still.matches?0:(performance.now()%240000)/240000)
 const awake=age('camera')<3||age('tube')<2.6||age('ship')<6
 if(destination===undefined&&!visiting&&!(slowShelf&&yaw===180)&&!(fromRococo&&yaw===180)&&!entry?.fromSalon&&!document.hidden&&cloudFrame===undefined&&(!still.matches||awake)){
  cloudFrame=requestAnimationFrame(drift)
 }
 gl.uniform2f(star,az,alt)
 gl.uniform3f(sources,direct,fill,lamps)
 const landingView=entry?.arrival
 const {zoom,tilt,portrait,weight}=stationLens(a,offset,pose)
 renderedLens={yaw,zoom,tilt}
 const bearing=yaw
 if(landingView)gl.uniform4f(lens,a*landingView.sky.zoom,landingView.sky.zoom,landingView.sky.yaw,landingView.sky.tilt)
 else gl.uniform4f(lens,a*zoom,zoom,bearing*rad,tilt*rad)
 // Under severe GPU backpressure, keep the completed diner backdrop
 // while the independent foreground canvas continues to orbit.
 const base=slowShelf&&yaw===180&&!entry?[blend,tilt,zoom,canvas.width,canvas.height].join():null
 // The outgoing miniature is still visible. Only its next anchor is needed.
 const anchorOnly=fromRococo&&!readyShown&&!still.matches&&mode===0&&yaw===180&&!!foreground?.ready()
 if(!anchorOnly&&(!base||base!==shelfPose))gl.drawArrays(gl.TRIANGLES,0,3)
 shelfPose=base
 if(mode===0||releasedAt!==null)foreground?.render({anchorOnly,cacheShelf:!!base,room:mode===1,elapsed:releasedAt===null?null:(now-releasedAt)/1000,yaw:bearing,arrival:landingView,portrait,departure:arc(stops[0],bearing),journey:arc(stops[0],printerYaw),bench:workView(a).yaw,gridYaw:collectionYaw(),gridMix,pitch:tilt,h:landingView?.zoom??zoom,a,fill,direct,az,alt,focused,projection,stationYaw:printerYaw,printerWidth:h*a,assemblyWeight:weight})
 landingView?.overlay?.()
 if(mode===1||foreground?.ready())reveal()

}
let pendingLayout=false
function resize(){
 if(!innerWidth||!innerHeight){
  if(!pendingLayout)window.dinerIssue?.('Waiting for viewport',false)
  pendingLayout=true
  return
 }
 pendingLayout=false
 const {index,offset}=nearest(destination??yaw)
 const next=framing()
 printerYaw=next.stops[1]
 next.stops[1]+=(workView(innerWidth/innerHeight).yaw-printerYaw)*smooth(pan)
 if(!entry&&mode===0&&!drag&&!wheel&&Math.abs(offset)<=range+.001&&
    (stops[index]!==next.stops[index]||range!==next.range)){
  interrupt()
  yaw=wrap(next.stops[index]+offset*next.range/range)
 }
 ;({range,capture,h,pitch,stops}=next)
 if(fromRococo&&!readyShown&&!still.matches)sizeFlight(innerWidth<=720?.56:.72)
 else setResolution(1)
 draw()
}
function setResolution(scale){
 const k=Math.min(devicePixelRatio||1,innerWidth<=720?2.5:2,Math.sqrt(3600000/(innerWidth*innerHeight)))*scale
 const w=Math.max(1,Math.round(innerWidth*k)),h=Math.max(1,Math.round(innerHeight*k))
 if(canvas.width===w&&canvas.height===h)return
 canvas.width=w;canvas.height=h;gl?.viewport(0,0,w,h)
}
function interrupt(){
 if(entry)endEntry(180)
 destination=undefined
 cancelAnimationFrame(raf)
 clearTimeout(wheel?.timer)
 wheel=null
}
function change(i){
 interrupt();drag=null
 foreground?.motion?.('reset')
 mode=modes?i:0
 if(modes){mark(modes,i);plan.hidden=i!==2;lights.hidden=i!==3}
 canvas.hidden=i>=2;document.querySelector('footer').hidden=i>=2;draw()
 if(i===0)settle()
}
const sign=document.querySelector('#worlds')
if(!modes&&sign){
 sign.onclick=()=>turn(180)

}
function stationStops(){
 // Playback moves the workshop camera. Navigation never changes the step.
 return [collectionYaw(),...stops,180,overviewYaw()]
}
function turn(dest,direction=0,velocity=0){

 interrupt()
 // The arc past the exit exceeds 180°. Arrow keys must keep their direction.
 const from=yaw,delta=direction?direction*wrap(direction*(dest-from)):arc(from,dest)
 if(Math.abs(delta)<.01||matchMedia('(prefers-reduced-motion: reduce)').matches){
  yaw=dest;draw();return
 }
 destination=dest
 const start=performance.now(),duration=190+740*Math.pow(Math.min(Math.abs(delta),foreground?.station&&innerWidth<=innerHeight?86:360)/80,.78)
 const speed=Math.max(0,Math.min(1,velocity*duration/(1000*delta)))
 function move(now){
  const u=Math.max(0,Math.min(1,(now-start)/duration))
  yaw=u===1?dest:wrap(from+delta*cruiseAt(u,speed))
  if(u>=1)destination=undefined
  draw()
  if(u<1)raf=requestAnimationFrame(move)
 }
 raf=requestAnimationFrame(move)
}
function nearest(angle){
 const distance=i=>Math.abs(arc(stops[i],angle))
 const index=stops.reduce((best,_,i)=>distance(i)<distance(best)?i:best,0)
 return {index,offset:arc(stops[index],angle)}
}
function settle(velocity=0,gesture){
 if(mode!==0)return
 if(foreground?.station){
  const points=stationStops()
  const closest=x=>points.reduce((a,b)=>Math.abs(arc(a,x))<Math.abs(arc(b,x))?a:b)
  const start=closest(gesture?.from??yaw)
  let goal=closest(yaw+Math.max(-15,Math.min(15,velocity*.105)))
  // A deliberate short swipe can cross the long open aisle. Never
  // constrain the drag itself, or skip a station on a long gesture.
  if(gesture&&goal===start&&Math.abs(arc(start,gesture.from))<3&&Math.abs(gesture.travel)>8&&Math.abs(gesture.travel)<100){
   const dir=Math.sign(gesture.travel)
   return turn(points[(points.indexOf(start)+dir+points.length)%points.length],dir,velocity)
  }
  turn(goal,0,velocity)
  return
 }
 if(arc(stops[0],yaw)<-range&&arc(stops[0],yaw)>-145)return
 // A short flick toward the other station carries through. Panning
 // toward the open aisle never invents an extra station.
 if(gesture){
  const origin=nearest(gesture.from)
  const delta=arc(stops[origin.index],stops[1-origin.index])
  const ratio=gesture.travel/delta
  const threshold=Math.min(.30,155/Math.max(260,innerWidth*.86))
  if(Math.abs(origin.offset)<=range+.01&&ratio>.065&&ratio<1&&
     velocity/delta>.85&&ratio>threshold*.45){
   turn(stops[1-origin.index],0,velocity);return
  }
 }
 // Keep the user's composition inside the safe range and leave gaps free.
 const projected=yaw+Math.max(-24,Math.min(24,velocity*.14))
 const {index,offset}=nearest(projected)
 if(Math.abs(offset)>capture)return
 const goal=wrap(stops[index]+Math.max(-range,Math.min(range,offset)))
 if(Math.abs(arc(yaw,goal))>.001)turn(goal,0,velocity)
}
;[...(modes?.children??[])].forEach((b,i)=>b.onclick=()=>{history.replaceState(null,'',['#stations','#room','#plan','#lights'][i]);change(i)})
const gesture=()=>({from:yaw,travel:0,velocity:0,time:performance.now()})
function sampleSpeed(g,travel,limit,lag){
 const now=performance.now(),ms=now-g.time
 if(ms>0){
  const speed=Math.max(-limit,Math.min(limit,(travel-g.travel)*1000/Math.max(4,ms)))
  g.velocity+=(speed-g.velocity)*(1-Math.exp(-ms/lag))
 }
 g.time=now;g.travel=travel
}
function scrub(g,travel){
 g.travel=travel
 if(Math.abs(travel)>1)label.hidden=true
 yaw=wrap(g.from+travel);draw()
}
const browsing=()=>mode===0&&!gridMix&&foreground?.ready()&&Math.abs(arc(stops[0],yaw))<27
const ndc=(x,y)=>[x*2/innerWidth-1,1-y*2/innerHeight]
canvas.onpointerdown=e=>{
 if(entry)return
 if(!e.isPrimary||e.button!==0||drag)return
 const resume=mode===0&&foreground?.station?(destination??(wheel?yaw:null)):null
 interrupt();canvas.setPointerCapture(e.pointerId)
 const route=browsing()||mode===0&&Math.abs(arc(180,yaw))<42?foreground?.hit?.(...ndc(e.clientX,e.clientY)):null
 drag={...gesture(),resume,id:e.pointerId,x:e.clientX,y:e.clientY,route,moved:false}
}
canvas.onpointerleave=()=>{
 if(!drag)foreground?.motion?.('hover',null)
}
canvas.onpointermove=e=>{
 if(!drag){
  const route=gl&&target(e)
  const floating=route?.startsWith?.('pick:')
  canvas.style.cursor=floating||route==='inspect'?'grab':route?'pointer':''
  if(browsing()&&e.pointerType!=='touch')foreground.motion?.('hover',route,...ndc(e.clientX,e.clientY))
  return
 }
 if(drag.id!==e.pointerId)return
 const dx=drag.x-e.clientX,dy=drag.y-e.clientY
 if(!drag.moved){
  if(Math.hypot(dx,dy)<=6)return
  drag.moved=true
  const floating=drag.route?.startsWith('pick:')
  if((floating&&-dx>Math.abs(dy)*.38)||drag.route==='inspect'){
   drag.axis='grab'
   foreground.motion('grab',drag.route,...ndc(drag.x,drag.y))
   canvas.style.cursor='grabbing'
  }else drag.axis=browsing()&&Math.abs(dy)>Math.abs(dx)?'frame':'pan'
 }
 if(drag.axis==='grab'){
  const near=foreground.motion('move',...ndc(e.clientX,e.clientY))
  canvas.style.cursor=near?'copy':'grabbing'
 }else if(drag.axis==='frame'){
  sampleSpeed(drag,-dy/(innerHeight*.226),15,38)
  foreground.scrub(drag.travel)
 }else{
  sampleSpeed(drag,dx*degreesPerPixel(),256,32)
  scrub(drag,drag.travel)
 }
}
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{
 if(!drag||drag.id!==e.pointerId)return
 const done=e.type==='pointerup',tap=!drag.moved&&done
 const velocity=done&&!still.matches&&performance.now()-drag.time<=85?drag.velocity:0
 const pan=drag.axis==='pan'
 if(drag.axis==='grab'){
  if(done)foreground.motion('move',...ndc(e.clientX,e.clientY))
  const offset=foreground.motion('release',!done)
  if(offset)foreground.pick(offset)
  canvas.style.cursor=''
 }
 if(drag.axis==='frame'){
  foreground.scrub(drag.travel,velocity,!done)
 }
 const released=drag
 drag=null
 if(tap){
  if(released.route==='palace-preview')return arriveSalon()
  interact(e)
  // A touch on scenery may pause an in-flight turn, but cannot create a stop.
  if(!entry&&released.resume!=null&&destination===undefined&&mode===0){
   if(stationStops().includes(released.resume))turn(released.resume)
   else settle()
  }
  draw();return
 }
 settle(pan?velocity:0,pan?released:null);draw()
}

canvas.onwheel=e=>{
 if(entry)return
 if(!drag&&!e.ctrlKey&&!e.shiftKey&&Math.abs(e.deltaY)>Math.abs(e.deltaX)&&browsing()){
  e.preventDefault()
  foreground.wheel(e.deltaY*(e.deltaMode===1?20:e.deltaMode===2?innerHeight:1))
  return
 }
 const dx=e.deltaX||(e.shiftKey?e.deltaY:0)
 if(drag||e.ctrlKey||!dx||(!e.shiftKey&&Math.abs(dx)<Math.abs(e.deltaY)))return
 e.preventDefault();cancelAnimationFrame(raf);destination=undefined
 wheel??=gesture()
 clearTimeout(wheel.timer)
 scrub(wheel,wheel.travel+dx*(e.deltaMode===1?16:e.deltaMode===2?innerWidth:1)*degreesPerPixel())
 wheel.timer=setTimeout(()=>{const g=wheel;wheel=null;settle(0,g);draw()},190)
}
// The gallery, editor and guide share the panorama's horizontal pan. Keep taps,
// vertical scrolling, zoom gestures and color inputs native to their targets.
const onCollection=e=>e.target?.closest?.('.collection-grid,#collection,#guide')&&!e.target.closest('input')
document.addEventListener?.('wheel',e=>{
 if(onCollection(e)&&(e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)))canvas.onwheel(e)
},{passive:false})
let candidate
document.addEventListener?.('pointerdown',e=>{
 if(entry||!onCollection(e)||!e.isPrimary||e.button!==0||drag)return
 candidate={id:e.pointerId,x:e.clientX,y:e.clientY,...gesture()}
})
document.addEventListener?.('pointermove',e=>{
 if(!candidate||candidate.id!==e.pointerId)return
 const dx=candidate.x-e.clientX,dy=candidate.y-e.clientY
 if(Math.hypot(dx,dy)<6)return
 if(Math.abs(dx)>Math.abs(dy)){
  interrupt()
  drag={...candidate,...gesture(),axis:'pan',moved:true}
  canvas.setPointerCapture(e.pointerId)
  canvas.onpointermove(e)
 }
 candidate=null
})
for(const type of ['pointerup','pointercancel'])document.addEventListener?.(type,()=>{candidate=null})
window.onresize=resize
window.addEventListener?.('pageshow',resize)
window.visualViewport?.addEventListener('resize',()=>{if(pendingLayout)resize()})
document.addEventListener?.('visibilitychange',()=>{if(!document.hidden&&pendingLayout)resize()})
if(typeof ResizeObserver!=='undefined'){
 const observer=new ResizeObserver(()=>{if(pendingLayout)resize()})
 observer.observe(document.documentElement)
}
window.onkeydown=e=>{
 if(entry){if(e.key==='Escape'){endEntry(180);draw()}return}
 if(mode>=2||drag||e.altKey||e.ctrlKey||e.metaKey||document.querySelector('dialog[open]')?.open)return
 if((gridMix||Math.abs(arc(yaw,180))<10)&&e.key==='Escape')return turn(stops[0])
 if(e.target?.type==='color')return
 if(browsing()&&window.RoomControls?.inspect(e,
  (x,y)=>foreground.motion('rotateBy',x,y),()=>foreground.motion('faceFront')))return
 if(e.key==='Enter'&&browsing()&&!e.target?.closest?.('button,a,input'))return foreground.changePhoto?.()
 if((e.key==='ArrowUp'||e.key==='ArrowDown')&&mode===0&&Math.abs(arc(stops[1],yaw))<=range+1){
  e.preventDefault()
  if(!e.repeat)foreground?.phase?.(e.key==='ArrowDown'?1:-1)
  return
 }
 if((e.key==='ArrowUp'||e.key==='ArrowDown')&&browsing()){
  e.preventDefault()
  if(!e.repeat)foreground.step(e.key==='ArrowDown'?1:-1)
  return
 }
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  e.preventDefault();label.hidden=true
  const dir=e.key==='ArrowRight'?1:-1
  if(mode===1)return turn(wrap(yaw+dir*30))
  if(dir<0&&browsing())return turn(collectionYaw())
  const ahead=x=>wrap(dir*(x-yaw)-(foreground?.station?1:range)-.001)
  const choices=foreground?.station?stationStops():stops
  turn(choices.reduce((a,b)=>ahead(a)<ahead(b)?a:b),dir)
 }
}
function describe(i){

 document.querySelector('#time').textContent=i?'In eclipse':'In starlight'
 const copy=i?[
  'The planet blocks direct light. The long shadows disappear and warm light spreads across the counter.',
  'A faint turquoise rim keeps the rings visible. The dark side reflects very little light back into the room.',
  'The cove above the counter lights the front of each machine. Six warm pools of light pick out the booths.'
 ]:[
  'Low in the window to the right of the jukebox, the star sends parallel rays across the counter. All three stations share one shadow direction.',
  'The bright bands reflect soft turquoise light around the jukebox. Look for it on the metal and the shaded sides of the machines.',
  'The overhead cove stays dim. Booth lamps leave just enough warm light to separate the seating from the windows.'
 ]
 lights.querySelectorAll('dd').forEach((el,j)=>el.textContent=copy[j])
}
function toggle(i,initial=false){
 if(!initial&&i===dark)return
 if(!initial){
  const k=refinements.findIndex(item=>item.src==='study/'+(i?'night':'day')+'.webp?v=38')
  if(k>=0)refinements.splice(k,1)[0].upgrade()
 }
 dark=i
 window.collectionTheme?.apply(!!i)
 if(modes)mark(sun,i)
 else sun.children[0].setAttribute('aria-pressed',String(!!i))
 document.documentElement.dataset.theme=i?'night':'day'
 cancelAnimationFrame(fade)
 if(!initial&&!window.collectionTheme){
  try{localStorage.setItem('diner.sky',i?'night':'day')}catch{}
  const params=new URLSearchParams(location.search)
  params.delete('night');params.delete('day');params.set('sky',i?'night':'day')
  try{history.replaceState(null,'',location.pathname+'?'+params+location.hash)}catch{}
 }
 const start=performance.now(),from=blend
 const duration=initial||matchMedia('(prefers-reduced-motion: reduce)').matches?0:Math.abs(dark-from)*920
 let shown
 function animate(now){
  const u=duration?Math.max(0,Math.min(1,(now-start)/duration)):1
  blend=from+(dark-from)*u
  const levels=track(blend)
  meters.forEach((el,j)=>el.value=levels[j+2])
  if(lights)document.querySelector('#eclipse').style.opacity=1-levels[2]
  const state=Number(levels[2]<.4)
  if(lights&&shown!==state){describe(state);shown=state}
  draw()
  if(u<1)fade=requestAnimationFrame(animate)
 }
 animate(start)
}
;[...sun.children].forEach((b,i)=>b.onclick=()=>toggle(modes?i:1-dark))
function openView(){change(!modes?0:({plan:2,room:1,lights:3})[location.hash.slice(1)]||0)}
window.onhashchange=openView
const vista=location.search.match(/[?&]view=(pet|bar|replicator|post|rings|booth|sweater|door|lounge)\b/)?.[1]
if(modes&&vista&&(location.hash==='#room'||vista==='post'))yaw=({pet:216.25,bar:89,replicator:77,post:163.4,rings:329,booth:331,sweater:131.1,door:180,lounge:270})[vista]
if(!modes||location.hash==='#stations'){
 if(fromRococo)yaw=180
 else if(/view=(printer|assembly|casting)/.test(location.search))yaw=stops[1]
 else if(!modes&&(!/[?&](frame|view)=/.test(location.search)||/[?&]view=arrival(?:&|$)/.test(location.search)))yaw=overviewYaw()

}
const roomPreviews={"2":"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","3":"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","0":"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","1":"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"}
const refinements=[]
if(!modes)window.collectionTheme?.bind(sun.children[0],night=>toggle(Number(night)))
toggle(dark,true);resize();openView()
document.addEventListener?.('visibilitychange',draw)
still.addEventListener?.('change',draw)
// On a trip, avoid six mip chains and image copies in one callback burst.
const boardingUploads=[]
function pushUpload(fn){
 boardingUploads.push(fn)
 if(boardingUploads.length>1)return
 let deferred=false
 requestAnimationFrame(function next(stamp){
  // If the host's orbital pass already spent this frame, give it one
  // presentation opportunity before uploading another full image.
  if(!deferred&&performance.now()-stamp>10){
   deferred=true
   requestAnimationFrame(next)
   return
  }
  deferred=false
  try{boardingUploads[0]()}finally{
   boardingUploads.shift()
   if(boardingUploads.length)requestAnimationFrame(next)
  }
 })
}
const assets=gl?['day','night','clouds','hatch','cafe','rings']:['layout','room','layout-night','room-night']
assets.forEach((name,i)=>{
 const src=gl&&i===4?'study/cabin.webp?v=24475a16151ade49445e30ba4e46d7d9a2079fe71e0fde557a0b42a037e0a729':'study/'+name+(i===5?'.png':gl?'.webp':'.jpg')+'?v=38'
 const small=gl&&canvas.ownerDocument&&(yaw===overviewYaw()||yaw===180)&&(i>=2||i!==dark)&&roomPreviews[i]
 function upload(preview){
 const img=new Image()
 img.onerror=()=>{if(preview)return upload(false);if(textures[i])return;failed('Room asset: '+name);label.textContent='Could not load the room. Reload to retry.'}
 img.onload=()=>{
  if(!gl){textures[i]=img;draw();return}
  // Share the hatch atlas below the passenger video. Upload before
  // mip generation so both surfaces are ready on the very first pan.
  if(i===3&&!img.mapPlate){
   const art=new Image()
   art.onload=()=>{img.mapPlate=art;img.onload()}
   art.onerror=img.onerror
   art.src='data:image/webp;base64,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'
   return
  }
  if(fromRococo&&!readyShown&&!still.matches&&!img.queued){
   img.queued=true
   pushUpload(()=>img.onload())
   return
  }
  let pixels=img
  if(preview){
   // Passenger video and map updates address fixed pixels in the atlas.
   if(i===3){
    pixels=document.createElement('canvas')
    pixels.width=pixels.height=2048
    pixels.getContext('2d').drawImage(img,0,0,2048,2048)
   }
   const item={src,upgrade:()=>upload(false)}
   if(i<2)refinements.unshift(item)
   else refinements.push(item)
  }
  const tex=textures[i]=slots[i]
  gl.activeTexture(gl.TEXTURE0+i)
  gl.bindTexture(gl.TEXTURE_2D,tex)
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,pixels)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,i>=3?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
  if(img.mapPlate)gl.texSubImage2D(gl.TEXTURE_2D,0,1288,1792,gl.RGBA,gl.UNSIGNED_BYTE,img.mapPlate)
  if(i>=3)gl.generateMipmap(gl.TEXTURE_2D)
  progress()
  shelfPose=null
  assetPaint()
 }
 const staged=!preview&&foreground?.claimAsset?.(src)
 if(staged)staged.then(blob=>{
  if(!blob){img.src=src;return}
  const url=URL.createObjectURL(blob)
  const release=()=>URL.revokeObjectURL(url)
  img.addEventListener('load',release,{once:true})
  img.addEventListener('error',release,{once:true})
  img.src=url
 })
 else img.src=preview?'data:image/webp;base64,'+small:src
 }
 upload(!!small)
})

if(gl&&canvas.ownerDocument){
 import('./counter-e584476508ebe19a.js').then(async({install,visitSalon,flightLighting})=>{
  const probe=fromRococo&&!still.matches?await flightLighting():null
  openSalon=visitSalon
  foreground=install(canvas,assetPaint,failed,{probe,progress,deferPrinter:!modes&&(yaw===overviewYaw()||yaw===180),rearLens,toJukebox:()=>turn(stops[0]),refresh:refreshGrid})
  if(fromRococo&&!still.matches)foreground.stationFlight?.prepare?.()
  if(document.addEventListener)document.addEventListener('close',()=>requestAnimationFrame(draw),true)
  draw()
 }).catch(error=>{failed();console.error(error);label.textContent='The 3D counter needs WebGL 2. The diner is still available.'})
}
