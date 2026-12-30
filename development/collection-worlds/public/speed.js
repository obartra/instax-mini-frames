(()=>{var Fu=0,Yc=1,Bu=2;var Uo=1,zu=2,Dr=3,As=0,kn=1,Vn=2,Js=0,Nr=1,ti=2,Zc=3,Jc=4,ku=5;var Ks=100,Gu=101,Hu=102,Vu=103,Wu=104,Xu=200,qu=201,Yu=202,Zu=203,Kc=204,$c=205,Ju=206,Ku=207,$u=208,Qu=209,ju=210,ef=211,tf=212,nf=213,sf=214,Da=0,Na=1,Ua=2,_r=3,Oa=4,Fa=5,Ba=6,za=7,Qc=0,rf=1,of=2,Li=0,jc=1,eh=2,th=3,nh=4,ih=5,sh=6,rh=7;var oh=300,$s=301,Ur=302,Es=303,dl=304,vr=1e3,Ri=1001,ka=1002,yn=1003,af=1004;var Oo=1005;var zn=1006,pl=1007;var ni=1008;var Wn=1009,ah=1010,lh=1011,Or=1012,ml=1013,bi=1014,Ti=1015,ii=1016,gl=1017,xl=1018,Qs=1020,ch=35902,hh=35899,uh=1021,fh=1022,si=1023,Ji=1026,es=1027,dh=1028,_l=1029,Cs=1030,vl=1031;var yl=1033,Fo=33776,Bo=33777,zo=33778,ko=33779,Ml=35840,Sl=35841,bl=35842,Tl=35843,wl=36196,Al=37492,El=37496,Cl=37488,Rl=37489,Go=37490,Il=37491,Pl=37808,Ll=37809,Dl=37810,Nl=37811,Ul=37812,Ol=37813,Fl=37814,Bl=37815,zl=37816,kl=37817,Gl=37818,Hl=37819,Vl=37820,Wl=37821,Xl=36492,ql=36494,Yl=36495,Zl=36283,Jl=36284,Ho=36285,Kl=36286;var ao=2300,Ga=2301,Ia=2302,Oc=2303,Fc=2400,Bc=2401,zc=2402;var lf=3200;var $l=0,cf=1,ts="",kt="srgb",lo="srgb-linear",co="linear",Ut="srgb";var Pa=7680;var hf=519,uf=512,ff=513,df=514,ph=515,pf=516,mf=517,mh=518,gh=519,xh=35044,Vo=35048;var _h="300 es",hi=2e3,yr=2001;function Hd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Vd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gf(){let i=Mr("canvas");return i.style.display="block",i}var tu={},Sr=null;function ho(...i){let e="THREE."+i.shift();Sr?Sr("log",e,...i):console.log(e,...i)}function xf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ot(...i){i=xf(i);let e="THREE."+i.shift();if(Sr)Sr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ht(...i){i=xf(i);let e="THREE."+i.shift();if(Sr)Sr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Gs(...i){let e=i.join(" ");e in tu||(tu[e]=!0,ot(...i))}function _f(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var vf={[Da]:Da,[Ua]:Ba,[Oa]:Oa,[_r]:Fa,[Na]:Na,[Ba]:Ua,[za]:za,[Fa]:_r},Pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nu=1234567,io=Math.PI/180,br=180/Math.PI;function ns(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function _t(i,e,t){return Math.max(e,Math.min(t,i))}function vh(i,e){return(i%e+e)%e}function Wd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Xd(i,e,t){return i!==e?(t-i)/(e-i):0}function so(i,e,t){return(1-t)*i+t*e}function qd(i,e,t,n){return so(i,e,1-Math.exp(-t*n))}function Yd(i,e=1){return e-Math.abs(vh(i,e*2)-e)}function Zd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Jd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Kd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function $d(i,e){return i+Math.random()*(e-i)}function Qd(i){return i*(.5-Math.random())}function jd(i){i!==void 0&&(nu=i);let e=nu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ep(i){return i*io}function tp(i){return i*br}function np(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ip(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function yh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function sp(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),p=o((e-n)/2),u=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*d,l*p,a*c);break;case"YZY":i.set(l*p,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*p,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*u,a*c);break;case"YXY":i.set(l*u,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*u,a*h,a*c);break;default:ot("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ql(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mh(i,e){if(e.constructor===Float32Array)return i;let t=Ql(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Sh(i,e){if(e.constructor===Float32Array)return i;let t=Ql(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var on={DEG2RAD:io,RAD2DEG:br,generateUUID:ns,clamp:_t,euclideanModulo:vh,mapLinear:Wd,inverseLerp:Xd,lerp:so,damp:qd,pingpong:Yd,smoothstep:Zd,smootherstep:Jd,randInt:Kd,randFloat:$d,randFloatSpread:Qd,seededRandom:jd,degToRad:ep,radToDeg:tp,isPowerOfTwo:np,ceilPowerOfTwo:ip,floorPowerOfTwo:yh,setQuaternionFromProperEuler:sp,normalize:Sh,denormalize:Mh},Oe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],p=r[o+0],u=r[o+1],g=r[o+2],_=r[o+3];if(d!==_||l!==p||c!==u||h!==g){let m=l*p+c*u+h*g+d*_;m<0&&(p=-p,u=-u,g=-g,_=-_,m=-m);let f=1-a;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);f=Math.sin(f*v)/S,a=Math.sin(a*v)/S,l=l*f+p*a,c=c*f+u*a,h=h*f+g*a,d=d*f+_*a}else{l=l*f+p*a,c=c*f+u*a,h=h*f+g*a,d=d*f+_*a;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],p=r[o+1],u=r[o+2],g=r[o+3];return e[t]=a*g+h*d+l*u-c*p,e[t+1]=l*g+h*p+c*d-a*u,e[t+2]=c*g+h*u+a*p-l*d,e[t+3]=h*g-a*d-l*p-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),p=l(n/2),u=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*h*d+c*u*g,this._y=c*u*d-p*h*g,this._z=c*h*g+p*u*d,this._w=c*h*d-p*u*g;break;case"YXZ":this._x=p*h*d+c*u*g,this._y=c*u*d-p*h*g,this._z=c*h*g-p*u*d,this._w=c*h*d+p*u*g;break;case"ZXY":this._x=p*h*d-c*u*g,this._y=c*u*d+p*h*g,this._z=c*h*g+p*u*d,this._w=c*h*d-p*u*g;break;case"ZYX":this._x=p*h*d-c*u*g,this._y=c*u*d+p*h*g,this._z=c*h*g-p*u*d,this._w=c*h*d+p*u*g;break;case"YZX":this._x=p*h*d+c*u*g,this._y=c*u*d+p*h*g,this._z=c*h*g-p*u*d,this._w=c*h*d-p*u*g;break;case"XZY":this._x=p*h*d-c*u*g,this._y=c*u*d-p*h*g,this._z=c*h*g+p*u*d,this._w=c*h*d+p*u*g;break;default:ot("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],p=n+a+d;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>d){let u=2*Math.sqrt(1+n-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-n-d);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(iu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(iu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fc.copy(this).projectOnVector(e),this.sub(fc)}reflect(e){return this.sub(fc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fc=new V,iu=new Hn,ft=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],p=n[2],u=n[5],g=n[8],_=s[0],m=s[3],f=s[6],v=s[1],S=s[4],M=s[7],E=s[2],A=s[5],x=s[8];return r[0]=o*_+a*v+l*E,r[3]=o*m+a*S+l*A,r[6]=o*f+a*M+l*x,r[1]=c*_+h*v+d*E,r[4]=c*m+h*S+d*A,r[7]=c*f+h*M+d*x,r[2]=p*_+u*v+g*E,r[5]=p*m+u*S+g*A,r[8]=p*f+u*M+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,p=a*l-h*r,u=c*r-o*l,g=t*d+n*p+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(s*c-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=p*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=u*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Gs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dc.makeScale(e,t)),this}rotate(e){return Gs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dc.makeRotation(-e)),this}translate(e,t){return Gs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dc=new ft,su=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rp(){let i={enabled:!0,workingColorSpace:lo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ut&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ut&&(s.r=xr(s.r),s.g=xr(s.g),s.b=xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ts?co:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[lo]:{primaries:e,whitePoint:n,transfer:co,toXYZ:su,fromXYZ:ru,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:Ut,toXYZ:su,fromXYZ:ru,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),i}var wt=rp();function Zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ir,Ha=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ir===void 0&&(ir=Mr("canvas")),ir.width=e.width,ir.height=e.height;let s=ir.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ir}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Mr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zi(t[n]/255)*255):t[n]=Zi(t[n]);return{data:t,width:e.width,height:e.height}}else return ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},op=0,Tr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(pc(s[o].image)):r.push(pc(s[o]))}else r=pc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function pc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ha.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ot("Texture: Unable to serialize Texture."),{})}var ap=0,mc=new V,Ln=class i extends Pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ri,s=Ri,r=zn,o=ni,a=si,l=Wn,c=i.DEFAULT_ANISOTROPY,h=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=ns(),this.name="",this.source=new Tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mc).x}get height(){return this.source.getSize(mc).y}get depth(){return this.source.getSize(mc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ot(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ot(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==oh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vr:e.x=e.x-Math.floor(e.x);break;case Ri:e.x=e.x<0?0:1;break;case ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vr:e.y=e.y-Math.floor(e.y);break;case Ri:e.y=e.y<0?0:1;break;case ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=oh;Ln.DEFAULT_ANISOTROPY=1;var Bt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],p=l[1],u=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(h-p)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,M=(u+1)/2,E=(f+1)/2,A=(h+p)/4,x=(d+_)/4,C=(g+m)/4;return S>M&&S>E?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=A/n,r=x/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=A/s,r=C/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=C/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(p-h)*(p-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-_)/v,this.z=(p-h)/v,this.w=Math.acos((c+u+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Va=class extends Pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ln({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Tr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends Va{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},uo=class extends Ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wa=class extends Ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Vt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,d,p,u,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,d,p,u,g,_,m)}set(e,t,n,s,r,o,a,l,c,h,d,p,u,g,_,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=p,f[3]=u,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/sr.setFromMatrixColumn(e,0).length(),r=1/sr.setFromMatrixColumn(e,1).length(),o=1/sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let p=o*h,u=o*d,g=a*h,_=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=u+g*c,t[5]=p-_*c,t[9]=-a*l,t[2]=_-p*c,t[6]=g+u*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*h,u=l*d,g=c*h,_=c*d;t[0]=p+_*a,t[4]=g*a-u,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=u*a-g,t[6]=_+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*h,u=l*d,g=c*h,_=c*d;t[0]=p-_*a,t[4]=-o*d,t[8]=g+u*a,t[1]=u+g*a,t[5]=o*h,t[9]=_-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*h,u=o*d,g=a*h,_=a*d;t[0]=l*h,t[4]=g*c-u,t[8]=p*c+_,t[1]=l*d,t[5]=_*c+p,t[9]=u*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,u=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-p*d,t[8]=g*d+u,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=u*d+g,t[10]=p-_*d}else if(e.order==="XZY"){let p=o*l,u=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=p*d+_,t[5]=o*h,t[9]=u*d-g,t[2]=g*d-u,t[6]=a*h,t[10]=_*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lp,e,cp)}lookAt(e,t,n){let s=this.elements;return Jn.subVectors(e,t),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),as.crossVectors(n,Jn),as.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),as.crossVectors(n,Jn)),as.normalize(),oa.crossVectors(Jn,as),s[0]=as.x,s[4]=oa.x,s[8]=Jn.x,s[1]=as.y,s[5]=oa.y,s[9]=Jn.y,s[2]=as.z,s[6]=oa.z,s[10]=Jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],p=n[9],u=n[13],g=n[2],_=n[6],m=n[10],f=n[14],v=n[3],S=n[7],M=n[11],E=n[15],A=s[0],x=s[4],C=s[8],O=s[12],I=s[1],T=s[5],L=s[9],z=s[13],R=s[2],q=s[6],H=s[10],Z=s[14],ne=s[3],B=s[7],W=s[11],ee=s[15];return r[0]=o*A+a*I+l*R+c*ne,r[4]=o*x+a*T+l*q+c*B,r[8]=o*C+a*L+l*H+c*W,r[12]=o*O+a*z+l*Z+c*ee,r[1]=h*A+d*I+p*R+u*ne,r[5]=h*x+d*T+p*q+u*B,r[9]=h*C+d*L+p*H+u*W,r[13]=h*O+d*z+p*Z+u*ee,r[2]=g*A+_*I+m*R+f*ne,r[6]=g*x+_*T+m*q+f*B,r[10]=g*C+_*L+m*H+f*W,r[14]=g*O+_*z+m*Z+f*ee,r[3]=v*A+S*I+M*R+E*ne,r[7]=v*x+S*T+M*q+E*B,r[11]=v*C+S*L+M*H+E*W,r[15]=v*O+S*z+M*Z+E*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],p=e[10],u=e[14],g=e[3],_=e[7],m=e[11],f=e[15],v=l*u-c*p,S=a*u-c*d,M=a*p-l*d,E=o*u-c*h,A=o*p-l*h,x=o*d-a*h;return t*(_*v-m*S+f*M)-n*(g*v-m*E+f*A)+s*(g*S-_*E+f*x)-r*(g*M-_*A+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],p=e[10],u=e[11],g=e[12],_=e[13],m=e[14],f=e[15],v=t*a-n*o,S=t*l-s*o,M=t*c-r*o,E=n*l-s*a,A=n*c-r*a,x=s*c-r*l,C=h*_-d*g,O=h*m-p*g,I=h*f-u*g,T=d*m-p*_,L=d*f-u*_,z=p*f-u*m,R=v*z-S*L+M*T+E*I-A*O+x*C;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/R;return e[0]=(a*z-l*L+c*T)*q,e[1]=(s*L-n*z-r*T)*q,e[2]=(_*x-m*A+f*E)*q,e[3]=(p*A-d*x-u*E)*q,e[4]=(l*I-o*z-c*O)*q,e[5]=(t*z-s*I+r*O)*q,e[6]=(m*M-g*x-f*S)*q,e[7]=(h*x-p*M+u*S)*q,e[8]=(o*L-a*I+c*C)*q,e[9]=(n*I-t*L-r*C)*q,e[10]=(g*A-_*M+f*v)*q,e[11]=(d*M-h*A-u*v)*q,e[12]=(a*O-o*T-l*C)*q,e[13]=(t*T-n*O+s*C)*q,e[14]=(_*S-g*E-m*v)*q,e[15]=(h*E-d*S+p*v)*q,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,p=r*c,u=r*h,g=r*d,_=o*h,m=o*d,f=a*d,v=l*c,S=l*h,M=l*d,E=n.x,A=n.y,x=n.z;return s[0]=(1-(_+f))*E,s[1]=(u+M)*E,s[2]=(g-S)*E,s[3]=0,s[4]=(u-M)*A,s[5]=(1-(p+f))*A,s[6]=(m+v)*A,s[7]=0,s[8]=(g+S)*x,s[9]=(m-v)*x,s[10]=(1-(p+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=sr.set(s[0],s[1],s[2]).length(),a=sr.set(s[4],s[5],s[6]).length(),l=sr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),xi.copy(this);let c=1/o,h=1/a,d=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=d,xi.elements[9]*=d,xi.elements[10]*=d,t.setFromRotationMatrix(xi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=hi,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),p=(t+e)/(t-e),u=(n+s)/(n-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===hi)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===yr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=hi,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),p=-(t+e)/(t-e),u=-(n+s)/(n-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===hi)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===yr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},sr=new V,xi=new Vt,lp=new V(0,0,0),cp=new V(1,1,1),as=new V,oa=new V,Jn=new V,ou=new Vt,au=new Hn,yi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],p=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(_t(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(_t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ou.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ou,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return au.setFromEuler(this),this.setFromQuaternion(au,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var fo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hp=0,lu=new V,rr=new Hn,Hi=new Vt,aa=new V,$r=new V,up=new V,fp=new Hn,cu=new V(1,0,0),hu=new V(0,1,0),uu=new V(0,0,1),fu={type:"added"},dp={type:"removed"},or={type:"childadded",child:null},gc={type:"childremoved",child:null},wn=class i extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new yi,n=new Hn,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Vt},normalMatrix:{value:new ft}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.multiply(rr),this}rotateOnWorldAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.premultiply(rr),this}rotateX(e){return this.rotateOnAxis(cu,e)}rotateY(e){return this.rotateOnAxis(hu,e)}rotateZ(e){return this.rotateOnAxis(uu,e)}translateOnAxis(e,t){return lu.copy(e).applyQuaternion(this.quaternion),this.position.add(lu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cu,e)}translateY(e){return this.translateOnAxis(hu,e)}translateZ(e){return this.translateOnAxis(uu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?aa.copy(e):aa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt($r,aa,this.up):Hi.lookAt(aa,$r,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),rr.setFromRotationMatrix(Hi),this.quaternion.premultiply(rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fu),or.child=e,this.dispatchEvent(or),or.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dp),gc.child=e,this.dispatchEvent(gc),gc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fu),or.child=e,this.dispatchEvent(or),or.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,e,up),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,fp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),p=o(e.skeletons),u=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};wn.DEFAULT_UP=new V(0,1,0);wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var rn=class extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},pp={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=h.position.distanceTo(d.position),u=.02,g=.005;c.inputState.pinching&&p>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new rn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},la={h:0,s:0,l:0};function xc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var rt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=wt.workingColorSpace){if(e=vh(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=xc(o,r,e+1/3),this.g=xc(o,r,e),this.b=xc(o,r,e-1/3)}return wt.colorSpaceToWorking(this,s),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&ot("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ot("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ot("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let n=yf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ot("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return wt.workingToColorSpace(In.copy(this),e),Math.round(_t(In.r*255,0,255))*65536+Math.round(_t(In.g*255,0,255))*256+Math.round(_t(In.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(In.copy(this),t);let n=In.r,s=In.g,r=In.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=kt){wt.workingToColorSpace(In.copy(this),e);let t=In.r,n=In.g,s=In.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ls),this.setHSL(ls.h+e,ls.s+t,ls.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ls),e.getHSL(la);let n=so(ls.h,la.h,t),s=so(ls.s,la.s,t),r=so(ls.l,la.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new rt;rt.NAMES=yf;var $n=class extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new V,Vi=new V,_c=new V,Wi=new V,ar=new V,lr=new V,du=new V,vc=new V,yc=new V,Mc=new V,Sc=new Bt,bc=new Bt,Tc=new Bt,fs=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_i.subVectors(e,t),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_i.subVectors(s,t),Vi.subVectors(n,t),_c.subVectors(e,t);let o=_i.dot(_i),a=_i.dot(Vi),l=_i.dot(_c),c=Vi.dot(Vi),h=Vi.dot(_c),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let p=1/d,u=(c*l-a*h)*p,g=(o*h-a*l)*p;return r.set(1-u-g,g,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wi.x),l.addScaledVector(o,Wi.y),l.addScaledVector(a,Wi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Sc.setScalar(0),bc.setScalar(0),Tc.setScalar(0),Sc.fromBufferAttribute(e,t),bc.fromBufferAttribute(e,n),Tc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Sc,r.x),o.addScaledVector(bc,r.y),o.addScaledVector(Tc,r.z),o}static isFrontFacing(e,t,n,s){return _i.subVectors(n,t),Vi.subVectors(e,t),_i.cross(Vi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),_i.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ar.subVectors(s,n),lr.subVectors(r,n),vc.subVectors(e,n);let l=ar.dot(vc),c=lr.dot(vc);if(l<=0&&c<=0)return t.copy(n);yc.subVectors(e,s);let h=ar.dot(yc),d=lr.dot(yc);if(h>=0&&d<=h)return t.copy(s);let p=l*d-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(ar,o);Mc.subVectors(e,r);let u=ar.dot(Mc),g=lr.dot(Mc);if(g>=0&&u<=g)return t.copy(r);let _=u*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(lr,a);let m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return du.subVectors(r,s),a=(d-h)/(d-h+(u-g)),t.copy(s).addScaledVector(du,a);let f=1/(m+_+p);return o=_*f,a=p*f,t.copy(n).addScaledVector(ar,o).addScaledVector(lr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ds=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vi):vi.fromBufferAttribute(r,o),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qr),ha.subVectors(this.max,Qr),cr.subVectors(e.a,Qr),hr.subVectors(e.b,Qr),ur.subVectors(e.c,Qr),cs.subVectors(hr,cr),hs.subVectors(ur,hr),Fs.subVectors(cr,ur);let t=[0,-cs.z,cs.y,0,-hs.z,hs.y,0,-Fs.z,Fs.y,cs.z,0,-cs.x,hs.z,0,-hs.x,Fs.z,0,-Fs.x,-cs.y,cs.x,0,-hs.y,hs.x,0,-Fs.y,Fs.x,0];return!wc(t,cr,hr,ur,ha)||(t=[1,0,0,0,1,0,0,0,1],!wc(t,cr,hr,ur,ha))?!1:(ua.crossVectors(cs,hs),t=[ua.x,ua.y,ua.z],wc(t,cr,hr,ur,ha))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xi=[new V,new V,new V,new V,new V,new V,new V,new V],vi=new V,ca=new ds,cr=new V,hr=new V,ur=new V,cs=new V,hs=new V,Fs=new V,Qr=new V,ha=new V,ua=new V,Bs=new V;function wc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Bs.fromArray(i,r);let a=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),l=e.dot(Bs),c=t.dot(Bs),h=n.dot(Bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Yi=mp();function mp(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function gp(i){Math.abs(i)>65504&&ot("DataUtils.toHalfFloat(): Value out of range."),i=_t(i,-65504,65504),Yi.floatView[0]=i;let e=Yi.uint32View[0],t=e>>23&511;return Yi.baseTable[t]+((e&8388607)>>Yi.shiftTable[t])}function xp(i){let e=i>>10;return Yi.uint32View[0]=Yi.mantissaTable[Yi.offsetTable[e]+(i&1023)]+Yi.exponentTable[e],Yi.floatView[0]}var po=class{static toHalfFloat(e){return gp(e)}static fromHalfFloat(e){return xp(e)}},un=new V,fa=new Oe,_p=0,Wt=class extends Pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_p++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xh,this.updateRanges=[],this.gpuType=Ti,this.version=0,this._normalizationScale=e!==void 0?Ql(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fa.fromBufferAttribute(this,t),fa.applyMatrix3(e),this.setXY(t,fa.x,fa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Mh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Sh(e,this.array)}};var mo=class extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var go=class extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var bt=class extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},vp=new ds,jr=new V,Ac=new V,Hs=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):vp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jr.subVectors(e,this.center);let t=jr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(jr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jr.copy(e.center).add(Ac)),this.expandByPoint(jr.copy(e.center).sub(Ac))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yp=0,ci=new Vt,Ec=new wn,fr=new V,Kn=new ds,eo=new ds,vn=new V,Ot=class i extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hd(e)?go:mo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ft().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,t,n){return ci.makeTranslation(e,t,n),this.applyMatrix4(ci),this}scale(e,t,n){return ci.makeScale(e,t,n),this.applyMatrix4(ci),this}lookAt(e){return Ec.lookAt(e),Ec.updateMatrix(),this.applyMatrix4(Ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new bt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ds);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];eo.setFromBufferAttribute(a),this.morphTargetsRelative?(vn.addVectors(Kn.min,eo.min),Kn.expandByPoint(vn),vn.addVectors(Kn.max,eo.max),Kn.expandByPoint(vn)):(Kn.expandByPoint(eo.min),Kn.expandByPoint(eo.max))}Kn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)vn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)vn.fromBufferAttribute(a,c),l&&(fr.fromBufferAttribute(e,c),vn.add(fr)),s=Math.max(s,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Wt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let O=0;O<n.count;O++)a[O]=new V,l[O]=new V;let h=new V,d=new V,p=new V,u=new Oe,g=new Oe,_=new Oe,m=new V,f=new V;function v(O,I,T){c[O]=c[I]=c[T]=1,h.fromBufferAttribute(n,O),d.fromBufferAttribute(n,I),p.fromBufferAttribute(n,T),u.fromBufferAttribute(r,O),g.fromBufferAttribute(r,I),_.fromBufferAttribute(r,T),d.sub(h),p.sub(h),g.sub(u),_.sub(u);let L=1/(g.x*_.y-_.x*g.y);isFinite(L)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(p,-g.y).multiplyScalar(L),f.copy(p).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(L),a[O].add(m),a[I].add(m),a[T].add(m),l[O].add(f),l[I].add(f),l[T].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let O=0,I=S.length;O<I;++O){let T=S[O],L=T.start,z=T.count;for(let R=L,q=L+z;R<q;R+=3)v(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let M=new V,E=new V,A=new V,x=new V;function C(O){A.fromBufferAttribute(s,O),x.copy(A);let I=a[O];M.copy(I),M.sub(A.multiplyScalar(A.dot(I))).normalize(),E.crossVectors(x,I);let L=E.dot(l[O])<0?-1:1;o.setXYZW(O,M.x,M.y,M.z,L)}for(let O=0,I=n.count;O<I;++O)c[O]&&C(O);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,d=new V;if(e)for(let p=0,u=e.count;p<u;p+=3){let g=e.getX(p+0),_=e.getX(p+1),m=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,u=t.count;p<u;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,p=new c.constructor(l.length*h),u=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?u=l[_]*a.data.stride+a.offset:u=l[_]*h;for(let f=0;f<h;f++)p[g++]=c[u++]}return new Wt(p,h,d)}if(this.index===null)return ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let p=c[h],u=e(p,n);l.push(u)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,p=c.length;d<p;d++){let u=c[d];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let p=0,u=d.length;p<u;p++)h.push(d[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=xh,this.updateRanges=[],this.version=0,this.uuid=ns()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function pu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ns()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Fn=new V,ps=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Ql(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ho("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ho("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Mh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Sh(e,this.data.array)}},Cc=new V,Mp=new V,Sp=new ft,Bn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Cc.subVectors(n,t).cross(Mp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Cc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sp.getNormalMatrix(e),s=this.coplanarPoint(Cc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},bp=0,Ki=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=Nr,this.side=As,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kc,this.blendDst=$c,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pa,this.stencilZFail=Pa,this.stencilZPass=Pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ot(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ot(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Bn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Oe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var qi=new V,Rc=new V,da=new V,pa=new V,xo=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Rc.copy(e).add(t).multiplyScalar(.5),da.copy(t).sub(e).normalize(),pa.copy(this.origin).sub(Rc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(da),a=pa.dot(this.direction),l=-pa.dot(da),c=pa.lengthSq(),h=Math.abs(1-o*o),d,p,u,g;if(h>0)if(d=o*l-a,p=o*a-l,g=r*h,d>=0)if(p>=-g)if(p<=g){let _=1/h;d*=_,p*=_,u=d*(d+o*p+2*a)+p*(o*d+p+2*l)+c}else p=r,d=Math.max(0,-(o*p+a)),u=-d*d+p*(p+2*l)+c;else p=-r,d=Math.max(0,-(o*p+a)),u=-d*d+p*(p+2*l)+c;else p<=-g?(d=Math.max(0,-(-o*r+a)),p=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+p*(p+2*l)+c):p<=g?(d=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(d=Math.max(0,-(o*r+a)),p=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+p*(p+2*l)+c);else p=o>0?-r:r,d=Math.max(0,-(o*p+a)),u=-d*d+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Rc).addScaledVector(da,p),u}intersectSphere(e,t){if(e.radius<0)return null;qi.subVectors(e.center,this.origin);let n=qi.dot(this.direction),s=qi.dot(qi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-p.z)*d,l=(e.max.z-p.z)*d):(a=(e.max.z-p.z)*d,l=(e.min.z-p.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,p=e.y-o.y,u=e.z-o.z,g=t.x-o.x,_=t.y-o.y,m=t.z-o.z,f=n.x-o.x,v=n.y-o.y,S=n.z-o.z,M=Math.abs(l),E=Math.abs(c),A=Math.abs(h),x,C,O,I,T,L,z,R,q,H,Z,ne;if(M>=E&&M>=A?(O=l,L=d,q=g,ne=f,l>=0?(x=c,C=h,I=p,T=u,z=_,R=m,H=v,Z=S):(x=h,C=c,I=u,T=p,z=m,R=_,H=S,Z=v)):E>=A?(O=c,L=p,q=_,ne=v,c>=0?(x=h,C=l,I=u,T=d,z=m,R=g,H=S,Z=f):(x=l,C=h,I=d,T=u,z=g,R=m,H=f,Z=S)):(O=h,L=u,q=m,ne=S,h>=0?(x=l,C=c,I=d,T=p,z=g,R=_,H=f,Z=v):(x=c,C=l,I=p,T=d,z=_,R=g,H=v,Z=f)),O===0)return null;let B=x/O,W=C/O,ee=1/O,pe=I-B*L,_e=T-W*L,te=z-B*q,Me=R-W*q,be=H-B*ne,xe=Z-W*ne,ie=be*Me-xe*te,De=pe*xe-_e*be,Ne=te*_e-Me*pe;if(s){if(ie<0||De<0||Ne<0)return null}else if((ie<0||De<0||Ne<0)&&(ie>0||De>0||Ne>0))return null;let we=ie+De+Ne;if(we===0)return null;let ye=ee*(ie*L+De*q+Ne*ne);return(we>0?ye<0:ye>0)?null:this.at(ye/we,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fn=class extends Ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=Qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mu=new Vt,zs=new xo,ma=new Hs,gu=new V,ga=new V,xa=new V,_a=new V,Ic=new V,va=new V,xu=new V,ya=new V,pt=class extends wn{constructor(e=new Ot,t=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){va.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Ic.fromBufferAttribute(d,e),o?va.addScaledVector(Ic,h):va.addScaledVector(Ic.sub(t),h))}t.add(va)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(r),zs.copy(e.ray).recast(e.near),!(ma.containsPoint(zs.origin)===!1&&(zs.intersectSphere(ma,gu)===null||zs.origin.distanceToSquared(gu)>(e.far-e.near)**2))&&(mu.copy(r).invert(),zs.copy(e.ray).applyMatrix4(mu),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,p=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){let m=p[g],f=o[m.materialIndex],v=Math.max(m.start,u.start),S=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let M=v,E=S;M<E;M+=3){let A=a.getX(M),x=a.getX(M+1),C=a.getX(M+2);s=Ma(this,f,e,n,c,h,d,A,x,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let m=g,f=_;m<f;m+=3){let v=a.getX(m),S=a.getX(m+1),M=a.getX(m+2);s=Ma(this,o,e,n,c,h,d,v,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){let m=p[g],f=o[m.materialIndex],v=Math.max(m.start,u.start),S=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let M=v,E=S;M<E;M+=3){let A=M,x=M+1,C=M+2;s=Ma(this,f,e,n,c,h,d,A,x,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let m=g,f=_;m<f;m+=3){let v=m,S=m+1,M=m+2;s=Ma(this,o,e,n,c,h,d,v,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Tp(i,e,t,n,s,r,o,a){let l;if(e.side===kn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===As,a),l===null)return null;ya.copy(a),ya.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ya);return c<t.near||c>t.far?null:{distance:c,point:ya.clone(),object:i}}function Ma(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,ga),i.getVertexPosition(l,xa),i.getVertexPosition(c,_a);let h=Tp(i,e,t,n,ga,xa,_a,xu);if(h){let d=new V;fs.getBarycoord(xu,ga,xa,_a,d),s&&(h.uv=fs.getInterpolatedAttribute(s,a,l,c,d,new Oe)),r&&(h.uv1=fs.getInterpolatedAttribute(r,a,l,c,d,new Oe)),o&&(h.normal=fs.getInterpolatedAttribute(o,a,l,c,d,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new V,materialIndex:0};fs.getNormal(ga,xa,_a,p.normal),h.face=p,h.barycoord=d}return h}var Ar=class extends Ln{constructor(e=null,t=1,n=1,s,r,o,a,l,c=yn,h=yn,d,p){super(null,o,a,l,c,h,s,r,d,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ks=new Hs,wp=new Oe(.5,.5),Sa=new V,ms=class{constructor(e=new Bn,t=new Bn,n=new Bn,s=new Bn,r=new Bn,o=new Bn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],p=r[6],u=r[7],g=r[8],_=r[9],m=r[10],f=r[11],v=r[12],S=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-o,u-h,f-g,E-v).normalize(),s[1].setComponents(c+o,u+h,f+g,E+v).normalize(),s[2].setComponents(c+a,u+d,f+_,E+S).normalize(),s[3].setComponents(c-a,u-d,f-_,E-S).normalize(),n)s[4].setComponents(l,p,m,M).normalize(),s[5].setComponents(c-l,u-p,f-m,E-M).normalize();else if(s[4].setComponents(c-l,u-p,f-m,E-M).normalize(),t===hi)s[5].setComponents(c+l,u+p,f+m,E+M).normalize();else if(t===yr)s[5].setComponents(l,p,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){ks.center.set(0,0,0);let t=wp.distanceTo(e.center);return ks.radius=.7071067811865476+t,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Sa.x=s.normal.x>0?e.max.x:e.min.x,Sa.y=s.normal.y>0?e.max.y:e.min.y,Sa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_u=new Vt,Xa=class i{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];_u.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ms),n[s].setFromProjectionMatrix(_u,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ms),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var gs=class extends Ki{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},qa=new V,Ya=new V,vu=new Vt,to=new xo,ba=new Hs,Pc=new V,yu=new V,Za=class extends wn{constructor(e=new Ot,t=new gs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)qa.fromBufferAttribute(t,s-1),Ya.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=qa.distanceTo(Ya);e.setAttribute("lineDistance",new bt(n,1))}else ot("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(s),ba.radius+=r,e.ray.intersectsSphere(ba)===!1)return;vu.copy(s).invert(),to.copy(e.ray).applyMatrix4(vu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=u,m=g-1;_<m;_+=c){let f=h.getX(_),v=h.getX(_+1),S=Ta(this,e,to,l,f,v,_);S&&t.push(S)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(u),f=Ta(this,e,to,l,_,m,g-1);f&&t.push(f)}}else{let u=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let _=u,m=g-1;_<m;_+=c){let f=Ta(this,e,to,l,_,_+1,_);f&&t.push(f)}if(this.isLineLoop){let _=Ta(this,e,to,l,g-1,u,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ta(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(qa.fromBufferAttribute(a,s),Ya.fromBufferAttribute(a,r),t.distanceSqToSegment(qa,Ya,Pc,yu)>n)return;Pc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Pc);if(!(c<e.near||c>e.far))return{distance:c,point:yu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Mu=new V,Su=new V,Ws=class extends Za{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Mu.fromBufferAttribute(t,s),Su.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Mu.distanceTo(Su);e.setAttribute("lineDistance",new bt(n,1))}else ot("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var _o=class extends Ln{constructor(e=[],t=$s,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mi=class extends Ln{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $i=class extends Ln{constructor(e,t,n=bi,s,r,o,a=yn,l=yn,c,h=Ji,d=1){if(h!==Ji&&h!==es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:d};super(p,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},vo=class extends $i{constructor(e,t=bi,n=$s,s,r,o=yn,a=yn,l,c=Ji){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},yo=class extends Ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Si=class i extends Ot{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],p=0,u=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(d,2));function g(_,m,f,v,S,M,E,A,x,C,O){let I=M/x,T=E/C,L=M/2,z=E/2,R=A/2,q=x+1,H=C+1,Z=0,ne=0,B=new V;for(let W=0;W<H;W++){let ee=W*T-z;for(let pe=0;pe<q;pe++){let _e=pe*I-L;B[_]=_e*v,B[m]=ee*S,B[f]=R,c.push(B.x,B.y,B.z),B[_]=0,B[m]=0,B[f]=A>0?1:-1,h.push(B.x,B.y,B.z),d.push(pe/x),d.push(1-W/C),Z+=1}}for(let W=0;W<C;W++)for(let ee=0;ee<x;ee++){let pe=p+ee+q*W,_e=p+ee+q*(W+1),te=p+(ee+1)+q*(W+1),Me=p+(ee+1)+q*W;l.push(pe,_e,Me),l.push(_e,te,Me),ne+=6}a.addGroup(u,ne,O),u+=ne,p+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Dn=class i extends Ot{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],p=[],u=[],g=0,_=[],m=n/2,f=0;v(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new bt(d,3)),this.setAttribute("normal",new bt(p,3)),this.setAttribute("uv",new bt(u,2));function v(){let M=new V,E=new V,A=0,x=(t-e)/n;for(let C=0;C<=r;C++){let O=[],I=C/r,T=I*(t-e)+e;for(let L=0;L<=s;L++){let z=L/s,R=z*l+a,q=Math.sin(R),H=Math.cos(R);E.x=T*q,E.y=-I*n+m,E.z=T*H,d.push(E.x,E.y,E.z),M.set(q,x,H).normalize(),p.push(M.x,M.y,M.z),u.push(z,1-I),O.push(g++)}_.push(O)}for(let C=0;C<s;C++)for(let O=0;O<r;O++){let I=_[O][C],T=_[O+1][C],L=_[O+1][C+1],z=_[O][C+1];(e>0||O!==0)&&(h.push(I,T,z),A+=3),(t>0||O!==r-1)&&(h.push(T,L,z),A+=3)}c.addGroup(f,A,0),f+=A}function S(M){let E=g,A=new Oe,x=new V,C=0,O=M===!0?e:t,I=M===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,m*I,0),p.push(0,I,0),u.push(.5,.5),g++;let T=g;for(let L=0;L<=s;L++){let R=L/s*l+a,q=Math.cos(R),H=Math.sin(R);x.x=O*H,x.y=m*I,x.z=O*q,d.push(x.x,x.y,x.z),p.push(0,I,0),A.x=q*.5+.5,A.y=H*.5*I+.5,u.push(A.x,A.y),g++}for(let L=0;L<s;L++){let z=E+L,R=T+L;M===!0?h.push(R,R+1,z):h.push(R+1,R,z),C+=3}c.addGroup(f,C,M===!0?1:2),f+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ot("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],p=n[s+1]-h,u=(o-h)/p;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Oe:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,s=[],r=[],o=[],a=new V,l=new Vt;for(let u=0;u<=e;u++){let g=u/e;s[u]=this.getTangentAt(g,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(_t(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(_t(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Er=class extends Qn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Oe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,u=c-this.aY;l=p*h-u*d+this.aX,c=p*d+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ja=class extends Er{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function bh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;p*=h,u*=h,s(o,a,p,u)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var bu=new V,Tu=new V,Lc=new bh,Dc=new bh,Nc=new bh,xs=class extends Qn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Tu.subVectors(s[0],s[1]).add(s[0]),c=Tu);let d=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(bu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=bu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(p),u),m=Math.pow(p.distanceToSquared(h),u);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Lc.initNonuniformCatmullRom(c.x,d.x,p.x,h.x,g,_,m),Dc.initNonuniformCatmullRom(c.y,d.y,p.y,h.y,g,_,m),Nc.initNonuniformCatmullRom(c.z,d.z,p.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Lc.initCatmullRom(c.x,d.x,p.x,h.x,this.tension),Dc.initCatmullRom(c.y,d.y,p.y,h.y,this.tension),Nc.initCatmullRom(c.z,d.z,p.z,h.z,this.tension));return n.set(Lc.calc(l),Dc.calc(l),Nc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Ap(i,e){let t=1-i;return t*t*e}function Ep(i,e){return 2*(1-i)*i*e}function Cp(i,e){return i*i*e}function ro(i,e,t,n){return Ap(i,e)+Ep(i,t)+Cp(i,n)}function Rp(i,e){let t=1-i;return t*t*t*e}function Ip(i,e){let t=1-i;return 3*t*t*i*e}function Pp(i,e){return 3*(1-i)*i*i*e}function Lp(i,e){return i*i*i*e}function oo(i,e,t,n,s){return Rp(i,e)+Ip(i,t)+Pp(i,n)+Lp(i,s)}var Mo=class extends Qn{constructor(e=new Oe,t=new Oe,n=new Oe,s=new Oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Oe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oo(e,s.x,r.x,o.x,a.x),oo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ka=class extends Qn{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oo(e,s.x,r.x,o.x,a.x),oo(e,s.y,r.y,o.y,a.y),oo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},So=class extends Qn{constructor(e=new Oe,t=new Oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cr=class extends Qn{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bo=class extends Qn{constructor(e=new Oe,t=new Oe,n=new Oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Oe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ro(e,s.x,r.x,o.x),ro(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},To=class extends Qn{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ro(e,s.x,r.x,o.x),ro(e,s.y,r.y,o.y),ro(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wo=class extends Qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Oe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(wu(a,l.x,c.x,h.x,d.x),wu(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Oe().fromArray(s))}return this}},$a=Object.freeze({__proto__:null,ArcCurve:Ja,CatmullRomCurve3:xs,CubicBezierCurve:Mo,CubicBezierCurve3:Ka,EllipseCurve:Er,LineCurve:So,LineCurve3:Cr,QuadraticBezierCurve:bo,QuadraticBezierCurve3:To,SplineCurve:wo}),Qa=class extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $a[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new $a[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ao=class extends Qa{constructor(e){super(),this.type="Path",this.currentPoint=new Oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new So(this.currentPoint.clone(),new Oe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new bo(this.currentPoint.clone(),new Oe(e,t),new Oe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Mo(this.currentPoint.clone(),new Oe(e,t),new Oe(n,s),new Oe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new wo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Er(e,t,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Qi=class extends Ao{constructor(e){super(e),this.uuid=ns(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ao().fromJSON(s))}return this}};function Dp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Mf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Bp(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,d=l;for(let p=t;p<s;p+=t){let u=i[p],g=i[p+1];u<a&&(a=u),g<l&&(l=g),u>h&&(h=u),g>d&&(d=g)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return Eo(r,o,t,a,l,c,0),o}function Mf(i,e,t,n,s){let r;if(s===Jp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Au(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Au(o/n|0,i[o],i[o+1],r);return r&&Rr(r,r.next)&&(Ro(r),r=r.next),r}function Xs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Rr(t,t.next)||Qt(t.prev,t,t.next)===0)){if(Ro(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Eo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Vp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Up(i,n,s,r):Np(i)){e.push(l.i,i.i,c.i),Ro(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Op(Xs(i),e),Eo(i,e,t,n,s,r,2)):o===2&&Fp(i,e,t,n,s,r):Eo(Xs(i),e,t,n,s,r,1);break}}}function Np(i){let e=i.prev,t=i,n=i.next;if(Qt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),p=Math.max(s,r,o),u=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=p&&g.y>=d&&g.y<=u&&no(s,a,r,l,o,c,g.x,g.y)&&Qt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Up(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Qt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,p=o.y,u=Math.min(a,l,c),g=Math.min(h,d,p),_=Math.max(a,l,c),m=Math.max(h,d,p),f=kc(u,g,e,t,n),v=kc(_,m,e,t,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=f&&M&&M.z<=v;){if(S.x>=u&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&no(a,h,l,d,c,p,S.x,S.y)&&Qt(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=u&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&no(a,h,l,d,c,p,M.x,M.y)&&Qt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=f;){if(S.x>=u&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&no(a,h,l,d,c,p,S.x,S.y)&&Qt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=v;){if(M.x>=u&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&no(a,h,l,d,c,p,M.x,M.y)&&Qt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Op(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Rr(n,s)&&bf(n,t,t.next,s)&&Co(n,s)&&Co(s,n)&&(e.push(n.i,t.i,s.i),Ro(t),Ro(t.next),t=i=s),t=t.next}while(t!==i);return Xs(t)}function Fp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&qp(o,a)){let l=Tf(o,a);o=Xs(o,o.next),l=Xs(l,l.next),Eo(o,e,t,n,s,r,0),Eo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Bp(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Mf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Xp(c))}s.sort(zp);for(let r=0;r<s.length;r++)t=kp(s[r],t);return t}function zp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function kp(i,e){let t=Gp(i,e);if(!t)return e;let n=Tf(t,i);return Xs(n,n.next),Xs(t,t.next)}function Gp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Rr(i,t))return t;do{if(Rr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Sf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);Co(t,i)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&Hp(o,t)))&&(o=t,h=d)}t=t.next}while(t!==a);return o}function Hp(i,e){return Qt(i.prev,i,e.prev)<0&&Qt(e.next,i,i.next)<0}function Vp(i,e,t,n){let s=i;do s.z===0&&(s.z=kc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Wp(s)}function Wp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function kc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Xp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Sf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function no(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Sf(i,e,t,n,s,r,o,a)}function qp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Yp(i,e)&&(Co(i,e)&&Co(e,i)&&Zp(i,e)&&(Qt(i.prev,i,e.prev)||Qt(i,e.prev,e))||Rr(i,e)&&Qt(i.prev,i,i.next)>0&&Qt(e.prev,e,e.next)>0)}function Qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Rr(i,e){return i.x===e.x&&i.y===e.y}function bf(i,e,t,n){let s=Aa(Qt(i,e,t)),r=Aa(Qt(i,e,n)),o=Aa(Qt(t,n,i)),a=Aa(Qt(t,n,e));return!!(s!==r&&o!==a||s===0&&wa(i,t,e)||r===0&&wa(i,n,e)||o===0&&wa(t,i,n)||a===0&&wa(t,e,n))}function wa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Aa(i){return i>0?1:i<0?-1:0}function Yp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&bf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Co(i,e){return Qt(i.prev,i,i.next)<0?Qt(i,e,i.next)>=0&&Qt(i,i.prev,e)>=0:Qt(i,e,i.prev)<0||Qt(i,i.next,e)<0}function Zp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Tf(i,e){let t=Gc(i.i,i.x,i.y),n=Gc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Au(i,e,t,n){let s=Gc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ro(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Gc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Hc=class{static triangulate(e,t,n=2){return Dp(e,t,n)}},Ii=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Eu(e),Cu(n,e);let o=e.length;t.forEach(Eu);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Cu(n,t[l]);let a=Hc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Eu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Cu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Io=class i extends Ot{constructor(e=new Qi([new Oe(.5,.5),new Oe(-.5,.5),new Oe(-.5,-.5),new Oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new bt(s,3)),this.setAttribute("uv",new bt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Kp,S,M=!1,E,A,x,C;if(f){S=f.getSpacedPoints(h),M=!0,p=!1;let ce=f.isCatmullRomCurve3?f.closed:!1;E=f.computeFrenetFrames(h,ce),A=new V,x=new V,C=new V}p||(m=0,u=0,g=0,_=0);let O=a.extractPoints(c),I=O.shape,T=O.holes;if(!Ii.isClockWise(I)){I=I.reverse();for(let ce=0,Se=T.length;ce<Se;ce++){let Ee=T[ce];Ii.isClockWise(Ee)&&(T[ce]=Ee.reverse())}}function z(ce){let Ee=10000000000000001e-36,Ue=ce[0];for(let Pe=1;Pe<=ce.length;Pe++){let je=Pe%ce.length,Be=ce[je],Le=Be.x-Ue.x,Ye=Be.y-Ue.y,et=Le*Le+Ye*Ye,N=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(Ue.x),Math.abs(Ue.y)),Ke=Ee*N*N;if(et<=Ke){ce.splice(je,1),Pe--;continue}Ue=Be}}z(I),T.forEach(z);let R=T.length,q=I;for(let ce=0;ce<R;ce++){let Se=T[ce];I=I.concat(Se)}function H(ce,Se,Ee){return Se||ht("ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(Se,Ee)}let Z=I.length;function ne(ce,Se,Ee){let Ue,Pe,je,Be=ce.x-Se.x,Le=ce.y-Se.y,Ye=Ee.x-ce.x,et=Ee.y-ce.y,N=Be*Be+Le*Le,Ke=Be*et-Le*Ye;if(Math.abs(Ke)>Number.EPSILON){let ze=Math.sqrt(N),Je=Math.sqrt(Ye*Ye+et*et),ae=Se.x-Le/ze,Qe=Se.y+Be/ze,Ae=Ee.x-et/Je,fe=Ee.y+Ye/Je,b=((Ae-ae)*et-(fe-Qe)*Ye)/(Be*et-Le*Ye);Ue=ae+Be*b-ce.x,Pe=Qe+Le*b-ce.y;let y=Ue*Ue+Pe*Pe;if(y<=2)return new Oe(Ue,Pe);je=Math.sqrt(y/2)}else{let ze=!1;Be>Number.EPSILON?Ye>Number.EPSILON&&(ze=!0):Be<-Number.EPSILON?Ye<-Number.EPSILON&&(ze=!0):Math.sign(Le)===Math.sign(et)&&(ze=!0),ze?(Ue=-Le,Pe=Be,je=Math.sqrt(N)):(Ue=Be,Pe=Le,je=Math.sqrt(N/2))}return new Oe(Ue/je,Pe/je)}let B=[];for(let ce=0,Se=q.length,Ee=Se-1,Ue=ce+1;ce<Se;ce++,Ee++,Ue++)Ee===Se&&(Ee=0),Ue===Se&&(Ue=0),B[ce]=ne(q[ce],q[Ee],q[Ue]);let W=[],ee,pe=B.concat();for(let ce=0,Se=R;ce<Se;ce++){let Ee=T[ce];ee=[];for(let Ue=0,Pe=Ee.length,je=Pe-1,Be=Ue+1;Ue<Pe;Ue++,je++,Be++)je===Pe&&(je=0),Be===Pe&&(Be=0),ee[Ue]=ne(Ee[Ue],Ee[je],Ee[Be]);W.push(ee),pe=pe.concat(ee)}let _e;if(m===0)_e=Ii.triangulateShape(q,T);else{let ce=[],Se=[];for(let Ee=0;Ee<m;Ee++){let Ue=Ee/m,Pe=u*Math.cos(Ue*Math.PI/2),je=g*Math.sin(Ue*Math.PI/2)+_;for(let Be=0,Le=q.length;Be<Le;Be++){let Ye=H(q[Be],B[Be],je);De(Ye.x,Ye.y,-Pe),Ue===0&&ce.push(Ye)}for(let Be=0,Le=R;Be<Le;Be++){let Ye=T[Be];ee=W[Be];let et=[];for(let N=0,Ke=Ye.length;N<Ke;N++){let ze=H(Ye[N],ee[N],je);De(ze.x,ze.y,-Pe),Ue===0&&et.push(ze)}Ue===0&&Se.push(et)}}_e=Ii.triangulateShape(ce,Se)}let te=_e.length,Me=g+_;for(let ce=0;ce<Z;ce++){let Se=p?H(I[ce],pe[ce],Me):I[ce];M?(x.copy(E.normals[0]).multiplyScalar(Se.x),A.copy(E.binormals[0]).multiplyScalar(Se.y),C.copy(S[0]).add(x).add(A),De(C.x,C.y,C.z)):De(Se.x,Se.y,0)}for(let ce=1;ce<=h;ce++)for(let Se=0;Se<Z;Se++){let Ee=p?H(I[Se],pe[Se],Me):I[Se];M?(x.copy(E.normals[ce]).multiplyScalar(Ee.x),A.copy(E.binormals[ce]).multiplyScalar(Ee.y),C.copy(S[ce]).add(x).add(A),De(C.x,C.y,C.z)):De(Ee.x,Ee.y,d/h*ce)}for(let ce=m-1;ce>=0;ce--){let Se=ce/m,Ee=u*Math.cos(Se*Math.PI/2),Ue=g*Math.sin(Se*Math.PI/2)+_;for(let Pe=0,je=q.length;Pe<je;Pe++){let Be=H(q[Pe],B[Pe],Ue);De(Be.x,Be.y,d+Ee)}for(let Pe=0,je=T.length;Pe<je;Pe++){let Be=T[Pe];ee=W[Pe];for(let Le=0,Ye=Be.length;Le<Ye;Le++){let et=H(Be[Le],ee[Le],Ue);M?De(et.x,et.y+S[h-1].y,S[h-1].x+Ee):De(et.x,et.y,d+Ee)}}}be(),xe();function be(){let ce=s.length/3;if(p){let Se=0,Ee=Z*Se;for(let Ue=0;Ue<te;Ue++){let Pe=_e[Ue];Ne(Pe[2]+Ee,Pe[1]+Ee,Pe[0]+Ee)}Se=h+m*2,Ee=Z*Se;for(let Ue=0;Ue<te;Ue++){let Pe=_e[Ue];Ne(Pe[0]+Ee,Pe[1]+Ee,Pe[2]+Ee)}}else{for(let Se=0;Se<te;Se++){let Ee=_e[Se];Ne(Ee[2],Ee[1],Ee[0])}for(let Se=0;Se<te;Se++){let Ee=_e[Se];Ne(Ee[0]+Z*h,Ee[1]+Z*h,Ee[2]+Z*h)}}n.addGroup(ce,s.length/3-ce,0)}function xe(){let ce=s.length/3,Se=0;ie(q,Se),Se+=q.length;for(let Ee=0,Ue=T.length;Ee<Ue;Ee++){let Pe=T[Ee];ie(Pe,Se),Se+=Pe.length}n.addGroup(ce,s.length/3-ce,1)}function ie(ce,Se){let Ee=ce.length;for(;--Ee>=0;){let Ue=Ee,Pe=Ee-1;Pe<0&&(Pe=ce.length-1);for(let je=0,Be=h+m*2;je<Be;je++){let Le=Z*je,Ye=Z*(je+1),et=Se+Ue+Le,N=Se+Pe+Le,Ke=Se+Pe+Ye,ze=Se+Ue+Ye;we(et,N,Ke,ze)}}}function De(ce,Se,Ee){l.push(ce),l.push(Se),l.push(Ee)}function Ne(ce,Se,Ee){ye(ce),ye(Se),ye(Ee);let Ue=s.length/3,Pe=v.generateTopUV(n,s,Ue-3,Ue-2,Ue-1);Ve(Pe[0]),Ve(Pe[1]),Ve(Pe[2])}function we(ce,Se,Ee,Ue){ye(ce),ye(Se),ye(Ue),ye(Se),ye(Ee),ye(Ue);let Pe=s.length/3,je=v.generateSideWallUV(n,s,Pe-6,Pe-3,Pe-2,Pe-1);Ve(je[0]),Ve(je[1]),Ve(je[3]),Ve(je[1]),Ve(je[2]),Ve(je[3])}function ye(ce){s.push(l[ce*3+0]),s.push(l[ce*3+1]),s.push(l[ce*3+2])}function Ve(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return $p(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new $a[s.type]().fromJSON(s)),new i(n,e.options)}},Kp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Oe(r,o),new Oe(a,l),new Oe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],p=e[s*3],u=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],f=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Oe(o,1-l),new Oe(c,1-d),new Oe(p,1-g),new Oe(_,1-f)]:[new Oe(a,1-l),new Oe(h,1-d),new Oe(u,1-g),new Oe(m,1-f)]}};function $p(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var _s=class i extends Ot{constructor(e=[new Oe(0,-.5),new Oe(.5,0),new Oe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=_t(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,d=new V,p=new Oe,u=new V,g=new V,_=new V,m=0,f=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,f=e[v+1].y-e[v].y,u.x=f*1,u.y=-m,u.z=f*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=e[v+1].x-e[v].x,f=e[v+1].y-e[v].y,u.x=f*1,u.y=-m,u.z=f*0,g.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(g)}for(let v=0;v<=t;v++){let S=n+v*h*s,M=Math.sin(S),E=Math.cos(S);for(let A=0;A<=e.length-1;A++){d.x=e[A].x*M,d.y=e[A].y,d.z=e[A].x*E,o.push(d.x,d.y,d.z),p.x=v/t,p.y=A/(e.length-1),a.push(p.x,p.y);let x=l[3*A+0]*M,C=l[3*A+1],O=l[3*A+0]*E;c.push(x,C,O)}}for(let v=0;v<t;v++)for(let S=0;S<e.length-1;S++){let M=S+v*e.length,E=M,A=M+e.length,x=M+e.length+1,C=M+1;r.push(E,A,C),r.push(x,C,A)}this.setIndex(r),this.setAttribute("position",new bt(o,3)),this.setAttribute("uv",new bt(a,2)),this.setAttribute("normal",new bt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var dn=class i extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=e/a,p=t/l,u=[],g=[],_=[],m=[];for(let f=0;f<h;f++){let v=f*p-o;for(let S=0;S<c;S++){let M=S*d-r;g.push(M,-v,0),_.push(0,0,1),m.push(S/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<a;v++){let S=v+c*f,M=v+c*(f+1),E=v+1+c*(f+1),A=v+1+c*f;u.push(S,M,A),u.push(M,E,A)}this.setIndex(u),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(_,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Po=class i extends Ot{constructor(e=new Qi([new Oe(0,.5),new Oe(-.5,-.5),new Oe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new bt(s,3)),this.setAttribute("normal",new bt(r,3)),this.setAttribute("uv",new bt(o,2));function c(h){let d=s.length/3,p=h.extractPoints(t),u=p.shape,g=p.holes;Ii.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,f=g.length;m<f;m++){let v=g[m];Ii.isClockWise(v)===!0&&(g[m]=v.reverse())}let _=Ii.triangulateShape(u,g);for(let m=0,f=g.length;m<f;m++){let v=g[m];u=u.concat(v)}for(let m=0,f=u.length;m<f;m++){let v=u[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,f=_.length;m<f;m++){let v=_[m],S=v[0]+d,M=v[1]+d,E=v[2]+d;n.push(S,M,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Qp(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Qp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var vs=class i extends Ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new V,p=new V,u=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){let v=[],S=f/n,M=o+S*a,E=e*Math.cos(M),A=Math.sqrt(e*e-E*E),x=0;f===0&&o===0?x=.5/t:f===n&&l===Math.PI&&(x=-.5/t);for(let C=0;C<=t;C++){let O=C/t,I=s+O*r;d.x=-A*Math.cos(I),d.y=E,d.z=A*Math.sin(I),g.push(d.x,d.y,d.z),p.copy(d).normalize(),_.push(p.x,p.y,p.z),m.push(O+x,1-S),v.push(c++)}h.push(v)}for(let f=0;f<n;f++)for(let v=0;v<t;v++){let S=h[f][v+1],M=h[f][v],E=h[f+1][v],A=h[f+1][v+1];(f!==0||o>0)&&u.push(S,M,A),(f!==n-1||l<Math.PI)&&u.push(M,E,A)}this.setIndex(u),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(_,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var jn=class i extends Ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],p=new V,u=new V,g=new V;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let f=0;f<=s;f++){let v=f/s*r;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),c.push(u.x,u.y,u.z),p.x=e*Math.cos(v),p.y=e*Math.sin(v),g.subVectors(u,p).normalize(),h.push(g.x,g.y,g.z),d.push(f/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let f=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,S=(s+1)*(_-1)+m,M=(s+1)*_+m;l.push(f,v,M),l.push(v,S,M)}this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var qs=class i extends Ot{constructor(e=new To(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,l=new V,c=new Oe,h=new V,d=[],p=[],u=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new bt(d,3)),this.setAttribute("normal",new bt(p,3)),this.setAttribute("uv",new bt(u,2));function _(){for(let S=0;S<t;S++)m(S);m(r===!1?t:0),v(),f()}function m(S){h=e.getPointAt(S/t,h);let M=o.normals[S],E=o.binormals[S];for(let A=0;A<=s;A++){let x=A/s*Math.PI*2,C=Math.sin(x),O=-Math.cos(x);l.x=O*M.x+C*E.x,l.y=O*M.y+C*E.y,l.z=O*M.z+C*E.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function f(){for(let S=1;S<=t;S++)for(let M=1;M<=s;M++){let E=(s+1)*(S-1)+(M-1),A=(s+1)*S+(M-1),x=(s+1)*S+M,C=(s+1)*(S-1)+M;g.push(E,A,C),g.push(A,x,C)}}function v(){for(let S=0;S<=t;S++)for(let M=0;M<=s;M++)c.x=S/t,c.y=M/s,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new $a[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function js(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ru(s))s.isRenderTargetTexture?(ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ru(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Nn(i){let e={};for(let t=0;t<i.length;t++){let n=js(i[t]);for(let s in n)e[s]=n[s]}return e}function Ru(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function jp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Th(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var wf={clone:js,merge:Nn},em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends Ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=em,this.fragmentShader=tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=js(e.uniforms),this.uniformsGroups=jp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new rt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Vt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ja=class extends pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Dt=class extends Ki{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ys=class extends Dt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Oe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Gs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Gs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var el=class extends Ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tl=class extends Ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function dr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ea(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ms=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nl=class extends Ms{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fc,endingEnd:Fc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bc:r=e,a=2*t-n;break;case zc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bc:o=e,l=2*n-t;break;case zc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,u=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,f=-p*m+2*p*_-p*g,v=(1+p)*m+(-1.5-2*p)*_+(-.5+p)*g+1,S=(-1-u)*m+(1.5+u)*_+.5*g,M=u*m-u*_;for(let E=0;E!==a;++E)r[E]=f*o[h+E]+v*o[c+E]+S*o[l+E]+M*o[d+E];return r}},il=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),d=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*d+o[l+p]*h;return r}},sl=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},rl=class extends Ms{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(s-t),_=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*g;return r}let p=a*2,u=e-1;for(let g=0;g!==a;++g){let _=o[c+g],m=o[l+g],f=u*p+g*2,v=d[f],S=d[f+1],M=e*p+g*2,E=h[M],A=h[M+1],x=im(n,t,v,E,s);r[g]=Af(x,_,S,A,m)}return r}};function Af(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function nm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function im(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Af(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=nm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ei=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=dr(t,this.TimeBufferType),this.values=dr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:dr(e.times,Array),values:dr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ea(e.settings)&&(n.settings={inTangents:dr(e.settings.inTangents,Array),outTangents:dr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new rl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ao:t=this.InterpolantFactoryMethodDiscrete;break;case Ga:t=this.InterpolantFactoryMethodLinear;break;case Ia:t=this.InterpolantFactoryMethodSmooth;break;case Oc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ot("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ao;case this.InterpolantFactoryMethodLinear:return Ga;case this.InterpolantFactoryMethodSmooth:return Ia;case this.InterpolantFactoryMethodBezier:return Oc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ea(this.settings)&&(Iu(this.settings.inTangents,e),Iu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ea(this.settings)&&(Pu(this.settings.inTangents,e),Pu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ht("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ht("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ht("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ht("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Vd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ht("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ia,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,p=d-n,u=d+n;for(let g=0;g!==n;++g){let _=t[d+g];if(_!==t[p+g]||_!==t[u+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,p=o*n;for(let u=0;u!==n;++u)t[p+u]=t[d+u]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ea(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Iu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Pu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=Ga;var Ss=class extends ei{constructor(e,t,n){super(e,t,n)}};Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=ao;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};ol.prototype.ValueTypeName="color";var al=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};al.prototype.ValueTypeName="number";var ll=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Hn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Lo=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ll(this.times,this.values,this.getValueSize(),e)}};Lo.prototype.ValueTypeName="quaternion";Lo.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends ei{constructor(e,t,n){super(e,t,n)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=ao;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};cl.prototype.ValueTypeName="vector";var La={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Lu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Lu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Lu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var hl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=c.length;d<p;d+=2){let u=c[d],g=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ef=new hl,Ir=class{constructor(e){this.manager=e!==void 0?e:Ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ir.DEFAULT_MATERIAL_NAME="__DEFAULT";var pr=new WeakMap,ul=class extends Ir{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=La.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=pr.get(o);d===void 0&&(d=[],pr.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=Mr("img");function l(){h(),t&&t(this);let d=pr.get(this)||[];for(let p=0;p<d.length;p++){let u=d[p];u.onLoad&&u.onLoad(this)}pr.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),La.remove(`image:${e}`);let p=pr.get(this)||[];for(let u=0;u<p.length;u++){let g=p[u];g.onError&&g.onError(d)}pr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),La.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Ts=class extends Ir{constructor(e){super(e)}load(e,t,n,s){let r=new Ln,o=new ul(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Pr=class extends wn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ys=class extends Pr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Uc=new Vt,Du=new V,Nu=new V,Do=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Du.setFromMatrixPosition(e.matrixWorld),t.position.copy(Du),Nu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Uc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Uc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===yr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Uc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ca=new V,Ra=new Hn,Ci=new V,Zs=class extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ca,Ra,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ca,Ra,Ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ca,Ra,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ca,Ra,Ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},us=new V,Uu=new Oe,Ou=new Oe,Pn=class extends Zs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=br*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(io*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return br*2*Math.atan(Math.tan(io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(us.x,us.y).multiplyScalar(-e/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(us.x,us.y).multiplyScalar(-e/us.z)}getViewSize(e,t){return this.getViewBounds(e,Uu,Ou),t.subVectors(Ou,Uu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(io*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Vc=class extends Do{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0}},No=class extends Pr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Vc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ji=class extends Zs{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wc=class extends Do{constructor(){super(new ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ws=class extends Pr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.shadow=new Wc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var mr=-90,gr=1,Lr=class extends wn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pn(mr,gr,e,t);s.layers=this.layers,this.add(s);let r=new Pn(mr,gr,e,t);r.layers=this.layers,this.add(r);let o=new Pn(mr,gr,e,t);o.layers=this.layers,this.add(o);let a=new Pn(mr,gr,e,t);a.layers=this.layers,this.add(a);let l=new Pn(mr,gr,e,t);l.layers=this.layers,this.add(l);let c=new Pn(mr,gr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,p,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},fl=class extends Pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var wh="\\[\\]\\.:\\/",sm=new RegExp("["+wh+"]","g"),Ah="[^"+wh+"]",rm="[^"+wh.replace("\\.","")+"]",om=/((?:WC+[\/:])*)/.source.replace("WC",Ah),am=/(WCOD+)?/.source.replace("WCOD",rm),lm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ah),cm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ah),hm=new RegExp("^"+om+am+lm+cm+"$"),um=["material","materials","bones","map"],Xc=class{constructor(e,t,n){let s=n||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Jt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(sm,"")}static parseTrackName(e){let t=hm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);um.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ht("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=Xc;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ov=new Float32Array(1);var qc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Eh(i,e,t,n){let s=fm(n);switch(t){case uh:return i*e;case dh:return i*e/s.components*s.byteLength;case _l:return i*e/s.components*s.byteLength;case Cs:return i*e*2/s.components*s.byteLength;case vl:return i*e*2/s.components*s.byteLength;case fh:return i*e*3/s.components*s.byteLength;case si:return i*e*4/s.components*s.byteLength;case yl:return i*e*4/s.components*s.byteLength;case Fo:case Bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zo:case ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:case Tl:return Math.max(i,16)*Math.max(e,8)/4;case Ml:case bl:return Math.max(i,8)*Math.max(e,8)/2;case wl:case Al:case Cl:case Rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case El:case Go:case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xl:case ql:case Yl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Zl:case Jl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ho:case Kl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fm(i){switch(i){case Wn:case ah:return{byteLength:1,components:1};case Or:case lh:case ii:return{byteLength:2,components:1};case gl:case xl:return{byteLength:2,components:4};case bi:case ml:case Ti:return{byteLength:4,components:1};case ch:case hh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Jf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function _m(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((u,g)=>u.start-g.start);let p=0;for(let u=1;u<d.length;u++){let g=d[p],_=d[u];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,d[p]=_)}d.length=p+1;for(let u=0,g=d.length;u<g;u++){let _=d[u];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var vm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ym=`#ifdef USE_ALPHAHASH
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
#endif`,Mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wm=`#ifdef USE_AOMAP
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
#endif`,Am=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Em=`#ifdef USE_BATCHING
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
#endif`,Cm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Im=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lm=`#ifdef USE_IRIDESCENCE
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
#endif`,Dm=`#ifdef USE_BUMPMAP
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
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hm=`#define PI 3.141592653589793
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
} // validated`,Vm=`vec3 transformedNormal = objectNormal;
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
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ym=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Km=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qm=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e0=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r0=`#ifdef USE_GRADIENTMAP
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
}`,o0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m0=`PhysicalMaterial material;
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
#endif`,g0=`uniform sampler2D dfgLUT;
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
}`,x0=`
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
#endif`,_0=`#if defined( RE_IndirectDiffuse )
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
#endif`,v0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,M0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,C0=`#if defined( USE_POINTS_UV )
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
#endif`,R0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L0=`#if defined( USE_MORPHCOLORS )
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
#endif`,D0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`#ifdef USE_MORPHTARGETS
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
#endif`,U0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,B0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,G0=`#ifdef USE_NORMALMAP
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
#endif`,H0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ng=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ig=`float getShadowMask() {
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
}`,sg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rg=`#ifdef USE_SKINNING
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
#endif`,og=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ag=`#ifdef USE_SKINNING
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
#endif`,lg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ug=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fg=`#ifdef USE_TRANSMISSION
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
#endif`,dg=`#ifdef USE_TRANSMISSION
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_g=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vg=`uniform sampler2D t2D;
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`uniform float backgroundBlurriness;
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`#include <common>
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
}`,wg=`#if DEPTH_PACKING == 3200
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
}`,Ag=`#define DISTANCE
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
}`,Eg=`#define DISTANCE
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
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`uniform float scale;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Lg=`#include <common>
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Ng=`#define LAMBERT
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
}`,Ug=`#define LAMBERT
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
}`,Og=`#define MATCAP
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
}`,Fg=`#define MATCAP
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
}`,Bg=`#define NORMAL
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
}`,zg=`#define NORMAL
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
}`,kg=`#define PHONG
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
}`,Gg=`#define PHONG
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
}`,Hg=`#define STANDARD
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
}`,Vg=`#define STANDARD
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
}`,Wg=`#define TOON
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
}`,Xg=`#define TOON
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
}`,qg=`uniform float size;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Zg=`#include <common>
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
}`,Jg=`uniform vec3 color;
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
}`,Kg=`uniform float rotation;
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
}`,$g=`uniform vec3 diffuse;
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
}`,yt={alphahash_fragment:vm,alphahash_pars_fragment:ym,alphamap_fragment:Mm,alphamap_pars_fragment:Sm,alphatest_fragment:bm,alphatest_pars_fragment:Tm,aomap_fragment:wm,aomap_pars_fragment:Am,batching_pars_vertex:Em,batching_vertex:Cm,begin_vertex:Rm,beginnormal_vertex:Im,bsdfs:Pm,iridescence_fragment:Lm,bumpmap_pars_fragment:Dm,clipping_planes_fragment:Nm,clipping_planes_pars_fragment:Um,clipping_planes_pars_vertex:Om,clipping_planes_vertex:Fm,color_fragment:Bm,color_pars_fragment:zm,color_pars_vertex:km,color_vertex:Gm,common:Hm,defaultnormal_vertex:Vm,displacementmap_pars_vertex:Wm,displacementmap_vertex:Xm,emissivemap_fragment:qm,emissivemap_pars_fragment:Ym,colorspace_fragment:Zm,colorspace_pars_fragment:Jm,envmap_fragment:Km,envmap_common_pars_fragment:$m,envmap_pars_fragment:Qm,envmap_pars_vertex:jm,envmap_physical_pars_fragment:h0,envmap_vertex:e0,fog_vertex:t0,fog_pars_vertex:n0,fog_fragment:i0,fog_pars_fragment:s0,gradientmap_pars_fragment:r0,lightmap_pars_fragment:o0,lights_lambert_fragment:a0,lights_lambert_pars_fragment:l0,lights_pars_begin:c0,lights_toon_fragment:u0,lights_toon_pars_fragment:f0,lights_phong_fragment:d0,lights_phong_pars_fragment:p0,lights_physical_fragment:m0,lights_physical_pars_fragment:g0,lights_fragment_begin:x0,lights_fragment_maps:_0,lights_fragment_end:v0,lightprobes_pars_fragment:y0,logdepthbuf_fragment:M0,logdepthbuf_pars_fragment:S0,logdepthbuf_pars_vertex:b0,logdepthbuf_vertex:T0,map_fragment:w0,map_pars_fragment:A0,map_particle_fragment:E0,map_particle_pars_fragment:C0,metalnessmap_fragment:R0,metalnessmap_pars_fragment:I0,morphinstance_vertex:P0,morphcolor_vertex:L0,morphnormal_vertex:D0,morphtarget_pars_vertex:N0,morphtarget_vertex:U0,normal_fragment_begin:O0,normal_fragment_maps:F0,normal_pars_fragment:B0,normal_pars_vertex:z0,normal_vertex:k0,normalmap_pars_fragment:G0,clearcoat_normal_fragment_begin:H0,clearcoat_normal_fragment_maps:V0,clearcoat_pars_fragment:W0,iridescence_pars_fragment:X0,opaque_fragment:q0,packing:Y0,premultiplied_alpha_fragment:Z0,project_vertex:J0,dithering_fragment:K0,dithering_pars_fragment:$0,roughnessmap_fragment:Q0,roughnessmap_pars_fragment:j0,shadowmap_pars_fragment:eg,shadowmap_pars_vertex:tg,shadowmap_vertex:ng,shadowmask_pars_fragment:ig,skinbase_vertex:sg,skinning_pars_vertex:rg,skinning_vertex:og,skinnormal_vertex:ag,specularmap_fragment:lg,specularmap_pars_fragment:cg,tonemapping_fragment:hg,tonemapping_pars_fragment:ug,transmission_fragment:fg,transmission_pars_fragment:dg,uv_pars_fragment:pg,uv_pars_vertex:mg,uv_vertex:gg,worldpos_vertex:xg,background_vert:_g,background_frag:vg,backgroundCube_vert:yg,backgroundCube_frag:Mg,cube_vert:Sg,cube_frag:bg,depth_vert:Tg,depth_frag:wg,distance_vert:Ag,distance_frag:Eg,equirect_vert:Cg,equirect_frag:Rg,linedashed_vert:Ig,linedashed_frag:Pg,meshbasic_vert:Lg,meshbasic_frag:Dg,meshlambert_vert:Ng,meshlambert_frag:Ug,meshmatcap_vert:Og,meshmatcap_frag:Fg,meshnormal_vert:Bg,meshnormal_frag:zg,meshphong_vert:kg,meshphong_frag:Gg,meshphysical_vert:Hg,meshphysical_frag:Vg,meshtoon_vert:Wg,meshtoon_frag:Xg,points_vert:qg,points_frag:Yg,shadow_vert:Zg,shadow_frag:Jg,sprite_vert:Kg,sprite_frag:$g},Ze={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Ni={basic:{uniforms:Nn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:Nn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:Nn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:Nn([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:Nn([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new rt(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:Nn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:Nn([Ze.points,Ze.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:Nn([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:Nn([Ze.common,Ze.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:Nn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:Nn([Ze.sprite,Ze.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distance:{uniforms:Nn([Ze.common,Ze.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distance_vert,fragmentShader:yt.distance_frag},shadow:{uniforms:Nn([Ze.lights,Ze.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};Ni.physical={uniforms:Nn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};var jl={r:0,b:0,g:0},Qg=new Vt,Kf=new ft;Kf.set(-1,0,0,0,1,0,0,0,1);function jg(i,e,t,n,s,r){let o=new rt(0),a=s===!0?0:1,l,c,h=null,d=0,p=null;function u(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let M=v.backgroundBlurriness>0;S=e.get(S,M)}return S}function g(v){let S=!1,M=u(v);M===null?m(o,a):M&&M.isColor&&(m(M,1),S=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,S){let M=u(S);M&&M.isCubeTexture?(c===void 0&&(c=new pt(new Si(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:js(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Kf),c.material.toneMapped=wt.getTransfer(M.colorSpace)!==Ut,(h!==M||d!==M.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,p=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new pt(new dn(2,2),new pn({name:"BackgroundMaterial",uniforms:js(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:As,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=wt.getTransfer(M.colorSpace)!==Ut,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,p=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,S){v.getRGB(jl,Th(i)),t.buffers.color.setClear(jl.r,jl.g,jl.b,S,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,S=1){o.set(v),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:g,addToRenderList:_,dispose:f}}function ex(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(T,L,z,R,q){let H=!1,Z=d(T,R,z,L);r!==Z&&(r=Z,c(r.object)),H=u(T,R,z,q),H&&g(T,R,z,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,M(T,L,z,R),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function d(T,L,z,R){let q=R.wireframe===!0,H=n[L.id];H===void 0&&(H={},n[L.id]=H);let Z=T.isInstancedMesh===!0?T.id:0,ne=H[Z];ne===void 0&&(ne={},H[Z]=ne);let B=ne[z.id];B===void 0&&(B={},ne[z.id]=B);let W=B[q];return W===void 0&&(W=p(l()),B[q]=W),W}function p(T){let L=[],z=[],R=[];for(let q=0;q<t;q++)L[q]=0,z[q]=0,R[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:z,attributeDivisors:R,object:T,attributes:{},index:null}}function u(T,L,z,R){let q=r.attributes,H=L.attributes,Z=0,ne=z.getAttributes();for(let B in ne)if(ne[B].location>=0){let ee=q[B],pe=H[B];if(pe===void 0&&(B==="instanceMatrix"&&T.instanceMatrix&&(pe=T.instanceMatrix),B==="instanceColor"&&T.instanceColor&&(pe=T.instanceColor)),ee===void 0||ee.attribute!==pe||pe&&ee.data!==pe.data)return!0;Z++}return r.attributesNum!==Z||r.index!==R}function g(T,L,z,R){let q={},H=L.attributes,Z=0,ne=z.getAttributes();for(let B in ne)if(ne[B].location>=0){let ee=H[B];ee===void 0&&(B==="instanceMatrix"&&T.instanceMatrix&&(ee=T.instanceMatrix),B==="instanceColor"&&T.instanceColor&&(ee=T.instanceColor));let pe={};pe.attribute=ee,ee&&ee.data&&(pe.data=ee.data),q[B]=pe,Z++}r.attributes=q,r.attributesNum=Z,r.index=R}function _(){let T=r.newAttributes;for(let L=0,z=T.length;L<z;L++)T[L]=0}function m(T){f(T,0)}function f(T,L){let z=r.newAttributes,R=r.enabledAttributes,q=r.attributeDivisors;z[T]=1,R[T]===0&&(i.enableVertexAttribArray(T),R[T]=1),q[T]!==L&&(i.vertexAttribDivisor(T,L),q[T]=L)}function v(){let T=r.newAttributes,L=r.enabledAttributes;for(let z=0,R=L.length;z<R;z++)L[z]!==T[z]&&(i.disableVertexAttribArray(z),L[z]=0)}function S(T,L,z,R,q,H,Z){Z===!0?i.vertexAttribIPointer(T,L,z,q,H):i.vertexAttribPointer(T,L,z,R,q,H)}function M(T,L,z,R){_();let q=R.attributes,H=z.getAttributes(),Z=L.defaultAttributeValues;for(let ne in H){let B=H[ne];if(B.location>=0){let W=q[ne];if(W===void 0&&(ne==="instanceMatrix"&&T.instanceMatrix&&(W=T.instanceMatrix),ne==="instanceColor"&&T.instanceColor&&(W=T.instanceColor)),W!==void 0){let ee=W.normalized,pe=W.itemSize,_e=e.get(W);if(_e===void 0)continue;let te=_e.buffer,Me=_e.type,be=_e.bytesPerElement,xe=Me===i.INT||Me===i.UNSIGNED_INT||W.gpuType===ml;if(W.isInterleavedBufferAttribute){let ie=W.data,De=ie.isInterleavedBuffer===!0?ie.stride:ie.itemSize,Ne=W.offset;if(ie.isInstancedInterleavedBuffer||ie.isInstancedBufferAttribute){for(let we=0;we<B.locationSize;we++)f(B.location+we,ie.meshPerAttribute);T.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let we=0;we<B.locationSize;we++)m(B.location+we);i.bindBuffer(i.ARRAY_BUFFER,te);for(let we=0;we<B.locationSize;we++)S(B.location+we,pe/B.locationSize,Me,ee,De*be,(Ne+pe/B.locationSize*we)*be,xe)}else{if(W.isInstancedBufferAttribute){for(let ie=0;ie<B.locationSize;ie++)f(B.location+ie,W.meshPerAttribute);T.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ie=0;ie<B.locationSize;ie++)m(B.location+ie);i.bindBuffer(i.ARRAY_BUFFER,te);for(let ie=0;ie<B.locationSize;ie++)S(B.location+ie,pe/B.locationSize,Me,ee,pe*be,pe/B.locationSize*ie*be,xe)}}else if(Z!==void 0){let ee=Z[ne];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(B.location,ee);break;case 3:i.vertexAttrib3fv(B.location,ee);break;case 4:i.vertexAttrib4fv(B.location,ee);break;default:i.vertexAttrib1fv(B.location,ee)}}}}v()}function E(){O();for(let T in n){let L=n[T];for(let z in L){let R=L[z];for(let q in R){let H=R[q];for(let Z in H)h(H[Z].object),delete H[Z];delete R[q]}}delete n[T]}}function A(T){if(n[T.id]===void 0)return;let L=n[T.id];for(let z in L){let R=L[z];for(let q in R){let H=R[q];for(let Z in H)h(H[Z].object),delete H[Z];delete R[q]}}delete n[T.id]}function x(T){for(let L in n){let z=n[L];for(let R in z){let q=z[R];if(q[T.id]===void 0)continue;let H=q[T.id];for(let Z in H)h(H[Z].object),delete H[Z];delete q[T.id]}}}function C(T){for(let L in n){let z=n[L],R=T.isInstancedMesh===!0?T.id:0,q=z[R];if(q!==void 0){for(let H in q){let Z=q[H];for(let ne in Z)h(Z[ne].object),delete Z[ne];delete q[H]}delete z[R],Object.keys(z).length===0&&delete n[L]}}}function O(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:I,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:C,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function tx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let u=0;u<h;u++)p+=c[u];t.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function nx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==si&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let C=x===ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Wn&&x!==Ti&&!C&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ot("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:E,samples:A}}function ix(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Bn,a=new ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let u=d.length!==0||p||n!==0||s;return s=p,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){t=h(d,p,0)},this.setState=function(d,p,u){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,S=v*4,M=f.clippingState||null;l.value=M,M=h(g,p,S,u);for(let E=0;E!==S;++E)M[E]=t[E];f.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,p,u,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let f=u+_*4,v=p.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,M=u;S!==_;++S,M+=4)o.copy(d[S]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var qo=class extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new _o(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Si(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kn,blending:Js});r.uniforms.tEquirect.value=t;let o=new pt(s,r),a=t.minFilter;return t.minFilter===ni&&(t.minFilter=zn),new Lr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Cf=256,sx=3,rx=20,$f=256,Qf=16,ox=3,ax=new V,lx=new rt,tc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Lr(1,10,null),this._boxMesh=new pt(new Si(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=ax}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,p=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(lx));let m=new Lr(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=p,l.autoClearDepth=u,l.autoClearStencil=g,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=If(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cf,yh(e))}_fromTexture(e,t){e.mapping===$s||e.mapping===Ur?this._setSize(e.image.length===0?Cf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Rf(e,!1,!1),n=Math.log2(e)-sx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Rf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===$s||e.mapping===Ur?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=If()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=cx(),this._integrationMaterial=hx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Qf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-ox)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/($f*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ux());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Rf(i,e,t){return new qo(i,{minFilter:ni,generateMipmaps:e,type:ii,colorSpace:lo,depthBuffer:t})}function Yo(i,e,t){return new pn({name:i,uniforms:e,vertexShader:yt.cube_vert,fragmentShader:t,side:kn,blending:Js,depthTest:!1,depthWrite:!1})}function cx(){return Yo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$f}u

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
	`)}function hx(){return Yo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qf}},`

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
	`)}function ux(){return Yo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rx}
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
	`)}function If(){return Yo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pf(){return Yo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function fx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(p,u=!1){return p==null?null:u?o(p):r(p)}function r(p){if(p&&p.isTexture){let u=p.mapping;if(u===Es||u===dl)if(e.has(p)){let g=e.get(p).texture;return a(g,p.mapping)}else{let g=p.image;if(g&&g.height>0){let _=new qo(g.height);return _.fromEquirectangularTexture(i,p),e.set(p,_),p.addEventListener("dispose",c),a(_.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let u=p.mapping,g=u===Es||u===dl,_=u===$s||u===Ur;if(g||_){let m=t.get(p),f=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==f)return n===null&&(n=new tc(i)),m=g?n.fromEquirectangular(p,m):n.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,t.set(p,m),m.texture;if(m!==void 0)return m.texture;{let v=p.image;return g&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new tc(i)),m=g?n.fromEquirectangular(p):n.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,t.set(p,m),p.addEventListener("dispose",h),m.texture):null}}}return p}function a(p,u){return u===Es?p.mapping=$s:u===dl&&(p.mapping=Ur),p}function l(p){let u=0,g=6;for(let _=0;_<g;_++)p[_]!==void 0&&u++;return u===g}function c(p){let u=p.target;u.removeEventListener("dispose",c);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function h(p){let u=p.target;u.removeEventListener("dispose",h);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function dx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Gs("WebGLRenderer: "+n+" extension not supported."),s}}}function px(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function h(g){let _=g.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function d(g){let _=g.index,m=g.attributes.position,f=0;if(m===void 0)return;let v=_!==null?_.array.length:m.array.length/3-1,S=m.count>=65535?go:mo,M=new S(Math.ceil(v/3)*6,1),E=M.array;if(_!==null){let x=_.array;f=_.version;for(let C=0,O=0;C<v;C+=3){let I=x[C+0],T=x[C+1],L=x[C+2];E[O++]=I,E[O++]=T,E[O++]=T,E[O++]=L,E[O++]=L,E[O++]=I}}else{f=m.version;for(let x=0,C=0;x<v;x+=3){let O=x+0,I=x+1,T=x+2;E[C++]=O,E[C++]=I,E[C++]=I,E[C++]=T,E[C++]=T,E[C++]=O}}M.version=f;let A=r.get(g);A&&e.remove(A),r.set(g,M)}function p(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&d(g)}else d(g);return r.get(g)}function u(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:p,dispose:u}}function mx(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*o),t.update(p,n,1)}function c(d,p,u){u!==0&&(i.drawElementsInstanced(n,p,r,d*o,u),t.update(p,n,u))}function h(d,p,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,u);let _=0;for(let m=0;m<u;m++)_+=p[m];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function gx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ht("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function xx(i,e,t){let n=new WeakMap,s=new Bt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==d){let O=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",O)};p!==void 0&&p.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;u===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let M=a.attributes.position.count*S,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let A=new Float32Array(M*E*4*d),x=new uo(A,M,E,d);x.type=Ti,x.needsUpdate=!0;let C=S*4;for(let I=0;I<d;I++){let T=m[I],L=f[I],z=v[I],R=M*E*4*I;for(let q=0;q<T.count;q++){let H=q*C;u===!0&&(s.fromBufferAttribute(T,q),A[R+H+0]=s.x,A[R+H+1]=s.y,A[R+H+2]=s.z,A[R+H+3]=0),g===!0&&(s.fromBufferAttribute(L,q),A[R+H+4]=s.x,A[R+H+5]=s.y,A[R+H+6]=s.z,A[R+H+7]=0),_===!0&&(s.fromBufferAttribute(z,q),A[R+H+8]=s.x,A[R+H+9]=s.y,A[R+H+10]=s.z,A[R+H+11]=z.itemSize===4?s.w:1)}}p={count:d,texture:x,size:new Oe(M,E)},n.set(a,p),a.addEventListener("dispose",O)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let g=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function _x(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,p=e.get(c,d);if(r.get(p)!==h&&(e.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return p}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var vx={[jc]:"LINEAR_TONE_MAPPING",[eh]:"REINHARD_TONE_MAPPING",[th]:"CINEON_TONE_MAPPING",[nh]:"ACES_FILMIC_TONE_MAPPING",[sh]:"AGX_TONE_MAPPING",[rh]:"NEUTRAL_TONE_MAPPING",[ih]:"CUSTOM_TONE_MAPPING"};function yx(i,e,t,n,s,r){let o=new Tn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ot;h.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new bt([0,2,0,0,2,0],2));let d=new ja({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new pt(h,d),u=new ji(-1,1,1,-1,0,1),g=null,_=null,m=!1,f,v=null,S=[],M=!1;this.setSize=function(E,A){o.setSize(E,A),a!==null&&a.setSize(E,A),l!==null&&l.setSize(E,A);for(let x=0;x<S.length;x++){let C=S[x];C.setSize&&C.setSize(E,A)}},this.setEffects=function(E){S=E,M=S.length>0&&S[0].isRenderPass===!0;let A=o.width,x=o.height;S.length>0&&a===null&&(a=new Tn(A,x,{type:ii,depthBuffer:!1,stencilBuffer:!1}),l=new Tn(A,x,{type:ii,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&S.some(O=>O.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new $i(A,x),r===!0&&(c.format=es,c.type=Qs)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let O=0;O<S.length;O++){let I=S[O];I.setSize&&I.setSize(A,x),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(E,A){if(m||E.toneMapping===Li&&S.length===0)return!1;if(v=A,A!==null){let x=A.width,C=A.height;(o.width!==x||o.height!==C)&&this.setSize(x,C)}return M===!1&&E.setRenderTarget(o),f=E.toneMapping,E.toneMapping=Li,!0},this.hasRenderPass=function(){return M},this.end=function(E,A){E.toneMapping=f,m=!0;let x=o,C=a;for(let O=0;O<S.length;O++){let I=S[O];I.enabled!==!1&&(I.render(E,C,x,A),I.needsSwap!==!1&&(x=C,C=C===a?l:a))}if(g!==E.outputColorSpace||_!==E.toneMapping){g=E.outputColorSpace,_=E.toneMapping,d.defines={},wt.getTransfer(g)===Ut&&(d.defines.SRGB_TRANSFER="");let O=vx[_];O&&(d.defines[O]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,E.setRenderTarget(v),E.render(p,u),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var jf=new Ln,ed=new $i(1,1),td=new vo(1),nd=new uo,id=new Wa,sd=new _o,Lf=[],Df=[],Nf=new Float32Array(16),Uf=new Float32Array(9),Of=new Float32Array(4);function Br(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Lf[s];if(r===void 0&&(r=new Float32Array(s),Lf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function xn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function _n(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ic(i,e){let t=Df[e];t===void 0&&(t=new Int32Array(e),Df[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Mx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2fv(this.addr,e),_n(t,e)}}function bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;i.uniform3fv(this.addr,e),_n(t,e)}}function Tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4fv(this.addr,e),_n(t,e)}}function wx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,n))return;Of.set(n),i.uniformMatrix2fv(this.addr,!1,Of),_n(t,n)}}function Ax(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,n))return;Uf.set(n),i.uniformMatrix3fv(this.addr,!1,Uf),_n(t,n)}}function Ex(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,n))return;Nf.set(n),i.uniformMatrix4fv(this.addr,!1,Nf),_n(t,n)}}function Cx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2iv(this.addr,e),_n(t,e)}}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3iv(this.addr,e),_n(t,e)}}function Px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4iv(this.addr,e),_n(t,e)}}function Lx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2uiv(this.addr,e),_n(t,e)}}function Nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3uiv(this.addr,e),_n(t,e)}}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4uiv(this.addr,e),_n(t,e)}}function sc(i){return i.version===0&&(i.compareFunction=gh,i.needsUpdate=!0),i}function Ox(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=sc(ed):r=jf,t.setTexture2D(e||r,s)}function Fx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||id,s)}function Bx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=sc(td):r=sd,t.setTextureCube(e||r,s)}function zx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||nd,s)}function kx(i){switch(i){case 5126:return Mx;case 35664:return Sx;case 35665:return bx;case 35666:return Tx;case 35674:return wx;case 35675:return Ax;case 35676:return Ex;case 5124:case 35670:return Cx;case 35667:case 35671:return Rx;case 35668:case 35672:return Ix;case 35669:case 35673:return Px;case 5125:return Lx;case 36294:return Dx;case 36295:return Nx;case 36296:return Ux;case 35678:case 36198:case 36298:case 36306:case 35682:return Ox;case 35679:case 36299:case 36307:return Fx;case 35680:case 36300:case 36308:case 36293:return Bx;case 36289:case 36303:case 36311:case 36292:return zx}}function Gx(i,e){i.uniform1fv(this.addr,e)}function Hx(i,e){let t=Br(e,this.size,2);i.uniform2fv(this.addr,t)}function Vx(i,e){let t=Br(e,this.size,3);i.uniform3fv(this.addr,t)}function Wx(i,e){let t=Br(e,this.size,4);i.uniform4fv(this.addr,t)}function Xx(i,e){let t=Br(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function qx(i,e){let t=Br(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Yx(i,e){let t=Br(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Zx(i,e){i.uniform1iv(this.addr,e)}function Jx(i,e){i.uniform2iv(this.addr,e)}function Kx(i,e){i.uniform3iv(this.addr,e)}function $x(i,e){i.uniform4iv(this.addr,e)}function Qx(i,e){i.uniform1uiv(this.addr,e)}function jx(i,e){i.uniform2uiv(this.addr,e)}function e_(i,e){i.uniform3uiv(this.addr,e)}function t_(i,e){i.uniform4uiv(this.addr,e)}function n_(i,e,t){let n=this.cache,s=e.length,r=ic(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=sc(ed):o=jf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function i_(i,e,t){let n=this.cache,s=e.length,r=ic(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||id,r[o])}function s_(i,e,t){let n=this.cache,s=e.length,r=ic(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=sc(td):o=sd;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function r_(i,e,t){let n=this.cache,s=e.length,r=ic(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||nd,r[o])}function o_(i){switch(i){case 5126:return Gx;case 35664:return Hx;case 35665:return Vx;case 35666:return Wx;case 35674:return Xx;case 35675:return qx;case 35676:return Yx;case 5124:case 35670:return Zx;case 35667:case 35671:return Jx;case 35668:case 35672:return Kx;case 35669:case 35673:return $x;case 5125:return Qx;case 36294:return jx;case 36295:return e_;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return r_}}var Ih=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kx(t.type)}},Ph=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=o_(t.type)}},Lh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ch=/(\w+)(\])?(\[|\.)?/g;function Ff(i,e){i.seq.push(e),i.map[e.id]=e}function a_(i,e,t){let n=i.name,s=n.length;for(Ch.lastIndex=0;;){let r=Ch.exec(n),o=Ch.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ff(t,c===void 0?new Ih(a,i,e):new Ph(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Lh(a),Ff(t,d)),t=d}}}var Fr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);a_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Bf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var l_=37297,c_=0;function h_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var zf=new ft;function u_(i){wt._getMatrix(zf,wt.workingColorSpace,i);let e=`mat3( ${zf.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(i)){case co:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return ot("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function kf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+h_(i.getShaderSource(e),a)}else return r}function f_(i,e){let t=u_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var d_={[jc]:"Linear",[eh]:"Reinhard",[th]:"Cineon",[nh]:"ACESFilmic",[sh]:"AgX",[rh]:"Neutral",[ih]:"Custom"};function p_(i,e){let t=d_[e];return t===void 0?(ot("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ec=new V;function m_(){wt.getLuminanceCoefficients(ec);let i=ec.x.toFixed(4),e=ec.y.toFixed(4),t=ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xo).join(`
`)}function x_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function __(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Xo(i){return i!==""}function Gf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Hf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var v_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dh(i){return i.replace(v_,y_)}function y_(i,e){let t=yt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Dh(t)}var M_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vf(i){return i.replace(M_,S_)}function S_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var b_={[Uo]:"SHADOWMAP_TYPE_PCF",[Dr]:"SHADOWMAP_TYPE_VSM"};function T_(i){return b_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var w_={[Ur]:"ENVMAP_MODE_REFRACTION"};function A_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":w_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var E_={[Qc]:"ENVMAP_BLENDING_MULTIPLY",[rf]:"ENVMAP_BLENDING_MIX",[of]:"ENVMAP_BLENDING_ADD"};function C_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":E_[i.combine]||"ENVMAP_BLENDING_NONE"}function R_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=T_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=A_(t),d=C_(t),p=g_(t),u=x_(r),g=s.createProgram(),_,m,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Xo).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Xo).join(`
`),m.length>0&&(m+=`
`)):(_=[Wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xo).join(`
`),m=[Wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?yt.tonemapping_pars_fragment:"",t.toneMapping!==Li?p_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,f_("linearToOutputTexel",t.outputColorSpace),m_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xo).join(`
`)),o=Dh(o),o=Gf(o,t),o=Hf(o,t),a=Dh(a),a=Gf(a,t),a=Hf(a,t),o=Vf(o),a=Vf(a),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,_=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=f+_+o,S=f+m+a,M=Bf(s,s.VERTEX_SHADER,v),E=Bf(s,s.FRAGMENT_SHADER,S);s.attachShader(g,M),s.attachShader(g,E),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(I){if(i.debug.checkShaderErrors){let T=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(M)||"",z=s.getShaderInfoLog(E)||"",R=T.trim(),q=L.trim(),H=z.trim(),Z=!0,ne=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,E);else{let B=kf(s,M,"vertex"),W=kf(s,E,"fragment");ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+R+`
`+B+`
`+W)}else R!==""?ot("WebGLProgram: Program Info Log:",R):(q===""||H==="")&&(ne=!1);ne&&(I.diagnostics={runnable:Z,programLog:R,vertexShader:{log:q,prefix:_},fragmentShader:{log:H,prefix:m}})}s.deleteShader(M),s.deleteShader(E),x=new Fr(s,g),C=__(s,g)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let C;this.getAttributes=function(){return C===void 0&&A(this),C};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(g,l_)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=c_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=E,this}var I_=0,Nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Uh(e),t.set(e,n)),n}},Uh=class{constructor(e){this.id=I_++,this.code=e,this.usedTimes=0}};function P_(i){return i===Cs||i===Go||i===Ho}function L_(i,e,t,n,s,r){let o=new fo,a=new Nh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,C,O,I,T,L){let z=I.fog,R=T.geometry,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Z=e.get(x.envMap||q,H),ne=p[x.type],B=n.precision;x.precision!==null&&(B=n.getMaxPrecision(x.precision),B!==x.precision&&ot("WebGLProgram.getParameters:",x.precision,"not supported, using",B,"instead."));let W=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,ee=W!==void 0?W.length:0,pe=0;R.morphAttributes.position!==void 0&&(pe=1),R.morphAttributes.normal!==void 0&&(pe=2),R.morphAttributes.color!==void 0&&(pe=3);let _e,te,Me,be;if(ne){let F=Ni[ne];_e=F.vertexShader,te=F.fragmentShader}else{_e=x.vertexShader,te=x.fragmentShader;let F=a.getVertexShaderStage(x),Te=a.getFragmentShaderStage(x);a.update(x,F,Te),Me=F.id,be=Te.id}let xe=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),De=T.isInstancedMesh===!0,Ne=T.isBatchedMesh===!0,we=!!x.map,ye=!!x.matcap,Ve=!!Z,ce=Ve&&Z.isPMREMTexture===!0,Se=!!x.aoMap,Ee=!!x.lightMap,Ue=!!x.bumpMap&&x.wireframe===!1,Pe=!!x.normalMap,je=!!x.displacementMap,Be=!!x.emissiveMap,Le=!!x.metalnessMap,Ye=!!x.roughnessMap,et=x.anisotropy>0,N=x.clearcoat>0,Ke=x.diffuseRoughness>0,ze=x.dispersion>0,Je=x.retroreflectivity>0,ae=x.iridescence>0,Qe=x.sheen>0,Ae=x.transmission>0,fe=et&&!!x.anisotropyMap,b=N&&!!x.clearcoatMap,y=N&&!!x.clearcoatNormalMap,$=N&&!!x.clearcoatRoughnessMap,U=Ke&&!!x.diffuseRoughnessMap,G=ae&&!!x.iridescenceMap,he=ae&&!!x.iridescenceThicknessMap,oe=Qe&&!!x.sheenColorMap,Q=Qe&&!!x.sheenRoughnessMap,j=!!x.specularMap,ve=!!x.specularColorMap,D=!!x.specularIntensityMap,se=Ae&&!!x.transmissionMap,P=Ae&&!!x.thicknessMap,le=!!x.gradientMap,re=!!x.alphaMap,de=x.alphaTest>0,me=!!x.alphaHash,k=!!x.extensions,Y=Li;x.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(Y=i.toneMapping);let ge=ce?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,Ce={shaderID:ne,shaderType:x.type,shaderName:x.name,vertexShader:_e,fragmentShader:te,defines:x.defines,customVertexShaderID:Me,customFragmentShaderID:be,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:B,batching:Ne,batchingColor:Ne&&T._colorsTexture!==null,instancing:De,instancingColor:De&&T.instanceColor!==null,instancingMorph:De&&T.morphTexture!==null,outputColorSpace:xe===null?i.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:we,matcap:ye,envMap:Ve,envMapMode:Ve&&Z.mapping,envMapPMREM:ce,envMapMaxLod:ce?ge.length-1:null,envMapSize:ce?ge[0].width:null,aoMap:Se,lightMap:Ee,bumpMap:Ue,normalMap:Pe,displacementMap:je,emissiveMap:Be,normalMapObjectSpace:Pe&&x.normalMapType===cf,normalMapTangentSpace:Pe&&x.normalMapType===$l,packedNormalMap:Pe&&x.normalMapType===$l&&P_(x.normalMap.format),metalnessMap:Le,roughnessMap:Ye,anisotropy:et,anisotropyMap:fe,clearcoat:N,clearcoatMap:b,clearcoatNormalMap:y,clearcoatRoughnessMap:$,diffuseRoughness:Ke,diffuseRoughnessMap:U,dispersion:ze,retroreflection:Je,iridescence:ae,iridescenceMap:G,iridescenceThicknessMap:he,sheen:Qe,sheenColorMap:oe,sheenRoughnessMap:Q,specularMap:j,specularColorMap:ve,specularIntensityMap:D,transmission:Ae,transmissionMap:se,thicknessMap:P,gradientMap:le,opaque:x.transparent===!1&&x.blending===Nr&&x.alphaToCoverage===!1,alphaMap:re,alphaTest:de,alphaHash:me,combine:x.combine,mapUv:we&&u(x.map.channel),aoMapUv:Se&&u(x.aoMap.channel),lightMapUv:Ee&&u(x.lightMap.channel),bumpMapUv:Ue&&u(x.bumpMap.channel),normalMapUv:Pe&&u(x.normalMap.channel),displacementMapUv:je&&u(x.displacementMap.channel),emissiveMapUv:Be&&u(x.emissiveMap.channel),metalnessMapUv:Le&&u(x.metalnessMap.channel),roughnessMapUv:Ye&&u(x.roughnessMap.channel),anisotropyMapUv:fe&&u(x.anisotropyMap.channel),clearcoatMapUv:b&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:U&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:G&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:he&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&u(x.sheenRoughnessMap.channel),specularMapUv:j&&u(x.specularMap.channel),specularColorMapUv:ve&&u(x.specularColorMap.channel),specularIntensityMapUv:D&&u(x.specularIntensityMap.channel),transmissionMapUv:se&&u(x.transmissionMap.channel),thicknessMapUv:P&&u(x.thicknessMap.channel),alphaMapUv:re&&u(x.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Pe||et),vertexNormals:!!R.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!R.attributes.uv&&(we||re),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||R.attributes.normal===void 0&&Pe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ie,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:pe,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:L.filter(F=>F.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:Y,decodeVideoTexture:we&&x.map.isVideoTexture===!0&&wt.getTransfer(x.map.colorSpace)===Ut,decodeVideoTextureEmissive:Be&&x.emissiveMap.isVideoTexture===!0&&wt.getTransfer(x.emissiveMap.colorSpace)===Ut,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Vn,flipSided:x.side===kn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:k&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(k&&x.extensions.multiDraw===!0||Ne)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function _(x){let C=[];if(x.shaderID?C.push(x.shaderID):(C.push(x.customVertexShaderID),C.push(x.customFragmentShaderID)),x.defines!==void 0)for(let O in x.defines)C.push(O),C.push(x.defines[O]);return x.isRawShaderMaterial===!1&&(m(C,x),f(C,x),C.push(i.outputColorSpace)),C.push(x.customProgramCacheKey),C.join()}function m(x,C){x.push(C.precision),x.push(C.outputColorSpace),x.push(C.envMapMode),x.push(C.envMapPMREM),x.push(C.envMapMaxLod),x.push(C.envMapSize),x.push(C.mapUv),x.push(C.alphaMapUv),x.push(C.lightMapUv),x.push(C.aoMapUv),x.push(C.bumpMapUv),x.push(C.normalMapUv),x.push(C.displacementMapUv),x.push(C.emissiveMapUv),x.push(C.metalnessMapUv),x.push(C.roughnessMapUv),x.push(C.anisotropyMapUv),x.push(C.clearcoatMapUv),x.push(C.clearcoatNormalMapUv),x.push(C.clearcoatRoughnessMapUv),x.push(C.diffuseRoughnessMapUv),x.push(C.iridescenceMapUv),x.push(C.iridescenceThicknessMapUv),x.push(C.sheenColorMapUv),x.push(C.sheenRoughnessMapUv),x.push(C.specularMapUv),x.push(C.specularColorMapUv),x.push(C.specularIntensityMapUv),x.push(C.transmissionMapUv),x.push(C.thicknessMapUv),x.push(C.combine),x.push(C.fogExp2),x.push(C.sizeAttenuation),x.push(C.morphTargetsCount),x.push(C.numSunLights),x.push(C.numDirLights),x.push(C.numPointLights),x.push(C.numSpotLights),x.push(C.numSpotLightMaps),x.push(C.numHemiLights),x.push(C.numRectAreaLights),x.push(C.numSunLightShadows),x.push(C.numDirLightShadows),x.push(C.numPointLightShadows),x.push(C.numSpotLightShadows),x.push(C.numSpotLightShadowsWithMaps),x.push(C.numLightProbes),x.push(C.numLightProbeGrids),x.push(C.shadowMapType),x.push(C.toneMapping),x.push(C.numClippingPlanes),x.push(C.numClipIntersection),x.push(C.depthPacking)}function f(x,C){o.disableAll(),C.instancing&&o.enable(0),C.instancingColor&&o.enable(1),C.instancingMorph&&o.enable(2),C.matcap&&o.enable(3),C.envMap&&o.enable(4),C.normalMapObjectSpace&&o.enable(5),C.normalMapTangentSpace&&o.enable(6),C.clearcoat&&o.enable(7),C.iridescence&&o.enable(8),C.alphaTest&&o.enable(9),C.vertexColors&&o.enable(10),C.vertexAlphas&&o.enable(11),C.vertexUv1s&&o.enable(12),C.vertexUv2s&&o.enable(13),C.vertexUv3s&&o.enable(14),C.vertexTangents&&o.enable(15),C.anisotropy&&o.enable(16),C.alphaHash&&o.enable(17),C.batching&&o.enable(18),C.dispersion&&o.enable(19),C.retroreflection&&o.enable(24),C.diffuseRoughness&&o.enable(25),C.batchingColor&&o.enable(20),C.gradientMap&&o.enable(21),C.packedNormalMap&&o.enable(22),C.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reversedDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),C.numLightProbeGrids>0&&o.enable(22),C.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let C=p[x.type],O;if(C){let I=Ni[C];O=wf.clone(I.uniforms)}else O=x.uniforms;return O}function S(x,C){let O=h.get(C);return O!==void 0?++O.usedTimes:(O=new R_(i,C,x,s),c.push(O),h.set(C,O)),O}function M(x){if(--x.usedTimes===0){let C=c.indexOf(x);c[C]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){a.remove(x)}function A(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:A}}function D_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function N_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Xf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function qf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(p){let u=0;return p.isInstancedMesh&&(u+=2),p.isSkinnedMesh&&(u+=1),u}function a(p,u,g,_,m,f){let v=i[e];return v===void 0?(v={id:p.id,object:p,geometry:u,material:g,materialVariant:o(p),groupOrder:_,renderOrder:p.renderOrder,z:m,group:f},i[e]=v):(v.id=p.id,v.object=p,v.geometry=u,v.material=g,v.materialVariant=o(p),v.groupOrder=_,v.renderOrder=p.renderOrder,v.z=m,v.group=f),e++,v}function l(p,u,g,_,m,f,v){v.reversedDepth===!0&&(m=-m);let S=a(p,u,g,_,m,f);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):t.push(S)}function c(p,u,g,_,m,f){let v=a(p,u,g,_,m,f);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function h(p,u){t.length>1&&t.sort(p||N_),n.length>1&&n.sort(u||Xf),s.length>1&&s.sort(u||Xf)}function d(){for(let p=e,u=i.length;p<u;p++){let g=i[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function U_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new qf,i.set(n,[o])):s>=r.length?(o=new qf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function O_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new rt};break;case"SpotLight":t={position:new V,direction:new V,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function F_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var B_=0;function z_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function k_(i){let e=new O_,t=F_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let s=new V,r=new Vt,o=new Vt;function a(c){let h=0,d=0,p=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let u=0,g=0,_=0,m=0,f=0,v=0,S=0,M=0,E=0,A=0,x=0,C=0,O=0,I=0;c.sort(z_);for(let L=0,z=c.length;L<z;L++){let R=c[L],q=R.color,H=R.intensity,Z=R.distance,ne=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Cs?ne=R.shadow.map.texture:ne=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=q.r*H,d+=q.g*H,p+=q.b*H;else if(R.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(R.sh.coefficients[B],H);I++}else if(R.isSunLight){let B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let W=R.shadow,ee=t.get(R);ee.shadowIntensity=W.intensity,ee.shadowBias=W.bias,ee.shadowNormalBias=W.normalBias,ee.shadowRadius=W.radius,ee.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[g]=ee,n.sunShadowMap[g]=ne;let pe=W.getViewportCount();for(let _e=0;_e<pe;_e++)n.sunShadowMatrix[_+_e]=W.getMatrix(_e),n.sunShadowCascade[_+_e]=W._cascadeData[_e];_+=pe,g++}n.sun[u]=B,u++}else if(R.isDirectionalLight){let B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let W=R.shadow,ee=t.get(R);ee.shadowIntensity=W.intensity,ee.shadowBias=W.bias,ee.shadowNormalBias=W.normalBias,ee.shadowRadius=W.radius,ee.shadowMapSize=W.mapSize,n.directionalShadow[m]=ee,n.directionalShadowMap[m]=ne,n.directionalShadowMatrix[m]=R.shadow.matrix,E++}n.directional[m]=B,m++}else if(R.isSpotLight){let B=e.get(R);B.position.setFromMatrixPosition(R.matrixWorld),B.color.copy(q).multiplyScalar(H),B.distance=Z,B.coneCos=Math.cos(R.angle),B.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),B.decay=R.decay,n.spot[v]=B;let W=R.shadow;if(R.map&&(n.spotLightMap[C]=R.map,C++,W.updateMatrices(R),R.castShadow&&O++),n.spotLightMatrix[v]=W.matrix,R.castShadow){let ee=t.get(R);ee.shadowIntensity=W.intensity,ee.shadowBias=W.bias,ee.shadowNormalBias=W.normalBias,ee.shadowRadius=W.radius,ee.shadowMapSize=W.mapSize,n.spotShadow[v]=ee,n.spotShadowMap[v]=ne,x++}v++}else if(R.isRectAreaLight){let B=e.get(R);B.color.copy(q).multiplyScalar(H),B.halfWidth.set(R.width*.5,0,0),B.halfHeight.set(0,R.height*.5,0),n.rectArea[S]=B,S++}else if(R.isPointLight){let B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),B.distance=R.distance,B.decay=R.decay,R.castShadow){let W=R.shadow,ee=t.get(R);ee.shadowIntensity=W.intensity,ee.shadowBias=W.bias,ee.shadowNormalBias=W.normalBias,ee.shadowRadius=W.radius,ee.shadowMapSize=W.mapSize,ee.shadowCameraNear=W.camera.near,ee.shadowCameraFar=W.camera.far,n.pointShadow[f]=ee,n.pointShadowMap[f]=ne,n.pointShadowMatrix[f]=R.shadow.matrix,A++}n.point[f]=B,f++}else if(R.isHemisphereLight){let B=e.get(R);B.skyColor.copy(R.color).multiplyScalar(H),B.groundColor.copy(R.groundColor).multiplyScalar(H),n.hemi[M]=B,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ze.LTC_FLOAT_1,n.rectAreaLTC2=Ze.LTC_FLOAT_2):(n.rectAreaLTC1=Ze.LTC_HALF_1,n.rectAreaLTC2=Ze.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=p;let T=n.hash;(T.sunLength!==u||T.directionalLength!==m||T.pointLength!==f||T.spotLength!==v||T.rectAreaLength!==S||T.hemiLength!==M||T.numSunShadows!==g||T.numDirectionalShadows!==E||T.numPointShadows!==A||T.numSpotShadows!==x||T.numSpotMaps!==C||T.numLightProbes!==I)&&(n.sun.length=u,n.directional.length=m,n.spot.length=v,n.rectArea.length=S,n.point.length=f,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+C-O,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=I,T.sunLength=u,T.directionalLength=m,T.pointLength=f,T.spotLength=v,T.rectAreaLength=S,T.hemiLength=M,T.numSunShadows=g,T.numDirectionalShadows=E,T.numPointShadows=A,T.numSpotShadows=x,T.numSpotMaps=C,T.numLightProbes=I,n.version=B_++)}function l(c,h){let d=0,p=0,u=0,g=0,_=0,m=0,f=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let M=c[v];if(M.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(f),d++}else if(M.isDirectionalLight){let E=n.directional[p];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),p++}else if(M.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),g++}else if(M.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),o.identity(),r.copy(M.matrixWorld),r.premultiply(f),o.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let E=n.point[u];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),u++}else if(M.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(f),m++}}}return{setup:a,setupView:l,state:n}}function Yf(i){let e=new k_(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),s.sort((d,p)=>d.priority-p.priority||d.id-p.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function G_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Yf(i),e.set(s,[a])):r>=o.length?(a=new Yf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var H_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V_=`uniform sampler2D shadow_pass;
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
}`,W_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],X_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Zf=new Vt,Wo=new V,Rh=new V;function q_(i,e,t){let n=new ms,s=new Oe,r=new Oe,o=new Bt,a=new el,l=new tl,c={},h=t.maxTextureSize,d={[As]:kn,[kn]:As,[Vn]:Vn},p=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:H_,fragmentShader:V_}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let g=new Ot;g.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new pt(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uo;let f=this.type;this.render=function(A,x,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===zu&&(ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Uo);let O=i.getRenderTarget(),I=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Js),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let z=f!==this.type;z&&x.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(q=>q.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,q=A.length;R<q;R++){let H=A[R],Z=H.shadow;if(Z===void 0){ot("WebGLShadowMap:",H,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let ne=Z.getFrameExtents();s.multiply(ne),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ne.x),s.x=r.x*ne.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ne.y),s.y=r.y*ne.y,Z.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=B,Z.map===null||z===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Dr){if(H.isPointLight){ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new Tn(s.x,s.y,{format:Cs,type:ii,minFilter:zn,magFilter:zn,generateMipmaps:!1}),Z.map.texture.name=H.name+".shadowMap",Z.map.depthTexture=new $i(s.x,s.y,Ti),Z.map.depthTexture.name=H.name+".shadowMapDepth",Z.map.depthTexture.format=Ji,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=yn,Z.map.depthTexture.magFilter=yn}else H.isPointLight?(Z.map=new qo(s.x),Z.map.depthTexture=new vo(s.x,bi)):(Z.map=new Tn(s.x,s.y),Z.map.depthTexture=new $i(s.x,s.y,bi)),Z.map.depthTexture.name=H.name+".shadowMap",Z.map.depthTexture.format=Ji,this.type===Uo?(Z.map.depthTexture.compareFunction=B?mh:ph,Z.map.depthTexture.minFilter=zn,Z.map.depthTexture.magFilter=zn):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=yn,Z.map.depthTexture.magFilter=yn);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let W=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();H.isPointLight!==!0&&Z.updateMatrices(H,C);let ee=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:C.layers;for(let pe=0;pe<W;pe++){let _e=Z.getCamera(pe);if(H.isPointLight){let te=Z.camera,Me=Z.matrix,be=H.distance||te.far;be!==te.far&&(te.far=be,te.updateProjectionMatrix()),Wo.setFromMatrixPosition(H.matrixWorld),te.position.copy(Wo),Rh.copy(te.position),Rh.add(W_[pe]),te.up.copy(X_[pe]),te.lookAt(Rh),te.updateMatrixWorld(),Me.makeTranslation(-Wo.x,-Wo.y,-Wo.z),Zf.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(Zf,te.coordinateSystem,te.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)i.setRenderTarget(Z.map,pe),i.clear();else{pe===0&&(i.setRenderTarget(Z.map),i.clear());let te=Z.getViewport(pe);o.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),L.viewport(o)}n=Z.getFrustum(pe),M(x,C,_e,H,ee,this.type)}Z.isPointLightShadow!==!0&&this.type===Dr&&v(Z,C),Z.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(O,I,T)};function v(A,x){let C=e.update(_);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null?A.mapPass=new Tn(s.x,s.y,{format:Cs,type:ii}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),p.uniforms.shadow_pass.value=A.map.depthTexture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(x,null,C,p,_,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(x,null,C,u,_,null)}function S(A,x,C,O){let I=null,T=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(T!==void 0)I=T;else if(I=C.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=I.uuid,z=x.uuid,R=c[L];R===void 0&&(R={},c[L]=R);let q=R[z];q===void 0&&(q=I.clone(),R[z]=q,x.addEventListener("dispose",E)),I=q}if(I.visible=x.visible,I.wireframe=x.wireframe,O===Dr?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:d[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,C.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let L=i.properties.get(I);L.light=C}return I}function M(A,x,C,O,I,T){if(A.visible===!1)return;if(A.layers.test(I)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&T===Dr)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);let R=e.update(A),q=A.material;if(Array.isArray(q)){let H=R.groups;for(let Z=0,ne=H.length;Z<ne;Z++){let B=H[Z],W=q[B.materialIndex];if(W&&W.visible){let ee=S(A,W,O,T);A.onBeforeShadow(i,A,x,C,R,ee,B),i.renderBufferDirect(C,null,R,ee,A,B),A.onAfterShadow(i,A,x,C,R,ee,B)}}}else if(q.visible){let H=S(A,q,O,T);A.onBeforeShadow(i,A,x,C,R,H,null),i.renderBufferDirect(C,null,R,H,A,null),A.onAfterShadow(i,A,x,C,R,H,null)}}let z=A.children;for(let R=0,q=z.length;R<q;R++)M(z[R],x,C,O,I,T)}function E(A){A.target.removeEventListener("dispose",E);for(let C in c){let O=c[C],I=A.target.uuid;I in O&&(O[I].dispose(),delete O[I])}}}function Y_(i,e){function t(){let D=!1,se=new Bt,P=null,le=new Bt(0,0,0,0);return{setMask:function(re){P!==re&&!D&&(i.colorMask(re,re,re,re),P=re)},setLocked:function(re){D=re},setClear:function(re,de,me,k,Y){Y===!0&&(re*=k,de*=k,me*=k),se.set(re,de,me,k),le.equals(se)===!1&&(i.clearColor(re,de,me,k),le.copy(se))},reset:function(){D=!1,P=null,le.set(-1,0,0,0)}}}function n(){let D=!1,se=!1,P=null,le=null,re=null;return{setReversed:function(de){if(se!==de){let me=e.get("EXT_clip_control");de?me.clipControlEXT(me.LOWER_LEFT_EXT,me.ZERO_TO_ONE_EXT):me.clipControlEXT(me.LOWER_LEFT_EXT,me.NEGATIVE_ONE_TO_ONE_EXT),se=de;let k=re;re=null,this.setClear(k)}},getReversed:function(){return se},setTest:function(de){de?ie(i.DEPTH_TEST):De(i.DEPTH_TEST)},setMask:function(de){P!==de&&!D&&(i.depthMask(de),P=de)},setFunc:function(de){if(se&&(de=vf[de]),le!==de){switch(de){case Da:i.depthFunc(i.NEVER);break;case Na:i.depthFunc(i.ALWAYS);break;case Ua:i.depthFunc(i.LESS);break;case _r:i.depthFunc(i.LEQUAL);break;case Oa:i.depthFunc(i.EQUAL);break;case Fa:i.depthFunc(i.GEQUAL);break;case Ba:i.depthFunc(i.GREATER);break;case za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}le=de}},setLocked:function(de){D=de},setClear:function(de){re!==de&&(re=de,se&&(de=1-de),i.clearDepth(de))},reset:function(){D=!1,P=null,le=null,re=null,se=!1}}}function s(){let D=!1,se=null,P=null,le=null,re=null,de=null,me=null,k=null,Y=null;return{setTest:function(ge){D||(ge?ie(i.STENCIL_TEST):De(i.STENCIL_TEST))},setMask:function(ge){se!==ge&&!D&&(i.stencilMask(ge),se=ge)},setFunc:function(ge,Ce,F){(P!==ge||le!==Ce||re!==F)&&(i.stencilFunc(ge,Ce,F),P=ge,le=Ce,re=F)},setOp:function(ge,Ce,F){(de!==ge||me!==Ce||k!==F)&&(i.stencilOp(ge,Ce,F),de=ge,me=Ce,k=F)},setLocked:function(ge){D=ge},setClear:function(ge){Y!==ge&&(i.clearStencil(ge),Y=ge)},reset:function(){D=!1,se=null,P=null,le=null,re=null,de=null,me=null,k=null,Y=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},d={},p={},u=new WeakMap,g=[],_=null,m=!1,f=null,v=null,S=null,M=null,E=null,A=null,x=null,C=new rt(0,0,0),O=0,I=!1,T=null,L=null,z=null,R=null,q=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,ne=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(B)[1]),Z=ne>=1):B.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),Z=ne>=2);let W=null,ee={},pe=i.getParameter(i.SCISSOR_BOX),_e=i.getParameter(i.VIEWPORT),te=new Bt().fromArray(pe),Me=new Bt().fromArray(_e);function be(D,se,P,le){let re=new Uint8Array(4),de=i.createTexture();i.bindTexture(D,de),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let me=0;me<P;me++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,le,0,i.RGBA,i.UNSIGNED_BYTE,re):i.texImage2D(se+me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,re);return de}let xe={};xe[i.TEXTURE_2D]=be(i.TEXTURE_2D,i.TEXTURE_2D,1),xe[i.TEXTURE_CUBE_MAP]=be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[i.TEXTURE_2D_ARRAY]=be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xe[i.TEXTURE_3D]=be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(i.DEPTH_TEST),o.setFunc(_r),Ue(!1),Pe(Yc),ie(i.CULL_FACE),Se(Js);function ie(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function De(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Ne(D,se){return p[D]!==se?(i.bindFramebuffer(D,se),p[D]=se,D===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=se),D===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=se),!0):!1}function we(D,se){let P=g,le=!1;if(D){P=u.get(se),P===void 0&&(P=[],u.set(se,P));let re=D.textures;if(P.length!==re.length||P[0]!==i.COLOR_ATTACHMENT0){for(let de=0,me=re.length;de<me;de++)P[de]=i.COLOR_ATTACHMENT0+de;P.length=re.length,le=!0}}else P[0]!==i.BACK&&(P[0]=i.BACK,le=!0);le&&i.drawBuffers(P)}function ye(D){return _!==D?(i.useProgram(D),_=D,!0):!1}let Ve={[Ks]:i.FUNC_ADD,[Gu]:i.FUNC_SUBTRACT,[Hu]:i.FUNC_REVERSE_SUBTRACT};Ve[Vu]=i.MIN,Ve[Wu]=i.MAX;let ce={[Xu]:i.ZERO,[qu]:i.ONE,[Yu]:i.SRC_COLOR,[Kc]:i.SRC_ALPHA,[ju]:i.SRC_ALPHA_SATURATE,[$u]:i.DST_COLOR,[Ju]:i.DST_ALPHA,[Zu]:i.ONE_MINUS_SRC_COLOR,[$c]:i.ONE_MINUS_SRC_ALPHA,[Qu]:i.ONE_MINUS_DST_COLOR,[Ku]:i.ONE_MINUS_DST_ALPHA,[ef]:i.CONSTANT_COLOR,[tf]:i.ONE_MINUS_CONSTANT_COLOR,[nf]:i.CONSTANT_ALPHA,[sf]:i.ONE_MINUS_CONSTANT_ALPHA};function Se(D,se,P,le,re,de,me,k,Y,ge){if(D===Js){m===!0&&(De(i.BLEND),m=!1);return}if(m===!1&&(ie(i.BLEND),m=!0),D!==ku){if(D!==f||ge!==I){if((v!==Ks||E!==Ks)&&(i.blendEquation(i.FUNC_ADD),v=Ks,E=Ks),ge)switch(D){case Nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ti:i.blendFunc(i.ONE,i.ONE);break;case Zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ht("WebGLState: Invalid blending: ",D);break}else switch(D){case Nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ti:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zc:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jc:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",D);break}S=null,M=null,A=null,x=null,C.set(0,0,0),O=0,f=D,I=ge}return}re=re||se,de=de||P,me=me||le,(se!==v||re!==E)&&(i.blendEquationSeparate(Ve[se],Ve[re]),v=se,E=re),(P!==S||le!==M||de!==A||me!==x)&&(i.blendFuncSeparate(ce[P],ce[le],ce[de],ce[me]),S=P,M=le,A=de,x=me),(k.equals(C)===!1||Y!==O)&&(i.blendColor(k.r,k.g,k.b,Y),C.copy(k),O=Y),f=D,I=!1}function Ee(D,se){D.side===Vn?De(i.CULL_FACE):ie(i.CULL_FACE);let P=D.side===kn;se&&(P=!P),Ue(P),D.blending===Nr&&D.transparent===!1?Se(Js):Se(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let le=D.stencilWrite;a.setTest(le),le&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Be(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):De(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(D){T!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),T=D)}function Pe(D){D!==Fu?(ie(i.CULL_FACE),D!==L&&(D===Yc?i.cullFace(i.BACK):D===Bu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):De(i.CULL_FACE),L=D}function je(D){D!==z&&(Z&&i.lineWidth(D),z=D)}function Be(D,se,P){D?(ie(i.POLYGON_OFFSET_FILL),(R!==se||q!==P)&&(R=se,q=P,o.getReversed()&&(se=-se,P=-P),i.polygonOffset(se,P))):De(i.POLYGON_OFFSET_FILL)}function Le(D){D?ie(i.SCISSOR_TEST):De(i.SCISSOR_TEST)}function Ye(D){D===void 0&&(D=i.TEXTURE0+H-1),W!==D&&(i.activeTexture(D),W=D)}function et(D,se,P){P===void 0&&(W===null?P=i.TEXTURE0+H-1:P=W);let le=ee[P];le===void 0&&(le={type:void 0,texture:void 0},ee[P]=le),(le.type!==D||le.texture!==se)&&(W!==P&&(i.activeTexture(P),W=P),i.bindTexture(D,se||xe[D]),le.type=D,le.texture=se)}function N(){let D=ee[W];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Ke(){try{i.compressedTexImage2D(...arguments)}catch(D){ht("WebGLState:",D)}}function ze(){try{i.compressedTexImage3D(...arguments)}catch(D){ht("WebGLState:",D)}}function Je(){try{i.texSubImage2D(...arguments)}catch(D){ht("WebGLState:",D)}}function ae(){try{i.texSubImage3D(...arguments)}catch(D){ht("WebGLState:",D)}}function Qe(){try{i.compressedTexSubImage2D(...arguments)}catch(D){ht("WebGLState:",D)}}function Ae(){try{i.compressedTexSubImage3D(...arguments)}catch(D){ht("WebGLState:",D)}}function fe(){try{i.texStorage2D(...arguments)}catch(D){ht("WebGLState:",D)}}function b(){try{i.texStorage3D(...arguments)}catch(D){ht("WebGLState:",D)}}function y(){try{i.texImage2D(...arguments)}catch(D){ht("WebGLState:",D)}}function $(){try{i.texImage3D(...arguments)}catch(D){ht("WebGLState:",D)}}function U(D){return d[D]!==void 0?d[D]:i.getParameter(D)}function G(D,se){d[D]!==se&&(i.pixelStorei(D,se),d[D]=se)}function he(D){te.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),te.copy(D))}function oe(D){Me.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Me.copy(D))}function Q(D,se){let P=c.get(se);P===void 0&&(P=new WeakMap,c.set(se,P));let le=P.get(D);le===void 0&&(le=i.getUniformBlockIndex(se,D.name),i.uniformBlockBinding(se,le,le),P.set(D,le))}function j(D,se,P){let re=c.get(se).get(D);l[re]!==P&&(i.bindBufferBase(i.UNIFORM_BUFFER,re,P),l[re]=P)}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},W=null,ee={},p={},l={},u=new WeakMap,g=[],_=null,m=!1,f=null,v=null,S=null,M=null,E=null,A=null,x=null,C=new rt(0,0,0),O=0,I=!1,T=null,L=null,z=null,R=null,q=null,te.set(0,0,i.canvas.width,i.canvas.height),Me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:De,bindFramebuffer:Ne,drawBuffers:we,useProgram:ye,setBlending:Se,setMaterial:Ee,setFlipSided:Ue,setCullFace:Pe,setLineWidth:je,setPolygonOffset:Be,setScissorTest:Le,activeTexture:Ye,bindTexture:et,unbindTexture:N,compressedTexImage2D:Ke,compressedTexImage3D:ze,texImage2D:y,texImage3D:$,pixelStorei:G,getParameter:U,updateUBOMapping:Q,uniformBlockBinding:j,texStorage2D:fe,texStorage3D:b,texSubImage2D:Je,texSubImage3D:ae,compressedTexSubImage2D:Qe,compressedTexSubImage3D:Ae,scissor:he,viewport:oe,reset:ve}}function Z_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,h=new WeakMap,d=new Set,p,u=new WeakMap,g=new Set,_=new FinalizationRegistry(b=>g.delete(b)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(b,y){return m?new OffscreenCanvas(b,y):Mr("canvas")}function v(b,y,$){let U=1,G=fe(b);if((G.width>$||G.height>$)&&(U=$/Math.max(G.width,G.height)),U<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let he=Math.floor(U*G.width),oe=Math.floor(U*G.height);p===void 0&&(p=f(he,oe));let Q=y?f(he,oe):p;return Q.width=he,Q.height=oe,Q.getContext("2d").drawImage(b,0,0,he,oe),ot("WebGLRenderer: Texture has been resized from ("+G.width+"x"+G.height+") to ("+he+"x"+oe+")."),Q}else return"data"in b&&ot("WebGLRenderer: Image in DataTexture is too big ("+G.width+"x"+G.height+")."),b;return b}function S(b){return b.generateMipmaps}function M(b){i.generateMipmap(b)}function E(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(b,y,$,U,G,he=!1){if(b!==null){if(i[b]!==void 0)return i[b];ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let oe;U&&(oe=e.get("EXT_texture_norm16"),oe||ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=y;if(y===i.RED&&($===i.FLOAT&&(Q=i.R32F),$===i.HALF_FLOAT&&(Q=i.R16F),$===i.UNSIGNED_BYTE&&(Q=i.R8),$===i.UNSIGNED_SHORT&&oe&&(Q=oe.R16_EXT),$===i.SHORT&&oe&&(Q=oe.R16_SNORM_EXT)),y===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(Q=i.R8UI),$===i.UNSIGNED_SHORT&&(Q=i.R16UI),$===i.UNSIGNED_INT&&(Q=i.R32UI),$===i.BYTE&&(Q=i.R8I),$===i.SHORT&&(Q=i.R16I),$===i.INT&&(Q=i.R32I)),y===i.RG&&($===i.FLOAT&&(Q=i.RG32F),$===i.HALF_FLOAT&&(Q=i.RG16F),$===i.UNSIGNED_BYTE&&(Q=i.RG8),$===i.UNSIGNED_SHORT&&oe&&(Q=oe.RG16_EXT),$===i.SHORT&&oe&&(Q=oe.RG16_SNORM_EXT)),y===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(Q=i.RG8UI),$===i.UNSIGNED_SHORT&&(Q=i.RG16UI),$===i.UNSIGNED_INT&&(Q=i.RG32UI),$===i.BYTE&&(Q=i.RG8I),$===i.SHORT&&(Q=i.RG16I),$===i.INT&&(Q=i.RG32I)),y===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),$===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),$===i.UNSIGNED_INT&&(Q=i.RGB32UI),$===i.BYTE&&(Q=i.RGB8I),$===i.SHORT&&(Q=i.RGB16I),$===i.INT&&(Q=i.RGB32I)),y===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),$===i.UNSIGNED_INT&&(Q=i.RGBA32UI),$===i.BYTE&&(Q=i.RGBA8I),$===i.SHORT&&(Q=i.RGBA16I),$===i.INT&&(Q=i.RGBA32I)),y===i.RGB&&($===i.UNSIGNED_SHORT&&oe&&(Q=oe.RGB16_EXT),$===i.SHORT&&oe&&(Q=oe.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),y===i.RGBA){let j=he?co:wt.getTransfer(G);$===i.FLOAT&&(Q=i.RGBA32F),$===i.HALF_FLOAT&&(Q=i.RGBA16F),$===i.UNSIGNED_BYTE&&(Q=j===Ut?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&oe&&(Q=oe.RGBA16_EXT),$===i.SHORT&&oe&&(Q=oe.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(b,y){let $;return b?y===null||y===bi||y===Qs?$=i.DEPTH24_STENCIL8:y===Ti?$=i.DEPTH32F_STENCIL8:y===Or&&($=i.DEPTH24_STENCIL8,ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===bi||y===Qs?$=i.DEPTH_COMPONENT24:y===Ti?$=i.DEPTH_COMPONENT32F:y===Or&&($=i.DEPTH_COMPONENT16),$}function C(b,y){return S(b)===!0||b.isFramebufferTexture&&b.minFilter!==yn&&b.minFilter!==zn?Math.log2(Math.max(y.width,y.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?y.mipmaps.length:1}function O(b){let y=new WeakRef(b);n.get(b).__ref=y,g.add(y),_.register(b,y,y)}function I(b){let y=n.get(b).__ref;y!==void 0&&(g.delete(y),_.unregister(y))}function T(b){z(b.target)}function L(b){R(b.target)}function z(b){b.removeEventListener("dispose",T),I(b),H(b),b.isVideoTexture&&h.delete(b),b.isHTMLTexture&&d.delete(b)}function R(b){b.removeEventListener("dispose",L),I(b),ne(b)}function q(){for(let b of g){let y=b.deref();y!==void 0&&(y.isRenderTarget===!0?R(y):z(y))}g.clear(),d.clear()}function H(b){let y=n.get(b);if(y.__webglInit===void 0)return;let $=b.source,U=u.get($);if(U){let G=U[y.__cacheKey];G.usedTimes--,G.usedTimes===0&&Z(b),Object.keys(U).length===0&&u.delete($)}n.remove(b)}function Z(b){let y=n.get(b);i.deleteTexture(y.__webglTexture);let $=b.source,U=u.get($);delete U[y.__cacheKey],o.memory.textures--}function ne(b){let y=n.get(b);y.__depthDisposeCallback&&y.__depthDisposeCallback();let $=b.depthTexture;if($&&$.renderTarget===b&&z($),b.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(y.__webglFramebuffer[G]))for(let he=0;he<y.__webglFramebuffer[G].length;he++)i.deleteFramebuffer(y.__webglFramebuffer[G][he]);else i.deleteFramebuffer(y.__webglFramebuffer[G]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[G])}else{if(Array.isArray(y.__webglFramebuffer))for(let G=0;G<y.__webglFramebuffer.length;G++)i.deleteFramebuffer(y.__webglFramebuffer[G]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let G=0;G<y.__webglColorRenderbuffer.length;G++)y.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[G]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let U=b.textures;for(let G=0,he=U.length;G<he;G++){let oe=n.get(U[G]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),o.memory.textures--),n.remove(U[G])}n.remove(b)}let B=0;function W(){B=0}function ee(){return B}function pe(b){B=b}function _e(){let b=B;return b>=s.maxTextures&&ot("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,b}function te(b){let y=[];return y.push(b.wrapS),y.push(b.wrapT),y.push(b.wrapR||0),y.push(b.magFilter),y.push(b.minFilter),y.push(b.anisotropy),y.push(b.internalFormat),y.push(b.format),y.push(b.type),y.push(b.generateMipmaps),y.push(b.mipmapsAutoUpdate),y.push(b.premultiplyAlpha),y.push(b.flipY),y.push(b.unpackAlignment),y.push(b.colorSpace),y.join()}function Me(b,y){let $=n.get(b);if(b.isVideoTexture&&Qe(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&$.__version!==b.version){let U=b.image;if(U===null)ot("WebGLRenderer: Texture marked for update but no image data found.");else if(U.complete===!1)ot("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee($,b,y);return}}else b.isExternalTexture&&($.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+y)}function be(b,y){let $=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&$.__version!==b.version){Ee($,b,y);return}else b.isExternalTexture&&($.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+y)}function xe(b,y){let $=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&$.__version!==b.version){Ee($,b,y);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+y)}function ie(b,y){let $=n.get(b);if(b.version>0&&$.__version!==b.version){Ue($,b,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+y)}let De={[vr]:i.REPEAT,[Ri]:i.CLAMP_TO_EDGE,[ka]:i.MIRRORED_REPEAT},Ne={[yn]:i.NEAREST,[af]:i.NEAREST_MIPMAP_NEAREST,[Oo]:i.NEAREST_MIPMAP_LINEAR,[zn]:i.LINEAR,[pl]:i.LINEAR_MIPMAP_NEAREST,[ni]:i.LINEAR_MIPMAP_LINEAR},we={[uf]:i.NEVER,[gh]:i.ALWAYS,[ff]:i.LESS,[ph]:i.LEQUAL,[df]:i.EQUAL,[mh]:i.GEQUAL,[pf]:i.GREATER,[mf]:i.NOTEQUAL};function ye(b,y){if(y.type===Ti&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===zn||y.magFilter===pl||y.magFilter===Oo||y.magFilter===ni||y.minFilter===zn||y.minFilter===pl||y.minFilter===Oo||y.minFilter===ni)&&ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,De[y.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,De[y.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,De[y.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,Ne[y.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,Ne[y.minFilter]),y.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,we[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===yn||y.minFilter!==Oo&&y.minFilter!==ni||y.type===Ti&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ve(b,y){let $=!1;b.__webglInit===void 0&&(b.__webglInit=!0,y.addEventListener("dispose",T),O(y));let U=y.source,G=u.get(U);G===void 0&&(G={},u.set(U,G));let he=te(y);if(he!==b.__cacheKey){G[he]===void 0&&(G[he]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),G[he].usedTimes++;let oe=G[b.__cacheKey];oe!==void 0&&(G[b.__cacheKey].usedTimes--,oe.usedTimes===0&&Z(y)),b.__cacheKey=he,b.__webglTexture=G[he].texture}return $}function ce(b,y,$){return Math.floor(Math.floor(b/$)/y)}function Se(b,y,$,U){let he=b.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,$,U,y.data);else{he.sort((D,se)=>D.start-se.start);let oe=0;for(let D=1;D<he.length;D++){let se=he[oe],P=he[D],le=se.start+se.count,re=ce(P.start,y.width,4),de=ce(se.start,y.width,4);P.start<=le+1&&re===de&&ce(P.start+P.count-1,y.width,4)===re?se.count=Math.max(se.count,P.start+P.count-se.start):(++oe,he[oe]=P)}he.length=oe+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let D=0,se=he.length;D<se;D++){let P=he[D],le=Math.floor(P.start/4),re=Math.ceil(P.count/4),de=le%y.width,me=Math.floor(le/y.width),k=re,Y=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,me),t.texSubImage2D(i.TEXTURE_2D,0,de,me,k,Y,$,U,y.data)}b.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function Ee(b,y,$){let U=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(U=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(U=i.TEXTURE_3D);let G=Ve(b,y),he=y.source;t.bindTexture(U,b.__webglTexture,i.TEXTURE0+$);let oe=n.get(he);if(he.version!==oe.__version||G===!0){if(t.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let Y=wt.getPrimaries(wt.workingColorSpace),ge=y.colorSpace===ts?null:wt.getPrimaries(y.colorSpace),Ce=y.colorSpace===ts||Y===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let j=v(y.image,!1,s.maxTextureSize);j=Ae(y,j);let ve=r.convert(y.format,y.colorSpace),D=r.convert(y.type),se=A(y.internalFormat,ve,D,y.normalized,y.colorSpace,y.isVideoTexture);ye(U,y);let P,le=y.mipmaps,re=y.isVideoTexture!==!0,de=oe.__version===void 0||G===!0,me=he.dataReady,k=C(y,j);if(y.isDepthTexture)se=x(y.format===es,y.type),de&&(re?t.texStorage2D(i.TEXTURE_2D,1,se,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,se,j.width,j.height,0,ve,D,null));else if(y.isDataTexture)if(le.length>0){re&&de&&t.texStorage2D(i.TEXTURE_2D,k,se,le[0].width,le[0].height);for(let Y=0,ge=le.length;Y<ge;Y++)P=le[Y],re?me&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,P.width,P.height,ve,D,P.data):t.texImage2D(i.TEXTURE_2D,Y,se,P.width,P.height,0,ve,D,P.data);y.generateMipmaps=!1}else re?(de&&t.texStorage2D(i.TEXTURE_2D,k,se,j.width,j.height),me&&Se(y,j,ve,D)):t.texImage2D(i.TEXTURE_2D,0,se,j.width,j.height,0,ve,D,j.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){re&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,k,se,le[0].width,le[0].height,j.depth);for(let Y=0,ge=le.length;Y<ge;Y++)if(P=le[Y],y.format!==si)if(ve!==null)if(re){if(me)if(y.layerUpdates.size>0){let Ce=Eh(P.width,P.height,y.format,y.type);for(let F of y.layerUpdates){let Te=P.data.subarray(F*Ce/P.data.BYTES_PER_ELEMENT,(F+1)*Ce/P.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,F,P.width,P.height,1,ve,Te)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,P.width,P.height,j.depth,ve,P.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,se,P.width,P.height,j.depth,0,P.data,0,0);else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,P.width,P.height,j.depth,ve,D,P.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Y,se,P.width,P.height,j.depth,0,ve,D,P.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{re&&de&&t.texStorage2D(i.TEXTURE_2D,k,se,le[0].width,le[0].height);for(let Y=0,ge=le.length;Y<ge;Y++)P=le[Y],y.format!==si?ve!==null?re?me&&t.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,P.width,P.height,ve,P.data):t.compressedTexImage2D(i.TEXTURE_2D,Y,se,P.width,P.height,0,P.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?me&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,P.width,P.height,ve,D,P.data):t.texImage2D(i.TEXTURE_2D,Y,se,P.width,P.height,0,ve,D,P.data)}else if(y.isDataArrayTexture)if(re){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,k,se,j.width,j.height,j.depth),me)if(y.layerUpdates.size>0){let Y=Eh(j.width,j.height,y.format,y.type);for(let ge of y.layerUpdates){let Ce=j.data.subarray(ge*Y/j.data.BYTES_PER_ELEMENT,(ge+1)*Y/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ge,j.width,j.height,1,ve,D,Ce)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ve,D,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,se,j.width,j.height,j.depth,0,ve,D,j.data);else if(y.isData3DTexture)re?(de&&t.texStorage3D(i.TEXTURE_3D,k,se,j.width,j.height,j.depth),me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ve,D,j.data)):t.texImage3D(i.TEXTURE_3D,0,se,j.width,j.height,j.depth,0,ve,D,j.data);else if(y.isFramebufferTexture){if(de)if(re)t.texStorage2D(i.TEXTURE_2D,k,se,j.width,j.height);else{let Y=j.width,ge=j.height;for(let Ce=0;Ce<k;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,se,Y,ge,0,ve,D,null),Y>>=1,ge>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){let Y=i.canvas;if(Y.hasAttribute("layoutsubtree")||Y.setAttribute("layoutsubtree","true"),j.parentNode!==Y){Y.appendChild(j),d.add(y),Y.onpaint=ge=>{let Ce=ge.changedElements;for(let F of d)Ce.includes(F.image)&&(F.needsUpdate=!0)},Y.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{let Ce=i.RGBA,F=i.RGBA,Te=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ce,F,Te,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(le.length>0){if(re&&de){let Y=fe(le[0]);t.texStorage2D(i.TEXTURE_2D,k,se,Y.width,Y.height)}for(let Y=0,ge=le.length;Y<ge;Y++)P=le[Y],re?me&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,ve,D,P):t.texImage2D(i.TEXTURE_2D,Y,se,ve,D,P);y.generateMipmaps=!1}else if(re){if(de){let Y=fe(j);t.texStorage2D(i.TEXTURE_2D,k,se,Y.width,Y.height)}me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,D,j)}else t.texImage2D(i.TEXTURE_2D,0,se,ve,D,j);S(y)&&y.mipmapsAutoUpdate===!0&&M(U),oe.__version=he.version,y.onUpdate&&y.onUpdate(y)}b.__version=y.version}function Ue(b,y,$){if(y.image.length!==6)return;let U=Ve(b,y),G=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+$);let he=n.get(G);if(G.version!==he.__version||U===!0){t.activeTexture(i.TEXTURE0+$);let oe=wt.getPrimaries(wt.workingColorSpace),Q=y.colorSpace===ts?null:wt.getPrimaries(y.colorSpace),j=y.colorSpace===ts||oe===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ve=y.isCompressedTexture||y.image[0].isCompressedTexture,D=y.image[0]&&y.image[0].isDataTexture,se=[];for(let F=0;F<6;F++)!ve&&!D?se[F]=v(y.image[F],!0,s.maxCubemapSize):se[F]=D?y.image[F].image:y.image[F],se[F]=Ae(y,se[F]);let P=se[0],le=r.convert(y.format,y.colorSpace),re=r.convert(y.type),de=A(y.internalFormat,le,re,y.normalized,y.colorSpace),me=y.isVideoTexture!==!0,k=he.__version===void 0||U===!0,Y=G.dataReady,ge=C(y,P);ye(i.TEXTURE_CUBE_MAP,y);let Ce;if(y.isDepthTexture){if(de=x(y.format===es,y.type),k)if(me)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,de,P.width,P.height);else for(let F=0;F<6;F++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,de,P.width,P.height,0,le,re,null)}else if(ve){me&&k&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,de,P.width,P.height);for(let F=0;F<6;F++){Ce=se[F].mipmaps;for(let Te=0;Te<Ce.length;Te++){let Ge=Ce[Te];y.format!==si?le!==null?me?Y&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,Te,0,0,Ge.width,Ge.height,le,Ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,Te,de,Ge.width,Ge.height,0,Ge.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,Te,0,0,Ge.width,Ge.height,le,re,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,Te,de,Ge.width,Ge.height,0,le,re,Ge.data)}}}else{if(Ce=y.mipmaps,me&&k){Ce.length>0&&ge++;let F=fe(se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,de,F.width,F.height)}for(let F=0;F<6;F++)if(D){me?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,0,0,se[F].width,se[F].height,le,re,se[F].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,de,se[F].width,se[F].height,0,le,re,se[F].data);for(let Te=0;Te<Ce.length;Te++){let ct=Ce[Te].image[F].image;me?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,Te+1,0,0,ct.width,ct.height,le,re,ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,Te+1,de,ct.width,ct.height,0,le,re,ct.data)}}else{me?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,0,0,le,re,se[F]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,de,le,re,se[F]);for(let Te=0;Te<Ce.length;Te++){let Ge=Ce[Te];me?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,Te+1,0,0,le,re,Ge.image[F]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,Te+1,de,le,re,Ge.image[F])}}}S(y)&&y.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),he.__version=G.version,y.onUpdate&&y.onUpdate(y)}b.__version=y.version}function Pe(b,y,$,U,G,he){let oe=r.convert($.format,$.colorSpace),Q=r.convert($.type),j=A($.internalFormat,oe,Q,$.normalized,$.colorSpace),ve=n.get(y),D=n.get($);if(D.__renderTarget=y,!ve.__hasExternalTextures){let se=Math.max(1,y.width>>he),P=Math.max(1,y.height>>he);G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?t.texImage3D(G,he,j,se,P,y.depth,0,oe,Q,null):t.texImage2D(G,he,j,se,P,0,oe,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),ae(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,U,G,D.__webglTexture,0,Je(y)):(G===i.TEXTURE_2D||G>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,U,G,D.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function je(b,y,$){if(i.bindRenderbuffer(i.RENDERBUFFER,b),y.depthBuffer){let U=y.depthTexture,G=U&&U.isDepthTexture?U.type:null,he=x(y.stencilBuffer,G),oe=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ae(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Je(y),he,y.width,y.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Je(y),he,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,he,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,b)}else{let U=y.textures;for(let G=0;G<U.length;G++){let he=U[G],oe=r.convert(he.format,he.colorSpace),Q=r.convert(he.type),j=A(he.internalFormat,oe,Q,he.normalized,he.colorSpace);ae(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Je(y),j,y.width,y.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Je(y),j,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,j,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Be(b,y,$){let U=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let G=n.get(y.depthTexture);G.__renderTarget=y;let he=U?y.depthTexture.image[0]:y.depthTexture.image;(!G.__webglTexture||he.width!==y.width||he.height!==y.height)&&(he.width=y.width,he.height=y.height,y.depthTexture.needsUpdate=!0),U?ie(y.depthTexture,0):Me(y.depthTexture,0);let oe=G.__webglTexture,Q=Je(y),j=U?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,ve=y.depthTexture.format===es?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Ji)ae(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,j,oe,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ve,j,oe,0);else if(y.depthTexture.format===es)ae(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,j,oe,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ve,j,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Le(b){let y=n.get(b),$=b.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==b.depthTexture){let U=b.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),U){let G=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,U.removeEventListener("dispose",G)};U.addEventListener("dispose",G),y.__depthDisposeCallback=G}y.__boundDepthTexture=U}if(b.depthTexture&&!y.__autoAllocateDepthBuffer)if($)for(let U=0;U<6;U++)Be(y.__webglFramebuffer[U],b,U);else b.texture.mipmaps.length>0?Be(y.__webglFramebuffer[0],b,0):Be(y.__webglFramebuffer,b,0);else if($){y.__webglDepthbuffer=[];for(let U=0;U<6;U++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[U]),y.__webglDepthbuffer[U]===void 0)y.__webglDepthbuffer[U]=i.createRenderbuffer(),je(y.__webglDepthbuffer[U],b,!1);else{let G=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=y.__webglDepthbuffer[U];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,he)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),je(y.__webglDepthbuffer,b,!1);else{let G=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(b,y,$){let U=n.get(b);y!==void 0&&Pe(U.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Le(b)}function et(b){let y=b.texture,$=n.get(b),U=n.get(y);b.addEventListener("dispose",L),O(b);let G=b.textures,he=b.isWebGLCubeRenderTarget===!0,oe=G.length>1;if(oe||(U.__webglTexture===void 0&&(U.__webglTexture=i.createTexture()),U.__version=y.version,o.memory.textures++),he){$.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(y.mipmaps.length>0){$.__webglFramebuffer[Q]=[];for(let j=0;j<y.mipmaps.length;j++)$.__webglFramebuffer[Q][j]=i.createFramebuffer()}else $.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(y.mipmaps.length>0){$.__webglFramebuffer=[];for(let Q=0;Q<y.mipmaps.length;Q++)$.__webglFramebuffer[Q]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(oe)for(let Q=0,j=G.length;Q<j;Q++){let ve=n.get(G[Q]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(b.samples>0&&ae(b)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Q=0;Q<G.length;Q++){let j=G[Q];$.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[Q]);let ve=r.convert(j.format,j.colorSpace),D=r.convert(j.type),se=A(j.internalFormat,ve,D,j.normalized,j.colorSpace,b.isXRRenderTarget===!0),P=Je(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,P,se,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,$.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),je($.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture),ye(i.TEXTURE_CUBE_MAP,y);for(let Q=0;Q<6;Q++)if(y.mipmaps.length>0)for(let j=0;j<y.mipmaps.length;j++)Pe($.__webglFramebuffer[Q][j],b,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else Pe($.__webglFramebuffer[Q],b,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(y)?M(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(oe){for(let Q=0,j=G.length;Q<j;Q++){let ve=G[Q],D=n.get(ve),se=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(se=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,D.__webglTexture),ye(se,ve),Pe($.__webglFramebuffer,b,ve,i.COLOR_ATTACHMENT0+Q,se,0),S(ve)&&M(se)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Q=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,U.__webglTexture),ye(Q,y),y.mipmaps.length>0)for(let j=0;j<y.mipmaps.length;j++)Pe($.__webglFramebuffer[j],b,y,i.COLOR_ATTACHMENT0,Q,j);else Pe($.__webglFramebuffer,b,y,i.COLOR_ATTACHMENT0,Q,0);S(y)?M(Q):y.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&Le(b)}function N(b){let y=b.textures;for(let $=0,U=y.length;$<U;$++){let G=y[$];if(S(G)&&G.mipmapsAutoUpdate===!0){let he=E(b),oe=n.get(G).__webglTexture;t.bindTexture(he,oe),M(he),t.unbindTexture()}}}let Ke=[];function ze(b){if(b.samples>0){if(ae(b)===!1){let y=b.textures,$=b.width,U=b.height,G=i.COLOR_BUFFER_BIT,he=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=n.get(b),Q=y.length>1;if(Q)for(let ve=0;ve<y.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let ve=0;ve<y.length;ve++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(G|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(G|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,oe.__webglColorRenderbuffer[ve]);let D=n.get(y[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,$,U,0,0,$,U,G,i.NEAREST),l===!0&&(Ke.length=0,Ke.push(i.COLOR_ATTACHMENT0+ve),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&Ke.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ke))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let ve=0;ve<y.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,oe.__webglColorRenderbuffer[ve]);let D=n.get(y[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,D,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){let y=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Je(b){return Math.min(s.maxSamples,b.samples)}function ae(b){let y=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Qe(b){let y=o.render.frame;h.get(b)!==y&&(h.set(b,y),b.update())}function Ae(b,y){let $=b.colorSpace,U=b.format,G=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||$!==lo&&$!==ts&&(wt.getTransfer($)===Ut?(U!==si||G!==Wn)&&ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",$)),y}function fe(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=_e,this.resetTextureUnits=W,this.getTextureUnits=ee,this.setTextureUnits=pe,this.setTexture2D=Me,this.setTexture2DArray=be,this.setTexture3D=xe,this.setTextureCube=ie,this.rebindTextures=Ye,this.setupRenderTarget=et,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=ae,this.dispose=q}function J_(i,e){function t(n,s=ts){let r,o=wt.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===gl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ch)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ah)return i.BYTE;if(n===lh)return i.SHORT;if(n===Or)return i.UNSIGNED_SHORT;if(n===ml)return i.INT;if(n===bi)return i.UNSIGNED_INT;if(n===Ti)return i.FLOAT;if(n===ii)return i.HALF_FLOAT;if(n===uh)return i.ALPHA;if(n===fh)return i.RGB;if(n===si)return i.RGBA;if(n===Ji)return i.DEPTH_COMPONENT;if(n===es)return i.DEPTH_STENCIL;if(n===dh)return i.RED;if(n===_l)return i.RED_INTEGER;if(n===Cs)return i.RG;if(n===vl)return i.RG_INTEGER;if(n===yl)return i.RGBA_INTEGER;if(n===Fo||n===Bo||n===zo||n===ko)if(o===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ml||n===Sl||n===bl||n===Tl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wl||n===Al||n===El||n===Cl||n===Rl||n===Go||n===Il)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wl||n===Al)return o===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===El)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Cl)return r.COMPRESSED_R11_EAC;if(n===Rl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Go)return r.COMPRESSED_RG11_EAC;if(n===Il)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Ol||n===Fl||n===Bl||n===zl||n===kl||n===Gl||n===Hl||n===Vl||n===Wl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ll)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ul)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ol)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xl||n===ql||n===Yl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Xl)return o===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zl||n===Jl||n===Ho||n===Kl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var K_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$_=`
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

}`,Oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new yo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pn({vertexShader:K_,fragmentShader:$_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fh=class extends Pi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,p=null,u=null,g=null,_=typeof XRWebGLBinding<"u",m=new Oh,f={},v=t.getContextAttributes(),S=null,M=null,E=[],A=[],x=new Oe,C=null,O=null,I=new Pn;I.viewport=new Bt;let T=new Pn;T.viewport=new Bt;let L=[I,T],z=new fl,R=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let Me=E[te];return Me===void 0&&(Me=new wr,E[te]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(te){let Me=E[te];return Me===void 0&&(Me=new wr,E[te]=Me),Me.getGripSpace()},this.getHand=function(te){let Me=E[te];return Me===void 0&&(Me=new wr,E[te]=Me),Me.getHandSpace()};function H(te){let Me=A.indexOf(te.inputSource);if(Me===-1)return;let be=E[Me];be!==void 0&&(be.update(te.inputSource,te.frame,c||o),be.dispatchEvent({type:te.type,data:te.inputSource}))}function Z(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",ne);for(let te=0;te<E.length;te++){let Me=A[te];Me!==null&&(A[te]=null,E[te].disconnect(Me))}R=null,q=null,m.reset();for(let te in f)delete f[te];if(e.setRenderTarget(S),u=null,p=null,d=null,s=null,M=null,_e.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(x.width,x.height,!1),O!==null){let te=O.camera;te.fov=O.fov,te.zoom=O.zoom,te.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,n.isPresenting===!0&&ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",ne),v.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,xe=null,ie=null;v.depth&&(ie=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=v.stencil?es:Ji,xe=v.stencil?Qs:bi);let De={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(De),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),M=new Tn(p.textureWidth,p.textureHeight,{format:si,type:Wn,depthTexture:new $i(p.textureWidth,p.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let be={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Tn(u.framebufferWidth,u.framebufferHeight,{format:si,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),_e.setContext(s),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne(te){for(let Me=0;Me<te.removed.length;Me++){let be=te.removed[Me],xe=A.indexOf(be);xe>=0&&(A[xe]=null,E[xe].disconnect(be))}for(let Me=0;Me<te.added.length;Me++){let be=te.added[Me],xe=A.indexOf(be);if(xe===-1){for(let De=0;De<E.length;De++)if(De>=A.length){A.push(be),xe=De;break}else if(A[De]===null){A[De]=be,xe=De;break}if(xe===-1)break}let ie=E[xe];ie&&ie.connect(be)}}function B(te,Me){Me===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(Me.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let Me=te.near,be=te.far;m.texture!==null&&(m.depthNear>0&&(Me=m.depthNear),m.depthFar>0&&(be=m.depthFar)),z.near=T.near=I.near=Me,z.far=T.far=I.far=be,(R!==z.near||q!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),R=z.near,q=z.far),z.layers.mask=te.layers.mask|6,I.layers.mask=z.layers.mask&-5,T.layers.mask=z.layers.mask&-3;let xe=te.parent,ie=z.cameras;B(z,xe);for(let De=0;De<ie.length;De++)B(ie[De],xe);z.projectionMatrix.copy(I.projectionMatrix),z.projectionMatrixInverse.copy(I.projectionMatrixInverse),O===null&&te.isPerspectiveCamera&&(O={camera:te,fov:te.fov,zoom:te.zoom}),W(te,z,xe)};function W(te,Me,be){be===null?te.matrix.copy(Me.matrixWorld):(te.matrix.copy(be.matrixWorld),te.matrix.invert(),te.matrix.multiply(Me.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(Me.projectionMatrix),te.projectionMatrixInverse.copy(Me.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=br*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(te){l=te,p!==null&&(p.fixedFoveation=te),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=te)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(te){return f[te]};let ee=null;function pe(te,Me){if(h=Me.getViewerPose(c||o),g=Me,h!==null){let be=h.views;u!==null&&(e.setRenderTargetFramebuffer(M,u.framebuffer),e.setRenderTarget(M));let xe=!1;be.length!==z.cameras.length&&(z.cameras.length=0,xe=!0);for(let we=0;we<be.length;we++){let ye=be[we],Ve=null;if(u!==null)Ve=u.getViewport(ye);else{let Se=d.getViewSubImage(p,ye);Ve=Se.viewport,we===0&&(e.setRenderTargetTextures(M,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(M))}let ce=L[we];ce===void 0&&(ce=new Pn,ce.layers.enable(we),ce.viewport=new Bt,L[we]=ce),ce.matrix.fromArray(ye.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(ye.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),we===0&&(z.matrix.copy(ce.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),xe===!0&&z.cameras.push(ce)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let we=d.getDepthInformation(be[0]);we&&we.isValid&&we.texture&&m.init(we,s.renderState)}if(ie&&ie.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let we=0;we<be.length;we++){let ye=be[we].camera;if(ye){let Ve=f[ye];Ve||(Ve=new yo,f[ye]=Ve);let ce=d.getCameraImage(ye);Ve.sourceTexture=ce}}}}for(let be=0;be<E.length;be++){let xe=A[be],ie=E[be];xe!==null&&ie!==void 0&&ie.update(xe,Me,c||o)}ee&&ee(te,Me),Me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Me}),g=null}let _e=new Jf;_e.setAnimationLoop(pe),this.setAnimationLoop=function(te){ee=te},this.dispose=function(){}}},Q_=new Vt,rd=new ft;rd.set(-1,0,0,0,1,0,0,0,1);function j_(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Th(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,v,S,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),p(m,f),f.isMeshPhysicalMaterial&&u(m,f,M)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,v,S):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===kn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===kn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let v=e.get(f),S=v.envMap,M=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(Q_.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(rd),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,v,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=S*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function u(m,f,v){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===kn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let v=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ev(i,e,t,n){let s={},r={};function o(v,S){let M=S.program;n.uniformBlockBinding(v,M,s[v.id])}function a(v,S){let M=s[v.id];M===void 0&&(g(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));let E=S.program;n.updateUBOMapping(v,E);let A=e.render.frame;r[v.id]!==A&&(c(v),r[v.id]=A)}function l(v){let S=i.createBuffer(),M=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],M=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let A=0,x=M.length;A<x;A++){let C=M[A];if(Array.isArray(C))for(let O=0,I=C.length;O<I;O++)h(C[O],A,O,E);else h(C,A,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,S,M,E){if(p(v,S,M,E)===!0){let A=v.__offset,x=v.value;if(Array.isArray(x)){let C=0;for(let O=0;O<x.length;O++){let I=x[O],T=_(I,!0);d(I,v.__data,C),C+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,v.__data)}}function d(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function p(v,S,M,E){let A=v.value,x=S+"_"+M;if(Array.isArray(A)){E[x]===void 0&&(E[x]=[]);let C=E[x],O=!1;for(let I=0;I<A.length;I++)u(A[I],C,I)===!0&&(O=!0);return O}return u(A,E,x)}function u(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{let E=S[M];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function g(v){let S=v.uniforms,M=0,E=16;for(let x=0,C=S.length;x<C;x++){let O=Array.isArray(S[x])?S[x]:[S[x]];for(let I=0,T=O.length;I<T;I++){let L=O[I],z=Array.isArray(L.value)?L.value:[L.value],R=Array.isArray(S[x])||Array.isArray(L.value),q=M;for(let Z=0,ne=z.length;Z<ne;Z++){let B=z[Z],W=_(B,R),ee=M%E,pe=ee%W.boundary,_e=ee+pe;M+=pe,_e!==0&&E-_e<W.storage&&(M+=E-_e),Z===0&&(q=M),M+=W.storage}let H=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new H((M-q)/Float32Array.BYTES_PER_ELEMENT),L.__offset=q}}let A=M%E;return A>0&&(M+=E-A),v.__size=M,v.__cache={},this}function _(v,S){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):ot("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let S=v.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:f}}var tv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function nv(){return Di===null&&(Di=new Ar(tv,16,16,Cs,ii),Di.name="DFG_LUT",Di.minFilter=zn,Di.magFilter=zn,Di.wrapS=Ri,Di.wrapT=Ri,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var nc=class{constructor(e={}){let{canvas:t=gf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1,outputBufferType:u=Wn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let _=u,m=new Set([yl,vl,_l]),f=new Set([Wn,bi,Or,Qs,gl,xl]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},E=null,A=null,x=[],C=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,T=!1,L=null,z=null,R=null,q=null;this._outputColorSpace=kt;let H=0,Z=0,ne=null,B=-1,W=null,ee=new Bt,pe=new Bt,_e=null,te=new rt(0),Me=0,be=t.width,xe=t.height,ie=1,De=null,Ne=null,we=new Bt(0,0,be,xe),ye=new Bt(0,0,be,xe),Ve=!1,ce=new ms,Se=new Xa,Ee=!1,Ue=!1,Pe=new Vt,je=new V,Be=new Bt,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function et(){return ne===null?ie:1}let N=n;function Ke(w,J){return t.getContext(w,J)}let ze,Je,ae,Qe,Ae,fe,b,y,$,U,G,he,oe,Q,j,ve,D,se,P,le,re,de,me;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",F,!1),N===null){let J="webgl2";if(N=Ke(J,w),N===null)throw Ke(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}k()}catch(w){throw t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",F,!1),ht("WebGLRenderer: "+w.message),w}function k(){ze=new dx(N),ze.init(),re=new J_(N,ze),Je=new nx(N,ze,e,re),ae=new Y_(N,ze),Je.reversedDepthBuffer&&p&&ae.buffers.depth.setReversed(!0),z=N.createFramebuffer(),R=N.createFramebuffer(),q=N.createFramebuffer(),Qe=new gx(N),Ae=new D_,fe=new Z_(N,ze,ae,Ae,Je,re,Qe),b=new fx(I),y=new _m(N),de=new ex(N,y),$=new px(N,y,Qe,de),U=new _x(N,$,y,de,Qe),se=new xx(N,Je,fe),j=new ix(Ae),G=new L_(I,b,ze,Je,de,j),he=new j_(I,Ae),oe=new U_,Q=new G_(ze),D=new jg(I,b,ae,U,g,l),ve=new q_(I,U,Je),me=new ev(N,Qe,Je,ae),P=new tx(N,ze,Qe),le=new mx(N,ze,Qe),Qe.programs=G.programs,I.capabilities=Je,I.extensions=ze,I.properties=Ae,I.renderLists=oe,I.shadowMap=ve,I.state=ae,I.info=Qe}_!==Wn&&(O=new yx(_,t.width,t.height,a,s,r));let Y=new Fh(I,N);this.xr=Y,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=ze.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ze.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(w){w!==void 0&&(ie=w,this.setSize(be,xe,!1))},this.getSize=function(w){return w.set(be,xe)},this.setSize=function(w,J,ue=!0){if(Y.isPresenting){ot("WebGLRenderer: Can't change size while VR device is presenting.");return}be=w,xe=J,t.width=Math.floor(w*ie),t.height=Math.floor(J*ie),ue===!0&&(t.style.width=w+"px",t.style.height=J+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,w,J)},this.getDrawingBufferSize=function(w){return w.set(be*ie,xe*ie).floor()},this.setDrawingBufferSize=function(w,J,ue){be=w,xe=J,ie=ue,t.width=Math.floor(w*ue),t.height=Math.floor(J*ue),this.setViewport(0,0,w,J)},this.setEffects=function(w){if(_===Wn){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let J=0;J<w.length;J++)if(w[J].isOutputPass===!0){ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ee)},this.getViewport=function(w){return w.copy(we)},this.setViewport=function(w,J,ue,K){w.isVector4?we.set(w.x,w.y,w.z,w.w):we.set(w,J,ue,K),ae.viewport(ee.copy(we).multiplyScalar(et()).round())},this.getScissor=function(w){return w.copy(ye)},this.setScissor=function(w,J,ue,K){w.isVector4?ye.set(w.x,w.y,w.z,w.w):ye.set(w,J,ue,K),ae.scissor(pe.copy(ye).multiplyScalar(et()).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(w){ae.setScissorTest(Ve=w)},this.setOpaqueSort=function(w){De=w},this.setTransparentSort=function(w){Ne=w},this.getClearColor=function(w){return w.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(w=!0,J=!0,ue=!0){let K=0;if(w){let X=!1;if(ne!==null){let Ie=ne.texture.format;X=m.has(Ie)}if(X){let Ie=ne.texture.type,ke=f.has(Ie),Fe=D.getClearColor(),He=D.getClearAlpha(),$e=Fe.r,nt=Fe.g,dt=Fe.b;ke?(v[0]=$e,v[1]=nt,v[2]=dt,v[3]=He,N.clearBufferuiv(N.COLOR,0,v)):(S[0]=$e,S[1]=nt,S[2]=dt,S[3]=He,N.clearBufferiv(N.COLOR,0,S))}else K|=N.COLOR_BUFFER_BIT}J&&(K|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ue&&(K|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&N.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),L=w},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",F,!1),D.dispose(),oe.dispose(),Q.dispose(),fe.dispose(),Ae.dispose(),b.dispose(),U.dispose(),$.dispose(),de.dispose(),me.dispose(),G.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Et),Y.removeEventListener("sessionend",Ct),It.stop()};function ge(w){w.preventDefault(),ho("WebGLRenderer: Context Lost."),T=!0}function Ce(){ho("WebGLRenderer: Context Restored."),T=!1;let w=Qe.autoReset,J=ve.enabled,ue=ve.autoUpdate,K=ve.needsUpdate,X=ve.type;k(),Qe.autoReset=w,ve.enabled=J,ve.autoUpdate=ue,ve.needsUpdate=K,ve.type=X}function F(w){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Te(w){let J=w.target;J.removeEventListener("dispose",Te),Ge(J)}function Ge(w){ct(w),Ae.remove(w)}function ct(w){let J=Ae.get(w).programs;J!==void 0&&(J.forEach(function(ue){G.releaseProgram(ue)}),w.isShaderMaterial&&G.releaseShaderCache(w))}this.renderBufferDirect=function(w,J,ue,K,X,Ie){J===null&&(J=Le);let ke=X.isMesh&&X.matrixWorld.determinantAffine()<0,Fe=bn(w,J,ue,K,X);ae.setMaterial(K,ke);let He=ue.index,$e=1;if(K.wireframe===!0){if(He=$.getWireframeAttribute(ue),He===void 0)return;$e=2}let nt=ue.drawRange,dt=ue.attributes.position,We=nt.start*$e,at=(nt.start+nt.count)*$e;Ie!==null&&(We=Math.max(We,Ie.start*$e),at=Math.min(at,(Ie.start+Ie.count)*$e)),He!==null?(We=Math.max(We,0),at=Math.min(at,He.count)):dt!=null&&(We=Math.max(We,0),at=Math.min(at,dt.count));let Nt=at-We;if(Nt<0||Nt===1/0)return;de.setup(X,K,Fe,ue,He);let Pt,it=P;if(He!==null&&(Pt=y.get(He),it=le,it.setIndex(Pt)),X.isMesh)K.wireframe===!0?(ae.setLineWidth(K.wireframeLinewidth*et()),it.setMode(N.LINES)):it.setMode(N.TRIANGLES);else if(X.isLine){let Xe=K.linewidth;Xe===void 0&&(Xe=1),ae.setLineWidth(Xe*et()),X.isLineSegments?it.setMode(N.LINES):X.isLineLoop?it.setMode(N.LINE_LOOP):it.setMode(N.LINE_STRIP)}else X.isPoints?it.setMode(N.POINTS):X.isSprite&&it.setMode(N.TRIANGLES);if(X.isBatchedMesh)if(ze.get("WEBGL_multi_draw"))it.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Xe=X._multiDrawStarts,Re=X._multiDrawCounts,At=X._multiDrawCount,lt=He?y.get(He).bytesPerElement:1,sn=Ae.get(K).currentProgram.getUniforms();for(let st=0;st<At;st++)sn.setValue(N,"_gl_DrawID",st),it.render(Xe[st]/lt,Re[st])}else if(X.isInstancedMesh)it.renderInstances(We,Nt,X.count);else if(ue.isInstancedBufferGeometry){let Xe=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,Re=Math.min(ue.instanceCount,Xe);it.renderInstances(We,Nt,Re)}else it.render(We,Nt)};function qe(w,J,ue,K){L!==null&&w.isNodeMaterial&&L.setObject(K,w),Ee===!0&&j.setState(w,ue,!1),w.transparent===!0&&w.side===Vn&&w.forceSinglePass===!1?(w.side=kn,w.needsUpdate=!0,Mt(w,J,K),w.side=As,w.needsUpdate=!0,Mt(w,J,K),w.side=Vn):Mt(w,J,K)}this.compile=function(w,J,ue=null){ue===null&&(ue=w),L!==null&&L.renderStart(w,J,ue),A=Q.get(ue),A.init(J),C.push(A),ue.traverseVisible(function(X){X.isLight&&X.layers.test(J.layers)&&(A.pushLight(X),X.castShadow&&A.pushShadow(X))}),w!==ue&&w.traverseVisible(function(X){X.isLight&&X.layers.test(J.layers)&&(A.pushLight(X),X.castShadow&&A.pushShadow(X))}),A.setupLights(),L!==null&&L.updateLights(A.state.lightsArray),Ue=this.localClippingEnabled,Ee=j.init(this.clippingPlanes,Ue),Ee===!0&&j.setGlobalState(this.clippingPlanes,J),L!==null&&ve.render(A.state.shadowsArray,ue,J);let K=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Ie=X.material;if(Ie)if(Array.isArray(Ie))for(let ke=0;ke<Ie.length;ke++){let Fe=Ie[ke];qe(Fe,ue,J,X),K.add(Fe)}else qe(Ie,ue,J,X),K.add(Ie)}),A=C.pop(),L!==null&&L.renderEnd(),K},this.compileAsync=function(w,J,ue=null){let K=this.compile(w,J,ue);return new Promise(X=>{function Ie(){if(K.forEach(function(ke){let He=Ae.get(ke).currentProgram;(He===void 0||He.isReady())&&K.delete(ke)}),K.size===0){X(w);return}setTimeout(Ie,10)}ze.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let tt=null;function gt(w){tt&&tt(w)}function Et(){It.stop()}function Ct(){It.start()}let It=new Jf;It.setAnimationLoop(gt),typeof self<"u"&&It.setContext(self),this.setAnimationLoop=function(w){tt=w,Y.setAnimationLoop(w),w===null?It.stop():It.start()},Y.addEventListener("sessionstart",Et),Y.addEventListener("sessionend",Ct),this.render=function(w,J){if(J!==void 0&&J.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;L!==null&&L.renderStart(w,J);let ue=Y.enabled===!0&&Y.isPresenting===!0,K=O!==null&&(ne===null||ue)&&O.begin(I,ne);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(J),J=Y.getCamera()),w.isScene===!0&&w.onBeforeRender(I,w,J,ne),A=Q.get(w,C.length),A.init(J),A.state.textureUnits=fe.getTextureUnits(),C.push(A),Pe.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?Se.setFromArrayCamera(J):ce.setFromProjectionMatrix(Pe,hi,J.reversedDepth),Ue=this.localClippingEnabled,Ee=j.init(this.clippingPlanes,Ue),E=oe.get(w,x.length),E.init(),x.push(E),this.info.render.frame++,Y.enabled===!0&&Y.isPresenting===!0){let ke=I.xr.getDepthSensingMesh();ke!==null&&qt(ke,J,-1/0,I.sortObjects)}qt(w,J,0,I.sortObjects),E.finish(),L!==null&&L.updateLights(A.state.lightsArray),I.sortObjects===!0&&E.sort(De,Ne),Ye=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Ye&&D.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&j.beginShadows();let X=A.state.shadowsArray;if(ve.render(X,w,J),Ee===!0&&j.endShadows(),(K&&O.hasRenderPass())===!1){let ke=E.opaque,Fe=E.transmissive;if(A.setupLights(),J.isArrayCamera){let He=J.cameras;if(Fe.length>0)for(let $e=0,nt=He.length;$e<nt;$e++){let dt=He[$e];Ft(ke,Fe,w,dt)}Ye&&D.render(w);for(let $e=0,nt=He.length;$e<nt;$e++){let dt=He[$e];Rt(E,w,dt,dt.viewport)}}else Fe.length>0&&Ft(ke,Fe,w,J),Ye&&D.render(w),Rt(E,w,J)}ne!==null&&Z===0&&(fe.updateMultisampleRenderTarget(ne),fe.updateRenderTargetMipmap(ne)),K&&O.end(I),w.isScene===!0&&w.onAfterRender(I,w,J),de.resetDefaultState(),B=-1,W=null,C.pop(),C.length>0?(A=C[C.length-1],fe.setTextureUnits(A.state.textureUnits),Ee===!0&&j.setGlobalState(I.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,L!==null&&L.renderEnd()};function qt(w,J,ue,K){if(w.visible===!1)return;if(w.layers.test(J.layers)){if(w.isGroup)ue=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(J);else if(w.isLight)A.pushLight(w),w.castShadow&&A.pushShadow(w);else if(w.isSprite){let ke=J.isArrayCamera?Se:ce;if(!w.frustumCulled||w.intersectsFrustum(ke)){K&&Be.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Pe);let Fe=U.update(w),He=w.material;He.visible&&E.push(w,Fe,He,ue,Be.z,null,J)}}else if(w.isMesh||w.isLine||w.isPoints){let ke=J.isArrayCamera?Se:ce;if(!w.frustumCulled||w.intersectsFrustum(ke)){let Fe=U.update(w),He=w.material;if(K&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Be.copy(w.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Be.copy(Fe.boundingSphere.center)),Be.applyMatrix4(w.matrixWorld).applyMatrix4(Pe)),Array.isArray(He)){let $e=Fe.groups;for(let nt=0,dt=$e.length;nt<dt;nt++){let We=$e[nt],at=He[We.materialIndex];at&&at.visible&&E.push(w,Fe,at,ue,Be.z,We,J)}}else He.visible&&E.push(w,Fe,He,ue,Be.z,null,J)}}}let Ie=w.children;for(let ke=0,Fe=Ie.length;ke<Fe;ke++)qt(Ie[ke],J,ue,K)}function Rt(w,J,ue,K){let{opaque:X,transmissive:Ie,transparent:ke}=w;A.setupLightsView(ue),Ee===!0&&j.setGlobalState(I.clippingPlanes,ue),K&&ae.viewport(ee.copy(K)),X.length>0&&$t(X,J,ue),Ie.length>0&&$t(Ie,J,ue),ke.length>0&&$t(ke,J,ue),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Ft(w,J,ue,K){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[K.id]===void 0){let We=ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[K.id]=new Tn(1,1,{generateMipmaps:!0,type:We?ii:Wn,minFilter:ni,samples:Math.max(4,Je.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wt.workingColorSpace})}let Ie=A.state.transmissionRenderTarget[K.id],ke=K.viewport||ee;Ie.setSize(ke.z*I.transmissionResolutionScale,ke.w*I.transmissionResolutionScale);let Fe=I.getRenderTarget(),He=I.getActiveCubeFace(),$e=I.getActiveMipmapLevel();I.setRenderTarget(Ie),I.getClearColor(te),Me=I.getClearAlpha(),Me<1&&I.setClearColor(16777215,.5),I.clear(),Ye&&D.render(ue);let nt=I.toneMapping;I.toneMapping=Li;let dt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),A.setupLightsView(K),Ee===!0&&j.setGlobalState(I.clippingPlanes,K),$t(w,ue,K),fe.updateMultisampleRenderTarget(Ie),fe.updateRenderTargetMipmap(Ie),ze.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let at=0,Nt=J.length;at<Nt;at++){let Pt=J[at],{object:it,geometry:Xe,material:Re,group:At}=Pt;if(Re.side===Vn&&it.layers.test(K.layers)){let lt=Re.side;Re.side=kn,Re.needsUpdate=!0,Sn(it,ue,K,Xe,Re,At),Re.side=lt,Re.needsUpdate=!0,We=!0}}We===!0&&(fe.updateMultisampleRenderTarget(Ie),fe.updateRenderTargetMipmap(Ie))}I.setRenderTarget(Fe,He,$e),I.setClearColor(te,Me),dt!==void 0&&(K.viewport=dt),I.toneMapping=nt}function $t(w,J,ue){let K=J.isScene===!0?J.overrideMaterial:null;for(let X=0,Ie=w.length;X<Ie;X++){let ke=w[X],{object:Fe,geometry:He,group:$e}=ke,nt=ke.material;nt.allowOverride===!0&&K!==null&&(nt=K),Fe.layers.test(ue.layers)&&Sn(Fe,J,ue,He,nt,$e)}}function Sn(w,J,ue,K,X,Ie){L!==null&&X.isNodeMaterial&&L.setObject(w,X),w.onBeforeRender(I,J,ue,K,X,Ie),w.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(I,J,ue,K,w,Ie),X.transparent===!0&&X.side===Vn&&X.forceSinglePass===!1?(X.side=kn,X.needsUpdate=!0,I.renderBufferDirect(ue,J,K,X,w,Ie),X.side=As,X.needsUpdate=!0,I.renderBufferDirect(ue,J,K,X,w,Ie),X.side=Vn):I.renderBufferDirect(ue,J,K,X,w,Ie),w.onAfterRender(I,J,ue,K,X,Ie)}function ln(w){let J=0;for(let ue of w)ue.texture!==null&&J++;return J}function Mt(w,J,ue){J.isScene!==!0&&(J=Le);let K=Ae.get(w),X=A.state.lights,Ie=A.state.shadowsArray,ke=X.state.version,Fe=G.getParameters(w,X.state,Ie,J,ue,A.state.lightProbeGridArray),He=G.getProgramCacheKey(Fe),$e=K.programs;K.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?J.environment:null,K.fog=J.fog;let nt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;K.envMap=b.get(w.envMap||K.environment,nt),K.envMapRotation=K.environment!==null&&w.envMap===null?J.environmentRotation:w.envMapRotation,$e===void 0&&(w.addEventListener("dispose",Te),$e=new Map,K.programs=$e,K.programVariants=new Map);let dt=$e.get(He);if(dt!==void 0){if(K.currentProgram===dt&&K.lightsStateVersion===ke)return hn(w,Fe),dt}else Fe.uniforms=G.getUniforms(w),L!==null&&w.isNodeMaterial&&L.build(w,ue,Fe),w.onBeforeCompile(Fe,I),dt=G.acquireProgram(Fe,He),$e.set(He,dt),K.uniforms=Fe.uniforms;let We=K.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(We.clippingPlanes=j.uniform),hn(w,Fe),K.needsLights=Yn(w),K.lightsStateVersion=ke,K.needsLights&&(We.ambientLightColor.value=X.state.ambient,We.lightProbe.value=X.state.probe,We.sunLights.value=X.state.sun,We.sunLightShadows.value=X.state.sunShadow,We.directionalLights.value=X.state.directional,We.directionalLightShadows.value=X.state.directionalShadow,We.spotLights.value=X.state.spot,We.spotLightShadows.value=X.state.spotShadow,We.rectAreaLights.value=X.state.rectArea,We.ltc_1.value=X.state.rectAreaLTC1,We.ltc_2.value=X.state.rectAreaLTC2,We.pointLights.value=X.state.point,We.pointLightShadows.value=X.state.pointShadow,We.hemisphereLights.value=X.state.hemi,We.sunShadowMatrix.value=X.state.sunShadowMatrix,We.sunShadowCascade.value=X.state.sunShadowCascade,We.directionalShadowMatrix.value=X.state.directionalShadowMatrix,We.spotLightMatrix.value=X.state.spotLightMatrix,We.spotLightMap.value=X.state.spotLightMap,We.pointShadowMatrix.value=X.state.pointShadowMatrix),K.numLightProbeGrids=ln(A.state.lightProbeGridArray),K.currentProgram=dt,K.uniformsList=null,dt}function mn(w,J,ue,K,X){let Ie=Ae.get(w),ke=Ie.currentProgram.id+","+K+","+X,Fe=Ie.programVariants.get(ke);return Fe===void 0?(Fe=Mt(w,J,ue),Ie.programVariants.set(ke,Fe)):(Ie.currentProgram=Fe,Ie.uniformsList=null,Ie.outputColorSpace=K,Ie.toneMapping=X),Fe}function Yt(w){if(w.uniformsList===null){let J=w.currentProgram.getUniforms();w.uniformsList=Fr.seqWithValue(J.seq,w.uniforms)}return w.uniformsList}function hn(w,J){let ue=Ae.get(w);ue.outputColorSpace=J.outputColorSpace,ue.batching=J.batching,ue.batchingColor=J.batchingColor,ue.instancing=J.instancing,ue.instancingColor=J.instancingColor,ue.instancingMorph=J.instancingMorph,ue.skinning=J.skinning,ue.morphTargets=J.morphTargets,ue.morphNormals=J.morphNormals,ue.morphColors=J.morphColors,ue.morphTargetsCount=J.morphTargetsCount,ue.numClippingPlanes=J.numClippingPlanes,ue.numIntersection=J.numClipIntersection,ue.vertexAlphas=J.vertexAlphas,ue.vertexTangents=J.vertexTangents,ue.toneMapping=J.toneMapping}function bn(w,J,ue,K,X){J.isScene!==!0&&(J=Le),fe.resetTextureUnits();let Ie=J.fog,ke=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?J.environment:null,Fe=ne===null?I.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:wt.workingColorSpace,He=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,$e=b.get(K.envMap||ke,He),nt=K.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,dt=!!ue.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),We=!!ue.morphAttributes.position,at=!!ue.morphAttributes.normal,Nt=!!ue.morphAttributes.color,Pt=Li;K.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Pt=I.toneMapping);let it=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,Xe=it!==void 0?it.length:0,Re=Ae.get(K),At=A.state.lights;if(Ee===!0&&(Ue===!0||w!==W)){let vt=w===W&&K.id===B;j.setState(K,w,vt)}let lt=!1,sn=!1;K.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==At.state.version||X.isBatchedMesh&&Re.batching===!1||!X.isBatchedMesh&&Re.batching===!0||X.isBatchedMesh&&Re.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Re.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Re.instancing===!1||!X.isInstancedMesh&&Re.instancing===!0||X.isSkinnedMesh&&Re.skinning===!1||!X.isSkinnedMesh&&Re.skinning===!0||X.isInstancedMesh&&Re.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Re.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Re.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Re.instancingMorph===!1&&X.morphTexture!==null||Re.envMap!==$e||K.fog===!0&&Re.fog!==Ie||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==j.numPlanes||Re.numIntersection!==j.numIntersection)||Re.vertexAlphas!==nt||Re.vertexTangents!==dt||Re.morphTargets!==We||Re.morphNormals!==at||Re.morphColors!==Nt||Re.morphTargetsCount!==Xe||Re.numLightProbeGrids!==ln(A.state.lightProbeGridArray)?lt=!0:(Re.outputColorSpace!==Fe||Re.toneMapping!==Pt)&&(sn=!0):(lt=!0,Re.__version=K.version);let st=Re.currentProgram;(lt===!0||sn===!0)&&(st=sn===!0?mn(K,J,X,Fe,Pt):Mt(K,J,X),L&&K.isNodeMaterial&&L.onUpdateProgram(K,st,Re));let xt=!1,mt=!1,En=!1,St=st.getUniforms(),Zt=Re.uniforms;if(ae.useProgram(st.program)&&(xt=!0,mt=!0,En=!0),K.id!==B&&(B=K.id,mt=!0),xt||W!==w){ae.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),St.setValue(N,"projectionMatrix",w.projectionMatrix),St.setValue(N,"viewMatrix",w.matrixWorldInverse);let Ht=St.map.cameraPosition;Ht!==void 0&&Ht.setValue(N,je.setFromMatrixPosition(w.matrixWorld)),Je.logarithmicDepthBuffer&&St.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&St.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),W!==w&&(W=w,mt=!0,En=!0)}if(Re.needsLights&&(At.state.sunShadowMap.length>0&&St.setValue(N,"sunShadowMap",At.state.sunShadowMap,fe),At.state.directionalShadowMap.length>0&&St.setValue(N,"directionalShadowMap",At.state.directionalShadowMap,fe),At.state.spotShadowMap.length>0&&St.setValue(N,"spotShadowMap",At.state.spotShadowMap,fe),At.state.pointShadowMap.length>0&&St.setValue(N,"pointShadowMap",At.state.pointShadowMap,fe)),X.isSkinnedMesh){St.setOptional(N,X,"bindMatrix"),St.setOptional(N,X,"bindMatrixInverse");let vt=X.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),St.setValue(N,"boneTexture",vt.boneTexture,fe))}X.isBatchedMesh&&(St.setOptional(N,X,"batchingTexture"),St.setValue(N,"batchingTexture",X._matricesTexture,fe),St.setOptional(N,X,"batchingIdTexture"),St.setValue(N,"batchingIdTexture",X._indirectTexture,fe),St.setOptional(N,X,"batchingColorTexture"),X._colorsTexture!==null&&St.setValue(N,"batchingColorTexture",X._colorsTexture,fe));let Gt=ue.morphAttributes;if((Gt.position!==void 0||Gt.normal!==void 0||Gt.color!==void 0)&&se.update(X,ue,st),(mt||Re.receiveShadow!==X.receiveShadow)&&(Re.receiveShadow=X.receiveShadow,St.setValue(N,"receiveShadow",X.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&J.environment!==null&&(Zt.envMapIntensity.value=J.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=nv()),mt){if(St.setValue(N,"toneMappingExposure",I.toneMappingExposure),Re.needsLights&&zi(Zt,En),Ie&&K.fog===!0&&he.refreshFogUniforms(Zt,Ie),he.refreshMaterialUniforms(Zt,K,ie,xe,A.state.transmissionRenderTarget[w.id]),Re.needsLights&&Re.numLightProbeGrids>0){let vt=M,Ht=0;for(let gn of A.state.lightProbeGridArray)gn.texture!==null&&(vt.textures[Ht]=gn.texture,vt.min[Ht]=gn.boundingBox.min,vt.max[Ht]=gn.boundingBox.max,vt.resolution[Ht]=gn.resolution,Ht++);for(let gn in vt)vt[gn].length=Ht;Zt.probesSH.value=vt.textures,Zt.probesMin.value=vt.min,Zt.probesMax.value=vt.max,Zt.probesResolution.value=vt.resolution}Fr.upload(N,Yt(Re),Zt,fe)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Fr.upload(N,Yt(Re),Zt,fe),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&St.setValue(N,"center",X.center),St.setValue(N,"modelViewMatrix",X.modelViewMatrix),St.setValue(N,"normalMatrix",X.normalMatrix),St.setValue(N,"modelMatrix",X.matrixWorld),K.uniformsGroups!==void 0){let vt=K.uniformsGroups;for(let Ht=0,gn=vt.length;Ht<gn;Ht++){let Os=vt[Ht];me.update(Os,st),me.bind(Os,st)}}return st}function zi(w,J){w.ambientLightColor.needsUpdate=J,w.lightProbe.needsUpdate=J,w.sunLights.needsUpdate=J,w.sunLightShadows.needsUpdate=J,w.directionalLights.needsUpdate=J,w.directionalLightShadows.needsUpdate=J,w.pointLights.needsUpdate=J,w.pointLightShadows.needsUpdate=J,w.spotLights.needsUpdate=J,w.spotLightShadows.needsUpdate=J,w.rectAreaLights.needsUpdate=J,w.hemisphereLights.needsUpdate=J}function Yn(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(w,J,ue){let K=Ae.get(w);K.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Ae.get(w.texture).__webglTexture=J,Ae.get(w.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:ue,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,J){let ue=Ae.get(w);ue.__webglFramebuffer=J,ue.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(w,J=0,ue=0){ne=w,H=J,Z=ue;let K=null,X=!1,Ie=!1;if(w){let Fe=Ae.get(w);if(Fe.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(N.FRAMEBUFFER,Fe.__webglFramebuffer),ee.copy(w.viewport),pe.copy(w.scissor),_e=w.scissorTest,ae.viewport(ee),ae.scissor(pe),ae.setScissorTest(_e),B=-1;return}else if(Fe.__webglFramebuffer===void 0)fe.setupRenderTarget(w);else if(Fe.__hasExternalTextures)fe.rebindTextures(w,Ae.get(w.texture).__webglTexture,Ae.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let nt=w.depthTexture;if(Fe.__boundDepthTexture!==nt){if(nt!==null&&Ae.has(nt)&&(w.width!==nt.image.width||w.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(w)}}let He=w.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Ie=!0);let $e=Ae.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray($e[J])?K=$e[J][ue]:K=$e[J],X=!0):w.samples>0&&fe.useMultisampledRTT(w)===!1?K=Ae.get(w).__webglMultisampledFramebuffer:Array.isArray($e)?K=$e[ue]:K=$e,ee.copy(w.viewport),pe.copy(w.scissor),_e=w.scissorTest}else ee.copy(we).multiplyScalar(ie).floor(),pe.copy(ye).multiplyScalar(ie).floor(),_e=Ve;if(ue!==0&&(K=z),ae.bindFramebuffer(N.FRAMEBUFFER,K)&&ae.drawBuffers(w,K),ae.viewport(ee),ae.scissor(pe),ae.setScissorTest(_e),X){let Fe=Ae.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+J,Fe.__webglTexture,ue)}else if(Ie){let Fe=J;for(let He=0;He<w.textures.length;He++){let $e=Ae.get(w.textures[He]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+He,$e.__webglTexture,ue,Fe)}}else if(w!==null&&ue!==0){let Fe=Ae.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Fe.__webglTexture,ue)}B=-1};function ki(w){let J=Ae.get(w);return(J.__readFormat!==w.format||J.__readType!==w.type)&&(J.__readFormat=w.format,J.__readType=w.type,J.__formatReadable=Je.textureFormatReadable(w.format),J.__typeReadable=Je.textureTypeReadable(w.type)),J}this.readRenderTargetPixels=function(w,J,ue,K,X,Ie,ke,Fe=0){if(!(w&&w.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=Ae.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ke!==void 0&&(He=He[ke],Array.isArray(He)&&(He=He[0])),He){ae.bindFramebuffer(N.FRAMEBUFFER,He);try{let $e=w.textures[Fe],nt=$e.format,dt=$e.type;w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Fe);let We=ki($e);if(We.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(We.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=w.width-K&&ue>=0&&ue<=w.height-X&&N.readPixels(J,ue,K,X,re.convert(nt),re.convert(dt),Ie)}finally{let $e=ne!==null?Ae.get(ne).__webglFramebuffer:null;ae.bindFramebuffer(N.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(w,J,ue,K,X,Ie,ke,Fe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=Ae.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ke!==void 0&&(He=He[ke],Array.isArray(He)&&(He=He[0])),He)if(J>=0&&J<=w.width-K&&ue>=0&&ue<=w.height-X){ae.bindFramebuffer(N.FRAMEBUFFER,He);let $e=w.textures[Fe],nt=$e.format,dt=$e.type;w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Fe);let We=ki($e);if(We.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(We.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,at),N.bufferData(N.PIXEL_PACK_BUFFER,Ie.byteLength,N.STREAM_READ),N.readPixels(J,ue,K,X,re.convert(nt),re.convert(dt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Nt=ne!==null?Ae.get(ne).__webglFramebuffer:null;ae.bindFramebuffer(N.FRAMEBUFFER,Nt);let Pt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await _f(N,Pt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,at),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ie),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(at),N.deleteSync(Pt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,J=null,ue=0){let K=Math.pow(2,-ue),X=Math.floor(w.image.width*K),Ie=Math.floor(w.image.height*K),ke=J!==null?J.x:0,Fe=J!==null?J.y:0;fe.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,ue,0,0,ke,Fe,X,Ie),ae.unbindTexture()},this.copyTextureToTexture=function(w,J,ue=null,K=null,X=0,Ie=0){let ke,Fe,He,$e,nt,dt,We,at,Nt,Pt=w.isCompressedTexture?w.mipmaps[Ie]:w.image;if(ue!==null)ke=ue.max.x-ue.min.x,Fe=ue.max.y-ue.min.y,He=ue.isBox3?ue.max.z-ue.min.z:1,$e=ue.min.x,nt=ue.min.y,dt=ue.isBox3?ue.min.z:0;else{let St=Math.pow(2,-X);ke=Math.floor(Pt.width*St),Fe=Math.floor(Pt.height*St),w.isDataArrayTexture?He=Pt.depth:w.isData3DTexture?He=Math.floor(Pt.depth*St):He=1,$e=0,nt=0,dt=0}K!==null?(We=K.x,at=K.y,Nt=K.z):(We=0,at=0,Nt=0);let it=re.convert(J.format),Xe=re.convert(J.type),Re;J.isData3DTexture?(fe.setTexture3D(J,0),Re=N.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(fe.setTexture2DArray(J,0),Re=N.TEXTURE_2D_ARRAY):(fe.setTexture2D(J,0),Re=N.TEXTURE_2D),ae.activeTexture(N.TEXTURE0),ae.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,J.flipY),ae.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),ae.pixelStorei(N.UNPACK_ALIGNMENT,J.unpackAlignment);let At=ae.getParameter(N.UNPACK_ROW_LENGTH),lt=ae.getParameter(N.UNPACK_IMAGE_HEIGHT),sn=ae.getParameter(N.UNPACK_SKIP_PIXELS),st=ae.getParameter(N.UNPACK_SKIP_ROWS),xt=ae.getParameter(N.UNPACK_SKIP_IMAGES);ae.pixelStorei(N.UNPACK_ROW_LENGTH,Pt.width),ae.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Pt.height),ae.pixelStorei(N.UNPACK_SKIP_PIXELS,$e),ae.pixelStorei(N.UNPACK_SKIP_ROWS,nt),ae.pixelStorei(N.UNPACK_SKIP_IMAGES,dt);let mt=w.isDataArrayTexture||w.isData3DTexture,En=J.isDataArrayTexture||J.isData3DTexture;if(w.isDepthTexture){let St=Ae.get(w),Zt=Ae.get(J),Gt=Ae.get(St.__renderTarget),vt=Ae.get(Zt.__renderTarget);ae.bindFramebuffer(N.READ_FRAMEBUFFER,Gt.__webglFramebuffer),ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Ht=0;Ht<He;Ht++)mt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ae.get(w).__webglTexture,X,dt+Ht),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ae.get(J).__webglTexture,Ie,Nt+Ht)),N.blitFramebuffer($e,nt,$e+ke,nt+Fe,We,at,We+ke,at+Fe,N.DEPTH_BUFFER_BIT,N.NEAREST);ae.bindFramebuffer(N.READ_FRAMEBUFFER,null),ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(X!==0||w.isRenderTargetTexture||Ae.has(w)){let St=Ae.get(w),Zt=Ae.get(J);ae.bindFramebuffer(N.READ_FRAMEBUFFER,R),ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,q);for(let Gt=0;Gt<He;Gt++)mt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,St.__webglTexture,X,dt+Gt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,St.__webglTexture,X),En?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Zt.__webglTexture,Ie,Nt+Gt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Zt.__webglTexture,Ie),X!==0?N.blitFramebuffer($e,nt,$e+ke,nt+Fe,We,at,We+ke,at+Fe,N.COLOR_BUFFER_BIT,N.NEAREST):En?N.copyTexSubImage3D(Re,Ie,We,at,Nt+Gt,$e,nt,ke,Fe):N.copyTexSubImage2D(Re,Ie,We,at,$e,nt,ke,Fe);ae.bindFramebuffer(N.READ_FRAMEBUFFER,null),ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else En?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(Re,Ie,We,at,Nt,ke,Fe,He,it,Xe,Pt.data):J.isCompressedArrayTexture?N.compressedTexSubImage3D(Re,Ie,We,at,Nt,ke,Fe,He,it,Pt.data):N.texSubImage3D(Re,Ie,We,at,Nt,ke,Fe,He,it,Xe,Pt):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ie,We,at,ke,Fe,it,Xe,Pt.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ie,We,at,Pt.width,Pt.height,it,Pt.data):N.texSubImage2D(N.TEXTURE_2D,Ie,We,at,ke,Fe,it,Xe,Pt);ae.pixelStorei(N.UNPACK_ROW_LENGTH,At),ae.pixelStorei(N.UNPACK_IMAGE_HEIGHT,lt),ae.pixelStorei(N.UNPACK_SKIP_PIXELS,sn),ae.pixelStorei(N.UNPACK_SKIP_ROWS,st),ae.pixelStorei(N.UNPACK_SKIP_IMAGES,xt),Ie===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&N.generateMipmap(Re),ae.unbindTexture()},this.initRenderTarget=function(w){Ae.get(w).__webglFramebuffer===void 0&&fe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?fe.setTextureCube(w,0):w.isData3DTexture?fe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?fe.setTexture2DArray(w,0):fe.setTexture2D(w,0),ae.unbindTexture()},this.resetState=function(){H=0,Z=0,ne=null,ae.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};function od(i,e,t,n){let s=i.domElement,r=()=>document.createElement("canvas"),o=r(),a=r();for(let T of[o,a])T.hidden=!0,T.setAttribute("aria-hidden","true"),T.style.cssText="position:fixed;inset:0;width:100%;height:100dvh;pointer-events:none";s.after(o,a);let l=a.getContext("2d"),c,h,d,p,u,g,_=new Map,m=new V;function f(T,L=0,z=0,R=0){return m.set(L,z,R).applyMatrix4(T.matrixWorld).project(t),[(1+m.x)*p/2,(1-m.y)*u/2]}function v(T){let L=m.setFromMatrixPosition(T.matrixWorld);return u*t.projectionMatrix.elements[5]*.5/(t.position.z-L.z)}function S(T,L,z,R,q=0){let[H,Z]=f(T,0,q,0),ne=v(T)*R,B=r(),W=Math.ceil(ne*L),ee=Math.ceil(ne*z);return B.width=2*W,B.height=2*ee,B.getContext("2d").drawImage(s,W-H,ee-Z),(pe,_e,te,Me=0)=>{let be=te/ne;l.save(),l.translate(pe,_e),l.rotate(Me),l.drawImage(B,-W*be,-ee*be,2*W*be,2*ee*be),l.restore()}}function M(T){p=s.width,u=s.height;for(let W of[o,a])W.width=p,W.height=u;_.clear(),g=new Path2D;let L=f(T.machine,-1.2,.515,1.03),z=f(T.machine,1.2,.515,1.03);g.moveTo(...L),g.lineTo(...z),g.lineTo(p,u),g.lineTo(0,u),g.closePath();let R=[T.work,T.strand,T.head,T.trolley,T.tube.pipe,T.wire.pipe,...T.digits,...T.lights,...T.bank.flatMap(W=>[W.pivot,W.feed.pipe,W.glint])],q=R.map(W=>W.visible);try{R.forEach(W=>W.visible=!1),n.compose(i,t,e),o.getContext("2d").drawImage(s,0,0)}finally{R.forEach((W,ee)=>W.visible=q[ee])}let H=t.layers.mask,Z=[T.head,...T.bank.filter(W=>W.pivot.visible).map(W=>W.pivot)],ne=[];for(let W of Z)W.traverse(ee=>ne.push(ee));e.traverse(W=>{W.isLight&&ne.push(W)});let B=ne.map(W=>W.layers.mask);try{ne.forEach(W=>W.layers.enable(7)),t.layers.set(7),i.setClearColor(0,0),i.clear(),i.render(e,t),h=S(T.head,.32,.36,1,.23),d=T.bank.filter(W=>W.pivot.visible).map(({pivot:W})=>{let ee=S(W,.636,.685,W.scale.x),pe=W.rotation.z;return()=>ee(...f(W),v(W)*W.scale.x,pe-W.rotation.z)})}finally{t.layers.mask=H,ne.forEach((W,ee)=>W.layers.mask=B[ee]),i.setClearColor(0,1)}}function E(T,L,z,R){l.fillStyle=R,l.beginPath(),l.arc(T,L,z,0,Math.PI*2),l.fill()}function A(T,L,z,R){l.strokeStyle=R,l.lineWidth=z,l.beginPath(),l.moveTo(...T),l.lineTo(...L),l.stroke()}function x(T){for(let L of T.digits){let[z,R]=f(L.parent,0,0,.38),q=v(L.parent)*T.pod.scale.x,H=L.userData.digit%10;l.save(),l.translate(z,R),l.rotate(-.032),l.fillStyle="#1a100b",l.fillRect(-.088*q,-.123*q,.176*q,.246*q),l.drawImage(T.strip,0,H*192,128,192,-.078*q,-.117*q,.156*q,.234*q),H>9&&l.drawImage(T.strip,0,0,128,(H-9)*192,-.078*q,(9.5-H)*.234*q,.156*q,(H-9)*.234*q),l.restore()}for(let L of T.lights)E(...f(L),v(L)*.071*T.pod.scale.x,"#"+L.material.color.getHexString())}function C(T){let{rows:L,layer:z,k:R,center:q,bedY:H,machine:Z,pal:ne,f:B,reverse:W}=T;if(!T.printing)return;let ee=(xe,ie)=>{if(_.has(xe))return _.get(xe);let De=new Path2D;for(let Ne of L[xe].lines){let we=f(Z,(Ne.x-q.x)*R,H+ie,.04-(Ne.y-q.y)*R);Ne.travel?De.moveTo(...we):De.lineTo(...we)}return _.set(xe,De),De},pe=z-1,_e=new Set([0,pe]);for(let xe=pe-1;xe>0;xe-=8)_e.add(xe);if(!W)for(let xe of B.after)xe<=pe&&_e.add(xe),xe-1<=pe&&_e.add(xe-1);let te=f(Z,0,H,0)[1],Me=v(Z)*.62,be=l.createLinearGradient(0,te-Me,0,te+Me);be.addColorStop(0,"#ffca7e44"),be.addColorStop(.36,"#ffffff06"),be.addColorStop(.63,"#ffdfad24"),be.addColorStop(1,"#3013094a");for(let xe of[..._e].sort((ie,De)=>ie-De)){let ie=ee(xe,(xe*.08+(W?.2:.18))*R),De=W?0:B.after.filter(Ne=>Ne<=xe).length;l.fillStyle=ne[De]||ne[0],l.fill(ie,"evenodd"),l.fillStyle=xe===pe?be:"#200f0a2a",l.fill(ie,"evenodd"),l.lineWidth=xe===pe?1.15:.55,l.strokeStyle=xe===pe?"#fff2d6ba":"#36160838",l.stroke(ie)}if(T.strand.visible){let xe=T.strand.geometry,ie=xe.attributes.position.array;l.beginPath();for(let De=0;De<xe.drawRange.count*3;De+=6)l.moveTo(...f(Z,ie[De],ie[De+1],ie[De+2])),l.lineTo(...f(Z,ie[De+3],ie[De+4],ie[De+5]));l.strokeStyle="#fff4bf95",l.lineWidth=1,l.stroke()}}function O(T){T.root.updateMatrixWorld(!0);let L=[s.width,s.height,T.index,T.pal.join(),T.reverse,T.ready,T.narrow,T.lang].join("/");c!==L&&(M(T),c=L),o.hidden=a.hidden=!1,l.clearRect(0,0,p,u),l.lineCap="round";let z=v(T.machine);for(let[ee,pe]of d.entries()){let _e=T.bank[ee],te=f(_e.pivot,.28,-.16,.04),Me=f(_e.collar);l.beginPath(),l.moveTo(...te),l.bezierCurveTo(te[0]+.1*z,te[1]+.25*z,Me[0],Me[1]-.17*z,...Me),l.strokeStyle=T.colors[ee],l.lineWidth=Math.max(1.5,.024*z),l.stroke(),_e.glint.visible&&E(...f(_e.glint),.026*z,"#ffdb91"),E(...Me,.05*z,T.slot===ee?"#9effed":"#342021"),pe()}x(T),C(T);let R=T.head,[q,H]=f(R),Z=v(R),ne=f(T.trolley,0,.19,-.29);A(ne,f(R,0,.21,0),Z*.075,"#b69165"),A(ne,f(R,0,.21,0),Z*.035,"#ffedce"),E(...ne,.08*z,"#c84a1b"),l.save(),l.clip(g);let B=f(T.machine,0,.52,-.17),W=f(R,0,.44,0);l.beginPath(),l.moveTo(...B),l.bezierCurveTo(B[0],B[1]+.14*z,W[0]+.15*z,W[1]-.23*z,...W),l.lineWidth=.049*z,l.strokeStyle="#291d1a",l.stroke(),l.lineWidth=.017*z,l.strokeStyle=T.colors[T.slot],l.stroke(),h(...f(R,0,.23,0),Z),E(q,H,Z*.018,"#ffde93"),l.restore();for(let[,ee,pe]of T.keys)if(ee.position.z<.105){let[_e,te]=f(ee,0,0,.06);l.fillStyle="#41231269",l.fillRect(_e-pe*z,te-.1*z,pe*2*z,.2*z)}}function I(){o.hidden=a.hidden=!0}return{paint:O,hide:I,clear(){I(),c=null,_.clear(),o.width=a.width=1,h=d=null}}}var Zo=new V;function ui(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Zo.copy(e),Zo[n]=0,Zo.normalize();let c=.5*o/(o+a),h=1-Zo.angleTo(i)/l;return Math.sign(Zo[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Ui=class i extends Si{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new V,c=new V,h=new V(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,p=this.attributes.normal.array,u=this.attributes.uv.array,g=d.length/6,_=new V,m=.5/o;for(let f=0,v=0;f<d.length;f+=3,v+=2)switch(l.fromArray(d,f),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[f+0]=h.x*Math.sign(l.x)+c.x*r,d[f+1]=h.y*Math.sign(l.y)+c.y*r,d[f+2]=h.z*Math.sign(l.z)+c.z*r,p[f+0]=c.x,p[f+1]=c.y,p[f+2]=c.z,Math.floor(f/g)){case 0:_.set(1,0,0),u[v+0]=ui(_,c,"z","y",r,n),u[v+1]=1-ui(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),u[v+0]=1-ui(_,c,"z","y",r,n),u[v+1]=1-ui(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),u[v+0]=1-ui(_,c,"x","z",r,e),u[v+1]=ui(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),u[v+0]=1-ui(_,c,"x","z",r,e),u[v+1]=1-ui(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),u[v+0]=1-ui(_,c,"x","y",r,e),u[v+1]=1-ui(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),u[v+0]=ui(_,c,"x","y",r,e),u[v+1]=1-ui(_,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function zr(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ot;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let d=i[h],p=0,u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(d.morphAttributes[g]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,d=[];for(let p=0;p<i.length;++p){let u=i[p].index;for(let g=0;g<u.count;++g)d.push(u.getX(g)+h);h+=i[p].attributes.position.count}l.setIndex(d)}for(let h in r){let d=ad(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<d;++p){let u=[];for(let _=0;_<o[h].length;++_)u.push(o[h][_][p]);let g=ad(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function ad(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Wt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let p=0,u=h.count;p<u;p++)for(let g=0;g<t;g++){let _=h.getComponent(p,g);a.setComponent(p+d,g,_)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function ld({housing:i,base:e,body:t,well:n,box:s,circle:r,group:o,ring:a,glow:l,batch:c}){i.clear(),e.clear();let h=(O,I,T)=>new Dt({color:O,metalness:I,roughness:T}),d=h(16774892,.98,.132),p=h(15047239,.94,.18),u=h(8794117,.82,.236),g=h(1574658,.34,.25),_=h(1050116,.35,.36),m=new ys({color:13642758,metalness:.26,roughness:.21,clearcoat:1,clearcoatRoughness:.1}),f=new fn({color:16772263}),v=new ys({color:556417,clearcoat:1,clearcoatRoughness:.12,metalness:.24,roughness:.22}),S=h(16768930,.22,.25);function M(O,I,T){let L=O/2,z=I/2,R=new Qi;return R.moveTo(-L+T,-z),R.lineTo(L-T,-z),R.absarc(L-T,-z+T,T,-Math.PI/2,0),R.lineTo(L,z-T),R.absarc(L-T,z-T,T,0,Math.PI/2),R.lineTo(-L+T,z),R.absarc(-L+T,z-T,T,Math.PI/2,Math.PI),R.lineTo(-L,-z+T),R.absarc(-L+T,-z+T,T,Math.PI,Math.PI*1.5),R}function E(O,I,T,L,z,R,q){let H=new Io(M(I-2*q,T-2*q,L-q),{depth:R-z-2*q,bevelSegments:5,bevelSize:q,bevelThickness:q,curveSegments:14}),Z=new pt(H,O);Z.position.set(0,.038,z+q),i.add(Z)}function A(O,I,T,L,z,R){let q=M(I,T,L).getPoints(18).slice(0,-1).map(Z=>new V(Z.x,Z.y+.038,z)),H=new pt(new qs(new xs(q,!0),232,R,12,!0),O);i.add(H)}E(g,2.71,3.18,.51,-1.045,-.43,.139),E(v,2.79,3.26,.52,-.94,.325,.154);for(let O of[-.83,-.77,-.705,-.638,-.573,-.508,-.443,-.378,-.313])A(v,2.78,3.24,.52,O,.025);A(d,2.776,3.242,.51,-.176,.027),A(S,2.78,3.244,.51,-.105,.044),A(d,2.785,3.249,.51,-.038,.024),E(d,2.803,3.282,.525,.043,.387,.145),E(m,2.67,3.19,.465,.184,.463,.116),A(p,2.595,3.11,.417,.417,.037),A(f,2.497,3.032,.376,.47,.031),E(_,2.372,2.941,.29,.33,.517,.069),A(p,2.327,2.865,.266,.497,.019),s(i,g,2.18,2.062,.081,.037,0,.113,.483);for(let O of[-1,1]){let I=l(i,.356,3.64,O*1.248,0,.535,"#ff5703");I.material.blending=ti,I.material.opacity=.83;for(let T of[-.823,1.055])r(i,p,.042,.032,O*1.014,T,.521),r(i,d,.029,.025,O*1.014,T,.54),s(i,_,.042,.008,.006,.002,O*1.014,T,.554).rotation.z=O*.7;for(let T=0;T<3;T++)s(i,p,.16,.012,.013,.005,O*.939,1.33+.036*(T-1),.52)}for(let[O,I,T,L,z]of[[g,-1.69,.093,2.66,1.16],[p,-1.646,.067,2.75,1.19],[d,-1.59,.092,2.84,1.27],[u,-1.535,.033,2.77,1.25]])s(e,O,L,T,z,T*.47,0,I,0);s(i,p,2.26,.53,.228,.093,0,-1.19,.422),s(i,g,2.22,.485,.211,.088,0,-1.19,.442);let x=o(n,0,0,-.024);r(x,u,.944,.015,0,0,0),r(x,_,.919,.016,0,0,.01);for(let O=0;O<20;O++)a(x,O%5?g:u,.165+O*.032,.006,0,0,.023);r(x,p,.187,.023,0,0,.028),r(x,g,.164,.022,0,0,.044),r(x,d,.044,.073,0,0,.078);for(let[O,I,T,L]of[[.935,.031,.022,p],[.92,.011,.05,d],[.9,.013,.036,u],[.81,.02,.049,u],[.79,.009,.066,p]])a(x,L,O,I,0,0,T);let C=new fn({color:16768388});for(let O=0;O<15;O++){let I=O*Math.PI*2/15,T=.85*Math.sin(I),L=.85*Math.cos(I);r(x,C,.017,.014,T,L,.07);let z=l(x,.112,.112,T,L,.084,"#ff8015");z.material.blending=ti}return c(e),{tube:f,pin:C}}function cd({well:i,group:e,box:t,circle:n,ring:s,batch:r,glow:o,brass:a,ebony:l,chrome:c,lamp:h,paint:d,flat:p,colors:u}){let g=e(i),_=Math.PI,m=on.smoothstep,f=[],v=[],S=[],M=[],E=[],A=new Dt({color:14800841,metalness:.94,roughness:.185}),x=new Dt({color:12151860,metalness:.89,roughness:.23}),C=new Dt({color:1248781,roughness:.45});for(let pe of[A,x])pe.onBeforeCompile=_e=>{_e.fragmentShader=_e.fragmentShader.replace("#include <opaque_fragment>",`
     vec3 ray=reflect(-normalize(vViewPosition),normal);
     float band=ray.y+.32*ray.x;
     float light=pow(max(0.,1.-abs(band-.38)*4.9),3.)+0.52*pow(max(0.,1.-abs(ray.x+.48)*7.),2.);
     float edge=pow(max(0.,1.-abs(band+.45)*5.),3.);
     outgoingLight=outgoingLight*(.26+.52*smoothstep(-.18,.33,band))
        +diffuse*vec3(1.08,.94,.83)*light+vec3(.39,.54,.67)*edge;
     #include <opaque_fragment>`)};function O(pe,_e,te){let Me=new _s(te.map(([be,xe])=>new Oe(be,xe)),48);Me.rotateX(_/2),pe.add(new pt(Me,_e))}let I=[],T=new Dt({color:7545875,roughness:.27,metalness:.45}),L=new Dt({roughness:.38,metalness:.05}),z=p(16759396),R=e(g,0,0,.39);t(R,l,1.65,.112,.032,.015,0,0,0);for(let pe of[-1,1])t(R,c,1.64,.014,.024,.006,0,pe*.045,.021);for(let pe=-3;pe<=3;pe++)t(R,a,.073,.013,.012,.005,pe*.103,0,.025);let q=e(g,0,0,.43),H=e(q);t(H,c,1.7,.022,.024,.009,0,.004,0),t(H,z,1.59,.009,.012,.003,0,-.014,.005);let Z=e(q);t(Z,l,.225,.085,.055,.019,0,.032,.008),t(Z,a,.181,.068,.052,.016,0,.031,.025),t(Z,L,.106,.023,.018,.008,0,.032,.05),n(Z,h,.016,.016,0,-.012,.046);let ne=o(Z,.28,.19,0,-.014,.06,"#fff4bf");ne.material.blending=ti;for(let pe of[-1,1]){let _e=e(g,pe*.876,0,.136);t(_e,l,.107,1.29,.058,.03,0,0,0);for(let we of[-1,1])t(_e,c,.016,1.26,.03,.007,we*.046,0,.025);let te=e(_e,0,0,.038);for(let we=-11;we<=11;we++)t(te,a,.054,.017,.016,.005,0,we*.05,0);v.push(te);let Me=e(_e,0,-.579,.045),be=e(_e,-pe*.049,.611,.062);I.push({wheel:Me,spindle:be});for(let[we,ye]of[[Me,.121],[be,.151]]){n(we,C,ye+.006,.067,0,0,.004),O(we,A,[[ye-.005,.006],[ye+.003,.032],[ye+.001,.05],[ye-.004,.057],[ye-.011,.061],[ye-.019,.057],[ye-.024,.047],[ye-.024,.022]]),s(we,x,ye-.015,.0035,0,0,.06),n(we,C,ye-.022,.015,0,0,.031);let Ve=o(we,ye*3,ye*3,0,-.023,-.034,"#090302");Ve.material.opacity=.88}let xe=e(Me,0,0,.056);for(let we=0;we<12;we++){let ye=2*_*we/12;t(xe,x,.022,.027,.029,.005,Math.sin(ye)*.082,Math.cos(ye)*.082,0).rotation.z=-ye}O(xe,x,[[.083,-.011],[.082,.01],[.075,.018],[.063,.016],[.056,.009],[.057,-.009]]);for(let we=0;we<3;we++)t(xe,x,.129,.016,.019,.005,0,0,0).rotation.z=we*_/3;E.push(xe),n(be,L,.121,.026,0,0,.051);for(let we=0;we<6;we++)s(be,L,.053+we*.0118,.006,0,0,.064);let ie=e(be,0,0,.085);O(ie,A,[[.127,-.024],[.127,.001],[.124,.009],[.119,.013],[.112,.012],[.107,.006],[.107,-.012]]);for(let we=0;we<3;we++){let ye=2*_*we/3+.24;t(ie,A,.031,.1,.029,.009,.075*Math.sin(ye),.075*Math.cos(ye),0).rotation.z=-ye,n(ie,C,.007,.006,.091*Math.sin(ye),.091*Math.cos(ye),.015)}for(let we of[xe,ie])O(we,A,[[.044,-.008],[.043,.017],[.037,.026],[.026,.027],[.021,.019],[.021,.006]]),n(we,l,.022,.031,0,0,.005),n(we,x,.015,.016,0,0,.024),t(we,C,.024,.004,.003,.001,0,0,.033).rotation.z=.66;f.push(ie);let De=e(g);t(De,L,.017,1,.016,.007,0,0,0),M.push(De);let Ne=e(g,pe*.857,0,.425);t(Ne,c,.143,.136,.053,.024,0,0,0),t(Ne,T,.121,.096,.026,.012,0,0,.029),n(Ne,a,.034,.017,0,0,.051),n(Ne,z,.016,.01,0,0,.063),S.push(Ne)}r(g);let B=[];for(let pe of[-1,1]){let _e=e(g,0,.736*pe,.391);t(_e,l,1.675,.082,.055,.02,0,0,0),t(_e,a,1.65,.04,.03,.012,0,-pe*.008,.028),t(_e,c,1.576,.014,.02,.005,0,-pe*.021,.047);for(let te of[-1,1])n(_e,l,.03,.023,te*.794,0,.044),n(_e,a,.016,.022,te*.794,0,.056);r(_e),B.push(_e)}let W=1.54;function ee(pe,_e,te,Me,be){if(g.visible=pe,!g.visible)return;let{id:xe,u:ie,dir:De,from:Ne,to:we}=te||{u:0,dir:1},ye=xe===2,Ve=m(_e,.27,.89);g.position.z=-.098*(1-Ve);let ce=m(_e,.41,.9)+.019*Math.sin(_*m(_e,.89,.99)),Se=m(ie,.09,.84),Ee=Math.sin(_*m(ie,.82,.98)),Ue=Math.sin(_*m(ie,0,.17)),Pe=m(ie,.125,.832)+.013*Ee-.012*Ue,je=De*W*Pe,Be=-.75+1.5*Se,Le=ye?Be:je-De*W/2,Ye=ye?1.5*Se:je,et=!!te&&!be,Ke=m(ie,.01,.13)*(1-m(ie,.84,.98))*m(_e,.87,1);for(let Je of B)Je.visible=et&&!ye,Je.scale.y=m(ie,0,.095)*(1-m(ie,.89,1));let ze=L.color.set(u[Me][1]);ye&&ze.set(u[Ne][1]).lerp(new rt(u[we][1]),m(ie,.015,.149)),L.emissive.copy(ze).multiplyScalar(.026+.17*Ke),z.color.set(16760168).lerp(ze,ye?.7:0),R.visible=et&&!ye,R.position.y=Le,R.scale.x=Ke,q.visible=ye,q.position.y=Le,q.scale.x=Ke,Z.position.x=.655*Math.sin(Se*5*_),ne.material.opacity=.67+.29*Math.cos(Se*10*_);for(let Je=0;Je<2;Je++){let ae=2*Je-1,{spindle:Qe,wheel:Ae}=I[Je];Qe.position.z=.035+.027*ce,Qe.rotation.y=-ae*(.085+.07*(1-ce)),Ae.rotation.y=-ae*.075,v[Je].position.y=(Ye+.1*ce)%.05,E[Je].rotation.z=ae*((ye?1:De)*Pe*6*_+ce*_/2),f[Je].rotation.z=ae*((ye?4*_*Se:De*2*_*Pe)-ce*2*_/3);let fe=S[Je];fe.position.y=Le,fe.visible=et,fe.position.x=ae*(.954-.105*Ke),fe.scale.setScalar(Ke);let b=M[Je],y=.611-Le,$=.082*ae;b.visible=ye,b.position.set(ae*.89,(.611+Le)/2,.392),b.rotation.z=-Math.atan2($,y),b.scale.y=Math.hypot($,y),b.scale.x=Ke}return{shift:je,scan:Be,progress:Pe,engage:Ke}}return ee}var en=Math.PI,Gr=(i,e=.12,t=.27)=>new Dt({color:i,metalness:e,roughness:t}),kr=i=>new fn({color:i}),iv=Gr(16771518),is=Gr(16771783,.92,.17),oi=Gr(15047504,.78,.22),Oi=Gr(2299410,.3),Bh=Gr(13318413,.3),Rs=kr(16768928),hd=kr(1445133);function wi(i,e,t=0,n=0,s=0){return i.add(e),e.position.set(t,n,s),e}var jt=(i,...e)=>wi(i,new rn,...e);function Xt(i,e,t,n,s,r,...o){return wi(i,new pt(new Ui(t,n,s,r<.04?1:2,r),e),...o)}function Xn(i,e,t,n,...s){let r=wi(i,new pt(new Dn(t,t,n,72),e),...s);return r.rotation.x=en/2,r}function Is(i,e,t,n,...s){return wi(i,new pt(new jn(t,n,5,t>.5?72:24),e),...s)}function Ls(i,e,t,n,s,r,o,a=Math.min(1024,Math.ceil(440*e))){let l=document.createElement("canvas");l.width=a,l.height=Math.max(2,Math.round(a*t/e));let c=l.getContext("2d"),h=new Mi(l);h.colorSpace=kt,h.anisotropy=4;let d=wi(i,new pt(new dn(e,t),new fn({map:h,transparent:!0,depthWrite:!1})),n,s,r);return d.paint=p=>{c.clearRect(0,0,l.width,l.height),c.save();try{p(c,l.width,l.height)}finally{c.restore()}h.needsUpdate=!0},d.paint(o),d}function er(i,e,t,n,s,r,o,a="#30160d",l=!1){return Ls(i,e,t,n,s,r,(c,h,d)=>{c.textAlign="center",c.textBaseline="middle",c.fillStyle=a,c.font=(l?"italic 1000 ":"bold ")+d*.83+"px Arial",c.fillText(o,h/2,d*.55,h*.98)})}function Ps(i,e,t,n,s,r,o){return Ls(i,e,t,n,s,r,(a,l,c)=>{a.scale(l,c);let h=a.createRadialGradient(.5,.5,0,.5,.5,.5);h.addColorStop(0,o),h.addColorStop(.55,o+"99"),h.addColorStop(1,o+"00"),a.fillStyle=h,a.fillRect(0,0,1,1)},96)}function ud(i,e,t,n="en"){let s=n==="ca"?"GALERIA":n==="es"?"GALER\xCDA":"GALLERY",r=n==="en"?"DINER":"CAF\xC9",o=jt(i),a=jt(o),l=[],c=new Map,h=jt(o),d=jt(a);Ps(h,4.4,.65,0,-1.72,-.52,"#180900"),Ps(h,3.2,.34,0,-1.71,.08,"#110500"),Ps(h,2.7,1.18,0,-2.08,-.21,"#ff841d").material.opacity=.32,Xt(d,Oi,2.47,.24,.94,.115,0,-1.61,0),Xt(d,oi,2.51,.13,.97,.06,0,-1.53,0),Xt(d,Bh,2.62,3.24,.9,.4,0,0,-.09),Xt(d,is,2.66,3.28,.68,.32,0,.03,.04),Xt(d,iv,2.62,3.24,.68,.32,0,.03,.105),Xt(d,Bh,2.39,3.01,.43,.21,0,.045,.25),Xt(d,oi,2.34,2.96,.39,.19,0,.045,.29),Xt(d,Oi,2.26,2.87,.32,.16,0,.045,.345),Xt(d,is,2.18,2.17,.2,.095,0,.11,.43),Xt(d,hd,2.11,2.1,.21,.104,0,.11,.436);for(let U of[-1,1]){Xt(d,is,.092,2.68,.125,.043,U*1.245,0,.334),Xt(d,Bh,.065,2.65,.096,.032,U*1.199,0,.408),Xt(d,Rs,.022,2.54,.021,.01,U*1.197,0,.456);for(let G=0;G<9;G++)Xt(d,Oi,.046,.04,.39,.018,U*1.31,-.98+.078*G,-.08)}Xt(d,is,2.61,.083,1.11,.041,0,-1.582,0);let p=jt(d,0,1.335,.51);er(p,1.34,.205,0,0,.006,"SPACE AGE","#ffdfa1",!0);for(let U of[-1,1]){for(let G=-1;G<=1;G++)Xt(p,oi,.19-Math.abs(G)*.05,.014,.014,.006,U*.84,G*.045,0);Xt(d,Rs,.026,2.43,.038,.012,U*1.146,.04,.458);for(let G=0;G<8;G++)Xt(d,oi,.049,.017,.02,.008,U*.96,1.25+G*.021,.498)}let u=jt(a,0,.24,.55);Ps(u,2.04,1.76,0,0,.003,"#ad3b0b");for(let U=0;U<7;U++)Is(u,kr(U===5?15703113:6829078),.67+.027*U,.004,0,0,.011);let g=ld({housing:d,base:h,body:a,well:u,box:Xt,circle:Xn,group:jt,ring:Is,glow:Ps,batch:Z}),_=jt(u,0,0,.02);for(let U=0;U<60;U++){let G=U*en/30,he=.887;wi(_,new pt(new Si(.009,U%5?.025:.06,.012),U%5?oi:Rs),he*Math.sin(G),he*Math.cos(G),0).rotation.z=-G}let m=jt(u,0,0,.105),f=er(a,1.89,.137,0,-.71,.579,"");function v(U){f.userData.value=null,f.paint((G,he,oe)=>{G.textAlign="center",G.textBaseline="middle",G.font="bold "+oe*.84+"px monospace",G.fillStyle="#ffe3ae",G.fillText(String(U+1).padStart(2,"0")+"  /  "+e[U].title.toUpperCase(),he/2,oe*.5,he*.96)})}let S=jt(a,0,-1.195,.413),M=jt(S,0,0,.106),E=jt(S,0,0,-.106);E.rotation.x=Math.PI,Xn(S,Oi,.221,2.07,0,0,0).rotation.set(0,0,Math.PI/2);for(let U of[-1,1])Xn(S,oi,.231,.038,U*1.023,0,0).rotation.set(0,0,Math.PI/2);for(let U=0;U<2;U++){let G=jt(S,0,0,0);G.rotation.x=(U?1:-1)*Math.PI/2,Xt(G,oi,1.99,.265,.064,.03,0,0,.208),Xt(G,Oi,1.926,.213,.045,.019,0,0,.234),er(G,1.41,.108,0,0,.261,"S E L E C T O R    \u2022    1 5","#ffe0a8")}function x(U,G,he,oe,Q,j=!1){let ve=jt(U,G,0,0);Xt(ve,is,he,.421,.16,.075,0,0,.013),Xt(ve,Oi,he-.032,.39,.18,.068,0,0,.028);let D=jt(ve,0,0,.106),se=Gr(j?16734222:16766867,.09,.31);se.emissive.set(j?9642752:4860175),se.roughness=.19,se.metalness=.14,j||(se.color.setHex(16756307),se.emissive.setHex(10047761));let P=Xt(D,se,he-.07,.344,.157,.056,0,0,0),le,re;if(Q===1||Q===3){let me=new Ot;me.setAttribute("position",new bt([-.047,-.053,0,.05,0,0,-.047,.053,0],3));let k=wi(D,new pt(me,hd),0,0,.081);k.rotation.z=Q===1?en:0}else le=er(D,he-.124,.142,0,0,.081,oe,j&&Q!==2?"#fff6d4":"#2e1208");Q===2&&(re=er(D,he-.124,.142,0,0,.081,"COLOR","#fff5da")),Q===4&&(re=er(D,he-.1,.137,0,0,.081,s,"#2e1208"));let de=Xt(D,kr(16773042),he-.14,.012,.008,.004,0,.128,.079);return de.material.transparent=!0,de.material.opacity=.32,l.push({id:Q,legend:le,back:re,cap:D,hit:P,p:U,rim:de,pressed:-1e5,held:!1}),se}let C=x(E,0,1.05,s,0,!0);for(let U of[-1,1])Xn(E,is,.177,.13,U*.831,0,.055),Xn(E,oi,.133,.14,U*.831,0,.065),Is(E,Rs,.107,.008,U*.831,0,.143),Xn(E,Oi,.077,.15,U*.831,0,.074);x(M,-.79,.45,"",1);let O=x(M,-.225,.664,"COLOR",2,!0);x(M,.34,.45,"",3),x(M,.818,.48,r,4);let I=jt(a,0,-.855,.56),T=[["PLA",15560732],["Tangerine",15556634],["Glacier",5885652],["Porcelain",16773072],["Cherry",14426420],["Avocado",11124553],["Orchid",12947417]],L=new ys({roughness:.237,metalness:.04,clearcoat:.52,clearcoatRoughness:.135}),z=er(I,1.1,.088,0,.036,.02,"");function R(U){xe=U,O.color.set(T[U][1]),O.emissive.copy(O.color).multiplyScalar(.17),q(U)}function q(U){z.userData.value=null,z.paint((G,he,oe)=>{G.textAlign="center",G.fillStyle="#ffd894",G.font="bold "+oe*.92+"px monospace",G.fillText(U===0?"INSTAX MINI":T[U][0].toUpperCase()+" PLA",he/2,oe*.84)})}let H=jt(a,0,.24,.67);for(let U of[-1,1]){let G=jt(H,U*.945,0,0);for(let oe of[-1,1]){let Q=Xn(G,is,.095,.029,0,oe*.23,0);Q.rotation.x=0}let he=Xn(G,L,.074,.44,0,0,0);he.rotation.x=0;for(let oe=-8;oe<=8;oe++)Is(G,L,.073,.009,0,oe*.024,0).rotation.x=en/2}function Z(U){let G=new Map;for(let he of U.children.slice())he.isGroup&&Z(he),!(!he.isMesh||he.material.transparent||l.some(oe=>oe.hit===he))&&(G.has(he.material)||G.set(he.material,[]),G.get(he.material).push(he));for(let[he,oe]of G)if(oe.length>1){let Q=oe.map(j=>{j.updateMatrix(),U.remove(j);let ve=j.geometry;return(ve.index?ve.toNonIndexed():ve).applyMatrix4(j.matrix)});U.add(new pt(zr(Q),he))}}Z(a),a.traverse(U=>{U.isMesh&&!U.material.transparent&&(U.renderOrder=-Math.round(U.getWorldPosition(new V).z*10))});function ne(U,G){let he=new Uint32Array(U,0,1)[0],oe=Float32Array.from(new Int16Array(U,4,he*3),Y=>Y/100),Q=new Ot;Q.setAttribute("position",new Wt(oe,3)),Q.setIndex(new Wt(new Uint16Array(U,4+6*he),1)),Q.computeVertexNormals(),Q.computeBoundingBox();let j=Q.boundingBox.getCenter(new V),ve=Q.boundingBox.getSize(new V),D=L.clone(),se=e[G],P=[0,1,2,3].map(Y=>new rt(se.palette[Y]||se.palette.at(-1))),le=P.map(Y=>Y.clone());Me.set(G,{recipe:P,next:le}),D.onBeforeCompile=Y=>{je(Y,P,le,[...se.levels,1e3,1e3,1e3].slice(0,3))},D.customProgramCacheKey=()=>"printed";let re=new rn;wi(re,new pt(Q,D)).position.copy(j).multiplyScalar(-1);let me=e[G].photo[3]>e[G].photo[2],k=wi(re,new pt(new dn(me?46:62,me?62:46),new fn({map:t[+me]})),-j.x,-j.y,se.photoZ-j.z-.02);re.traverse(Y=>Y.renderOrder=-9),re.scale.setScalar(Math.min(1.55/ve.x,1.39/ve.y)),c.set(G,re)}function B(U){Ke=U,m.clear(),m.add(c.get(U)),v(U)}let W=jt(E);for(let U of[-1,1]){for(let G=0;G<36;G++){let he=G*en/18;wi(W,new pt(new Si(.004,.021,.009),is),U*.831+.145*Math.sin(he),.145*Math.cos(he),.125).rotation.z=-he}Xn(W,Oi,.048,.018,U*.831,0,.164),Is(W,oi,.051,.005,U*.831,0,.174)}Z(W);let ee=jt(_);Xn(ee,Rs,.025,.018,0,.892,.018),Is(ee,oi,.027,.006,0,.892,.022);let pe=new pn({uniforms:{sweep:{value:0},strength:{value:1}},depthWrite:!1,transparent:!0,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float sweep,strength;
  void main(){
   vec2 q=abs(v-.5)-vec2(.43);if(length(max(q,0.))>.064)discard;
   float d=v.x+.26*v.y+.042*pow(abs(2.*v.y-1.),2.)-sweep;
   float broad=exp(-d*d*21.)*.12;
   float line=exp(-d*d*560.)*.14;
   float soft=.042*smoothstep(.1,1.,v.y);
   float shine=exp(-pow(abs(v.y-.975+.045*pow(abs(2.*v.x-1.),2.)),2.)*7700.);
   gl_FragColor=vec4(mix(vec3(.57,.76,1.),vec3(1.,.83,.59),v.y),strength*(broad+line+soft+.16*shine));
   #include <colorspace_fragment>
  }`}),_e=wi(a,new pt(new dn(2.073,2.026),pe),0,.112,1.052);_e.renderOrder=6;let te=Ls(a,2.06,1.98,0,.115,.95,(U,G,he)=>{let oe=U.createLinearGradient(0,0,G,he*.44);for(let[Q,j]of[[0,.09],[.26,.025],[.27,.08],[.34,.02],[.75,0],[.86,.041],[1,.003]])oe.addColorStop(Q,"rgba(255,227,193,"+j+")");U.fillStyle=oe,U.fillRect(0,0,G,he)},256),Me=new Map,be=cd({well:u,group:jt,box:Xt,circle:Xn,ring:Is,batch:Z,glow:Ps,brass:oi,ebony:Oi,chrome:is,lamp:Rs,paint:L,flat:kr,colors:T}),xe=0,ie=!0;function De(U,G){let he=ze&&ze.id!==2,oe=0;T[0][1]=Me.get(Ke)?.recipe.at(-1).getHex()??16763771,!xe&&ze?.id!==2&&(O.color.set(T[0][1]),O.emissive.copy(O.color).multiplyScalar(.17)),Ee.value=xe?1:0,Ue.value=ze?.id===2&&ze.to?1:0,Pe.value.set(T[xe][1]);let Q=be(ie,G,ze,xe,!1);if(!ie||!Q||(H.visible=!1,!ze))return;let{u:j,id:ve,from:D,to:se,dir:P}=ze,{scan:le,progress:re,engage:de}=Q,me=ve===2;Be.material.opacity=.115*de,Be.material.color.copy(me?ce.value:Rs.color),N.material.opacity=.45+.55*de;let k=re*P;if(et.rotation.z=-(Ke+(me?0:k))*2*en/15,_.rotation.z+=me?0:k*en*2/15,me){m.rotation.y=U*(1-de),Ve.value=le,Se.value=.48*de,O.color.set(T[D][1]).lerp(ce.value,Ae(j,.035,.25)),O.emissive.copy(O.color).multiplyScalar(.17+.48*de),z.scale.y=1-.99*Math.sin(en*Ae(j,.42,.58));return}let Y=m.children[0].children[0],ge=Y.geometry.boundingBox,Ce=j<.5?Ae(j,.04,.5):Ae(1-j,.02,.5);we.value=1,Y.position.y=-.5*(ge.min.y+ge.max.y)+P*(j<.5?1:-1)*Ce*1.54/m.children[0].scale.x,et.rotation.z=-(D+ze.jump*re)*2*en/15,_.rotation.z=1.57+P*(2*en/15)*re,m.rotation.y=U*(1-Ae(j,0,.33)),Be.material.color.set(6741503),Be.material.opacity=.31*oe,f.rotation.x=P*en*(Ae(j,.33,.67)-(j>=.5?1:0))}let Ne={value:999},we={value:0},ye={value:0},Ve={value:-2},ce={value:new rt},Se={value:0},Ee={value:0},Ue={value:0},Pe={value:new rt};function je(U,G,he,oe){Object.assign(U.uniforms,{heightLimit:Ne,gate:we,sweep:Ve,ink:ce,strength:Se,tilt:ye,recipe:{value:G},nextBand:{value:he},levels:{value:oe},blend:Ee,future:Ue,coat:Pe}),U.vertexShader=`uniform float heightLimit; varying float layerZ; varying vec3 local;
`+U.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.z=min(position.z,heightLimit);layerZ=transformed.z;local=(modelMatrix*vec4(position,1.)).xyz;`),U.fragmentShader=`uniform vec3 recipe[4],nextBand[4],coat; uniform float heightLimit;uniform float levels[3],blend,future; varying float layerZ; varying vec3 local; uniform float gate,sweep,strength,tilt; uniform vec3 ink;
`+U.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
   totalEmissiveRadiance+=strength*(ink+.22)*(exp(-abs(f)*14.)*.48+exp(-abs(f)*120.)*1.5);`)}let Be=Ps(u,1.95,1.78,0,0,.014,"#ffffff");Be.material.blending=ti,Be.material.opacity=0;let Le=jt(u,0,0,.034),Ye=kr(16767383);Is(Le,oi,.852,.009);for(let U=0;U<15;U++){let G=2*en*U/15,he=.85*Math.sin(G),oe=.85*Math.cos(G);Xn(Le,oi,.034,.012,he,oe,0),Xn(Le,Oi,.026,.012,he,oe,.004)}Z(Le);let et=jt(u,0,0,.056);Xn(et,Ye,.024,.01,0,.85,0);let N=Ps(et,.24,.24,0,.85,.007,"#ffac46");N.material.blending=ti;let Ke=0,ze=null;function Je(U,G,he,oe){ze={id:U,from:G,to:he,dir:oe,u:0,jump:oe*((oe*(he-G)+15)%15)},U===2&&ce.value.set(T[he][1])}function ae(U){let{id:G,from:he,to:oe}=ze;if(ze.u<.5&&U>=.5)if(G===2)q(oe);else{let Q=m.children[0].children[0];Q.scale.y=1,Q.position.y=-Q.geometry.boundingBox.getCenter(new V).y,m.clear(),m.add(c.get(oe)),v(oe)}ze.u=U,U===1&&(G===2?R(oe):(y(),B(oe)),ze=null)}function Qe(U,G){ye.value=ie?0:.22,f.rotation.x=0,z.scale.y=1;let{id:he,from:oe,to:Q,u:j,dir:ve}=ze||{u:0,dir:1},D=he===2,se=Ae(j,.04,.44)*(1-Ae(j,.56,1)),P=Ae(j,.09,.88),le=Math.sin(en*Ae(j,.81,1)),re=ze&&!D?ve*P:0;et.rotation.z=-(Ke+re)*2*en/15,N.material.opacity=.48+.52*se,Be.material.opacity=se*.26,Be.material.color.copy(D?ce.value:Rs.color),Ve.value=D?2.24*Ae(j,.13,.84)-1.12:-2,Se.value=se,H.rotation.y=.045*se*Math.sin(j*en*2);for(let de of H.children)de.rotation.y=P*4*en,de.scale.set(1+.14*se,1+.38*se,1+.14*se);De(U,G)}let Ae=on.smoothstep;function fe(U){let G=c.get(U),he=new rn;he.scale.copy(G.scale);for(let oe of G.children)oe.isMesh&&he.add(oe.clone());return he}function b(U,G,he=!1){let oe=Me.get(U);if(oe)for(let Q=0;Q<4;Q++)oe.next[Q].set(G[Q]||G.at(-1)),he||oe.recipe[Q].copy(oe.next[Q])}function y(){we.value=0,ze=null,xe=0;for(let U of c.values()){let G=U.children[0];G.scale.setScalar(1),G.position.y=-G.geometry.boundingBox.getCenter(new V).y}}function $(U){for(let[G,he]of[[l[4].back,U==="es"?"GALER\xCDA":U==="ca"?"GALERIA":"GALLERY"],[l[4].legend,U==="en"?"DINER":"CAF\xC9"],[l[0].legend,U==="es"?"GALER\xCDA":U==="ca"?"GALERIA":"GALLERY"]])G.paint((oe,Q,j)=>{oe.textAlign="center",oe.textBaseline="middle",oe.fillStyle=G===l[0].legend?"#fff6d4":"#2e1208",oe.font="bold "+j*.83+"px Arial",oe.fillText(he,Q/2,j*.55,Q*.98)})}return{frameColor:U=>Me.get(U)?.next[0]||0,jewels:g,heightLimit:Ne,body:a,well:u,name:f,note:z,glass:te,stage:I,disc:m,recolor:b,translate:$,stop:y,exhibit:fe,cue:Je,advance:ae,keys:l,rig:o,parse:ne,show:B,tint:R,colors:T,update(U,G,he,oe,Q=!1,j,ve=!1){l[4].legend.visible=ve,l[4].back.visible=!ve,ve||(o.rotation.y=0),d.visible=h.visible=!0;let D=Ae(U,.19,.85);a.rotation.y=Q?0:.37*(1-U)-.17*Math.sin(U*en),a.rotation.x=Q?0:.095*(1-U),W.visible=!0,ee.visible=_e.visible=!1,pe.uniforms.sweep.value=-.34+1.92*Ae(U,.07,.71)-.26*Ae(U,.71,1),pe.uniforms.strength.value=.66+.23*Math.sin(U*en),_e.position.z=.77+.275*U,te.visible=Q,te.position.z=.61+U*.33,te.material.opacity=.56+.35*Math.sin(Math.PI*U),_.rotation.z=U*1.57+he*.3;let se=Ae(U,.21,.8);if(S.rotation.x=en*(1-se),S.position.z=.413+.035*se+.075*Math.sin(en*se),E.visible=se<.72,M.visible=se>.28,H.position.z=.35+.33*D,H.visible=U>.55,H.scale.y=.24+.76*Ae(U,.55,.94),I.visible=U>.52,I.scale.y=Ae(U,.52,.82),m.position.z=.108+.18*D,m.rotation.y=oe+(Q?-.26:.24)*(1-U)+he,m.rotation.x=0,m.rotation.z=.064*Math.sin(en*U),m.scale.setScalar(1),m.position.x=m.position.y=0,f.scale.y=1,Qe(oe,U),ve?(O.color.setHex(16763771),O.emissive.setHex(6501894),f.position.y=-.798):f.position.y=-.71,j){let[P,le,re,de,me,k]=j;m.position.x+=.065*P,m.position.y-=.068*le,m.position.z+=.098*re,m.rotation.x+=.135*de,m.rotation.y+=.185*me,m.rotation.z-=.095*k}l[2].back.visible=O.color.r*.21+O.color.g*.72+O.color.b*.07<.125,l[2].legend.visible=!l[2].back.visible;for(let P of l){let le=G-P.pressed,re=ie&&ze&&ze.id===P.id?1-Ae(ze.u,.68,.79):0,de=ie&&ze&&ze.id===P.id?.12*Math.sin(en*Ae(ze.u,.78,.9)):0,me=P.held?1:Math.max(re,Ae(le,0,68)*(1-Ae(le,104,238))-.09*Math.sin(en*Ae(le,225,318)))-de;P.cap.position.z=.106-.044*me,P.cap.rotation.x=-me*.054,P.rim.material.opacity=.31+.67*me,P.rim.material.color.set(re>.1?16759369:16773042),(P.id!==2||ve)&&(P.hit.material.emissiveIntensity=1+me*3.6)}}}}var fd=i=>"paths/"+(i==="back"?"back":String(i+1).padStart(2,"0"))+".bin";function dd(i){let e=new DataView(i),t=[];for(let n=0;n<e.byteLength;){let s=e.getUint8(n++),r=[],o=0,a;for(let l=0;l<s;l++)for(let c=0;c<=(l?32:64);c++){let h=e.getInt16(n,!0)*.01,d=e.getInt16(n+2,!0)*.01;n+=4,a&&(o+=Math.hypot(h-a.x,d-a.y)*(c?1:.6)),a={x:h,y:d,d:o,travel:!c},r.push(a)}t.push({total:o,lines:r})}return t}function rc(i,e){let{lines:t,total:n}=i,s=n*e,r=Math.max(1,t.findIndex(c=>c.d>=s)),o=t[r-1],a=t[r],l=(s-o.d)/(a.d-o.d||1);return{x:o.x+(a.x-o.x)*l,y:o.y+(a.y-o.y)*l,n:r,travel:a.travel}}var zh=new Map;function kh(i){return zh.has(i)||zh.set(i,fetch(fd(i)).then(e=>e.arrayBuffer()).then(dd)),zh.get(i)}function oc(i){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");t.fillStyle=i?"#393330":"#3c302a",t.fillRect(0,0,512,512);let n=19;function s(){return n=n*16807%2147483647,n/2147483647}for(let o=0;o<28e3;o++)t.fillStyle=s()>.5?"#ffdbaf30":"#140a0260",t.fillRect(s()*512,s()*512,i?1.8:12,1);if(i){for(let o=16;o<512;o+=24)t.fillStyle=o%120===16?"#fdd49c87":"#ebdfac38",t.fillRect(o,16,1,480),t.fillRect(16,o,480,1);t.strokeStyle="#e7be89",t.lineWidth=4,t.strokeRect(8,8,496,496),t.fillStyle="#f2c478",t.font="900 17px monospace",t.fillText("SA \xB7 01   ///   PEI",26,486)}else{t.fillStyle="#ef6623",t.fillRect(0,0,512,102),t.fillStyle="#ffeca9",t.font="900 67px monospace",t.fillText("SA   0.4",70,77);for(let o=0;o<5;o++)t.fillStyle="#100a07",t.fillRect(65,173+59*o,384,31)}let r=new Mi(e);return r.colorSpace=kt,r.anisotropy=4,new Dt({map:r,metalness:.36,roughness:.52})}function pd({bed:i,head:e,gantry:t,carriage:n,box:s,mesh:r,disk:o,brass:a,silver:l,dark:c,candy:h,group:d,wake:p}){let u=oc(!0),g=oc(!1);r(i,new dn(1.5,1.13),u,0,.001,0).rotation.x=-Math.PI/2;for(let T of[-1,1]){s(n,c,.114,1.19,.09,.012,.807*T,.017,-.136),s(n,h,.14,.115,.13,.018,.807*T,.623,-.106),s(t,a,.111,.133,.152,.01,.805*T,.111,-.082),s(t,c,.109,.065,.158,.01,.805*T,.113,-.075),o(t,l,.019,.012,.805*T,.114,.011);for(let L of[-1,1])s(i,a,.092,.03,.08,.006,.645*T,.008,.536*L),r(i,new Dn(.024,.024,.028,12),l,.645*T,.03,.536*L)}s(t,c,1.6,.087,.04,.005,0,.115,-.117),s(t,a,1.63,.012,.014,.003,0,.067,-.084),r(e,new dn(.186,.146),g,0,.157,.231),o(e,c,.068,.021,0,.147,.244),o(e,a,.056,.024,0,.147,.248);let _=d(e,0,.147,.263);for(let T=0;T<6;T++){let L=Math.PI*T/3;s(_,c,.031,.044,.004,.002,.033*Math.sin(L),.033*Math.cos(L),0).rotation.z=.4-L}o(e,l,.016,.014,0,.147,.267);let m=new Ot,f=new Float32Array(1248),v=new Wt(f,3).setUsage(Vo);m.setAttribute("position",v);let S=new Ws(m,new gs({color:16762214}));S.frustumCulled=!1,i.add(S);let M,E,A=-1,x=0;function C(T){T!==E&&(E=T,M=null,A=-1,S.visible=!1,kh(T).then(L=>{E===T&&(M=L,p())}).catch(console.error))}let O=new V;function I(T,L,z,R,q,H,Z,ne){let B=M?.[R-1];q!==A&&(A=q,x=Z);let W=Z-x,ee=ne?on.smoothstep(W,100,2650):0,pe=(q*5+ee)%1,_e=B?rc(B,pe):{x:0,y:0,n:0,travel:!0},te=T.scale.x,Me=(_e.x+L.position.x)*te,be=-(_e.y+L.position.y)*te,xe=(z-L.geometry.boundingBox.min.z)*te;if(O.set(Me,xe+.03+(_e.travel?.026:0),be).applyQuaternion(i.quaternion).add(i.position),e.position.set(O.x,0,O.z-.15),t.position.y=O.y,_.rotation.z=q*180+ee*48,S.visible=!!B,!B)return;S.material.color.set(H).multiplyScalar(1.7);let ie=0,De=Ne=>v.setXYZ(ie++,(Ne.x+L.position.x)*te,xe+.004,-(Ne.y+L.position.y)*te);for(let Ne=1;Ne<=_e.n;Ne++)B.lines[Ne].travel||(De(B.lines[Ne-1]),De(Ne===_e.n?_e:B.lines[Ne]));return v.needsUpdate=!0,m.setDrawRange(0,ie),ne&&W<2650}return{load:C,move:I}}function Jo(i,e,t,n){let s=[e,...i.levels,t],r=Math.ceil((Math.round(t*100)-Math.round(e*100)-18)/8)+1,o=s.length-1,a=Math.max(0,Math.min(1,n))*o,l=Math.min(o-1,Math.floor(a)),c=a-l,h=l?i.after[l-1]+1:1,d=i.after[l]??r;return{band:l,elevation:s[l]+(s[l+1]-s[l])*c,layer:Math.min(d,h+Math.floor(c*(d-h+1)))}}function md(i){let e=[],t=new Map,n=i.map(s=>{let r=s.toUpperCase();return t.has(r)||(e.push(r),t.set(r,e.length)),t.get(r)});return{colors:e,steps:n}}function ss(i){let e=md(i);return{...e,changes:e.steps.flatMap((t,n)=>t===e.steps[n-1]?[]:[{slot:t,i:n,reused:e.steps.indexOf(t)<n}])}}var{smoothstep:Gn,lerp:Ds,clamp:Hr}=on,An=Math.PI,Fi=(i,e=.22,t=.26)=>new Dt({color:i,metalness:e,roughness:t}),_d=i=>new fn({color:i}),di=Fi(14786119,.86),rs=Fi(16773074,.93,.18),pi=Fi(2233881,.38),gd=Fi(16772547),Gh=Fi(13381899,.32),Hh=_d(16764535);function vd(i,e,t=0,n=0,s=0){return i.add(e),e.position.set(t,n,s),e}var tn=(i,...e)=>vd(i,new rn,...e),Ai=(i,e,t,...n)=>vd(i,new pt(e,t),...n),zt=(i,e,t,n,s,r,...o)=>Ai(i,new Ui(t,n,s,1,r),e,...o);function Ns(i,e,t,n,...s){let r=Ai(i,new Dn(t,t,n,36),e,...s);return r.rotation.x=An/2,r}function fi(i,e,t="#381c12",n=.78){i.userData.value!==e+t&&(i.userData.value=e+t,i.paint((s,r,o)=>{s.fillStyle=t,s.textAlign="center",s.textBaseline="middle",s.font="900 "+o*n+"px Arial",s.fillText(e,r/2,o*.54,r*.96)}))}function Vr(i,e,t,n,s,r){return Ls(i,e,t,n,s,r,()=>{},512)}function Ko(i){let e=tn(i),t=Fi(16738626,.08,.38),n=[];for(let s=0;s<=17;s++)n.push(new Oe(.38,s*.033-.29),new Oe(.394,s*.033-.274));Ai(e,new _s(n,32),t);for(let s of[-1,1]){let r=[[.09,.23],[.43,.26],[.47,.29],[.47,.34],[.445,.36],[.34,.36],[.31,.325],[.18,.325],[.17,.38],[.09,.38],[.09,.23]],o=new _s(r.map(([a,l])=>new Oe(a,l*s)),32);Ai(e,o,pi),Ai(e,new jn(.441,.015,5,32),di,0,.355*s).rotation.x=An/2,Ai(e,new jn(.247,.063,6,32),t,0,.323*s).rotation.x=An/2,Ai(e,new jn(.135,.032,6,24),rs,0,.375*s).rotation.x=An/2}return e.rotation.x=.56,e.rotation.z=-.19,e.thread=t,e}pi.side=Vn;async function xd(i="back.bin"){let e=await fetch(i).then(s=>s.arrayBuffer()),t=new Uint32Array(e,0,1)[0],n=new Ot;return n.setAttribute("position",new Wt(Float32Array.from(new Int16Array(e,4,t*3),s=>s/100),3)),n.setIndex(new Wt(new Uint16Array(e,4+6*t),1)),n.computeVertexNormals(),n}function yd(i,e,t){let{t:n,colors:s,frames:r,initial:o,inks:a,band:l,fmt:c,name:h,caption:d}=e,p=tn(i.body,0,.24,.86),u=tn(i.body,-.74,-1.59,.68),g=tn(i.body,.36,-1.59,.68),_=tn(i.body,0,1.33,.57);zt(_,di,1.72,.266,.05,.025);let m=zt(_,pi,1.68,.24,.055,.027,0,0,.01),f=Vr(_,1.56,.196,0,0,.042);_.children.slice(0,2).forEach(F=>F.visible=!1),f.paint((F,Te,Ge)=>{F.fillStyle="#fff1c8",F.textBaseline="middle",F.textAlign="center",F.shadowColor="#ff7014",F.shadowBlur=Ge*.18,F.font="italic 900 "+Ge*.9+"px Arial",F.fillText("SPACE AGE",Te*.5,Ge*.54,Te*.94)});for(let F of[-.794,.794])Ns(_,rs,.021,.018,F,0,.04);zt(g,di,1.28,.24,.105,.05),zt(g,pi,1.23,.205,.107,.046,0,0,.008);let v=Vr(g,1.11,.145,0,0,.07),S=tn(g,-.25,0,.066),M=Vr(S,.69,.138,0,0,.01);zt(S,di,.015,.17,.013,.006,.356,0,.007);let E=tn(g,.36,0,.072),A=zt(E,Fi(16416815,.29),.475,.193,.081,.03),x=Vr(E,.414,.132,0,0,.046),C=-1e3,O=Ko(p),I=-1,T=0;zt(u,di,.8,.24,.105,.05),zt(u,pi,.75,.2,.109,.045,0,0,.008);let L=tn(u,-.24,0,.056);Ns(L,rs,.102,.07),Ns(L,Gh,.082,.12,0,0,.049);let z=Vr(u,.49,.137,.095,0,.07),R=tn(g,0,-.07,.03),q=zt(R,gd,1.13,.38,.012,.006,0,-.19),H=Vr(R,.98,.17,0,-.165,.009);for(let F=0;F<19;F++)zt(R,pi,.027,.009,.005,.001,(F-9)*.056,-.32,.01);let Z=tn(p),ne=tn(Z,0,-.635,.15),B=tn(p);for(let[F,Te]of[[-.635,1.94],[-.22,1.61]])zt(Z,di,Te,.37,.105,.05,0,F,-.044),zt(Z,pi,Te-.025,.34,.12,.055,0,F,-.036),zt(Z,rs,Te-.1,.022,.022,.009,0,F,.046);let W=Array.from({length:4},()=>Ko(B)),ee=Array.from({length:8},()=>Ko(ne)),pe=tn(ne,-.782,0,.135);Ns(pe,di,.17,.052),Ns(pe,pi,.148,.067);for(let F of[0,An/2])zt(pe,Hh,.159,.036,.022,.011,0,0,.044).rotation.z=F;pe.visible=!0;let _e=zt(B,Hh,.24,.017,.012,.005,0,-.38,.23),te=tn(p),Me=Fi(16777215),be=zt(te,Me,.018,1,.019,.008),xe=tn(p);for(let F of[-.81,.81])zt(xe,di,.05,1.32,.04,.02,F,.04,-.086),zt(xe,rs,.025,1.32,.036,.01,F,.04,-.062);let ie=tn(xe);ie.position.y=-.222,ie.rotation.x=An/2-1.12,zt(ie,di,1.54,.072,1.16,.03,0,-.062,0),zt(ie,pi,1.51,.026,1.13,.012,0,-.013,0);let De=tn(xe);zt(De,rs,1.71,.048,.047,.02,0,.12,-.082);let Ne=tn(De);zt(Ne,pi,.27,.21,.34,.044,0,.14),zt(Ne,Gh,.235,.17,.125,.036,0,.14,.162);for(let F=-1;F<=1;F++)zt(Ne,di,.13,.012,.009,.004,0,.14+.033*F,.229);Ai(Ne,new Dn(.065,.014,.073,18),di,0,.02,.15);let we=Ns(Ne,Hh,.018,.022,0,-.018,.15),ye=pd({bed:ie,head:Ne,gantry:De,carriage:xe,box:zt,mesh:Ai,disk:Ns,brass:di,silver:rs,dark:pi,candy:Gh,group:tn,wake:t}),Ve=zt(De,rs,.052,.038,1,.006),ce=_d(16495719),Se=tn(p);for(let F=0;F<28;F++){let Te=(F-13.5)*.16,Ge=zt(Se,ce,.077,.024,.022,.009,.853*Math.sin(Te),.853*Math.cos(Te),-.12);Ge.rotation.z=-Te}let Ee=tn(p),Ue=tn(p),Pe=[[36,0],[-36,18],[-36,-18]].map(([F,Te])=>Ns(Ee,rs,3,3,F,Te,-7)),je=zt(Ue,gd,86,54,.29,.1),Be=xd().then(F=>(Ai(Ee,F,Fi(12110019,.31,.34),0,0,-8.5),t(),F)),Le,Ye,et=0,N=0,Ke=0,ze=0,Je=-1e6,ae=0,Qe,Ae,fe,b,y,$,U="",G=0,he=[],oe=-1e3,Q=!0,j=()=>!u.visible&&!g.visible?[[7,_,.84,.16]]:[[5,u,.41,.14],...S.visible?[[8,S,.355,.145],[6,x,.25,.145]]:[[6,g,.64,.14]],[7,_,.84,.16],...R.visible?[[6,q,.57,.22]]:[]];function ve(F,Te){ye.load(F),Le&&p.remove(Le),I=-1,Le=Te,Ye=F,$=Te.scale.x,y=r[F].loading==="left",[fe,Ae]=Te.children,Qe=Ae.position.clone(),b=fe.geometry.boundingBox,p.add(Le),Ke=ze=Math.max(0,a().indexOf(s(F)[l()])),N=et=0,U="",Je=-1e6}function D(F,Te){let Ge=e.photoMode()&&!F,ct=n("Previous","Anterior","Anterior"),qe=n("Next","Siguiente","Seg\xFCent"),tt=n("MAKE","CREAR","CREA"),gt=Ge?n("PICK","FOTO","FOTO"):F?tt:Te===0?n("PHOTO","FOTO","FOTO"):Te===4?"KIT \u2193":n("GUIDE","GU\xCDA","GUIA"),Et=Ge?n("DONE","FIN","FI"):F?"KIT \u2193":Te===0?n("PRINT","IMPR.","IMPR."):Te===1?"KIT \u2193":Te===4?n("NEW","OTRO","NOU"):n("DONE","FIN","FI"),Ct=[e.lang(),Ge,F,Te,l(),Ye,s(o()),a()].join("/");if(S.visible=!F&&Te===0&&Ge,E.visible=!F,v.visible=!S.visible,fi(M,Ge?n("RESET","INICIO","INICI"):n("THEMES","TEMAS","TEMES"),"#ffdcab"),fi(x,"KIT \u2193","#2c130d"),fi(z,F?n("ALL 15","LOS 15","TOTS"):n("BACK","ATR\xC1S","TORNA"),"#ffe6ac"),fi(v,F?n("COLLECTION","COLECCI\xD3N","COL\xB7LECCI\xD3"):n("DOWNLOAD","DESCARGA","BAIXA"),"#ffe6ac"),!F&&!S.visible?(v.position.x=-.245,v.scale.x=.58):(v.position.x=0,v.scale.x=1),fi(H,n("GET KIT \u2193","KIT \u2193","KIT \u2193")),U!==Ct){U=Ct;for(let Rt of[2,4]){let Ft=i.keys[Rt],$t=Rt===2?gt:Et;fi(Ft.legend,$t),fi(Ft.back,$t,Rt===2?"#fff4db":"#321408")}he=[null,Ge?"Zoom \u2212":ct,gt,Ge?"Zoom +":qe,Et,F?n("All frames","Todos los marcos","Tots els marcs"):n("Back","Atr\xE1s","Enrere"),F?"Space Age":n("Download kit","Descargar kit","Baixa el kit"),"Space Age"];let It=document.querySelector("#access");It.replaceChildren();let qt=(Rt,Ft)=>{let $t=document.createElement("button");$t.textContent=Ft,$t.onclick=()=>e.action(Rt),It.append($t)};he.forEach((Rt,Ft)=>{Rt&&!(F&&(Ft===5||Ft===6))&&qt(Ft,Rt)}),!F&&Te===1&&ss(s(Ye)).colors.forEach((Rt,Ft)=>qt(30+Ft,h(Rt))),Ge&&qt(8,M.userData.value.split("#")[0]),!F&&!Ge&&Te===0&&(qt(8,n("Add color","A\xF1adir color","Afegeix un color")),s(Ye).forEach((Rt,Ft)=>qt(30+Ft,n("Band ","Franja ","Franja ")+(Ft+1)+" "+h(Rt))),a().forEach((Rt,Ft)=>qt(100+Ft,h(Rt))))}}function se(){p.visible=R.visible=!1,u.visible=g.visible=_.visible=!0,i.heightLimit.value=999,i.name.visible=i.note.visible=!0,D(!0,-1),i.note.visible=u.visible=g.visible=!1,fi(i.note,n("TAP TO MAKE","TOCA PARA CREAR","TOCA PER CREAR"),"#ffda9c")}function P(){let F=j();return e.photoMode()?F.push([9,Le,.75,.7]):Q&&(W.forEach((Te,Ge)=>{Te.visible&&F.push([10+Ge,Te,.18,.17])}),Z.visible&&F.push([8,pe,.17,.17]),ee.forEach(Te=>{Z.visible&&Te.visible&&F.push([100+Te.userData.ink,Te,.185,.19])}),F.push([2,Le,.51,.37])),F}function le(F){let Te=s(Ye),Ge=a();if(I=-1,F>=100){let qe=Ge[F-100];if(!qe)return;Te[l()]!==qe&&e.change(qe),re();return}else{let qe=F>=30?F-30:ss(Te).steps.map((tt,gt)=>(gt+l()+1)%Te.length).find(tt=>ss(Te).steps[tt]===F-9);qe!=null&&e.setBand(qe)}re()}function re(){I=-1,de(),i.recolor(Ye,s(Ye)),ze=Ke=a().indexOf(s(Ye)[l()]),t()}function de(){Je<0||(i.advance(1),i.recolor(Ye,s(Ye)),i.tint(0),Je=-1e6)}function me(F){G=F,Je>=0&&(F-Je>=630?de():i.advance(Hr((F-Je)/630,0,1)))}let k=tn(p),Y;function ge(){return Y??=Promise.all([0,1,2,3].map(F=>xd("cast"+F+".bin"))).then(F=>{F.forEach((Te,Ge)=>Ai(k,Te,Fi([4631203,15971160,14772009,16772294][Ge])).scale.setScalar(.0114))})}function Ce(F,Te,Ge,ct,qe){qe||(u.visible=g.visible=!0),k.visible=!1,p.visible=!0,i.disc.visible=!1,i.glass.material.opacity=.29;let tt=r[Ye],gt=qe?.inks||s(Ye),Et=ss(gt),Ct=a(),It=(Et.steps[l()]||1)-1,qt=!qe&&e.photoMode(),Rt=F<.57?0:F<2.89?1:F<6.48?2:4;if(Q=Rt===0,qe?.inks){let Xe=Ct.indexOf(gt[l()]);Xe>=0&&(Ke+=Xe-Ke-Math.round((Xe-Ke)/Ct.length)*Ct.length)}D(!1,Rt);let Ft=Ge?1:1-Math.exp(-15*Te);ze=Math.abs(Ke-ze)<.002?Ke:Ds(ze,Ke,Ft),et=Math.abs(et-N)<.001?N:Ds(et,N,Ft);let $t=Ge?0:Math.sin(An*Hr((G-Je)/630,0,1));if(F>=1&&F<=2.73&&!qe)return Je>=0;let Sn=qt?1:1-ct*(1-Gn(F,.04,.77)),ln=Gn(F,.38,.97)*(1-Gn(F,2,2.74)),Mt=Hr(F-1,0,1),mn=Gn(F,2.05,3),Yt=Gn(F,4,5),hn=Gn(F,5,6),bn=Gn(F,6,7)*ct,zi=mn*(1-Yt),Yn=2.89*zi+.34*Math.sin(An*Yt),ki=1-.23*(mn-hn)-.06*bn,w=b.getSize(new V),{band:J,elevation:ue,layer:K}=Jo(tt,b.min.z,b.max.z,Mt),X=Et.steps[J]-1;i.heightLimit.value=F<.73||F>=2?999:Mt===0?-999:ue;let Ie=1-Gn(F,.22,.71),ke=Ds(.547,ki,Sn)-.25*ln+.33*zi,Fe=(y?.255:0)*(Yt-hn),He=(y?0:.19)*(Yt-hn);if(Le.scale.setScalar($*ke),Le.position.set(Fe,.37*(1-Sn)+He+ln*(-.21+w.z*$*.34),.26*mn+.075*bn),Le.rotation.set(-.055-1.065*ln-.17*Math.sin(An*Yt),et*(1-ln)+Yn,.028*Math.sin(An*hn)),ln>.001){let Xe=w.z*$*.375;Le.position.y=Ds(Le.position.y,ie.position.y+Xe*Math.sin(1.12),ln),Le.position.z=Ds(Le.position.z,.02+Xe*Math.cos(1.12),ln)}fe.visible=F<.74||F>4.01,fe.scale.setScalar(1),fe.position.y=-b.getCenter(new V).y+(F>4?3.3*(1-Gn(F,4.01,4.41))/$:0),fe.position.z=-b.getCenter(new V).z+Math.sin(An*Yt)*.22/$,Ae.visible=F<.44||F>=5,Ae.position.copy(Qe);let $e=(1-hn)*64;F>=5&&(y?Ae.position.x-=$e:Ae.position.y-=$e);let nt=(Xe,Re)=>{Xe.scale.copy(Le.scale),Xe.quaternion.copy(Le.quaternion),Xe.position.copy(Re).multiply(Le.scale).applyQuaternion(Le.quaternion).add(Le.position),y||Xe.rotateZ(An/2)};nt(Ue,Ae.position),je.position.z=-.28,Ue.visible=F>=5;let dt=.42*Math.sin(An*Yt);Ee.children[3]&&Ee.children[3].material.color.set(gt[0]),nt(Ee,Qe),Ee.translateZ(-dt),Ee.visible=F>=3.05,Pe.forEach((Xe,Re)=>{let At=Gn(F,3+Re*.255,3.43+Re*.255);Xe.visible=F>=3;let lt=1-Gn(F,3,3.16+Re*.12);Xe.position.z=-7-22*(1-At),Xe.position.y=(Re===0?0:Re===1?18:-18)+lt*(Re===2?-96:96),Xe.rotation.y=.42*(1-At)+lt*1.5}),Z.visible=!qt&&Ie>.01&&ct>.025,Z.position.y=-.37*Sn,Z.scale.y=Math.max(.01,Ie*ct),Z.position.z=.04-.24*Sn;let We=Q?It:X;if(B.visible=!qt&&F<2.54&&ct>.025,B.position.y=Ds(-.2,.568,Sn),B.scale.setScalar(ct*(1-.32*Sn)*(1-.99*Gn(F,2,2.54))),W.forEach((Xe,Re)=>{Xe.visible=Re<Et.colors.length,Xe.visible&&(Xe.thread.color.set(Et.colors[Re]),Xe.position.set((Re-(Et.colors.length-1)/2)*.38,.01+(Re===We?.02:0),Re===We?.2:.095),Xe.scale.setScalar((Re===We?.36:.317)*(1-(Re===ae?.42*$t:0))),Xe.rotation.y=Mt*27+(Re===We?$t*5:0))}),_e.position.x=W[We].position.x,_e.position.y=-.38,O.visible=$t>.001&&Q,O.visible){let Xe=Gn(G-Je,0,630);O.scale.setScalar(.34*$t),O.position.set(Ds(T,W[It].position.x,Xe),Ds(-.635,-.18,Xe),.21+$t*.31),O.rotation.y=An*Xe*2}ee.forEach((Xe,Re)=>{let At=Math.round(ze)+Re-3,lt=At-ze,sn=(At%Ct.length+Ct.length)%Ct.length;Xe.visible=lt>-.56&&lt<3.57,Xe.userData.ink=sn,Xe.thread.color.set(Ct[sn]),Xe.position.set(-.387+lt*.392,0,.093),Xe.scale.setScalar((sn===I?.395:.341)*(Gn(lt,-.56,-.06)*(1-Gn(lt,3.03,3.57)))),Xe.rotation.y=ze*1.35+Re}),xe.visible=!1,xe.scale.setScalar(Math.max(.001,ln)),xe.position.z=.02*ln;let at=!1;if(xe.visible&&(at=ye.move(Le,fe,ue,K,Mt,Et.colors[X],G,!Ge&&F>1&&F<2&&qe?.amount!==1),Ve.position.set(Ne.position.x,.12,(Ne.position.z-.08)/2),Ve.scale.z=Math.abs(Ne.position.z+.08)+.04,we.material.color.set(Et.colors[X])),te.visible=!1,te.visible){let Xe=new V(W[X].position.x*B.scale.x,B.position.y,.09),Re=new V(Ne.position.x,De.position.y+.232,Ne.position.z+.062);be.position.copy(Xe).lerp(Re,.5),be.scale.y=Xe.distanceTo(Re),be.quaternion.setFromUnitVectors(new V(0,1,0),Re.sub(Xe).normalize()),Me.color.set(Et.colors[X])}Se.visible=!Q,Se.children.forEach((Xe,Re)=>Xe.material=Re<=F*27/7?ce:pi),L.rotation.x=1.27*Math.sin(An*Hr((G-oe)/320,0,1)),L.position.y=-L.rotation.x*.046;let Nt=Ge?0:Math.sin(An*Hr((G-C)/380,0,1));E.position.z=.072-.039*Nt,A.material.emissive.setRGB(.6*Nt,.34*Nt,.06*Nt),R.visible=bn>.02,R.scale.y=Math.max(.001,bn),R.rotation.x=-.17-.25*(1-bn),i.name.visible=i.note.visible=!0;let Pt=n("Ticket ready","Ficha lista","Fitxa a punt"),it;if(Q?it=[n("Choose your colors","Elige los colores","Tria els colors"),n("Tap a reel, then a color below. Scroll down to print.","Toca una bobina y un color abajo. Desliza para imprimir.","Toca una bobina i un color a baix. Llisca per imprimir."),h(gt[l()]),n("BAND","FRANJA","FRANJA")+" "+(l()+1)+" / "+gt.length]:F<=1?it=[n("Load the printer","Prepara la impresora","Prepara la impressora"),n("Scroll to print. Reverse to unwind.","Desliza para imprimir o retroceder.","Llisca per imprimir o retrocedir."),"PLA  \xB7  \xD8 "+c(.4)+" mm",e.dim(tt)]:F<2.35?it=[n("Print the front","Imprime el frente","Imprimeix el frontal"),n("First layer 0.18 mm, then 0.08 mm.","Primera capa de 0,18 mm, luego 0,08 mm.","Primera capa de 0,18 mm, despr\xE9s 0,08 mm."),n("LAYER ","CAPA ","CAPA ")+K+"  \xB7  "+h(gt[J]),e.spools(Et.colors.length)]:F<3.02?it=[n("Print the back","Imprime el dorso","Imprimeix el dors"),n("Opaque PLA, no supports. Scroll to fit the magnets.","PLA opaco, sin soportes. Desliza para encajar los imanes.","PLA opac, sense suports. Llisca per encaixar els imants."),n("SHARED BACK","DORSO COM\xDAN","DORS COM\xDA"),"15%  \xB7  GYROID"]:F<=4?it=[n("Seat the magnets","Encaja los imanes","Encaixa els imants"),n("Glue three 6 \xD7 3 mm discs into the pockets. Let them cure.","Pega tres discos de 6 \xD7 3 mm. Deja secar.","Enganxa tres discs de 6 \xD7 3 mm. Deixa assecar."),"\xD8 6 \xD7 3 mm",Pe.filter(Xe=>Xe.position.z>=-7.01).length+" / 3"]:F<5?it=[n("Join the halves","Une las piezas","Uneix les peces"),n("Dry-fit first. Keep glue out of the photo slot and springs.","Prueba primero. Evita poner cola en la ranura y los muelles.","Prova primer. Evita posar cola a la ranura i les molles."),n("DRY FIT","PRUEBA","PROVA"),n("NO PHOTO","SIN FOTO","SENSE FOTO")]:F<6.48?it=[n("Slide in your photo","Inserta la foto","Insereix la foto"),n("Once cured, slide the untrimmed print in ","Cuando seque, inserta la foto sin cortar ","Quan sigui sec, insereix la foto sense retallar ")+e.side(tt)+".","INSTAX MINI","86 \xD7 54 mm"]:it=[tt.title,n("Press KIT to download.","Pulsa KIT para descargar.","Prem KIT per baixar els fitxers."),Pt,e.spools(Et.colors.length)],qt){let[Xe]=e.crop();it=[n("Frame your shot","Encuadra la foto","Enquadra la foto"),n("Pick a photo, drag it to position, and use the arrows to zoom. It stays in this tab.","Elige una foto, arr\xE1strala y ajusta el zoom con las flechas. Se queda en esta pesta\xF1a.","Tria una foto, arrossega-la i ajusta el zoom amb les fletxes. Es queda en aquesta pestanya."),"INSTAX MINI   \xB7   "+Math.round(Xe*100)+"%","\u2212   ZOOM   +"]}if(!qt&&Q&&I>=0&&(it[2]=h(Ct[I]||gt[l()])),qe){let{page:Xe,stage:Re,turn:At}=qe;u.visible=g.visible=!1;let lt=Xe==="about",sn=Xe==="palette";sn&&(Z.visible=!1,Le.scale.setScalar($*.81),Le.position.y=.18,B.position.y=-.52,it[2]=qe.theme||h(gt[l()]),it[3]=qe.whole?n("ALL 15","LOS 15","TOTS 15"):e.spools(Et.colors.length));let st=lt?n("ALL 15","LOS 15","TOTS"):sn?n("APPLY","USAR","APLICA"):"KIT \u2193";for(let xt of[2,4]){let mt=xt===2?st:n("OUT","SALIR","SURT");fi(i.keys[xt].legend,mt),fi(i.keys[xt].back,mt,xt===2?"#fff7d9":"#31180d")}(lt||Xe==="files"&&F===6)&&(lt&&(Le.position.z-=.46*(1-qe.arrive),Le.rotation.z+=.045*Math.sin(qe.arrive*An)),Le.rotation.y=At,Le.rotation.x=-.09,Ee.visible=Ue.visible=Se.visible=!1,it[2]=tt.title,it[3]=e.dim(tt)),Xe==="casting"?(k.visible=!0,Le.visible=Ee.visible=Ue.visible=Se.visible=!1,k.rotation.set(-.56,.6*At-.3,.04),k.children.forEach((xt,mt)=>{xt.visible=mt===Re||mt===1&&Re>=2,xt.rotation.y=mt===2?.56*(1-At):0,xt.position.z=mt===2?.115+.39*(1-At):mt===1&&Re===3?.14+.28*At:0,xt.scale.z=mt===1&&Re===1?.0114*(.1+.9*At):.0114}),it[2]=n("CASTING","MOLDEO","MOTLLE"),it[3]="0"+(Re+1)+" / 04"):Le.visible=!0}return fi(i.name,it[2].toUpperCase(),"#ffe6b4",.85),fi(i.note,it[3].toUpperCase(),"#ffc884",.93),!qe&&(F<.77||F>2.91)&&d("0"+Math.min(Rt+2,5)+" / 05   \xB7   "+tt.title,it[0],it[1]),at||ze!==Ke||et!==N||Je>=0||G-oe<330||G-C<390}return{get backTarget(){return Ee.children[3]},refreshInks:re,dispense(){C=performance.now()},loadCasting:ge,endRead(){U="",k.visible=!1,Le&&(Le.visible=!0),u.visible=g.visible=!0},set:ve,update:Ce,gallery:se,hitList:P,targets:j,choose:le,before:me,finishChange:de,backing:Be,hover(F){if(F!==I&&(I=F,Ye!==void 0&&Q&&p.visible&&Je<0)){let Te=[...s(Ye)];F>=0&&a()[F]&&(Te[l()]=a()[F]),i.recolor(Ye,Te),t()}},pull(){oe=performance.now(),t()},turn(F){N=Hr(F,-1.1,1.1),t()},get angle(){return N},spin(F){Ke=F,t()},get choice(){return Ke},get drawer(){return Q}}}var Vh;function Zh(){return Vh||(Vh=Promise.all([fetch("housing.bin").then(i=>{if(!i.ok)throw Error(i.status);return i.arrayBuffer()}),...["enamel","polish"].map(i=>new Ts().loadAsync(i+".webp"))]).then(([i,e,t])=>{let n=new DataView(i).getUint32(0,!0),s=new Ot,r=new Vs(new Int16Array(i,4,n*8),8),o=new Vs(new Uint16Array(i,4,n*8),8);s.setAttribute("position",new ps(r,3,0)),s.setAttribute("normal",new ps(r,3,3,!0)),s.setAttribute("uv",new ps(o,2,6,!0)),s.setIndex(new Wt(new Uint16Array(i,4+n*16),1)),e.flipY=t.flipY=!1,e.colorSpace=kt,e.anisotropy=4;let a=new Dt({map:e,roughnessMap:t,metalnessMap:t,metalness:.85,roughness:.86});return new pt(s,a)}).catch(()=>null)),Vh}var{smoothstep:nn,lerp:Wr,clamp:Wh}=on,Un=Math.PI,an=(...i)=>new V(...i),cn=(i,...e)=>Qo(i,new rn,...e);function Qo(i,e,t=0,n=0,s=0){return i.add(e),e.position.set(t,n,s),e}var ai=(i,e,t,...n)=>Qo(i,new pt(t,e),...n),Lt=(i,e,t,n,s,r,...o)=>ai(i,e,new Ui(t,n,s,2,r),...o),mi=(i,e,t,n,...s)=>ai(i,e,new Dn(t,t,n,32),...s),Xh=(i,e,t,n,...s)=>ai(i,e,new jn(t,n,8,48),...s),tr=(i,e=.26,t=.21)=>new Dt({color:i,metalness:e,roughness:t}),$o=i=>new fn({color:i});function Xr(i){for(let e of new Set(i.children.map(t=>t.material).filter(Boolean))){let t=i.children.filter(s=>s.material===e&&!s.paint);if(t.length<2)continue;let n=t.map(s=>(s.updateMatrix(),i.remove(s),(s.geometry.index?s.geometry.toNonIndexed():s.geometry).applyMatrix4(s.matrix)));ai(i,e,zr(n))}}function qh(i,e,t){let n=new xs(Array.from({length:4},()=>an())),s=new qs(new Cr(an(),an(0,1,0)),24,e,7,!1),r=ai(i,t,s);r.frustumCulled=!1;let{normal:o,position:a}=s.attributes,l=an(),c=(h,d,p,u)=>{n.points=[h,d,p,u],n.updateArcLengths();let g=n.computeFrenetFrames(24,!1);for(let _=0;_<=24;_++){n.getPointAt(_/24,l);for(let m=0;m<=7;m++){let f=m*Un*2/7,v=_*8+m,S=g.normals[_],M=g.binormals[_],E=-S.x*Math.cos(f)+M.x*Math.sin(f),A=-S.y*Math.cos(f)+M.y*Math.sin(f),x=-S.z*Math.cos(f)+M.z*Math.sin(f);o.setXYZ(v,E,A,x),a.setXYZ(v,l.x+E*e,l.y+A*e,l.z+x*e)}}o.needsUpdate=a.needsUpdate=!0};return c.pipe=r,c.curve=n,c}function Yh(i,e,t,n,s,r,o,a){return Ls(i,e,t,n,s,r,(l,c,h)=>{l.fillStyle=a,l.textBaseline="middle",l.textAlign="center",l.font="italic 900 "+h*.86+"px Arial",l.fillText(o,c/2,h*.54,c*.97)},384)}function Md(i,e,t,n,s,r){let{t:o,frames:a}=t,l=tr(16771006,.21),c=tr(15223319,.35),h=tr(15246419,.82),d=tr(16772307,.91,.17),p=tr(2692886,.36),u=tr(1052178,.16,.43),g=$o(16768138),_=$o(9633772),m=cn(i,5.9,0,0),f=cn(m),v=cn(f),S=cn(f),M=cn(S),E=cn(M);m.visible=!1;let A=-.407,x=Ls(m,4.2,.58,0,-1.81,.72,(fe,b,y)=>{fe.scale(b,y);let $=fe.createRadialGradient(.5,.5,.02,.5,.5,.49);$.addColorStop(0,"#080403ec"),$.addColorStop(.53,"#120605c2"),$.addColorStop(1,"#13070100"),fe.fillStyle=$,fe.fillRect(0,0,1,1)},512);for(let fe of[-1,1]){let b=Qo(f,x.clone(),fe*1.24,-1.58,.85);b.scale.set(.154,.87,1),b.rotation.x=-Un/2}let C=!1,O,I=cn(f);I.visible=!1,Zh().then(fe=>{fe?(fe.scale.set(1.72/12e3,2.55/12e3,2.08/12e3),Qo(f,fe,0,-.32,0)):I.visible=!0,C=!0,s()}),Lt(I,u,2.81,.23,2.12,.11,0,-1.42,0),Lt(I,d,2.96,.17,2.24,.083,0,-1.31,0),Lt(I,c,2.92,.54,2.22,.23,0,-1.12,0),Lt(I,h,2.88,.08,2.17,.039,0,-.938,0),Lt(I,l,2.83,.15,2.1,.073,0,-.906,0),Lt(I,d,2.91,.37,.64,.18,0,.89,-.63),Lt(I,c,2.96,.385,.625,.185,0,.92,-.58),Lt(I,l,2.84,.26,.43,.128,0,.853,-.432),Lt(I,p,2.15,.182,.101,.05,0,.854,-.24),Yh(I,1.5,.128,0,.85,-.18,"ORBITAL   /   04","#ffeac3");for(let fe of[-.91,.91])for(let b=0;b<3;b++)Lt(I,_,.031,.08,.02,.009,fe+b*.056-.056,.85,-.18);Lt(I,g,2.26,.025,.075,.01,0,.717,-.37),Xr(I),Qo(f,new No(16766364,1.3,2.4),0,.34,.47),Lt(v,g,1.89,.034,.059,.016,0,.53,.4);let T=cn(f);Lt(T,p,2.39,.095,1.88,.042,0,A-.06,.04),ai(T,oc(!0),new dn(2.34,1.84),0,A,.04).rotation.x=-Un/2;for(let fe of[-1,1]){let b=fe*1.19;Lt(v,p,.17,1.14,.14,.055,b,.034,-.43),mi(v,d,.042,1.14,b,.034,-.325),mi(v,h,.021,1.14,b-fe*.079,.034,-.325),Lt(v,g,.021,1.03,.022,.01,b+fe*.08,.044,-.355),Lt(S,c,.22,.25,.34,.088,b,.18,-.305),Lt(S,h,.19,.12,.19,.027,b,.176,-.169);for(let y of[-.75,.85])mi(T,h,.052,.044,fe*1.08,A+.013,y),mi(T,p,.027,.046,fe*1.08,A+.016,y)}for(let fe of[.102,.253])mi(S,d,.029,2.6,0,fe,-.285).rotation.z=Un/2;Lt(S,p,2.53,.051,.037,.014,0,.177,-.29);let L=cn(S);Lt(L,c,.32,.284,.25,.08,0,.186,-.294);let z=Lt(L,d,.114,.071,1,.026,0,.213,0);Lt(M,d,.37,.28,.337,.11,0,.262,0),Lt(M,c,.357,.255,.22,.09,0,.26,.091),Xh(M,h,.104,.017,0,.267,.204),mi(M,p,.095,.018,0,.267,.21).rotation.x=Un/2,E.position.set(0,.267,.227);for(let fe=0;fe<7;fe++){let b=fe*2*Un/7;Lt(E,d,.028,.061,.012,.005,.051*Math.sin(b),.051*Math.cos(b),0).rotation.z=.38-b}mi(M,h,.029,.023,0,.267,.226).rotation.x=Un/2;for(let fe=0;fe<4;fe++)mi(M,fe%2?p:h,.076,.017,0,.077+fe*.018,0);ai(M,h,new Dn(.067,.011,.073,18),0,.039,0);let R=$o(16766849);mi(M,R,.017,.009,0,.005,0),mi(M,h,.061,.085,0,.412,0);let q=qh(f,.027,p),H=qh(f,.012,R),Z=Array.from({length:Math.max(...a.map(fe=>fe.palette.length))},()=>{let fe=cn(m),b=Ko(fe);Xr(b);let y=cn(m);mi(y,p,.086,.085),mi(y,h,.065,.075,0,.043,0);let $=Xh(y,_,.078,.014,0,.035,0);$.rotation.x=Un/2;let U=qh(m,.014,b.thread),G=ai(m,$o(16772521),new vs(.026,10,7));return{pivot:fe,roll:b,feed:U,collar:y,lamp:$,glint:G}});Lt(v,d,2.09,.43,.143,.07,0,-.952,1.105),Lt(v,p,2.02,.376,.105,.05,0,-.951,1.147),Xr(v),Xr(M),Xr(E),Xr(S);let ne=[];for(let[fe,b,y,$]of[[1,-.763,.32,"\u25C0"],[2,-.28,.556,o("GUIDE","GU\xCDA","GUIA")],[3,.218,.332,"\u25B6"],[4,.691,.511,"KIT \u2193"]]){let U=cn(f,b,-.951,1.182);Lt(U,h,y+.054,.284,.111,.05),Lt(U,p,y+.026,.262,.118,.048,0,0,.024);let G=cn(U);Lt(G,fe===2?c:l,y,.223,.112,.043),Yh(G,y*.84,.128,0,0,.06,$,fe===2?"#fff4d5":"#321707"),ne.push([fe,G,y/2,.148])}let B=cn(m),W=[],ee=[];Lt(B,d,2.04,.43,.26,.12),Lt(B,p,1.99,.385,.17,.081,0,0,.084);let pe=document.createElement("canvas");pe.width=128,pe.height=1920;let _e=pe.getContext("2d");_e.fillStyle="#1b1211",_e.fillRect(0,0,128,1920),_e.font="bold 159px monospace",_e.textBaseline="middle",_e.textAlign="center",_e.fillStyle="#fff0cc";for(let fe=0;fe<10;fe++)_e.fillText(String(fe),64,96+192*fe);let te=new Mi(pe);te.wrapT=vr,te.colorSpace=kt;let Me=new Dn(.38,.38,.148,8,1,!0,-Un/10,Un/5),be=Me.attributes.uv;for(let fe=0;fe<be.count;fe++)be.setXY(fe,be.getY(fe),1-be.getX(fe));let xe=new fn({map:te});for(let fe=0;fe<2;fe++){let b=fe?.47:-.47,y=ai(B,$o(16777215),new vs(.075,16,10),b-.312,0,.163);Xh(B,h,.078,.012,b-.312,0,.168),ee.push(y);for(let $=0;$<3;$++){let U=cn(B,b-.085+$*.16,0,-.19),G=ai(U,xe,Me.clone());G.rotation.z=-Un/2,W.push(G)}}Lt(B,p,1.81,.38,.56,.085,0,0,-.21);for(let fe of[-1,1])Lt(B,h,1.82,.045,.046,.022,0,fe*.146,.175);Yh(B,.163,.16,0,0,.183,"\u25B8","#ffb468");function ie(fe,b,y,$){ee[0].material.color.set(y),ee[1].material.color.set($);for(let U=0;U<6;U++){let G=U<3?fe:b,he=10**(2-U%3),oe=Math.floor(G/he)+nn(G%he,he-1,he),Q=W[U],j=Q.geometry.attributes.uv;if(Q.userData.digit!==oe){Q.userData.digit=oe;for(let ve=0;ve<be.count;ve++)j.setY(ve,1-(oe%10+1-be.getY(ve))/10);j.needsUpdate=!0}}}let De=new pn({transparent:!0,depthWrite:!1,blending:ti,uniforms:{power:{value:1}},vertexShader:`varying vec3 n;varying vec3 v;
   void main(){n=normalMatrix*normal;v=(modelViewMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*vec4(v,1.);}`,fragmentShader:`varying vec3 n;varying vec3 v;uniform float power;
   void main(){float rim=pow(1.-abs(dot(normalize(n),normalize(v))),2.);
   float line=smoothstep(.52,.97,sin(v.y*220.));
   gl_FragColor=vec4(.32,.94,1.,power*(.13+.38*line+.73*rim));}`}),Ne=cn(m),we=cn(Ne),ye=cn(m),Ve,ce,Se=[],Ee=cn(f),Ue=cn(Ee),Pe=tr(11127233,.18,.38),je={value:8};Pe.onBeforeCompile=fe=>{fe.uniforms.ceiling=je,fe.vertexShader=`uniform float ceiling;
`+fe.vertexShader.replace("#include <begin_vertex>","vec3 transformed=vec3(position.xy,min(ceiling,position.z));")};let Be,Le,Ye,et,N,Ke,ze;n.then(fe=>{fe.computeBoundingBox(),Be=ai(Ue,Pe,fe),ai(ye,Pe,fe),s()}),r("back").then(fe=>{ze=fe,s()}).catch(console.error);let Je=new Ot,ae=new Wt(new Float32Array(1440),3).setUsage(Vo);Je.setAttribute("position",ae);let Qe=new Ws(Je,new gs);Qe.frustumCulled=!1,f.add(Qe);function Ae(fe,b,y,$,U,G=!1,he,oe=!1,Q=0){let j=a[fe],ve=t.colors(fe),D=ss(ve);fe!==Ye&&(Le&&Ue.remove(Le),Ye=fe,Le=e.exhibit(fe).children[0],Ue.add(Le),et=null,we.clear(),Ve=ai(we,De,Le.geometry),ce&&m.remove(ce),ce=cn(m),ce.add(Le.clone()),r(fe).then(st=>{Ye===fe&&(et=st,s())}).catch(console.error));let se=b>=2.17,P=Wh(se?(b-2.17)/.54:b-1,0,1),le=se?Be:Le;if(!le)return!0;let re=le.geometry.boundingBox,de=re.getSize(an()),me=re.getCenter(an()),k=se?ze:et,Y=Jo(j,re.min.z,re.max.z,P),ge=ze?.length??99,Ce=se?Math.min(ge,1+Math.floor(P*ge)):Y.layer,F=se?0:Y.band,Te=D.steps[F]-1,Ge=k?.length??(se?99:Jo(j,re.min.z,re.max.z,1).layer),ct=se?-1:j.after.findIndex((st,xt)=>xt>=F&&D.steps[xt]!==D.steps[xt+1]),qe=ct<0?null:j.after[ct],tt=D.colors.map(()=>0),gt=P*ve.length;for(let st=0;st<ve.length;st++){let xt=st?nn(gt,st-.17,st+.17):1,mt=st===ve.length-1?0:nn(gt,st+.83,st+1.17);tt[D.steps[st]-1]+=xt-mt}let Et=nn(b,2.035,2.17);tt.forEach((st,xt)=>tt[xt]=Wr(st,xt===D.steps[0]-1?1:0,Et));let Ct=D.colors[Te],It=Math.min(1.92/de.x,1.46/de.y),qt=Math.min(de.z,(se?.2:.18)+(Ce-1)*.08),Rt=se?Math.max(1-nn(b,2.17,2.2),nn(b,2.68,2.77)):Math.max(1-nn(b,1,1.047),nn(b,1.99,2.045)),Ft=$?0:y*.001,$t=Wr(nn(b,.92,1.68)*(1-nn(b,2.53,2.9)),.84,Q);f.rotation.set(.22+.212*$t,-.345+.53*$t,0,"YXZ"),f.position.y=U?-.395:-.005,x.position.y=f.position.y-1.73,f.updateWorldMatrix(!0,!1);let Sn=f.localToWorld(an(0,.92,-.17)).sub(m.position),ln=U?1.26:1.57;Se.length=0;let Mt=Math.min(.92,3.02/D.colors.length);Z.forEach(({pivot:st,roll:xt,feed:mt,collar:En,lamp:St,glint:Zt},Gt)=>{let vt=Gt<D.colors.length;if(st.visible=En.visible=mt.pipe.visible=vt,Zt.visible=!1,!vt)return;let Ht=Gt===Te,gn=Gt-(D.colors.length-1)/2,Os=.039*Math.sin(Ft*1.7+Gt*1.92),On=tt[Gt];st.position.set(gn*Mt,ln+Os+.089*On,.015+.38*On),Se.push([30+Gt,st,.31,.32]),st.scale.setScalar(Math.min(.79,Mt)*(.8+.2*On)),st.rotation.z=(Gt%2?-.11:.14)+.06*Math.sin(Ft+Gt)+.12*Math.sin(On*Un);let Zn=D.steps.reduce((gi,Zr,Jr)=>gi+(Zr===Gt+1?Wh((se?1:P)*ve.length-Jr,0,1):0),0);xt.rotation.y=Zn*9+(se&&Ht?P*9:0)+Gt*.71,xt.thread.color.set(D.colors[Gt]),St.material=Ht?_:p,En.position.copy(Sn).add(an(gn*.215,.047*On,0));let Gi=st.localToWorld(an(.302,-.16,.04)).sub(m.position),Yr=En.position.clone();mt(Gi,Gi.clone().add(an(.082,-.22,0)),Yr.clone().add(an(gn*.06,.166,.05)),Yr),Zt.visible=Ht&&P>0&&P<1&&!$,Zt.visible&&mt.curve.getPointAt((P*19+Ft*1.5)%1,Zt.position)});let mn=k?.[Ce-1];N!==b&&(N=b,Ke=y);let Yt=y-Ke,hn=P>0&&P<1,bn=!$&&hn?nn(Yt,80,4100):0,zi=(P*6.78+bn)%1,Yn=mn?rc(mn,zi):{x:me.x,y:me.y,travel:!0,n:0},ki=(Yn.x-me.x)*It,w=-(Yn.y-me.y)*It+.04;M.position.set(Wr(ki,-.97,Rt),0,Wr(w,-.4,Rt)),S.position.y=A+qt*It+(Yn.travel?.023:.002)+Rt*.32,L.position.x=M.position.x,z.position.z=(M.position.z-.29)/2,z.scale.z=Math.abs(M.position.z+.29)+.036,E.rotation.z=P*183+bn*74,R.color.set(Ct);let J=an(0,.595,-.17),ue=an(M.position.x,S.position.y+.45,M.position.z),K=an(.14,.509,.015),X=ue.clone().add(an(.09,.22,.03));(!oe||!C||!mn)&&(q(J,K,X,ue),H(J.clone().add(an(0,0,.027)),K.clone().add(an(0,0,.027)),X.clone().add(an(0,0,.027)),ue.clone().add(an(0,0,.027))));let Ie=Le.geometry.boundingBox,ke=Ie.getCenter(an()),Fe=Ie.getSize(an()),He=U?1.09:2.16;Ne.position.set(U?-1.06:-3.05,U?2.48:.54,U?0:.12),Ne.rotation.set(-.12,U?.25:.37+.075*Math.sin(Ft*1.8),-.085),Ne.scale.setScalar(He/Math.max(Fe.x,Fe.y)),Ve.position.copy(ke).negate(),De.uniforms.power.value=1-nn(b,2.08,2.155),we.visible=!G&&De.uniforms.power.value>0,B.position.set(U?.54:-3.05,U?2.47:-.93,.14),B.rotation.set(-.04,U?-.115:.16,0),B.scale.setScalar(U?.94:1.06),B.visible=!G;let $e=nn(b,2.71,2.79),nt=nn(b,2.75,3.05),dt=nn(b,2,2.078)*(1-nn(b,2.114,2.17));if(T.position.z=.67*(dt+$e),Ee.position.set(0,A+.002,.04+T.position.z),Ue.rotation.x=-Un/2,Ue.scale.setScalar(It),le.position.set(-me.x,-me.y,-re.min.z),Le.visible=!se&&P>0&&b<=2.045,Be&&(Be.visible=se&&P>0&&b<=2.755,Pe.color.set(Ct)),e.heightLimit.value=b>=2?999:re.min.z+qt,je.value=re.min.z+qt,ce.visible=b>2.045,ce.visible){let st=nn(b,2.045,2.17),xt=nn(b,2.088,2.17);Le.updateWorldMatrix(!0,!1),Ne.updateWorldMatrix(!0,!1),ce.position.copy(Le.localToWorld(ke.clone())).sub(m.position),ce.position.z+=1.14*nn(b,2.045,2.094),ce.position.lerp(Ne.position,xt),ce.position.y+=.16*Math.sin(st*Un),ce.position.y+=4*nn(b,2.73,3.02),Le.getWorldQuaternion(ce.quaternion).slerp(Ne.quaternion,xt),ce.scale.setScalar(Wr(Math.min(1.92/Fe.x,1.46/Fe.y),Ne.scale.x,xt)),ce.children[0].position.copy(ke).negate()}if(ye.visible=b>2.755&&!!Be&&!!he,ye.visible){Be.visible=!1;let st=he;st.updateWorldMatrix(!0,!1),Be.updateWorldMatrix(!0,!1),ye.children[0].position.copy(me).negate(),ye.position.copy(Be.localToWorld(me.clone())).sub(m.position),ye.position.z+=1.46*nn(b,2.755,2.81),ye.position.lerp(st.localToWorld(me.clone()).sub(m.position),nt),ye.position.x-=.22*Math.sin(Un*nt),ye.position.y+=.43*Math.sin(Un*nt),Be.getWorldQuaternion(ye.quaternion).slerp(st.getWorldQuaternion(new Hn),nt),ye.scale.setScalar(Wr(It,st.getWorldScale(an()).x,nt))}if(Qe.visible=!!mn&&hn&&Rt<.1,Qe.visible){Qe.material.color.set(Ct).multiplyScalar(2);let st=0,xt=mt=>ae.setXYZ(st++,(mt.x-me.x)*It,A+qt*It+.006,-(mt.y-me.y)*It+.04);for(let mt=1;mt<=Yn.n;mt++)mn.lines[mt].travel||(xt(mn.lines[mt-1]),xt(mt===Yn.n?Yn:mn.lines[mt]));ae.needsUpdate=!0,Je.setDrawRange(0,st)}for(let[st,xt]of ne){let mt=e.keys[st];xt.position.z=.108-(mt.held?.042:.038*(1-nn(y-mt.pressed,0,180)))}let We=qe?D.colors[D.steps[ct+1]-1]:Ct,at=se||!F?1:j.after[F-1]+1,Nt=se?ge:(j.after[F]??Ge)-at+1,Pt=(se?P:gt-F)*Nt,it=$||Ce>=at+Nt-1?0:nn(Pt%1,.89,1);if(ie(Ce+it,qe||Ge,Ct,We),O=oe&&C&&mn?{root:m,ready:C,index:Ye,keys:ne,machine:f,head:M,trolley:L,work:Ee,strand:Qe,tube:q,wire:H,digits:W,lights:ee,bank:Z,pod:B,strip:pe,narrow:U,lang:t.lang(),pal:ve,f:j,reverse:se,rows:k,layer:Ce,k:It,center:me,bedY:A,printing:P>0,colors:D.colors,slot:Te}:null,G)return!$&&hn&&Yt<4100;if(b<.77||b>2.91)return!$&&(hn&&Yt<4100||Yt<1250);let Xe=b<=1,Re=b>=2&&b<2.17,At=Xe?o("LOAD","CARGA","C\xC0RREGA")+"   /   "+j.title:se?o("02   /   BACK","02   /   DORSO","02   /   DORS"):o("01   /   FRONT","01   /   FRENTE","01   /   FRONTAL"),lt=Xe?t.spools(D.colors.length)+"   \xB7   PLA   \xB7   \xD8 "+t.fmt(.4)+" mm":Re?o("Clear the bed","Retira la pieza","Retira la pe\xE7a"):se?o("Opaque PLA \xB7 No supports","PLA opaco \xB7 Sin soportes","PLA opac \xB7 Sense suports"):qe?o("Swap after layer ","Cambia tras la capa ","Canvia despr\xE9s de la capa ")+qe:o("Finish this color","Termina este color","Acaba aquest color"),sn=Xe?o("Scroll to print","Desliza para imprimir","Llisca per imprimir"):o("LAYER ","CAPA ","CAPA ")+Ce+" / "+(k?.length||"\u2026")+"   \xB7   "+t.name(Ct);return t.caption(At,lt,sn),!$&&(hn&&Yt<4100||Yt<1250)}return{root:m,update:Ae,keys:ne,targets:Se,get shot(){return O},seekSpool(fe,b){let y=ss(t.colors(Ye)),$=y.steps.flatMap((U,G)=>U===fe-29?[1+(G+.36)/y.steps.length]:[]);return $.find(U=>U>b+.005)??$[0]??b}}}function qr(i){return Math.max(.77,.505/i)}function ac(i,e){return Math.max(.686,.505/i)+.052*e}function jo(i){let e=Math.min(.188,.34/i);return{shift:i<1?.148:e,crop:Math.max(.736,.473/(i*(i<1?.675:.555)))}}var{smoothstep:nr,clamp:Sd}=on,Jh=new URLSearchParams(location.search),ea=Jh.get("shot");function bd(){let t=new Uint16Array(524288),n=(r,o)=>Math.exp(-r*r/(o*o));for(let r=0;r<256;r++)for(let o=0;o<512;o++){let a=o/512,l=r/256,c=.035+n(l-.255,.12)*.54+n(l-.73,.036)*2.2+(n(a-.522,.009)+n(a-.935,.015)+n(a-.308,.006))*n(l-.54,.17)*13+n(l-.51,.006)*3+n(l-.89,.062)*4,h=n(l-.6,.115)*(n(a-.244,.094)+n(a-.85,.053)),d=n(a-.69,.032)*n(l-.64,.085)*4,p=(r*512+o)*4;[c+h*.2+d,c*.63+h*.72+d,c*.37+h*1.74+d,1].forEach((u,g)=>t[p+g]=po.toHalfFloat(u))}let s=new Ar(t,512,256,si,ii);return s.mapping=Es,s.needsUpdate=!0,s}async function Td(){let i=await new Ts().loadAsync("lounge.webp");i.colorSpace=kt;let e=new Bn(new V(0,-1,0),-1.74),t=new $n,n=new Zs,s=new Tn(2,2,{colorSpace:kt,samples:devicePixelRatio<1.45?4:0,generateMipmaps:!0,minFilter:ni}),r=Array.from({length:4},()=>new Bt),o=r.map(()=>new rt),a={spots:{value:r},swatches:{value:o}},l=0;function c(R,q,H,Z){l>=4||(r[l].set(R,q,H,1),o[l++].set(Z))}for(let[R,q]of Object.entries({room:i,objects:s.texture,lens:new Bt,dolly:0,aperture:0,port:new Bt,shot:0,pulse:0,level:0,land:0,focus:0,sparkTime:0,tint:0}))a[R]={value:q};let h=new pn({depthWrite:!1,depthTest:!1,uniforms:a,vertexShader:`
 varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
 varying vec2 v;
 uniform sampler2D room,objects;
 uniform vec4 port,lens,spots[4];uniform vec3 swatches[4];
 uniform float dolly,aperture,shot,pulse,level,land,focus,sparkTime,tint;
 float sq(float k){return k*k;}
 float bell(float x){return exp(-x*x);}
 float hash(vec2 a){return fract(52.982*fract(dot(a,vec2(.06711,.005837))));}
 void main(){
  float a=lens.x,z=lens.y;vec2 center=lens.zw;
  vec2 xy=(v-center)*vec2(a,1.)*z;
  vec2 bgUv=(v-.5)*min(vec2(1.),vec2(a/1.777,1.777/a))/(1.+.083*shot+.07*focus)+.5;
  bgUv.x+=dolly*mix(.23,.075,smoothstep(.69,1.77,a))-.017*shot;
  bgUv.y+=.022*shot;
  float lod=mix(.1,1.64,shot)+focus*.52;
  vec2 px=1./vec2(textureSize(room,0));
  vec3 col=textureLod(room,bgUv,lod).rgb*.36;
  for(int i=0;i<4;i++){
   float angle=float(i)*1.5708+.62;
   col+=.16*textureLod(room,bgUv+vec2(cos(angle),sin(angle))*px*lod*1.48,lod).rgb;
  }
  col*=1.-.30*smoothstep(.28,.72,length(v-.5));
  col*=1.-.36*shot-.11*focus;
  col*=mix(vec3(1.),vec3(.66,.86,1.22),shot*smoothstep(.36,.79,v.y));
  col+=vec3(.016,.043,.069)*shot*bell((v.y-.66)*6.)*bell((v.x-.35)*4.);
  // Integrate the horizontal light over the brushed counter.
  float d=1.74/max(.001,-xy.y);vec2 table=vec2(xy.x*d,6.4-d);
  float metal=1.-smoothstep(-.17,-.145,xy.y);
  float faceDepth=.65/cos(tint)-tan(tint)*xy.x*5.83;
  float base=center.y-1.73/((6.4-clamp(faceDepth,.13,1.13))*z);
  float dist=base-v.y;
  float grain=hash(gl_FragCoord.xy);
  float w=abs(xy.x)*5.84;
  col*=1.-land*metal*.84*exp(-pow(abs(table.x/1.7),6.)-sq((table.y-.27)/1.39));
  col*=1.-land*.87*bell(dist*z*91.)*(1.-smoothstep(1.28,1.54,w));
  if(dist>0.&&w<2.25){
   vec2 q=vec2(v.x+(grain-.5)*(.005+.047*dist)/a,base+dist*.79);
   vec4 r=textureLod(objects,q,3.7+dist*9.);
   if(pulse>.0)r*=smoothstep(1.48,1.86,level);
   col=mix(col,r.rgb,.48*r.a*exp(-dist*4.)*(1.-smoothstep(1.38,1.85,w)));
   col+=r.rgb*.17*exp(-dist*7.);
  }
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
  vec4 fg=textureLod(objects,v,0.);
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
 }`}),d=new pt(new dn(2,2),h);d.frustumCulled=!1,t.add(d);let p=matchMedia("(prefers-reduced-motion:reduce)").matches,u=p||!!location.hash&&location.hash!=="#gallery"||ea==="end",g,_,m=0,f=u?1:0,v=0,S=.72,M=0,E=!1,A=!1;try{A=sessionStorage.getItem("haloSeen")==="yes"&&!Jh.has("replay")}catch{}for(let R of["wheel","pointerdown","keydown"])window.addEventListener(R,()=>{u=!0},{capture:!0,once:!0,passive:!0});let x=new Oe,C=new V;function O(R,q,H,Z,ne=1,B=0,W=.72,ee=0){return v=B,S=W,M=ee,R.position.set(0,0,6.4),R.lookAt(0,0,0),R.setViewOffset(R.aspect,1,-B*R.aspect,ee,R.aspect,1),R.fov=2*Math.atan(W/2)*180/Math.PI,R.updateProjectionMatrix(),E=!1,a.tint.value=0,a.aperture.value=0,1}function I(R,q,H){if(u)return f=1,!1;if(g||(g=q),H&&(u=!0),_&&!document.hidden&&(m+=Math.min(q-_,245)),_=q,f=u?1:ea==="mid"?.565:ea==="rise"?.816:Math.min(1,m/(A?1520:4070)),f>=1){try{u||sessionStorage.setItem("haloSeen","yes")}catch{}return u=!0,!1}let Z=nr(f,.035,.94),ne=jo(R.aspect);return O(R,1,1,null,1,ne.shift*Z,ne.crop*(1.13-.13*Z),.046*nr(R.aspect,.86,1.48)*Z),E=!0,e.constant=5,!0}let T=null;function L(R,q,H,Z=!0,ne=null){ne===null&&!E&&!Z&&(a.tint.value=0);let B=E?f:1,W=nr(B,.12,.29)*(1-nr(B,.57,.68)),ee=R.getRenderTarget();R.getDrawingBufferSize(x),ee&&x.set(ee.width,ee.height),(s.width!==x.x||s.height!==x.y)&&(T=null,s.setSize(x.x,x.y));let pe=q.aspect,_e=Sd(v/jo(pe).shift,0,1);(ne===null||ne!==T)&&(T=ne,R.setRenderTarget(s),R.setClearColor(0,0),R.clear(),Z&&B>.24&&(E||(e.constant=5),R.clippingPlanes=[e],R.render(H,q),R.clippingPlanes=[])),R.setRenderTarget(ee),R.setClearColor(0,1),R.clear(),a.lens.value.set(pe,S,.5+v,.5+M),a.shot.value=nr(B,.035,.94),a.pulse.value=W,a.level.value=2.37*nr(B,.24,.655),a.land.value=nr(B,.48,.63),a.focus.value=1-Sd(_e,0,1),a.sparkTime.value=p?0:m*.00175;for(let te=l;te<4;te++)r[te].w=0;l=0,R.render(t,n),R.clearDepth()}function z(){!s.samples||Jh.get("quality")==="ultra"||(s.dispose(),s.samples=0,T=null)}return{reduceSamples:z,traverse(R){a.dolly.value=R},gate(R,q,H,Z,ne){a.aperture.value=ne,a.port.value.set(R,q,H,Z)},yaw(R){a.tint.value=R},invalidate(){T=null},shadow:c,update:O,arrive:I,clip:e,compose:L,get progress(){return f},get freeze(){return!u&&(ea==="mid"||ea==="rise")},get opening(){return E}}}function wd(i){let e=new $n,t=new ji(-1,1,1,-1,.1,900);e.environment=i,e.environmentIntensity=1.65,t.position.z=500;let n=new ws(16772822,2.3);n.position.set(-3,4,4),e.add(n,new Ys(16774369,7419666,1.52));let s=new Dt({color:15706965,metalness:.84,roughness:.22}),r=new Dt({color:16771540,metalness:.95,roughness:.21}),o=new Dt({color:2693143,roughness:.46}),a=new Dt({color:11810582,metalness:.32,roughness:.23}),l=new fn({color:16762229}),c=new rn,h=new rn;e.add(c),c.add(h);function d(m,f,v,S,M,E=c){let A=new pt(m,f);return A.position.set(v,S,M),E.add(A),A}let p=(m,f,v,S,M,E,A)=>d(new Dn(f,f,v,36).rotateZ(Math.PI/2),m,S,M,E,A),u=(m,f,v,S,M,...E)=>d(new Ui(f,v,S,2,M),m,...E);u(o,482,900,20,10,0,-422,-28),u(r,486,75,32,13,0,-2,-18),u(a,479,67,32,13,0,-2,-11),u(o,451,50,25,10,0,-4,0),p(r,5,440,0,16,13),p(s,3,440,0,-26,16),p(o,15,414,0,-5,12);for(let m of[-1,1]){u(s,15,890,12,5,m*233,-460,-12),u(r,6,900,9,3,m*223,-460,-9),p(s,22,30,m*215,-5,14),p(r,18,12,m*199,-5,14);for(let f=0;f<9;f++)p(o,22.4,1.1,m*(204+f*3),-5,14);u(l,125,2,2,1,m*112,24,9)}h.position.set(0,-5,12);for(let m=0;m<12;m++){let f=m*Math.PI/6;u(s,382,1.2,1.2,.4,0,15*Math.sin(f),15*Math.cos(f),h)}for(let m of[c,h])for(let f of[o,r,s]){let v=m.children.filter(M=>M.material===f);if(v.length<2)continue;let S=v.map(M=>(M.updateMatrix(),m.remove(M),(M.geometry.index?M.geometry.toNonIndexed():M.geometry).applyMatrix4(M.matrix)));d(zr(S),f,0,0,0,m)}let g=m=>{let f=innerWidth,v=innerHeight;t.left=-f/2,t.right=f/2,t.top=v/2,t.bottom=-v/2,t.updateProjectionMatrix(),m.clearDepth(),m.render(e,t)};function _(m,f,v,S){let M=innerWidth,E=innerHeight;c.scale.setScalar(f.width/440),c.position.set(f.left+f.width/2-M/2,E/2-f.top+24*f.width/440-(1-S)*E*.48,0),c.rotation.x=(1-S)*-.72,h.rotation.x=-v/15,g(m)}return _}var Bi=(i,e=15)=>(i%e+e)%e,ta=(i,e)=>Math.round(i+Bi(e-i+7.5)-7.5);function Ad(i,e){return Math.round(i+Math.max(-3.4,Math.min(3.4,e*.145)))}function lc(i,e,t,n,s=15){let r=i-t,o=e+s*r,a=Math.exp(-s*n);return[t+(r+o*n)*a,(e-s*o*n)*a]}var Ei=(i,e,t)=>i+(e-i)*t,cc=i=>Math.min(1,Math.max(0,i));function qn(i,e,t){let n=cc((i-e)/(t-e));return n*n*(3-2*n)}function Ed(i,e){let t=qn(i/e,.75,1.58);return{wide:t,cut:Ei(.744,.81,t)*e,gate:Ei(.169,.348,t)*i,span:Math.min(e*.305,i*.265),center:Ei(.16,.309,t)*i}}function sv(i,e,t,n,s,r){let{wide:o,gate:a,span:l,center:c}=r,h=Bi(2+e-i+7.5)-7.5,d=Math.max(-2.65,Math.min(2.7,h+t*Ei(-4,.7,qn(h,1,2)))),p=d*2*Math.PI/15,u=Math.cos(p),g=Math.sin(p),_=qn(d,1,1.31),m=i*2.39996,f=1-_,v=Ei(c+l*(1.84*(1-u)-.13*g+.081*Math.sin(m+.8)),a,_),S=s*(Ei(.383,.408,o)+g*.568+Math.sign(d)*.16*Math.max(0,Math.abs(d)-1))+l*.043*Math.cos(m)*f,M=.21+1.86*u-.58*g+.24*Math.sin(m+.35),E=l*Math.max(.74,(.82+.06*u+.034*Math.sin(m))*4.38/(6.4-M));return{x:v,y:S,z:M,diameter:E,slot:h,q:d,turn:.61*Math.cos(p*5.9)+.19*g+.19*Math.sin(m),tilt:.78*g-.08+.27*Math.cos(m+.4),roll:.24*Math.cos(p*7)+g*.22+.19*Math.sin(m-.9)}}function Cd(i,e,t,n){let s=Math.max(0,e),r=i*2.39996,o=1-qn(s,2.55,3.55),a=qn(s,0,.2)*o*Math.exp(-.71*s),l=o*t*Math.sin(8.6*s)*Math.exp(-3.4*s);return{bob:a*.038*Math.sin(3.7*s+r)+l*.056,yaw:a*.132*Math.sin(3.12*s+r)+l*.11,tilt:a*.098*Math.cos(3.85*s+r*.7)-l*.135,roll:a*.072*Math.sin(3.47*s+r+.35)+l*.09+n*.056}}function Rd(i){return{seat:1-qn(i,0,.34),feed:qn(i,.34,.76),pop:cc((i-.78)/.22),wide:1-qn(i,.56,1)}}function Kh(i,e,t,n,s,r){let o=sv(i,i-Math.min(e,4),t,n,s,r);if(e<=4)return o;let{span:a,crown:l,behind:c}=r,h=2.39996*i,d=e-5,p=qn(e,4,5),u=d+t*2.6,g=qn(u,1,2),_=Math.sin(Math.PI*cc(u)),m=Math.sin(Math.PI*.5*cc(u)),f=c+a*(.025*Math.sin(h)+.065*_-.09*g),v=Math.max(.06*s,l-.14*a),S=Ei(v,.515*s,u)+.27*s*g+a*.018*Math.sin(h+.5),M=-1.48-1.06*m-.55*_+.32*Math.cos(h),E={x:f,y:S,z:M,diameter:a*4.44/(6.4-M),turn:Ei(.54,-.61,qn(d,0,1))+.16*Math.cos(h),tilt:Ei(-.48,.39,qn(d,0,1))+.16*Math.sin(h),roll:Ei(.31,-.28,qn(d,0,1))+.11*Math.sin(h+.3)};for(let A of["x","y","z","diameter","turn","tilt","roll"]){let x=A==="x"?qn(e,4,4.72):p;o[A]=Ei(o[A],E[A],x)}return o}function Id(i,e,t){let n=new rn,s=new pt(new vs(1,32,20),new Dt({color:2308428,metalness:.84,roughness:.18})),r=new pt(new jn(1.42,.106,8,56),new Dt({color:16764812,roughness:.19,metalness:.66,emissive:9521688}));r.rotation.set(1.08,-.28,-.26),n.add(s,r),i.add(n),n.visible=!1;let o=new pt(new dn(2,2),new pn({transparent:!0,depthWrite:!1,uniforms:{opacity:{value:0}},vertexShader:"varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;uniform float opacity;void main(){gl_FragColor=vec4(.043,.009,.004,opacity*(1.-smoothstep(.25,1.,length(q))));}"}));o.rotation.x=-Math.PI/2,o.visible=!1,i.add(o);let a=document.createElement("style");a.textContent=`.stack.eclipse,.stack.eclipse *{cursor:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='8' height='8'%3E%3Ccircle cx='4' cy='4' r='2' stroke='%23261710' fill='%23fff9d4'/%3E%3C/svg%3E") 4 4,crosshair!important}`,document.head.append(a);let l;function c(){l=null,e.classList.remove("eclipse"),t()}function h(d){d.pointerType==="touch"&&!d.buttons||(l=[d.clientX,d.clientY],t())}return e.addEventListener("pointermove",h),e.addEventListener("pointerdown",h),e.addEventListener("pointerup",d=>{d.pointerType==="touch"&&c()}),e.addEventListener("pointerleave",c),e.addEventListener("pointercancel",c),(d,p)=>{if(n.visible=!!l&&p,e.classList.toggle("eclipse",n.visible),o.visible=!1,!n.visible)return;let u=.725,g=d.position.z-u,_=n.position.set(l[0]/innerWidth*2-1,1-l[1]/innerHeight*2,0).unproject(d);_.sub(d.position).multiplyScalar(g/-_.z).add(d.position);let m=Math.min(.126,22*g*Math.tan(d.fov*Math.PI/360)/innerHeight);if(n.scale.setScalar(m),n.rotation.z=-.24+_.x*.21,_.y<.1&&_.y>-1.73){let f=1.912/(.18-_.y),v=-3.05+(_.x+3.05)*f,S=-.36+(_.z+.36)*f;Math.hypot(v,S+.85)<5.9&&Math.abs(v)>1.42&&(o.visible=!0,o.position.set(v,-1.732,S),o.scale.setScalar(f*(m+.065)),o.material.uniforms.opacity.value=.52/f)}}}function Pd(i,e,t){let n=i>=e?5:3,s=15/n,r=Math.max(9,e*.025),o=e-r-t-6,a=Math.min(i*.965/n,o/s*1.38),l=Math.min(o/s,a*1.36),c=Math.max(10,Math.min(16,a/10.45,l*.122)),h=Math.min(a*.77,(l-c-13)*.86),d=Array.from({length:15},(p,u)=>{let g=u%n,_=Math.floor(u/n);return{x:i*.5+(g-(n-1)*.5)*a,y:r+o*.5+(_-(s-1)*.5)*l-(c+4)*.5,diameter:h,delay:.14*(_+g)/(n+s-2)}});return{cols:n,width:a,height:l,font:c,cells:d}}var{lerp:Us,clamp:Ld,smoothstep:$h}=on;function Dd(i){let e=new $n,t=new ji(-1,1,1,-1,0,2),n={plate:{value:null},amount:{value:0},radius:{value:0}},s=new pn({uniforms:n,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 st;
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
   }`});e.add(new pt(new dn(2,2),s));let r;function o(){r?.dispose(),r=null,n.plate.value=null}function a(l,c){if(!l){r&&o(),c();return}if(!r){let h=i.getDrawingBufferSize(new Oe),d=Math.min(1,1250/Math.max(h.x,h.y));r=new Tn(Math.floor(h.x*d),Math.floor(h.y*d),{colorSpace:kt,generateMipmaps:!0,minFilter:ni}),i.setRenderTarget(r),c(),i.setRenderTarget(null),n.plate.value=r.texture}n.amount.value=l,n.radius.value=l*Math.min(r.width,r.height)*.029,i.clear(),i.render(e,t)}return{reset:o,draw:a}}function Nd(i,e){let t,n=0,s=0,r=0,o=0,a=-1,l=0,c=0,h=0,d=i.map(()=>0),p=document.querySelector("#gridbar");for(let f of i){let v=document.createElement("span");v.textContent=f.ariaLabel,f.append(v)}function u(f,v){let S=document.querySelector("#view-tools"),M=S?Math.max(52,S.getBoundingClientRect().bottom+3):0;if(t=Pd(f,v,M||p.offsetHeight||56),M)for(let E of t.cells)E.y+=M;document.documentElement.style.setProperty("--grid-font",t.font+"px")}function g(f,v=!1){!f&&!n&&!s||(s||(h=performance.now()),o=n,r=performance.now(),s=f?1:-1,(v||e.matches)&&(n=+f,s=c=0),a=-1,f&&(p.hidden=!1,u(innerWidth,innerHeight)),document.body.classList.toggle("in-grid",f||n>0),p.inert=!f)}function _(f,v){if(s){{let E=+(s>0),A=Ld((f-h)/1e3,0,.05);h=f,[n,c]=lc(n,c,E,A,11.8),n=Ld(n,0,1),Math.abs(E-n)<.003&&Math.abs(c)<.04&&(n=E,c=0)}n===(s===1?1:0)&&(s=0,l=f)}!n&&!s&&!p.hidden&&(p.hidden=!0,document.body.classList.remove("in-grid"));let S=$h(n,0,1),M=!1;for(let E=0;E<15;E++){let A=+(a===E&&n===1);d[E]=e.matches||Math.abs(d[E]-A)<.006?A:Us(d[E],A,1-Math.exp(-v*16)),d[E]!==A&&(M=!0)}return{amount:S,active:s!==0||M||n===1&&!e.matches&&f-l<440}}function m(f,v,S,M,E,A,x,C,O=x*.5,I=1){let{cells:T,width:L,height:z}=t,{x:R,y:q,delay:H,diameter:Z}=T[f],ne=$h(n,H,.86+H)*I,B=Math.sin(Math.PI*ne),W=f%2?1:-1,ee=(S-l)/1e3,pe=0,_e=1.47+.08*Math.sin(f*1.9)+.16*d[f],te=M*(6.4-_e),Me=(R-A*(.5+E))*te,be=(O-q)*te;v.position.set(Us(v.position.x,Me,ne)+B*.15*W,Us(v.position.y,be,ne)+B*.22,Us(v.position.z,_e,ne)+B*.32);let xe=Z*te/1.55*(1+.084*d[f]+.025*pe);v.scale.setScalar(Us(v.scale.x,xe,ne)),v.rotation.set(Us(v.rotation.x,Math.atan2(be,6.4-_e)-.044,ne)+.18*B,Us(v.rotation.y,Math.atan2(-Me,6.4-_e)+W*(.055+.11*d[f]),ne)+W*(.36*B+.12*pe),Us(v.rotation.z,0,ne)+W*(.085*B+.04*pe));let ie=i[f];ie.style.width=L+"px",ie.style.height=z+"px",ie.style.transform="translate3d("+R+"px,"+q+"px,0) translate(-50%,-50%)",ie.style.pointerEvents=n>.97&&s>=0&&I===1?"auto":"none",ie.style.zIndex="3",ie.firstChild.style.opacity=$h(n,.68,1),ie.tabIndex=s>=0||C?0:-1}return{size:u,move:g,tick:_,place:m,get phase(){return n},get open(){return s===1||n===1&&s===0},get cols(){return t?.cols||3},highlight(f){return a===f?!1:(a=f,!0)}}}var rv=Math.PI*2,Mn=on.clamp,Kt=on.lerp,Tt=on.smoothstep;function Ud({gpu:i,env:e,fetchModel:t,cam:n,scene:s,film:r,m:o,getPosition:a,game:l,extraHit:c},h,d,p,u,g){let _=Nd(d,u),m=Dd(i),f=new $n;f.environment=e,f.environmentIntensity=.79;for(let P of s.children)P.isLight&&f.add(P.clone());let v=d.map(()=>new rn);f.add(...v);let S=null,M=Id(f,h,oe),E=new V,A=new Qi;A.moveTo(-1.31,-1.56),A.lineTo(-1.31,1.25),A.quadraticCurveTo(-1.31,1.6,-1.01,1.6),A.lineTo(1.01,1.6),A.quadraticCurveTo(1.31,1.6,1.31,1.25),A.lineTo(1.31,-1.56),A.lineTo(1.37,-1.56),A.lineTo(1.37,-1.73),A.lineTo(-1.37,-1.73),A.lineTo(-1.37,-1.56),A.closePath();let x=new pt(new Po(A),new fn({colorWrite:!1,side:Vn}));x.position.z=.56,x.renderOrder=-100,f.add(x);let C;async function O(){let P=await fetch("outer.bin"+window.rev);if(!P.ok)throw Error("Gallery detail unavailable");let le=await P.arrayBuffer(),re=0;return v.map(()=>{let de=new DataView(le).getUint32(re,!0);re+=4;let me=new Wt(new Uint16Array(le,re,de),1);return re+=de*2,me})}let I=!1,T=0,L=0,z=0,R=0,q=0,H=null,Z=0,ne=0,B=null,W,ee,pe,_e,te,Me,be,xe,ie,De,Ne,we,ye=0,Ve=0,ce=0,Se=0,Ee=0,Ue=0,Pe=new Bn,je=v.map(()=>-1e4),Be=v.map(()=>!1),Le=v.map(()=>-1e5),Ye=!1,et=!1,N=null,Ke=0,ze=0,Je=!1,ae=null,Qe=null,Ae=null,fe={x:0,y:0,r:1};function b(P){let le=Math.max(8,P.timeStamp-ae.time);ae.vx=Mn((P.clientX-ae.x)/le,-1.5,1.5),ae.vy=Mn((P.clientY-ae.y)/le,-1.5,1.5),ae.x=P.clientX,ae.y=P.clientY,ae.time=P.timeStamp,ae.distance=Math.hypot(P.clientX-fe.x,P.clientY-fe.y)/ae.radius}let y=v.map(()=>[0,0]);function $(){W=innerWidth,ee=innerHeight,_.size(W,ee),m.reset();let P=W/ee;De=qr(P),{shift:xe,crop:ie}=jo(P),Ne=ie/ee;let le=W*(.5+xe),re=Math.max(.164*W,le-.405/Ne);te=(le-re)*.56,pe=re+te,_e=ee/2-.24/(Ne*5.562),Me=Math.max(ee*.55,te*1.03),we=Me*rv/15*.64,be=Math.min(we*.98,W*.293)}function U(P,le=!1){P!==L&&(L=P,p(P,le))}function G(P){if(B||!I||H?.scrub||ae)return;Se=0;let le=ta(Ve,P);o.keys[le>ye?3:1].pressed=performance.now(),Ve=le,ce=0,U(P),oe()}function he(P){if(T=0,!I||document.querySelector("#notes").open)return;let le=Mn((P-ne)/1e3,0,.1);ne=P;let re=_.tick(P,le),de=Qe?1-Tt(P-Qe.at,0,360):0;de||(Qe=null);let me=u.matches?1:Mn((P-Z)/1550,0,1),k=B?u.matches?1:Mn((P-B.start)/1160,0,1):0,Y=B?Rd(k):null,ge=Tt(me,0,1)*(1-Tt(k,0,1));x.visible=!0;let Ce=H?.scrub||P<Se||H&&!H.moved&&ye!==Ve;if(ae?.released&&(ae.age+=Math.min(50,le*1e3),(u.matches||ae.age>=(ae.accept?430:320))&&(ae.accept&&z!==ae.i&&(z=ae.i,o.show(z)),je[ae.i]=P,ae=null)),_.phase||u.matches||B)N=null;else if(!ae&&!N&&z!==L&&v[L].children.length){let K=ta(z,L)>z;N={a:K?z:L,b:K?L:z,t:K?0:600,last:P,down:K}}if(N){(L===N.a||L===N.b)&&(N.down=L===N.b);let K=Mn(P-N.last,0,50);N.last=P,N.t=Mn(N.t+(N.down?K:-K),0,600);let X=N.t>400?N.b:N.t<260?N.a:z;X!==z&&(z=X,o.show(z)),N.t===(N.down?600:0)&&(N=null)}Ye=!!ae||!!N||L!==z&&!_.phase,!Ce&&!Ye&&(u.matches||Math.abs(Ve-ye)<.001&&Math.abs(ce)<.02?(ye=Ve,ce=0):[ye,ce]=lc(ye,ce,Ve,le)),H||(R*=Math.exp(-8*le),q*=Math.exp(-8*le));let F=Kt(a(),1,Tt(me,0,.46)),Te=Y?Y.wide:B?Tt(ge,0,.56):r.arrive?et?Tt(me,.445,.69):1:Tt(me,.42,.73),Ge=.046*Tt(W/ee,.86,1.48)*Te*(1-re.amount),ct=r.update(n,F,De*5.87,oe,1,xe*Te,F===1?Kt(De,ie,Te):0,Ge),qe=r.arrive?.(n,P,!!B||!!H||_.phase>0||u.matches||Ve!==ye);qe&&(Z=P-1550*Tt(r.progress,.65,1),r.freeze||oe()),n.updateMatrixWorld(),(_.phase||u.matches)&&L!==z&&v[L].children.length&&(o.show(L),z=L),Ae&&(Ae.i!==L||N||ae||B||_.open)&&(Ae=null);let tt=1;Ae&&v[z].children.length?(Ae.ready||(o.show(z),r.invalidate?.(),Ae.ready=!0,(u.matches||qe&&r.progress<=.24||!qe&&!Ae.waited)&&(Ae=null)),Ae&&((!qe||r.progress>.62)&&(Ae.at??=P),tt=Ae.at==null?0:Mn((P-Ae.at)/310,0,1),tt===1?Ae=null:r.freeze||oe())):Ae&&(Ae.waited=!0),o.update(ct,P,0,0,!0,null,!0),l.gallery();let gt=-(Kt(.29,.385,Tt(W/ee,.83,1.65))+.36*(1-Tt(r.progress,.48,.948)))*Te;o.rig.rotation.y=gt,o.disc.position.x=-.33*Math.tan(gt),x.rotation.y=gt,x.position.set(.56*Math.sin(gt),0,.56*Math.cos(gt)),r.yaw(gt);let Et=B?Tt(ge,.42,.72):Tt(me,.56,.73);o.disc.visible=Et<.015||!v[L].children.length;{let K=r.progress,X=Tt(K,.726,.868);if(o.jewels.tube.color.setHex(7676932).lerp(new rt(16772517),X),o.jewels.pin.color.setHex(6827528).lerp(new rt(16768901),X),o.name.visible=Ae?Ae.ready&&tt>.24:qe?K>.24:Y?Y.pop>0||k<.06:!N||N.t<260||N.t>400,o.disc.visible=!!B&&k>=1||!!qe&&K<=.62&&!Ae&&!!v[z].children.length,tt<1){let Ie=Math.sin(Math.PI*tt);o.jewels.tube.color.lerp(new rt(16775124),Ie),o.jewels.pin.color.lerp(new rt(16777215),Ie)}o.body.position.y=K<.74?0:.047*Math.sin((K-.74)*62)*Math.exp(-22*(K-.74))*(1-Tt(K,.87,.96));for(let Ie of o.keys)Ie.id&&(Ie.hit.material.emissiveIntensity*=X)}let Ct=B?Tt(k,.04,.57):1-Tt(me,.66,1),It=Math.min(ee-Math.min(48,ee*.065),ee*.5+.34/Ne),qt=(It-_e)/.72,Rt=.72,Ft=pe-te*Math.sqrt(Math.max(0,1-Rt**2))-te*.12*Rt,$t=Math.min(be*.79,W*.19),Sn=0,ln=re.active||!!Qe,Mt=Ed(W,ee),mn=qe?1-Tt(r.progress,.65,1):Y?Y.feed:1-Tt(me,.36,1),Yt=2*Math.tan(n.fov*Math.PI/360)/ee,hn=(1-n.projectionMatrix.elements[8])*W/2,bn=(1+n.projectionMatrix.elements[9])*ee/2,zi=-.33*Math.tan(gt),Yn=zi*Math.cos(gt)+.838*Math.sin(gt),ki=.838*Math.cos(gt)-zi*Math.sin(gt),w=Yt*(6.4-ki);fe.x=hn+Yn/w,fe.y=bn-.24/w,fe.r=1.1/w,Mt.behind=hn,Mt.crown=bn-1.6/(Yt*(6.4-.56/Math.cos(gt)));let J=ae?.accept,ue=ae?.released?Tt(ae.age,0,J?280:300):0;if(ae){let K=ae.released?Number(J):1-Tt(ae.distance,.52,1.48);ae.pull=u.matches?K:Kt(ae.pull,K,1-Math.exp(-le*23)),ae.vx*=Math.exp(-le*9),ae.vy*=Math.exp(-le*9),ae.pull>.7&&(o.name.visible=!1),J&&ae.age>=195&&(z!==ae.i&&(z=ae.i,o.show(z)),o.name.visible=!0),o.jewels.pin.color.lerp(new rt(16777215),ae.pull)}{let K=(Kt(Mt.cut,1.45*ee,re.amount)-bn)*Yt;Pe.setComponents(0,1,-K,6.4*K).normalize();let X=ye-ze;ze=ye,Ke=u.matches?0:Kt(Ke,Mn(X/(le+.001)*.16,-1,1),1-Math.exp(-7*le));let Ie=!!Ce||Math.abs(X)>.006||mn>0;Je&&!Ie&&je.fill(P),Je=Ie}for(let K=0;K<15;K++){let X=v[K],Ie=K===L,ke=d[K],Fe=Ie&&(!Ce&&Math.abs(Ve-ye)<.32||B)?1:0,[He,$e]=y[K];He=+(K===z),$e=0,y[K]=[He,$e];let nt=!1;{let Xe=u.matches?0:1-Tt(P-Le[K],0,615),Re=N?.t??0,At=ae?.from??N?.a??z,lt=J?ae.i:N?.b??z,sn=Bi(K-At),st=Bi(K-lt),xt=K===lt,mt=K===At&&(!!N||!!ae),En=ut=>ut>=1&&ut<=6?ut:7,St=J?Tt(ae.age,0,425):Tt(Re,0,385),Zt=Kt(En(sn),En(st),St),Gt=qe?1-Tt(r.progress,.64+.016*sn,.9+.016*sn):mn,vt=Kh(K,Zt,Math.max(Xe,Gt),W,ee,Mt);Xe>0&&!qe&&(ln=!0);let Ht=u.matches?10:(P-je[K])/1e3,gn=Cd(K,Ht,1,Ke),Os=Y?.seat??0,On=qe?1:Y?Y.pop:mt&&ae?1-Math.max(ae.pull,J?Tt(ae.age,0,155):0):mt?1-Mn(Re/260,0,1):N?Mn((Re-400)/200,0,1):1,Zn=xt&&Y&&!On,Gi=mt||xt&&On>0,Yr=xt&&!Gi&&!Zn,gi=Gi?1:Zn?Os:0,Zr=Math.sin(Math.PI*gi);if(Yr){let ut=Tt(Re,0,340),Cn=Kh(K,En(sn),0,W,ee,Mt),li=Tt(ut,0,.27);vt.x=Kt(Cn.x,Mt.gate,li),vt.y=Kt(Cn.y,Mt.cut+Mt.span*.72,ut),vt.z=Kt(Cn.z,1.55,li)+.68*Math.sin(ut*Math.PI),vt.diameter=Kt(Cn.diameter,Mt.span*.76,li);for(let os of["turn","tilt","roll"])vt[os]=Cn[os]*(1-li)}let Jr=Zn?Mt.span*.76:vt.diameter,Od=Zn?Mt.gate:vt.x,Fd=Zn?Mt.cut+Jr*.94:vt.y,hc=Zn?1.42:vt.z,na=Yt*(6.4-hc),ia=(1-.66*gi)*(1-re.amount)*(1-Ct*+(B!==null)),Qh=(Od-hn)*na,jh=Tt(gi,.24,1),Bd=gi*(1.39-.39*gi);X.position.set(Kt(Qh,Yn,jh),Kt((bn-Fd)*na,.24,Bd)+Zr*.059+gn.bob*Jr*na*ia,Kt(hc,ki,gi)+Zr*1.02),X.scale.setScalar(Kt(Jr*na/1.55,1,jh));let zd=Math.atan2(-Qh,6.4-hc)+(Zn?.36:vt.turn);if(X.rotation.set(Kt(Zn?.22:vt.tilt,q,gi)+gn.tilt*ia,Kt(zd,gt+R,gi)+Zr*.21+gn.yaw*ia,(Zn?-.14:vt.roll)*(1-gi)+gn.roll*ia),Gi&&On<1){let ut=Math.sin(Math.PI*On)*(1-On);X.scale.multiplyScalar(mt?Tt(On,0,1):Tt(On,0,.64)+.25*ut),X.position.z+=.36*ut,X.rotation.z-=.15*ut}if(xt&&tt<1){let ut=Math.sin(Math.PI*tt);X.scale.setScalar(Tt(tt,0,.67)+.075*ut*(1-tt)),X.position.z+=.12*ut,X.rotation.z-=.045*ut}if(ae?.i===K){let ut=ae,Cn=.36*ut.pull,li=Kt(ut.x+ut.ox,fe.x,Cn),os=Kt(ut.y+ut.oy,fe.y,Cn),sa=u.matches?1:Tt(P-ut.start,0,145),ra=Kt(ut.z,2.54,sa),Kr=Yt*(6.4-ra),kd=Kt(ut.width*(1+.13*sa),1.36/w,ut.pull)*Kr/1.55,eu=u.matches?0:Math.sin(ue*Math.PI),uc=J&&!u.matches?Math.sin(Mn((ut.age-165)/265,0,1)*Math.PI*2)*(1-Tt(ut.age,180,430)):0;X.position.lerpVectors(ut.point.set((li-hn)*Kr,(bn-os)*Kr,ra),X.position,ue),X.position.z+=eu*.15+.105*uc,X.position.y+=eu*.095+.025*uc,X.scale.setScalar(Kt(kd,X.scale.x,ue));let Gd=u.matches?0:Math.sin((P-ut.start)*.006)*.045;ut.pose.setFromEuler(ut.euler.set(.08+ut.vy*.18,Kt(.12,gt,ut.pull)-ut.vx*.21,Gd-ut.vx*.11)),ut.pose.slerp(ut.initial,1-sa),X.quaternion.slerp(ut.pose,1-ue),X.rotation.z+=.048*uc}if(Qe){let ut=Qe.poses[K];X.position.lerp(ut.at,de),X.scale.lerp(ut.scale,de),X.quaternion.slerp(ut.orientation,de)}if(!_.phase){ke.tabIndex=Ie?0:-1,E.copy(X.position).project(n);let ut=(E.x+1)*W/2,Cn=(1-E.y)*ee/2,li=1.55*X.scale.x/(Yt*(6.4-X.position.z)),os=(Cn-Mt.cut)/Math.max(.001,li);if(X.visible=(!mt||On>0)&&os<1.05&&Cn>-li&&(!Ie||!o.disc.visible),X.visible&&!X.children.length&&(Be[K]=!0),X.visible&&X.children.length){!Gi&&ut<W*.51&&r.shadow(ut/W,Cn/ee,li/ee,o.frameColor(K)),!qe&&Ht<3.55&&(ln=!0);let Kr=1-Tt(Math.abs(os),.18,.69);(Yr||Zn)&&(Sn=Math.max(Sn,Kr))}let ra=!(X.position.z<0&&Cn>=Mt.crown)&&!N&&X.visible&&X.children.length>0&&!qe&&!B&&os<.14&&Cn>=0;ke.style.pointerEvents=ra?"auto":"none",ke.style.width=ke.style.height=Math.max(44,li)+"px",ke.style.transform="translate3d("+ut+"px,"+Cn+"px,0) translate(-50%,-50%)",ke.style.clipPath=X.position.z<0?"inset(0 0 "+Math.max(0,Cn+Math.max(44,li)/2-Mt.crown)+"px 0)":"",ke.style.zIndex=Gi?"3":X.position.z>0?"2":"1";continue}}if(_.phase>0){{let Re=u.matches?1:Tt(P-Le[K],0,615);X.children.length||(Be[K]=!0),Re<1&&(ln=!0),ke.style.clipPath="",_.place(K,X,P,Yt,hn/W-.5,W,ee,Ie,bn,Re)}X.visible=X.scale.x>1e-4;let Xe=X.children[0]?.children[0];Xe?.userData.outer&&(Xe.geometry=re.amount>.94||He>.12?Xe.userData.full:Xe.userData.outer);continue}ke.tabIndex=Ie?0:-1,E.copy(X.position).project(n);let dt=(E.x+1)*W/2,We=(1-E.y)*ee/2,at=1.55*X.scale.x/(Ne*(6.4-X.position.z)),Nt=nt&&We-at*.65>It||We+at*.62<0||We-at*.62>ee||dt+at*.62<0||dt-at*.62>W,Pt=X.position.z<0&&Math.abs(dt-W*(.5+xe))+at*.55<.21/Ne&&Math.abs(We-ee/2)+at*.55<.25/Ne;X.visible=Et>=.015&&at>1&&!Nt&&!Pt&&(!o.disc.visible||!Ie);let it=X.children[0]?.children[0];it?.userData.outer&&(it.geometry=He>.12?it.userData.full:it.userData.outer),ke.style.pointerEvents=X.visible&&(!nt||We<It)&&(X.position.z>0||Math.abs(We-ee/2)>.29/Ne)&&at>18?"auto":"none",ke.style.width=ke.style.height=Math.max(44,at)+"px",ke.style.transform="translate3d("+dt+"px,"+We+"px,0) translate(-50%,-50%)",ke.style.zIndex=He>.5?"2":"1"}if(r.gate(Mt.gate/W,1-Mt.cut/ee,Mt.span*Kt(.88,1,Mt.wide)/ee,Sn,Te*(1-re.amount)*Tt(r.progress,.44,.61)),m.draw(re.amount,()=>{{let K=!Ae&&!ae&&!N&&!qe&&!B&&me>=1&&!o.disc.visible&&!re.amount&&!o.keys.some(X=>X.held||P-X.pressed<340);return r.compose(i,n,s,!0,K?z:null)}r.draw(i,n),qe&&(i.clippingPlanes=[r.clip]),(!qe||r.clip.constant>-1.72)&&i.render(s,n),qe&&(i.clippingPlanes=[])}),M?.(n,!qe&&!B&&!_.phase),qe&&r.progress<=.62){window.landCabinet();return}if(i.clearDepth(),i.clippingPlanes=[Pe],i.render(f,n),i.clippingPlanes=[],qe){window.landCabinet();return}if(window.landCabinet(),k===1){let K=B.done;B=null,I=!1,K();return}(me<1||B||Ye||ln||P<Se||!Ce&&ye!==Ve||!H&&Math.abs(R)+Math.abs(q)>.002)&&oe()}function oe(){I&&!T&&(T=requestAnimationFrame(he))}function Q(){I&&($(),oe())}window.addEventListener("resize",Q),new ResizeObserver(Q).observe(h);function j(P,le){let re=Math.min(46,Math.max(21,.24/Ne/5.55)),de=0;for(let me of o.keys.slice(1)){me.hit.getWorldPosition(E).project(n);let k=Math.hypot((me.id===2?.77:1)*(P-(E.x+1)*W/2),le-(1-E.y)*ee/2);k<re&&(de=me.id,re=k)}return de||c(l.targets(),P,le)}function ve(){Ve=Math.round(ye),U(Bi(Ve),!0)}h.onpointerdown=P=>{if(ae||_.phase||_.open||B||H||P.button!==0||!I)return;let le=d.indexOf(P.target.closest("button"));ye=Ve,ce=0,H={id:P.pointerId,i:le,x:P.clientX,y:P.clientY,turn:R,moved:!1,origin:ye,speed:0,time:P.timeStamp},h.setPointerCapture(P.pointerId)},h.onpointermove=P=>{if(!H||P.pointerId!==H.id)return;let le=P.clientX-H.x,re=P.clientY-H.y;if(!H.moved){if(Math.hypot(le,re)<5)return;if(!N&&H.i>=0&&H.i!==z&&v[H.i].visible){if(le>0&&le>Math.abs(re)*.29||v[H.i].position.z<0&&re>0){let de=v[H.i],me=de.position.z;E.copy(de.position).project(n),ae={i:H.i,from:z,radius:Math.min(fe.r,.74*Math.hypot(H.x-fe.x,H.y-fe.y)),start:performance.now(),time:H.time,x:H.x,y:H.y,ox:(E.x+1)*W/2-H.x,oy:(1-E.y)*ee/2-H.y,z:me,width:1.55*de.scale.x*ee/((6.4-me)*2*Math.tan(n.fov*Math.PI/360)),initial:de.quaternion.clone(),pose:new Hn,point:new V,euler:new yi,pull:0,age:0,accept:!1,released:!1}}else if(Math.hypot(le,re)<13)return}H.moved=!0,H.rotate=H.i===L&&Math.abs(le)>Math.abs(re),H.horizontal=Math.abs(le)>1.25*Math.abs(re),H.origin=ye}if(ae){b(P),oe();return}if(H.rotate)R=Mn(H.turn+le*.011,-1.21,1.21),q=Mn(re*.004,-.38,.38);else{H.scrub=!0,Se=0;let de=(H.horizontal?-le:re)/we,me=H.origin+Mn(de,-1,1),k=Math.max(4,P.timeStamp-H.time);H.speed=Kt(H.speed,Mn((me-ye)*1e3/k,-21,21),1-Math.exp(-k/38)),H.time=P.timeStamp,ye=me,ce=0,ve()}oe()};function D(P,le){let{scrub:re,time:de,origin:me}=H;ae?(le||b(P),ae.released=!0,ae.accept=!le&&ae.distance<=1,ae.accept&&(ye=Ve=ta(Ve,ae.i),ce=0,U(ae.i))):re&&(ce=le||u.matches||P.timeStamp-de>85?0:H.speed,Ve=le?Math.round(me):Ad(ye,ce),Ve=Mn(Ve,me-1,me+1),ye=Ve,ce=0,U(Bi(Ve))),H=null,oe()}h.onpointercancel=P=>{H&&D(P,!0)},h.onlostpointercapture=h.onpointercancel,h.onpointerup=P=>{if(P.pointerId!==H?.id)return;let{moved:le,i:re}=H;if(D(P,!1),!le){let de=j(P.clientX,P.clientY);de?(o.keys[de]&&(o.keys[de].pressed=performance.now()),oe(),g(de)):re>=0&&d[re].click()}},h.addEventListener("wheel",P=>{if(!I||ae||H||B||P.ctrlKey||h.inert||(P.preventDefault(),_.open||_.phase))return;let re=(Math.abs(P.deltaX)>Math.abs(P.deltaY)?P.deltaX:P.deltaY)*(P.deltaMode===1?20:P.deltaMode===2?ee:1);if(re){{let de=performance.now(),me=Math.sign(re);(de>=Se||me!==Ee)&&(Ue=0,Ee=me);let k=Ue;Ue+=Math.abs(re),k<8&&Ue>=8&&G(Bi(Ve+me)),Se=de+110;return}if(u.matches){G(Bi(Ve+Math.sign(re)));return}ye+=Mn(re/Math.min(120,we),-2,2),ce=0,Se=performance.now()+85,ve(),oe()}},{passive:!1}),d.forEach((P,le)=>{let re=de=>{_.open&&_.highlight(de)&&oe(),de>=0&&!_.phase&&!u.matches&&!H&&(je[de]=performance.now(),oe())};P.onpointerenter=P.onfocus=()=>re(le),P.onpointerleave=P.onblur=()=>re(-1)});function se(P,le=L,re=!1){P&&!_.phase&&(ae||N||r.opening)&&!re&&!u.matches&&(Qe={at:performance.now(),poses:v.map(de=>({at:de.position.clone(),scale:de.scale.clone(),orientation:de.quaternion.clone()}))}),ae=null,N=null,H=null,Se=ce=R=q=0,!P&&le!==L&&(U(le,!0),y.forEach((de,me)=>y[me]=[me===L?1:0,0])),ye=Ve=ta(ye,L),_.move(P,re),oe()}return{arrange:se,get columns(){return _.cols},exchange:G,wake:oe,resize:Q,stop(){ae=null,I=!1,_.move(!1,!0),m.reset(),document.querySelector("#gridbar").hidden=!0,H=null,B&&B.done(),B=null,cancelAnimationFrame(T),T=0},async load(P){if(!v[P].children.length){let le=await t(P),re=P===L?null:await C;if(re){let de=le.children[0],me=de.geometry,k=new Ot;k.setAttribute("position",me.attributes.position),k.setAttribute("normal",me.attributes.normal),k.setIndex(re[P]),k.boundingSphere=me.boundingSphere,de.userData={outer:k,full:me}}v[P].children.length||(Be[P]&&I&&(Le[P]=performance.now()),Be[P]=!1,v[P].add(le),l.backing.then(de=>{let me=new pt(de,new Dt({color:3483680,roughness:.31}));me.position.copy(le.children[1].position),le.children[1].geometry.parameters.width<50&&(me.rotation.z=Math.PI/2),me.position.z=le.children[0].position.z+le.children[0].geometry.boundingBox.min.z-8.5,le.add(me),oe()}))}oe()},start(P,le,re=!1){r.invalidate?.(),I=!0,z=L=P,ne=performance.now(),Z=ne-(re?1550:le?1020:710*a()),B=H=null,Ae=v[P].children.length?null:{i:P,ready:!1,waited:!1},Qe=ae=null,Ye=!1,et=!le,N=null,Ke=0,ze=P,je.fill(ne),Je=!1,Le.fill(-1e5),ye=Ve=P,R=q=ce=Se=0,v.forEach((de,me)=>y[me]=[P===me?1:0,0]),$(),oe()},leave(){return new Promise(P=>{ae=null,H=null,Se=0,B={start:performance.now(),done:P},oe()})}}}window.startDiner=async function(i,e){let{frames:t,select:n,sound:s,colors:r,initial:o,getPage:a,getBase:l}=i,c=k=>document.querySelector(k),h=c("#scene"),d=c("#notes"),p=matchMedia("(prefers-reduced-motion:reduce)"),u=new nc({canvas:h,alpha:!0,antialias:!1});u.autoClear=!1,u.localClippingEnabled=!0;let g=u.getContext(),_=g.getExtension("WEBGL_debug_renderer_info"),m=_&&/swiftshader|llvmpipe|software/i.test(g.getParameter(_.UNMASKED_RENDERER_WEBGL)),f=new Pn(42,1,.1,80),v=new $n,[S,M]=[await Td(),bd()];M.mapping=Es,v.environment=M,v.environmentIntensity=.75,v.add(new Ys(16771534,15508600,.72));for(let[k,Y,ge,Ce,F]of[[-4,5,4,16770759,2.1],[4,1,3,16763286,1.2],[1,4,-3,16773839,3]]){let Te=new ws(Ce,F);Te.position.set(k,Y,ge),Te.intensity*=.44,v.add(Te)}let E=new ws(16749908,.31);E.position.set(-3,-1,1),v.add(E);let A=e.map(k=>{let Y=new Mi(k);return Y.colorSpace=kt,Y}),x=ud(v,t,A,i.lang()),C=[],O=0,I="",T=o(),L,z=0;async function R(k){return C[k]||(C[k]=fetch(String(k+1).padStart(2,"0")+".bin").then(Y=>{if(!Y.ok)throw Error("mesh");return Y.arrayBuffer()}).then(Y=>{x.parse(Y,k),x.recolor(k,r(k))}).catch(Y=>{throw C[k]=null,Y})),await C[k],x.exhibit(k)}let q=c(".stack"),H=t.map((k,Y)=>{let ge=document.createElement("button");return ge.ariaLabel=k.title,ge.tabIndex=Y===o()?0:-1,ge.onclick=Ce=>{if(i.overview()){s.click(),i.arrange(!1,Y);return}Y===o()?i.openFrame():D(Y)},q.append(ge),ge});function Z(){u.setPixelRatio(devicePixelRatio),u.setSize(innerWidth,innerHeight,!1),f.aspect=innerWidth/innerHeight}let ne=0,B=0,W=0,ee=0,pe=!1,_e=0,te=!1,{clamp:Me,lerp:be,smoothstep:xe}=on,ie=yd(x,i,j);Zh();let De=new URLSearchParams(location.search).get("quality"),Ne,we=0,ye=0,Ve=0,ce,Se=!1,Ee=!1,Ue=De==="cached";function Pe(){ce?.clear(),Se=!1,Ve=0}function je(k,Y,ge,Ce,F){let Te=f.aspect,Ge=!F||F.page==="files"?xe(k,.54,1)*(1-xe(k,2.73,3.05)):0;Se=Ue&&!F&&Ge===1&&(k>=1&&k<=2||k>=2.17&&k<=2.71),we=Ge;let ct=ie.update(k,ge,p.matches,Ce,F);if(Ne&&(Ne.root.visible=Ge>0),S.traverse(Ge),x.rig.visible=Ge<.999,!Ge)return ct;Ne||(Ne=Md(v,x,i,ie.backing,j,kh)),Ne.root.visible=!0;let qe=Te<1.25||!!F,tt=Ue?.72*Ge:p.matches?0:xe(k,1.04,1.47)*(1-xe(k,1.85,2))+.8*xe(k,2.18,2.38)*(1-xe(k,2.59,2.71)),gt=qe?Math.max(.97,.674/Te)-.035*tt:Math.max(.765,1.16/Te)-.043*tt,Et=qe?0:Math.min(.217,.36/Te);if(F)f.fov=2*Math.atan(Math.tan(f.fov*Math.PI/360)*(1+.22*Ge))*180/Math.PI,f.updateProjectionMatrix();else{let It=be(qr(Te),ac(Te,0),Ce);S.update(f,1,1,j,1,Et*Ge,be(It,gt,Ge)+.051*Math.sin(Math.PI*Ge),be(.012*Ce,qe?-.045:0,Ge))}f.position.x=5.9*Ge,f.updateMatrixWorld();let Ct=Ne.update(T,k,Y,p.matches,qe,!!F,ie.backTarget,Se,Ue&&!F?Ge:0);return ct||Ct}function Be(){we=0,S.traverse(0),x.rig.visible=!0,Ne&&(Ne.root.visible=!1)}let Le=new V;function Ye(k,Y,ge){we>.5&&Ne&&(k=Qe?Ne.keys:[...Ne.keys,...Ne.targets]);let Ce=1/0,F=0;for(let[Te,Ge,ct,qe]of k){Ge.getWorldPosition(Le);let tt=innerHeight/((6.4-Le.z)*2*Math.tan(f.fov*Math.PI/360));Le.project(f);let gt=Math.abs((Le.x+1)*innerWidth*.5-Y),Et=Math.abs((1-Le.y)*innerHeight*.5-ge),Ct=gt*gt+Et*Et;gt<Math.max(21,ct*tt)&&Et<Math.max(21,qe*tt)&&Ct<Ce&&(Ce=Ct,F=Te)}return F}let et=wd(M),N=Ud({gpu:u,env:M,cam:f,scene:v,m:x,film:S,fetchModel:R,getPosition:()=>1,game:ie,extraHit:Ye},q,H,(k,Y)=>{Y||s.click(),n(k)},p,P),Ke=null,ze=-1e3,Je=0,ae=0,Qe=!1,Ae=0,fe,b=-1;function y(){Qe&&!ae&&(ae=requestAnimationFrame($))}function $(k){if(ae=0,!Qe||!a())return;let Y=i.paperState(),ge={top:d.offsetTop,left:d.offsetLeft,width:d.offsetWidth},{page:Ce,progress:F,model:Te,inks:Ge}=Y,ct=Ke?Ke.start*(1-xe(k-Ke.time,0,285)):p.matches?1:xe(k-Ae,0,465);if(Ke&&ct<=0){let Mt=Ke.done;Ke=null,Mt();return}Y.arrive=p.matches?1:xe(k-ze,0,300);let qe=innerWidth,tt=innerHeight,gt=qe/tt,{side:Et,amount:Ct}=i.feed.view,It=Et?Math.max(.32*qe,ge.left-20):qe,qt=Et?tt:Math.max(.29*tt,ge.top-ge.width*.15);Y.amount=Ct;let Rt=xe(Ct,.65,.94),Ft=Et?(It/qe-1)/2*(1-Rt):0,$t=(1-qt/tt)/2*(1-Rt),Sn=be(Math.max(.69,.639*tt/qt,.52*tt/It),.84,Rt);S.update(f,1,1,y,1,be(fe.x,Ft,ct),be(fe.crop,Sn,ct),be(fe.y,$t,ct)),ie.before(k),x.update(1,k,0,0,!0),Ge&&x.recolor(T,Ge);let ln=je(F,k,.025,1,Y);if(Te!==b&&Ce==="about"){b=Te;let Mt=Je;R(Te).then(mn=>{Mt!==Je||Te!==b||(ie.set(Te,mn),ze=performance.now(),y())}).catch(console.error)}if(S.compose(u,f,v,Ct<.94),Ct>.025){let Mt=Et?Math.min(ge.width,qe-ge.left):ge.width;et(u,{...ge,width:Mt},d.scrollTop,ct)}d.style.setProperty("--feed",ct),d.style.setProperty("--advance",-d.scrollTop%22+"px"),window.landCabinet(),(Ke||ct<1||Y.arrive<1||ln||k<ee)&&y()}function U(k){if(!Qe||p.matches)return k();Ke||(Ke={done:k,time:performance.now(),start:Number(d.style.getPropertyValue("--feed"))}),y()}async function G(){if(Ke=null,ze=-1e3,!a()||!te||pe)return;let k=++Je;Qe||(Ae=performance.now()-(I==="detail"&&a()==="files"?500:0),fe={crop:2*Math.tan(f.fov*Math.PI/360),x:f.view?.enabled?-f.view.offsetX/f.aspect:0,y:f.view?.enabled?f.view.offsetY:0}),ce?.hide(),Qe=!0,L=null,N.stop(),ie.finishChange(),x.stop(),cancelAnimationFrame(z),z=0;let Y=await R(o());k!==Je||!a()||(T=o(),b=T,x.recolor(T,r(T)),x.show(T),ie.set(T,Y),a()==="casting"&&ie.loadCasting().then(y).catch(console.error),y())}function he(){Qe&&(Ke=null,Q=null,++Je,Qe=!1,cancelAnimationFrame(ae),ae=0,ie.endRead(),x.heightLimit.value=999)}function oe(k){if(we>.5&&k===4)return i.download();if(we>.5&&k===2||k===4||k===5)return i.back();if(k===2||k>=10)return i.paperKey(k);d.scrollBy({top:(k===1?-1:1)*d.clientHeight*.65,behavior:p.matches?"instant":"smooth"})}h.addEventListener("wheel",k=>{!Qe||k.ctrlKey||(k.preventDefault(),d.scrollTop+=k.deltaY*(k.deltaMode===1?18:1))},{passive:!1});let Q;h.addEventListener("pointerdown",k=>{if(!Qe||k.button!==0)return;let Y=x.keys.slice(1).map(Ce=>[Ce.id,Ce.hit,Ce.id===2?.31:.22,.2]);a()==="palette"&&Y.push(...ie.hitList().filter(([Ce])=>Ce>=10));let ge=i.feed.view.amount>=.82?0:Ye(Y,k.clientX,k.clientY);Q={id:ge,y:k.clientY,top:d.scrollTop},h.setPointerCapture(k.pointerId),ge&&x.keys[ge]&&(x.keys[ge].pressed=performance.now(),ee=performance.now()+350,y())}),h.addEventListener("pointermove",k=>{if(!Qe||!Q)return;let Y=Q.y-k.clientY;Math.abs(Y)>5&&(Q.id=0,d.scrollTop=Q.top+Y)}),h.addEventListener("pointerup",()=>{let k=Q?.id;Q=null,Qe&&k&&(s.click(),oe(k))}),h.addEventListener("pointercancel",()=>Q=null);function j(){if(Qe)return y();if(!(pe||a())){if(I==="gallery"){N.wake();return}te&&!z&&(z=requestAnimationFrame(ve))}}function ve(k){if(z=0,I!=="detail"||a()||pe||Qe)return;!Ue&&!Ee&&Ve&&we===1&&!document.hidden?(ye=k-Ve>45?ye+1:0,ye===4&&De!=="ultra"&&(S.reduceSamples(),Ue=!0)):ye=0;let Y=Me((k-W)/1e3,.001,.14);W=k;let ge=p.matches?1:xe(k-_e,0,460),Ce=ne<1&&B>=1||ne>2.73&&B<=2.73||ne>=.54&&ne<1&&B<.54||ne<=3.05&&ne>2.73&&B>3.05,F=L?38:Ce?5.6:11,Te=ne;ne=p.matches||Math.abs(B-ne)<.001?B:be(ne,B,1-Math.exp(-F*Y)),(Math.floor(Te)!==Math.floor(ne)||[3.43,3.685,3.94].some(tt=>Te<tt!=ne<tt))&&s.click(),i.report(ne);let Ge=f.aspect,ct=xe(ne,6.1,7);S.update(f,1,1,j,1,0,be(qr(Ge),ac(Ge,ct),ge),ge*(.012+.046*ct)),ie.before(k),x.update(1,k,0,0,!0);let qe=je(ne,k,Y,ge);if(Se&&Ne.shot)try{ce??=od(u,v,f,S),ce.paint(Ne.shot)}catch(tt){console.warn("Printer cache unavailable",tt),Ee=!0,Ue=!1,Pe(),je(ne,k,Y,ge),S.compose(u,f,v)}else ce?.hide(),S.compose(u,f,v);window.landCabinet(),Ve=we===1&&(ne!==B||qe)?k:0,(ne!==B||ge<1||qe||k<ee)&&j()}function D(k){I==="gallery"&&N.exchange(k)}function se(k){B=Me(k,0,7),j()}function P(k){if(a()||pe||!te)return;let Y=x.keys[k];if(Y&&(Y.pressed=performance.now(),ee=Y.pressed+320,j()),s.click(),we>.5&&Ne&&k>=30&&k<34)return se(Ne.seekSpool(k,ne));if(we>.5&&k===4)return i.download();if(k===7)return i.navigate("about");if(I==="gallery"){if(k===5)return i.navigate("all");if(k===6)return i.navigate("about");if(k===4)return i.download();if(k===2)return i.openFrame();D((o()+(k===1?-1:1)+15)%15);return}if(i.photoMode()){let[ge,Ce,F]=i.crop();if(k===1||k===3)return i.setCrop(ge+(k===1?-.15:.15),Ce,F);if(k===2||k===9)return i.upload();if(k===4||k===5)return i.navigate("color");if(k===8)return i.clearPhoto()}if(k===5){ie.pull(),B<.57?i.navigate("gallery"):se(B>=6.48?5:B>=2.35?1:0);return}if(k===8)return i.addInk();if(k===6){ie.dispense(),i.download(),j();return}if(k>=10){ie.finishChange(),ie.choose(k);return}if(k===2&&ne>=6.48)return i.download();if(k===2)return i.navigate(ie.drawer?"photo":"files");if(k===4){if(ne>=6.48)return i.navigate("gallery");se(ie.drawer?1:we>.5?3.06:ne<2.35?3:7);return}if(ie.drawer)ie.spin(Math.round(ie.choice)+(k===1?-1:1));else{let ge=[0,1,...t[T].levels.map((Ce,F)=>1+(F+1)/r(T).length),2,2.1,2.17,2.47,2.71,2.83,3.06,3.43,3.69,4,4.48,5,5.52,6,7];se(k===1?ge.findLast(Ce=>Ce<B-.015)??0:ge.find(Ce=>Ce>B+.015)??7)}}i.action=P;async function le(k){let Y=performance.now();for(;O===k;){let ge=await new Promise(requestAnimationFrame);if(O!==k)return;let Ce=1-xe(ge-Y,0,340),F=f.aspect,Te=xe(ne,6.1,7);if(S.update(f,1,1,j,1,0,be(qr(F),ac(F,Te),Ce),Ce*(.012+.046*Te)),ie.before(ge),x.update(1,ge,0,0,!0),je(ne*Ce,ge,.016,Ce),S.compose(u,f,v),!Ce)break}}async function re(k,Y,ge){he(),Pe();let Ce=++O;cancelAnimationFrame(z),z=0,L=null,pe=!0,ie.finishChange(),x.stop(),N.stop(),x.heightLimit.value=999;try{let F=!I&&k==="gallery"&&!a()&&!i.overview(),Te=F?null:await R(Y);if(Ce!==O||I==="detail"&&ge==="detail"&&k==="gallery"&&Y===T&&!p.matches&&(await le(Ce),Ce!==O)||(Be(),Z(),T=Y,t.forEach((Ge,ct)=>x.recolor(ct,r(ct))),F||x.show(Y),x.tint(0),x.disc.visible=!F,ie.gallery(),k==="detail"&&I==="gallery"&&ge==="gallery"&&(N.start(Y,!0,!0),await N.leave(),Ce!==O)))return;if(I=k,te=!0,pe=!1,I==="gallery"){if(!F&&(await N.load(Y),Ce!==O))return;i.restoreCaption(),N.start(Y,ge!=="detail",!ge||ge==="gallery"),a()&&G(),i.overview()&&N.arrange(!0,Y);let Ge=t.map((qe,tt)=>(Y+(tt%2?(tt+1)/2:-tt/2)+15)%15);{let qe=[Y,(Y+1)%15,(Y+2)%15,(Y+3)%15,(Y+5)%15,(Y+6)%15];Ge.splice(0,15,...new Set([...qe,...Ge]))}async function ct(){for(;Ge.length&&Ce===O;){let qe=Ge.shift();try{await N.load(qe)}catch(tt){if(F&&qe===Y&&Ce===O)throw tt}}}await Promise.all([ct(),ct(),ct()]);return}ne=B=i.position(),ie.set(Y,Te),W=performance.now(),_e=W,await ie.backing,Ce===O&&(a()?G():j())}catch(F){console.error(F),i.fail()}}function de(){let k=Qe;if(he(),k&&I==="detail"&&l()==="detail"&&T===o()){t.forEach((Y,ge)=>x.recolor(ge,r(ge))),ne=B=i.position(),W=performance.now(),_e=W-500,R(T).then(Y=>{!Qe&&I==="detail"&&(ie.set(T,Y),j())});return}if(k){re(l(),o(),"");return}t.forEach((Y,ge)=>x.recolor(ge,r(ge))),x.translate(i.lang()),j()}h.onpointerleave=()=>ie.hover(-1),h.onpointerdown=k=>{if(ie.hover(-1),L||k.button!==0||I!=="detail"||a()||pe)return;let Y=x.keys.slice(1).map(Ce=>[Ce.id,Ce.hit,Ce.id===2?.31:.222,.191]),ge=Ye([...Y,...ie.hitList()],k.clientX,k.clientY);L={pointer:k.pointerId,x:k.clientX,y:k.clientY,id:ge,crop:i.crop(),start:ne,spin:ie.choice,angle:ie.angle},h.setPointerCapture(k.pointerId),B=ne,ge===5&&ie.pull(),x.keys[ge]&&ge&&(x.keys[ge].held=!0,j())},h.onpointermove=k=>{let Y=L;if(!Y&&k.pointerType==="mouse"&&I==="detail"&&!pe&&!Qe){let F=Ye(ie.hitList(),k.clientX,k.clientY);h.style.cursor=F?"pointer":"grab",ie.hover(F>=100?F-100:-1)}if(!Y||k.pointerId!==Y.pointer)return;let ge=k.clientX-Y.x,Ce=Y.y-k.clientY;if(!Y.axis&&Math.hypot(ge,Ce)>6&&(Y.axis=Math.abs(ge)>Math.abs(Ce)?"x":"y"),!!Y.axis){if(x.keys[Y.id]&&(x.keys[Y.id].held=!1),i.photoMode()){let[F,Te,Ge]=Y.crop;return i.setCrop(F,Te-ge/95,Ge+Ce/95)}Y.axis==="y"&&Y.id===5||(Y.axis==="y"?se(Y.start+Ce/Me(innerHeight*.29,128,270)):ie.drawer&&Y.id>=100?ie.spin(Y.spin-ge/Math.min(102,innerWidth*.14)):ie.turn(Y.angle+ge*.009))}};function me(k){if(!L||k.pointerId!==L.pointer)return;let Y=L;L=null,x.keys[Y.id]&&(x.keys[Y.id].held=!1),(!Y.axis||Y.id===5)&&Y.id&&k.type==="pointerup"&&P(Y.id),Y.axis==="x"&&(ie.spin(Math.round(ie.choice)),ie.turn(0)),Y.axis==="y"&&Math.abs(Math.round(B)-B)<.065&&se(Math.round(B)),j()}return h.onpointerup=h.onpointercancel=h.onlostpointercapture=me,h.addEventListener("wheel",k=>{if(!(k.ctrlKey||a()||I!=="detail")){if(k.preventDefault(),i.photoMode()){let[Y,ge,Ce]=i.crop();return i.setCrop(Y-k.deltaY*.002,ge,Ce)}if(ie.hover(-1),ie.drawer&&Math.abs(k.deltaX)>Math.abs(k.deltaY)){ie.spin(ie.choice+k.deltaX/92);return}se(B+Me(k.deltaY*(k.deltaMode===1?17:k.deltaMode===2?innerHeight:1)/Me(innerHeight*.57,320,610),-.32,.32))}},{passive:!1}),window.addEventListener("resize",()=>{Pe(),Z(),j()}),h.addEventListener("webglcontextlost",i.fail),l()==="gallery"&&!a()&&!i.overview()?R(T).catch(()=>{}):(await R(T),x.show(T)),Z(),{refreshInks:ie.refreshInks,read:G,retractPaper:U,refreshPaper:y,isReading:()=>Qe,place:re,action:P,resume:de,arrange:N.arrange,get columns(){return N.columns},resetView(){B=ne=0,ie.turn(0),j()},translate:x.translate,paint:y,light(k){S.invalidate?.(),E.color.set(k),j()},photos(k){A.forEach((Y,ge)=>{Y.image=k[ge],Y.needsUpdate=!0}),j()}}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
