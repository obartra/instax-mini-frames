// The pool and colonnade use the same horizontal axes (x, -z).
// All stone is shaded in linear light. The camera moves through a fixed
// pavilion, so we can intersect the known supports without a shadow pass.
import {Shader} from '../island-engine.js?v=222'

const surface=`
 uniform sampler2D stone,clouds;
 uniform vec3 beam,source;
 varying vec3 p,eye,wn;
 varying vec2 st;

 // A height gradient on the actual surface keeps the grain stationary
 // across adjacent facets. Clamp steep slopes at distant mip transitions.
 vec3 bump(vec3 n,float height){
  vec3 dx=dFdx(p),dy=dFdy(p);
  vec3 u=cross(dy,n),v=cross(n,dx);
  float det=dot(dx,u);
  vec3 g=sign(det)*(dFdx(height)*u+dFdy(height)*v)/max(abs(det),.0000001);
  return normalize(n-g*min(1.,.26/max(.001,length(g))));
 }
 float sq(float x){return x*x;}
 // GGX with Schlick Fresnel and Smith masking for polished dielectric stone.
 float gloss(vec3 n,vec3 l,vec3 v,float rough){
  vec3 h=normalize(l+v);
  float nv=max(.02,dot(n,v)),nl=max(.0,dot(n,l)),nh=max(0.,dot(n,h));
  float a2=sq(sq(rough)),k=sq(rough+1.)*.125;
  float D=a2/(3.14159*sq(1.+nh*nh*(a2-1.)));
  float F=.037+.963*pow(1.-clamp(dot(h,v),0.,1.),5.);
  return D*F*nl/(4.*mix(nv,1.,k)*mix(nl,1.,k));
 }
 vec3 sunTint(float phase){
  return mix(vec3(1.,.879,.682),vec3(.087,.132,.231),phase)
     +vec3(.21,.024,-.045)*sin(phase*3.14159);
 }
 float fleck(vec2 q){
  float folds=texture2D(clouds,q*.57).r;
  return texture2D(clouds,q+vec2(folds*.21,folds*.13)).r;
 }
`
const vertex=`
 varying vec3 p,eye,wn;
 varying vec2 st;
 void main(){
  p=position;st=uv;
  vec3 world=(modelMatrix*vec4(position,1.)).xyz;
  eye=cameraPosition-world;
  wn=mat3(modelMatrix)*normal;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`

