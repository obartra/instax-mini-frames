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
 if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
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
 vec3 dusk=albedo*(vec3(.135,.112,.125)+lamp*vec3(.47,.32,.18));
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
 float gleam=pow(skyBounce,32.)*sources.x;
 c+=vec3(.17,.14,.098)*gleam*chrome;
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
vec3 outside(vec2 sky,float fill){
 vec2 s=radians(sky);
 vec3 ray3=vec3(sin(s.x)*cos(s.y),sin(s.y),cos(s.x)*cos(s.y));
 float dx=mod(sky.x-star.x+180.,360.)-180.;
 float sunDist=length(vec2(dx*.99,sky.y-star.y));
 vec2 cell=(sky+vec2(180.,0.))*1.5;
 float sparkle=noiseAt(floor(cell));
 float point=(1.-smoothstep(.025,.10,length(fract(cell)-.5)))*step(.978,sparkle);
 vec3 deep=vec3(.008,.018,.038)+point*.64;
 vec3 blue=mix(vec3(.039,.108,.219),vec3(.18,.45,.63),exp(-.11*(sky.y>=0.?sky.y:3.*(exp(sky.y/3.)-1.))));
 blue+=vec3(.39,.48,.56)*exp(-sunDist*.037);
 vec3 col=mix(deep,blue,fill);

 col+=vec3(1.,.8,.58)*exp(-sunDist*.39)*sources.x;
 col=mix(col,vec3(1.,.99,.91),1.-smoothstep(1.36,1.61,sunDist));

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
  sunlit+=vec3(.09,.35,.41)*rim*(.67+.33*n.x);
  vec3 shadow=gas*vec3(.015,.08,.092)*(.6+.4*n.x)+vec3(.06,.75,.87)*rim*(.18+.82*max(.0,n.x));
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
 vec3 day=texture2D(wall,vec2(u,v)).rgb;
 vec3 dim=texture2D(late,vec2(u,v)).rgb;
 float light=mix(.64*sources.x+.36*fill,1.-warm,smoothstep(.09,.5,dim.r-dim.b));
 vec3 color=mix(dim,day,light);
 if(y>14.){
  float reflection=exp(-.006*(y-22.)*(y-22.));
  color*=.91;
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
 if(sky.y>0.&&sky.y<14.)color=outside(sky,fill);
 else color=interior(sky,fill,warm);
 float x=sky.x< -171.?sky.x+360.:sky.x;
 float y=sky.y;

 if(y<=0.&&y> -14.6){
  color=mix(booth(x,y,fill),color,smoothstep(12.58,14.55,-y));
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
 color*=tint;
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
  float windowBand=step(.0,y)*step(y,14.)*(1.-step(61.,x)*step(x,116.))*(1.-step(158.,x)*step(x,189.));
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
let passenger,active=false,direction=1,lastFrame=-1
function finishVisit(){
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
  passenger.src='study/'+visitors[visitorIndex]+'.mp4?v=38'
  active=true
  passenger.currentTime=0
  passenger.play().catch(finishVisit)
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
 if(hit==='inspect'||hit==='gallery'||hit==='color')return turn(collectionYaw())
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
 if(releasedAt!==null||now-lastCloud>=1000/24){lastCloud=now;draw()}
 else cloudFrame=requestAnimationFrame(drift)
}
let foreground
window.dinerState=()=>({
 mode:['stations','room','plan','lighting'][mode],blend,sky:dark?'night':'day',
 ready:!!foreground?.ready(),camera:[yaw,pitch,h].map(n=>Number(n.toFixed(3))),
 textures:textures.filter(Boolean).length,renderer:gl?'WebGL':'2D',
 buffers:[canvas,foreground?.canvas].filter(Boolean).map(c=>[c.width,c.height]),
 step:document.querySelector('#guide small')?.textContent?.slice(0,55)
})
const splash=document.querySelector('#startup')
let projection=0,projectedAt=0,projectionFrame,readyShown=false
function project(offset){
 const guide=document.querySelector('#guide')
 const now=performance.now()
 // Keep the pane readable across the whole occupied counter. Playback
 // still depends on focus at the current stop, independent of visibility.
 const span=foreground.atBench?.()?arc(printerYaw,workView(innerWidth/innerHeight).yaw):0
 const along=span>0?arc(printerYaw,yaw):offset
 const drift=Math.max(0,Math.min(span,along))
 const distance=Math.abs(along-drift)
 const across=span>0?drift/span:smooth(pan)
 // Let the file finish glowing before introducing the guide over the machine.
 const landed=foreground.station&&along<0?smooth((along+4)/3):1
 const target=mode===0&&!gridMix&&foreground.ready()&&!document.querySelector('dialog[open]')?.open?landed*(1-smooth((distance-range)/11)):0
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
let orbitFrame,orbitStart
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
 splash.style.setProperty('--loaded',String((textures.filter(Boolean).length+(foreground?.ready()?2:0))/8))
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
 return a<1.04?{zoom:.55/a,tilt:19}:{zoom:Math.min(.62,.88/a),tilt:11}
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
 const lift=mode===0?smooth(1-Math.abs(arc(180,yaw))/44):0
 const rear=rearLens(a)
 return {zoom:zoom+(rear.zoom-zoom)*lift,tilt:tilt+(rear.tilt-tilt)*lift,portrait,weight}
}
function materialize(a){
 if(!assembly){
  const start=performance.now(),bearing=(-9+2*Math.sin((start-orbitStart)*.00024))*rad
  const [az,alt,direct,fill,lamps]=track(blend)
  const {zoom,tilt,portrait,weight}=stationLens(a,arc(stops[1],yaw))
  const state={yaw,pitch:tilt,h:zoom,a,fill,direct,az,alt,focused:false,projection:0,stationYaw:printerYaw,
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
  splash.classList.add('forming')
  splash.addEventListener('pointerdown',skipAssembly)
  sequence.start=performance.now()
 }
 const now=performance.now(),seq=assembly,t=(now-seq.start)/1580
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
function reveal(){
 window.dinerReady?.()
 if(!readyShown&&splash?.classList){
  readyShown=true
  if(mode===0&&location.search.includes('view=gallery'))requestAnimationFrame(()=>turn(collectionYaw()))
  if(mode===0&&location.search.includes('view=casting'))requestAnimationFrame(()=>foreground?.castStart(Math.min(7,Math.max(0,parseInt(new URLSearchParams(location.search).get('phase'))||0))))
  if(mode===0&&location.search.includes('view=assembly'))requestAnimationFrame(()=>foreground?.assemblyStart())
  splash.classList.add('ready')
  setTimeout(()=>splash.remove(),470)
 }
}
function failed(reason){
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
 if(goal===pan)return
 const offset=arc(stops[1],yaw)
 const tracking=mode===0&&Math.abs(offset)<=range+1&&!drag&&!wheel&&destination===undefined
 pan=still.matches||!tracking?goal:pan+Math.sign(goal-pan)*Math.min(Math.abs(goal-pan),dt/1490)
 stops[1]=printerYaw+(workView(innerWidth/innerHeight).yaw-printerYaw)*smooth(pan)
 if(tracking)yaw=wrap(stops[1]+offset)
 if(goal!==pan&&!panFrame)panFrame=requestAnimationFrame(()=>{panFrame=0;draw()})
}
let gridMix=0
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
 const exit=phone?94:85
 const amount=mode===0?Math.max(0,Math.min(1,(span-distance)/(span-10),(exit+30+distance)/30)):0
 const away=Math.max(0,-distance-2)
 const t=away/(phone?83:exit-2)
 const shift=innerWidth*(phone?t*(.28+.72*t):away/(innerWidth>innerHeight?78:48))
 const signal=smooth((10-Math.abs(distance))/5)
 const pose=foreground?.gallery?.(amount,arc(0,yaw),shift,signal)
 gridMix=pose?.mix||0
 return pose
}
let pendingGrid
function refreshGrid(){
 if(!pendingGrid)pendingGrid=requestAnimationFrame(()=>{pendingGrid=0;draw()})
}
function draw(){
 if(!innerWidth||!innerHeight)return
 if(![yaw,pitch,h,projection,pan,...stops].every(Number.isFinite)){
  window.dinerIssue?.('Invalid camera reset',false)
  interrupt();drag=null;pan=projection=0
  ;({range,capture,h,pitch,stops}=framing())
  printerYaw=stops[1];yaw=stops[0]
 }
 if(assembly&&materialize(innerWidth/innerHeight))return
 followAssembly()
 const pose=collectionPose()
 const offset=arc(stops[1],yaw)
 const focused=mode===0&&!gridMix&&Math.abs(offset)<=range+1&&!!foreground?.ready()&&!drag&&!wheel&&destination===undefined
 if(foreground){
  if(readyShown||!splash?.classList)project(offset)
  foreground.canvas.hidden=mode!==0&&(mode!==1||releasedAt===null)
  document.querySelector('#exports').hidden=mode!==0||!foreground.ready()
 }
 if(mode>=2){reveal();if(active)passerby(0,false);return}
 const a=innerWidth/innerHeight
 if(gl&&!readyShown&&splash?.classList){
  const complete=textures.filter(Boolean).length===6&&(mode===1||foreground?.ready())
  // Hold the sky color until the planet can appear with its clouds and rings.
  if(!textures[2]||!textures[5])return
  if(!complete){arrival(a,false);return}
  if(!still.matches&&orbitStart!==undefined&&materialize(a))return
  // A reduced-motion deep link may never schedule another frame.
  if(still.matches&&mode===0)project(offset)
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
 if(!document.hidden&&cloudFrame===undefined&&(!still.matches||awake)){
  cloudFrame=requestAnimationFrame(drift)
 }
 gl.uniform2f(star,az,alt)
 gl.uniform3f(sources,direct,fill,lamps)
 const {zoom,tilt,portrait,weight}=stationLens(a,offset,pose)
 renderedLens={yaw,zoom,tilt}
 const bearing=yaw
 gl.uniform4f(lens,a*zoom,zoom,bearing*rad,tilt*rad)
 gl.drawArrays(gl.TRIANGLES,0,3)
 if(mode===0||releasedAt!==null)foreground?.render({room:mode===1,elapsed:releasedAt===null?null:(now-releasedAt)/1000,yaw:bearing,portrait,departure:arc(stops[0],bearing),journey:arc(stops[0],printerYaw),bench:workView(a).yaw,gridYaw:collectionYaw(),gridMix,pitch:tilt,h:zoom,a,fill,direct,az,alt,focused,projection,stationYaw:printerYaw,printerWidth:h*a,assemblyWeight:weight})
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
 if(mode===0&&!drag&&!wheel&&Math.abs(offset)<=range+.001&&
    (stops[index]!==next.stops[index]||range!==next.range)){
  interrupt()
  yaw=wrap(next.stops[index]+offset*next.range/range)
 }
 ;({range,capture,h,pitch,stops}=next)
 const k=Math.min(devicePixelRatio||1,2,Math.sqrt(3200000/(innerWidth*innerHeight)))
 canvas.width=innerWidth*k;canvas.height=innerHeight*k;gl?.viewport(0,0,canvas.width,canvas.height);draw()
}
function interrupt(){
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
 sign.onclick=()=>turn(Math.abs(arc(yaw,180))<3?stops[0]:180)
 sign.onpointermove=e=>{
  if(still.matches||e.pointerType==='touch')return
  const box=sign.getBoundingClientRect()
  const cursor=(e.clientX-box.left)/box.width*9
  const rise=(e.clientY-box.top)/box.height-.5
  sign.querySelectorAll(".letter").forEach((letter,i)=>{
   const dx=i+.5+(i>=5?1:0)-cursor,force=Math.exp(-dx*dx*.29)
   const style=letter.style
   style.setProperty('--dx',dx*force*4+'px')
   style.setProperty('--dy',force*(rise*12-14)+Math.sin(i*3)*3+'px')
   style.setProperty('--lift',1+force*.06)
   style.setProperty('--ry',dx*force*18+'deg')
   style.setProperty('--rz',Math.cos(i*3)*force*7+'deg')
  })
 }
}
function stationStops(){
 return [collectionYaw(),stops[0],printerYaw,workView(innerWidth/innerHeight).yaw,180]
}
function turn(dest,direction=0,velocity=0){
 interrupt()
 if(mode===0&&foreground?.station){
  destination=dest
  foreground.station(stationStops().indexOf(dest))
  followAssembly()
  destination=undefined
 }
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
 if(!e.isPrimary||e.button!==0||drag)return
 const resume=mode===0&&foreground?.station?(destination??(wheel?yaw:null)):null
 interrupt();canvas.setPointerCapture(e.pointerId)
 const route=browsing()?foreground.hit?.(...ndc(e.clientX,e.clientY)):null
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
  if((floating&&-dx>Math.abs(dy)*.38)||(drag.route==='inspect'&&Math.abs(dx)>Math.abs(dy))){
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
  interact(e)
  // A touch on scenery may pause an in-flight turn, but cannot create a stop.
  if(released.resume!=null&&destination===undefined&&mode===0){
   if(stationStops().includes(released.resume))turn(released.resume)
   else settle()
  }
  draw();return
 }
 settle(pan?velocity:0,pan?released:null);draw()
}

canvas.onwheel=e=>{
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
 if(!onCollection(e)||!e.isPrimary||e.button!==0||drag)return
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
 if(mode>=2||drag||e.altKey||e.ctrlKey||e.metaKey||document.querySelector('dialog[open]')?.open)return
 if((gridMix||Math.abs(arc(yaw,180))<10)&&e.key==='Escape')return turn(stops[0])
 if(e.target?.type==='color')return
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
 dark=i
 if(modes)mark(sun,i)
 else sun.children[0].setAttribute('aria-pressed',String(!!i))
 document.documentElement.dataset.theme=i?'night':'day'
 cancelAnimationFrame(fade)
 if(!initial){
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
 if(/view=(printer|assembly|casting)/.test(location.search))yaw=stops[1]

}
toggle(dark,true);resize();openView()
document.addEventListener?.('visibilitychange',draw)
still.addEventListener?.('change',draw)
const assets=gl?['day','night','clouds','hatch','cafe','rings']:['layout','room','layout-night','room-night']
assets.forEach((name,i)=>{
 const img=new Image()
 img.onerror=()=>{failed('Room asset: '+name);label.textContent='Could not load the room. Reload to retry.'}
 img.onload=()=>{
  if(!gl){textures[i]=img;draw();return}
  const tex=textures[i]=slots[i]
  gl.activeTexture(gl.TEXTURE0+i)
  gl.bindTexture(gl.TEXTURE_2D,tex)
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,i>=3?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
  if(i>=3)gl.generateMipmap(gl.TEXTURE_2D)
  draw()
 }
 img.src='study/'+name+(i===5?'.png':gl?'.webp':'.jpg')+'?v=38'
})

if(gl&&canvas.ownerDocument){
 import('./counter.js?v=72').then(({install})=>{
  foreground=install(canvas,draw,failed,{rearLens,toJukebox:()=>turn(stops[0]),refresh:refreshGrid})
  if(document.addEventListener)document.addEventListener('close',()=>requestAnimationFrame(draw),true)
  draw()
 }).catch(error=>{failed();console.error(error);label.textContent='The 3D counter needs WebGL 2. The diner is still available.'})
}
