(()=>{var _a=2*Math.PI/3,vu=`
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
`,_u=`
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
`;var vr=i=>i-3*Math.floor((i+1.5)/3)+0;function Ys(i){return Math.max(.77,.505/i)}function ya(i,e){return Math.max(.686,.505/i)+.052*e}function Zs(i){let e=Math.min(.188,.34/i);return{shift:i<1?.148:e,crop:Math.max(.736,.473/(i*(i<1?.675:.555)))}}var rf=0,ph=1,of=2;var ea=1,af=2,Kr=3,zs=0,Qn=1,ni=2,ar=0,jr=1,mi=2,mh=3,gh=4,lf=5;var lr=100,cf=101,hf=102,uf=103,ff=104,df=200,pf=201,mf=202,gf=203,xh=204,vh=205,xf=206,vf=207,_f=208,yf=209,Mf=210,Sf=211,bf=212,wf=213,Tf=214,Za=0,Ja=1,$a=2,Nr=3,Ka=4,ja=5,Qa=6,el=7,_h=0,Af=1,Ef=2,Ki=0,yh=1,Mh=2,Sh=3,bh=4,wh=5,Th=6,Ah=7;var Eh=300,cr=301,Qr=302,ks=303,Rl=304,tl=1e3,Yi=1001,nl=1002,Fn=1003,Cf=1004;var ta=1005;var Kn=1006,Pl=1007;var gi=1008;var ii=1009,Ch=1010,Rh=1011,eo=1012,Il=1013,Bi=1014,zi=1015,xi=1016,Ll=1017,Dl=1018,hr=1020,Ph=35902,Ih=35899,Lh=1021,Dh=1022,vi=1023,fs=1026,gs=1027,Nh=1028,Nl=1029,Gs=1030,Ul=1031;var Fl=1033,na=33776,ia=33777,sa=33778,ra=33779,Ol=35840,Bl=35841,zl=35842,kl=35843,Gl=36196,Vl=37492,Hl=37496,Wl=37488,Xl=37489,oa=37490,ql=37491,Yl=37808,Zl=37809,Jl=37810,$l=37811,Kl=37812,jl=37813,Ql=37814,ec=37815,tc=37816,nc=37817,ic=37818,sc=37819,rc=37820,oc=37821,ac=36492,lc=36494,cc=36495,hc=36283,uc=36284,aa=36285,fc=36286;var Ao=2300,il=2301,Xa=2302,nh=2303,ih=2400,sh=2401,rh=2402;var Rf=3200;var dc=0,Pf=1,xs="",Jt="srgb",Eo="srgb-linear",Co="linear",Xt="srgb";var qa=7680;var If=519,Lf=512,Df=513,Nf=514,Uh=515,Uf=516,Ff=517,Fh=518,Oh=519,Bh=35044,la=35048;var zh="300 es",bi=2e3,Ur=2001;function cp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function hp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Of(){let i=Fr("canvas");return i.style.display="block",i}var yu={},Or=null;function Ro(...i){let e="THREE."+i.shift();Or?Or("log",e,...i):console.log(e,...i)}function Bf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function mt(...i){i=Bf(i);let e="THREE."+i.shift();if(Or)Or("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function _t(...i){i=Bf(i);let e="THREE."+i.shift();if(Or)Or("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Qs(...i){let e=i.join(" ");e in yu||(yu[e]=!0,mt(...i))}function zf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var kf={[Za]:Za,[$a]:Qa,[Ka]:Ka,[Nr]:ja,[Ja]:Ja,[Qa]:$a,[el]:el,[ja]:Nr},Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mu=1234567,So=Math.PI/180,Br=180/Math.PI;function vs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wn[i&255]+Wn[i>>8&255]+Wn[i>>16&255]+Wn[i>>24&255]+"-"+Wn[e&255]+Wn[e>>8&255]+"-"+Wn[e>>16&15|64]+Wn[e>>24&255]+"-"+Wn[t&63|128]+Wn[t>>8&255]+"-"+Wn[t>>16&255]+Wn[t>>24&255]+Wn[n&255]+Wn[n>>8&255]+Wn[n>>16&255]+Wn[n>>24&255]).toLowerCase()}function Et(i,e,t){return Math.max(e,Math.min(t,i))}function kh(i,e){return(i%e+e)%e}function up(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function fp(i,e,t){return i!==e?(t-i)/(e-i):0}function bo(i,e,t){return(1-t)*i+t*e}function dp(i,e,t,n){return bo(i,e,1-Math.exp(-t*n))}function pp(i,e=1){return e-Math.abs(kh(i,e*2)-e)}function mp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function gp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function xp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function vp(i,e){return i+Math.random()*(e-i)}function _p(i){return i*(.5-Math.random())}function yp(i){i!==void 0&&(Mu=i);let e=Mu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Mp(i){return i*So}function Sp(i){return i*Br}function bp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function wp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Gh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Tp(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),p=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*p,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*p,a*c);break;case"ZXZ":i.set(l*p,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:mt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vh(i,e){if(e.constructor===Float32Array)return i;let t=pc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Hh(i,e){if(e.constructor===Float32Array)return i;let t=pc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Kt={DEG2RAD:So,RAD2DEG:Br,generateUUID:vs,clamp:Et,euclideanModulo:kh,mapLinear:up,inverseLerp:fp,lerp:bo,damp:dp,pingpong:pp,smoothstep:mp,smootherstep:gp,randInt:xp,randFloat:vp,randFloatSpread:_p,seededRandom:yp,degToRad:Mp,radToDeg:Sp,isPowerOfTwo:bp,ceilPowerOfTwo:wp,floorPowerOfTwo:Gh,setQuaternionFromProperEuler:Tp,normalize:Hh,denormalize:Vh},Ye=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(p!==x||l!==f||c!==d||h!==g){let m=l*f+c*d+h*g+p*x;m<0&&(f=-f,d=-d,g=-g,x=-x,m=-m);let u=1-a;if(m<.9995){let M=Math.acos(m),w=Math.sin(M);u=Math.sin(u*M)/w,a=Math.sin(a*M)/w,l=l*u+f*a,c=c*u+d*a,h=h*u+g*a,p=p*u+x*a}else{l=l*u+f*a,c=c*u+d*a,h=h*u+g*a,p=p*u+x*a;let M=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=M,c*=M,h*=M,p*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*p+l*d-c*f,e[t+1]=l*g+h*f+c*p-a*d,e[t+2]=c*g+h*d+a*f-l*p,e[t+3]=h*g-a*p-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),p=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*p+c*d*g,this._y=c*d*p-f*h*g,this._z=c*h*g+f*d*p,this._w=c*h*p-f*d*g;break;case"YXZ":this._x=f*h*p+c*d*g,this._y=c*d*p-f*h*g,this._z=c*h*g-f*d*p,this._w=c*h*p+f*d*g;break;case"ZXY":this._x=f*h*p-c*d*g,this._y=c*d*p+f*h*g,this._z=c*h*g+f*d*p,this._w=c*h*p-f*d*g;break;case"ZYX":this._x=f*h*p-c*d*g,this._y=c*d*p+f*h*g,this._z=c*h*g-f*d*p,this._w=c*h*p+f*d*g;break;case"YZX":this._x=f*h*p+c*d*g,this._y=c*d*p+f*h*g,this._z=c*h*g-f*d*p,this._w=c*h*p-f*d*g;break;case"XZY":this._x=f*h*p-c*d*g,this._y=c*d*p-f*h*g,this._z=c*h*g+f*d*p,this._w=c*h*p+f*d*g;break;default:mt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],p=t[10],f=n+a+p;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>p){let d=2*Math.sqrt(1+n-a-p);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>p){let d=2*Math.sqrt(1+a-n-p);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+p-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Su.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Su.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),p=2*(r*n-o*t);return this.x=t+l*c+o*p-a*h,this.y=n+l*h+a*c-r*p,this.z=s+l*p+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Lc.copy(this).projectOnVector(e),this.sub(Lc)}reflect(e){return this.sub(Lc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lc=new H,Su=new kn,Mt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],p=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],u=s[6],M=s[1],w=s[4],y=s[7],R=s[2],A=s[5],v=s[8];return r[0]=o*x+a*M+l*R,r[3]=o*m+a*w+l*A,r[6]=o*u+a*y+l*v,r[1]=c*x+h*M+p*R,r[4]=c*m+h*w+p*A,r[7]=c*u+h*y+p*v,r[2]=f*x+d*M+g*R,r[5]=f*m+d*w+g*A,r[8]=f*u+d*y+g*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],p=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*p+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=p*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Qs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dc.makeScale(e,t)),this}rotate(e){return Qs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dc.makeRotation(-e)),this}translate(e,t){return Qs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Dc=new Mt,bu=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wu=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ap(){let i={enabled:!0,workingColorSpace:Eo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Xt&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Xt&&(s.r=Dr(s.r),s.g=Dr(s.g),s.b=Dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xs?Co:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Eo]:{primaries:e,whitePoint:n,transfer:Co,toXYZ:bu,fromXYZ:wu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:n,transfer:Xt,toXYZ:bu,fromXYZ:wu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),i}var Ut=Ap();function us(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _r,sl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_r===void 0&&(_r=Fr("canvas")),_r.width=e.width,_r.height=e.height;let s=_r.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=_r}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=us(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(us(t[n]/255)*255):t[n]=us(t[n]);return{data:t,width:e.width,height:e.height}}else return mt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ep=0,zr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=vs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Nc(s[o].image)):r.push(Nc(s[o]))}else r=Nc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Nc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(mt("Texture: Unable to serialize Texture."),{})}var Cp=0,Uc=new H,Yn=class i extends Ji{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Yi,s=Yi,r=Kn,o=gi,a=vi,l=ii,c=i.DEFAULT_ANISOTROPY,h=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=vs(),this.name="",this.source=new zr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uc).x}get height(){return this.source.getSize(Uc).y}get depth(){return this.source.getSize(Uc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){mt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){mt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Eh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tl:e.x=e.x-Math.floor(e.x);break;case Yi:e.x=e.x<0?0:1;break;case nl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case tl:e.y=e.y-Math.floor(e.y);break;case Yi:e.y=e.y<0?0:1;break;case nl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=Eh;Yn.DEFAULT_ANISOTROPY=1;var Ht=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],p=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(p-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,y=(d+1)/2,R=(u+1)/2,A=(h+f)/4,v=(p+x)/4,S=(g+m)/4;return w>y&&w>R?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=A/n,r=v/n):y>R?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=A/s,r=S/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=v/r,s=S/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(p-x)*(p-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(p-x)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rl=class extends Ji{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Yn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new zr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends rl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Po=class extends Yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ol=class extends Yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var on=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,p,f,d,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,p,f,d,g,x,m)}set(e,t,n,s,r,o,a,l,c,h,p,f,d,g,x,m){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=p,u[14]=f,u[3]=d,u[7]=g,u[11]=x,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/yr.setFromMatrixColumn(e,0).length(),r=1/yr.setFromMatrixColumn(e,1).length(),o=1/yr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*p,g=a*h,x=a*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*p,g=c*h,x=c*p;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*p,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*p,g=c*h,x=c*p;t[0]=f-x*a,t[4]=-o*p,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*p,g=a*h,x=a*p;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+x,t[1]=l*p,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-f*p,t[8]=g*p+d,t[1]=p,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*p+g,t[10]=f-x*p}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=f*p+x,t[5]=o*h,t[9]=d*p-g,t[2]=g*p-d,t[6]=a*h,t[10]=x*p+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rp,e,Pp)}lookAt(e,t,n){let s=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),bs.crossVectors(n,hi),bs.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),bs.crossVectors(n,hi)),bs.normalize(),Ma.crossVectors(hi,bs),s[0]=bs.x,s[4]=Ma.x,s[8]=hi.x,s[1]=bs.y,s[5]=Ma.y,s[9]=hi.y,s[2]=bs.z,s[6]=Ma.z,s[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],p=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],u=n[14],M=n[3],w=n[7],y=n[11],R=n[15],A=s[0],v=s[4],S=s[8],I=s[12],L=s[1],C=s[5],D=s[9],X=s[13],b=s[2],O=s[6],G=s[10],V=s[14],Z=s[3],j=s[7],W=s[11],J=s[15];return r[0]=o*A+a*L+l*b+c*Z,r[4]=o*v+a*C+l*O+c*j,r[8]=o*S+a*D+l*G+c*W,r[12]=o*I+a*X+l*V+c*J,r[1]=h*A+p*L+f*b+d*Z,r[5]=h*v+p*C+f*O+d*j,r[9]=h*S+p*D+f*G+d*W,r[13]=h*I+p*X+f*V+d*J,r[2]=g*A+x*L+m*b+u*Z,r[6]=g*v+x*C+m*O+u*j,r[10]=g*S+x*D+m*G+u*W,r[14]=g*I+x*X+m*V+u*J,r[3]=M*A+w*L+y*b+R*Z,r[7]=M*v+w*C+y*O+R*j,r[11]=M*S+w*D+y*G+R*W,r[15]=M*I+w*X+y*V+R*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],p=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],u=e[15],M=l*d-c*f,w=a*d-c*p,y=a*f-l*p,R=o*d-c*h,A=o*f-l*h,v=o*p-a*h;return t*(x*M-m*w+u*y)-n*(g*M-m*R+u*A)+s*(g*w-x*R+u*v)-r*(g*y-x*A+m*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],p=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],u=e[15],M=t*a-n*o,w=t*l-s*o,y=t*c-r*o,R=n*l-s*a,A=n*c-r*a,v=s*c-r*l,S=h*x-p*g,I=h*m-f*g,L=h*u-d*g,C=p*m-f*x,D=p*u-d*x,X=f*u-d*m,b=M*X-w*D+y*C+R*L-A*I+v*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/b;return e[0]=(a*X-l*D+c*C)*O,e[1]=(s*D-n*X-r*C)*O,e[2]=(x*v-m*A+u*R)*O,e[3]=(f*A-p*v-d*R)*O,e[4]=(l*L-o*X-c*I)*O,e[5]=(t*X-s*L+r*I)*O,e[6]=(m*y-g*v-u*w)*O,e[7]=(h*v-f*y+d*w)*O,e[8]=(o*D-a*L+c*S)*O,e[9]=(n*L-t*D-r*S)*O,e[10]=(g*A-x*y+u*M)*O,e[11]=(p*y-h*A-d*M)*O,e[12]=(a*I-o*C-l*S)*O,e[13]=(t*C-n*I+s*S)*O,e[14]=(x*w-g*R-m*M)*O,e[15]=(h*R-p*w+f*M)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,p=a+a,f=r*c,d=r*h,g=r*p,x=o*h,m=o*p,u=a*p,M=l*c,w=l*h,y=l*p,R=n.x,A=n.y,v=n.z;return s[0]=(1-(x+u))*R,s[1]=(d+y)*R,s[2]=(g-w)*R,s[3]=0,s[4]=(d-y)*A,s[5]=(1-(f+u))*A,s[6]=(m+M)*A,s[7]=0,s[8]=(g+w)*v,s[9]=(m-M)*v,s[10]=(1-(f+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=yr.set(s[0],s[1],s[2]).length(),a=yr.set(s[4],s[5],s[6]).length(),l=yr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Li.copy(this);let c=1/o,h=1/a,p=1/l;return Li.elements[0]*=c,Li.elements[1]*=c,Li.elements[2]*=c,Li.elements[4]*=h,Li.elements[5]*=h,Li.elements[6]*=h,Li.elements[8]*=p,Li.elements[9]*=p,Li.elements[10]*=p,t.setFromRotationMatrix(Li),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=bi,l=!1){let c=this.elements,h=2*r/(t-e),p=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===bi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ur)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=bi,l=!1){let c=this.elements,h=2/(t-e),p=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===bi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ur)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},yr=new H,Li=new on,Rp=new H(0,0,0),Pp=new H(1,1,1),bs=new H,Ma=new H,hi=new H,Tu=new on,Au=new kn,fi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],p=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Et(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:mt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Tu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Au.setFromEuler(this),this.setFromQuaternion(Au,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ip=0,Eu=new H,Mr=new kn,rs=new on,Sa=new H,go=new H,Lp=new H,Dp=new kn,Cu=new H(1,0,0),Ru=new H(0,1,0),Pu=new H(0,0,1),Iu={type:"added"},Np={type:"removed"},Sr={type:"childadded",child:null},Fc={type:"childremoved",child:null},Vn=class i extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new fi,n=new kn,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new on},normalMatrix:{value:new Mt}}),this.matrix=new on,this.matrixWorld=new on,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.premultiply(Mr),this}rotateX(e){return this.rotateOnAxis(Cu,e)}rotateY(e){return this.rotateOnAxis(Ru,e)}rotateZ(e){return this.rotateOnAxis(Pu,e)}translateOnAxis(e,t){return Eu.copy(e).applyQuaternion(this.quaternion),this.position.add(Eu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cu,e)}translateY(e){return this.translateOnAxis(Ru,e)}translateZ(e){return this.translateOnAxis(Pu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sa.copy(e):Sa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(go,Sa,this.up):rs.lookAt(Sa,go,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),Mr.setFromRotationMatrix(rs),this.quaternion.premultiply(Mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(_t("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Iu),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null):_t("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Np),Fc.child=e,this.dispatchEvent(Fc),Fc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rs.multiply(e.parent.matrixWorld)),e.applyMatrix4(rs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Iu),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,e,Lp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,Dp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),p=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Vn.DEFAULT_UP=new H(0,1,0);Vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $t=class extends Vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Up={type:"move"},Gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),u=this._getHandJoint(c,x);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=h.position.distanceTo(p.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Up)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $t;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ws={h:0,s:0,l:0},ba={h:0,s:0,l:0};function Oc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ut=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ut.workingColorSpace){if(e=kh(e,1),t=Et(t,0,1),n=Et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Oc(o,r,e+1/3),this.g=Oc(o,r,e),this.b=Oc(o,r,e-1/3)}return Ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Jt){function n(r){r!==void 0&&parseFloat(r)<1&&mt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:mt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);mt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let n=Gf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):mt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=us(e.r),this.g=us(e.g),this.b=us(e.b),this}copyLinearToSRGB(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return Ut.workingToColorSpace(Xn.copy(this),e),Math.round(Et(Xn.r*255,0,255))*65536+Math.round(Et(Xn.g*255,0,255))*256+Math.round(Et(Xn.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.workingToColorSpace(Xn.copy(this),t);let n=Xn.r,s=Xn.g,r=Xn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=h<=.5?p/(o+a):p/(2-o-a),o){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ut.workingColorSpace){return Ut.workingToColorSpace(Xn.copy(this),t),e.r=Xn.r,e.g=Xn.g,e.b=Xn.b,e}getStyle(e=Jt){Ut.workingToColorSpace(Xn.copy(this),e);let t=Xn.r,n=Xn.g,s=Xn.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ws),this.setHSL(ws.h+e,ws.s+t,ws.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ws),e.getHSL(ba);let n=bo(ws.h,ba.h,t),s=bo(ws.s,ba.s,t),r=bo(ws.l,ba.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xn=new ut;ut.NAMES=Gf;var Ui=class extends Vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Di=new H,os=new H,Bc=new H,as=new H,br=new H,wr=new H,Lu=new H,zc=new H,kc=new H,Gc=new H,Vc=new Ht,Hc=new Ht,Wc=new Ht,Cs=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Di.subVectors(e,t),s.cross(Di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Di.subVectors(s,t),os.subVectors(n,t),Bc.subVectors(e,t);let o=Di.dot(Di),a=Di.dot(os),l=Di.dot(Bc),c=os.dot(os),h=os.dot(Bc),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let f=1/p,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,as)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,as.x),l.addScaledVector(o,as.y),l.addScaledVector(a,as.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Vc.setScalar(0),Hc.setScalar(0),Wc.setScalar(0),Vc.fromBufferAttribute(e,t),Hc.fromBufferAttribute(e,n),Wc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Vc,r.x),o.addScaledVector(Hc,r.y),o.addScaledVector(Wc,r.z),o}static isFrontFacing(e,t,n,s){return Di.subVectors(n,t),os.subVectors(e,t),Di.cross(os).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Di.subVectors(this.c,this.b),os.subVectors(this.a,this.b),Di.cross(os).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;br.subVectors(s,n),wr.subVectors(r,n),zc.subVectors(e,n);let l=br.dot(zc),c=wr.dot(zc);if(l<=0&&c<=0)return t.copy(n);kc.subVectors(e,s);let h=br.dot(kc),p=wr.dot(kc);if(h>=0&&p<=h)return t.copy(s);let f=l*p-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(br,o);Gc.subVectors(e,r);let d=br.dot(Gc),g=wr.dot(Gc);if(g>=0&&d<=g)return t.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(wr,a);let m=h*g-d*p;if(m<=0&&p-h>=0&&d-g>=0)return Lu.subVectors(r,s),a=(p-h)/(p-h+(d-g)),t.copy(s).addScaledVector(Lu,a);let u=1/(m+x+f);return o=x*u,a=f*u,t.copy(n).addScaledVector(br,o).addScaledVector(wr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rs=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ni):Ni.fromBufferAttribute(r,o),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wa.copy(n.boundingBox)),wa.applyMatrix4(e.matrixWorld),this.union(wa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xo),Ta.subVectors(this.max,xo),Tr.subVectors(e.a,xo),Ar.subVectors(e.b,xo),Er.subVectors(e.c,xo),Ts.subVectors(Ar,Tr),As.subVectors(Er,Ar),Js.subVectors(Tr,Er);let t=[0,-Ts.z,Ts.y,0,-As.z,As.y,0,-Js.z,Js.y,Ts.z,0,-Ts.x,As.z,0,-As.x,Js.z,0,-Js.x,-Ts.y,Ts.x,0,-As.y,As.x,0,-Js.y,Js.x,0];return!Xc(t,Tr,Ar,Er,Ta)||(t=[1,0,0,0,1,0,0,0,1],!Xc(t,Tr,Ar,Er,Ta))?!1:(Aa.crossVectors(Ts,As),t=[Aa.x,Aa.y,Aa.z],Xc(t,Tr,Ar,Er,Ta))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ls),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ls=[new H,new H,new H,new H,new H,new H,new H,new H],Ni=new H,wa=new Rs,Tr=new H,Ar=new H,Er=new H,Ts=new H,As=new H,Js=new H,xo=new H,Ta=new H,Aa=new H,$s=new H;function Xc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){$s.fromArray(i,r);let a=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),l=e.dot($s),c=t.dot($s),h=n.dot($s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var hs=Fp();function Fp(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Op(i){Math.abs(i)>65504&&mt("DataUtils.toHalfFloat(): Value out of range."),i=Et(i,-65504,65504),hs.floatView[0]=i;let e=hs.uint32View[0],t=e>>23&511;return hs.baseTable[t]+((e&8388607)>>hs.shiftTable[t])}function Bp(i){let e=i>>10;return hs.uint32View[0]=hs.mantissaTable[hs.offsetTable[e]+(i&1023)]+hs.exponentTable[e],hs.floatView[0]}var Io=class{static toHalfFloat(e){return Op(e)}static fromHalfFloat(e){return Bp(e)}},Tn=new H,Ea=new Ye,zp=0,an=class extends Ji{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bh,this.updateRanges=[],this.gpuType=zi,this.version=0,this._normalizationScale=e!==void 0?pc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix3(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hh(e,this.array)}};var Lo=class extends an{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Do=class extends an{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Rt=class extends an{constructor(e,t,n){super(new Float32Array(e),t,n)}},kp=new Rs,vo=new H,qc=new H,er=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):kp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vo.subVectors(e,this.center);let t=vo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(vo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vo.copy(e.center).add(qc)),this.expandByPoint(vo.copy(e.center).sub(qc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gp=0,Si=new on,Yc=new Vn,Cr=new H,ui=new Rs,_o=new Rs,Un=new H,kt=class i extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cp(e)?Do:Lo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Si.makeRotationFromQuaternion(e),this.applyMatrix4(Si),this}rotateX(e){return Si.makeRotationX(e),this.applyMatrix4(Si),this}rotateY(e){return Si.makeRotationY(e),this.applyMatrix4(Si),this}rotateZ(e){return Si.makeRotationZ(e),this.applyMatrix4(Si),this}translate(e,t,n){return Si.makeTranslation(e,t,n),this.applyMatrix4(Si),this}scale(e,t,n){return Si.makeScale(e,t,n),this.applyMatrix4(Si),this}lookAt(e){return Yc.lookAt(e),Yc.updateMatrix(),this.applyMatrix4(Yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Rt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&mt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(Un.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(Un),Un.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(Un)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new er);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];_o.setFromBufferAttribute(a),this.morphTargetsRelative?(Un.addVectors(ui.min,_o.min),ui.expandByPoint(Un),Un.addVectors(ui.max,_o.max),ui.expandByPoint(Un)):(ui.expandByPoint(_o.min),ui.expandByPoint(_o.max))}ui.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Un.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Un));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Un.fromBufferAttribute(a,c),l&&(Cr.fromBufferAttribute(e,c),Un.add(Cr)),s=Math.max(s,n.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&_t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){_t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new an(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new H,l[I]=new H;let h=new H,p=new H,f=new H,d=new Ye,g=new Ye,x=new Ye,m=new H,u=new H;function M(I,L,C){c[I]=c[L]=c[C]=1,h.fromBufferAttribute(n,I),p.fromBufferAttribute(n,L),f.fromBufferAttribute(n,C),d.fromBufferAttribute(r,I),g.fromBufferAttribute(r,L),x.fromBufferAttribute(r,C),p.sub(h),f.sub(h),g.sub(d),x.sub(d);let D=1/(g.x*x.y-x.x*g.y);isFinite(D)&&(m.copy(p).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(D),u.copy(f).multiplyScalar(g.x).addScaledVector(p,-x.x).multiplyScalar(D),a[I].add(m),a[L].add(m),a[C].add(m),l[I].add(u),l[L].add(u),l[C].add(u))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let I=0,L=w.length;I<L;++I){let C=w[I],D=C.start,X=C.count;for(let b=D,O=D+X;b<O;b+=3)M(e.getX(b+0),e.getX(b+1),e.getX(b+2))}let y=new H,R=new H,A=new H,v=new H;function S(I){A.fromBufferAttribute(s,I),v.copy(A);let L=a[I];y.copy(L),y.sub(A.multiplyScalar(A.dot(L))).normalize(),R.crossVectors(v,L);let D=R.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,D)}for(let I=0,L=n.count;I<L;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,p=new H;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Un.fromBufferAttribute(e,t),Un.normalize(),e.setXYZ(t,Un.x,Un.y,Un.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,p=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let u=0;u<h;u++)f[g++]=c[d++]}return new an(f,h,p)}if(this.index===null)return mt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,p=c.length;h<p;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,f=c.length;p<f;p++){let d=c[p];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],p=r[c];for(let f=0,d=p.length;f<d;f++)h.push(p[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},tr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bh,this.updateRanges=[],this.version=0,this.uuid=vs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Du(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Du(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Du(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=vs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Jn=new H,Ps=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?pc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyMatrix4(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyNormalMatrix(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.transformDirection(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ro("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new an(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ro("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hh(e,this.data.array)}},Zc=new H,Vp=new H,Hp=new Mt,$n=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Zc.subVectors(n,t).cross(Vp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Zc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hp.getNormalMatrix(e),s=this.coplanarPoint(Zc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wp=0,ds=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=vs(),this.name="",this.type="Material",this.blending=jr,this.side=zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xh,this.blendDst=vh,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=If,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qa,this.stencilZFail=qa,this.stencilZPass=qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){mt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){mt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ut().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new $n().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var cs=new H,Jc=new H,Ca=new H,Ra=new H,Vr=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cs.copy(this.origin).addScaledVector(this.direction,t),cs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Jc.copy(e).add(t).multiplyScalar(.5),Ca.copy(t).sub(e).normalize(),Ra.copy(this.origin).sub(Jc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ca),a=Ra.dot(this.direction),l=-Ra.dot(Ca),c=Ra.lengthSq(),h=Math.abs(1-o*o),p,f,d,g;if(h>0)if(p=o*l-a,f=o*a-l,g=r*h,p>=0)if(f>=-g)if(f<=g){let x=1/h;p*=x,f*=x,d=p*(p+o*f+2*a)+f*(o*p+f+2*l)+c}else f=r,p=Math.max(0,-(o*f+a)),d=-p*p+f*(f+2*l)+c;else f=-r,p=Math.max(0,-(o*f+a)),d=-p*p+f*(f+2*l)+c;else f<=-g?(p=Math.max(0,-(-o*r+a)),f=p>0?-r:Math.min(Math.max(-r,-l),r),d=-p*p+f*(f+2*l)+c):f<=g?(p=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(p=Math.max(0,-(o*r+a)),f=p>0?r:Math.min(Math.max(-r,-l),r),d=-p*p+f*(f+2*l)+c);else f=o>0?-r:r,p=Math.max(0,-(o*f+a)),d=-p*p+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Jc).addScaledVector(Ca,f),d}intersectSphere(e,t){if(e.radius<0)return null;cs.subVectors(e.center,this.origin);let n=cs.dot(this.direction),s=cs.dot(cs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(e.min.z-f.z)*p,l=(e.max.z-f.z)*p):(a=(e.max.z-f.z)*p,l=(e.min.z-f.z)*p),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,cs)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,p=e.x-o.x,f=e.y-o.y,d=e.z-o.z,g=t.x-o.x,x=t.y-o.y,m=t.z-o.z,u=n.x-o.x,M=n.y-o.y,w=n.z-o.z,y=Math.abs(l),R=Math.abs(c),A=Math.abs(h),v,S,I,L,C,D,X,b,O,G,V,Z;if(y>=R&&y>=A?(I=l,D=p,O=g,Z=u,l>=0?(v=c,S=h,L=f,C=d,X=x,b=m,G=M,V=w):(v=h,S=c,L=d,C=f,X=m,b=x,G=w,V=M)):R>=A?(I=c,D=f,O=x,Z=M,c>=0?(v=h,S=l,L=d,C=p,X=m,b=g,G=w,V=u):(v=l,S=h,L=p,C=d,X=g,b=m,G=u,V=w)):(I=h,D=d,O=m,Z=w,h>=0?(v=l,S=c,L=p,C=f,X=g,b=x,G=u,V=M):(v=c,S=l,L=f,C=p,X=x,b=g,G=M,V=u)),I===0)return null;let j=v/I,W=S/I,J=1/I,ge=L-j*D,Y=C-W*D,k=X-j*O,re=b-W*O,ue=G-j*Z,fe=V-W*Z,xe=ue*re-fe*k,Ce=ge*fe-Y*ue,de=k*Y-re*ge;if(s){if(xe<0||Ce<0||de<0)return null}else if((xe<0||Ce<0||de<0)&&(xe>0||Ce>0||de>0))return null;let Ee=xe+Ce+de;if(Ee===0)return null;let _e=J*(xe*D+Ce*O+de*Z);return(Ee>0?_e<0:_e>0)?null:this.at(_e/Ee,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bn=class extends ds{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=_h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Nu=new on,Ks=new Vr,Pa=new er,Uu=new H,Ia=new H,La=new H,Da=new H,$c=new H,Na=new H,Fu=new H,Ua=new H,St=class extends Vn{constructor(e=new kt,t=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Na.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],p=r[l];h!==0&&($c.fromBufferAttribute(p,e),o?Na.addScaledVector($c,h):Na.addScaledVector($c.sub(t),h))}t.add(Na)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(r),Ks.copy(e.ray).recast(e.near),!(Pa.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(Pa,Uu)===null||Ks.origin.distanceToSquared(Uu)>(e.far-e.near)**2))&&(Nu.copy(r).invert(),Ks.copy(e.ray).applyMatrix4(Nu),!(n.boundingBox!==null&&Ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ks)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],u=o[m.materialIndex],M=Math.max(m.start,d.start),w=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,R=w;y<R;y+=3){let A=a.getX(y),v=a.getX(y+1),S=a.getX(y+2);s=Fa(this,u,e,n,c,h,p,A,v,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,u=x;m<u;m+=3){let M=a.getX(m),w=a.getX(m+1),y=a.getX(m+2);s=Fa(this,o,e,n,c,h,p,M,w,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],u=o[m.materialIndex],M=Math.max(m.start,d.start),w=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,R=w;y<R;y+=3){let A=y,v=y+1,S=y+2;s=Fa(this,u,e,n,c,h,p,A,v,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,u=x;m<u;m+=3){let M=m,w=m+1,y=m+2;s=Fa(this,o,e,n,c,h,p,M,w,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Xp(i,e,t,n,s,r,o,a){let l;if(e.side===Qn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===zs,a),l===null)return null;Ua.copy(a),Ua.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ua);return c<t.near||c>t.far?null:{distance:c,point:Ua.clone(),object:i}}function Fa(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ia),i.getVertexPosition(l,La),i.getVertexPosition(c,Da);let h=Xp(i,e,t,n,Ia,La,Da,Fu);if(h){let p=new H;Cs.getBarycoord(Fu,Ia,La,Da,p),s&&(h.uv=Cs.getInterpolatedAttribute(s,a,l,c,p,new Ye)),r&&(h.uv1=Cs.getInterpolatedAttribute(r,a,l,c,p,new Ye)),o&&(h.normal=Cs.getInterpolatedAttribute(o,a,l,c,p,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new H,materialIndex:0};Cs.getNormal(Ia,La,Da,f.normal),h.face=f,h.barycoord=p}return h}var Hr=class extends Yn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Fn,h=Fn,p,f){super(null,o,a,l,c,h,s,r,p,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var js=new er,qp=new Ye(.5,.5),Oa=new H,Is=class{constructor(e=new $n,t=new $n,n=new $n,s=new $n,r=new $n,o=new $n){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],p=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],u=r[11],M=r[12],w=r[13],y=r[14],R=r[15];if(s[0].setComponents(c-o,d-h,u-g,R-M).normalize(),s[1].setComponents(c+o,d+h,u+g,R+M).normalize(),s[2].setComponents(c+a,d+p,u+x,R+w).normalize(),s[3].setComponents(c-a,d-p,u-x,R-w).normalize(),n)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,d-f,u-m,R-y).normalize();else if(s[4].setComponents(c-l,d-f,u-m,R-y).normalize(),t===bi)s[5].setComponents(c+l,d+f,u+m,R+y).normalize();else if(t===Ur)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(e){js.center.set(0,0,0);let t=qp.distanceTo(e.center);return js.radius=.7071067811865476+t,js.applyMatrix4(e.matrixWorld),this.intersectsSphere(js)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Oa.x=s.normal.x>0?e.max.x:e.min.x,Oa.y=s.normal.y>0?e.max.y:e.min.y,Oa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Oa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ou=new on,al=class i{constructor(){this.coordinateSystem=bi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ou.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Is),n[s].setFromProjectionMatrix(Ou,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Is),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ls=class extends ds{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ll=new H,cl=new H,Bu=new on,yo=new Vr,Ba=new er,Kc=new H,zu=new H,hl=class extends Vn{constructor(e=new kt,t=new Ls){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ll.fromBufferAttribute(t,s-1),cl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ll.distanceTo(cl);e.setAttribute("lineDistance",new Rt(n,1))}else mt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(s),Ba.radius+=r,e.ray.intersectsSphere(Ba)===!1)return;Bu.copy(s).invert(),yo.copy(e.ray).applyMatrix4(Bu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let u=h.getX(x),M=h.getX(x+1),w=za(this,e,yo,l,u,M,x);w&&t.push(w)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),u=za(this,e,yo,l,x,m,g-1);u&&t.push(u)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let u=za(this,e,yo,l,x,x+1,x);u&&t.push(u)}if(this.isLineLoop){let x=za(this,e,yo,l,g-1,d,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function za(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(ll.fromBufferAttribute(a,s),cl.fromBufferAttribute(a,r),t.distanceSqToSegment(ll,cl,Kc,zu)>n)return;Kc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Kc);if(!(c<e.near||c>e.far))return{distance:c,point:zu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var ku=new H,Gu=new H,nr=class extends hl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ku.fromBufferAttribute(t,s),Gu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ku.distanceTo(Gu);e.setAttribute("lineDistance",new Rt(n,1))}else mt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var No=class extends Yn{constructor(e=[],t=cr,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fi=class extends Yn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ps=class extends Yn{constructor(e,t,n=Bi,s,r,o,a=Fn,l=Fn,c,h=fs,p=1){if(h!==fs&&h!==gs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:p};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Uo=class extends ps{constructor(e,t=Bi,n=cr,s,r,o=Fn,a=Fn,l,c=fs){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Fo=class extends Yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Oi=class i extends kt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],p=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(p,2));function g(x,m,u,M,w,y,R,A,v,S,I){let L=y/v,C=R/S,D=y/2,X=R/2,b=A/2,O=v+1,G=S+1,V=0,Z=0,j=new H;for(let W=0;W<G;W++){let J=W*C-X;for(let ge=0;ge<O;ge++){let Y=ge*L-D;j[x]=Y*M,j[m]=J*w,j[u]=b,c.push(j.x,j.y,j.z),j[x]=0,j[m]=0,j[u]=A>0?1:-1,h.push(j.x,j.y,j.z),p.push(ge/v),p.push(1-W/S),V+=1}}for(let W=0;W<S;W++)for(let J=0;J<v;J++){let ge=f+J+O*W,Y=f+J+O*(W+1),k=f+(J+1)+O*(W+1),re=f+(J+1)+O*W;l.push(ge,Y,re),l.push(Y,k,re),Z+=6}a.addGroup(d,Z,I),d+=Z,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var On=class i extends kt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],f=[],d=[],g=0,x=[],m=n/2,u=0;M(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Rt(p,3)),this.setAttribute("normal",new Rt(f,3)),this.setAttribute("uv",new Rt(d,2));function M(){let y=new H,R=new H,A=0,v=(t-e)/n;for(let S=0;S<=r;S++){let I=[],L=S/r,C=L*(t-e)+e;for(let D=0;D<=s;D++){let X=D/s,b=X*l+a,O=Math.sin(b),G=Math.cos(b);R.x=C*O,R.y=-L*n+m,R.z=C*G,p.push(R.x,R.y,R.z),y.set(O,v,G).normalize(),f.push(y.x,y.y,y.z),d.push(X,1-L),I.push(g++)}x.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){let L=x[I][S],C=x[I+1][S],D=x[I+1][S+1],X=x[I][S+1];(e>0||I!==0)&&(h.push(L,C,X),A+=3),(t>0||I!==r-1)&&(h.push(C,D,X),A+=3)}c.addGroup(u,A,0),u+=A}function w(y){let R=g,A=new Ye,v=new H,S=0,I=y===!0?e:t,L=y===!0?1:-1;for(let D=1;D<=s;D++)p.push(0,m*L,0),f.push(0,L,0),d.push(.5,.5),g++;let C=g;for(let D=0;D<=s;D++){let b=D/s*l+a,O=Math.cos(b),G=Math.sin(b);v.x=I*G,v.y=m*L,v.z=I*O,p.push(v.x,v.y,v.z),f.push(0,L,0),A.x=O*.5+.5,A.y=G*.5*L+.5,d.push(A.x,A.y),g++}for(let D=0;D<s;D++){let X=R+D,b=C+D;y===!0?h.push(b,b+1,X):h.push(b+1,b,X),S+=3}c.addGroup(u,S,y===!0?1:2),u+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){mt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ye:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,s=[],r=[],o=[],a=new H,l=new on;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Et(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Et(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Wr=class extends di{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ye){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*p+this.aX,c=f*p+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ul=class extends Wr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Wh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,p){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+p)+(l-a)/p;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Vu=new H,Hu=new H,jc=new Wh,Qc=new Wh,eh=new Wh,Ds=class extends di{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Hu.subVectors(s[0],s[1]).add(s[0]),c=Hu);let p=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Vu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Vu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(p),d),x=Math.pow(p.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),jc.initNonuniformCatmullRom(c.x,p.x,f.x,h.x,g,x,m),Qc.initNonuniformCatmullRom(c.y,p.y,f.y,h.y,g,x,m),eh.initNonuniformCatmullRom(c.z,p.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(jc.initCatmullRom(c.x,p.x,f.x,h.x,this.tension),Qc.initCatmullRom(c.y,p.y,f.y,h.y,this.tension),eh.initCatmullRom(c.z,p.z,f.z,h.z,this.tension));return n.set(jc.calc(l),Qc.calc(l),eh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Wu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Yp(i,e){let t=1-i;return t*t*e}function Zp(i,e){return 2*(1-i)*i*e}function Jp(i,e){return i*i*e}function wo(i,e,t,n){return Yp(i,e)+Zp(i,t)+Jp(i,n)}function $p(i,e){let t=1-i;return t*t*t*e}function Kp(i,e){let t=1-i;return 3*t*t*i*e}function jp(i,e){return 3*(1-i)*i*i*e}function Qp(i,e){return i*i*i*e}function To(i,e,t,n,s){return $p(i,e)+Kp(i,t)+jp(i,n)+Qp(i,s)}var Oo=class extends di{constructor(e=new Ye,t=new Ye,n=new Ye,s=new Ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ye){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(To(e,s.x,r.x,o.x,a.x),To(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fl=class extends di{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(To(e,s.x,r.x,o.x,a.x),To(e,s.y,r.y,o.y,a.y),To(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bo=class extends di{constructor(e=new Ye,t=new Ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xr=class extends di{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zo=class extends di{constructor(e=new Ye,t=new Ye,n=new Ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ye){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(wo(e,s.x,r.x,o.x),wo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends di{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(wo(e,s.x,r.x,o.x),wo(e,s.y,r.y,o.y),wo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Go=class extends di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ye){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],p=s[o>s.length-3?s.length-1:o+2];return n.set(Wu(a,l.x,c.x,h.x,p.x),Wu(a,l.y,c.y,h.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ye().fromArray(s))}return this}},dl=Object.freeze({__proto__:null,ArcCurve:ul,CatmullRomCurve3:Ds,CubicBezierCurve:Oo,CubicBezierCurve3:fl,EllipseCurve:Wr,LineCurve:Bo,LineCurve3:Xr,QuadraticBezierCurve:zo,QuadraticBezierCurve3:ko,SplineCurve:Go}),pl=class extends di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new dl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Vo=class extends pl{constructor(e){super(),this.type="Path",this.currentPoint=new Ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Bo(this.currentPoint.clone(),new Ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new zo(this.currentPoint.clone(),new Ye(e,t),new Ye(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Oo(this.currentPoint.clone(),new Ye(e,t),new Ye(n,s),new Ye(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Go(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Wr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ms=class extends Vo{constructor(e){super(e),this.uuid=vs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Vo().fromJSON(s))}return this}};function em(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Vf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=rm(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,p=l;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>p&&(p=g)}c=Math.max(h-a,p-l),c=c!==0?32767/c:0}return Ho(r,o,t,a,l,c,0),o}function Vf(i,e,t,n,s){let r;if(s===gm(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Xu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Xu(o/n|0,i[o],i[o+1],r);return r&&qr(r,r.next)&&(Xo(r),r=r.next),r}function ir(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(qr(t,t.next)||xn(t.prev,t,t.next)===0)){if(Xo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ho(i,e,t,n,s,r,o){if(!i)return;!o&&r&&hm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?nm(i,n,s,r):tm(i)){e.push(l.i,i.i,c.i),Xo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=im(ir(i),e),Ho(i,e,t,n,s,r,2)):o===2&&sm(i,e,t,n,s,r):Ho(ir(i),e,t,n,s,r,1);break}}}function tm(i){let e=i.prev,t=i,n=i.next;if(xn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),p=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=p&&g.y<=d&&Mo(s,a,r,l,o,c,g.x,g.y)&&xn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function nm(i,e,t,n){let s=i.prev,r=i,o=i.next;if(xn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,p=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,p,f),x=Math.max(a,l,c),m=Math.max(h,p,f),u=oh(d,g,e,t,n),M=oh(x,m,e,t,n),w=i.prevZ,y=i.nextZ;for(;w&&w.z>=u&&y&&y.z<=M;){if(w.x>=d&&w.x<=x&&w.y>=g&&w.y<=m&&w!==s&&w!==o&&Mo(a,h,l,p,c,f,w.x,w.y)&&xn(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Mo(a,h,l,p,c,f,y.x,y.y)&&xn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=u;){if(w.x>=d&&w.x<=x&&w.y>=g&&w.y<=m&&w!==s&&w!==o&&Mo(a,h,l,p,c,f,w.x,w.y)&&xn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=M;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Mo(a,h,l,p,c,f,y.x,y.y)&&xn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function im(i,e){let t=i;do{let n=t.prev,s=t.next.next;!qr(n,s)&&Wf(n,t,t.next,s)&&Wo(n,s)&&Wo(s,n)&&(e.push(n.i,t.i,s.i),Xo(t),Xo(t.next),t=i=s),t=t.next}while(t!==i);return ir(t)}function sm(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&dm(o,a)){let l=Xf(o,a);o=ir(o,o.next),l=ir(l,l.next),Ho(o,e,t,n,s,r,0),Ho(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function rm(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Vf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(fm(c))}s.sort(om);for(let r=0;r<s.length;r++)t=am(s[r],t);return t}function om(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function am(i,e){let t=lm(i,e);if(!t)return e;let n=Xf(t,i);return ir(n,n.next),ir(t,t.next)}function lm(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(qr(i,t))return t;do{if(qr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=n&&p>r&&(r=p,o=t.x<t.next.x?t:t.next,p===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Hf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let p=Math.abs(s-t.y)/(n-t.x);Wo(t,i)&&(p<h||p===h&&(t.x>o.x||t.x===o.x&&cm(o,t)))&&(o=t,h=p)}t=t.next}while(t!==a);return o}function cm(i,e){return xn(i.prev,i,e.prev)<0&&xn(e.next,i,i.next)<0}function hm(i,e,t,n){let s=i;do s.z===0&&(s.z=oh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,um(s)}function um(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function oh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function fm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Hf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Mo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Hf(i,e,t,n,s,r,o,a)}function dm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!pm(i,e)&&(Wo(i,e)&&Wo(e,i)&&mm(i,e)&&(xn(i.prev,i,e.prev)||xn(i,e.prev,e))||qr(i,e)&&xn(i.prev,i,i.next)>0&&xn(e.prev,e,e.next)>0)}function xn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function qr(i,e){return i.x===e.x&&i.y===e.y}function Wf(i,e,t,n){let s=Ga(xn(i,e,t)),r=Ga(xn(i,e,n)),o=Ga(xn(t,n,i)),a=Ga(xn(t,n,e));return!!(s!==r&&o!==a||s===0&&ka(i,t,e)||r===0&&ka(i,n,e)||o===0&&ka(t,i,n)||a===0&&ka(t,e,n))}function ka(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ga(i){return i>0?1:i<0?-1:0}function pm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Wf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Wo(i,e){return xn(i.prev,i,i.next)<0?xn(i,e,i.next)>=0&&xn(i,i.prev,e)>=0:xn(i,e,i.prev)<0||xn(i,i.next,e)<0}function mm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Xf(i,e){let t=ah(i.i,i.x,i.y),n=ah(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Xu(i,e,t,n){let s=ah(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Xo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ah(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gm(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var lh=class{static triangulate(e,t,n=2){return em(e,t,n)}},Zi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];qu(e),Yu(n,e);let o=e.length;t.forEach(qu);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Yu(n,t[l]);let a=lh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function qu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Yu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var qo=class i extends kt{constructor(e=new ms([new Ye(.5,.5),new Ye(-.5,.5),new Ye(-.5,-.5),new Ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Rt(s,3)),this.setAttribute("uv",new Rt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,u=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:xm,w,y=!1,R,A,v,S;if(u){w=u.getSpacedPoints(h),y=!0,f=!1;let K=u.isCatmullRomCurve3?u.closed:!1;R=u.computeFrenetFrames(h,K),A=new H,v=new H,S=new H}f||(m=0,d=0,g=0,x=0);let I=a.extractPoints(c),L=I.shape,C=I.holes;if(!Zi.isClockWise(L)){L=L.reverse();for(let K=0,ce=C.length;K<ce;K++){let we=C[K];Zi.isClockWise(we)&&(C[K]=we.reverse())}}function X(K){let we=10000000000000001e-36,ve=K[0];for(let oe=1;oe<=K.length;oe++){let Fe=oe%K.length,Oe=K[Fe],We=Oe.x-ve.x,ke=Oe.y-ve.y,Je=We*We+ke*ke,B=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(ve.x),Math.abs(ve.y)),ct=we*B*B;if(Je<=ct){K.splice(Fe,1),oe--;continue}ve=Oe}}X(L),C.forEach(X);let b=C.length,O=L;for(let K=0;K<b;K++){let ce=C[K];L=L.concat(ce)}function G(K,ce,we){return ce||_t("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(ce,we)}let V=L.length;function Z(K,ce,we){let ve,oe,Fe,Oe=K.x-ce.x,We=K.y-ce.y,ke=we.x-K.x,Je=we.y-K.y,B=Oe*Oe+We*We,ct=Oe*Je-We*ke;if(Math.abs(ct)>Number.EPSILON){let ze=Math.sqrt(B),Xe=Math.sqrt(ke*ke+Je*Je),Re=ce.x-We/ze,$e=ce.y+Oe/ze,ee=we.x-Je/Xe,Ve=we.y+ke/Xe,P=((ee-Re)*Je-(Ve-$e)*ke)/(Oe*Je-We*ke);ve=Re+Oe*P-K.x,oe=$e+We*P-K.y;let _=ve*ve+oe*oe;if(_<=2)return new Ye(ve,oe);Fe=Math.sqrt(_/2)}else{let ze=!1;Oe>Number.EPSILON?ke>Number.EPSILON&&(ze=!0):Oe<-Number.EPSILON?ke<-Number.EPSILON&&(ze=!0):Math.sign(We)===Math.sign(Je)&&(ze=!0),ze?(ve=-We,oe=Oe,Fe=Math.sqrt(B)):(ve=Oe,oe=We,Fe=Math.sqrt(B/2))}return new Ye(ve/Fe,oe/Fe)}let j=[];for(let K=0,ce=O.length,we=ce-1,ve=K+1;K<ce;K++,we++,ve++)we===ce&&(we=0),ve===ce&&(ve=0),j[K]=Z(O[K],O[we],O[ve]);let W=[],J,ge=j.concat();for(let K=0,ce=b;K<ce;K++){let we=C[K];J=[];for(let ve=0,oe=we.length,Fe=oe-1,Oe=ve+1;ve<oe;ve++,Fe++,Oe++)Fe===oe&&(Fe=0),Oe===oe&&(Oe=0),J[ve]=Z(we[ve],we[Fe],we[Oe]);W.push(J),ge=ge.concat(J)}let Y;if(m===0)Y=Zi.triangulateShape(O,C);else{let K=[],ce=[];for(let we=0;we<m;we++){let ve=we/m,oe=d*Math.cos(ve*Math.PI/2),Fe=g*Math.sin(ve*Math.PI/2)+x;for(let Oe=0,We=O.length;Oe<We;Oe++){let ke=G(O[Oe],j[Oe],Fe);Ce(ke.x,ke.y,-oe),ve===0&&K.push(ke)}for(let Oe=0,We=b;Oe<We;Oe++){let ke=C[Oe];J=W[Oe];let Je=[];for(let B=0,ct=ke.length;B<ct;B++){let ze=G(ke[B],J[B],Fe);Ce(ze.x,ze.y,-oe),ve===0&&Je.push(ze)}ve===0&&ce.push(Je)}}Y=Zi.triangulateShape(K,ce)}let k=Y.length,re=g+x;for(let K=0;K<V;K++){let ce=f?G(L[K],ge[K],re):L[K];y?(v.copy(R.normals[0]).multiplyScalar(ce.x),A.copy(R.binormals[0]).multiplyScalar(ce.y),S.copy(w[0]).add(v).add(A),Ce(S.x,S.y,S.z)):Ce(ce.x,ce.y,0)}for(let K=1;K<=h;K++)for(let ce=0;ce<V;ce++){let we=f?G(L[ce],ge[ce],re):L[ce];y?(v.copy(R.normals[K]).multiplyScalar(we.x),A.copy(R.binormals[K]).multiplyScalar(we.y),S.copy(w[K]).add(v).add(A),Ce(S.x,S.y,S.z)):Ce(we.x,we.y,p/h*K)}for(let K=m-1;K>=0;K--){let ce=K/m,we=d*Math.cos(ce*Math.PI/2),ve=g*Math.sin(ce*Math.PI/2)+x;for(let oe=0,Fe=O.length;oe<Fe;oe++){let Oe=G(O[oe],j[oe],ve);Ce(Oe.x,Oe.y,p+we)}for(let oe=0,Fe=C.length;oe<Fe;oe++){let Oe=C[oe];J=W[oe];for(let We=0,ke=Oe.length;We<ke;We++){let Je=G(Oe[We],J[We],ve);y?Ce(Je.x,Je.y+w[h-1].y,w[h-1].x+we):Ce(Je.x,Je.y,p+we)}}}ue(),fe();function ue(){let K=s.length/3;if(f){let ce=0,we=V*ce;for(let ve=0;ve<k;ve++){let oe=Y[ve];de(oe[2]+we,oe[1]+we,oe[0]+we)}ce=h+m*2,we=V*ce;for(let ve=0;ve<k;ve++){let oe=Y[ve];de(oe[0]+we,oe[1]+we,oe[2]+we)}}else{for(let ce=0;ce<k;ce++){let we=Y[ce];de(we[2],we[1],we[0])}for(let ce=0;ce<k;ce++){let we=Y[ce];de(we[0]+V*h,we[1]+V*h,we[2]+V*h)}}n.addGroup(K,s.length/3-K,0)}function fe(){let K=s.length/3,ce=0;xe(O,ce),ce+=O.length;for(let we=0,ve=C.length;we<ve;we++){let oe=C[we];xe(oe,ce),ce+=oe.length}n.addGroup(K,s.length/3-K,1)}function xe(K,ce){let we=K.length;for(;--we>=0;){let ve=we,oe=we-1;oe<0&&(oe=K.length-1);for(let Fe=0,Oe=h+m*2;Fe<Oe;Fe++){let We=V*Fe,ke=V*(Fe+1),Je=ce+ve+We,B=ce+oe+We,ct=ce+oe+ke,ze=ce+ve+ke;Ee(Je,B,ct,ze)}}}function Ce(K,ce,we){l.push(K),l.push(ce),l.push(we)}function de(K,ce,we){_e(K),_e(ce),_e(we);let ve=s.length/3,oe=M.generateTopUV(n,s,ve-3,ve-2,ve-1);Ne(oe[0]),Ne(oe[1]),Ne(oe[2])}function Ee(K,ce,we,ve){_e(K),_e(ce),_e(ve),_e(ce),_e(we),_e(ve);let oe=s.length/3,Fe=M.generateSideWallUV(n,s,oe-6,oe-3,oe-2,oe-1);Ne(Fe[0]),Ne(Fe[1]),Ne(Fe[3]),Ne(Fe[1]),Ne(Fe[2]),Ne(Fe[3])}function _e(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function Ne(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return vm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new dl[s.type]().fromJSON(s)),new i(n,e.options)}},xm={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ye(r,o),new Ye(a,l),new Ye(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],p=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],u=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ye(o,1-l),new Ye(c,1-p),new Ye(f,1-g),new Ye(x,1-u)]:[new Ye(a,1-l),new Ye(h,1-p),new Ye(d,1-g),new Ye(m,1-u)]}};function vm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var $i=class i extends kt{constructor(e=[new Ye(0,-.5),new Ye(.5,0),new Ye(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Et(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,p=new H,f=new Ye,d=new H,g=new H,x=new H,m=0,u=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,u=e[M+1].y-e[M].y,d.x=u*1,d.y=-m,d.z=u*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[M+1].x-e[M].x,u=e[M+1].y-e[M].y,d.x=u*1,d.y=-m,d.z=u*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let M=0;M<=t;M++){let w=n+M*h*s,y=Math.sin(w),R=Math.cos(w);for(let A=0;A<=e.length-1;A++){p.x=e[A].x*y,p.y=e[A].y,p.z=e[A].x*R,o.push(p.x,p.y,p.z),f.x=M/t,f.y=A/(e.length-1),a.push(f.x,f.y);let v=l[3*A+0]*y,S=l[3*A+1],I=l[3*A+0]*R;c.push(v,S,I)}}for(let M=0;M<t;M++)for(let w=0;w<e.length-1;w++){let y=w+M*e.length,R=y,A=y+e.length,v=y+e.length+1,S=y+1;r.push(R,A,S),r.push(v,S,A)}this.setIndex(r),this.setAttribute("position",new Rt(o,3)),this.setAttribute("uv",new Rt(a,2)),this.setAttribute("normal",new Rt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var An=class i extends kt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,p=e/a,f=t/l,d=[],g=[],x=[],m=[];for(let u=0;u<h;u++){let M=u*f-o;for(let w=0;w<c;w++){let y=w*p-r;g.push(y,-M,0),x.push(0,0,1),m.push(w/a),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let M=0;M<a;M++){let w=M+c*u,y=M+c*(u+1),R=M+1+c*(u+1),A=M+1+c*u;d.push(w,y,A),d.push(y,R,A)}this.setIndex(d),this.setAttribute("position",new Rt(g,3)),this.setAttribute("normal",new Rt(x,3)),this.setAttribute("uv",new Rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Yo=class i extends kt{constructor(e=new ms([new Ye(0,.5),new Ye(-.5,-.5),new Ye(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Rt(s,3)),this.setAttribute("normal",new Rt(r,3)),this.setAttribute("uv",new Rt(o,2));function c(h){let p=s.length/3,f=h.extractPoints(t),d=f.shape,g=f.holes;Zi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,u=g.length;m<u;m++){let M=g[m];Zi.isClockWise(M)===!0&&(g[m]=M.reverse())}let x=Zi.triangulateShape(d,g);for(let m=0,u=g.length;m<u;m++){let M=g[m];d=d.concat(M)}for(let m=0,u=d.length;m<u;m++){let M=d[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,u=x.length;m<u;m++){let M=x[m],w=M[0]+p,y=M[1]+p,R=M[2]+p;n.push(w,y,R),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return _m(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function _m(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Zo=class i extends kt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],p=new H,f=new H,d=[],g=[],x=[],m=[];for(let u=0;u<=n;u++){let M=[],w=u/n,y=o+w*a,R=e*Math.cos(y),A=Math.sqrt(e*e-R*R),v=0;u===0&&o===0?v=.5/t:u===n&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let I=S/t,L=s+I*r;p.x=-A*Math.cos(L),p.y=R,p.z=A*Math.sin(L),g.push(p.x,p.y,p.z),f.copy(p).normalize(),x.push(f.x,f.y,f.z),m.push(I+v,1-w),M.push(c++)}h.push(M)}for(let u=0;u<n;u++)for(let M=0;M<t;M++){let w=h[u][M+1],y=h[u][M],R=h[u+1][M],A=h[u+1][M+1];(u!==0||o>0)&&d.push(w,y,A),(u!==n-1||l<Math.PI)&&d.push(y,R,A)}this.setIndex(d),this.setAttribute("position",new Rt(g,3)),this.setAttribute("normal",new Rt(x,3)),this.setAttribute("uv",new Rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var jn=class i extends kt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],p=[],f=new H,d=new H,g=new H;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let u=0;u<=s;u++){let M=u/s*r;d.x=(e+t*Math.cos(m))*Math.cos(M),d.y=(e+t*Math.cos(m))*Math.sin(M),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(M),f.y=e*Math.sin(M),g.subVectors(d,f).normalize(),h.push(g.x,g.y,g.z),p.push(u/s),p.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let u=(s+1)*x+m-1,M=(s+1)*(x-1)+m-1,w=(s+1)*(x-1)+m,y=(s+1)*x+m;l.push(u,M,y),l.push(M,w,y)}this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var sr=class i extends kt{constructor(e=new ko(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,l=new H,c=new Ye,h=new H,p=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Rt(p,3)),this.setAttribute("normal",new Rt(f,3)),this.setAttribute("uv",new Rt(d,2));function x(){for(let w=0;w<t;w++)m(w);m(r===!1?t:0),M(),u()}function m(w){h=e.getPointAt(w/t,h);let y=o.normals[w],R=o.binormals[w];for(let A=0;A<=s;A++){let v=A/s*Math.PI*2,S=Math.sin(v),I=-Math.cos(v);l.x=I*y.x+S*R.x,l.y=I*y.y+S*R.y,l.z=I*y.z+S*R.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,p.push(a.x,a.y,a.z)}}function u(){for(let w=1;w<=t;w++)for(let y=1;y<=s;y++){let R=(s+1)*(w-1)+(y-1),A=(s+1)*w+(y-1),v=(s+1)*w+y,S=(s+1)*(w-1)+y;g.push(R,A,S),g.push(A,v,S)}}function M(){for(let w=0;w<=t;w++)for(let y=0;y<=s;y++)c.x=w/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new dl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ur(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Zu(s))s.isRenderTargetTexture?(mt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Zu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Zn(i){let e={};for(let t=0;t<i.length;t++){let n=ur(i[t]);for(let s in n)e[s]=n[s]}return e}function Zu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ym(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Xh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ut.workingColorSpace}var qf={clone:ur,merge:Zn},Mm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends ds{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mm,this.fragmentShader=Sm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=ym(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ut().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Mt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new on().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ml=class extends vn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ln=class extends ds{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ns=class extends ln{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ye(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Qs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Qs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var gl=class extends ds{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xl=class extends ds{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Rr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Va(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Us=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vl=class extends Us{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ih,endingEnd:ih}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case sh:r=e,a=2*t-n;break;case rh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sh:o=e,l=2*n-t;break;case rh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,u=-f*m+2*f*x-f*g,M=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,w=(-1-d)*m+(1.5+d)*x+.5*g,y=d*m-d*x;for(let R=0;R!==a;++R)r[R]=u*o[h+R]+M*o[c+R]+w*o[l+R]+y*o[p+R];return r}},_l=class extends Us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),p=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*p+o[l+f]*h;return r}},yl=class extends Us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ml=class extends Us{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,p=this.outTangents;if(!h||!p){let g=(n-t)/(s-t),x=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*g;return r}let f=a*2,d=e-1;for(let g=0;g!==a;++g){let x=o[c+g],m=o[l+g],u=d*f+g*2,M=p[u],w=p[u+1],y=e*f+g*2,R=h[y],A=h[y+1],v=wm(n,t,M,R,s);r[g]=Yf(v,x,w,A,m)}return r}};function Yf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function bm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function wm(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Yf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=bm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var pi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Rr(t,this.TimeBufferType),this.values=Rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Rr(e.times,Array),values:Rr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Va(e.settings)&&(n.settings={inTangents:Rr(e.settings.inTangents,Array),outTangents:Rr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ml(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ao:t=this.InterpolantFactoryMethodDiscrete;break;case il:t=this.InterpolantFactoryMethodLinear;break;case Xa:t=this.InterpolantFactoryMethodSmooth;break;case nh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return mt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ao;case this.InterpolantFactoryMethodLinear:return il;case this.InterpolantFactoryMethodSmooth:return Xa;case this.InterpolantFactoryMethodBezier:return nh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Va(this.settings)&&(Ju(this.settings.inTangents,e),Ju(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Va(this.settings)&&($u(this.settings.inTangents,e),$u(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(_t("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(_t("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){_t("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){_t("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&hp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){_t("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let p=a*n,f=p-n,d=p+n;for(let g=0;g!==n;++g){let x=t[p+g];if(x!==t[f+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let p=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[p+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Va(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ju(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function $u(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=il;var Fs=class extends pi{constructor(e,t,n){super(e,t,n)}};Fs.prototype.ValueTypeName="bool";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=Ao;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}};Sl.prototype.ValueTypeName="color";var bl=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}};bl.prototype.ValueTypeName="number";var wl=class extends Us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)kn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Jo=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new wl(this.times,this.values,this.getValueSize(),e)}};Jo.prototype.ValueTypeName="quaternion";Jo.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends pi{constructor(e,t,n){super(e,t,n)}};Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=Ao;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}};Tl.prototype.ValueTypeName="vector";var Ya={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Ku(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Ku(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ku(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Al=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,f=c.length;p<f;p+=2){let d=c[p],g=c[p+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zf=new Al,Yr=class{constructor(e){this.manager=e!==void 0?e:Zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Yr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pr=new WeakMap,El=class extends Yr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ya.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let p=Pr.get(o);p===void 0&&(p=[],Pr.set(o,p)),p.push({onLoad:t,onError:s})}return o}let a=Fr("img");function l(){h(),t&&t(this);let p=Pr.get(this)||[];for(let f=0;f<p.length;f++){let d=p[f];d.onLoad&&d.onLoad(this)}Pr.delete(this),r.manager.itemEnd(e)}function c(p){h(),s&&s(p),Ya.remove(`image:${e}`);let f=Pr.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(p)}Pr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ya.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Bs=class extends Yr{constructor(e){super(e)}load(e,t,n,s){let r=new Yn,o=new El(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Zr=class extends Vn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},$o=class extends Zr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ut(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},th=new on,ju=new H,Qu=new H,Ko=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new on,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Is,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ju.setFromMatrixPosition(e.matrixWorld),t.position.copy(ju),Qu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){th.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(th,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ur||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(th)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ha=new H,Wa=new kn,qi=new H,rr=class extends Vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new on,this.projectionMatrix=new on,this.projectionMatrixInverse=new on,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ha,Wa,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Wa,qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ha,Wa,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Wa,qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Es=new H,ef=new Ye,tf=new Ye,qn=class extends rr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Br*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(So*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Br*2*Math.atan(Math.tan(So*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Es.x,Es.y).multiplyScalar(-e/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Es.x,Es.y).multiplyScalar(-e/Es.z)}getViewSize(e,t){return this.getViewBounds(e,ef,tf),t.subVectors(tf,ef)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(So*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ch=class extends Ko{constructor(){super(new qn(90,1,.5,500)),this.isPointLightShadow=!0}},jo=class extends Zr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ch}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},or=class extends rr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hh=class extends Ko{constructor(){super(new or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jr=class extends Zr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vn.DEFAULT_UP),this.updateMatrix(),this.target=new Vn,this.shadow=new hh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ir=-90,Lr=1,$r=class extends Vn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qn(Ir,Lr,e,t);s.layers=this.layers,this.add(s);let r=new qn(Ir,Lr,e,t);r.layers=this.layers,this.add(r);let o=new qn(Ir,Lr,e,t);o.layers=this.layers,this.add(o);let a=new qn(Ir,Lr,e,t);a.layers=this.layers,this.add(a);let l=new qn(Ir,Lr,e,t);l.layers=this.layers,this.add(l);let c=new qn(Ir,Lr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===bi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Cl=class extends qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var qh="\\[\\]\\.:\\/",Tm=new RegExp("["+qh+"]","g"),Yh="[^"+qh+"]",Am="[^"+qh.replace("\\.","")+"]",Em=/((?:WC+[\/:])*)/.source.replace("WC",Yh),Cm=/(WCOD+)?/.source.replace("WCOD",Am),Rm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),Pm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),Im=new RegExp("^"+Em+Cm+Rm+Pm+"$"),Lm=["material","materials","bones","map"],uh=class{constructor(e,t,n){let s=n||dn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Tm,"")}static parseTrackName(e){let t=Im.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Lm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){mt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){_t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){_t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){_t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){_t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){_t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;_t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dn.Composite=uh;dn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dn.prototype.GetterByBindingType=[dn.prototype._getValue_direct,dn.prototype._getValue_array,dn.prototype._getValue_arrayElement,dn.prototype._getValue_toArray];dn.prototype.SetterByBindingTypeAndVersioning=[[dn.prototype._setValue_direct,dn.prototype._setValue_direct_setNeedsUpdate,dn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_array,dn.prototype._setValue_array_setNeedsUpdate,dn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_arrayElement,dn.prototype._setValue_arrayElement_setNeedsUpdate,dn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_fromArray,dn.prototype._setValue_fromArray_setNeedsUpdate,dn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var L_=new Float32Array(1);var nf=new on,Qo=class{constructor(e,t,n=0,s=1/0){this.ray=new Vr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):_t("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return nf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nf),this}intersectObject(e,t=!0,n=[]){return fh(e,this,n,t),n.sort(sf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)fh(e[s],this,n,t);return n.sort(sf),n}};function sf(i,e){return i.distance-e.distance}function fh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)fh(r[o],e,t,!0)}}var dh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Zh(i,e,t,n){let s=Dm(n);switch(t){case Lh:return i*e;case Nh:return i*e/s.components*s.byteLength;case Nl:return i*e/s.components*s.byteLength;case Gs:return i*e*2/s.components*s.byteLength;case Ul:return i*e*2/s.components*s.byteLength;case Dh:return i*e*3/s.components*s.byteLength;case vi:return i*e*4/s.components*s.byteLength;case Fl:return i*e*4/s.components*s.byteLength;case na:case ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bl:case kl:return Math.max(i,16)*Math.max(e,8)/4;case Ol:case zl:return Math.max(i,8)*Math.max(e,8)/2;case Gl:case Vl:case Wl:case Xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Hl:case oa:case ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case jl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ic:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case sc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case oc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ac:case lc:case cc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case hc:case uc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case aa:case fc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dm(i){switch(i){case ii:case Ch:return{byteLength:1,components:1};case eo:case Rh:case xi:return{byteLength:2,components:1};case Ll:case Dl:return{byteLength:2,components:4};case Bi:case Il:case zi:return{byteLength:4,components:1};case Ph:case Ih:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?mt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function gd(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function zm(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,p=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,l,c){let h=l.array,p=l.updateRanges;if(i.bindBuffer(c,a),p.length===0)i.bufferSubData(c,0,h);else{p.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<p.length;d++){let g=p[f],x=p[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,p[f]=x)}p.length=f+1;for(let d=0,g=p.length;d<g;d++){let x=p[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Jm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Qm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,e0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,o0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,a0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,l0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,c0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,h0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,f0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m0="gl_FragColor = linearToOutputTexel( gl_FragColor );",g0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,x0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,v0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,y0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,S0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,w0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,T0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,A0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,E0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,C0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,I0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,L0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,N0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,U0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,F0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,O0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,B0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,z0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,k0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,V0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,J0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Q0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ng=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,sg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_g=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,wg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ag=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ig=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ng=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,qg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Yg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Zg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Qg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ex=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ix=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,sx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ox=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ax=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,hx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ux=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,px=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,xx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,vx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Pt={alphahash_fragment:km,alphahash_pars_fragment:Gm,alphamap_fragment:Vm,alphamap_pars_fragment:Hm,alphatest_fragment:Wm,alphatest_pars_fragment:Xm,aomap_fragment:qm,aomap_pars_fragment:Ym,batching_pars_vertex:Zm,batching_vertex:Jm,begin_vertex:$m,beginnormal_vertex:Km,bsdfs:jm,iridescence_fragment:Qm,bumpmap_pars_fragment:e0,clipping_planes_fragment:t0,clipping_planes_pars_fragment:n0,clipping_planes_pars_vertex:i0,clipping_planes_vertex:s0,color_fragment:r0,color_pars_fragment:o0,color_pars_vertex:a0,color_vertex:l0,common:c0,defaultnormal_vertex:h0,displacementmap_pars_vertex:u0,displacementmap_vertex:f0,emissivemap_fragment:d0,emissivemap_pars_fragment:p0,colorspace_fragment:m0,colorspace_pars_fragment:g0,envmap_fragment:x0,envmap_common_pars_fragment:v0,envmap_pars_fragment:_0,envmap_pars_vertex:y0,envmap_physical_pars_fragment:I0,envmap_vertex:M0,fog_vertex:S0,fog_pars_vertex:b0,fog_fragment:w0,fog_pars_fragment:T0,gradientmap_pars_fragment:A0,lightmap_pars_fragment:E0,lights_lambert_fragment:C0,lights_lambert_pars_fragment:R0,lights_pars_begin:P0,lights_toon_fragment:L0,lights_toon_pars_fragment:D0,lights_phong_fragment:N0,lights_phong_pars_fragment:U0,lights_physical_fragment:F0,lights_physical_pars_fragment:O0,lights_fragment_begin:B0,lights_fragment_maps:z0,lights_fragment_end:k0,lightprobes_pars_fragment:G0,logdepthbuf_fragment:V0,logdepthbuf_pars_fragment:H0,logdepthbuf_pars_vertex:W0,logdepthbuf_vertex:X0,map_fragment:q0,map_pars_fragment:Y0,map_particle_fragment:Z0,map_particle_pars_fragment:J0,metalnessmap_fragment:$0,metalnessmap_pars_fragment:K0,morphinstance_vertex:j0,morphcolor_vertex:Q0,morphnormal_vertex:eg,morphtarget_pars_vertex:tg,morphtarget_vertex:ng,normal_fragment_begin:ig,normal_fragment_maps:sg,normal_pars_fragment:rg,normal_pars_vertex:og,normal_vertex:ag,normalmap_pars_fragment:lg,clearcoat_normal_fragment_begin:cg,clearcoat_normal_fragment_maps:hg,clearcoat_pars_fragment:ug,iridescence_pars_fragment:fg,opaque_fragment:dg,packing:pg,premultiplied_alpha_fragment:mg,project_vertex:gg,dithering_fragment:xg,dithering_pars_fragment:vg,roughnessmap_fragment:_g,roughnessmap_pars_fragment:yg,shadowmap_pars_fragment:Mg,shadowmap_pars_vertex:Sg,shadowmap_vertex:bg,shadowmask_pars_fragment:wg,skinbase_vertex:Tg,skinning_pars_vertex:Ag,skinning_vertex:Eg,skinnormal_vertex:Cg,specularmap_fragment:Rg,specularmap_pars_fragment:Pg,tonemapping_fragment:Ig,tonemapping_pars_fragment:Lg,transmission_fragment:Dg,transmission_pars_fragment:Ng,uv_pars_fragment:Ug,uv_pars_vertex:Fg,uv_vertex:Og,worldpos_vertex:Bg,background_vert:zg,background_frag:kg,backgroundCube_vert:Gg,backgroundCube_frag:Vg,cube_vert:Hg,cube_frag:Wg,depth_vert:Xg,depth_frag:qg,distance_vert:Yg,distance_frag:Zg,equirect_vert:Jg,equirect_frag:$g,linedashed_vert:Kg,linedashed_frag:jg,meshbasic_vert:Qg,meshbasic_frag:ex,meshlambert_vert:tx,meshlambert_frag:nx,meshmatcap_vert:ix,meshmatcap_frag:sx,meshnormal_vert:rx,meshnormal_frag:ox,meshphong_vert:ax,meshphong_frag:lx,meshphysical_vert:cx,meshphysical_frag:hx,meshtoon_vert:ux,meshtoon_frag:fx,points_vert:dx,points_frag:px,shadow_vert:mx,shadow_frag:gx,sprite_vert:xx,sprite_frag:vx},rt={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},Qi={basic:{uniforms:Zn([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:Pt.meshbasic_vert,fragmentShader:Pt.meshbasic_frag},lambert:{uniforms:Zn([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new ut(0)},envMapIntensity:{value:1}}]),vertexShader:Pt.meshlambert_vert,fragmentShader:Pt.meshlambert_frag},phong:{uniforms:Zn([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphong_vert,fragmentShader:Pt.meshphong_frag},standard:{uniforms:Zn([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag},toon:{uniforms:Zn([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new ut(0)}}]),vertexShader:Pt.meshtoon_vert,fragmentShader:Pt.meshtoon_frag},matcap:{uniforms:Zn([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:Pt.meshmatcap_vert,fragmentShader:Pt.meshmatcap_frag},points:{uniforms:Zn([rt.points,rt.fog]),vertexShader:Pt.points_vert,fragmentShader:Pt.points_frag},dashed:{uniforms:Zn([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pt.linedashed_vert,fragmentShader:Pt.linedashed_frag},depth:{uniforms:Zn([rt.common,rt.displacementmap]),vertexShader:Pt.depth_vert,fragmentShader:Pt.depth_frag},normal:{uniforms:Zn([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:Pt.meshnormal_vert,fragmentShader:Pt.meshnormal_frag},sprite:{uniforms:Zn([rt.sprite,rt.fog]),vertexShader:Pt.sprite_vert,fragmentShader:Pt.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pt.background_vert,fragmentShader:Pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:Pt.backgroundCube_vert,fragmentShader:Pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pt.cube_vert,fragmentShader:Pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pt.equirect_vert,fragmentShader:Pt.equirect_frag},distance:{uniforms:Zn([rt.common,rt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pt.distance_vert,fragmentShader:Pt.distance_frag},shadow:{uniforms:Zn([rt.lights,rt.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:Pt.shadow_vert,fragmentShader:Pt.shadow_frag}};Qi.physical={uniforms:Zn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag};var mc={r:0,b:0,g:0},_x=new on,xd=new Mt;xd.set(-1,0,0,0,1,0,0,0,1);function yx(i,e,t,n,s,r){let o=new ut(0),a=s===!0?0:1,l,c,h=null,p=0,f=null;function d(M){let w=M.isScene===!0?M.background:null;if(w&&w.isTexture){let y=M.backgroundBlurriness>0;w=e.get(w,y)}return w}function g(M){let w=!1,y=d(M);y===null?m(o,a):y&&y.isColor&&(m(y,1),w=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(M,w){let y=d(w);y&&y.isCubeTexture?(c===void 0&&(c=new St(new Oi(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:ur(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_x.makeRotationFromEuler(w.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xd),c.material.toneMapped=Ut.getTransfer(y.colorSpace)!==Xt,(h!==y||p!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,p=y.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new St(new An(2,2),new vn({name:"BackgroundMaterial",uniforms:ur(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Ut.getTransfer(y.colorSpace)!==Xt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||p!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,p=y.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,w){M.getRGB(mc,Xh(i)),t.buffers.color.setClear(mc.r,mc.g,mc.b,w,r)}function u(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,w=1){o.set(M),a=w,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,m(o,a)},render:g,addToRenderList:x,dispose:u}}function Mx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(C,D,X,b,O){let G=!1,V=p(C,b,X,D);r!==V&&(r=V,c(r.object)),G=d(C,b,X,O),G&&g(C,b,X,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,y(C,D,X,b),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function p(C,D,X,b){let O=b.wireframe===!0,G=n[D.id];G===void 0&&(G={},n[D.id]=G);let V=C.isInstancedMesh===!0?C.id:0,Z=G[V];Z===void 0&&(Z={},G[V]=Z);let j=Z[X.id];j===void 0&&(j={},Z[X.id]=j);let W=j[O];return W===void 0&&(W=f(l()),j[O]=W),W}function f(C){let D=[],X=[],b=[];for(let O=0;O<t;O++)D[O]=0,X[O]=0,b[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:X,attributeDivisors:b,object:C,attributes:{},index:null}}function d(C,D,X,b){let O=r.attributes,G=D.attributes,V=0,Z=X.getAttributes();for(let j in Z)if(Z[j].location>=0){let J=O[j],ge=G[j];if(ge===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&(ge=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&(ge=C.instanceColor)),J===void 0||J.attribute!==ge||ge&&J.data!==ge.data)return!0;V++}return r.attributesNum!==V||r.index!==b}function g(C,D,X,b){let O={},G=D.attributes,V=0,Z=X.getAttributes();for(let j in Z)if(Z[j].location>=0){let J=G[j];J===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&(J=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&(J=C.instanceColor));let ge={};ge.attribute=J,J&&J.data&&(ge.data=J.data),O[j]=ge,V++}r.attributes=O,r.attributesNum=V,r.index=b}function x(){let C=r.newAttributes;for(let D=0,X=C.length;D<X;D++)C[D]=0}function m(C){u(C,0)}function u(C,D){let X=r.newAttributes,b=r.enabledAttributes,O=r.attributeDivisors;X[C]=1,b[C]===0&&(i.enableVertexAttribArray(C),b[C]=1),O[C]!==D&&(i.vertexAttribDivisor(C,D),O[C]=D)}function M(){let C=r.newAttributes,D=r.enabledAttributes;for(let X=0,b=D.length;X<b;X++)D[X]!==C[X]&&(i.disableVertexAttribArray(X),D[X]=0)}function w(C,D,X,b,O,G,V){V===!0?i.vertexAttribIPointer(C,D,X,O,G):i.vertexAttribPointer(C,D,X,b,O,G)}function y(C,D,X,b){x();let O=b.attributes,G=X.getAttributes(),V=D.defaultAttributeValues;for(let Z in G){let j=G[Z];if(j.location>=0){let W=O[Z];if(W===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(W=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(W=C.instanceColor)),W!==void 0){let J=W.normalized,ge=W.itemSize,Y=e.get(W);if(Y===void 0)continue;let k=Y.buffer,re=Y.type,ue=Y.bytesPerElement,fe=re===i.INT||re===i.UNSIGNED_INT||W.gpuType===Il;if(W.isInterleavedBufferAttribute){let xe=W.data,Ce=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,de=W.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Ee=0;Ee<j.locationSize;Ee++)u(j.location+Ee,xe.meshPerAttribute);C.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Ee=0;Ee<j.locationSize;Ee++)m(j.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,k);for(let Ee=0;Ee<j.locationSize;Ee++)w(j.location+Ee,ge/j.locationSize,re,J,Ce*ue,(de+ge/j.locationSize*Ee)*ue,fe)}else{if(W.isInstancedBufferAttribute){for(let xe=0;xe<j.locationSize;xe++)u(j.location+xe,W.meshPerAttribute);C.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let xe=0;xe<j.locationSize;xe++)m(j.location+xe);i.bindBuffer(i.ARRAY_BUFFER,k);for(let xe=0;xe<j.locationSize;xe++)w(j.location+xe,ge/j.locationSize,re,J,ge*ue,ge/j.locationSize*xe*ue,fe)}}else if(V!==void 0){let J=V[Z];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(j.location,J);break;case 3:i.vertexAttrib3fv(j.location,J);break;case 4:i.vertexAttrib4fv(j.location,J);break;default:i.vertexAttrib1fv(j.location,J)}}}}M()}function R(){I();for(let C in n){let D=n[C];for(let X in D){let b=D[X];for(let O in b){let G=b[O];for(let V in G)h(G[V].object),delete G[V];delete b[O]}}delete n[C]}}function A(C){if(n[C.id]===void 0)return;let D=n[C.id];for(let X in D){let b=D[X];for(let O in b){let G=b[O];for(let V in G)h(G[V].object),delete G[V];delete b[O]}}delete n[C.id]}function v(C){for(let D in n){let X=n[D];for(let b in X){let O=X[b];if(O[C.id]===void 0)continue;let G=O[C.id];for(let V in G)h(G[V].object),delete G[V];delete O[C.id]}}}function S(C){for(let D in n){let X=n[D],b=C.isInstancedMesh===!0?C.id:0,O=X[b];if(O!==void 0){for(let G in O){let V=O[G];for(let Z in V)h(V[Z].object),delete V[Z];delete O[G]}delete X[b],Object.keys(X).length===0&&delete n[D]}}}function I(){L(),o=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:L,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function Sx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function bx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==vi&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let S=v===xi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==ii&&v!==zi&&!S&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(mt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&mt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&mt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:y,maxSamples:R,samples:A}}function wx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new $n,a=new Mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let d=p.length!==0||f||n!==0||s;return s=f,n=p.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){t=h(p,f,0)},this.setState=function(p,f,d){let g=p.clippingPlanes,x=p.clipIntersection,m=p.clipShadows,u=i.get(p);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,w=M*4,y=u.clippingState||null;l.value=y,y=h(g,f,w,d);for(let R=0;R!==w;++R)y[R]=t[R];u.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,f,d,g){let x=p!==null?p.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let u=d+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<u)&&(m=new Float32Array(u));for(let w=0,y=d;w!==x;++w,y+=4)o.copy(p[w]).applyMatrix4(M,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var ua=class extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new No(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Oi(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qn,blending:ar});r.uniforms.tEquirect.value=t;let o=new St(s,r),a=t.minFilter;return t.minFilter===gi&&(t.minFilter=Kn),new $r(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Jf=256,Tx=3,Ax=20,vd=256,_d=16,Ex=3,Cx=new H,Rx=new ut,xc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new $r(1,10,null),this._boxMesh=new St(new Oi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Cx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Rx));let m=new $r(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Jf,Gh(e))}_fromTexture(e,t){e.mapping===cr||e.mapping===Qr?this._setSize(e.image.length===0?Jf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=$f(e,!1,!1),n=Math.log2(e)-Tx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$f(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===cr||e.mapping===Qr?(this._cubemapMaterial===null&&(this._cubemapMaterial=jf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Px(),this._integrationMaterial=Ix());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/_d);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Ex)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(vd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Lx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function $f(i,e,t){return new ua(i,{minFilter:gi,generateMipmaps:e,type:xi,colorSpace:Eo,depthBuffer:t})}function fa(i,e,t){return new vn({name:i,uniforms:e,vertexShader:Pt.cube_vert,fragmentShader:t,side:Qn,blending:ar,depthTest:!1,depthWrite:!1})}function Px(){return fa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ix(){return fa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_d}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Lx(){return fa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ax}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Kf(){return fa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function jf(){return fa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Dx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===ks||d===Rl)if(e.has(f)){let g=e.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let x=new ua(g.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===ks||d===Rl,x=d===cr||d===Qr;if(g||x){let m=t.get(f),u=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==u)return n===null&&(n=new xc(i)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let M=f.image;return g&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new xc(i)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===ks?f.mapping=cr:d===Rl&&(f.mapping=Qr),f}function l(f){let d=0,g=6;for(let x=0;x<g;x++)f[x]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Nx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Qs("WebGLRenderer: "+n+" extension not supported."),s}}}function Ux(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let x=r.get(g);x&&(e.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(g){let x=g.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function p(g){let x=g.index,m=g.attributes.position,u=0;if(m===void 0)return;let M=x!==null?x.array.length:m.array.length/3-1,w=m.count>=65535?Do:Lo,y=new w(Math.ceil(M/3)*6,1),R=y.array;if(x!==null){let v=x.array;u=x.version;for(let S=0,I=0;S<M;S+=3){let L=v[S+0],C=v[S+1],D=v[S+2];R[I++]=L,R[I++]=C,R[I++]=C,R[I++]=D,R[I++]=D,R[I++]=L}}else{u=m.version;for(let v=0,S=0;v<M;v+=3){let I=v+0,L=v+1,C=v+2;R[S++]=I,R[S++]=L,R[S++]=L,R[S++]=C,R[S++]=C,R[S++]=I}}y.version=u;let A=r.get(g);A&&e.remove(A),r.set(g,y)}function f(g){let x=r.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&p(g)}else p(g);return r.get(g)}function d(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Fx(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,f){i.drawElements(n,f,r,p*o),t.update(f,n,1)}function c(p,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,p*o,d),t.update(f,n,d))}function h(p,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ox(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:_t("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Bx(i,e,t){let n=new WeakMap,s=new Ht;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==p){let I=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let y=a.attributes.position.count*w,R=1;y>e.maxTextureSize&&(R=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*R*4*p),v=new Po(A,y,R,p);v.type=zi,v.needsUpdate=!0;let S=w*4;for(let L=0;L<p;L++){let C=m[L],D=u[L],X=M[L],b=y*R*4*L;for(let O=0;O<C.count;O++){let G=O*S;d===!0&&(s.fromBufferAttribute(C,O),A[b+G+0]=s.x,A[b+G+1]=s.y,A[b+G+2]=s.z,A[b+G+3]=0),g===!0&&(s.fromBufferAttribute(D,O),A[b+G+4]=s.x,A[b+G+5]=s.y,A[b+G+6]=s.z,A[b+G+7]=0),x===!0&&(s.fromBufferAttribute(X,O),A[b+G+8]=s.x,A[b+G+9]=s.y,A[b+G+10]=s.z,A[b+G+11]=X.itemSize===4?s.w:1)}}f={count:p,texture:v,size:new Ye(y,R)},n.set(a,f),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function zx(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,p=c.geometry,f=e.get(c,p);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var kx={[yh]:"LINEAR_TONE_MAPPING",[Mh]:"REINHARD_TONE_MAPPING",[Sh]:"CINEON_TONE_MAPPING",[bh]:"ACES_FILMIC_TONE_MAPPING",[Th]:"AGX_TONE_MAPPING",[Ah]:"NEUTRAL_TONE_MAPPING",[wh]:"CUSTOM_TONE_MAPPING"};function Gx(i,e,t,n,s,r){let o=new Gn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new kt;h.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Rt([0,2,0,0,2,0],2));let p=new ml({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new St(h,p),d=new or(-1,1,1,-1,0,1),g=null,x=null,m=!1,u,M=null,w=[],y=!1;this.setSize=function(R,A){o.setSize(R,A),a!==null&&a.setSize(R,A),l!==null&&l.setSize(R,A);for(let v=0;v<w.length;v++){let S=w[v];S.setSize&&S.setSize(R,A)}},this.setEffects=function(R){w=R,y=w.length>0&&w[0].isRenderPass===!0;let A=o.width,v=o.height;w.length>0&&a===null&&(a=new Gn(A,v,{type:xi,depthBuffer:!1,stencilBuffer:!1}),l=new Gn(A,v,{type:xi,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&w.some(I=>I.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new ps(A,v),r===!0&&(c.format=gs,c.type=hr)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let I=0;I<w.length;I++){let L=w[I];L.setSize&&L.setSize(A,v),S&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(R,A){if(m||R.toneMapping===Ki&&w.length===0)return!1;if(M=A,A!==null){let v=A.width,S=A.height;(o.width!==v||o.height!==S)&&this.setSize(v,S)}return y===!1&&R.setRenderTarget(o),u=R.toneMapping,R.toneMapping=Ki,!0},this.hasRenderPass=function(){return y},this.end=function(R,A){R.toneMapping=u,m=!0;let v=o,S=a;for(let I=0;I<w.length;I++){let L=w[I];L.enabled!==!1&&(L.render(R,S,v,A),L.needsSwap!==!1&&(v=S,S=S===a?l:a))}if(g!==R.outputColorSpace||x!==R.toneMapping){g=R.outputColorSpace,x=R.toneMapping,p.defines={},Ut.getTransfer(g)===Xt&&(p.defines.SRGB_TRANSFER="");let I=kx[x];I&&(p.defines[I]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,R.setRenderTarget(M),R.render(f,d),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var yd=new Yn,Md=new ps(1,1),Sd=new Uo(1),bd=new Po,wd=new ol,Td=new No,Qf=[],ed=[],td=new Float32Array(16),nd=new Float32Array(9),id=new Float32Array(4);function no(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Qf[s];if(r===void 0&&(r=new Float32Array(s),Qf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Rn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Pn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _c(i,e){let t=ed[e];t===void 0&&(t=new Int32Array(e),ed[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Vx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;i.uniform2fv(this.addr,e),Pn(t,e)}}function Wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rn(t,e))return;i.uniform3fv(this.addr,e),Pn(t,e)}}function Xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;i.uniform4fv(this.addr,e),Pn(t,e)}}function qx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Pn(t,e)}else{if(Rn(t,n))return;id.set(n),i.uniformMatrix2fv(this.addr,!1,id),Pn(t,n)}}function Yx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Pn(t,e)}else{if(Rn(t,n))return;nd.set(n),i.uniformMatrix3fv(this.addr,!1,nd),Pn(t,n)}}function Zx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Pn(t,e)}else{if(Rn(t,n))return;td.set(n),i.uniformMatrix4fv(this.addr,!1,td),Pn(t,n)}}function Jx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function $x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;i.uniform2iv(this.addr,e),Pn(t,e)}}function Kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rn(t,e))return;i.uniform3iv(this.addr,e),Pn(t,e)}}function jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;i.uniform4iv(this.addr,e),Pn(t,e)}}function Qx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;i.uniform2uiv(this.addr,e),Pn(t,e)}}function tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rn(t,e))return;i.uniform3uiv(this.addr,e),Pn(t,e)}}function nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;i.uniform4uiv(this.addr,e),Pn(t,e)}}function yc(i){return i.version===0&&(i.compareFunction=Oh,i.needsUpdate=!0),i}function iv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=yc(Md):r=yd,t.setTexture2D(e||r,s)}function sv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||wd,s)}function rv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=yc(Sd):r=Td,t.setTextureCube(e||r,s)}function ov(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||bd,s)}function av(i){switch(i){case 5126:return Vx;case 35664:return Hx;case 35665:return Wx;case 35666:return Xx;case 35674:return qx;case 35675:return Yx;case 35676:return Zx;case 5124:case 35670:return Jx;case 35667:case 35671:return $x;case 35668:case 35672:return Kx;case 35669:case 35673:return jx;case 5125:return Qx;case 36294:return ev;case 36295:return tv;case 36296:return nv;case 35678:case 36198:case 36298:case 36306:case 35682:return iv;case 35679:case 36299:case 36307:return sv;case 35680:case 36300:case 36308:case 36293:return rv;case 36289:case 36303:case 36311:case 36292:return ov}}function lv(i,e){i.uniform1fv(this.addr,e)}function cv(i,e){let t=no(e,this.size,2);i.uniform2fv(this.addr,t)}function hv(i,e){let t=no(e,this.size,3);i.uniform3fv(this.addr,t)}function uv(i,e){let t=no(e,this.size,4);i.uniform4fv(this.addr,t)}function fv(i,e){let t=no(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function dv(i,e){let t=no(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function pv(i,e){let t=no(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function mv(i,e){i.uniform1iv(this.addr,e)}function gv(i,e){i.uniform2iv(this.addr,e)}function xv(i,e){i.uniform3iv(this.addr,e)}function vv(i,e){i.uniform4iv(this.addr,e)}function _v(i,e){i.uniform1uiv(this.addr,e)}function yv(i,e){i.uniform2uiv(this.addr,e)}function Mv(i,e){i.uniform3uiv(this.addr,e)}function Sv(i,e){i.uniform4uiv(this.addr,e)}function bv(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=yc(Md):o=yd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function wv(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||wd,r[o])}function Tv(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=yc(Sd):o=Td;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Av(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||bd,r[o])}function Ev(i){switch(i){case 5126:return lv;case 35664:return cv;case 35665:return hv;case 35666:return uv;case 35674:return fv;case 35675:return dv;case 35676:return pv;case 5124:case 35670:return mv;case 35667:case 35671:return gv;case 35668:case 35672:return xv;case 35669:case 35673:return vv;case 5125:return _v;case 36294:return yv;case 36295:return Mv;case 36296:return Sv;case 35678:case 36198:case 36298:case 36306:case 35682:return bv;case 35679:case 36299:case 36307:return wv;case 35680:case 36300:case 36308:case 36293:return Tv;case 36289:case 36303:case 36311:case 36292:return Av}}var Kh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=av(t.type)}},jh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ev(t.type)}},Qh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Jh=/(\w+)(\])?(\[|\.)?/g;function sd(i,e){i.seq.push(e),i.map[e.id]=e}function Cv(i,e,t){let n=i.name,s=n.length;for(Jh.lastIndex=0;;){let r=Jh.exec(n),o=Jh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){sd(t,c===void 0?new Kh(a,i,e):new jh(a,i,e));break}else{let p=t.map[a];p===void 0&&(p=new Qh(a),sd(t,p)),t=p}}}var to=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Cv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function rd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Rv=37297,Pv=0;function Iv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var od=new Mt;function Lv(i){Ut._getMatrix(od,Ut.workingColorSpace,i);let e=`mat3( ${od.elements.map(t=>t.toFixed(4))} )`;switch(Ut.getTransfer(i)){case Co:return[e,"LinearTransferOETF"];case Xt:return[e,"sRGBTransferOETF"];default:return mt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ad(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Iv(i.getShaderSource(e),a)}else return r}function Dv(i,e){let t=Lv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Nv={[yh]:"Linear",[Mh]:"Reinhard",[Sh]:"Cineon",[bh]:"ACESFilmic",[Th]:"AgX",[Ah]:"Neutral",[wh]:"Custom"};function Uv(i,e){let t=Nv[e];return t===void 0?(mt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var gc=new H;function Fv(){Ut.getLuminanceCoefficients(gc);let i=gc.x.toFixed(4),e=gc.y.toFixed(4),t=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ov(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function Bv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function zv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ha(i){return i!==""}function ld(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function cd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var kv=/^[ \t]*#include +<([\w\d./]+)>/gm;function eu(i){return i.replace(kv,Gv)}function Gv(i,e){let t=Pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return eu(t)}var Vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hd(i){return i.replace(Vv,Hv)}function Hv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ud(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Wv={[ea]:"SHADOWMAP_TYPE_PCF",[Kr]:"SHADOWMAP_TYPE_VSM"};function Xv(i){return Wv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var qv={[Qr]:"ENVMAP_MODE_REFRACTION"};function Yv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":qv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Zv={[_h]:"ENVMAP_BLENDING_MULTIPLY",[Af]:"ENVMAP_BLENDING_MIX",[Ef]:"ENVMAP_BLENDING_ADD"};function Jv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Zv[i.combine]||"ENVMAP_BLENDING_NONE"}function $v(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Xv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Yv(t),p=Jv(t),f=Ov(t),d=Bv(r),g=s.createProgram(),x,m,u=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ha).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ha).join(`
`),m.length>0&&(m+=`
`)):(x=[ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),m=[ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ki?"#define TONE_MAPPING":"",t.toneMapping!==Ki?Pt.tonemapping_pars_fragment:"",t.toneMapping!==Ki?Uv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Pt.colorspace_pars_fragment,Dv("linearToOutputTexel",t.outputColorSpace),Fv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ha).join(`
`)),o=eu(o),o=ld(o,t),o=cd(o,t),a=eu(a),a=ld(a,t),a=cd(a,t),o=hd(o),a=hd(a),t.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=u+x+o,w=u+m+a,y=rd(s,s.VERTEX_SHADER,M),R=rd(s,s.FRAGMENT_SHADER,w);s.attachShader(g,y),s.attachShader(g,R),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(L){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(y)||"",X=s.getShaderInfoLog(R)||"",b=C.trim(),O=D.trim(),G=X.trim(),V=!0,Z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,R);else{let j=ad(s,y,"vertex"),W=ad(s,R,"fragment");_t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+b+`
`+j+`
`+W)}else b!==""?mt("WebGLProgram: Program Info Log:",b):(O===""||G==="")&&(Z=!1);Z&&(L.diagnostics={runnable:V,programLog:b,vertexShader:{log:O,prefix:x},fragmentShader:{log:G,prefix:m}})}s.deleteShader(y),s.deleteShader(R),v=new to(s,g),S=zv(s,g)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,Rv)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Pv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=R,this}var Kv=0,tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nu(e),t.set(e,n)),n}},nu=class{constructor(e){this.id=Kv++,this.code=e,this.usedTimes=0}};function jv(i){return i===Gs||i===oa||i===aa}function Qv(i,e,t,n,s,r){let o=new kr,a=new tu,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,S,I,L,C,D){let X=L.fog,b=C.geometry,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,V=e.get(v.envMap||O,G),Z=f[v.type],j=n.precision;v.precision!==null&&(j=n.getMaxPrecision(v.precision),j!==v.precision&&mt("WebGLProgram.getParameters:",v.precision,"not supported, using",j,"instead."));let W=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,J=W!==void 0?W.length:0,ge=0;b.morphAttributes.position!==void 0&&(ge=1),b.morphAttributes.normal!==void 0&&(ge=2),b.morphAttributes.color!==void 0&&(ge=3);let Y,k,re,ue;if(Z){let Ue=Qi[Z];Y=Ue.vertexShader,k=Ue.fragmentShader}else{Y=v.vertexShader,k=v.fragmentShader;let Ue=a.getVertexShaderStage(v),je=a.getFragmentShaderStage(v);a.update(v,Ue,je),re=Ue.id,ue=je.id}let fe=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),Ce=C.isInstancedMesh===!0,de=C.isBatchedMesh===!0,Ee=!!v.map,_e=!!v.matcap,Ne=!!V,K=Ne&&V.isPMREMTexture===!0,ce=!!v.aoMap,we=!!v.lightMap,ve=!!v.bumpMap&&v.wireframe===!1,oe=!!v.normalMap,Fe=!!v.displacementMap,Oe=!!v.emissiveMap,We=!!v.metalnessMap,ke=!!v.roughnessMap,Je=v.anisotropy>0,B=v.clearcoat>0,ct=v.diffuseRoughness>0,ze=v.dispersion>0,Xe=v.retroreflectivity>0,Re=v.iridescence>0,$e=v.sheen>0,ee=v.transmission>0,Ve=Je&&!!v.anisotropyMap,P=B&&!!v.clearcoatMap,_=B&&!!v.clearcoatNormalMap,N=B&&!!v.clearcoatRoughnessMap,pe=ct&&!!v.diffuseRoughnessMap,le=Re&&!!v.iridescenceMap,Ae=Re&&!!v.iridescenceThicknessMap,De=$e&&!!v.sheenColorMap,Te=$e&&!!v.sheenRoughnessMap,te=!!v.specularMap,He=!!v.specularColorMap,T=!!v.specularIntensityMap,z=ee&&!!v.transmissionMap,q=ee&&!!v.thicknessMap,ne=!!v.gradientMap,U=!!v.alphaMap,Q=v.alphaTest>0,ye=!!v.alphaHash,Ge=!!v.extensions,he=Ki;v.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(he=i.toneMapping);let Le=K?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ke={shaderID:Z,shaderType:v.type,shaderName:v.name,vertexShader:Y,fragmentShader:k,defines:v.defines,customVertexShaderID:re,customFragmentShaderID:ue,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:j,batching:de,batchingColor:de&&C._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&C.instanceColor!==null,instancingMorph:Ce&&C.morphTexture!==null,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Ut.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ee,matcap:_e,envMap:Ne,envMapMode:Ne&&V.mapping,envMapPMREM:K,envMapMaxLod:K?Le.length-1:null,envMapSize:K?Le[0].width:null,aoMap:ce,lightMap:we,bumpMap:ve,normalMap:oe,displacementMap:Fe,emissiveMap:Oe,normalMapObjectSpace:oe&&v.normalMapType===Pf,normalMapTangentSpace:oe&&v.normalMapType===dc,packedNormalMap:oe&&v.normalMapType===dc&&jv(v.normalMap.format),metalnessMap:We,roughnessMap:ke,anisotropy:Je,anisotropyMap:Ve,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:_,clearcoatRoughnessMap:N,diffuseRoughness:ct,diffuseRoughnessMap:pe,dispersion:ze,retroreflection:Xe,iridescence:Re,iridescenceMap:le,iridescenceThicknessMap:Ae,sheen:$e,sheenColorMap:De,sheenRoughnessMap:Te,specularMap:te,specularColorMap:He,specularIntensityMap:T,transmission:ee,transmissionMap:z,thicknessMap:q,gradientMap:ne,opaque:v.transparent===!1&&v.blending===jr&&v.alphaToCoverage===!1,alphaMap:U,alphaTest:Q,alphaHash:ye,combine:v.combine,mapUv:Ee&&d(v.map.channel),aoMapUv:ce&&d(v.aoMap.channel),lightMapUv:we&&d(v.lightMap.channel),bumpMapUv:ve&&d(v.bumpMap.channel),normalMapUv:oe&&d(v.normalMap.channel),displacementMapUv:Fe&&d(v.displacementMap.channel),emissiveMapUv:Oe&&d(v.emissiveMap.channel),metalnessMapUv:We&&d(v.metalnessMap.channel),roughnessMapUv:ke&&d(v.roughnessMap.channel),anisotropyMapUv:Ve&&d(v.anisotropyMap.channel),clearcoatMapUv:P&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:_&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:le&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:De&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:Te&&d(v.sheenRoughnessMap.channel),specularMapUv:te&&d(v.specularMap.channel),specularColorMapUv:He&&d(v.specularColorMap.channel),specularIntensityMapUv:T&&d(v.specularIntensityMap.channel),transmissionMapUv:z&&d(v.transmissionMap.channel),thicknessMapUv:q&&d(v.thicknessMap.channel),alphaMapUv:U&&d(v.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(oe||Je),vertexNormals:!!b.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!b.attributes.uv&&(Ee||U),fog:!!X,useFog:v.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||b.attributes.normal===void 0&&oe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:xe,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:b.attributes.position!==void 0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ge,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:D.filter(Ue=>Ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:Ee&&v.map.isVideoTexture===!0&&Ut.getTransfer(v.map.colorSpace)===Xt,decodeVideoTextureEmissive:Oe&&v.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(v.emissiveMap.colorSpace)===Xt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ni,flipSided:v.side===Qn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ge&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&v.extensions.multiDraw===!0||de)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ke.vertexUv1s=l.has(1),Ke.vertexUv2s=l.has(2),Ke.vertexUv3s=l.has(3),l.clear(),Ke}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)S.push(I),S.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(m(S,v),u(S,v),S.push(i.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function u(v,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function M(v){let S=f[v.type],I;if(S){let L=Qi[S];I=qf.clone(L.uniforms)}else I=v.uniforms;return I}function w(v,S){let I=h.get(S);return I!==void 0?++I.usedTimes:(I=new $v(i,S,v,s),c.push(I),h.set(S,I)),I}function y(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function R(v){a.remove(v)}function A(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:M,acquireProgram:w,releaseProgram:y,releaseShaderCache:R,programs:c,dispose:A}}function e_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function t_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function fd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function dd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,g,x,m,u){let M=i[e];return M===void 0?(M={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:u},i[e]=M):(M.id=f.id,M.object=f,M.geometry=d,M.material=g,M.materialVariant=o(f),M.groupOrder=x,M.renderOrder=f.renderOrder,M.z=m,M.group=u),e++,M}function l(f,d,g,x,m,u,M){M.reversedDepth===!0&&(m=-m);let w=a(f,d,g,x,m,u);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):t.push(w)}function c(f,d,g,x,m,u){let M=a(f,d,g,x,m,u);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):t.unshift(M)}function h(f,d){t.length>1&&t.sort(f||t_),n.length>1&&n.sort(d||fd),s.length>1&&s.sort(d||fd)}function p(){for(let f=e,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function n_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new dd,i.set(n,[o])):s>=r.length?(o=new dd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function i_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new ut};break;case"SpotLight":t={position:new H,direction:new H,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new ut,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":t={color:new ut,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function s_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var r_=0;function o_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function a_(i){let e=new i_,t=s_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let s=new H,r=new on,o=new on;function a(c){let h=0,p=0,f=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let d=0,g=0,x=0,m=0,u=0,M=0,w=0,y=0,R=0,A=0,v=0,S=0,I=0,L=0;c.sort(o_);for(let D=0,X=c.length;D<X;D++){let b=c[D],O=b.color,G=b.intensity,V=b.distance,Z=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===Gs?Z=b.shadow.map.texture:Z=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)h+=O.r*G,p+=O.g*G,f+=O.b*G;else if(b.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(b.sh.coefficients[j],G);L++}else if(b.isSunLight){let j=e.get(b);if(j.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let W=b.shadow,J=t.get(b);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[g]=J,n.sunShadowMap[g]=Z;let ge=W.getViewportCount();for(let Y=0;Y<ge;Y++)n.sunShadowMatrix[x+Y]=W.getMatrix(Y),n.sunShadowCascade[x+Y]=W._cascadeData[Y];x+=ge,g++}n.sun[d]=j,d++}else if(b.isDirectionalLight){let j=e.get(b);if(j.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let W=b.shadow,J=t.get(b);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=Z,n.directionalShadowMatrix[m]=b.shadow.matrix,R++}n.directional[m]=j,m++}else if(b.isSpotLight){let j=e.get(b);j.position.setFromMatrixPosition(b.matrixWorld),j.color.copy(O).multiplyScalar(G),j.distance=V,j.coneCos=Math.cos(b.angle),j.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),j.decay=b.decay,n.spot[M]=j;let W=b.shadow;if(b.map&&(n.spotLightMap[S]=b.map,S++,W.updateMatrices(b),b.castShadow&&I++),n.spotLightMatrix[M]=W.matrix,b.castShadow){let J=t.get(b);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,n.spotShadow[M]=J,n.spotShadowMap[M]=Z,v++}M++}else if(b.isRectAreaLight){let j=e.get(b);j.color.copy(O).multiplyScalar(G),j.halfWidth.set(b.width*.5,0,0),j.halfHeight.set(0,b.height*.5,0),n.rectArea[w]=j,w++}else if(b.isPointLight){let j=e.get(b);if(j.color.copy(b.color).multiplyScalar(b.intensity),j.distance=b.distance,j.decay=b.decay,b.castShadow){let W=b.shadow,J=t.get(b);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,J.shadowCameraNear=W.camera.near,J.shadowCameraFar=W.camera.far,n.pointShadow[u]=J,n.pointShadowMap[u]=Z,n.pointShadowMatrix[u]=b.shadow.matrix,A++}n.point[u]=j,u++}else if(b.isHemisphereLight){let j=e.get(b);j.skyColor.copy(b.color).multiplyScalar(G),j.groundColor.copy(b.groundColor).multiplyScalar(G),n.hemi[y]=j,y++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=rt.LTC_FLOAT_1,n.rectAreaLTC2=rt.LTC_FLOAT_2):(n.rectAreaLTC1=rt.LTC_HALF_1,n.rectAreaLTC2=rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=f;let C=n.hash;(C.sunLength!==d||C.directionalLength!==m||C.pointLength!==u||C.spotLength!==M||C.rectAreaLength!==w||C.hemiLength!==y||C.numSunShadows!==g||C.numDirectionalShadows!==R||C.numPointShadows!==A||C.numSpotShadows!==v||C.numSpotMaps!==S||C.numLightProbes!==L)&&(n.sun.length=d,n.directional.length=m,n.spot.length=M,n.rectArea.length=w,n.point.length=u,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=L,C.sunLength=d,C.directionalLength=m,C.pointLength=u,C.spotLength=M,C.rectAreaLength=w,C.hemiLength=y,C.numSunShadows=g,C.numDirectionalShadows=R,C.numPointShadows=A,C.numSpotShadows=v,C.numSpotMaps=S,C.numLightProbes=L,n.version=r_++)}function l(c,h){let p=0,f=0,d=0,g=0,x=0,m=0,u=h.matrixWorldInverse;for(let M=0,w=c.length;M<w;M++){let y=c[M];if(y.isSunLight){let R=n.sun[p];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(u),p++}else if(y.isDirectionalLight){let R=n.directional[f];R.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(u),f++}else if(y.isSpotLight){let R=n.spot[g];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(u),R.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(u),g++}else if(y.isRectAreaLight){let R=n.rectArea[x];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(u),o.identity(),r.copy(y.matrixWorld),r.premultiply(u),o.extractRotation(r),R.halfWidth.set(y.width*.5,0,0),R.halfHeight.set(0,y.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(u),d++}else if(y.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(u),m++}}}return{setup:a,setupView:l,state:n}}function pd(i){let e=new a_(i),t=[],n=[],s=[];function r(p){h.camera=p,t.length=0,n.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):t.push(p)}function a(p){n.push(p)}function l(){e.setup(t),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function l_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new pd(i),e.set(s,[a])):r>=o.length?(a=new pd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var c_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,u_=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],f_=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],md=new on,ca=new H,$h=new H;function d_(i,e,t){let n=new Is,s=new Ye,r=new Ye,o=new Ht,a=new gl,l=new xl,c={},h=t.maxTextureSize,p={[zs]:Qn,[Qn]:zs,[ni]:ni},f=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:c_,fragmentShader:h_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new kt;g.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new St(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ea;let u=this.type;this.render=function(A,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===af&&(mt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ea);let I=i.getRenderTarget(),L=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ar),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let X=u!==this.type;X&&v.traverse(function(b){b.material&&(Array.isArray(b.material)?b.material.forEach(O=>O.needsUpdate=!0):b.material.needsUpdate=!0)});for(let b=0,O=A.length;b<O;b++){let G=A[b],V=G.shadow;if(V===void 0){mt("WebGLShadowMap:",G,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let Z=V.getFrameExtents();s.multiply(Z),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,V.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=j,V.map===null||X===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Kr){if(G.isPointLight){mt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Gn(s.x,s.y,{format:Gs,type:xi,minFilter:Kn,magFilter:Kn,generateMipmaps:!1}),V.map.texture.name=G.name+".shadowMap",V.map.depthTexture=new ps(s.x,s.y,zi),V.map.depthTexture.name=G.name+".shadowMapDepth",V.map.depthTexture.format=fs,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Fn,V.map.depthTexture.magFilter=Fn}else G.isPointLight?(V.map=new ua(s.x),V.map.depthTexture=new Uo(s.x,Bi)):(V.map=new Gn(s.x,s.y),V.map.depthTexture=new ps(s.x,s.y,Bi)),V.map.depthTexture.name=G.name+".shadowMap",V.map.depthTexture.format=fs,this.type===ea?(V.map.depthTexture.compareFunction=j?Fh:Uh,V.map.depthTexture.minFilter=Kn,V.map.depthTexture.magFilter=Kn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Fn,V.map.depthTexture.magFilter=Fn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let W=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();G.isPointLight!==!0&&V.updateMatrices(G,S);let J=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:S.layers;for(let ge=0;ge<W;ge++){let Y=V.getCamera(ge);if(G.isPointLight){let k=V.camera,re=V.matrix,ue=G.distance||k.far;ue!==k.far&&(k.far=ue,k.updateProjectionMatrix()),ca.setFromMatrixPosition(G.matrixWorld),k.position.copy(ca),$h.copy(k.position),$h.add(u_[ge]),k.up.copy(f_[ge]),k.lookAt($h),k.updateMatrixWorld(),re.makeTranslation(-ca.x,-ca.y,-ca.z),md.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),V._frustum.setFromProjectionMatrix(md,k.coordinateSystem,k.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,ge),i.clear();else{ge===0&&(i.setRenderTarget(V.map),i.clear());let k=V.getViewport(ge);o.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),D.viewport(o)}n=V.getFrustum(ge),y(v,S,Y,G,J,this.type)}V.isPointLightShadow!==!0&&this.type===Kr&&M(V,S),V.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(I,L,C)};function M(A,v){let S=e.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null?A.mapPass=new Gn(s.x,s.y,{format:Gs,type:xi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(v,null,S,f,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(v,null,S,d,x,null)}function w(A,v,S,I){let L=null,C=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)L=C;else if(L=S.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let D=L.uuid,X=v.uuid,b=c[D];b===void 0&&(b={},c[D]=b);let O=b[X];O===void 0&&(O=L.clone(),b[X]=O,v.addEventListener("dispose",R)),L=O}if(L.visible=v.visible,L.wireframe=v.wireframe,I===Kr?L.side=v.shadowSide!==null?v.shadowSide:v.side:L.side=v.shadowSide!==null?v.shadowSide:p[v.side],L.alphaMap=v.alphaMap,L.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,L.map=v.map,L.clipShadows=v.clipShadows,L.clippingPlanes=v.clippingPlanes,L.clipIntersection=v.clipIntersection,L.displacementMap=v.displacementMap,L.displacementScale=v.displacementScale,L.displacementBias=v.displacementBias,L.wireframeLinewidth=v.wireframeLinewidth,L.linewidth=v.linewidth,S.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let D=i.properties.get(L);D.light=S}return L}function y(A,v,S,I,L,C){if(A.visible===!1)return;if(A.layers.test(L)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&C===Kr)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);let b=e.update(A),O=A.material;if(Array.isArray(O)){let G=b.groups;for(let V=0,Z=G.length;V<Z;V++){let j=G[V],W=O[j.materialIndex];if(W&&W.visible){let J=w(A,W,I,C);A.onBeforeShadow(i,A,v,S,b,J,j),i.renderBufferDirect(S,null,b,J,A,j),A.onAfterShadow(i,A,v,S,b,J,j)}}}else if(O.visible){let G=w(A,O,I,C);A.onBeforeShadow(i,A,v,S,b,G,null),i.renderBufferDirect(S,null,b,G,A,null),A.onAfterShadow(i,A,v,S,b,G,null)}}let X=A.children;for(let b=0,O=X.length;b<O;b++)y(X[b],v,S,I,L,C)}function R(A){A.target.removeEventListener("dispose",R);for(let S in c){let I=c[S],L=A.target.uuid;L in I&&(I[L].dispose(),delete I[L])}}}function p_(i,e){function t(){let T=!1,z=new Ht,q=null,ne=new Ht(0,0,0,0);return{setMask:function(U){q!==U&&!T&&(i.colorMask(U,U,U,U),q=U)},setLocked:function(U){T=U},setClear:function(U,Q,ye,Ge,he){he===!0&&(U*=Ge,Q*=Ge,ye*=Ge),z.set(U,Q,ye,Ge),ne.equals(z)===!1&&(i.clearColor(U,Q,ye,Ge),ne.copy(z))},reset:function(){T=!1,q=null,ne.set(-1,0,0,0)}}}function n(){let T=!1,z=!1,q=null,ne=null,U=null;return{setReversed:function(Q){if(z!==Q){let ye=e.get("EXT_clip_control");Q?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),z=Q;let Ge=U;U=null,this.setClear(Ge)}},getReversed:function(){return z},setTest:function(Q){Q?xe(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(Q){q!==Q&&!T&&(i.depthMask(Q),q=Q)},setFunc:function(Q){if(z&&(Q=kf[Q]),ne!==Q){switch(Q){case Za:i.depthFunc(i.NEVER);break;case Ja:i.depthFunc(i.ALWAYS);break;case $a:i.depthFunc(i.LESS);break;case Nr:i.depthFunc(i.LEQUAL);break;case Ka:i.depthFunc(i.EQUAL);break;case ja:i.depthFunc(i.GEQUAL);break;case Qa:i.depthFunc(i.GREATER);break;case el:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ne=Q}},setLocked:function(Q){T=Q},setClear:function(Q){U!==Q&&(U=Q,z&&(Q=1-Q),i.clearDepth(Q))},reset:function(){T=!1,q=null,ne=null,U=null,z=!1}}}function s(){let T=!1,z=null,q=null,ne=null,U=null,Q=null,ye=null,Ge=null,he=null;return{setTest:function(Le){T||(Le?xe(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(Le){z!==Le&&!T&&(i.stencilMask(Le),z=Le)},setFunc:function(Le,Ke,Ue){(q!==Le||ne!==Ke||U!==Ue)&&(i.stencilFunc(Le,Ke,Ue),q=Le,ne=Ke,U=Ue)},setOp:function(Le,Ke,Ue){(Q!==Le||ye!==Ke||Ge!==Ue)&&(i.stencilOp(Le,Ke,Ue),Q=Le,ye=Ke,Ge=Ue)},setLocked:function(Le){T=Le},setClear:function(Le){he!==Le&&(i.clearStencil(Le),he=Le)},reset:function(){T=!1,z=null,q=null,ne=null,U=null,Q=null,ye=null,Ge=null,he=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},p={},f={},d=new WeakMap,g=[],x=null,m=!1,u=null,M=null,w=null,y=null,R=null,A=null,v=null,S=new ut(0,0,0),I=0,L=!1,C=null,D=null,X=null,b=null,O=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Z=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(j)[1]),V=Z>=1):j.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),V=Z>=2);let W=null,J={},ge=i.getParameter(i.SCISSOR_BOX),Y=i.getParameter(i.VIEWPORT),k=new Ht().fromArray(ge),re=new Ht().fromArray(Y);function ue(T,z,q,ne){let U=new Uint8Array(4),Q=i.createTexture();i.bindTexture(T,Q),i.texParameteri(T,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(T,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ye=0;ye<q;ye++)T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY?i.texImage3D(z,0,i.RGBA,1,1,ne,0,i.RGBA,i.UNSIGNED_BYTE,U):i.texImage2D(z+ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,U);return Q}let fe={};fe[i.TEXTURE_2D]=ue(i.TEXTURE_2D,i.TEXTURE_2D,1),fe[i.TEXTURE_CUBE_MAP]=ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[i.TEXTURE_2D_ARRAY]=ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),fe[i.TEXTURE_3D]=ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xe(i.DEPTH_TEST),o.setFunc(Nr),ve(!1),oe(ph),xe(i.CULL_FACE),ce(ar);function xe(T){h[T]!==!0&&(i.enable(T),h[T]=!0)}function Ce(T){h[T]!==!1&&(i.disable(T),h[T]=!1)}function de(T,z){return f[T]!==z?(i.bindFramebuffer(T,z),f[T]=z,T===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=z),T===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=z),!0):!1}function Ee(T,z){let q=g,ne=!1;if(T){q=d.get(z),q===void 0&&(q=[],d.set(z,q));let U=T.textures;if(q.length!==U.length||q[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,ye=U.length;Q<ye;Q++)q[Q]=i.COLOR_ATTACHMENT0+Q;q.length=U.length,ne=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,ne=!0);ne&&i.drawBuffers(q)}function _e(T){return x!==T?(i.useProgram(T),x=T,!0):!1}let Ne={[lr]:i.FUNC_ADD,[cf]:i.FUNC_SUBTRACT,[hf]:i.FUNC_REVERSE_SUBTRACT};Ne[uf]=i.MIN,Ne[ff]=i.MAX;let K={[df]:i.ZERO,[pf]:i.ONE,[mf]:i.SRC_COLOR,[xh]:i.SRC_ALPHA,[Mf]:i.SRC_ALPHA_SATURATE,[_f]:i.DST_COLOR,[xf]:i.DST_ALPHA,[gf]:i.ONE_MINUS_SRC_COLOR,[vh]:i.ONE_MINUS_SRC_ALPHA,[yf]:i.ONE_MINUS_DST_COLOR,[vf]:i.ONE_MINUS_DST_ALPHA,[Sf]:i.CONSTANT_COLOR,[bf]:i.ONE_MINUS_CONSTANT_COLOR,[wf]:i.CONSTANT_ALPHA,[Tf]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(T,z,q,ne,U,Q,ye,Ge,he,Le){if(T===ar){m===!0&&(Ce(i.BLEND),m=!1);return}if(m===!1&&(xe(i.BLEND),m=!0),T!==lf){if(T!==u||Le!==L){if((M!==lr||R!==lr)&&(i.blendEquation(i.FUNC_ADD),M=lr,R=lr),Le)switch(T){case jr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mi:i.blendFunc(i.ONE,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:_t("WebGLState: Invalid blending: ",T);break}else switch(T){case jr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mh:_t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gh:_t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_t("WebGLState: Invalid blending: ",T);break}w=null,y=null,A=null,v=null,S.set(0,0,0),I=0,u=T,L=Le}return}U=U||z,Q=Q||q,ye=ye||ne,(z!==M||U!==R)&&(i.blendEquationSeparate(Ne[z],Ne[U]),M=z,R=U),(q!==w||ne!==y||Q!==A||ye!==v)&&(i.blendFuncSeparate(K[q],K[ne],K[Q],K[ye]),w=q,y=ne,A=Q,v=ye),(Ge.equals(S)===!1||he!==I)&&(i.blendColor(Ge.r,Ge.g,Ge.b,he),S.copy(Ge),I=he),u=T,L=!1}function we(T,z){T.side===ni?Ce(i.CULL_FACE):xe(i.CULL_FACE);let q=T.side===Qn;z&&(q=!q),ve(q),T.blending===jr&&T.transparent===!1?ce(ar):ce(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),o.setFunc(T.depthFunc),o.setTest(T.depthTest),o.setMask(T.depthWrite),r.setMask(T.colorWrite);let ne=T.stencilWrite;a.setTest(ne),ne&&(a.setMask(T.stencilWriteMask),a.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),a.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),Oe(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?xe(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function ve(T){C!==T&&(T?i.frontFace(i.CW):i.frontFace(i.CCW),C=T)}function oe(T){T!==rf?(xe(i.CULL_FACE),T!==D&&(T===ph?i.cullFace(i.BACK):T===of?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),D=T}function Fe(T){T!==X&&(V&&i.lineWidth(T),X=T)}function Oe(T,z,q){T?(xe(i.POLYGON_OFFSET_FILL),(b!==z||O!==q)&&(b=z,O=q,o.getReversed()&&(z=-z,q=-q),i.polygonOffset(z,q))):Ce(i.POLYGON_OFFSET_FILL)}function We(T){T?xe(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function ke(T){T===void 0&&(T=i.TEXTURE0+G-1),W!==T&&(i.activeTexture(T),W=T)}function Je(T,z,q){q===void 0&&(W===null?q=i.TEXTURE0+G-1:q=W);let ne=J[q];ne===void 0&&(ne={type:void 0,texture:void 0},J[q]=ne),(ne.type!==T||ne.texture!==z)&&(W!==q&&(i.activeTexture(q),W=q),i.bindTexture(T,z||fe[T]),ne.type=T,ne.texture=z)}function B(){let T=J[W];T!==void 0&&T.type!==void 0&&(i.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function ct(){try{i.compressedTexImage2D(...arguments)}catch(T){_t("WebGLState:",T)}}function ze(){try{i.compressedTexImage3D(...arguments)}catch(T){_t("WebGLState:",T)}}function Xe(){try{i.texSubImage2D(...arguments)}catch(T){_t("WebGLState:",T)}}function Re(){try{i.texSubImage3D(...arguments)}catch(T){_t("WebGLState:",T)}}function $e(){try{i.compressedTexSubImage2D(...arguments)}catch(T){_t("WebGLState:",T)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(T){_t("WebGLState:",T)}}function Ve(){try{i.texStorage2D(...arguments)}catch(T){_t("WebGLState:",T)}}function P(){try{i.texStorage3D(...arguments)}catch(T){_t("WebGLState:",T)}}function _(){try{i.texImage2D(...arguments)}catch(T){_t("WebGLState:",T)}}function N(){try{i.texImage3D(...arguments)}catch(T){_t("WebGLState:",T)}}function pe(T){return p[T]!==void 0?p[T]:i.getParameter(T)}function le(T,z){p[T]!==z&&(i.pixelStorei(T,z),p[T]=z)}function Ae(T){k.equals(T)===!1&&(i.scissor(T.x,T.y,T.z,T.w),k.copy(T))}function De(T){re.equals(T)===!1&&(i.viewport(T.x,T.y,T.z,T.w),re.copy(T))}function Te(T,z){let q=c.get(z);q===void 0&&(q=new WeakMap,c.set(z,q));let ne=q.get(T);ne===void 0&&(ne=i.getUniformBlockIndex(z,T.name),i.uniformBlockBinding(z,ne,ne),q.set(T,ne))}function te(T,z,q){let U=c.get(z).get(T);l[U]!==q&&(i.bindBufferBase(i.UNIFORM_BUFFER,U,q),l[U]=q)}function He(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},W=null,J={},f={},l={},d=new WeakMap,g=[],x=null,m=!1,u=null,M=null,w=null,y=null,R=null,A=null,v=null,S=new ut(0,0,0),I=0,L=!1,C=null,D=null,X=null,b=null,O=null,k.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xe,disable:Ce,bindFramebuffer:de,drawBuffers:Ee,useProgram:_e,setBlending:ce,setMaterial:we,setFlipSided:ve,setCullFace:oe,setLineWidth:Fe,setPolygonOffset:Oe,setScissorTest:We,activeTexture:ke,bindTexture:Je,unbindTexture:B,compressedTexImage2D:ct,compressedTexImage3D:ze,texImage2D:_,texImage3D:N,pixelStorei:le,getParameter:pe,updateUBOMapping:Te,uniformBlockBinding:te,texStorage2D:Ve,texStorage3D:P,texSubImage2D:Xe,texSubImage3D:Re,compressedTexSubImage2D:$e,compressedTexSubImage3D:ee,scissor:Ae,viewport:De,reset:He}}function m_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ye,h=new WeakMap,p=new Set,f,d=new WeakMap,g=new Set,x=new FinalizationRegistry(P=>g.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(P,_){return m?new OffscreenCanvas(P,_):Fr("canvas")}function M(P,_,N){let pe=1,le=Ve(P);if((le.width>N||le.height>N)&&(pe=N/Math.max(le.width,le.height)),pe<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Ae=Math.floor(pe*le.width),De=Math.floor(pe*le.height);f===void 0&&(f=u(Ae,De));let Te=_?u(Ae,De):f;return Te.width=Ae,Te.height=De,Te.getContext("2d").drawImage(P,0,0,Ae,De),mt("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Ae+"x"+De+")."),Te}else return"data"in P&&mt("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),P;return P}function w(P){return P.generateMipmaps}function y(P){i.generateMipmap(P)}function R(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(P,_,N,pe,le,Ae=!1){if(P!==null){if(i[P]!==void 0)return i[P];mt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let De;pe&&(De=e.get("EXT_texture_norm16"),De||mt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Te=_;if(_===i.RED&&(N===i.FLOAT&&(Te=i.R32F),N===i.HALF_FLOAT&&(Te=i.R16F),N===i.UNSIGNED_BYTE&&(Te=i.R8),N===i.UNSIGNED_SHORT&&De&&(Te=De.R16_EXT),N===i.SHORT&&De&&(Te=De.R16_SNORM_EXT)),_===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(Te=i.R8UI),N===i.UNSIGNED_SHORT&&(Te=i.R16UI),N===i.UNSIGNED_INT&&(Te=i.R32UI),N===i.BYTE&&(Te=i.R8I),N===i.SHORT&&(Te=i.R16I),N===i.INT&&(Te=i.R32I)),_===i.RG&&(N===i.FLOAT&&(Te=i.RG32F),N===i.HALF_FLOAT&&(Te=i.RG16F),N===i.UNSIGNED_BYTE&&(Te=i.RG8),N===i.UNSIGNED_SHORT&&De&&(Te=De.RG16_EXT),N===i.SHORT&&De&&(Te=De.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(Te=i.RG8UI),N===i.UNSIGNED_SHORT&&(Te=i.RG16UI),N===i.UNSIGNED_INT&&(Te=i.RG32UI),N===i.BYTE&&(Te=i.RG8I),N===i.SHORT&&(Te=i.RG16I),N===i.INT&&(Te=i.RG32I)),_===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(Te=i.RGB8UI),N===i.UNSIGNED_SHORT&&(Te=i.RGB16UI),N===i.UNSIGNED_INT&&(Te=i.RGB32UI),N===i.BYTE&&(Te=i.RGB8I),N===i.SHORT&&(Te=i.RGB16I),N===i.INT&&(Te=i.RGB32I)),_===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(Te=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(Te=i.RGBA16UI),N===i.UNSIGNED_INT&&(Te=i.RGBA32UI),N===i.BYTE&&(Te=i.RGBA8I),N===i.SHORT&&(Te=i.RGBA16I),N===i.INT&&(Te=i.RGBA32I)),_===i.RGB&&(N===i.UNSIGNED_SHORT&&De&&(Te=De.RGB16_EXT),N===i.SHORT&&De&&(Te=De.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(Te=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(Te=i.R11F_G11F_B10F)),_===i.RGBA){let te=Ae?Co:Ut.getTransfer(le);N===i.FLOAT&&(Te=i.RGBA32F),N===i.HALF_FLOAT&&(Te=i.RGBA16F),N===i.UNSIGNED_BYTE&&(Te=te===Xt?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&De&&(Te=De.RGBA16_EXT),N===i.SHORT&&De&&(Te=De.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(Te=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(Te=i.RGB5_A1)}return(Te===i.R16F||Te===i.R32F||Te===i.RG16F||Te===i.RG32F||Te===i.RGBA16F||Te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Te}function v(P,_){let N;return P?_===null||_===Bi||_===hr?N=i.DEPTH24_STENCIL8:_===zi?N=i.DEPTH32F_STENCIL8:_===eo&&(N=i.DEPTH24_STENCIL8,mt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Bi||_===hr?N=i.DEPTH_COMPONENT24:_===zi?N=i.DEPTH_COMPONENT32F:_===eo&&(N=i.DEPTH_COMPONENT16),N}function S(P,_){return w(P)===!0||P.isFramebufferTexture&&P.minFilter!==Fn&&P.minFilter!==Kn?Math.log2(Math.max(_.width,_.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?_.mipmaps.length:1}function I(P){let _=new WeakRef(P);n.get(P).__ref=_,g.add(_),x.register(P,_,_)}function L(P){let _=n.get(P).__ref;_!==void 0&&(g.delete(_),x.unregister(_))}function C(P){X(P.target)}function D(P){b(P.target)}function X(P){P.removeEventListener("dispose",C),L(P),G(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&p.delete(P)}function b(P){P.removeEventListener("dispose",D),L(P),Z(P)}function O(){for(let P of g){let _=P.deref();_!==void 0&&(_.isRenderTarget===!0?b(_):X(_))}g.clear(),p.clear()}function G(P){let _=n.get(P);if(_.__webglInit===void 0)return;let N=P.source,pe=d.get(N);if(pe){let le=pe[_.__cacheKey];le.usedTimes--,le.usedTimes===0&&V(P),Object.keys(pe).length===0&&d.delete(N)}n.remove(P)}function V(P){let _=n.get(P);i.deleteTexture(_.__webglTexture);let N=P.source,pe=d.get(N);delete pe[_.__cacheKey],o.memory.textures--}function Z(P){let _=n.get(P);_.__depthDisposeCallback&&_.__depthDisposeCallback();let N=P.depthTexture;if(N&&N.renderTarget===P&&X(N),P.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(_.__webglFramebuffer[le]))for(let Ae=0;Ae<_.__webglFramebuffer[le].length;Ae++)i.deleteFramebuffer(_.__webglFramebuffer[le][Ae]);else i.deleteFramebuffer(_.__webglFramebuffer[le]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[le])}else{if(Array.isArray(_.__webglFramebuffer))for(let le=0;le<_.__webglFramebuffer.length;le++)i.deleteFramebuffer(_.__webglFramebuffer[le]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let le=0;le<_.__webglColorRenderbuffer.length;le++)_.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[le]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let pe=P.textures;for(let le=0,Ae=pe.length;le<Ae;le++){let De=n.get(pe[le]);De.__webglTexture&&(i.deleteTexture(De.__webglTexture),o.memory.textures--),n.remove(pe[le])}n.remove(P)}let j=0;function W(){j=0}function J(){return j}function ge(P){j=P}function Y(){let P=j;return P>=s.maxTextures&&mt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,P}function k(P){let _=[];return _.push(P.wrapS),_.push(P.wrapT),_.push(P.wrapR||0),_.push(P.magFilter),_.push(P.minFilter),_.push(P.anisotropy),_.push(P.internalFormat),_.push(P.format),_.push(P.type),_.push(P.generateMipmaps),_.push(P.mipmapsAutoUpdate),_.push(P.premultiplyAlpha),_.push(P.flipY),_.push(P.unpackAlignment),_.push(P.colorSpace),_.join()}function re(P,_){let N=n.get(P);if(P.isVideoTexture&&$e(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&N.__version!==P.version){let pe=P.image;if(pe===null)mt("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)mt("WebGLRenderer: Texture marked for update but image is incomplete");else{we(N,P,_);return}}else P.isExternalTexture&&(N.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+_)}function ue(P,_){let N=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&N.__version!==P.version){we(N,P,_);return}else P.isExternalTexture&&(N.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+_)}function fe(P,_){let N=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&N.__version!==P.version){we(N,P,_);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+_)}function xe(P,_){let N=n.get(P);if(P.version>0&&N.__version!==P.version){ve(N,P,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+_)}let Ce={[tl]:i.REPEAT,[Yi]:i.CLAMP_TO_EDGE,[nl]:i.MIRRORED_REPEAT},de={[Fn]:i.NEAREST,[Cf]:i.NEAREST_MIPMAP_NEAREST,[ta]:i.NEAREST_MIPMAP_LINEAR,[Kn]:i.LINEAR,[Pl]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},Ee={[Lf]:i.NEVER,[Oh]:i.ALWAYS,[Df]:i.LESS,[Uh]:i.LEQUAL,[Nf]:i.EQUAL,[Fh]:i.GEQUAL,[Uf]:i.GREATER,[Ff]:i.NOTEQUAL};function _e(P,_){if(_.type===zi&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Kn||_.magFilter===Pl||_.magFilter===ta||_.magFilter===gi||_.minFilter===Kn||_.minFilter===Pl||_.minFilter===ta||_.minFilter===gi)&&mt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Ce[_.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Ce[_.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Ce[_.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,de[_.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,de[_.minFilter]),_.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Ee[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Fn||_.minFilter!==ta&&_.minFilter!==gi||_.type===zi&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Ne(P,_){let N=!1;P.__webglInit===void 0&&(P.__webglInit=!0,_.addEventListener("dispose",C),I(_));let pe=_.source,le=d.get(pe);le===void 0&&(le={},d.set(pe,le));let Ae=k(_);if(Ae!==P.__cacheKey){le[Ae]===void 0&&(le[Ae]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),le[Ae].usedTimes++;let De=le[P.__cacheKey];De!==void 0&&(le[P.__cacheKey].usedTimes--,De.usedTimes===0&&V(_)),P.__cacheKey=Ae,P.__webglTexture=le[Ae].texture}return N}function K(P,_,N){return Math.floor(Math.floor(P/N)/_)}function ce(P,_,N,pe){let Ae=P.updateRanges;if(Ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,N,pe,_.data);else{Ae.sort((T,z)=>T.start-z.start);let De=0;for(let T=1;T<Ae.length;T++){let z=Ae[De],q=Ae[T],ne=z.start+z.count,U=K(q.start,_.width,4),Q=K(z.start,_.width,4);q.start<=ne+1&&U===Q&&K(q.start+q.count-1,_.width,4)===U?z.count=Math.max(z.count,q.start+q.count-z.start):(++De,Ae[De]=q)}Ae.length=De+1;let Te=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),He=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let T=0,z=Ae.length;T<z;T++){let q=Ae[T],ne=Math.floor(q.start/4),U=Math.ceil(q.count/4),Q=ne%_.width,ye=Math.floor(ne/_.width),Ge=U,he=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye),t.texSubImage2D(i.TEXTURE_2D,0,Q,ye,Ge,he,N,pe,_.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,He)}}function we(P,_,N){let pe=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(pe=i.TEXTURE_3D);let le=Ne(P,_),Ae=_.source;t.bindTexture(pe,P.__webglTexture,i.TEXTURE0+N);let De=n.get(Ae);if(Ae.version!==De.__version||le===!0){if(t.activeTexture(i.TEXTURE0+N),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let he=Ut.getPrimaries(Ut.workingColorSpace),Le=_.colorSpace===xs?null:Ut.getPrimaries(_.colorSpace),Ke=_.colorSpace===xs||he===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let te=M(_.image,!1,s.maxTextureSize);te=ee(_,te);let He=r.convert(_.format,_.colorSpace),T=r.convert(_.type),z=A(_.internalFormat,He,T,_.normalized,_.colorSpace,_.isVideoTexture);_e(pe,_);let q,ne=_.mipmaps,U=_.isVideoTexture!==!0,Q=De.__version===void 0||le===!0,ye=Ae.dataReady,Ge=S(_,te);if(_.isDepthTexture)z=v(_.format===gs,_.type),Q&&(U?t.texStorage2D(i.TEXTURE_2D,1,z,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,z,te.width,te.height,0,He,T,null));else if(_.isDataTexture)if(ne.length>0){U&&Q&&t.texStorage2D(i.TEXTURE_2D,Ge,z,ne[0].width,ne[0].height);for(let he=0,Le=ne.length;he<Le;he++)q=ne[he],U?ye&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,q.width,q.height,He,T,q.data):t.texImage2D(i.TEXTURE_2D,he,z,q.width,q.height,0,He,T,q.data);_.generateMipmaps=!1}else U?(Q&&t.texStorage2D(i.TEXTURE_2D,Ge,z,te.width,te.height),ye&&ce(_,te,He,T)):t.texImage2D(i.TEXTURE_2D,0,z,te.width,te.height,0,He,T,te.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){U&&Q&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,z,ne[0].width,ne[0].height,te.depth);for(let he=0,Le=ne.length;he<Le;he++)if(q=ne[he],_.format!==vi)if(He!==null)if(U){if(ye)if(_.layerUpdates.size>0){let Ke=Zh(q.width,q.height,_.format,_.type);for(let Ue of _.layerUpdates){let je=q.data.subarray(Ue*Ke/q.data.BYTES_PER_ELEMENT,(Ue+1)*Ke/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,Ue,q.width,q.height,1,He,je)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,q.width,q.height,te.depth,He,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,z,q.width,q.height,te.depth,0,q.data,0,0);else mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,q.width,q.height,te.depth,He,T,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,z,q.width,q.height,te.depth,0,He,T,q.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{U&&Q&&t.texStorage2D(i.TEXTURE_2D,Ge,z,ne[0].width,ne[0].height);for(let he=0,Le=ne.length;he<Le;he++)q=ne[he],_.format!==vi?He!==null?U?ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,q.width,q.height,He,q.data):t.compressedTexImage2D(i.TEXTURE_2D,he,z,q.width,q.height,0,q.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ye&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,q.width,q.height,He,T,q.data):t.texImage2D(i.TEXTURE_2D,he,z,q.width,q.height,0,He,T,q.data)}else if(_.isDataArrayTexture)if(U){if(Q&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,z,te.width,te.height,te.depth),ye)if(_.layerUpdates.size>0){let he=Zh(te.width,te.height,_.format,_.type);for(let Le of _.layerUpdates){let Ke=te.data.subarray(Le*he/te.data.BYTES_PER_ELEMENT,(Le+1)*he/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Le,te.width,te.height,1,He,T,Ke)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,He,T,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,z,te.width,te.height,te.depth,0,He,T,te.data);else if(_.isData3DTexture)U?(Q&&t.texStorage3D(i.TEXTURE_3D,Ge,z,te.width,te.height,te.depth),ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,He,T,te.data)):t.texImage3D(i.TEXTURE_3D,0,z,te.width,te.height,te.depth,0,He,T,te.data);else if(_.isFramebufferTexture){if(Q)if(U)t.texStorage2D(i.TEXTURE_2D,Ge,z,te.width,te.height);else{let he=te.width,Le=te.height;for(let Ke=0;Ke<Ge;Ke++)t.texImage2D(i.TEXTURE_2D,Ke,z,he,Le,0,He,T,null),he>>=1,Le>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){let he=i.canvas;if(he.hasAttribute("layoutsubtree")||he.setAttribute("layoutsubtree","true"),te.parentNode!==he){he.appendChild(te),p.add(_),he.onpaint=Le=>{let Ke=Le.changedElements;for(let Ue of p)Ke.includes(Ue.image)&&(Ue.needsUpdate=!0)},he.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,te);else{let Ke=i.RGBA,Ue=i.RGBA,je=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ke,Ue,je,te)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ne.length>0){if(U&&Q){let he=Ve(ne[0]);t.texStorage2D(i.TEXTURE_2D,Ge,z,he.width,he.height)}for(let he=0,Le=ne.length;he<Le;he++)q=ne[he],U?ye&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,He,T,q):t.texImage2D(i.TEXTURE_2D,he,z,He,T,q);_.generateMipmaps=!1}else if(U){if(Q){let he=Ve(te);t.texStorage2D(i.TEXTURE_2D,Ge,z,he.width,he.height)}ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,He,T,te)}else t.texImage2D(i.TEXTURE_2D,0,z,He,T,te);w(_)&&_.mipmapsAutoUpdate===!0&&y(pe),De.__version=Ae.version,_.onUpdate&&_.onUpdate(_)}P.__version=_.version}function ve(P,_,N){if(_.image.length!==6)return;let pe=Ne(P,_),le=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+N);let Ae=n.get(le);if(le.version!==Ae.__version||pe===!0){t.activeTexture(i.TEXTURE0+N);let De=Ut.getPrimaries(Ut.workingColorSpace),Te=_.colorSpace===xs?null:Ut.getPrimaries(_.colorSpace),te=_.colorSpace===xs||De===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let He=_.isCompressedTexture||_.image[0].isCompressedTexture,T=_.image[0]&&_.image[0].isDataTexture,z=[];for(let Ue=0;Ue<6;Ue++)!He&&!T?z[Ue]=M(_.image[Ue],!0,s.maxCubemapSize):z[Ue]=T?_.image[Ue].image:_.image[Ue],z[Ue]=ee(_,z[Ue]);let q=z[0],ne=r.convert(_.format,_.colorSpace),U=r.convert(_.type),Q=A(_.internalFormat,ne,U,_.normalized,_.colorSpace),ye=_.isVideoTexture!==!0,Ge=Ae.__version===void 0||pe===!0,he=le.dataReady,Le=S(_,q);_e(i.TEXTURE_CUBE_MAP,_);let Ke;if(_.isDepthTexture){if(Q=v(_.format===gs,_.type),Ge)if(ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Q,q.width,q.height);else for(let Ue=0;Ue<6;Ue++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Q,q.width,q.height,0,ne,U,null)}else if(He){ye&&Ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,Q,q.width,q.height);for(let Ue=0;Ue<6;Ue++){Ke=z[Ue].mipmaps;for(let je=0;je<Ke.length;je++){let ht=Ke[je];_.format!==vi?ne!==null?ye?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,je,0,0,ht.width,ht.height,ne,ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,je,Q,ht.width,ht.height,0,ht.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,je,0,0,ht.width,ht.height,ne,U,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,je,Q,ht.width,ht.height,0,ne,U,ht.data)}}}else{if(Ke=_.mipmaps,ye&&Ge){Ke.length>0&&Le++;let Ue=Ve(z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,Q,Ue.width,Ue.height)}for(let Ue=0;Ue<6;Ue++)if(T){ye?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,z[Ue].width,z[Ue].height,ne,U,z[Ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Q,z[Ue].width,z[Ue].height,0,ne,U,z[Ue].data);for(let je=0;je<Ke.length;je++){let yt=Ke[je].image[Ue].image;ye?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,je+1,0,0,yt.width,yt.height,ne,U,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,je+1,Q,yt.width,yt.height,0,ne,U,yt.data)}}else{ye?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,ne,U,z[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Q,ne,U,z[Ue]);for(let je=0;je<Ke.length;je++){let ht=Ke[je];ye?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,je+1,0,0,ne,U,ht.image[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,je+1,Q,ne,U,ht.image[Ue])}}}w(_)&&_.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Ae.__version=le.version,_.onUpdate&&_.onUpdate(_)}P.__version=_.version}function oe(P,_,N,pe,le,Ae){let De=r.convert(N.format,N.colorSpace),Te=r.convert(N.type),te=A(N.internalFormat,De,Te,N.normalized,N.colorSpace),He=n.get(_),T=n.get(N);if(T.__renderTarget=_,!He.__hasExternalTextures){let z=Math.max(1,_.width>>Ae),q=Math.max(1,_.height>>Ae);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,Ae,te,z,q,_.depth,0,De,Te,null):t.texImage2D(le,Ae,te,z,q,0,De,Te,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Re(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,le,T.__webglTexture,0,Xe(_)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,le,T.__webglTexture,Ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(P,_,N){if(i.bindRenderbuffer(i.RENDERBUFFER,P),_.depthBuffer){let pe=_.depthTexture,le=pe&&pe.isDepthTexture?pe.type:null,Ae=v(_.stencilBuffer,le),De=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Re(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe(_),Ae,_.width,_.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe(_),Ae,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,P)}else{let pe=_.textures;for(let le=0;le<pe.length;le++){let Ae=pe[le],De=r.convert(Ae.format,Ae.colorSpace),Te=r.convert(Ae.type),te=A(Ae.internalFormat,De,Te,Ae.normalized,Ae.colorSpace);Re(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe(_),te,_.width,_.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe(_),te,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,te,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Oe(P,_,N){let pe=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(_.depthTexture);le.__renderTarget=_;let Ae=pe?_.depthTexture.image[0]:_.depthTexture.image;(!le.__webglTexture||Ae.width!==_.width||Ae.height!==_.height)&&(Ae.width=_.width,Ae.height=_.height,_.depthTexture.needsUpdate=!0),pe?xe(_.depthTexture,0):re(_.depthTexture,0);let De=le.__webglTexture,Te=Xe(_),te=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,He=_.depthTexture.format===gs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===fs)Re(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,He,te,De,0,Te):i.framebufferTexture2D(i.FRAMEBUFFER,He,te,De,0);else if(_.depthTexture.format===gs)Re(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,He,te,De,0,Te):i.framebufferTexture2D(i.FRAMEBUFFER,He,te,De,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function We(P){let _=n.get(P),N=P.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==P.depthTexture){let pe=P.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),pe){let le=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,pe.removeEventListener("dispose",le)};pe.addEventListener("dispose",le),_.__depthDisposeCallback=le}_.__boundDepthTexture=pe}if(P.depthTexture&&!_.__autoAllocateDepthBuffer)if(N)for(let pe=0;pe<6;pe++)Oe(_.__webglFramebuffer[pe],P,pe);else P.texture.mipmaps.length>0?Oe(_.__webglFramebuffer[0],P,0):Oe(_.__webglFramebuffer,P,0);else if(N){_.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[pe]),_.__webglDepthbuffer[pe]===void 0)_.__webglDepthbuffer[pe]=i.createRenderbuffer(),Fe(_.__webglDepthbuffer[pe],P,!1);else{let le=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=_.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,Ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,Ae)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Fe(_.__webglDepthbuffer,P,!1);else{let le=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,Ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(P,_,N){let pe=n.get(P);_!==void 0&&oe(pe.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&We(P)}function Je(P){let _=P.texture,N=n.get(P),pe=n.get(_);P.addEventListener("dispose",D),I(P);let le=P.textures,Ae=P.isWebGLCubeRenderTarget===!0,De=le.length>1;if(De||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=_.version,o.memory.textures++),Ae){N.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(_.mipmaps.length>0){N.__webglFramebuffer[Te]=[];for(let te=0;te<_.mipmaps.length;te++)N.__webglFramebuffer[Te][te]=i.createFramebuffer()}else N.__webglFramebuffer[Te]=i.createFramebuffer()}else{if(_.mipmaps.length>0){N.__webglFramebuffer=[];for(let Te=0;Te<_.mipmaps.length;Te++)N.__webglFramebuffer[Te]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(De)for(let Te=0,te=le.length;Te<te;Te++){let He=n.get(le[Te]);He.__webglTexture===void 0&&(He.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Re(P)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let Te=0;Te<le.length;Te++){let te=le[Te];N.__webglColorRenderbuffer[Te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[Te]);let He=r.convert(te.format,te.colorSpace),T=r.convert(te.type),z=A(te.internalFormat,He,T,te.normalized,te.colorSpace,P.isXRRenderTarget===!0),q=Xe(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,z,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,N.__webglColorRenderbuffer[Te])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),Fe(N.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),_e(i.TEXTURE_CUBE_MAP,_);for(let Te=0;Te<6;Te++)if(_.mipmaps.length>0)for(let te=0;te<_.mipmaps.length;te++)oe(N.__webglFramebuffer[Te][te],P,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,te);else oe(N.__webglFramebuffer[Te],P,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);w(_)?y(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(De){for(let Te=0,te=le.length;Te<te;Te++){let He=le[Te],T=n.get(He),z=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(z=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(z,T.__webglTexture),_e(z,He),oe(N.__webglFramebuffer,P,He,i.COLOR_ATTACHMENT0+Te,z,0),w(He)&&y(z)}t.unbindTexture()}else{let Te=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Te=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Te,pe.__webglTexture),_e(Te,_),_.mipmaps.length>0)for(let te=0;te<_.mipmaps.length;te++)oe(N.__webglFramebuffer[te],P,_,i.COLOR_ATTACHMENT0,Te,te);else oe(N.__webglFramebuffer,P,_,i.COLOR_ATTACHMENT0,Te,0);w(_)?y(Te):_.mipmaps.length>0&&i.texParameteri(Te,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&We(P)}function B(P){let _=P.textures;for(let N=0,pe=_.length;N<pe;N++){let le=_[N];if(w(le)&&le.mipmapsAutoUpdate===!0){let Ae=R(P),De=n.get(le).__webglTexture;t.bindTexture(Ae,De),y(Ae),t.unbindTexture()}}}let ct=[];function ze(P){if(P.samples>0){if(Re(P)===!1){let _=P.textures,N=P.width,pe=P.height,le=i.COLOR_BUFFER_BIT,Ae=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(P),Te=_.length>1;if(Te)for(let He=0;He<_.length;He++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let He=0;He<_.length;He++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),Te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[He]);let T=n.get(_[He]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,T,0)}i.blitFramebuffer(0,0,N,pe,0,0,N,pe,le,i.NEAREST),l===!0&&(ct.length=0,ct.push(i.COLOR_ATTACHMENT0+He),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ct.push(Ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ct))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Te)for(let He=0;He<_.length;He++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.RENDERBUFFER,De.__webglColorRenderbuffer[He]);let T=n.get(_[He]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.TEXTURE_2D,T,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let _=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Xe(P){return Math.min(s.maxSamples,P.samples)}function Re(P){let _=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function $e(P){let _=o.render.frame;h.get(P)!==_&&(h.set(P,_),P.update())}function ee(P,_){let N=P.colorSpace,pe=P.format,le=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||N!==Eo&&N!==xs&&(Ut.getTransfer(N)===Xt?(pe!==vi||le!==ii)&&mt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_t("WebGLTextures: Unsupported texture color space:",N)),_}function Ve(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=W,this.getTextureUnits=J,this.setTextureUnits=ge,this.setTexture2D=re,this.setTexture2DArray=ue,this.setTexture3D=fe,this.setTextureCube=xe,this.rebindTextures=ke,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=Re,this.dispose=O}function g_(i,e){function t(n,s=xs){let r,o=Ut.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===Ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ph)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ih)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ch)return i.BYTE;if(n===Rh)return i.SHORT;if(n===eo)return i.UNSIGNED_SHORT;if(n===Il)return i.INT;if(n===Bi)return i.UNSIGNED_INT;if(n===zi)return i.FLOAT;if(n===xi)return i.HALF_FLOAT;if(n===Lh)return i.ALPHA;if(n===Dh)return i.RGB;if(n===vi)return i.RGBA;if(n===fs)return i.DEPTH_COMPONENT;if(n===gs)return i.DEPTH_STENCIL;if(n===Nh)return i.RED;if(n===Nl)return i.RED_INTEGER;if(n===Gs)return i.RG;if(n===Ul)return i.RG_INTEGER;if(n===Fl)return i.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(o===Xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ol||n===Bl||n===zl||n===kl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gl||n===Vl||n===Hl||n===Wl||n===Xl||n===oa||n===ql)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Gl||n===Vl)return o===Xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Hl)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wl)return r.COMPRESSED_R11_EAC;if(n===Xl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oa)return r.COMPRESSED_RG11_EAC;if(n===ql)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===jl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yl)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zl)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jl)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$l)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kl)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jl)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ql)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ec)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tc)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nc)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ic)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sc)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rc)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oc)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ac||n===lc||n===cc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ac)return o===Xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hc||n===uc||n===aa||n===fc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===hc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var x_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vn({vertexShader:x_,fragmentShader:v_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new An(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},su=class extends Ji{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,p=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new iu,u={},M=t.getContextAttributes(),w=null,y=null,R=[],A=[],v=new Ye,S=null,I=null,L=new qn;L.viewport=new Ht;let C=new qn;C.viewport=new Ht;let D=[L,C],X=new Cl,b=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let re=R[k];return re===void 0&&(re=new Gr,R[k]=re),re.getTargetRaySpace()},this.getControllerGrip=function(k){let re=R[k];return re===void 0&&(re=new Gr,R[k]=re),re.getGripSpace()},this.getHand=function(k){let re=R[k];return re===void 0&&(re=new Gr,R[k]=re),re.getHandSpace()};function G(k){let re=A.indexOf(k.inputSource);if(re===-1)return;let ue=R[re];ue!==void 0&&(ue.update(k.inputSource,k.frame,c||o),ue.dispatchEvent({type:k.type,data:k.inputSource}))}function V(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Z);for(let k=0;k<R.length;k++){let re=A[k];re!==null&&(A[k]=null,R[k].disconnect(re))}b=null,O=null,m.reset();for(let k in u)delete u[k];if(e.setRenderTarget(w),d=null,f=null,p=null,s=null,y=null,Y.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),I!==null){let k=I.camera;k.fov=I.fov,k.zoom=I.zoom,k.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&mt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&mt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Z),M.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,fe=null,xe=null;M.depth&&(xe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=M.stencil?gs:fs,fe=M.stencil?hr:Bi);let Ce={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(Ce),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Gn(f.textureWidth,f.textureHeight,{format:vi,type:ii,depthTexture:new ps(f.textureWidth,f.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ue={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Gn(d.framebufferWidth,d.framebufferHeight,{format:vi,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Y.setContext(s),Y.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(k){for(let re=0;re<k.removed.length;re++){let ue=k.removed[re],fe=A.indexOf(ue);fe>=0&&(A[fe]=null,R[fe].disconnect(ue))}for(let re=0;re<k.added.length;re++){let ue=k.added[re],fe=A.indexOf(ue);if(fe===-1){for(let Ce=0;Ce<R.length;Ce++)if(Ce>=A.length){A.push(ue),fe=Ce;break}else if(A[Ce]===null){A[Ce]=ue,fe=Ce;break}if(fe===-1)break}let xe=R[fe];xe&&xe.connect(ue)}}function j(k,re){re===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(re.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let re=k.near,ue=k.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(ue=m.depthFar)),X.near=C.near=L.near=re,X.far=C.far=L.far=ue,(b!==X.near||O!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),b=X.near,O=X.far),X.layers.mask=k.layers.mask|6,L.layers.mask=X.layers.mask&-5,C.layers.mask=X.layers.mask&-3;let fe=k.parent,xe=X.cameras;j(X,fe);for(let Ce=0;Ce<xe.length;Ce++)j(xe[Ce],fe);X.projectionMatrix.copy(L.projectionMatrix),X.projectionMatrixInverse.copy(L.projectionMatrixInverse),I===null&&k.isPerspectiveCamera&&(I={camera:k,fov:k.fov,zoom:k.zoom}),W(k,X,fe)};function W(k,re,ue){ue===null?k.matrix.copy(re.matrixWorld):(k.matrix.copy(ue.matrixWorld),k.matrix.invert(),k.matrix.multiply(re.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(re.projectionMatrix),k.projectionMatrixInverse.copy(re.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Br*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(k){l=k,f!==null&&(f.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(X)},this.getCameraTexture=function(k){return u[k]};let J=null;function ge(k,re){if(h=re.getViewerPose(c||o),g=re,h!==null){let ue=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let fe=!1;ue.length!==X.cameras.length&&(X.cameras.length=0,fe=!0);for(let Ee=0;Ee<ue.length;Ee++){let _e=ue[Ee],Ne=null;if(d!==null)Ne=d.getViewport(_e);else{let ce=p.getViewSubImage(f,_e);Ne=ce.viewport,Ee===0&&(e.setRenderTargetTextures(y,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(y))}let K=D[Ee];K===void 0&&(K=new qn,K.layers.enable(Ee),K.viewport=new Ht,D[Ee]=K),K.matrix.fromArray(_e.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(_e.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),Ee===0&&(X.matrix.copy(K.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),fe===!0&&X.cameras.push(K)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){p=n.getBinding();let Ee=p.getDepthInformation(ue[0]);Ee&&Ee.isValid&&Ee.texture&&m.init(Ee,s.renderState)}if(xe&&xe.includes("camera-access")&&x){e.state.unbindTexture(),p=n.getBinding();for(let Ee=0;Ee<ue.length;Ee++){let _e=ue[Ee].camera;if(_e){let Ne=u[_e];Ne||(Ne=new Fo,u[_e]=Ne);let K=p.getCameraImage(_e);Ne.sourceTexture=K}}}}for(let ue=0;ue<R.length;ue++){let fe=A[ue],xe=R[ue];fe!==null&&xe!==void 0&&xe.update(fe,re,c||o)}J&&J(k,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}let Y=new gd;Y.setAnimationLoop(ge),this.setAnimationLoop=function(k){J=k},this.dispose=function(){}}},__=new on,Ad=new Mt;Ad.set(-1,0,0,0,1,0,0,0,1);function y_(i,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Xh(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,M,w,y){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(m,u):u.isMeshLambertMaterial?(r(m,u),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(m,u),p(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&d(m,u,y)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),x(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?l(m,u,M,w):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Qn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Qn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let M=e.get(u),w=M.envMap,y=M.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(__.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ad),m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,M,w){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*M,m.scale.value=w*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function p(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function d(m,u,M){m.ior.value=u.ior,u.diffuseRoughness>0&&(m.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Qn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.retroreflectivity>0&&(m.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function x(m,u){let M=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function M_(i,e,t,n){let s={},r={};function o(M,w){let y=w.program;n.uniformBlockBinding(M,y,s[M.id])}function a(M,w){let y=s[M.id];y===void 0&&(g(M),y=l(M),s[M.id]=y,M.addEventListener("dispose",m));let R=w.program;n.updateUBOMapping(M,R);let A=e.render.frame;r[M.id]!==A&&(c(M),r[M.id]=A)}function l(M){let w=i.createBuffer(),y=M.__size,R=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,y,R),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(M){let w=s[M.id],y=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let A=0,v=y.length;A<v;A++){let S=y[A];if(Array.isArray(S))for(let I=0,L=S.length;I<L;I++)h(S[I],A,I,R);else h(S,A,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,w,y,R){if(f(M,w,y,R)===!0){let A=M.__offset,v=M.value;if(Array.isArray(v)){let S=0;for(let I=0;I<v.length;I++){let L=v[I],C=x(L,!0);p(L,M.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,M.__data)}}function p(M,w,y){typeof M=="number"||typeof M=="boolean"?w[y]=M:M.isMatrix3?(w[y]=M.elements[0],w[y+1]=M.elements[1],w[y+2]=M.elements[2],w[y+3]=0,w[y+4]=M.elements[3],w[y+5]=M.elements[4],w[y+6]=M.elements[5],w[y+7]=0,w[y+8]=M.elements[6],w[y+9]=M.elements[7],w[y+10]=M.elements[8],w[y+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-y),y):M.toArray(w,y)}function f(M,w,y,R){let A=M.value,v=w+"_"+y;if(Array.isArray(A)){R[v]===void 0&&(R[v]=[]);let S=R[v],I=!1;for(let L=0;L<A.length;L++)d(A[L],S,L)===!0&&(I=!0);return I}return d(A,R,v)}function d(M,w,y){if(w[y]===void 0)return typeof M=="number"||typeof M=="boolean"?w[y]=M:ArrayBuffer.isView(M)?w[y]=M.slice():w[y]=M.clone(),!0;{let R=w[y];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return w[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(R.equals(M)===!1)return R.copy(M),!0}}return!1}function g(M){let w=M.uniforms,y=0,R=16;for(let v=0,S=w.length;v<S;v++){let I=Array.isArray(w[v])?w[v]:[w[v]];for(let L=0,C=I.length;L<C;L++){let D=I[L],X=Array.isArray(D.value)?D.value:[D.value],b=Array.isArray(w[v])||Array.isArray(D.value),O=y;for(let V=0,Z=X.length;V<Z;V++){let j=X[V],W=x(j,b),J=y%R,ge=J%W.boundary,Y=J+ge;y+=ge,Y!==0&&R-Y<W.storage&&(y+=R-Y),V===0&&(O=y),y+=W.storage}let G=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new G((y-O)/Float32Array.BYTES_PER_ELEMENT),D.__offset=O}}let A=y%R;return A>0&&(y+=R-A),M.__size=y,M.__cache={},this}function x(M,w){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?mt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):mt("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(M){let w=M.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function u(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:u}}var S_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ji=null;function b_(){return ji===null&&(ji=new Hr(S_,16,16,Gs,xi),ji.name="DFG_LUT",ji.minFilter=Kn,ji.magFilter=Kn,ji.wrapS=Yi,ji.wrapT=Yi,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}var vc=class{constructor(e={}){let{canvas:t=Of(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ii}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let x=d,m=new Set([Fl,Ul,Nl]),u=new Set([ii,Bi,eo,hr,Ll,Dl]),M=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},R=null,A=null,v=[],S=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,C=!1,D=null,X=null,b=null,O=null;this._outputColorSpace=Jt;let G=0,V=0,Z=null,j=-1,W=null,J=new Ht,ge=new Ht,Y=null,k=new ut(0),re=0,ue=t.width,fe=t.height,xe=1,Ce=null,de=null,Ee=new Ht(0,0,ue,fe),_e=new Ht(0,0,ue,fe),Ne=!1,K=new Is,ce=new al,we=!1,ve=!1,oe=new on,Fe=new H,Oe=new Ht,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function Je(){return Z===null?xe:1}let B=n;function ct(E,$){return t.getContext(E,$)}let ze,Xe,Re,$e,ee,Ve,P,_,N,pe,le,Ae,De,Te,te,He,T,z,q,ne,U,Q,ye;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),B===null){let $="webgl2";if(B=ct($,E),B===null)throw ct($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(E){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),_t("WebGLRenderer: "+E.message),E}function Ge(){ze=new Nx(B),ze.init(),U=new g_(B,ze),Xe=new bx(B,ze,e,U),Re=new p_(B,ze),Xe.reversedDepthBuffer&&f&&Re.buffers.depth.setReversed(!0),X=B.createFramebuffer(),b=B.createFramebuffer(),O=B.createFramebuffer(),$e=new Ox(B),ee=new e_,Ve=new m_(B,ze,Re,ee,Xe,U,$e),P=new Dx(L),_=new zm(B),Q=new Mx(B,_),N=new Ux(B,_,$e,Q),pe=new zx(B,N,_,Q,$e),z=new Bx(B,Xe,Ve),te=new wx(ee),le=new Qv(L,P,ze,Xe,Q,te),Ae=new y_(L,ee),De=new n_,Te=new l_(ze),T=new yx(L,P,Re,pe,g,l),He=new d_(L,pe,Xe),ye=new M_(B,$e,Xe,Re),q=new Sx(B,ze,$e),ne=new Fx(B,ze,$e),$e.programs=le.programs,L.capabilities=Xe,L.extensions=ze,L.properties=ee,L.renderLists=De,L.shadowMap=He,L.state=Re,L.info=$e}x!==ii&&(I=new Gx(x,t.width,t.height,a,s,r));let he=new su(L,B);this.xr=he,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let E=ze.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ze.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(E){E!==void 0&&(xe=E,this.setSize(ue,fe,!1))},this.getSize=function(E){return E.set(ue,fe)},this.setSize=function(E,$,me=!0){if(he.isPresenting){mt("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=E,fe=$,t.width=Math.floor(E*xe),t.height=Math.floor($*xe),me===!0&&(t.style.width=E+"px",t.style.height=$+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,E,$)},this.getDrawingBufferSize=function(E){return E.set(ue*xe,fe*xe).floor()},this.setDrawingBufferSize=function(E,$,me){ue=E,fe=$,xe=me,t.width=Math.floor(E*me),t.height=Math.floor($*me),this.setViewport(0,0,E,$)},this.setEffects=function(E){if(x===ii){_t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let $=0;$<E.length;$++)if(E[$].isOutputPass===!0){mt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(J)},this.getViewport=function(E){return E.copy(Ee)},this.setViewport=function(E,$,me,se){E.isVector4?Ee.set(E.x,E.y,E.z,E.w):Ee.set(E,$,me,se),Re.viewport(J.copy(Ee).multiplyScalar(Je()).round())},this.getScissor=function(E){return E.copy(_e)},this.setScissor=function(E,$,me,se){E.isVector4?_e.set(E.x,E.y,E.z,E.w):_e.set(E,$,me,se),Re.scissor(ge.copy(_e).multiplyScalar(Je()).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(E){Re.setScissorTest(Ne=E)},this.setOpaqueSort=function(E){Ce=E},this.setTransparentSort=function(E){de=E},this.getClearColor=function(E){return E.copy(T.getClearColor())},this.setClearColor=function(){T.setClearColor(...arguments)},this.getClearAlpha=function(){return T.getClearAlpha()},this.setClearAlpha=function(){T.setClearAlpha(...arguments)},this.clear=function(E=!0,$=!0,me=!0){let se=0;if(E){let ae=!1;if(Z!==null){let Ze=Z.texture.format;ae=m.has(Ze)}if(ae){let Ze=Z.texture.type,Ie=u.has(Ze),be=T.getClearColor(),qe=T.getClearAlpha(),et=be.r,ft=be.g,pt=be.b;Ie?(M[0]=et,M[1]=ft,M[2]=pt,M[3]=qe,B.clearBufferuiv(B.COLOR,0,M)):(w[0]=et,w[1]=ft,w[2]=pt,w[3]=qe,B.clearBufferiv(B.COLOR,0,w))}else se|=B.COLOR_BUFFER_BIT}$&&(se|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),me&&(se|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),se!==0&&B.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),D=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),T.dispose(),De.dispose(),Te.dispose(),Ve.dispose(),ee.dispose(),P.dispose(),pe.dispose(),N.dispose(),Q.dispose(),ye.dispose(),le.dispose(),he.dispose(),he.removeEventListener("sessionstart",Gt),he.removeEventListener("sessionend",Se),nt.stop()};function Le(E){E.preventDefault(),Ro("WebGLRenderer: Context Lost."),C=!0}function Ke(){Ro("WebGLRenderer: Context Restored."),C=!1;let E=$e.autoReset,$=He.enabled,me=He.autoUpdate,se=He.needsUpdate,ae=He.type;Ge(),$e.autoReset=E,He.enabled=$,He.autoUpdate=me,He.needsUpdate=se,He.type=ae}function Ue(E){_t("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function je(E){let $=E.target;$.removeEventListener("dispose",je),ht($)}function ht(E){yt(E),ee.remove(E)}function yt(E){let $=ee.get(E).programs;$!==void 0&&($.forEach(function(me){le.releaseProgram(me)}),E.isShaderMaterial&&le.releaseShaderCache(E))}this.renderBufferDirect=function(E,$,me,se,ae,Ze){$===null&&($=We);let Ie=ae.isMesh&&ae.matrixWorld.determinantAffine()<0,be=Hn(E,$,me,se,ae);Re.setMaterial(se,Ie);let qe=me.index,et=1;if(se.wireframe===!0){if(qe=N.getWireframeAttribute(me),qe===void 0)return;et=2}let ft=me.drawRange,pt=me.attributes.position,st=ft.start*et,F=(ft.start+ft.count)*et;Ze!==null&&(st=Math.max(st,Ze.start*et),F=Math.min(F,(Ze.start+Ze.count)*et)),qe!==null?(st=Math.max(st,0),F=Math.min(F,qe.count)):pt!=null&&(st=Math.max(st,0),F=Math.min(F,pt.count));let ie=F-st;if(ie<0||ie===1/0)return;Q.setup(ae,se,be,me,qe);let Me,Pe=q;if(qe!==null&&(Me=_.get(qe),Pe=ne,Pe.setIndex(Me)),ae.isMesh)se.wireframe===!0?(Re.setLineWidth(se.wireframeLinewidth*Je()),Pe.setMode(B.LINES)):Pe.setMode(B.TRIANGLES);else if(ae.isLine){let ot=se.linewidth;ot===void 0&&(ot=1),Re.setLineWidth(ot*Je()),ae.isLineSegments?Pe.setMode(B.LINES):ae.isLineLoop?Pe.setMode(B.LINE_LOOP):Pe.setMode(B.LINE_STRIP)}else ae.isPoints?Pe.setMode(B.POINTS):ae.isSprite&&Pe.setMode(B.TRIANGLES);if(ae.isBatchedMesh)if(ze.get("WEBGL_multi_draw"))Pe.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{let ot=ae._multiDrawStarts,Be=ae._multiDrawCounts,dt=ae._multiDrawCount,tt=qe?_.get(qe).bytesPerElement:1,Ot=ee.get(se).currentProgram.getUniforms();for(let At=0;At<dt;At++)Ot.setValue(B,"_gl_DrawID",At),Pe.render(ot[At]/tt,Be[At])}else if(ae.isInstancedMesh)Pe.renderInstances(st,ie,ae.count);else if(me.isInstancedBufferGeometry){let ot=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,Be=Math.min(me.instanceCount,ot);Pe.renderInstances(st,ie,Be)}else Pe.render(st,ie)};function Qt(E,$,me,se){D!==null&&E.isNodeMaterial&&D.setObject(se,E),we===!0&&te.setState(E,me,!1),E.transparent===!0&&E.side===ni&&E.forceSinglePass===!1?(E.side=Qn,E.needsUpdate=!0,tn(E,$,se),E.side=zs,E.needsUpdate=!0,tn(E,$,se),E.side=ni):tn(E,$,se)}this.compile=function(E,$,me=null){me===null&&(me=E),D!==null&&D.renderStart(E,$,me),A=Te.get(me),A.init($),S.push(A),me.traverseVisible(function(ae){ae.isLight&&ae.layers.test($.layers)&&(A.pushLight(ae),ae.castShadow&&A.pushShadow(ae))}),E!==me&&E.traverseVisible(function(ae){ae.isLight&&ae.layers.test($.layers)&&(A.pushLight(ae),ae.castShadow&&A.pushShadow(ae))}),A.setupLights(),D!==null&&D.updateLights(A.state.lightsArray),ve=this.localClippingEnabled,we=te.init(this.clippingPlanes,ve),we===!0&&te.setGlobalState(this.clippingPlanes,$),D!==null&&He.render(A.state.shadowsArray,me,$);let se=new Set;return E.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;let Ze=ae.material;if(Ze)if(Array.isArray(Ze))for(let Ie=0;Ie<Ze.length;Ie++){let be=Ze[Ie];Qt(be,me,$,ae),se.add(be)}else Qt(Ze,me,$,ae),se.add(Ze)}),A=S.pop(),D!==null&&D.renderEnd(),se},this.compileAsync=function(E,$,me=null){let se=this.compile(E,$,me);return new Promise(ae=>{function Ze(){if(se.forEach(function(Ie){let qe=ee.get(Ie).currentProgram;(qe===void 0||qe.isReady())&&se.delete(Ie)}),se.size===0){ae(E);return}setTimeout(Ze,10)}ze.get("KHR_parallel_shader_compile")!==null?Ze():setTimeout(Ze,10)})};let Ct=null;function ai(E){Ct&&Ct(E)}function Gt(){nt.stop()}function Se(){nt.start()}let nt=new gd;nt.setAnimationLoop(ai),typeof self<"u"&&nt.setContext(self),this.setAnimationLoop=function(E){Ct=E,he.setAnimationLoop(E),E===null?nt.stop():nt.start()},he.addEventListener("sessionstart",Gt),he.addEventListener("sessionend",Se),this.render=function(E,$){if($!==void 0&&$.isCamera!==!0){_t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(E,$);let me=he.enabled===!0&&he.isPresenting===!0,se=I!==null&&(Z===null||me)&&I.begin(L,Z);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera($),$=he.getCamera()),E.isScene===!0&&E.onBeforeRender(L,E,$,Z),A=Te.get(E,S.length),A.init($),A.state.textureUnits=Ve.getTextureUnits(),S.push(A),oe.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?ce.setFromArrayCamera($):K.setFromProjectionMatrix(oe,bi,$.reversedDepth),ve=this.localClippingEnabled,we=te.init(this.clippingPlanes,ve),R=De.get(E,v.length),R.init(),v.push(R),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let Ie=L.xr.getDepthSensingMesh();Ie!==null&&It(Ie,$,-1/0,L.sortObjects)}It(E,$,0,L.sortObjects),R.finish(),D!==null&&D.updateLights(A.state.lightsArray),L.sortObjects===!0&&R.sort(Ce,de),ke=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,ke&&T.addToRenderList(R,E),this.info.autoReset===!0&&this.info.reset(),we===!0&&te.beginShadows();let ae=A.state.shadowsArray;if(He.render(ae,E,$),we===!0&&te.endShadows(),(se&&I.hasRenderPass())===!1){let Ie=R.opaque,be=R.transmissive;if(A.setupLights(),$.isArrayCamera){let qe=$.cameras;if(be.length>0)for(let et=0,ft=qe.length;et<ft;et++){let pt=qe[et];it(Ie,be,E,pt)}ke&&T.render(E);for(let et=0,ft=qe.length;et<ft;et++){let pt=qe[et];Ft(R,E,pt,pt.viewport)}}else be.length>0&&it(Ie,be,E,$),ke&&T.render(E),Ft(R,E,$)}Z!==null&&V===0&&(Ve.updateMultisampleRenderTarget(Z),Ve.updateRenderTargetMipmap(Z)),se&&I.end(L),E.isScene===!0&&E.onAfterRender(L,E,$),Q.resetDefaultState(),j=-1,W=null,S.pop(),S.length>0?(A=S[S.length-1],Ve.setTextureUnits(A.state.textureUnits),we===!0&&te.setGlobalState(L.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?R=v[v.length-1]:R=null,D!==null&&D.renderEnd()};function It(E,$,me,se){if(E.visible===!1)return;if(E.layers.test($.layers)){if(E.isGroup)me=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update($);else if(E.isLight)A.pushLight(E),E.castShadow&&A.pushShadow(E);else if(E.isSprite){let Ie=$.isArrayCamera?ce:K;if(!E.frustumCulled||E.intersectsFrustum(Ie)){se&&Oe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(oe);let be=pe.update(E),qe=E.material;qe.visible&&R.push(E,be,qe,me,Oe.z,null,$)}}else if(E.isMesh||E.isLine||E.isPoints){let Ie=$.isArrayCamera?ce:K;if(!E.frustumCulled||E.intersectsFrustum(Ie)){let be=pe.update(E),qe=E.material;if(se&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Oe.copy(E.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Oe.copy(be.boundingSphere.center)),Oe.applyMatrix4(E.matrixWorld).applyMatrix4(oe)),Array.isArray(qe)){let et=be.groups;for(let ft=0,pt=et.length;ft<pt;ft++){let st=et[ft],F=qe[st.materialIndex];F&&F.visible&&R.push(E,be,F,me,Oe.z,st,$)}}else qe.visible&&R.push(E,be,qe,me,Oe.z,null,$)}}}let Ze=E.children;for(let Ie=0,be=Ze.length;Ie<be;Ie++)It(Ze[Ie],$,me,se)}function Ft(E,$,me,se){let{opaque:ae,transmissive:Ze,transparent:Ie}=E;A.setupLightsView(me),we===!0&&te.setGlobalState(L.clippingPlanes,me),se&&Re.viewport(J.copy(se)),ae.length>0&&en(ae,$,me),Ze.length>0&&en(Ze,$,me),Ie.length>0&&en(Ie,$,me),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function it(E,$,me,se){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[se.id]===void 0){let st=ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[se.id]=new Gn(1,1,{generateMipmaps:!0,type:st?xi:ii,minFilter:gi,samples:Math.max(4,Xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ut.workingColorSpace})}let Ze=A.state.transmissionRenderTarget[se.id],Ie=se.viewport||J;Ze.setSize(Ie.z*L.transmissionResolutionScale,Ie.w*L.transmissionResolutionScale);let be=L.getRenderTarget(),qe=L.getActiveCubeFace(),et=L.getActiveMipmapLevel();L.setRenderTarget(Ze),L.getClearColor(k),re=L.getClearAlpha(),re<1&&L.setClearColor(16777215,.5),L.clear(),ke&&T.render(me);let ft=L.toneMapping;L.toneMapping=Ki;let pt=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),A.setupLightsView(se),we===!0&&te.setGlobalState(L.clippingPlanes,se),en(E,me,se),Ve.updateMultisampleRenderTarget(Ze),Ve.updateRenderTargetMipmap(Ze),ze.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let F=0,ie=$.length;F<ie;F++){let Me=$[F],{object:Pe,geometry:ot,material:Be,group:dt}=Me;if(Be.side===ni&&Pe.layers.test(se.layers)){let tt=Be.side;Be.side=Qn,Be.needsUpdate=!0,Zt(Pe,me,se,ot,Be,dt),Be.side=tt,Be.needsUpdate=!0,st=!0}}st===!0&&(Ve.updateMultisampleRenderTarget(Ze),Ve.updateRenderTargetMipmap(Ze))}L.setRenderTarget(be,qe,et),L.setClearColor(k,re),pt!==void 0&&(se.viewport=pt),L.toneMapping=ft}function en(E,$,me){let se=$.isScene===!0?$.overrideMaterial:null;for(let ae=0,Ze=E.length;ae<Ze;ae++){let Ie=E[ae],{object:be,geometry:qe,group:et}=Ie,ft=Ie.material;ft.allowOverride===!0&&se!==null&&(ft=se),be.layers.test(me.layers)&&Zt(be,$,me,qe,ft,et)}}function Zt(E,$,me,se,ae,Ze){D!==null&&ae.isNodeMaterial&&D.setObject(E,ae),E.onBeforeRender(L,$,me,se,ae,Ze),E.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),ae.onBeforeRender(L,$,me,se,E,Ze),ae.transparent===!0&&ae.side===ni&&ae.forceSinglePass===!1?(ae.side=Qn,ae.needsUpdate=!0,L.renderBufferDirect(me,$,se,ae,E,Ze),ae.side=zs,ae.needsUpdate=!0,L.renderBufferDirect(me,$,se,ae,E,Ze),ae.side=ni):L.renderBufferDirect(me,$,se,ae,E,Ze),E.onAfterRender(L,$,me,se,ae,Ze)}function hn(E){let $=0;for(let me of E)me.texture!==null&&$++;return $}function tn(E,$,me){$.isScene!==!0&&($=We);let se=ee.get(E),ae=A.state.lights,Ze=A.state.shadowsArray,Ie=ae.state.version,be=le.getParameters(E,ae.state,Ze,$,me,A.state.lightProbeGridArray),qe=le.getProgramCacheKey(be),et=se.programs;se.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?$.environment:null,se.fog=$.fog;let ft=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;se.envMap=P.get(E.envMap||se.environment,ft),se.envMapRotation=se.environment!==null&&E.envMap===null?$.environmentRotation:E.envMapRotation,et===void 0&&(E.addEventListener("dispose",je),et=new Map,se.programs=et,se.programVariants=new Map);let pt=et.get(qe);if(pt!==void 0){if(se.currentProgram===pt&&se.lightsStateVersion===Ie)return bt(E,be),pt}else be.uniforms=le.getUniforms(E),D!==null&&E.isNodeMaterial&&D.build(E,me,be),E.onBeforeCompile(be,L),pt=le.acquireProgram(be,qe),et.set(qe,pt),se.uniforms=be.uniforms;let st=se.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(st.clippingPlanes=te.uniform),bt(E,be),se.needsLights=mn(E),se.lightsStateVersion=Ie,se.needsLights&&(st.ambientLightColor.value=ae.state.ambient,st.lightProbe.value=ae.state.probe,st.sunLights.value=ae.state.sun,st.sunLightShadows.value=ae.state.sunShadow,st.directionalLights.value=ae.state.directional,st.directionalLightShadows.value=ae.state.directionalShadow,st.spotLights.value=ae.state.spot,st.spotLightShadows.value=ae.state.spotShadow,st.rectAreaLights.value=ae.state.rectArea,st.ltc_1.value=ae.state.rectAreaLTC1,st.ltc_2.value=ae.state.rectAreaLTC2,st.pointLights.value=ae.state.point,st.pointLightShadows.value=ae.state.pointShadow,st.hemisphereLights.value=ae.state.hemi,st.sunShadowMatrix.value=ae.state.sunShadowMatrix,st.sunShadowCascade.value=ae.state.sunShadowCascade,st.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,st.spotLightMatrix.value=ae.state.spotLightMatrix,st.spotLightMap.value=ae.state.spotLightMap,st.pointShadowMatrix.value=ae.state.pointShadowMatrix),se.numLightProbeGrids=hn(A.state.lightProbeGridArray),se.currentProgram=pt,se.uniformsList=null,pt}function nn(E,$,me,se,ae){let Ze=ee.get(E),Ie=Ze.currentProgram.id+","+se+","+ae,be=Ze.programVariants.get(Ie);return be===void 0?(be=tn(E,$,me),Ze.programVariants.set(Ie,be)):(Ze.currentProgram=be,Ze.uniformsList=null,Ze.outputColorSpace=se,Ze.toneMapping=ae),be}function Dt(E){if(E.uniformsList===null){let $=E.currentProgram.getUniforms();E.uniformsList=to.seqWithValue($.seq,E.uniforms)}return E.uniformsList}function bt(E,$){let me=ee.get(E);me.outputColorSpace=$.outputColorSpace,me.batching=$.batching,me.batchingColor=$.batchingColor,me.instancing=$.instancing,me.instancingColor=$.instancingColor,me.instancingMorph=$.instancingMorph,me.skinning=$.skinning,me.morphTargets=$.morphTargets,me.morphNormals=$.morphNormals,me.morphColors=$.morphColors,me.morphTargetsCount=$.morphTargetsCount,me.numClippingPlanes=$.numClippingPlanes,me.numIntersection=$.numClipIntersection,me.vertexAlphas=$.vertexAlphas,me.vertexTangents=$.vertexTangents,me.toneMapping=$.toneMapping}function Hn(E,$,me,se,ae){$.isScene!==!0&&($=We),Ve.resetTextureUnits();let Ze=$.fog,Ie=se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial?$.environment:null,be=Z===null?L.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Ut.workingColorSpace,qe=se.isMeshStandardMaterial||se.isMeshLambertMaterial&&!se.envMap||se.isMeshPhongMaterial&&!se.envMap,et=P.get(se.envMap||Ie,qe),ft=se.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,pt=!!me.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),st=!!me.morphAttributes.position,F=!!me.morphAttributes.normal,ie=!!me.morphAttributes.color,Me=Ki;se.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Me=L.toneMapping);let Pe=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,ot=Pe!==void 0?Pe.length:0,Be=ee.get(se),dt=A.state.lights;if(we===!0&&(ve===!0||E!==W)){let vt=E===W&&se.id===j;te.setState(se,E,vt)}let tt=!1,Ot=!1;se.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==dt.state.version||ae.isBatchedMesh&&Be.batching===!1||!ae.isBatchedMesh&&Be.batching===!0||ae.isBatchedMesh&&Be.batchingColor===!0&&ae._colorsTexture===null||ae.isBatchedMesh&&Be.batchingColor===!1&&ae._colorsTexture!==null||ae.isInstancedMesh&&Be.instancing===!1||!ae.isInstancedMesh&&Be.instancing===!0||ae.isSkinnedMesh&&Be.skinning===!1||!ae.isSkinnedMesh&&Be.skinning===!0||ae.isInstancedMesh&&Be.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&Be.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&Be.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&Be.instancingMorph===!1&&ae.morphTexture!==null||Be.envMap!==et||se.fog===!0&&Be.fog!==Ze||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==te.numPlanes||Be.numIntersection!==te.numIntersection)||Be.vertexAlphas!==ft||Be.vertexTangents!==pt||Be.morphTargets!==st||Be.morphNormals!==F||Be.morphColors!==ie||Be.morphTargetsCount!==ot||Be.numLightProbeGrids!==hn(A.state.lightProbeGridArray)?tt=!0:(Be.outputColorSpace!==be||Be.toneMapping!==Me)&&(Ot=!0):(tt=!0,Be.__version=se.version);let At=Be.currentProgram;(tt===!0||Ot===!0)&&(At=Ot===!0?nn(se,$,ae,be,Me):tn(se,$,ae),D&&se.isNodeMaterial&&D.onUpdateProgram(se,At,Be));let pn=!1,Bt=!1,gn=!1,at=At.getUniforms(),Qe=Be.uniforms;if(Re.useProgram(At.program)&&(pn=!0,Bt=!0,gn=!0),se.id!==j&&(j=se.id,Bt=!0),pn||W!==E){Re.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),at.setValue(B,"projectionMatrix",E.projectionMatrix),at.setValue(B,"viewMatrix",E.matrixWorldInverse);let wt=at.map.cameraPosition;wt!==void 0&&wt.setValue(B,Fe.setFromMatrixPosition(E.matrixWorld)),Xe.logarithmicDepthBuffer&&at.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&at.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),W!==E&&(W=E,Bt=!0,gn=!0)}if(Be.needsLights&&(dt.state.sunShadowMap.length>0&&at.setValue(B,"sunShadowMap",dt.state.sunShadowMap,Ve),dt.state.directionalShadowMap.length>0&&at.setValue(B,"directionalShadowMap",dt.state.directionalShadowMap,Ve),dt.state.spotShadowMap.length>0&&at.setValue(B,"spotShadowMap",dt.state.spotShadowMap,Ve),dt.state.pointShadowMap.length>0&&at.setValue(B,"pointShadowMap",dt.state.pointShadowMap,Ve)),ae.isSkinnedMesh){at.setOptional(B,ae,"bindMatrix"),at.setOptional(B,ae,"bindMatrixInverse");let vt=ae.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),at.setValue(B,"boneTexture",vt.boneTexture,Ve))}ae.isBatchedMesh&&(at.setOptional(B,ae,"batchingTexture"),at.setValue(B,"batchingTexture",ae._matricesTexture,Ve),at.setOptional(B,ae,"batchingIdTexture"),at.setValue(B,"batchingIdTexture",ae._indirectTexture,Ve),at.setOptional(B,ae,"batchingColorTexture"),ae._colorsTexture!==null&&at.setValue(B,"batchingColorTexture",ae._colorsTexture,Ve));let lt=me.morphAttributes;if((lt.position!==void 0||lt.normal!==void 0||lt.color!==void 0)&&z.update(ae,me,At),(Bt||Be.receiveShadow!==ae.receiveShadow)&&(Be.receiveShadow=ae.receiveShadow,at.setValue(B,"receiveShadow",ae.receiveShadow)),(se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial)&&se.envMap===null&&$.environment!==null&&(Qe.envMapIntensity.value=$.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=b_()),Bt){if(at.setValue(B,"toneMappingExposure",L.toneMappingExposure),Be.needsLights&&sn(Qe,gn),Ze&&se.fog===!0&&Ae.refreshFogUniforms(Qe,Ze),Ae.refreshMaterialUniforms(Qe,se,xe,fe,A.state.transmissionRenderTarget[E.id]),Be.needsLights&&Be.numLightProbeGrids>0){let vt=y,wt=0;for(let En of A.state.lightProbeGridArray)En.texture!==null&&(vt.textures[wt]=En.texture,vt.min[wt]=En.boundingBox.min,vt.max[wt]=En.boundingBox.max,vt.resolution[wt]=En.resolution,wt++);for(let En in vt)vt[En].length=wt;Qe.probesSH.value=vt.textures,Qe.probesMin.value=vt.min,Qe.probesMax.value=vt.max,Qe.probesResolution.value=vt.resolution}to.upload(B,Dt(Be),Qe,Ve)}if(se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(to.upload(B,Dt(Be),Qe,Ve),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&at.setValue(B,"center",ae.center),at.setValue(B,"modelViewMatrix",ae.modelViewMatrix),at.setValue(B,"normalMatrix",ae.normalMatrix),at.setValue(B,"modelMatrix",ae.matrixWorld),se.uniformsGroups!==void 0){let vt=se.uniformsGroups;for(let wt=0,En=vt.length;wt<En;wt++){let Vt=vt[wt];ye.update(Vt,At),ye.bind(Vt,At)}}return At}function sn(E,$){E.ambientLightColor.needsUpdate=$,E.lightProbe.needsUpdate=$,E.sunLights.needsUpdate=$,E.sunLightShadows.needsUpdate=$,E.directionalLights.needsUpdate=$,E.directionalLightShadows.needsUpdate=$,E.pointLights.needsUpdate=$,E.pointLightShadows.needsUpdate=$,E.spotLights.needsUpdate=$,E.spotLightShadows.needsUpdate=$,E.rectAreaLights.needsUpdate=$,E.hemisphereLights.needsUpdate=$}function mn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(E,$,me){let se=ee.get(E);se.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),ee.get(E.texture).__webglTexture=$,ee.get(E.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:me,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,$){let me=ee.get(E);me.__webglFramebuffer=$,me.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(E,$=0,me=0){Z=E,G=$,V=me;let se=null,ae=!1,Ze=!1;if(E){let be=ee.get(E);if(be.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(B.FRAMEBUFFER,be.__webglFramebuffer),J.copy(E.viewport),ge.copy(E.scissor),Y=E.scissorTest,Re.viewport(J),Re.scissor(ge),Re.setScissorTest(Y),j=-1;return}else if(be.__webglFramebuffer===void 0)Ve.setupRenderTarget(E);else if(be.__hasExternalTextures)Ve.rebindTextures(E,ee.get(E.texture).__webglTexture,ee.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ft=E.depthTexture;if(be.__boundDepthTexture!==ft){if(ft!==null&&ee.has(ft)&&(E.width!==ft.image.width||E.height!==ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(E)}}let qe=E.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Ze=!0);let et=ee.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(et[$])?se=et[$][me]:se=et[$],ae=!0):E.samples>0&&Ve.useMultisampledRTT(E)===!1?se=ee.get(E).__webglMultisampledFramebuffer:Array.isArray(et)?se=et[me]:se=et,J.copy(E.viewport),ge.copy(E.scissor),Y=E.scissorTest}else J.copy(Ee).multiplyScalar(xe).floor(),ge.copy(_e).multiplyScalar(xe).floor(),Y=Ne;if(me!==0&&(se=X),Re.bindFramebuffer(B.FRAMEBUFFER,se)&&Re.drawBuffers(E,se),Re.viewport(J),Re.scissor(ge),Re.setScissorTest(Y),ae){let be=ee.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+$,be.__webglTexture,me)}else if(Ze){let be=$;for(let qe=0;qe<E.textures.length;qe++){let et=ee.get(E.textures[qe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+qe,et.__webglTexture,me,be)}}else if(E!==null&&me!==0){let be=ee.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,be.__webglTexture,me)}j=-1};function rn(E){let $=ee.get(E);return($.__readFormat!==E.format||$.__readType!==E.type)&&($.__readFormat=E.format,$.__readType=E.type,$.__formatReadable=Xe.textureFormatReadable(E.format),$.__typeReadable=Xe.textureTypeReadable(E.type)),$}this.readRenderTargetPixels=function(E,$,me,se,ae,Ze,Ie,be=0){if(!(E&&E.isWebGLRenderTarget)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=ee.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ie!==void 0&&(qe=qe[Ie],Array.isArray(qe)&&(qe=qe[0])),qe){Re.bindFramebuffer(B.FRAMEBUFFER,qe);try{let et=E.textures[be],ft=et.format,pt=et.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+be);let st=rn(et);if(st.__formatReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(st.__typeReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=E.width-se&&me>=0&&me<=E.height-ae&&B.readPixels($,me,se,ae,U.convert(ft),U.convert(pt),Ze)}finally{let et=Z!==null?ee.get(Z).__webglFramebuffer:null;Re.bindFramebuffer(B.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(E,$,me,se,ae,Ze,Ie,be=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=ee.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ie!==void 0&&(qe=qe[Ie],Array.isArray(qe)&&(qe=qe[0])),qe)if($>=0&&$<=E.width-se&&me>=0&&me<=E.height-ae){Re.bindFramebuffer(B.FRAMEBUFFER,qe);let et=E.textures[be],ft=et.format,pt=et.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+be);let st=rn(et);if(st.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(st.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let F=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,F),B.bufferData(B.PIXEL_PACK_BUFFER,Ze.byteLength,B.STREAM_READ),B.readPixels($,me,se,ae,U.convert(ft),U.convert(pt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let ie=Z!==null?ee.get(Z).__webglFramebuffer:null;Re.bindFramebuffer(B.FRAMEBUFFER,ie);let Me=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await zf(B,Me,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,F),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ze),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(F),B.deleteSync(Me),Ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,$=null,me=0){let se=Math.pow(2,-me),ae=Math.floor(E.image.width*se),Ze=Math.floor(E.image.height*se),Ie=$!==null?$.x:0,be=$!==null?$.y:0;Ve.setTexture2D(E,0),B.copyTexSubImage2D(B.TEXTURE_2D,me,0,0,Ie,be,ae,Ze),Re.unbindTexture()},this.copyTextureToTexture=function(E,$,me=null,se=null,ae=0,Ze=0){let Ie,be,qe,et,ft,pt,st,F,ie,Me=E.isCompressedTexture?E.mipmaps[Ze]:E.image;if(me!==null)Ie=me.max.x-me.min.x,be=me.max.y-me.min.y,qe=me.isBox3?me.max.z-me.min.z:1,et=me.min.x,ft=me.min.y,pt=me.isBox3?me.min.z:0;else{let at=Math.pow(2,-ae);Ie=Math.floor(Me.width*at),be=Math.floor(Me.height*at),E.isDataArrayTexture?qe=Me.depth:E.isData3DTexture?qe=Math.floor(Me.depth*at):qe=1,et=0,ft=0,pt=0}se!==null?(st=se.x,F=se.y,ie=se.z):(st=0,F=0,ie=0);let Pe=U.convert($.format),ot=U.convert($.type),Be;$.isData3DTexture?(Ve.setTexture3D($,0),Be=B.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Ve.setTexture2DArray($,0),Be=B.TEXTURE_2D_ARRAY):(Ve.setTexture2D($,0),Be=B.TEXTURE_2D),Re.activeTexture(B.TEXTURE0),Re.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,$.flipY),Re.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Re.pixelStorei(B.UNPACK_ALIGNMENT,$.unpackAlignment);let dt=Re.getParameter(B.UNPACK_ROW_LENGTH),tt=Re.getParameter(B.UNPACK_IMAGE_HEIGHT),Ot=Re.getParameter(B.UNPACK_SKIP_PIXELS),At=Re.getParameter(B.UNPACK_SKIP_ROWS),pn=Re.getParameter(B.UNPACK_SKIP_IMAGES);Re.pixelStorei(B.UNPACK_ROW_LENGTH,Me.width),Re.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Me.height),Re.pixelStorei(B.UNPACK_SKIP_PIXELS,et),Re.pixelStorei(B.UNPACK_SKIP_ROWS,ft),Re.pixelStorei(B.UNPACK_SKIP_IMAGES,pt);let Bt=E.isDataArrayTexture||E.isData3DTexture,gn=$.isDataArrayTexture||$.isData3DTexture;if(E.isDepthTexture){let at=ee.get(E),Qe=ee.get($),lt=ee.get(at.__renderTarget),vt=ee.get(Qe.__renderTarget);Re.bindFramebuffer(B.READ_FRAMEBUFFER,lt.__webglFramebuffer),Re.bindFramebuffer(B.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let wt=0;wt<qe;wt++)Bt&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ee.get(E).__webglTexture,ae,pt+wt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ee.get($).__webglTexture,Ze,ie+wt)),B.blitFramebuffer(et,ft,et+Ie,ft+be,st,F,st+Ie,F+be,B.DEPTH_BUFFER_BIT,B.NEAREST);Re.bindFramebuffer(B.READ_FRAMEBUFFER,null),Re.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(ae!==0||E.isRenderTargetTexture||ee.has(E)){let at=ee.get(E),Qe=ee.get($);Re.bindFramebuffer(B.READ_FRAMEBUFFER,b),Re.bindFramebuffer(B.DRAW_FRAMEBUFFER,O);for(let lt=0;lt<qe;lt++)Bt?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,at.__webglTexture,ae,pt+lt):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,at.__webglTexture,ae),gn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Qe.__webglTexture,Ze,ie+lt):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Qe.__webglTexture,Ze),ae!==0?B.blitFramebuffer(et,ft,et+Ie,ft+be,st,F,st+Ie,F+be,B.COLOR_BUFFER_BIT,B.NEAREST):gn?B.copyTexSubImage3D(Be,Ze,st,F,ie+lt,et,ft,Ie,be):B.copyTexSubImage2D(Be,Ze,st,F,et,ft,Ie,be);Re.bindFramebuffer(B.READ_FRAMEBUFFER,null),Re.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else gn?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(Be,Ze,st,F,ie,Ie,be,qe,Pe,ot,Me.data):$.isCompressedArrayTexture?B.compressedTexSubImage3D(Be,Ze,st,F,ie,Ie,be,qe,Pe,Me.data):B.texSubImage3D(Be,Ze,st,F,ie,Ie,be,qe,Pe,ot,Me):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ze,st,F,Ie,be,Pe,ot,Me.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ze,st,F,Me.width,Me.height,Pe,Me.data):B.texSubImage2D(B.TEXTURE_2D,Ze,st,F,Ie,be,Pe,ot,Me);Re.pixelStorei(B.UNPACK_ROW_LENGTH,dt),Re.pixelStorei(B.UNPACK_IMAGE_HEIGHT,tt),Re.pixelStorei(B.UNPACK_SKIP_PIXELS,Ot),Re.pixelStorei(B.UNPACK_SKIP_ROWS,At),Re.pixelStorei(B.UNPACK_SKIP_IMAGES,pn),Ze===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&B.generateMipmap(Be),Re.unbindTexture()},this.initRenderTarget=function(E){ee.get(E).__webglFramebuffer===void 0&&Ve.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ve.setTextureCube(E,0):E.isData3DTexture?Ve.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ve.setTexture2DArray(E,0):Ve.setTexture2D(E,0),Re.unbindTexture()},this.resetState=function(){G=0,V=0,Z=null,Re.reset(),Q.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ut._getUnpackColorSpace()}};function Ed(i,e,t,n){let s=new $t,r=matchMedia("(prefers-reduced-motion:reduce)"),o=matchMedia("(max-height:520px) and (min-aspect-ratio: 5/4)"),a=[],l=new Set,c=new $t,h,p=!1,f=!1;function d(ve,oe){let Fe=h.geometry;Fe.boundingBox||Fe.computeBoundingBox();let Oe=Fe.boundingBox.getSize(new H),We=Fe.boundingBox.getCenter(new H),ke=186;h.scale.set((ve+36)/Oe.x,(oe+50)/Oe.y,ke/Oe.z),h.position.copy(We).multiply(h.scale).negate().add(new H(0,-9,-ke/2-1)),s.userData.support={node:s,x:5960*h.scale.x,y:h.position.y-9130*h.scale.y,z:h.position.z+9500*h.scale.z},c.visible=!1,s.add(h)}e.then(ve=>{if(!p){if(f=!0,!ve){n();return}h=ve.clone(),d(...fe()),n()}});let g=ve=>(l.add(ve),ve),x=(ve,oe,Fe,Oe,We,ke)=>{let Je=new St(g(oe),g(Fe));return Je.position.set(Oe,-We,ke),ve.add(Je),Je};function m(ve,oe=0,Fe=0){return g(new vn({uniforms:{paint:{value:new ut(ve).convertLinearToSRGB()},metal:{value:oe},lit:{value:Fe}},vertexShader:`varying vec3 N,V; varying vec2 xy;
    void main(){vec4 p=modelViewMatrix*vec4(position,1.); V=-p.xyz;N=normalMatrix*normal;xy=position.xy;
    gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec3 N,V; varying vec2 xy; uniform vec3 paint;uniform float metal,lit;
   float band(float x,float r){return exp(-x*x/(r*r));}
   void main(){
    vec3 n=normalize(N),v=normalize(V),r=reflect(-v,n);
    float edge=pow(1.-max(0.,dot(n,v)),2.);
    float key=max(0.,dot(n,normalize(vec3(-.38,.76,.66))));
    vec3 warm=vec3(1.,.78,.5);
    vec3 env=vec3(.16,.095,.085)+warm*(.26+.32*r.y);
    env+=vec3(1.,.96,.87)*(1.16*band(r.y-.55,.095)+.82*band(r.y-.82,.024)+.48*band(r.y+.51,.04));
    env+=vec3(.56,.76,1.)*band(r.x+.78,.085)*.95+warm*band(r.x-.83,.06)*1.18;
    env+=warm*.44*band(r.y+.77,.19)+vec3(.4,.26,.16)*band(r.x-.12,.16);
    vec3 color=paint*(.54+.69*key+.07*band(xy.x,64.)+.04*n.y);
    color+=env*(.046+.48*edge)+.75*band(r.y-.565,.065)*band(r.x+.24,.54);
    color+=vec3(1.,.82,.64)*.34*band(r.x+.61,.045)*band(r.y-.22,.66);
    color=mix(color,env*paint,metal);
    gl_FragColor=vec4(mix(color,paint,lit),1.);
   }`}))}let u=m(16774121,1),M=m(16755779,.95),w=m(16767908),y=m(2364177),R=m(919302),A=m(12789521),v=m(16749589,0,.8),S=m(16767863,0,1),I=m(10835745,.55),L=new Map;function C(ve,oe,Fe,Oe,We,ke,Je,B,ct,ze){let Xe=[oe,Fe,Oe,We,ke].join("/");if(!L.has(Xe)){let Re=[],$e=[],ee=[],Ve=We>18?9:5,P=4*(Ve+1);for(let N=0;N<=4;N++){let pe=Math.max(0,N-1)*Math.PI/6,le=We-ke+ke*Math.cos(pe),Ae=N===0?-Oe-ke:-ke+ke*Math.sin(pe);for(let De=0;De<4;De++)for(let Te=0;Te<=Ve;Te++){let te=(De+Te/Ve)*Math.PI/2,He=Math.cos(te),T=Math.sin(te);Re.push((De===0||De===3?1:-1)*(oe/2-We)+le*He,(De<2?1:-1)*(Fe/2-We)+le*T,Ae),$e.push(He*Math.cos(pe),T*Math.cos(pe),Math.sin(pe));let z=De*(Ve+1)+Te,q=N*P+z,ne=N*P+(z+1)%P;N>0&&ee.push(q-P,ne-P,q,q,ne-P,ne),N===4&&ee.push(q,ne,5*P)}}Re.push(0,0,0),$e.push(0,0,1);let _=new kt;_.setAttribute("position",new Rt(Re,3)),_.setAttribute("normal",new Rt($e,3)),_.setIndex(ee),L.set(Xe,_)}return x(ve,L.get(Xe),Je,B,ct,ze)}function D(ve,oe,Fe,Oe,We,ke,Je){let B=x(ve,new On(oe,oe,Fe,oe<1?6:oe<6?20:48),Oe,We,ke,Je-Fe/2);return B.rotation.x=Math.PI/2,B}function X(ve,oe,Fe,Oe,We,ke,Je){return x(ve,new jn(oe,Fe,6,36),Oe,We,ke,Je)}function b(ve,oe,Fe,Oe,We,ke,Je){let B=document.createElement("canvas");B.width=oe*4,B.height=Fe*4;let ct=B.getContext("2d");ct.scale(4,4);let ze=g(new Fi(B));ze.colorSpace=Jt;let Xe=x(ve,new An(oe,Fe),new bn({map:ze,transparent:!0,depthWrite:!1}),Oe,We,ke),Re=()=>{ct.clearRect(0,0,oe,Fe),ct.save(),Je(ct,oe,Fe),ct.restore(),ze.needsUpdate=!0};return Re(),{obj:Xe,update:Re}}function O(ve,oe,Fe,Oe,We,ke,Je,B=!1){ve.fillStyle=Je,ve.textAlign="center",ve.textBaseline="middle",ve.font=(B?"italic ":"")+"900 "+ke+"px Arial, sans-serif",ve.lineWidth=ke*.033,ve.strokeStyle=Je,ve.lineJoin="round",ve.strokeText(oe,Fe,Oe+ke*.045,We),ve.fillText(oe,Fe,Oe+ke*.045,We)}function G(){s.clear(),c.clear();for(let ve of l)ve.dispose();l.clear(),L.clear(),a.length=0}let V=i.querySelector("h2"),Z=i.querySelector(".kit-head button"),j=[...i.querySelectorAll("fieldset")],W=[...i.querySelectorAll(".kit-actions button")],J=W.length===1,ge=0,Y=0,k=0,re=0,ue=0;function fe(){return o.matches?[604,272]:[360,J?329:382]}function xe(){let ve=o.matches,[oe,Fe]=fe();s.add(c),s.userData.support={node:s,x:oe/2-60,y:-Fe/2-15,z:-35},h&&d(oe,Fe);let Oe=-Fe/2,We=Fe/2,ke=oe/2;s.scale.setScalar(3.45/(Fe+50));let Je=($e,ee,Ve,P,_,N=4)=>C(s,oe-$e*2,Fe-$e*2,N,Ve,P,_,0,0,ee);C(c,oe,Fe,50,46,17,A,0,0,-19),C(c,oe-8,Fe-8,26,45,11,w,0,0,-7),Je(13,-.7,40,4,u,28),Je(17,-.4,36,2,R),Je(19,0,34,2,I),Je(21,1,32,1.5,v),Je(23,1.7,30,1,S),Je(24.6,2,28.5,1,v),Je(26,2.5,27,1.5,y);for(let $e of[-1,1]){let ee=x(c,new On(18,16,16,24),u,$e*(ke-60),We+4,-35);x(ee,new On(16,15,4,24),R,0,9,0)}let B=Oe+53;for(let $e=0;$e<3;$e++)C(s,24+$e*7,2.7,1,1.3,.85,M,-126+$e*-4,B+($e-1)*6,5);b(s,201,47,-2,B,4,($e,ee,Ve)=>{$e.shadowColor="#ff6900",$e.shadowBlur=22,O($e,V.textContent.toUpperCase(),ee/2,Ve/2,181,32,"#ffe9a6",!0)});let ct=ke-60;D(s,20,4,R,ct,B,6),X(s,17.5,2,u,ct,B,7);let ze=new $t;s.add(ze),ze.position.set(ct,-B,0),C(ze,32,32,4,16,4,A,0,0,13),b(ze,24,24,0,0,13.6,$e=>{$e.fillStyle="#ffefc9",$e.fill(new Path2D("M2 10L10 2V7C19 7 22 12 22 21H17C17 14 15 12 10 12V17Z"))}),a.push({el:Z,cap:ze,x:ct,y:B,w:44,h:44});function Xe($e,ee,Ve,P,_,N,pe){let le=$e.querySelector("input");C(s,P+3,_+4,2,13,2,R,ee,Ve+1,4.8),C(s,P,_,3,12,2.5,u,ee,Ve,7.5),C(s,P-5,_-5,2,10,1.3,R,ee,Ve,8);let Ae=new $t;s.add(Ae),Ae.position.set(ee,-Ve,0);let De=m(16757057);C(Ae,P-10,_-10,6,8,4.6,De,0,0,18);let Te={el:$e,cap:Ae,input:le,x:ee,y:Ve,w:P,h:_,plastic:De,action:pe};if(le){let te=-P/2+16;D(Ae,4.6,1,I,te,0,19),Te.lamp=D(Ae,3.25,1,S,te,0,19.6)}Te.text=b(Ae,P-12,_-12,0,0,18.3,(te,He,T)=>{let z=le&&!le.checked?"#fff1d0":"#1e100a";if(le)O(te,N,He/2+5,T/2,He-32,N.length<5?22:18,z);else{let q=$e.querySelector("svg path");te.save(),te.translate(10,T/2-12),te.strokeStyle=z,te.lineJoin="round",te.lineWidth=2.4,te.stroke(new Path2D(q.getAttribute("d"))),te.restore(),O(te,N,He/2,T/2,He-76,22,z),te.translate(He-22,T/2),te.fillStyle=z,te.fill(new Path2D("M-3 -11H3V-4H8L0 4L-8 -4H-3ZM-11 6H11V10H-11Z"))}}),a.push(Te)}j.forEach(($e,ee)=>{let Ve=ve?(ee?1:-1)*132:0,P=ve?-18:Oe+(ee?203:129),_=ve?124:139,N=$e.querySelector("legend").textContent.toUpperCase();b(s,254,22,Ve,P-36,4,(pe,le,Ae)=>{pe.letterSpacing="2px",O(pe,N,le/2,Ae/2,204,13,"#ffe9c4");let De=Math.max(10,(le-Math.min(204,pe.measureText(N).width))/2-10);pe.fillStyle="#f69a39",pe.fillRect(0,11,De,1.4),pe.fillRect(le-De,11,De,1.4)}),$e.querySelectorAll("label").forEach((pe,le)=>Xe(pe,Ve+(le?1:-1)*(_/2+3),P,_,48,pe.textContent))}),C(s,oe-71,8,2,4,3.5,u,0,ve?20:Oe+239,9),W.forEach(($e,ee)=>Xe($e,ve&&!J?ee?132:-132:0,ve?65:Oe+272+53*ee,ve?J?521:257:289,51,$e.textContent,$e.dataset.scope==="collection"?"#ffab32":"#a1e5b2")),s.updateMatrixWorld();let Re=new H;s.traverse($e=>{$e.isMesh&&!$e.material.transparent&&($e.renderOrder=-$e.getWorldPosition(Re).z)}),n()}let Ce=new H;function de(ve){let{el:oe,cap:Fe,w:Oe,h:We}=ve;Ce.set(0,0,15).applyMatrix4(Fe.matrixWorld).project(t),oe.style.left=(Ce.x+1)*50+"%",oe.style.top=(1-Ce.y)*50+"%";let ke=50*s.scale.x*t.projectionMatrix.elements[5]/(t.position.z-Fe.matrixWorld.elements[14]-15*s.scale.x);oe.style.width=ke*Oe/t.aspect+"%",oe.style.height=ke*We+"%"}let Ee=ve=>Math.min(1,Math.max(0,ve));function _e(ve,oe){let Fe=r.matches?1:1-Math.exp(-Math.min(65,ve-ge)/56);ge=ve,Y+=(re-Y)*Fe,k+=(ue-k)*Fe;let Oe=oe<1||Math.abs(re-Y)+Math.abs(ue-k)>.001;s.rotation.set(.103+k,Y-.137-.32*(1-oe)**3,0);for(let We of a){let{el:ke,input:Je,cap:B,plastic:ct,lamp:ze,text:Xe,action:Re}=We,$e=Ee((oe-.62)*4-We.y/600);B.visible=$e>0;let ee=Je?.checked;ct&&We.state!==!!ee&&(We.state=!!ee,ze&&(ze.material=ee?S:R),ct.uniforms.paint.value.set(Re||(ee?"#ffab36":"#4c2518")).convertLinearToSRGB(),Xe.update());let Ve=$e<1?-16*(1-$e):ke.matches(":active")?-4:ee?-2.8:ke.matches(":hover")?1.6:0;B.position.z+=(Ve-B.position.z)*Fe,Math.abs(Ve-B.position.z)>.05&&(Oe=!0)}if(s.updateMatrixWorld(),i.open)for(let We of a)de(We);Oe&&n()}function Ne(ve){let oe=i.getBoundingClientRect();re=r.matches?0:((ve.clientX-oe.left)/oe.width-.5)*.095,ue=r.matches?0:((ve.clientY-oe.top)/oe.height-.5)*.076,n()}function K(){re=ue=0,n()}function ce(){G(),xe()}let we={pointercancel:K,pointermove:Ne,pointerleave:K,pointerdown:n,pointerup:n,change:n};i.classList.add("physical"),xe();for(let[ve,oe]of Object.entries(we))i.addEventListener(ve,oe);return o.addEventListener("change",ce),{body:s,box:i,draw:_e,get ready(){return f},lens(ve){let[oe,Fe]=fe();return Math.max((oe+67)/ve,Fe+122)*s.scale.x/6.4},dispose(){p=!0,o.removeEventListener("change",ce);for(let[ve,oe]of Object.entries(we))i.removeEventListener(ve,oe);G(),s.removeFromParent(),i.remove()}}}var w_="M2 6H6L8 3H16L18 6H22V21H2ZM7 13a5 5 0 1 0 10 0a5 5 0 1 0-10 0M9 13a3 3 0 1 1 6 0a3 3 0 1 1-6 0",T_={camera:w_,left:"M4 12L19 3V21Z",right:"M20 12L5 3V21Z",color:"M12 2C10 5 5 10 5 14A7 7 0 0 0 19 14C19 10 14 5 12 2Z",printer:"M6 3H18V7H6ZM2 9H22V18H19V14H5V18H2ZM7 16H17V21H7Z",download:"M9 2H15V10H21L12 18L3 10H9ZM3 20H21V23H3Z",jukebox:"M1 10L11 1V7H14Q23 7 23 16V22H18V16Q18 12 14 12H11V19Z"};function es(i,e,t="#180c07"){i.userData.value!==e+t&&(i.userData.value=e+t,i.paint((n,s,r)=>{let o=Math.min(s,r)/24;n.translate(s/2,r/2),n.scale(o,o),n.translate(-12,-12),n.fillStyle=t,n.fill(new Path2D(T_[e]),"evenodd")}))}var da=new H;function wi(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;da.copy(e),da[n]=0,da.normalize();let c=.5*o/(o+a),h=1-da.angleTo(i)/l;return Math.sign(da[t])===1?h*c:a/(o+a)+c+c*(1-h)}var ts=class i extends Oi{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new H,c=new H,h=new H(e,t,n).divideScalar(2).subScalar(r),p=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=p.length/6,x=new H,m=.5/o;for(let u=0,M=0;u<p.length;u+=3,M+=2)switch(l.fromArray(p,u),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),p[u+0]=h.x*Math.sign(l.x)+c.x*r,p[u+1]=h.y*Math.sign(l.y)+c.y*r,p[u+2]=h.z*Math.sign(l.z)+c.z*r,f[u+0]=c.x,f[u+1]=c.y,f[u+2]=c.z,Math.floor(u/g)){case 0:x.set(1,0,0),d[M+0]=wi(x,c,"z","y",r,n),d[M+1]=1-wi(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[M+0]=1-wi(x,c,"z","y",r,n),d[M+1]=1-wi(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[M+0]=1-wi(x,c,"x","z",r,e),d[M+1]=wi(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[M+0]=1-wi(x,c,"x","z",r,e),d[M+1]=1-wi(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[M+0]=1-wi(x,c,"x","y",r,e),d[M+1]=1-wi(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[M+0]=wi(x,c,"x","y",r,e),d[M+1]=1-wi(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Mc(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new kt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let p=i[h],f=0,d=0;if(t!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in p.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(p.attributes[g]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in p.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(p.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=p.index.count;else if(p.attributes.position!==void 0)g=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,p=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)p.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(p)}for(let h in r){let p=Cd(r[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,p)}for(let h in o){let p=o[h][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<p;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=Cd(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Cd(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new an(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let p=l/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let x=h.getComponent(f,g);a.setComponent(f+p,g,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Rd({housing:i,base:e,body:t,well:n,box:s,circle:r,group:o,ring:a,glow:l,batch:c}){i.clear(),e.clear();let h=(I,L,C)=>new ln({color:I,metalness:L,roughness:C}),p=h(16774892,.98,.132),f=h(15047239,.94,.18),d=h(8794117,.82,.236),g=h(1574658,.34,.25),x=h(1050116,.35,.36),m=new Ns({color:13642758,metalness:.26,roughness:.21,clearcoat:1,clearcoatRoughness:.1}),u=new bn({color:16772263}),M=new Ns({color:556417,clearcoat:1,clearcoatRoughness:.12,metalness:.24,roughness:.22}),w=h(16768930,.22,.25);function y(I,L,C){let D=I/2,X=L/2,b=new ms;return b.moveTo(-D+C,-X),b.lineTo(D-C,-X),b.absarc(D-C,-X+C,C,-Math.PI/2,0),b.lineTo(D,X-C),b.absarc(D-C,X-C,C,0,Math.PI/2),b.lineTo(-D+C,X),b.absarc(-D+C,X-C,C,Math.PI/2,Math.PI),b.lineTo(-D,-X+C),b.absarc(-D+C,-X+C,C,Math.PI,Math.PI*1.5),b}function R(I,L,C,D,X,b,O){let G=new qo(y(L-2*O,C-2*O,D-O),{depth:b-X-2*O,bevelSegments:5,bevelSize:O,bevelThickness:O,curveSegments:14}),V=new St(G,I);V.position.set(0,.038,X+O),i.add(V)}function A(I,L,C,D,X,b){let O=y(L,C,D).getPoints(18).slice(0,-1).map(V=>new H(V.x,V.y+.038,X)),G=new St(new sr(new Ds(O,!0),232,b,12,!0),I);i.add(G)}R(g,2.71,3.18,.51,-1.045,-.43,.139),R(M,2.79,3.26,.52,-.94,.325,.154);for(let I of[-.83,-.77,-.705,-.638,-.573,-.508,-.443,-.378,-.313])A(M,2.78,3.24,.52,I,.025);A(p,2.776,3.242,.51,-.176,.027),A(w,2.78,3.244,.51,-.105,.044),A(p,2.785,3.249,.51,-.038,.024),R(p,2.803,3.282,.525,.043,.387,.145),R(m,2.67,3.19,.465,.184,.463,.116),A(f,2.595,3.11,.417,.417,.037),A(u,2.497,3.032,.376,.47,.031),R(x,2.372,2.941,.29,.33,.517,.069),A(f,2.327,2.865,.266,.497,.019),s(i,g,2.18,2.062,.081,.037,0,.113,.483);for(let I of[-1,1]){let L=l(i,.356,3.64,I*1.248,0,.535,"#ff5703");L.material.blending=mi,L.material.opacity=.83;for(let C of[-.823,1.055])r(i,f,.042,.032,I*1.014,C,.521),r(i,p,.029,.025,I*1.014,C,.54),s(i,x,.042,.008,.006,.002,I*1.014,C,.554).rotation.z=I*.7;for(let C=0;C<3;C++)s(i,f,.16,.012,.013,.005,I*.939,1.33+.036*(C-1),.52)}for(let[I,L,C,D,X]of[[g,-1.69,.093,2.66,1.16],[f,-1.646,.067,2.75,1.19],[p,-1.59,.092,2.84,1.27],[d,-1.535,.033,2.77,1.25]])s(e,I,D,C,X,C*.47,0,L,0);s(i,f,2.26,.53,.228,.093,0,-1.19,.422),s(i,g,2.22,.485,.211,.088,0,-1.19,.442);let v=o(n,0,0,-.024);r(v,d,.944,.015,0,0,0),r(v,x,.919,.016,0,0,.01);for(let I=0;I<20;I++)a(v,I%5?g:d,.165+I*.032,.006,0,0,.023);r(v,f,.187,.023,0,0,.028),r(v,g,.164,.022,0,0,.044),r(v,p,.044,.073,0,0,.078);for(let[I,L,C,D]of[[.935,.031,.022,f],[.92,.011,.05,p],[.9,.013,.036,d],[.81,.02,.049,d],[.79,.009,.066,f]])a(v,D,I,L,0,0,C);let S=new bn({color:16768388});for(let I=0;I<15;I++){let L=I*Math.PI*2/15,C=.85*Math.sin(L),D=.85*Math.cos(L);r(v,S,.017,.014,C,D,.07);let X=l(v,.112,.112,C,D,.084,"#ff8015");X.material.blending=mi}return c(e),{tube:u,pin:S}}function Pd({well:i,group:e,box:t,circle:n,ring:s,batch:r,glow:o,brass:a,ebony:l,chrome:c,lamp:h,paint:p,flat:f,colors:d}){let g=e(i),x=Math.PI,m=Kt.smoothstep,u=[],M=[],w=[],y=[],R=[],A=new ln({color:14800841,metalness:.94,roughness:.185}),v=new ln({color:12151860,metalness:.89,roughness:.23}),S=new ln({color:1248781,roughness:.45});for(let ge of[A,v])ge.onBeforeCompile=Y=>{Y.fragmentShader=Y.fragmentShader.replace("#include <opaque_fragment>",`
     vec3 ray=reflect(-normalize(vViewPosition),normal);
     float band=ray.y+.32*ray.x;
     float light=pow(max(0.,1.-abs(band-.38)*4.9),3.)+0.52*pow(max(0.,1.-abs(ray.x+.48)*7.),2.);
     float edge=pow(max(0.,1.-abs(band+.45)*5.),3.);
     outgoingLight=outgoingLight*(.26+.52*smoothstep(-.18,.33,band))
        +diffuse*vec3(1.08,.94,.83)*light+vec3(.39,.54,.67)*edge;
     #include <opaque_fragment>`)};function I(ge,Y,k){let re=new $i(k.map(([ue,fe])=>new Ye(ue,fe)),48);re.rotateX(x/2),ge.add(new St(re,Y))}let L=[],C=new ln({color:7545875,roughness:.27,metalness:.45}),D=new ln({roughness:.38,metalness:.05}),X=f(16759396),b=e(g,0,0,.39);t(b,l,1.65,.112,.032,.015,0,0,0);for(let ge of[-1,1])t(b,c,1.64,.014,.024,.006,0,ge*.045,.021);for(let ge=-3;ge<=3;ge++)t(b,a,.073,.013,.012,.005,ge*.103,0,.025);let O=e(g,0,0,.43),G=e(O);t(G,c,1.7,.022,.024,.009,0,.004,0),t(G,X,1.59,.009,.012,.003,0,-.014,.005);let V=e(O);t(V,l,.225,.085,.055,.019,0,.032,.008),t(V,a,.181,.068,.052,.016,0,.031,.025),t(V,D,.106,.023,.018,.008,0,.032,.05),n(V,h,.016,.016,0,-.012,.046);let Z=o(V,.28,.19,0,-.014,.06,"#fff4bf");Z.material.blending=mi;for(let ge of[-1,1]){let Y=e(g,ge*.876,0,.136);t(Y,l,.107,1.29,.058,.03,0,0,0);for(let Ee of[-1,1])t(Y,c,.016,1.26,.03,.007,Ee*.046,0,.025);let k=e(Y,0,0,.038);for(let Ee=-11;Ee<=11;Ee++)t(k,a,.054,.017,.016,.005,0,Ee*.05,0);M.push(k);let re=e(Y,0,-.579,.045),ue=e(Y,-ge*.049,.611,.062);L.push({wheel:re,spindle:ue});for(let[Ee,_e]of[[re,.121],[ue,.151]]){n(Ee,S,_e+.006,.067,0,0,.004),I(Ee,A,[[_e-.005,.006],[_e+.003,.032],[_e+.001,.05],[_e-.004,.057],[_e-.011,.061],[_e-.019,.057],[_e-.024,.047],[_e-.024,.022]]),s(Ee,v,_e-.015,.0035,0,0,.06),n(Ee,S,_e-.022,.015,0,0,.031);let Ne=o(Ee,_e*3,_e*3,0,-.023,-.034,"#090302");Ne.material.opacity=.88}let fe=e(re,0,0,.056);for(let Ee=0;Ee<12;Ee++){let _e=2*x*Ee/12;t(fe,v,.022,.027,.029,.005,Math.sin(_e)*.082,Math.cos(_e)*.082,0).rotation.z=-_e}I(fe,v,[[.083,-.011],[.082,.01],[.075,.018],[.063,.016],[.056,.009],[.057,-.009]]);for(let Ee=0;Ee<3;Ee++)t(fe,v,.129,.016,.019,.005,0,0,0).rotation.z=Ee*x/3;R.push(fe),n(ue,D,.121,.026,0,0,.051);for(let Ee=0;Ee<6;Ee++)s(ue,D,.053+Ee*.0118,.006,0,0,.064);let xe=e(ue,0,0,.085);I(xe,A,[[.127,-.024],[.127,.001],[.124,.009],[.119,.013],[.112,.012],[.107,.006],[.107,-.012]]);for(let Ee=0;Ee<3;Ee++){let _e=2*x*Ee/3+.24;t(xe,A,.031,.1,.029,.009,.075*Math.sin(_e),.075*Math.cos(_e),0).rotation.z=-_e,n(xe,S,.007,.006,.091*Math.sin(_e),.091*Math.cos(_e),.015)}for(let Ee of[fe,xe])I(Ee,A,[[.044,-.008],[.043,.017],[.037,.026],[.026,.027],[.021,.019],[.021,.006]]),n(Ee,l,.022,.031,0,0,.005),n(Ee,v,.015,.016,0,0,.024),t(Ee,S,.024,.004,.003,.001,0,0,.033).rotation.z=.66;u.push(xe);let Ce=e(g);t(Ce,D,.017,1,.016,.007,0,0,0),y.push(Ce);let de=e(g,ge*.857,0,.425);t(de,c,.143,.136,.053,.024,0,0,0),t(de,C,.121,.096,.026,.012,0,0,.029),n(de,a,.034,.017,0,0,.051),n(de,X,.016,.01,0,0,.063),w.push(de)}r(g);let j=[];for(let ge of[-1,1]){let Y=e(g,0,.736*ge,.391);t(Y,l,1.675,.082,.055,.02,0,0,0),t(Y,a,1.65,.04,.03,.012,0,-ge*.008,.028),t(Y,c,1.576,.014,.02,.005,0,-ge*.021,.047);for(let k of[-1,1])n(Y,l,.03,.023,k*.794,0,.044),n(Y,a,.016,.022,k*.794,0,.056);r(Y),j.push(Y)}let W=1.54;function J(ge,Y,k,re,ue){if(g.visible=ge,!g.visible)return;let{id:fe,u:xe,dir:Ce,from:de,to:Ee}=k||{u:0,dir:1},_e=fe===2,Ne=m(Y,.27,.89);g.position.z=-.098*(1-Ne);let K=m(Y,.41,.9)+.019*Math.sin(x*m(Y,.89,.99)),ce=m(xe,.09,.84),we=Math.sin(x*m(xe,.82,.98)),ve=Math.sin(x*m(xe,0,.17)),oe=m(xe,.125,.832)+.013*we-.012*ve,Fe=Ce*W*oe,Oe=-.75+1.5*ce,We=_e?Oe:Fe-Ce*W/2,ke=_e?1.5*ce:Fe,Je=!!k&&!ue,ct=m(xe,.01,.13)*(1-m(xe,.84,.98))*m(Y,.87,1);for(let Xe of j)Xe.visible=Je&&!_e,Xe.scale.y=m(xe,0,.095)*(1-m(xe,.89,1));let ze=D.color.set(d[re][1]);_e&&ze.set(d[de][1]).lerp(new ut(d[Ee][1]),m(xe,.015,.149)),D.emissive.copy(ze).multiplyScalar(.026+.17*ct),X.color.set(16760168).lerp(ze,_e?.7:0),b.visible=Je&&!_e,b.position.y=We,b.scale.x=ct,O.visible=_e,O.position.y=We,O.scale.x=ct,V.position.x=.655*Math.sin(ce*5*x),Z.material.opacity=.67+.29*Math.cos(ce*10*x);for(let Xe=0;Xe<2;Xe++){let Re=2*Xe-1,{spindle:$e,wheel:ee}=L[Xe];$e.position.z=.035+.027*K,$e.rotation.y=-Re*(.085+.07*(1-K)),ee.rotation.y=-Re*.075,M[Xe].position.y=(ke+.1*K)%.05,R[Xe].rotation.z=Re*((_e?1:Ce)*oe*6*x+K*x/2),u[Xe].rotation.z=Re*((_e?4*x*ce:Ce*2*x*oe)-K*2*x/3);let Ve=w[Xe];Ve.position.y=We,Ve.visible=Je,Ve.position.x=Re*(.954-.105*ct),Ve.scale.setScalar(ct);let P=y[Xe],_=.611-We,N=.082*Re;P.visible=_e,P.position.set(Re*.89,(.611+We)/2,.392),P.rotation.z=-Math.atan2(N,_),P.scale.y=Math.hypot(N,_),P.scale.x=ct}return{shift:Fe,scan:Oe,progress:oe,engage:ct}}return J}var yn=Math.PI,so=(i,e=.12,t=.27)=>new ln({color:i,metalness:e,roughness:t}),io=i=>new bn({color:i}),A_=so(16771518),ns=so(16771783,.92,.17),ri=so(15047504,.78,.22),Ti=so(2299410,.3),ru=so(13318413,.3),Vs=io(16768928),Id=io(1445133);function ki(i,e,t=0,n=0,s=0){return i.add(e),e.position.set(t,n,s),e}var _n=(i,...e)=>ki(i,new $t,...e);function Wt(i,e,t,n,s,r,...o){return ki(i,new St(new ts(t,n,s,r<.04?1:2,r),e),...o)}function oi(i,e,t,n,...s){let r=ki(i,new St(new On(t,t,n,72),e),...s);return r.rotation.x=yn/2,r}function Hs(i,e,t,n,...s){return ki(i,new St(new jn(t,n,5,t>.5?72:24),e),...s)}function Gi(i,e,t,n,s,r,o,a=Math.min(1024,Math.ceil(440*e))){let l=document.createElement("canvas");l.width=a,l.height=Math.max(2,Math.round(a*t/e));let c=l.getContext("2d"),h=new Fi(l);h.colorSpace=Jt,h.anisotropy=4;let p=ki(i,new St(new An(e,t),new bn({map:h,transparent:!0,depthWrite:!1})),n,s,r);return p.paint=f=>{c.clearRect(0,0,l.width,l.height),c.save();try{f(c,l.width,l.height)}finally{c.restore()}h.needsUpdate=!0},p.paint(o),p}function fr(i,e,t,n,s,r,o,a="#30160d",l=!1){return Gi(i,e,t,n,s,r,(c,h,p)=>{c.textAlign="center",c.textBaseline="middle",c.fillStyle=a,c.font=(l?"italic 1000 ":"bold ")+p*.83+"px Arial",c.fillText(o,h/2,p*.55,h*.98)})}function pa(i,e,t,n,s,r,o){return Gi(i,e,t,n,s,r,(a,l,c)=>{a.scale(l,c);let h=a.createRadialGradient(.5,.5,0,.5,.5,.5);h.addColorStop(0,o),h.addColorStop(.55,o+"99"),h.addColorStop(1,o+"00"),a.fillStyle=h,a.fillRect(0,0,1,1)},96)}function Ld(i,e,t,n="en",s){let r=n==="ca"?"GALERIA":n==="es"?"GALER\xCDA":"GALLERY",o=n==="en"?"DINER":"CAF\xC9",a=_n(i),l=_n(a),c=[],h=new Map,p=_n(a),f=_n(l);Wt(f,Ti,2.47,.24,.94,.115,0,-1.61,0),Wt(f,ri,2.51,.13,.97,.06,0,-1.53,0),Wt(f,ru,2.62,3.24,.9,.4,0,0,-.09),Wt(f,ns,2.66,3.28,.68,.32,0,.03,.04),Wt(f,A_,2.62,3.24,.68,.32,0,.03,.105),Wt(f,ru,2.39,3.01,.43,.21,0,.045,.25),Wt(f,ri,2.34,2.96,.39,.19,0,.045,.29),Wt(f,Ti,2.26,2.87,.32,.16,0,.045,.345),Wt(f,ns,2.18,2.17,.2,.095,0,.11,.43),Wt(f,Id,2.11,2.1,.21,.104,0,.11,.436);for(let T of[-1,1]){Wt(f,ns,.092,2.68,.125,.043,T*1.245,0,.334),Wt(f,ru,.065,2.65,.096,.032,T*1.199,0,.408),Wt(f,Vs,.022,2.54,.021,.01,T*1.197,0,.456);for(let z=0;z<9;z++)Wt(f,Ti,.046,.04,.39,.018,T*1.31,-.98+.078*z,-.08)}Wt(f,ns,2.61,.083,1.11,.041,0,-1.582,0);let d=_n(f,0,1.335,.51);fr(d,1.34,.205,0,0,.006,"SPACE AGE","#ffdfa1",!0);for(let T of[-1,1]){for(let z=-1;z<=1;z++)Wt(d,ri,.19-Math.abs(z)*.05,.014,.014,.006,T*.84,z*.045,0);Wt(f,Vs,.026,2.43,.038,.012,T*1.146,.04,.458);for(let z=0;z<8;z++)Wt(f,ri,.049,.017,.02,.008,T*.96,1.25+z*.021,.498)}let g=_n(l,0,.24,.55);pa(g,2.04,1.76,0,0,.003,"#ad3b0b");for(let T=0;T<7;T++)Hs(g,io(T===5?15703113:6829078),.67+.027*T,.004,0,0,.011);let x=Rd({housing:f,base:p,body:l,well:g,box:Wt,circle:oi,group:_n,ring:Hs,glow:pa,batch:Z}),m=_n(g,0,0,.02);for(let T=0;T<60;T++){let z=T*yn/30,q=.887;ki(m,new St(new Oi(.009,T%5?.025:.06,.012),T%5?ri:Vs),q*Math.sin(z),q*Math.cos(z),0).rotation.z=-z}let u=_n(g,0,0,.105),M=fr(l,1.89,.137,0,-.71,.579,"");function w(T){M.userData.value=null,M.paint((z,q,ne)=>{z.textAlign="center",z.textBaseline="middle",z.font="bold "+ne*.84+"px monospace",z.fillStyle="#ffe3ae",z.fillText(String(T+1).padStart(2,"0")+"  /  "+e[T].title.toUpperCase(),q/2,ne*.5,q*.96)})}let y=_n(l,0,-1.195,.413),R=_n(y,0,0,.106),A=_n(y,0,0,-.106);A.rotation.x=Math.PI,oi(y,Ti,.221,2.07,0,0,0).rotation.set(0,0,Math.PI/2);for(let T of[-1,1])oi(y,ri,.231,.038,T*1.023,0,0).rotation.set(0,0,Math.PI/2);for(let T=0;T<2;T++){let z=_n(y,0,0,0);z.rotation.x=(T?1:-1)*Math.PI/2,Wt(z,ri,1.99,.265,.064,.03,0,0,.208),Wt(z,Ti,1.926,.213,.045,.019,0,0,.234),fr(z,1.41,.108,0,0,.261,"S E L E C T O R    \u2022    1 5","#ffe0a8")}function S(T,z,q,ne,U,Q=!1){let ye=_n(T,z,0,0),Ge=U>0;Ge?(Wt(ye,ri,q,.304,.104,.049,0,0,.06),Wt(ye,Ti,q-.024,.276,.109,.043,0,0,.078)):(Wt(ye,ns,q,.421,.16,.075,0,0,.013),Wt(ye,Ti,q-.032,.39,.18,.068,0,0,.028));let he=_n(ye,0,0,.106),Le=so(Q?16734222:16766867,.09,.31);Le.emissive.set(Q?9642752:4860175),Le.roughness=.19,Le.metalness=.14,Q||(Le.color.setHex(16756307),Le.emissive.setHex(10047761)),Ge&&(Le.color.setHex(16767895),Le.emissive.setHex(3544580),Le.roughness=.19,Le.metalness=.16);let Ke=Ge?Wt(he,Le,q-.049,.231,.125,.043,0,0,0):Wt(he,Le,q-.07,.344,.157,.056,0,0,0),Ue=Ge?.064:.081,je,ht;if(U===1||U===3){let Qt=new kt;Qt.setAttribute("position",new Rt([-.047,-.053,0,.05,0,0,-.047,.053,0],3));let Ct=ki(he,new St(Qt,Id),0,0,Ue);Ct.rotation.z=U===1?yn:0}else je=fr(he,q-.124,.142,0,0,Ue,ne,Q&&U!==2?"#fff6d4":"#2e1208");U===2&&(ht=fr(he,q-.124,.142,0,0,Ue,"COLOR","#fff5da")),U===4&&(ht=fr(he,q-.1,.137,0,0,Ue,r,"#2e1208"));let yt=Wt(he,io(16773042),q-.14,.012,.008,.004,0,.128,.079);return Ge&&(yt.visible=!1),yt.material.transparent=!0,yt.material.opacity=.32,c.push({compact:Ge,id:U,legend:je,back:ht,cap:he,hit:Ke,p:T,rim:yt,pressed:-1e5,held:!1}),Le}let I=S(A,0,1.05,r,0,!0);for(let T of[-1,1])oi(A,ns,.177,.13,T*.831,0,.055),oi(A,ri,.133,.14,T*.831,0,.065),Hs(A,Vs,.107,.008,T*.831,0,.143),oi(A,Ti,.077,.15,T*.831,0,.074);Wt(R,ns,2.155,.374,.112,.05,0,0,.003),Wt(R,Ti,2.12,.335,.106,.04,0,0,.035),S(R,-.84,.415,"",1);let L=S(R,-.42,.415,"",2,!0);S(R,0,.415,"",3),S(R,.42,.415,"",4),S(R,.84,.415,"",5),c[5].hit.material.color.setHex(7657924),c[5].hit.material.emissive.setHex(1131833);for(let T of c.slice(1))for(let z of[T.legend,T.back])z&&z.scale.setScalar(1.02);let C=_n(l,0,-.855,.56),D=[["PLA",15560732],["Tangerine",15556634],["Glacier",5885652],["Porcelain",16773072],["Cherry",14426420],["Avocado",11124553],["Orchid",12947417]],X=new Ns({roughness:.237,metalness:.04,clearcoat:.52,clearcoatRoughness:.135}),b=fr(C,1.1,.088,0,.036,.02,"");function O(T){Ee=T,L.color.set(D[T][1]),L.emissive.copy(L.color).multiplyScalar(.17),G(T)}function G(T){b.userData.value=null,b.paint((z,q,ne)=>{z.textAlign="center",z.fillStyle="#ffd894",z.font="bold "+ne*.92+"px monospace",z.fillText(T===0?"INSTAX MINI":D[T][0].toUpperCase()+" PLA",q/2,ne*.84)})}let V=_n(l,0,.24,.67);for(let T of[-1,1]){let z=_n(V,T*.945,0,0);for(let ne of[-1,1]){let U=oi(z,ns,.095,.029,0,ne*.23,0);U.rotation.x=0}let q=oi(z,X,.074,.44,0,0,0);q.rotation.x=0;for(let ne=-8;ne<=8;ne++)Hs(z,X,.073,.009,0,ne*.024,0).rotation.x=yn/2}function Z(T){let z=new Map;for(let q of T.children.slice())q.isGroup&&Z(q),!(!q.isMesh||q.material.transparent||c.some(ne=>ne.hit===q))&&(z.has(q.material)||z.set(q.material,[]),z.get(q.material).push(q));for(let[q,ne]of z)if(ne.length>1){let U=ne.map(Q=>{Q.updateMatrix(),T.remove(Q);let ye=Q.geometry;return(ye.index?ye.toNonIndexed():ye).applyMatrix4(Q.matrix)});T.add(new St(Mc(U),q))}}Z(l),l.traverse(T=>{T.isMesh&&!T.material.transparent&&(T.renderOrder=-Math.round(T.getWorldPosition(new H).z*10))});let j=new Map;function W(T,z){let q=j.get(T);q&&(q.value.x=z)}function J(T,z){T.uniforms.transportCut=z,T.uniforms.transportColor={value:z.tint},T.vertexShader=`varying vec2 filmXY;
`+T.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
filmXY=position.xy;`),T.fragmentShader=`varying vec2 filmXY; uniform vec3 transportCut,transportColor;
`+T.fragmentShader.replace("#include <opaque_fragment>",`
   if(transportCut.x<1.){
    float gap=mix(transportCut.y-4.,transportCut.z+7.,transportCut.x)-filmXY.y;
    if(gap<0.)discard;
    float halo=1.-smoothstep(0.,9.,gap);
    outgoingLight=mix(outgoingLight,transportColor,.38*halo)+(.14+transportColor)*halo*halo*.94+vec3(1.25,1.05,.82)*(1.-smoothstep(0.,2.,gap));
   }
   #include <opaque_fragment>`)}function ge(T,z){let q=new Uint32Array(T,0,1)[0],ne=Float32Array.from(new Int16Array(T,4,q*3),Ct=>Ct/100),U=new kt;U.setAttribute("position",new an(ne,3)),U.setIndex(new an(new Uint16Array(T,4+6*q),1)),U.computeVertexNormals(),U.computeBoundingBox();let Q=U.boundingBox.getCenter(new H),ye=U.boundingBox.getSize(new H),Ge=X.clone(),he=e[z],Le=[0,1,2,3].map(Ct=>new ut(he.palette[Ct]||he.palette.at(-1))),Ke=Le.map(Ct=>Ct.clone());Ce.set(z,{recipe:Le,next:Ke});let Ue={tint:Le[0],value:new H(1,U.boundingBox.min.y,U.boundingBox.max.y)};j.set(z,Ue),Ge.onBeforeCompile=Ct=>{J(Ct,Ue),Je(Ct,Le,Ke,[...he.levels,1e3,1e3,1e3].slice(0,3))},Ge.customProgramCacheKey=()=>"printed";let je=new $t;ki(je,new St(U,Ge)).position.copy(Q).multiplyScalar(-1);let yt=e[z].photo[3]>e[z].photo[2],Qt=ki(je,new St(new An(yt?46:62,yt?62:46),new bn({map:typeof t=="function"?t(z):t[+yt]})),-Q.x,-Q.y,he.photoZ-Q.z-.02);Qt.material.onBeforeCompile=Ct=>J(Ct,Ue),je.traverse(Ct=>Ct.renderOrder=-9),je.scale.setScalar(Math.min(1.55/ye.x,1.39/ye.y)),h.set(z,je)}function Y(T){$e=T,u.clear(),u.add(h.get(T)),w(T)}let k=_n(A);for(let T of[-1,1]){for(let z=0;z<36;z++){let q=z*yn/18;ki(k,new St(new Oi(.004,.021,.009),ns),T*.831+.145*Math.sin(q),.145*Math.cos(q),.125).rotation.z=-q}oi(k,Ti,.048,.018,T*.831,0,.164),Hs(k,ri,.051,.005,T*.831,0,.174)}Z(k);let re=_n(m);oi(re,Vs,.025,.018,0,.892,.018),Hs(re,ri,.027,.006,0,.892,.022);let ue=new vn({uniforms:{sweep:{value:0},strength:{value:1}},depthWrite:!1,transparent:!0,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float sweep,strength;
  void main(){
   vec2 q=abs(v-.5)-vec2(.43);if(length(max(q,0.))>.064)discard;
   float d=v.x+.26*v.y+.042*pow(abs(2.*v.y-1.),2.)-sweep;
   float broad=exp(-d*d*21.)*.12;
   float line=exp(-d*d*560.)*.14;
   float soft=.042*smoothstep(.1,1.,v.y);
   float shine=exp(-pow(abs(v.y-.975+.045*pow(abs(2.*v.x-1.),2.)),2.)*7700.);
   gl_FragColor=vec4(mix(vec3(.57,.76,1.),vec3(1.,.83,.59),v.y),strength*(broad+line+soft+.16*shine));
   #include <colorspace_fragment>
  }`}),fe=ki(l,new St(new An(2.073,2.026),ue),0,.112,1.052);fe.renderOrder=6;let xe=Gi(l,2.06,1.98,0,.115,.95,(T,z,q)=>{let ne=T.createLinearGradient(0,0,z,q*.44);for(let[U,Q]of[[0,.09],[.26,.025],[.27,.08],[.34,.02],[.75,0],[.86,.041],[1,.003]])ne.addColorStop(U,"rgba(255,227,193,"+Q+")");T.fillStyle=ne,T.fillRect(0,0,z,q)},256),Ce=new Map,de=Pd({well:g,group:_n,box:Wt,circle:oi,ring:Hs,batch:Z,glow:pa,brass:ri,ebony:Ti,chrome:ns,lamp:Vs,paint:X,flat:io,colors:D}),Ee=0,_e=!0;function Ne(T,z,q){let ne=ee&&ee.id!==2,U=0;D[0][1]=Ce.get($e)?.recipe.at(q??-1).getHex()??16763771,!Ee&&ee?.id!==2&&(L.color.set(D[0][1]),L.emissive.copy(L.color).multiplyScalar(.17)),Oe.value=Ee?1:0,We.value=ee?.id===2&&ee.to?1:0,ke.value.set(D[Ee][1]);let Q=de(_e,z,ee,Ee,!1);if(!_e||!Q||(V.visible=!1,!ee))return;let{u:ye,id:Ge,from:he,to:Le,dir:Ke}=ee,{scan:Ue,progress:je,engage:ht}=Q,yt=Ge===2;B.material.opacity=.115*ht,B.material.color.copy(yt?oe.value:Vs.color),Re.material.opacity=.45+.55*ht;let Qt=je*Ke;if(Xe.rotation.z=-($e+(yt?0:Qt))*2*yn/15,m.rotation.z+=yt?0:Qt*yn*2/15,yt){u.rotation.y=T*(1-ht),ve.value=Ue,Fe.value=.48*ht,L.color.set(D[he][1]).lerp(oe.value,N(ye,.035,.25)),L.emissive.copy(L.color).multiplyScalar(.17+.48*ht),b.scale.y=1-.99*Math.sin(yn*N(ye,.42,.58));return}let Ct=u.children[0].children[0],ai=Ct.geometry.boundingBox,Gt=ye<.5?N(ye,.04,.5):N(1-ye,.02,.5);ce.value=1,Ct.position.y=-.5*(ai.min.y+ai.max.y)+Ke*(ye<.5?1:-1)*Gt*1.54/u.children[0].scale.x,Xe.rotation.z=-(he+ee.jump*je)*2*yn/15,m.rotation.z=1.57+Ke*(2*yn/15)*je,u.rotation.y=T*(1-N(ye,0,.33)),B.material.color.set(6741503),B.material.opacity=.31*U,M.rotation.x=Ke*yn*(N(ye,.33,.67)-(ye>=.5?1:0))}let K={value:999},ce={value:0},we={value:0},ve={value:-2},oe={value:new ut},Fe={value:0},Oe={value:0},We={value:0},ke={value:new ut};function Je(T,z,q,ne){Object.assign(T.uniforms,{heightLimit:K,gate:ce,sweep:ve,ink:oe,strength:Fe,tilt:we,recipe:{value:z},nextBand:{value:q},levels:{value:ne},blend:Oe,future:We,coat:ke}),T.vertexShader=`uniform float heightLimit; varying float layerZ; varying vec3 local;
`+T.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.z=min(position.z,heightLimit);layerZ=transformed.z;local=(modelMatrix*vec4(position,1.)).xyz;`),T.fragmentShader=`uniform vec3 recipe[4],nextBand[4],coat; uniform float heightLimit;uniform float levels[3],blend,future; varying float layerZ; varying vec3 local; uniform float gate,sweep,strength,tilt; uniform vec3 ink;
`+T.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   if(heightLimit<.0001)discard; if(gate>0. && abs(local.y-.24)>.735)discard;
   float f=local.y-.24+tilt*local.x-sweep;
   vec3 base=recipe[0];
   vec3 repl=nextBand[0];
   for(int j=0;j<3;j++){
     float w=clamp(fwidth(layerZ)*.5,.003,.13);
     float band=smoothstep(levels[j]-w,levels[j]+w,layerZ);
     base=mix(base,recipe[j+1],band);
     repl=mix(repl,nextBand[j+1],band);
   }
   vec3 oldColor=base;
   vec3 newColor=repl;
   diffuseColor.rgb=mix(oldColor,newColor,1.-smoothstep(-.03,.03,f));
   diffuseColor.rgb*=.985+.015*sin(local.y*420.)*(1.-smoothstep(.003,.012,fwidth(local.y)));
   `).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
   totalEmissiveRadiance+=strength*(ink+.22)*(exp(-abs(f)*14.)*.48+exp(-abs(f)*120.)*1.5);`)}let B=pa(g,1.95,1.78,0,0,.014,"#ffffff");B.material.blending=mi,B.material.opacity=0;let ct=_n(g,0,0,.034),ze=io(16767383);Hs(ct,ri,.852,.009);for(let T=0;T<15;T++){let z=2*yn*T/15,q=.85*Math.sin(z),ne=.85*Math.cos(z);oi(ct,ri,.034,.012,q,ne,0),oi(ct,Ti,.026,.012,q,ne,.004)}Z(ct);let Xe=_n(g,0,0,.056);oi(Xe,ze,.024,.01,0,.85,0);let Re=pa(Xe,.24,.24,0,.85,.007,"#ffac46");Re.material.blending=mi;let $e=0,ee=null;function Ve(T,z,q,ne){ee={id:T,from:z,to:q,dir:ne,u:0,jump:ne*((ne*(q-z)+15)%15)},T===2&&oe.value.set(D[q][1])}function P(T){let{id:z,from:q,to:ne}=ee;if(ee.u<.5&&T>=.5)if(z===2)G(ne);else{let U=u.children[0].children[0];U.scale.y=1,U.position.y=-U.geometry.boundingBox.getCenter(new H).y,u.clear(),u.add(h.get(ne)),w(ne)}ee.u=T,T===1&&(z===2?O(ne):(te(),Y(ne)),ee=null)}function _(T,z,q){we.value=_e?0:.22,M.rotation.x=0,b.scale.y=1;let{id:ne,from:U,to:Q,u:ye,dir:Ge}=ee||{u:0,dir:1},he=ne===2,Le=N(ye,.04,.44)*(1-N(ye,.56,1)),Ke=N(ye,.09,.88),Ue=Math.sin(yn*N(ye,.81,1)),je=ee&&!he?Ge*Ke:0;Xe.rotation.z=-($e+je)*2*yn/15,Re.material.opacity=.48+.52*Le,B.material.opacity=Le*.26,B.material.color.copy(he?oe.value:Vs.color),ve.value=he?2.24*N(ye,.13,.84)-1.12:-2,Fe.value=Le,V.rotation.y=.045*Le*Math.sin(ye*yn*2);for(let ht of V.children)ht.rotation.y=Ke*4*yn,ht.scale.set(1+.14*Le,1+.38*Le,1+.14*Le);Ne(T,z,q)}let N=Kt.smoothstep;function pe(T){let z=h.get(T),q=new $t;q.scale.copy(z.scale);for(let ne of z.children)ne.isMesh&&q.add(ne.clone());return q}let le=new Set,Ae=0;function De(T){Ae=0;for(let z of le){let q=N(T-z.start,0,240);z.recipe.forEach((ne,U)=>ne.lerpColors(z.from[U],z.next[U],q)),q===1&&le.delete(z)}s(),le.size&&(Ae=requestAnimationFrame(De))}function Te(T,z,q=!1){let ne=Ce.get(T);if(!ne)return;le.delete(ne);let U=q==="fade"&&s&&!matchMedia("(prefers-reduced-motion: reduce)").matches;for(let Q=0;Q<4;Q++)ne.next[Q].set(z[Q]||z.at(-1)),!U&&q!==!0&&ne.recipe[Q].copy(ne.next[Q]);U&&ne.recipe.some((Q,ye)=>!Q.equals(ne.next[ye]))&&(ne.from=ne.recipe.map(Q=>Q.clone()),ne.start=performance.now(),le.add(ne),Ae||(Ae=requestAnimationFrame(De)))}function te(){ce.value=0,ee=null,Ee=0;for(let T of h.values()){let z=T.children[0];z.scale.setScalar(1),z.position.y=-z.geometry.boundingBox.getCenter(new H).y}}function He(){}return{models:h,scan:W,frameColor:T=>Ce.get(T)?.next[0]||0,jewels:x,heightLimit:K,body:l,well:g,name:M,note:b,glass:xe,stage:C,disc:u,recolor:Te,translate:He,stop:te,exhibit:pe,cue:Ve,advance:P,keys:c,rig:a,parse:ge,show:Y,tint:O,colors:D,update(T,z,q,ne,U=!1,Q,ye=!1,Ge){c[4].legend.visible=ye,c[4].back.visible=!ye,ye||(a.rotation.y=0),f.visible=p.visible=!0;let he=N(T,.19,.85);l.rotation.y=U?0:.37*(1-T)-.17*Math.sin(T*yn),l.rotation.x=U?0:.095*(1-T),k.visible=!0,re.visible=fe.visible=!1,ue.uniforms.sweep.value=-.34+1.92*N(T,.07,.71)-.26*N(T,.71,1),ue.uniforms.strength.value=.66+.23*Math.sin(T*yn),fe.position.z=.77+.275*T,xe.visible=U,xe.position.z=.61+T*.33,xe.material.opacity=.56+.35*Math.sin(Math.PI*T),m.rotation.z=T*1.57+q*.3;let Le=N(T,.21,.8);if(y.rotation.x=yn*(1-Le),y.position.z=.413+.035*Le+.075*Math.sin(yn*Le),A.visible=Le<.72,R.visible=Le>.28,V.position.z=.35+.33*he,V.visible=T>.55,V.scale.y=.24+.76*N(T,.55,.94),C.visible=T>.52,C.scale.y=N(T,.52,.82),u.position.z=.108+.18*he,u.rotation.y=ne+(U?-.26:.24)*(1-T)+q,u.rotation.x=0,u.rotation.z=.064*Math.sin(yn*T),u.scale.setScalar(1),u.position.x=u.position.y=0,M.scale.y=1,_(ne,T,Ge),ye?(L.color.setHex(16767895),L.emissive.setHex(3544580),M.position.y=-.798):M.position.y=-.71,Q){let[Ke,Ue,je,ht,yt,Qt]=Q;u.position.x+=.065*Ke,u.position.y-=.068*Ue,u.position.z+=.098*je,u.rotation.x+=.135*ht,u.rotation.y+=.185*yt,u.rotation.z-=.095*Qt}c[2].back.visible=L.color.r*.21+L.color.g*.72+L.color.b*.07<.125,c[2].legend.visible=!c[2].back.visible;for(let Ke of c){let Ue=z-Ke.pressed,je=_e&&ee&&ee.id===Ke.id?1-N(ee.u,.68,.79):0,ht=_e&&ee&&ee.id===Ke.id?.12*Math.sin(yn*N(ee.u,.78,.9)):0,yt=Ke.held?1:Math.max(je,N(Ue,0,68)*(1-N(Ue,104,238))-.09*Math.sin(yn*N(Ue,225,318)))-ht;Ke.cap.position.z=Ke.compact?.139-.039*yt:.106-.044*yt,Ke.cap.rotation.x=-yt*.054,Ke.rim.material.opacity=.31+.67*yt,Ke.rim.material.color.set(je>.1?16759369:16773042),(Ke.id!==2||ye)&&(Ke.hit.material.emissiveIntensity=1+yt*3.6)}}}}var Dd=i=>"paths/"+(i==="back"?"back":String(i+1).padStart(2,"0"))+".bin";function Nd(i){let e=new DataView(i),t=[];for(let n=0;n<e.byteLength;){let s=e.getUint8(n++),r=[],o=0,a;for(let l=0;l<s;l++)for(let c=0;c<=(l?32:64);c++){let h=e.getInt16(n,!0)*.01,p=e.getInt16(n+2,!0)*.01;n+=4,a&&(o+=Math.hypot(h-a.x,p-a.y)*(c?1:.6)),a={x:h,y:p,d:o,travel:!c},r.push(a)}t.push({total:o,lines:r})}return t}function Sc(i,e){let{lines:t,total:n}=i,s=n*e,r=Math.max(1,t.findIndex(c=>c.d>=s)),o=t[r-1],a=t[r],l=(s-o.d)/(a.d-o.d||1);return{x:o.x+(a.x-o.x)*l,y:o.y+(a.y-o.y)*l,n:r,travel:a.travel}}var ou=new Map;function dr(i){return ou.has(i)||ou.set(i,fetch(Dd(i)).then(e=>e.arrayBuffer()).then(Nd)),ou.get(i)}function bc(i){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");t.fillStyle=i?"#393330":"#3c302a",t.fillRect(0,0,512,512);let n=19;function s(){return n=n*16807%2147483647,n/2147483647}for(let o=0;o<28e3;o++)t.fillStyle=s()>.5?"#ffdbaf30":"#140a0260",t.fillRect(s()*512,s()*512,i?1.8:12,1);if(i){for(let o=16;o<512;o+=24)t.fillStyle=o%120===16?"#fdd49c87":"#ebdfac38",t.fillRect(o,16,1,480),t.fillRect(16,o,480,1);t.strokeStyle="#e7be89",t.lineWidth=4,t.strokeRect(8,8,496,496),t.fillStyle="#f2c478",t.font="900 17px monospace",t.fillText("SA \xB7 01   ///   PEI",26,486)}else{t.fillStyle="#ef6623",t.fillRect(0,0,512,102),t.fillStyle="#ffeca9",t.font="900 67px monospace",t.fillText("SA   0.4",70,77);for(let o=0;o<5;o++)t.fillStyle="#100a07",t.fillRect(65,173+59*o,384,31)}let r=new Fi(e);return r.colorSpace=Jt,r.anisotropy=4,new ln({map:r,metalness:.36,roughness:.52})}function Ud({bed:i,head:e,gantry:t,carriage:n,box:s,mesh:r,disk:o,brass:a,silver:l,dark:c,candy:h,group:p,wake:f}){let d=bc(!0),g=bc(!1);r(i,new An(1.5,1.13),d,0,.001,0).rotation.x=-Math.PI/2;for(let C of[-1,1]){s(n,c,.114,1.19,.09,.012,.807*C,.017,-.136),s(n,h,.14,.115,.13,.018,.807*C,.623,-.106),s(t,a,.111,.133,.152,.01,.805*C,.111,-.082),s(t,c,.109,.065,.158,.01,.805*C,.113,-.075),o(t,l,.019,.012,.805*C,.114,.011);for(let D of[-1,1])s(i,a,.092,.03,.08,.006,.645*C,.008,.536*D),r(i,new On(.024,.024,.028,12),l,.645*C,.03,.536*D)}s(t,c,1.6,.087,.04,.005,0,.115,-.117),s(t,a,1.63,.012,.014,.003,0,.067,-.084),r(e,new An(.186,.146),g,0,.157,.231),o(e,c,.068,.021,0,.147,.244),o(e,a,.056,.024,0,.147,.248);let x=p(e,0,.147,.263);for(let C=0;C<6;C++){let D=Math.PI*C/3;s(x,c,.031,.044,.004,.002,.033*Math.sin(D),.033*Math.cos(D),0).rotation.z=.4-D}o(e,l,.016,.014,0,.147,.267);let m=new kt,u=new Float32Array(1248),M=new an(u,3).setUsage(la);m.setAttribute("position",M);let w=new nr(m,new Ls({color:16762214}));w.frustumCulled=!1,i.add(w);let y,R,A=-1,v=0;function S(C){C!==R&&(R=C,y=null,A=-1,w.visible=!1,dr(C).then(D=>{R===C&&(y=D,f())}).catch(console.error))}let I=new H;function L(C,D,X,b,O,G,V,Z){let j=y?.[b-1];O!==A&&(A=O,v=V);let W=V-v,J=Z?Kt.smoothstep(W,100,2650):0,ge=(O*5+J)%1,Y=j?Sc(j,ge):{x:0,y:0,n:0,travel:!0},k=C.scale.x,re=(Y.x+D.position.x)*k,ue=-(Y.y+D.position.y)*k,fe=(X-D.geometry.boundingBox.min.z)*k;if(I.set(re,fe+.03+(Y.travel?.026:0),ue).applyQuaternion(i.quaternion).add(i.position),e.position.set(I.x,0,I.z-.15),t.position.y=I.y,x.rotation.z=O*180+J*48,w.visible=!!j,!j)return;w.material.color.set(G).multiplyScalar(1.7);let xe=0,Ce=de=>M.setXYZ(xe++,(de.x+D.position.x)*k,fe+.004,-(de.y+D.position.y)*k);for(let de=1;de<=Y.n;de++)j.lines[de].travel||(Ce(j.lines[de-1]),Ce(de===Y.n?Y:j.lines[de]));return M.needsUpdate=!0,m.setDrawRange(0,xe),Z&&W<2650}return{load:S,move:L}}function wc(i,e,t,n){let s=[e,...i.levels,t],r=Math.ceil((Math.round(t*100)-Math.round(e*100)-18)/8)+1,o=s.length-1,a=Math.max(0,Math.min(1,n))*o,l=Math.min(o-1,Math.floor(a)),c=a-l,h=l?i.after[l-1]+1:1,p=i.after[l]??r;return{band:l,elevation:s[l]+(s[l+1]-s[l])*c,layer:Math.min(p,h+Math.floor(c*(p-h+1)))}}function Fd(i){let e=[],t=new Map,n=i.map(s=>{let r=s.toUpperCase();return t.has(r)||(e.push(r),t.set(r,e.length)),t.get(r)});return{colors:e,steps:n}}function _s(i){let e=Fd(i);return{...e,changes:e.steps.flatMap((t,n)=>t===e.steps[n-1]?[]:[{slot:t,i:n,reused:e.steps.indexOf(t)<n}])}}var{smoothstep:In,lerp:Vi,clamp:ro}=Kt,Ln=Math.PI,is=(i,e=.22,t=.26)=>new ln({color:i,metalness:e,roughness:t}),cu=i=>new bn({color:i}),Ai=is(14786119,.86),ys=is(16773074,.93,.18),Ei=is(2233881,.38),Od=is(16772547),au=is(13381899,.32),Bd=cu(16764535);function kd(i,e,t=0,n=0,s=0){return i.add(e),e.position.set(t,n,s),e}var un=(i,...e)=>kd(i,new $t,...e),_i=(i,e,t,...n)=>kd(i,new St(e,t),...n),cn=(i,e,t,n,s,r,...o)=>_i(i,new ts(t,n,s,1,r),e,...o);function Ws(i,e,t,n,...s){let r=_i(i,new On(t,t,n,36),e,...s);return r.rotation.x=Ln/2,r}function lu(i,e,t="#381c12",n=.78){i.userData.value!==e+t&&(i.userData.value=e+t,i.paint((s,r,o)=>{s.fillStyle=t,s.textAlign="center",s.textBaseline="middle",s.font="900 "+o*n+"px Arial",s.fillText(e,r/2,o*.54,r*.96)}))}function oo(i,e,t,n,s,r){return Gi(i,e,t,n,s,r,()=>{},512)}function ao(i){let e=un(i),t=is(16738626,.08,.38),n=[];for(let s=0;s<=17;s++)n.push(new Ye(.38,s*.033-.29),new Ye(.394,s*.033-.274));_i(e,new $i(n,32),t);for(let s of[-1,1]){let r=[[.09,.23],[.43,.26],[.47,.29],[.47,.34],[.445,.36],[.34,.36],[.31,.325],[.18,.325],[.17,.38],[.09,.38],[.09,.23]],o=new $i(r.map(([a,l])=>new Ye(a,l*s)),32);_i(e,o,Ei),_i(e,new jn(.441,.015,5,32),Ai,0,.355*s).rotation.x=Ln/2,_i(e,new jn(.247,.063,6,32),t,0,.323*s).rotation.x=Ln/2,_i(e,new jn(.135,.032,6,24),ys,0,.375*s).rotation.x=Ln/2}return e.rotation.x=.56,e.rotation.z=-.19,e.thread=t,e}Ei.side=ni;async function zd(i="back.bin"){let e=await fetch(i).then(s=>s.arrayBuffer()),t=new Uint32Array(e,0,1)[0],n=new kt;return n.setAttribute("position",new an(Float32Array.from(new Int16Array(e,4,t*3),s=>s/100),3)),n.setIndex(new an(new Uint16Array(e,4+6*t),1)),n.computeVertexNormals(),n}function Gd(i,e,t){let{t:n,colors:s,frames:r,initial:o,inks:a,band:l,fmt:c,name:h,caption:p}=e,f=un(i.body,0,.24,.86),d=un(i.body,-.74,-1.59,.68),g=un(i.body,.36,-1.59,.68),x=un(i.body,0,1.33,.57);cn(x,Ai,1.72,.266,.05,.025);let m=cn(x,Ei,1.68,.24,.055,.027,0,0,.01),u=oo(x,1.56,.196,0,0,.042);x.children.slice(0,2).forEach(Se=>Se.visible=!1),u.paint((Se,nt,It)=>{Se.fillStyle="#fff1c8",Se.textBaseline="middle",Se.textAlign="center",Se.shadowColor="#ff7014",Se.shadowBlur=It*.18,Se.font="italic 900 "+It*.9+"px Arial",Se.fillText("SPACE AGE",nt*.5,It*.54,nt*.94)});for(let Se of[-.794,.794])Ws(x,ys,.021,.018,Se,0,.04);cn(g,Ai,1.28,.24,.105,.05),cn(g,Ei,1.23,.205,.107,.046,0,0,.008);let M=oo(g,1.11,.145,0,0,.07),w=un(g,-.25,0,.066),y=oo(w,.69,.138,0,0,.01);cn(w,Ai,.015,.17,.013,.006,.356,0,.007);let R=un(g,.36,0,.072),A=cn(R,is(16416815,.29),.475,.193,.081,.03),v=oo(R,.414,.132,0,0,.046),S=-1e3,I=ao(f),L=-1,C=0,D=null;cn(d,Ai,.8,.24,.105,.05),cn(d,Ei,.75,.2,.109,.045,0,0,.008);let X=un(d,-.24,0,.056);Ws(X,ys,.102,.07),Ws(X,au,.082,.12,0,0,.049);let b=oo(d,.49,.137,.095,0,.07),O=un(g,0,-.07,.03),G=cn(O,Od,1.13,.38,.012,.006,0,-.19),V=oo(O,.98,.17,0,-.165,.009);for(let Se=0;Se<19;Se++)cn(O,Ei,.027,.009,.005,.001,(Se-9)*.056,-.32,.01);let Z=un(f),j=un(Z,0,-.635,.15),W=un(f),J=un(Z,0,-.354,.15),ge=Array.from({length:4},()=>ao(J)),Y=[];for(let[Se,nt]of[[-.635,1.94],[-.22,1.61],[-.354,1.61]]){let It=un(Z);Y.push(It),cn(It,Ai,nt,.37,.105,.05,0,Se,-.044),cn(It,Ei,nt-.025,.34,.12,.055,0,Se,-.036),cn(It,ys,nt-.1,.022,.022,.009,0,Se,.046)}Y[2].visible=!1;let k=Array.from({length:4},()=>ao(W)),re=Array.from({length:8},()=>ao(j)),ue=un(j,-.782,0,.135);Ws(ue,Ai,.17,.052),Ws(ue,Ei,.148,.067);for(let Se of[0,Ln/2])cn(ue,Bd,.159,.036,.022,.011,0,0,.044).rotation.z=Se;ue.visible=!0;let fe=cu(16774077),xe=k.map(Se=>{let nt=un(Se,0,.39,0);return _i(nt,new jn(.144,.023,8,36),fe).rotation.x=Ln/2,_i(nt,new jn(.425,.012,6,40),fe,0,-.032,0).rotation.x=Ln/2,nt}),Ce=[0,0,0,0],de=un(f),Ee=is(16777215),_e=cn(de,Ee,.018,1,.019,.008),Ne=un(f);for(let Se of[-.81,.81])cn(Ne,Ai,.05,1.32,.04,.02,Se,.04,-.086),cn(Ne,ys,.025,1.32,.036,.01,Se,.04,-.062);let K=un(Ne);K.position.y=-.222,K.rotation.x=Ln/2-1.12,cn(K,Ai,1.54,.072,1.16,.03,0,-.062,0),cn(K,Ei,1.51,.026,1.13,.012,0,-.013,0);let ce=un(Ne);cn(ce,ys,1.71,.048,.047,.02,0,.12,-.082);let we=un(ce);cn(we,Ei,.27,.21,.34,.044,0,.14),cn(we,au,.235,.17,.125,.036,0,.14,.162);for(let Se=-1;Se<=1;Se++)cn(we,Ai,.13,.012,.009,.004,0,.14+.033*Se,.229);_i(we,new On(.065,.014,.073,18),Ai,0,.02,.15);let ve=Ws(we,Bd,.018,.022,0,-.018,.15),oe=Ud({bed:K,head:we,gantry:ce,carriage:Ne,box:cn,mesh:_i,disk:Ws,brass:Ai,silver:ys,dark:Ei,candy:au,group:un,wake:t}),Fe=cn(ce,ys,.052,.038,1,.006),Oe=cu(16495719),We=un(f);for(let Se=0;Se<28;Se++){let nt=(Se-13.5)*.16,It=cn(We,Oe,.077,.024,.022,.009,.853*Math.sin(nt),.853*Math.cos(nt),-.12);It.rotation.z=-nt}let ke=un(f),Je=un(f),B=[[36,0],[-36,18],[-36,-18]].map(([Se,nt])=>Ws(ke,ys,3,3,Se,nt,-7)),ct=cn(Je,Od,86,54,.29,.1),ze=zd().then(Se=>(_i(ke,Se,is(12110019,.31,.34),0,0,-8.5),t(),Se)),Xe,Re,$e=0,ee=0,Ve=0,P=0,_=-1e6,N=0,pe,le,Ae,De,Te,te,He="",T=0,z=[],q=-1e3,ne=!0,U=()=>[];function Q(Se,nt){oe.load(Se),Xe&&f.remove(Xe),D=null,L=-1,Xe=nt,Re=Se,te=nt.scale.x,Te=r[Se].loading==="left",[Ae,le]=nt.children,pe=le.position.clone(),De=Ae.geometry.boundingBox,Xe.visible=!0,f.add(Xe),Ve=P=Math.max(0,a().indexOf(s(Se)[l()])),ee=$e=0,He="",_=-1e6}function ye(Se,nt,It){let Ft=n("Previous","Anterior","Anterior"),it=n("Next","Siguiente","Seg\xFCent"),en=[e.hasPhoto(),e.lang(),Se,nt,l(),o(),s(o()),a(),e.personal()].join("/");if(He!==en){He=en;let Zt=!Se&&nt===1,hn=n("Download","Descargar","Baixa");z=Zt?[null,Ft,null,it,n("Jukebox","Rocola","Tocadiscs"),hn]:[null,Ft,n("Filaments","Filamentos","Filaments"),it,n("Print","Imprimir","Imprimeix"),hn],es(i.keys[2].legend,"color"),es(i.keys[2].back,"color","#fff3ca"),es(i.keys[4].back,"printer"),es(i.keys[4].legend,"printer"),es(i.keys[5].legend,"download");let tn=document.querySelector("#access");tn.replaceChildren();let nn=(Dt,bt)=>{let Hn=document.createElement("button");Hn.textContent=bt,Hn.onclick=()=>e.action(Dt),tn.append(Hn)};z.forEach((Dt,bt)=>{Dt&&nn(bt,Dt)}),nn(9,n("Choose photo","Elige una foto","Tria una foto")),e.hasPhoto()&&nn(90,n("Restore sample photo","Recuperar foto original","Recupera la foto original")),Zt&&_s(s(o())).colors.forEach((Dt,bt)=>nn(30+bt,h(Dt))),!Se&&nt===0&&(_s(s(Re)).colors.forEach((Dt,bt)=>nn(10+bt,n("Spool ","Bobina ","Bobina ")+(bt+1)+" "+h(Dt))),s(Re).forEach((Dt,bt)=>nn(30+bt,n("Band ","Franja ","Franja ")+(bt+1)+" "+h(Dt))),e.personal().slice(0,4).forEach((Dt,bt)=>nn(130+bt,h(Dt))),a().forEach((Dt,bt)=>nn(100+bt,h(Dt))))}}function Ge(){f.visible=O.visible=!1,d.visible=g.visible=x.visible=!0,b.visible=v.visible=!0,i.heightLimit.value=999,i.name.visible=i.note.visible=!0,ye(!0,-1),i.note.visible=d.visible=g.visible=!1,lu(i.note,n("TAP TO MAKE","TOCA PARA CREAR","TOCA PER CREAR"),"#ffda9c")}function he(){let Se=U();return ne&&(k.forEach((nt,It)=>{nt.visible&&Se.push([10+It,nt,.18,.17])}),ge.forEach((nt,It)=>{Z.visible&&nt.visible&&Se.push([130+It,nt,.158,.15])}),re.forEach(nt=>{Z.visible&&nt.visible&&Se.push([100+nt.userData.ink,nt,.185,.19])})),Se}function Le(Se){let nt=s(Re),It=a();if(L=-1,Se>=100){let it=Se>=130?e.personal()[Se-130]:It[Se-100];if(!it)return;nt[l()]!==it?e.change(it):Ue();return}else{let it=Se>=30?Se-30:_s(nt).steps.indexOf(Se-9);it>=0&&e.setBand(it,Se<30)}Ue()}function Ke(Se){D=Se,i.recolor(Re,D),t()}function Ue(){D=null,L=-1,je(),i.recolor(Re,s(Re),"fade"),P=Ve=Math.max(0,a().indexOf(s(Re)[l()])),t()}function je(){_<0||(i.advance(1),i.recolor(Re,s(Re)),i.tint(0),_=-1e6)}function ht(Se){T=Se,_>=0&&(Se-_>=630?je():i.advance(ro((Se-_)/630,0,1)))}let yt=un(f),Qt;function Ct(){return Qt??=Promise.all([0,1,2,3].map(Se=>zd("cast"+Se+".bin"))).then(Se=>{Se.forEach((nt,It)=>_i(yt,nt,is([4631203,15971160,14772009,16772294][It])).scale.setScalar(.0114))})}function ai(Se,nt,It,Ft,it){d.visible=g.visible=!1,yt.visible=!1,f.visible=!0,i.disc.visible=!1,i.glass.material.opacity=.29;let en=r[Re],Zt=it?.inks||s(Re),hn=_s(Zt),tn=a(),nn=(hn.steps[l()]||1)-1,Dt=!1,bt=Se<.57?0:1;if(ne=bt===0,it?.inks){let Qe=tn.indexOf(Zt[l()]);Qe>=0&&(Ve+=Qe-Ve-Math.round((Qe-Ve)/tn.length)*tn.length)}ye(!1,bt,it);let Hn=It?1:1-Math.exp(-15*nt);P=Math.abs(Ve-P)<.002?Ve:Vi(P,Ve,Hn),$e=Math.abs($e-ee)<.001?ee:Vi($e,ee,Hn);let sn=It?0:Math.sin(Ln*ro((T-_)/630,0,1));if(Se>=1&&(!it||it.page==="files")){if(!it&&Se>=2.92){let Qe=Se<4?Math.min(3,Math.floor((Se-3.43)/.255)+1):3,lt=Se<4?n("Seat the magnets","Encaja los imanes","Encaixa els imants")+" \xB7 "+Math.max(0,Qe)+" / 3":Se<5?n("Join the halves","Une las piezas","Uneix les peces"):Se<6?n("Slide in the photo","Inserta la foto","Insereix la foto"):n("Ready","Listo","A punt");p(en.title,lt,e.side(en))}return _>=0}let mn=Dt?1:1-Ft*(1-In(Se,.04,.77)),rn=In(Se,.38,.97)*(1-In(Se,2,2.74)),E=ro(Se-1,0,1),$=In(Se,2.05,3),me=In(Se,4,5),se=In(Se,5,6),ae=In(Se,6,7)*Ft,Ze=$*(1-me),Ie=2.89*Ze+.34*Math.sin(Ln*me),be=1-.23*($-se)-.06*ae,qe=De.getSize(new H),{band:et,elevation:ft,layer:pt}=wc(en,De.min.z,De.max.z,E),st=hn.steps[et]-1;i.heightLimit.value=Se<.73||Se>=2?999:E===0?-999:ft;let F=1-In(Se,.22,.71),ie=e.personal(),Me=!!ie?.length&&ne&&!Dt;Y[2].visible=Me,Y[0].position.y=Me?-.065:0,Y[1].position.y=Me?.245:0,j.position.y=Me?-.7:-.635,ge.forEach((Qe,lt)=>{Qe.visible=Me&&lt<ie.length,Qe.visible&&(Qe.position.x=(lt-(Math.min(4,ie.length)-1)/2)*.38,Qe.thread.color.set(ie[lt]),Qe.scale.setScalar(L===30+lt?.332:.292),Qe.rotation.x=.43)});let Pe=Vi(Me?.432:.547,be,mn)-.25*rn+.33*Ze,ot=(Te?.255:0)*(me-se),Be=(Te?0:.19)*(me-se);if(Xe.scale.setScalar(te*Pe),Xe.position.set(ot,(Me?.545:.37)*(1-mn)+Be+rn*(-.21+qe.z*te*.34),.26*$+.075*ae),Xe.rotation.set(-.055-1.065*rn-.17*Math.sin(Ln*me),$e*(1-rn)+Ie,.028*Math.sin(Ln*se)),rn>.001){let Qe=qe.z*te*.375;Xe.position.y=Vi(Xe.position.y,K.position.y+Qe*Math.sin(1.12),rn),Xe.position.z=Vi(Xe.position.z,.02+Qe*Math.cos(1.12),rn)}Ae.visible=Se<.74||Se>4.01,Ae.scale.setScalar(1),Ae.position.y=-De.getCenter(new H).y+(Se>4?3.3*(1-In(Se,4.01,4.41))/te:0),Ae.position.z=-De.getCenter(new H).z+Math.sin(Ln*me)*.22/te,le.visible=Se<.44||Se>=5,le.position.copy(pe);let dt=(1-se)*64;Se>=5&&(Te?le.position.x-=dt:le.position.y-=dt);let tt=(Qe,lt)=>{Qe.scale.copy(Xe.scale),Qe.quaternion.copy(Xe.quaternion),Qe.position.copy(lt).multiply(Xe.scale).applyQuaternion(Xe.quaternion).add(Xe.position),Te||Qe.rotateZ(Ln/2)};tt(Je,le.position),ct.position.x=r[Re].wideRight?8:-8,ct.position.z=-.28,Je.visible=Se>=5;let Ot=.42*Math.sin(Ln*me);ke.children[3]&&ke.children[3].material.color.set(Zt[0]),tt(ke,pe),ke.translateX((r[Re].wideRight?8:-8)*Xe.scale.x),ke.translateZ(-Ot),ke.visible=Se>=3.05,B.forEach((Qe,lt)=>{let vt=In(Se,3+lt*.255,3.43+lt*.255);Qe.visible=Se>=3;let wt=1-In(Se,3,3.16+lt*.12);Qe.position.z=-7-22*(1-vt),Qe.position.y=(lt===0?0:lt===1?18:-18)+wt*(lt===2?-96:96),Qe.rotation.y=.42*(1-vt)+wt*1.5}),Z.visible=!Dt&&F>.01&&Ft>.025,Z.position.y=-.37*mn,Z.scale.y=Math.max(.01,F*Ft),Z.position.z=.04-.24*mn;let At=ne?nn:st;if(W.visible=!Dt&&Se<2.54&&Ft>.025,W.position.y=Vi(Me?.035:-.2,.568,mn),W.scale.setScalar((Me?.86:1)*Ft*(1-.32*mn)*(1-.99*In(Se,2,2.54))),k.forEach((Qe,lt)=>{if(Qe.visible=lt<hn.colors.length,!Qe.visible)return;Qe.thread.color.set(D&&lt===nn?D[l()]:hn.colors[lt]);let vt=+(lt===At);Ce[lt]=It||Math.abs(Ce[lt]-vt)<.003?vt:Vi(Ce[lt],vt,1-Math.exp(-20*nt));let wt=Ce[lt];xe[lt].visible=!!vt,Qe.rotation.z=Vi(-.21,-.035,wt),Qe.rotation.x=Vi(.49,.69,wt),Qe.position.set((lt-(hn.colors.length-1)/2)*.38,-.018+.093*wt,.075+.164*wt),Qe.scale.setScalar((.299+.074*wt)*(1-(lt===N?.42*sn:0))),Qe.rotation.y=E*27+(lt===At?sn*5:0)}),I.visible=sn>.001&&ne,I.visible){let Qe=In(T-_,0,630);I.scale.setScalar(.34*sn),I.position.set(Vi(C,k[nn].position.x,Qe),Vi(-.635,-.18,Qe),.21+sn*.31),I.rotation.y=Ln*Qe*2}re.forEach((Qe,lt)=>{let vt=Math.round(P)+lt-3,wt=vt-P,En=(vt%tn.length+tn.length)%tn.length;Qe.visible=wt>-.56&&wt<3.57,Qe.userData.ink=En,Qe.thread.color.set(tn[En]),Qe.position.set(-.387+wt*.392,0,.093),Qe.scale.setScalar((Me?.88:1)*(En===L?.395:.341)*(In(wt,-.56,-.06)*(1-In(wt,3.03,3.57)))),Qe.rotation.y=P*1.35+lt}),Ne.visible=!1,Ne.scale.setScalar(Math.max(.001,rn)),Ne.position.z=.02*rn;let pn=!1;if(Ne.visible&&(pn=oe.move(Xe,Ae,ft,pt,E,hn.colors[st],T,!It&&Se>1&&Se<2&&it?.amount!==1),Fe.position.set(we.position.x,.12,(we.position.z-.08)/2),Fe.scale.z=Math.abs(we.position.z+.08)+.04,ve.material.color.set(hn.colors[st])),de.visible=!1,de.visible){let Qe=new H(k[st].position.x*W.scale.x,W.position.y,.09),lt=new H(we.position.x,ce.position.y+.232,we.position.z+.062);_e.position.copy(Qe).lerp(lt,.5),_e.scale.y=Qe.distanceTo(lt),_e.quaternion.setFromUnitVectors(new H(0,1,0),lt.sub(Qe).normalize()),Ee.color.set(hn.colors[st])}We.visible=!ne,We.children.forEach((Qe,lt)=>Qe.material=lt<=Se*27/7?Oe:Ei),X.rotation.x=1.27*Math.sin(Ln*ro((T-q)/320,0,1)),X.position.y=-X.rotation.x*.046;let Bt=It?0:Math.sin(Ln*ro((T-S)/380,0,1));R.position.z=.072-.039*Bt,A.material.emissive.setRGB(.6*Bt,.34*Bt,.06*Bt),O.visible=ae>.02,O.scale.y=Math.max(.001,ae),O.rotation.x=-.17-.25*(1-ae),i.name.visible=i.note.visible=!0;let gn=n("Ticket ready","Ficha lista","Fitxa a punt"),at;if(ne?at=[n("Choose your colors","Elige los colores","Tria els colors"),n("Tap a reel, then a color below. Press the printer to print.","Toca una bobina y un color abajo. Pulsa la impresora para imprimir.","Toca una bobina i un color a baix. Prem la impressora per imprimir."),h(Zt[l()]||Zt[0]),n("BAND","FRANJA","FRANJA")+" "+(l()+1)+" / "+Zt.length]:Se<=1?at=[n("Load the printer","Prepara la impresora","Prepara la impressora"),n("Scroll to print. Reverse to unwind.","Desliza para imprimir o retroceder.","Llisca per imprimir o retrocedir."),"PLA  \xB7  \xD8 "+c(.4)+" mm",e.dim(en)]:Se<2.35?at=[n("Print the front","Imprime el frente","Imprimeix el frontal"),n("First layer 0.18 mm, then 0.08 mm.","Primera capa de 0,18 mm, luego 0,08 mm.","Primera capa de 0,18 mm, despr\xE9s 0,08 mm."),n("LAYER ","CAPA ","CAPA ")+pt+"  \xB7  "+h(Zt[et]),e.spools(hn.colors.length)]:Se<3.02?at=[n("Print the back","Imprime el dorso","Imprimeix el dors"),n("Opaque PLA, no supports. Scroll to fit the magnets.","PLA opaco, sin soportes. Desliza para encajar los imanes.","PLA opac, sense suports. Llisca per encaixar els imants."),n("SHARED BACK","DORSO COM\xDAN","DORS COM\xDA"),"15%  \xB7  GYROID"]:Se<=4?at=[n("Seat the magnets","Encaja los imanes","Encaixa els imants"),n("Glue three 6 \xD7 3 mm discs into the pockets. Let them cure.","Pega tres discos de 6 \xD7 3 mm. Deja secar.","Enganxa tres discs de 6 \xD7 3 mm. Deixa assecar."),"\xD8 6 \xD7 3 mm",B.filter(Qe=>Qe.position.z>=-7.01).length+" / 3"]:Se<5?at=[n("Join the halves","Une las piezas","Uneix les peces"),n("Dry-fit first. Keep glue out of the photo slot and springs.","Prueba primero. Evita poner cola en la ranura y los muelles.","Prova primer. Evita posar cola a la ranura i les molles."),n("DRY FIT","PRUEBA","PROVA"),n("NO PHOTO","SIN FOTO","SENSE FOTO")]:Se<6.48?at=[n("Slide in your photo","Inserta la foto","Insereix la foto"),n("Once cured, slide the untrimmed print in ","Cuando seque, inserta la foto sin cortar ","Quan sigui sec, insereix la foto sense retallar ")+e.side(en)+".","INSTAX MINI","86 \xD7 54 mm"]:at=[en.title,n("Press Download.","Pulsa Descargar.","Prem Baixa."),gn,e.spools(hn.colors.length)],it){let{page:Qe,stage:lt,turn:vt}=it;d.visible=g.visible=!1;let wt=Qe==="about";Qe==="palette"&&(Z.visible=!1,Xe.scale.setScalar(te*.81),Xe.position.y=.18,W.position.y=-.52,at[2]=it.theme||h(Zt[l()]||Zt[0]),at[3]=it.whole?n("ALL 15","LOS 15","TOTS 15"):e.spools(hn.colors.length)),(wt||Qe==="files"&&Se===6)&&(wt&&(Xe.position.z-=.46*(1-it.arrive),Xe.rotation.z+=.045*Math.sin(it.arrive*Ln)),Xe.rotation.y=vt,Xe.rotation.x=-.09,ke.visible=Je.visible=We.visible=!1,at[2]=en.title,at[3]=e.dim(en)),Qe==="casting"?(yt.visible=!0,Xe.visible=ke.visible=Je.visible=We.visible=!1,yt.rotation.set(-.56,.6*vt-.3,.04),yt.children.forEach((Vt,li)=>{Vt.visible=li===lt||li===1&&lt>=2,Vt.rotation.y=li===2?.56*(1-vt):0,Vt.position.z=li===2?.115+.39*(1-vt):li===1&&lt===3?.14+.28*vt:0,Vt.scale.z=li===1&&lt===1?.0114*(.1+.9*vt):.0114}),at[2]=n("CASTING","MOLDEO","MOTLLE"),at[3]="0"+(lt+1)+" / 04"):Xe.visible=!0}return lu(i.name,at[2].toUpperCase(),"#ffe6b4",.85),lu(i.note,at[3].toUpperCase(),"#ffc884",.93),it||(i.name.visible=i.note.visible=!1),!it&&Se<.77&&p(en.title,ne?at[2]:at[0],at[1]),k.some((Qe,lt)=>Qe.visible&&Ce[lt]!==+(lt===At))||pn||P!==Ve||$e!==ee||_>=0||T-q<330||T-S<390}function Gt(Se){let nt=In(Se,0,.76);Xe.scale.multiplyScalar(1-nt),Xe.position.z+=.09*Math.sin(Math.PI*nt),Xe.rotation.z-=.055*Math.sin(Math.PI*nt),Xe.visible=nt<1,Z.position.y-=In(Se,.15,1)*.52,Z.scale.y=1-In(Se,.15,1),W.scale.multiplyScalar(1-In(Se,.15,1)),Se===1&&(f.visible=!1)}return{get addKey(){return ne&&f.visible&&Z.visible?ue:null},releaseFrame:Gt,get exhibit(){return Xe},get backTarget(){return ke.children[3]},previewInk:Ke,refreshInks:Ue,dispense(){S=performance.now()},loadCasting:Ct,endRead(){He="",yt.visible=!1,Xe&&(Xe.visible=!0),d.visible=g.visible=!1},set:Q,update:ai,gallery:Ge,hitList:he,targets:U,choose:Le,before:ht,finishChange:je,backing:ze,hover(Se){Se!==L&&(L=Se,t())},pull(){q=performance.now(),t()},nudge(Se){$e=Se,ee=0,t()},turn(Se){ee=ro(Se,-1.1,1.1),t()},get angle(){return ee},spin(Se){Ve=Se,t()},get choice(){return Ve},get drawer(){return ne}}}var hu=new Map;function co(i=""){let e=i?"?v=74":"";return hu.has(i)||hu.set(i,Promise.all([fetch(i+"housing.bin"+e).then(t=>{if(!t.ok)throw Error(t.status);return t.arrayBuffer()}),...["enamel","polish"].map(t=>new Bs().loadAsync(i+t+".webp"+e))]).then(([t,n,s])=>{let r=new DataView(t).getUint32(0,!0),o=new kt,a=new tr(new Int16Array(t,4,r*8),8),l=new tr(new Uint16Array(t,4,r*8),8);o.setAttribute("position",new Ps(a,3,0)),o.setAttribute("normal",new Ps(a,3,3,!0)),o.setAttribute("uv",new Ps(l,2,6,!0)),o.setIndex(new an(new Uint16Array(t,4+r*16),1)),n.flipY=s.flipY=!1,n.colorSpace=Jt,n.anisotropy=4;let c=new ln({map:n,roughnessMap:s,metalnessMap:s,metalness:.85,roughness:.86});return new St(o,c)}).catch(()=>null)),hu.get(i)}var{smoothstep:Lt,lerp:Ci,clamp:uu}=Kt,Sn=Math.PI,Yt=(...i)=>new H(...i),fn=(i,...e)=>Ec(i,new $t,...e);function Ec(i,e,t=0,n=0,s=0){return i.add(e),e.position.set(t,n,s),e}var Ri=(i,e,t,...n)=>Ec(i,new St(t,e),...n),qt=(i,e,t,n,s,r,...o)=>Ri(i,e,new ts(t,n,s,2,r),...o),ei=(i,e,t,n,...s)=>Ri(i,e,new On(t,t,n,32),...s),ma=(i,e,t,n,...s)=>Ri(i,e,new jn(t,n,8,48),...s),Hi=(i,e=.26,t=.21)=>new ln({color:i,metalness:e,roughness:t}),Tc=i=>new bn({color:i});function lo(i){for(let e of new Set(i.children.map(t=>t.material).filter(Boolean))){let t=i.children.filter(s=>s.material===e&&!s.paint);if(t.length<2)continue;let n=t.map(s=>(s.updateMatrix(),i.remove(s),(s.geometry.index?s.geometry.toNonIndexed():s.geometry).applyMatrix4(s.matrix)));Ri(i,e,Mc(n))}}function fu(i,e,t){let n=new Ds(Array.from({length:4},()=>Yt())),s=new sr(new Xr(Yt(),Yt(0,1,0)),24,e,7,!1),r=Ri(i,t,s);r.frustumCulled=!1;let{normal:o,position:a}=s.attributes,l=Yt(),c=(h,p,f,d)=>{n.points=[h,p,f,d],n.updateArcLengths();let g=n.computeFrenetFrames(24,!1);for(let x=0;x<=24;x++){n.getPointAt(x/24,l);for(let m=0;m<=7;m++){let u=m*Sn*2/7,M=x*8+m,w=g.normals[x],y=g.binormals[x],R=-w.x*Math.cos(u)+y.x*Math.sin(u),A=-w.y*Math.cos(u)+y.y*Math.sin(u),v=-w.z*Math.cos(u)+y.z*Math.sin(u);o.setXYZ(M,R,A,v),a.setXYZ(M,l.x+R*e,l.y+A*e,l.z+v*e)}}o.needsUpdate=a.needsUpdate=!0};return c.pipe=r,c.curve=n,c}function E_(i,e,t,n,s,r,o,a){return Gi(i,e,t,n,s,r,(l,c,h)=>{l.fillStyle=a,l.textBaseline="middle",l.textAlign="center",l.font="italic 900 "+h*.86+"px Arial",l.fillText(o,c/2,h*.54,c*.97)},384)}var Ac=new WeakMap;function Vd(i,e,t){return Ac.has(i)?Ac.get(i)||i:(Ac.set(i,null),fetch("motion/"+e+".idx").then(n=>{if(!n.ok)throw Error("Missing motion mesh");return n.arrayBuffer()}).then(n=>{let s=new Uint16Array(n);if(!s.length||s.length%3||s.some(o=>o>=i.attributes.position.count))return;let r=new kt;for(let[o,a]of Object.entries(i.attributes))r.setAttribute(o,a);r.setIndex(new an(s,1)),r.boundingBox=i.boundingBox,Ac.set(i,r),t()}).catch(()=>{}),i)}function Hd(){let i=Array.from({length:4},()=>new ut),e=new H,t=new vn({uniforms:{palette:{value:i},levels:{value:e}},vertexShader:`
   varying float z;varying vec3 N;varying vec3 V;
   void main(){
    z=position.z;N=normalMatrix*normal;
    vec4 pos=modelViewMatrix*vec4(position,1.);
    V=-pos.xyz;gl_Position=projectionMatrix*pos;
   }`,fragmentShader:`
   varying float z;varying vec3 N;varying vec3 V;
   uniform vec3 palette[4],levels;
   void main(){
    vec3 n=normalize(N),v=normalize(V);
    float aa=clamp(fwidth(z)*.5,.003,.12);
    vec3 band=smoothstep(levels-aa,levels+aa,vec3(z));
    vec3 color=mix(mix(mix(palette[0],palette[1],band.x),palette[2],band.y),palette[3],band.z);
    float key=max(0.,dot(n,normalize(vec3(-.4,.7,.7))));
    float edge=pow(1.-clamp(dot(n,v),0.,1.),3.);
    vec3 r=reflect(-v,n);
    float highlight=pow(max(0.,dot(r,normalize(vec3(-.35,.8,.45)))),24.);
    float strip=1.-smoothstep(.0,.16,abs(r.x-.76));
    vec3 enamel=color*(.4+.82*key+.17*max(0.,n.x));
    enamel+=vec3(1.,.84,.61)*(.51*highlight+.115*strip+.17*edge);
    gl_FragColor=vec4(enamel,1.);
    #include <colorspace_fragment>
   }`});return(n,s)=>(i.forEach((r,o)=>r.set(n[o]||n[0])),e.set(s[0]??1e3,s[1]??1e3,s[2]??1e3),t)}function Cc(i,e,t,n,s,r){let{frames:o,t:a}=t,l=Hi(16771006,.21),c=Hi(15223319,.35),h=Hi(15246419,.82),p=Hi(16772307,.91,.17),f=Hi(2692886,.36),d=Hi(1052178,.16,.43),g=Tc(16768138),x=Tc(9633772),m=fn(i,5.9,0,0),u=fn(m),M=fn(u),w=fn(u),y=fn(w),R=fn(y);m.visible=!1;let A=-.407;m.userData.support={node:u,x:1.23,y:-1.575,z:.849};let v=!1,S,I=fn(u);I.visible=!1,co().then(_=>{_?(_.scale.set(1.72/12e3,2.55/12e3,2.08/12e3),Ec(u,_,0,-.32,0)):I.visible=!0,v=!0,s()}),qt(I,d,2.81,.23,2.12,.11,0,-1.42,0),qt(I,p,2.96,.17,2.24,.083,0,-1.31,0),qt(I,c,2.92,.54,2.22,.23,0,-1.12,0),qt(I,h,2.88,.08,2.17,.039,0,-.938,0),qt(I,l,2.83,.15,2.1,.073,0,-.906,0),qt(I,p,2.91,.37,.64,.18,0,.89,-.63),qt(I,c,2.96,.385,.625,.185,0,.92,-.58),qt(I,l,2.84,.26,.43,.128,0,.853,-.432),qt(I,f,2.15,.182,.101,.05,0,.854,-.24),E_(I,1.5,.128,0,.85,-.18,"ORBITAL   /   04","#ffeac3");for(let _ of[-.91,.91])for(let N=0;N<3;N++)qt(I,x,.031,.08,.02,.009,_+N*.056-.056,.85,-.18);qt(I,g,2.26,.025,.075,.01,0,.717,-.37),lo(I),Ec(u,new jo(16766364,1.3,2.4),0,.34,.47),qt(M,g,1.89,.034,.059,.016,0,.53,.4);let L=fn(u);qt(L,f,2.39,.095,1.88,.042,0,A-.06,.04),Ri(L,bc(!0),new An(2.34,1.84),0,A,.04).rotation.x=-Sn/2;for(let _ of[-1,1]){let N=_*1.19;qt(M,f,.17,1.14,.14,.055,N,.034,-.43),ei(M,p,.042,1.14,N,.034,-.325),ei(M,h,.021,1.14,N-_*.079,.034,-.325),qt(M,g,.021,1.03,.022,.01,N+_*.08,.044,-.355),qt(w,c,.22,.25,.34,.088,N,.18,-.305),qt(w,h,.19,.12,.19,.027,N,.176,-.169);for(let pe of[-.75,.85])ei(L,h,.052,.044,_*1.08,A+.013,pe),ei(L,f,.027,.046,_*1.08,A+.016,pe)}for(let _ of[.102,.253])ei(w,p,.029,2.6,0,_,-.285).rotation.z=Sn/2;qt(w,f,2.53,.051,.037,.014,0,.177,-.29);let C=fn(w);qt(C,c,.32,.284,.25,.08,0,.186,-.294);let D=qt(C,p,.114,.071,1,.026,0,.213,0);qt(y,p,.37,.28,.337,.11,0,.262,0),qt(y,c,.357,.255,.22,.09,0,.26,.091),ma(y,h,.104,.017,0,.267,.204),ei(y,f,.095,.018,0,.267,.21).rotation.x=Sn/2,R.position.set(0,.267,.227);for(let _=0;_<7;_++){let N=_*2*Sn/7;qt(R,p,.028,.061,.012,.005,.051*Math.sin(N),.051*Math.cos(N),0).rotation.z=.38-N}ei(y,h,.029,.023,0,.267,.226).rotation.x=Sn/2;for(let _=0;_<4;_++)ei(y,_%2?f:h,.076,.017,0,.077+_*.018,0);Ri(y,h,new On(.067,.011,.073,18),0,.039,0);let X=Tc(16766849);ei(y,X,.017,.009,0,.005,0),ei(y,h,.061,.085,0,.412,0);let b=fu(u,.027,f),O=fu(u,.012,X),G=Array.from({length:Math.max(...o.map(_=>_.palette.length))},()=>{let _=fn(m),N=ao(_);lo(N);let pe=fn(m);ei(pe,f,.086,.085),ei(pe,h,.065,.075,0,.043,0);let le=ma(pe,x,.078,.014,0,.035,0);le.rotation.x=Sn/2;let Ae=fu(m,.014,N.thread),De=Ri(m,Tc(16772521),new Zo(.026,10,7));return{pivot:_,roll:N,feed:Ae,collar:pe,lamp:le,glint:De}});qt(M,p,2.09,.43,.143,.07,0,-.952,1.105),qt(M,f,2.02,.376,.105,.05,0,-.951,1.147),lo(M),lo(y),lo(R),lo(w);let V=[];for(let[_,N]of[4,1,3,5].entries()){let pe=(_-1.5)*.54,le=.481,Ae=fn(u,pe,-.878,1.216);qt(Ae,h,le+.055,.313,.112,.05),qt(Ae,f,le+.023,.29,.125,.044,0,0,.023);let De=fn(Ae),Te=Hi(N===4?16733975:N===5?8576465:16767895,.16,.19);Te.emissive.set(N===4?7935488:3544580),qt(De,Te,le,.249,.125,.048);let te=Gi(De,.25,.165,0,0,.066,()=>{},192);es(te,["jukebox","left","right","download"][_],N===4?"#fff7de":"#301608"),V.push([N,De,.262,.213])}let Z=[];for(let _=0;_<15;_++){let N=ei(u,f,.019,.024,(_-7)*.118,-.746,1.182);N.rotation.x=Sn/2,Z.push(N)}let j=new vn({transparent:!0,depthWrite:!1,blending:mi,uniforms:{power:{value:1}},vertexShader:`varying vec3 n;varying vec3 v;
   void main(){n=normalMatrix*normal;v=(modelViewMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*vec4(v,1.);}`,fragmentShader:`varying vec3 n;varying vec3 v;uniform float power;
   void main(){float rim=pow(1.-abs(dot(normalize(n),normalize(v))),2.);
   float line=smoothstep(.52,.97,sin(v.y*220.));
   gl_FragColor=vec4(.32,.94,1.,power*(.13+.38*line+.73*rim));}`}),W=fn(m),J=fn(W),ge=Hd(),Y=Hd(),k=fn(m),re=fn(k),ue=fn(re),fe=[];for(let[_,N]of[[36,0],[-36,18],[-36,-18]]){let pe=fn(ue,_,N,0),le=Hi(15134207,.88,.19);ei(pe,le,3,3).rotation.x=Sn/2,ma(pe,p,2.58,.16,0,0,-1.44);let Ae=ma(ue,x,3.7,.24,_,N,-.24);fe.push({x:_,y:N,slug:pe,halo:Ae})}let xe=Hi(16764520,.16,.17);xe.emissive.set(10110475);let Ce=[];for(let _ of[-29.78,29.78])for(let N of[-18,18]){let pe=fn(ue,N-5,_,6.4);qt(pe,xe,10,1.05,.73,.32,5,0,.24);let le=fn(ue,N-5,_,6.4);ma(le,x,2.05,.19,0,0,.6);let Ae=ei(le,p,.6,3,0,0,2);Ae.rotation.x=Sn/2;let De=Ri(le,l,new On(2.2,.57,6,16),0,0,6.5);De.rotation.x=Sn/2,Ce.push({trail:pe,tip:le,x:N})}let de=fn(k),Ee=qt(de,Hi(16774102,.01,.54),86,54,.32,.14),_e=Yt(),Ne=fn(m),K,ce,we,ve=[],oe=fn(u),Fe=fn(oe),Oe=Hi(11127233,.18,.38),We={value:8};Oe.onBeforeCompile=_=>{_.uniforms.ceiling=We,_.vertexShader=`uniform float ceiling;
`+_.vertexShader.replace("#include <begin_vertex>","vec3 transformed=vec3(position.xy,min(ceiling,position.z));")};let ke,Je,B,ct,ze,Xe,Re;n.then(_=>{_.computeBoundingBox(),ke=Ri(Fe,Oe,_),Ri(ue,Oe,_),s()}),r("back").then(_=>{Re=_,s()}).catch(console.error);let $e=new kt,ee=new an(new Float32Array(1440),3).setUsage(la);$e.setAttribute("position",ee);let Ve=new nr($e,new Ls);Ve.frustumCulled=!1,u.add(Ve);function P(_,N,pe,le,Ae,De=!1,Te,te=!1,He=0,T=N){let z=o[_],q=t.colors(_),ne=_s(q);if(_!==B){Je&&Fe.remove(Je),B=_;let gt=e.exhibit(_);Je=gt.children[0],ct=null,we&&de.remove(we),we=gt.children[1]||new $t,Fe.add(Je),_e.copy(we.position),de.add(we),J.clear(),K=Ri(J,j,Je.geometry),ce&&k.remove(ce),ce=fn(k),ce.add(Je.clone()),r(_).then(Nt=>{B===_&&(ct=Nt,s())}).catch(console.error)}let U=N>=2.17,Q=uu(U?(N-2.17)/.54:N-1,0,1),ye=U?ke:Je;if(!ye)return S=null,!0;let Ge=ye.geometry.boundingBox,he=Ge.getSize(Yt()),Le=Ge.getCenter(Yt()),Ke=U?Re:ct,Ue=wc(z,Ge.min.z,Ge.max.z,Q),je=Re?.length??99,ht=U?Math.min(je,1+Math.floor(Q*je)):Ue.layer,yt=U?0:Ue.band,Qt=ne.steps[yt]-1,Ct=ce.children[0];if(Ct.geometry=te?Vd(Je.geometry,String(_+1).padStart(2,"0"),s):Je.geometry,Ct.material=te?ge(q,z.levels):Je.material,ke){let gt=ue.children.at(-1);gt.geometry=te?Vd(ke.geometry,"back",s):ke.geometry,gt.material=te?Y([q[0]],[]):Oe}let ai=U?-1:z.after.findIndex((gt,Nt)=>Nt>=yt&&ne.steps[Nt]!==ne.steps[Nt+1]),Gt=ai<0?null:z.after[ai],Se=ne.colors.map(()=>0),nt=Q*q.length;for(let gt=0;gt<q.length;gt++){let Nt=gt?Lt(nt,gt-.17,gt+.17):1,zt=gt===q.length-1?0:Lt(nt,gt+.83,gt+1.17);Se[ne.steps[gt]-1]+=Nt-zt}let It=Lt(N,2.035,2.17);Se.forEach((gt,Nt)=>Se[Nt]=Ci(gt,Nt===ne.steps[0]-1?1:0,It));let Ft=ne.colors[Qt],it=Math.min(1.92/he.x,1.46/he.y),en=Math.min(he.z,(U?.2:.18)+(ht-1)*.08),Zt=U?Math.max(1-Lt(N,2.17,2.2),Lt(N,2.68,2.77)):Math.max(1-Lt(N,1,1.047),Lt(N,1.99,2.045)),hn=le?0:pe*.001,tn=Ci(Lt(N,.92,1.68)*(1-Lt(N,2.53,2.9)),.84,He);u.rotation.set(.294,-.146+.155*tn,0,"XYZ"),u.position.y=Ae?-.395:-.005,u.updateWorldMatrix(!0,!1);let nn=u.localToWorld(Yt(0,.92,-.17)).sub(m.position),Dt=Ae?Lt(N,1.86,2.04):0,bt=Ae?1.17:1.57;ve.length=0;let Hn=Math.min(.92,3.02/ne.colors.length);G.forEach(({pivot:gt,roll:Nt,feed:zt,collar:Cn,lamp:Bn,glint:Mi},wn)=>{let ci=wn<ne.colors.length;if(gt.visible=Cn.visible=zt.pipe.visible=ci,Mi.visible=!1,!ci)return;let fo=wn===Qt,mr=wn-(ne.colors.length-1)/2,xt=.039*Math.sin(hn*1.7+wn*1.92),Mn=Se[wn],zn=mr<0?-1:1,Ii=zn<0?wn:ne.colors.length-1-wn,gr=Lt(Dt,0,.68),xr=Ii?Lt(Dt,.28,1):Dt;gt.position.set(Ci(mr*Hn,zn*1.41,xr),bt+xt+.089*Mn+Dt*.06+gr*Ii*.87,Ci(.015+.38*Mn,-.16,Dt)),ve.push([30+wn,gt,.31,.32]),gt.scale.setScalar(Math.min(.79,Hn)*(.8+.2*Mn)*(1-.14*Dt)),gt.rotation.z=(wn%2?-.11:.14)+.06*Math.sin(hn+wn)+.12*Math.sin(Mn*Sn);let qs=ne.steps.reduce((mo,Ic,lp)=>mo+(Ic===wn+1?uu((U?1:Q)*q.length-lp,0,1):0),0);Nt.rotation.y=qs*9+(U&&fo?Q*9:0)+wn*.71,Nt.thread.color.set(ne.colors[wn]),Bn.material=fo?x:f,Cn.position.copy(nn).add(Yt(mr*.215,.047*Mn,0));let va=gt.localToWorld(Yt(-zn*.302,-.16,.04)).sub(m.position),po=Cn.position.clone();zt(va,va.clone().add(Yt(-zn*.082,-.22,0)),po.clone().add(Yt(mr*.06,.166,.05)),po),Mi.visible=fo&&Q>0&&Q<1&&!le,Mi.visible&&zt.curve.getPointAt((Q*19+hn*1.5)%1,Mi.position)});let sn=Ke?.[ht-1];ze!==N&&(ze=N,Xe=pe);let mn=pe-Xe,rn=Q>0&&Q<1,E=!le&&rn?Lt(mn,80,4100):0,$=(Q*6.78+E)%1,me=sn?Sc(sn,$):{x:Le.x,y:Le.y,travel:!0,n:0},se=(me.x-Le.x)*it,ae=-(me.y-Le.y)*it+.04;y.position.set(Ci(se,-.97,Zt),0,Ci(ae,-.4,Zt)),w.position.y=A+en*it+(me.travel?.023:.002)+Zt*.32,C.position.x=y.position.x,D.position.z=(y.position.z-.29)/2,D.scale.z=Math.abs(y.position.z+.29)+.036,R.rotation.z=Q*183+E*74,X.color.set(Ft);let Ze=Yt(0,.595,-.17),Ie=Yt(y.position.x,w.position.y+.45,y.position.z),be=Yt(.14,.509,.015),qe=Ie.clone().add(Yt(.09,.22,.03));(!te||!v||!sn)&&(b(Ze,be,qe,Ie),O(Ze.clone().add(Yt(0,0,.027)),be.clone().add(Yt(0,0,.027)),qe.clone().add(Yt(0,0,.027)),Ie.clone().add(Yt(0,0,.027))));let et=Je.geometry.boundingBox,ft=et.getCenter(Yt()),pt=et.getSize(Yt()),st=Ae?1.36:2.16;W.position.set(Ae?0:-3.1,Ae?2.54:.54,Ae?0:.12),W.rotation.set(-.12,Ae?.25:.37+.075*Math.sin(hn*1.8),-.085),W.scale.setScalar(st/Math.max(pt.x,pt.y)),K.position.copy(ft).negate(),j.uniforms.power.value=1-Lt(N,1.94,2.045),J.visible=!De&&j.uniforms.power.value>0;let F=Lt(N,2.71,2.79)*(1-Lt(N,2.85,3.06)),ie=Lt(N,2.79,3.12),Me=Lt(N,2,2.078)*(1-Lt(N,2.114,2.17));L.position.z=.57*(Me+F),oe.position.set(0,A+.002,.04+L.position.z),Fe.rotation.x=-Sn/2,Fe.scale.setScalar(it),ye.position.set(-Le.x,-Le.y,-Ge.min.z),Je.visible=!U&&Q>0&&N<=2.045,ke&&(ke.visible=U&&Q>0&&N<=2.755,Oe.color.set(Ft)),e.heightLimit.value=N>=2?999:Ge.min.z+en,We.value=Ge.min.z+en;let Pe=z.loading==="left",ot=Pe?0:Sn/2,Be=Lt(N,4.56,5),dt=Lt(N,4.76,5),tt=Lt(N,5.48,6.36),Ot=Lt(N,6.45,7),At=Lt(N,3.76,4.17),pn=Lt(N,5,5.36)*(1-Lt(N,6.42,7)),gn=(Ae?1.86-(Pe?.63:.47)*pn:2.02-.23*pn)/Math.max(pt.x,pt.y),at=Ci((Ae?1.7:2.1)/87.4,gn,Be),Qe=Sn-.31+.24*Lt(N,3,3.66)-3.26*At-.69*Math.sin(Sn*Be)+.39*Lt(N,4.93,5.46)+.24*Ot,lt=Ae?0:-2.15;Ne.position.set(Ci(Ae?0:-1.16,lt,Be),Ci(Ae?.14:.08,Ae?.32:.05,Be),2.43-.24*dt+.19*Ot),Pe?Ne.position.x+=(Ae?.48:.52)*pn:Ne.position.y+=.55*pn,Ne.rotation.set(-.19+.09*Be+.08*Ot,Qe,.05*Math.sin(Sn*Be)-.043*Ot,"YXZ"),Ne.scale.setScalar(at);let vt=z.wideRight?8:-8,wt=Yt(-ft.x+(Pe?vt:0),-ft.y+(Pe?0:vt),z.photoZ-ft.z-.02).multiplyScalar(Be),Vt=Yt(0,0,-8.5).add(wt).add(Le.clone().applyAxisAngle(Yt(0,0,1),ot)).multiplyScalar(at).applyQuaternion(Ne.quaternion).add(Ne.position),li=.41*Math.sin(Sn*Be),Ss=Yt(0,0,1).applyQuaternion(Ne.quaternion);if(Vt.addScaledVector(Ss,-li),ce.visible=N>2.045,ce.visible){let gt=Lt(N,2.045,2.17),Nt=Lt(N,2.088,2.17);Je.updateWorldMatrix(!0,!1),ce.position.copy(Je.localToWorld(ft.clone())).sub(m.position),ce.position.z+=1.17*Lt(N,2.045,2.094),ce.position.lerp(W.position,Nt),ce.position.y+=.16*Math.sin(gt*Sn),Je.getWorldQuaternion(ce.quaternion).slerp(W.quaternion,Nt);let zt=Lt(N,4.55,4.82);ce.position.lerp(Ne.position,zt).addScaledVector(Ss,li*zt),ce.position.z+=.35*Math.sin(Sn*zt),ce.quaternion.slerp(Ne.quaternion,zt),ce.scale.setScalar(Ci(Ci(Math.min(1.92/pt.x,1.46/pt.y),W.scale.x,Nt),gn,zt)),ce.children[0].position.copy(ft).negate()}if(re.visible=N>2.755&&!!ke,re.visible&&(ke.visible=!1,ke.updateWorldMatrix(!0,!1),ue.position.copy(Le).negate(),re.position.copy(ke.localToWorld(Le.clone())).sub(m.position),re.position.z+=1.28*Lt(N,2.755,2.82),re.position.lerp(Vt,ie),re.position.y+=.34*Math.sin(Sn*ie),ke.getWorldQuaternion(re.quaternion).slerp(Ne.quaternion.clone().multiply(new kn().setFromAxisAngle(Yt(0,0,1),ot)),ie),re.scale.setScalar(Ci(it,at,ie)),fe.forEach(({x:gt,y:Nt,slug:zt,halo:Cn},Bn)=>{let Mi=Lt(N,3.12,3.49),wn=Lt(N,3.49,3.64),ci=1-Mi;zt.visible=N>3.12,zt.position.set(gt+(gt>0?1:-1)*ci*38,Nt+(Bn===2?-1:1)*ci*29,1.5-15*(1-wn)-5*ci),zt.rotation.set(ci*1.4,ci*2.2,.4*ci),Cn.visible=Mi>.08&&wn<1,Cn.scale.setScalar(1+ci*.7+.28*Math.sin(Sn*wn))})),Ce.forEach(({trail:gt,tip:Nt,x:zt},Cn)=>{let Bn=Lt(N,4.18+Cn*.075,4.3+Cn*.075);gt.visible=Bn>0&&N<4.96,gt.scale.x=Math.max(.001,Bn),Nt.visible=Bn>0&&Bn<1,Nt.position.x=zt-5+10*Bn}),de.visible=N>5,de.visible){let gt=Lt(N,5.03,5.36),Nt=1-tt;de.scale.setScalar(gn),de.quaternion.copy(Ne.quaternion);let zt=Pe?Yt(z.wideRight?-104:-88,0,0):Yt(0,-88,0);de.position.copy(_e).addScaledVector(zt,Nt).multiplyScalar(gn).applyQuaternion(Ne.quaternion).add(Ne.position),de.position.x+=Pe?-4*(1-gt):0,de.position.y+=Pe?.29*(1-gt):-4*(1-gt),de.rotation.z+=.24*(1-gt),Ee.rotation.z=ot,Ee.position.set(Pe?vt:0,Pe?0:vt,-.21),we.position.set(0,0,0),ve.push([9,we,.53,.44])}if(Ve.visible=!!sn&&rn&&Zt<.1,Ve.visible){Ve.material.color.set(Ft).multiplyScalar(2);let gt=0,Nt=zt=>ee.setXYZ(gt++,(zt.x-Le.x)*it,A+en*it+.006,-(zt.y-Le.y)*it+.04);for(let zt=1;zt<=me.n;zt++)sn.lines[zt].travel||(Nt(sn.lines[zt-1]),Nt(zt===me.n?me:sn.lines[zt]));ee.needsUpdate=!0,$e.setDrawRange(0,gt)}for(let[gt,Nt]of V){let zt=e.keys[gt]||{pressed:-1e3},Cn=gt===1&&T<=(De?.02:1.015)||gt===3&&T>=(De?6.98:6.985);if(Nt.userData.disabled=Cn,gt===1||gt===3){let Bn=Nt.children[0].material;Bn.color.set(Cn?9596754:16767895),Bn.emissiveIntensity=Cn?.05:1,Nt.children[1].material.opacity=Cn?.43:1}Nt.position.z=Cn?.086:.108-(zt.held?.042:.038*(1-Lt(pe-zt.pressed,0,180)))}if(Z.forEach((gt,Nt)=>gt.material=Nt<=N*14/7?Nt%3===0?x:g:f),S=te&&v&&sn?{root:m,ready:v,index:B,keys:V,machine:u,head:y,trolley:C,work:oe,strand:Ve,tube:b,wire:O,bank:G,narrow:Ae,lang:t.lang?.(),pal:q,f:z,reverse:U,rows:Ke,layer:ht,k:it,center:Le,bedY:A,printing:Je.visible||ke.visible,colors:ne.colors,slot:Qt,payload:k,lamps:Z,bed:L,projection:J,dock:W,p:N}:null,N>=2.92)return!1;if(De)return!le&&rn&&mn<4100;if(N<.77||N>2.91)return!le&&(rn&&mn<4100||mn<1250);let Nn=N<=1,ss=N>=2&&N<2.17,ho=Nn?a("LOAD","CARGA","C\xC0RREGA")+"   /   "+z.title:U?a("02   /   BACK","02   /   DORSO","02   /   DORS"):a("01   /   FRONT","01   /   FRENTE","01   /   FRONTAL"),yi=Nn?t.spools(ne.colors.length)+"   \xB7   PLA   \xB7   \xD8 "+t.fmt(.4)+" mm":ss?a("Clear the bed","Retira la pieza","Retira la pe\xE7a"):U?a("Opaque PLA \xB7 No supports","PLA opaco \xB7 Sin soportes","PLA opac \xB7 Sense suports"):Gt?a("Swap after layer ","Cambia tras la capa ","Canvia despr\xE9s de la capa ")+Gt:a("Finish this color","Termina este color","Acaba aquest color"),uo=Nn?a("Scroll to print","Desliza para imprimir","Llisca per imprimir"):a("LAYER ","CAPA ","CAPA ")+ht+" / "+(Ke?.length||"\u2026")+"   \xB7   "+t.name(Ft);return t.caption(ho,yi,uo),!le&&(rn&&mn<4100||mn<1250)}return{root:m,update:P,get ready(){return v},keys:V,targets:ve,get subject(){return de.visible?[ce.children[0],we]:null},get shot(){return S},seekSpool(_,N){let pe=_s(t.colors(B)),le=pe.steps.flatMap((Ae,De)=>Ae===_-29?[1+(De+.36)/pe.steps.length]:[]);return le.find(Ae=>Ae>N+.005)??le[0]??N}}}var{smoothstep:Rc,lerp:du}=Kt;function Wd({api:i,scene:e,cam:t,film:n,gpu:s,m:r,ring:o,tiles:a,reduced:l,resize:c,wake:h,printer:p,freeze:f,resume:d}){let g,x,m,u=0,M=!1,w=0,y=!1,R=new Set([0]),A=new Map,v=document.getElementById?.("notes"),S=()=>i.getPage()==="files"||i.getBase()==="detail"&&i.position()>=1?1:0;function I(){O.refresh(),M&&!w&&(w=requestAnimationFrame(G=>{w=0,M&&b(-1,G,!0,I)}))}function L(){let G=[i.initial(),i.lang(),i.overview()].join("/");if(G===m)return;x?.dispose();let V=i.makeReceiver(()=>O.go(u));i.skyKey&&V.append(i.skyKey()),x=Ed(V,co("receiver-"),t,I),x.body.visible=!1,e.add(x.body),m=G}function C(){M=y=!1,x?.box.close(),x&&(x.body.visible=!1),document.body.classList.remove("at-downloads"),n.scan(0,1),n.invalidate(),r.rig.position.x=0,d()}function D(G){if(G===-1){M=!0,x.box.open||x.box.showModal(),I();return}let V=S();C(),G!==V?i.switchTo(G===1):h(),v?.style.removeProperty("--guide-opacity")}function X(G,V,Z,j){if(!Z)return 0;if(R.has(G))return 1;A.has(G)||A.set(G,V);let W=l.matches?1:Math.min(1,(V-A.get(G))/(G===1?710:760));return W===1?R.add(G):j(),Rc(W,0,1)}function b(G,V,Z,j){y||(y=!0,u=S(),R.add(u),f(),document.body.classList.add("at-downloads")),Z||(M=!1,x?.box.open&&x.box.close()),t.aspect!==innerWidth/innerHeight&&c();let W=t.aspect,J=W>=1.2,ge=W<1.25,Y=vr(-G),k=vr(1-G),re=vr(-1-G);v?.open&&v.style.setProperty("--guide-opacity",String(1-Rc(Math.abs(k),.01,.33))),Math.abs(re)<1&&L();let ue=Math.abs(k)<1?p(V,I):null,fe=J?Math.min(.87,.54*W):Math.min(.68,.42/W),xe=Zs(W),Ce=[[xe.crop,xe.shift,.046*Rc(W,.86,1.48),0],[(ge?Math.max(.94,.674/W):Math.max(.81,1.16/W))/fe,(ge?0:Math.min(.147,.26/W))*fe+(J?.092:0),(ge?-.045:0)*fe+(J?0:.235),1],[x?.lens(W)??1,0,0,-1]],de=Math.floor(G),Ee=Rc(G-de,0,1),_e=Ce[(de%3+3)%3],Ne=Ce[((de+1)%3+3)%3],K=1/du(1/_e[0],1/Ne[0],Ee),ce=du(_e[1],Ne[1],Ee),we=du(_e[2],Ne[2],Ee);n.update(t,1,1,j,1,ce,K,we),n.traverse(vr(G));function ve(Je,B){t.position.x=5.9*Ce[Je][3],t.rotation.y=B*_a,t.updateMatrixWorld()}let oe=Math.abs(Y)<.84;oe&&(n.yaw(r.rig.rotation.y),o.tableGate(Y*_a,ce,we,K));let Fe=vr(Math.round(G)),Oe=R.has(Fe)?1:X(Fe,V,Fe===1?!!ue:x.ready,j);ue&&(g=ue);let We=ue&&(R.has(1)||Fe===1&&Oe>0),ke=x&&Math.abs(re)<1&&(R.has(-1)||Fe===-1&&Oe>0);return r.rig.visible=!1,g&&(g.visible=!1),x&&(x.body.visible=!1),n.scan(Fe,Oe,.5+ce+Math.tan((Fe===1?k:re)*_a)/(K*W)),n.compose(s,t,e,!0,null,()=>{We&&(ve(1,k),n.supports(ue),ue.visible=!0,s.render(e,t),ue.visible=!1),ke&&(ve(2,re),x.body.position.x=-5.9,x.body.visible=!0,x.draw(V,R.has(-1)?1:Oe),n.supports(x.body,!0),s.render(e,t),x.body.visible=!1),oe&&(ve(0,Y),r.rig.visible=!0,s.render(e,t))}),oe&&o.travel(),window.landCabinet(),Oe===1}let O=i.attachTable({current:()=>M?-1:S(),paint:b,settled:D,reduce:l,allowed(G,V,Z){if(G.closest(".sky-key"))return!1;if(V||M)return!0;if(i.overview()||document.querySelector("#darkroom,#mix-ink")||G.closest("#view-tools,#photo-key,#add-ink,a,select,input")||i.getPage()&&i.getPage()!=="files"||i.getBase()==="detail"&&i.position()<1&&!i.getPage())return!1;let j=a.indexOf(G.closest("button"));return Z||j===-1||j===i.initial()}});if(window.requestIdleCallback&&!window.navigator?.connection?.saveData){let G=V=>window.requestIdleCallback(()=>{!y&&!n.opening&&!document.hidden?V():setTimeout(()=>G(V),650)});setTimeout(()=>G(()=>{L(),G(()=>p(performance.now(),I,!0))}),1800)}return window.addEventListener("resize",I),{redrawTable:I,travel:O.go,resetTravel(){O.reset(),y&&C(),v?.style.removeProperty("--guide-opacity")}}}function Xd(i,e,t){let n=document.createElement("button");n.id="photo-key",n.type="button",n.hidden=!0,n.onclick=e.upload,n.setAttribute("aria-haspopup","dialog"),document.body.append(n);let s=new $t,r=new $t,o=new H,a=new ln({color:16763520,metalness:.78,roughness:.22}),l=new ln({color:4661526,metalness:.46,roughness:.34}),c=new ln({color:4136985,metalness:.15,roughness:.25,emissive:1312515});function h(g,x,m){let u=new St(new $i(m.map(([M,w])=>new Ye(M,w)),56),x);u.rotation.x=Math.PI/2,g.add(u)}h(s,a,[[.92,-.22],[.995,-.14],[1,-.04],[.972,.016],[.91,.042],[.83,.042],[.8,0]]),h(s,l,[[.85,-.06],[.85,.055],[.76,.055],[0,.055]]),s.add(r),h(r,c,[[.764,0],[.767,.087],[.742,.135],[.675,.169],[.55,.18],[0,.19]]);let p=Gi(r,1.08,1.08,0,0,.196,()=>{},128);es(p,"camera","#fff1ce");let f=Gi(s,2.95,2.95,.035,-.145,-.24,(g,x,m)=>{let u=g.createRadialGradient(x/2,m/2,x*.23,x/2,m/2,x*.5);u.addColorStop(0,"#1c0804d9"),u.addColorStop(1,"#1c080400"),g.fillStyle=u,g.fillRect(0,0,x,m)},96);f.renderOrder=-2;function d(g){r.position.z=g?.035:.105,r.position.y=g?0:.043,c.emissive.setHex(g?7876883:1312515),t()}return n.onpointerdown=()=>d(!0),n.onpointerleave=n.onpointerup=n.onpointercancel=()=>d(!1),r.position.set(0,.043,.105),(g,x)=>{if(n.hidden=!g,s.visible=!!g,!g)return;s.parent||x.add(s),g.updateWorldMatrix(!0,!1);let{width:m,height:u}=g.geometry.parameters;o.set(m*.47,-u*.45,0).applyMatrix4(g.matrixWorld).project(i),n.style.transform="translate("+((1+o.x)*innerWidth/2-23)+"px,"+((1-o.y)*innerHeight/2-23)+"px)",n.ariaLabel!==e.t("Change photo","Cambiar foto","Canvia la foto")&&(n.title=n.ariaLabel=e.t("Change photo","Cambiar foto","Canvia la foto"));let M=2.8;o.unproject(i).sub(i.position),s.position.copy(i.position).addScaledVector(o,-M/o.z),s.scale.setScalar(2*M*Math.min(21,Math.max(16,innerHeight*.024))/(innerHeight*i.projectionMatrix.elements[5])),s.quaternion.copy(i.quaternion)}}var{smoothstep:qd,smootherstep:Wi,lerp:Yd}=Kt;function Zd(i,e){let t,n=new H,s=new H,r=new kn,o=new H,a=new H,l=new kn,c=new fi,h=new H,p=new H;function f(){if(!t)return;let{image:x,material:m,film:u,stock:M,cover:w,empty:y,flash:R}=t;t.home&&x.parent.position.copy(t.home),t.rest&&x.parent.quaternion.copy(t.rest),t=null,x.remove(u),x.material=m,M.geometry.dispose(),M.material.dispose(),w.material.dispose(),y.dispose(),R?.remove(),e()}function d(x,m,u,M=!1,w=m,y=!1,R=y){f();let A=new $t,v=x.material,S=new bn({colorWrite:!1,depthWrite:!1});x.material=S,x.add(A);let I=new St(new ts(m?86:54,m?54:86,.46,2,.21),new ln({color:15397115,roughness:.52,metalness:0,emissive:2631722}));I.position.set(m?y?8:-8:0,m?0:-8,-.26);let L=new St(x.geometry,v),C=new St(x.geometry,new vn({transparent:!0,depthWrite:!1,uniforms:{time:{value:0}},vertexShader:`varying vec2 v;
    void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 v;
    uniform float time;
    void main(){
     float grain=fract(52.982*fract(dot(floor(v*600.),vec2(.06711,.00584))))-.5;
     float t=time-.18*(1.-v.y)-.055*v.x;
     float opacity=1.-smoothstep(.02,.71,t+grain*.047);
     float d=v.x+.46*v.y-(time-.50)*3.3;
     float glint=.21*exp(-36.*d*d)+.08*exp(-180.*(d-.24)*(d-.24));
     vec3 tone=mix(vec3(.99,.965,.91),vec3(.24,.20,.18),smoothstep(.04,.55,t));
     gl_FragColor=vec4(mix(tone+grain*.053,vec3(1.,.98,.91),1.-opacity),opacity+glint*(1.-opacity));
    }`}));C.position.z=.025,A.add(I,L,C);let D=document.createElement("div");D.setAttribute("aria-hidden","true"),D.style.cssText="position:fixed;inset:0;z-index:9999;pointer-events:none;background:white",M||document.body.append(D),M||D.animate?.([{opacity:1},{opacity:0}],{delay:60,duration:288,easing:"ease-in-out",fill:"both"});let X=u==="printer"?null:x.parent.position.clone(),b=x.parent.children[0].geometry?.boundingBox,O=X&&b?(y?54:42)-(m?b.min.x:b.min.y):90;t={image:x,film:A,stock:I,material:v,cover:C,empty:S,flash:M?null:D,left:m,right:y,sourceRight:R,mode:u,home:X,distance:O,eject:M,wide:w,rest:M&&X?x.parent.quaternion.clone():null},e()}function g(x){if(!t)return;let{image:m,film:u,cover:M,flash:w,left:y,right:R}=t;t.start==null&&(t.start=x);let A=x-t.start,v=t.eject?2120-1850*Wi(A,-1,970):A;if(t.eject&&t.rest){let ce=m.parent;ce.quaternion.copy(t.rest),ce.rotateY(-.46*Wi(A,0,340)-2.68*Wi(A,420,975))}if(!t.eject&&v>=2120){f();return}w&&(w.animate||(w.style.opacity=1-qd(v,60,348)),v>=348&&(w.remove(),t.flash=null)),M.material.uniforms.time.value=v*.001,M.visible=v<1200;let{home:S,distance:I,mode:L}=t;if(S){let ce=m.parent;ce.position.copy(S);let we=Wi(v,680,1300)*(1-Wi(v,1660,2120));ce.position.z+=we*(L==="gallery"?.11:.49),m.updateWorldMatrix(!0,!1),h.set(y?-I-(R?35:51):0,y?0:-I-51,0).applyMatrix4(m.matrixWorld);let ve=i.position.z-h.z;h.project(i);let oe=y?Math.max(0,-.92-h.x):Math.max(0,(L==="gallery"?-.435:-.87)-h.y),Fe=y?0:5,Oe=we*(.08+oe*ve/i.projectionMatrix.elements[Fe]);p.set(y?Oe:0,y?0:Oe,0),ce.parent.getWorldQuaternion(r),ce.position.add(p.applyQuaternion(r.invert()))}m.updateWorldMatrix(!0,!1),m.matrixWorld.decompose(a,l,s);let C=s.x,D=qd(v,0,1100),X=Wi(v,734,1595),b=Wi(v,1460,2050),O=Math.max(0,v-1860)/260,G=I*(1-b)+Math.sin(O*Math.PI*2)*Math.sin(Math.PI*O)**2*.84;o.set(y?-G:0,y?0:-G,0).applyMatrix4(m.matrixWorld);let V=2.45+.15*D,Z=i.projectionMatrix.elements,j=2*V/Z[0],W=2*V/Z[5],ge=(t.wide?y?t.sourceRight===R?0:2:t.sourceRight?1:-1:y?R?-1:1:0)*Math.PI/2*(1-Wi(v,480,1080)),Y=Math.abs(Math.cos(ge)),k=Math.abs(Math.sin(ge)),re=Math.min(.73*j/(y?86*Y+54*k:54*Y+86*k),.515*W/(y?54*Y+86*k:86*Y+54*k)),ue=(y?-.04:.035)*(1-D),fe=.27-.155*D;n.set((Z[8]+ue)*j/2,(Z[9]+fe)*W/2,-V).applyMatrix4(i.matrixWorld);let xe=Wi(v,750,1480),Ce=Wi(v,910,1595),de=i.position.z-o.z,Ee=Yd(V,de,Ce),_e=Math.sin(X*Math.PI),Ne=y?-1:1;n.sub(i.position).multiplyScalar(1/V),o.sub(i.position).multiplyScalar(1/de),n.lerp(o,xe),n.x+=y?0:.085*_e/Z[0],n.y+=(y?.12:.095)*_e/Z[5],n.multiplyScalar(Ee).add(i.position),r.setFromEuler(c.set(-.3+.36*D+.3*_e,Ne*(.28-.34*D+.42*_e),ge+Ne*(.21-.25*D+.25*_e))),r.slerp(l,X);let K=Yd(re*(.92+.08*D)/V,C/de,Wi(v,710,1430))*Ee;u.position.copy(m.worldToLocal(n)),u.quaternion.copy(l.invert()).multiply(r),u.scale.setScalar(K/C),(!t.eject||A<980)&&e()}return{start:d,tick:g,finish:f,get active(){return!!t}}}function Jd({cam:i,api:e,subject:t,enabled:n,canvas:s,surface:r,pickBand:o,wake:a}){let l=new Qo,c=new Ye,h=new Map,p,f,d,g,x=new WeakMap;function m(I,L){if(!I.scale||typeof matchMedia>"u"||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let C=(x.get(I)||0)+1;x.set(I,C);let D=performance.now(),X=I.scale.x,b=L?1.045:1;function O(G){if(C!==x.get(I))return;let V=Math.min(1,Math.max(0,(G-D)/155));I.scale.setScalar(b+(X-b)*(1-V)**3),a(),V<1&&requestAnimationFrame(O)}requestAnimationFrame(O)}function u(I,L){let C=t();if(!C)return;let[D,X]=C;c.set(I/innerWidth*2-1,1-L/innerHeight*2),l.setFromCamera(c,i);let b=l.intersectObjects(C.filter(G=>G?.visible),!1)[0];if(!b)return;if(b.object===X)return{image:X};let O=D.worldToLocal(b.point).z;return{band:e.frames[e.initial()].levels.filter(G=>G<=O).length}}function M(){g&&(e.setCrop(...g),g=null)}function w(...I){g=I,d||(d=requestAnimationFrame(()=>{d=0,M()}))}let y=I=>[I.clientX,I.clientY],R=([I,L],[C,D])=>Math.hypot(I-C,L-D);function A(I){if(I.button!==0||!n()||!(s===I.target||r.contains(I.target)))return;let L=y(I);if(p){if(!h.size)return}else{let C=u(...L);if(!C)return;if(!C.image){C.band!=null&&o(C.band,I);return}if(e.routePhotoTap?.())return;p={start:L,crop:e.crop(),image:C.image},e.hasPhoto()&&(f=setTimeout(()=>{p&&!p.moved&&(p.moved=!0,e.clearPhoto(),a())},850))}I.stopImmediatePropagation(),I.target.setPointerCapture(I.pointerId),h.set(I.pointerId,L),h.size===2&&(clearTimeout(f),M(),e.hasPhoto()&&m(p.image,!0),p.moved=!0,p.scale=e.crop(),p.span=Math.max(8,R(...h.values())))}function v(I){if(!h.has(I.pointerId))return;I.stopImmediatePropagation();let L=y(I),C=p;if(h.set(I.pointerId,L),!(!C.moved&&R(L,C.start)<5)&&(!C.moved&&e.hasPhoto()&&m(C.image,!0),C.moved=!0,clearTimeout(f),!!e.hasPhoto()))if(h.size>=2){let[D,X,b]=C.scale;w(D*R(...h.values())/C.span,X,b)}else{let[D,X,b]=C.crop;w(D,X-(L[0]-C.start[0])/90,b-(L[1]-C.start[1])/90)}}function S(I){if(!h.delete(I.pointerId))return;if(clearTimeout(f),M(),I.stopImmediatePropagation(),h.size){p.start=h.values().next().value,p.crop=e.crop();return}p.moved&&m(p.image,!1);let L=!p.moved&&I.type==="pointerup"&&n();p=null,L&&e.upload()}window.addEventListener("pointerdown",A,!0),window.addEventListener("pointermove",v,!0);for(let I of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(I,S,!0);window.addEventListener("wheel",I=>{if(!n()||!e.hasPhoto()||!(I.target===s||r.contains(I.target))||!u(...y(I))?.image)return;I.preventDefault(),I.stopImmediatePropagation();let[L,C,D]=g||e.crop();w(L*Math.exp(-I.deltaY*.003),C,D)},{capture:!0,passive:!1})}function $d(i,e,t,n){let s=i.domElement,r=()=>document.createElement("canvas"),o=r(),a=r();for(let b of[o,a])b.hidden=!0,b.setAttribute("aria-hidden","true"),b.style.cssText="position:fixed;inset:0;width:100%;height:100dvh;pointer-events:none";s.before(o,a);let l=a.getContext("2d"),c,h,p,f,d,g,x,m,u=new Map,M=new H;function w(b,O=0,G=0,V=0){return M.set(O,G,V).applyMatrix4(b.matrixWorld).project(t),[(1+M.x)*f/2,(1-M.y)*d/2]}function y(b){let O=M.setFromMatrixPosition(b.matrixWorld);return d*t.projectionMatrix.elements[5]*.5/(t.position.z-O.z)}function R(b,O,G,V,Z=0){let[j,W]=w(b,0,Z,0),J=y(b)*V,ge=r(),Y=Math.ceil(J*O),k=Math.ceil(J*G);return ge.width=2*Y,ge.height=2*k,ge.getContext("2d").drawImage(s,Y-j,k-W),(re,ue,fe,xe=0)=>{let Ce=fe/J;l.save(),l.translate(re,ue),l.rotate(xe),l.drawImage(ge,-Y*Ce,-k*Ce,2*Y*Ce,2*k*Ce),l.restore()}}function A(b){f=s.width,d=s.height;for(let fe of[o,a])fe.width=f,fe.height=d;u.clear(),g=new Path2D;let O=w(b.machine,-1.2,.515,1.03),G=w(b.machine,1.2,.515,1.03);g.moveTo(...O),g.lineTo(...G),g.lineTo(f,d),g.lineTo(0,d),g.closePath();let V=[b.work,b.strand,b.head,b.trolley,b.tube.pipe,b.wire.pipe,b.payload,b.projection,...b.lamps,...b.bank.flatMap(fe=>[fe.pivot,fe.feed.pipe,fe.glint])],Z=V.map(fe=>fe.visible);try{V.forEach(xe=>xe.visible=!1);let fe=b.bed.position.z;b.bed.position.z=0;try{n.compose(i,t,e)}finally{b.bed.position.z=fe}b.bed.updateWorldMatrix(!1,!0),o.getContext("2d").drawImage(s,0,0)}finally{V.forEach((fe,xe)=>fe.visible=Z[xe])}let j=b.projection.children[0],W=j.material.uniforms.power,J=b.projection.visible,ge=W.value;b.projection.visible=!0,W.value=1;let Y=t.layers.mask,k=[b.head,b.projection,...b.bank.filter(fe=>fe.pivot.visible).map(fe=>fe.pivot)],re=[];for(let fe of k)fe.traverse(xe=>re.push(xe));e.traverse(fe=>{fe.isLight&&re.push(fe)});let ue=re.map(fe=>fe.layers.mask);try{re.forEach(fe=>fe.layers.enable(7)),t.layers.set(7),i.setClearColor(0,0),i.clear(),i.render(e,t),x=R(b.dock,b.narrow?.79:1.39,b.narrow?.77:1.26,1),h=R(b.head,.32,.36,1,.23),p=b.bank.filter(fe=>fe.pivot.visible).map(({pivot:fe})=>{let xe=R(fe,.636,.685,fe.scale.x),Ce=fe.rotation.z;return()=>xe(...w(fe),y(fe)*fe.scale.x,Ce-fe.rotation.z)})}finally{b.projection.visible=J,W.value=ge,t.layers.mask=Y,re.forEach((fe,xe)=>fe.layers.mask=ue[xe]),i.setClearColor(0,1)}}function v(b,O,G,V){l.fillStyle=V,l.beginPath(),l.arc(b,O,G,0,Math.PI*2),l.fill()}function S(b,O,G,V){l.strokeStyle=V,l.lineWidth=G,l.beginPath(),l.moveTo(...b),l.lineTo(...O),l.stroke()}function I(b){if(i.setClearColor(0,0),i.clear(),b.p>2.045){let O=t.layers.mask;b.payload.traverse(G=>G.layers.enable(6)),e.traverse(G=>{G.isLight&&G.layers.enable(6)}),t.layers.set(6);try{i.render(e,t)}finally{t.layers.mask=O}}i.setClearColor(0,1)}function L(b){let O=b.bed.position.z;if(!O)return;let G=w(b.machine,-1.19,b.bedY,.97),V=w(b.machine,1.19,b.bedY,.97),Z=w(b.machine,1.19,b.bedY,.97+O),j=w(b.machine,-1.19,b.bedY,.97+O);l.beginPath(),l.moveTo(...G),l.lineTo(...V),l.lineTo(...Z),l.lineTo(...j),l.closePath(),l.fillStyle="#473329",l.fill();for(let W=1;W<16;W++){let J=-1.19+W*2.38/16;S(w(b.machine,J,b.bedY,.97),w(b.machine,J,b.bedY,.97+O),1,"#937352")}S(j,Z,y(b.machine)*.059,"#1f1613"),S(j,Z,y(b.machine)*.017,"#fbb465")}function C(b){let{rows:O,layer:G,k:V,center:Z,bedY:j,machine:W,pal:J,f:ge,reverse:Y}=b;if(!b.printing)return;let k=(de,Ee)=>{if(!b.bed.position.z&&u.has(de))return u.get(de);let _e=new Path2D;for(let Ne of O[de].lines){let K=w(W,(Ne.x-Z.x)*V,j+Ee,.04+b.bed.position.z-(Ne.y-Z.y)*V);Ne.travel?_e.moveTo(...K):_e.lineTo(...K)}return b.bed.position.z||u.set(de,_e),_e},re=G-1,ue=new Set([0,re]);for(let de=re-1;de>0;de-=8)ue.add(de);if(!Y)for(let de of ge.after)de<=re&&ue.add(de),de-1<=re&&ue.add(de-1);let fe=w(W,0,j,0)[1],xe=y(W)*.62,Ce=l.createLinearGradient(0,fe-xe,0,fe+xe);Ce.addColorStop(0,"#ffca7e44"),Ce.addColorStop(.36,"#ffffff06"),Ce.addColorStop(.63,"#ffdfad24"),Ce.addColorStop(1,"#3013094a");for(let de of[...ue].sort((Ee,_e)=>Ee-_e)){let Ee=k(de,(de*.08+(Y?.2:.18))*V),_e=Y?0:ge.after.filter(Ne=>Ne<=de).length;l.fillStyle=J[_e]||J[0],l.fill(Ee,"evenodd"),l.fillStyle=de===re?Ce:"#200f0a2a",l.fill(Ee,"evenodd"),l.lineWidth=de===re?1.15:.55,l.strokeStyle=de===re?"#fff2d6ba":"#36160838",l.stroke(Ee)}if(b.strand.visible){let de=b.strand.geometry,Ee=de.attributes.position.array;l.beginPath();for(let _e=0;_e<de.drawRange.count*3;_e+=6)l.moveTo(...w(W,Ee[_e],Ee[_e+1],Ee[_e+2])),l.lineTo(...w(W,Ee[_e+3],Ee[_e+4],Ee[_e+5]));l.strokeStyle="#fff4bf95",l.lineWidth=1,l.stroke()}}function D(b){b.root.updateMatrixWorld(!0);let O=[s.width,s.height,b.index,b.pal.join(),b.ready,b.narrow,b.lang,b.keys[1][1].userData.disabled,b.keys[2][1].userData.disabled].join("/");c!==O&&(A(b),c=O),m!==b.rows&&(m=b.rows,u.clear()),o.hidden=a.hidden=!1,l.clearRect(0,0,f,d),l.lineCap="round";let G=y(b.machine);for(let[k,re]of p.entries()){let ue=b.bank[k],fe=w(ue.pivot,k<(p.length-1)/2?.302:-.302,-.16,.04),xe=w(ue.collar);l.beginPath(),l.moveTo(...fe),l.bezierCurveTo(fe[0]+Math.sign(xe[0]-fe[0])*.1*G,fe[1]+.25*G,xe[0],xe[1]-.17*G,...xe),l.strokeStyle=b.colors[k],l.lineWidth=Math.max(1.5,.024*G),l.stroke(),ue.glint.visible&&v(...w(ue.glint),.026*G,"#ffdb91"),v(...xe,.05*G,b.slot===k?"#9effed":"#342021"),re()}b.projection.visible&&(l.globalAlpha=b.projection.children[0].material.uniforms.power.value,x(...w(b.dock),y(b.dock)),l.globalAlpha=1),b.lamps.forEach((k,re)=>v(...w(k),G*.019,re>b.p*2?"#281617":re%3?"#ffdc8a":"#92ffec")),L(b),C(b);let V=b.head,[Z,j]=w(V),W=y(V),J=w(b.trolley,0,.19,-.29);S(J,w(V,0,.21,0),W*.075,"#b69165"),S(J,w(V,0,.21,0),W*.035,"#ffedce"),v(...J,.08*G,"#c84a1b"),l.save(),l.clip(g);let ge=w(b.machine,0,.52,-.17),Y=w(V,0,.44,0);if(l.beginPath(),l.moveTo(...ge),l.bezierCurveTo(ge[0],ge[1]+.14*G,Y[0]+.15*G,Y[1]-.23*G,...Y),l.lineWidth=.049*G,l.strokeStyle="#291d1a",l.stroke(),l.lineWidth=.017*G,l.strokeStyle=b.colors[b.slot],l.stroke(),h(...w(V,0,.23,0),W),v(Z,j,W*.018,"#ffde93"),l.restore(),b.p>2.76){let k=Kt.smoothstep(b.p,2.76,3.15),re=l.createLinearGradient(0,0,0,w(b.keys[0][1])[1]);re.addColorStop(0,"rgba(13,5,2,0)"),re.addColorStop(.28,"rgba(13,5,2,"+k*.67+")"),re.addColorStop(.81,"rgba(13,5,2,"+k*.7+")"),re.addColorStop(.99,"rgba(13,5,2,0)"),l.fillStyle=re,l.fillRect(0,0,f,d)}I(b);for(let[,k,re]of b.keys)if(!k.userData.disabled&&k.position.z<.105){let[ue,fe]=w(k,0,0,.06);l.fillStyle="#41231269",l.fillRect(ue-re*G,fe-.1*G,re*2*G,.2*G)}}function X(){o.hidden=a.hidden=!0}return{paint:D,hide:X,clear(){X(),c=null,u.clear(),o.width=a.width=1,h=p=null}}}var{smoothstep:pr,clamp:Kd}=Kt,pu=new URLSearchParams(location.search),ga=pu.get("shot");function jd(){let t=new Uint16Array(524288),n=(r,o)=>Math.exp(-r*r/(o*o));for(let r=0;r<256;r++)for(let o=0;o<512;o++){let a=o/512,l=r/256,c=.035+n(l-.255,.12)*.54+n(l-.73,.036)*2.2+(n(a-.522,.009)+n(a-.935,.015)+n(a-.308,.006))*n(l-.54,.17)*13+n(l-.51,.006)*3+n(l-.89,.062)*4,h=n(l-.6,.115)*(n(a-.244,.094)+n(a-.85,.053)),p=n(a-.69,.032)*n(l-.64,.085)*4,f=(r*512+o)*4;[c+h*.2+p,c*.63+h*.72+p,c*.37+h*1.74+p,1].forEach((d,g)=>t[f+g]=Io.toHalfFloat(d))}let s=new Hr(t,512,256,vi,xi);return s.mapping=ks,s.needsUpdate=!0,s}async function Qd(){let i=new Bs;async function e(Y){let k=await i.loadAsync(Y+"-bay.webp");return k.colorSpace=Jt,k.anisotropy=4,k}let t=await e("earth"),n=new $n(new H(0,-1,0),-1.74),s=new Ui,r=new rr,o=new Gn(2,2,{colorSpace:Jt,samples:devicePixelRatio<1.45?4:0,generateMipmaps:!0,minFilter:gi}),a=Array.from({length:4},()=>new Ht),l=a.map(()=>new ut),c=new Ht(-1.2,.85,1.2,.85),h=new Ht(-1,0,1,0),p=new H;function f(Y,k=!1){let re=Y?.userData.support;if(!re)return;let{node:ue,x:fe,y:xe,z:Ce}=re,de=k?h:c;for(let Ee=0;Ee<2;Ee++){p.set(Ee?fe:-fe,xe,Ce).multiply(ue.scale).applyQuaternion(ue.quaternion),p.y+=ue.position.y;let _e=-1.74/p.y;de.setComponent(2*Ee,p.x*_e),de.setComponent(2*Ee+1,6.4+(p.z-6.4)*_e)}}let d={printerPads:{value:c},filePads:{value:h},spots:{value:a},swatches:{value:l}},g=0;function x(Y,k,re,ue){g>=4||(a[g].set(Y,k,re,1),l[g++].set(ue))}for(let[Y,k]of Object.entries({room:t,moonBay:t,barBay:t,night:0,objects:o.texture,outgoing:o.texture,slide:-1,span:1,lens:new Ht,build:new H(0,1,.5),dolly:0,aperture:0,port:new Ht,shot:0,pulse:0,level:0,land:0,focus:0,sparkTime:0,tint:0}))d[Y]={value:k};let m;for(let Y of["moon","bar"])e(Y).then(k=>{d[Y+"Bay"].value=k,m?.()}).catch(k=>console.warn("Diner wall unavailable",k));let u=new vn({depthWrite:!1,depthTest:!1,uniforms:d,vertexShader:`
 varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
 varying vec2 v;
 uniform sampler2D room,objects,outgoing;
 uniform float slide,span;
 vec4 plate(vec2 uv,float lod){
  if(slide<0.)return textureLod(objects,uv,lod);
  vec2 left=uv+vec2(span*slide,0.);
  vec2 right=uv-vec2(span*(1.-slide),0.);
  vec4 a=left.x>=0.&&left.x<=1.?textureLod(outgoing,left,lod):vec4(0.);
  vec4 b=right.x>=0.&&right.x<=1.?textureLod(objects,right,lod):vec4(0.);
  return a*(1.-b.a)+b;
 }
 uniform vec4 port,lens,spots[4];uniform vec3 swatches[4];
 uniform vec3 build;
 uniform float dolly,aperture,shot,pulse,level,land,focus,sparkTime,tint;
 float sq(float k){return k*k;}
 float bell(float x){return exp(-x*x);}
 float hash(vec2 a){return fract(52.982*fract(dot(a,vec2(.06711,.005837))));}
 ${vu}
 void main(){
  float a=lens.x,z=lens.y;vec2 center=lens.zw;
  vec2 xy=(v-center)*vec2(a,1.)*z;
  ${_u}
  if(v.y<.303){
   for(int j=0;j<4;j++){
    vec4 spot=spots[j];
    if(spot.w==0.)continue;
    float dy=.18+.064*(.6-spot.y);
    float off=(v.x-spot.x)*a/max(.01,spot.z);
    float low=smoothstep(.23,.72,spot.y);
    col*=1.-(.12+.55*low)*bell(off*2.53)*bell((v.y-dy)*54.);
    col+=swatches[j]*.22*low*bell(off*3.)*bell((v.y-dy+.087)*19.);
   }
  }
  float r=length(table*vec2(.87,1.));
  col+=vec3(1.,.36,.044)*metal*pulse*(.65*bell((r-1.58)*32.)+.19*bell((r-1.58)*2.)+.15*bell(table.y-.5));
  vec4 fg=plate(v,0.);
  if(build.y<1.&&build.x!=0.&&abs(v.x-build.z)<.53){
   float band=build.y*1.14-.055-v.y;
   float light=bell(34.*band)*sin(3.14159*build.y);
   float outline=abs(dFdx(fg.a))+abs(dFdy(fg.a));
   vec3 neon=build.x>0.?vec3(.34,1.,.95):vec3(1.,.59,.18);
   float show=smoothstep(-.05,.044,band);
   fg.rgb=mix(neon*fg.a,fg.rgb,smoothstep(-.035,.11,band));
   fg*=show;
   col+=neon*(light*.065+min(1.,outline)*(1.-show)*sin(3.14159*build.y)*.65);
  }
  if(fg.a>.0){
   fg.rgb=pow(fg.rgb,vec3(1.14))*vec3(1.,.92,.83);
   fg.rgb*=1.-pulse*.55*(1.-smoothstep(-1.,-.78,xy.y*5.64))*(1.-smoothstep(1.,1.3,w));
  }
  // Resolve the case outward from the receiver in two induction bands.
  // Restrict the reveal to the cabinet render target, never the live frames.
  if(pulse>.001){
   float localY=xy.y*(6.4-clamp(faceDepth,.12,1.22))-.24;
   float field=level-abs(localY)-.067*sq(xy.x*5.84);
   float scan=.5+.5*cos(localY*188.+sparkTime*8.);
   float energy=bell(field*6.)*(.38+.62*scan);
   fg.rgb=mix(fg.rgb,vec3(1.,.52,.13)*fg.a,energy*.65);
   fg*=smoothstep(-.024,.02,field+(.5-grain)*.039);
  }
  // A machined collar set into the counter. The far wall catches the
  // lamp, the front bevel catches the window, and the bore stays dark.
  vec2 uv=(v-port.xy)*vec2(a,1.)/max(port.z,.01);
  if(aperture>.001&&abs(uv.x)<.92&&abs(uv.y)<.48){
   vec2 e=uv*vec2(1.54,7.7);
   float r=length(e),angle=atan(e.y,e.x+.00001);
   float aa=clamp(fwidth(r)*.54,.006,.085);
   float hot=port.w;
   vec3 amber=vec3(1.,.265,.032),gold=vec3(1.,.63,.29);
   float glint=pow(abs(cos(angle*3.+.28)),16.)+.7*bell((e.x+.38)*13.);
   vec3 collar=vec3(.058,.022,.012)+gold*(.07+.19*cos(angle*5.)*.5+glint*.63);
   collar*=.42+bell((r-.939)*32.)+.26*cos(78.*r);
   collar+=vec3(1.,.91,.76)*(.34+glint)*bell((r-.976)*44.);
   collar+=gold*.44*bell((r-.825)*48.);
   collar+=gold*(.29+hot)*smoothstep(.90,.995,cos(32.*angle))*bell((r-.881)*30.);
   float pit=length(e-vec2(0.,-.33));
   vec3 bore=vec3(.004,.001,.001)+amber*(.066+.17*glint)*smoothstep(.66,.87,pit);
   bore+=amber*(.34+hot*2.)*bell((pit-.874)*25.);
   bore+=gold*hot*bell(e.y*7.)*bell(e.x*1.46)*2.;
   vec3 metal=mix(bore,collar,smoothstep(.807-aa,.807+aa,r));
   vec3 desk=col*(1.-.74*bell(length(e+vec2(0.,.21))*.94));
   desk=mix(desk,metal,1.-smoothstep(1.-aa,1.+aa,r));
   desk+=amber*hot*(.27*bell(r*1.6)+.21*bell(uv.x*4.)*bell((uv.y+.16)*7.));
   col=mix(col,desk,aperture);
  }
  col=col*(1.-fg.a)+fg.rgb;
  if(pulse>.001){
   float x=xy.x*5.86;
   float depth=6.4-clamp(faceDepth,.12,1.22);
   float h=(abs(xy.y*depth-.24)+.067*x*x-level)/depth;
   float back=(abs(xy.y*7.1-.24)+.067*x*x-level)/7.1;
   float band=1.-smoothstep(1.41,1.49,abs(x+.22*abs(tint)));
   float rear=bell(back*520.)*(1.-fg.a);
   float heat=(2.9*bell(h*625.)+1.2*rear+.95*bell(h*188.)+.47*bell(h*48.)+.105*bell(h*14.))*band;
   float side=abs(x-.5*sin(tint))/cos(tint);
   float edge=bell((side-1.245)*18.);
   float trace=bell((side-1.23)*490.)*smoothstep(-.001,.01,h)*exp(-max(0.,h)*28.);
   vec2 grid=vec2(x*41.,h*84.-sparkTime*.91);
   vec2 cell=floor(grid);
   float seed=hash(cell);
   vec2 local=fract(grid)-vec2(.14+.72*seed,.5);
   float spark=exp(-dot(local,local)*36.)*step(.908,seed)*exp(-abs(h)*23.);
   heat+=band*step(0.,h)*(spark*4.+.53*step(.88,hash(vec2(cell.x,11.)))*bell(local.x*21.)*exp(-abs(h)*39.));
   heat+=trace+edge*bell(h*20.)*.84+.12*bell(h*154.)*bell(x*.52);
   col+=pulse*vec3(1.,.39,.052)*heat;
   col+=pulse*vec3(1.,.92,.67)*band*bell(h*590.);
   col+=pulse*vec3(.55,.147,.023)*edge*fg.a;
  }
  col+=.005*(grain-.5);
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
 }`}),M=new St(new An(2,2),u);M.frustumCulled=!1,s.add(M);let w=matchMedia("(prefers-reduced-motion:reduce)").matches,y=w||!!location.hash&&location.hash!=="#gallery"||ga==="end",R,A,v=0,S=y?1:0,I=0,L=.72,C=0,D=!1,X=!1;try{X=sessionStorage.getItem("haloSeen")==="yes"&&!pu.has("replay")}catch{}for(let Y of["wheel","pointerdown","keydown"])window.addEventListener(Y,()=>{y=!0},{capture:!0,once:!0,passive:!0});let b=new Ye,O=new H;function G(Y,k,re,ue,fe=1,xe=0,Ce=.72,de=0){return I=xe,L=Ce,C=de,Y.position.set(0,0,6.4),Y.lookAt(0,0,0),Y.setViewOffset(Y.aspect,1,-xe*Y.aspect,de,Y.aspect,1),Y.fov=2*Math.atan(Ce/2)*180/Math.PI,Y.updateProjectionMatrix(),D=!1,d.tint.value=0,d.aperture.value=0,1}function V(Y,k,re=!1){if(!k)return;let ue=Y.aspect,fe=ue>=1.2,xe=fe?Math.min(.87,(re?.5:.54)*ue):re?Math.min(.91,.45/ue):Math.min(.68,.42/ue),Ce=1-k*(1-xe),de=fe?(re?.176:.092)*k:0,Ee=fe?0:.235*k,_e=ce=>.5+(ce-.5)*Ce+de,Ne=ce=>.5+(ce-.5)*Ce+Ee;I=I*Ce+de,C=C*Ce+Ee,L/=Ce,Y.setViewOffset(ue,1,-I*ue,C,ue,1),Y.fov=2*Math.atan(L/2)*180/Math.PI,Y.updateProjectionMatrix();let K=d.port.value;K.set(_e(K.x),Ne(K.y),K.z*Ce,K.w);for(let ce=0;ce<g;ce++){let we=a[ce];we.set(_e(we.x),Ne(we.y),we.z*Ce,we.w)}}function Z(Y,k,re){if(y)return S=1,!1;if(R||(R=k),re&&(y=!0),A&&!document.hidden&&(v+=Math.min(k-A,245)),A=k,S=y?1:ga==="mid"?.565:ga==="rise"?.816:Math.min(1,v/(X?1520:4070)),S>=1){try{y||sessionStorage.setItem("haloSeen","yes")}catch{}return y=!0,!1}let ue=pr(S,.035,.94),fe=Zs(Y.aspect);return G(Y,1,1,null,1,fe.shift*ue,fe.crop*(1.13-.13*ue),.046*pr(Y.aspect,.86,1.48)*ue),D=!0,n.constant=5,!0}let j=null;function W(Y,k,re,ue=!0,fe=null,xe=null){fe===null&&!D&&!ue&&(d.tint.value=0);let Ce=D?S:1,de=pr(Ce,.12,.29)*(1-pr(Ce,.57,.68)),Ee=Y.getRenderTarget();Y.getDrawingBufferSize(b),Ee&&b.set(Ee.width,Ee.height),(o.width!==b.x||o.height!==b.y)&&(j=null,o.setSize(b.x,b.y));let _e=k.aspect,Ne=Kd(I/Zs(_e).shift,0,1);(fe===null||fe!==j)&&(j=fe,Y.setRenderTarget(o),Y.setClearColor(0,0),Y.clear(),ue&&Ce>.24&&(D||(n.constant=5),Y.clippingPlanes=[n],xe?xe():Y.render(re,k),Y.clippingPlanes=[])),Y.setRenderTarget(Ee),Y.setClearColor(0,1),Y.clear(),d.lens.value.set(_e,L,.5+I,.5+C),d.shot.value=pr(Ce,.035,.94),d.pulse.value=de,d.level.value=2.37*pr(Ce,.24,.655),d.land.value=pr(Ce,.48,.63),d.focus.value=1-Kd(Ne,0,1),d.sparkTime.value=w?0:v*.00175;for(let K=g;K<4;K++)a[K].w=0;g=0,Y.render(s,r),Y.clearDepth()}function J(){!o.samples||pu.get("quality")==="ultra"||(o.dispose(),o.samples=0,j=null)}function ge(Y=!1){let k=o,re=d.lens.value.clone(),ue=d.tint.value;o=k.clone(),o.samples=0,j=null,d.objects.value=o.texture,d.outgoing.value=k.texture;let fe={};return{paint(xe,Ce,de,Ee){let _e=new Ht(Ce.aspect,L,.5+I,.5+C),Ne=[I,L,C];_e.lerpVectors(re,_e,Ee),I=_e.z-.5,L=_e.y,C=_e.w-.5,d.span.value=Y?-1.02:1.02,d.slide.value=Ee,d.dolly.value=Y?1-Ee:Ee,d.tint.value=ue*(1-Ee),W(xe,Ce,de,!0,fe),[I,L,C]=Ne},end(){d.slide.value=-1,d.dolly.value=Y?0:1,d.tint.value=0,j=null,o.dispose(),o=k,d.objects.value=d.outgoing.value=k.texture}}}return{supports:f,onWall(Y){m=Y},lighting(Y){d.night.value=Y,j=null},scan(Y,k,re=.5){d.build.value.set(Y,k,re)},reframe:V,beginPan:ge,reduceSamples:J,traverse(Y){d.dolly.value=Y},gate(Y,k,re,ue,fe){d.aperture.value=fe,d.port.value.set(Y,k,re,ue)},yaw(Y){d.tint.value=Y},invalidate(){j=null},shadow:x,update:G,arrive:Z,clip:n,compose:W,get progress(){return S},get freeze(){return!y&&(ga==="mid"||ga==="rise")},get opening(){return D}}}var Pi=(i,e=15)=>(i%e+e)%e,Ms=(i,e)=>Math.round(i+Pi(e-i+7.5)-7.5);function ep(i,e){return Math.round(i+Math.max(-.85,Math.min(.85,e*.048)))}function xa(i,e,t,n,s=15){let r=i-t,o=e+s*r,a=Math.exp(-s*n);return[t+(r+o*n)*a,(e-s*o*n)*a]}var Xi=(i,e,t)=>i+(e-i)*t,mu=i=>Math.min(1,Math.max(0,i));function ti(i,e,t){let n=mu((i-e)/(t-e));return n*n*(3-2*n)}function gu(i,e){let t=ti(i/e,.75,1.58);return{wide:t,cut:Xi(.744,.81,t)*e,gate:Xi(.169,.348,t)*i,span:Math.min(e*.221,i*.265),center:Xi(.16,.309,t)*i}}function C_(i,e,t,n,s,r){let{wide:o,gate:a,span:l,center:c}=r,h=Pi(2+e-i+7.5)-7.5,p=Math.max(-2.65,Math.min(2.7,h+t*Xi(-4,.7,ti(h,1,2)))),f=p*2*Math.PI/15,d=Math.cos(f),g=Math.sin(f),x=ti(p,1,1.31),m=i*2.39996,u=1-x,M=Xi(c+l*(1.84*(1-d)-.13*g+.081*Math.sin(m+.8)),a,x),w=s*(Xi(.383,.408,o)+g*.604+Math.sign(p)*.16*Math.max(0,Math.abs(p)-1))+l*.022*Math.cos(m)*u,y=.21+1.86*d-.58*g+.24*Math.sin(m+.35),R=l*(1+.135*(1-x))*Math.max(.74,(.82+.06*d+.034*Math.sin(m))*4.38/(6.4-y));return{x:M,y:w,z:y,diameter:R,slot:h,q:p,turn:.61*Math.cos(f*5.9)+.19*g+.19*Math.sin(m),tilt:.78*g-.08+.27*Math.cos(m+.4),roll:.24*Math.cos(f*7)+g*.22+.19*Math.sin(m-.9)}}function tp(i,e,t,n){let s=Math.max(0,e),r=i*2.39996,o=1-ti(s,2.55,3.55),a=ti(s,0,.2)*o*Math.exp(-.71*s),l=o*t*Math.sin(8.6*s)*Math.exp(-3.4*s);return{bob:a*.038*Math.sin(3.7*s+r)+l*.056,yaw:a*.132*Math.sin(3.12*s+r)+l*.11,tilt:a*.098*Math.cos(3.85*s+r*.7)-l*.135,roll:a*.072*Math.sin(3.47*s+r+.35)+l*.09+n*.056}}function np(i){return{feed:ti(i,.34,.76),pop:1-ti(i,0,.26)+ti(i,.78,1),wide:1-ti(i,.56,1)}}function Pc(i,e,t,n,s,r){let o=C_(i,i-Math.min(e,4),t,n,s,r);if(e<=4)return o;let{span:a,crown:l,behind:c}=r,h=2.39996*i,p=e-5,f=ti(e,4,5),d=p+t*2.6,g=ti(d,1,2),x=Math.sin(Math.PI*mu(d)),m=Math.sin(Math.PI*.5*mu(d)),u=c+a*(.025*Math.sin(h)+.065*x-.09*g),M=Math.max(.06*s,l-.14*a),w=Xi(M,.515*s,d)+.27*s*g+a*.018*Math.sin(h+.5),y=-1.48-1.06*m-.55*x+.32*Math.cos(h),R={x:u,y:w,z:y,diameter:a*4.8/(6.4-y),turn:Xi(.54,-.61,ti(p,0,1))+.16*Math.cos(h),tilt:Xi(-.48,.39,ti(p,0,1))+.16*Math.sin(h),roll:Xi(.31,-.28,ti(p,0,1))+.11*Math.sin(h+.3)};for(let A of["x","y","z","diameter","turn","tilt","roll"]){let v=A==="x"?ti(e,4,4.72):f;o[A]=Xi(o[A],R[A],v)}return o}function ip(i,e,t){let n=i>=e?5:3,s=15/n,r=Math.max(9,e*.025),o=e-r-t-6,a=Math.min(i*.965/n,o/s*1.38),l=Math.min(o/s,a*1.36),c=Math.max(10,Math.min(16,a/10.45,l*.122)),h=Math.min(a*.77,(l-c-13)*.86),p=Array.from({length:15},(f,d)=>{let g=d%n,x=Math.floor(d/n);return{x:i*.5+(g-(n-1)*.5)*a,y:r+o*.5+(x-(s-1)*.5)*l-(c+4)*.5,diameter:h,delay:.14*(x+g)/(n+s-2)}});return{cols:n,width:a,height:l,font:c,cells:p}}var{lerp:Xs,clamp:sp,smoothstep:xu}=Kt;function rp(i){let e=new Ui,t=new or(-1,1,1,-1,0,2),n={plate:{value:null},amount:{value:0},radius:{value:0}},s=new vn({uniforms:n,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 st;
   uniform sampler2D plate;
   uniform float amount,radius;
   void main(){
    vec2 pixel=1./vec2(textureSize(plate,0));
    float lod=max(0.,log2(max(1.,radius*.56)));
    vec3 c=textureLod(plate,st,lod).rgb*2.;
    for(int i=0;i<8;i++){
     float a=float(i)*.785398;
     vec2 d=vec2(sin(a),cos(a))*radius*.55*pixel;
     c+=textureLod(plate,st+d,lod).rgb;
    }
    float edge=smoothstep(.23,.72,length(st-.5));
    gl_FragColor=vec4(c*.1*mix(1.,.27-.13*edge,amount),1.);
    #include <colorspace_fragment>
   }`});e.add(new St(new An(2,2),s));let r;function o(){r?.dispose(),r=null,n.plate.value=null}function a(l,c){if(!l){r&&o(),c();return}if(!r){let h=i.getDrawingBufferSize(new Ye),p=Math.min(1,1250/Math.max(h.x,h.y));r=new Gn(Math.floor(h.x*p),Math.floor(h.y*p),{colorSpace:Jt,generateMipmaps:!0,minFilter:gi}),i.setRenderTarget(r),c(),i.setRenderTarget(null),n.plate.value=r.texture}n.amount.value=l,n.radius.value=l*Math.min(r.width,r.height)*.029,i.clear(),i.render(e,t)}return{reset:o,draw:a}}function op(i,e){let t,n=0,s=0,r=0,o=0,a=-1,l=0,c=0,h=0,p=i.map(()=>0),f=document.querySelector("#gridbar");for(let u of i){let M=document.createElement("span");M.textContent=u.ariaLabel,u.append(M)}function d(u,M){let w=document.querySelector("#view-tools"),y=w?Math.max(52,w.getBoundingClientRect().bottom+3):0;if(t=ip(u,M,y||f.offsetHeight||56),y)for(let R of t.cells)R.y+=y;document.documentElement.style.setProperty("--grid-font",t.font+"px")}function g(u,M=!1){!u&&!n&&!s||(s||(h=performance.now()),o=n,r=performance.now(),s=u?1:-1,(M||e.matches)&&(n=+u,s=c=0),a=-1,u&&(f.hidden=!1,d(innerWidth,innerHeight)),document.body.classList.toggle("in-grid",u||n>0),f.inert=!u)}function x(u,M){if(s){{let R=+(s>0),A=sp((u-h)/1e3,0,.05);h=u,[n,c]=xa(n,c,R,A,11.8),n=sp(n,0,1),Math.abs(R-n)<.003&&Math.abs(c)<.04&&(n=R,c=0)}n===(s===1?1:0)&&(s=0,l=u)}!n&&!s&&!f.hidden&&(f.hidden=!0,document.body.classList.remove("in-grid"));let w=xu(n,0,1),y=!1;for(let R=0;R<15;R++){let A=+(a===R&&n===1);p[R]=e.matches||Math.abs(p[R]-A)<.006?A:Xs(p[R],A,1-Math.exp(-M*16)),p[R]!==A&&(y=!0)}return{amount:w,active:s!==0||y||n===1&&!e.matches&&u-l<440}}function m(u,M,w,y,R,A,v,S,I=v*.5,L=1){let{cells:C,width:D,height:X}=t,{x:b,y:O,delay:G,diameter:V}=C[u],Z=xu(n,G,.86+G)*L,j=Math.sin(Math.PI*Z),W=u%2?1:-1,J=(w-l)/1e3,ge=0,Y=1.47+.08*Math.sin(u*1.9)+.16*p[u],k=y*(6.4-Y),re=(b-A*(.5+R))*k,ue=(I-O)*k;M.position.set(Xs(M.position.x,re,Z)+j*.15*W,Xs(M.position.y,ue,Z)+j*.22,Xs(M.position.z,Y,Z)+j*.32);let fe=V*k/1.55*(1+.084*p[u]+.025*ge);M.scale.setScalar(Xs(M.scale.x,fe,Z)),M.rotation.set(Xs(M.rotation.x,Math.atan2(ue,6.4-Y)-.044,Z)+.18*j,Xs(M.rotation.y,Math.atan2(-re,6.4-Y)+W*(.055+.11*p[u]),Z)+W*(.36*j+.12*ge),Xs(M.rotation.z,0,Z)+W*(.085*j+.04*ge));let xe=i[u];xe.style.width=D+"px",xe.style.height=X+"px",xe.style.transform="translate3d("+b+"px,"+O+"px,0) translate(-50%,-50%)",xe.style.pointerEvents=n>.97&&s>=0&&L===1?"auto":"none",xe.style.zIndex="3",xe.firstChild.style.opacity=xu(n,.68,1),xe.tabIndex=s>=0||S?0:-1}return{size:d,move:g,tick:x,place:m,get phase(){return n},get open(){return s===1||n===1&&s===0},get cols(){return t?.cols||3},highlight(u){return a===u?!1:(a=u,!0)}}}var KS=Math.PI*2,Dn=Kt.clamp,jt=Kt.lerp,Tt=Kt.smoothstep;function ap({gpu:i,env:e,instant:t,badge:n,fetchModel:s,cam:r,scene:o,film:a,m:l,getPosition:c,game:h,extraHit:p},f,d,g,x,m){let u=op(d,x),M=rp(i),w=new Ui;w.environment=e,w.environmentIntensity=.79;for(let U of o.children)U.isLight&&w.add(U.clone());let y=d.map(()=>new $t);w.add(...y);let R=null,A=new H,v=new ms;v.moveTo(-1.31,-1.56),v.lineTo(-1.31,1.25),v.quadraticCurveTo(-1.31,1.6,-1.01,1.6),v.lineTo(1.01,1.6),v.quadraticCurveTo(1.31,1.6,1.31,1.25),v.lineTo(1.31,-1.56),v.lineTo(1.37,-1.56),v.lineTo(1.37,-1.73),v.lineTo(-1.37,-1.73),v.lineTo(-1.37,-1.56),v.closePath();let S=new St(new Yo(v),new bn({colorWrite:!1,side:ni}));S.position.z=.56,S.renderOrder=-100,w.add(S);let I;async function L(){let U=await fetch("outer.bin"+window.rev);if(!U.ok)throw Error("Gallery detail unavailable");let Q=await U.arrayBuffer(),ye=0;return y.map(()=>{let Ge=new DataView(Q).getUint32(ye,!0);ye+=4;let he=new an(new Uint16Array(Q,ye,Ge),1);return ye+=Ge*2,he})}let C=null,D=!1,X=0,b=0,O=0,G=0,V=0,Z=null,j=0,W=0,J=null,ge,Y,k,re,ue,fe,xe,Ce,de,Ee,_e,Ne,K=0,ce=0,we=0,ve=0,oe=!1,Fe=0,Oe=new $n,We=y.map(()=>-1e4),ke=y.map(()=>!1),Je=y.map(()=>-1e5),B=!1,ct=!1,ze=null,Xe=0,Re=0,$e=!1,ee=null,Ve=null,P=null,_={x:0,y:0,r:1};function N(U){let Q=Math.max(8,U.timeStamp-ee.time);ee.vx=Dn((U.clientX-ee.x)/Q,-1.5,1.5),ee.vy=Dn((U.clientY-ee.y)/Q,-1.5,1.5),ee.x=U.clientX,ee.y=U.clientY,ee.time=U.timeStamp,ee.distance=Math.hypot(U.clientX-_.x,U.clientY-_.y)/ee.radius}let pe=y.map(()=>[0,0]);function le(){ge=innerWidth,Y=innerHeight,u.size(ge,Y),M.reset();let U=ge/Y;Ee=Ys(U),{shift:Ce,crop:de}=Zs(U),_e=de/Y;let Q=ge*(.5+Ce),ye=Math.max(.164*ge,Q-.405/_e);ue=(Q-ye)*.56,k=ye+ue,re=Y/2-.24/(_e*5.562),fe=Math.max(Y*.55,ue*1.03),Ne=Y*.226,xe=Math.min(Ne*.98,ge*.293)}function Ae(U,Q=!1){U!==b&&(b=U,g(U,Q))}function De(U){if(J||!D||Z?.scrub||ee)return;ve=0,oe&&(oe=!1,ze=null,K=ce=Ms(K,O));let Q=Ms(ce,U);l.keys[Q>K?3:1].pressed=performance.now(),ce=Q,we=0,Ae(U),te()}function Te(U){if(X=0,!D||document.body.classList.contains("at-downloads")||!C&&document.querySelector("#notes").open)return;let Q=Dn((U-W)/1e3,0,.1);W=U;let ye=u.tick(U,Q),Ge=Ve?1-Tt(U-Ve.at,0,360):0;Ge||(Ve=null);let he=x.matches?1:Dn((U-j)/1550,0,1),Le=!!J?.printing,Ke=J?x.matches?1:Dn((U-J.start)/(Le?575:1160),0,1):0,Ue=Le?{feed:Tt(Ke,.07,.95),wide:1,pop:1-Tt(Ke,.03,.54)}:J?np(Ke):null,je=Tt(he,0,1)*(1-Tt(Ke,0,1));S.visible=!0;let ht=Z?.scrub||U<ve||Z&&!Z.moved&&K!==ce;if(ee?.released&&(ee.age+=Math.min(50,Q*1e3),(x.matches||ee.age>=(ee.accept?430:320))&&(ee.accept&&O!==ee.i&&(O=ee.i,l.show(O)),We[ee.i]=U,ee=null)),u.phase||x.matches||J||ee)ze=null,oe=!1;else if(oe){if(!Z?.scrub){let qe=U<ve?Fe:ce;[K,we]=xa(K,we,qe,Q,U<ve?31:17),!ht&&Math.abs(K-ce)<.002&&Math.abs(we)<.05&&(K=ce,we=0,oe=!1)}let Ie=Math.floor(K);ze=oe?{a:Pi(Ie),b:Pi(Ie+1),t:(K-Ie)*600,last:U,down:we>=0}:null;let be=Pi(Math.round(K));Ae(be,!0),be!==O&&y[be].children.length&&(O=be,l.show(be))}else if(!ee&&!ze&&O!==b&&y[b].children.length){let Ie=Ms(O,b)>O;ze={a:Ie?O:b,b:Ie?b:O,t:Ie?0:600,last:U,down:Ie}}if(ze&&!oe){(b===ze.a||b===ze.b)&&(ze.down=b===ze.b);let Ie=Dn(U-ze.last,0,50);ze.last=U,ze.t=Dn(ze.t+(ze.down?Ie:-Ie),0,600);let be=ze.t>400?ze.b:ze.t<260?ze.a:O;be!==O&&(O=be,l.show(O)),ze.t===(ze.down?600:0)&&(ze=null)}B=!!ee||!!ze||b!==O&&!u.phase,!ht&&!B&&(x.matches||Math.abs(ce-K)<.001&&Math.abs(we)<.02?(K=ce,we=0):[K,we]=xa(K,we,ce,Q)),Z||(G*=Math.exp(-8*Q),V*=Math.exp(-8*Q));let yt=jt(c(),1,Tt(he,0,.46)),Qt=Ue?Ue.wide:J?Tt(je,0,.56):a.arrive?ct?Tt(he,.445,.69):1:Tt(he,.42,.73),Ct=.046*Tt(ge/Y,.86,1.48)*Qt*(1-ye.amount),ai=a.update(r,yt,Ee*5.87,te,1,Ce*Qt,yt===1?jt(Ee,de,Qt):0,Ct),Gt=a.arrive?.(r,U,!!J||!!Z||u.phase>0||x.matches||ce!==K);Gt&&(j=U-1550*Tt(a.progress,.65,1),a.freeze||te()),r.updateMatrixWorld(),(u.phase||x.matches)&&b!==O&&y[b].children.length&&(l.show(b),O=b),P&&(P.i!==b||ze||ee||J||u.open)&&(P=null);let Se=1;P&&y[O].children.length?(P.ready||(l.show(O),a.invalidate?.(),P.ready=!0,(x.matches||Gt&&a.progress<=.24||!Gt&&!P.waited)&&(P=null)),P&&((!Gt||a.progress>.62)&&(P.at??=U),Se=P.at==null?0:Dn((U-P.at)/310,0,1),Se===1?P=null:a.freeze||te())):P&&(P.waited=!0),l.update(ai,U,0,0,!0,null,!0),h.gallery();let nt=-(jt(.29,.385,Tt(ge/Y,.83,1.65))+.36*(1-Tt(a.progress,.48,.948)))*Qt;l.rig.rotation.y=nt,l.disc.position.x=-.33*Math.tan(nt),S.rotation.y=nt,S.position.set(.56*Math.sin(nt),0,.56*Math.cos(nt)),a.yaw(nt);let It=J?Tt(je,.42,.72):Tt(he,.56,.73);l.disc.visible=It<.015||!y[b].children.length;{let Ie=a.progress,be=Tt(Ie,.726,.868);if(l.jewels.tube.color.setHex(7676932).lerp(new ut(16772517),be),l.jewels.pin.color.setHex(6827528).lerp(new ut(16768901),be),l.name.visible=P?P.ready&&Se>.24:Gt?Ie>.24:Ue?Ue.pop>0||Ke<.06:!ze||ze.t<260||ze.t>400,l.disc.visible=!Le&&!!J&&Ke>=1||!!Gt&&Ie<=.62&&!P&&!!y[O].children.length,Se<1){let qe=Math.sin(Math.PI*Se);l.jewels.tube.color.lerp(new ut(16775124),qe),l.jewels.pin.color.lerp(new ut(16777215),qe)}l.body.position.y=Ie<.74?0:.047*Math.sin((Ie-.74)*62)*Math.exp(-22*(Ie-.74))*(1-Tt(Ie,.87,.96));for(let qe of l.keys)qe.id&&(qe.hit.material.emissiveIntensity*=be)}let Ft=J?Tt(Ke,.04,.57):1-Tt(he,.66,1),it=Math.min(Y-Math.min(48,Y*.065),Y*.5+.34/_e),en=(it-re)/.72,Zt=.72,hn=k-ue*Math.sqrt(Math.max(0,1-Zt**2))-ue*.12*Zt,tn=Math.min(xe*.79,ge*.19),nn=0,Dt=ye.active||!!Ve,bt=gu(ge,Y),Hn=Gt?1-Tt(a.progress,.65,1):Ue?Ue.feed:1-Tt(he,.36,1),sn=2*Math.tan(r.fov*Math.PI/360)/Y,mn=(1-r.projectionMatrix.elements[8])*ge/2,rn=(1+r.projectionMatrix.elements[9])*Y/2,E=-.33*Math.tan(nt),$=E*Math.cos(nt)+.838*Math.sin(nt),me=.838*Math.cos(nt)-E*Math.sin(nt),se=sn*(6.4-me);_.x=mn+$/se,_.y=rn-.24/se,_.r=1.1/se,bt.behind=mn,bt.crown=rn-1.6/(sn*(6.4-.56/Math.cos(nt)));let ae=ee?.accept,Ze=ee?.released?Tt(ee.age,0,ae?280:300):0;if(ee){let Ie=ee.released?Number(ae):1-Tt(ee.distance,.52,1.48);ee.pull=x.matches?Ie:jt(ee.pull,Ie,1-Math.exp(-Q*23)),ee.vx*=Math.exp(-Q*9),ee.vy*=Math.exp(-Q*9),ee.pull>.7&&(l.name.visible=!1),ae&&ee.age>=195&&(O!==ee.i&&(O=ee.i,l.show(O)),l.name.visible=!0),l.jewels.pin.color.lerp(new ut(16777215),ee.pull)}{let Ie=(jt(bt.cut,1.45*Y,ye.amount)-rn)*sn;Oe.setComponents(0,1,-Ie,6.4*Ie).normalize();let be=K-Re;Re=K,Xe=x.matches?0:jt(Xe,Dn(be/(Q+.001)*.16,-1,1),1-Math.exp(-7*Q));let qe=!!ht||Math.abs(be)>.006||Hn>0;$e&&!qe&&We.fill(U),$e=qe}for(let Ie=0;Ie<15;Ie++){let be=y[Ie],qe=Ie===b,et=d[Ie],ft=qe&&(!ht&&Math.abs(ce-K)<.32||J)?1:0,[pt,st]=pe[Ie];pt=+(Ie===O),st=0,pe[Ie]=[pt,st];let F=!1;{let tt=x.matches?0:1-Tt(U-Je[Ie],0,615),Ot=ze?.t??0,At=ee?.from??ze?.a??O,pn=ae?ee.i:ze?.b??O,Bt=Pi(Ie-At),gn=Pi(Ie-pn),at=Ie===pn,Qe=Ie===At&&(!!ze||!!ee),lt=xt=>xt>=1&&xt<=6?xt:7,vt=oe?Ot/600:ae?Tt(ee.age,0,425):Tt(Ot,0,385),wt=jt(lt(Bt),lt(gn),vt),En=Gt?1-Tt(a.progress,.64+.016*Bt,.9+.016*Bt):Hn,Vt=Pc(Ie,wt,En,ge,Y,bt);tt>0&&!Gt&&wt<=4&&Ie!==O?(Vt.x=jt(Vt.x,bt.gate,tt),Vt.y=jt(Vt.y,bt.cut+Vt.diameter*.84,tt),Vt.turn+=.38*tt):tt>0&&wt>4&&Object.assign(Vt,Pc(Ie,wt,Math.max(tt,En),ge,Y,bt)),tt>0&&!Gt&&(Dt=!0);let li=x.matches?10:(U-We[Ie])/1e3,Ss=tp(Ie,li,1,Xe),Nn=Gt?1:Ue?Ue.pop:Qe&&ee?1-Math.max(ee.pull,ae?Tt(ee.age,0,155):0):Qe?1-Dn(Ot/260,0,1):ze?Dn((Ot-400)/200,0,1):1,ss=Qe||at&&(Ue||Nn>0),ho=at&&!ss,yi=ss?1:0,uo=Math.sin(Math.PI*yi);if(ho){let xt=Tt(Ot,0,340),Mn=Pc(Ie,lt(Bt),0,ge,Y,bt),zn=Tt(xt,0,.27);Vt.x=jt(Mn.x,bt.gate,zn),Vt.y=jt(Mn.y,bt.cut+bt.span*.72,xt),Vt.z=jt(Mn.z,1.55,zn)+.68*Math.sin(xt*Math.PI),Vt.diameter=jt(Mn.diameter,bt.span*.76,zn);for(let Ii of["turn","tilt","roll"])Vt[Ii]=Mn[Ii]*(1-zn)}let gt=Vt.diameter,Nt=Vt.x,zt=Vt.y,Cn=Vt.z,Bn=sn*(6.4-Cn),Mi=(1-.66*yi)*(1-ye.amount)*(1-Ft*+(J!==null)),wn=(Nt-mn)*Bn,ci=Tt(yi,.24,1),fo=yi*(1.39-.39*yi);be.position.set(jt(wn,$,ci),jt((rn-zt)*Bn,.24,fo)+uo*.059+Ss.bob*gt*Bn*Mi,jt(Cn,me,yi)+uo*1.02),be.scale.setScalar(jt(gt*Bn/1.55,1,ci));let mr=Math.atan2(-wn,6.4-Cn)+Vt.turn;if(be.rotation.set(jt(Vt.tilt,V,yi)+Ss.tilt*Mi,jt(mr,nt+G,yi)+uo*.21+Ss.yaw*Mi,Vt.roll*(1-yi)+Ss.roll*Mi),ze&&ss&&Nn<1){l.scan(Ie,Tt(Nn,0,1));let xt=Math.sin(Math.PI*Nn);l.jewels.tube.color.lerp(new ut(10485759),xt),be.position.z+=.055*xt}else if(ee&&Qe&&Nn<1)l.scan(Ie,Tt(Nn,0,1));else if(ss&&Nn<1){let xt=Math.sin(Math.PI*Nn)*(1-Nn);be.scale.multiplyScalar(Qe||Le||Ue&&Ke<.5?Tt(Nn,0,1):Tt(Nn,0,.64)+.25*xt),be.position.z+=.36*xt,be.rotation.z-=.15*xt}if(at&&Se<1){let xt=Math.sin(Math.PI*Se);l.scan(Ie,Tt(Se,0,1)),be.position.z+=.12*xt,be.rotation.z-=.045*xt}if(ee?.i===Ie){let xt=ee,Mn=.36*xt.pull,zn=jt(xt.x+xt.ox,_.x,Mn),Ii=jt(xt.y+xt.oy,_.y,Mn),gr=x.matches?1:Tt(U-xt.start,0,145),xr=jt(xt.z,2.54,gr),qs=sn*(6.4-xr),va=jt(xt.width*(1+.13*gr),1.36/se,xt.pull)*qs/1.55,po=x.matches?0:Math.sin(Ze*Math.PI),mo=ae&&!x.matches?Math.sin(Dn((xt.age-165)/265,0,1)*Math.PI*2)*(1-Tt(xt.age,180,430)):0;be.position.lerpVectors(xt.point.set((zn-mn)*qs,(rn-Ii)*qs,xr),be.position,Ze),be.position.z+=po*.15+.105*mo,be.position.y+=po*.095+.025*mo,be.scale.setScalar(jt(va,be.scale.x,Ze));let Ic=x.matches?0:Math.sin((U-xt.start)*.006)*.045;xt.pose.setFromEuler(xt.euler.set(.08+xt.vy*.18,jt(.12,nt,xt.pull)-xt.vx*.21,Ic-xt.vx*.11)),xt.pose.slerp(xt.initial,1-gr),be.quaternion.slerp(xt.pose,1-Ze),be.rotation.z+=.048*mo}if(Ve){let xt=Ve.poses[Ie];be.position.lerp(xt.at,Ge),be.scale.lerp(xt.scale,Ge),be.quaternion.slerp(xt.orientation,Ge)}if(!u.phase){et.tabIndex=qe?0:-1,A.copy(be.position).project(r);let xt=(A.x+1)*ge/2,Mn=(1-A.y)*Y/2,zn=1.55*be.scale.x/(sn*(6.4-be.position.z)),Ii=(Mn-bt.cut)/Math.max(.001,zn);if(be.visible=!(Ue&&at&&!Nn)&&(!Qe||Nn>0)&&Ii<1.05&&Mn>-zn&&(!qe||!l.disc.visible),be.visible&&!be.children.length&&(ke[Ie]=!0),be.visible&&be.children.length){!ss&&xt<ge*.51&&a.shadow(xt/ge,Mn/Y,zn/Y,l.frameColor(Ie)),!Gt&&li<3.55&&(Dt=!0);let qs=1-Tt(Math.abs(Ii),.18,.69);ho&&(nn=Math.max(nn,qs))}let xr=!(be.position.z<0&&Mn>=bt.crown)&&!ze&&be.visible&&be.children.length>0&&!Gt&&!J&&Ii<.14&&Mn>=0;et.style.pointerEvents=xr?"auto":"none",et.style.width=et.style.height=Math.max(44,zn)+"px",et.style.transform="translate3d("+xt+"px,"+Mn+"px,0) translate(-50%,-50%)",et.style.clipPath=be.position.z<0?"inset(0 0 "+Math.max(0,Mn+Math.max(44,zn)/2-bt.crown)+"px 0)":"",et.style.zIndex=ss?"3":be.position.z>0?"2":"1";continue}}if(u.phase>0){{let Ot=x.matches?1:Tt(U-Je[Ie],0,615);be.children.length||(ke[Ie]=!0),Ot<1&&(Dt=!0),et.style.clipPath="",u.place(Ie,be,U,sn,mn/ge-.5,ge,Y,qe,rn,Ot)}be.visible=be.scale.x>1e-4;let tt=be.children[0]?.children[0];tt?.userData.outer&&(tt.geometry=ye.amount>.94||pt>.12?tt.userData.full:tt.userData.outer);continue}et.tabIndex=qe?0:-1,A.copy(be.position).project(r);let ie=(A.x+1)*ge/2,Me=(1-A.y)*Y/2,Pe=1.55*be.scale.x/(_e*(6.4-be.position.z)),ot=F&&Me-Pe*.65>it||Me+Pe*.62<0||Me-Pe*.62>Y||ie+Pe*.62<0||ie-Pe*.62>ge,Be=be.position.z<0&&Math.abs(ie-ge*(.5+Ce))+Pe*.55<.21/_e&&Math.abs(Me-Y/2)+Pe*.55<.25/_e;be.visible=It>=.015&&Pe>1&&!ot&&!Be&&(!l.disc.visible||!qe);let dt=be.children[0]?.children[0];dt?.userData.outer&&(dt.geometry=pt>.12?dt.userData.full:dt.userData.outer),et.style.pointerEvents=be.visible&&(!F||Me<it)&&(be.position.z>0||Math.abs(Me-Y/2)>.29/_e)&&Pe>18?"auto":"none",et.style.width=et.style.height=Math.max(44,Pe)+"px",et.style.transform="translate3d("+ie+"px,"+Me+"px,0) translate(-50%,-50%)",et.style.zIndex=pt>.5?"2":"1"}if(a.gate(bt.gate/ge,1-bt.cut/Y,bt.span*jt(.88,1,bt.wide)/Y,nn,(Le?1-Tt(Ke,.68,1):1)*Qt*(1-ye.amount)*Tt(a.progress,.44,.61)),C&&a.reframe(r,C.amount,!0),M.draw(ye.amount,()=>{{let Ie=!C&&!P&&!ee&&!ze&&!Gt&&!J&&he>=1&&!l.disc.visible&&!ye.amount&&!l.keys.some(be=>be.held||U-be.pressed<340);return a.compose(i,r,o,!0,Ie?O:null)}a.draw(i,r),Gt&&(i.clippingPlanes=[a.clip]),(!Gt||a.clip.constant>-1.72)&&i.render(o,r),Gt&&(i.clippingPlanes=[])}),Gt&&a.progress<=.62){window.landCabinet();return}if(i.clearDepth(),i.clippingPlanes=[Oe],t?.tick(U),n?.(!ze&&!Gt&&!J&&!P&&!ee&&!Z&&!u.phase&&he>=1,w),i.render(w,r),ee&&l.scan(ee.from,1),Se<1&&l.scan(O,1),ze&&(l.scan(ze.a,1),l.scan(ze.b,1)),i.clippingPlanes=[],Gt){window.landCabinet();return}if(window.landCabinet(),Ke===1){let Ie=J.done;J=null,D=!1,Ie();return}(he<1||J||B||Dt||U<ve||!ht&&K!==ce||!Z&&Math.abs(G)+Math.abs(V)>.002)&&te()}function te(){D&&!X&&(X=requestAnimationFrame(Te))}function He(){D&&(le(),te())}window.addEventListener("resize",He),new ResizeObserver(He).observe(f);function T(U,Q){let ye=Math.min(46,Math.max(21,.24/_e/5.55)),Ge=0;for(let he of l.keys.slice(1)){he.hit.getWorldPosition(A).project(r);let Le=Math.hypot(U-(A.x+1)*ge/2,Q-(1-A.y)*Y/2);Le<ye&&(Ge=he.id,ye=Le)}return Ge||p(h.targets(),U,Q)}function z(){ce=Math.round(K),Ae(Pi(ce),!0)}f.onpointerdown=U=>{if(ee||u.phase||u.open||J||Z||U.button!==0||!D)return;let Q=d.indexOf(U.target.closest("button"));oe?z():K=ce,we=ve=0,Z={id:U.pointerId,i:Q,x:U.clientX,y:U.clientY,turn:G,moved:!1,origin:K,speed:0,time:U.timeStamp},f.setPointerCapture(U.pointerId)},f.onpointermove=U=>{if(!Z||U.pointerId!==Z.id)return;let Q=U.clientX-Z.x,ye=U.clientY-Z.y;if(!Z.moved){if(Math.hypot(Q,ye)<5)return;if(!ze&&Z.i>=0&&Z.i!==O&&y[Z.i].visible){if(Q>0&&Q>Math.abs(ye)*.29||y[Z.i].position.z<0&&ye>0){let Ge=y[Z.i],he=Ge.position.z;A.copy(Ge.position).project(r),ee={i:Z.i,from:O,radius:Math.min(_.r,.74*Math.hypot(Z.x-_.x,Z.y-_.y)),start:performance.now(),time:Z.time,x:Z.x,y:Z.y,ox:(A.x+1)*ge/2-Z.x,oy:(1-A.y)*Y/2-Z.y,z:he,width:1.55*Ge.scale.x*Y/((6.4-he)*2*Math.tan(r.fov*Math.PI/360)),initial:Ge.quaternion.clone(),pose:new kn,point:new H,euler:new fi,pull:0,age:0,accept:!1,released:!1}}else if(Math.hypot(Q,ye)<13)return}Z.moved=!0,Z.rotate=Z.i===b&&Math.abs(Q)>Math.abs(ye),Z.horizontal=Math.abs(Q)>1.25*Math.abs(ye),Z.origin=K}if(ee){N(U),te();return}if(Z.horizontal){G=Dn(Z.turn+Q*.002,-.23,.23),te();return}if(Z.rotate)G=Dn(Z.turn+Q*.011,-1.21,1.21),V=Dn(ye*.004,-.38,.38);else{Z.scrub=!0,ve=0;let Ge=(Z.horizontal?-Q:ye)/Ne;oe=!x.matches;let he=Z.origin+Ge,Le=Math.max(4,U.timeStamp-Z.time);Z.speed=jt(Z.speed,Dn((he-K)*1e3/Le,-15,15),1-Math.exp(-Le/38)),Z.time=U.timeStamp,K=he,we=0,z()}te()};function q(U,Q){let{scrub:ye,time:Ge,origin:he}=Z;ee?(Q||N(U),ee.released=!0,ee.accept=!Q&&ee.distance<=1,ee.accept&&(K=ce=Ms(ce,ee.i),we=0,Ae(ee.i))):ye&&(we=Q||x.matches||U.timeStamp-Ge>85?0:Z.speed,ce=Q?Math.round(he):ep(K,we),we=Dn(we,-6,6),oe||Ae(Pi(ce))),Z=null,te()}f.onpointercancel=U=>{Z&&q(U,!0)},f.onlostpointercapture=f.onpointercancel,f.onpointerup=U=>{if(U.pointerId!==Z?.id)return;let{moved:Q,i:ye,x:Ge}=Z,he=!ee&&Z.horizontal&&Math.abs(U.clientX-Z.x)>Math.min(ge*.2,106);if(q(U,!1),he){m(U.clientX<Ge?5:4);return}if(!Q){let Le=T(U.clientX,U.clientY);Le?(l.keys[Le]&&(l.keys[Le].pressed=performance.now()),te(),m(Le)):f.dataset?.photo!=null?m(9):f.dataset?.band!=null?d[b].click():ye>=0&&d[ye].click()}},f.addEventListener("wheel",U=>{if(!D||ee||Z||J||U.ctrlKey||f.inert||(U.preventDefault(),u.open||u.phase))return;let ye=(Math.abs(U.deltaX)>Math.abs(U.deltaY)?U.deltaX:U.deltaY)*(U.deltaMode===1?20:U.deltaMode===2?Y:1);if(ye){if(!x.matches){let Ge=performance.now();oe||(K=ze?Ms(K,ze.a)+ze.t/600:Ms(K,O),we=0),Ge>=ve&&(Fe=oe?ce:K),oe=!0,Fe+=Dn(ye/182,-4,4),ce=Math.round(Fe),ve=Ge+135,te();return}if(x.matches){De(Pi(ce+Math.sign(ye)));return}K+=Dn(ye/Math.min(120,Ne),-2,2),we=0,ve=performance.now()+85,z(),te()}},{passive:!1}),d.forEach((U,Q)=>{let ye=Ge=>{u.open&&u.highlight(Ge)&&te(),Ge>=0&&!u.phase&&!x.matches&&!Z&&(We[Ge]=performance.now(),te())};U.onpointerenter=U.onfocus=()=>ye(Q),U.onpointerleave=U.onblur=()=>ye(-1)});function ne(U,Q=b,ye=!1){U&&!u.phase&&(ee||ze||a.opening)&&!ye&&!x.matches&&(Ve={at:performance.now(),poses:y.map(Ge=>({at:Ge.position.clone(),scale:Ge.scale.clone(),orientation:Ge.quaternion.clone()}))}),oe=!1,ee=null,ze=null,Z=null,ve=we=G=V=0,!U&&Q!==b&&(Ae(Q,!0),pe.forEach((Ge,he)=>pe[he]=[he===b?1:0,0])),K=ce=Ms(K,b),u.move(U,ye),te()}return{tableGate(U,Q,ye,Ge){if(!ge||!Y)return;let he=gu(ge,Y),Le=ge/Y,Ke=(he.gate/ge-.5-Ce)*Le*de,Ue=Math.cos(U)-Ke*Math.sin(U);if(Ue<.15)return;let je=de/(Ge*Ue),ht=.5+Q+(Ke*Math.cos(U)+Math.sin(U))/(Le*Ge*Ue),yt=.5+ye+(.5-he.cut/Y-.046*Tt(Le,.86,1.48))*je;a.gate(ht,yt,he.span/Y*je*jt(.88,1,he.wide),0,1-Tt(Math.abs(U),.78,1.24))},travel(){i.clearDepth(),i.clippingPlanes=[Oe],i.render(w,r),i.clippingPlanes=[]},get running(){return D},guide(U,Q){C={amount:Q},U!==b&&(b=U,ce=Ms(K,U),we=0,ve=0),te()},endGuide(){C=null,a.invalidate?.(),te()},get exhibit(){return!u.phase&&!ze&&!ee&&y[O].visible&&O===b?y[O].children[0]:null},arrange:ne,get columns(){return u.cols},exchange:De,wake:te,resize:He,stop(){C=null,ee=null,D=!1,u.move(!1,!0),M.reset(),document.querySelector("#gridbar").hidden=!0,Z=null,J&&J.done(),J=null,cancelAnimationFrame(X),X=0},async load(U){if(!y[U].children.length){let Q=await s(U),ye=U===b?null:await I;if(ye){let Ge=Q.children[0],he=Ge.geometry,Le=new kt;Le.setAttribute("position",he.attributes.position),Le.setAttribute("normal",he.attributes.normal),Le.setIndex(ye[U]),Le.boundingSphere=he.boundingSphere,Ge.userData={outer:Le,full:he}}y[U].children.length||(ke[U]&&D&&(Je[U]=performance.now()),ke[U]=!1,y[U].add(Q))}te()},start(U,Q,ye=!1){a.invalidate?.(),D=!0,O=b=U,W=performance.now(),j=W-(ye?1550:Q?1020:710*c()),J=Z=null,P=y[U].children.length?null:{i:U,ready:!1,waited:!1},oe=!1,Ve=ee=null,B=!1,ct=!Q,ze=null,Xe=0,Re=U,We.fill(W),$e=!1,Je.fill(-1e5),K=ce=U,G=V=we=ve=0,y.forEach((Ge,he)=>pe[he]=[U===he?1:0,0]),le(),te()},leave(U=!1){return new Promise(Q=>{ee=null,Z=null,ve=0,J={start:performance.now(),done:Q,printing:U},te()})}}}window.startDiner=async function(i,e){let{frames:t,select:n,sound:s,colors:r,initial:o,getPage:a,getBase:l}=i,c=F=>document.querySelector(F),h=c("#scene"),p=c("#notes"),f=matchMedia("(prefers-reduced-motion:reduce)"),d=new vc({canvas:h,alpha:!0,antialias:!1});d.autoClear=!1,d.localClippingEnabled=!0;let g=d.getContext(),x=g.getExtension("WEBGL_debug_renderer_info"),m=x&&/swiftshader|llvmpipe|software/i.test(g.getParameter(x.UNMASKED_RENDERER_WEBGL)),u=new qn(42,1,.1,80),M=new Ui,[w,y]=[await Qd(),jd()];y.mapping=ks,M.environment=y,M.environmentIntensity=.75,M.add(new $o(16771534,15508600,.72));for(let[F,ie,Me,Pe,ot]of[[-4,5,4,16770759,2.1],[4,1,3,16763286,1.2],[1,4,-3,16773839,3]]){let Be=new Jr(Pe,ot);Be.position.set(F,ie,Me),Be.intensity*=.44,M.add(Be)}let R=new Jr(16749908,.31);R.position.set(-3,-1,1),M.add(R);let A=new Map;function v(F){let ie=e.photo(F);if(!A.has(ie)){let Me=new Fi(ie);Me.colorSpace=Jt,A.set(ie,Me)}return A.get(ie)}let S=Ld(M,t,v,i.lang(),it),I=[];function L(){let F=new Set;t.forEach((ie,Me)=>{if(!S.models.has(Me))return;let Pe=v(Me);F.add(Pe),S.models.get(Me).children[1].material.map=Pe});for(let[ie,Me]of A)F.has(Me)||(Me.dispose(),A.delete(ie));w.invalidate?.(),it()}let C=0,D="",X=o(),b,O=0;async function G(F){return I[F]||(I[F]=Promise.all([e.develop(F),fetch(String(F+1).padStart(2,"0")+".bin").then(ie=>{if(!ie.ok)throw Error("mesh");return ie.arrayBuffer()})]).then(([,ie])=>{S.parse(ie,F),S.recolor(F,r(F))}).catch(ie=>{throw I[F]=null,ie})),await I[F],S.exhibit(F)}let V=c(".stack"),Z=t.map((F,ie)=>{let Me=document.createElement("button");return Me.ariaLabel=F.title,Me.tabIndex=ie===o()?0:-1,Me.onclick=Pe=>{if(!(Pe.detail&&!i.overview())){if(i.overview()){s.click(),i.arrange(!1,ie);return}ie===o()?(V.dataset.band!=null&&i.setBand(+V.dataset.band),i.openFrame()):hn(ie)}},V.append(Me),Me});function j(){d.setPixelRatio(devicePixelRatio);let F=innerHeight;d.setSize(innerWidth,F,!1),u.aspect=innerWidth/F}let W=0,J=0,ge=0,Y=0,k=!1,re=0,ue=!1,{clamp:fe,lerp:xe,smoothstep:Ce}=Kt,de=Gd(S,i,it),Ee=new URLSearchParams(location.search).get("quality"),_e=0,Ne,K=0,ce=0,we=0,ve,oe=!1,Fe=!1,Oe=Ee==="cached"||m&&Ee!=="ultra";Oe&&w.reduceSamples();function We(){ve?.clear(),oe=!1,we=0}function ke(F,ie,Me,Pe,ot,Be){let dt=u.aspect,tt=Be??(ot?+(ot.page==="files"):Ce(F,.54,1));oe=Oe&&!et&&tt===1&&F>=1,K=tt;let Ot=de.update(Be==null?F:Math.min(F,Be*.59),Me,f.matches,Pe,ot);if(Ne&&(Ne.root.visible=tt>0),w.traverse(tt),S.rig.visible=tt<.999,!tt)return Ot;Ne||(Ne=Cc(M,S,i,de.backing,it,dr)),Ne.root.visible=!0;let At=dt<1.25,pn=At?Math.max(.94,.674/dt):Math.max(.81,1.16/dt),Bt=At?0:Math.min(.147,.26/dt),gn=xe(Ys(dt),ya(dt,0),Pe);w.update(u,1,1,it,1,Bt*tt,xe(gn,pn,tt)+.051*Math.sin(Math.PI*tt),xe(.012*Pe,At?-.045:0,tt)),u.position.x=5.9*tt,u.updateMatrixWorld();let at=Ne.update(X,F,ie,f.matches,At,!!ot,de.backTarget,oe,Oe?tt:0,ot?i.feed.step:F);return w.supports(Ne.root),Ot||at}function Je(){K=0,w.traverse(0),S.rig.visible=!0,Ne&&(Ne.root.visible=!1)}let B=document.createElement("button");B.id="add-ink",B.type="button",B.hidden=!0,B.setAttribute("aria-haspopup","dialog"),B.onclick=()=>nn(8),document.body.append(B);let ct=new H,ze=new H;function Xe(){let F=de.addKey;if(!F||K>0||k||je||a()||D!=="detail"){B.hidden=!0;return}ct.set(0,0,.044).applyMatrix4(F.matrixWorld).project(u),ze.set(.17,0,.044).applyMatrix4(F.matrixWorld).project(u);let ie=Math.max(24,Math.ceil(Math.abs(ze.x-ct.x)*innerWidth/2)+2),Me=(1+ct.x)*innerWidth/2,Pe=(1-ct.y)*innerHeight/2,ot=[Math.round(Me-ie),Math.round(Pe-ie),ie*2].join("/");B.dataset.at!==ot&&(B.dataset.at=ot,B.style.width=B.style.height=ie*2+"px",B.style.transform="translate("+Math.round(Me-ie)+"px,"+Math.round(Pe-ie)+"px)"),B.hidden&&(B.setAttribute("aria-label",i.t("Add color","A\xF1adir color","Afegeix un color")),B.hidden=!1)}let Re=new H;function $e(F,ie,Me){K>.5&&Ne&&(F=je?Ne.keys:[...Ne.keys,...Ne.targets.filter(([Be])=>Be!==9)]);let Pe=1/0,ot=0;for(let[Be,dt,tt,Ot]of F){dt.getWorldPosition(Re);let At=innerHeight,pn=At/((6.4-Re.z)*2*Math.tan(u.fov*Math.PI/360));Re.project(u);let Bt=Math.abs((Re.x+1)*innerWidth*.5-ie),gn=Math.abs((1-Re.y)*At*.5-Me),at=Bt*Bt+gn*gn;Bt<Math.max(21,tt*pn)&&gn<Math.max(21,Ot*pn)&&at<Pe&&(Pe=at,ot=dt.userData.disabled?0:Be)}return ot}let ee=Zd(u,it);function Ve(){return D==="gallery"?pe.exhibit?.children.slice(0,2):K>.5?Ne?.subject:W<.44?de.exhibit?.children.slice(0,2):null}function P(F=!1,ie,Me){let Pe=Ve()?.[1];if(!(!Pe?.visible||je||k||a()||i.overview()||f.matches||!ue))return ee.start(Pe,t[o()].loading==="left",D==="gallery"?"gallery":K>.5?"printer":"drawer",F,ie,t[o()].wideRight,Me),!0}for(let F of["pointerdown","wheel","keydown","pagehide"])window.addEventListener(F,()=>{document.getElementById("darkroom")||ee.finish()},{capture:!0,passive:!0});f.addEventListener("change",ee.finish);let _=Xd(u,i,it);function N(F,ie){let Me=F&&!ee.active&&!k&&D==="gallery"&&Ve()?.[1];_(Me,ie)}let pe=ap({gpu:d,env:y,cam:u,instant:ee,badge:N,scene:M,m:S,film:w,fetchModel:G,getPosition:()=>1,game:de,extraHit:$e},V,Z,(F,ie)=>{ie||s.click(),n(F),Te(F,i.overview())},f,nn),le=new Set,Ae=new Set,De=[];function Te(F,ie=!1){De=(ie?t.map((Pe,ot)=>ot):[0,1,2,3,5,6,-1,4]).map(Pe=>(F+Pe+t.length)%t.length).filter(Pe=>!le.has(Pe)&&!Ae.has(Pe)),te()}function te(){for(;D==="gallery"&&De.length&&Ae.size<3;){let F=De.shift();Ae.add(F),pe.load(F).then(()=>le.add(F)).catch(ie=>{console.warn("Frame unavailable",F,ie),D==="gallery"&&o()===F&&i.fail()}).finally(()=>{Ae.delete(F),te()})}}function He(F,ie=o()){pe.arrange(F,ie),Te(ie,F)}let T=new Map,z=null,q=null,ne=-1,U=0;window.addEventListener("pointerdown",()=>{q=null,delete V.dataset.band,delete V.dataset.photo},!0),Jd({cam:u,canvas:h,surface:V,api:{...i,hasPhoto:()=>!1,routePhotoTap(){return D!=="gallery"?!1:(V.dataset.photo="1",!0)}},wake:it,enabled:()=>ue&&!k&&!je&&!a()&&!i.overview()&&!b,subject:Ve,pickBand(F,ie){K>.5||(q={id:ie.pointerId,n:F},D==="gallery"&&(V.dataset.band=String(F)))}});let Q=0,ye=0,Ge=0,he=null;function Le(F){ye=Q,Ge=performance.now(),he=F,p.classList.toggle("leaving",!!F),Ct()}let Ke=0,Ue=0,je=!1,ht=null,yt=0;function Qt(F){return F>=5?.71:F>=3?.82:F>=2.67||F>=1.97&&F<2.2?.48:.93}function Ct(){je&&!Ue&&(Ue=requestAnimationFrame(ai))}function ai(F){if(Ue=0,!je||!a()||document.body.classList.contains("at-downloads"))return;let ie=i.paperState(),{page:Me,progress:Pe}=ie,ot=f.matches?1:Ce(F-Ge,0,he?350:460);Q=xe(ye,he?0:1,ot),ot<1&&Ct(),ie.arrive=1,ie.amount=.5,de.before(F),S.update(1,F,0,0,!0),w.update(u,1,1,Ct,1,0,Math.max(.705,.515/u.aspect),.012);let Be=Me==="files"?Math.max(1,Pe):Pe,dt=Be-(ht??Be),tt=Qt(ht)*fe((F-yt)/1e3,.001,.052);ht=ht===null||f.matches||Me!=="files"||Math.abs(dt)>1.65?Be:ht+fe(dt,-tt,tt),yt=F,Math.abs(ht-Be)>1e-4&&Ct();let Ot=ke(ht,F,.025,1,ie);if(w.reframe(u,Q),ot<1&&(oe=!1),Zt(F),window.landCabinet(),(Ot||F<Y)&&Ct(),he&&ot===1){let At=he;he=null,At()}}function Gt(F){if(!je||f.matches)return F();he||Le(F)}async function Se(){if(z=null,ne=-1,++U,clearTimeout(E),!a()||!ue||k)return;let F=++Ke;B.hidden=!0,ht=null,We(),je=!0,b=null,de.finishChange(),S.stop(),pe.stop(),he=null,p.classList.remove("leaving"),cancelAnimationFrame(O),O=0;let ie=await G(o());F!==Ke||!a()||(X=o(),S.recolor(X,r(X)),S.show(X),de.set(X,ie),a()==="casting"&&de.loadCasting().then(Ct).catch(console.error),me&&(Q=1,me=!1),Le(null))}function nt(){je&&(he=null,Q=0,Ft=null,++Ke,je=!1,We(),cancelAnimationFrame(Ue),Ue=0,de.endRead(),S.heightLimit.value=999)}function It(F){if(F===5)return i.download();if(F===4)return i.back();if(F===2)return i.navigate("color");if(F===1||F===3)if(a()==="files"){let ie=[0,.5,1,1.3,2.24,3.72,4.55,5.92,6.42,7],Me=i.feed.step;i.feed.seek(F===1?ie.findLast(Pe=>Pe<Me-.02)??0:ie.find(Pe=>Pe>Me+.02)??7)}else p.scrollBy({top:(F===1?-1:1)*p.clientHeight*.65,behavior:f.matches?"instant":"smooth"})}h.addEventListener("wheel",F=>{!je||F.ctrlKey||(F.preventDefault(),p.scrollTop+=F.deltaY*(F.deltaMode===1?18:1))},{passive:!1});let Ft;h.addEventListener("pointerdown",F=>{if(!je||F.button!==0)return;let ie=S.keys.slice(1).map(Pe=>[Pe.id,Pe.hit,Pe.id===2?.31:.22,.2]),Me=i.feed.view.amount>=.82?0:$e(ie,F.clientX,F.clientY);Ft={id:Me,x:F.clientX,y:F.clientY,top:p.scrollTop},h.setPointerCapture(F.pointerId),Me&&S.keys[Me]&&(S.keys[Me].pressed=performance.now(),Y=performance.now()+350,Ct())}),h.addEventListener("pointermove",F=>{if(!je||!Ft)return;let ie=Ft.y-F.clientY;Math.abs(ie)>5&&Math.abs(ie)>Math.abs(F.clientX-Ft.x)&&(Ft.id=0,p.scrollTop=Ft.top+ie)}),h.addEventListener("pointerup",F=>{let ie=F.clientX-Ft?.x,Me=F.clientY-Ft?.y,Pe=Math.abs(ie)>Math.min(110,innerWidth*.22)&&Math.abs(ie)>Math.abs(Me)*1.25?ie<0?4:5:Ft?.id;Ft=null,je&&Pe&&(s.click(),It(Pe))}),h.addEventListener("pointercancel",()=>Ft=null);function it(){if(je)return Ct();if(!(k||a())){if(D==="gallery"){pe.wake();return}ue&&!O&&(O=requestAnimationFrame(en))}}function en(F){if(O=0,D!=="detail"||a()||k||je||document.body.classList.contains("at-downloads"))return;!Oe&&!Fe&&we&&K===1&&!document.hidden?(ce=F-we>38?ce+1:0,(ce>=4||ce>=2&&F-we>110)&&Ee!=="ultra"&&(w.reduceSamples(),Oe=!0)):ce=0;let ie=fe((F-ge)/1e3,.001,.14);ge=F;let Me=f.matches?1:Ce(F-re,0,460),Pe=W<1&&J>=1||W>2&&J<=2||W>=.54&&W<1&&J<.54||W<=3.05&&W>2.73&&J>3.05,ot=b?38:Pe?5.6:W>1.92&&W<3.1?5:W>=3?6.4:11,Be=W,dt=Qt(W),tt=Math.min(ie,.052)*dt*(b?2.2:1);if(W=f.matches||Math.abs(J-W)<.001?J:W+fe((J-W)*(1-Math.exp(-ot*ie)),-tt,tt),(Math.floor(Be)!==Math.floor(W)||[3.64,4.55,5.92,6.42].some(Bt=>Be<Bt!=W<Bt))&&s.click(),_e&&W>=1&&(W=J=_e,_e=0),z){let Bt=F-z.start;Bt>=190&&z.obj&&(X=z.j,i.select(X),S.show(X),de.set(X,z.obj),z.obj=null,We()),Bt>=445&&(z=null)}i.report(W);let Ot=u.aspect,At=Ce(W,6.1,7);w.update(u,1,1,it,1,0,xe(Ys(Ot),ya(Ot,At),Me),Me*(.012+.046*At)),de.before(F),S.update(1,F,0,0,!0,void 0,!1,W<.54?i.band():void 0);let pn=_e&&W<1?ke(_e,F,ie,Me,null,Ce(W,.54,1)):ke(W,F,ie,Me);if(ee.tick(F),z){let Bt=F-z.start;S.scan(X,z.obj?1-Ce(Bt,0,190):Ce(Bt,210,445)),it()}Zt(F),z&&S.scan(X,1),Xe(),window.landCabinet(),we=K===1&&(W!==J||pn)?F:0,(W!==J||Me<1||pn||F<Y)&&it()}function Zt(F){if(oe&&Ne.shot&&!et)try{ve??=$d(d,M,u,w),ve.paint(Ne.shot)}catch(Me){console.warn("Printer cache unavailable",Me),Fe=!0,Oe=!1,We(),w.compose(d,u,M)}else ve?.hide(),w.compose(d,u,M);window.landCabinet();let ie=oe&&Ne.shot?"cached":"live";h.dataset.printer!==ie&&(h.dataset.printer=ie)}function hn(F){D==="gallery"&&pe.exchange(F)}function tn(F){J=fe(F,K>.5?1:0,7),it()}function nn(F){if(a()||k||!ue||(_e&&(J=W=_e,_e=0),K>.5&&(F===1&&J<=1.015||F===3&&J>=6.985)))return;let ie=S.keys[F];if(ie&&(ie.pressed=performance.now(),Y=ie.pressed+320,it()),s.click(),F===90)return i.clearPhoto();if(F===9)return i.upload();if(F===5||F===6)return i.download();if(F!==7){if(D==="gallery"){if(F===4)return Ze.travel(1);if(F===2)return i.openFrame();(F===1||F===3)&&hn((o()+(F===1?-1:1)+15)%15);return}if(K>.5){if(F===4)return T.set(X,Math.max(1,W)),Ze.travel(0);if(F>=30&&F<34)return tn(Ne.seekSpool(F,W));let Me=[1,...t[X].levels.map((Pe,ot)=>1+(ot+1)/r(X).length),2,2.17,2.71,3.12,3.72,4.24,4.55,5,5.46,5.92,6.42,7];return F===1?tn(Me.findLast(Pe=>Pe<J-.015)??1):F===3?tn(Me.find(Pe=>Pe>J+.015)??7):void 0}if(F===4)return i.navigate("front");if(F===2)return i.navigate("gallery");if(F===8)return ne>=0&&(ne=-1,++U),i.addInk();if(F>=10){de.finishChange(),de.choose(F);return}if(F===1||F===3){let Me=((ne<0?z?.j??o():ne)+(F===1?-1:1)+15)%15;ne=Me;let Pe=++U;G(Me).then(ot=>{Pe!==U||D!=="detail"||je||k||(ne=-1,f.matches?(i.select(Me),X=Me,S.show(Me),de.set(Me,ot)):z={start:performance.now(),j:Me,obj:ot},We(),it())}).catch(()=>{ne=-1,i.fail()})}}}i.action=nn;async function Dt(F,ie){let Me=w.beginPan(ie),Pe=[innerWidth,innerHeight];try{ie?(Je(),de.gallery(),S.disc.visible=!1,w.update(u,1,1,it,1,0,Ys(u.aspect),0),u.updateMatrixWorld(),S.update(1,performance.now(),0,0,!0)):ke(W,performance.now(),.016,1),Me.paint(d,u,M,0);let ot,Be=0;for(;;){let dt=await new Promise(requestAnimationFrame);if(C!==F)return;if(innerWidth!==Pe[0]||innerHeight!==Pe[1])break;Be+=Math.min(48,dt-(ot??dt)),ot=dt;let tt=fe(Be/760,0,1);if(Me.paint(d,u,M,tt*tt*tt*(10+tt*(6*tt-15))),window.landCabinet(),tt===1)break}}finally{Me.end()}}async function bt(F){if(K>.5)return Dt(F,!0);let ie=performance.now();for(;C===F;){let Me=await new Promise(requestAnimationFrame);if(C!==F)return;let Pe=1-Ce(Me-ie,0,340),ot=u.aspect,Be=Ce(W,6.1,7);if(w.update(u,1,1,it,1,0,xe(Ys(ot),ya(ot,Be),Pe),Pe*(.012+.046*Be)),de.before(Me),S.update(1,Me,0,0,!0),ke(W,Me,.016,Pe,null,Ce(W,.54,1)*Pe),w.compose(d,u,M),!Pe)break}}async function Hn(F,ie,Me){let Pe=D==="gallery"&&T.get(F)||1,ot=Promise.all([co(),de.backing,dr(F),dr("back")]).catch(()=>null);if(Ne||(Ne=Cc(M,S,i,de.backing,it,dr)),Ne.root.visible=!1,!f.matches)if(D==="gallery")await pe.leave(!0);else{let Be=performance.now();for(;;){let dt=await new Promise(requestAnimationFrame);if(ie!==C)return;let tt=fe((dt-Be)/360,0,1);if(de.before(dt),S.update(1,dt,0,0,!0),ke(0,dt,.016,1),de.releaseFrame(tt),w.compose(d,u,M),tt===1)break}}await ot,ie===C&&(pe.stop(),X=F,D="detail",ue=!0,S.show(F),de.set(F,Me),S.update(1,performance.now(),0,0,!0),J=W=Pe,f.matches||await Dt(ie,!1),ie===C&&(k=!1,ge=performance.now(),re=ge-500,i.report(W),a()?Se():i.navigate("files",W===1?0:W)))}async function sn(F,ie,Me){ee.finish(),N(!1),B.hidden=!0,z=null,_e=0,ne=-1,++U,clearTimeout(E);let Pe=Me==="covered";me=Pe&&F==="detail";let ot=!Pe&&!je&&ue&&F==="detail"&&i.position()===1&&!!Me&&K<.5;nt(),We();let Be=++C;cancelAnimationFrame(O),O=0,b=null,k=!0,de.finishChange(),S.stop(),ot||pe.stop(),S.heightLimit.value=999;try{let dt=!D&&F==="gallery"&&!a()&&!i.overview(),tt=dt?null:await G(ie);if(Be!==C)return;if(ot)return await Hn(ie,Be,tt);if(!Pe&&D==="detail"&&(Me==="detail"||K>.5)&&F==="gallery"&&ie===X&&!f.matches&&(await bt(Be),Be!==C)||(Je(),j(),X=ie,t.forEach((Ot,At)=>S.recolor(At,r(At))),dt||S.show(ie),S.tint(0),S.disc.visible=!dt,de.gallery(),F==="detail"&&D==="gallery"&&Me==="gallery"&&(pe.start(ie,!0,!0),await pe.leave(),Be!==C)))return;if(D=F,ue=!0,k=!1,D==="gallery"){if(!dt&&(await pe.load(ie),Be!==C))return;de.gallery(),i.restoreCaption(),pe.start(ie,Me!=="detail",Pe||!Me||Me==="gallery"),a()&&Se(),i.overview()?He(!0,ie):Te(ie);return}J=i.position(),Pe&&J===1&&(J=T.get(ie)||1),Me==="gallery"&&J===1&&(_e=T.get(ie)||0),W=Me==="gallery"&&J===1&&!f.matches?0:J,de.set(ie,tt),ge=performance.now(),re=ge,await de.backing,Be===C&&(a()?Se():J>=1?i.navigate("files",J===1?0:J):it())}catch(dt){console.error(dt),i.fail()}}function mn(){let F=je;if(nt(),F&&D==="detail"&&l()==="detail"&&X===o()){t.forEach((ie,Me)=>S.recolor(Me,r(Me))),W=J=i.position(),ge=performance.now(),re=ge-500,G(X).then(ie=>{!je&&D==="detail"&&(de.set(X,ie),it())});return}if(F){sn(l(),o(),"");return}t.forEach((ie,Me)=>S.recolor(Me,r(Me))),S.translate(i.lang()),it()}h.onpointerleave=()=>de.hover(-1),h.onpointerdown=F=>{if(de.hover(-1),b||F.button!==0||D!=="detail"||a()||k)return;_e&&(J=W=_e,_e=0);let ie=S.keys.slice(1).map(Pe=>[Pe.id,Pe.hit,.207,.191]),Me=q?.id===F.pointerId?30+q.n:$e([...ie,...de.hitList()],F.clientX,F.clientY);b={pointer:F.pointerId,x:F.clientX,y:F.clientY,id:Me,crop:i.crop(),start:W,spin:de.choice,angle:de.angle},h.setPointerCapture(F.pointerId),J=W,S.keys[Me]&&Me&&(S.keys[Me].held=!0,it())},h.onpointermove=F=>{let ie=b;if(!ie&&F.pointerType==="mouse"&&D==="detail"&&!k&&!je){let ot=$e(de.hitList(),F.clientX,F.clientY);h.style.cursor=ot?"pointer":"grab",de.hover(ot>=100?ot-100:-1)}if(!ie||F.pointerId!==ie.pointer)return;let Me=F.clientX-ie.x,Pe=ie.y-F.clientY;!ie.axis&&Math.hypot(Me,Pe)>6&&(ie.axis=Math.abs(Me)>Math.abs(Pe)?"x":"y"),ie.axis&&(S.keys[ie.id]&&(S.keys[ie.id].held=!1),ie.axis==="y"&&ie.start>=1?tn(ie.start+Pe/fe(innerHeight*.29,128,270)):de.drawer&&ie.id>=100?de.spin(ie.spin-Me/Math.min(102,innerWidth*.14)):de.turn(ie.angle+Me*.009))};function rn(F){if(!b||F.pointerId!==b.pointer)return;let ie=b;if(b=null,S.keys[ie.id]&&(S.keys[ie.id].held=!1),ie.axis==="y"&&ie.id>=100&&ie.y-F.clientY<-54&&W<.55){i.navigate("gallery");return}if(!ie.axis&&F.type==="pointerup"&&(ie.id?nn(ie.id):W<.54&&i.navigate("gallery")),ie.axis==="x"&&K>.5&&F.type==="pointerup"&&Math.abs(F.clientX-ie.x)>Math.min(110,innerWidth*.22))return nn(F.clientX<ie.x?4:5);ie.axis==="x"&&(de.spin(Math.round(de.choice)),de.turn(0)),ie.axis==="y"&&(J<1||Math.abs(Math.round(J)-J)<.065)&&tn(Math.round(J)),it()}h.onpointerup=h.onpointercancel=h.onlostpointercapture=rn;let E;h.addEventListener("wheel",F=>{if(!(k||F.ctrlKey||a()||D!=="detail")){if(_e&&(J=W=_e,_e=0),F.preventDefault(),de.hover(-1),J<1){de.drawer&&de.spin(de.choice+(Math.abs(F.deltaX)>Math.abs(F.deltaY)?F.deltaX:F.deltaY)/92);return}tn(J+fe(F.deltaY*(F.deltaMode===1?17:F.deltaMode===2?innerHeight:1)/fe(innerHeight*.57,320,610),-.32,.32)),clearTimeout(E),J<1&&(E=setTimeout(()=>{!b&&!je&&D==="detail"&&J<1&&tn(Math.round(J))},155))}},{passive:!1}),window.addEventListener("resize",()=>{We(),j(),it()}),h.addEventListener("webglcontextlost",i.fail),l()==="gallery"&&!a()&&!i.overview()?G(X).catch(()=>{}):(await G(X),S.show(X)),j();function $(F){F&&(t.forEach((ie,Me)=>S.recolor(Me,r(Me),D==="gallery"?"fade":!1)),D==="detail"&&K<.5&&ue&&de.refreshInks(),We()),D==="gallery"&&ue&&de.gallery(),S.translate(i.lang()),w.invalidate?.(),je?Ct():it()}let me=!1,se,ae,Ze=Wd({api:i,scene:M,cam:u,film:w,gpu:d,m:S,ring:pe,tiles:Z,reduced:f,resize:j,wake:it,freeze(){ve?.hide(),We(),ae=null,K>.5&&(S.update(1,performance.now(),0,0,!0,null,!0),de.gallery(),S.rig.rotation.y=-(.29+.095*Ce(u.aspect,.83,1.65)),S.disc.visible=!pe.exhibit),w.arrive(u,performance.now(),!0)},resume(){Ne&&(Ne.root.position.x=5.9,Ne.root.visible=K>.5),S.rig.visible=K<.5,w.traverse(K)},printer(F,ie,Me=!1){let Pe=o();if(Ne||(Ne=Cc(M,S,i,de.backing,it,dr)),Me)return null;if(!S.models.has(Pe)||!Ne.ready)return se!==Pe&&(se=Pe,Promise.all([co(),de.backing,G(Pe)]).then(()=>{se=null,ie()}).catch(dt=>{console.error(dt),i.fail()})),null;let ot=je?ht??Math.max(1,i.feed.step):T.get(Pe)||1,Be=[Pe,ot,u.aspect].join("/");return ae!==Be&&(Ne.root.position.x=5.9,Ne.update(Pe,ot,F,f.matches,u.aspect<1.25,!0,de.backTarget,!1,0,je?i.feed.step:ot),ae=Be),Ne.root}}),Ie=M.children.filter(F=>F.isLight&&F!==R),be=Ie.map(F=>F.intensity),qe=Number(i.night()),et=0;function ft(F){qe=F,w.lighting(F),M.environmentIntensity=.75-.24*F,Ie.forEach((ie,Me)=>{ie.intensity=be[Me]*(1-F*(Me===2?.04:.32))}),R.intensity=.31+.1*F}function pt(){We(),Ze.redrawTable(),it()}function st(F){cancelAnimationFrame(et);let ie=qe,Me=performance.now();function Pe(ot){let Be=f.matches?1:Ce(ot-Me,0,600);ft(xe(ie,Number(F),Be)),Be<1?et=requestAnimationFrame(Pe):et=0,pt()}Pe(Me)}return ft(qe),w.onWall(pt),{...Ze,setSky:st,wake:it,bookmark(F){W=J=Math.max(1,F),T.set(X,W)},preferences:$,expose:P,stopFilm:ee.finish,previewInk:de.previewInk,refreshInks:de.refreshInks,read:Se,retractPaper:Gt,refreshPaper:Ct,isReading:()=>je,place:sn,action:nn,resume:mn,arrange:He,get columns(){return pe.columns},resetView(){J=W=0,de.turn(0),it()},translate:S.translate,paint:Ct,light(F){w.invalidate?.(),R.color.set(F),it()},photos:L}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