export function finishes({orbit,weather,blocks,map,bounce,reflected,columns}){
 const common={...bounce,stone:{value:map},clouds:weather.clouds,beam:orbit.beam,source:orbit.source}
 const limestone=new Shader({
  uniforms:{...common,pierX:{value:0},fluted:{value:0}},vertexShader:vertex,
  fragmentShader:surface+reflected+`
   uniform float pierX,fluted;
   void main(){
    vec3 n=normalize(wn),v=normalize(eye);
    vec3 l=normalize(vec3(beam.x,.38*beam.z,-beam.y));
    vec2 uv=vec2(dot(p.xz,vec2(.72,.53))+.12*p.y,p.y*.31+p.z*.29+p.x*.18);
    vec3 grain=texture2D(stone,uv).rgb;
    float drift=fleck(uv*vec2(.7,1.3));
    float seams=abs(drift-.48);
    float vein=(1.-smoothstep(.0,.038+fwidth(drift),seams))*.135
              +(1.-smoothstep(.0,.16,seams))*.12;
    float age=texture2D(clouds,uv*4.8).r;
    float base=1.-smoothstep(-2.31,-1.62,p.y+.13*(age-.5));
    float stain=base*(.21+.53*age);
    vec3 ivory=mix(grain,vec3(.91,.855,.73),.39);
    ivory*=1.+.22*(drift-.52)-vein;
    ivory=mix(ivory,ivory*vec3(.49,.545,.46),stain);
    n=bump(n,.004*(grain.r+age*.26-vein*.36));
    float nl=dot(n,l),nv=clamp(dot(n,v),.0,1.);
    float edge=sq(1.-nv);
    float groove=fluted*(.5-.5*cos(125.663706*st.x));
    float ao=(1.-.26*groove)*(1.-.31*smoothstep(1.86,2.41,p.y))
             *(.62+.38*smoothstep(-2.36,-2.16,p.y));
    float under=1.-smoothstep(-.4,.8,n.y);
    vec3 fill=mix(vec3(.44,.443,.45),vec3(.036,.054,.096),phase);
    fill+=mix(vec3(.13,.096,.06),vec3(.016,.01,.006),phase)*under;
    float inward=max(.0,dot(n.xz,-p.xz/max(.01,length(p.xz))));
    fill+=vec3(.009,.058,.068)*inward*(1.-phase*.68);
    vec3 key=sunTint(phase)*source.z;
    vec3 c=ivory*fill*ao;
    c+=key*(ivory*max(0.,nl)*.68+min(.42,gloss(n,l,v,.33+age*.2)));
    // Approximate light transmitted through the thin, backlit arrises.
    float back=max(0.,dot(-l,v));
    c+=key*vec3(.82,.55,.31)*edge*back*back*(.45+.55*max(.0,nl+.5));
    c+=vec3(.18,.28,.36)*edge*(1.-.79*phase)*.45;
    vec2 ray=p.xz*vec2(1.,-1.)*.234+vec2(.09,.213)*p.y;
    c+=shimmer(ray)*(.18+.82*inward)*(1.-smoothstep(-2.28,.45,p.y));
    if(pierX>0.)c+=vec3(.92,.348,.061)*smoothstep(.37,.87,phase)*exp(-2.51*length(vec2(abs(p.x)-pierX,p.y-.85)));
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`})
 const pavement=new Shader({
  uniforms:{...common,blocks:{value:blocks},columns},side:2,vertexColors:true,
  vertexShader:'varying float wear;'+vertex.replace('p=position;', 'wear=color.r;p=position;'),
  fragmentShader:surface+reflected+`
   uniform sampler2D blocks;
   uniform vec2 columns[11];
   varying float wear;
   // Soft projection of a vertical shaft. The penumbra widens as
   // the receiver moves away from the foot of the column.
   float shade(vec2 delta,float width){
    float along=dot(delta,beam.xy);
    float across=abs(dot(delta,vec2(beam.y,-beam.x)));
    float blur=.032+.037*max(.0,along);
    float halfWidth=width+.124*(1.-smoothstep(.3,1.,along));
    return (1.-smoothstep(halfWidth-blur,halfWidth+blur,across))
       *smoothstep(-.19,.12,along)*(1.-smoothstep(4.5,5.1,along*.38*beam.z));
   }
   void main(){
    vec2 q=vec2(p.x,-p.z);
    float r=length(q),lip=1.-smoothstep(4.26,4.32,r);
    vec3 v=normalize(eye),l=normalize(vec3(beam.x,.38*beam.z,-beam.y));
    vec3 block=texture2D(blocks,st).rgb;
    float grain=texture2D(stone,q*1.42).r;
    float salt=fleck(q*.55);
    float wet=1.-smoothstep(4.03,5.65,r+.6*(salt-.5));
    float pores=smoothstep(.66,.93,texture2D(clouds,q*6.).r);
    float polish=clamp(.17+.37*wet+.31*lip+.22*salt-.36*pores,0.,1.);
    vec3 n=bump(vec3(0.,1.,0.),(.008*block.r+.006*grain-.003*pores)*(1.-.73*polish));
    vec2 dir=normalize(reflect(-v,n).xz*vec2(1.,-1.));
    float shadow=0.,gap=10.,mirror=10.;
    for(int i=0;i<11;i++){
     vec2 delta=7.55*columns[i]-q;
     shadow=max(shadow,shade(delta,.297));
     gap=min(gap,dot(delta,delta));
     mirror=min(mirror,length(columns[i]-dir)*7.55);
    }
    const vec2 workshop=vec2(.8660254,-.5);
    vec2 local=vec2(dot(q,vec2(-.5,-.8660254)),dot(q,workshop));
    for(int i=0;i<2;i++){
     float signX=i==0?-1.:1.;
     vec2 pier=6.61*workshop+signX*3.72*vec2(-.5,-.8660254);
     shadow=max(shadow,shade(pier-q,.365));
     gap=min(gap,dot(pier-q,pier-q));
    }
    float wall=max((1.-smoothstep(3.84,4.31,abs(q.x)))*smoothstep(3.9,5.47,q.y),
                   (1.-smoothstep(4.45,4.95,abs(local.x)))*smoothstep(6.7,8.35,local.y));
    float bench=1.-smoothstep(.0,1.12,length(max(vec2(0.),abs(local-vec2(0.,6.69))-vec2(2.21,.69))));
    float occlusion=(1.-.47*wall)*(1.-.39*bench)*(.56+.44*smoothstep(.38,1.44,sqrt(gap)));
    // The low sun enters through the seaward openings. Screen the
    // far floor where the beam meets the roof or the workshop wall.
    float dist=dot(q,beam.xy);
    float run=sqrt(max(0.,dist*dist+10.4*10.4-r*r))-dist;
    float light=source.z*(1.-smoothstep(4.67,5.72,run*.38*beam.z));
    float direct=light*(1.-shadow)*(1.-.86*bench);
    vec3 albedo=mix(block,mix(texture2D(stone,q*.53).rgb,vec3(.93,.88,.79),.42),lip);
    albedo*=wear*.94*(.76+.35*salt+.21*(grain-.6)-.16*pores)*(1.-.19*wet);
    vec3 fill=mix(vec3(.46,.473,.51),vec3(.054,.075,.132),phase);
    vec3 key=sunTint(phase);
    vec3 c=albedo*(fill*occlusion+key*direct*max(.0,dot(n,l))*1.56);
    c+=key*min(gloss(n,l,v,.72-.41*polish),.72)*direct;
    float border=1.-smoothstep(3.98,5.56,r);
    c+=shimmer(q*.26)*border*.59;
    // Diffuse horizon reflection interrupted by the colonnade. Fresnel
    // makes the effect most visible at shallow viewing angles.
    float sky=(1.-smoothstep(.69,.85,dir.y))*(1.-smoothstep(.74,.87,dot(dir,workshop)));
    float blur=.24+.37*(1.-polish);
    float pillars=1.-smoothstep(.04,.32+blur,mirror);
    vec3 env=mix(vec3(.55,.78,1.),vec3(.05,.101,.21),phase)*sky;
    env=mix(env,vec3(.26,.205,.135)*(1.-.88*phase),pillars);
    float fresnel=.042+.958*pow(1.-clamp(dot(v,n),0.,1.),5.);
    float sheen=(.075+fresnel)*(.32+polish*.95)*occlusion;
    c=mix(c,env,sheen);
    vec2 lamp=vec2(abs(q.x)-4.06,q.y-4.95);
    vec2 studio=vec2(abs(local.x)-3.72,local.y-6.);
    float warm=min(length(lamp),length(studio));
    c+=vec3(.114,.049,.015)*smoothstep(.33,.9,phase)*exp(-.79*warm)*occlusion;
    // Reflected lamp highlights broaden on rough, dry tiles.
    vec2 specDir=vec2(dir.x,dir.y);
    vec2 localDir=vec2(dot(dir,vec2(-.5,-.8660254)),dot(dir,workshop));
    float spec=min(length(vec2(abs(specDir.x),specDir.y)-normalize(vec2(4.06,4.95))),
                   length(vec2(abs(localDir.x),localDir.y)-normalize(vec2(3.72,6.))));
    c+=vec3(.145,.065,.016)*phase*polish*exp(-sq(spec*18.))*exp(-.85*abs(r-4.33));
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`})
 const metal=new Shader({uniforms:common,vertexShader:vertex,
  fragmentShader:surface+reflected+`
   void main(){
    vec3 n=normalize(wn),v=normalize(eye);
    vec3 l=normalize(vec3(beam.x,.38*beam.z,-beam.y));
    vec2 uv=p.xy*3.5+p.z*vec2(2.,-3.);
    float patina=smoothstep(.49,.79,fleck(uv));
    vec3 bronze=mix(vec3(.36,.175,.057),vec3(.049,.139,.108),patina);
    vec3 c=bronze*(.26+.73*max(0.,n.y)+.4*max(.0,dot(l,n)))*(1.-phase*.78);
    c+=bronze*(1.-patina)*min(1.,3.*gloss(n,l,v,.31))*source.z;
    c+=vec3(.62,.27,.055)*phase*max(0.,n.y);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`})
 return {limestone,pavement,metal}
}
