(()=>{var Hu=0,nh=1,Vu=2;var Vo=1,Wu=2,Xr=3,Fs=0,Hn=1,Zn=2,ar=0,qr=1,ai=2,ih=3,sh=4,Xu=5;var lr=100,qu=101,Yu=102,Zu=103,Ju=104,Ku=200,$u=201,Qu=202,ju=203,rh=204,oh=205,ef=206,tf=207,nf=208,sf=209,rf=210,of=211,af=212,lf=213,cf=214,Fa=0,Ba=1,za=2,Pr=3,ka=4,Ga=5,Ha=6,Va=7,ah=0,hf=1,uf=2,zi=0,lh=1,ch=2,hh=3,uh=4,fh=5,dh=6,ph=7;var mh=300,cr=301,Yr=302,Bs=303,_l=304,Wa=1e3,Oi=1001,Xa=1002,An=1003,ff=1004;var Wo=1005;var kn=1006,vl=1007;var li=1008;var Jn=1009,gh=1010,xh=1011,Zr=1012,yl=1013,wi=1014,Ai=1015,ci=1016,Ml=1017,Sl=1018,hr=1020,_h=35902,vh=35899,yh=1021,Mh=1022,hi=1023,ns=1026,ls=1027,Sh=1028,bl=1029,zs=1030,Tl=1031;var wl=1033,Xo=33776,qo=33777,Yo=33778,Zo=33779,Al=35840,El=35841,Cl=35842,Rl=35843,Il=36196,Pl=37492,Ll=37496,Dl=37488,Nl=37489,Jo=37490,Ul=37491,Ol=37808,Fl=37809,Bl=37810,zl=37811,kl=37812,Gl=37813,Hl=37814,Vl=37815,Wl=37816,Xl=37817,ql=37818,Yl=37819,Zl=37820,Jl=37821,Kl=36492,$l=36494,Ql=36495,jl=36283,ec=36284,Ko=36285,tc=36286;var go=2300,qa=2301,Na=2302,Xc=2303,qc=2400,Yc=2401,Zc=2402;var df=3200;var nc=0,pf=1,cs="",Zt="srgb",xo="srgb-linear",_o="linear",Ut="srgb";var Ua=7680;var mf=519,gf=512,xf=513,_f=514,bh=515,vf=516,yf=517,Th=518,wh=519,Ah=35044,$o=35048;var Eh="300 es",pi=2e3,Lr=2001;function Xd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function qd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mf(){let i=Dr("canvas");return i.style.display="block",i}var ou={},Nr=null;function vo(...i){let e="THREE."+i.shift();Nr?Nr("log",e,...i):console.log(e,...i)}function Sf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ot(...i){i=Sf(i);let e="THREE."+i.shift();if(Nr)Nr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ut(...i){i=Sf(i);let e="THREE."+i.shift();if(Nr)Nr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Qs(...i){let e=i.join(" ");e in ou||(ou[e]=!0,ot(...i))}function bf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Tf={[Fa]:Fa,[za]:Ha,[ka]:ka,[Pr]:Ga,[Ba]:Ba,[Ha]:za,[Va]:Va,[Ga]:Pr},Bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],au=1234567,uo=Math.PI/180,Ur=180/Math.PI;function hs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function gt(i,e,t){return Math.max(e,Math.min(t,i))}function Ch(i,e){return(i%e+e)%e}function Yd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Zd(i,e,t){return i!==e?(t-i)/(e-i):0}function fo(i,e,t){return(1-t)*i+t*e}function Jd(i,e,t,n){return fo(i,e,1-Math.exp(-t*n))}function Kd(i,e=1){return e-Math.abs(Ch(i,e*2)-e)}function $d(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Qd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function jd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ep(i,e){return i+Math.random()*(e-i)}function tp(i){return i*(.5-Math.random())}function np(i){i!==void 0&&(au=i);let e=au+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ip(i){return i*uo}function sp(i){return i*Ur}function rp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function op(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Rh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ap(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),p=o((e-n)/2),u=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*f,l*p,a*c);break;case"YZY":i.set(l*p,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*p,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*u,a*c);break;case"YXY":i.set(l*u,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*u,a*h,a*c);break;default:ot("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ic(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ih(i,e){if(e.constructor===Float32Array)return i;let t=ic(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ph(i,e){if(e.constructor===Float32Array)return i;let t=ic(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var nn={DEG2RAD:uo,RAD2DEG:Ur,generateUUID:hs,clamp:gt,euclideanModulo:Ch,mapLinear:Yd,inverseLerp:Zd,lerp:fo,damp:Jd,pingpong:Kd,smoothstep:$d,smootherstep:Qd,randInt:jd,randFloat:ep,randFloatSpread:tp,seededRandom:np,degToRad:ip,radToDeg:sp,isPowerOfTwo:rp,ceilPowerOfTwo:op,floorPowerOfTwo:Rh,setQuaternionFromProperEuler:ap,normalize:Ph,denormalize:Ih},Ne=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],p=r[o+0],u=r[o+1],g=r[o+2],v=r[o+3];if(f!==v||l!==p||c!==u||h!==g){let m=l*p+c*u+h*g+f*v;m<0&&(p=-p,u=-u,g=-g,v=-v,m=-m);let d=1-a;if(m<.9995){let y=Math.acos(m),b=Math.sin(y);d=Math.sin(d*y)/b,a=Math.sin(a*y)/b,l=l*d+p*a,c=c*d+u*a,h=h*d+g*a,f=f*d+v*a}else{l=l*d+p*a,c=c*d+u*a,h=h*d+g*a,f=f*d+v*a;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],p=r[o+1],u=r[o+2],g=r[o+3];return e[t]=a*g+h*f+l*u-c*p,e[t+1]=l*g+h*p+c*f-a*u,e[t+2]=c*g+h*u+a*p-l*f,e[t+3]=h*g-a*f-l*p-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),p=l(n/2),u=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*h*f+c*u*g,this._y=c*u*f-p*h*g,this._z=c*h*g+p*u*f,this._w=c*h*f-p*u*g;break;case"YXZ":this._x=p*h*f+c*u*g,this._y=c*u*f-p*h*g,this._z=c*h*g-p*u*f,this._w=c*h*f+p*u*g;break;case"ZXY":this._x=p*h*f-c*u*g,this._y=c*u*f+p*h*g,this._z=c*h*g+p*u*f,this._w=c*h*f-p*u*g;break;case"ZYX":this._x=p*h*f-c*u*g,this._y=c*u*f+p*h*g,this._z=c*h*g-p*u*f,this._w=c*h*f+p*u*g;break;case"YZX":this._x=p*h*f+c*u*g,this._y=c*u*f+p*h*g,this._z=c*h*g-p*u*f,this._w=c*h*f-p*u*g;break;case"XZY":this._x=p*h*f-c*u*g,this._y=c*u*f-p*h*g,this._z=c*h*g+p*u*f,this._w=c*h*f+p*u*g;break;default:ot("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],p=n+a+f;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Mc.copy(this).projectOnVector(e),this.sub(Mc)}reflect(e){return this.sub(Mc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mc=new V,lu=new Yn,ft=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],p=n[2],u=n[5],g=n[8],v=s[0],m=s[3],d=s[6],y=s[1],b=s[4],M=s[7],C=s[2],E=s[5],x=s[8];return r[0]=o*v+a*y+l*C,r[3]=o*m+a*b+l*E,r[6]=o*d+a*M+l*x,r[1]=c*v+h*y+f*C,r[4]=c*m+h*b+f*E,r[7]=c*d+h*M+f*x,r[2]=p*v+u*y+g*C,r[5]=p*m+u*b+g*E,r[8]=p*d+u*M+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,p=a*l-h*r,u=c*r-o*l,g=t*f+n*p+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=f*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=p*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=u*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Qs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sc.makeScale(e,t)),this}rotate(e){return Qs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sc.makeRotation(-e)),this}translate(e,t){return Qs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sc=new ft,cu=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hu=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lp(){let i={enabled:!0,workingColorSpace:xo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ut&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ut&&(s.r=Ir(s.r),s.g=Ir(s.g),s.b=Ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cs?_o:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xo]:{primaries:e,whitePoint:n,transfer:_o,toXYZ:cu,fromXYZ:hu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:n,transfer:Ut,toXYZ:cu,fromXYZ:hu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),i}var wt=lp();function ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gr,Ya=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gr===void 0&&(gr=Dr("canvas")),gr.width=e.width,gr.height=e.height;let s=gr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=gr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Dr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ts(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ts(t[n]/255)*255):t[n]=ts(t[n]);return{data:t,width:e.width,height:e.height}}else return ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cp=0,Or=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(bc(s[o].image)):r.push(bc(s[o]))}else r=bc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function bc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ya.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ot("Texture: Unable to serialize Texture."),{})}var hp=0,Tc=new V,Un=class i extends Bi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Oi,s=Oi,r=kn,o=li,a=hi,l=Jn,c=i.DEFAULT_ANISOTROPY,h=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=hs(),this.name="",this.source=new Or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tc).x}get height(){return this.source.getSize(Tc).y}get depth(){return this.source.getSize(Tc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ot(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ot(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wa:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case Xa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wa:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case Xa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=mh;Un.DEFAULT_ANISOTROPY=1;var kt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],p=l[1],u=l[5],g=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,M=(u+1)/2,C=(d+1)/2,E=(h+p)/4,x=(f+v)/4,A=(g+m)/4;return b>M&&b>C?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=E/n,r=x/n):M>C?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=A/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=x/r,s=A/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-v)/y,this.z=(p-h)/y,this.w=Math.acos((c+u+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Za=class extends Bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Un({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Or(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends Za{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},yo=class extends Un{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ja=class extends Un{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Jt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,f,p,u,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,f,p,u,g,v,m)}set(e,t,n,s,r,o,a,l,c,h,f,p,u,g,v,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=p,d[3]=u,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/xr.setFromMatrixColumn(e,0).length(),r=1/xr.setFromMatrixColumn(e,1).length(),o=1/xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let p=o*h,u=o*f,g=a*h,v=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=u+g*c,t[5]=p-v*c,t[9]=-a*l,t[2]=v-p*c,t[6]=g+u*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*h,u=l*f,g=c*h,v=c*f;t[0]=p+v*a,t[4]=g*a-u,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=u*a-g,t[6]=v+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*h,u=l*f,g=c*h,v=c*f;t[0]=p-v*a,t[4]=-o*f,t[8]=g+u*a,t[1]=u+g*a,t[5]=o*h,t[9]=v-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*h,u=o*f,g=a*h,v=a*f;t[0]=l*h,t[4]=g*c-u,t[8]=p*c+v,t[1]=l*f,t[5]=v*c+p,t[9]=u*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,u=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=v-p*f,t[8]=g*f+u,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=u*f+g,t[10]=p-v*f}else if(e.order==="XZY"){let p=o*l,u=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=p*f+v,t[5]=o*h,t[9]=u*f-g,t[2]=g*f-u,t[6]=a*h,t[10]=v*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(up,e,fp)}lookAt(e,t,n){let s=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),vs.crossVectors(n,ti),vs.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),vs.crossVectors(n,ti)),vs.normalize(),ha.crossVectors(ti,vs),s[0]=vs.x,s[4]=ha.x,s[8]=ti.x,s[1]=vs.y,s[5]=ha.y,s[9]=ti.y,s[2]=vs.z,s[6]=ha.z,s[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],p=n[9],u=n[13],g=n[2],v=n[6],m=n[10],d=n[14],y=n[3],b=n[7],M=n[11],C=n[15],E=s[0],x=s[4],A=s[8],N=s[12],I=s[1],R=s[5],U=s[9],Z=s[13],S=s[2],W=s[6],F=s[10],H=s[14],ie=s[3],G=s[7],Q=s[11],ee=s[15];return r[0]=o*E+a*I+l*S+c*ie,r[4]=o*x+a*R+l*W+c*G,r[8]=o*A+a*U+l*F+c*Q,r[12]=o*N+a*Z+l*H+c*ee,r[1]=h*E+f*I+p*S+u*ie,r[5]=h*x+f*R+p*W+u*G,r[9]=h*A+f*U+p*F+u*Q,r[13]=h*N+f*Z+p*H+u*ee,r[2]=g*E+v*I+m*S+d*ie,r[6]=g*x+v*R+m*W+d*G,r[10]=g*A+v*U+m*F+d*Q,r[14]=g*N+v*Z+m*H+d*ee,r[3]=y*E+b*I+M*S+C*ie,r[7]=y*x+b*R+M*W+C*G,r[11]=y*A+b*U+M*F+C*Q,r[15]=y*N+b*Z+M*H+C*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],p=e[10],u=e[14],g=e[3],v=e[7],m=e[11],d=e[15],y=l*u-c*p,b=a*u-c*f,M=a*p-l*f,C=o*u-c*h,E=o*p-l*h,x=o*f-a*h;return t*(v*y-m*b+d*M)-n*(g*y-m*C+d*E)+s*(g*b-v*C+d*x)-r*(g*M-v*E+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],p=e[10],u=e[11],g=e[12],v=e[13],m=e[14],d=e[15],y=t*a-n*o,b=t*l-s*o,M=t*c-r*o,C=n*l-s*a,E=n*c-r*a,x=s*c-r*l,A=h*v-f*g,N=h*m-p*g,I=h*d-u*g,R=f*m-p*v,U=f*d-u*v,Z=p*d-u*m,S=y*Z-b*U+M*R+C*I-E*N+x*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/S;return e[0]=(a*Z-l*U+c*R)*W,e[1]=(s*U-n*Z-r*R)*W,e[2]=(v*x-m*E+d*C)*W,e[3]=(p*E-f*x-u*C)*W,e[4]=(l*I-o*Z-c*N)*W,e[5]=(t*Z-s*I+r*N)*W,e[6]=(m*M-g*x-d*b)*W,e[7]=(h*x-p*M+u*b)*W,e[8]=(o*U-a*I+c*A)*W,e[9]=(n*I-t*U-r*A)*W,e[10]=(g*E-v*M+d*y)*W,e[11]=(f*M-h*E-u*y)*W,e[12]=(a*N-o*R-l*A)*W,e[13]=(t*R-n*N+s*A)*W,e[14]=(v*b-g*C-m*y)*W,e[15]=(h*C-f*b+p*y)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,p=r*c,u=r*h,g=r*f,v=o*h,m=o*f,d=a*f,y=l*c,b=l*h,M=l*f,C=n.x,E=n.y,x=n.z;return s[0]=(1-(v+d))*C,s[1]=(u+M)*C,s[2]=(g-b)*C,s[3]=0,s[4]=(u-M)*E,s[5]=(1-(p+d))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(g+b)*x,s[9]=(m-y)*x,s[10]=(1-(p+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=xr.set(s[0],s[1],s[2]).length(),a=xr.set(s[4],s[5],s[6]).length(),l=xr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),yi.copy(this);let c=1/o,h=1/a,f=1/l;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=h,yi.elements[5]*=h,yi.elements[6]*=h,yi.elements[8]*=f,yi.elements[9]*=f,yi.elements[10]*=f,t.setFromRotationMatrix(yi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=pi,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),p=(t+e)/(t-e),u=(n+s)/(n-s),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===pi)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Lr)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=pi,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),p=-(t+e)/(t-e),u=-(n+s)/(n-s),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===pi)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===Lr)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xr=new V,yi=new Jt,up=new V(0,0,0),fp=new V(1,1,1),vs=new V,ha=new V,ti=new V,uu=new Jt,fu=new Yn,bi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],p=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(gt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-gt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fu.setFromEuler(this),this.setFromQuaternion(fu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bi.DEFAULT_ORDER="XYZ";var Mo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dp=0,du=new V,_r=new Yn,Ji=new Jt,ua=new V,ro=new V,pp=new V,mp=new Yn,pu=new V(1,0,0),mu=new V(0,1,0),gu=new V(0,0,1),xu={type:"added"},gp={type:"removed"},vr={type:"childadded",child:null},wc={type:"childremoved",child:null},In=class i extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new bi,n=new Yn,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new ft}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.multiply(_r),this}rotateOnWorldAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.premultiply(_r),this}rotateX(e){return this.rotateOnAxis(pu,e)}rotateY(e){return this.rotateOnAxis(mu,e)}rotateZ(e){return this.rotateOnAxis(gu,e)}translateOnAxis(e,t){return du.copy(e).applyQuaternion(this.quaternion),this.position.add(du.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pu,e)}translateY(e){return this.translateOnAxis(mu,e)}translateZ(e){return this.translateOnAxis(gu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ua.copy(e):ua.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(ro,ua,this.up):Ji.lookAt(ua,ro,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),_r.setFromRotationMatrix(Ji),this.quaternion.premultiply(_r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xu),vr.child=e,this.dispatchEvent(vr),vr.child=null):ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gp),wc.child=e,this.dispatchEvent(wc),wc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xu),vr.child=e,this.dispatchEvent(vr),vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,e,pp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,mp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),p=o(e.skeletons),u=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};In.DEFAULT_UP=new V(0,1,0);In.DEFAULT_MATRIX_AUTO_UPDATE=!0;In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var on=class extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}},xp={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new on,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new on,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new on,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),u=.02,g=.005;c.inputState.pinching&&p>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new on;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ys={h:0,s:0,l:0},fa={h:0,s:0,l:0};function Ac(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var st=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=wt.workingColorSpace){if(e=Ch(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ac(o,r,e+1/3),this.g=Ac(o,r,e),this.b=Ac(o,r,e-1/3)}return wt.colorSpaceToWorking(this,s),this}setStyle(e,t=Zt){function n(r){r!==void 0&&parseFloat(r)<1&&ot("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ot("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ot("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let n=wf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ot("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}copyLinearToSRGB(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return wt.workingToColorSpace(Dn.copy(this),e),Math.round(gt(Dn.r*255,0,255))*65536+Math.round(gt(Dn.g*255,0,255))*256+Math.round(gt(Dn.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(Dn.copy(this),t);let n=Dn.r,s=Dn.g,r=Dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=Zt){wt.workingToColorSpace(Dn.copy(this),e);let t=Dn.r,n=Dn.g,s=Dn.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ys),this.setHSL(ys.h+e,ys.s+t,ys.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ys),e.getHSL(fa);let n=fo(ys.h,fa.h,t),s=fo(ys.s,fa.s,t),r=fo(ys.l,fa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new st;st.NAMES=wf;var ii=class extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Mi=new V,Ki=new V,Ec=new V,$i=new V,yr=new V,Mr=new V,_u=new V,Cc=new V,Rc=new V,Ic=new V,Pc=new kt,Lc=new kt,Dc=new kt,Ts=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Mi.subVectors(e,t),s.cross(Mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Mi.subVectors(s,t),Ki.subVectors(n,t),Ec.subVectors(e,t);let o=Mi.dot(Mi),a=Mi.dot(Ki),l=Mi.dot(Ec),c=Ki.dot(Ki),h=Ki.dot(Ec),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,u=(c*l-a*h)*p,g=(o*h-a*l)*p;return r.set(1-u-g,g,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$i.x),l.addScaledVector(o,$i.y),l.addScaledVector(a,$i.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Pc.setScalar(0),Lc.setScalar(0),Dc.setScalar(0),Pc.fromBufferAttribute(e,t),Lc.fromBufferAttribute(e,n),Dc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Pc,r.x),o.addScaledVector(Lc,r.y),o.addScaledVector(Dc,r.z),o}static isFrontFacing(e,t,n,s){return Mi.subVectors(n,t),Ki.subVectors(e,t),Mi.cross(Ki).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),Mi.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;yr.subVectors(s,n),Mr.subVectors(r,n),Cc.subVectors(e,n);let l=yr.dot(Cc),c=Mr.dot(Cc);if(l<=0&&c<=0)return t.copy(n);Rc.subVectors(e,s);let h=yr.dot(Rc),f=Mr.dot(Rc);if(h>=0&&f<=h)return t.copy(s);let p=l*f-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(yr,o);Ic.subVectors(e,r);let u=yr.dot(Ic),g=Mr.dot(Ic);if(g>=0&&u<=g)return t.copy(r);let v=u*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Mr,a);let m=h*g-u*f;if(m<=0&&f-h>=0&&u-g>=0)return _u.subVectors(r,s),a=(f-h)/(f-h+(u-g)),t.copy(s).addScaledVector(_u,a);let d=1/(m+v+p);return o=v*d,a=p*d,t.copy(n).addScaledVector(yr,o).addScaledVector(Mr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ws=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Si):Si.fromBufferAttribute(r,o),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),da.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),da.copy(n.boundingBox)),da.applyMatrix4(e.matrixWorld),this.union(da)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(oo),pa.subVectors(this.max,oo),Sr.subVectors(e.a,oo),br.subVectors(e.b,oo),Tr.subVectors(e.c,oo),Ms.subVectors(br,Sr),Ss.subVectors(Tr,br),Zs.subVectors(Sr,Tr);let t=[0,-Ms.z,Ms.y,0,-Ss.z,Ss.y,0,-Zs.z,Zs.y,Ms.z,0,-Ms.x,Ss.z,0,-Ss.x,Zs.z,0,-Zs.x,-Ms.y,Ms.x,0,-Ss.y,Ss.x,0,-Zs.y,Zs.x,0];return!Nc(t,Sr,br,Tr,pa)||(t=[1,0,0,0,1,0,0,0,1],!Nc(t,Sr,br,Tr,pa))?!1:(ma.crossVectors(Ms,Ss),t=[ma.x,ma.y,ma.z],Nc(t,Sr,br,Tr,pa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qi=[new V,new V,new V,new V,new V,new V,new V,new V],Si=new V,da=new ws,Sr=new V,br=new V,Tr=new V,Ms=new V,Ss=new V,Zs=new V,oo=new V,pa=new V,ma=new V,Js=new V;function Nc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Js.fromArray(i,r);let a=s.x*Math.abs(Js.x)+s.y*Math.abs(Js.y)+s.z*Math.abs(Js.z),l=e.dot(Js),c=t.dot(Js),h=n.dot(Js);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var es=_p();function _p(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function vp(i){Math.abs(i)>65504&&ot("DataUtils.toHalfFloat(): Value out of range."),i=gt(i,-65504,65504),es.floatView[0]=i;let e=es.uint32View[0],t=e>>23&511;return es.baseTable[t]+((e&8388607)>>es.shiftTable[t])}function yp(i){let e=i>>10;return es.uint32View[0]=es.mantissaTable[es.offsetTable[e]+(i&1023)]+es.exponentTable[e],es.floatView[0]}var So=class{static toHalfFloat(e){return vp(e)}static fromHalfFloat(e){return yp(e)}},gn=new V,ga=new Ne,Mp=0,Xt=class extends Bi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ah,this.updateRanges=[],this.gpuType=Ai,this.version=0,this._normalizationScale=e!==void 0?ic(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ga.fromBufferAttribute(this,t),ga.applyMatrix3(e),this.setXY(t,ga.x,ga.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix3(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ih(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ph(e,this.array)}};var bo=class extends Xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var To=class extends Xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var bt=class extends Xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sp=new ws,ao=new V,Uc=new V,js=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Sp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ao.subVectors(e,this.center);let t=ao.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ao,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ao.copy(e.center).add(Uc)),this.expandByPoint(ao.copy(e.center).sub(Uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bp=0,di=new Jt,Oc=new In,wr=new V,ni=new ws,lo=new ws,wn=new V,Lt=class i extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xd(e)?To:bo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ft().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,t,n){return di.makeTranslation(e,t,n),this.applyMatrix4(di),this}scale(e,t,n){return di.makeScale(e,t,n),this.applyMatrix4(di),this}lookAt(e){return Oc.lookAt(e),Oc.updateMatrix(),this.applyMatrix4(Oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new bt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ws);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new js);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];lo.setFromBufferAttribute(a),this.morphTargetsRelative?(wn.addVectors(ni.min,lo.min),ni.expandByPoint(wn),wn.addVectors(ni.max,lo.max),ni.expandByPoint(wn)):(ni.expandByPoint(lo.min),ni.expandByPoint(lo.max))}ni.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)wn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(wn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)wn.fromBufferAttribute(a,c),l&&(wr.fromBufferAttribute(e,c),wn.add(wr)),s=Math.max(s,n.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Xt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)a[N]=new V,l[N]=new V;let h=new V,f=new V,p=new V,u=new Ne,g=new Ne,v=new Ne,m=new V,d=new V;function y(N,I,R){c[N]=c[I]=c[R]=1,h.fromBufferAttribute(n,N),f.fromBufferAttribute(n,I),p.fromBufferAttribute(n,R),u.fromBufferAttribute(r,N),g.fromBufferAttribute(r,I),v.fromBufferAttribute(r,R),f.sub(h),p.sub(h),g.sub(u),v.sub(u);let U=1/(g.x*v.y-v.x*g.y);isFinite(U)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(p,-g.y).multiplyScalar(U),d.copy(p).multiplyScalar(g.x).addScaledVector(f,-v.x).multiplyScalar(U),a[N].add(m),a[I].add(m),a[R].add(m),l[N].add(d),l[I].add(d),l[R].add(d))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let N=0,I=b.length;N<I;++N){let R=b[N],U=R.start,Z=R.count;for(let S=U,W=U+Z;S<W;S+=3)y(e.getX(S+0),e.getX(S+1),e.getX(S+2))}let M=new V,C=new V,E=new V,x=new V;function A(N){E.fromBufferAttribute(s,N),x.copy(E);let I=a[N];M.copy(I),M.sub(E.multiplyScalar(E.dot(I))).normalize(),C.crossVectors(x,I);let U=C.dot(l[N])<0?-1:1;o.setXYZW(N,M.x,M.y,M.z,U)}for(let N=0,I=n.count;N<I;++N)c[N]&&A(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,f=new V;if(e)for(let p=0,u=e.count;p<u;p+=3){let g=e.getX(p+0),v=e.getX(p+1),m=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,u=t.count;p<u;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,p=new c.constructor(l.length*h),u=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?u=l[v]*a.data.stride+a.offset:u=l[v]*h;for(let d=0;d<h;d++)p[g++]=c[u++]}return new Xt(p,h,f)}if(this.index===null)return ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let p=c[h],u=e(p,n);l.push(u)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){let u=c[f];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let p=0,u=f.length;p<u;p++)h.push(f[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},er=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ah,this.updateRanges=[],this.version=0,this.uuid=hs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function vu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=hs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Bn=new V,As=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ic(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){vo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){vo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ih(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ph(e,this.data.array)}},Fc=new V,Tp=new V,wp=new ft,zn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Fc.subVectors(n,t).cross(Tp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Fc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wp.getNormalMatrix(e),s=this.coplanarPoint(Fc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ap=0,is=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=qr,this.side=Fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rh,this.blendDst=oh,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ua,this.stencilZFail=Ua,this.stencilZPass=Ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ot(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ot(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new st().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new zn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ne().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ji=new V,Bc=new V,xa=new V,_a=new V,wo=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,t),ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Bc.copy(e).add(t).multiplyScalar(.5),xa.copy(t).sub(e).normalize(),_a.copy(this.origin).sub(Bc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(xa),a=_a.dot(this.direction),l=-_a.dot(xa),c=_a.lengthSq(),h=Math.abs(1-o*o),f,p,u,g;if(h>0)if(f=o*l-a,p=o*a-l,g=r*h,f>=0)if(p>=-g)if(p<=g){let v=1/h;f*=v,p*=v,u=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*l)+c;else p<=-g?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c):p<=g?(f=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Bc).addScaledVector(xa,p),u}intersectSphere(e,t){if(e.radius<0)return null;ji.subVectors(e.center,this.origin);let n=ji.dot(this.direction),s=ji.dot(ji)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(a=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=e.x-o.x,p=e.y-o.y,u=e.z-o.z,g=t.x-o.x,v=t.y-o.y,m=t.z-o.z,d=n.x-o.x,y=n.y-o.y,b=n.z-o.z,M=Math.abs(l),C=Math.abs(c),E=Math.abs(h),x,A,N,I,R,U,Z,S,W,F,H,ie;if(M>=C&&M>=E?(N=l,U=f,W=g,ie=d,l>=0?(x=c,A=h,I=p,R=u,Z=v,S=m,F=y,H=b):(x=h,A=c,I=u,R=p,Z=m,S=v,F=b,H=y)):C>=E?(N=c,U=p,W=v,ie=y,c>=0?(x=h,A=l,I=u,R=f,Z=m,S=g,F=b,H=d):(x=l,A=h,I=f,R=u,Z=g,S=m,F=d,H=b)):(N=h,U=u,W=m,ie=b,h>=0?(x=l,A=c,I=f,R=p,Z=g,S=v,F=d,H=y):(x=c,A=l,I=p,R=f,Z=v,S=g,F=y,H=d)),N===0)return null;let G=x/N,Q=A/N,ee=1/N,ge=I-G*U,Se=R-Q*U,j=Z-G*W,pe=S-Q*W,ye=F-G*ie,ue=H-Q*ie,te=ye*pe-ue*j,Ie=ge*ue-Se*ye,Ae=j*Se-pe*ge;if(s){if(te<0||Ie<0||Ae<0)return null}else if((te<0||Ie<0||Ae<0)&&(te>0||Ie>0||Ae>0))return null;let _e=te+Ie+Ae;if(_e===0)return null;let me=ee*(te*U+Ie*W+Ae*ie);return(_e>0?me<0:me>0)?null:this.at(me/_e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sn=class extends is{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yu=new Jt,Ks=new wo,va=new js,Mu=new V,ya=new V,Ma=new V,Sa=new V,zc=new V,ba=new V,Su=new V,Ta=new V,pt=class extends In{constructor(e=new Lt,t=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ba.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(zc.fromBufferAttribute(f,e),o?ba.addScaledVector(zc,h):ba.addScaledVector(zc.sub(t),h))}t.add(ba)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(r),Ks.copy(e.ray).recast(e.near),!(va.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(va,Mu)===null||Ks.origin.distanceToSquared(Mu)>(e.far-e.near)**2))&&(yu.copy(r).invert(),Ks.copy(e.ray).applyMatrix4(yu),!(n.boundingBox!==null&&Ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ks)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){let m=p[g],d=o[m.materialIndex],y=Math.max(m.start,u.start),b=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let M=y,C=b;M<C;M+=3){let E=a.getX(M),x=a.getX(M+1),A=a.getX(M+2);s=wa(this,d,e,n,c,h,f,E,x,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let m=g,d=v;m<d;m+=3){let y=a.getX(m),b=a.getX(m+1),M=a.getX(m+2);s=wa(this,o,e,n,c,h,f,y,b,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){let m=p[g],d=o[m.materialIndex],y=Math.max(m.start,u.start),b=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let M=y,C=b;M<C;M+=3){let E=M,x=M+1,A=M+2;s=wa(this,d,e,n,c,h,f,E,x,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let m=g,d=v;m<d;m+=3){let y=m,b=m+1,M=m+2;s=wa(this,o,e,n,c,h,f,y,b,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ep(i,e,t,n,s,r,o,a){let l;if(e.side===Hn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Fs,a),l===null)return null;Ta.copy(a),Ta.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ta);return c<t.near||c>t.far?null:{distance:c,point:Ta.clone(),object:i}}function wa(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,ya),i.getVertexPosition(l,Ma),i.getVertexPosition(c,Sa);let h=Ep(i,e,t,n,ya,Ma,Sa,Su);if(h){let f=new V;Ts.getBarycoord(Su,ya,Ma,Sa,f),s&&(h.uv=Ts.getInterpolatedAttribute(s,a,l,c,f,new Ne)),r&&(h.uv1=Ts.getInterpolatedAttribute(r,a,l,c,f,new Ne)),o&&(h.normal=Ts.getInterpolatedAttribute(o,a,l,c,f,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new V,materialIndex:0};Ts.getNormal(ya,Ma,Sa,p.normal),h.face=p,h.barycoord=f}return h}var Br=class extends Un{constructor(e=null,t=1,n=1,s,r,o,a,l,c=An,h=An,f,p){super(null,o,a,l,c,h,s,r,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $s=new js,Cp=new Ne(.5,.5),Aa=new V,Es=class{constructor(e=new zn,t=new zn,n=new zn,s=new zn,r=new zn,o=new zn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],p=r[6],u=r[7],g=r[8],v=r[9],m=r[10],d=r[11],y=r[12],b=r[13],M=r[14],C=r[15];if(s[0].setComponents(c-o,u-h,d-g,C-y).normalize(),s[1].setComponents(c+o,u+h,d+g,C+y).normalize(),s[2].setComponents(c+a,u+f,d+v,C+b).normalize(),s[3].setComponents(c-a,u-f,d-v,C-b).normalize(),n)s[4].setComponents(l,p,m,M).normalize(),s[5].setComponents(c-l,u-p,d-m,C-M).normalize();else if(s[4].setComponents(c-l,u-p,d-m,C-M).normalize(),t===pi)s[5].setComponents(c+l,u+p,d+m,C+M).normalize();else if(t===Lr)s[5].setComponents(l,p,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(e){$s.center.set(0,0,0);let t=Cp.distanceTo(e.center);return $s.radius=.7071067811865476+t,$s.applyMatrix4(e.matrixWorld),this.intersectsSphere($s)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Aa.x=s.normal.x>0?e.max.x:e.min.x,Aa.y=s.normal.y>0?e.max.y:e.min.y,Aa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Aa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bu=new Jt,Ka=class i{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];bu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Es),n[s].setFromProjectionMatrix(bu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Es),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Cs=class extends is{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$a=new V,Qa=new V,Tu=new Jt,co=new wo,Ea=new js,kc=new V,wu=new V,ja=class extends In{constructor(e=new Lt,t=new Cs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)$a.fromBufferAttribute(t,s-1),Qa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=$a.distanceTo(Qa);e.setAttribute("lineDistance",new bt(n,1))}else ot("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(s),Ea.radius+=r,e.ray.intersectsSphere(Ea)===!1)return;Tu.copy(s).invert(),co.copy(e.ray).applyMatrix4(Tu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=u,m=g-1;v<m;v+=c){let d=h.getX(v),y=h.getX(v+1),b=Ca(this,e,co,l,d,y,v);b&&t.push(b)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(u),d=Ca(this,e,co,l,v,m,g-1);d&&t.push(d)}}else{let u=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let v=u,m=g-1;v<m;v+=c){let d=Ca(this,e,co,l,v,v+1,v);d&&t.push(d)}if(this.isLineLoop){let v=Ca(this,e,co,l,g-1,u,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ca(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if($a.fromBufferAttribute(a,s),Qa.fromBufferAttribute(a,r),t.distanceSqToSegment($a,Qa,kc,wu)>n)return;kc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(kc);if(!(c<e.near||c>e.far))return{distance:c,point:wu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Au=new V,Eu=new V,tr=class extends ja{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Au.fromBufferAttribute(t,s),Eu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Au.distanceTo(Eu);e.setAttribute("lineDistance",new bt(n,1))}else ot("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ao=class extends Un{constructor(e=[],t=cr,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ss=class extends Un{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var rs=class extends Un{constructor(e,t,n=wi,s,r,o,a=An,l=An,c,h=ns,f=1){if(h!==ns&&h!==ls)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:f};super(p,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Eo=class extends rs{constructor(e,t=wi,n=cr,s,r,o=An,a=An,l,c=ns){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Co=class extends Un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ti=class i extends Lt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],p=0,u=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(f,2));function g(v,m,d,y,b,M,C,E,x,A,N){let I=M/x,R=C/A,U=M/2,Z=C/2,S=E/2,W=x+1,F=A+1,H=0,ie=0,G=new V;for(let Q=0;Q<F;Q++){let ee=Q*R-Z;for(let ge=0;ge<W;ge++){let Se=ge*I-U;G[v]=Se*y,G[m]=ee*b,G[d]=S,c.push(G.x,G.y,G.z),G[v]=0,G[m]=0,G[d]=E>0?1:-1,h.push(G.x,G.y,G.z),f.push(ge/x),f.push(1-Q/A),H+=1}}for(let Q=0;Q<A;Q++)for(let ee=0;ee<x;ee++){let ge=p+ee+W*Q,Se=p+ee+W*(Q+1),j=p+(ee+1)+W*(Q+1),pe=p+(ee+1)+W*Q;l.push(ge,Se,pe),l.push(Se,j,pe),ie+=6}a.addGroup(u,ie,N),u+=ie,p+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Gn=class i extends Lt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],p=[],u=[],g=0,v=[],m=n/2,d=0;y(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new bt(f,3)),this.setAttribute("normal",new bt(p,3)),this.setAttribute("uv",new bt(u,2));function y(){let M=new V,C=new V,E=0,x=(t-e)/n;for(let A=0;A<=r;A++){let N=[],I=A/r,R=I*(t-e)+e;for(let U=0;U<=s;U++){let Z=U/s,S=Z*l+a,W=Math.sin(S),F=Math.cos(S);C.x=R*W,C.y=-I*n+m,C.z=R*F,f.push(C.x,C.y,C.z),M.set(W,x,F).normalize(),p.push(M.x,M.y,M.z),u.push(Z,1-I),N.push(g++)}v.push(N)}for(let A=0;A<s;A++)for(let N=0;N<r;N++){let I=v[N][A],R=v[N+1][A],U=v[N+1][A+1],Z=v[N][A+1];(e>0||N!==0)&&(h.push(I,R,Z),E+=3),(t>0||N!==r-1)&&(h.push(R,U,Z),E+=3)}c.addGroup(d,E,0),d+=E}function b(M){let C=g,E=new Ne,x=new V,A=0,N=M===!0?e:t,I=M===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,m*I,0),p.push(0,I,0),u.push(.5,.5),g++;let R=g;for(let U=0;U<=s;U++){let S=U/s*l+a,W=Math.cos(S),F=Math.sin(S);x.x=N*F,x.y=m*I,x.z=N*W,f.push(x.x,x.y,x.z),p.push(0,I,0),E.x=W*.5+.5,E.y=F*.5*I+.5,u.push(E.x,E.y),g++}for(let U=0;U<s;U++){let Z=C+U,S=R+U;M===!0?h.push(S,S+1,Z):h.push(S+1,S,Z),A+=3}c.addGroup(d,A,M===!0?1:2),d+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ot("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],p=n[s+1]-h,u=(o-h)/p;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ne:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,s=[],r=[],o=[],a=new V,l=new Jt;for(let u=0;u<=e;u++){let g=u/e;s[u]=this.getTangentAt(g,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(gt(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(gt(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},zr=class extends si{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ne){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,u=c-this.aY;l=p*h-u*f+this.aX,c=p*f+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},el=class extends zr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Lh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+f)+(l-a)/f;p*=h,u*=h,s(o,a,p,u)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Cu=new V,Ru=new V,Gc=new Lh,Hc=new Lh,Vc=new Lh,Rs=class extends si{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ru.subVectors(s[0],s[1]).add(s[0]),c=Ru);let f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Cu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Cu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),u),v=Math.pow(f.distanceToSquared(p),u),m=Math.pow(p.distanceToSquared(h),u);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Gc.initNonuniformCatmullRom(c.x,f.x,p.x,h.x,g,v,m),Hc.initNonuniformCatmullRom(c.y,f.y,p.y,h.y,g,v,m),Vc.initNonuniformCatmullRom(c.z,f.z,p.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Gc.initCatmullRom(c.x,f.x,p.x,h.x,this.tension),Hc.initCatmullRom(c.y,f.y,p.y,h.y,this.tension),Vc.initCatmullRom(c.z,f.z,p.z,h.z,this.tension));return n.set(Gc.calc(l),Hc.calc(l),Vc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Iu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Rp(i,e){let t=1-i;return t*t*e}function Ip(i,e){return 2*(1-i)*i*e}function Pp(i,e){return i*i*e}function po(i,e,t,n){return Rp(i,e)+Ip(i,t)+Pp(i,n)}function Lp(i,e){let t=1-i;return t*t*t*e}function Dp(i,e){let t=1-i;return 3*t*t*i*e}function Np(i,e){return 3*(1-i)*i*i*e}function Up(i,e){return i*i*i*e}function mo(i,e,t,n,s){return Lp(i,e)+Dp(i,t)+Np(i,n)+Up(i,s)}var Ro=class extends si{constructor(e=new Ne,t=new Ne,n=new Ne,s=new Ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ne){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mo(e,s.x,r.x,o.x,a.x),mo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tl=class extends si{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mo(e,s.x,r.x,o.x,a.x),mo(e,s.y,r.y,o.y,a.y),mo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Io=class extends si{constructor(e=new Ne,t=new Ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ne){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kr=class extends si{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Po=class extends si{constructor(e=new Ne,t=new Ne,n=new Ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ne){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(po(e,s.x,r.x,o.x),po(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lo=class extends si{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(po(e,s.x,r.x,o.x),po(e,s.y,r.y,o.y),po(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Do=class extends si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ne){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Iu(a,l.x,c.x,h.x,f.x),Iu(a,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ne().fromArray(s))}return this}},nl=Object.freeze({__proto__:null,ArcCurve:el,CatmullRomCurve3:Rs,CubicBezierCurve:Ro,CubicBezierCurve3:tl,EllipseCurve:zr,LineCurve:Io,LineCurve3:kr,QuadraticBezierCurve:Po,QuadraticBezierCurve3:Lo,SplineCurve:Do}),il=class extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new nl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},No=class extends il{constructor(e){super(),this.type="Path",this.currentPoint=new Ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Io(this.currentPoint.clone(),new Ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Po(this.currentPoint.clone(),new Ne(e,t),new Ne(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Ro(this.currentPoint.clone(),new Ne(e,t),new Ne(n,s),new Ne(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Do(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new zr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},os=class extends No{constructor(e){super(e),this.uuid=hs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new No().fromJSON(s))}return this}};function Op(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Af(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Gp(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,f=l;for(let p=t;p<s;p+=t){let u=i[p],g=i[p+1];u<a&&(a=u),g<l&&(l=g),u>h&&(h=u),g>f&&(f=g)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Uo(r,o,t,a,l,c,0),o}function Af(i,e,t,n,s){let r;if(s===Qp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Pu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Pu(o/n|0,i[o],i[o+1],r);return r&&Gr(r,r.next)&&(Fo(r),r=r.next),r}function nr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Gr(t,t.next)||rn(t.prev,t,t.next)===0)){if(Fo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Uo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&qp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Bp(i,n,s,r):Fp(i)){e.push(l.i,i.i,c.i),Fo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=zp(nr(i),e),Uo(i,e,t,n,s,r,2)):o===2&&kp(i,e,t,n,s,r):Uo(nr(i),e,t,n,s,r,1);break}}}function Fp(i){let e=i.prev,t=i,n=i.next;if(rn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),p=Math.max(s,r,o),u=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=p&&g.y>=f&&g.y<=u&&ho(s,a,r,l,o,c,g.x,g.y)&&rn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Bp(i,e,t,n){let s=i.prev,r=i,o=i.next;if(rn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,p=o.y,u=Math.min(a,l,c),g=Math.min(h,f,p),v=Math.max(a,l,c),m=Math.max(h,f,p),d=Jc(u,g,e,t,n),y=Jc(v,m,e,t,n),b=i.prevZ,M=i.nextZ;for(;b&&b.z>=d&&M&&M.z<=y;){if(b.x>=u&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&ho(a,h,l,f,c,p,b.x,b.y)&&rn(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=u&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&ho(a,h,l,f,c,p,M.x,M.y)&&rn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=d;){if(b.x>=u&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&ho(a,h,l,f,c,p,b.x,b.y)&&rn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=y;){if(M.x>=u&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&ho(a,h,l,f,c,p,M.x,M.y)&&rn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function zp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Gr(n,s)&&Cf(n,t,t.next,s)&&Oo(n,s)&&Oo(s,n)&&(e.push(n.i,t.i,s.i),Fo(t),Fo(t.next),t=i=s),t=t.next}while(t!==i);return nr(t)}function kp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Jp(o,a)){let l=Rf(o,a);o=nr(o,o.next),l=nr(l,l.next),Uo(o,e,t,n,s,r,0),Uo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Gp(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Af(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Zp(c))}s.sort(Hp);for(let r=0;r<s.length;r++)t=Vp(s[r],t);return t}function Hp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Vp(i,e){let t=Wp(i,e);if(!t)return e;let n=Rf(t,i);return nr(n,n.next),nr(t,t.next)}function Wp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Gr(i,t))return t;do{if(Gr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ef(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Oo(t,i)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&Xp(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function Xp(i,e){return rn(i.prev,i,e.prev)<0&&rn(e.next,i,i.next)<0}function qp(i,e,t,n){let s=i;do s.z===0&&(s.z=Jc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Yp(s)}function Yp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Jc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Zp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ef(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ho(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Ef(i,e,t,n,s,r,o,a)}function Jp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Kp(i,e)&&(Oo(i,e)&&Oo(e,i)&&$p(i,e)&&(rn(i.prev,i,e.prev)||rn(i,e.prev,e))||Gr(i,e)&&rn(i.prev,i,i.next)>0&&rn(e.prev,e,e.next)>0)}function rn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Gr(i,e){return i.x===e.x&&i.y===e.y}function Cf(i,e,t,n){let s=Ia(rn(i,e,t)),r=Ia(rn(i,e,n)),o=Ia(rn(t,n,i)),a=Ia(rn(t,n,e));return!!(s!==r&&o!==a||s===0&&Ra(i,t,e)||r===0&&Ra(i,n,e)||o===0&&Ra(t,i,n)||a===0&&Ra(t,e,n))}function Ra(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ia(i){return i>0?1:i<0?-1:0}function Kp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Cf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Oo(i,e){return rn(i.prev,i,i.next)<0?rn(i,e,i.next)>=0&&rn(i,i.prev,e)>=0:rn(i,e,i.prev)<0||rn(i,i.next,e)<0}function $p(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Rf(i,e){let t=Kc(i.i,i.x,i.y),n=Kc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Pu(i,e,t,n){let s=Kc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Fo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Kc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var $c=class{static triangulate(e,t,n=2){return Op(e,t,n)}},Fi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Lu(e),Du(n,e);let o=e.length;t.forEach(Lu);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Du(n,t[l]);let a=$c.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Lu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Du(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Bo=class i extends Lt{constructor(e=new os([new Ne(.5,.5),new Ne(-.5,.5),new Ne(-.5,-.5),new Ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new bt(s,3)),this.setAttribute("uv",new bt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:jp,b,M=!1,C,E,x,A;if(d){b=d.getSpacedPoints(h),M=!0,p=!1;let oe=d.isCatmullRomCurve3?d.closed:!1;C=d.computeFrenetFrames(h,oe),E=new V,x=new V,A=new V}p||(m=0,u=0,g=0,v=0);let N=a.extractPoints(c),I=N.shape,R=N.holes;if(!Fi.isClockWise(I)){I=I.reverse();for(let oe=0,Me=R.length;oe<Me;oe++){let Ce=R[oe];Fi.isClockWise(Ce)&&(R[oe]=Ce.reverse())}}function Z(oe){let Ce=10000000000000001e-36,Ue=oe[0];for(let Pe=1;Pe<=oe.length;Pe++){let Ke=Pe%oe.length,He=oe[Ke],Le=He.x-Ue.x,ke=He.y-Ue.y,et=Le*Le+ke*ke,L=Math.max(Math.abs(He.x),Math.abs(He.y),Math.abs(Ue.x),Math.abs(Ue.y)),$e=Ce*L*L;if(et<=$e){oe.splice(Ke,1),Pe--;continue}Ue=He}}Z(I),R.forEach(Z);let S=R.length,W=I;for(let oe=0;oe<S;oe++){let Me=R[oe];I=I.concat(Me)}function F(oe,Me,Ce){return Me||ut("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(Me,Ce)}let H=I.length;function ie(oe,Me,Ce){let Ue,Pe,Ke,He=oe.x-Me.x,Le=oe.y-Me.y,ke=Ce.x-oe.x,et=Ce.y-oe.y,L=He*He+Le*Le,$e=He*et-Le*ke;if(Math.abs($e)>Number.EPSILON){let Be=Math.sqrt(L),Je=Math.sqrt(ke*ke+et*et),ce=Me.x-Le/Be,je=Me.y+He/Be,we=Ce.x-et/Je,Ve=Ce.y+ke/Je,T=((we-ce)*et-(Ve-je)*ke)/(He*et-Le*ke);Ue=ce+He*T-oe.x,Pe=je+Le*T-oe.y;let _=Ue*Ue+Pe*Pe;if(_<=2)return new Ne(Ue,Pe);Ke=Math.sqrt(_/2)}else{let Be=!1;He>Number.EPSILON?ke>Number.EPSILON&&(Be=!0):He<-Number.EPSILON?ke<-Number.EPSILON&&(Be=!0):Math.sign(Le)===Math.sign(et)&&(Be=!0),Be?(Ue=-Le,Pe=He,Ke=Math.sqrt(L)):(Ue=He,Pe=Le,Ke=Math.sqrt(L/2))}return new Ne(Ue/Ke,Pe/Ke)}let G=[];for(let oe=0,Me=W.length,Ce=Me-1,Ue=oe+1;oe<Me;oe++,Ce++,Ue++)Ce===Me&&(Ce=0),Ue===Me&&(Ue=0),G[oe]=ie(W[oe],W[Ce],W[Ue]);let Q=[],ee,ge=G.concat();for(let oe=0,Me=S;oe<Me;oe++){let Ce=R[oe];ee=[];for(let Ue=0,Pe=Ce.length,Ke=Pe-1,He=Ue+1;Ue<Pe;Ue++,Ke++,He++)Ke===Pe&&(Ke=0),He===Pe&&(He=0),ee[Ue]=ie(Ce[Ue],Ce[Ke],Ce[He]);Q.push(ee),ge=ge.concat(ee)}let Se;if(m===0)Se=Fi.triangulateShape(W,R);else{let oe=[],Me=[];for(let Ce=0;Ce<m;Ce++){let Ue=Ce/m,Pe=u*Math.cos(Ue*Math.PI/2),Ke=g*Math.sin(Ue*Math.PI/2)+v;for(let He=0,Le=W.length;He<Le;He++){let ke=F(W[He],G[He],Ke);Ie(ke.x,ke.y,-Pe),Ue===0&&oe.push(ke)}for(let He=0,Le=S;He<Le;He++){let ke=R[He];ee=Q[He];let et=[];for(let L=0,$e=ke.length;L<$e;L++){let Be=F(ke[L],ee[L],Ke);Ie(Be.x,Be.y,-Pe),Ue===0&&et.push(Be)}Ue===0&&Me.push(et)}}Se=Fi.triangulateShape(oe,Me)}let j=Se.length,pe=g+v;for(let oe=0;oe<H;oe++){let Me=p?F(I[oe],ge[oe],pe):I[oe];M?(x.copy(C.normals[0]).multiplyScalar(Me.x),E.copy(C.binormals[0]).multiplyScalar(Me.y),A.copy(b[0]).add(x).add(E),Ie(A.x,A.y,A.z)):Ie(Me.x,Me.y,0)}for(let oe=1;oe<=h;oe++)for(let Me=0;Me<H;Me++){let Ce=p?F(I[Me],ge[Me],pe):I[Me];M?(x.copy(C.normals[oe]).multiplyScalar(Ce.x),E.copy(C.binormals[oe]).multiplyScalar(Ce.y),A.copy(b[oe]).add(x).add(E),Ie(A.x,A.y,A.z)):Ie(Ce.x,Ce.y,f/h*oe)}for(let oe=m-1;oe>=0;oe--){let Me=oe/m,Ce=u*Math.cos(Me*Math.PI/2),Ue=g*Math.sin(Me*Math.PI/2)+v;for(let Pe=0,Ke=W.length;Pe<Ke;Pe++){let He=F(W[Pe],G[Pe],Ue);Ie(He.x,He.y,f+Ce)}for(let Pe=0,Ke=R.length;Pe<Ke;Pe++){let He=R[Pe];ee=Q[Pe];for(let Le=0,ke=He.length;Le<ke;Le++){let et=F(He[Le],ee[Le],Ue);M?Ie(et.x,et.y+b[h-1].y,b[h-1].x+Ce):Ie(et.x,et.y,f+Ce)}}}ye(),ue();function ye(){let oe=s.length/3;if(p){let Me=0,Ce=H*Me;for(let Ue=0;Ue<j;Ue++){let Pe=Se[Ue];Ae(Pe[2]+Ce,Pe[1]+Ce,Pe[0]+Ce)}Me=h+m*2,Ce=H*Me;for(let Ue=0;Ue<j;Ue++){let Pe=Se[Ue];Ae(Pe[0]+Ce,Pe[1]+Ce,Pe[2]+Ce)}}else{for(let Me=0;Me<j;Me++){let Ce=Se[Me];Ae(Ce[2],Ce[1],Ce[0])}for(let Me=0;Me<j;Me++){let Ce=Se[Me];Ae(Ce[0]+H*h,Ce[1]+H*h,Ce[2]+H*h)}}n.addGroup(oe,s.length/3-oe,0)}function ue(){let oe=s.length/3,Me=0;te(W,Me),Me+=W.length;for(let Ce=0,Ue=R.length;Ce<Ue;Ce++){let Pe=R[Ce];te(Pe,Me),Me+=Pe.length}n.addGroup(oe,s.length/3-oe,1)}function te(oe,Me){let Ce=oe.length;for(;--Ce>=0;){let Ue=Ce,Pe=Ce-1;Pe<0&&(Pe=oe.length-1);for(let Ke=0,He=h+m*2;Ke<He;Ke++){let Le=H*Ke,ke=H*(Ke+1),et=Me+Ue+Le,L=Me+Pe+Le,$e=Me+Pe+ke,Be=Me+Ue+ke;_e(et,L,$e,Be)}}}function Ie(oe,Me,Ce){l.push(oe),l.push(Me),l.push(Ce)}function Ae(oe,Me,Ce){me(oe),me(Me),me(Ce);let Ue=s.length/3,Pe=y.generateTopUV(n,s,Ue-3,Ue-2,Ue-1);ze(Pe[0]),ze(Pe[1]),ze(Pe[2])}function _e(oe,Me,Ce,Ue){me(oe),me(Me),me(Ue),me(Me),me(Ce),me(Ue);let Pe=s.length/3,Ke=y.generateSideWallUV(n,s,Pe-6,Pe-3,Pe-2,Pe-1);ze(Ke[0]),ze(Ke[1]),ze(Ke[3]),ze(Ke[1]),ze(Ke[2]),ze(Ke[3])}function me(oe){s.push(l[oe*3+0]),s.push(l[oe*3+1]),s.push(l[oe*3+2])}function ze(oe){r.push(oe.x),r.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return em(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new nl[s.type]().fromJSON(s)),new i(n,e.options)}},jp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ne(r,o),new Ne(a,l),new Ne(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],p=e[s*3],u=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],d=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ne(o,1-l),new Ne(c,1-f),new Ne(p,1-g),new Ne(v,1-d)]:[new Ne(a,1-l),new Ne(h,1-f),new Ne(u,1-g),new Ne(m,1-d)]}};function em(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Is=class i extends Lt{constructor(e=[new Ne(0,-.5),new Ne(.5,0),new Ne(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=gt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,f=new V,p=new Ne,u=new V,g=new V,v=new V,m=0,d=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,d=e[y+1].y-e[y].y,u.x=d*1,u.y=-m,u.z=d*0,v.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,d=e[y+1].y-e[y].y,u.x=d*1,u.y=-m,u.z=d*0,g.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),l.push(u.x,u.y,u.z),v.copy(g)}for(let y=0;y<=t;y++){let b=n+y*h*s,M=Math.sin(b),C=Math.cos(b);for(let E=0;E<=e.length-1;E++){f.x=e[E].x*M,f.y=e[E].y,f.z=e[E].x*C,o.push(f.x,f.y,f.z),p.x=y/t,p.y=E/(e.length-1),a.push(p.x,p.y);let x=l[3*E+0]*M,A=l[3*E+1],N=l[3*E+0]*C;c.push(x,A,N)}}for(let y=0;y<t;y++)for(let b=0;b<e.length-1;b++){let M=b+y*e.length,C=M,E=M+e.length,x=M+e.length+1,A=M+1;r.push(C,E,A),r.push(x,A,E)}this.setIndex(r),this.setAttribute("position",new bt(o,3)),this.setAttribute("uv",new bt(a,2)),this.setAttribute("normal",new bt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var xn=class i extends Lt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=e/a,p=t/l,u=[],g=[],v=[],m=[];for(let d=0;d<h;d++){let y=d*p-o;for(let b=0;b<c;b++){let M=b*f-r;g.push(M,-y,0),v.push(0,0,1),m.push(b/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<a;y++){let b=y+c*d,M=y+c*(d+1),C=y+1+c*(d+1),E=y+1+c*d;u.push(b,M,E),u.push(M,C,E)}this.setIndex(u),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var zo=class i extends Lt{constructor(e=new os([new Ne(0,.5),new Ne(-.5,-.5),new Ne(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new bt(s,3)),this.setAttribute("normal",new bt(r,3)),this.setAttribute("uv",new bt(o,2));function c(h){let f=s.length/3,p=h.extractPoints(t),u=p.shape,g=p.holes;Fi.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,d=g.length;m<d;m++){let y=g[m];Fi.isClockWise(y)===!0&&(g[m]=y.reverse())}let v=Fi.triangulateShape(u,g);for(let m=0,d=g.length;m<d;m++){let y=g[m];u=u.concat(y)}for(let m=0,d=u.length;m<d;m++){let y=u[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,d=v.length;m<d;m++){let y=v[m],b=y[0]+f,M=y[1]+f,C=y[2]+f;n.push(b,M,C),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return tm(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function tm(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var ir=class i extends Lt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new V,p=new V,u=[],g=[],v=[],m=[];for(let d=0;d<=n;d++){let y=[],b=d/n,M=o+b*a,C=e*Math.cos(M),E=Math.sqrt(e*e-C*C),x=0;d===0&&o===0?x=.5/t:d===n&&l===Math.PI&&(x=-.5/t);for(let A=0;A<=t;A++){let N=A/t,I=s+N*r;f.x=-E*Math.cos(I),f.y=C,f.z=E*Math.sin(I),g.push(f.x,f.y,f.z),p.copy(f).normalize(),v.push(p.x,p.y,p.z),m.push(N+x,1-b),y.push(c++)}h.push(y)}for(let d=0;d<n;d++)for(let y=0;y<t;y++){let b=h[d][y+1],M=h[d][y],C=h[d+1][y],E=h[d+1][y+1];(d!==0||o>0)&&u.push(b,M,E),(d!==n-1||l<Math.PI)&&u.push(M,C,E)}this.setIndex(u),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ri=class i extends Lt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],p=new V,u=new V,g=new V;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let d=0;d<=s;d++){let y=d/s*r;u.x=(e+t*Math.cos(m))*Math.cos(y),u.y=(e+t*Math.cos(m))*Math.sin(y),u.z=t*Math.sin(m),c.push(u.x,u.y,u.z),p.x=e*Math.cos(y),p.y=e*Math.sin(y),g.subVectors(u,p).normalize(),h.push(g.x,g.y,g.z),f.push(d/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let d=(s+1)*v+m-1,y=(s+1)*(v-1)+m-1,b=(s+1)*(v-1)+m,M=(s+1)*v+m;l.push(d,y,M),l.push(y,b,M)}this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var sr=class i extends Lt{constructor(e=new Lo(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,l=new V,c=new Ne,h=new V,f=[],p=[],u=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new bt(f,3)),this.setAttribute("normal",new bt(p,3)),this.setAttribute("uv",new bt(u,2));function v(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),y(),d()}function m(b){h=e.getPointAt(b/t,h);let M=o.normals[b],C=o.binormals[b];for(let E=0;E<=s;E++){let x=E/s*Math.PI*2,A=Math.sin(x),N=-Math.cos(x);l.x=N*M.x+A*C.x,l.y=N*M.y+A*C.y,l.z=N*M.z+A*C.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function d(){for(let b=1;b<=t;b++)for(let M=1;M<=s;M++){let C=(s+1)*(b-1)+(M-1),E=(s+1)*b+(M-1),x=(s+1)*b+M,A=(s+1)*(b-1)+M;g.push(C,E,A),g.push(E,x,A)}}function y(){for(let b=0;b<=t;b++)for(let M=0;M<=s;M++)c.x=b/t,c.y=M/s,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new nl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ur(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Nu(s))s.isRenderTargetTexture?(ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Nu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function On(i){let e={};for(let t=0;t<i.length;t++){let n=ur(i[t]);for(let s in n)e[s]=n[s]}return e}function Nu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function nm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Dh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var If={clone:ur,merge:On},im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends is{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=im,this.fragmentShader=sm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=nm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new st().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new kt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Jt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},sl=class extends pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Dt=class extends is{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nc,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ps=class extends Dt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ne(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new st(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new st(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new st(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Qs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Qs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var rl=class extends is{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ol=class extends is{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ar(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Pa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ls=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},al=class extends Ls{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qc,endingEnd:qc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yc:r=e,a=2*t-n;break;case Zc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yc:o=e,l=2*n-t;break;case Zc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,u=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,d=-p*m+2*p*v-p*g,y=(1+p)*m+(-1.5-2*p)*v+(-.5+p)*g+1,b=(-1-u)*m+(1.5+u)*v+.5*g,M=u*m-u*v;for(let C=0;C!==a;++C)r[C]=d*o[h+C]+y*o[c+C]+b*o[l+C]+M*o[f+C];return r}},ll=class extends Ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),f=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*f+o[l+p]*h;return r}},cl=class extends Ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},hl=class extends Ls{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-t)/(s-t),v=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*g;return r}let p=a*2,u=e-1;for(let g=0;g!==a;++g){let v=o[c+g],m=o[l+g],d=u*p+g*2,y=f[d],b=f[d+1],M=e*p+g*2,C=h[M],E=h[M+1],x=om(n,t,y,C,s);r[g]=Pf(x,v,b,E,m)}return r}};function Pf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function rm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function om(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Pf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=rm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var oi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ar(t,this.TimeBufferType),this.values=Ar(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ar(e.times,Array),values:Ar(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Pa(e.settings)&&(n.settings={inTangents:Ar(e.settings.inTangents,Array),outTangents:Ar(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case go:t=this.InterpolantFactoryMethodDiscrete;break;case qa:t=this.InterpolantFactoryMethodLinear;break;case Na:t=this.InterpolantFactoryMethodSmooth;break;case Xc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ot("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return go;case this.InterpolantFactoryMethodLinear:return qa;case this.InterpolantFactoryMethodSmooth:return Na;case this.InterpolantFactoryMethodBezier:return Xc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Pa(this.settings)&&(Uu(this.settings.inTangents,e),Uu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Pa(this.settings)&&(Ou(this.settings.inTangents,e),Ou(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ut("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ut("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ut("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ut("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&qd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ut("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Na,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,p=f-n,u=f+n;for(let g=0;g!==n;++g){let v=t[f+g];if(v!==t[p+g]||v!==t[u+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,p=o*n;for(let u=0;u!==n;++u)t[p+u]=t[f+u]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Pa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Uu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ou(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=qa;var Ds=class extends oi{constructor(e,t,n){super(e,t,n)}};Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=go;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};ul.prototype.ValueTypeName="color";var fl=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};fl.prototype.ValueTypeName="number";var dl=class extends Ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Yn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ko=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new dl(this.times,this.values,this.getValueSize(),e)}};ko.prototype.ValueTypeName="quaternion";ko.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends oi{constructor(e,t,n){super(e,t,n)}};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=go;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};pl.prototype.ValueTypeName="vector";var Oa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Fu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Fu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Fu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ml=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=c.length;f<p;f+=2){let u=c[f],g=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lf=new ml,Hr=class{constructor(e){this.manager=e!==void 0?e:Lf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Hr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Er=new WeakMap,gl=class extends Hr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Oa.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=Er.get(o);f===void 0&&(f=[],Er.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=Dr("img");function l(){h(),t&&t(this);let f=Er.get(this)||[];for(let p=0;p<f.length;p++){let u=f[p];u.onLoad&&u.onLoad(this)}Er.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),Oa.remove(`image:${e}`);let p=Er.get(this)||[];for(let u=0;u<p.length;u++){let g=p[u];g.onError&&g.onError(f)}Er.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Oa.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Us=class extends Hr{constructor(e){super(e)}load(e,t,n,s){let r=new Un,o=new gl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Vr=class extends In{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new st(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},rr=class extends Vr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Wc=new Jt,Bu=new V,zu=new V,Go=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Bu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bu),zu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Wc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Wc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Lr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Wc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},La=new V,Da=new Yn,Ui=new V,or=class extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(La,Da,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Da,Ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(La,Da,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Da,Ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bs=new V,ku=new Ne,Gu=new Ne,Nn=class extends or{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ur*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bs.x,bs.y).multiplyScalar(-e/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-e/bs.z)}getViewSize(e,t){return this.getViewBounds(e,ku,Gu),t.subVectors(Gu,ku)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Qc=class extends Go{constructor(){super(new Nn(90,1,.5,500)),this.isPointLightShadow=!0}},Ho=class extends Vr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Qc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},as=class extends or{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},jc=class extends Go{constructor(){super(new as(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Os=class extends Vr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new jc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Cr=-90,Rr=1,Wr=class extends In{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(Cr,Rr,e,t);s.layers=this.layers,this.add(s);let r=new Nn(Cr,Rr,e,t);r.layers=this.layers,this.add(r);let o=new Nn(Cr,Rr,e,t);o.layers=this.layers,this.add(o);let a=new Nn(Cr,Rr,e,t);a.layers=this.layers,this.add(a);let l=new Nn(Cr,Rr,e,t);l.layers=this.layers,this.add(l);let c=new Nn(Cr,Rr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,p,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},xl=class extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Nh="\\[\\]\\.:\\/",am=new RegExp("["+Nh+"]","g"),Uh="[^"+Nh+"]",lm="[^"+Nh.replace("\\.","")+"]",cm=/((?:WC+[\/:])*)/.source.replace("WC",Uh),hm=/(WCOD+)?/.source.replace("WCOD",lm),um=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uh),fm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uh),dm=new RegExp("^"+cm+hm+um+fm+"$"),pm=["material","materials","bones","map"],eh=class{constructor(e,t,n){let s=n||jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},jt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(am,"")}static parseTrackName(e){let t=dm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);pm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ut("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jt.Composite=eh;jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray];jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hv=new Float32Array(1);var th=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Oh(i,e,t,n){let s=mm(n);switch(t){case yh:return i*e;case Sh:return i*e/s.components*s.byteLength;case bl:return i*e/s.components*s.byteLength;case zs:return i*e*2/s.components*s.byteLength;case Tl:return i*e*2/s.components*s.byteLength;case Mh:return i*e*3/s.components*s.byteLength;case hi:return i*e*4/s.components*s.byteLength;case wl:return i*e*4/s.components*s.byteLength;case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yo:case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case El:case Rl:return Math.max(i,16)*Math.max(e,8)/4;case Al:case Cl:return Math.max(i,8)*Math.max(e,8)/2;case Il:case Pl:case Dl:case Nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ll:case Jo:case Ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Kl:case $l:case Ql:return Math.ceil(i/4)*Math.ceil(e/4)*16;case jl:case ec:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ko:case tc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mm(i){switch(i){case Jn:case gh:return{byteLength:1,components:1};case Zr:case xh:case ci:return{byteLength:2,components:1};case Ml:case Sl:return{byteLength:2,components:4};case wi:case yl:case Ai:return{byteLength:4,components:1};case _h:case vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ed(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Mm(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((u,g)=>u.start-g.start);let p=0;for(let u=1;u<f.length;u++){let g=f[p],v=f[u];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,f[p]=v)}f.length=p+1;for(let u=0,g=f.length;u<g;u++){let v=f[u];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bm=`#ifdef USE_ALPHAHASH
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
#endif`,Tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cm=`#ifdef USE_AOMAP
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
#endif`,Rm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Im=`#ifdef USE_BATCHING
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
#endif`,Pm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Um=`#ifdef USE_IRIDESCENCE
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
#endif`,Om=`#ifdef USE_BUMPMAP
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
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xm=`#define PI 3.141592653589793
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
} // validated`,qm=`vec3 transformedNormal = objectNormal;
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
#endif`,Ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$m="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jm=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l0=`#ifdef USE_GRADIENTMAP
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
}`,c0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,h0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,d0=`#ifdef USE_ENVMAP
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
#endif`,p0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_0=`PhysicalMaterial material;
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
#endif`,v0=`uniform sampler2D dfgLUT;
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
}`,y0=`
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
#endif`,M0=`#if defined( RE_IndirectDiffuse )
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
#endif`,S0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,T0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,w0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,R0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P0=`#if defined( USE_POINTS_UV )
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
#endif`,L0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U0=`#if defined( USE_MORPHCOLORS )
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
#endif`,O0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F0=`#ifdef USE_MORPHTARGETS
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
#endif`,B0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,k0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,W0=`#ifdef USE_NORMALMAP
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
#endif`,X0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,K0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,j0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,og=`float getShadowMask() {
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
}`,ag=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lg=`#ifdef USE_SKINNING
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
#endif`,cg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hg=`#ifdef USE_SKINNING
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
#endif`,ug=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mg=`#ifdef USE_TRANSMISSION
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
#endif`,gg=`#ifdef USE_TRANSMISSION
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sg=`uniform sampler2D t2D;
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tg=`uniform float backgroundBlurriness;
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`#include <common>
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
}`,Cg=`#if DEPTH_PACKING == 3200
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
}`,Rg=`#define DISTANCE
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
}`,Ig=`#define DISTANCE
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`uniform float scale;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Ug=`#include <common>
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
}`,Og=`uniform vec3 diffuse;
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
}`,Fg=`#define LAMBERT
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
}`,Bg=`#define LAMBERT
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
}`,zg=`#define MATCAP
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
}`,kg=`#define MATCAP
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
}`,Gg=`#define NORMAL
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
}`,Hg=`#define NORMAL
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
}`,Vg=`#define PHONG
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
}`,Wg=`#define PHONG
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
}`,Xg=`#define STANDARD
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
}`,qg=`#define STANDARD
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
}`,Yg=`#define TOON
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
}`,Zg=`#define TOON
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
}`,Jg=`uniform float size;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,$g=`#include <common>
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
}`,Qg=`uniform vec3 color;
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
}`,jg=`uniform float rotation;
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
}`,ex=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:Sm,alphahash_pars_fragment:bm,alphamap_fragment:Tm,alphamap_pars_fragment:wm,alphatest_fragment:Am,alphatest_pars_fragment:Em,aomap_fragment:Cm,aomap_pars_fragment:Rm,batching_pars_vertex:Im,batching_vertex:Pm,begin_vertex:Lm,beginnormal_vertex:Dm,bsdfs:Nm,iridescence_fragment:Um,bumpmap_pars_fragment:Om,clipping_planes_fragment:Fm,clipping_planes_pars_fragment:Bm,clipping_planes_pars_vertex:zm,clipping_planes_vertex:km,color_fragment:Gm,color_pars_fragment:Hm,color_pars_vertex:Vm,color_vertex:Wm,common:Xm,defaultnormal_vertex:qm,displacementmap_pars_vertex:Ym,displacementmap_vertex:Zm,emissivemap_fragment:Jm,emissivemap_pars_fragment:Km,colorspace_fragment:$m,colorspace_pars_fragment:Qm,envmap_fragment:jm,envmap_common_pars_fragment:e0,envmap_pars_fragment:t0,envmap_pars_vertex:n0,envmap_physical_pars_fragment:d0,envmap_vertex:i0,fog_vertex:s0,fog_pars_vertex:r0,fog_fragment:o0,fog_pars_fragment:a0,gradientmap_pars_fragment:l0,lightmap_pars_fragment:c0,lights_lambert_fragment:h0,lights_lambert_pars_fragment:u0,lights_pars_begin:f0,lights_toon_fragment:p0,lights_toon_pars_fragment:m0,lights_phong_fragment:g0,lights_phong_pars_fragment:x0,lights_physical_fragment:_0,lights_physical_pars_fragment:v0,lights_fragment_begin:y0,lights_fragment_maps:M0,lights_fragment_end:S0,lightprobes_pars_fragment:b0,logdepthbuf_fragment:T0,logdepthbuf_pars_fragment:w0,logdepthbuf_pars_vertex:A0,logdepthbuf_vertex:E0,map_fragment:C0,map_pars_fragment:R0,map_particle_fragment:I0,map_particle_pars_fragment:P0,metalnessmap_fragment:L0,metalnessmap_pars_fragment:D0,morphinstance_vertex:N0,morphcolor_vertex:U0,morphnormal_vertex:O0,morphtarget_pars_vertex:F0,morphtarget_vertex:B0,normal_fragment_begin:z0,normal_fragment_maps:k0,normal_pars_fragment:G0,normal_pars_vertex:H0,normal_vertex:V0,normalmap_pars_fragment:W0,clearcoat_normal_fragment_begin:X0,clearcoat_normal_fragment_maps:q0,clearcoat_pars_fragment:Y0,iridescence_pars_fragment:Z0,opaque_fragment:J0,packing:K0,premultiplied_alpha_fragment:$0,project_vertex:Q0,dithering_fragment:j0,dithering_pars_fragment:eg,roughnessmap_fragment:tg,roughnessmap_pars_fragment:ng,shadowmap_pars_fragment:ig,shadowmap_pars_vertex:sg,shadowmap_vertex:rg,shadowmask_pars_fragment:og,skinbase_vertex:ag,skinning_pars_vertex:lg,skinning_vertex:cg,skinnormal_vertex:hg,specularmap_fragment:ug,specularmap_pars_fragment:fg,tonemapping_fragment:dg,tonemapping_pars_fragment:pg,transmission_fragment:mg,transmission_pars_fragment:gg,uv_pars_fragment:xg,uv_pars_vertex:_g,uv_vertex:vg,worldpos_vertex:yg,background_vert:Mg,background_frag:Sg,backgroundCube_vert:bg,backgroundCube_frag:Tg,cube_vert:wg,cube_frag:Ag,depth_vert:Eg,depth_frag:Cg,distance_vert:Rg,distance_frag:Ig,equirect_vert:Pg,equirect_frag:Lg,linedashed_vert:Dg,linedashed_frag:Ng,meshbasic_vert:Ug,meshbasic_frag:Og,meshlambert_vert:Fg,meshlambert_frag:Bg,meshmatcap_vert:zg,meshmatcap_frag:kg,meshnormal_vert:Gg,meshnormal_frag:Hg,meshphong_vert:Vg,meshphong_frag:Wg,meshphysical_vert:Xg,meshphysical_frag:qg,meshtoon_vert:Yg,meshtoon_frag:Zg,points_vert:Jg,points_frag:Kg,shadow_vert:$g,shadow_frag:Qg,sprite_vert:jg,sprite_frag:ex},Ze={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Gi={basic:{uniforms:On([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:On([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new st(0)},envMapIntensity:{value:1}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:On([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:On([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:On([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new st(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:On([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:On([Ze.points,Ze.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:On([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:On([Ze.common,Ze.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:On([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:On([Ze.sprite,Ze.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distance:{uniforms:On([Ze.common,Ze.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distance_vert,fragmentShader:_t.distance_frag},shadow:{uniforms:On([Ze.lights,Ze.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};Gi.physical={uniforms:On([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};var sc={r:0,b:0,g:0},tx=new Jt,td=new ft;td.set(-1,0,0,0,1,0,0,0,1);function nx(i,e,t,n,s,r){let o=new st(0),a=s===!0?0:1,l,c,h=null,f=0,p=null;function u(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let M=y.backgroundBlurriness>0;b=e.get(b,M)}return b}function g(y){let b=!1,M=u(y);M===null?m(o,a):M&&M.isColor&&(m(M,1),b=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(y,b){let M=u(b);M&&M.isCubeTexture?(c===void 0&&(c=new pt(new Ti(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:ur(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tx.makeRotationFromEuler(b.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(td),c.material.toneMapped=wt.getTransfer(M.colorSpace)!==Ut,(h!==M||f!==M.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new pt(new xn(2,2),new pn({name:"BackgroundMaterial",uniforms:ur(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:Fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=wt.getTransfer(M.colorSpace)!==Ut,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,p=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,b){y.getRGB(sc,Dh(i)),t.buffers.color.setClear(sc.r,sc.g,sc.b,b,r)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,b=1){o.set(y),a=b,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:g,addToRenderList:v,dispose:d}}function ix(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(R,U,Z,S,W){let F=!1,H=f(R,S,Z,U);r!==H&&(r=H,c(r.object)),F=u(R,S,Z,W),F&&g(R,S,Z,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,M(R,U,Z,S),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function f(R,U,Z,S){let W=S.wireframe===!0,F=n[U.id];F===void 0&&(F={},n[U.id]=F);let H=R.isInstancedMesh===!0?R.id:0,ie=F[H];ie===void 0&&(ie={},F[H]=ie);let G=ie[Z.id];G===void 0&&(G={},ie[Z.id]=G);let Q=G[W];return Q===void 0&&(Q=p(l()),G[W]=Q),Q}function p(R){let U=[],Z=[],S=[];for(let W=0;W<t;W++)U[W]=0,Z[W]=0,S[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:Z,attributeDivisors:S,object:R,attributes:{},index:null}}function u(R,U,Z,S){let W=r.attributes,F=U.attributes,H=0,ie=Z.getAttributes();for(let G in ie)if(ie[G].location>=0){let ee=W[G],ge=F[G];if(ge===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(ge=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(ge=R.instanceColor)),ee===void 0||ee.attribute!==ge||ge&&ee.data!==ge.data)return!0;H++}return r.attributesNum!==H||r.index!==S}function g(R,U,Z,S){let W={},F=U.attributes,H=0,ie=Z.getAttributes();for(let G in ie)if(ie[G].location>=0){let ee=F[G];ee===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(ee=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(ee=R.instanceColor));let ge={};ge.attribute=ee,ee&&ee.data&&(ge.data=ee.data),W[G]=ge,H++}r.attributes=W,r.attributesNum=H,r.index=S}function v(){let R=r.newAttributes;for(let U=0,Z=R.length;U<Z;U++)R[U]=0}function m(R){d(R,0)}function d(R,U){let Z=r.newAttributes,S=r.enabledAttributes,W=r.attributeDivisors;Z[R]=1,S[R]===0&&(i.enableVertexAttribArray(R),S[R]=1),W[R]!==U&&(i.vertexAttribDivisor(R,U),W[R]=U)}function y(){let R=r.newAttributes,U=r.enabledAttributes;for(let Z=0,S=U.length;Z<S;Z++)U[Z]!==R[Z]&&(i.disableVertexAttribArray(Z),U[Z]=0)}function b(R,U,Z,S,W,F,H){H===!0?i.vertexAttribIPointer(R,U,Z,W,F):i.vertexAttribPointer(R,U,Z,S,W,F)}function M(R,U,Z,S){v();let W=S.attributes,F=Z.getAttributes(),H=U.defaultAttributeValues;for(let ie in F){let G=F[ie];if(G.location>=0){let Q=W[ie];if(Q===void 0&&(ie==="instanceMatrix"&&R.instanceMatrix&&(Q=R.instanceMatrix),ie==="instanceColor"&&R.instanceColor&&(Q=R.instanceColor)),Q!==void 0){let ee=Q.normalized,ge=Q.itemSize,Se=e.get(Q);if(Se===void 0)continue;let j=Se.buffer,pe=Se.type,ye=Se.bytesPerElement,ue=pe===i.INT||pe===i.UNSIGNED_INT||Q.gpuType===yl;if(Q.isInterleavedBufferAttribute){let te=Q.data,Ie=te.isInterleavedBuffer===!0?te.stride:te.itemSize,Ae=Q.offset;if(te.isInstancedInterleavedBuffer||te.isInstancedBufferAttribute){for(let _e=0;_e<G.locationSize;_e++)d(G.location+_e,te.meshPerAttribute);R.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let _e=0;_e<G.locationSize;_e++)m(G.location+_e);i.bindBuffer(i.ARRAY_BUFFER,j);for(let _e=0;_e<G.locationSize;_e++)b(G.location+_e,ge/G.locationSize,pe,ee,Ie*ye,(Ae+ge/G.locationSize*_e)*ye,ue)}else{if(Q.isInstancedBufferAttribute){for(let te=0;te<G.locationSize;te++)d(G.location+te,Q.meshPerAttribute);R.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let te=0;te<G.locationSize;te++)m(G.location+te);i.bindBuffer(i.ARRAY_BUFFER,j);for(let te=0;te<G.locationSize;te++)b(G.location+te,ge/G.locationSize,pe,ee,ge*ye,ge/G.locationSize*te*ye,ue)}}else if(H!==void 0){let ee=H[ie];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(G.location,ee);break;case 3:i.vertexAttrib3fv(G.location,ee);break;case 4:i.vertexAttrib4fv(G.location,ee);break;default:i.vertexAttrib1fv(G.location,ee)}}}}y()}function C(){N();for(let R in n){let U=n[R];for(let Z in U){let S=U[Z];for(let W in S){let F=S[W];for(let H in F)h(F[H].object),delete F[H];delete S[W]}}delete n[R]}}function E(R){if(n[R.id]===void 0)return;let U=n[R.id];for(let Z in U){let S=U[Z];for(let W in S){let F=S[W];for(let H in F)h(F[H].object),delete F[H];delete S[W]}}delete n[R.id]}function x(R){for(let U in n){let Z=n[U];for(let S in Z){let W=Z[S];if(W[R.id]===void 0)continue;let F=W[R.id];for(let H in F)h(F[H].object),delete F[H];delete W[R.id]}}}function A(R){for(let U in n){let Z=n[U],S=R.isInstancedMesh===!0?R.id:0,W=Z[S];if(W!==void 0){for(let F in W){let H=W[F];for(let ie in H)h(H[ie].object),delete H[ie];delete W[F]}delete Z[S],Object.keys(Z).length===0&&delete n[U]}}}function N(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:I,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfObject:A,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function sx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let u=0;u<h;u++)p+=c[u];t.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function rx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==hi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let A=x===ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Jn&&x!==Ai&&!A&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ot("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:M,maxSamples:C,samples:E}}function ox(i){let e=this,t=null,n=0,s=!1,r=!1,o=new zn,a=new ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let u=f.length!==0||p||n!==0||s;return s=p,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){t=h(f,p,0)},this.setState=function(f,p,u){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,b=y*4,M=d.clippingState||null;l.value=M,M=h(g,p,b,u);for(let C=0;C!==b;++C)M[C]=t[C];d.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,p,u,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let d=u+v*4,y=p.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,M=u;b!==v;++b,M+=4)o.copy(f[b]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var ea=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ao(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ti(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Hn,blending:ar});r.uniforms.tEquirect.value=t;let o=new pt(s,r),a=t.minFilter;return t.minFilter===li&&(t.minFilter=kn),new Wr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Df=256,ax=3,lx=20,nd=256,id=16,cx=3,hx=new V,ux=new st,oc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Wr(1,10,null),this._boxMesh=new pt(new Ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=hx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,p=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(ux));let m=new Wr(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=p,l.autoClearDepth=u,l.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Df,Rh(e))}_fromTexture(e,t){e.mapping===cr||e.mapping===Yr?this._setSize(e.image.length===0?Df:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Nf(e,!1,!1),n=Math.log2(e)-ax;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Nf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===cr||e.mapping===Yr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Of()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Uf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=fx(),this._integrationMaterial=dx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/id);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-cx)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(nd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=px());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Nf(i,e,t){return new ea(i,{minFilter:li,generateMipmaps:e,type:ci,colorSpace:xo,depthBuffer:t})}function ta(i,e,t){return new pn({name:i,uniforms:e,vertexShader:_t.cube_vert,fragmentShader:t,side:Hn,blending:ar,depthTest:!1,depthWrite:!1})}function fx(){return ta("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nd}u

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
	`)}function dx(){return ta("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:id}},`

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
	`)}function px(){return ta("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lx}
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
	`)}function Uf(){return ta("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Of(){return ta("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function mx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(p,u=!1){return p==null?null:u?o(p):r(p)}function r(p){if(p&&p.isTexture){let u=p.mapping;if(u===Bs||u===_l)if(e.has(p)){let g=e.get(p).texture;return a(g,p.mapping)}else{let g=p.image;if(g&&g.height>0){let v=new ea(g.height);return v.fromEquirectangularTexture(i,p),e.set(p,v),p.addEventListener("dispose",c),a(v.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let u=p.mapping,g=u===Bs||u===_l,v=u===cr||u===Yr;if(g||v){let m=t.get(p),d=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==d)return n===null&&(n=new oc(i)),m=g?n.fromEquirectangular(p,m):n.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,t.set(p,m),m.texture;if(m!==void 0)return m.texture;{let y=p.image;return g&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new oc(i)),m=g?n.fromEquirectangular(p):n.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,t.set(p,m),p.addEventListener("dispose",h),m.texture):null}}}return p}function a(p,u){return u===Bs?p.mapping=cr:u===_l&&(p.mapping=Yr),p}function l(p){let u=0,g=6;for(let v=0;v<g;v++)p[v]!==void 0&&u++;return u===g}function c(p){let u=p.target;u.removeEventListener("dispose",c);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function h(p){let u=p.target;u.removeEventListener("dispose",h);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function gx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Qs("WebGLRenderer: "+n+" extension not supported."),s}}}function xx(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(g){let v=g.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function f(g){let v=g.index,m=g.attributes.position,d=0;if(m===void 0)return;let y=v!==null?v.array.length:m.array.length/3-1,b=m.count>=65535?To:bo,M=new b(Math.ceil(y/3)*6,1),C=M.array;if(v!==null){let x=v.array;d=v.version;for(let A=0,N=0;A<y;A+=3){let I=x[A+0],R=x[A+1],U=x[A+2];C[N++]=I,C[N++]=R,C[N++]=R,C[N++]=U,C[N++]=U,C[N++]=I}}else{d=m.version;for(let x=0,A=0;x<y;x+=3){let N=x+0,I=x+1,R=x+2;C[A++]=N,C[A++]=I,C[A++]=I,C[A++]=R,C[A++]=R,C[A++]=N}}M.version=d;let E=r.get(g);E&&e.remove(E),r.set(g,M)}function p(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&f(g)}else f(g);return r.get(g)}function u(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:p,dispose:u}}function _x(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*o),t.update(p,n,1)}function c(f,p,u){u!==0&&(i.drawElementsInstanced(n,p,r,f*o,u),t.update(p,n,u))}function h(f,p,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,u);let v=0;for(let m=0;m<u;m++)v+=p[m];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function vx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ut("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function yx(i,e,t){let n=new WeakMap,s=new kt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==f){let N=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",N)};p!==void 0&&p.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;u===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let M=a.attributes.position.count*b,C=1;M>e.maxTextureSize&&(C=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let E=new Float32Array(M*C*4*f),x=new yo(E,M,C,f);x.type=Ai,x.needsUpdate=!0;let A=b*4;for(let I=0;I<f;I++){let R=m[I],U=d[I],Z=y[I],S=M*C*4*I;for(let W=0;W<R.count;W++){let F=W*A;u===!0&&(s.fromBufferAttribute(R,W),E[S+F+0]=s.x,E[S+F+1]=s.y,E[S+F+2]=s.z,E[S+F+3]=0),g===!0&&(s.fromBufferAttribute(U,W),E[S+F+4]=s.x,E[S+F+5]=s.y,E[S+F+6]=s.z,E[S+F+7]=0),v===!0&&(s.fromBufferAttribute(Z,W),E[S+F+8]=s.x,E[S+F+9]=s.y,E[S+F+10]=s.z,E[S+F+11]=Z.itemSize===4?s.w:1)}}p={count:f,texture:x,size:new Ne(M,C)},n.set(a,p),a.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let u=0;for(let v=0;v<c.length;v++)u+=c[v];let g=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Mx(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,p=e.get(c,f);if(r.get(p)!==h&&(e.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return p}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Sx={[lh]:"LINEAR_TONE_MAPPING",[ch]:"REINHARD_TONE_MAPPING",[hh]:"CINEON_TONE_MAPPING",[uh]:"ACES_FILMIC_TONE_MAPPING",[dh]:"AGX_TONE_MAPPING",[ph]:"NEUTRAL_TONE_MAPPING",[fh]:"CUSTOM_TONE_MAPPING"};function bx(i,e,t,n,s,r){let o=new Rn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Lt;h.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new bt([0,2,0,0,2,0],2));let f=new sl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new pt(h,f),u=new as(-1,1,1,-1,0,1),g=null,v=null,m=!1,d,y=null,b=[],M=!1;this.setSize=function(C,E){o.setSize(C,E),a!==null&&a.setSize(C,E),l!==null&&l.setSize(C,E);for(let x=0;x<b.length;x++){let A=b[x];A.setSize&&A.setSize(C,E)}},this.setEffects=function(C){b=C,M=b.length>0&&b[0].isRenderPass===!0;let E=o.width,x=o.height;b.length>0&&a===null&&(a=new Rn(E,x,{type:ci,depthBuffer:!1,stencilBuffer:!1}),l=new Rn(E,x,{type:ci,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&b.some(N=>N.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new rs(E,x),r===!0&&(c.format=ls,c.type=hr)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let N=0;N<b.length;N++){let I=b[N];I.setSize&&I.setSize(E,x),A&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(C,E){if(m||C.toneMapping===zi&&b.length===0)return!1;if(y=E,E!==null){let x=E.width,A=E.height;(o.width!==x||o.height!==A)&&this.setSize(x,A)}return M===!1&&C.setRenderTarget(o),d=C.toneMapping,C.toneMapping=zi,!0},this.hasRenderPass=function(){return M},this.end=function(C,E){C.toneMapping=d,m=!0;let x=o,A=a;for(let N=0;N<b.length;N++){let I=b[N];I.enabled!==!1&&(I.render(C,A,x,E),I.needsSwap!==!1&&(x=A,A=A===a?l:a))}if(g!==C.outputColorSpace||v!==C.toneMapping){g=C.outputColorSpace,v=C.toneMapping,f.defines={},wt.getTransfer(g)===Ut&&(f.defines.SRGB_TRANSFER="");let N=Sx[v];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,C.setRenderTarget(y),C.render(p,u),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var sd=new Un,rd=new rs(1,1),od=new Eo(1),ad=new yo,ld=new Ja,cd=new Ao,Ff=[],Bf=[],zf=new Float32Array(16),kf=new Float32Array(9),Gf=new Float32Array(4);function Kr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ff[s];if(r===void 0&&(r=new Float32Array(s),Ff[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function bn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function lc(i,e){let t=Bf[e];t===void 0&&(t=new Int32Array(e),Bf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Tx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;i.uniform2fv(this.addr,e),Tn(t,e)}}function Ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bn(t,e))return;i.uniform3fv(this.addr,e),Tn(t,e)}}function Ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;i.uniform4fv(this.addr,e),Tn(t,e)}}function Cx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Tn(t,e)}else{if(bn(t,n))return;Gf.set(n),i.uniformMatrix2fv(this.addr,!1,Gf),Tn(t,n)}}function Rx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Tn(t,e)}else{if(bn(t,n))return;kf.set(n),i.uniformMatrix3fv(this.addr,!1,kf),Tn(t,n)}}function Ix(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Tn(t,e)}else{if(bn(t,n))return;zf.set(n),i.uniformMatrix4fv(this.addr,!1,zf),Tn(t,n)}}function Px(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;i.uniform2iv(this.addr,e),Tn(t,e)}}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;i.uniform3iv(this.addr,e),Tn(t,e)}}function Nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;i.uniform4iv(this.addr,e),Tn(t,e)}}function Ux(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;i.uniform2uiv(this.addr,e),Tn(t,e)}}function Fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;i.uniform3uiv(this.addr,e),Tn(t,e)}}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;i.uniform4uiv(this.addr,e),Tn(t,e)}}function cc(i){return i.version===0&&(i.compareFunction=wh,i.needsUpdate=!0),i}function zx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=cc(rd):r=sd,t.setTexture2D(e||r,s)}function kx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ld,s)}function Gx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=cc(od):r=cd,t.setTextureCube(e||r,s)}function Hx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ad,s)}function Vx(i){switch(i){case 5126:return Tx;case 35664:return wx;case 35665:return Ax;case 35666:return Ex;case 35674:return Cx;case 35675:return Rx;case 35676:return Ix;case 5124:case 35670:return Px;case 35667:case 35671:return Lx;case 35668:case 35672:return Dx;case 35669:case 35673:return Nx;case 5125:return Ux;case 36294:return Ox;case 36295:return Fx;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return zx;case 35679:case 36299:case 36307:return kx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return Hx}}function Wx(i,e){i.uniform1fv(this.addr,e)}function Xx(i,e){let t=Kr(e,this.size,2);i.uniform2fv(this.addr,t)}function qx(i,e){let t=Kr(e,this.size,3);i.uniform3fv(this.addr,t)}function Yx(i,e){let t=Kr(e,this.size,4);i.uniform4fv(this.addr,t)}function Zx(i,e){let t=Kr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Jx(i,e){let t=Kr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Kx(i,e){let t=Kr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $x(i,e){i.uniform1iv(this.addr,e)}function Qx(i,e){i.uniform2iv(this.addr,e)}function jx(i,e){i.uniform3iv(this.addr,e)}function e_(i,e){i.uniform4iv(this.addr,e)}function t_(i,e){i.uniform1uiv(this.addr,e)}function n_(i,e){i.uniform2uiv(this.addr,e)}function i_(i,e){i.uniform3uiv(this.addr,e)}function s_(i,e){i.uniform4uiv(this.addr,e)}function r_(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=cc(rd):o=sd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function o_(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ld,r[o])}function a_(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=cc(od):o=cd;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function l_(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ad,r[o])}function c_(i){switch(i){case 5126:return Wx;case 35664:return Xx;case 35665:return qx;case 35666:return Yx;case 35674:return Zx;case 35675:return Jx;case 35676:return Kx;case 5124:case 35670:return $x;case 35667:case 35671:return Qx;case 35668:case 35672:return jx;case 35669:case 35673:return e_;case 5125:return t_;case 36294:return n_;case 36295:return i_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return l_}}var zh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vx(t.type)}},kh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=c_(t.type)}},Gh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Fh=/(\w+)(\])?(\[|\.)?/g;function Hf(i,e){i.seq.push(e),i.map[e.id]=e}function h_(i,e,t){let n=i.name,s=n.length;for(Fh.lastIndex=0;;){let r=Fh.exec(n),o=Fh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Hf(t,c===void 0?new zh(a,i,e):new kh(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Gh(a),Hf(t,f)),t=f}}}var Jr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);h_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Vf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var u_=37297,f_=0;function d_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Wf=new ft;function p_(i){wt._getMatrix(Wf,wt.workingColorSpace,i);let e=`mat3( ${Wf.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(i)){case _o:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return ot("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Xf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+d_(i.getShaderSource(e),a)}else return r}function m_(i,e){let t=p_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var g_={[lh]:"Linear",[ch]:"Reinhard",[hh]:"Cineon",[uh]:"ACESFilmic",[dh]:"AgX",[ph]:"Neutral",[fh]:"Custom"};function x_(i,e){let t=g_[e];return t===void 0?(ot("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rc=new V;function __(){wt.getLuminanceCoefficients(rc);let i=rc.x.toFixed(4),e=rc.y.toFixed(4),t=rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function y_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function M_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function jo(i){return i!==""}function qf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Yf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var S_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hh(i){return i.replace(S_,b_)}function b_(i,e){let t=_t[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Hh(t)}var T_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zf(i){return i.replace(T_,w_)}function w_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var A_={[Vo]:"SHADOWMAP_TYPE_PCF",[Xr]:"SHADOWMAP_TYPE_VSM"};function E_(i){return A_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var C_={[Yr]:"ENVMAP_MODE_REFRACTION"};function R_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":C_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var I_={[ah]:"ENVMAP_BLENDING_MULTIPLY",[hf]:"ENVMAP_BLENDING_MIX",[uf]:"ENVMAP_BLENDING_ADD"};function P_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":I_[i.combine]||"ENVMAP_BLENDING_NONE"}function L_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=E_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=R_(t),f=P_(t),p=v_(t),u=y_(r),g=s.createProgram(),v,m,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(jo).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(jo).join(`
`),m.length>0&&(m+=`
`)):(v=[Jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),m=[Jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?_t.tonemapping_pars_fragment:"",t.toneMapping!==zi?x_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,m_("linearToOutputTexel",t.outputColorSpace),__(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jo).join(`
`)),o=Hh(o),o=qf(o,t),o=Yf(o,t),a=Hh(a),a=qf(a,t),a=Yf(a,t),o=Zf(o),a=Zf(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=d+v+o,b=d+m+a,M=Vf(s,s.VERTEX_SHADER,y),C=Vf(s,s.FRAGMENT_SHADER,b);s.attachShader(g,M),s.attachShader(g,C),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(I){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(M)||"",Z=s.getShaderInfoLog(C)||"",S=R.trim(),W=U.trim(),F=Z.trim(),H=!0,ie=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,C);else{let G=Xf(s,M,"vertex"),Q=Xf(s,C,"fragment");ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+S+`
`+G+`
`+Q)}else S!==""?ot("WebGLProgram: Program Info Log:",S):(W===""||F==="")&&(ie=!1);ie&&(I.diagnostics={runnable:H,programLog:S,vertexShader:{log:W,prefix:v},fragmentShader:{log:F,prefix:m}})}s.deleteShader(M),s.deleteShader(C),x=new Jr(s,g),A=M_(s,g)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let A;this.getAttributes=function(){return A===void 0&&E(this),A};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(g,u_)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=f_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=C,this}var D_=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Wh(e),t.set(e,n)),n}},Wh=class{constructor(e){this.id=D_++,this.code=e,this.usedTimes=0}};function N_(i){return i===zs||i===Jo||i===Ko}function U_(i,e,t,n,s,r){let o=new Mo,a=new Vh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,A,N,I,R,U){let Z=I.fog,S=R.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=e.get(x.envMap||W,F),ie=p[x.type],G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&ot("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let Q=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,ee=Q!==void 0?Q.length:0,ge=0;S.morphAttributes.position!==void 0&&(ge=1),S.morphAttributes.normal!==void 0&&(ge=2),S.morphAttributes.color!==void 0&&(ge=3);let Se,j,pe,ye;if(ie){let O=Gi[ie];Se=O.vertexShader,j=O.fragmentShader}else{Se=x.vertexShader,j=x.fragmentShader;let O=a.getVertexShaderStage(x),Te=a.getFragmentShaderStage(x);a.update(x,O,Te),pe=O.id,ye=Te.id}let ue=i.getRenderTarget(),te=i.state.buffers.depth.getReversed(),Ie=R.isInstancedMesh===!0,Ae=R.isBatchedMesh===!0,_e=!!x.map,me=!!x.matcap,ze=!!H,oe=ze&&H.isPMREMTexture===!0,Me=!!x.aoMap,Ce=!!x.lightMap,Ue=!!x.bumpMap&&x.wireframe===!1,Pe=!!x.normalMap,Ke=!!x.displacementMap,He=!!x.emissiveMap,Le=!!x.metalnessMap,ke=!!x.roughnessMap,et=x.anisotropy>0,L=x.clearcoat>0,$e=x.diffuseRoughness>0,Be=x.dispersion>0,Je=x.retroreflectivity>0,ce=x.iridescence>0,je=x.sheen>0,we=x.transmission>0,Ve=et&&!!x.anisotropyMap,T=L&&!!x.clearcoatMap,_=L&&!!x.clearcoatNormalMap,$=L&&!!x.clearcoatRoughnessMap,B=$e&&!!x.diffuseRoughnessMap,k=ce&&!!x.iridescenceMap,he=ce&&!!x.iridescenceThicknessMap,ae=je&&!!x.sheenColorMap,K=je&&!!x.sheenRoughnessMap,ne=!!x.specularMap,be=!!x.specularColorMap,D=!!x.specularIntensityMap,re=we&&!!x.transmissionMap,P=we&&!!x.thicknessMap,se=!!x.gradientMap,le=!!x.alphaMap,fe=x.alphaTest>0,ve=!!x.alphaHash,z=!!x.extensions,q=zi;x.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(q=i.toneMapping);let xe=oe?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Re={shaderID:ie,shaderType:x.type,shaderName:x.name,vertexShader:Se,fragmentShader:j,defines:x.defines,customVertexShaderID:pe,customFragmentShaderID:ye,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:Ae,batchingColor:Ae&&R._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&R.instanceColor!==null,instancingMorph:Ie&&R.morphTexture!==null,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:_e,matcap:me,envMap:ze,envMapMode:ze&&H.mapping,envMapPMREM:oe,envMapMaxLod:oe?xe.length-1:null,envMapSize:oe?xe[0].width:null,aoMap:Me,lightMap:Ce,bumpMap:Ue,normalMap:Pe,displacementMap:Ke,emissiveMap:He,normalMapObjectSpace:Pe&&x.normalMapType===pf,normalMapTangentSpace:Pe&&x.normalMapType===nc,packedNormalMap:Pe&&x.normalMapType===nc&&N_(x.normalMap.format),metalnessMap:Le,roughnessMap:ke,anisotropy:et,anisotropyMap:Ve,clearcoat:L,clearcoatMap:T,clearcoatNormalMap:_,clearcoatRoughnessMap:$,diffuseRoughness:$e,diffuseRoughnessMap:B,dispersion:Be,retroreflection:Je,iridescence:ce,iridescenceMap:k,iridescenceThicknessMap:he,sheen:je,sheenColorMap:ae,sheenRoughnessMap:K,specularMap:ne,specularColorMap:be,specularIntensityMap:D,transmission:we,transmissionMap:re,thicknessMap:P,gradientMap:se,opaque:x.transparent===!1&&x.blending===qr&&x.alphaToCoverage===!1,alphaMap:le,alphaTest:fe,alphaHash:ve,combine:x.combine,mapUv:_e&&u(x.map.channel),aoMapUv:Me&&u(x.aoMap.channel),lightMapUv:Ce&&u(x.lightMap.channel),bumpMapUv:Ue&&u(x.bumpMap.channel),normalMapUv:Pe&&u(x.normalMap.channel),displacementMapUv:Ke&&u(x.displacementMap.channel),emissiveMapUv:He&&u(x.emissiveMap.channel),metalnessMapUv:Le&&u(x.metalnessMap.channel),roughnessMapUv:ke&&u(x.roughnessMap.channel),anisotropyMapUv:Ve&&u(x.anisotropyMap.channel),clearcoatMapUv:T&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:_&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:B&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:k&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:he&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&u(x.sheenRoughnessMap.channel),specularMapUv:ne&&u(x.specularMap.channel),specularColorMapUv:be&&u(x.specularColorMap.channel),specularIntensityMapUv:D&&u(x.specularIntensityMap.channel),transmissionMapUv:re&&u(x.transmissionMap.channel),thicknessMapUv:P&&u(x.thicknessMap.channel),alphaMapUv:le&&u(x.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(Pe||et),vertexNormals:!!S.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!S.attributes.uv&&(_e||le),fog:!!Z,useFog:x.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||S.attributes.normal===void 0&&Pe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:te,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:S.attributes.position!==void 0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ge,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:U.filter(O=>O.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:q,decodeVideoTexture:_e&&x.map.isVideoTexture===!0&&wt.getTransfer(x.map.colorSpace)===Ut,decodeVideoTextureEmissive:He&&x.emissiveMap.isVideoTexture===!0&&wt.getTransfer(x.emissiveMap.colorSpace)===Ut,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Zn,flipSided:x.side===Hn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:z&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(z&&x.extensions.multiDraw===!0||Ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function v(x){let A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)A.push(N),A.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(m(A,x),d(A,x),A.push(i.outputColorSpace)),A.push(x.customProgramCacheKey),A.join()}function m(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapPMREM),x.push(A.envMapMaxLod),x.push(A.envMapSize),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.diffuseRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbes),x.push(A.numLightProbeGrids),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function d(x,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let A=p[x.type],N;if(A){let I=Gi[A];N=If.clone(I.uniforms)}else N=x.uniforms;return N}function b(x,A){let N=h.get(A);return N!==void 0?++N.usedTimes:(N=new L_(i,A,x,s),c.push(N),h.set(A,N)),N}function M(x){if(--x.usedTimes===0){let A=c.indexOf(x);c[A]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function C(x){a.remove(x)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:y,acquireProgram:b,releaseProgram:M,releaseShaderCache:C,programs:c,dispose:E}}function O_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function F_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Kf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $f(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(p){let u=0;return p.isInstancedMesh&&(u+=2),p.isSkinnedMesh&&(u+=1),u}function a(p,u,g,v,m,d){let y=i[e];return y===void 0?(y={id:p.id,object:p,geometry:u,material:g,materialVariant:o(p),groupOrder:v,renderOrder:p.renderOrder,z:m,group:d},i[e]=y):(y.id=p.id,y.object=p,y.geometry=u,y.material=g,y.materialVariant=o(p),y.groupOrder=v,y.renderOrder=p.renderOrder,y.z=m,y.group=d),e++,y}function l(p,u,g,v,m,d,y){y.reversedDepth===!0&&(m=-m);let b=a(p,u,g,v,m,d);g.transmission>0?n.push(b):g.transparent===!0?s.push(b):t.push(b)}function c(p,u,g,v,m,d){let y=a(p,u,g,v,m,d);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function h(p,u){t.length>1&&t.sort(p||F_),n.length>1&&n.sort(u||Kf),s.length>1&&s.sort(u||Kf)}function f(){for(let p=e,u=i.length;p<u;p++){let g=i[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function B_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new $f,i.set(n,[o])):s>=r.length?(o=new $f,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function z_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new st};break;case"SpotLight":t={position:new V,direction:new V,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function k_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var G_=0;function H_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function V_(i){let e=new z_,t=k_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let s=new V,r=new Jt,o=new Jt;function a(c){let h=0,f=0,p=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let u=0,g=0,v=0,m=0,d=0,y=0,b=0,M=0,C=0,E=0,x=0,A=0,N=0,I=0;c.sort(H_);for(let U=0,Z=c.length;U<Z;U++){let S=c[U],W=S.color,F=S.intensity,H=S.distance,ie=null;if(S.shadow&&S.shadow.map&&(S.shadow.map.texture.format===zs?ie=S.shadow.map.texture:ie=S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)h+=W.r*F,f+=W.g*F,p+=W.b*F;else if(S.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(S.sh.coefficients[G],F);I++}else if(S.isSunLight){let G=e.get(S);if(G.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let Q=S.shadow,ee=t.get(S);ee.shadowIntensity=Q.intensity,ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[g]=ee,n.sunShadowMap[g]=ie;let ge=Q.getViewportCount();for(let Se=0;Se<ge;Se++)n.sunShadowMatrix[v+Se]=Q.getMatrix(Se),n.sunShadowCascade[v+Se]=Q._cascadeData[Se];v+=ge,g++}n.sun[u]=G,u++}else if(S.isDirectionalLight){let G=e.get(S);if(G.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let Q=S.shadow,ee=t.get(S);ee.shadowIntensity=Q.intensity,ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize=Q.mapSize,n.directionalShadow[m]=ee,n.directionalShadowMap[m]=ie,n.directionalShadowMatrix[m]=S.shadow.matrix,C++}n.directional[m]=G,m++}else if(S.isSpotLight){let G=e.get(S);G.position.setFromMatrixPosition(S.matrixWorld),G.color.copy(W).multiplyScalar(F),G.distance=H,G.coneCos=Math.cos(S.angle),G.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),G.decay=S.decay,n.spot[y]=G;let Q=S.shadow;if(S.map&&(n.spotLightMap[A]=S.map,A++,Q.updateMatrices(S),S.castShadow&&N++),n.spotLightMatrix[y]=Q.matrix,S.castShadow){let ee=t.get(S);ee.shadowIntensity=Q.intensity,ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize=Q.mapSize,n.spotShadow[y]=ee,n.spotShadowMap[y]=ie,x++}y++}else if(S.isRectAreaLight){let G=e.get(S);G.color.copy(W).multiplyScalar(F),G.halfWidth.set(S.width*.5,0,0),G.halfHeight.set(0,S.height*.5,0),n.rectArea[b]=G,b++}else if(S.isPointLight){let G=e.get(S);if(G.color.copy(S.color).multiplyScalar(S.intensity),G.distance=S.distance,G.decay=S.decay,S.castShadow){let Q=S.shadow,ee=t.get(S);ee.shadowIntensity=Q.intensity,ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize=Q.mapSize,ee.shadowCameraNear=Q.camera.near,ee.shadowCameraFar=Q.camera.far,n.pointShadow[d]=ee,n.pointShadowMap[d]=ie,n.pointShadowMatrix[d]=S.shadow.matrix,E++}n.point[d]=G,d++}else if(S.isHemisphereLight){let G=e.get(S);G.skyColor.copy(S.color).multiplyScalar(F),G.groundColor.copy(S.groundColor).multiplyScalar(F),n.hemi[M]=G,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ze.LTC_FLOAT_1,n.rectAreaLTC2=Ze.LTC_FLOAT_2):(n.rectAreaLTC1=Ze.LTC_HALF_1,n.rectAreaLTC2=Ze.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=p;let R=n.hash;(R.sunLength!==u||R.directionalLength!==m||R.pointLength!==d||R.spotLength!==y||R.rectAreaLength!==b||R.hemiLength!==M||R.numSunShadows!==g||R.numDirectionalShadows!==C||R.numPointShadows!==E||R.numSpotShadows!==x||R.numSpotMaps!==A||R.numLightProbes!==I)&&(n.sun.length=u,n.directional.length=m,n.spot.length=y,n.rectArea.length=b,n.point.length=d,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+A-N,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=I,R.sunLength=u,R.directionalLength=m,R.pointLength=d,R.spotLength=y,R.rectAreaLength=b,R.hemiLength=M,R.numSunShadows=g,R.numDirectionalShadows=C,R.numPointShadows=E,R.numSpotShadows=x,R.numSpotMaps=A,R.numLightProbes=I,n.version=G_++)}function l(c,h){let f=0,p=0,u=0,g=0,v=0,m=0,d=h.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let M=c[y];if(M.isSunLight){let C=n.sun[f];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(d),f++}else if(M.isDirectionalLight){let C=n.directional[p];C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(d),p++}else if(M.isSpotLight){let C=n.spot[g];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(d),C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(d),g++}else if(M.isRectAreaLight){let C=n.rectArea[v];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(d),o.identity(),r.copy(M.matrixWorld),r.premultiply(d),o.extractRotation(r),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let C=n.point[u];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(d),u++}else if(M.isHemisphereLight){let C=n.hemi[m];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(d),m++}}}return{setup:a,setupView:l,state:n}}function Qf(i){let e=new V_(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function W_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Qf(i),e.set(s,[a])):r>=o.length?(a=new Qf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var X_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q_=`uniform sampler2D shadow_pass;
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
}`,Y_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Z_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],jf=new Jt,Qo=new V,Bh=new V;function J_(i,e,t){let n=new Es,s=new Ne,r=new Ne,o=new kt,a=new rl,l=new ol,c={},h=t.maxTextureSize,f={[Fs]:Hn,[Hn]:Fs,[Zn]:Zn},p=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:X_,fragmentShader:q_}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let g=new Lt;g.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new pt(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vo;let d=this.type;this.render=function(E,x,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Wu&&(ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vo);let N=i.getRenderTarget(),I=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ar),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let Z=d!==this.type;Z&&x.traverse(function(S){S.material&&(Array.isArray(S.material)?S.material.forEach(W=>W.needsUpdate=!0):S.material.needsUpdate=!0)});for(let S=0,W=E.length;S<W;S++){let F=E[S],H=F.shadow;if(H===void 0){ot("WebGLShadowMap:",F,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ie=H.getFrameExtents();s.multiply(ie),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ie.x),s.x=r.x*ie.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ie.y),s.y=r.y*ie.y,H.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=G,H.map===null||Z===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Xr){if(F.isPointLight){ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Rn(s.x,s.y,{format:zs,type:ci,minFilter:kn,magFilter:kn,generateMipmaps:!1}),H.map.texture.name=F.name+".shadowMap",H.map.depthTexture=new rs(s.x,s.y,Ai),H.map.depthTexture.name=F.name+".shadowMapDepth",H.map.depthTexture.format=ns,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=An,H.map.depthTexture.magFilter=An}else F.isPointLight?(H.map=new ea(s.x),H.map.depthTexture=new Eo(s.x,wi)):(H.map=new Rn(s.x,s.y),H.map.depthTexture=new rs(s.x,s.y,wi)),H.map.depthTexture.name=F.name+".shadowMap",H.map.depthTexture.format=ns,this.type===Vo?(H.map.depthTexture.compareFunction=G?Th:bh,H.map.depthTexture.minFilter=kn,H.map.depthTexture.magFilter=kn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=An,H.map.depthTexture.magFilter=An);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let Q=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();F.isPointLight!==!0&&H.updateMatrices(F,A);let ee=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:A.layers;for(let ge=0;ge<Q;ge++){let Se=H.getCamera(ge);if(F.isPointLight){let j=H.camera,pe=H.matrix,ye=F.distance||j.far;ye!==j.far&&(j.far=ye,j.updateProjectionMatrix()),Qo.setFromMatrixPosition(F.matrixWorld),j.position.copy(Qo),Bh.copy(j.position),Bh.add(Y_[ge]),j.up.copy(Z_[ge]),j.lookAt(Bh),j.updateMatrixWorld(),pe.makeTranslation(-Qo.x,-Qo.y,-Qo.z),jf.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),H._frustum.setFromProjectionMatrix(jf,j.coordinateSystem,j.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,ge),i.clear();else{ge===0&&(i.setRenderTarget(H.map),i.clear());let j=H.getViewport(ge);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),U.viewport(o)}n=H.getFrustum(ge),M(x,A,Se,F,ee,this.type)}H.isPointLightShadow!==!0&&this.type===Xr&&y(H,A),H.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(N,I,R)};function y(E,x){let A=e.update(v);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null?E.mapPass=new Rn(s.x,s.y,{format:zs,type:ci}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),p.uniforms.shadow_pass.value=E.map.depthTexture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,A,p,v,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,A,u,v,null)}function b(E,x,A,N){let I=null,R=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)I=R;else if(I=A.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=I.uuid,Z=x.uuid,S=c[U];S===void 0&&(S={},c[U]=S);let W=S[Z];W===void 0&&(W=I.clone(),S[Z]=W,x.addEventListener("dispose",C)),I=W}if(I.visible=x.visible,I.wireframe=x.wireframe,N===Xr?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:f[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,A.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let U=i.properties.get(I);U.light=A}return I}function M(E,x,A,N,I,R){if(E.visible===!1)return;if(E.layers.test(I)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&R===Xr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let S=e.update(E),W=E.material;if(Array.isArray(W)){let F=S.groups;for(let H=0,ie=F.length;H<ie;H++){let G=F[H],Q=W[G.materialIndex];if(Q&&Q.visible){let ee=b(E,Q,N,R);E.onBeforeShadow(i,E,x,A,S,ee,G),i.renderBufferDirect(A,null,S,ee,E,G),E.onAfterShadow(i,E,x,A,S,ee,G)}}}else if(W.visible){let F=b(E,W,N,R);E.onBeforeShadow(i,E,x,A,S,F,null),i.renderBufferDirect(A,null,S,F,E,null),E.onAfterShadow(i,E,x,A,S,F,null)}}let Z=E.children;for(let S=0,W=Z.length;S<W;S++)M(Z[S],x,A,N,I,R)}function C(E){E.target.removeEventListener("dispose",C);for(let A in c){let N=c[A],I=E.target.uuid;I in N&&(N[I].dispose(),delete N[I])}}}function K_(i,e){function t(){let D=!1,re=new kt,P=null,se=new kt(0,0,0,0);return{setMask:function(le){P!==le&&!D&&(i.colorMask(le,le,le,le),P=le)},setLocked:function(le){D=le},setClear:function(le,fe,ve,z,q){q===!0&&(le*=z,fe*=z,ve*=z),re.set(le,fe,ve,z),se.equals(re)===!1&&(i.clearColor(le,fe,ve,z),se.copy(re))},reset:function(){D=!1,P=null,se.set(-1,0,0,0)}}}function n(){let D=!1,re=!1,P=null,se=null,le=null;return{setReversed:function(fe){if(re!==fe){let ve=e.get("EXT_clip_control");fe?ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.ZERO_TO_ONE_EXT):ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.NEGATIVE_ONE_TO_ONE_EXT),re=fe;let z=le;le=null,this.setClear(z)}},getReversed:function(){return re},setTest:function(fe){fe?te(i.DEPTH_TEST):Ie(i.DEPTH_TEST)},setMask:function(fe){P!==fe&&!D&&(i.depthMask(fe),P=fe)},setFunc:function(fe){if(re&&(fe=Tf[fe]),se!==fe){switch(fe){case Fa:i.depthFunc(i.NEVER);break;case Ba:i.depthFunc(i.ALWAYS);break;case za:i.depthFunc(i.LESS);break;case Pr:i.depthFunc(i.LEQUAL);break;case ka:i.depthFunc(i.EQUAL);break;case Ga:i.depthFunc(i.GEQUAL);break;case Ha:i.depthFunc(i.GREATER);break;case Va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}se=fe}},setLocked:function(fe){D=fe},setClear:function(fe){le!==fe&&(le=fe,re&&(fe=1-fe),i.clearDepth(fe))},reset:function(){D=!1,P=null,se=null,le=null,re=!1}}}function s(){let D=!1,re=null,P=null,se=null,le=null,fe=null,ve=null,z=null,q=null;return{setTest:function(xe){D||(xe?te(i.STENCIL_TEST):Ie(i.STENCIL_TEST))},setMask:function(xe){re!==xe&&!D&&(i.stencilMask(xe),re=xe)},setFunc:function(xe,Re,O){(P!==xe||se!==Re||le!==O)&&(i.stencilFunc(xe,Re,O),P=xe,se=Re,le=O)},setOp:function(xe,Re,O){(fe!==xe||ve!==Re||z!==O)&&(i.stencilOp(xe,Re,O),fe=xe,ve=Re,z=O)},setLocked:function(xe){D=xe},setClear:function(xe){q!==xe&&(i.clearStencil(xe),q=xe)},reset:function(){D=!1,re=null,P=null,se=null,le=null,fe=null,ve=null,z=null,q=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},f={},p={},u=new WeakMap,g=[],v=null,m=!1,d=null,y=null,b=null,M=null,C=null,E=null,x=null,A=new st(0,0,0),N=0,I=!1,R=null,U=null,Z=null,S=null,W=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ie=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=ie>=1):G.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=ie>=2);let Q=null,ee={},ge=i.getParameter(i.SCISSOR_BOX),Se=i.getParameter(i.VIEWPORT),j=new kt().fromArray(ge),pe=new kt().fromArray(Se);function ye(D,re,P,se){let le=new Uint8Array(4),fe=i.createTexture();i.bindTexture(D,fe),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ve=0;ve<P;ve++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,se,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(re+ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return fe}let ue={};ue[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(i.DEPTH_TEST),o.setFunc(Pr),Ue(!1),Pe(nh),te(i.CULL_FACE),Me(ar);function te(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Ie(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Ae(D,re){return p[D]!==re?(i.bindFramebuffer(D,re),p[D]=re,D===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=re),D===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=re),!0):!1}function _e(D,re){let P=g,se=!1;if(D){P=u.get(re),P===void 0&&(P=[],u.set(re,P));let le=D.textures;if(P.length!==le.length||P[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,ve=le.length;fe<ve;fe++)P[fe]=i.COLOR_ATTACHMENT0+fe;P.length=le.length,se=!0}}else P[0]!==i.BACK&&(P[0]=i.BACK,se=!0);se&&i.drawBuffers(P)}function me(D){return v!==D?(i.useProgram(D),v=D,!0):!1}let ze={[lr]:i.FUNC_ADD,[qu]:i.FUNC_SUBTRACT,[Yu]:i.FUNC_REVERSE_SUBTRACT};ze[Zu]=i.MIN,ze[Ju]=i.MAX;let oe={[Ku]:i.ZERO,[$u]:i.ONE,[Qu]:i.SRC_COLOR,[rh]:i.SRC_ALPHA,[rf]:i.SRC_ALPHA_SATURATE,[nf]:i.DST_COLOR,[ef]:i.DST_ALPHA,[ju]:i.ONE_MINUS_SRC_COLOR,[oh]:i.ONE_MINUS_SRC_ALPHA,[sf]:i.ONE_MINUS_DST_COLOR,[tf]:i.ONE_MINUS_DST_ALPHA,[of]:i.CONSTANT_COLOR,[af]:i.ONE_MINUS_CONSTANT_COLOR,[lf]:i.CONSTANT_ALPHA,[cf]:i.ONE_MINUS_CONSTANT_ALPHA};function Me(D,re,P,se,le,fe,ve,z,q,xe){if(D===ar){m===!0&&(Ie(i.BLEND),m=!1);return}if(m===!1&&(te(i.BLEND),m=!0),D!==Xu){if(D!==d||xe!==I){if((y!==lr||C!==lr)&&(i.blendEquation(i.FUNC_ADD),y=lr,C=lr),xe)switch(D){case qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ai:i.blendFunc(i.ONE,i.ONE);break;case ih:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ut("WebGLState: Invalid blending: ",D);break}else switch(D){case qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ai:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ih:ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sh:ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ut("WebGLState: Invalid blending: ",D);break}b=null,M=null,E=null,x=null,A.set(0,0,0),N=0,d=D,I=xe}return}le=le||re,fe=fe||P,ve=ve||se,(re!==y||le!==C)&&(i.blendEquationSeparate(ze[re],ze[le]),y=re,C=le),(P!==b||se!==M||fe!==E||ve!==x)&&(i.blendFuncSeparate(oe[P],oe[se],oe[fe],oe[ve]),b=P,M=se,E=fe,x=ve),(z.equals(A)===!1||q!==N)&&(i.blendColor(z.r,z.g,z.b,q),A.copy(z),N=q),d=D,I=!1}function Ce(D,re){D.side===Zn?Ie(i.CULL_FACE):te(i.CULL_FACE);let P=D.side===Hn;re&&(P=!P),Ue(P),D.blending===qr&&D.transparent===!1?Me(ar):Me(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let se=D.stencilWrite;a.setTest(se),se&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),He(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):Ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(D){R!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),R=D)}function Pe(D){D!==Hu?(te(i.CULL_FACE),D!==U&&(D===nh?i.cullFace(i.BACK):D===Vu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ie(i.CULL_FACE),U=D}function Ke(D){D!==Z&&(H&&i.lineWidth(D),Z=D)}function He(D,re,P){D?(te(i.POLYGON_OFFSET_FILL),(S!==re||W!==P)&&(S=re,W=P,o.getReversed()&&(re=-re,P=-P),i.polygonOffset(re,P))):Ie(i.POLYGON_OFFSET_FILL)}function Le(D){D?te(i.SCISSOR_TEST):Ie(i.SCISSOR_TEST)}function ke(D){D===void 0&&(D=i.TEXTURE0+F-1),Q!==D&&(i.activeTexture(D),Q=D)}function et(D,re,P){P===void 0&&(Q===null?P=i.TEXTURE0+F-1:P=Q);let se=ee[P];se===void 0&&(se={type:void 0,texture:void 0},ee[P]=se),(se.type!==D||se.texture!==re)&&(Q!==P&&(i.activeTexture(P),Q=P),i.bindTexture(D,re||ue[D]),se.type=D,se.texture=re)}function L(){let D=ee[Q];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function $e(){try{i.compressedTexImage2D(...arguments)}catch(D){ut("WebGLState:",D)}}function Be(){try{i.compressedTexImage3D(...arguments)}catch(D){ut("WebGLState:",D)}}function Je(){try{i.texSubImage2D(...arguments)}catch(D){ut("WebGLState:",D)}}function ce(){try{i.texSubImage3D(...arguments)}catch(D){ut("WebGLState:",D)}}function je(){try{i.compressedTexSubImage2D(...arguments)}catch(D){ut("WebGLState:",D)}}function we(){try{i.compressedTexSubImage3D(...arguments)}catch(D){ut("WebGLState:",D)}}function Ve(){try{i.texStorage2D(...arguments)}catch(D){ut("WebGLState:",D)}}function T(){try{i.texStorage3D(...arguments)}catch(D){ut("WebGLState:",D)}}function _(){try{i.texImage2D(...arguments)}catch(D){ut("WebGLState:",D)}}function $(){try{i.texImage3D(...arguments)}catch(D){ut("WebGLState:",D)}}function B(D){return f[D]!==void 0?f[D]:i.getParameter(D)}function k(D,re){f[D]!==re&&(i.pixelStorei(D,re),f[D]=re)}function he(D){j.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),j.copy(D))}function ae(D){pe.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),pe.copy(D))}function K(D,re){let P=c.get(re);P===void 0&&(P=new WeakMap,c.set(re,P));let se=P.get(D);se===void 0&&(se=i.getUniformBlockIndex(re,D.name),i.uniformBlockBinding(re,se,se),P.set(D,se))}function ne(D,re,P){let le=c.get(re).get(D);l[le]!==P&&(i.bindBufferBase(i.UNIFORM_BUFFER,le,P),l[le]=P)}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Q=null,ee={},p={},l={},u=new WeakMap,g=[],v=null,m=!1,d=null,y=null,b=null,M=null,C=null,E=null,x=null,A=new st(0,0,0),N=0,I=!1,R=null,U=null,Z=null,S=null,W=null,j.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:te,disable:Ie,bindFramebuffer:Ae,drawBuffers:_e,useProgram:me,setBlending:Me,setMaterial:Ce,setFlipSided:Ue,setCullFace:Pe,setLineWidth:Ke,setPolygonOffset:He,setScissorTest:Le,activeTexture:ke,bindTexture:et,unbindTexture:L,compressedTexImage2D:$e,compressedTexImage3D:Be,texImage2D:_,texImage3D:$,pixelStorei:k,getParameter:B,updateUBOMapping:K,uniformBlockBinding:ne,texStorage2D:Ve,texStorage3D:T,texSubImage2D:Je,texSubImage3D:ce,compressedTexSubImage2D:je,compressedTexSubImage3D:we,scissor:he,viewport:ae,reset:be}}function $_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,h=new WeakMap,f=new Set,p,u=new WeakMap,g=new Set,v=new FinalizationRegistry(T=>g.delete(T)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(T,_){return m?new OffscreenCanvas(T,_):Dr("canvas")}function y(T,_,$){let B=1,k=Ve(T);if((k.width>$||k.height>$)&&(B=$/Math.max(k.width,k.height)),B<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let he=Math.floor(B*k.width),ae=Math.floor(B*k.height);p===void 0&&(p=d(he,ae));let K=_?d(he,ae):p;return K.width=he,K.height=ae,K.getContext("2d").drawImage(T,0,0,he,ae),ot("WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+he+"x"+ae+")."),K}else return"data"in T&&ot("WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),T;return T}function b(T){return T.generateMipmaps}function M(T){i.generateMipmap(T)}function C(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(T,_,$,B,k,he=!1){if(T!==null){if(i[T]!==void 0)return i[T];ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ae;B&&(ae=e.get("EXT_texture_norm16"),ae||ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=_;if(_===i.RED&&($===i.FLOAT&&(K=i.R32F),$===i.HALF_FLOAT&&(K=i.R16F),$===i.UNSIGNED_BYTE&&(K=i.R8),$===i.UNSIGNED_SHORT&&ae&&(K=ae.R16_EXT),$===i.SHORT&&ae&&(K=ae.R16_SNORM_EXT)),_===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(K=i.R8UI),$===i.UNSIGNED_SHORT&&(K=i.R16UI),$===i.UNSIGNED_INT&&(K=i.R32UI),$===i.BYTE&&(K=i.R8I),$===i.SHORT&&(K=i.R16I),$===i.INT&&(K=i.R32I)),_===i.RG&&($===i.FLOAT&&(K=i.RG32F),$===i.HALF_FLOAT&&(K=i.RG16F),$===i.UNSIGNED_BYTE&&(K=i.RG8),$===i.UNSIGNED_SHORT&&ae&&(K=ae.RG16_EXT),$===i.SHORT&&ae&&(K=ae.RG16_SNORM_EXT)),_===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(K=i.RG8UI),$===i.UNSIGNED_SHORT&&(K=i.RG16UI),$===i.UNSIGNED_INT&&(K=i.RG32UI),$===i.BYTE&&(K=i.RG8I),$===i.SHORT&&(K=i.RG16I),$===i.INT&&(K=i.RG32I)),_===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(K=i.RGB8UI),$===i.UNSIGNED_SHORT&&(K=i.RGB16UI),$===i.UNSIGNED_INT&&(K=i.RGB32UI),$===i.BYTE&&(K=i.RGB8I),$===i.SHORT&&(K=i.RGB16I),$===i.INT&&(K=i.RGB32I)),_===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),$===i.UNSIGNED_INT&&(K=i.RGBA32UI),$===i.BYTE&&(K=i.RGBA8I),$===i.SHORT&&(K=i.RGBA16I),$===i.INT&&(K=i.RGBA32I)),_===i.RGB&&($===i.UNSIGNED_SHORT&&ae&&(K=ae.RGB16_EXT),$===i.SHORT&&ae&&(K=ae.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),_===i.RGBA){let ne=he?_o:wt.getTransfer(k);$===i.FLOAT&&(K=i.RGBA32F),$===i.HALF_FLOAT&&(K=i.RGBA16F),$===i.UNSIGNED_BYTE&&(K=ne===Ut?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&ae&&(K=ae.RGBA16_EXT),$===i.SHORT&&ae&&(K=ae.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(T,_){let $;return T?_===null||_===wi||_===hr?$=i.DEPTH24_STENCIL8:_===Ai?$=i.DEPTH32F_STENCIL8:_===Zr&&($=i.DEPTH24_STENCIL8,ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===wi||_===hr?$=i.DEPTH_COMPONENT24:_===Ai?$=i.DEPTH_COMPONENT32F:_===Zr&&($=i.DEPTH_COMPONENT16),$}function A(T,_){return b(T)===!0||T.isFramebufferTexture&&T.minFilter!==An&&T.minFilter!==kn?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function N(T){let _=new WeakRef(T);n.get(T).__ref=_,g.add(_),v.register(T,_,_)}function I(T){let _=n.get(T).__ref;_!==void 0&&(g.delete(_),v.unregister(_))}function R(T){Z(T.target)}function U(T){S(T.target)}function Z(T){T.removeEventListener("dispose",R),I(T),F(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&f.delete(T)}function S(T){T.removeEventListener("dispose",U),I(T),ie(T)}function W(){for(let T of g){let _=T.deref();_!==void 0&&(_.isRenderTarget===!0?S(_):Z(_))}g.clear(),f.clear()}function F(T){let _=n.get(T);if(_.__webglInit===void 0)return;let $=T.source,B=u.get($);if(B){let k=B[_.__cacheKey];k.usedTimes--,k.usedTimes===0&&H(T),Object.keys(B).length===0&&u.delete($)}n.remove(T)}function H(T){let _=n.get(T);i.deleteTexture(_.__webglTexture);let $=T.source,B=u.get($);delete B[_.__cacheKey],o.memory.textures--}function ie(T){let _=n.get(T);_.__depthDisposeCallback&&_.__depthDisposeCallback();let $=T.depthTexture;if($&&$.renderTarget===T&&Z($),T.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(_.__webglFramebuffer[k]))for(let he=0;he<_.__webglFramebuffer[k].length;he++)i.deleteFramebuffer(_.__webglFramebuffer[k][he]);else i.deleteFramebuffer(_.__webglFramebuffer[k]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[k])}else{if(Array.isArray(_.__webglFramebuffer))for(let k=0;k<_.__webglFramebuffer.length;k++)i.deleteFramebuffer(_.__webglFramebuffer[k]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let k=0;k<_.__webglColorRenderbuffer.length;k++)_.__webglColorRenderbuffer[k]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[k]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let B=T.textures;for(let k=0,he=B.length;k<he;k++){let ae=n.get(B[k]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),o.memory.textures--),n.remove(B[k])}n.remove(T)}let G=0;function Q(){G=0}function ee(){return G}function ge(T){G=T}function Se(){let T=G;return T>=s.maxTextures&&ot("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,T}function j(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.mipmapsAutoUpdate),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function pe(T,_){let $=n.get(T);if(T.isVideoTexture&&je(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&$.__version!==T.version){let B=T.image;if(B===null)ot("WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)ot("WebGLRenderer: Texture marked for update but image is incomplete");else{Ce($,T,_);return}}else T.isExternalTexture&&($.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+_)}function ye(T,_){let $=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&$.__version!==T.version){Ce($,T,_);return}else T.isExternalTexture&&($.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+_)}function ue(T,_){let $=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&$.__version!==T.version){Ce($,T,_);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+_)}function te(T,_){let $=n.get(T);if(T.version>0&&$.__version!==T.version){Ue($,T,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+_)}let Ie={[Wa]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[Xa]:i.MIRRORED_REPEAT},Ae={[An]:i.NEAREST,[ff]:i.NEAREST_MIPMAP_NEAREST,[Wo]:i.NEAREST_MIPMAP_LINEAR,[kn]:i.LINEAR,[vl]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},_e={[gf]:i.NEVER,[wh]:i.ALWAYS,[xf]:i.LESS,[bh]:i.LEQUAL,[_f]:i.EQUAL,[Th]:i.GEQUAL,[vf]:i.GREATER,[yf]:i.NOTEQUAL};function me(T,_){if(_.type===Ai&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===kn||_.magFilter===vl||_.magFilter===Wo||_.magFilter===li||_.minFilter===kn||_.minFilter===vl||_.minFilter===Wo||_.minFilter===li)&&ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Ie[_.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Ie[_.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Ie[_.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Ae[_.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Ae[_.minFilter]),_.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,_e[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===An||_.minFilter!==Wo&&_.minFilter!==li||_.type===Ai&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ze(T,_){let $=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",R),N(_));let B=_.source,k=u.get(B);k===void 0&&(k={},u.set(B,k));let he=j(_);if(he!==T.__cacheKey){k[he]===void 0&&(k[he]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),k[he].usedTimes++;let ae=k[T.__cacheKey];ae!==void 0&&(k[T.__cacheKey].usedTimes--,ae.usedTimes===0&&H(_)),T.__cacheKey=he,T.__webglTexture=k[he].texture}return $}function oe(T,_,$){return Math.floor(Math.floor(T/$)/_)}function Me(T,_,$,B){let he=T.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,$,B,_.data);else{he.sort((D,re)=>D.start-re.start);let ae=0;for(let D=1;D<he.length;D++){let re=he[ae],P=he[D],se=re.start+re.count,le=oe(P.start,_.width,4),fe=oe(re.start,_.width,4);P.start<=se+1&&le===fe&&oe(P.start+P.count-1,_.width,4)===le?re.count=Math.max(re.count,P.start+P.count-re.start):(++ae,he[ae]=P)}he.length=ae+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),ne=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let D=0,re=he.length;D<re;D++){let P=he[D],se=Math.floor(P.start/4),le=Math.ceil(P.count/4),fe=se%_.width,ve=Math.floor(se/_.width),z=le,q=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve),t.texSubImage2D(i.TEXTURE_2D,0,fe,ve,z,q,$,B,_.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function Ce(T,_,$){let B=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(B=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(B=i.TEXTURE_3D);let k=ze(T,_),he=_.source;t.bindTexture(B,T.__webglTexture,i.TEXTURE0+$);let ae=n.get(he);if(he.version!==ae.__version||k===!0){if(t.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let q=wt.getPrimaries(wt.workingColorSpace),xe=_.colorSpace===cs?null:wt.getPrimaries(_.colorSpace),Re=_.colorSpace===cs||q===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let ne=y(_.image,!1,s.maxTextureSize);ne=we(_,ne);let be=r.convert(_.format,_.colorSpace),D=r.convert(_.type),re=E(_.internalFormat,be,D,_.normalized,_.colorSpace,_.isVideoTexture);me(B,_);let P,se=_.mipmaps,le=_.isVideoTexture!==!0,fe=ae.__version===void 0||k===!0,ve=he.dataReady,z=A(_,ne);if(_.isDepthTexture)re=x(_.format===ls,_.type),fe&&(le?t.texStorage2D(i.TEXTURE_2D,1,re,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,re,ne.width,ne.height,0,be,D,null));else if(_.isDataTexture)if(se.length>0){le&&fe&&t.texStorage2D(i.TEXTURE_2D,z,re,se[0].width,se[0].height);for(let q=0,xe=se.length;q<xe;q++)P=se[q],le?ve&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,P.width,P.height,be,D,P.data):t.texImage2D(i.TEXTURE_2D,q,re,P.width,P.height,0,be,D,P.data);_.generateMipmaps=!1}else le?(fe&&t.texStorage2D(i.TEXTURE_2D,z,re,ne.width,ne.height),ve&&Me(_,ne,be,D)):t.texImage2D(i.TEXTURE_2D,0,re,ne.width,ne.height,0,be,D,ne.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){le&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,z,re,se[0].width,se[0].height,ne.depth);for(let q=0,xe=se.length;q<xe;q++)if(P=se[q],_.format!==hi)if(be!==null)if(le){if(ve)if(_.layerUpdates.size>0){let Re=Oh(P.width,P.height,_.format,_.type);for(let O of _.layerUpdates){let Te=P.data.subarray(O*Re/P.data.BYTES_PER_ELEMENT,(O+1)*Re/P.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,O,P.width,P.height,1,be,Te)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,P.width,P.height,ne.depth,be,P.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,re,P.width,P.height,ne.depth,0,P.data,0,0);else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,P.width,P.height,ne.depth,be,D,P.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,re,P.width,P.height,ne.depth,0,be,D,P.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{le&&fe&&t.texStorage2D(i.TEXTURE_2D,z,re,se[0].width,se[0].height);for(let q=0,xe=se.length;q<xe;q++)P=se[q],_.format!==hi?be!==null?le?ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,P.width,P.height,be,P.data):t.compressedTexImage2D(i.TEXTURE_2D,q,re,P.width,P.height,0,P.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?ve&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,P.width,P.height,be,D,P.data):t.texImage2D(i.TEXTURE_2D,q,re,P.width,P.height,0,be,D,P.data)}else if(_.isDataArrayTexture)if(le){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,z,re,ne.width,ne.height,ne.depth),ve)if(_.layerUpdates.size>0){let q=Oh(ne.width,ne.height,_.format,_.type);for(let xe of _.layerUpdates){let Re=ne.data.subarray(xe*q/ne.data.BYTES_PER_ELEMENT,(xe+1)*q/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xe,ne.width,ne.height,1,be,D,Re)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,be,D,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,re,ne.width,ne.height,ne.depth,0,be,D,ne.data);else if(_.isData3DTexture)le?(fe&&t.texStorage3D(i.TEXTURE_3D,z,re,ne.width,ne.height,ne.depth),ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,be,D,ne.data)):t.texImage3D(i.TEXTURE_3D,0,re,ne.width,ne.height,ne.depth,0,be,D,ne.data);else if(_.isFramebufferTexture){if(fe)if(le)t.texStorage2D(i.TEXTURE_2D,z,re,ne.width,ne.height);else{let q=ne.width,xe=ne.height;for(let Re=0;Re<z;Re++)t.texImage2D(i.TEXTURE_2D,Re,re,q,xe,0,be,D,null),q>>=1,xe>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){let q=i.canvas;if(q.hasAttribute("layoutsubtree")||q.setAttribute("layoutsubtree","true"),ne.parentNode!==q){q.appendChild(ne),f.add(_),q.onpaint=xe=>{let Re=xe.changedElements;for(let O of f)Re.includes(O.image)&&(O.needsUpdate=!0)},q.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ne);else{let Re=i.RGBA,O=i.RGBA,Te=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Re,O,Te,ne)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(se.length>0){if(le&&fe){let q=Ve(se[0]);t.texStorage2D(i.TEXTURE_2D,z,re,q.width,q.height)}for(let q=0,xe=se.length;q<xe;q++)P=se[q],le?ve&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,be,D,P):t.texImage2D(i.TEXTURE_2D,q,re,be,D,P);_.generateMipmaps=!1}else if(le){if(fe){let q=Ve(ne);t.texStorage2D(i.TEXTURE_2D,z,re,q.width,q.height)}ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,D,ne)}else t.texImage2D(i.TEXTURE_2D,0,re,be,D,ne);b(_)&&_.mipmapsAutoUpdate===!0&&M(B),ae.__version=he.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function Ue(T,_,$){if(_.image.length!==6)return;let B=ze(T,_),k=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+$);let he=n.get(k);if(k.version!==he.__version||B===!0){t.activeTexture(i.TEXTURE0+$);let ae=wt.getPrimaries(wt.workingColorSpace),K=_.colorSpace===cs?null:wt.getPrimaries(_.colorSpace),ne=_.colorSpace===cs||ae===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let be=_.isCompressedTexture||_.image[0].isCompressedTexture,D=_.image[0]&&_.image[0].isDataTexture,re=[];for(let O=0;O<6;O++)!be&&!D?re[O]=y(_.image[O],!0,s.maxCubemapSize):re[O]=D?_.image[O].image:_.image[O],re[O]=we(_,re[O]);let P=re[0],se=r.convert(_.format,_.colorSpace),le=r.convert(_.type),fe=E(_.internalFormat,se,le,_.normalized,_.colorSpace),ve=_.isVideoTexture!==!0,z=he.__version===void 0||B===!0,q=k.dataReady,xe=A(_,P);me(i.TEXTURE_CUBE_MAP,_);let Re;if(_.isDepthTexture){if(fe=x(_.format===ls,_.type),z)if(ve)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,fe,P.width,P.height);else for(let O=0;O<6;O++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,fe,P.width,P.height,0,se,le,null)}else if(be){ve&&z&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,fe,P.width,P.height);for(let O=0;O<6;O++){Re=re[O].mipmaps;for(let Te=0;Te<Re.length;Te++){let Ye=Re[Te];_.format!==hi?se!==null?ve?q&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,Te,0,0,Ye.width,Ye.height,se,Ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,Te,fe,Ye.width,Ye.height,0,Ye.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,Te,0,0,Ye.width,Ye.height,se,le,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,Te,fe,Ye.width,Ye.height,0,se,le,Ye.data)}}}else{if(Re=_.mipmaps,ve&&z){Re.length>0&&xe++;let O=Ve(re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,fe,O.width,O.height)}for(let O=0;O<6;O++)if(D){ve?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,re[O].width,re[O].height,se,le,re[O].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,fe,re[O].width,re[O].height,0,se,le,re[O].data);for(let Te=0;Te<Re.length;Te++){let nt=Re[Te].image[O].image;ve?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,Te+1,0,0,nt.width,nt.height,se,le,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,Te+1,fe,nt.width,nt.height,0,se,le,nt.data)}}else{ve?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,se,le,re[O]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,fe,se,le,re[O]);for(let Te=0;Te<Re.length;Te++){let Ye=Re[Te];ve?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,Te+1,0,0,se,le,Ye.image[O]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,Te+1,fe,se,le,Ye.image[O])}}}b(_)&&_.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),he.__version=k.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function Pe(T,_,$,B,k,he){let ae=r.convert($.format,$.colorSpace),K=r.convert($.type),ne=E($.internalFormat,ae,K,$.normalized,$.colorSpace),be=n.get(_),D=n.get($);if(D.__renderTarget=_,!be.__hasExternalTextures){let re=Math.max(1,_.width>>he),P=Math.max(1,_.height>>he);k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?t.texImage3D(k,he,ne,re,P,_.depth,0,ae,K,null):t.texImage2D(k,he,ne,re,P,0,ae,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),ce(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,B,k,D.__webglTexture,0,Je(_)):(k===i.TEXTURE_2D||k>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,B,k,D.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(T,_,$){if(i.bindRenderbuffer(i.RENDERBUFFER,T),_.depthBuffer){let B=_.depthTexture,k=B&&B.isDepthTexture?B.type:null,he=x(_.stencilBuffer,k),ae=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ce(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Je(_),he,_.width,_.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Je(_),he,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,he,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,T)}else{let B=_.textures;for(let k=0;k<B.length;k++){let he=B[k],ae=r.convert(he.format,he.colorSpace),K=r.convert(he.type),ne=E(he.internalFormat,ae,K,he.normalized,he.colorSpace);ce(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Je(_),ne,_.width,_.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Je(_),ne,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ne,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function He(T,_,$){let B=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let k=n.get(_.depthTexture);k.__renderTarget=_;let he=B?_.depthTexture.image[0]:_.depthTexture.image;(!k.__webglTexture||he.width!==_.width||he.height!==_.height)&&(he.width=_.width,he.height=_.height,_.depthTexture.needsUpdate=!0),B?te(_.depthTexture,0):pe(_.depthTexture,0);let ae=k.__webglTexture,K=Je(_),ne=B?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,be=_.depthTexture.format===ls?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===ns)ce(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,ne,ae,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,be,ne,ae,0);else if(_.depthTexture.format===ls)ce(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,ne,ae,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,be,ne,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Le(T){let _=n.get(T),$=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let B=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),B){let k=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,B.removeEventListener("dispose",k)};B.addEventListener("dispose",k),_.__depthDisposeCallback=k}_.__boundDepthTexture=B}if(T.depthTexture&&!_.__autoAllocateDepthBuffer)if($)for(let B=0;B<6;B++)He(_.__webglFramebuffer[B],T,B);else T.texture.mipmaps.length>0?He(_.__webglFramebuffer[0],T,0):He(_.__webglFramebuffer,T,0);else if($){_.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[B]),_.__webglDepthbuffer[B]===void 0)_.__webglDepthbuffer[B]=i.createRenderbuffer(),Ke(_.__webglDepthbuffer[B],T,!1);else{let k=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=_.__webglDepthbuffer[B];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,he)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Ke(_.__webglDepthbuffer,T,!1);else{let k=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(T,_,$){let B=n.get(T);_!==void 0&&Pe(B.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Le(T)}function et(T){let _=T.texture,$=n.get(T),B=n.get(_);T.addEventListener("dispose",U),N(T);let k=T.textures,he=T.isWebGLCubeRenderTarget===!0,ae=k.length>1;if(ae||(B.__webglTexture===void 0&&(B.__webglTexture=i.createTexture()),B.__version=_.version,o.memory.textures++),he){$.__webglFramebuffer=[];for(let K=0;K<6;K++)if(_.mipmaps.length>0){$.__webglFramebuffer[K]=[];for(let ne=0;ne<_.mipmaps.length;ne++)$.__webglFramebuffer[K][ne]=i.createFramebuffer()}else $.__webglFramebuffer[K]=i.createFramebuffer()}else{if(_.mipmaps.length>0){$.__webglFramebuffer=[];for(let K=0;K<_.mipmaps.length;K++)$.__webglFramebuffer[K]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(ae)for(let K=0,ne=k.length;K<ne;K++){let be=n.get(k[K]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&ce(T)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let K=0;K<k.length;K++){let ne=k[K];$.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[K]);let be=r.convert(ne.format,ne.colorSpace),D=r.convert(ne.type),re=E(ne.internalFormat,be,D,ne.normalized,ne.colorSpace,T.isXRRenderTarget===!0),P=Je(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,P,re,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,$.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Ke($.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture),me(i.TEXTURE_CUBE_MAP,_);for(let K=0;K<6;K++)if(_.mipmaps.length>0)for(let ne=0;ne<_.mipmaps.length;ne++)Pe($.__webglFramebuffer[K][ne],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ne);else Pe($.__webglFramebuffer[K],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);b(_)?M(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(ae){for(let K=0,ne=k.length;K<ne;K++){let be=k[K],D=n.get(be),re=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(re=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,D.__webglTexture),me(re,be),Pe($.__webglFramebuffer,T,be,i.COLOR_ATTACHMENT0+K,re,0),b(be)&&M(re)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(K=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,B.__webglTexture),me(K,_),_.mipmaps.length>0)for(let ne=0;ne<_.mipmaps.length;ne++)Pe($.__webglFramebuffer[ne],T,_,i.COLOR_ATTACHMENT0,K,ne);else Pe($.__webglFramebuffer,T,_,i.COLOR_ATTACHMENT0,K,0);b(_)?M(K):_.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Le(T)}function L(T){let _=T.textures;for(let $=0,B=_.length;$<B;$++){let k=_[$];if(b(k)&&k.mipmapsAutoUpdate===!0){let he=C(T),ae=n.get(k).__webglTexture;t.bindTexture(he,ae),M(he),t.unbindTexture()}}}let $e=[];function Be(T){if(T.samples>0){if(ce(T)===!1){let _=T.textures,$=T.width,B=T.height,k=i.COLOR_BUFFER_BIT,he=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=n.get(T),K=_.length>1;if(K)for(let be=0;be<_.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let be=0;be<_.length;be++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(k|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(k|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ae.__webglColorRenderbuffer[be]);let D=n.get(_[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,$,B,0,0,$,B,k,i.NEAREST),l===!0&&($e.length=0,$e.push(i.COLOR_ATTACHMENT0+be),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&$e.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$e))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let be=0;be<_.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,ae.__webglColorRenderbuffer[be]);let D=n.get(_[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,D,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let _=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Je(T){return Math.min(s.maxSamples,T.samples)}function ce(T){let _=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function je(T){let _=o.render.frame;h.get(T)!==_&&(h.set(T,_),T.update())}function we(T,_){let $=T.colorSpace,B=T.format,k=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||$!==xo&&$!==cs&&(wt.getTransfer($)===Ut?(B!==hi||k!==Jn)&&ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ut("WebGLTextures: Unsupported texture color space:",$)),_}function Ve(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Se,this.resetTextureUnits=Q,this.getTextureUnits=ee,this.setTextureUnits=ge,this.setTexture2D=pe,this.setTexture2DArray=ye,this.setTexture3D=ue,this.setTextureCube=te,this.rebindTextures=ke,this.setupRenderTarget=et,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=ce,this.dispose=W}function Q_(i,e){function t(n,s=cs){let r,o=wt.getTransfer(s);if(n===Jn)return i.UNSIGNED_BYTE;if(n===Ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_h)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gh)return i.BYTE;if(n===xh)return i.SHORT;if(n===Zr)return i.UNSIGNED_SHORT;if(n===yl)return i.INT;if(n===wi)return i.UNSIGNED_INT;if(n===Ai)return i.FLOAT;if(n===ci)return i.HALF_FLOAT;if(n===yh)return i.ALPHA;if(n===Mh)return i.RGB;if(n===hi)return i.RGBA;if(n===ns)return i.DEPTH_COMPONENT;if(n===ls)return i.DEPTH_STENCIL;if(n===Sh)return i.RED;if(n===bl)return i.RED_INTEGER;if(n===zs)return i.RG;if(n===Tl)return i.RG_INTEGER;if(n===wl)return i.RGBA_INTEGER;if(n===Xo||n===qo||n===Yo||n===Zo)if(o===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===El||n===Cl||n===Rl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Jo||n===Ul)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Il||n===Pl)return o===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ll)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Dl)return r.COMPRESSED_R11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Jo)return r.COMPRESSED_RG11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ol||n===Fl||n===Bl||n===zl||n===kl||n===Gl||n===Hl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ol)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ql)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kl||n===$l||n===Ql)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Kl)return o===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jl||n===ec||n===Ko||n===tc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===jl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ko)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var j_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ev=`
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

}`,Xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Co(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pn({vertexShader:j_,fragmentShader:ev,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qh=class extends Bi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,p=null,u=null,g=null,v=typeof XRWebGLBinding<"u",m=new Xh,d={},y=t.getContextAttributes(),b=null,M=null,C=[],E=[],x=new Ne,A=null,N=null,I=new Nn;I.viewport=new kt;let R=new Nn;R.viewport=new kt;let U=[I,R],Z=new xl,S=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let pe=C[j];return pe===void 0&&(pe=new Fr,C[j]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(j){let pe=C[j];return pe===void 0&&(pe=new Fr,C[j]=pe),pe.getGripSpace()},this.getHand=function(j){let pe=C[j];return pe===void 0&&(pe=new Fr,C[j]=pe),pe.getHandSpace()};function F(j){let pe=E.indexOf(j.inputSource);if(pe===-1)return;let ye=C[pe];ye!==void 0&&(ye.update(j.inputSource,j.frame,c||o),ye.dispatchEvent({type:j.type,data:j.inputSource}))}function H(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",ie);for(let j=0;j<C.length;j++){let pe=E[j];pe!==null&&(E[j]=null,C[j].disconnect(pe))}S=null,W=null,m.reset();for(let j in d)delete d[j];if(e.setRenderTarget(b),u=null,p=null,f=null,s=null,M=null,Se.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(x.width,x.height,!1),N!==null){let j=N.camera;j.fov=N.fov,j.zoom=N.zoom,j.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",H),s.addEventListener("inputsourceschange",ie),y.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,ue=null,te=null;y.depth&&(te=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=y.stencil?ls:ns,ue=y.stencil?hr:wi);let Ie={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(Ie),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),M=new Rn(p.textureWidth,p.textureHeight,{format:hi,type:Jn,depthTexture:new rs(p.textureWidth,p.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let ye={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Rn(u.framebufferWidth,u.framebufferHeight,{format:hi,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Se.setContext(s),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(j){for(let pe=0;pe<j.removed.length;pe++){let ye=j.removed[pe],ue=E.indexOf(ye);ue>=0&&(E[ue]=null,C[ue].disconnect(ye))}for(let pe=0;pe<j.added.length;pe++){let ye=j.added[pe],ue=E.indexOf(ye);if(ue===-1){for(let Ie=0;Ie<C.length;Ie++)if(Ie>=E.length){E.push(ye),ue=Ie;break}else if(E[Ie]===null){E[Ie]=ye,ue=Ie;break}if(ue===-1)break}let te=C[ue];te&&te.connect(ye)}}function G(j,pe){pe===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(pe.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let pe=j.near,ye=j.far;m.texture!==null&&(m.depthNear>0&&(pe=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),Z.near=R.near=I.near=pe,Z.far=R.far=I.far=ye,(S!==Z.near||W!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),S=Z.near,W=Z.far),Z.layers.mask=j.layers.mask|6,I.layers.mask=Z.layers.mask&-5,R.layers.mask=Z.layers.mask&-3;let ue=j.parent,te=Z.cameras;G(Z,ue);for(let Ie=0;Ie<te.length;Ie++)G(te[Ie],ue);Z.projectionMatrix.copy(I.projectionMatrix),Z.projectionMatrixInverse.copy(I.projectionMatrixInverse),N===null&&j.isPerspectiveCamera&&(N={camera:j,fov:j.fov,zoom:j.zoom}),Q(j,Z,ue)};function Q(j,pe,ye){ye===null?j.matrix.copy(pe.matrixWorld):(j.matrix.copy(ye.matrixWorld),j.matrix.invert(),j.matrix.multiply(pe.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(pe.projectionMatrix),j.projectionMatrixInverse.copy(pe.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ur*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(j){l=j,p!==null&&(p.fixedFoveation=j),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Z)},this.getCameraTexture=function(j){return d[j]};let ee=null;function ge(j,pe){if(h=pe.getViewerPose(c||o),g=pe,h!==null){let ye=h.views;u!==null&&(e.setRenderTargetFramebuffer(M,u.framebuffer),e.setRenderTarget(M));let ue=!1;ye.length!==Z.cameras.length&&(Z.cameras.length=0,ue=!0);for(let _e=0;_e<ye.length;_e++){let me=ye[_e],ze=null;if(u!==null)ze=u.getViewport(me);else{let Me=f.getViewSubImage(p,me);ze=Me.viewport,_e===0&&(e.setRenderTargetTextures(M,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(M))}let oe=U[_e];oe===void 0&&(oe=new Nn,oe.layers.enable(_e),oe.viewport=new kt,U[_e]=oe),oe.matrix.fromArray(me.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(me.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(ze.x,ze.y,ze.width,ze.height),_e===0&&(Z.matrix.copy(oe.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),ue===!0&&Z.cameras.push(oe)}let te=s.enabledFeatures;if(te&&te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let _e=f.getDepthInformation(ye[0]);_e&&_e.isValid&&_e.texture&&m.init(_e,s.renderState)}if(te&&te.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let _e=0;_e<ye.length;_e++){let me=ye[_e].camera;if(me){let ze=d[me];ze||(ze=new Co,d[me]=ze);let oe=f.getCameraImage(me);ze.sourceTexture=oe}}}}for(let ye=0;ye<C.length;ye++){let ue=E[ye],te=C[ye];ue!==null&&te!==void 0&&te.update(ue,pe,c||o)}ee&&ee(j,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),g=null}let Se=new ed;Se.setAnimationLoop(ge),this.setAnimationLoop=function(j){ee=j},this.dispose=function(){}}},tv=new Jt,hd=new ft;hd.set(-1,0,0,0,1,0,0,0,1);function nv(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Dh(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,y,b,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&u(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,y,b):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Hn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Hn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let y=e.get(d),b=y.envMap,M=y.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(tv.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(hd),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,y,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=b*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function u(m,d,y){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Hn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let y=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function iv(i,e,t,n){let s={},r={};function o(y,b){let M=b.program;n.uniformBlockBinding(y,M,s[y.id])}function a(y,b){let M=s[y.id];M===void 0&&(g(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",m));let C=b.program;n.updateUBOMapping(y,C);let E=e.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){let b=i.createBuffer(),M=y.__size,C=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,C),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(y){let b=s[y.id],M=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let E=0,x=M.length;E<x;E++){let A=M[E];if(Array.isArray(A))for(let N=0,I=A.length;N<I;N++)h(A[N],E,N,C);else h(A,E,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,b,M,C){if(p(y,b,M,C)===!0){let E=y.__offset,x=y.value;if(Array.isArray(x)){let A=0;for(let N=0;N<x.length;N++){let I=x[N],R=v(I,!0);f(I,y.__data,A),A+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,y.__data)}}function f(y,b,M){typeof y=="number"||typeof y=="boolean"?b[M]=y:y.isMatrix3?(b[M]=y.elements[0],b[M+1]=y.elements[1],b[M+2]=y.elements[2],b[M+3]=0,b[M+4]=y.elements[3],b[M+5]=y.elements[4],b[M+6]=y.elements[5],b[M+7]=0,b[M+8]=y.elements[6],b[M+9]=y.elements[7],b[M+10]=y.elements[8],b[M+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-M),M):y.toArray(b,M)}function p(y,b,M,C){let E=y.value,x=b+"_"+M;if(Array.isArray(E)){C[x]===void 0&&(C[x]=[]);let A=C[x],N=!1;for(let I=0;I<E.length;I++)u(E[I],A,I)===!0&&(N=!0);return N}return u(E,C,x)}function u(y,b,M){if(b[M]===void 0)return typeof y=="number"||typeof y=="boolean"?b[M]=y:ArrayBuffer.isView(y)?b[M]=y.slice():b[M]=y.clone(),!0;{let C=b[M];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return b[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function g(y){let b=y.uniforms,M=0,C=16;for(let x=0,A=b.length;x<A;x++){let N=Array.isArray(b[x])?b[x]:[b[x]];for(let I=0,R=N.length;I<R;I++){let U=N[I],Z=Array.isArray(U.value)?U.value:[U.value],S=Array.isArray(b[x])||Array.isArray(U.value),W=M;for(let H=0,ie=Z.length;H<ie;H++){let G=Z[H],Q=v(G,S),ee=M%C,ge=ee%Q.boundary,Se=ee+ge;M+=ge,Se!==0&&C-Se<Q.storage&&(M+=C-Se),H===0&&(W=M),M+=Q.storage}let F=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new F((M-W)/Float32Array.BYTES_PER_ELEMENT),U.__offset=W}}let E=M%C;return E>0&&(M+=C-E),y.__size=M,y.__cache={},this}function v(y,b){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):ot("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let b=y.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:d}}var sv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function rv(){return ki===null&&(ki=new Br(sv,16,16,zs,ci),ki.name="DFG_LUT",ki.minFilter=kn,ki.magFilter=kn,ki.wrapS=Oi,ki.wrapT=Oi,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var ac=class{constructor(e={}){let{canvas:t=Mf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:u=Jn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let v=u,m=new Set([wl,Tl,bl]),d=new Set([Jn,wi,Zr,hr,Ml,Sl]),y=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},C=null,E=null,x=[],A=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,R=!1,U=null,Z=null,S=null,W=null;this._outputColorSpace=Zt;let F=0,H=0,ie=null,G=-1,Q=null,ee=new kt,ge=new kt,Se=null,j=new st(0),pe=0,ye=t.width,ue=t.height,te=1,Ie=null,Ae=null,_e=new kt(0,0,ye,ue),me=new kt(0,0,ye,ue),ze=!1,oe=new Es,Me=new Ka,Ce=!1,Ue=!1,Pe=new Jt,Ke=new V,He=new kt,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function et(){return ie===null?te:1}let L=n;function $e(w,J){return t.getContext(w,J)}let Be,Je,ce,je,we,Ve,T,_,$,B,k,he,ae,K,ne,be,D,re,P,se,le,fe,ve;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",O,!1),L===null){let J="webgl2";if(L=$e(J,w),L===null)throw $e(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}z()}catch(w){throw t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",O,!1),ut("WebGLRenderer: "+w.message),w}function z(){Be=new gx(L),Be.init(),le=new Q_(L,Be),Je=new rx(L,Be,e,le),ce=new K_(L,Be),Je.reversedDepthBuffer&&p&&ce.buffers.depth.setReversed(!0),Z=L.createFramebuffer(),S=L.createFramebuffer(),W=L.createFramebuffer(),je=new vx(L),we=new O_,Ve=new $_(L,Be,ce,we,Je,le,je),T=new mx(I),_=new Mm(L),fe=new ix(L,_),$=new xx(L,_,je,fe),B=new Mx(L,$,_,fe,je),re=new yx(L,Je,Ve),ne=new ox(we),k=new U_(I,T,Be,Je,fe,ne),he=new nv(I,we),ae=new B_,K=new W_(Be),D=new nx(I,T,ce,B,g,l),be=new J_(I,B,Je),ve=new iv(L,je,Je,ce),P=new sx(L,Be,je),se=new _x(L,Be,je),je.programs=k.programs,I.capabilities=Je,I.extensions=Be,I.properties=we,I.renderLists=ae,I.shadowMap=be,I.state=ce,I.info=je}v!==Jn&&(N=new bx(v,t.width,t.height,a,s,r));let q=new qh(I,L);this.xr=q,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let w=Be.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Be.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(w){w!==void 0&&(te=w,this.setSize(ye,ue,!1))},this.getSize=function(w){return w.set(ye,ue)},this.setSize=function(w,J,de=!0){if(q.isPresenting){ot("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=w,ue=J,t.width=Math.floor(w*te),t.height=Math.floor(J*te),de===!0&&(t.style.width=w+"px",t.style.height=J+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,w,J)},this.getDrawingBufferSize=function(w){return w.set(ye*te,ue*te).floor()},this.setDrawingBufferSize=function(w,J,de){ye=w,ue=J,te=de,t.width=Math.floor(w*de),t.height=Math.floor(J*de),this.setViewport(0,0,w,J)},this.setEffects=function(w){if(v===Jn){ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let J=0;J<w.length;J++)if(w[J].isOutputPass===!0){ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ee)},this.getViewport=function(w){return w.copy(_e)},this.setViewport=function(w,J,de,Y){w.isVector4?_e.set(w.x,w.y,w.z,w.w):_e.set(w,J,de,Y),ce.viewport(ee.copy(_e).multiplyScalar(et()).round())},this.getScissor=function(w){return w.copy(me)},this.setScissor=function(w,J,de,Y){w.isVector4?me.set(w.x,w.y,w.z,w.w):me.set(w,J,de,Y),ce.scissor(ge.copy(me).multiplyScalar(et()).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(w){ce.setScissorTest(ze=w)},this.setOpaqueSort=function(w){Ie=w},this.setTransparentSort=function(w){Ae=w},this.getClearColor=function(w){return w.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(w=!0,J=!0,de=!0){let Y=0;if(w){let X=!1;if(ie!==null){let De=ie.texture.format;X=m.has(De)}if(X){let De=ie.texture.type,Ge=d.has(De),Oe=D.getClearColor(),Fe=D.getClearAlpha(),Qe=Oe.r,lt=Oe.g,ht=Oe.b;Ge?(y[0]=Qe,y[1]=lt,y[2]=ht,y[3]=Fe,L.clearBufferuiv(L.COLOR,0,y)):(b[0]=Qe,b[1]=lt,b[2]=ht,b[3]=Fe,L.clearBufferiv(L.COLOR,0,b))}else Y|=L.COLOR_BUFFER_BIT}J&&(Y|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),de&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),U=w},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",O,!1),D.dispose(),ae.dispose(),K.dispose(),Ve.dispose(),we.dispose(),T.dispose(),B.dispose(),$.dispose(),fe.dispose(),ve.dispose(),k.dispose(),q.dispose(),q.removeEventListener("sessionstart",At),q.removeEventListener("sessionend",Bt),Ht.stop()};function xe(w){w.preventDefault(),vo("WebGLRenderer: Context Lost."),R=!0}function Re(){vo("WebGLRenderer: Context Restored."),R=!1;let w=je.autoReset,J=be.enabled,de=be.autoUpdate,Y=be.needsUpdate,X=be.type;z(),je.autoReset=w,be.enabled=J,be.autoUpdate=de,be.needsUpdate=Y,be.type=X}function O(w){ut("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Te(w){let J=w.target;J.removeEventListener("dispose",Te),Ye(J)}function Ye(w){nt(w),we.remove(w)}function nt(w){let J=we.get(w).programs;J!==void 0&&(J.forEach(function(de){k.releaseProgram(de)}),w.isShaderMaterial&&k.releaseShaderCache(w))}this.renderBufferDirect=function(w,J,de,Y,X,De){J===null&&(J=Le);let Ge=X.isMesh&&X.matrixWorld.determinantAffine()<0,Oe=mn(w,J,de,Y,X);ce.setMaterial(Y,Ge);let Fe=de.index,Qe=1;if(Y.wireframe===!0){if(Fe=$.getWireframeAttribute(de),Fe===void 0)return;Qe=2}let lt=de.drawRange,ht=de.attributes.position,Xe=lt.start*Qe,it=(lt.start+lt.count)*Qe;De!==null&&(Xe=Math.max(Xe,De.start*Qe),it=Math.min(it,(De.start+De.count)*Qe)),Fe!==null?(Xe=Math.max(Xe,0),it=Math.min(it,Fe.count)):ht!=null&&(Xe=Math.max(Xe,0),it=Math.min(it,ht.count));let Pt=it-Xe;if(Pt<0||Pt===1/0)return;fe.setup(X,Y,Oe,de,Fe);let Mt,rt=P;if(Fe!==null&&(Mt=_.get(Fe),rt=se,rt.setIndex(Mt)),X.isMesh)Y.wireframe===!0?(ce.setLineWidth(Y.wireframeLinewidth*et()),rt.setMode(L.LINES)):rt.setMode(L.TRIANGLES);else if(X.isLine){let qe=Y.linewidth;qe===void 0&&(qe=1),ce.setLineWidth(qe*et()),X.isLineSegments?rt.setMode(L.LINES):X.isLineLoop?rt.setMode(L.LINE_LOOP):rt.setMode(L.LINE_STRIP)}else X.isPoints?rt.setMode(L.POINTS):X.isSprite&&rt.setMode(L.TRIANGLES);if(X.isBatchedMesh)if(Be.get("WEBGL_multi_draw"))rt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let qe=X._multiDrawStarts,Ee=X._multiDrawCounts,Ct=X._multiDrawCount,at=Fe?_.get(Fe).bytesPerElement:1,fn=we.get(Y).currentProgram.getUniforms();for(let Yt=0;Yt<Ct;Yt++)fn.setValue(L,"_gl_DrawID",Yt),rt.render(qe[Yt]/at,Ee[Yt])}else if(X.isInstancedMesh)rt.renderInstances(Xe,Pt,X.count);else if(de.isInstancedBufferGeometry){let qe=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,Ee=Math.min(de.instanceCount,qe);rt.renderInstances(Xe,Pt,Ee)}else rt.render(Xe,Pt)};function We(w,J,de,Y){U!==null&&w.isNodeMaterial&&U.setObject(Y,w),Ce===!0&&ne.setState(w,de,!1),w.transparent===!0&&w.side===Zn&&w.forceSinglePass===!1?(w.side=Hn,w.needsUpdate=!0,yt(w,J,Y),w.side=Fs,w.needsUpdate=!0,yt(w,J,Y),w.side=Zn):yt(w,J,Y)}this.compile=function(w,J,de=null){de===null&&(de=w),U!==null&&U.renderStart(w,J,de),E=K.get(de),E.init(J),A.push(E),de.traverseVisible(function(X){X.isLight&&X.layers.test(J.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),w!==de&&w.traverseVisible(function(X){X.isLight&&X.layers.test(J.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),E.setupLights(),U!==null&&U.updateLights(E.state.lightsArray),Ue=this.localClippingEnabled,Ce=ne.init(this.clippingPlanes,Ue),Ce===!0&&ne.setGlobalState(this.clippingPlanes,J),U!==null&&be.render(E.state.shadowsArray,de,J);let Y=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let De=X.material;if(De)if(Array.isArray(De))for(let Ge=0;Ge<De.length;Ge++){let Oe=De[Ge];We(Oe,de,J,X),Y.add(Oe)}else We(De,de,J,X),Y.add(De)}),E=A.pop(),U!==null&&U.renderEnd(),Y},this.compileAsync=function(w,J,de=null){let Y=this.compile(w,J,de);return new Promise(X=>{function De(){if(Y.forEach(function(Ge){let Fe=we.get(Ge).currentProgram;(Fe===void 0||Fe.isReady())&&Y.delete(Ge)}),Y.size===0){X(w);return}setTimeout(De,10)}Be.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let tt=null;function mt(w){tt&&tt(w)}function At(){Ht.stop()}function Bt(){Ht.start()}let Ht=new ed;Ht.setAnimationLoop(mt),typeof self<"u"&&Ht.setContext(self),this.setAnimationLoop=function(w){tt=w,q.setAnimationLoop(w),w===null?Ht.stop():Ht.start()},q.addEventListener("sessionstart",At),q.addEventListener("sessionend",Bt),this.render=function(w,J){if(J!==void 0&&J.isCamera!==!0){ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;U!==null&&U.renderStart(w,J);let de=q.enabled===!0&&q.isPresenting===!0,Y=N!==null&&(ie===null||de)&&N.begin(I,ie);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(q.cameraAutoUpdate===!0&&q.updateCamera(J),J=q.getCamera()),w.isScene===!0&&w.onBeforeRender(I,w,J,ie),E=K.get(w,A.length),E.init(J),E.state.textureUnits=Ve.getTextureUnits(),A.push(E),Pe.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?Me.setFromArrayCamera(J):oe.setFromProjectionMatrix(Pe,pi,J.reversedDepth),Ue=this.localClippingEnabled,Ce=ne.init(this.clippingPlanes,Ue),C=ae.get(w,x.length),C.init(),x.push(C),this.info.render.frame++,q.enabled===!0&&q.isPresenting===!0){let Ge=I.xr.getDepthSensingMesh();Ge!==null&&Nt(Ge,J,-1/0,I.sortObjects)}Nt(w,J,0,I.sortObjects),C.finish(),U!==null&&U.updateLights(E.state.lightsArray),I.sortObjects===!0&&C.sort(Ie,Ae),ke=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,ke&&D.addToRenderList(C,w),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&ne.beginShadows();let X=E.state.shadowsArray;if(be.render(X,w,J),Ce===!0&&ne.endShadows(),(Y&&N.hasRenderPass())===!1){let Ge=C.opaque,Oe=C.transmissive;if(E.setupLights(),J.isArrayCamera){let Fe=J.cameras;if(Oe.length>0)for(let Qe=0,lt=Fe.length;Qe<lt;Qe++){let ht=Fe[Qe];zt(Ge,Oe,w,ht)}ke&&D.render(w);for(let Qe=0,lt=Fe.length;Qe<lt;Qe++){let ht=Fe[Qe];qt(C,w,ht,ht.viewport)}}else Oe.length>0&&zt(Ge,Oe,w,J),ke&&D.render(w),qt(C,w,J)}ie!==null&&H===0&&(Ve.updateMultisampleRenderTarget(ie),Ve.updateRenderTargetMipmap(ie)),Y&&N.end(I),w.isScene===!0&&w.onAfterRender(I,w,J),fe.resetDefaultState(),G=-1,Q=null,A.pop(),A.length>0?(E=A[A.length-1],Ve.setTextureUnits(E.state.textureUnits),Ce===!0&&ne.setGlobalState(I.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,U!==null&&U.renderEnd()};function Nt(w,J,de,Y){if(w.visible===!1)return;if(w.layers.test(J.layers)){if(w.isGroup)de=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(J);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let Ge=J.isArrayCamera?Me:oe;if(!w.frustumCulled||w.intersectsFrustum(Ge)){Y&&He.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Pe);let Oe=B.update(w),Fe=w.material;Fe.visible&&C.push(w,Oe,Fe,de,He.z,null,J)}}else if(w.isMesh||w.isLine||w.isPoints){let Ge=J.isArrayCamera?Me:oe;if(!w.frustumCulled||w.intersectsFrustum(Ge)){let Oe=B.update(w),Fe=w.material;if(Y&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),He.copy(w.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),He.copy(Oe.boundingSphere.center)),He.applyMatrix4(w.matrixWorld).applyMatrix4(Pe)),Array.isArray(Fe)){let Qe=Oe.groups;for(let lt=0,ht=Qe.length;lt<ht;lt++){let Xe=Qe[lt],it=Fe[Xe.materialIndex];it&&it.visible&&C.push(w,Oe,it,de,He.z,Xe,J)}}else Fe.visible&&C.push(w,Oe,Fe,de,He.z,null,J)}}}let De=w.children;for(let Ge=0,Oe=De.length;Ge<Oe;Ge++)Nt(De[Ge],J,de,Y)}function qt(w,J,de,Y){let{opaque:X,transmissive:De,transparent:Ge}=w;E.setupLightsView(de),Ce===!0&&ne.setGlobalState(I.clippingPlanes,de),Y&&ce.viewport(ee.copy(Y)),X.length>0&&Et(X,J,de),De.length>0&&Et(De,J,de),Ge.length>0&&Et(Ge,J,de),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function zt(w,J,de,Y){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Y.id]===void 0){let Xe=Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Y.id]=new Rn(1,1,{generateMipmaps:!0,type:Xe?ci:Jn,minFilter:li,samples:Math.max(4,Je.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wt.workingColorSpace})}let De=E.state.transmissionRenderTarget[Y.id],Ge=Y.viewport||ee;De.setSize(Ge.z*I.transmissionResolutionScale,Ge.w*I.transmissionResolutionScale);let Oe=I.getRenderTarget(),Fe=I.getActiveCubeFace(),Qe=I.getActiveMipmapLevel();I.setRenderTarget(De),I.getClearColor(j),pe=I.getClearAlpha(),pe<1&&I.setClearColor(16777215,.5),I.clear(),ke&&D.render(de);let lt=I.toneMapping;I.toneMapping=zi;let ht=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),E.setupLightsView(Y),Ce===!0&&ne.setGlobalState(I.clippingPlanes,Y),Et(w,de,Y),Ve.updateMultisampleRenderTarget(De),Ve.updateRenderTargetMipmap(De),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let it=0,Pt=J.length;it<Pt;it++){let Mt=J[it],{object:rt,geometry:qe,material:Ee,group:Ct}=Mt;if(Ee.side===Zn&&rt.layers.test(Y.layers)){let at=Ee.side;Ee.side=Hn,Ee.needsUpdate=!0,$t(rt,de,Y,qe,Ee,Ct),Ee.side=at,Ee.needsUpdate=!0,Xe=!0}}Xe===!0&&(Ve.updateMultisampleRenderTarget(De),Ve.updateRenderTargetMipmap(De))}I.setRenderTarget(Oe,Fe,Qe),I.setClearColor(j,pe),ht!==void 0&&(Y.viewport=ht),I.toneMapping=lt}function Et(w,J,de){let Y=J.isScene===!0?J.overrideMaterial:null;for(let X=0,De=w.length;X<De;X++){let Ge=w[X],{object:Oe,geometry:Fe,group:Qe}=Ge,lt=Ge.material;lt.allowOverride===!0&&Y!==null&&(lt=Y),Oe.layers.test(de.layers)&&$t(Oe,J,de,Fe,lt,Qe)}}function $t(w,J,de,Y,X,De){U!==null&&X.isNodeMaterial&&U.setObject(w,X),w.onBeforeRender(I,J,de,Y,X,De),w.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(I,J,de,Y,w,De),X.transparent===!0&&X.side===Zn&&X.forceSinglePass===!1?(X.side=Hn,X.needsUpdate=!0,I.renderBufferDirect(de,J,Y,X,w,De),X.side=Fs,X.needsUpdate=!0,I.renderBufferDirect(de,J,Y,X,w,De),X.side=Zn):I.renderBufferDirect(de,J,Y,X,w,De),w.onAfterRender(I,J,de,Y,X,De)}function hn(w){let J=0;for(let de of w)de.texture!==null&&J++;return J}function yt(w,J,de){J.isScene!==!0&&(J=Le);let Y=we.get(w),X=E.state.lights,De=E.state.shadowsArray,Ge=X.state.version,Oe=k.getParameters(w,X.state,De,J,de,E.state.lightProbeGridArray),Fe=k.getProgramCacheKey(Oe),Qe=Y.programs;Y.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?J.environment:null,Y.fog=J.fog;let lt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;Y.envMap=T.get(w.envMap||Y.environment,lt),Y.envMapRotation=Y.environment!==null&&w.envMap===null?J.environmentRotation:w.envMapRotation,Qe===void 0&&(w.addEventListener("dispose",Te),Qe=new Map,Y.programs=Qe,Y.programVariants=new Map);let ht=Qe.get(Fe);if(ht!==void 0){if(Y.currentProgram===ht&&Y.lightsStateVersion===Ge)return un(w,Oe),ht}else Oe.uniforms=k.getUniforms(w),U!==null&&w.isNodeMaterial&&U.build(w,de,Oe),w.onBeforeCompile(Oe,I),ht=k.acquireProgram(Oe,Fe),Qe.set(Fe,ht),Y.uniforms=Oe.uniforms;let Xe=Y.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Xe.clippingPlanes=ne.uniform),un(w,Oe),Y.needsLights=gs(w),Y.lightsStateVersion=Ge,Y.needsLights&&(Xe.ambientLightColor.value=X.state.ambient,Xe.lightProbe.value=X.state.probe,Xe.sunLights.value=X.state.sun,Xe.sunLightShadows.value=X.state.sunShadow,Xe.directionalLights.value=X.state.directional,Xe.directionalLightShadows.value=X.state.directionalShadow,Xe.spotLights.value=X.state.spot,Xe.spotLightShadows.value=X.state.spotShadow,Xe.rectAreaLights.value=X.state.rectArea,Xe.ltc_1.value=X.state.rectAreaLTC1,Xe.ltc_2.value=X.state.rectAreaLTC2,Xe.pointLights.value=X.state.point,Xe.pointLightShadows.value=X.state.pointShadow,Xe.hemisphereLights.value=X.state.hemi,Xe.sunShadowMatrix.value=X.state.sunShadowMatrix,Xe.sunShadowCascade.value=X.state.sunShadowCascade,Xe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Xe.spotLightMatrix.value=X.state.spotLightMatrix,Xe.spotLightMap.value=X.state.spotLightMap,Xe.pointShadowMatrix.value=X.state.pointShadowMatrix),Y.numLightProbeGrids=hn(E.state.lightProbeGridArray),Y.currentProgram=ht,Y.uniformsList=null,ht}function jn(w,J,de,Y,X){let De=we.get(w),Ge=De.currentProgram.id+","+Y+","+X,Oe=De.programVariants.get(Ge);return Oe===void 0?(Oe=yt(w,J,de),De.programVariants.set(Ge,Oe)):(De.currentProgram=Oe,De.uniformsList=null,De.outputColorSpace=Y,De.toneMapping=X),Oe}function Vt(w){if(w.uniformsList===null){let J=w.currentProgram.getUniforms();w.uniformsList=Jr.seqWithValue(J.seq,w.uniforms)}return w.uniformsList}function un(w,J){let de=we.get(w);de.outputColorSpace=J.outputColorSpace,de.batching=J.batching,de.batchingColor=J.batchingColor,de.instancing=J.instancing,de.instancingColor=J.instancingColor,de.instancingMorph=J.instancingMorph,de.skinning=J.skinning,de.morphTargets=J.morphTargets,de.morphNormals=J.morphNormals,de.morphColors=J.morphColors,de.morphTargetsCount=J.morphTargetsCount,de.numClippingPlanes=J.numClippingPlanes,de.numIntersection=J.numClipIntersection,de.vertexAlphas=J.vertexAlphas,de.vertexTangents=J.vertexTangents,de.toneMapping=J.toneMapping}function mn(w,J,de,Y,X){J.isScene!==!0&&(J=Le),Ve.resetTextureUnits();let De=J.fog,Ge=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?J.environment:null,Oe=ie===null?I.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:wt.workingColorSpace,Fe=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Qe=T.get(Y.envMap||Ge,Fe),lt=Y.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,ht=!!de.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Xe=!!de.morphAttributes.position,it=!!de.morphAttributes.normal,Pt=!!de.morphAttributes.color,Mt=zi;Y.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Mt=I.toneMapping);let rt=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,qe=rt!==void 0?rt.length:0,Ee=we.get(Y),Ct=E.state.lights;if(Ce===!0&&(Ue===!0||w!==Q)){let xt=w===Q&&Y.id===G;ne.setState(Y,w,xt)}let at=!1,fn=!1;Y.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==Ct.state.version||X.isBatchedMesh&&Ee.batching===!1||!X.isBatchedMesh&&Ee.batching===!0||X.isBatchedMesh&&Ee.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ee.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ee.instancing===!1||!X.isInstancedMesh&&Ee.instancing===!0||X.isSkinnedMesh&&Ee.skinning===!1||!X.isSkinnedMesh&&Ee.skinning===!0||X.isInstancedMesh&&Ee.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ee.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ee.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ee.instancingMorph===!1&&X.morphTexture!==null||Ee.envMap!==Qe||Y.fog===!0&&Ee.fog!==De||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==ne.numPlanes||Ee.numIntersection!==ne.numIntersection)||Ee.vertexAlphas!==lt||Ee.vertexTangents!==ht||Ee.morphTargets!==Xe||Ee.morphNormals!==it||Ee.morphColors!==Pt||Ee.morphTargetsCount!==qe||Ee.numLightProbeGrids!==hn(E.state.lightProbeGridArray)?at=!0:(Ee.outputColorSpace!==Oe||Ee.toneMapping!==Mt)&&(fn=!0):(at=!0,Ee.__version=Y.version);let Yt=Ee.currentProgram;(at===!0||fn===!0)&&(Yt=fn===!0?jn(Y,J,X,Oe,Mt):yt(Y,J,X),U&&Y.isNodeMaterial&&U.onUpdateProgram(Y,Yt,Ee));let tn=!1,Wt=!1,Xn=!1,St=Yt.getUniforms(),dn=Ee.uniforms;if(ce.useProgram(Yt.program)&&(tn=!0,Wt=!0,Xn=!0),Y.id!==G&&(G=Y.id,Wt=!0),tn||Q!==w){ce.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),St.setValue(L,"projectionMatrix",w.projectionMatrix),St.setValue(L,"viewMatrix",w.matrixWorldInverse);let Qt=St.map.cameraPosition;Qt!==void 0&&Qt.setValue(L,Ke.setFromMatrixPosition(w.matrixWorld)),Je.logarithmicDepthBuffer&&St.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&St.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),Q!==w&&(Q=w,Wt=!0,Xn=!0)}if(Ee.needsLights&&(Ct.state.sunShadowMap.length>0&&St.setValue(L,"sunShadowMap",Ct.state.sunShadowMap,Ve),Ct.state.directionalShadowMap.length>0&&St.setValue(L,"directionalShadowMap",Ct.state.directionalShadowMap,Ve),Ct.state.spotShadowMap.length>0&&St.setValue(L,"spotShadowMap",Ct.state.spotShadowMap,Ve),Ct.state.pointShadowMap.length>0&&St.setValue(L,"pointShadowMap",Ct.state.pointShadowMap,Ve)),X.isSkinnedMesh){St.setOptional(L,X,"bindMatrix"),St.setOptional(L,X,"bindMatrixInverse");let xt=X.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),St.setValue(L,"boneTexture",xt.boneTexture,Ve))}X.isBatchedMesh&&(St.setOptional(L,X,"batchingTexture"),St.setValue(L,"batchingTexture",X._matricesTexture,Ve),St.setOptional(L,X,"batchingIdTexture"),St.setValue(L,"batchingIdTexture",X._indirectTexture,Ve),St.setOptional(L,X,"batchingColorTexture"),X._colorsTexture!==null&&St.setValue(L,"batchingColorTexture",X._colorsTexture,Ve));let Cn=de.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&re.update(X,de,Yt),(Wt||Ee.receiveShadow!==X.receiveShadow)&&(Ee.receiveShadow=X.receiveShadow,St.setValue(L,"receiveShadow",X.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&J.environment!==null&&(dn.envMapIntensity.value=J.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=rv()),Wt){if(St.setValue(L,"toneMappingExposure",I.toneMappingExposure),Ee.needsLights&&Pi(dn,Xn),De&&Y.fog===!0&&he.refreshFogUniforms(dn,De),he.refreshMaterialUniforms(dn,Y,te,ue,E.state.transmissionRenderTarget[w.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){let xt=M,Qt=0;for(let vn of E.state.lightProbeGridArray)vn.texture!==null&&(xt.textures[Qt]=vn.texture,xt.min[Qt]=vn.boundingBox.min,xt.max[Qt]=vn.boundingBox.max,xt.resolution[Qt]=vn.resolution,Qt++);for(let vn in xt)xt[vn].length=Qt;dn.probesSH.value=xt.textures,dn.probesMin.value=xt.min,dn.probesMax.value=xt.max,dn.probesResolution.value=xt.resolution}Jr.upload(L,Vt(Ee),dn,Ve)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Jr.upload(L,Vt(Ee),dn,Ve),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&St.setValue(L,"center",X.center),St.setValue(L,"modelViewMatrix",X.modelViewMatrix),St.setValue(L,"normalMatrix",X.normalMatrix),St.setValue(L,"modelMatrix",X.matrixWorld),Y.uniformsGroups!==void 0){let xt=Y.uniformsGroups;for(let Qt=0,vn=xt.length;Qt<vn;Qt++){let qs=xt[Qt];ve.update(qs,Yt),ve.bind(qs,Yt)}}return Yt}function Pi(w,J){w.ambientLightColor.needsUpdate=J,w.lightProbe.needsUpdate=J,w.sunLights.needsUpdate=J,w.sunLightShadows.needsUpdate=J,w.directionalLights.needsUpdate=J,w.directionalLightShadows.needsUpdate=J,w.pointLights.needsUpdate=J,w.pointLightShadows.needsUpdate=J,w.spotLights.needsUpdate=J,w.spotLightShadows.needsUpdate=J,w.rectAreaLights.needsUpdate=J,w.hemisphereLights.needsUpdate=J}function gs(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(w,J,de){let Y=we.get(w);Y.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),we.get(w.texture).__webglTexture=J,we.get(w.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:de,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,J){let de=we.get(w);de.__webglFramebuffer=J,de.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(w,J=0,de=0){ie=w,F=J,H=de;let Y=null,X=!1,De=!1;if(w){let Oe=we.get(w);if(Oe.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(L.FRAMEBUFFER,Oe.__webglFramebuffer),ee.copy(w.viewport),ge.copy(w.scissor),Se=w.scissorTest,ce.viewport(ee),ce.scissor(ge),ce.setScissorTest(Se),G=-1;return}else if(Oe.__webglFramebuffer===void 0)Ve.setupRenderTarget(w);else if(Oe.__hasExternalTextures)Ve.rebindTextures(w,we.get(w.texture).__webglTexture,we.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let lt=w.depthTexture;if(Oe.__boundDepthTexture!==lt){if(lt!==null&&we.has(lt)&&(w.width!==lt.image.width||w.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(w)}}let Fe=w.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(De=!0);let Qe=we.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Qe[J])?Y=Qe[J][de]:Y=Qe[J],X=!0):w.samples>0&&Ve.useMultisampledRTT(w)===!1?Y=we.get(w).__webglMultisampledFramebuffer:Array.isArray(Qe)?Y=Qe[de]:Y=Qe,ee.copy(w.viewport),ge.copy(w.scissor),Se=w.scissorTest}else ee.copy(_e).multiplyScalar(te).floor(),ge.copy(me).multiplyScalar(te).floor(),Se=ze;if(de!==0&&(Y=Z),ce.bindFramebuffer(L.FRAMEBUFFER,Y)&&ce.drawBuffers(w,Y),ce.viewport(ee),ce.scissor(ge),ce.setScissorTest(Se),X){let Oe=we.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+J,Oe.__webglTexture,de)}else if(De){let Oe=J;for(let Fe=0;Fe<w.textures.length;Fe++){let Qe=we.get(w.textures[Fe]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Fe,Qe.__webglTexture,de,Oe)}}else if(w!==null&&de!==0){let Oe=we.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Oe.__webglTexture,de)}G=-1};function Wn(w){let J=we.get(w);return(J.__readFormat!==w.format||J.__readType!==w.type)&&(J.__readFormat=w.format,J.__readType=w.type,J.__formatReadable=Je.textureFormatReadable(w.format),J.__typeReadable=Je.textureTypeReadable(w.type)),J}this.readRenderTargetPixels=function(w,J,de,Y,X,De,Ge,Oe=0){if(!(w&&w.isWebGLRenderTarget)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=we.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ge!==void 0&&(Fe=Fe[Ge],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){ce.bindFramebuffer(L.FRAMEBUFFER,Fe);try{let Qe=w.textures[Oe],lt=Qe.format,ht=Qe.type;w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Oe);let Xe=Wn(Qe);if(Xe.__formatReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=w.width-Y&&de>=0&&de<=w.height-X&&L.readPixels(J,de,Y,X,le.convert(lt),le.convert(ht),De)}finally{let Qe=ie!==null?we.get(ie).__webglFramebuffer:null;ce.bindFramebuffer(L.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(w,J,de,Y,X,De,Ge,Oe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=we.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ge!==void 0&&(Fe=Fe[Ge],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if(J>=0&&J<=w.width-Y&&de>=0&&de<=w.height-X){ce.bindFramebuffer(L.FRAMEBUFFER,Fe);let Qe=w.textures[Oe],lt=Qe.format,ht=Qe.type;w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Oe);let Xe=Wn(Qe);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,it),L.bufferData(L.PIXEL_PACK_BUFFER,De.byteLength,L.STREAM_READ),L.readPixels(J,de,Y,X,le.convert(lt),le.convert(ht),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let Pt=ie!==null?we.get(ie).__webglFramebuffer:null;ce.bindFramebuffer(L.FRAMEBUFFER,Pt);let Mt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await bf(L,Mt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,it),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,De),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(it),L.deleteSync(Mt),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,J=null,de=0){let Y=Math.pow(2,-de),X=Math.floor(w.image.width*Y),De=Math.floor(w.image.height*Y),Ge=J!==null?J.x:0,Oe=J!==null?J.y:0;Ve.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,de,0,0,Ge,Oe,X,De),ce.unbindTexture()},this.copyTextureToTexture=function(w,J,de=null,Y=null,X=0,De=0){let Ge,Oe,Fe,Qe,lt,ht,Xe,it,Pt,Mt=w.isCompressedTexture?w.mipmaps[De]:w.image;if(de!==null)Ge=de.max.x-de.min.x,Oe=de.max.y-de.min.y,Fe=de.isBox3?de.max.z-de.min.z:1,Qe=de.min.x,lt=de.min.y,ht=de.isBox3?de.min.z:0;else{let St=Math.pow(2,-X);Ge=Math.floor(Mt.width*St),Oe=Math.floor(Mt.height*St),w.isDataArrayTexture?Fe=Mt.depth:w.isData3DTexture?Fe=Math.floor(Mt.depth*St):Fe=1,Qe=0,lt=0,ht=0}Y!==null?(Xe=Y.x,it=Y.y,Pt=Y.z):(Xe=0,it=0,Pt=0);let rt=le.convert(J.format),qe=le.convert(J.type),Ee;J.isData3DTexture?(Ve.setTexture3D(J,0),Ee=L.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(Ve.setTexture2DArray(J,0),Ee=L.TEXTURE_2D_ARRAY):(Ve.setTexture2D(J,0),Ee=L.TEXTURE_2D),ce.activeTexture(L.TEXTURE0),ce.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,J.flipY),ce.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),ce.pixelStorei(L.UNPACK_ALIGNMENT,J.unpackAlignment);let Ct=ce.getParameter(L.UNPACK_ROW_LENGTH),at=ce.getParameter(L.UNPACK_IMAGE_HEIGHT),fn=ce.getParameter(L.UNPACK_SKIP_PIXELS),Yt=ce.getParameter(L.UNPACK_SKIP_ROWS),tn=ce.getParameter(L.UNPACK_SKIP_IMAGES);ce.pixelStorei(L.UNPACK_ROW_LENGTH,Mt.width),ce.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Mt.height),ce.pixelStorei(L.UNPACK_SKIP_PIXELS,Qe),ce.pixelStorei(L.UNPACK_SKIP_ROWS,lt),ce.pixelStorei(L.UNPACK_SKIP_IMAGES,ht);let Wt=w.isDataArrayTexture||w.isData3DTexture,Xn=J.isDataArrayTexture||J.isData3DTexture;if(w.isDepthTexture){let St=we.get(w),dn=we.get(J),Cn=we.get(St.__renderTarget),xt=we.get(dn.__renderTarget);ce.bindFramebuffer(L.READ_FRAMEBUFFER,Cn.__webglFramebuffer),ce.bindFramebuffer(L.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let Qt=0;Qt<Fe;Qt++)Wt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,we.get(w).__webglTexture,X,ht+Qt),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,we.get(J).__webglTexture,De,Pt+Qt)),L.blitFramebuffer(Qe,lt,Qe+Ge,lt+Oe,Xe,it,Xe+Ge,it+Oe,L.DEPTH_BUFFER_BIT,L.NEAREST);ce.bindFramebuffer(L.READ_FRAMEBUFFER,null),ce.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(X!==0||w.isRenderTargetTexture||we.has(w)){let St=we.get(w),dn=we.get(J);ce.bindFramebuffer(L.READ_FRAMEBUFFER,S),ce.bindFramebuffer(L.DRAW_FRAMEBUFFER,W);for(let Cn=0;Cn<Fe;Cn++)Wt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,St.__webglTexture,X,ht+Cn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,St.__webglTexture,X),Xn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,dn.__webglTexture,De,Pt+Cn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,dn.__webglTexture,De),X!==0?L.blitFramebuffer(Qe,lt,Qe+Ge,lt+Oe,Xe,it,Xe+Ge,it+Oe,L.COLOR_BUFFER_BIT,L.NEAREST):Xn?L.copyTexSubImage3D(Ee,De,Xe,it,Pt+Cn,Qe,lt,Ge,Oe):L.copyTexSubImage2D(Ee,De,Xe,it,Qe,lt,Ge,Oe);ce.bindFramebuffer(L.READ_FRAMEBUFFER,null),ce.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Xn?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(Ee,De,Xe,it,Pt,Ge,Oe,Fe,rt,qe,Mt.data):J.isCompressedArrayTexture?L.compressedTexSubImage3D(Ee,De,Xe,it,Pt,Ge,Oe,Fe,rt,Mt.data):L.texSubImage3D(Ee,De,Xe,it,Pt,Ge,Oe,Fe,rt,qe,Mt):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,De,Xe,it,Ge,Oe,rt,qe,Mt.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,De,Xe,it,Mt.width,Mt.height,rt,Mt.data):L.texSubImage2D(L.TEXTURE_2D,De,Xe,it,Ge,Oe,rt,qe,Mt);ce.pixelStorei(L.UNPACK_ROW_LENGTH,Ct),ce.pixelStorei(L.UNPACK_IMAGE_HEIGHT,at),ce.pixelStorei(L.UNPACK_SKIP_PIXELS,fn),ce.pixelStorei(L.UNPACK_SKIP_ROWS,Yt),ce.pixelStorei(L.UNPACK_SKIP_IMAGES,tn),De===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&L.generateMipmap(Ee),ce.unbindTexture()},this.initRenderTarget=function(w){we.get(w).__webglFramebuffer===void 0&&Ve.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ve.setTextureCube(w,0):w.isData3DTexture?Ve.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ve.setTexture2DArray(w,0):Ve.setTexture2D(w,0),ce.unbindTexture()},this.resetState=function(){F=0,H=0,ie=null,ce.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};function ud(i,e,t,n){let s=i.domElement,r=()=>document.createElement("canvas"),o=r(),a=r();for(let S of[o,a])S.hidden=!0,S.setAttribute("aria-hidden","true"),S.style.cssText="position:fixed;inset:0;width:100%;height:100dvh;pointer-events:none";s.before(o,a);let l=a.getContext("2d"),c,h,f,p,u,g,v,m,d=new Map,y=new V;function b(S,W=0,F=0,H=0){return y.set(W,F,H).applyMatrix4(S.matrixWorld).project(t),[(1+y.x)*p/2,(1-y.y)*u/2]}function M(S){let W=y.setFromMatrixPosition(S.matrixWorld);return u*t.projectionMatrix.elements[5]*.5/(t.position.z-W.z)}function C(S,W,F,H,ie=0){let[G,Q]=b(S,0,ie,0),ee=M(S)*H,ge=r(),Se=Math.ceil(ee*W),j=Math.ceil(ee*F);return ge.width=2*Se,ge.height=2*j,ge.getContext("2d").drawImage(s,Se-G,j-Q),(pe,ye,ue,te=0)=>{let Ie=ue/ee;l.save(),l.translate(pe,ye),l.rotate(te),l.drawImage(ge,-Se*Ie,-j*Ie,2*Se*Ie,2*j*Ie),l.restore()}}function E(S){p=s.width,u=s.height;for(let ue of[o,a])ue.width=p,ue.height=u;d.clear(),g=new Path2D;let W=b(S.machine,-1.2,.515,1.03),F=b(S.machine,1.2,.515,1.03);g.moveTo(...W),g.lineTo(...F),g.lineTo(p,u),g.lineTo(0,u),g.closePath();let H=[S.work,S.strand,S.head,S.trolley,S.tube.pipe,S.wire.pipe,S.payload,S.projection,...S.lamps,...S.bank.flatMap(ue=>[ue.pivot,ue.feed.pipe,ue.glint])],ie=H.map(ue=>ue.visible);try{H.forEach(te=>te.visible=!1);let ue=S.bed.position.z;S.bed.position.z=0;try{n.compose(i,t,e)}finally{S.bed.position.z=ue}S.bed.updateWorldMatrix(!1,!0),o.getContext("2d").drawImage(s,0,0)}finally{H.forEach((ue,te)=>ue.visible=ie[te])}let G=S.projection.children[0],Q=G.material.uniforms.power,ee=S.projection.visible,ge=Q.value;S.projection.visible=!0,Q.value=1;let Se=t.layers.mask,j=[S.head,S.projection,...S.bank.filter(ue=>ue.pivot.visible).map(ue=>ue.pivot)],pe=[];for(let ue of j)ue.traverse(te=>pe.push(te));e.traverse(ue=>{ue.isLight&&pe.push(ue)});let ye=pe.map(ue=>ue.layers.mask);try{pe.forEach(ue=>ue.layers.enable(7)),t.layers.set(7),i.setClearColor(0,0),i.clear(),i.render(e,t),v=C(S.dock,S.narrow?.79:1.39,S.narrow?.77:1.26,1),h=C(S.head,.32,.36,1,.23),f=S.bank.filter(ue=>ue.pivot.visible).map(({pivot:ue})=>{let te=C(ue,.636,.685,ue.scale.x),Ie=ue.rotation.z;return()=>te(...b(ue),M(ue)*ue.scale.x,Ie-ue.rotation.z)})}finally{S.projection.visible=ee,Q.value=ge,t.layers.mask=Se,pe.forEach((ue,te)=>ue.layers.mask=ye[te]),i.setClearColor(0,1)}}function x(S,W,F,H){l.fillStyle=H,l.beginPath(),l.arc(S,W,F,0,Math.PI*2),l.fill()}function A(S,W,F,H){l.strokeStyle=H,l.lineWidth=F,l.beginPath(),l.moveTo(...S),l.lineTo(...W),l.stroke()}function N(S){if(i.setClearColor(0,0),i.clear(),S.p>2.045){let W=t.layers.mask;S.payload.traverse(F=>F.layers.enable(6)),e.traverse(F=>{F.isLight&&F.layers.enable(6)}),t.layers.set(6);try{i.render(e,t)}finally{t.layers.mask=W}}i.setClearColor(0,1)}function I(S){let W=S.bed.position.z;if(!W)return;let F=b(S.machine,-1.19,S.bedY,.97),H=b(S.machine,1.19,S.bedY,.97),ie=b(S.machine,1.19,S.bedY,.97+W),G=b(S.machine,-1.19,S.bedY,.97+W);l.beginPath(),l.moveTo(...F),l.lineTo(...H),l.lineTo(...ie),l.lineTo(...G),l.closePath(),l.fillStyle="#473329",l.fill();for(let Q=1;Q<16;Q++){let ee=-1.19+Q*2.38/16;A(b(S.machine,ee,S.bedY,.97),b(S.machine,ee,S.bedY,.97+W),1,"#937352")}A(G,ie,M(S.machine)*.059,"#1f1613"),A(G,ie,M(S.machine)*.017,"#fbb465")}function R(S){let{rows:W,layer:F,k:H,center:ie,bedY:G,machine:Q,pal:ee,f:ge,reverse:Se}=S;if(!S.printing)return;let j=(Ae,_e)=>{if(!S.bed.position.z&&d.has(Ae))return d.get(Ae);let me=new Path2D;for(let ze of W[Ae].lines){let oe=b(Q,(ze.x-ie.x)*H,G+_e,.04+S.bed.position.z-(ze.y-ie.y)*H);ze.travel?me.moveTo(...oe):me.lineTo(...oe)}return S.bed.position.z||d.set(Ae,me),me},pe=F-1,ye=new Set([0,pe]);for(let Ae=pe-1;Ae>0;Ae-=8)ye.add(Ae);if(!Se)for(let Ae of ge.after)Ae<=pe&&ye.add(Ae),Ae-1<=pe&&ye.add(Ae-1);let ue=b(Q,0,G,0)[1],te=M(Q)*.62,Ie=l.createLinearGradient(0,ue-te,0,ue+te);Ie.addColorStop(0,"#ffca7e44"),Ie.addColorStop(.36,"#ffffff06"),Ie.addColorStop(.63,"#ffdfad24"),Ie.addColorStop(1,"#3013094a");for(let Ae of[...ye].sort((_e,me)=>_e-me)){let _e=j(Ae,(Ae*.08+(Se?.2:.18))*H),me=Se?0:ge.after.filter(ze=>ze<=Ae).length;l.fillStyle=ee[me]||ee[0],l.fill(_e,"evenodd"),l.fillStyle=Ae===pe?Ie:"#200f0a2a",l.fill(_e,"evenodd"),l.lineWidth=Ae===pe?1.15:.55,l.strokeStyle=Ae===pe?"#fff2d6ba":"#36160838",l.stroke(_e)}if(S.strand.visible){let Ae=S.strand.geometry,_e=Ae.attributes.position.array;l.beginPath();for(let me=0;me<Ae.drawRange.count*3;me+=6)l.moveTo(...b(Q,_e[me],_e[me+1],_e[me+2])),l.lineTo(...b(Q,_e[me+3],_e[me+4],_e[me+5]));l.strokeStyle="#fff4bf95",l.lineWidth=1,l.stroke()}}function U(S){S.root.updateMatrixWorld(!0);let W=[s.width,s.height,S.index,S.pal.join(),S.ready,S.narrow,S.lang].join("/");c!==W&&(E(S),c=W),m!==S.rows&&(m=S.rows,d.clear()),o.hidden=a.hidden=!1,l.clearRect(0,0,p,u),l.lineCap="round";let F=M(S.machine);for(let[j,pe]of f.entries()){let ye=S.bank[j],ue=b(ye.pivot,.28,-.16,.04),te=b(ye.collar);l.beginPath(),l.moveTo(...ue),l.bezierCurveTo(ue[0]+.1*F,ue[1]+.25*F,te[0],te[1]-.17*F,...te),l.strokeStyle=S.colors[j],l.lineWidth=Math.max(1.5,.024*F),l.stroke(),ye.glint.visible&&x(...b(ye.glint),.026*F,"#ffdb91"),x(...te,.05*F,S.slot===j?"#9effed":"#342021"),pe()}S.projection.visible&&(l.globalAlpha=S.projection.children[0].material.uniforms.power.value,v(...b(S.dock),M(S.dock)),l.globalAlpha=1),S.lamps.forEach((j,pe)=>x(...b(j),F*.019,pe>S.p*2?"#281617":pe%3?"#ffdc8a":"#92ffec")),I(S),R(S);let H=S.head,[ie,G]=b(H),Q=M(H),ee=b(S.trolley,0,.19,-.29);A(ee,b(H,0,.21,0),Q*.075,"#b69165"),A(ee,b(H,0,.21,0),Q*.035,"#ffedce"),x(...ee,.08*F,"#c84a1b"),l.save(),l.clip(g);let ge=b(S.machine,0,.52,-.17),Se=b(H,0,.44,0);if(l.beginPath(),l.moveTo(...ge),l.bezierCurveTo(ge[0],ge[1]+.14*F,Se[0]+.15*F,Se[1]-.23*F,...Se),l.lineWidth=.049*F,l.strokeStyle="#291d1a",l.stroke(),l.lineWidth=.017*F,l.strokeStyle=S.colors[S.slot],l.stroke(),h(...b(H,0,.23,0),Q),x(ie,G,Q*.018,"#ffde93"),l.restore(),S.p>2.76){let j=nn.smoothstep(S.p,2.76,3.15),pe=l.createLinearGradient(0,0,0,b(S.keys[0][1])[1]);pe.addColorStop(0,"rgba(13,5,2,0)"),pe.addColorStop(.28,"rgba(13,5,2,"+j*.67+")"),pe.addColorStop(.81,"rgba(13,5,2,"+j*.7+")"),pe.addColorStop(.99,"rgba(13,5,2,0)"),l.fillStyle=pe,l.fillRect(0,0,p,u)}N(S);for(let[,j,pe]of S.keys)if(j.position.z<.105){let[ye,ue]=b(j,0,0,.06);l.fillStyle="#41231269",l.fillRect(ye-pe*F,ue-.1*F,pe*2*F,.2*F)}}function Z(){o.hidden=a.hidden=!0}return{paint:U,hide:Z,clear(){Z(),c=null,d.clear(),o.width=a.width=1,h=f=null}}}function us(i,e,t="#35190e"){i.userData.value!==e+t&&(i.userData.value=e+t,i.paint((n,s,r)=>{let o=Math.min(s,r)/24;n.translate(s/2,r/2),n.scale(o,o),n.translate(-12,-12),n.strokeStyle=n.fillStyle=t,n.lineWidth=2.35,n.lineJoin=n.lineCap="round";let a=(l,c=!1)=>{let h=new Path2D(l);c?n.fill(h):n.stroke(h)};if((e==="right"||e==="left")&&a(e==="left"?"M4 12L19 3V21Z":"M20 12L5 3V21Z",!0),e==="guide"&&a("M12 6Q7 2 2 5V19Q7 16 12 20Q17 16 22 19V5Q17 2 12 6V20"),e==="download"&&a("M12 2V15M6 10L12 16L18 10M3 15V21H21V15"),e==="grid")for(let l of[3,14])for(let c of[3,14])a("M"+l+" "+c+"h7v7h-7Z");e==="camera"&&a("M2 7H7L9 4H15L17 7H22V20H2ZM16 13A4 4 0 1 1 8 13A4 4 0 1 1 16 13"),e==="printer"&&a("M6 8V3H18V8M6 17H2V8H22V17H18M6 14H18V22H6Z"),e==="return"&&a("M9 3L3 9L9 15M4 9H15C24 9 23 21 15 21H9"),e==="close"&&a("M4 4L20 20M4 20L20 4"),e==="check"&&a("M3 13L9 19L21 5")}))}var na=new V;function mi(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;na.copy(e),na[n]=0,na.normalize();let c=.5*o/(o+a),h=1-na.angleTo(i)/l;return Math.sign(na[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Hi=class i extends Ti{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new V,c=new V,h=new V(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,p=this.attributes.normal.array,u=this.attributes.uv.array,g=f.length/6,v=new V,m=.5/o;for(let d=0,y=0;d<f.length;d+=3,y+=2)switch(l.fromArray(f,d),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[d+0]=h.x*Math.sign(l.x)+c.x*r,f[d+1]=h.y*Math.sign(l.y)+c.y*r,f[d+2]=h.z*Math.sign(l.z)+c.z*r,p[d+0]=c.x,p[d+1]=c.y,p[d+2]=c.z,Math.floor(d/g)){case 0:v.set(1,0,0),u[y+0]=mi(v,c,"z","y",r,n),u[y+1]=1-mi(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),u[y+0]=1-mi(v,c,"z","y",r,n),u[y+1]=1-mi(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),u[y+0]=1-mi(v,c,"x","z",r,e),u[y+1]=mi(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),u[y+0]=1-mi(v,c,"x","z",r,e),u[y+1]=1-mi(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),u[y+0]=1-mi(v,c,"x","y",r,e),u[y+1]=1-mi(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),u[y+0]=mi(v,c,"x","y",r,e),u[y+1]=1-mi(v,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function $r(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Lt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let f=i[h],p=0,u=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in f.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(f.morphAttributes[g]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,f=[];for(let p=0;p<i.length;++p){let u=i[p].index;for(let g=0;g<u.count;++g)f.push(u.getX(g)+h);h+=i[p].attributes.position.count}l.setIndex(f)}for(let h in r){let f=fd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<f;++p){let u=[];for(let v=0;v<o[h].length;++v)u.push(o[h][v][p]);let g=fd(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function fd(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Xt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let p=0,u=h.count;p<u;p++)for(let g=0;g<t;g++){let v=h.getComponent(p,g);a.setComponent(p+f,g,v)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function dd({housing:i,base:e,body:t,well:n,box:s,circle:r,group:o,ring:a,glow:l,batch:c}){i.clear(),e.clear();let h=(N,I,R)=>new Dt({color:N,metalness:I,roughness:R}),f=h(16774892,.98,.132),p=h(15047239,.94,.18),u=h(8794117,.82,.236),g=h(1574658,.34,.25),v=h(1050116,.35,.36),m=new Ps({color:13642758,metalness:.26,roughness:.21,clearcoat:1,clearcoatRoughness:.1}),d=new Sn({color:16772263}),y=new Ps({color:556417,clearcoat:1,clearcoatRoughness:.12,metalness:.24,roughness:.22}),b=h(16768930,.22,.25);function M(N,I,R){let U=N/2,Z=I/2,S=new os;return S.moveTo(-U+R,-Z),S.lineTo(U-R,-Z),S.absarc(U-R,-Z+R,R,-Math.PI/2,0),S.lineTo(U,Z-R),S.absarc(U-R,Z-R,R,0,Math.PI/2),S.lineTo(-U+R,Z),S.absarc(-U+R,Z-R,R,Math.PI/2,Math.PI),S.lineTo(-U,-Z+R),S.absarc(-U+R,-Z+R,R,Math.PI,Math.PI*1.5),S}function C(N,I,R,U,Z,S,W){let F=new Bo(M(I-2*W,R-2*W,U-W),{depth:S-Z-2*W,bevelSegments:5,bevelSize:W,bevelThickness:W,curveSegments:14}),H=new pt(F,N);H.position.set(0,.038,Z+W),i.add(H)}function E(N,I,R,U,Z,S){let W=M(I,R,U).getPoints(18).slice(0,-1).map(H=>new V(H.x,H.y+.038,Z)),F=new pt(new sr(new Rs(W,!0),232,S,12,!0),N);i.add(F)}C(g,2.71,3.18,.51,-1.045,-.43,.139),C(y,2.79,3.26,.52,-.94,.325,.154);for(let N of[-.83,-.77,-.705,-.638,-.573,-.508,-.443,-.378,-.313])E(y,2.78,3.24,.52,N,.025);E(f,2.776,3.242,.51,-.176,.027),E(b,2.78,3.244,.51,-.105,.044),E(f,2.785,3.249,.51,-.038,.024),C(f,2.803,3.282,.525,.043,.387,.145),C(m,2.67,3.19,.465,.184,.463,.116),E(p,2.595,3.11,.417,.417,.037),E(d,2.497,3.032,.376,.47,.031),C(v,2.372,2.941,.29,.33,.517,.069),E(p,2.327,2.865,.266,.497,.019),s(i,g,2.18,2.062,.081,.037,0,.113,.483);for(let N of[-1,1]){let I=l(i,.356,3.64,N*1.248,0,.535,"#ff5703");I.material.blending=ai,I.material.opacity=.83;for(let R of[-.823,1.055])r(i,p,.042,.032,N*1.014,R,.521),r(i,f,.029,.025,N*1.014,R,.54),s(i,v,.042,.008,.006,.002,N*1.014,R,.554).rotation.z=N*.7;for(let R=0;R<3;R++)s(i,p,.16,.012,.013,.005,N*.939,1.33+.036*(R-1),.52)}for(let[N,I,R,U,Z]of[[g,-1.69,.093,2.66,1.16],[p,-1.646,.067,2.75,1.19],[f,-1.59,.092,2.84,1.27],[u,-1.535,.033,2.77,1.25]])s(e,N,U,R,Z,R*.47,0,I,0);s(i,p,2.26,.53,.228,.093,0,-1.19,.422),s(i,g,2.22,.485,.211,.088,0,-1.19,.442);let x=o(n,0,0,-.024);r(x,u,.944,.015,0,0,0),r(x,v,.919,.016,0,0,.01);for(let N=0;N<20;N++)a(x,N%5?g:u,.165+N*.032,.006,0,0,.023);r(x,p,.187,.023,0,0,.028),r(x,g,.164,.022,0,0,.044),r(x,f,.044,.073,0,0,.078);for(let[N,I,R,U]of[[.935,.031,.022,p],[.92,.011,.05,f],[.9,.013,.036,u],[.81,.02,.049,u],[.79,.009,.066,p]])a(x,U,N,I,0,0,R);let A=new Sn({color:16768388});for(let N=0;N<15;N++){let I=N*Math.PI*2/15,R=.85*Math.sin(I),U=.85*Math.cos(I);r(x,A,.017,.014,R,U,.07);let Z=l(x,.112,.112,R,U,.084,"#ff8015");Z.material.blending=ai}return c(e),{tube:d,pin:A}}function pd({well:i,group:e,box:t,circle:n,ring:s,batch:r,glow:o,brass:a,ebony:l,chrome:c,lamp:h,paint:f,flat:p,colors:u}){let g=e(i),v=Math.PI,m=nn.smoothstep,d=[],y=[],b=[],M=[],C=[],E=new Dt({color:14800841,metalness:.94,roughness:.185}),x=new Dt({color:12151860,metalness:.89,roughness:.23}),A=new Dt({color:1248781,roughness:.45});for(let ge of[E,x])ge.onBeforeCompile=Se=>{Se.fragmentShader=Se.fragmentShader.replace("#include <opaque_fragment>",`
     vec3 ray=reflect(-normalize(vViewPosition),normal);
     float band=ray.y+.32*ray.x;
     float light=pow(max(0.,1.-abs(band-.38)*4.9),3.)+0.52*pow(max(0.,1.-abs(ray.x+.48)*7.),2.);
     float edge=pow(max(0.,1.-abs(band+.45)*5.),3.);
     outgoingLight=outgoingLight*(.26+.52*smoothstep(-.18,.33,band))
        +diffuse*vec3(1.08,.94,.83)*light+vec3(.39,.54,.67)*edge;
     #include <opaque_fragment>`)};function N(ge,Se,j){let pe=new Is(j.map(([ye,ue])=>new Ne(ye,ue)),48);pe.rotateX(v/2),ge.add(new pt(pe,Se))}let I=[],R=new Dt({color:7545875,roughness:.27,metalness:.45}),U=new Dt({roughness:.38,metalness:.05}),Z=p(16759396),S=e(g,0,0,.39);t(S,l,1.65,.112,.032,.015,0,0,0);for(let ge of[-1,1])t(S,c,1.64,.014,.024,.006,0,ge*.045,.021);for(let ge=-3;ge<=3;ge++)t(S,a,.073,.013,.012,.005,ge*.103,0,.025);let W=e(g,0,0,.43),F=e(W);t(F,c,1.7,.022,.024,.009,0,.004,0),t(F,Z,1.59,.009,.012,.003,0,-.014,.005);let H=e(W);t(H,l,.225,.085,.055,.019,0,.032,.008),t(H,a,.181,.068,.052,.016,0,.031,.025),t(H,U,.106,.023,.018,.008,0,.032,.05),n(H,h,.016,.016,0,-.012,.046);let ie=o(H,.28,.19,0,-.014,.06,"#fff4bf");ie.material.blending=ai;for(let ge of[-1,1]){let Se=e(g,ge*.876,0,.136);t(Se,l,.107,1.29,.058,.03,0,0,0);for(let _e of[-1,1])t(Se,c,.016,1.26,.03,.007,_e*.046,0,.025);let j=e(Se,0,0,.038);for(let _e=-11;_e<=11;_e++)t(j,a,.054,.017,.016,.005,0,_e*.05,0);y.push(j);let pe=e(Se,0,-.579,.045),ye=e(Se,-ge*.049,.611,.062);I.push({wheel:pe,spindle:ye});for(let[_e,me]of[[pe,.121],[ye,.151]]){n(_e,A,me+.006,.067,0,0,.004),N(_e,E,[[me-.005,.006],[me+.003,.032],[me+.001,.05],[me-.004,.057],[me-.011,.061],[me-.019,.057],[me-.024,.047],[me-.024,.022]]),s(_e,x,me-.015,.0035,0,0,.06),n(_e,A,me-.022,.015,0,0,.031);let ze=o(_e,me*3,me*3,0,-.023,-.034,"#090302");ze.material.opacity=.88}let ue=e(pe,0,0,.056);for(let _e=0;_e<12;_e++){let me=2*v*_e/12;t(ue,x,.022,.027,.029,.005,Math.sin(me)*.082,Math.cos(me)*.082,0).rotation.z=-me}N(ue,x,[[.083,-.011],[.082,.01],[.075,.018],[.063,.016],[.056,.009],[.057,-.009]]);for(let _e=0;_e<3;_e++)t(ue,x,.129,.016,.019,.005,0,0,0).rotation.z=_e*v/3;C.push(ue),n(ye,U,.121,.026,0,0,.051);for(let _e=0;_e<6;_e++)s(ye,U,.053+_e*.0118,.006,0,0,.064);let te=e(ye,0,0,.085);N(te,E,[[.127,-.024],[.127,.001],[.124,.009],[.119,.013],[.112,.012],[.107,.006],[.107,-.012]]);for(let _e=0;_e<3;_e++){let me=2*v*_e/3+.24;t(te,E,.031,.1,.029,.009,.075*Math.sin(me),.075*Math.cos(me),0).rotation.z=-me,n(te,A,.007,.006,.091*Math.sin(me),.091*Math.cos(me),.015)}for(let _e of[ue,te])N(_e,E,[[.044,-.008],[.043,.017],[.037,.026],[.026,.027],[.021,.019],[.021,.006]]),n(_e,l,.022,.031,0,0,.005),n(_e,x,.015,.016,0,0,.024),t(_e,A,.024,.004,.003,.001,0,0,.033).rotation.z=.66;d.push(te);let Ie=e(g);t(Ie,U,.017,1,.016,.007,0,0,0),M.push(Ie);let Ae=e(g,ge*.857,0,.425);t(Ae,c,.143,.136,.053,.024,0,0,0),t(Ae,R,.121,.096,.026,.012,0,0,.029),n(Ae,a,.034,.017,0,0,.051),n(Ae,Z,.016,.01,0,0,.063),b.push(Ae)}r(g);let G=[];for(let ge of[-1,1]){let Se=e(g,0,.736*ge,.391);t(Se,l,1.675,.082,.055,.02,0,0,0),t(Se,a,1.65,.04,.03,.012,0,-ge*.008,.028),t(Se,c,1.576,.014,.02,.005,0,-ge*.021,.047);for(let j of[-1,1])n(Se,l,.03,.023,j*.794,0,.044),n(Se,a,.016,.022,j*.794,0,.056);r(Se),G.push(Se)}let Q=1.54;function ee(ge,Se,j,pe,ye){if(g.visible=ge,!g.visible)return;let{id:ue,u:te,dir:Ie,from:Ae,to:_e}=j||{u:0,dir:1},me=ue===2,ze=m(Se,.27,.89);g.position.z=-.098*(1-ze);let oe=m(Se,.41,.9)+.019*Math.sin(v*m(Se,.89,.99)),Me=m(te,.09,.84),Ce=Math.sin(v*m(te,.82,.98)),Ue=Math.sin(v*m(te,0,.17)),Pe=m(te,.125,.832)+.013*Ce-.012*Ue,Ke=Ie*Q*Pe,He=-.75+1.5*Me,Le=me?He:Ke-Ie*Q/2,ke=me?1.5*Me:Ke,et=!!j&&!ye,$e=m(te,.01,.13)*(1-m(te,.84,.98))*m(Se,.87,1);for(let Je of G)Je.visible=et&&!me,Je.scale.y=m(te,0,.095)*(1-m(te,.89,1));let Be=U.color.set(u[pe][1]);me&&Be.set(u[Ae][1]).lerp(new st(u[_e][1]),m(te,.015,.149)),U.emissive.copy(Be).multiplyScalar(.026+.17*$e),Z.color.set(16760168).lerp(Be,me?.7:0),S.visible=et&&!me,S.position.y=Le,S.scale.x=$e,W.visible=me,W.position.y=Le,W.scale.x=$e,H.position.x=.655*Math.sin(Me*5*v),ie.material.opacity=.67+.29*Math.cos(Me*10*v);for(let Je=0;Je<2;Je++){let ce=2*Je-1,{spindle:je,wheel:we}=I[Je];je.position.z=.035+.027*oe,je.rotation.y=-ce*(.085+.07*(1-oe)),we.rotation.y=-ce*.075,y[Je].position.y=(ke+.1*oe)%.05,C[Je].rotation.z=ce*((me?1:Ie)*Pe*6*v+oe*v/2),d[Je].rotation.z=ce*((me?4*v*Me:Ie*2*v*Pe)-oe*2*v/3);let Ve=b[Je];Ve.position.y=Le,Ve.visible=et,Ve.position.x=ce*(.954-.105*$e),Ve.scale.setScalar($e);let T=M[Je],_=.611-Le,$=.082*ce;T.visible=me,T.position.set(ce*.89,(.611+Le)/2,.392),T.rotation.z=-Math.atan2($,_),T.scale.y=Math.hypot($,_),T.scale.x=$e}return{shift:Ke,scan:He,progress:Pe,engage:$e}}return ee}var ln=Math.PI,jr=(i,e=.12,t=.27)=>new Dt({color:i,metalness:e,roughness:t}),Qr=i=>new Sn({color:i}),ov=jr(16771518),fs=jr(16771783,.92,.17),fi=jr(15047504,.78,.22),Vi=jr(2299410,.3),Yh=jr(13318413,.3),ks=Qr(16768928),md=Qr(1445133);function Ei(i,e,t=0,n=0,s=0){return i.add(e),e.position.set(t,n,s),e}var an=(i,...e)=>Ei(i,new on,...e);function Kt(i,e,t,n,s,r,...o){return Ei(i,new pt(new Hi(t,n,s,r<.04?1:2,r),e),...o)}function Kn(i,e,t,n,...s){let r=Ei(i,new pt(new Gn(t,t,n,72),e),...s);return r.rotation.x=ln/2,r}function Gs(i,e,t,n,...s){return Ei(i,new pt(new ri(t,n,5,t>.5?72:24),e),...s)}function ds(i,e,t,n,s,r,o,a=Math.min(1024,Math.ceil(440*e))){let l=document.createElement("canvas");l.width=a,l.height=Math.max(2,Math.round(a*t/e));let c=l.getContext("2d"),h=new ss(l);h.colorSpace=Zt,h.anisotropy=4;let f=Ei(i,new pt(new xn(e,t),new Sn({map:h,transparent:!0,depthWrite:!1})),n,s,r);return f.paint=p=>{c.clearRect(0,0,l.width,l.height),c.save();try{p(c,l.width,l.height)}finally{c.restore()}h.needsUpdate=!0},f.paint(o),f}function fr(i,e,t,n,s,r,o,a="#30160d",l=!1){return ds(i,e,t,n,s,r,(c,h,f)=>{c.textAlign="center",c.textBaseline="middle",c.fillStyle=a,c.font=(l?"italic 1000 ":"bold ")+f*.83+"px Arial",c.fillText(o,h/2,f*.55,h*.98)})}function Hs(i,e,t,n,s,r,o){return ds(i,e,t,n,s,r,(a,l,c)=>{a.scale(l,c);let h=a.createRadialGradient(.5,.5,0,.5,.5,.5);h.addColorStop(0,o),h.addColorStop(.55,o+"99"),h.addColorStop(1,o+"00"),a.fillStyle=h,a.fillRect(0,0,1,1)},96)}function gd(i,e,t,n="en"){let s=n==="ca"?"GALERIA":n==="es"?"GALER\xCDA":"GALLERY",r=n==="en"?"DINER":"CAF\xC9",o=an(i),a=an(o),l=[],c=new Map,h=an(o),f=an(a);Hs(h,4.4,.65,0,-1.72,-.52,"#180900"),Hs(h,3.2,.34,0,-1.71,.08,"#110500"),Hs(h,2.7,1.18,0,-2.08,-.21,"#ff841d").material.opacity=.32,Kt(f,Vi,2.47,.24,.94,.115,0,-1.61,0),Kt(f,fi,2.51,.13,.97,.06,0,-1.53,0),Kt(f,Yh,2.62,3.24,.9,.4,0,0,-.09),Kt(f,fs,2.66,3.28,.68,.32,0,.03,.04),Kt(f,ov,2.62,3.24,.68,.32,0,.03,.105),Kt(f,Yh,2.39,3.01,.43,.21,0,.045,.25),Kt(f,fi,2.34,2.96,.39,.19,0,.045,.29),Kt(f,Vi,2.26,2.87,.32,.16,0,.045,.345),Kt(f,fs,2.18,2.17,.2,.095,0,.11,.43),Kt(f,md,2.11,2.1,.21,.104,0,.11,.436);for(let B of[-1,1]){Kt(f,fs,.092,2.68,.125,.043,B*1.245,0,.334),Kt(f,Yh,.065,2.65,.096,.032,B*1.199,0,.408),Kt(f,ks,.022,2.54,.021,.01,B*1.197,0,.456);for(let k=0;k<9;k++)Kt(f,Vi,.046,.04,.39,.018,B*1.31,-.98+.078*k,-.08)}Kt(f,fs,2.61,.083,1.11,.041,0,-1.582,0);let p=an(f,0,1.335,.51);fr(p,1.34,.205,0,0,.006,"SPACE AGE","#ffdfa1",!0);for(let B of[-1,1]){for(let k=-1;k<=1;k++)Kt(p,fi,.19-Math.abs(k)*.05,.014,.014,.006,B*.84,k*.045,0);Kt(f,ks,.026,2.43,.038,.012,B*1.146,.04,.458);for(let k=0;k<8;k++)Kt(f,fi,.049,.017,.02,.008,B*.96,1.25+k*.021,.498)}let u=an(a,0,.24,.55);Hs(u,2.04,1.76,0,0,.003,"#ad3b0b");for(let B=0;B<7;B++)Gs(u,Qr(B===5?15703113:6829078),.67+.027*B,.004,0,0,.011);let g=dd({housing:f,base:h,body:a,well:u,box:Kt,circle:Kn,group:an,ring:Gs,glow:Hs,batch:H}),v=an(u,0,0,.02);for(let B=0;B<60;B++){let k=B*ln/30,he=.887;Ei(v,new pt(new Ti(.009,B%5?.025:.06,.012),B%5?fi:ks),he*Math.sin(k),he*Math.cos(k),0).rotation.z=-k}let m=an(u,0,0,.105),d=fr(a,1.89,.137,0,-.71,.579,"");function y(B){d.userData.value=null,d.paint((k,he,ae)=>{k.textAlign="center",k.textBaseline="middle",k.font="bold "+ae*.84+"px monospace",k.fillStyle="#ffe3ae",k.fillText(String(B+1).padStart(2,"0")+"  /  "+e[B].title.toUpperCase(),he/2,ae*.5,he*.96)})}let b=an(a,0,-1.195,.413),M=an(b,0,0,.106),C=an(b,0,0,-.106);C.rotation.x=Math.PI,Kn(b,Vi,.221,2.07,0,0,0).rotation.set(0,0,Math.PI/2);for(let B of[-1,1])Kn(b,fi,.231,.038,B*1.023,0,0).rotation.set(0,0,Math.PI/2);for(let B=0;B<2;B++){let k=an(b,0,0,0);k.rotation.x=(B?1:-1)*Math.PI/2,Kt(k,fi,1.99,.265,.064,.03,0,0,.208),Kt(k,Vi,1.926,.213,.045,.019,0,0,.234),fr(k,1.41,.108,0,0,.261,"S E L E C T O R    \u2022    1 5","#ffe0a8")}function x(B,k,he,ae,K,ne=!1){let be=an(B,k,0,0);Kt(be,fs,he,.421,.16,.075,0,0,.013),Kt(be,Vi,he-.032,.39,.18,.068,0,0,.028);let D=an(be,0,0,.106),re=jr(ne?16734222:16766867,.09,.31);re.emissive.set(ne?9642752:4860175),re.roughness=.19,re.metalness=.14,ne||(re.color.setHex(16756307),re.emissive.setHex(10047761));let P=Kt(D,re,he-.07,.344,.157,.056,0,0,0),se,le;if(K===1||K===3){let ve=new Lt;ve.setAttribute("position",new bt([-.047,-.053,0,.05,0,0,-.047,.053,0],3));let z=Ei(D,new pt(ve,md),0,0,.081);z.rotation.z=K===1?ln:0}else se=fr(D,he-.124,.142,0,0,.081,ae,ne&&K!==2?"#fff6d4":"#2e1208");K===2&&(le=fr(D,he-.124,.142,0,0,.081,"COLOR","#fff5da")),K===4&&(le=fr(D,he-.1,.137,0,0,.081,s,"#2e1208"));let fe=Kt(D,Qr(16773042),he-.14,.012,.008,.004,0,.128,.079);return fe.material.transparent=!0,fe.material.opacity=.32,l.push({id:K,legend:se,back:le,cap:D,hit:P,p:B,rim:fe,pressed:-1e5,held:!1}),re}let A=x(C,0,1.05,s,0,!0);for(let B of[-1,1])Kn(C,fs,.177,.13,B*.831,0,.055),Kn(C,fi,.133,.14,B*.831,0,.065),Gs(C,ks,.107,.008,B*.831,0,.143),Kn(C,Vi,.077,.15,B*.831,0,.074);x(M,-.79,.45,"",1);let N=x(M,-.225,.664,"COLOR",2,!0);x(M,.34,.45,"",3),x(M,.818,.48,r,4);let I=an(a,0,-.855,.56),R=[["PLA",15560732],["Tangerine",15556634],["Glacier",5885652],["Porcelain",16773072],["Cherry",14426420],["Avocado",11124553],["Orchid",12947417]],U=new Ps({roughness:.237,metalness:.04,clearcoat:.52,clearcoatRoughness:.135}),Z=fr(I,1.1,.088,0,.036,.02,"");function S(B){ue=B,N.color.set(R[B][1]),N.emissive.copy(N.color).multiplyScalar(.17),W(B)}function W(B){Z.userData.value=null,Z.paint((k,he,ae)=>{k.textAlign="center",k.fillStyle="#ffd894",k.font="bold "+ae*.92+"px monospace",k.fillText(B===0?"INSTAX MINI":R[B][0].toUpperCase()+" PLA",he/2,ae*.84)})}let F=an(a,0,.24,.67);for(let B of[-1,1]){let k=an(F,B*.945,0,0);for(let ae of[-1,1]){let K=Kn(k,fs,.095,.029,0,ae*.23,0);K.rotation.x=0}let he=Kn(k,U,.074,.44,0,0,0);he.rotation.x=0;for(let ae=-8;ae<=8;ae++)Gs(k,U,.073,.009,0,ae*.024,0).rotation.x=ln/2}function H(B){let k=new Map;for(let he of B.children.slice())he.isGroup&&H(he),!(!he.isMesh||he.material.transparent||l.some(ae=>ae.hit===he))&&(k.has(he.material)||k.set(he.material,[]),k.get(he.material).push(he));for(let[he,ae]of k)if(ae.length>1){let K=ae.map(ne=>{ne.updateMatrix(),B.remove(ne);let be=ne.geometry;return(be.index?be.toNonIndexed():be).applyMatrix4(ne.matrix)});B.add(new pt($r(K),he))}}H(a),a.traverse(B=>{B.isMesh&&!B.material.transparent&&(B.renderOrder=-Math.round(B.getWorldPosition(new V).z*10))});function ie(B,k){let he=new Uint32Array(B,0,1)[0],ae=Float32Array.from(new Int16Array(B,4,he*3),q=>q/100),K=new Lt;K.setAttribute("position",new Xt(ae,3)),K.setIndex(new Xt(new Uint16Array(B,4+6*he),1)),K.computeVertexNormals(),K.computeBoundingBox();let ne=K.boundingBox.getCenter(new V),be=K.boundingBox.getSize(new V),D=U.clone(),re=e[k],P=[0,1,2,3].map(q=>new st(re.palette[q]||re.palette.at(-1))),se=P.map(q=>q.clone());pe.set(k,{recipe:P,next:se}),D.onBeforeCompile=q=>{Ke(q,P,se,[...re.levels,1e3,1e3,1e3].slice(0,3))},D.customProgramCacheKey=()=>"printed";let le=new on;Ei(le,new pt(K,D)).position.copy(ne).multiplyScalar(-1);let ve=e[k].photo[3]>e[k].photo[2],z=Ei(le,new pt(new xn(ve?46:62,ve?62:46),new Sn({map:t[+ve]})),-ne.x,-ne.y,re.photoZ-ne.z-.02);le.traverse(q=>q.renderOrder=-9),le.scale.setScalar(Math.min(1.55/be.x,1.39/be.y)),c.set(k,le)}function G(B){$e=B,m.clear(),m.add(c.get(B)),y(B)}let Q=an(C);for(let B of[-1,1]){for(let k=0;k<36;k++){let he=k*ln/18;Ei(Q,new pt(new Ti(.004,.021,.009),fs),B*.831+.145*Math.sin(he),.145*Math.cos(he),.125).rotation.z=-he}Kn(Q,Vi,.048,.018,B*.831,0,.164),Gs(Q,fi,.051,.005,B*.831,0,.174)}H(Q);let ee=an(v);Kn(ee,ks,.025,.018,0,.892,.018),Gs(ee,fi,.027,.006,0,.892,.022);let ge=new pn({uniforms:{sweep:{value:0},strength:{value:1}},depthWrite:!1,transparent:!0,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float sweep,strength;
  void main(){
   vec2 q=abs(v-.5)-vec2(.43);if(length(max(q,0.))>.064)discard;
   float d=v.x+.26*v.y+.042*pow(abs(2.*v.y-1.),2.)-sweep;
   float broad=exp(-d*d*21.)*.12;
   float line=exp(-d*d*560.)*.14;
   float soft=.042*smoothstep(.1,1.,v.y);
   float shine=exp(-pow(abs(v.y-.975+.045*pow(abs(2.*v.x-1.),2.)),2.)*7700.);
   gl_FragColor=vec4(mix(vec3(.57,.76,1.),vec3(1.,.83,.59),v.y),strength*(broad+line+soft+.16*shine));
   #include <colorspace_fragment>
  }`}),Se=Ei(a,new pt(new xn(2.073,2.026),ge),0,.112,1.052);Se.renderOrder=6;let j=ds(a,2.06,1.98,0,.115,.95,(B,k,he)=>{let ae=B.createLinearGradient(0,0,k,he*.44);for(let[K,ne]of[[0,.09],[.26,.025],[.27,.08],[.34,.02],[.75,0],[.86,.041],[1,.003]])ae.addColorStop(K,"rgba(255,227,193,"+ne+")");B.fillStyle=ae,B.fillRect(0,0,k,he)},256),pe=new Map,ye=pd({well:u,group:an,box:Kt,circle:Kn,ring:Gs,batch:H,glow:Hs,brass:fi,ebony:Vi,chrome:fs,lamp:ks,paint:U,flat:Qr,colors:R}),ue=0,te=!0;function Ie(B,k){let he=Be&&Be.id!==2,ae=0;R[0][1]=pe.get($e)?.recipe.at(-1).getHex()??16763771,!ue&&Be?.id!==2&&(N.color.set(R[0][1]),N.emissive.copy(N.color).multiplyScalar(.17)),Ce.value=ue?1:0,Ue.value=Be?.id===2&&Be.to?1:0,Pe.value.set(R[ue][1]);let K=ye(te,k,Be,ue,!1);if(!te||!K||(F.visible=!1,!Be))return;let{u:ne,id:be,from:D,to:re,dir:P}=Be,{scan:se,progress:le,engage:fe}=K,ve=be===2;He.material.opacity=.115*fe,He.material.color.copy(ve?oe.value:ks.color),L.material.opacity=.45+.55*fe;let z=le*P;if(et.rotation.z=-($e+(ve?0:z))*2*ln/15,v.rotation.z+=ve?0:z*ln*2/15,ve){m.rotation.y=B*(1-fe),ze.value=se,Me.value=.48*fe,N.color.set(R[D][1]).lerp(oe.value,we(ne,.035,.25)),N.emissive.copy(N.color).multiplyScalar(.17+.48*fe),Z.scale.y=1-.99*Math.sin(ln*we(ne,.42,.58));return}let q=m.children[0].children[0],xe=q.geometry.boundingBox,Re=ne<.5?we(ne,.04,.5):we(1-ne,.02,.5);_e.value=1,q.position.y=-.5*(xe.min.y+xe.max.y)+P*(ne<.5?1:-1)*Re*1.54/m.children[0].scale.x,et.rotation.z=-(D+Be.jump*le)*2*ln/15,v.rotation.z=1.57+P*(2*ln/15)*le,m.rotation.y=B*(1-we(ne,0,.33)),He.material.color.set(6741503),He.material.opacity=.31*ae,d.rotation.x=P*ln*(we(ne,.33,.67)-(ne>=.5?1:0))}let Ae={value:999},_e={value:0},me={value:0},ze={value:-2},oe={value:new st},Me={value:0},Ce={value:0},Ue={value:0},Pe={value:new st};function Ke(B,k,he,ae){Object.assign(B.uniforms,{heightLimit:Ae,gate:_e,sweep:ze,ink:oe,strength:Me,tilt:me,recipe:{value:k},nextBand:{value:he},levels:{value:ae},blend:Ce,future:Ue,coat:Pe}),B.vertexShader=`uniform float heightLimit; varying float layerZ; varying vec3 local;
`+B.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.z=min(position.z,heightLimit);layerZ=transformed.z;local=(modelMatrix*vec4(position,1.)).xyz;`),B.fragmentShader=`uniform vec3 recipe[4],nextBand[4],coat; uniform float heightLimit;uniform float levels[3],blend,future; varying float layerZ; varying vec3 local; uniform float gate,sweep,strength,tilt; uniform vec3 ink;
`+B.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
   totalEmissiveRadiance+=strength*(ink+.22)*(exp(-abs(f)*14.)*.48+exp(-abs(f)*120.)*1.5);`)}let He=Hs(u,1.95,1.78,0,0,.014,"#ffffff");He.material.blending=ai,He.material.opacity=0;let Le=an(u,0,0,.034),ke=Qr(16767383);Gs(Le,fi,.852,.009);for(let B=0;B<15;B++){let k=2*ln*B/15,he=.85*Math.sin(k),ae=.85*Math.cos(k);Kn(Le,fi,.034,.012,he,ae,0),Kn(Le,Vi,.026,.012,he,ae,.004)}H(Le);let et=an(u,0,0,.056);Kn(et,ke,.024,.01,0,.85,0);let L=Hs(et,.24,.24,0,.85,.007,"#ffac46");L.material.blending=ai;let $e=0,Be=null;function Je(B,k,he,ae){Be={id:B,from:k,to:he,dir:ae,u:0,jump:ae*((ae*(he-k)+15)%15)},B===2&&oe.value.set(R[he][1])}function ce(B){let{id:k,from:he,to:ae}=Be;if(Be.u<.5&&B>=.5)if(k===2)W(ae);else{let K=m.children[0].children[0];K.scale.y=1,K.position.y=-K.geometry.boundingBox.getCenter(new V).y,m.clear(),m.add(c.get(ae)),y(ae)}Be.u=B,B===1&&(k===2?S(ae):(_(),G(ae)),Be=null)}function je(B,k){me.value=te?0:.22,d.rotation.x=0,Z.scale.y=1;let{id:he,from:ae,to:K,u:ne,dir:be}=Be||{u:0,dir:1},D=he===2,re=we(ne,.04,.44)*(1-we(ne,.56,1)),P=we(ne,.09,.88),se=Math.sin(ln*we(ne,.81,1)),le=Be&&!D?be*P:0;et.rotation.z=-($e+le)*2*ln/15,L.material.opacity=.48+.52*re,He.material.opacity=re*.26,He.material.color.copy(D?oe.value:ks.color),ze.value=D?2.24*we(ne,.13,.84)-1.12:-2,Me.value=re,F.rotation.y=.045*re*Math.sin(ne*ln*2);for(let fe of F.children)fe.rotation.y=P*4*ln,fe.scale.set(1+.14*re,1+.38*re,1+.14*re);Ie(B,k)}let we=nn.smoothstep;function Ve(B){let k=c.get(B),he=new on;he.scale.copy(k.scale);for(let ae of k.children)ae.isMesh&&he.add(ae.clone());return he}function T(B,k,he=!1){let ae=pe.get(B);if(ae)for(let K=0;K<4;K++)ae.next[K].set(k[K]||k.at(-1)),he||ae.recipe[K].copy(ae.next[K])}function _(){_e.value=0,Be=null,ue=0;for(let B of c.values()){let k=B.children[0];k.scale.setScalar(1),k.position.y=-k.geometry.boundingBox.getCenter(new V).y}}function $(B){for(let[k,he]of[[l[4].back,B==="es"?"GALER\xCDA":B==="ca"?"GALERIA":"GALLERY"],[l[4].legend,B==="en"?"DINER":"CAF\xC9"],[l[0].legend,B==="es"?"GALER\xCDA":B==="ca"?"GALERIA":"GALLERY"]])k.paint((ae,K,ne)=>{ae.textAlign="center",ae.textBaseline="middle",ae.fillStyle=k===l[0].legend?"#fff6d4":"#2e1208",ae.font="bold "+ne*.83+"px Arial",ae.fillText(he,K/2,ne*.55,K*.98)})}return{frameColor:B=>pe.get(B)?.next[0]||0,jewels:g,heightLimit:Ae,body:a,well:u,name:d,note:Z,glass:j,stage:I,disc:m,recolor:T,translate:$,stop:_,exhibit:Ve,cue:Je,advance:ce,keys:l,rig:o,parse:ie,show:G,tint:S,colors:R,update(B,k,he,ae,K=!1,ne,be=!1){l[4].legend.visible=be,l[4].back.visible=!be,be||(o.rotation.y=0),f.visible=h.visible=!0;let D=we(B,.19,.85);a.rotation.y=K?0:.37*(1-B)-.17*Math.sin(B*ln),a.rotation.x=K?0:.095*(1-B),Q.visible=!0,ee.visible=Se.visible=!1,ge.uniforms.sweep.value=-.34+1.92*we(B,.07,.71)-.26*we(B,.71,1),ge.uniforms.strength.value=.66+.23*Math.sin(B*ln),Se.position.z=.77+.275*B,j.visible=K,j.position.z=.61+B*.33,j.material.opacity=.56+.35*Math.sin(Math.PI*B),v.rotation.z=B*1.57+he*.3;let re=we(B,.21,.8);if(b.rotation.x=ln*(1-re),b.position.z=.413+.035*re+.075*Math.sin(ln*re),C.visible=re<.72,M.visible=re>.28,F.position.z=.35+.33*D,F.visible=B>.55,F.scale.y=.24+.76*we(B,.55,.94),I.visible=B>.52,I.scale.y=we(B,.52,.82),m.position.z=.108+.18*D,m.rotation.y=ae+(K?-.26:.24)*(1-B)+he,m.rotation.x=0,m.rotation.z=.064*Math.sin(ln*B),m.scale.setScalar(1),m.position.x=m.position.y=0,d.scale.y=1,je(ae,B),be?(N.color.setHex(16763771),N.emissive.setHex(6501894),d.position.y=-.798):d.position.y=-.71,ne){let[P,se,le,fe,ve,z]=ne;m.position.x+=.065*P,m.position.y-=.068*se,m.position.z+=.098*le,m.rotation.x+=.135*fe,m.rotation.y+=.185*ve,m.rotation.z-=.095*z}l[2].back.visible=N.color.r*.21+N.color.g*.72+N.color.b*.07<.125,l[2].legend.visible=!l[2].back.visible;for(let P of l){let se=k-P.pressed,le=te&&Be&&Be.id===P.id?1-we(Be.u,.68,.79):0,fe=te&&Be&&Be.id===P.id?.12*Math.sin(ln*we(Be.u,.78,.9)):0,ve=P.held?1:Math.max(le,we(se,0,68)*(1-we(se,104,238))-.09*Math.sin(ln*we(se,225,318)))-fe;P.cap.position.z=.106-.044*ve,P.cap.rotation.x=-ve*.054,P.rim.material.opacity=.31+.67*ve,P.rim.material.color.set(le>.1?16759369:16773042),(P.id!==2||be)&&(P.hit.material.emissiveIntensity=1+ve*3.6)}}}}var xd=i=>"paths/"+(i==="back"?"back":String(i+1).padStart(2,"0"))+".bin";function _d(i){let e=new DataView(i),t=[];for(let n=0;n<e.byteLength;){let s=e.getUint8(n++),r=[],o=0,a;for(let l=0;l<s;l++)for(let c=0;c<=(l?32:64);c++){let h=e.getInt16(n,!0)*.01,f=e.getInt16(n+2,!0)*.01;n+=4,a&&(o+=Math.hypot(h-a.x,f-a.y)*(c?1:.6)),a={x:h,y:f,d:o,travel:!c},r.push(a)}t.push({total:o,lines:r})}return t}function hc(i,e){let{lines:t,total:n}=i,s=n*e,r=Math.max(1,t.findIndex(c=>c.d>=s)),o=t[r-1],a=t[r],l=(s-o.d)/(a.d-o.d||1);return{x:o.x+(a.x-o.x)*l,y:o.y+(a.y-o.y)*l,n:r,travel:a.travel}}var Zh=new Map;function Jh(i){return Zh.has(i)||Zh.set(i,fetch(xd(i)).then(e=>e.arrayBuffer()).then(_d)),Zh.get(i)}function uc(i){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");t.fillStyle=i?"#393330":"#3c302a",t.fillRect(0,0,512,512);let n=19;function s(){return n=n*16807%2147483647,n/2147483647}for(let o=0;o<28e3;o++)t.fillStyle=s()>.5?"#ffdbaf30":"#140a0260",t.fillRect(s()*512,s()*512,i?1.8:12,1);if(i){for(let o=16;o<512;o+=24)t.fillStyle=o%120===16?"#fdd49c87":"#ebdfac38",t.fillRect(o,16,1,480),t.fillRect(16,o,480,1);t.strokeStyle="#e7be89",t.lineWidth=4,t.strokeRect(8,8,496,496),t.fillStyle="#f2c478",t.font="900 17px monospace",t.fillText("SA \xB7 01   ///   PEI",26,486)}else{t.fillStyle="#ef6623",t.fillRect(0,0,512,102),t.fillStyle="#ffeca9",t.font="900 67px monospace",t.fillText("SA   0.4",70,77);for(let o=0;o<5;o++)t.fillStyle="#100a07",t.fillRect(65,173+59*o,384,31)}let r=new ss(e);return r.colorSpace=Zt,r.anisotropy=4,new Dt({map:r,metalness:.36,roughness:.52})}function vd({bed:i,head:e,gantry:t,carriage:n,box:s,mesh:r,disk:o,brass:a,silver:l,dark:c,candy:h,group:f,wake:p}){let u=uc(!0),g=uc(!1);r(i,new xn(1.5,1.13),u,0,.001,0).rotation.x=-Math.PI/2;for(let R of[-1,1]){s(n,c,.114,1.19,.09,.012,.807*R,.017,-.136),s(n,h,.14,.115,.13,.018,.807*R,.623,-.106),s(t,a,.111,.133,.152,.01,.805*R,.111,-.082),s(t,c,.109,.065,.158,.01,.805*R,.113,-.075),o(t,l,.019,.012,.805*R,.114,.011);for(let U of[-1,1])s(i,a,.092,.03,.08,.006,.645*R,.008,.536*U),r(i,new Gn(.024,.024,.028,12),l,.645*R,.03,.536*U)}s(t,c,1.6,.087,.04,.005,0,.115,-.117),s(t,a,1.63,.012,.014,.003,0,.067,-.084),r(e,new xn(.186,.146),g,0,.157,.231),o(e,c,.068,.021,0,.147,.244),o(e,a,.056,.024,0,.147,.248);let v=f(e,0,.147,.263);for(let R=0;R<6;R++){let U=Math.PI*R/3;s(v,c,.031,.044,.004,.002,.033*Math.sin(U),.033*Math.cos(U),0).rotation.z=.4-U}o(e,l,.016,.014,0,.147,.267);let m=new Lt,d=new Float32Array(1248),y=new Xt(d,3).setUsage($o);m.setAttribute("position",y);let b=new tr(m,new Cs({color:16762214}));b.frustumCulled=!1,i.add(b);let M,C,E=-1,x=0;function A(R){R!==C&&(C=R,M=null,E=-1,b.visible=!1,Jh(R).then(U=>{C===R&&(M=U,p())}).catch(console.error))}let N=new V;function I(R,U,Z,S,W,F,H,ie){let G=M?.[S-1];W!==E&&(E=W,x=H);let Q=H-x,ee=ie?nn.smoothstep(Q,100,2650):0,ge=(W*5+ee)%1,Se=G?hc(G,ge):{x:0,y:0,n:0,travel:!0},j=R.scale.x,pe=(Se.x+U.position.x)*j,ye=-(Se.y+U.position.y)*j,ue=(Z-U.geometry.boundingBox.min.z)*j;if(N.set(pe,ue+.03+(Se.travel?.026:0),ye).applyQuaternion(i.quaternion).add(i.position),e.position.set(N.x,0,N.z-.15),t.position.y=N.y,v.rotation.z=W*180+ee*48,b.visible=!!G,!G)return;b.material.color.set(F).multiplyScalar(1.7);let te=0,Ie=Ae=>y.setXYZ(te++,(Ae.x+U.position.x)*j,ue+.004,-(Ae.y+U.position.y)*j);for(let Ae=1;Ae<=Se.n;Ae++)G.lines[Ae].travel||(Ie(G.lines[Ae-1]),Ie(Ae===Se.n?Se:G.lines[Ae]));return y.needsUpdate=!0,m.setDrawRange(0,te),ie&&Q<2650}return{load:A,move:I}}function fc(i,e,t,n){let s=[e,...i.levels,t],r=Math.ceil((Math.round(t*100)-Math.round(e*100)-18)/8)+1,o=s.length-1,a=Math.max(0,Math.min(1,n))*o,l=Math.min(o-1,Math.floor(a)),c=a-l,h=l?i.after[l-1]+1:1,f=i.after[l]??r;return{band:l,elevation:s[l]+(s[l+1]-s[l])*c,layer:Math.min(f,h+Math.floor(c*(f-h+1)))}}function yd(i){let e=[],t=new Map,n=i.map(s=>{let r=s.toUpperCase();return t.has(r)||(e.push(r),t.set(r,e.length)),t.get(r)});return{colors:e,steps:n}}function ps(i){let e=yd(i);return{...e,changes:e.steps.flatMap((t,n)=>t===e.steps[n-1]?[]:[{slot:t,i:n,reused:e.steps.indexOf(t)<n}])}}var{smoothstep:Vn,lerp:Vs,clamp:eo}=nn,Pn=Math.PI,Wi=(i,e=.22,t=.26)=>new Dt({color:i,metalness:e,roughness:t}),bd=i=>new Sn({color:i}),xi=Wi(14786119,.86),ms=Wi(16773074,.93,.18),_i=Wi(2233881,.38),Md=Wi(16772547),Kh=Wi(13381899,.32),$h=bd(16764535);function Td(i,e,t=0,n=0,s=0){return i.add(e),e.position.set(t,n,s),e}var cn=(i,...e)=>Td(i,new on,...e),Ci=(i,e,t,...n)=>Td(i,new pt(e,t),...n),Gt=(i,e,t,n,s,r,...o)=>Ci(i,new Hi(t,n,s,1,r),e,...o);function Ws(i,e,t,n,...s){let r=Ci(i,new Gn(t,t,n,36),e,...s);return r.rotation.x=Pn/2,r}function gi(i,e,t="#381c12",n=.78){i.userData.value!==e+t&&(i.userData.value=e+t,i.paint((s,r,o)=>{s.fillStyle=t,s.textAlign="center",s.textBaseline="middle",s.font="900 "+o*n+"px Arial",s.fillText(e,r/2,o*.54,r*.96)}))}function to(i,e,t,n,s,r){return ds(i,e,t,n,s,r,()=>{},512)}function ia(i){let e=cn(i),t=Wi(16738626,.08,.38),n=[];for(let s=0;s<=17;s++)n.push(new Ne(.38,s*.033-.29),new Ne(.394,s*.033-.274));Ci(e,new Is(n,32),t);for(let s of[-1,1]){let r=[[.09,.23],[.43,.26],[.47,.29],[.47,.34],[.445,.36],[.34,.36],[.31,.325],[.18,.325],[.17,.38],[.09,.38],[.09,.23]],o=new Is(r.map(([a,l])=>new Ne(a,l*s)),32);Ci(e,o,_i),Ci(e,new ri(.441,.015,5,32),xi,0,.355*s).rotation.x=Pn/2,Ci(e,new ri(.247,.063,6,32),t,0,.323*s).rotation.x=Pn/2,Ci(e,new ri(.135,.032,6,24),ms,0,.375*s).rotation.x=Pn/2}return e.rotation.x=.56,e.rotation.z=-.19,e.thread=t,e}_i.side=Zn;async function Sd(i="back.bin"){let e=await fetch(i).then(s=>s.arrayBuffer()),t=new Uint32Array(e,0,1)[0],n=new Lt;return n.setAttribute("position",new Xt(Float32Array.from(new Int16Array(e,4,t*3),s=>s/100),3)),n.setIndex(new Xt(new Uint16Array(e,4+6*t),1)),n.computeVertexNormals(),n}function wd(i,e,t){let{t:n,colors:s,frames:r,initial:o,inks:a,band:l,fmt:c,name:h,caption:f}=e,p=cn(i.body,0,.24,.86),u=cn(i.body,-.74,-1.59,.68),g=cn(i.body,.36,-1.59,.68),v=cn(i.body,0,1.33,.57);Gt(v,xi,1.72,.266,.05,.025);let m=Gt(v,_i,1.68,.24,.055,.027,0,0,.01),d=to(v,1.56,.196,0,0,.042);v.children.slice(0,2).forEach(O=>O.visible=!1),d.paint((O,Te,Ye)=>{O.fillStyle="#fff1c8",O.textBaseline="middle",O.textAlign="center",O.shadowColor="#ff7014",O.shadowBlur=Ye*.18,O.font="italic 900 "+Ye*.9+"px Arial",O.fillText("SPACE AGE",Te*.5,Ye*.54,Te*.94)});for(let O of[-.794,.794])Ws(v,ms,.021,.018,O,0,.04);Gt(g,xi,1.28,.24,.105,.05),Gt(g,_i,1.23,.205,.107,.046,0,0,.008);let y=to(g,1.11,.145,0,0,.07),b=cn(g,-.25,0,.066),M=to(b,.69,.138,0,0,.01);Gt(b,xi,.015,.17,.013,.006,.356,0,.007);let C=cn(g,.36,0,.072),E=Gt(C,Wi(16416815,.29),.475,.193,.081,.03),x=to(C,.414,.132,0,0,.046),A=-1e3,N=ia(p),I=-1,R=0;Gt(u,xi,.8,.24,.105,.05),Gt(u,_i,.75,.2,.109,.045,0,0,.008);let U=cn(u,-.24,0,.056);Ws(U,ms,.102,.07),Ws(U,Kh,.082,.12,0,0,.049);let Z=to(u,.49,.137,.095,0,.07),S=cn(g,0,-.07,.03),W=Gt(S,Md,1.13,.38,.012,.006,0,-.19),F=to(S,.98,.17,0,-.165,.009);for(let O=0;O<19;O++)Gt(S,_i,.027,.009,.005,.001,(O-9)*.056,-.32,.01);let H=cn(p),ie=cn(H,0,-.635,.15),G=cn(p);for(let[O,Te]of[[-.635,1.94],[-.22,1.61]])Gt(H,xi,Te,.37,.105,.05,0,O,-.044),Gt(H,_i,Te-.025,.34,.12,.055,0,O,-.036),Gt(H,ms,Te-.1,.022,.022,.009,0,O,.046);let Q=Array.from({length:4},()=>ia(G)),ee=Array.from({length:8},()=>ia(ie)),ge=cn(ie,-.782,0,.135);Ws(ge,xi,.17,.052),Ws(ge,_i,.148,.067);for(let O of[0,Pn/2])Gt(ge,$h,.159,.036,.022,.011,0,0,.044).rotation.z=O;ge.visible=!0;let Se=Gt(G,$h,.24,.017,.012,.005,0,-.38,.23),j=cn(p),pe=Wi(16777215),ye=Gt(j,pe,.018,1,.019,.008),ue=cn(p);for(let O of[-.81,.81])Gt(ue,xi,.05,1.32,.04,.02,O,.04,-.086),Gt(ue,ms,.025,1.32,.036,.01,O,.04,-.062);let te=cn(ue);te.position.y=-.222,te.rotation.x=Pn/2-1.12,Gt(te,xi,1.54,.072,1.16,.03,0,-.062,0),Gt(te,_i,1.51,.026,1.13,.012,0,-.013,0);let Ie=cn(ue);Gt(Ie,ms,1.71,.048,.047,.02,0,.12,-.082);let Ae=cn(Ie);Gt(Ae,_i,.27,.21,.34,.044,0,.14),Gt(Ae,Kh,.235,.17,.125,.036,0,.14,.162);for(let O=-1;O<=1;O++)Gt(Ae,xi,.13,.012,.009,.004,0,.14+.033*O,.229);Ci(Ae,new Gn(.065,.014,.073,18),xi,0,.02,.15);let _e=Ws(Ae,$h,.018,.022,0,-.018,.15),me=vd({bed:te,head:Ae,gantry:Ie,carriage:ue,box:Gt,mesh:Ci,disk:Ws,brass:xi,silver:ms,dark:_i,candy:Kh,group:cn,wake:t}),ze=Gt(Ie,ms,.052,.038,1,.006),oe=bd(16495719),Me=cn(p);for(let O=0;O<28;O++){let Te=(O-13.5)*.16,Ye=Gt(Me,oe,.077,.024,.022,.009,.853*Math.sin(Te),.853*Math.cos(Te),-.12);Ye.rotation.z=-Te}let Ce=cn(p),Ue=cn(p),Pe=[[36,0],[-36,18],[-36,-18]].map(([O,Te])=>Ws(Ce,ms,3,3,O,Te,-7)),Ke=Gt(Ue,Md,86,54,.29,.1),He=Sd().then(O=>(Ci(Ce,O,Wi(12110019,.31,.34),0,0,-8.5),t(),O)),Le,ke,et=0,L=0,$e=0,Be=0,Je=-1e6,ce=0,je,we,Ve,T,_,$,B="",k=0,he=[],ae=-1e3,K=!0,ne=()=>!u.visible&&!g.visible?[[7,v,.84,.16]]:[[5,u,.41,.14],...b.visible?[[8,b,.355,.145],[6,x,.25,.145]]:[[6,g,.64,.14]],[7,v,.84,.16],...S.visible?[[6,W,.57,.22]]:[]];function be(O,Te){me.load(O),Le&&p.remove(Le),I=-1,Le=Te,ke=O,$=Te.scale.x,_=r[O].loading==="left",[Ve,we]=Te.children,je=we.position.clone(),T=Ve.geometry.boundingBox,p.add(Le),$e=Be=Math.max(0,a().indexOf(s(O)[l()])),L=et=0,B="",Je=-1e6}function D(O,Te,Ye){let nt=e.photoMode()&&!O,We=n("Previous","Anterior","Anterior"),tt=n("Next","Siguiente","Seg\xFCent"),mt=n("MAKE","CREAR","CREA"),At=nt?n("PICK","FOTO","FOTO"):O?mt:Te===0?n("PHOTO","FOTO","FOTO"):Te===4?"KIT \u2193":n("GUIDE","GU\xCDA","GUIA"),Bt=nt?n("DONE","FIN","FI"):O?"KIT \u2193":Te===0?n("PRINT","IMPR.","IMPR."):Te===1?"KIT \u2193":Te===4?n("NEW","OTRO","NOU"):n("DONE","FIN","FI"),Ht=[e.lang(),nt,O,Te,l(),ke,s(o()),a()].join("/");if(b.visible=!O&&Te===0&&nt,C.visible=!O,y.visible=!b.visible,(O||Ye||!nt)&&gi(M,nt?n("RESET","INICIO","INICI"):n("THEMES","TEMAS","TEMES"),"#ffdcab"),(O||Ye)&&gi(x,"KIT \u2193","#2c130d"),(O||Ye)&&gi(Z,O?n("ALL 15","LOS 15","TOTS"):n("BACK","ATR\xC1S","TORNA"),"#ffe6ac"),gi(y,O?n("COLLECTION","COLECCI\xD3N","COL\xB7LECCI\xD3"):n("DOWNLOAD","DESCARGA","BAIXA"),"#ffe6ac"),!O&&!b.visible?(y.position.x=-.245,y.scale.x=.58):(y.position.x=0,y.scale.x=1),gi(F,n("GET KIT \u2193","KIT \u2193","KIT \u2193")),B!==Ht){B=Ht;for(let zt of[2,4]){let Et=i.keys[zt],$t=zt===2?At:Bt;gi(Et.legend,$t),gi(Et.back,$t,zt===2?"#fff4db":"#321408")}he=[null,nt?"Zoom \u2212":We,At,nt?"Zoom +":tt,Bt,O?n("All frames","Todos los marcos","Tots els marcs"):n("Back","Atr\xE1s","Enrere"),O?"Space Age":n("Download kit","Descargar kit","Baixa el kit"),"Space Age"],!O&&Te===1&&(he=[null,We,At,tt,n("Download kit","Descargar kit","Baixa el kit"),n("Gallery","Galer\xEDa","Galeria")]);let Nt=document.querySelector("#access");Nt.replaceChildren();let qt=(zt,Et)=>{let $t=document.createElement("button");$t.textContent=Et,$t.onclick=()=>e.action(zt),Nt.append($t)};he.forEach((zt,Et)=>{zt&&!(O&&(Et===5||Et===6))&&qt(Et,zt)}),!O&&Te===1&&qt(9,n("Choose photo","Elige una foto","Tria una foto")),!O&&Te===1&&ps(s(ke)).colors.forEach((zt,Et)=>qt(30+Et,h(zt))),nt&&qt(8,M.userData.value.split("#")[0]),!O&&!nt&&Te===0&&(qt(8,n("Add color","A\xF1adir color","Afegeix un color")),s(ke).forEach((zt,Et)=>qt(30+Et,n("Band ","Franja ","Franja ")+(Et+1)+" "+h(zt))),a().forEach((zt,Et)=>qt(100+Et,h(zt))))}}function re(){p.visible=S.visible=!1,u.visible=g.visible=v.visible=!0,Z.visible=x.visible=!0,i.heightLimit.value=999,i.name.visible=i.note.visible=!0,D(!0,-1),i.note.visible=u.visible=g.visible=!1,gi(i.note,n("TAP TO MAKE","TOCA PARA CREAR","TOCA PER CREAR"),"#ffda9c")}function P(){let O=ne();return e.photoMode()?O.push([9,Le,.75,.7]):K&&(Q.forEach((Te,Ye)=>{Te.visible&&O.push([10+Ye,Te,.18,.17])}),H.visible&&O.push([8,ge,.17,.17]),ee.forEach(Te=>{H.visible&&Te.visible&&O.push([100+Te.userData.ink,Te,.185,.19])}),O.push([2,Le,.51,.37])),O}function se(O){let Te=s(ke),Ye=a();if(I=-1,O>=100){let We=Ye[O-100];if(!We)return;Te[l()]!==We&&e.change(We),le();return}else{let We=O>=30?O-30:ps(Te).steps.map((tt,mt)=>(mt+l()+1)%Te.length).find(tt=>ps(Te).steps[tt]===O-9);We!=null&&e.setBand(We)}le()}function le(){I=-1,fe(),i.recolor(ke,s(ke)),Be=$e=a().indexOf(s(ke)[l()]),t()}function fe(){Je<0||(i.advance(1),i.recolor(ke,s(ke)),i.tint(0),Je=-1e6)}function ve(O){k=O,Je>=0&&(O-Je>=630?fe():i.advance(eo((O-Je)/630,0,1)))}let z=cn(p),q;function xe(){return q??=Promise.all([0,1,2,3].map(O=>Sd("cast"+O+".bin"))).then(O=>{O.forEach((Te,Ye)=>Ci(z,Te,Wi([4631203,15971160,14772009,16772294][Ye])).scale.setScalar(.0114))})}function Re(O,Te,Ye,nt,We){We||(u.visible=g.visible=!0),z.visible=!1,p.visible=!0,i.disc.visible=!1,i.glass.material.opacity=.29;let tt=r[ke],mt=We?.inks||s(ke),At=ps(mt),Bt=a(),Ht=(At.steps[l()]||1)-1,Nt=!We&&e.photoMode(),qt=O<.57?0:1;if(K=qt===0,We?.inks){let qe=Bt.indexOf(mt[l()]);qe>=0&&($e+=qe-$e-Math.round((qe-$e)/Bt.length)*Bt.length)}D(!1,qt,We);let zt=Ye?1:1-Math.exp(-15*Te);Be=Math.abs($e-Be)<.002?$e:Vs(Be,$e,zt),et=Math.abs(et-L)<.001?L:Vs(et,L,zt);let Et=Ye?0:Math.sin(Pn*eo((k-Je)/630,0,1));if(O>=1&&(!We||We.page==="files")){if(!We&&O>=2.92){let qe=O<4?Math.min(3,Math.floor((O-3.43)/.255)+1):3,Ee=O<4?n("Seat the magnets","Encaja los imanes","Encaixa els imants")+" \xB7 "+Math.max(0,qe)+" / 3":O<5?n("Join the halves","Une las piezas","Uneix les peces"):O<6?n("Slide in the photo","Inserta la foto","Insereix la foto"):n("Ready","Listo","A punt");f(tt.title,Ee,e.side(tt))}return Je>=0}let $t=Nt?1:1-nt*(1-Vn(O,.04,.77)),hn=Vn(O,.38,.97)*(1-Vn(O,2,2.74)),yt=eo(O-1,0,1),jn=Vn(O,2.05,3),Vt=Vn(O,4,5),un=Vn(O,5,6),mn=Vn(O,6,7)*nt,Pi=jn*(1-Vt),gs=2.89*Pi+.34*Math.sin(Pn*Vt),Wn=1-.23*(jn-un)-.06*mn,w=T.getSize(new V),{band:J,elevation:de,layer:Y}=fc(tt,T.min.z,T.max.z,yt),X=At.steps[J]-1;i.heightLimit.value=O<.73||O>=2?999:yt===0?-999:de;let De=1-Vn(O,.22,.71),Ge=Vs(.547,Wn,$t)-.25*hn+.33*Pi,Oe=(_?.255:0)*(Vt-un),Fe=(_?0:.19)*(Vt-un);if(Le.scale.setScalar($*Ge),Le.position.set(Oe,.37*(1-$t)+Fe+hn*(-.21+w.z*$*.34),.26*jn+.075*mn),Le.rotation.set(-.055-1.065*hn-.17*Math.sin(Pn*Vt),et*(1-hn)+gs,.028*Math.sin(Pn*un)),hn>.001){let qe=w.z*$*.375;Le.position.y=Vs(Le.position.y,te.position.y+qe*Math.sin(1.12),hn),Le.position.z=Vs(Le.position.z,.02+qe*Math.cos(1.12),hn)}Ve.visible=O<.74||O>4.01,Ve.scale.setScalar(1),Ve.position.y=-T.getCenter(new V).y+(O>4?3.3*(1-Vn(O,4.01,4.41))/$:0),Ve.position.z=-T.getCenter(new V).z+Math.sin(Pn*Vt)*.22/$,we.visible=O<.44||O>=5,we.position.copy(je);let Qe=(1-un)*64;O>=5&&(_?we.position.x-=Qe:we.position.y-=Qe);let lt=(qe,Ee)=>{qe.scale.copy(Le.scale),qe.quaternion.copy(Le.quaternion),qe.position.copy(Ee).multiply(Le.scale).applyQuaternion(Le.quaternion).add(Le.position),_||qe.rotateZ(Pn/2)};lt(Ue,we.position),Ke.position.z=-.28,Ue.visible=O>=5;let ht=.42*Math.sin(Pn*Vt);Ce.children[3]&&Ce.children[3].material.color.set(mt[0]),lt(Ce,je),Ce.translateZ(-ht),Ce.visible=O>=3.05,Pe.forEach((qe,Ee)=>{let Ct=Vn(O,3+Ee*.255,3.43+Ee*.255);qe.visible=O>=3;let at=1-Vn(O,3,3.16+Ee*.12);qe.position.z=-7-22*(1-Ct),qe.position.y=(Ee===0?0:Ee===1?18:-18)+at*(Ee===2?-96:96),qe.rotation.y=.42*(1-Ct)+at*1.5}),H.visible=!Nt&&De>.01&&nt>.025,H.position.y=-.37*$t,H.scale.y=Math.max(.01,De*nt),H.position.z=.04-.24*$t;let Xe=K?Ht:X;if(G.visible=!Nt&&O<2.54&&nt>.025,G.position.y=Vs(-.2,.568,$t),G.scale.setScalar(nt*(1-.32*$t)*(1-.99*Vn(O,2,2.54))),Q.forEach((qe,Ee)=>{qe.visible=Ee<At.colors.length,qe.visible&&(qe.thread.color.set(At.colors[Ee]),qe.position.set((Ee-(At.colors.length-1)/2)*.38,.01+(Ee===Xe?.02:0),Ee===Xe?.2:.095),qe.scale.setScalar((Ee===Xe?.36:.317)*(1-(Ee===ce?.42*Et:0))),qe.rotation.y=yt*27+(Ee===Xe?Et*5:0))}),Se.position.x=Q[Xe].position.x,Se.position.y=-.38,N.visible=Et>.001&&K,N.visible){let qe=Vn(k-Je,0,630);N.scale.setScalar(.34*Et),N.position.set(Vs(R,Q[Ht].position.x,qe),Vs(-.635,-.18,qe),.21+Et*.31),N.rotation.y=Pn*qe*2}ee.forEach((qe,Ee)=>{let Ct=Math.round(Be)+Ee-3,at=Ct-Be,fn=(Ct%Bt.length+Bt.length)%Bt.length;qe.visible=at>-.56&&at<3.57,qe.userData.ink=fn,qe.thread.color.set(Bt[fn]),qe.position.set(-.387+at*.392,0,.093),qe.scale.setScalar((fn===I?.395:.341)*(Vn(at,-.56,-.06)*(1-Vn(at,3.03,3.57)))),qe.rotation.y=Be*1.35+Ee}),ue.visible=!1,ue.scale.setScalar(Math.max(.001,hn)),ue.position.z=.02*hn;let it=!1;if(ue.visible&&(it=me.move(Le,Ve,de,Y,yt,At.colors[X],k,!Ye&&O>1&&O<2&&We?.amount!==1),ze.position.set(Ae.position.x,.12,(Ae.position.z-.08)/2),ze.scale.z=Math.abs(Ae.position.z+.08)+.04,_e.material.color.set(At.colors[X])),j.visible=!1,j.visible){let qe=new V(Q[X].position.x*G.scale.x,G.position.y,.09),Ee=new V(Ae.position.x,Ie.position.y+.232,Ae.position.z+.062);ye.position.copy(qe).lerp(Ee,.5),ye.scale.y=qe.distanceTo(Ee),ye.quaternion.setFromUnitVectors(new V(0,1,0),Ee.sub(qe).normalize()),pe.color.set(At.colors[X])}Me.visible=!K,Me.children.forEach((qe,Ee)=>qe.material=Ee<=O*27/7?oe:_i),U.rotation.x=1.27*Math.sin(Pn*eo((k-ae)/320,0,1)),U.position.y=-U.rotation.x*.046;let Pt=Ye?0:Math.sin(Pn*eo((k-A)/380,0,1));C.position.z=.072-.039*Pt,E.material.emissive.setRGB(.6*Pt,.34*Pt,.06*Pt),S.visible=mn>.02,S.scale.y=Math.max(.001,mn),S.rotation.x=-.17-.25*(1-mn),i.name.visible=i.note.visible=!0;let Mt=n("Ticket ready","Ficha lista","Fitxa a punt"),rt;if(K?rt=[n("Choose your colors","Elige los colores","Tria els colors"),n("Tap a reel, then a color below. Scroll down to print.","Toca una bobina y un color abajo. Desliza para imprimir.","Toca una bobina i un color a baix. Llisca per imprimir."),h(mt[l()]),n("BAND","FRANJA","FRANJA")+" "+(l()+1)+" / "+mt.length]:O<=1?rt=[n("Load the printer","Prepara la impresora","Prepara la impressora"),n("Scroll to print. Reverse to unwind.","Desliza para imprimir o retroceder.","Llisca per imprimir o retrocedir."),"PLA  \xB7  \xD8 "+c(.4)+" mm",e.dim(tt)]:O<2.35?rt=[n("Print the front","Imprime el frente","Imprimeix el frontal"),n("First layer 0.18 mm, then 0.08 mm.","Primera capa de 0,18 mm, luego 0,08 mm.","Primera capa de 0,18 mm, despr\xE9s 0,08 mm."),n("LAYER ","CAPA ","CAPA ")+Y+"  \xB7  "+h(mt[J]),e.spools(At.colors.length)]:O<3.02?rt=[n("Print the back","Imprime el dorso","Imprimeix el dors"),n("Opaque PLA, no supports. Scroll to fit the magnets.","PLA opaco, sin soportes. Desliza para encajar los imanes.","PLA opac, sense suports. Llisca per encaixar els imants."),n("SHARED BACK","DORSO COM\xDAN","DORS COM\xDA"),"15%  \xB7  GYROID"]:O<=4?rt=[n("Seat the magnets","Encaja los imanes","Encaixa els imants"),n("Glue three 6 \xD7 3 mm discs into the pockets. Let them cure.","Pega tres discos de 6 \xD7 3 mm. Deja secar.","Enganxa tres discs de 6 \xD7 3 mm. Deixa assecar."),"\xD8 6 \xD7 3 mm",Pe.filter(qe=>qe.position.z>=-7.01).length+" / 3"]:O<5?rt=[n("Join the halves","Une las piezas","Uneix les peces"),n("Dry-fit first. Keep glue out of the photo slot and springs.","Prueba primero. Evita poner cola en la ranura y los muelles.","Prova primer. Evita posar cola a la ranura i les molles."),n("DRY FIT","PRUEBA","PROVA"),n("NO PHOTO","SIN FOTO","SENSE FOTO")]:O<6.48?rt=[n("Slide in your photo","Inserta la foto","Insereix la foto"),n("Once cured, slide the untrimmed print in ","Cuando seque, inserta la foto sin cortar ","Quan sigui sec, insereix la foto sense retallar ")+e.side(tt)+".","INSTAX MINI","86 \xD7 54 mm"]:rt=[tt.title,n("Press KIT to download.","Pulsa KIT para descargar.","Prem KIT per baixar els fitxers."),Mt,e.spools(At.colors.length)],Nt){let[qe]=e.crop();rt=[n("Frame your shot","Encuadra la foto","Enquadra la foto"),n("Pick a photo, drag it to position, and use the arrows to zoom. It stays in this tab.","Elige una foto, arr\xE1strala y ajusta el zoom con las flechas. Se queda en esta pesta\xF1a.","Tria una foto, arrossega-la i ajusta el zoom amb les fletxes. Es queda en aquesta pestanya."),"INSTAX MINI   \xB7   "+Math.round(qe*100)+"%","\u2212   ZOOM   +"]}if(!Nt&&K&&I>=0&&(rt[2]=h(Bt[I]||mt[l()])),We){let{page:qe,stage:Ee,turn:Ct}=We;u.visible=g.visible=!1;let at=qe==="about",fn=qe==="palette";fn&&(H.visible=!1,Le.scale.setScalar($*.81),Le.position.y=.18,G.position.y=-.52,rt[2]=We.theme||h(mt[l()]),rt[3]=We.whole?n("ALL 15","LOS 15","TOTS 15"):e.spools(At.colors.length));let Yt=at?n("ALL 15","LOS 15","TOTS"):fn?n("APPLY","USAR","APLICA"):"KIT \u2193";for(let tn of[2,4]){let Wt=tn===2?Yt:n("OUT","SALIR","SURT");gi(i.keys[tn].legend,Wt),gi(i.keys[tn].back,Wt,tn===2?"#fff7d9":"#31180d")}(at||qe==="files"&&O===6)&&(at&&(Le.position.z-=.46*(1-We.arrive),Le.rotation.z+=.045*Math.sin(We.arrive*Pn)),Le.rotation.y=Ct,Le.rotation.x=-.09,Ce.visible=Ue.visible=Me.visible=!1,rt[2]=tt.title,rt[3]=e.dim(tt)),qe==="casting"?(z.visible=!0,Le.visible=Ce.visible=Ue.visible=Me.visible=!1,z.rotation.set(-.56,.6*Ct-.3,.04),z.children.forEach((tn,Wt)=>{tn.visible=Wt===Ee||Wt===1&&Ee>=2,tn.rotation.y=Wt===2?.56*(1-Ct):0,tn.position.z=Wt===2?.115+.39*(1-Ct):Wt===1&&Ee===3?.14+.28*Ct:0,tn.scale.z=Wt===1&&Ee===1?.0114*(.1+.9*Ct):.0114}),rt[2]=n("CASTING","MOLDEO","MOTLLE"),rt[3]="0"+(Ee+1)+" / 04"):Le.visible=!0}return gi(i.name,rt[2].toUpperCase(),"#ffe6b4",.85),gi(i.note,rt[3].toUpperCase(),"#ffc884",.93),We||(i.name.visible=i.note.visible=!1,y.visible=!1,us(Z,"return","#fff3ca"),us(x,"download"),Nt&&us(M,"return","#ffdcab"),us(i.keys[2].legend,Nt||K?"camera":"guide"),us(i.keys[2].back,Nt||K?"camera":"guide","#fff3ca"),us(i.keys[4].back,Nt?"check":K?"printer":"download")),!We&&(O<.77||O>2.91)&&f("0"+Math.min(qt+2,5)+" / 05   \xB7   "+tt.title,rt[0],rt[1]),it||Be!==$e||et!==L||Je>=0||k-ae<330||k-A<390}return{get backTarget(){return Ce.children[3]},refreshInks:le,dispense(){A=performance.now()},loadCasting:xe,endRead(){B="",z.visible=!1,Le&&(Le.visible=!0),u.visible=g.visible=!0},set:be,update:Re,gallery:re,hitList:P,targets:ne,choose:se,before:ve,finishChange:fe,backing:He,hover(O){if(O!==I&&(I=O,ke!==void 0&&K&&p.visible&&Je<0)){let Te=[...s(ke)];O>=0&&a()[O]&&(Te[l()]=a()[O]),i.recolor(ke,Te),t()}},pull(){ae=performance.now(),t()},turn(O){L=eo(O,-1.1,1.1),t()},get angle(){return L},spin(O){$e=O,t()},get choice(){return $e},get drawer(){return K}}}var Qh;function tu(){return Qh||(Qh=Promise.all([fetch("housing.bin").then(i=>{if(!i.ok)throw Error(i.status);return i.arrayBuffer()}),...["enamel","polish"].map(i=>new Us().loadAsync(i+".webp"))]).then(([i,e,t])=>{let n=new DataView(i).getUint32(0,!0),s=new Lt,r=new er(new Int16Array(i,4,n*8),8),o=new er(new Uint16Array(i,4,n*8),8);s.setAttribute("position",new As(r,3,0)),s.setAttribute("normal",new As(r,3,3,!0)),s.setAttribute("uv",new As(o,2,6,!0)),s.setIndex(new Xt(new Uint16Array(i,4+n*16),1)),e.flipY=t.flipY=!1,e.colorSpace=Zt,e.anisotropy=4;let a=new Dt({map:e,roughnessMap:t,metalnessMap:t,metalness:.85,roughness:.86});return new pt(s,a)}).catch(()=>null)),Qh}var{smoothstep:It,lerp:Xi,clamp:jh}=nn,_n=Math.PI,Ft=(...i)=>new V(...i),sn=(i,...e)=>sa(i,new on,...e);function sa(i,e,t=0,n=0,s=0){return i.add(e),e.position.set(t,n,s),e}var Ri=(i,e,t,...n)=>sa(i,new pt(t,e),...n),Ot=(i,e,t,n,s,r,...o)=>Ri(i,e,new Hi(t,n,s,2,r),...o),$n=(i,e,t,n,...s)=>Ri(i,e,new Gn(t,t,n,32),...s),dc=(i,e,t,n,...s)=>Ri(i,e,new ri(t,n,8,48),...s),qi=(i,e=.26,t=.21)=>new Dt({color:i,metalness:e,roughness:t}),pc=i=>new Sn({color:i});function no(i){for(let e of new Set(i.children.map(t=>t.material).filter(Boolean))){let t=i.children.filter(s=>s.material===e&&!s.paint);if(t.length<2)continue;let n=t.map(s=>(s.updateMatrix(),i.remove(s),(s.geometry.index?s.geometry.toNonIndexed():s.geometry).applyMatrix4(s.matrix)));Ri(i,e,$r(n))}}function eu(i,e,t){let n=new Rs(Array.from({length:4},()=>Ft())),s=new sr(new kr(Ft(),Ft(0,1,0)),24,e,7,!1),r=Ri(i,t,s);r.frustumCulled=!1;let{normal:o,position:a}=s.attributes,l=Ft(),c=(h,f,p,u)=>{n.points=[h,f,p,u],n.updateArcLengths();let g=n.computeFrenetFrames(24,!1);for(let v=0;v<=24;v++){n.getPointAt(v/24,l);for(let m=0;m<=7;m++){let d=m*_n*2/7,y=v*8+m,b=g.normals[v],M=g.binormals[v],C=-b.x*Math.cos(d)+M.x*Math.sin(d),E=-b.y*Math.cos(d)+M.y*Math.sin(d),x=-b.z*Math.cos(d)+M.z*Math.sin(d);o.setXYZ(y,C,E,x),a.setXYZ(y,l.x+C*e,l.y+E*e,l.z+x*e)}}o.needsUpdate=a.needsUpdate=!0};return c.pipe=r,c.curve=n,c}function av(i,e,t,n,s,r,o,a){return ds(i,e,t,n,s,r,(l,c,h)=>{l.fillStyle=a,l.textBaseline="middle",l.textAlign="center",l.font="italic 900 "+h*.86+"px Arial",l.fillText(o,c/2,h*.54,c*.97)},384)}var mc=new WeakMap;function Ad(i,e,t){return mc.has(i)?mc.get(i)||i:(mc.set(i,null),fetch("motion/"+e+".idx").then(n=>{if(!n.ok)throw Error("Missing motion mesh");return n.arrayBuffer()}).then(n=>{let s=new Uint16Array(n);if(!s.length||s.length%3||s.some(o=>o>=i.attributes.position.count))return;let r=new Lt;for(let[o,a]of Object.entries(i.attributes))r.setAttribute(o,a);r.setIndex(new Xt(s,1)),r.boundingBox=i.boundingBox,mc.set(i,r),t()}).catch(()=>{}),i)}function Ed(){let i=Array.from({length:4},()=>new st),e=new V,t=new pn({uniforms:{palette:{value:i},levels:{value:e}},vertexShader:`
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
   }`});return(n,s)=>(i.forEach((r,o)=>r.set(n[o]||n[0])),e.set(s[0]??1e3,s[1]??1e3,s[2]??1e3),t)}function Cd(i,e,t,n,s,r){let{frames:o,t:a}=t,l=qi(16771006,.21),c=qi(15223319,.35),h=qi(15246419,.82),f=qi(16772307,.91,.17),p=qi(2692886,.36),u=qi(1052178,.16,.43),g=pc(16768138),v=pc(9633772),m=sn(i,5.9,0,0),d=sn(m),y=sn(d),b=sn(d),M=sn(b),C=sn(M);m.visible=!1;let E=-.407,x=ds(m,4.2,.58,0,-1.81,.72,(T,_,$)=>{T.scale(_,$);let B=T.createRadialGradient(.5,.5,.02,.5,.5,.49);B.addColorStop(0,"#080403ec"),B.addColorStop(.53,"#120605c2"),B.addColorStop(1,"#13070100"),T.fillStyle=B,T.fillRect(0,0,1,1)},512);for(let T of[-1,1]){let _=sa(d,x.clone(),T*1.24,-1.58,.85);_.scale.set(.154,.87,1),_.rotation.x=-_n/2}let A=!1,N,I=sn(d);I.visible=!1,tu().then(T=>{T?(T.scale.set(1.72/12e3,2.55/12e3,2.08/12e3),sa(d,T,0,-.32,0)):I.visible=!0,A=!0,s()}),Ot(I,u,2.81,.23,2.12,.11,0,-1.42,0),Ot(I,f,2.96,.17,2.24,.083,0,-1.31,0),Ot(I,c,2.92,.54,2.22,.23,0,-1.12,0),Ot(I,h,2.88,.08,2.17,.039,0,-.938,0),Ot(I,l,2.83,.15,2.1,.073,0,-.906,0),Ot(I,f,2.91,.37,.64,.18,0,.89,-.63),Ot(I,c,2.96,.385,.625,.185,0,.92,-.58),Ot(I,l,2.84,.26,.43,.128,0,.853,-.432),Ot(I,p,2.15,.182,.101,.05,0,.854,-.24),av(I,1.5,.128,0,.85,-.18,"ORBITAL   /   04","#ffeac3");for(let T of[-.91,.91])for(let _=0;_<3;_++)Ot(I,v,.031,.08,.02,.009,T+_*.056-.056,.85,-.18);Ot(I,g,2.26,.025,.075,.01,0,.717,-.37),no(I),sa(d,new Ho(16766364,1.3,2.4),0,.34,.47),Ot(y,g,1.89,.034,.059,.016,0,.53,.4);let R=sn(d);Ot(R,p,2.39,.095,1.88,.042,0,E-.06,.04),Ri(R,uc(!0),new xn(2.34,1.84),0,E,.04).rotation.x=-_n/2;for(let T of[-1,1]){let _=T*1.19;Ot(y,p,.17,1.14,.14,.055,_,.034,-.43),$n(y,f,.042,1.14,_,.034,-.325),$n(y,h,.021,1.14,_-T*.079,.034,-.325),Ot(y,g,.021,1.03,.022,.01,_+T*.08,.044,-.355),Ot(b,c,.22,.25,.34,.088,_,.18,-.305),Ot(b,h,.19,.12,.19,.027,_,.176,-.169);for(let $ of[-.75,.85])$n(R,h,.052,.044,T*1.08,E+.013,$),$n(R,p,.027,.046,T*1.08,E+.016,$)}for(let T of[.102,.253])$n(b,f,.029,2.6,0,T,-.285).rotation.z=_n/2;Ot(b,p,2.53,.051,.037,.014,0,.177,-.29);let U=sn(b);Ot(U,c,.32,.284,.25,.08,0,.186,-.294);let Z=Ot(U,f,.114,.071,1,.026,0,.213,0);Ot(M,f,.37,.28,.337,.11,0,.262,0),Ot(M,c,.357,.255,.22,.09,0,.26,.091),dc(M,h,.104,.017,0,.267,.204),$n(M,p,.095,.018,0,.267,.21).rotation.x=_n/2,C.position.set(0,.267,.227);for(let T=0;T<7;T++){let _=T*2*_n/7;Ot(C,f,.028,.061,.012,.005,.051*Math.sin(_),.051*Math.cos(_),0).rotation.z=.38-_}$n(M,h,.029,.023,0,.267,.226).rotation.x=_n/2;for(let T=0;T<4;T++)$n(M,T%2?p:h,.076,.017,0,.077+T*.018,0);Ri(M,h,new Gn(.067,.011,.073,18),0,.039,0);let S=pc(16766849);$n(M,S,.017,.009,0,.005,0),$n(M,h,.061,.085,0,.412,0);let W=eu(d,.027,p),F=eu(d,.012,S),H=Array.from({length:Math.max(...o.map(T=>T.palette.length))},()=>{let T=sn(m),_=ia(T);no(_);let $=sn(m);$n($,p,.086,.085),$n($,h,.065,.075,0,.043,0);let B=dc($,v,.078,.014,0,.035,0);B.rotation.x=_n/2;let k=eu(m,.014,_.thread),he=Ri(m,pc(16772521),new ir(.026,10,7));return{pivot:T,roll:_,feed:k,collar:$,lamp:B,glint:he}});Ot(y,f,2.09,.43,.143,.07,0,-.952,1.105),Ot(y,p,2.02,.376,.105,.05,0,-.951,1.147),no(y),no(M),no(C),no(b);let ie=[];for(let[T,_]of[1,2,3,4,5].entries()){let $=(T-2)*.435,B=.383,k=sn(d,$,-.904,1.178);Ot(k,h,B+.055,.313,.112,.05),Ot(k,p,B+.023,.29,.125,.044,0,0,.023);let he=sn(k),ae=qi(_===3?16733975:_===4?8576465:16767895,.16,.19);ae.emissive.set(_===3?7935488:3544580),Ot(he,ae,B,.249,.125,.048);let K=ds(he,.25,.177,0,0,.066,()=>{},192);us(K,["left","guide","right","download","grid"][T],_===3?"#fff7de":"#301608"),ie.push([_,he,.214,.192])}let G=[];for(let T=0;T<15;T++){let _=$n(d,p,.019,.024,(T-7)*.118,-.746,1.182);_.rotation.x=_n/2,G.push(_)}let Q=new pn({transparent:!0,depthWrite:!1,blending:ai,uniforms:{power:{value:1}},vertexShader:`varying vec3 n;varying vec3 v;
   void main(){n=normalMatrix*normal;v=(modelViewMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*vec4(v,1.);}`,fragmentShader:`varying vec3 n;varying vec3 v;uniform float power;
   void main(){float rim=pow(1.-abs(dot(normalize(n),normalize(v))),2.);
   float line=smoothstep(.52,.97,sin(v.y*220.));
   gl_FragColor=vec4(.32,.94,1.,power*(.13+.38*line+.73*rim));}`}),ee=sn(m),ge=sn(ee),Se=Ed(),j=Ed(),pe=sn(m),ye=sn(pe),ue=sn(ye),te=[];for(let[T,_]of[[36,0],[-36,18],[-36,-18]]){let $=sn(ue,T,_,0),B=qi(15134207,.88,.19);$n($,B,3,3).rotation.x=_n/2,dc($,f,2.58,.16,0,0,-1.44);let k=dc(ue,v,3.7,.24,T,_,-.24);te.push({x:T,y:_,slug:$,halo:k})}let Ie=sn(pe),Ae=Ot(Ie,qi(16774102,.01,.54),86,54,.32,.14),_e=Ft(),me=sn(m),ze,oe,Me,Ce=[],Ue=sn(d),Pe=sn(Ue),Ke=qi(11127233,.18,.38),He={value:8};Ke.onBeforeCompile=T=>{T.uniforms.ceiling=He,T.vertexShader=`uniform float ceiling;
`+T.vertexShader.replace("#include <begin_vertex>","vec3 transformed=vec3(position.xy,min(ceiling,position.z));")};let Le,ke,et,L,$e,Be,Je;n.then(T=>{T.computeBoundingBox(),Le=Ri(Pe,Ke,T),Ri(ue,Ke,T),s()}),r("back").then(T=>{Je=T,s()}).catch(console.error);let ce=new Lt,je=new Xt(new Float32Array(1440),3).setUsage($o);ce.setAttribute("position",je);let we=new tr(ce,new Cs);we.frustumCulled=!1,d.add(we);function Ve(T,_,$,B,k,he=!1,ae,K=!1,ne=0){let be=o[T],D=t.colors(T),re=ps(D);if(T!==et){ke&&Pe.remove(ke),et=T;let dt=e.exhibit(T);ke=dt.children[0],L=null,Me&&Ie.remove(Me),Me=dt.children[1]||new on,Pe.add(ke),_e.copy(Me.position),Ie.add(Me),ge.clear(),ze=Ri(ge,Q,ke.geometry),oe&&pe.remove(oe),oe=sn(pe),oe.add(ke.clone()),r(T).then(vt=>{et===T&&(L=vt,s())}).catch(console.error)}let P=_>=2.17,se=jh(P?(_-2.17)/.54:_-1,0,1),le=P?Le:ke;if(!le)return N=null,!0;let fe=le.geometry.boundingBox,ve=fe.getSize(Ft()),z=fe.getCenter(Ft()),q=P?Je:L,xe=fc(be,fe.min.z,fe.max.z,se),Re=Je?.length??99,O=P?Math.min(Re,1+Math.floor(se*Re)):xe.layer,Te=P?0:xe.band,Ye=re.steps[Te]-1,nt=oe.children[0];if(nt.geometry=K?Ad(ke.geometry,String(T+1).padStart(2,"0"),s):ke.geometry,nt.material=K?Se(D,be.levels):ke.material,Le){let dt=ue.children.at(-1);dt.geometry=K?Ad(Le.geometry,"back",s):Le.geometry,dt.material=K?j([D[0]],[]):Ke}let We=P?-1:be.after.findIndex((dt,vt)=>vt>=Te&&re.steps[vt]!==re.steps[vt+1]),tt=We<0?null:be.after[We],mt=re.colors.map(()=>0),At=se*D.length;for(let dt=0;dt<D.length;dt++){let vt=dt?It(At,dt-.17,dt+.17):1,Rt=dt===D.length-1?0:It(At,dt+.83,dt+1.17);mt[re.steps[dt]-1]+=vt-Rt}let Bt=It(_,2.035,2.17);mt.forEach((dt,vt)=>mt[vt]=Xi(dt,vt===re.steps[0]-1?1:0,Bt));let Ht=re.colors[Ye],Nt=Math.min(1.92/ve.x,1.46/ve.y),qt=Math.min(ve.z,(P?.2:.18)+(O-1)*.08),zt=P?Math.max(1-It(_,2.17,2.2),It(_,2.68,2.77)):Math.max(1-It(_,1,1.047),It(_,1.99,2.045)),Et=B?0:$*.001,$t=Xi(It(_,.92,1.68)*(1-It(_,2.53,2.9)),.84,ne);d.rotation.set(.22+.212*$t,-.345+.53*$t,0,"YXZ"),d.position.y=k?-.395:-.005,x.position.y=d.position.y-1.84,d.updateWorldMatrix(!0,!1);let hn=d.localToWorld(Ft(0,.92,-.17)).sub(m.position),yt=k?1.17:1.57;Ce.length=0;let jn=Math.min(.92,3.02/re.colors.length);H.forEach(({pivot:dt,roll:vt,feed:Rt,collar:Li,lamp:Di,glint:Zi},yn)=>{let Fn=yn<re.colors.length;if(dt.visible=Li.visible=Rt.pipe.visible=Fn,Zi.visible=!1,!Fn)return;let _s=yn===Ye,pr=yn-(re.colors.length-1)/2,la=.039*Math.sin(Et*1.7+yn*1.92),Ys=mt[yn];dt.position.set(pr*jn,yt+la+.089*Ys,.015+.38*Ys),Ce.push([30+yn,dt,.31,.32]),dt.scale.setScalar(Math.min(.79,jn)*(.8+.2*Ys)),dt.rotation.z=(yn%2?-.11:.14)+.06*Math.sin(Et+yn)+.12*Math.sin(Ys*_n);let vc=re.steps.reduce((qn,Ni,mr)=>qn+(Ni===yn+1?jh((P?1:se)*D.length-mr,0,1):0),0);vt.rotation.y=vc*9+(P&&_s?se*9:0)+yn*.71,vt.thread.color.set(re.colors[yn]),Di.material=_s?v:p,Li.position.copy(hn).add(Ft(pr*.215,.047*Ys,0));let ct=dt.localToWorld(Ft(.302,-.16,.04)).sub(m.position),Mn=Li.position.clone();Rt(ct,ct.clone().add(Ft(.082,-.22,0)),Mn.clone().add(Ft(pr*.06,.166,.05)),Mn),Zi.visible=_s&&se>0&&se<1&&!B,Zi.visible&&Rt.curve.getPointAt((se*19+Et*1.5)%1,Zi.position)});let Vt=q?.[O-1];$e!==_&&($e=_,Be=$);let un=$-Be,mn=se>0&&se<1,Pi=!B&&mn?It(un,80,4100):0,gs=(se*6.78+Pi)%1,Wn=Vt?hc(Vt,gs):{x:z.x,y:z.y,travel:!0,n:0},w=(Wn.x-z.x)*Nt,J=-(Wn.y-z.y)*Nt+.04;M.position.set(Xi(w,-.97,zt),0,Xi(J,-.4,zt)),b.position.y=E+qt*Nt+(Wn.travel?.023:.002)+zt*.32,U.position.x=M.position.x,Z.position.z=(M.position.z-.29)/2,Z.scale.z=Math.abs(M.position.z+.29)+.036,C.rotation.z=se*183+Pi*74,S.color.set(Ht);let de=Ft(0,.595,-.17),Y=Ft(M.position.x,b.position.y+.45,M.position.z),X=Ft(.14,.509,.015),De=Y.clone().add(Ft(.09,.22,.03));(!K||!A||!Vt)&&(W(de,X,De,Y),F(de.clone().add(Ft(0,0,.027)),X.clone().add(Ft(0,0,.027)),De.clone().add(Ft(0,0,.027)),Y.clone().add(Ft(0,0,.027))));let Ge=ke.geometry.boundingBox,Oe=Ge.getCenter(Ft()),Fe=Ge.getSize(Ft()),Qe=k?1.36:2.16;ee.position.set(k?0:-3.1,k?2.54:.54,k?0:.12),ee.rotation.set(-.12,k?.25:.37+.075*Math.sin(Et*1.8),-.085),ee.scale.setScalar(Qe/Math.max(Fe.x,Fe.y)),ze.position.copy(Oe).negate(),Q.uniforms.power.value=1-It(_,2.08,2.155),ge.visible=!he&&Q.uniforms.power.value>0;let lt=It(_,2.71,2.79)*(1-It(_,2.85,3.06)),ht=It(_,2.79,3.12),Xe=It(_,2,2.078)*(1-It(_,2.114,2.17));R.position.z=.57*(Xe+lt),Ue.position.set(0,E+.002,.04+R.position.z),Pe.rotation.x=-_n/2,Pe.scale.setScalar(Nt),le.position.set(-z.x,-z.y,-fe.min.z),ke.visible=!P&&se>0&&_<=2.045,Le&&(Le.visible=P&&se>0&&_<=2.755,Ke.color.set(Ht)),e.heightLimit.value=_>=2?999:fe.min.z+qt,He.value=fe.min.z+qt;let it=be.loading==="left",Pt=it?0:_n/2,Mt=It(_,4,5),rt=It(_,4.4,4.98),qe=It(_,5.24,5.94),Ee=It(_,6,7),Ct=It(_,3.96,4.86),at=It(_,4.86,5.18)*(1-It(_,5.56,6.08)),Yt=(k?1.86-(it?.63:.47)*at:2.02-.23*at)/Math.max(Fe.x,Fe.y),tn=Xi((k?1.7:2.1)/87.4,Yt,Mt),Wt=_n-.31+.24*It(_,3,3.93)-2.99*Ct+.24*Ee,Xn=k?0:-2.15;me.position.set(Xi(k?0:-1.16,Xn,Mt),Xi(k?.14:.08,k?.32:.05,Mt),2.43-.24*rt+.19*Ee),it?me.position.x+=(k?.48:.52)*at:me.position.y+=.55*at,me.rotation.set(-.19+.09*Mt+.08*Ee,Wt,.05*Math.sin(_n*Mt)-.043*Ee,"YXZ"),me.scale.setScalar(tn);let St=Ft(-Oe.x,-Oe.y,be.photoZ-Oe.z-.02).multiplyScalar(Mt),Cn=Ft(0,0,-8.5).add(St).add(z.clone().applyAxisAngle(Ft(0,0,1),Pt)).multiplyScalar(tn).applyQuaternion(me.quaternion).add(me.position),xt=.36*Math.sin(_n*Mt),Qt=Ft(0,0,1).applyQuaternion(me.quaternion);if(Cn.addScaledVector(Qt,-xt),oe.visible=_>2.045,oe.visible){let dt=It(_,2.045,2.17),vt=It(_,2.088,2.17);ke.updateWorldMatrix(!0,!1),oe.position.copy(ke.localToWorld(Oe.clone())).sub(m.position),oe.position.z+=1.17*It(_,2.045,2.094),oe.position.lerp(ee.position,vt),oe.position.y+=.16*Math.sin(dt*_n),ke.getWorldQuaternion(oe.quaternion).slerp(ee.quaternion,vt);let Rt=It(_,4.03,4.78);oe.position.lerp(me.position,Rt).addScaledVector(Qt,xt*Rt),oe.position.z+=.35*Math.sin(_n*Rt),oe.quaternion.slerp(me.quaternion,Rt),oe.scale.setScalar(Xi(Xi(Math.min(1.92/Fe.x,1.46/Fe.y),ee.scale.x,vt),Yt,Rt)),oe.children[0].position.copy(Oe).negate()}if(ye.visible=_>2.755&&!!Le,ye.visible&&(Le.visible=!1,Le.updateWorldMatrix(!0,!1),ue.position.copy(z).negate(),ye.position.copy(Le.localToWorld(z.clone())).sub(m.position),ye.position.z+=1.28*It(_,2.755,2.82),ye.position.lerp(Cn,ht),ye.position.y+=.34*Math.sin(_n*ht),Le.getWorldQuaternion(ye.quaternion).slerp(me.quaternion.clone().multiply(new Yn().setFromAxisAngle(Ft(0,0,1),Pt)),ht),ye.scale.setScalar(Xi(Nt,tn,ht)),te.forEach(({x:dt,y:vt,slug:Rt,halo:Li},Di)=>{let Zi=It(_,3.04+Di*.255,3.34+Di*.255),yn=It(_,3.34+Di*.255,3.43+Di*.255),Fn=1-Zi;Rt.visible=_>3.04+Di*.255,Rt.position.set(dt+(dt>0?1:-1)*Fn*110,vt+(Di===2?-1:1)*Fn*68,1.5-15*(1-yn)-5*Fn),Rt.rotation.set(Fn*1.4,Fn*2.2,.4*Fn),Li.visible=Zi>.08&&yn<1,Li.scale.setScalar(1+Fn*.7+.28*Math.sin(_n*yn))})),Ie.visible=_>5,Ie.visible){let dt=It(_,5,5.27),vt=1-qe;Ie.scale.setScalar(Yt),Ie.quaternion.copy(me.quaternion);let Rt=it?Ft(-88,0,0):Ft(0,-88,0);Ie.position.copy(_e).addScaledVector(Rt,vt).multiplyScalar(Yt).applyQuaternion(me.quaternion).add(me.position),Ie.position.x+=it?-4*(1-dt):0,Ie.position.y+=it?.29*(1-dt):-4*(1-dt),Ie.rotation.z+=.24*(1-dt),Ae.rotation.z=Pt,Ae.position.z=-.21,Me.position.set(0,0,0),Ce.push([9,Me,.53,.44])}if(we.visible=!!Vt&&mn&&zt<.1,we.visible){we.material.color.set(Ht).multiplyScalar(2);let dt=0,vt=Rt=>je.setXYZ(dt++,(Rt.x-z.x)*Nt,E+qt*Nt+.006,-(Rt.y-z.y)*Nt+.04);for(let Rt=1;Rt<=Wn.n;Rt++)Vt.lines[Rt].travel||(vt(Vt.lines[Rt-1]),vt(Rt===Wn.n?Wn:Vt.lines[Rt]));je.needsUpdate=!0,ce.setDrawRange(0,dt)}for(let[dt,vt]of ie){let Rt=e.keys[dt]||{pressed:-1e3};vt.position.z=.108-(Rt.held?.042:.038*(1-It($-Rt.pressed,0,180)))}if(G.forEach((dt,vt)=>dt.material=vt<=_*14/7?vt%3===0?v:g:p),N=K&&A&&Vt?{root:m,ready:A,index:et,keys:ie,machine:d,head:M,trolley:U,work:Ue,strand:we,tube:W,wire:F,bank:H,narrow:k,lang:t.lang?.(),pal:D,f:be,reverse:P,rows:q,layer:O,k:Nt,center:z,bedY:E,printing:ke.visible||Le.visible,colors:re.colors,slot:Ye,payload:pe,lamps:G,bed:R,projection:ge,dock:ee,p:_}:null,_>=2.92)return!1;if(he)return!B&&mn&&un<4100;if(_<.77||_>2.91)return!B&&(mn&&un<4100||un<1250);let vn=_<=1,qs=_>=2&&_<2.17,vi=vn?a("LOAD","CARGA","C\xC0RREGA")+"   /   "+be.title:P?a("02   /   BACK","02   /   DORSO","02   /   DORS"):a("01   /   FRONT","01   /   FRENTE","01   /   FRONTAL"),ei=vn?t.spools(re.colors.length)+"   \xB7   PLA   \xB7   \xD8 "+t.fmt(.4)+" mm":qs?a("Clear the bed","Retira la pieza","Retira la pe\xE7a"):P?a("Opaque PLA \xB7 No supports","PLA opaco \xB7 Sin soportes","PLA opac \xB7 Sense suports"):tt?a("Swap after layer ","Cambia tras la capa ","Canvia despr\xE9s de la capa ")+tt:a("Finish this color","Termina este color","Acaba aquest color"),xs=vn?a("Scroll to print","Desliza para imprimir","Llisca per imprimir"):a("LAYER ","CAPA ","CAPA ")+O+" / "+(q?.length||"\u2026")+"   \xB7   "+t.name(Ht);return t.caption(vi,ei,xs),!B&&(mn&&un<4100||un<1250)}return{root:m,update:Ve,keys:ie,targets:Ce,get shot(){return N},seekSpool(T,_){let $=ps(t.colors(et)),B=$.steps.flatMap((k,he)=>k===T-29?[1+(he+.36)/$.steps.length]:[]);return B.find(k=>k>_+.005)??B[0]??_}}}function io(i){return Math.max(.77,.505/i)}function gc(i,e){return Math.max(.686,.505/i)+.052*e}function ra(i){let e=Math.min(.188,.34/i);return{shift:i<1?.148:e,crop:Math.max(.736,.473/(i*(i<1?.675:.555)))}}var{smoothstep:dr,clamp:Rd}=nn,nu=new URLSearchParams(location.search),oa=nu.get("shot");function Id(){let t=new Uint16Array(524288),n=(r,o)=>Math.exp(-r*r/(o*o));for(let r=0;r<256;r++)for(let o=0;o<512;o++){let a=o/512,l=r/256,c=.035+n(l-.255,.12)*.54+n(l-.73,.036)*2.2+(n(a-.522,.009)+n(a-.935,.015)+n(a-.308,.006))*n(l-.54,.17)*13+n(l-.51,.006)*3+n(l-.89,.062)*4,h=n(l-.6,.115)*(n(a-.244,.094)+n(a-.85,.053)),f=n(a-.69,.032)*n(l-.64,.085)*4,p=(r*512+o)*4;[c+h*.2+f,c*.63+h*.72+f,c*.37+h*1.74+f,1].forEach((u,g)=>t[p+g]=So.toHalfFloat(u))}let s=new Br(t,512,256,hi,ci);return s.mapping=Bs,s.needsUpdate=!0,s}async function Pd(){let i=await new Us().loadAsync("lounge.webp");i.colorSpace=Zt;let e=new zn(new V(0,-1,0),-1.74),t=new ii,n=new or,s=new Rn(2,2,{colorSpace:Zt,samples:devicePixelRatio<1.45?4:0,generateMipmaps:!0,minFilter:li}),r=Array.from({length:4},()=>new kt),o=r.map(()=>new st),a={spots:{value:r},swatches:{value:o}},l=0;function c(S,W,F,H){l>=4||(r[l].set(S,W,F,1),o[l++].set(H))}for(let[S,W]of Object.entries({room:i,objects:s.texture,lens:new kt,dolly:0,aperture:0,port:new kt,shot:0,pulse:0,level:0,land:0,focus:0,sparkTime:0,tint:0}))a[S]={value:W};let h=new pn({depthWrite:!1,depthTest:!1,uniforms:a,vertexShader:`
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
 }`}),f=new pt(new xn(2,2),h);f.frustumCulled=!1,t.add(f);let p=matchMedia("(prefers-reduced-motion:reduce)").matches,u=p||!!location.hash&&location.hash!=="#gallery"||oa==="end",g,v,m=0,d=u?1:0,y=0,b=.72,M=0,C=!1,E=!1;try{E=sessionStorage.getItem("haloSeen")==="yes"&&!nu.has("replay")}catch{}for(let S of["wheel","pointerdown","keydown"])window.addEventListener(S,()=>{u=!0},{capture:!0,once:!0,passive:!0});let x=new Ne,A=new V;function N(S,W,F,H,ie=1,G=0,Q=.72,ee=0){return y=G,b=Q,M=ee,S.position.set(0,0,6.4),S.lookAt(0,0,0),S.setViewOffset(S.aspect,1,-G*S.aspect,ee,S.aspect,1),S.fov=2*Math.atan(Q/2)*180/Math.PI,S.updateProjectionMatrix(),C=!1,a.tint.value=0,a.aperture.value=0,1}function I(S,W,F){if(u)return d=1,!1;if(g||(g=W),F&&(u=!0),v&&!document.hidden&&(m+=Math.min(W-v,245)),v=W,d=u?1:oa==="mid"?.565:oa==="rise"?.816:Math.min(1,m/(E?1520:4070)),d>=1){try{u||sessionStorage.setItem("haloSeen","yes")}catch{}return u=!0,!1}let H=dr(d,.035,.94),ie=ra(S.aspect);return N(S,1,1,null,1,ie.shift*H,ie.crop*(1.13-.13*H),.046*dr(S.aspect,.86,1.48)*H),C=!0,e.constant=5,!0}let R=null;function U(S,W,F,H=!0,ie=null){ie===null&&!C&&!H&&(a.tint.value=0);let G=C?d:1,Q=dr(G,.12,.29)*(1-dr(G,.57,.68)),ee=S.getRenderTarget();S.getDrawingBufferSize(x),ee&&x.set(ee.width,ee.height),(s.width!==x.x||s.height!==x.y)&&(R=null,s.setSize(x.x,x.y));let ge=W.aspect,Se=Rd(y/ra(ge).shift,0,1);(ie===null||ie!==R)&&(R=ie,S.setRenderTarget(s),S.setClearColor(0,0),S.clear(),H&&G>.24&&(C||(e.constant=5),S.clippingPlanes=[e],S.render(F,W),S.clippingPlanes=[])),S.setRenderTarget(ee),S.setClearColor(0,1),S.clear(),a.lens.value.set(ge,b,.5+y,.5+M),a.shot.value=dr(G,.035,.94),a.pulse.value=Q,a.level.value=2.37*dr(G,.24,.655),a.land.value=dr(G,.48,.63),a.focus.value=1-Rd(Se,0,1),a.sparkTime.value=p?0:m*.00175;for(let j=l;j<4;j++)r[j].w=0;l=0,S.render(t,n),S.clearDepth()}function Z(){!s.samples||nu.get("quality")==="ultra"||(s.dispose(),s.samples=0,R=null)}return{reduceSamples:Z,traverse(S){a.dolly.value=S},gate(S,W,F,H,ie){a.aperture.value=ie,a.port.value.set(S,W,F,H)},yaw(S){a.tint.value=S},invalidate(){R=null},shadow:c,update:N,arrive:I,clip:e,compose:U,get progress(){return d},get freeze(){return!u&&(oa==="mid"||oa==="rise")},get opening(){return C}}}function Ld(i){let e=new ii,t=new as(-1,1,1,-1,.1,900);e.environment=i,e.environmentIntensity=1.65,t.position.z=500;let n=new Os(16772822,2.3);n.position.set(-3,4,4),e.add(n,new rr(16774369,7419666,1.52));let s=new Dt({color:15706965,metalness:.84,roughness:.22}),r=new Dt({color:16771540,metalness:.95,roughness:.21}),o=new Dt({color:2693143,roughness:.46}),a=new Dt({color:11810582,metalness:.32,roughness:.23}),l=new Sn({color:16762229}),c=new on,h=new on;e.add(c),c.add(h);function f(m,d,y,b,M,C=c){let E=new pt(m,d);return E.position.set(y,b,M),C.add(E),E}let p=(m,d,y,b,M,C,E)=>f(new Gn(d,d,y,36).rotateZ(Math.PI/2),m,b,M,C,E),u=(m,d,y,b,M,...C)=>f(new Hi(d,y,b,2,M),m,...C);u(o,482,900,20,10,0,-422,-28),u(r,486,75,32,13,0,-2,-18),u(a,479,67,32,13,0,-2,-11),u(o,451,50,25,10,0,-4,0),p(r,5,440,0,16,13),p(s,3,440,0,-26,16),p(o,15,414,0,-5,12);for(let m of[-1,1]){u(s,15,890,12,5,m*233,-460,-12),u(r,6,900,9,3,m*223,-460,-9),p(s,22,30,m*215,-5,14),p(r,18,12,m*199,-5,14);for(let d=0;d<9;d++)p(o,22.4,1.1,m*(204+d*3),-5,14);u(l,125,2,2,1,m*112,24,9)}h.position.set(0,-5,12);for(let m=0;m<12;m++){let d=m*Math.PI/6;u(s,382,1.2,1.2,.4,0,15*Math.sin(d),15*Math.cos(d),h)}for(let m of[c,h])for(let d of[o,r,s]){let y=m.children.filter(M=>M.material===d);if(y.length<2)continue;let b=y.map(M=>(M.updateMatrix(),m.remove(M),(M.geometry.index?M.geometry.toNonIndexed():M.geometry).applyMatrix4(M.matrix)));f($r(b),d,0,0,0,m)}let g=m=>{let d=innerWidth,y=innerHeight;t.left=-d/2,t.right=d/2,t.top=y/2,t.bottom=-y/2,t.updateProjectionMatrix(),m.clearDepth(),m.render(e,t)};function v(m,d,y,b){let M=innerWidth,C=innerHeight;c.scale.setScalar(d.width/440),c.position.set(d.left+d.width/2-M/2,C/2-d.top+24*d.width/440-(1-b)*C*.48,0),c.rotation.x=(1-b)*-.72,h.rotation.x=-y/15,g(m)}return v}var Yi=(i,e=15)=>(i%e+e)%e,aa=(i,e)=>Math.round(i+Yi(e-i+7.5)-7.5);function Dd(i,e){return Math.round(i+Math.max(-3.4,Math.min(3.4,e*.145)))}function xc(i,e,t,n,s=15){let r=i-t,o=e+s*r,a=Math.exp(-s*n);return[t+(r+o*n)*a,(e-s*o*n)*a]}var Ii=(i,e,t)=>i+(e-i)*t,_c=i=>Math.min(1,Math.max(0,i));function Qn(i,e,t){let n=_c((i-e)/(t-e));return n*n*(3-2*n)}function Nd(i,e){let t=Qn(i/e,.75,1.58);return{wide:t,cut:Ii(.744,.81,t)*e,gate:Ii(.169,.348,t)*i,span:Math.min(e*.305,i*.265),center:Ii(.16,.309,t)*i}}function lv(i,e,t,n,s,r){let{wide:o,gate:a,span:l,center:c}=r,h=Yi(2+e-i+7.5)-7.5,f=Math.max(-2.65,Math.min(2.7,h+t*Ii(-4,.7,Qn(h,1,2)))),p=f*2*Math.PI/15,u=Math.cos(p),g=Math.sin(p),v=Qn(f,1,1.31),m=i*2.39996,d=1-v,y=Ii(c+l*(1.84*(1-u)-.13*g+.081*Math.sin(m+.8)),a,v),b=s*(Ii(.383,.408,o)+g*.568+Math.sign(f)*.16*Math.max(0,Math.abs(f)-1))+l*.043*Math.cos(m)*d,M=.21+1.86*u-.58*g+.24*Math.sin(m+.35),C=l*Math.max(.74,(.82+.06*u+.034*Math.sin(m))*4.38/(6.4-M));return{x:y,y:b,z:M,diameter:C,slot:h,q:f,turn:.61*Math.cos(p*5.9)+.19*g+.19*Math.sin(m),tilt:.78*g-.08+.27*Math.cos(m+.4),roll:.24*Math.cos(p*7)+g*.22+.19*Math.sin(m-.9)}}function Ud(i,e,t,n){let s=Math.max(0,e),r=i*2.39996,o=1-Qn(s,2.55,3.55),a=Qn(s,0,.2)*o*Math.exp(-.71*s),l=o*t*Math.sin(8.6*s)*Math.exp(-3.4*s);return{bob:a*.038*Math.sin(3.7*s+r)+l*.056,yaw:a*.132*Math.sin(3.12*s+r)+l*.11,tilt:a*.098*Math.cos(3.85*s+r*.7)-l*.135,roll:a*.072*Math.sin(3.47*s+r+.35)+l*.09+n*.056}}function Od(i){return{seat:1-Qn(i,0,.34),feed:Qn(i,.34,.76),pop:_c((i-.78)/.22),wide:1-Qn(i,.56,1)}}function iu(i,e,t,n,s,r){let o=lv(i,i-Math.min(e,4),t,n,s,r);if(e<=4)return o;let{span:a,crown:l,behind:c}=r,h=2.39996*i,f=e-5,p=Qn(e,4,5),u=f+t*2.6,g=Qn(u,1,2),v=Math.sin(Math.PI*_c(u)),m=Math.sin(Math.PI*.5*_c(u)),d=c+a*(.025*Math.sin(h)+.065*v-.09*g),y=Math.max(.06*s,l-.14*a),b=Ii(y,.515*s,u)+.27*s*g+a*.018*Math.sin(h+.5),M=-1.48-1.06*m-.55*v+.32*Math.cos(h),C={x:d,y:b,z:M,diameter:a*4.44/(6.4-M),turn:Ii(.54,-.61,Qn(f,0,1))+.16*Math.cos(h),tilt:Ii(-.48,.39,Qn(f,0,1))+.16*Math.sin(h),roll:Ii(.31,-.28,Qn(f,0,1))+.11*Math.sin(h+.3)};for(let E of["x","y","z","diameter","turn","tilt","roll"]){let x=E==="x"?Qn(e,4,4.72):p;o[E]=Ii(o[E],C[E],x)}return o}function Fd(i,e,t){let n=new on,s=new pt(new ir(1,32,20),new Dt({color:2308428,metalness:.84,roughness:.18})),r=new pt(new ri(1.42,.106,8,56),new Dt({color:16764812,roughness:.19,metalness:.66,emissive:9521688}));r.rotation.set(1.08,-.28,-.26),n.add(s,r),i.add(n),n.visible=!1;let o=new pt(new xn(2,2),new pn({transparent:!0,depthWrite:!1,uniforms:{opacity:{value:0}},vertexShader:"varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;uniform float opacity;void main(){gl_FragColor=vec4(.043,.009,.004,opacity*(1.-smoothstep(.25,1.,length(q))));}"}));o.rotation.x=-Math.PI/2,o.visible=!1,i.add(o);let a=document.createElement("style");a.textContent=`.stack.eclipse,.stack.eclipse *{cursor:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='8' height='8'%3E%3Ccircle cx='4' cy='4' r='2' stroke='%23261710' fill='%23fff9d4'/%3E%3C/svg%3E") 4 4,crosshair!important}`,document.head.append(a);let l;function c(){l=null,e.classList.remove("eclipse"),t()}function h(f){f.pointerType==="touch"&&!f.buttons||(l=[f.clientX,f.clientY],t())}return e.addEventListener("pointermove",h),e.addEventListener("pointerdown",h),e.addEventListener("pointerup",f=>{f.pointerType==="touch"&&c()}),e.addEventListener("pointerleave",c),e.addEventListener("pointercancel",c),(f,p)=>{if(n.visible=!!l&&p,e.classList.toggle("eclipse",n.visible),o.visible=!1,!n.visible)return;let u=.725,g=f.position.z-u,v=n.position.set(l[0]/innerWidth*2-1,1-l[1]/innerHeight*2,0).unproject(f);v.sub(f.position).multiplyScalar(g/-v.z).add(f.position);let m=Math.min(.126,22*g*Math.tan(f.fov*Math.PI/360)/innerHeight);if(n.scale.setScalar(m),n.rotation.z=-.24+v.x*.21,v.y<.1&&v.y>-1.73){let d=1.912/(.18-v.y),y=-3.05+(v.x+3.05)*d,b=-.36+(v.z+.36)*d;Math.hypot(y,b+.85)<5.9&&Math.abs(y)>1.42&&(o.visible=!0,o.position.set(y,-1.732,b),o.scale.setScalar(d*(m+.065)),o.material.uniforms.opacity.value=.52/d)}}}function Bd(i,e,t){let n=i>=e?5:3,s=15/n,r=Math.max(9,e*.025),o=e-r-t-6,a=Math.min(i*.965/n,o/s*1.38),l=Math.min(o/s,a*1.36),c=Math.max(10,Math.min(16,a/10.45,l*.122)),h=Math.min(a*.77,(l-c-13)*.86),f=Array.from({length:15},(p,u)=>{let g=u%n,v=Math.floor(u/n);return{x:i*.5+(g-(n-1)*.5)*a,y:r+o*.5+(v-(s-1)*.5)*l-(c+4)*.5,diameter:h,delay:.14*(v+g)/(n+s-2)}});return{cols:n,width:a,height:l,font:c,cells:f}}var{lerp:Xs,clamp:zd,smoothstep:su}=nn;function kd(i){let e=new ii,t=new as(-1,1,1,-1,0,2),n={plate:{value:null},amount:{value:0},radius:{value:0}},s=new pn({uniforms:n,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 st;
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
   }`});e.add(new pt(new xn(2,2),s));let r;function o(){r?.dispose(),r=null,n.plate.value=null}function a(l,c){if(!l){r&&o(),c();return}if(!r){let h=i.getDrawingBufferSize(new Ne),f=Math.min(1,1250/Math.max(h.x,h.y));r=new Rn(Math.floor(h.x*f),Math.floor(h.y*f),{colorSpace:Zt,generateMipmaps:!0,minFilter:li}),i.setRenderTarget(r),c(),i.setRenderTarget(null),n.plate.value=r.texture}n.amount.value=l,n.radius.value=l*Math.min(r.width,r.height)*.029,i.clear(),i.render(e,t)}return{reset:o,draw:a}}function Gd(i,e){let t,n=0,s=0,r=0,o=0,a=-1,l=0,c=0,h=0,f=i.map(()=>0),p=document.querySelector("#gridbar");for(let d of i){let y=document.createElement("span");y.textContent=d.ariaLabel,d.append(y)}function u(d,y){let b=document.querySelector("#view-tools"),M=b?Math.max(52,b.getBoundingClientRect().bottom+3):0;if(t=Bd(d,y,M||p.offsetHeight||56),M)for(let C of t.cells)C.y+=M;document.documentElement.style.setProperty("--grid-font",t.font+"px")}function g(d,y=!1){!d&&!n&&!s||(s||(h=performance.now()),o=n,r=performance.now(),s=d?1:-1,(y||e.matches)&&(n=+d,s=c=0),a=-1,d&&(p.hidden=!1,u(innerWidth,innerHeight)),document.body.classList.toggle("in-grid",d||n>0),p.inert=!d)}function v(d,y){if(s){{let C=+(s>0),E=zd((d-h)/1e3,0,.05);h=d,[n,c]=xc(n,c,C,E,11.8),n=zd(n,0,1),Math.abs(C-n)<.003&&Math.abs(c)<.04&&(n=C,c=0)}n===(s===1?1:0)&&(s=0,l=d)}!n&&!s&&!p.hidden&&(p.hidden=!0,document.body.classList.remove("in-grid"));let b=su(n,0,1),M=!1;for(let C=0;C<15;C++){let E=+(a===C&&n===1);f[C]=e.matches||Math.abs(f[C]-E)<.006?E:Xs(f[C],E,1-Math.exp(-y*16)),f[C]!==E&&(M=!0)}return{amount:b,active:s!==0||M||n===1&&!e.matches&&d-l<440}}function m(d,y,b,M,C,E,x,A,N=x*.5,I=1){let{cells:R,width:U,height:Z}=t,{x:S,y:W,delay:F,diameter:H}=R[d],ie=su(n,F,.86+F)*I,G=Math.sin(Math.PI*ie),Q=d%2?1:-1,ee=(b-l)/1e3,ge=0,Se=1.47+.08*Math.sin(d*1.9)+.16*f[d],j=M*(6.4-Se),pe=(S-E*(.5+C))*j,ye=(N-W)*j;y.position.set(Xs(y.position.x,pe,ie)+G*.15*Q,Xs(y.position.y,ye,ie)+G*.22,Xs(y.position.z,Se,ie)+G*.32);let ue=H*j/1.55*(1+.084*f[d]+.025*ge);y.scale.setScalar(Xs(y.scale.x,ue,ie)),y.rotation.set(Xs(y.rotation.x,Math.atan2(ye,6.4-Se)-.044,ie)+.18*G,Xs(y.rotation.y,Math.atan2(-pe,6.4-Se)+Q*(.055+.11*f[d]),ie)+Q*(.36*G+.12*ge),Xs(y.rotation.z,0,ie)+Q*(.085*G+.04*ge));let te=i[d];te.style.width=U+"px",te.style.height=Z+"px",te.style.transform="translate3d("+S+"px,"+W+"px,0) translate(-50%,-50%)",te.style.pointerEvents=n>.97&&s>=0&&I===1?"auto":"none",te.style.zIndex="3",te.firstChild.style.opacity=su(n,.68,1),te.tabIndex=s>=0||A?0:-1}return{size:u,move:g,tick:v,place:m,get phase(){return n},get open(){return s===1||n===1&&s===0},get cols(){return t?.cols||3},highlight(d){return a===d?!1:(a=d,!0)}}}var cv=Math.PI*2,En=nn.clamp,en=nn.lerp,Tt=nn.smoothstep;function Hd({gpu:i,env:e,fetchModel:t,cam:n,scene:s,film:r,m:o,getPosition:a,game:l,extraHit:c},h,f,p,u,g){let v=Gd(f,u),m=kd(i),d=new ii;d.environment=e,d.environmentIntensity=.79;for(let P of s.children)P.isLight&&d.add(P.clone());let y=f.map(()=>new on);d.add(...y);let b=null,M=Fd(d,h,ae),C=new V,E=new os;E.moveTo(-1.31,-1.56),E.lineTo(-1.31,1.25),E.quadraticCurveTo(-1.31,1.6,-1.01,1.6),E.lineTo(1.01,1.6),E.quadraticCurveTo(1.31,1.6,1.31,1.25),E.lineTo(1.31,-1.56),E.lineTo(1.37,-1.56),E.lineTo(1.37,-1.73),E.lineTo(-1.37,-1.73),E.lineTo(-1.37,-1.56),E.closePath();let x=new pt(new zo(E),new Sn({colorWrite:!1,side:Zn}));x.position.z=.56,x.renderOrder=-100,d.add(x);let A;async function N(){let P=await fetch("outer.bin"+window.rev);if(!P.ok)throw Error("Gallery detail unavailable");let se=await P.arrayBuffer(),le=0;return y.map(()=>{let fe=new DataView(se).getUint32(le,!0);le+=4;let ve=new Xt(new Uint16Array(se,le,fe),1);return le+=fe*2,ve})}let I=!1,R=0,U=0,Z=0,S=0,W=0,F=null,H=0,ie=0,G=null,Q,ee,ge,Se,j,pe,ye,ue,te,Ie,Ae,_e,me=0,ze=0,oe=0,Me=0,Ce=0,Ue=0,Pe=new zn,Ke=y.map(()=>-1e4),He=y.map(()=>!1),Le=y.map(()=>-1e5),ke=!1,et=!1,L=null,$e=0,Be=0,Je=!1,ce=null,je=null,we=null,Ve={x:0,y:0,r:1};function T(P){let se=Math.max(8,P.timeStamp-ce.time);ce.vx=En((P.clientX-ce.x)/se,-1.5,1.5),ce.vy=En((P.clientY-ce.y)/se,-1.5,1.5),ce.x=P.clientX,ce.y=P.clientY,ce.time=P.timeStamp,ce.distance=Math.hypot(P.clientX-Ve.x,P.clientY-Ve.y)/ce.radius}let _=y.map(()=>[0,0]);function $(){Q=innerWidth,ee=innerHeight,v.size(Q,ee),m.reset();let P=Q/ee;Ie=io(P),{shift:ue,crop:te}=ra(P),Ae=te/ee;let se=Q*(.5+ue),le=Math.max(.164*Q,se-.405/Ae);j=(se-le)*.56,ge=le+j,Se=ee/2-.24/(Ae*5.562),pe=Math.max(ee*.55,j*1.03),_e=pe*cv/15*.64,ye=Math.min(_e*.98,Q*.293)}function B(P,se=!1){P!==U&&(U=P,p(P,se))}function k(P){if(G||!I||F?.scrub||ce)return;Me=0;let se=aa(ze,P);o.keys[se>me?3:1].pressed=performance.now(),ze=se,oe=0,B(P),ae()}function he(P){if(R=0,!I||document.querySelector("#notes").open)return;let se=En((P-ie)/1e3,0,.1);ie=P;let le=v.tick(P,se),fe=je?1-Tt(P-je.at,0,360):0;fe||(je=null);let ve=u.matches?1:En((P-H)/1550,0,1),z=G?u.matches?1:En((P-G.start)/1160,0,1):0,q=G?Od(z):null,xe=Tt(ve,0,1)*(1-Tt(z,0,1));x.visible=!0;let Re=F?.scrub||P<Me||F&&!F.moved&&me!==ze;if(ce?.released&&(ce.age+=Math.min(50,se*1e3),(u.matches||ce.age>=(ce.accept?430:320))&&(ce.accept&&Z!==ce.i&&(Z=ce.i,o.show(Z)),Ke[ce.i]=P,ce=null)),v.phase||u.matches||G)L=null;else if(!ce&&!L&&Z!==U&&y[U].children.length){let Y=aa(Z,U)>Z;L={a:Y?Z:U,b:Y?U:Z,t:Y?0:600,last:P,down:Y}}if(L){(U===L.a||U===L.b)&&(L.down=U===L.b);let Y=En(P-L.last,0,50);L.last=P,L.t=En(L.t+(L.down?Y:-Y),0,600);let X=L.t>400?L.b:L.t<260?L.a:Z;X!==Z&&(Z=X,o.show(Z)),L.t===(L.down?600:0)&&(L=null)}ke=!!ce||!!L||U!==Z&&!v.phase,!Re&&!ke&&(u.matches||Math.abs(ze-me)<.001&&Math.abs(oe)<.02?(me=ze,oe=0):[me,oe]=xc(me,oe,ze,se)),F||(S*=Math.exp(-8*se),W*=Math.exp(-8*se));let O=en(a(),1,Tt(ve,0,.46)),Te=q?q.wide:G?Tt(xe,0,.56):r.arrive?et?Tt(ve,.445,.69):1:Tt(ve,.42,.73),Ye=.046*Tt(Q/ee,.86,1.48)*Te*(1-le.amount),nt=r.update(n,O,Ie*5.87,ae,1,ue*Te,O===1?en(Ie,te,Te):0,Ye),We=r.arrive?.(n,P,!!G||!!F||v.phase>0||u.matches||ze!==me);We&&(H=P-1550*Tt(r.progress,.65,1),r.freeze||ae()),n.updateMatrixWorld(),(v.phase||u.matches)&&U!==Z&&y[U].children.length&&(o.show(U),Z=U),we&&(we.i!==U||L||ce||G||v.open)&&(we=null);let tt=1;we&&y[Z].children.length?(we.ready||(o.show(Z),r.invalidate?.(),we.ready=!0,(u.matches||We&&r.progress<=.24||!We&&!we.waited)&&(we=null)),we&&((!We||r.progress>.62)&&(we.at??=P),tt=we.at==null?0:En((P-we.at)/310,0,1),tt===1?we=null:r.freeze||ae())):we&&(we.waited=!0),o.update(nt,P,0,0,!0,null,!0),l.gallery();let mt=-(en(.29,.385,Tt(Q/ee,.83,1.65))+.36*(1-Tt(r.progress,.48,.948)))*Te;o.rig.rotation.y=mt,o.disc.position.x=-.33*Math.tan(mt),x.rotation.y=mt,x.position.set(.56*Math.sin(mt),0,.56*Math.cos(mt)),r.yaw(mt);let At=G?Tt(xe,.42,.72):Tt(ve,.56,.73);o.disc.visible=At<.015||!y[U].children.length;{let Y=r.progress,X=Tt(Y,.726,.868);if(o.jewels.tube.color.setHex(7676932).lerp(new st(16772517),X),o.jewels.pin.color.setHex(6827528).lerp(new st(16768901),X),o.name.visible=we?we.ready&&tt>.24:We?Y>.24:q?q.pop>0||z<.06:!L||L.t<260||L.t>400,o.disc.visible=!!G&&z>=1||!!We&&Y<=.62&&!we&&!!y[Z].children.length,tt<1){let De=Math.sin(Math.PI*tt);o.jewels.tube.color.lerp(new st(16775124),De),o.jewels.pin.color.lerp(new st(16777215),De)}o.body.position.y=Y<.74?0:.047*Math.sin((Y-.74)*62)*Math.exp(-22*(Y-.74))*(1-Tt(Y,.87,.96));for(let De of o.keys)De.id&&(De.hit.material.emissiveIntensity*=X)}let Bt=G?Tt(z,.04,.57):1-Tt(ve,.66,1),Ht=Math.min(ee-Math.min(48,ee*.065),ee*.5+.34/Ae),Nt=(Ht-Se)/.72,qt=.72,zt=ge-j*Math.sqrt(Math.max(0,1-qt**2))-j*.12*qt,Et=Math.min(ye*.79,Q*.19),$t=0,hn=le.active||!!je,yt=Nd(Q,ee),jn=We?1-Tt(r.progress,.65,1):q?q.feed:1-Tt(ve,.36,1),Vt=2*Math.tan(n.fov*Math.PI/360)/ee,un=(1-n.projectionMatrix.elements[8])*Q/2,mn=(1+n.projectionMatrix.elements[9])*ee/2,Pi=-.33*Math.tan(mt),gs=Pi*Math.cos(mt)+.838*Math.sin(mt),Wn=.838*Math.cos(mt)-Pi*Math.sin(mt),w=Vt*(6.4-Wn);Ve.x=un+gs/w,Ve.y=mn-.24/w,Ve.r=1.1/w,yt.behind=un,yt.crown=mn-1.6/(Vt*(6.4-.56/Math.cos(mt)));let J=ce?.accept,de=ce?.released?Tt(ce.age,0,J?280:300):0;if(ce){let Y=ce.released?Number(J):1-Tt(ce.distance,.52,1.48);ce.pull=u.matches?Y:en(ce.pull,Y,1-Math.exp(-se*23)),ce.vx*=Math.exp(-se*9),ce.vy*=Math.exp(-se*9),ce.pull>.7&&(o.name.visible=!1),J&&ce.age>=195&&(Z!==ce.i&&(Z=ce.i,o.show(Z)),o.name.visible=!0),o.jewels.pin.color.lerp(new st(16777215),ce.pull)}{let Y=(en(yt.cut,1.45*ee,le.amount)-mn)*Vt;Pe.setComponents(0,1,-Y,6.4*Y).normalize();let X=me-Be;Be=me,$e=u.matches?0:en($e,En(X/(se+.001)*.16,-1,1),1-Math.exp(-7*se));let De=!!Re||Math.abs(X)>.006||jn>0;Je&&!De&&Ke.fill(P),Je=De}for(let Y=0;Y<15;Y++){let X=y[Y],De=Y===U,Ge=f[Y],Oe=De&&(!Re&&Math.abs(ze-me)<.32||G)?1:0,[Fe,Qe]=_[Y];Fe=+(Y===Z),Qe=0,_[Y]=[Fe,Qe];let lt=!1;{let qe=u.matches?0:1-Tt(P-Le[Y],0,615),Ee=L?.t??0,Ct=ce?.from??L?.a??Z,at=J?ce.i:L?.b??Z,fn=Yi(Y-Ct),Yt=Yi(Y-at),tn=Y===at,Wt=Y===Ct&&(!!L||!!ce),Xn=ct=>ct>=1&&ct<=6?ct:7,St=J?Tt(ce.age,0,425):Tt(Ee,0,385),dn=en(Xn(fn),Xn(Yt),St),Cn=We?1-Tt(r.progress,.64+.016*fn,.9+.016*fn):jn,xt=iu(Y,dn,Math.max(qe,Cn),Q,ee,yt);qe>0&&!We&&(hn=!0);let Qt=u.matches?10:(P-Ke[Y])/1e3,vn=Ud(Y,Qt,1,$e),qs=q?.seat??0,vi=We?1:q?q.pop:Wt&&ce?1-Math.max(ce.pull,J?Tt(ce.age,0,155):0):Wt?1-En(Ee/260,0,1):L?En((Ee-400)/200,0,1):1,ei=tn&&q&&!vi,xs=Wt||tn&&vi>0,dt=tn&&!xs&&!ei,vt=xs?1:ei?qs:0,Rt=Math.sin(Math.PI*vt);if(dt){let ct=Tt(Ee,0,340),Mn=iu(Y,Xn(fn),0,Q,ee,yt),qn=Tt(ct,0,.27);xt.x=en(Mn.x,yt.gate,qn),xt.y=en(Mn.y,yt.cut+yt.span*.72,ct),xt.z=en(Mn.z,1.55,qn)+.68*Math.sin(ct*Math.PI),xt.diameter=en(Mn.diameter,yt.span*.76,qn);for(let Ni of["turn","tilt","roll"])xt[Ni]=Mn[Ni]*(1-qn)}let Li=ei?yt.span*.76:xt.diameter,Di=ei?yt.gate:xt.x,Zi=ei?yt.cut+Li*.94:xt.y,yn=ei?1.42:xt.z,Fn=Vt*(6.4-yn),_s=(1-.66*vt)*(1-le.amount)*(1-Bt*+(G!==null)),pr=(Di-un)*Fn,la=Tt(vt,.24,1),Ys=vt*(1.39-.39*vt);X.position.set(en(pr,gs,la),en((mn-Zi)*Fn,.24,Ys)+Rt*.059+vn.bob*Li*Fn*_s,en(yn,Wn,vt)+Rt*1.02),X.scale.setScalar(en(Li*Fn/1.55,1,la));let vc=Math.atan2(-pr,6.4-yn)+(ei?.36:xt.turn);if(X.rotation.set(en(ei?.22:xt.tilt,W,vt)+vn.tilt*_s,en(vc,mt+S,vt)+Rt*.21+vn.yaw*_s,(ei?-.14:xt.roll)*(1-vt)+vn.roll*_s),xs&&vi<1){let ct=Math.sin(Math.PI*vi)*(1-vi);X.scale.multiplyScalar(Wt?Tt(vi,0,1):Tt(vi,0,.64)+.25*ct),X.position.z+=.36*ct,X.rotation.z-=.15*ct}if(tn&&tt<1){let ct=Math.sin(Math.PI*tt);X.scale.setScalar(Tt(tt,0,.67)+.075*ct*(1-tt)),X.position.z+=.12*ct,X.rotation.z-=.045*ct}if(ce?.i===Y){let ct=ce,Mn=.36*ct.pull,qn=en(ct.x+ct.ox,Ve.x,Mn),Ni=en(ct.y+ct.oy,Ve.y,Mn),mr=u.matches?1:Tt(P-ct.start,0,145),ca=en(ct.z,2.54,mr),so=Vt*(6.4-ca),Vd=en(ct.width*(1+.13*mr),1.36/w,ct.pull)*so/1.55,ru=u.matches?0:Math.sin(de*Math.PI),yc=J&&!u.matches?Math.sin(En((ct.age-165)/265,0,1)*Math.PI*2)*(1-Tt(ct.age,180,430)):0;X.position.lerpVectors(ct.point.set((qn-un)*so,(mn-Ni)*so,ca),X.position,de),X.position.z+=ru*.15+.105*yc,X.position.y+=ru*.095+.025*yc,X.scale.setScalar(en(Vd,X.scale.x,de));let Wd=u.matches?0:Math.sin((P-ct.start)*.006)*.045;ct.pose.setFromEuler(ct.euler.set(.08+ct.vy*.18,en(.12,mt,ct.pull)-ct.vx*.21,Wd-ct.vx*.11)),ct.pose.slerp(ct.initial,1-mr),X.quaternion.slerp(ct.pose,1-de),X.rotation.z+=.048*yc}if(je){let ct=je.poses[Y];X.position.lerp(ct.at,fe),X.scale.lerp(ct.scale,fe),X.quaternion.slerp(ct.orientation,fe)}if(!v.phase){Ge.tabIndex=De?0:-1,C.copy(X.position).project(n);let ct=(C.x+1)*Q/2,Mn=(1-C.y)*ee/2,qn=1.55*X.scale.x/(Vt*(6.4-X.position.z)),Ni=(Mn-yt.cut)/Math.max(.001,qn);if(X.visible=(!Wt||vi>0)&&Ni<1.05&&Mn>-qn&&(!De||!o.disc.visible),X.visible&&!X.children.length&&(He[Y]=!0),X.visible&&X.children.length){!xs&&ct<Q*.51&&r.shadow(ct/Q,Mn/ee,qn/ee,o.frameColor(Y)),!We&&Qt<3.55&&(hn=!0);let so=1-Tt(Math.abs(Ni),.18,.69);(dt||ei)&&($t=Math.max($t,so))}let ca=!(X.position.z<0&&Mn>=yt.crown)&&!L&&X.visible&&X.children.length>0&&!We&&!G&&Ni<.14&&Mn>=0;Ge.style.pointerEvents=ca?"auto":"none",Ge.style.width=Ge.style.height=Math.max(44,qn)+"px",Ge.style.transform="translate3d("+ct+"px,"+Mn+"px,0) translate(-50%,-50%)",Ge.style.clipPath=X.position.z<0?"inset(0 0 "+Math.max(0,Mn+Math.max(44,qn)/2-yt.crown)+"px 0)":"",Ge.style.zIndex=xs?"3":X.position.z>0?"2":"1";continue}}if(v.phase>0){{let Ee=u.matches?1:Tt(P-Le[Y],0,615);X.children.length||(He[Y]=!0),Ee<1&&(hn=!0),Ge.style.clipPath="",v.place(Y,X,P,Vt,un/Q-.5,Q,ee,De,mn,Ee)}X.visible=X.scale.x>1e-4;let qe=X.children[0]?.children[0];qe?.userData.outer&&(qe.geometry=le.amount>.94||Fe>.12?qe.userData.full:qe.userData.outer);continue}Ge.tabIndex=De?0:-1,C.copy(X.position).project(n);let ht=(C.x+1)*Q/2,Xe=(1-C.y)*ee/2,it=1.55*X.scale.x/(Ae*(6.4-X.position.z)),Pt=lt&&Xe-it*.65>Ht||Xe+it*.62<0||Xe-it*.62>ee||ht+it*.62<0||ht-it*.62>Q,Mt=X.position.z<0&&Math.abs(ht-Q*(.5+ue))+it*.55<.21/Ae&&Math.abs(Xe-ee/2)+it*.55<.25/Ae;X.visible=At>=.015&&it>1&&!Pt&&!Mt&&(!o.disc.visible||!De);let rt=X.children[0]?.children[0];rt?.userData.outer&&(rt.geometry=Fe>.12?rt.userData.full:rt.userData.outer),Ge.style.pointerEvents=X.visible&&(!lt||Xe<Ht)&&(X.position.z>0||Math.abs(Xe-ee/2)>.29/Ae)&&it>18?"auto":"none",Ge.style.width=Ge.style.height=Math.max(44,it)+"px",Ge.style.transform="translate3d("+ht+"px,"+Xe+"px,0) translate(-50%,-50%)",Ge.style.zIndex=Fe>.5?"2":"1"}if(r.gate(yt.gate/Q,1-yt.cut/ee,yt.span*en(.88,1,yt.wide)/ee,$t,Te*(1-le.amount)*Tt(r.progress,.44,.61)),m.draw(le.amount,()=>{{let Y=!we&&!ce&&!L&&!We&&!G&&ve>=1&&!o.disc.visible&&!le.amount&&!o.keys.some(X=>X.held||P-X.pressed<340);return r.compose(i,n,s,!0,Y?Z:null)}r.draw(i,n),We&&(i.clippingPlanes=[r.clip]),(!We||r.clip.constant>-1.72)&&i.render(s,n),We&&(i.clippingPlanes=[])}),M?.(n,!We&&!G&&!v.phase),We&&r.progress<=.62){window.landCabinet();return}if(i.clearDepth(),i.clippingPlanes=[Pe],i.render(d,n),i.clippingPlanes=[],We){window.landCabinet();return}if(window.landCabinet(),z===1){let Y=G.done;G=null,I=!1,Y();return}(ve<1||G||ke||hn||P<Me||!Re&&me!==ze||!F&&Math.abs(S)+Math.abs(W)>.002)&&ae()}function ae(){I&&!R&&(R=requestAnimationFrame(he))}function K(){I&&($(),ae())}window.addEventListener("resize",K),new ResizeObserver(K).observe(h);function ne(P,se){let le=Math.min(46,Math.max(21,.24/Ae/5.55)),fe=0;for(let ve of o.keys.slice(1)){ve.hit.getWorldPosition(C).project(n);let z=Math.hypot((ve.id===2?.77:1)*(P-(C.x+1)*Q/2),se-(1-C.y)*ee/2);z<le&&(fe=ve.id,le=z)}return fe||c(l.targets(),P,se)}function be(){ze=Math.round(me),B(Yi(ze),!0)}h.onpointerdown=P=>{if(ce||v.phase||v.open||G||F||P.button!==0||!I)return;let se=f.indexOf(P.target.closest("button"));me=ze,oe=0,F={id:P.pointerId,i:se,x:P.clientX,y:P.clientY,turn:S,moved:!1,origin:me,speed:0,time:P.timeStamp},h.setPointerCapture(P.pointerId)},h.onpointermove=P=>{if(!F||P.pointerId!==F.id)return;let se=P.clientX-F.x,le=P.clientY-F.y;if(!F.moved){if(Math.hypot(se,le)<5)return;if(!L&&F.i>=0&&F.i!==Z&&y[F.i].visible){if(se>0&&se>Math.abs(le)*.29||y[F.i].position.z<0&&le>0){let fe=y[F.i],ve=fe.position.z;C.copy(fe.position).project(n),ce={i:F.i,from:Z,radius:Math.min(Ve.r,.74*Math.hypot(F.x-Ve.x,F.y-Ve.y)),start:performance.now(),time:F.time,x:F.x,y:F.y,ox:(C.x+1)*Q/2-F.x,oy:(1-C.y)*ee/2-F.y,z:ve,width:1.55*fe.scale.x*ee/((6.4-ve)*2*Math.tan(n.fov*Math.PI/360)),initial:fe.quaternion.clone(),pose:new Yn,point:new V,euler:new bi,pull:0,age:0,accept:!1,released:!1}}else if(Math.hypot(se,le)<13)return}F.moved=!0,F.rotate=F.i===U&&Math.abs(se)>Math.abs(le),F.horizontal=Math.abs(se)>1.25*Math.abs(le),F.origin=me}if(ce){T(P),ae();return}if(F.rotate)S=En(F.turn+se*.011,-1.21,1.21),W=En(le*.004,-.38,.38);else{F.scrub=!0,Me=0;let fe=(F.horizontal?-se:le)/_e,ve=F.origin+En(fe,-1,1),z=Math.max(4,P.timeStamp-F.time);F.speed=en(F.speed,En((ve-me)*1e3/z,-21,21),1-Math.exp(-z/38)),F.time=P.timeStamp,me=ve,oe=0,be()}ae()};function D(P,se){let{scrub:le,time:fe,origin:ve}=F;ce?(se||T(P),ce.released=!0,ce.accept=!se&&ce.distance<=1,ce.accept&&(me=ze=aa(ze,ce.i),oe=0,B(ce.i))):le&&(oe=se||u.matches||P.timeStamp-fe>85?0:F.speed,ze=se?Math.round(ve):Dd(me,oe),ze=En(ze,ve-1,ve+1),me=ze,oe=0,B(Yi(ze))),F=null,ae()}h.onpointercancel=P=>{F&&D(P,!0)},h.onlostpointercapture=h.onpointercancel,h.onpointerup=P=>{if(P.pointerId!==F?.id)return;let{moved:se,i:le}=F;if(D(P,!1),!se){let fe=ne(P.clientX,P.clientY);fe?(o.keys[fe]&&(o.keys[fe].pressed=performance.now()),ae(),g(fe)):le>=0&&f[le].click()}},h.addEventListener("wheel",P=>{if(!I||ce||F||G||P.ctrlKey||h.inert||(P.preventDefault(),v.open||v.phase))return;let le=(Math.abs(P.deltaX)>Math.abs(P.deltaY)?P.deltaX:P.deltaY)*(P.deltaMode===1?20:P.deltaMode===2?ee:1);if(le){{let fe=performance.now(),ve=Math.sign(le);(fe>=Me||ve!==Ce)&&(Ue=0,Ce=ve);let z=Ue;Ue+=Math.abs(le),z<8&&Ue>=8&&k(Yi(ze+ve)),Me=fe+110;return}if(u.matches){k(Yi(ze+Math.sign(le)));return}me+=En(le/Math.min(120,_e),-2,2),oe=0,Me=performance.now()+85,be(),ae()}},{passive:!1}),f.forEach((P,se)=>{let le=fe=>{v.open&&v.highlight(fe)&&ae(),fe>=0&&!v.phase&&!u.matches&&!F&&(Ke[fe]=performance.now(),ae())};P.onpointerenter=P.onfocus=()=>le(se),P.onpointerleave=P.onblur=()=>le(-1)});function re(P,se=U,le=!1){P&&!v.phase&&(ce||L||r.opening)&&!le&&!u.matches&&(je={at:performance.now(),poses:y.map(fe=>({at:fe.position.clone(),scale:fe.scale.clone(),orientation:fe.quaternion.clone()}))}),ce=null,L=null,F=null,Me=oe=S=W=0,!P&&se!==U&&(B(se,!0),_.forEach((fe,ve)=>_[ve]=[ve===U?1:0,0])),me=ze=aa(me,U),v.move(P,le),ae()}return{arrange:re,get columns(){return v.cols},exchange:k,wake:ae,resize:K,stop(){ce=null,I=!1,v.move(!1,!0),m.reset(),document.querySelector("#gridbar").hidden=!0,F=null,G&&G.done(),G=null,cancelAnimationFrame(R),R=0},async load(P){if(!y[P].children.length){let se=await t(P),le=P===U?null:await A;if(le){let fe=se.children[0],ve=fe.geometry,z=new Lt;z.setAttribute("position",ve.attributes.position),z.setAttribute("normal",ve.attributes.normal),z.setIndex(le[P]),z.boundingSphere=ve.boundingSphere,fe.userData={outer:z,full:ve}}y[P].children.length||(He[P]&&I&&(Le[P]=performance.now()),He[P]=!1,y[P].add(se),l.backing.then(fe=>{let ve=new pt(fe,new Dt({color:3483680,roughness:.31}));ve.position.copy(se.children[1].position),se.children[1].geometry.parameters.width<50&&(ve.rotation.z=Math.PI/2),ve.position.z=se.children[0].position.z+se.children[0].geometry.boundingBox.min.z-8.5,se.add(ve),ae()}))}ae()},start(P,se,le=!1){r.invalidate?.(),I=!0,Z=U=P,ie=performance.now(),H=ie-(le?1550:se?1020:710*a()),G=F=null,we=y[P].children.length?null:{i:P,ready:!1,waited:!1},je=ce=null,ke=!1,et=!se,L=null,$e=0,Be=P,Ke.fill(ie),Je=!1,Le.fill(-1e5),me=ze=P,S=W=oe=Me=0,y.forEach((fe,ve)=>_[ve]=[P===ve?1:0,0]),$(),ae()},leave(){return new Promise(P=>{ce=null,F=null,Me=0,G={start:performance.now(),done:P},ae()})}}}window.startDiner=async function(i,e){let{frames:t,select:n,sound:s,colors:r,initial:o,getPage:a,getBase:l}=i,c=z=>document.querySelector(z),h=c("#scene"),f=c("#notes"),p=matchMedia("(prefers-reduced-motion:reduce)"),u=new ac({canvas:h,alpha:!0,antialias:!1});u.autoClear=!1,u.localClippingEnabled=!0;let g=u.getContext(),v=g.getExtension("WEBGL_debug_renderer_info"),m=v&&/swiftshader|llvmpipe|software/i.test(g.getParameter(v.UNMASKED_RENDERER_WEBGL)),d=new Nn(42,1,.1,80),y=new ii,[b,M]=[await Pd(),Id()];M.mapping=Bs,y.environment=M,y.environmentIntensity=.75,y.add(new rr(16771534,15508600,.72));for(let[z,q,xe,Re,O]of[[-4,5,4,16770759,2.1],[4,1,3,16763286,1.2],[1,4,-3,16773839,3]]){let Te=new Os(Re,O);Te.position.set(z,q,xe),Te.intensity*=.44,y.add(Te)}let C=new Os(16749908,.31);C.position.set(-3,-1,1),y.add(C);let E=e.map(z=>{let q=new ss(z);return q.colorSpace=Zt,q}),x=gd(y,t,E,i.lang()),A=[],N=0,I="",R=o(),U,Z=0;async function S(z){return A[z]||(A[z]=fetch(String(z+1).padStart(2,"0")+".bin").then(q=>{if(!q.ok)throw Error("mesh");return q.arrayBuffer()}).then(q=>{x.parse(q,z),x.recolor(z,r(z))}).catch(q=>{throw A[z]=null,q})),await A[z],x.exhibit(z)}let W=c(".stack"),F=t.map((z,q)=>{let xe=document.createElement("button");return xe.ariaLabel=z.title,xe.tabIndex=q===o()?0:-1,xe.onclick=Re=>{if(i.overview()){s.click(),i.arrange(!1,q);return}q===o()?i.openFrame():D(q)},W.append(xe),xe});function H(){u.setPixelRatio(devicePixelRatio),u.setSize(innerWidth,innerHeight,!1),d.aspect=innerWidth/innerHeight}let ie=0,G=0,Q=0,ee=0,ge=!1,Se=0,j=!1,{clamp:pe,lerp:ye,smoothstep:ue}=nn,te=wd(x,i,ne);tu();let Ie=new URLSearchParams(location.search).get("quality"),Ae,_e=0,me=0,ze=0,oe,Me=!1,Ce=!1,Ue=Ie==="cached";function Pe(){oe?.clear(),Me=!1,ze=0}function Ke(z,q,xe,Re,O){let Te=d.aspect,Ye=!O||O.page==="files"?ue(z,.54,1):0;Me=Ue&&!O&&Ye===1&&z>=1,_e=Ye;let nt=te.update(z,xe,p.matches,Re,O);if(Ae&&(Ae.root.visible=Ye>0),b.traverse(Ye),x.rig.visible=Ye<.999,!Ye)return nt;Ae||(Ae=Cd(y,x,i,te.backing,ne,Jh)),Ae.root.visible=!0;let We=Te<1.25||!!O,tt=Ue?.72*Ye:p.matches?0:ue(z,1.04,1.47)*(1-ue(z,1.85,2))+.8*ue(z,2.18,2.38)*(1-ue(z,2.59,2.71)),mt=We?Math.max(.97,.674/Te)-.035*tt:Math.max(.765,1.16/Te)-.043*tt,At=We?0:Math.min(.217,.36/Te);if(O)d.fov=2*Math.atan(Math.tan(d.fov*Math.PI/360)*(1+.22*Ye))*180/Math.PI,d.updateProjectionMatrix();else{let Ht=ye(io(Te),gc(Te,0),Re);b.update(d,1,1,ne,1,At*Ye,ye(Ht,mt,Ye)+.051*Math.sin(Math.PI*Ye),ye(.012*Re,We?-.045:0,Ye))}d.position.x=5.9*Ye,d.updateMatrixWorld();let Bt=Ae.update(R,z,q,p.matches,We,!!O,te.backTarget,Me,Ue&&!O?Ye:0);return nt||Bt}function He(){_e=0,b.traverse(0),x.rig.visible=!0,Ae&&(Ae.root.visible=!1)}let Le=new V;function ke(z,q,xe){_e>.5&&Ae&&(z=je?Ae.keys:[...Ae.keys,...Ae.targets]);let Re=1/0,O=0;for(let[Te,Ye,nt,We]of z){Ye.getWorldPosition(Le);let tt=innerHeight/((6.4-Le.z)*2*Math.tan(d.fov*Math.PI/360));Le.project(d);let mt=Math.abs((Le.x+1)*innerWidth*.5-q),At=Math.abs((1-Le.y)*innerHeight*.5-xe),Bt=mt*mt+At*At;mt<Math.max(21,nt*tt)&&At<Math.max(21,We*tt)&&Bt<Re&&(Re=Bt,O=Te)}return O}let et=Ld(M),L=Hd({gpu:u,env:M,cam:d,scene:y,m:x,film:b,fetchModel:S,getPosition:()=>1,game:te,extraHit:ke},W,F,(z,q)=>{q||s.click(),n(z)},p,P),$e=null,Be=-1e3,Je=0,ce=0,je=!1,we=0,Ve,T=-1;function _(){je&&!ce&&(ce=requestAnimationFrame($))}function $(z){if(ce=0,!je||!a())return;let q=i.paperState(),xe={top:f.offsetTop,left:f.offsetLeft,width:f.offsetWidth},{page:Re,progress:O,model:Te,inks:Ye}=q,nt=$e?$e.start*(1-ue(z-$e.time,0,285)):p.matches?1:ue(z-we,0,465);if($e&&nt<=0){let yt=$e.done;$e=null,yt();return}q.arrive=p.matches?1:ue(z-Be,0,300);let We=innerWidth,tt=innerHeight,mt=We/tt,{side:At,amount:Bt}=i.feed.view,Ht=At?Math.max(.32*We,xe.left-20):We,Nt=At?tt:Math.max(.29*tt,xe.top-xe.width*.15);q.amount=Bt;let qt=ue(Bt,.65,.94),zt=At?(Ht/We-1)/2*(1-qt):0,Et=(1-Nt/tt)/2*(1-qt),$t=ye(Math.max(.69,.639*tt/Nt,.52*tt/Ht),.84,qt);b.update(d,1,1,_,1,ye(Ve.x,zt,nt),ye(Ve.crop,$t,nt),ye(Ve.y,Et,nt)),te.before(z),x.update(1,z,0,0,!0),Ye&&x.recolor(R,Ye);let hn=Ke(O,z,.025,1,q);if(Te!==T&&Re==="about"){T=Te;let yt=Je;S(Te).then(jn=>{yt!==Je||Te!==T||(te.set(Te,jn),Be=performance.now(),_())}).catch(console.error)}if(b.compose(u,d,y,Bt<.94),Bt>.025){let yt=At?Math.min(xe.width,We-xe.left):xe.width;et(u,{...xe,width:yt},f.scrollTop,nt)}f.style.setProperty("--feed",nt),f.style.setProperty("--advance",-f.scrollTop%22+"px"),window.landCabinet(),($e||nt<1||q.arrive<1||hn||z<ee)&&_()}function B(z){if(!je||p.matches)return z();$e||($e={done:z,time:performance.now(),start:Number(f.style.getPropertyValue("--feed"))}),_()}async function k(){if($e=null,Be=-1e3,!a()||!j||ge)return;let z=++Je;je||(we=performance.now()-(I==="detail"&&a()==="files"?500:0),Ve={crop:2*Math.tan(d.fov*Math.PI/360),x:d.view?.enabled?-d.view.offsetX/d.aspect:0,y:d.view?.enabled?d.view.offsetY:0}),oe?.hide(),je=!0,U=null,L.stop(),te.finishChange(),x.stop(),cancelAnimationFrame(Z),Z=0;let q=await S(o());z!==Je||!a()||(R=o(),T=R,x.recolor(R,r(R)),x.show(R),te.set(R,q),a()==="casting"&&te.loadCasting().then(_).catch(console.error),_())}function he(){je&&($e=null,K=null,++Je,je=!1,cancelAnimationFrame(ce),ce=0,te.endRead(),x.heightLimit.value=999)}function ae(z){if(_e>.5&&z===4)return i.download();if(_e>.5&&z===2||z===4||z===5)return i.back();if(z===2||z>=10)return i.paperKey(z);f.scrollBy({top:(z===1?-1:1)*f.clientHeight*.65,behavior:p.matches?"instant":"smooth"})}h.addEventListener("wheel",z=>{!je||z.ctrlKey||(z.preventDefault(),f.scrollTop+=z.deltaY*(z.deltaMode===1?18:1))},{passive:!1});let K;h.addEventListener("pointerdown",z=>{if(!je||z.button!==0)return;let q=x.keys.slice(1).map(Re=>[Re.id,Re.hit,Re.id===2?.31:.22,.2]);a()==="palette"&&q.push(...te.hitList().filter(([Re])=>Re>=10));let xe=i.feed.view.amount>=.82?0:ke(q,z.clientX,z.clientY);K={id:xe,y:z.clientY,top:f.scrollTop},h.setPointerCapture(z.pointerId),xe&&x.keys[xe]&&(x.keys[xe].pressed=performance.now(),ee=performance.now()+350,_())}),h.addEventListener("pointermove",z=>{if(!je||!K)return;let q=K.y-z.clientY;Math.abs(q)>5&&(K.id=0,f.scrollTop=K.top+q)}),h.addEventListener("pointerup",()=>{let z=K?.id;K=null,je&&z&&(s.click(),ae(z))}),h.addEventListener("pointercancel",()=>K=null);function ne(){if(je)return _();if(!(ge||a())){if(I==="gallery"){L.wake();return}j&&!Z&&(Z=requestAnimationFrame(be))}}function be(z){if(Z=0,I!=="detail"||a()||ge||je)return;!Ue&&!Ce&&ze&&_e===1&&!document.hidden?(me=z-ze>38?me+1:0,me===4&&Ie!=="ultra"&&(b.reduceSamples(),Ue=!0)):me=0;let q=pe((z-Q)/1e3,.001,.14);Q=z;let xe=p.matches?1:ue(z-Se,0,460),Re=ie<1&&G>=1||ie>2&&G<=2||ie>=.54&&ie<1&&G<.54||ie<=3.05&&ie>2.73&&G>3.05,O=U?38:Re?5.6:ie>1.92&&ie<3.1?5:ie>=3?6.4:11,Te=ie;ie=p.matches||Math.abs(G-ie)<.001?G:ye(ie,G,1-Math.exp(-O*q)),(Math.floor(Te)!==Math.floor(ie)||[3.43,3.685,3.94].some(tt=>Te<tt!=ie<tt))&&s.click(),i.report(ie);let Ye=d.aspect,nt=ue(ie,6.1,7);b.update(d,1,1,ne,1,0,ye(io(Ye),gc(Ye,nt),xe),xe*(.012+.046*nt)),te.before(z),x.update(1,z,0,0,!0);let We=Ke(ie,z,q,xe);if(Me&&Ae.shot)try{oe??=ud(u,y,d,b),oe.paint(Ae.shot)}catch(tt){console.warn("Printer cache unavailable",tt),Ce=!0,Ue=!1,Pe(),Ke(ie,z,q,xe),b.compose(u,d,y)}else oe?.hide(),b.compose(u,d,y);window.landCabinet(),ze=_e===1&&(ie!==G||We)?z:0,(ie!==G||xe<1||We||z<ee)&&ne()}function D(z){I==="gallery"&&L.exchange(z)}function re(z){G=pe(z,0,7),ne()}function P(z){if(a()||ge||!j)return;let q=x.keys[z];if(q&&(q.pressed=performance.now(),ee=q.pressed+320,ne()),s.click(),_e>.5&&z===5)return i.navigate("gallery");if(_e>.5&&z===9)return i.upload();if(_e>.5&&z===2)return i.navigate("files");if(_e>.5&&Ae&&z>=30&&z<34)return re(Ae.seekSpool(z,ie));if(_e>.5&&z===4)return i.download();if(_e>.5&&z===3&&G>=6.98)return re(1);if(z===7)return i.navigate("about");if(I==="gallery"){if(z===5)return i.navigate("all");if(z===6)return i.navigate("about");if(z===4)return i.download();if(z===2)return i.openFrame();D((o()+(z===1?-1:1)+15)%15);return}if(i.photoMode()){let[xe,Re,O]=i.crop();if(z===1||z===3)return i.setCrop(xe+(z===1?-.15:.15),Re,O);if(z===2||z===9)return i.upload();if(z===4||z===5)return i.navigate("color");if(z===8)return i.clearPhoto()}if(z===5){te.pull(),G<.57?i.navigate("gallery"):re(G>=6.48?5:G>=2.35?1:0);return}if(z===8)return i.addInk();if(z===6){te.dispense(),i.download(),ne();return}if(z>=10){te.finishChange(),te.choose(z);return}if(z===2&&ie>=6.48)return i.download();if(z===2)return i.navigate(te.drawer?"photo":"files");if(z===4){if(ie>=6.48)return i.navigate("gallery");re(te.drawer?1:_e>.5?3.06:ie<2.35?3:7);return}if(te.drawer)te.spin(Math.round(te.choice)+(z===1?-1:1));else{let xe=[0,1,...t[R].levels.map((Re,O)=>1+(O+1)/r(R).length),2,2.1,2.17,2.47,2.71,2.83,3.06,3.43,3.69,4,4.48,5,5.52,6,7];re(z===1?xe.findLast(Re=>Re<G-.015)??0:xe.find(Re=>Re>G+.015)??7)}}i.action=P;async function se(z){let q=performance.now();for(;N===z;){let xe=await new Promise(requestAnimationFrame);if(N!==z)return;let Re=1-ue(xe-q,0,340),O=d.aspect,Te=ue(ie,6.1,7);if(b.update(d,1,1,ne,1,0,ye(io(O),gc(O,Te),Re),Re*(.012+.046*Te)),te.before(xe),x.update(1,xe,0,0,!0),Ke(ie*Re,xe,.016,Re),b.compose(u,d,y),!Re)break}}async function le(z,q,xe){he(),Pe();let Re=++N;cancelAnimationFrame(Z),Z=0,U=null,ge=!0,te.finishChange(),x.stop(),L.stop(),x.heightLimit.value=999;try{let O=!I&&z==="gallery"&&!a()&&!i.overview(),Te=O?null:await S(q);if(Re!==N||I==="detail"&&xe==="detail"&&z==="gallery"&&q===R&&!p.matches&&(await se(Re),Re!==N)||(He(),H(),R=q,t.forEach((Ye,nt)=>x.recolor(nt,r(nt))),O||x.show(q),x.tint(0),x.disc.visible=!O,te.gallery(),z==="detail"&&I==="gallery"&&xe==="gallery"&&(L.start(q,!0,!0),await L.leave(),Re!==N)))return;if(I=z,j=!0,ge=!1,I==="gallery"){if(!O&&(await L.load(q),Re!==N))return;i.restoreCaption(),L.start(q,xe!=="detail",!xe||xe==="gallery"),a()&&k(),i.overview()&&L.arrange(!0,q);let Ye=t.map((We,tt)=>(q+(tt%2?(tt+1)/2:-tt/2)+15)%15);{let We=[q,(q+1)%15,(q+2)%15,(q+3)%15,(q+5)%15,(q+6)%15];Ye.splice(0,15,...new Set([...We,...Ye]))}async function nt(){for(;Ye.length&&Re===N;){let We=Ye.shift();try{await L.load(We)}catch(tt){if(O&&We===q&&Re===N)throw tt}}}await Promise.all([nt(),nt(),nt()]);return}ie=G=i.position(),te.set(q,Te),Q=performance.now(),Se=Q,await te.backing,Re===N&&(a()?k():ne())}catch(O){console.error(O),i.fail()}}function fe(){let z=je;if(he(),z&&I==="detail"&&l()==="detail"&&R===o()){t.forEach((q,xe)=>x.recolor(xe,r(xe))),ie=G=i.position(),Q=performance.now(),Se=Q-500,S(R).then(q=>{!je&&I==="detail"&&(te.set(R,q),ne())});return}if(z){le(l(),o(),"");return}t.forEach((q,xe)=>x.recolor(xe,r(xe))),x.translate(i.lang()),ne()}h.onpointerleave=()=>te.hover(-1),h.onpointerdown=z=>{if(te.hover(-1),U||z.button!==0||I!=="detail"||a()||ge)return;let q=x.keys.slice(1).map(Re=>[Re.id,Re.hit,Re.id===2?.31:.222,.191]),xe=ke([...q,...te.hitList()],z.clientX,z.clientY);U={pointer:z.pointerId,x:z.clientX,y:z.clientY,id:xe,crop:i.crop(),start:ie,spin:te.choice,angle:te.angle},h.setPointerCapture(z.pointerId),G=ie,xe===5&&_e<.5&&te.pull(),x.keys[xe]&&xe&&(x.keys[xe].held=!0,ne())},h.onpointermove=z=>{let q=U;if(!q&&z.pointerType==="mouse"&&I==="detail"&&!ge&&!je){let O=ke(te.hitList(),z.clientX,z.clientY);h.style.cursor=O?"pointer":"grab",te.hover(O>=100?O-100:-1)}if(!q||z.pointerId!==q.pointer)return;let xe=z.clientX-q.x,Re=q.y-z.clientY;if(!q.axis&&Math.hypot(xe,Re)>6&&(q.axis=Math.abs(xe)>Math.abs(Re)?"x":"y"),!!q.axis){if(x.keys[q.id]&&(x.keys[q.id].held=!1),i.photoMode()){let[O,Te,Ye]=q.crop;return i.setCrop(O,Te-xe/95,Ye+Re/95)}q.axis==="y"&&q.id===5&&_e<.5||(q.axis==="y"?re(q.start+Re/pe(innerHeight*.29,128,270)):te.drawer&&q.id>=100?te.spin(q.spin-xe/Math.min(102,innerWidth*.14)):te.turn(q.angle+xe*.009))}};function ve(z){if(!U||z.pointerId!==U.pointer)return;let q=U;U=null,x.keys[q.id]&&(x.keys[q.id].held=!1),(!q.axis||q.id===5&&_e<.5)&&q.id&&z.type==="pointerup"&&P(q.id),q.axis==="x"&&(te.spin(Math.round(te.choice)),te.turn(0)),q.axis==="y"&&Math.abs(Math.round(G)-G)<.065&&re(Math.round(G)),ne()}return h.onpointerup=h.onpointercancel=h.onlostpointercapture=ve,h.addEventListener("wheel",z=>{if(!(z.ctrlKey||a()||I!=="detail")){if(z.preventDefault(),i.photoMode()){let[q,xe,Re]=i.crop();return i.setCrop(q-z.deltaY*.002,xe,Re)}if(te.hover(-1),te.drawer&&Math.abs(z.deltaX)>Math.abs(z.deltaY)){te.spin(te.choice+z.deltaX/92);return}re(G+pe(z.deltaY*(z.deltaMode===1?17:z.deltaMode===2?innerHeight:1)/pe(innerHeight*.57,320,610),-.32,.32))}},{passive:!1}),window.addEventListener("resize",()=>{Pe(),H(),ne()}),h.addEventListener("webglcontextlost",i.fail),l()==="gallery"&&!a()&&!i.overview()?S(R).catch(()=>{}):(await S(R),x.show(R)),H(),{refreshInks:te.refreshInks,read:k,retractPaper:B,refreshPaper:_,isReading:()=>je,place:le,action:P,resume:fe,arrange:L.arrange,get columns(){return L.columns},resetView(){G=ie=0,te.turn(0),ne()},translate:x.translate,paint:_,light(z){b.invalidate?.(),C.color.set(z),ne()},photos(z){E.forEach((q,xe)=>{q.image=z[xe],q.needsUpdate=!0}),ne()}}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
