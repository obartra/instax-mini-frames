(()=>{var qu=0,ih=1,Yu=2;var Ho=1,Zu=2,qr=3,Us=0,Wn=1,$n=2,or=0,Yr=1,li=2,sh=3,rh=4,Ju=5;var ar=100,$u=101,Ku=102,Qu=103,ju=104,ef=200,tf=201,nf=202,sf=203,oh=204,ah=205,rf=206,of=207,af=208,lf=209,cf=210,hf=211,uf=212,ff=213,df=214,Oa=0,Ba=1,za=2,Pr=3,ka=4,Ga=5,Va=6,Ha=7,lh=0,pf=1,mf=2,zi=0,ch=1,hh=2,uh=3,fh=4,dh=5,ph=6,mh=7;var gh=300,lr=301,Zr=302,Fs=303,_l=304,Wa=1e3,Fi=1001,Xa=1002,Tn=1003,gf=1004;var Wo=1005;var Vn=1006,vl=1007;var ci=1008;var Kn=1009,xh=1010,_h=1011,Jr=1012,yl=1013,Ai=1014,Ei=1015,hi=1016,Ml=1017,Sl=1018,cr=1020,vh=35902,yh=35899,Mh=1021,Sh=1022,ui=1023,ns=1026,ls=1027,bh=1028,bl=1029,Os=1030,wl=1031;var Tl=1033,Xo=33776,qo=33777,Yo=33778,Zo=33779,Al=35840,El=35841,Cl=35842,Rl=35843,Pl=36196,Il=37492,Ll=37496,Dl=37488,Nl=37489,Jo=37490,Ul=37491,Fl=37808,Ol=37809,Bl=37810,zl=37811,kl=37812,Gl=37813,Vl=37814,Hl=37815,Wl=37816,Xl=37817,ql=37818,Yl=37819,Zl=37820,Jl=37821,$l=36492,Kl=36494,Ql=36495,jl=36283,ec=36284,$o=36285,tc=36286;var xo=2300,qa=2301,Na=2302,Xc=2303,qc=2400,Yc=2401,Zc=2402;var xf=3200;var nc=0,_f=1,cs="",Jt="srgb",_o="srgb-linear",vo="linear",Ot="srgb";var Ua=7680;var vf=519,yf=512,Mf=513,Sf=514,wh=515,bf=516,wf=517,Th=518,Ah=519,Eh=35044,Ko=35048;var Ch="300 es",gi=2e3,Ir=2001;function $d(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Kd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tf(){let i=Lr("canvas");return i.style.display="block",i}var lu={},Dr=null;function yo(...i){let e="THREE."+i.shift();Dr?Dr("log",e,...i):console.log(e,...i)}function Af(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function at(...i){i=Af(i);let e="THREE."+i.shift();if(Dr)Dr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function pt(...i){i=Af(i);let e="THREE."+i.shift();if(Dr)Dr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ks(...i){let e=i.join(" ");e in lu||(lu[e]=!0,at(...i))}function Ef(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Cf={[Oa]:Oa,[za]:Va,[ka]:ka,[Pr]:Ga,[Ba]:Ba,[Va]:za,[Ha]:Ha,[Ga]:Pr},Bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cu=1234567,fo=Math.PI/180,Nr=180/Math.PI;function hs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function yt(i,e,t){return Math.max(e,Math.min(t,i))}function Rh(i,e){return(i%e+e)%e}function Qd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function jd(i,e,t){return i!==e?(t-i)/(e-i):0}function po(i,e,t){return(1-t)*i+t*e}function ep(i,e,t,n){return po(i,e,1-Math.exp(-t*n))}function tp(i,e=1){return e-Math.abs(Rh(i,e*2)-e)}function np(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ip(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function sp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function rp(i,e){return i+Math.random()*(e-i)}function op(i){return i*(.5-Math.random())}function ap(i){i!==void 0&&(cu=i);let e=cu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function lp(i){return i*fo}function cp(i){return i*Nr}function hp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function up(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ph(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fp(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),p=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*p,a*c);break;case"YZY":i.set(l*p,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*p,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:at("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ic(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ih(i,e){if(e.constructor===Float32Array)return i;let t=ic(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Lh(i,e){if(e.constructor===Float32Array)return i;let t=ic(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var tn={DEG2RAD:fo,RAD2DEG:Nr,generateUUID:hs,clamp:yt,euclideanModulo:Rh,mapLinear:Qd,inverseLerp:jd,lerp:po,damp:ep,pingpong:tp,smoothstep:np,smootherstep:ip,randInt:sp,randFloat:rp,randFloatSpread:op,seededRandom:ap,degToRad:lp,radToDeg:cp,isPowerOfTwo:hp,ceilPowerOfTwo:up,floorPowerOfTwo:Ph,setQuaternionFromProperEuler:fp,normalize:Lh,denormalize:Ih},De=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],p=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(u!==v||l!==p||c!==f||h!==g){let m=l*p+c*f+h*g+u*v;m<0&&(p=-p,f=-f,g=-g,v=-v,m=-m);let d=1-a;if(m<.9995){let y=Math.acos(m),b=Math.sin(y);d=Math.sin(d*y)/b,a=Math.sin(a*y)/b,l=l*d+p*a,c=c*d+f*a,h=h*d+g*a,u=u*d+v*a}else{l=l*d+p*a,c=c*d+f*a,h=h*d+g*a,u=u*d+v*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],p=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*p,e[t+1]=l*g+h*p+c*u-a*f,e[t+2]=c*g+h*f+a*p-l*u,e[t+3]=h*g-a*u-l*p-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),p=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u-p*f*g;break;case"YXZ":this._x=p*h*u+c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u+p*f*g;break;case"ZXY":this._x=p*h*u-c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u-p*f*g;break;case"ZYX":this._x=p*h*u-c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u+p*f*g;break;case"YZX":this._x=p*h*u+c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u-p*f*g;break;case"XZY":this._x=p*h*u-c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u+p*f*g;break;default:at("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],p=n+a+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Mc.copy(this).projectOnVector(e),this.sub(Mc)}reflect(e){return this.sub(Mc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mc=new V,hu=new Jn,xt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],f=n[5],g=n[8],v=s[0],m=s[3],d=s[6],y=s[1],b=s[4],M=s[7],C=s[2],E=s[5],x=s[8];return r[0]=o*v+a*y+l*C,r[3]=o*m+a*b+l*E,r[6]=o*d+a*M+l*x,r[1]=c*v+h*y+u*C,r[4]=c*m+h*b+u*E,r[7]=c*d+h*M+u*x,r[2]=p*v+f*y+g*C,r[5]=p*m+f*b+g*E,r[8]=p*d+f*M+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,p=a*l-h*r,f=c*r-o*l,g=t*u+n*p+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=p*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ks("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sc.makeScale(e,t)),this}rotate(e){return Ks("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sc.makeRotation(-e)),this}translate(e,t){return Ks("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sc=new xt,uu=new xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fu=new xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dp(){let i={enabled:!0,workingColorSpace:_o,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ot&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ot&&(s.r=Rr(s.r),s.g=Rr(s.g),s.b=Rr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cs?vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_o]:{primaries:e,whitePoint:n,transfer:vo,toXYZ:uu,fromXYZ:fu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:n,transfer:Ot,toXYZ:uu,fromXYZ:fu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),i}var Pt=dp();function ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var mr,Ya=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mr===void 0&&(mr=Lr("canvas")),mr.width=e.width,mr.height=e.height;let s=mr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Lr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ts(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ts(t[n]/255)*255):t[n]=ts(t[n]);return{data:t,width:e.width,height:e.height}}else return at("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pp=0,Ur=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(bc(s[o].image)):r.push(bc(s[o]))}else r=bc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function bc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ya.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(at("Texture: Unable to serialize Texture."),{})}var mp=0,wc=new V,Fn=class i extends Bi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Fi,s=Fi,r=Vn,o=ci,a=ui,l=Kn,c=i.DEFAULT_ANISOTROPY,h=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=hs(),this.name="",this.source=new Ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wc).x}get height(){return this.source.getSize(wc).y}get depth(){return this.source.getSize(wc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){at(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){at(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wa:e.x=e.x-Math.floor(e.x);break;case Fi:e.x=e.x<0?0:1;break;case Xa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wa:e.y=e.y-Math.floor(e.y);break;case Fi:e.y=e.y<0?0:1;break;case Xa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=gh;Fn.DEFAULT_ANISOTROPY=1;var Ht=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],g=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,M=(f+1)/2,C=(d+1)/2,E=(h+p)/4,x=(u+v)/4,A=(g+m)/4;return b>M&&b>C?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=E/n,r=x/n):M>C?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=A/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=x/r,s=A/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-v)/y,this.z=(p-h)/y,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Za=class extends Bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Fn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ur(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends Za{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Mo=class extends Fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ja=class extends Fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var qt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,u,p,f,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,p,f,g,v,m)}set(e,t,n,s,r,o,a,l,c,h,u,p,f,g,v,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=p,d[3]=f,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/gr.setFromMatrixColumn(e,0).length(),r=1/gr.setFromMatrixColumn(e,1).length(),o=1/gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let p=o*h,f=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=p-v*c,t[9]=-a*l,t[2]=v-p*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*h,f=l*u,g=c*h,v=c*u;t[0]=p+v*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=v+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*h,f=l*u,g=c*h,v=c*u;t[0]=p-v*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=v-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*h,f=o*u,g=a*h,v=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=p*c+v,t[1]=l*u,t[5]=v*c+p,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=v-p*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=p-v*u}else if(e.order==="XZY"){let p=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=p*u+v,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=v*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gp,e,xp)}lookAt(e,t,n){let s=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),xs.crossVectors(n,ni),xs.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),xs.crossVectors(n,ni)),xs.normalize(),ha.crossVectors(ni,xs),s[0]=xs.x,s[4]=ha.x,s[8]=ni.x,s[1]=xs.y,s[5]=ha.y,s[9]=ni.y,s[2]=xs.z,s[6]=ha.z,s[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],f=n[13],g=n[2],v=n[6],m=n[10],d=n[14],y=n[3],b=n[7],M=n[11],C=n[15],E=s[0],x=s[4],A=s[8],I=s[12],P=s[1],R=s[5],D=s[9],H=s[13],S=s[2],k=s[6],N=s[10],G=s[14],ee=s[3],B=s[7],$=s[11],te=s[15];return r[0]=o*E+a*P+l*S+c*ee,r[4]=o*x+a*R+l*k+c*B,r[8]=o*A+a*D+l*N+c*$,r[12]=o*I+a*H+l*G+c*te,r[1]=h*E+u*P+p*S+f*ee,r[5]=h*x+u*R+p*k+f*B,r[9]=h*A+u*D+p*N+f*$,r[13]=h*I+u*H+p*G+f*te,r[2]=g*E+v*P+m*S+d*ee,r[6]=g*x+v*R+m*k+d*B,r[10]=g*A+v*D+m*N+d*$,r[14]=g*I+v*H+m*G+d*te,r[3]=y*E+b*P+M*S+C*ee,r[7]=y*x+b*R+M*k+C*B,r[11]=y*A+b*D+M*N+C*$,r[15]=y*I+b*H+M*G+C*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],p=e[10],f=e[14],g=e[3],v=e[7],m=e[11],d=e[15],y=l*f-c*p,b=a*f-c*u,M=a*p-l*u,C=o*f-c*h,E=o*p-l*h,x=o*u-a*h;return t*(v*y-m*b+d*M)-n*(g*y-m*C+d*E)+s*(g*b-v*C+d*x)-r*(g*M-v*E+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],p=e[10],f=e[11],g=e[12],v=e[13],m=e[14],d=e[15],y=t*a-n*o,b=t*l-s*o,M=t*c-r*o,C=n*l-s*a,E=n*c-r*a,x=s*c-r*l,A=h*v-u*g,I=h*m-p*g,P=h*d-f*g,R=u*m-p*v,D=u*d-f*v,H=p*d-f*m,S=y*H-b*D+M*R+C*P-E*I+x*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/S;return e[0]=(a*H-l*D+c*R)*k,e[1]=(s*D-n*H-r*R)*k,e[2]=(v*x-m*E+d*C)*k,e[3]=(p*E-u*x-f*C)*k,e[4]=(l*P-o*H-c*I)*k,e[5]=(t*H-s*P+r*I)*k,e[6]=(m*M-g*x-d*b)*k,e[7]=(h*x-p*M+f*b)*k,e[8]=(o*D-a*P+c*A)*k,e[9]=(n*P-t*D-r*A)*k,e[10]=(g*E-v*M+d*y)*k,e[11]=(u*M-h*E-f*y)*k,e[12]=(a*I-o*R-l*A)*k,e[13]=(t*R-n*I+s*A)*k,e[14]=(v*b-g*C-m*y)*k,e[15]=(h*C-u*b+p*y)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,p=r*c,f=r*h,g=r*u,v=o*h,m=o*u,d=a*u,y=l*c,b=l*h,M=l*u,C=n.x,E=n.y,x=n.z;return s[0]=(1-(v+d))*C,s[1]=(f+M)*C,s[2]=(g-b)*C,s[3]=0,s[4]=(f-M)*E,s[5]=(1-(p+d))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(g+b)*x,s[9]=(m-y)*x,s[10]=(1-(p+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=gr.set(s[0],s[1],s[2]).length(),a=gr.set(s[4],s[5],s[6]).length(),l=gr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Mi.copy(this);let c=1/o,h=1/a,u=1/l;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=h,Mi.elements[5]*=h,Mi.elements[6]*=h,Mi.elements[8]*=u,Mi.elements[9]*=u,Mi.elements[10]*=u,t.setFromRotationMatrix(Mi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=gi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),p=(t+e)/(t-e),f=(n+s)/(n-s),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===gi)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Ir)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=gi,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),p=-(t+e)/(t-e),f=-(n+s)/(n-s),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===gi)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===Ir)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gr=new V,Mi=new qt,gp=new V(0,0,0),xp=new V(1,1,1),xs=new V,ha=new V,ni=new V,du=new qt,pu=new Jn,wi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(yt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:at("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return du.makeRotationFromQuaternion(e),this.setFromRotationMatrix(du,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pu.setFromEuler(this),this.setFromQuaternion(pu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wi.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_p=0,mu=new V,xr=new Jn,Ji=new qt,ua=new V,oo=new V,vp=new V,yp=new Jn,gu=new V(1,0,0),xu=new V(0,1,0),_u=new V(0,0,1),vu={type:"added"},Mp={type:"removed"},_r={type:"childadded",child:null},Tc={type:"childremoved",child:null},Pn=class i extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new wi,n=new Jn,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qt},normalMatrix:{value:new xt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(gu,e)}rotateY(e){return this.rotateOnAxis(xu,e)}rotateZ(e){return this.rotateOnAxis(_u,e)}translateOnAxis(e,t){return mu.copy(e).applyQuaternion(this.quaternion),this.position.add(mu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gu,e)}translateY(e){return this.translateOnAxis(xu,e)}translateZ(e){return this.translateOnAxis(_u,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ua.copy(e):ua.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(oo,ua,this.up):Ji.lookAt(ua,oo,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),xr.setFromRotationMatrix(Ji),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vu),_r.child=e,this.dispatchEvent(_r),_r.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mp),Tc.child=e,this.dispatchEvent(Tc),Tc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vu),_r.child=e,this.dispatchEvent(_r),_r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,e,vp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,yp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),p=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Pn.DEFAULT_UP=new V(0,1,0);Pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var on=class extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sp={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new on,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new on,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new on,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&p>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new on;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_s={h:0,s:0,l:0},fa={h:0,s:0,l:0};function Ac(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var st=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Pt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Pt.workingColorSpace){if(e=Rh(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ac(o,r,e+1/3),this.g=Ac(o,r,e),this.b=Ac(o,r,e-1/3)}return Pt.colorSpaceToWorking(this,s),this}setStyle(e,t=Jt){function n(r){r!==void 0&&parseFloat(r)<1&&at("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:at("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);at("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let n=Rf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):at("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}copyLinearToSRGB(e){return this.r=Rr(e.r),this.g=Rr(e.g),this.b=Rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return Pt.workingToColorSpace(Nn.copy(this),e),Math.round(yt(Nn.r*255,0,255))*65536+Math.round(yt(Nn.g*255,0,255))*256+Math.round(yt(Nn.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.workingToColorSpace(Nn.copy(this),t);let n=Nn.r,s=Nn.g,r=Nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Pt.workingColorSpace){return Pt.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=Jt){Pt.workingToColorSpace(Nn.copy(this),e);let t=Nn.r,n=Nn.g,s=Nn.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(_s),this.setHSL(_s.h+e,_s.s+t,_s.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_s),e.getHSL(fa);let n=po(_s.h,fa.h,t),s=po(_s.s,fa.s,t),r=po(_s.l,fa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new st;st.NAMES=Rf;var si=class extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Si=new V,$i=new V,Ec=new V,Ki=new V,vr=new V,yr=new V,yu=new V,Cc=new V,Rc=new V,Pc=new V,Ic=new Ht,Lc=new Ht,Dc=new Ht,Ss=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Si.subVectors(e,t),s.cross(Si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Si.subVectors(s,t),$i.subVectors(n,t),Ec.subVectors(e,t);let o=Si.dot(Si),a=Si.dot($i),l=Si.dot(Ec),c=$i.dot($i),h=$i.dot(Ec),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,f=(c*l-a*h)*p,g=(o*h-a*l)*p;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ki.x),l.addScaledVector(o,Ki.y),l.addScaledVector(a,Ki.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ic.setScalar(0),Lc.setScalar(0),Dc.setScalar(0),Ic.fromBufferAttribute(e,t),Lc.fromBufferAttribute(e,n),Dc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ic,r.x),o.addScaledVector(Lc,r.y),o.addScaledVector(Dc,r.z),o}static isFrontFacing(e,t,n,s){return Si.subVectors(n,t),$i.subVectors(e,t),Si.cross($i).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),Si.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;vr.subVectors(s,n),yr.subVectors(r,n),Cc.subVectors(e,n);let l=vr.dot(Cc),c=yr.dot(Cc);if(l<=0&&c<=0)return t.copy(n);Rc.subVectors(e,s);let h=vr.dot(Rc),u=yr.dot(Rc);if(h>=0&&u<=h)return t.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(vr,o);Pc.subVectors(e,r);let f=vr.dot(Pc),g=yr.dot(Pc);if(g>=0&&f<=g)return t.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(yr,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return yu.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(yu,a);let d=1/(m+v+p);return o=v*d,a=p*d,t.copy(n).addScaledVector(vr,o).addScaledVector(yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bs=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,bi):bi.fromBufferAttribute(r,o),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),da.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),da.copy(n.boundingBox)),da.applyMatrix4(e.matrixWorld),this.union(da)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ao),pa.subVectors(this.max,ao),Mr.subVectors(e.a,ao),Sr.subVectors(e.b,ao),br.subVectors(e.c,ao),vs.subVectors(Sr,Mr),ys.subVectors(br,Sr),Ys.subVectors(Mr,br);let t=[0,-vs.z,vs.y,0,-ys.z,ys.y,0,-Ys.z,Ys.y,vs.z,0,-vs.x,ys.z,0,-ys.x,Ys.z,0,-Ys.x,-vs.y,vs.x,0,-ys.y,ys.x,0,-Ys.y,Ys.x,0];return!Nc(t,Mr,Sr,br,pa)||(t=[1,0,0,0,1,0,0,0,1],!Nc(t,Mr,Sr,br,pa))?!1:(ma.crossVectors(vs,ys),t=[ma.x,ma.y,ma.z],Nc(t,Mr,Sr,br,pa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qi=[new V,new V,new V,new V,new V,new V,new V,new V],bi=new V,da=new bs,Mr=new V,Sr=new V,br=new V,vs=new V,ys=new V,Ys=new V,ao=new V,pa=new V,ma=new V,Zs=new V;function Nc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Zs.fromArray(i,r);let a=s.x*Math.abs(Zs.x)+s.y*Math.abs(Zs.y)+s.z*Math.abs(Zs.z),l=e.dot(Zs),c=t.dot(Zs),h=n.dot(Zs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var es=bp();function bp(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function wp(i){Math.abs(i)>65504&&at("DataUtils.toHalfFloat(): Value out of range."),i=yt(i,-65504,65504),es.floatView[0]=i;let e=es.uint32View[0],t=e>>23&511;return es.baseTable[t]+((e&8388607)>>es.shiftTable[t])}function Tp(i){let e=i>>10;return es.uint32View[0]=es.mantissaTable[es.offsetTable[e]+(i&1023)]+es.exponentTable[e],es.floatView[0]}var So=class{static toHalfFloat(e){return wp(e)}static fromHalfFloat(e){return Tp(e)}},pn=new V,ga=new De,Ap=0,Yt=class extends Bi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ap++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Eh,this.updateRanges=[],this.gpuType=Ei,this.version=0,this._normalizationScale=e!==void 0?ic(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ga.fromBufferAttribute(this,t),ga.applyMatrix3(e),this.setXY(t,ga.x,ga.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ih(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Lh(e,this.array)}};var bo=class extends Yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wo=class extends Yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ct=class extends Yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ep=new bs,lo=new V,Uc=new V,Qs=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ep.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lo.subVectors(e,this.center);let t=lo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(lo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lo.copy(e.center).add(Uc)),this.expandByPoint(lo.copy(e.center).sub(Uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Cp=0,mi=new qt,Fc=new Pn,wr=new V,ii=new bs,co=new bs,wn=new V,Ut=class i extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($d(e)?wo:bo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mi.makeRotationFromQuaternion(e),this.applyMatrix4(mi),this}rotateX(e){return mi.makeRotationX(e),this.applyMatrix4(mi),this}rotateY(e){return mi.makeRotationY(e),this.applyMatrix4(mi),this}rotateZ(e){return mi.makeRotationZ(e),this.applyMatrix4(mi),this}translate(e,t,n){return mi.makeTranslation(e,t,n),this.applyMatrix4(mi),this}scale(e,t,n){return mi.makeScale(e,t,n),this.applyMatrix4(mi),this}lookAt(e){return Fc.lookAt(e),Fc.updateMatrix(),this.applyMatrix4(Fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ct(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&at("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];co.setFromBufferAttribute(a),this.morphTargetsRelative?(wn.addVectors(ii.min,co.min),ii.expandByPoint(wn),wn.addVectors(ii.max,co.max),ii.expandByPoint(wn)):(ii.expandByPoint(co.min),ii.expandByPoint(co.max))}ii.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)wn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(wn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)wn.fromBufferAttribute(a,c),l&&(wr.fromBufferAttribute(e,c),wn.add(wr)),s=Math.max(s,n.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Yt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new V,l[I]=new V;let h=new V,u=new V,p=new V,f=new De,g=new De,v=new De,m=new V,d=new V;function y(I,P,R){c[I]=c[P]=c[R]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,P),p.fromBufferAttribute(n,R),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,P),v.fromBufferAttribute(r,R),u.sub(h),p.sub(h),g.sub(f),v.sub(f);let D=1/(g.x*v.y-v.x*g.y);isFinite(D)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(p,-g.y).multiplyScalar(D),d.copy(p).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(D),a[I].add(m),a[P].add(m),a[R].add(m),l[I].add(d),l[P].add(d),l[R].add(d))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,P=b.length;I<P;++I){let R=b[I],D=R.start,H=R.count;for(let S=D,k=D+H;S<k;S+=3)y(e.getX(S+0),e.getX(S+1),e.getX(S+2))}let M=new V,C=new V,E=new V,x=new V;function A(I){E.fromBufferAttribute(s,I),x.copy(E);let P=a[I];M.copy(P),M.sub(E.multiplyScalar(E.dot(P))).normalize(),C.crossVectors(x,P);let D=C.dot(l[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,D)}for(let I=0,P=n.count;I<P;++I)c[I]&&A(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,u=new V;if(e)for(let p=0,f=e.count;p<f;p+=3){let g=e.getX(p+0),v=e.getX(p+1),m=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,f=t.count;p<f;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let d=0;d<h;d++)p[g++]=c[f++]}return new Yt(p,h,u)}if(this.index===null)return at("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],f=e(p,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},js=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Eh,this.updateRanges=[],this.version=0,this.uuid=hs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Mu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Mu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Mu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=hs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var kn=new V,ws=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ic(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.applyMatrix4(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.applyNormalMatrix(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.transformDirection(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){yo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){yo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ih(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Lh(e,this.data.array)}},Oc=new V,Rp=new V,Pp=new xt,Gn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Oc.subVectors(n,t).cross(Rp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Oc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Pp.getNormalMatrix(e),s=this.coplanarPoint(Oc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ip=0,is=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=Yr,this.side=Us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oh,this.blendDst=ah,this.blendEquation=ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ua,this.stencilZFail=Ua,this.stencilZPass=Ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){at(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){at(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new st().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Gn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new De().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new De().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ji=new V,Bc=new V,xa=new V,_a=new V,Br=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,t),ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Bc.copy(e).add(t).multiplyScalar(.5),xa.copy(t).sub(e).normalize(),_a.copy(this.origin).sub(Bc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(xa),a=_a.dot(this.direction),l=-_a.dot(xa),c=_a.lengthSq(),h=Math.abs(1-o*o),u,p,f,g;if(h>0)if(u=o*l-a,p=o*a-l,g=r*h,u>=0)if(p>=-g)if(p<=g){let v=1/h;u*=v,p*=v,f=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p<=-g?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c):p<=g?(u=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Bc).addScaledVector(xa,p),f}intersectSphere(e,t){if(e.radius<0)return null;ji.subVectors(e.center,this.origin);let n=ji.dot(this.direction),s=ji.dot(ji)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-p.z)*u,l=(e.max.z-p.z)*u):(a=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,p=e.y-o.y,f=e.z-o.z,g=t.x-o.x,v=t.y-o.y,m=t.z-o.z,d=n.x-o.x,y=n.y-o.y,b=n.z-o.z,M=Math.abs(l),C=Math.abs(c),E=Math.abs(h),x,A,I,P,R,D,H,S,k,N,G,ee;if(M>=C&&M>=E?(I=l,D=u,k=g,ee=d,l>=0?(x=c,A=h,P=p,R=f,H=v,S=m,N=y,G=b):(x=h,A=c,P=f,R=p,H=m,S=v,N=b,G=y)):C>=E?(I=c,D=p,k=v,ee=y,c>=0?(x=h,A=l,P=f,R=u,H=m,S=g,N=b,G=d):(x=l,A=h,P=u,R=f,H=g,S=m,N=d,G=b)):(I=h,D=f,k=m,ee=b,h>=0?(x=l,A=c,P=u,R=p,H=g,S=v,N=d,G=y):(x=c,A=l,P=p,R=u,H=v,S=g,N=y,G=d)),I===0)return null;let B=x/I,$=A/I,te=1/I,me=P-B*D,we=R-$*D,Q=H-B*k,pe=S-$*k,ye=N-B*ee,he=G-$*ee,ne=ye*pe-he*Q,Pe=me*he-we*ye,Ee=Q*we-pe*me;if(s){if(ne<0||Pe<0||Ee<0)return null}else if((ne<0||Pe<0||Ee<0)&&(ne>0||Pe>0||Ee>0))return null;let xe=ne+Pe+Ee;if(xe===0)return null;let de=te*(ne*D+Pe*k+Ee*ee);return(xe>0?de<0:de>0)?null:this.at(de/xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mn=class extends is{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Su=new qt,Js=new Br,va=new Qs,bu=new V,ya=new V,Ma=new V,Sa=new V,zc=new V,ba=new V,wu=new V,wa=new V,vt=class extends Pn{constructor(e=new Ut,t=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ba.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(zc.fromBufferAttribute(u,e),o?ba.addScaledVector(zc,h):ba.addScaledVector(zc.sub(t),h))}t.add(ba)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(r),Js.copy(e.ray).recast(e.near),!(va.containsPoint(Js.origin)===!1&&(Js.intersectSphere(va,bu)===null||Js.origin.distanceToSquared(bu)>(e.far-e.near)**2))&&(Su.copy(r).invert(),Js.copy(e.ray).applyMatrix4(Su),!(n.boundingBox!==null&&Js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Js)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){let m=p[g],d=o[m.materialIndex],y=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,C=b;M<C;M+=3){let E=a.getX(M),x=a.getX(M+1),A=a.getX(M+2);s=Ta(this,d,e,n,c,h,u,E,x,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,d=v;m<d;m+=3){let y=a.getX(m),b=a.getX(m+1),M=a.getX(m+2);s=Ta(this,o,e,n,c,h,u,y,b,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){let m=p[g],d=o[m.materialIndex],y=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,C=b;M<C;M+=3){let E=M,x=M+1,A=M+2;s=Ta(this,d,e,n,c,h,u,E,x,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,d=v;m<d;m+=3){let y=m,b=m+1,M=m+2;s=Ta(this,o,e,n,c,h,u,y,b,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Lp(i,e,t,n,s,r,o,a){let l;if(e.side===Wn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Us,a),l===null)return null;wa.copy(a),wa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(wa);return c<t.near||c>t.far?null:{distance:c,point:wa.clone(),object:i}}function Ta(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,ya),i.getVertexPosition(l,Ma),i.getVertexPosition(c,Sa);let h=Lp(i,e,t,n,ya,Ma,Sa,wu);if(h){let u=new V;Ss.getBarycoord(wu,ya,Ma,Sa,u),s&&(h.uv=Ss.getInterpolatedAttribute(s,a,l,c,u,new De)),r&&(h.uv1=Ss.getInterpolatedAttribute(r,a,l,c,u,new De)),o&&(h.normal=Ss.getInterpolatedAttribute(o,a,l,c,u,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new V,materialIndex:0};Ss.getNormal(ya,Ma,Sa,p.normal),h.face=p,h.barycoord=u}return h}var zr=class extends Fn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Tn,h=Tn,u,p){super(null,o,a,l,c,h,s,r,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $s=new Qs,Dp=new De(.5,.5),Aa=new V,Ts=class{constructor(e=new Gn,t=new Gn,n=new Gn,s=new Gn,r=new Gn,o=new Gn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],f=r[7],g=r[8],v=r[9],m=r[10],d=r[11],y=r[12],b=r[13],M=r[14],C=r[15];if(s[0].setComponents(c-o,f-h,d-g,C-y).normalize(),s[1].setComponents(c+o,f+h,d+g,C+y).normalize(),s[2].setComponents(c+a,f+u,d+v,C+b).normalize(),s[3].setComponents(c-a,f-u,d-v,C-b).normalize(),n)s[4].setComponents(l,p,m,M).normalize(),s[5].setComponents(c-l,f-p,d-m,C-M).normalize();else if(s[4].setComponents(c-l,f-p,d-m,C-M).normalize(),t===gi)s[5].setComponents(c+l,f+p,d+m,C+M).normalize();else if(t===Ir)s[5].setComponents(l,p,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(e){$s.center.set(0,0,0);let t=Dp.distanceTo(e.center);return $s.radius=.7071067811865476+t,$s.applyMatrix4(e.matrixWorld),this.intersectsSphere($s)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Aa.x=s.normal.x>0?e.max.x:e.min.x,Aa.y=s.normal.y>0?e.max.y:e.min.y,Aa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Aa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tu=new qt,$a=class i{constructor(){this.coordinateSystem=gi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Tu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ts),n[s].setFromProjectionMatrix(Tu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ts),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var As=class extends is{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ka=new V,Qa=new V,Au=new qt,ho=new Br,Ea=new Qs,kc=new V,Eu=new V,ja=class extends Pn{constructor(e=new Ut,t=new As){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ka.fromBufferAttribute(t,s-1),Qa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ka.distanceTo(Qa);e.setAttribute("lineDistance",new Ct(n,1))}else at("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(s),Ea.radius+=r,e.ray.intersectsSphere(Ea)===!1)return;Au.copy(s).invert(),ho.copy(e.ray).applyMatrix4(Au);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){let d=h.getX(v),y=h.getX(v+1),b=Ca(this,e,ho,l,d,y,v);b&&t.push(b)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(f),d=Ca(this,e,ho,l,v,m,g-1);d&&t.push(d)}}else{let f=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){let d=Ca(this,e,ho,l,v,v+1,v);d&&t.push(d)}if(this.isLineLoop){let v=Ca(this,e,ho,l,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ca(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Ka.fromBufferAttribute(a,s),Qa.fromBufferAttribute(a,r),t.distanceSqToSegment(Ka,Qa,kc,Eu)>n)return;kc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(kc);if(!(c<e.near||c>e.far))return{distance:c,point:Eu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Cu=new V,Ru=new V,er=class extends ja{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Cu.fromBufferAttribute(t,s),Ru.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Cu.distanceTo(Ru);e.setAttribute("lineDistance",new Ct(n,1))}else at("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var To=class extends Fn{constructor(e=[],t=lr,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ss=class extends Fn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var rs=class extends Fn{constructor(e,t,n=Ai,s,r,o,a=Tn,l=Tn,c,h=ns,u=1){if(h!==ns&&h!==ls)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:u};super(p,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ao=class extends rs{constructor(e,t=Ai,n=lr,s,r,o=Tn,a=Tn,l,c=ns){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Eo=class extends Fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ti=class i extends Ut{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(h,3)),this.setAttribute("uv",new Ct(u,2));function g(v,m,d,y,b,M,C,E,x,A,I){let P=M/x,R=C/A,D=M/2,H=C/2,S=E/2,k=x+1,N=A+1,G=0,ee=0,B=new V;for(let $=0;$<N;$++){let te=$*R-H;for(let me=0;me<k;me++){let we=me*P-D;B[v]=we*y,B[m]=te*b,B[d]=S,c.push(B.x,B.y,B.z),B[v]=0,B[m]=0,B[d]=E>0?1:-1,h.push(B.x,B.y,B.z),u.push(me/x),u.push(1-$/A),G+=1}}for(let $=0;$<A;$++)for(let te=0;te<x;te++){let me=p+te+k*$,we=p+te+k*($+1),Q=p+(te+1)+k*($+1),pe=p+(te+1)+k*$;l.push(me,we,pe),l.push(we,Q,pe),ee+=6}a.addGroup(f,ee,I),f+=ee,p+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Hn=class i extends Ut{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],f=[],g=0,v=[],m=n/2,d=0;y(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ct(u,3)),this.setAttribute("normal",new Ct(p,3)),this.setAttribute("uv",new Ct(f,2));function y(){let M=new V,C=new V,E=0,x=(t-e)/n;for(let A=0;A<=r;A++){let I=[],P=A/r,R=P*(t-e)+e;for(let D=0;D<=s;D++){let H=D/s,S=H*l+a,k=Math.sin(S),N=Math.cos(S);C.x=R*k,C.y=-P*n+m,C.z=R*N,u.push(C.x,C.y,C.z),M.set(k,x,N).normalize(),p.push(M.x,M.y,M.z),f.push(H,1-P),I.push(g++)}v.push(I)}for(let A=0;A<s;A++)for(let I=0;I<r;I++){let P=v[I][A],R=v[I+1][A],D=v[I+1][A+1],H=v[I][A+1];(e>0||I!==0)&&(h.push(P,R,H),E+=3),(t>0||I!==r-1)&&(h.push(R,D,H),E+=3)}c.addGroup(d,E,0),d+=E}function b(M){let C=g,E=new De,x=new V,A=0,I=M===!0?e:t,P=M===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*P,0),p.push(0,P,0),f.push(.5,.5),g++;let R=g;for(let D=0;D<=s;D++){let S=D/s*l+a,k=Math.cos(S),N=Math.sin(S);x.x=I*N,x.y=m*P,x.z=I*k,u.push(x.x,x.y,x.z),p.push(0,P,0),E.x=k*.5+.5,E.y=N*.5*P+.5,f.push(E.x,E.y),g++}for(let D=0;D<s;D++){let H=C+D,S=R+D;M===!0?h.push(S,S+1,H):h.push(S+1,S,H),A+=3}c.addGroup(d,A,M===!0?1:2),d+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){at("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],p=n[s+1]-h,f=(o-h)/p;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new De:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,s=[],r=[],o=[],a=new V,l=new qt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(yt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(yt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},kr=class extends ri{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new De){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*u+this.aX,c=p*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},el=class extends kr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Dh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;p*=h,f*=h,s(o,a,p,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Pu=new V,Iu=new V,Gc=new Dh,Vc=new Dh,Hc=new Dh,Es=class extends ri{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Iu.subVectors(s[0],s[1]).add(s[0]),c=Iu);let u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Pu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Pu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Gc.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,g,v,m),Vc.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,g,v,m),Hc.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Gc.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),Vc.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),Hc.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return n.set(Gc.calc(l),Vc.calc(l),Hc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Lu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Np(i,e){let t=1-i;return t*t*e}function Up(i,e){return 2*(1-i)*i*e}function Fp(i,e){return i*i*e}function mo(i,e,t,n){return Np(i,e)+Up(i,t)+Fp(i,n)}function Op(i,e){let t=1-i;return t*t*t*e}function Bp(i,e){let t=1-i;return 3*t*t*i*e}function zp(i,e){return 3*(1-i)*i*i*e}function kp(i,e){return i*i*i*e}function go(i,e,t,n,s){return Op(i,e)+Bp(i,t)+zp(i,n)+kp(i,s)}var Co=class extends ri{constructor(e=new De,t=new De,n=new De,s=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(go(e,s.x,r.x,o.x,a.x),go(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tl=class extends ri{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(go(e,s.x,r.x,o.x,a.x),go(e,s.y,r.y,o.y,a.y),go(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ro=class extends ri{constructor(e=new De,t=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gr=class extends ri{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Po=class extends ri{constructor(e=new De,t=new De,n=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(mo(e,s.x,r.x,o.x),mo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Io=class extends ri{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(mo(e,s.x,r.x,o.x),mo(e,s.y,r.y,o.y),mo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lo=class extends ri{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Lu(a,l.x,c.x,h.x,u.x),Lu(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new De().fromArray(s))}return this}},nl=Object.freeze({__proto__:null,ArcCurve:el,CatmullRomCurve3:Es,CubicBezierCurve:Co,CubicBezierCurve3:tl,EllipseCurve:kr,LineCurve:Ro,LineCurve3:Gr,QuadraticBezierCurve:Po,QuadraticBezierCurve3:Io,SplineCurve:Lo}),il=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new nl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Do=class extends il{constructor(e){super(),this.type="Path",this.currentPoint=new De,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ro(this.currentPoint.clone(),new De(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Po(this.currentPoint.clone(),new De(e,t),new De(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Co(this.currentPoint.clone(),new De(e,t),new De(n,s),new De(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Lo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new kr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},os=class extends Do{constructor(e){super(e),this.uuid=hs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Do().fromJSON(s))}return this}};function Gp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Pf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=qp(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let p=t;p<s;p+=t){let f=i[p],g=i[p+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return No(r,o,t,a,l,c,0),o}function Pf(i,e,t,n,s){let r;if(s===im(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Du(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Du(o/n|0,i[o],i[o+1],r);return r&&Vr(r,r.next)&&(Fo(r),r=r.next),r}function tr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Vr(t,t.next)||rn(t.prev,t,t.next)===0)){if(Fo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function No(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Kp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Hp(i,n,s,r):Vp(i)){e.push(l.i,i.i,c.i),Fo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Wp(tr(i),e),No(i,e,t,n,s,r,2)):o===2&&Xp(i,e,t,n,s,r):No(tr(i),e,t,n,s,r,1);break}}}function Vp(i){let e=i.prev,t=i,n=i.next;if(rn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),p=Math.max(s,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=p&&g.y>=u&&g.y<=f&&uo(s,a,r,l,o,c,g.x,g.y)&&rn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Hp(i,e,t,n){let s=i.prev,r=i,o=i.next;if(rn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,p=o.y,f=Math.min(a,l,c),g=Math.min(h,u,p),v=Math.max(a,l,c),m=Math.max(h,u,p),d=Jc(f,g,e,t,n),y=Jc(v,m,e,t,n),b=i.prevZ,M=i.nextZ;for(;b&&b.z>=d&&M&&M.z<=y;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&uo(a,h,l,u,c,p,b.x,b.y)&&rn(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=f&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&uo(a,h,l,u,c,p,M.x,M.y)&&rn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=d;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&uo(a,h,l,u,c,p,b.x,b.y)&&rn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&uo(a,h,l,u,c,p,M.x,M.y)&&rn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Wp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Vr(n,s)&&Lf(n,t,t.next,s)&&Uo(n,s)&&Uo(s,n)&&(e.push(n.i,t.i,s.i),Fo(t),Fo(t.next),t=i=s),t=t.next}while(t!==i);return tr(t)}function Xp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&em(o,a)){let l=Df(o,a);o=tr(o,o.next),l=tr(l,l.next),No(o,e,t,n,s,r,0),No(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function qp(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Pf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(jp(c))}s.sort(Yp);for(let r=0;r<s.length;r++)t=Zp(s[r],t);return t}function Yp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Zp(i,e){let t=Jp(i,e);if(!t)return e;let n=Df(t,i);return tr(n,n.next),tr(t,t.next)}function Jp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Vr(i,t))return t;do{if(Vr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&If(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Uo(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&$p(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function $p(i,e){return rn(i.prev,i,e.prev)<0&&rn(e.next,i,i.next)<0}function Kp(i,e,t,n){let s=i;do s.z===0&&(s.z=Jc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Qp(s)}function Qp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Jc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function jp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function If(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function uo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&If(i,e,t,n,s,r,o,a)}function em(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!tm(i,e)&&(Uo(i,e)&&Uo(e,i)&&nm(i,e)&&(rn(i.prev,i,e.prev)||rn(i,e.prev,e))||Vr(i,e)&&rn(i.prev,i,i.next)>0&&rn(e.prev,e,e.next)>0)}function rn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Vr(i,e){return i.x===e.x&&i.y===e.y}function Lf(i,e,t,n){let s=Pa(rn(i,e,t)),r=Pa(rn(i,e,n)),o=Pa(rn(t,n,i)),a=Pa(rn(t,n,e));return!!(s!==r&&o!==a||s===0&&Ra(i,t,e)||r===0&&Ra(i,n,e)||o===0&&Ra(t,i,n)||a===0&&Ra(t,e,n))}function Ra(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Pa(i){return i>0?1:i<0?-1:0}function tm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Lf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Uo(i,e){return rn(i.prev,i,i.next)<0?rn(i,e,i.next)>=0&&rn(i,i.prev,e)>=0:rn(i,e,i.prev)<0||rn(i,i.next,e)<0}function nm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Df(i,e){let t=$c(i.i,i.x,i.y),n=$c(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Du(i,e,t,n){let s=$c(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Fo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $c(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function im(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Kc=class{static triangulate(e,t,n=2){return Gp(e,t,n)}},Oi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Nu(e),Uu(n,e);let o=e.length;t.forEach(Nu);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Uu(n,t[l]);let a=Kc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Nu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Uu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Oo=class i extends Ut{constructor(e=new os([new De(.5,.5),new De(-.5,.5),new De(-.5,-.5),new De(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ct(s,3)),this.setAttribute("uv",new Ct(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:sm,b,M=!1,C,E,x,A;if(d){b=d.getSpacedPoints(h),M=!0,p=!1;let se=d.isCatmullRomCurve3?d.closed:!1;C=d.computeFrenetFrames(h,se),E=new V,x=new V,A=new V}p||(m=0,f=0,g=0,v=0);let I=a.extractPoints(c),P=I.shape,R=I.holes;if(!Oi.isClockWise(P)){P=P.reverse();for(let se=0,Se=R.length;se<Se;se++){let Ae=R[se];Oi.isClockWise(Ae)&&(R[se]=Ae.reverse())}}function H(se){let Ae=10000000000000001e-36,Fe=se[0];for(let Re=1;Re<=se.length;Re++){let Ke=Re%se.length,ze=se[Ke],Le=ze.x-Fe.x,Ve=ze.y-Fe.y,tt=Le*Le+Ve*Ve,F=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(Fe.x),Math.abs(Fe.y)),$e=Ae*F*F;if(tt<=$e){se.splice(Ke,1),Re--;continue}Fe=ze}}H(P),R.forEach(H);let S=R.length,k=P;for(let se=0;se<S;se++){let Se=R[se];P=P.concat(Se)}function N(se,Se,Ae){return Se||pt("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(Se,Ae)}let G=P.length;function ee(se,Se,Ae){let Fe,Re,Ke,ze=se.x-Se.x,Le=se.y-Se.y,Ve=Ae.x-se.x,tt=Ae.y-se.y,F=ze*ze+Le*Le,$e=ze*tt-Le*Ve;if(Math.abs($e)>Number.EPSILON){let ke=Math.sqrt(F),Qe=Math.sqrt(Ve*Ve+tt*tt),re=Se.x-Le/ke,ut=Se.y+ze/ke,Me=Ae.x-tt/Qe,Xe=Ae.y+Ve/Qe,w=((Me-re)*tt-(Xe-ut)*Ve)/(ze*tt-Le*Ve);Fe=re+ze*w-se.x,Re=ut+Le*w-se.y;let _=Fe*Fe+Re*Re;if(_<=2)return new De(Fe,Re);Ke=Math.sqrt(_/2)}else{let ke=!1;ze>Number.EPSILON?Ve>Number.EPSILON&&(ke=!0):ze<-Number.EPSILON?Ve<-Number.EPSILON&&(ke=!0):Math.sign(Le)===Math.sign(tt)&&(ke=!0),ke?(Fe=-Le,Re=ze,Ke=Math.sqrt(F)):(Fe=ze,Re=Le,Ke=Math.sqrt(F/2))}return new De(Fe/Ke,Re/Ke)}let B=[];for(let se=0,Se=k.length,Ae=Se-1,Fe=se+1;se<Se;se++,Ae++,Fe++)Ae===Se&&(Ae=0),Fe===Se&&(Fe=0),B[se]=ee(k[se],k[Ae],k[Fe]);let $=[],te,me=B.concat();for(let se=0,Se=S;se<Se;se++){let Ae=R[se];te=[];for(let Fe=0,Re=Ae.length,Ke=Re-1,ze=Fe+1;Fe<Re;Fe++,Ke++,ze++)Ke===Re&&(Ke=0),ze===Re&&(ze=0),te[Fe]=ee(Ae[Fe],Ae[Ke],Ae[ze]);$.push(te),me=me.concat(te)}let we;if(m===0)we=Oi.triangulateShape(k,R);else{let se=[],Se=[];for(let Ae=0;Ae<m;Ae++){let Fe=Ae/m,Re=f*Math.cos(Fe*Math.PI/2),Ke=g*Math.sin(Fe*Math.PI/2)+v;for(let ze=0,Le=k.length;ze<Le;ze++){let Ve=N(k[ze],B[ze],Ke);Pe(Ve.x,Ve.y,-Re),Fe===0&&se.push(Ve)}for(let ze=0,Le=S;ze<Le;ze++){let Ve=R[ze];te=$[ze];let tt=[];for(let F=0,$e=Ve.length;F<$e;F++){let ke=N(Ve[F],te[F],Ke);Pe(ke.x,ke.y,-Re),Fe===0&&tt.push(ke)}Fe===0&&Se.push(tt)}}we=Oi.triangulateShape(se,Se)}let Q=we.length,pe=g+v;for(let se=0;se<G;se++){let Se=p?N(P[se],me[se],pe):P[se];M?(x.copy(C.normals[0]).multiplyScalar(Se.x),E.copy(C.binormals[0]).multiplyScalar(Se.y),A.copy(b[0]).add(x).add(E),Pe(A.x,A.y,A.z)):Pe(Se.x,Se.y,0)}for(let se=1;se<=h;se++)for(let Se=0;Se<G;Se++){let Ae=p?N(P[Se],me[Se],pe):P[Se];M?(x.copy(C.normals[se]).multiplyScalar(Ae.x),E.copy(C.binormals[se]).multiplyScalar(Ae.y),A.copy(b[se]).add(x).add(E),Pe(A.x,A.y,A.z)):Pe(Ae.x,Ae.y,u/h*se)}for(let se=m-1;se>=0;se--){let Se=se/m,Ae=f*Math.cos(Se*Math.PI/2),Fe=g*Math.sin(Se*Math.PI/2)+v;for(let Re=0,Ke=k.length;Re<Ke;Re++){let ze=N(k[Re],B[Re],Fe);Pe(ze.x,ze.y,u+Ae)}for(let Re=0,Ke=R.length;Re<Ke;Re++){let ze=R[Re];te=$[Re];for(let Le=0,Ve=ze.length;Le<Ve;Le++){let tt=N(ze[Le],te[Le],Fe);M?Pe(tt.x,tt.y+b[h-1].y,b[h-1].x+Ae):Pe(tt.x,tt.y,u+Ae)}}}ye(),he();function ye(){let se=s.length/3;if(p){let Se=0,Ae=G*Se;for(let Fe=0;Fe<Q;Fe++){let Re=we[Fe];Ee(Re[2]+Ae,Re[1]+Ae,Re[0]+Ae)}Se=h+m*2,Ae=G*Se;for(let Fe=0;Fe<Q;Fe++){let Re=we[Fe];Ee(Re[0]+Ae,Re[1]+Ae,Re[2]+Ae)}}else{for(let Se=0;Se<Q;Se++){let Ae=we[Se];Ee(Ae[2],Ae[1],Ae[0])}for(let Se=0;Se<Q;Se++){let Ae=we[Se];Ee(Ae[0]+G*h,Ae[1]+G*h,Ae[2]+G*h)}}n.addGroup(se,s.length/3-se,0)}function he(){let se=s.length/3,Se=0;ne(k,Se),Se+=k.length;for(let Ae=0,Fe=R.length;Ae<Fe;Ae++){let Re=R[Ae];ne(Re,Se),Se+=Re.length}n.addGroup(se,s.length/3-se,1)}function ne(se,Se){let Ae=se.length;for(;--Ae>=0;){let Fe=Ae,Re=Ae-1;Re<0&&(Re=se.length-1);for(let Ke=0,ze=h+m*2;Ke<ze;Ke++){let Le=G*Ke,Ve=G*(Ke+1),tt=Se+Fe+Le,F=Se+Re+Le,$e=Se+Re+Ve,ke=Se+Fe+Ve;xe(tt,F,$e,ke)}}}function Pe(se,Se,Ae){l.push(se),l.push(Se),l.push(Ae)}function Ee(se,Se,Ae){de(se),de(Se),de(Ae);let Fe=s.length/3,Re=y.generateTopUV(n,s,Fe-3,Fe-2,Fe-1);Be(Re[0]),Be(Re[1]),Be(Re[2])}function xe(se,Se,Ae,Fe){de(se),de(Se),de(Fe),de(Se),de(Ae),de(Fe);let Re=s.length/3,Ke=y.generateSideWallUV(n,s,Re-6,Re-3,Re-2,Re-1);Be(Ke[0]),Be(Ke[1]),Be(Ke[3]),Be(Ke[1]),Be(Ke[2]),Be(Ke[3])}function de(se){s.push(l[se*3+0]),s.push(l[se*3+1]),s.push(l[se*3+2])}function Be(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return rm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new nl[s.type]().fromJSON(s)),new i(n,e.options)}},sm={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new De(r,o),new De(a,l),new De(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],p=e[s*3],f=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],d=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new De(o,1-l),new De(c,1-u),new De(p,1-g),new De(v,1-d)]:[new De(a,1-l),new De(h,1-u),new De(f,1-g),new De(m,1-d)]}};function rm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Cs=class i extends Ut{constructor(e=[new De(0,-.5),new De(.5,0),new De(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=yt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new V,p=new De,f=new V,g=new V,v=new V,m=0,d=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,d=e[y+1].y-e[y].y,f.x=d*1,f.y=-m,f.z=d*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,d=e[y+1].y-e[y].y,f.x=d*1,f.y=-m,f.z=d*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let y=0;y<=t;y++){let b=n+y*h*s,M=Math.sin(b),C=Math.cos(b);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*M,u.y=e[E].y,u.z=e[E].x*C,o.push(u.x,u.y,u.z),p.x=y/t,p.y=E/(e.length-1),a.push(p.x,p.y);let x=l[3*E+0]*M,A=l[3*E+1],I=l[3*E+0]*C;c.push(x,A,I)}}for(let y=0;y<t;y++)for(let b=0;b<e.length-1;b++){let M=b+y*e.length,C=M,E=M+e.length,x=M+e.length+1,A=M+1;r.push(C,E,A),r.push(x,A,E)}this.setIndex(r),this.setAttribute("position",new Ct(o,3)),this.setAttribute("uv",new Ct(a,2)),this.setAttribute("normal",new Ct(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var mn=class i extends Ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,p=t/l,f=[],g=[],v=[],m=[];for(let d=0;d<h;d++){let y=d*p-o;for(let b=0;b<c;b++){let M=b*u-r;g.push(M,-y,0),v.push(0,0,1),m.push(b/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<a;y++){let b=y+c*d,M=y+c*(d+1),C=y+1+c*(d+1),E=y+1+c*d;f.push(b,M,E),f.push(M,C,E)}this.setIndex(f),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(v,3)),this.setAttribute("uv",new Ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Bo=class i extends Ut{constructor(e=new os([new De(0,.5),new De(-.5,-.5),new De(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ct(s,3)),this.setAttribute("normal",new Ct(r,3)),this.setAttribute("uv",new Ct(o,2));function c(h){let u=s.length/3,p=h.extractPoints(t),f=p.shape,g=p.holes;Oi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,d=g.length;m<d;m++){let y=g[m];Oi.isClockWise(y)===!0&&(g[m]=y.reverse())}let v=Oi.triangulateShape(f,g);for(let m=0,d=g.length;m<d;m++){let y=g[m];f=f.concat(y)}for(let m=0,d=f.length;m<d;m++){let y=f[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,d=v.length;m<d;m++){let y=v[m],b=y[0]+u,M=y[1]+u,C=y[2]+u;n.push(b,M,C),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return om(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function om(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var nr=class i extends Ut{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new V,p=new V,f=[],g=[],v=[],m=[];for(let d=0;d<=n;d++){let y=[],b=d/n,M=o+b*a,C=e*Math.cos(M),E=Math.sqrt(e*e-C*C),x=0;d===0&&o===0?x=.5/t:d===n&&l===Math.PI&&(x=-.5/t);for(let A=0;A<=t;A++){let I=A/t,P=s+I*r;u.x=-E*Math.cos(P),u.y=C,u.z=E*Math.sin(P),g.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),m.push(I+x,1-b),y.push(c++)}h.push(y)}for(let d=0;d<n;d++)for(let y=0;y<t;y++){let b=h[d][y+1],M=h[d][y],C=h[d+1][y],E=h[d+1][y+1];(d!==0||o>0)&&f.push(b,M,E),(d!==n-1||l<Math.PI)&&f.push(M,C,E)}this.setIndex(f),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(v,3)),this.setAttribute("uv",new Ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var oi=class i extends Ut{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],p=new V,f=new V,g=new V;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let d=0;d<=s;d++){let y=d/s*r;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),p.x=e*Math.cos(y),p.y=e*Math.sin(y),g.subVectors(f,p).normalize(),h.push(g.x,g.y,g.z),u.push(d/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let d=(s+1)*v+m-1,y=(s+1)*(v-1)+m-1,b=(s+1)*(v-1)+m,M=(s+1)*v+m;l.push(d,y,M),l.push(y,b,M)}this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(h,3)),this.setAttribute("uv",new Ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var ir=class i extends Ut{constructor(e=new Io(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,l=new V,c=new De,h=new V,u=[],p=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Ct(u,3)),this.setAttribute("normal",new Ct(p,3)),this.setAttribute("uv",new Ct(f,2));function v(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),y(),d()}function m(b){h=e.getPointAt(b/t,h);let M=o.normals[b],C=o.binormals[b];for(let E=0;E<=s;E++){let x=E/s*Math.PI*2,A=Math.sin(x),I=-Math.cos(x);l.x=I*M.x+A*C.x,l.y=I*M.y+A*C.y,l.z=I*M.z+A*C.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function d(){for(let b=1;b<=t;b++)for(let M=1;M<=s;M++){let C=(s+1)*(b-1)+(M-1),E=(s+1)*b+(M-1),x=(s+1)*b+M,A=(s+1)*(b-1)+M;g.push(C,E,A),g.push(E,x,A)}}function y(){for(let b=0;b<=t;b++)for(let M=0;M<=s;M++)c.x=b/t,c.y=M/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new nl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function hr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Fu(s))s.isRenderTargetTexture?(at("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Fu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function On(i){let e={};for(let t=0;t<i.length;t++){let n=hr(i[t]);for(let s in n)e[s]=n[s]}return e}function Fu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function am(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Nh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}var Nf={clone:hr,merge:On},lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends is{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lm,this.fragmentShader=cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hr(e.uniforms),this.uniformsGroups=am(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new st().setHex(s.value);break;case"v2":this.uniforms[n].value=new De().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"m3":this.uniforms[n].value=new xt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new qt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},sl=class extends dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ft=class extends is{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nc,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Rs=class extends Ft{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new De(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new st(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new st(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new st(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ks('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ks('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var rl=class extends is{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ol=class extends is{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Tr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ia(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ps=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},al=class extends Ps{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qc,endingEnd:qc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yc:r=e,a=2*t-n;break;case Zc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yc:o=e,l=2*n-t;break;case Zc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,d=-p*m+2*p*v-p*g,y=(1+p)*m+(-1.5-2*p)*v+(-.5+p)*g+1,b=(-1-f)*m+(1.5+f)*v+.5*g,M=f*m-f*v;for(let C=0;C!==a;++C)r[C]=d*o[h+C]+y*o[c+C]+b*o[l+C]+M*o[u+C];return r}},ll=class extends Ps{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*u+o[l+p]*h;return r}},cl=class extends Ps{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},hl=class extends Ps{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),v=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*g;return r}let p=a*2,f=e-1;for(let g=0;g!==a;++g){let v=o[c+g],m=o[l+g],d=f*p+g*2,y=u[d],b=u[d+1],M=e*p+g*2,C=h[M],E=h[M+1],x=um(n,t,y,C,s);r[g]=Uf(x,v,b,E,m)}return r}};function Uf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function hm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function um(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Uf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=hm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ai=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Tr(t,this.TimeBufferType),this.values=Tr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Tr(e.times,Array),values:Tr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ia(e.settings)&&(n.settings={inTangents:Tr(e.settings.inTangents,Array),outTangents:Tr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case xo:t=this.InterpolantFactoryMethodDiscrete;break;case qa:t=this.InterpolantFactoryMethodLinear;break;case Na:t=this.InterpolantFactoryMethodSmooth;break;case Xc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return at("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xo;case this.InterpolantFactoryMethodLinear:return qa;case this.InterpolantFactoryMethodSmooth:return Na;case this.InterpolantFactoryMethodBezier:return Xc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ia(this.settings)&&(Ou(this.settings.inTangents,e),Ou(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ia(this.settings)&&(Bu(this.settings.inTangents,e),Bu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(pt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(pt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){pt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){pt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Kd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){pt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Na,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,p=u-n,f=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[p+g]||v!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,p=o*n;for(let f=0;f!==n;++f)t[p+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ia(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ou(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Bu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=qa;var Is=class extends ai{constructor(e,t,n){super(e,t,n)}};Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=xo;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}};ul.prototype.ValueTypeName="color";var fl=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}};fl.prototype.ValueTypeName="number";var dl=class extends Ps{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Jn.slerpFlat(r,0,o,c-a,o,c,l);return r}},zo=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new dl(this.times,this.values,this.getValueSize(),e)}};zo.prototype.ValueTypeName="quaternion";zo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends ai{constructor(e,t,n){super(e,t,n)}};Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=xo;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}};pl.prototype.ValueTypeName="vector";var Fa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(zu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!zu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function zu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ml=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ff=new ml,Hr=class{constructor(e){this.manager=e!==void 0?e:Ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Hr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ar=new WeakMap,gl=class extends Hr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Fa.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Ar.get(o);u===void 0&&(u=[],Ar.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Lr("img");function l(){h(),t&&t(this);let u=Ar.get(this)||[];for(let p=0;p<u.length;p++){let f=u[p];f.onLoad&&f.onLoad(this)}Ar.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Fa.remove(`image:${e}`);let p=Ar.get(this)||[];for(let f=0;f<p.length;f++){let g=p[f];g.onError&&g.onError(u)}Ar.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Fa.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Ds=class extends Hr{constructor(e){super(e)}load(e,t,n,s){let r=new Fn,o=new gl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Wr=class extends Pn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new st(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},sr=class extends Wr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Wc=new qt,ku=new V,Gu=new V,ko=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ts,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ku.setFromMatrixPosition(e.matrixWorld),t.position.copy(ku),Gu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Wc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Wc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ir||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Wc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},La=new V,Da=new Jn,Ui=new V,rr=class extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(La,Da,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Da,Ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(La,Da,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Da,Ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ms=new V,Vu=new De,Hu=new De,Un=class extends rr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Nr*2*Math.atan(Math.tan(fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ms.x,Ms.y).multiplyScalar(-e/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ms.x,Ms.y).multiplyScalar(-e/Ms.z)}getViewSize(e,t){return this.getViewBounds(e,Vu,Hu),t.subVectors(Hu,Vu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Qc=class extends ko{constructor(){super(new Un(90,1,.5,500)),this.isPointLightShadow=!0}},Go=class extends Wr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Qc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},as=class extends rr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},jc=class extends ko{constructor(){super(new as(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ns=class extends Wr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.target=new Pn,this.shadow=new jc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Er=-90,Cr=1,Xr=class extends Pn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Un(Er,Cr,e,t);s.layers=this.layers,this.add(s);let r=new Un(Er,Cr,e,t);r.layers=this.layers,this.add(r);let o=new Un(Er,Cr,e,t);o.layers=this.layers,this.add(o);let a=new Un(Er,Cr,e,t);a.layers=this.layers,this.add(a);let l=new Un(Er,Cr,e,t);l.layers=this.layers,this.add(l);let c=new Un(Er,Cr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,p,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},xl=class extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Uh="\\[\\]\\.:\\/",fm=new RegExp("["+Uh+"]","g"),Fh="[^"+Uh+"]",dm="[^"+Uh.replace("\\.","")+"]",pm=/((?:WC+[\/:])*)/.source.replace("WC",Fh),mm=/(WCOD+)?/.source.replace("WCOD",dm),gm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fh),xm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fh),_m=new RegExp("^"+pm+mm+gm+xm+"$"),vm=["material","materials","bones","map"],eh=class{constructor(e,t,n){let s=n||Qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Qt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fm,"")}static parseTrackName(e){let t=_m.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);vm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){at("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;pt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qt.Composite=eh;Qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qt.prototype.GetterByBindingType=[Qt.prototype._getValue_direct,Qt.prototype._getValue_array,Qt.prototype._getValue_arrayElement,Qt.prototype._getValue_toArray];Qt.prototype.SetterByBindingTypeAndVersioning=[[Qt.prototype._setValue_direct,Qt.prototype._setValue_direct_setNeedsUpdate,Qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_array,Qt.prototype._setValue_array_setNeedsUpdate,Qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_arrayElement,Qt.prototype._setValue_arrayElement_setNeedsUpdate,Qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_fromArray,Qt.prototype._setValue_fromArray_setNeedsUpdate,Qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gv=new Float32Array(1);var Wu=new qt,Vo=class{constructor(e,t,n=0,s=1/0){this.ray=new Br(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):pt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Wu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wu),this}intersectObject(e,t=!0,n=[]){return th(e,this,n,t),n.sort(Xu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)th(e[s],this,n,t);return n.sort(Xu),n}};function Xu(i,e){return i.distance-e.distance}function th(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)th(r[o],e,t,!0)}}var nh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Oh(i,e,t,n){let s=ym(n);switch(t){case Mh:return i*e;case bh:return i*e/s.components*s.byteLength;case bl:return i*e/s.components*s.byteLength;case Os:return i*e*2/s.components*s.byteLength;case wl:return i*e*2/s.components*s.byteLength;case Sh:return i*e*3/s.components*s.byteLength;case ui:return i*e*4/s.components*s.byteLength;case Tl:return i*e*4/s.components*s.byteLength;case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yo:case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case El:case Rl:return Math.max(i,16)*Math.max(e,8)/4;case Al:case Cl:return Math.max(i,8)*Math.max(e,8)/2;case Pl:case Il:case Dl:case Nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ll:case Jo:case Ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $l:case Kl:case Ql:return Math.ceil(i/4)*Math.ceil(e/4)*16;case jl:case ec:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $o:case tc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ym(i){switch(i){case Kn:case xh:return{byteLength:1,components:1};case Jr:case _h:case hi:return{byteLength:2,components:1};case Ml:case Sl:return{byteLength:2,components:4};case Ai:case yl:case Ei:return{byteLength:4,components:1};case vh:case yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?at("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function sd(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Am(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<u.length;f++){let g=u[p],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,u[p]=v)}u.length=p+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cm=`#ifdef USE_ALPHAHASH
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
#endif`,Rm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Im=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dm=`#ifdef USE_AOMAP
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
#endif`,Nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Um=`#ifdef USE_BATCHING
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
#endif`,Fm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,km=`#ifdef USE_IRIDESCENCE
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
#endif`,Gm=`#ifdef USE_BUMPMAP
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
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$m=`#define PI 3.141592653589793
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
} // validated`,Km=`vec3 transformedNormal = objectNormal;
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
#endif`,Qm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n0="gl_FragColor = linearToOutputTexel( gl_FragColor );",i0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,f0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,d0=`#ifdef USE_GRADIENTMAP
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
}`,p0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_0=`#ifdef USE_ENVMAP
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
#endif`,v0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b0=`PhysicalMaterial material;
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
#endif`,w0=`uniform sampler2D dfgLUT;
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
}`,T0=`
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
#endif`,A0=`#if defined( RE_IndirectDiffuse )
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
#endif`,E0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,C0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,R0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,D0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F0=`#if defined( USE_POINTS_UV )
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
#endif`,O0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,B0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k0=`#if defined( USE_MORPHCOLORS )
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
#endif`,G0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V0=`#ifdef USE_MORPHTARGETS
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
#endif`,H0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,J0=`#ifdef USE_NORMALMAP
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
#endif`,$0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ng=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ig=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,og=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ug=`float getShadowMask() {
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
}`,fg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,pg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mg=`#ifdef USE_SKINNING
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
#endif`,gg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_g=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yg=`#ifdef USE_TRANSMISSION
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
#endif`,Mg=`#ifdef USE_TRANSMISSION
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ag=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Eg=`uniform sampler2D t2D;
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
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`uniform float backgroundBlurriness;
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ig=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lg=`#include <common>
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
}`,Dg=`#if DEPTH_PACKING == 3200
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
}`,Ng=`#define DISTANCE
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
}`,Ug=`#define DISTANCE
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`uniform float scale;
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
}`,zg=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Vg=`#define LAMBERT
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
}`,Hg=`#define LAMBERT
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
}`,Wg=`#define MATCAP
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
}`,Xg=`#define MATCAP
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
}`,qg=`#define NORMAL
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
}`,Yg=`#define NORMAL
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
}`,Zg=`#define PHONG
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
}`,Jg=`#define PHONG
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
}`,$g=`#define STANDARD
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
}`,Kg=`#define STANDARD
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
}`,Qg=`#define TOON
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
}`,jg=`#define TOON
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
}`,ex=`uniform float size;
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
}`,tx=`uniform vec3 diffuse;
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
}`,nx=`#include <common>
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
}`,ix=`uniform vec3 color;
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
}`,sx=`uniform float rotation;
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
}`,rx=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:Em,alphahash_pars_fragment:Cm,alphamap_fragment:Rm,alphamap_pars_fragment:Pm,alphatest_fragment:Im,alphatest_pars_fragment:Lm,aomap_fragment:Dm,aomap_pars_fragment:Nm,batching_pars_vertex:Um,batching_vertex:Fm,begin_vertex:Om,beginnormal_vertex:Bm,bsdfs:zm,iridescence_fragment:km,bumpmap_pars_fragment:Gm,clipping_planes_fragment:Vm,clipping_planes_pars_fragment:Hm,clipping_planes_pars_vertex:Wm,clipping_planes_vertex:Xm,color_fragment:qm,color_pars_fragment:Ym,color_pars_vertex:Zm,color_vertex:Jm,common:$m,defaultnormal_vertex:Km,displacementmap_pars_vertex:Qm,displacementmap_vertex:jm,emissivemap_fragment:e0,emissivemap_pars_fragment:t0,colorspace_fragment:n0,colorspace_pars_fragment:i0,envmap_fragment:s0,envmap_common_pars_fragment:r0,envmap_pars_fragment:o0,envmap_pars_vertex:a0,envmap_physical_pars_fragment:_0,envmap_vertex:l0,fog_vertex:c0,fog_pars_vertex:h0,fog_fragment:u0,fog_pars_fragment:f0,gradientmap_pars_fragment:d0,lightmap_pars_fragment:p0,lights_lambert_fragment:m0,lights_lambert_pars_fragment:g0,lights_pars_begin:x0,lights_toon_fragment:v0,lights_toon_pars_fragment:y0,lights_phong_fragment:M0,lights_phong_pars_fragment:S0,lights_physical_fragment:b0,lights_physical_pars_fragment:w0,lights_fragment_begin:T0,lights_fragment_maps:A0,lights_fragment_end:E0,lightprobes_pars_fragment:C0,logdepthbuf_fragment:R0,logdepthbuf_pars_fragment:P0,logdepthbuf_pars_vertex:I0,logdepthbuf_vertex:L0,map_fragment:D0,map_pars_fragment:N0,map_particle_fragment:U0,map_particle_pars_fragment:F0,metalnessmap_fragment:O0,metalnessmap_pars_fragment:B0,morphinstance_vertex:z0,morphcolor_vertex:k0,morphnormal_vertex:G0,morphtarget_pars_vertex:V0,morphtarget_vertex:H0,normal_fragment_begin:W0,normal_fragment_maps:X0,normal_pars_fragment:q0,normal_pars_vertex:Y0,normal_vertex:Z0,normalmap_pars_fragment:J0,clearcoat_normal_fragment_begin:$0,clearcoat_normal_fragment_maps:K0,clearcoat_pars_fragment:Q0,iridescence_pars_fragment:j0,opaque_fragment:eg,packing:tg,premultiplied_alpha_fragment:ng,project_vertex:ig,dithering_fragment:sg,dithering_pars_fragment:rg,roughnessmap_fragment:og,roughnessmap_pars_fragment:ag,shadowmap_pars_fragment:lg,shadowmap_pars_vertex:cg,shadowmap_vertex:hg,shadowmask_pars_fragment:ug,skinbase_vertex:fg,skinning_pars_vertex:dg,skinning_vertex:pg,skinnormal_vertex:mg,specularmap_fragment:gg,specularmap_pars_fragment:xg,tonemapping_fragment:_g,tonemapping_pars_fragment:vg,transmission_fragment:yg,transmission_pars_fragment:Mg,uv_pars_fragment:Sg,uv_pars_vertex:bg,uv_vertex:wg,worldpos_vertex:Tg,background_vert:Ag,background_frag:Eg,backgroundCube_vert:Cg,backgroundCube_frag:Rg,cube_vert:Pg,cube_frag:Ig,depth_vert:Lg,depth_frag:Dg,distance_vert:Ng,distance_frag:Ug,equirect_vert:Fg,equirect_frag:Og,linedashed_vert:Bg,linedashed_frag:zg,meshbasic_vert:kg,meshbasic_frag:Gg,meshlambert_vert:Vg,meshlambert_frag:Hg,meshmatcap_vert:Wg,meshmatcap_frag:Xg,meshnormal_vert:qg,meshnormal_frag:Yg,meshphong_vert:Zg,meshphong_frag:Jg,meshphysical_vert:$g,meshphysical_frag:Kg,meshtoon_vert:Qg,meshtoon_frag:jg,points_vert:ex,points_frag:tx,shadow_vert:nx,shadow_frag:ix,sprite_vert:sx,sprite_frag:rx},Je={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},Gi={basic:{uniforms:On([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:On([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new st(0)},envMapIntensity:{value:1}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:On([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:On([Je.common,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.roughnessmap,Je.metalnessmap,Je.fog,Je.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:On([Je.common,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.gradientmap,Je.fog,Je.lights,{emissive:{value:new st(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:On([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:On([Je.points,Je.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:On([Je.common,Je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:On([Je.common,Je.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:On([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:On([Je.sprite,Je.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distance:{uniforms:On([Je.common,Je.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distance_vert,fragmentShader:St.distance_frag},shadow:{uniforms:On([Je.lights,Je.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};Gi.physical={uniforms:On([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var sc={r:0,b:0,g:0},ox=new qt,rd=new xt;rd.set(-1,0,0,0,1,0,0,0,1);function ax(i,e,t,n,s,r){let o=new st(0),a=s===!0?0:1,l,c,h=null,u=0,p=null;function f(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let M=y.backgroundBlurriness>0;b=e.get(b,M)}return b}function g(y){let b=!1,M=f(y);M===null?m(o,a):M&&M.isColor&&(m(M,1),b=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(y,b){let M=f(b);M&&M.isCubeTexture?(c===void 0&&(c=new vt(new Ti(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:hr(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ox.makeRotationFromEuler(b.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rd),c.material.toneMapped=Pt.getTransfer(M.colorSpace)!==Ot,(h!==M||u!==M.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new vt(new mn(2,2),new dn({name:"BackgroundMaterial",uniforms:hr(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:Us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Pt.getTransfer(M.colorSpace)!==Ot,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,p=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,b){y.getRGB(sc,Nh(i)),t.buffers.color.setClear(sc.r,sc.g,sc.b,b,r)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,b=1){o.set(y),a=b,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:g,addToRenderList:v,dispose:d}}function lx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(R,D,H,S,k){let N=!1,G=u(R,S,H,D);r!==G&&(r=G,c(r.object)),N=f(R,S,H,k),N&&g(R,S,H,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,M(R,D,H,S),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function u(R,D,H,S){let k=S.wireframe===!0,N=n[D.id];N===void 0&&(N={},n[D.id]=N);let G=R.isInstancedMesh===!0?R.id:0,ee=N[G];ee===void 0&&(ee={},N[G]=ee);let B=ee[H.id];B===void 0&&(B={},ee[H.id]=B);let $=B[k];return $===void 0&&($=p(l()),B[k]=$),$}function p(R){let D=[],H=[],S=[];for(let k=0;k<t;k++)D[k]=0,H[k]=0,S[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:H,attributeDivisors:S,object:R,attributes:{},index:null}}function f(R,D,H,S){let k=r.attributes,N=D.attributes,G=0,ee=H.getAttributes();for(let B in ee)if(ee[B].location>=0){let te=k[B],me=N[B];if(me===void 0&&(B==="instanceMatrix"&&R.instanceMatrix&&(me=R.instanceMatrix),B==="instanceColor"&&R.instanceColor&&(me=R.instanceColor)),te===void 0||te.attribute!==me||me&&te.data!==me.data)return!0;G++}return r.attributesNum!==G||r.index!==S}function g(R,D,H,S){let k={},N=D.attributes,G=0,ee=H.getAttributes();for(let B in ee)if(ee[B].location>=0){let te=N[B];te===void 0&&(B==="instanceMatrix"&&R.instanceMatrix&&(te=R.instanceMatrix),B==="instanceColor"&&R.instanceColor&&(te=R.instanceColor));let me={};me.attribute=te,te&&te.data&&(me.data=te.data),k[B]=me,G++}r.attributes=k,r.attributesNum=G,r.index=S}function v(){let R=r.newAttributes;for(let D=0,H=R.length;D<H;D++)R[D]=0}function m(R){d(R,0)}function d(R,D){let H=r.newAttributes,S=r.enabledAttributes,k=r.attributeDivisors;H[R]=1,S[R]===0&&(i.enableVertexAttribArray(R),S[R]=1),k[R]!==D&&(i.vertexAttribDivisor(R,D),k[R]=D)}function y(){let R=r.newAttributes,D=r.enabledAttributes;for(let H=0,S=D.length;H<S;H++)D[H]!==R[H]&&(i.disableVertexAttribArray(H),D[H]=0)}function b(R,D,H,S,k,N,G){G===!0?i.vertexAttribIPointer(R,D,H,k,N):i.vertexAttribPointer(R,D,H,S,k,N)}function M(R,D,H,S){v();let k=S.attributes,N=H.getAttributes(),G=D.defaultAttributeValues;for(let ee in N){let B=N[ee];if(B.location>=0){let $=k[ee];if($===void 0&&(ee==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),ee==="instanceColor"&&R.instanceColor&&($=R.instanceColor)),$!==void 0){let te=$.normalized,me=$.itemSize,we=e.get($);if(we===void 0)continue;let Q=we.buffer,pe=we.type,ye=we.bytesPerElement,he=pe===i.INT||pe===i.UNSIGNED_INT||$.gpuType===yl;if($.isInterleavedBufferAttribute){let ne=$.data,Pe=ne.isInterleavedBuffer===!0?ne.stride:ne.itemSize,Ee=$.offset;if(ne.isInstancedInterleavedBuffer||ne.isInstancedBufferAttribute){for(let xe=0;xe<B.locationSize;xe++)d(B.location+xe,ne.meshPerAttribute);R.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let xe=0;xe<B.locationSize;xe++)m(B.location+xe);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let xe=0;xe<B.locationSize;xe++)b(B.location+xe,me/B.locationSize,pe,te,Pe*ye,(Ee+me/B.locationSize*xe)*ye,he)}else{if($.isInstancedBufferAttribute){for(let ne=0;ne<B.locationSize;ne++)d(B.location+ne,$.meshPerAttribute);R.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ne=0;ne<B.locationSize;ne++)m(B.location+ne);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let ne=0;ne<B.locationSize;ne++)b(B.location+ne,me/B.locationSize,pe,te,me*ye,me/B.locationSize*ne*ye,he)}}else if(G!==void 0){let te=G[ee];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(B.location,te);break;case 3:i.vertexAttrib3fv(B.location,te);break;case 4:i.vertexAttrib4fv(B.location,te);break;default:i.vertexAttrib1fv(B.location,te)}}}}y()}function C(){I();for(let R in n){let D=n[R];for(let H in D){let S=D[H];for(let k in S){let N=S[k];for(let G in N)h(N[G].object),delete N[G];delete S[k]}}delete n[R]}}function E(R){if(n[R.id]===void 0)return;let D=n[R.id];for(let H in D){let S=D[H];for(let k in S){let N=S[k];for(let G in N)h(N[G].object),delete N[G];delete S[k]}}delete n[R.id]}function x(R){for(let D in n){let H=n[D];for(let S in H){let k=H[S];if(k[R.id]===void 0)continue;let N=k[R.id];for(let G in N)h(N[G].object),delete N[G];delete k[R.id]}}}function A(R){for(let D in n){let H=n[D],S=R.isInstancedMesh===!0?R.id:0,k=H[S];if(k!==void 0){for(let N in k){let G=k[N];for(let ee in G)h(G[ee].object),delete G[ee];delete k[N]}delete H[S],Object.keys(H).length===0&&delete n[D]}}}function I(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:P,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfObject:A,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function cx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let f=0;f<h;f++)p+=c[f];t.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function hx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==ui&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let A=x===hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Kn&&x!==Ei&&!A&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(at("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&at("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&at("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:M,maxSamples:C,samples:E}}function ux(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Gn,a=new xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||n!==0||s;return s=p,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){t=h(u,p,0)},this.setState=function(u,p,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,b=y*4,M=d.clippingState||null;l.value=M,M=h(g,p,b,f);for(let C=0;C!==b;++C)M[C]=t[C];d.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,p,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let d=f+v*4,y=p.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,M=f;b!==v;++b,M+=4)o.copy(u[b]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var ea=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new To(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ti(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wn,blending:or});r.uniforms.tEquirect.value=t;let o=new vt(s,r),a=t.minFilter;return t.minFilter===ci&&(t.minFilter=Vn),new Xr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Of=256,fx=3,dx=20,od=256,ad=16,px=3,mx=new V,gx=new st,oc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xr(1,10,null),this._boxMesh=new vt(new Ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=mx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,p=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(gx));let m=new Xr(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=p,l.autoClearDepth=f,l.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Of,Ph(e))}_fromTexture(e,t){e.mapping===lr||e.mapping===Zr?this._setSize(e.image.length===0?Of:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Bf(e,!1,!1),n=Math.log2(e)-fx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===lr||e.mapping===Zr?(this._cubemapMaterial===null&&(this._cubemapMaterial=kf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=xx(),this._integrationMaterial=_x());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ad);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-px)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(od*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Bf(i,e,t){return new ea(i,{minFilter:ci,generateMipmaps:e,type:hi,colorSpace:_o,depthBuffer:t})}function ta(i,e,t){return new dn({name:i,uniforms:e,vertexShader:St.cube_vert,fragmentShader:t,side:Wn,blending:or,depthTest:!1,depthWrite:!1})}function xx(){return ta("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${od}u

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
	`)}function _x(){return ta("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ad}},`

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
	`)}function vx(){return ta("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dx}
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
	`)}function zf(){return ta("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kf(){return ta("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function yx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(p,f=!1){return p==null?null:f?o(p):r(p)}function r(p){if(p&&p.isTexture){let f=p.mapping;if(f===Fs||f===_l)if(e.has(p)){let g=e.get(p).texture;return a(g,p.mapping)}else{let g=p.image;if(g&&g.height>0){let v=new ea(g.height);return v.fromEquirectangularTexture(i,p),e.set(p,v),p.addEventListener("dispose",c),a(v.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let f=p.mapping,g=f===Fs||f===_l,v=f===lr||f===Zr;if(g||v){let m=t.get(p),d=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==d)return n===null&&(n=new oc(i)),m=g?n.fromEquirectangular(p,m):n.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,t.set(p,m),m.texture;if(m!==void 0)return m.texture;{let y=p.image;return g&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new oc(i)),m=g?n.fromEquirectangular(p):n.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,t.set(p,m),p.addEventListener("dispose",h),m.texture):null}}}return p}function a(p,f){return f===Fs?p.mapping=lr:f===_l&&(p.mapping=Zr),p}function l(p){let f=0,g=6;for(let v=0;v<g;v++)p[v]!==void 0&&f++;return f===g}function c(p){let f=p.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(p){let f=p.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Mx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ks("WebGLRenderer: "+n+" extension not supported."),s}}}function Sx(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(g){let v=g.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function u(g){let v=g.index,m=g.attributes.position,d=0;if(m===void 0)return;let y=v!==null?v.array.length:m.array.length/3-1,b=m.count>=65535?wo:bo,M=new b(Math.ceil(y/3)*6,1),C=M.array;if(v!==null){let x=v.array;d=v.version;for(let A=0,I=0;A<y;A+=3){let P=x[A+0],R=x[A+1],D=x[A+2];C[I++]=P,C[I++]=R,C[I++]=R,C[I++]=D,C[I++]=D,C[I++]=P}}else{d=m.version;for(let x=0,A=0;x<y;x+=3){let I=x+0,P=x+1,R=x+2;C[A++]=I,C[A++]=P,C[A++]=P,C[A++]=R,C[A++]=R,C[A++]=I}}M.version=d;let E=r.get(g);E&&e.remove(E),r.set(g,M)}function p(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:p,dispose:f}}function bx(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){i.drawElements(n,p,r,u*o),t.update(p,n,1)}function c(u,p,f){f!==0&&(i.drawElementsInstanced(n,p,r,u*o,f),t.update(p,n,f))}function h(u,p,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,f);let v=0;for(let m=0;m<f;m++)v+=p[m];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function wx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:pt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Tx(i,e,t){let n=new WeakMap,s=new Ht;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==u){let I=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",I)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let M=a.attributes.position.count*b,C=1;M>e.maxTextureSize&&(C=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let E=new Float32Array(M*C*4*u),x=new Mo(E,M,C,u);x.type=Ei,x.needsUpdate=!0;let A=b*4;for(let P=0;P<u;P++){let R=m[P],D=d[P],H=y[P],S=M*C*4*P;for(let k=0;k<R.count;k++){let N=k*A;f===!0&&(s.fromBufferAttribute(R,k),E[S+N+0]=s.x,E[S+N+1]=s.y,E[S+N+2]=s.z,E[S+N+3]=0),g===!0&&(s.fromBufferAttribute(D,k),E[S+N+4]=s.x,E[S+N+5]=s.y,E[S+N+6]=s.z,E[S+N+7]=0),v===!0&&(s.fromBufferAttribute(H,k),E[S+N+8]=s.x,E[S+N+9]=s.y,E[S+N+10]=s.z,E[S+N+11]=H.itemSize===4?s.w:1)}}p={count:u,texture:x,size:new De(M,C)},n.set(a,p),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Ax(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,p=e.get(c,u);if(r.get(p)!==h&&(e.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return p}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Ex={[ch]:"LINEAR_TONE_MAPPING",[hh]:"REINHARD_TONE_MAPPING",[uh]:"CINEON_TONE_MAPPING",[fh]:"ACES_FILMIC_TONE_MAPPING",[ph]:"AGX_TONE_MAPPING",[mh]:"NEUTRAL_TONE_MAPPING",[dh]:"CUSTOM_TONE_MAPPING"};function Cx(i,e,t,n,s,r){let o=new Rn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ut;h.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ct([0,2,0,0,2,0],2));let u=new sl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new vt(h,u),f=new as(-1,1,1,-1,0,1),g=null,v=null,m=!1,d,y=null,b=[],M=!1;this.setSize=function(C,E){o.setSize(C,E),a!==null&&a.setSize(C,E),l!==null&&l.setSize(C,E);for(let x=0;x<b.length;x++){let A=b[x];A.setSize&&A.setSize(C,E)}},this.setEffects=function(C){b=C,M=b.length>0&&b[0].isRenderPass===!0;let E=o.width,x=o.height;b.length>0&&a===null&&(a=new Rn(E,x,{type:hi,depthBuffer:!1,stencilBuffer:!1}),l=new Rn(E,x,{type:hi,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&b.some(I=>I.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new rs(E,x),r===!0&&(c.format=ls,c.type=cr)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let I=0;I<b.length;I++){let P=b[I];P.setSize&&P.setSize(E,x),A&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(C,E){if(m||C.toneMapping===zi&&b.length===0)return!1;if(y=E,E!==null){let x=E.width,A=E.height;(o.width!==x||o.height!==A)&&this.setSize(x,A)}return M===!1&&C.setRenderTarget(o),d=C.toneMapping,C.toneMapping=zi,!0},this.hasRenderPass=function(){return M},this.end=function(C,E){C.toneMapping=d,m=!0;let x=o,A=a;for(let I=0;I<b.length;I++){let P=b[I];P.enabled!==!1&&(P.render(C,A,x,E),P.needsSwap!==!1&&(x=A,A=A===a?l:a))}if(g!==C.outputColorSpace||v!==C.toneMapping){g=C.outputColorSpace,v=C.toneMapping,u.defines={},Pt.getTransfer(g)===Ot&&(u.defines.SRGB_TRANSFER="");let I=Ex[v];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,C.setRenderTarget(y),C.render(p,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var ld=new Fn,cd=new rs(1,1),hd=new Ao(1),ud=new Mo,fd=new Ja,dd=new To,Gf=[],Vf=[],Hf=new Float32Array(16),Wf=new Float32Array(9),Xf=new Float32Array(4);function Kr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Gf[s];if(r===void 0&&(r=new Float32Array(s),Gf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function bn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function lc(i,e){let t=Vf[e];t===void 0&&(t=new Int32Array(e),Vf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Rx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;i.uniform2fv(this.addr,e),bn(t,e)}}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Sn(t,e))return;i.uniform3fv(this.addr,e),bn(t,e)}}function Lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;i.uniform4fv(this.addr,e),bn(t,e)}}function Dx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),bn(t,e)}else{if(Sn(t,n))return;Xf.set(n),i.uniformMatrix2fv(this.addr,!1,Xf),bn(t,n)}}function Nx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),bn(t,e)}else{if(Sn(t,n))return;Wf.set(n),i.uniformMatrix3fv(this.addr,!1,Wf),bn(t,n)}}function Ux(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),bn(t,e)}else{if(Sn(t,n))return;Hf.set(n),i.uniformMatrix4fv(this.addr,!1,Hf),bn(t,n)}}function Fx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;i.uniform2iv(this.addr,e),bn(t,e)}}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;i.uniform3iv(this.addr,e),bn(t,e)}}function zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;i.uniform4iv(this.addr,e),bn(t,e)}}function kx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;i.uniform2uiv(this.addr,e),bn(t,e)}}function Vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;i.uniform3uiv(this.addr,e),bn(t,e)}}function Hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;i.uniform4uiv(this.addr,e),bn(t,e)}}function cc(i){return i.version===0&&(i.compareFunction=Ah,i.needsUpdate=!0),i}function Wx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=cc(cd):r=ld,t.setTexture2D(e||r,s)}function Xx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||fd,s)}function qx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=cc(hd):r=dd,t.setTextureCube(e||r,s)}function Yx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ud,s)}function Zx(i){switch(i){case 5126:return Rx;case 35664:return Px;case 35665:return Ix;case 35666:return Lx;case 35674:return Dx;case 35675:return Nx;case 35676:return Ux;case 5124:case 35670:return Fx;case 35667:case 35671:return Ox;case 35668:case 35672:return Bx;case 35669:case 35673:return zx;case 5125:return kx;case 36294:return Gx;case 36295:return Vx;case 36296:return Hx;case 35678:case 36198:case 36298:case 36306:case 35682:return Wx;case 35679:case 36299:case 36307:return Xx;case 35680:case 36300:case 36308:case 36293:return qx;case 36289:case 36303:case 36311:case 36292:return Yx}}function Jx(i,e){i.uniform1fv(this.addr,e)}function $x(i,e){let t=Kr(e,this.size,2);i.uniform2fv(this.addr,t)}function Kx(i,e){let t=Kr(e,this.size,3);i.uniform3fv(this.addr,t)}function Qx(i,e){let t=Kr(e,this.size,4);i.uniform4fv(this.addr,t)}function jx(i,e){let t=Kr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function e_(i,e){let t=Kr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function t_(i,e){let t=Kr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function n_(i,e){i.uniform1iv(this.addr,e)}function i_(i,e){i.uniform2iv(this.addr,e)}function s_(i,e){i.uniform3iv(this.addr,e)}function r_(i,e){i.uniform4iv(this.addr,e)}function o_(i,e){i.uniform1uiv(this.addr,e)}function a_(i,e){i.uniform2uiv(this.addr,e)}function l_(i,e){i.uniform3uiv(this.addr,e)}function c_(i,e){i.uniform4uiv(this.addr,e)}function h_(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=cc(cd):o=ld;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function u_(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||fd,r[o])}function f_(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=cc(hd):o=dd;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function d_(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ud,r[o])}function p_(i){switch(i){case 5126:return Jx;case 35664:return $x;case 35665:return Kx;case 35666:return Qx;case 35674:return jx;case 35675:return e_;case 35676:return t_;case 5124:case 35670:return n_;case 35667:case 35671:return i_;case 35668:case 35672:return s_;case 35669:case 35673:return r_;case 5125:return o_;case 36294:return a_;case 36295:return l_;case 36296:return c_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return u_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return d_}}var kh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Zx(t.type)}},Gh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=p_(t.type)}},Vh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Bh=/(\w+)(\])?(\[|\.)?/g;function qf(i,e){i.seq.push(e),i.map[e.id]=e}function m_(i,e,t){let n=i.name,s=n.length;for(Bh.lastIndex=0;;){let r=Bh.exec(n),o=Bh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){qf(t,c===void 0?new kh(a,i,e):new Gh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Vh(a),qf(t,u)),t=u}}}var $r=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);m_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Yf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var g_=37297,x_=0;function __(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Zf=new xt;function v_(i){Pt._getMatrix(Zf,Pt.workingColorSpace,i);let e=`mat3( ${Zf.elements.map(t=>t.toFixed(4))} )`;switch(Pt.getTransfer(i)){case vo:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return at("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+__(i.getShaderSource(e),a)}else return r}function y_(i,e){let t=v_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var M_={[ch]:"Linear",[hh]:"Reinhard",[uh]:"Cineon",[fh]:"ACESFilmic",[ph]:"AgX",[mh]:"Neutral",[dh]:"Custom"};function S_(i,e){let t=M_[e];return t===void 0?(at("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rc=new V;function b_(){Pt.getLuminanceCoefficients(rc);let i=rc.x.toFixed(4),e=rc.y.toFixed(4),t=rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function T_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function A_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function jo(i){return i!==""}function $f(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Kf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var E_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hh(i){return i.replace(E_,C_)}function C_(i,e){let t=St[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Hh(t)}var R_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qf(i){return i.replace(R_,P_)}function P_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var I_={[Ho]:"SHADOWMAP_TYPE_PCF",[qr]:"SHADOWMAP_TYPE_VSM"};function L_(i){return I_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var D_={[Zr]:"ENVMAP_MODE_REFRACTION"};function N_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":D_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var U_={[lh]:"ENVMAP_BLENDING_MULTIPLY",[pf]:"ENVMAP_BLENDING_MIX",[mf]:"ENVMAP_BLENDING_ADD"};function F_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":U_[i.combine]||"ENVMAP_BLENDING_NONE"}function O_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=L_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=N_(t),u=F_(t),p=w_(t),f=T_(r),g=s.createProgram(),v,m,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(jo).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(jo).join(`
`),m.length>0&&(m+=`
`)):(v=[jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),m=[jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?St.tonemapping_pars_fragment:"",t.toneMapping!==zi?S_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,y_("linearToOutputTexel",t.outputColorSpace),b_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jo).join(`
`)),o=Hh(o),o=$f(o,t),o=Kf(o,t),a=Hh(a),a=$f(a,t),a=Kf(a,t),o=Qf(o),a=Qf(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=d+v+o,b=d+m+a,M=Yf(s,s.VERTEX_SHADER,y),C=Yf(s,s.FRAGMENT_SHADER,b);s.attachShader(g,M),s.attachShader(g,C),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(P){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(M)||"",H=s.getShaderInfoLog(C)||"",S=R.trim(),k=D.trim(),N=H.trim(),G=!0,ee=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,C);else{let B=Jf(s,M,"vertex"),$=Jf(s,C,"fragment");pt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+S+`
`+B+`
`+$)}else S!==""?at("WebGLProgram: Program Info Log:",S):(k===""||N==="")&&(ee=!1);ee&&(P.diagnostics={runnable:G,programLog:S,vertexShader:{log:k,prefix:v},fragmentShader:{log:N,prefix:m}})}s.deleteShader(M),s.deleteShader(C),x=new $r(s,g),A=A_(s,g)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let A;this.getAttributes=function(){return A===void 0&&E(this),A};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,g_)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=x_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=C,this}var B_=0,Wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xh(e),t.set(e,n)),n}},Xh=class{constructor(e){this.id=B_++,this.code=e,this.usedTimes=0}};function z_(i){return i===Os||i===Jo||i===$o}function k_(i,e,t,n,s,r){let o=new Fr,a=new Wh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,A,I,P,R,D){let H=P.fog,S=R.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=e.get(x.envMap||k,N),ee=p[x.type],B=n.precision;x.precision!==null&&(B=n.getMaxPrecision(x.precision),B!==x.precision&&at("WebGLProgram.getParameters:",x.precision,"not supported, using",B,"instead."));let $=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,te=$!==void 0?$.length:0,me=0;S.morphAttributes.position!==void 0&&(me=1),S.morphAttributes.normal!==void 0&&(me=2),S.morphAttributes.color!==void 0&&(me=3);let we,Q,pe,ye;if(ee){let Z=Gi[ee];we=Z.vertexShader,Q=Z.fragmentShader}else{we=x.vertexShader,Q=x.fragmentShader;let Z=a.getVertexShaderStage(x),Ge=a.getFragmentShaderStage(x);a.update(x,Z,Ge),pe=Z.id,ye=Ge.id}let he=i.getRenderTarget(),ne=i.state.buffers.depth.getReversed(),Pe=R.isInstancedMesh===!0,Ee=R.isBatchedMesh===!0,xe=!!x.map,de=!!x.matcap,Be=!!G,se=Be&&G.isPMREMTexture===!0,Se=!!x.aoMap,Ae=!!x.lightMap,Fe=!!x.bumpMap&&x.wireframe===!1,Re=!!x.normalMap,Ke=!!x.displacementMap,ze=!!x.emissiveMap,Le=!!x.metalnessMap,Ve=!!x.roughnessMap,tt=x.anisotropy>0,F=x.clearcoat>0,$e=x.diffuseRoughness>0,ke=x.dispersion>0,Qe=x.retroreflectivity>0,re=x.iridescence>0,ut=x.sheen>0,Me=x.transmission>0,Xe=tt&&!!x.anisotropyMap,w=F&&!!x.clearcoatMap,_=F&&!!x.clearcoatNormalMap,X=F&&!!x.clearcoatRoughnessMap,O=$e&&!!x.diffuseRoughnessMap,z=re&&!!x.iridescenceMap,ce=re&&!!x.iridescenceThicknessMap,ie=ut&&!!x.sheenColorMap,j=ut&&!!x.sheenRoughnessMap,ae=!!x.specularMap,Te=!!x.specularColorMap,U=!!x.specularIntensityMap,oe=Me&&!!x.transmissionMap,L=Me&&!!x.thicknessMap,K=!!x.gradientMap,le=!!x.alphaMap,ue=x.alphaTest>0,ge=!!x.alphaHash,Ne=!!x.extensions,be=zi;x.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(be=i.toneMapping);let je=se?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,rt={shaderID:ee,shaderType:x.type,shaderName:x.name,vertexShader:we,fragmentShader:Q,defines:x.defines,customVertexShaderID:pe,customFragmentShaderID:ye,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:B,batching:Ee,batchingColor:Ee&&R._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&R.instanceColor!==null,instancingMorph:Pe&&R.morphTexture!==null,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Pt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:xe,matcap:de,envMap:Be,envMapMode:Be&&G.mapping,envMapPMREM:se,envMapMaxLod:se?je.length-1:null,envMapSize:se?je[0].width:null,aoMap:Se,lightMap:Ae,bumpMap:Fe,normalMap:Re,displacementMap:Ke,emissiveMap:ze,normalMapObjectSpace:Re&&x.normalMapType===_f,normalMapTangentSpace:Re&&x.normalMapType===nc,packedNormalMap:Re&&x.normalMapType===nc&&z_(x.normalMap.format),metalnessMap:Le,roughnessMap:Ve,anisotropy:tt,anisotropyMap:Xe,clearcoat:F,clearcoatMap:w,clearcoatNormalMap:_,clearcoatRoughnessMap:X,diffuseRoughness:$e,diffuseRoughnessMap:O,dispersion:ke,retroreflection:Qe,iridescence:re,iridescenceMap:z,iridescenceThicknessMap:ce,sheen:ut,sheenColorMap:ie,sheenRoughnessMap:j,specularMap:ae,specularColorMap:Te,specularIntensityMap:U,transmission:Me,transmissionMap:oe,thicknessMap:L,gradientMap:K,opaque:x.transparent===!1&&x.blending===Yr&&x.alphaToCoverage===!1,alphaMap:le,alphaTest:ue,alphaHash:ge,combine:x.combine,mapUv:xe&&f(x.map.channel),aoMapUv:Se&&f(x.aoMap.channel),lightMapUv:Ae&&f(x.lightMap.channel),bumpMapUv:Fe&&f(x.bumpMap.channel),normalMapUv:Re&&f(x.normalMap.channel),displacementMapUv:Ke&&f(x.displacementMap.channel),emissiveMapUv:ze&&f(x.emissiveMap.channel),metalnessMapUv:Le&&f(x.metalnessMap.channel),roughnessMapUv:Ve&&f(x.roughnessMap.channel),anisotropyMapUv:Xe&&f(x.anisotropyMap.channel),clearcoatMapUv:w&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:O&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:z&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(x.sheenRoughnessMap.channel),specularMapUv:ae&&f(x.specularMap.channel),specularColorMapUv:Te&&f(x.specularColorMap.channel),specularIntensityMapUv:U&&f(x.specularIntensityMap.channel),transmissionMapUv:oe&&f(x.transmissionMap.channel),thicknessMapUv:L&&f(x.thicknessMap.channel),alphaMapUv:le&&f(x.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(Re||tt),vertexNormals:!!S.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!S.attributes.uv&&(xe||le),fog:!!H,useFog:x.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||S.attributes.normal===void 0&&Re===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ne,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:S.attributes.position!==void 0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:me,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:D.filter(Z=>Z.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:be,decodeVideoTexture:xe&&x.map.isVideoTexture===!0&&Pt.getTransfer(x.map.colorSpace)===Ot,decodeVideoTextureEmissive:ze&&x.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(x.emissiveMap.colorSpace)===Ot,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===$n,flipSided:x.side===Wn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ne&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&x.extensions.multiDraw===!0||Ee)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return rt.vertexUv1s=l.has(1),rt.vertexUv2s=l.has(2),rt.vertexUv3s=l.has(3),l.clear(),rt}function v(x){let A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)A.push(I),A.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(A,x),d(A,x),A.push(i.outputColorSpace)),A.push(x.customProgramCacheKey),A.join()}function m(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapPMREM),x.push(A.envMapMaxLod),x.push(A.envMapSize),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.diffuseRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbes),x.push(A.numLightProbeGrids),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function d(x,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let A=p[x.type],I;if(A){let P=Gi[A];I=Nf.clone(P.uniforms)}else I=x.uniforms;return I}function b(x,A){let I=h.get(A);return I!==void 0?++I.usedTimes:(I=new O_(i,A,x,s),c.push(I),h.set(A,I)),I}function M(x){if(--x.usedTimes===0){let A=c.indexOf(x);c[A]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function C(x){a.remove(x)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:y,acquireProgram:b,releaseProgram:M,releaseShaderCache:C,programs:c,dispose:E}}function G_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function V_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ed(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function td(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(p){let f=0;return p.isInstancedMesh&&(f+=2),p.isSkinnedMesh&&(f+=1),f}function a(p,f,g,v,m,d){let y=i[e];return y===void 0?(y={id:p.id,object:p,geometry:f,material:g,materialVariant:o(p),groupOrder:v,renderOrder:p.renderOrder,z:m,group:d},i[e]=y):(y.id=p.id,y.object=p,y.geometry=f,y.material=g,y.materialVariant=o(p),y.groupOrder=v,y.renderOrder=p.renderOrder,y.z=m,y.group=d),e++,y}function l(p,f,g,v,m,d,y){y.reversedDepth===!0&&(m=-m);let b=a(p,f,g,v,m,d);g.transmission>0?n.push(b):g.transparent===!0?s.push(b):t.push(b)}function c(p,f,g,v,m,d){let y=a(p,f,g,v,m,d);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function h(p,f){t.length>1&&t.sort(p||V_),n.length>1&&n.sort(f||ed),s.length>1&&s.sort(f||ed)}function u(){for(let p=e,f=i.length;p<f;p++){let g=i[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function H_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new td,i.set(n,[o])):s>=r.length?(o=new td,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function W_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new st};break;case"SpotLight":t={position:new V,direction:new V,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function X_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var q_=0;function Y_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Z_(i){let e=new W_,t=X_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let s=new V,r=new qt,o=new qt;function a(c){let h=0,u=0,p=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,g=0,v=0,m=0,d=0,y=0,b=0,M=0,C=0,E=0,x=0,A=0,I=0,P=0;c.sort(Y_);for(let D=0,H=c.length;D<H;D++){let S=c[D],k=S.color,N=S.intensity,G=S.distance,ee=null;if(S.shadow&&S.shadow.map&&(S.shadow.map.texture.format===Os?ee=S.shadow.map.texture:ee=S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)h+=k.r*N,u+=k.g*N,p+=k.b*N;else if(S.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(S.sh.coefficients[B],N);P++}else if(S.isSunLight){let B=e.get(S);if(B.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let $=S.shadow,te=t.get(S);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[g]=te,n.sunShadowMap[g]=ee;let me=$.getViewportCount();for(let we=0;we<me;we++)n.sunShadowMatrix[v+we]=$.getMatrix(we),n.sunShadowCascade[v+we]=$._cascadeData[we];v+=me,g++}n.sun[f]=B,f++}else if(S.isDirectionalLight){let B=e.get(S);if(B.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let $=S.shadow,te=t.get(S);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize=$.mapSize,n.directionalShadow[m]=te,n.directionalShadowMap[m]=ee,n.directionalShadowMatrix[m]=S.shadow.matrix,C++}n.directional[m]=B,m++}else if(S.isSpotLight){let B=e.get(S);B.position.setFromMatrixPosition(S.matrixWorld),B.color.copy(k).multiplyScalar(N),B.distance=G,B.coneCos=Math.cos(S.angle),B.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),B.decay=S.decay,n.spot[y]=B;let $=S.shadow;if(S.map&&(n.spotLightMap[A]=S.map,A++,$.updateMatrices(S),S.castShadow&&I++),n.spotLightMatrix[y]=$.matrix,S.castShadow){let te=t.get(S);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize=$.mapSize,n.spotShadow[y]=te,n.spotShadowMap[y]=ee,x++}y++}else if(S.isRectAreaLight){let B=e.get(S);B.color.copy(k).multiplyScalar(N),B.halfWidth.set(S.width*.5,0,0),B.halfHeight.set(0,S.height*.5,0),n.rectArea[b]=B,b++}else if(S.isPointLight){let B=e.get(S);if(B.color.copy(S.color).multiplyScalar(S.intensity),B.distance=S.distance,B.decay=S.decay,S.castShadow){let $=S.shadow,te=t.get(S);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize=$.mapSize,te.shadowCameraNear=$.camera.near,te.shadowCameraFar=$.camera.far,n.pointShadow[d]=te,n.pointShadowMap[d]=ee,n.pointShadowMatrix[d]=S.shadow.matrix,E++}n.point[d]=B,d++}else if(S.isHemisphereLight){let B=e.get(S);B.skyColor.copy(S.color).multiplyScalar(N),B.groundColor.copy(S.groundColor).multiplyScalar(N),n.hemi[M]=B,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Je.LTC_FLOAT_1,n.rectAreaLTC2=Je.LTC_FLOAT_2):(n.rectAreaLTC1=Je.LTC_HALF_1,n.rectAreaLTC2=Je.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let R=n.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==d||R.spotLength!==y||R.rectAreaLength!==b||R.hemiLength!==M||R.numSunShadows!==g||R.numDirectionalShadows!==C||R.numPointShadows!==E||R.numSpotShadows!==x||R.numSpotMaps!==A||R.numLightProbes!==P)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=b,n.point.length=d,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+A-I,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=P,R.sunLength=f,R.directionalLength=m,R.pointLength=d,R.spotLength=y,R.rectAreaLength=b,R.hemiLength=M,R.numSunShadows=g,R.numDirectionalShadows=C,R.numPointShadows=E,R.numSpotShadows=x,R.numSpotMaps=A,R.numLightProbes=P,n.version=q_++)}function l(c,h){let u=0,p=0,f=0,g=0,v=0,m=0,d=h.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let M=c[y];if(M.isSunLight){let C=n.sun[u];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(d),u++}else if(M.isDirectionalLight){let C=n.directional[p];C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(d),p++}else if(M.isSpotLight){let C=n.spot[g];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(d),C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(d),g++}else if(M.isRectAreaLight){let C=n.rectArea[v];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(d),o.identity(),r.copy(M.matrixWorld),r.premultiply(d),o.extractRotation(r),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let C=n.point[f];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(d),f++}else if(M.isHemisphereLight){let C=n.hemi[m];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(d),m++}}}return{setup:a,setupView:l,state:n}}function nd(i){let e=new Z_(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,p)=>u.priority-p.priority||u.id-p.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function J_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new nd(i),e.set(s,[a])):r>=o.length?(a=new nd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var $_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K_=`uniform sampler2D shadow_pass;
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
}`,Q_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],j_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],id=new qt,Qo=new V,zh=new V;function ev(i,e,t){let n=new Ts,s=new De,r=new De,o=new Ht,a=new rl,l=new ol,c={},h=t.maxTextureSize,u={[Us]:Wn,[Wn]:Us,[$n]:$n},p=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:$_,fragmentShader:K_}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ut;g.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new vt(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ho;let d=this.type;this.render=function(E,x,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Zu&&(at("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ho);let I=i.getRenderTarget(),P=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),D=i.state;D.setBlending(or),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let H=d!==this.type;H&&x.traverse(function(S){S.material&&(Array.isArray(S.material)?S.material.forEach(k=>k.needsUpdate=!0):S.material.needsUpdate=!0)});for(let S=0,k=E.length;S<k;S++){let N=E[S],G=N.shadow;if(G===void 0){at("WebGLShadowMap:",N,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let ee=G.getFrameExtents();s.multiply(ee),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,G.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=B,G.map===null||H===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===qr){if(N.isPointLight){at("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Rn(s.x,s.y,{format:Os,type:hi,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),G.map.texture.name=N.name+".shadowMap",G.map.depthTexture=new rs(s.x,s.y,Ei),G.map.depthTexture.name=N.name+".shadowMapDepth",G.map.depthTexture.format=ns,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Tn,G.map.depthTexture.magFilter=Tn}else N.isPointLight?(G.map=new ea(s.x),G.map.depthTexture=new Ao(s.x,Ai)):(G.map=new Rn(s.x,s.y),G.map.depthTexture=new rs(s.x,s.y,Ai)),G.map.depthTexture.name=N.name+".shadowMap",G.map.depthTexture.format=ns,this.type===Ho?(G.map.depthTexture.compareFunction=B?Th:wh,G.map.depthTexture.minFilter=Vn,G.map.depthTexture.magFilter=Vn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Tn,G.map.depthTexture.magFilter=Tn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let $=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();N.isPointLight!==!0&&G.updateMatrices(N,A);let te=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:A.layers;for(let me=0;me<$;me++){let we=G.getCamera(me);if(N.isPointLight){let Q=G.camera,pe=G.matrix,ye=N.distance||Q.far;ye!==Q.far&&(Q.far=ye,Q.updateProjectionMatrix()),Qo.setFromMatrixPosition(N.matrixWorld),Q.position.copy(Qo),zh.copy(Q.position),zh.add(Q_[me]),Q.up.copy(j_[me]),Q.lookAt(zh),Q.updateMatrixWorld(),pe.makeTranslation(-Qo.x,-Qo.y,-Qo.z),id.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),G._frustum.setFromProjectionMatrix(id,Q.coordinateSystem,Q.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,me),i.clear();else{me===0&&(i.setRenderTarget(G.map),i.clear());let Q=G.getViewport(me);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),D.viewport(o)}n=G.getFrustum(me),M(x,A,we,N,te,this.type)}G.isPointLightShadow!==!0&&this.type===qr&&y(G,A),G.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(I,P,R)};function y(E,x){let A=e.update(v);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Rn(s.x,s.y,{format:Os,type:hi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),p.uniforms.shadow_pass.value=E.map.depthTexture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,A,p,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,A,f,v,null)}function b(E,x,A,I){let P=null,R=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)P=R;else if(P=A.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=P.uuid,H=x.uuid,S=c[D];S===void 0&&(S={},c[D]=S);let k=S[H];k===void 0&&(k=P.clone(),S[H]=k,x.addEventListener("dispose",C)),P=k}if(P.visible=x.visible,P.wireframe=x.wireframe,I===qr?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:u[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,A.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let D=i.properties.get(P);D.light=A}return P}function M(E,x,A,I,P,R){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&R===qr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let S=e.update(E),k=E.material;if(Array.isArray(k)){let N=S.groups;for(let G=0,ee=N.length;G<ee;G++){let B=N[G],$=k[B.materialIndex];if($&&$.visible){let te=b(E,$,I,R);E.onBeforeShadow(i,E,x,A,S,te,B),i.renderBufferDirect(A,null,S,te,E,B),E.onAfterShadow(i,E,x,A,S,te,B)}}}else if(k.visible){let N=b(E,k,I,R);E.onBeforeShadow(i,E,x,A,S,N,null),i.renderBufferDirect(A,null,S,N,E,null),E.onAfterShadow(i,E,x,A,S,N,null)}}let H=E.children;for(let S=0,k=H.length;S<k;S++)M(H[S],x,A,I,P,R)}function C(E){E.target.removeEventListener("dispose",C);for(let A in c){let I=c[A],P=E.target.uuid;P in I&&(I[P].dispose(),delete I[P])}}}function tv(i,e){function t(){let U=!1,oe=new Ht,L=null,K=new Ht(0,0,0,0);return{setMask:function(le){L!==le&&!U&&(i.colorMask(le,le,le,le),L=le)},setLocked:function(le){U=le},setClear:function(le,ue,ge,Ne,be){be===!0&&(le*=Ne,ue*=Ne,ge*=Ne),oe.set(le,ue,ge,Ne),K.equals(oe)===!1&&(i.clearColor(le,ue,ge,Ne),K.copy(oe))},reset:function(){U=!1,L=null,K.set(-1,0,0,0)}}}function n(){let U=!1,oe=!1,L=null,K=null,le=null;return{setReversed:function(ue){if(oe!==ue){let ge=e.get("EXT_clip_control");ue?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),oe=ue;let Ne=le;le=null,this.setClear(Ne)}},getReversed:function(){return oe},setTest:function(ue){ue?ne(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(ue){L!==ue&&!U&&(i.depthMask(ue),L=ue)},setFunc:function(ue){if(oe&&(ue=Cf[ue]),K!==ue){switch(ue){case Oa:i.depthFunc(i.NEVER);break;case Ba:i.depthFunc(i.ALWAYS);break;case za:i.depthFunc(i.LESS);break;case Pr:i.depthFunc(i.LEQUAL);break;case ka:i.depthFunc(i.EQUAL);break;case Ga:i.depthFunc(i.GEQUAL);break;case Va:i.depthFunc(i.GREATER);break;case Ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=ue}},setLocked:function(ue){U=ue},setClear:function(ue){le!==ue&&(le=ue,oe&&(ue=1-ue),i.clearDepth(ue))},reset:function(){U=!1,L=null,K=null,le=null,oe=!1}}}function s(){let U=!1,oe=null,L=null,K=null,le=null,ue=null,ge=null,Ne=null,be=null;return{setTest:function(je){U||(je?ne(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(je){oe!==je&&!U&&(i.stencilMask(je),oe=je)},setFunc:function(je,rt,Z){(L!==je||K!==rt||le!==Z)&&(i.stencilFunc(je,rt,Z),L=je,K=rt,le=Z)},setOp:function(je,rt,Z){(ue!==je||ge!==rt||Ne!==Z)&&(i.stencilOp(je,rt,Z),ue=je,ge=rt,Ne=Z)},setLocked:function(je){U=je},setClear:function(je){be!==je&&(i.clearStencil(je),be=je)},reset:function(){U=!1,oe=null,L=null,K=null,le=null,ue=null,ge=null,Ne=null,be=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},p={},f=new WeakMap,g=[],v=null,m=!1,d=null,y=null,b=null,M=null,C=null,E=null,x=null,A=new st(0,0,0),I=0,P=!1,R=null,D=null,H=null,S=null,k=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ee=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(B)[1]),G=ee>=1):B.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),G=ee>=2);let $=null,te={},me=i.getParameter(i.SCISSOR_BOX),we=i.getParameter(i.VIEWPORT),Q=new Ht().fromArray(me),pe=new Ht().fromArray(we);function ye(U,oe,L,K){let le=new Uint8Array(4),ue=i.createTexture();i.bindTexture(U,ue),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ge=0;ge<L;ge++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(oe+ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return ue}let he={};he[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(i.DEPTH_TEST),o.setFunc(Pr),Fe(!1),Re(ih),ne(i.CULL_FACE),Se(or);function ne(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Pe(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ee(U,oe){return p[U]!==oe?(i.bindFramebuffer(U,oe),p[U]=oe,U===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=oe),U===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function xe(U,oe){let L=g,K=!1;if(U){L=f.get(oe),L===void 0&&(L=[],f.set(oe,L));let le=U.textures;if(L.length!==le.length||L[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,ge=le.length;ue<ge;ue++)L[ue]=i.COLOR_ATTACHMENT0+ue;L.length=le.length,K=!0}}else L[0]!==i.BACK&&(L[0]=i.BACK,K=!0);K&&i.drawBuffers(L)}function de(U){return v!==U?(i.useProgram(U),v=U,!0):!1}let Be={[ar]:i.FUNC_ADD,[$u]:i.FUNC_SUBTRACT,[Ku]:i.FUNC_REVERSE_SUBTRACT};Be[Qu]=i.MIN,Be[ju]=i.MAX;let se={[ef]:i.ZERO,[tf]:i.ONE,[nf]:i.SRC_COLOR,[oh]:i.SRC_ALPHA,[cf]:i.SRC_ALPHA_SATURATE,[af]:i.DST_COLOR,[rf]:i.DST_ALPHA,[sf]:i.ONE_MINUS_SRC_COLOR,[ah]:i.ONE_MINUS_SRC_ALPHA,[lf]:i.ONE_MINUS_DST_COLOR,[of]:i.ONE_MINUS_DST_ALPHA,[hf]:i.CONSTANT_COLOR,[uf]:i.ONE_MINUS_CONSTANT_COLOR,[ff]:i.CONSTANT_ALPHA,[df]:i.ONE_MINUS_CONSTANT_ALPHA};function Se(U,oe,L,K,le,ue,ge,Ne,be,je){if(U===or){m===!0&&(Pe(i.BLEND),m=!1);return}if(m===!1&&(ne(i.BLEND),m=!0),U!==Ju){if(U!==d||je!==P){if((y!==ar||C!==ar)&&(i.blendEquation(i.FUNC_ADD),y=ar,C=ar),je)switch(U){case Yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case li:i.blendFunc(i.ONE,i.ONE);break;case sh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:pt("WebGLState: Invalid blending: ",U);break}else switch(U){case Yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case li:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sh:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rh:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",U);break}b=null,M=null,E=null,x=null,A.set(0,0,0),I=0,d=U,P=je}return}le=le||oe,ue=ue||L,ge=ge||K,(oe!==y||le!==C)&&(i.blendEquationSeparate(Be[oe],Be[le]),y=oe,C=le),(L!==b||K!==M||ue!==E||ge!==x)&&(i.blendFuncSeparate(se[L],se[K],se[ue],se[ge]),b=L,M=K,E=ue,x=ge),(Ne.equals(A)===!1||be!==I)&&(i.blendColor(Ne.r,Ne.g,Ne.b,be),A.copy(Ne),I=be),d=U,P=!1}function Ae(U,oe){U.side===$n?Pe(i.CULL_FACE):ne(i.CULL_FACE);let L=U.side===Wn;oe&&(L=!L),Fe(L),U.blending===Yr&&U.transparent===!1?Se(or):Se(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let K=U.stencilWrite;a.setTest(K),K&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ze(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(U){R!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),R=U)}function Re(U){U!==qu?(ne(i.CULL_FACE),U!==D&&(U===ih?i.cullFace(i.BACK):U===Yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),D=U}function Ke(U){U!==H&&(G&&i.lineWidth(U),H=U)}function ze(U,oe,L){U?(ne(i.POLYGON_OFFSET_FILL),(S!==oe||k!==L)&&(S=oe,k=L,o.getReversed()&&(oe=-oe,L=-L),i.polygonOffset(oe,L))):Pe(i.POLYGON_OFFSET_FILL)}function Le(U){U?ne(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function Ve(U){U===void 0&&(U=i.TEXTURE0+N-1),$!==U&&(i.activeTexture(U),$=U)}function tt(U,oe,L){L===void 0&&($===null?L=i.TEXTURE0+N-1:L=$);let K=te[L];K===void 0&&(K={type:void 0,texture:void 0},te[L]=K),(K.type!==U||K.texture!==oe)&&($!==L&&(i.activeTexture(L),$=L),i.bindTexture(U,oe||he[U]),K.type=U,K.texture=oe)}function F(){let U=te[$];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function $e(){try{i.compressedTexImage2D(...arguments)}catch(U){pt("WebGLState:",U)}}function ke(){try{i.compressedTexImage3D(...arguments)}catch(U){pt("WebGLState:",U)}}function Qe(){try{i.texSubImage2D(...arguments)}catch(U){pt("WebGLState:",U)}}function re(){try{i.texSubImage3D(...arguments)}catch(U){pt("WebGLState:",U)}}function ut(){try{i.compressedTexSubImage2D(...arguments)}catch(U){pt("WebGLState:",U)}}function Me(){try{i.compressedTexSubImage3D(...arguments)}catch(U){pt("WebGLState:",U)}}function Xe(){try{i.texStorage2D(...arguments)}catch(U){pt("WebGLState:",U)}}function w(){try{i.texStorage3D(...arguments)}catch(U){pt("WebGLState:",U)}}function _(){try{i.texImage2D(...arguments)}catch(U){pt("WebGLState:",U)}}function X(){try{i.texImage3D(...arguments)}catch(U){pt("WebGLState:",U)}}function O(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function z(U,oe){u[U]!==oe&&(i.pixelStorei(U,oe),u[U]=oe)}function ce(U){Q.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Q.copy(U))}function ie(U){pe.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),pe.copy(U))}function j(U,oe){let L=c.get(oe);L===void 0&&(L=new WeakMap,c.set(oe,L));let K=L.get(U);K===void 0&&(K=i.getUniformBlockIndex(oe,U.name),i.uniformBlockBinding(oe,K,K),L.set(U,K))}function ae(U,oe,L){let le=c.get(oe).get(U);l[le]!==L&&(i.bindBufferBase(i.UNIFORM_BUFFER,le,L),l[le]=L)}function Te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,te={},p={},l={},f=new WeakMap,g=[],v=null,m=!1,d=null,y=null,b=null,M=null,C=null,E=null,x=null,A=new st(0,0,0),I=0,P=!1,R=null,D=null,H=null,S=null,k=null,Q.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ne,disable:Pe,bindFramebuffer:Ee,drawBuffers:xe,useProgram:de,setBlending:Se,setMaterial:Ae,setFlipSided:Fe,setCullFace:Re,setLineWidth:Ke,setPolygonOffset:ze,setScissorTest:Le,activeTexture:Ve,bindTexture:tt,unbindTexture:F,compressedTexImage2D:$e,compressedTexImage3D:ke,texImage2D:_,texImage3D:X,pixelStorei:z,getParameter:O,updateUBOMapping:j,uniformBlockBinding:ae,texStorage2D:Xe,texStorage3D:w,texSubImage2D:Qe,texSubImage3D:re,compressedTexSubImage2D:ut,compressedTexSubImage3D:Me,scissor:ce,viewport:ie,reset:Te}}function nv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new De,h=new WeakMap,u=new Set,p,f=new WeakMap,g=new Set,v=new FinalizationRegistry(w=>g.delete(w)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(w,_){return m?new OffscreenCanvas(w,_):Lr("canvas")}function y(w,_,X){let O=1,z=Xe(w);if((z.width>X||z.height>X)&&(O=X/Math.max(z.width,z.height)),O<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ce=Math.floor(O*z.width),ie=Math.floor(O*z.height);p===void 0&&(p=d(ce,ie));let j=_?d(ce,ie):p;return j.width=ce,j.height=ie,j.getContext("2d").drawImage(w,0,0,ce,ie),at("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+ce+"x"+ie+")."),j}else return"data"in w&&at("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),w;return w}function b(w){return w.generateMipmaps}function M(w){i.generateMipmap(w)}function C(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(w,_,X,O,z,ce=!1){if(w!==null){if(i[w]!==void 0)return i[w];at("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ie;O&&(ie=e.get("EXT_texture_norm16"),ie||at("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=_;if(_===i.RED&&(X===i.FLOAT&&(j=i.R32F),X===i.HALF_FLOAT&&(j=i.R16F),X===i.UNSIGNED_BYTE&&(j=i.R8),X===i.UNSIGNED_SHORT&&ie&&(j=ie.R16_EXT),X===i.SHORT&&ie&&(j=ie.R16_SNORM_EXT)),_===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.R8UI),X===i.UNSIGNED_SHORT&&(j=i.R16UI),X===i.UNSIGNED_INT&&(j=i.R32UI),X===i.BYTE&&(j=i.R8I),X===i.SHORT&&(j=i.R16I),X===i.INT&&(j=i.R32I)),_===i.RG&&(X===i.FLOAT&&(j=i.RG32F),X===i.HALF_FLOAT&&(j=i.RG16F),X===i.UNSIGNED_BYTE&&(j=i.RG8),X===i.UNSIGNED_SHORT&&ie&&(j=ie.RG16_EXT),X===i.SHORT&&ie&&(j=ie.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RG8UI),X===i.UNSIGNED_SHORT&&(j=i.RG16UI),X===i.UNSIGNED_INT&&(j=i.RG32UI),X===i.BYTE&&(j=i.RG8I),X===i.SHORT&&(j=i.RG16I),X===i.INT&&(j=i.RG32I)),_===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RGB8UI),X===i.UNSIGNED_SHORT&&(j=i.RGB16UI),X===i.UNSIGNED_INT&&(j=i.RGB32UI),X===i.BYTE&&(j=i.RGB8I),X===i.SHORT&&(j=i.RGB16I),X===i.INT&&(j=i.RGB32I)),_===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),X===i.UNSIGNED_INT&&(j=i.RGBA32UI),X===i.BYTE&&(j=i.RGBA8I),X===i.SHORT&&(j=i.RGBA16I),X===i.INT&&(j=i.RGBA32I)),_===i.RGB&&(X===i.UNSIGNED_SHORT&&ie&&(j=ie.RGB16_EXT),X===i.SHORT&&ie&&(j=ie.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),_===i.RGBA){let ae=ce?vo:Pt.getTransfer(z);X===i.FLOAT&&(j=i.RGBA32F),X===i.HALF_FLOAT&&(j=i.RGBA16F),X===i.UNSIGNED_BYTE&&(j=ae===Ot?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&ie&&(j=ie.RGBA16_EXT),X===i.SHORT&&ie&&(j=ie.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(w,_){let X;return w?_===null||_===Ai||_===cr?X=i.DEPTH24_STENCIL8:_===Ei?X=i.DEPTH32F_STENCIL8:_===Jr&&(X=i.DEPTH24_STENCIL8,at("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Ai||_===cr?X=i.DEPTH_COMPONENT24:_===Ei?X=i.DEPTH_COMPONENT32F:_===Jr&&(X=i.DEPTH_COMPONENT16),X}function A(w,_){return b(w)===!0||w.isFramebufferTexture&&w.minFilter!==Tn&&w.minFilter!==Vn?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function I(w){let _=new WeakRef(w);n.get(w).__ref=_,g.add(_),v.register(w,_,_)}function P(w){let _=n.get(w).__ref;_!==void 0&&(g.delete(_),v.unregister(_))}function R(w){H(w.target)}function D(w){S(w.target)}function H(w){w.removeEventListener("dispose",R),P(w),N(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&u.delete(w)}function S(w){w.removeEventListener("dispose",D),P(w),ee(w)}function k(){for(let w of g){let _=w.deref();_!==void 0&&(_.isRenderTarget===!0?S(_):H(_))}g.clear(),u.clear()}function N(w){let _=n.get(w);if(_.__webglInit===void 0)return;let X=w.source,O=f.get(X);if(O){let z=O[_.__cacheKey];z.usedTimes--,z.usedTimes===0&&G(w),Object.keys(O).length===0&&f.delete(X)}n.remove(w)}function G(w){let _=n.get(w);i.deleteTexture(_.__webglTexture);let X=w.source,O=f.get(X);delete O[_.__cacheKey],o.memory.textures--}function ee(w){let _=n.get(w);_.__depthDisposeCallback&&_.__depthDisposeCallback();let X=w.depthTexture;if(X&&X.renderTarget===w&&H(X),w.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(_.__webglFramebuffer[z]))for(let ce=0;ce<_.__webglFramebuffer[z].length;ce++)i.deleteFramebuffer(_.__webglFramebuffer[z][ce]);else i.deleteFramebuffer(_.__webglFramebuffer[z]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[z])}else{if(Array.isArray(_.__webglFramebuffer))for(let z=0;z<_.__webglFramebuffer.length;z++)i.deleteFramebuffer(_.__webglFramebuffer[z]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let z=0;z<_.__webglColorRenderbuffer.length;z++)_.__webglColorRenderbuffer[z]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[z]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let O=w.textures;for(let z=0,ce=O.length;z<ce;z++){let ie=n.get(O[z]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(O[z])}n.remove(w)}let B=0;function $(){B=0}function te(){return B}function me(w){B=w}function we(){let w=B;return w>=s.maxTextures&&at("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,w}function Q(w){let _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.mipmapsAutoUpdate),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function pe(w,_){let X=n.get(w);if(w.isVideoTexture&&ut(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&X.__version!==w.version){let O=w.image;if(O===null)at("WebGLRenderer: Texture marked for update but no image data found.");else if(O.complete===!1)at("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(X,w,_);return}}else w.isExternalTexture&&(X.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+_)}function ye(w,_){let X=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&X.__version!==w.version){Ae(X,w,_);return}else w.isExternalTexture&&(X.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+_)}function he(w,_){let X=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&X.__version!==w.version){Ae(X,w,_);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+_)}function ne(w,_){let X=n.get(w);if(w.version>0&&X.__version!==w.version){Fe(X,w,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+_)}let Pe={[Wa]:i.REPEAT,[Fi]:i.CLAMP_TO_EDGE,[Xa]:i.MIRRORED_REPEAT},Ee={[Tn]:i.NEAREST,[gf]:i.NEAREST_MIPMAP_NEAREST,[Wo]:i.NEAREST_MIPMAP_LINEAR,[Vn]:i.LINEAR,[vl]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},xe={[yf]:i.NEVER,[Ah]:i.ALWAYS,[Mf]:i.LESS,[wh]:i.LEQUAL,[Sf]:i.EQUAL,[Th]:i.GEQUAL,[bf]:i.GREATER,[wf]:i.NOTEQUAL};function de(w,_){if(_.type===Ei&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Vn||_.magFilter===vl||_.magFilter===Wo||_.magFilter===ci||_.minFilter===Vn||_.minFilter===vl||_.minFilter===Wo||_.minFilter===ci)&&at("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,Pe[_.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Pe[_.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Pe[_.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,Ee[_.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,Ee[_.minFilter]),_.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,xe[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Tn||_.minFilter!==Wo&&_.minFilter!==ci||_.type===Ei&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Be(w,_){let X=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",R),I(_));let O=_.source,z=f.get(O);z===void 0&&(z={},f.set(O,z));let ce=Q(_);if(ce!==w.__cacheKey){z[ce]===void 0&&(z[ce]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),z[ce].usedTimes++;let ie=z[w.__cacheKey];ie!==void 0&&(z[w.__cacheKey].usedTimes--,ie.usedTimes===0&&G(_)),w.__cacheKey=ce,w.__webglTexture=z[ce].texture}return X}function se(w,_,X){return Math.floor(Math.floor(w/X)/_)}function Se(w,_,X,O){let ce=w.updateRanges;if(ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,X,O,_.data);else{ce.sort((U,oe)=>U.start-oe.start);let ie=0;for(let U=1;U<ce.length;U++){let oe=ce[ie],L=ce[U],K=oe.start+oe.count,le=se(L.start,_.width,4),ue=se(oe.start,_.width,4);L.start<=K+1&&le===ue&&se(L.start+L.count-1,_.width,4)===le?oe.count=Math.max(oe.count,L.start+L.count-oe.start):(++ie,ce[ie]=L)}ce.length=ie+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),ae=t.getParameter(i.UNPACK_SKIP_PIXELS),Te=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let U=0,oe=ce.length;U<oe;U++){let L=ce[U],K=Math.floor(L.start/4),le=Math.ceil(L.count/4),ue=K%_.width,ge=Math.floor(K/_.width),Ne=le,be=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge),t.texSubImage2D(i.TEXTURE_2D,0,ue,ge,Ne,be,X,O,_.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te)}}function Ae(w,_,X){let O=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(O=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(O=i.TEXTURE_3D);let z=Be(w,_),ce=_.source;t.bindTexture(O,w.__webglTexture,i.TEXTURE0+X);let ie=n.get(ce);if(ce.version!==ie.__version||z===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let be=Pt.getPrimaries(Pt.workingColorSpace),je=_.colorSpace===cs?null:Pt.getPrimaries(_.colorSpace),rt=_.colorSpace===cs||be===je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let ae=y(_.image,!1,s.maxTextureSize);ae=Me(_,ae);let Te=r.convert(_.format,_.colorSpace),U=r.convert(_.type),oe=E(_.internalFormat,Te,U,_.normalized,_.colorSpace,_.isVideoTexture);de(O,_);let L,K=_.mipmaps,le=_.isVideoTexture!==!0,ue=ie.__version===void 0||z===!0,ge=ce.dataReady,Ne=A(_,ae);if(_.isDepthTexture)oe=x(_.format===ls,_.type),ue&&(le?t.texStorage2D(i.TEXTURE_2D,1,oe,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,oe,ae.width,ae.height,0,Te,U,null));else if(_.isDataTexture)if(K.length>0){le&&ue&&t.texStorage2D(i.TEXTURE_2D,Ne,oe,K[0].width,K[0].height);for(let be=0,je=K.length;be<je;be++)L=K[be],le?ge&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,L.width,L.height,Te,U,L.data):t.texImage2D(i.TEXTURE_2D,be,oe,L.width,L.height,0,Te,U,L.data);_.generateMipmaps=!1}else le?(ue&&t.texStorage2D(i.TEXTURE_2D,Ne,oe,ae.width,ae.height),ge&&Se(_,ae,Te,U)):t.texImage2D(i.TEXTURE_2D,0,oe,ae.width,ae.height,0,Te,U,ae.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){le&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,oe,K[0].width,K[0].height,ae.depth);for(let be=0,je=K.length;be<je;be++)if(L=K[be],_.format!==ui)if(Te!==null)if(le){if(ge)if(_.layerUpdates.size>0){let rt=Oh(L.width,L.height,_.format,_.type);for(let Z of _.layerUpdates){let Ge=L.data.subarray(Z*rt/L.data.BYTES_PER_ELEMENT,(Z+1)*rt/L.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,Z,L.width,L.height,1,Te,Ge)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,L.width,L.height,ae.depth,Te,L.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,be,oe,L.width,L.height,ae.depth,0,L.data,0,0);else at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,L.width,L.height,ae.depth,Te,U,L.data):t.texImage3D(i.TEXTURE_2D_ARRAY,be,oe,L.width,L.height,ae.depth,0,Te,U,L.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{le&&ue&&t.texStorage2D(i.TEXTURE_2D,Ne,oe,K[0].width,K[0].height);for(let be=0,je=K.length;be<je;be++)L=K[be],_.format!==ui?Te!==null?le?ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,be,0,0,L.width,L.height,Te,L.data):t.compressedTexImage2D(i.TEXTURE_2D,be,oe,L.width,L.height,0,L.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?ge&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,L.width,L.height,Te,U,L.data):t.texImage2D(i.TEXTURE_2D,be,oe,L.width,L.height,0,Te,U,L.data)}else if(_.isDataArrayTexture)if(le){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,oe,ae.width,ae.height,ae.depth),ge)if(_.layerUpdates.size>0){let be=Oh(ae.width,ae.height,_.format,_.type);for(let je of _.layerUpdates){let rt=ae.data.subarray(je*be/ae.data.BYTES_PER_ELEMENT,(je+1)*be/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,je,ae.width,ae.height,1,Te,U,rt)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Te,U,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,oe,ae.width,ae.height,ae.depth,0,Te,U,ae.data);else if(_.isData3DTexture)le?(ue&&t.texStorage3D(i.TEXTURE_3D,Ne,oe,ae.width,ae.height,ae.depth),ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Te,U,ae.data)):t.texImage3D(i.TEXTURE_3D,0,oe,ae.width,ae.height,ae.depth,0,Te,U,ae.data);else if(_.isFramebufferTexture){if(ue)if(le)t.texStorage2D(i.TEXTURE_2D,Ne,oe,ae.width,ae.height);else{let be=ae.width,je=ae.height;for(let rt=0;rt<Ne;rt++)t.texImage2D(i.TEXTURE_2D,rt,oe,be,je,0,Te,U,null),be>>=1,je>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){let be=i.canvas;if(be.hasAttribute("layoutsubtree")||be.setAttribute("layoutsubtree","true"),ae.parentNode!==be){be.appendChild(ae),u.add(_),be.onpaint=je=>{let rt=je.changedElements;for(let Z of u)rt.includes(Z.image)&&(Z.needsUpdate=!0)},be.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ae);else{let rt=i.RGBA,Z=i.RGBA,Ge=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,rt,Z,Ge,ae)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(K.length>0){if(le&&ue){let be=Xe(K[0]);t.texStorage2D(i.TEXTURE_2D,Ne,oe,be.width,be.height)}for(let be=0,je=K.length;be<je;be++)L=K[be],le?ge&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,Te,U,L):t.texImage2D(i.TEXTURE_2D,be,oe,Te,U,L);_.generateMipmaps=!1}else if(le){if(ue){let be=Xe(ae);t.texStorage2D(i.TEXTURE_2D,Ne,oe,be.width,be.height)}ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,U,ae)}else t.texImage2D(i.TEXTURE_2D,0,oe,Te,U,ae);b(_)&&_.mipmapsAutoUpdate===!0&&M(O),ie.__version=ce.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function Fe(w,_,X){if(_.image.length!==6)return;let O=Be(w,_),z=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+X);let ce=n.get(z);if(z.version!==ce.__version||O===!0){t.activeTexture(i.TEXTURE0+X);let ie=Pt.getPrimaries(Pt.workingColorSpace),j=_.colorSpace===cs?null:Pt.getPrimaries(_.colorSpace),ae=_.colorSpace===cs||ie===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Te=_.isCompressedTexture||_.image[0].isCompressedTexture,U=_.image[0]&&_.image[0].isDataTexture,oe=[];for(let Z=0;Z<6;Z++)!Te&&!U?oe[Z]=y(_.image[Z],!0,s.maxCubemapSize):oe[Z]=U?_.image[Z].image:_.image[Z],oe[Z]=Me(_,oe[Z]);let L=oe[0],K=r.convert(_.format,_.colorSpace),le=r.convert(_.type),ue=E(_.internalFormat,K,le,_.normalized,_.colorSpace),ge=_.isVideoTexture!==!0,Ne=ce.__version===void 0||O===!0,be=z.dataReady,je=A(_,L);de(i.TEXTURE_CUBE_MAP,_);let rt;if(_.isDepthTexture){if(ue=x(_.format===ls,_.type),Ne)if(ge)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ue,L.width,L.height);else for(let Z=0;Z<6;Z++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,ue,L.width,L.height,0,K,le,null)}else if(Te){ge&&Ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,je,ue,L.width,L.height);for(let Z=0;Z<6;Z++){rt=oe[Z].mipmaps;for(let Ge=0;Ge<rt.length;Ge++){let J=rt[Ge];_.format!==ui?K!==null?ge?be&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ge,0,0,J.width,J.height,K,J.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ge,ue,J.width,J.height,0,J.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ge,0,0,J.width,J.height,K,le,J.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ge,ue,J.width,J.height,0,K,le,J.data)}}}else{if(rt=_.mipmaps,ge&&Ne){rt.length>0&&je++;let Z=Xe(oe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,je,ue,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(U){ge?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,oe[Z].width,oe[Z].height,K,le,oe[Z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,ue,oe[Z].width,oe[Z].height,0,K,le,oe[Z].data);for(let Ge=0;Ge<rt.length;Ge++){let _e=rt[Ge].image[Z].image;ge?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ge+1,0,0,_e.width,_e.height,K,le,_e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ge+1,ue,_e.width,_e.height,0,K,le,_e.data)}}else{ge?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,K,le,oe[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,ue,K,le,oe[Z]);for(let Ge=0;Ge<rt.length;Ge++){let J=rt[Ge];ge?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ge+1,0,0,K,le,J.image[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ge+1,ue,K,le,J.image[Z])}}}b(_)&&_.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ce.__version=z.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function Re(w,_,X,O,z,ce){let ie=r.convert(X.format,X.colorSpace),j=r.convert(X.type),ae=E(X.internalFormat,ie,j,X.normalized,X.colorSpace),Te=n.get(_),U=n.get(X);if(U.__renderTarget=_,!Te.__hasExternalTextures){let oe=Math.max(1,_.width>>ce),L=Math.max(1,_.height>>ce);z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?t.texImage3D(z,ce,ae,oe,L,_.depth,0,ie,j,null):t.texImage2D(z,ce,ae,oe,L,0,ie,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),re(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,O,z,U.__webglTexture,0,Qe(_)):(z===i.TEXTURE_2D||z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,O,z,U.__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(w,_,X){if(i.bindRenderbuffer(i.RENDERBUFFER,w),_.depthBuffer){let O=_.depthTexture,z=O&&O.isDepthTexture?O.type:null,ce=x(_.stencilBuffer,z),ie=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;re(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe(_),ce,_.width,_.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe(_),ce,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ce,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,w)}else{let O=_.textures;for(let z=0;z<O.length;z++){let ce=O[z],ie=r.convert(ce.format,ce.colorSpace),j=r.convert(ce.type),ae=E(ce.internalFormat,ie,j,ce.normalized,ce.colorSpace);re(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe(_),ae,_.width,_.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe(_),ae,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ae,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ze(w,_,X){let O=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let z=n.get(_.depthTexture);z.__renderTarget=_;let ce=O?_.depthTexture.image[0]:_.depthTexture.image;(!z.__webglTexture||ce.width!==_.width||ce.height!==_.height)&&(ce.width=_.width,ce.height=_.height,_.depthTexture.needsUpdate=!0),O?ne(_.depthTexture,0):pe(_.depthTexture,0);let ie=z.__webglTexture,j=Qe(_),ae=O?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,Te=_.depthTexture.format===ls?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===ns)re(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,ae,ie,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,Te,ae,ie,0);else if(_.depthTexture.format===ls)re(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,ae,ie,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,Te,ae,ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Le(w){let _=n.get(w),X=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){let O=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),O){let z=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,O.removeEventListener("dispose",z)};O.addEventListener("dispose",z),_.__depthDisposeCallback=z}_.__boundDepthTexture=O}if(w.depthTexture&&!_.__autoAllocateDepthBuffer)if(X)for(let O=0;O<6;O++)ze(_.__webglFramebuffer[O],w,O);else w.texture.mipmaps.length>0?ze(_.__webglFramebuffer[0],w,0):ze(_.__webglFramebuffer,w,0);else if(X){_.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[O]),_.__webglDepthbuffer[O]===void 0)_.__webglDepthbuffer[O]=i.createRenderbuffer(),Ke(_.__webglDepthbuffer[O],w,!1);else{let z=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=_.__webglDepthbuffer[O];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,ce)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Ke(_.__webglDepthbuffer,w,!1);else{let z=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(w,_,X){let O=n.get(w);_!==void 0&&Re(O.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Le(w)}function tt(w){let _=w.texture,X=n.get(w),O=n.get(_);w.addEventListener("dispose",D),I(w);let z=w.textures,ce=w.isWebGLCubeRenderTarget===!0,ie=z.length>1;if(ie||(O.__webglTexture===void 0&&(O.__webglTexture=i.createTexture()),O.__version=_.version,o.memory.textures++),ce){X.__webglFramebuffer=[];for(let j=0;j<6;j++)if(_.mipmaps.length>0){X.__webglFramebuffer[j]=[];for(let ae=0;ae<_.mipmaps.length;ae++)X.__webglFramebuffer[j][ae]=i.createFramebuffer()}else X.__webglFramebuffer[j]=i.createFramebuffer()}else{if(_.mipmaps.length>0){X.__webglFramebuffer=[];for(let j=0;j<_.mipmaps.length;j++)X.__webglFramebuffer[j]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(ie)for(let j=0,ae=z.length;j<ae;j++){let Te=n.get(z[j]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&re(w)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let j=0;j<z.length;j++){let ae=z[j];X.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[j]);let Te=r.convert(ae.format,ae.colorSpace),U=r.convert(ae.type),oe=E(ae.internalFormat,Te,U,ae.normalized,ae.colorSpace,w.isXRRenderTarget===!0),L=Qe(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,L,oe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,X.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Ke(X.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture),de(i.TEXTURE_CUBE_MAP,_);for(let j=0;j<6;j++)if(_.mipmaps.length>0)for(let ae=0;ae<_.mipmaps.length;ae++)Re(X.__webglFramebuffer[j][ae],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ae);else Re(X.__webglFramebuffer[j],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);b(_)?M(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(ie){for(let j=0,ae=z.length;j<ae;j++){let Te=z[j],U=n.get(Te),oe=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(oe=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,U.__webglTexture),de(oe,Te),Re(X.__webglFramebuffer,w,Te,i.COLOR_ATTACHMENT0+j,oe,0),b(Te)&&M(oe)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(j=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,O.__webglTexture),de(j,_),_.mipmaps.length>0)for(let ae=0;ae<_.mipmaps.length;ae++)Re(X.__webglFramebuffer[ae],w,_,i.COLOR_ATTACHMENT0,j,ae);else Re(X.__webglFramebuffer,w,_,i.COLOR_ATTACHMENT0,j,0);b(_)?M(j):_.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&Le(w)}function F(w){let _=w.textures;for(let X=0,O=_.length;X<O;X++){let z=_[X];if(b(z)&&z.mipmapsAutoUpdate===!0){let ce=C(w),ie=n.get(z).__webglTexture;t.bindTexture(ce,ie),M(ce),t.unbindTexture()}}}let $e=[];function ke(w){if(w.samples>0){if(re(w)===!1){let _=w.textures,X=w.width,O=w.height,z=i.COLOR_BUFFER_BIT,ce=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=n.get(w),j=_.length>1;if(j)for(let Te=0;Te<_.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let Te=0;Te<_.length;Te++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(z|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(z|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ie.__webglColorRenderbuffer[Te]);let U=n.get(_[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,X,O,0,0,X,O,z,i.NEAREST),l===!0&&($e.length=0,$e.push(i.COLOR_ATTACHMENT0+Te),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&$e.push(ce),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$e))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let Te=0;Te<_.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,ie.__webglColorRenderbuffer[Te]);let U=n.get(_[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,U,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let _=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Qe(w){return Math.min(s.maxSamples,w.samples)}function re(w){let _=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ut(w){let _=o.render.frame;h.get(w)!==_&&(h.set(w,_),w.update())}function Me(w,_){let X=w.colorSpace,O=w.format,z=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||X!==_o&&X!==cs&&(Pt.getTransfer(X)===Ot?(O!==ui||z!==Kn)&&at("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",X)),_}function Xe(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=we,this.resetTextureUnits=$,this.getTextureUnits=te,this.setTextureUnits=me,this.setTexture2D=pe,this.setTexture2DArray=ye,this.setTexture3D=he,this.setTextureCube=ne,this.rebindTextures=Ve,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=re,this.dispose=k}function iv(i,e){function t(n,s=cs){let r,o=Pt.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===Ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xh)return i.BYTE;if(n===_h)return i.SHORT;if(n===Jr)return i.UNSIGNED_SHORT;if(n===yl)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===Ei)return i.FLOAT;if(n===hi)return i.HALF_FLOAT;if(n===Mh)return i.ALPHA;if(n===Sh)return i.RGB;if(n===ui)return i.RGBA;if(n===ns)return i.DEPTH_COMPONENT;if(n===ls)return i.DEPTH_STENCIL;if(n===bh)return i.RED;if(n===bl)return i.RED_INTEGER;if(n===Os)return i.RG;if(n===wl)return i.RG_INTEGER;if(n===Tl)return i.RGBA_INTEGER;if(n===Xo||n===qo||n===Yo||n===Zo)if(o===Ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===El||n===Cl||n===Rl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Jo||n===Ul)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pl||n===Il)return o===Ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ll)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Dl)return r.COMPRESSED_R11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Jo)return r.COMPRESSED_RG11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Gl||n===Vl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ol)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ql)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$l||n===Kl||n===Ql)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$l)return o===Ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jl||n===ec||n===$o||n===tc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===jl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rv=`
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

}`,qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Eo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dn({vertexShader:sv,fragmentShader:rv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yh=class extends Bi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,g=null,v=typeof XRWebGLBinding<"u",m=new qh,d={},y=t.getContextAttributes(),b=null,M=null,C=[],E=[],x=new De,A=null,I=null,P=new Un;P.viewport=new Ht;let R=new Un;R.viewport=new Ht;let D=[P,R],H=new xl,S=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let pe=C[Q];return pe===void 0&&(pe=new Or,C[Q]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(Q){let pe=C[Q];return pe===void 0&&(pe=new Or,C[Q]=pe),pe.getGripSpace()},this.getHand=function(Q){let pe=C[Q];return pe===void 0&&(pe=new Or,C[Q]=pe),pe.getHandSpace()};function N(Q){let pe=E.indexOf(Q.inputSource);if(pe===-1)return;let ye=C[pe];ye!==void 0&&(ye.update(Q.inputSource,Q.frame,c||o),ye.dispatchEvent({type:Q.type,data:Q.inputSource}))}function G(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",ee);for(let Q=0;Q<C.length;Q++){let pe=E[Q];pe!==null&&(E[Q]=null,C[Q].disconnect(pe))}S=null,k=null,m.reset();for(let Q in d)delete d[Q];if(e.setRenderTarget(b),f=null,p=null,u=null,s=null,M=null,we.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(x.width,x.height,!1),I!==null){let Q=I.camera;Q.fov=I.fov,Q.zoom=I.zoom,Q.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&at("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&at("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",G),s.addEventListener("inputsourceschange",ee),y.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,he=null,ne=null;y.depth&&(ne=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=y.stencil?ls:ns,he=y.stencil?cr:Ai);let Pe={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(Pe),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),M=new Rn(p.textureWidth,p.textureHeight,{format:ui,type:Kn,depthTexture:new rs(p.textureWidth,p.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let ye={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Rn(f.framebufferWidth,f.framebufferHeight,{format:ui,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),we.setContext(s),we.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(Q){for(let pe=0;pe<Q.removed.length;pe++){let ye=Q.removed[pe],he=E.indexOf(ye);he>=0&&(E[he]=null,C[he].disconnect(ye))}for(let pe=0;pe<Q.added.length;pe++){let ye=Q.added[pe],he=E.indexOf(ye);if(he===-1){for(let Pe=0;Pe<C.length;Pe++)if(Pe>=E.length){E.push(ye),he=Pe;break}else if(E[Pe]===null){E[Pe]=ye,he=Pe;break}if(he===-1)break}let ne=C[he];ne&&ne.connect(ye)}}function B(Q,pe){pe===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(pe.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let pe=Q.near,ye=Q.far;m.texture!==null&&(m.depthNear>0&&(pe=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),H.near=R.near=P.near=pe,H.far=R.far=P.far=ye,(S!==H.near||k!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),S=H.near,k=H.far),H.layers.mask=Q.layers.mask|6,P.layers.mask=H.layers.mask&-5,R.layers.mask=H.layers.mask&-3;let he=Q.parent,ne=H.cameras;B(H,he);for(let Pe=0;Pe<ne.length;Pe++)B(ne[Pe],he);H.projectionMatrix.copy(P.projectionMatrix),H.projectionMatrixInverse.copy(P.projectionMatrixInverse),I===null&&Q.isPerspectiveCamera&&(I={camera:Q,fov:Q.fov,zoom:Q.zoom}),$(Q,H,he)};function $(Q,pe,ye){ye===null?Q.matrix.copy(pe.matrixWorld):(Q.matrix.copy(ye.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(pe.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(pe.projectionMatrix),Q.projectionMatrixInverse.copy(pe.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Nr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(Q){l=Q,p!==null&&(p.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(Q){return d[Q]};let te=null;function me(Q,pe){if(h=pe.getViewerPose(c||o),g=pe,h!==null){let ye=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let he=!1;ye.length!==H.cameras.length&&(H.cameras.length=0,he=!0);for(let xe=0;xe<ye.length;xe++){let de=ye[xe],Be=null;if(f!==null)Be=f.getViewport(de);else{let Se=u.getViewSubImage(p,de);Be=Se.viewport,xe===0&&(e.setRenderTargetTextures(M,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(M))}let se=D[xe];se===void 0&&(se=new Un,se.layers.enable(xe),se.viewport=new Ht,D[xe]=se),se.matrix.fromArray(de.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(de.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Be.x,Be.y,Be.width,Be.height),xe===0&&(H.matrix.copy(se.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),he===!0&&H.cameras.push(se)}let ne=s.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let xe=u.getDepthInformation(ye[0]);xe&&xe.isValid&&xe.texture&&m.init(xe,s.renderState)}if(ne&&ne.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let xe=0;xe<ye.length;xe++){let de=ye[xe].camera;if(de){let Be=d[de];Be||(Be=new Eo,d[de]=Be);let se=u.getCameraImage(de);Be.sourceTexture=se}}}}for(let ye=0;ye<C.length;ye++){let he=E[ye],ne=C[ye];he!==null&&ne!==void 0&&ne.update(he,pe,c||o)}te&&te(Q,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),g=null}let we=new sd;we.setAnimationLoop(me),this.setAnimationLoop=function(Q){te=Q},this.dispose=function(){}}},ov=new qt,pd=new xt;pd.set(-1,0,0,0,1,0,0,0,1);function av(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Nh(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,y,b,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&f(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,y,b):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Wn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Wn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let y=e.get(d),b=y.envMap,M=y.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(ov.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(pd),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,y,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=b*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,y){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Wn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let y=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lv(i,e,t,n){let s={},r={};function o(y,b){let M=b.program;n.uniformBlockBinding(y,M,s[y.id])}function a(y,b){let M=s[y.id];M===void 0&&(g(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",m));let C=b.program;n.updateUBOMapping(y,C);let E=e.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){let b=i.createBuffer(),M=y.__size,C=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,C),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(y){let b=s[y.id],M=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let E=0,x=M.length;E<x;E++){let A=M[E];if(Array.isArray(A))for(let I=0,P=A.length;I<P;I++)h(A[I],E,I,C);else h(A,E,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,b,M,C){if(p(y,b,M,C)===!0){let E=y.__offset,x=y.value;if(Array.isArray(x)){let A=0;for(let I=0;I<x.length;I++){let P=x[I],R=v(P,!0);u(P,y.__data,A),A+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,y.__data)}}function u(y,b,M){typeof y=="number"||typeof y=="boolean"?b[M]=y:y.isMatrix3?(b[M]=y.elements[0],b[M+1]=y.elements[1],b[M+2]=y.elements[2],b[M+3]=0,b[M+4]=y.elements[3],b[M+5]=y.elements[4],b[M+6]=y.elements[5],b[M+7]=0,b[M+8]=y.elements[6],b[M+9]=y.elements[7],b[M+10]=y.elements[8],b[M+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-M),M):y.toArray(b,M)}function p(y,b,M,C){let E=y.value,x=b+"_"+M;if(Array.isArray(E)){C[x]===void 0&&(C[x]=[]);let A=C[x],I=!1;for(let P=0;P<E.length;P++)f(E[P],A,P)===!0&&(I=!0);return I}return f(E,C,x)}function f(y,b,M){if(b[M]===void 0)return typeof y=="number"||typeof y=="boolean"?b[M]=y:ArrayBuffer.isView(y)?b[M]=y.slice():b[M]=y.clone(),!0;{let C=b[M];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return b[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function g(y){let b=y.uniforms,M=0,C=16;for(let x=0,A=b.length;x<A;x++){let I=Array.isArray(b[x])?b[x]:[b[x]];for(let P=0,R=I.length;P<R;P++){let D=I[P],H=Array.isArray(D.value)?D.value:[D.value],S=Array.isArray(b[x])||Array.isArray(D.value),k=M;for(let G=0,ee=H.length;G<ee;G++){let B=H[G],$=v(B,S),te=M%C,me=te%$.boundary,we=te+me;M+=me,we!==0&&C-we<$.storage&&(M+=C-we),G===0&&(k=M),M+=$.storage}let N=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new N((M-k)/Float32Array.BYTES_PER_ELEMENT),D.__offset=k}}let E=M%C;return E>0&&(M+=C-E),y.__size=M,y.__cache={},this}function v(y,b){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?at("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):at("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let b=y.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:d}}var cv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function hv(){return ki===null&&(ki=new zr(cv,16,16,Os,hi),ki.name="DFG_LUT",ki.minFilter=Vn,ki.magFilter=Vn,ki.wrapS=Fi,ki.wrapT=Fi,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var ac=class{constructor(e={}){let{canvas:t=Tf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:f=Kn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let v=f,m=new Set([Tl,wl,bl]),d=new Set([Kn,Ai,Jr,cr,Ml,Sl]),y=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},C=null,E=null,x=[],A=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,R=!1,D=null,H=null,S=null,k=null;this._outputColorSpace=Jt;let N=0,G=0,ee=null,B=-1,$=null,te=new Ht,me=new Ht,we=null,Q=new st(0),pe=0,ye=t.width,he=t.height,ne=1,Pe=null,Ee=null,xe=new Ht(0,0,ye,he),de=new Ht(0,0,ye,he),Be=!1,se=new Ts,Se=new $a,Ae=!1,Fe=!1,Re=new qt,Ke=new V,ze=new Ht,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function tt(){return ee===null?ne:1}let F=n;function $e(T,Y){return t.getContext(T,Y)}let ke,Qe,re,ut,Me,Xe,w,_,X,O,z,ce,ie,j,ae,Te,U,oe,L,K,le,ue,ge;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",je,!1),t.addEventListener("webglcontextrestored",rt,!1),t.addEventListener("webglcontextcreationerror",Z,!1),F===null){let Y="webgl2";if(F=$e(Y,T),F===null)throw $e(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ne()}catch(T){throw t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Z,!1),pt("WebGLRenderer: "+T.message),T}function Ne(){ke=new Mx(F),ke.init(),le=new iv(F,ke),Qe=new hx(F,ke,e,le),re=new tv(F,ke),Qe.reversedDepthBuffer&&p&&re.buffers.depth.setReversed(!0),H=F.createFramebuffer(),S=F.createFramebuffer(),k=F.createFramebuffer(),ut=new wx(F),Me=new G_,Xe=new nv(F,ke,re,Me,Qe,le,ut),w=new yx(P),_=new Am(F),ue=new lx(F,_),X=new Sx(F,_,ut,ue),O=new Ax(F,X,_,ue,ut),oe=new Tx(F,Qe,Xe),ae=new ux(Me),z=new k_(P,w,ke,Qe,ue,ae),ce=new av(P,Me),ie=new H_,j=new J_(ke),U=new ax(P,w,re,O,g,l),Te=new ev(P,O,Qe),ge=new lv(F,ut,Qe,re),L=new cx(F,ke,ut),K=new bx(F,ke,ut),ut.programs=z.programs,P.capabilities=Qe,P.extensions=ke,P.properties=Me,P.renderLists=ie,P.shadowMap=Te,P.state=re,P.info=ut}v!==Kn&&(I=new Cx(v,t.width,t.height,a,s,r));let be=new Yh(P,F);this.xr=be,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=ke.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ke.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(T){T!==void 0&&(ne=T,this.setSize(ye,he,!1))},this.getSize=function(T){return T.set(ye,he)},this.setSize=function(T,Y,fe=!0){if(be.isPresenting){at("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=T,he=Y,t.width=Math.floor(T*ne),t.height=Math.floor(Y*ne),fe===!0&&(t.style.width=T+"px",t.style.height=Y+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,T,Y)},this.getDrawingBufferSize=function(T){return T.set(ye*ne,he*ne).floor()},this.setDrawingBufferSize=function(T,Y,fe){ye=T,he=Y,ne=fe,t.width=Math.floor(T*fe),t.height=Math.floor(Y*fe),this.setViewport(0,0,T,Y)},this.setEffects=function(T){if(v===Kn){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let Y=0;Y<T.length;Y++)if(T[Y].isOutputPass===!0){at("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(te)},this.getViewport=function(T){return T.copy(xe)},this.setViewport=function(T,Y,fe,q){T.isVector4?xe.set(T.x,T.y,T.z,T.w):xe.set(T,Y,fe,q),re.viewport(te.copy(xe).multiplyScalar(tt()).round())},this.getScissor=function(T){return T.copy(de)},this.setScissor=function(T,Y,fe,q){T.isVector4?de.set(T.x,T.y,T.z,T.w):de.set(T,Y,fe,q),re.scissor(me.copy(de).multiplyScalar(tt()).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(T){re.setScissorTest(Be=T)},this.setOpaqueSort=function(T){Pe=T},this.setTransparentSort=function(T){Ee=T},this.getClearColor=function(T){return T.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(T=!0,Y=!0,fe=!0){let q=0;if(T){let W=!1;if(ee!==null){let Ie=ee.texture.format;W=m.has(Ie)}if(W){let Ie=ee.texture.type,We=d.has(Ie),Ue=U.getClearColor(),Oe=U.getClearAlpha(),et=Ue.r,lt=Ue.g,gt=Ue.b;We?(y[0]=et,y[1]=lt,y[2]=gt,y[3]=Oe,F.clearBufferuiv(F.COLOR,0,y)):(b[0]=et,b[1]=lt,b[2]=gt,b[3]=Oe,F.clearBufferiv(F.COLOR,0,b))}else q|=F.COLOR_BUFFER_BIT}Y&&(q|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),fe&&(q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&F.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Z,!1),U.dispose(),ie.dispose(),j.dispose(),Xe.dispose(),Me.dispose(),w.dispose(),O.dispose(),X.dispose(),ue.dispose(),ge.dispose(),z.dispose(),be.dispose(),be.removeEventListener("sessionstart",ft),be.removeEventListener("sessionend",bt),nt.stop()};function je(T){T.preventDefault(),yo("WebGLRenderer: Context Lost."),R=!0}function rt(){yo("WebGLRenderer: Context Restored."),R=!1;let T=ut.autoReset,Y=Te.enabled,fe=Te.autoUpdate,q=Te.needsUpdate,W=Te.type;Ne(),ut.autoReset=T,Te.enabled=Y,Te.autoUpdate=fe,Te.needsUpdate=q,Te.type=W}function Z(T){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ge(T){let Y=T.target;Y.removeEventListener("dispose",Ge),J(Y)}function J(T){_e(T),Me.remove(T)}function _e(T){let Y=Me.get(T).programs;Y!==void 0&&(Y.forEach(function(fe){z.releaseProgram(fe)}),T.isShaderMaterial&&z.releaseShaderCache(T))}this.renderBufferDirect=function(T,Y,fe,q,W,Ie){Y===null&&(Y=Le);let We=W.isMesh&&W.matrixWorld.determinantAffine()<0,Ue=hn(T,Y,fe,q,W);re.setMaterial(q,We);let Oe=fe.index,et=1;if(q.wireframe===!0){if(Oe=X.getWireframeAttribute(fe),Oe===void 0)return;et=2}let lt=fe.drawRange,gt=fe.attributes.position,qe=lt.start*et,it=(lt.start+lt.count)*et;Ie!==null&&(qe=Math.max(qe,Ie.start*et),it=Math.min(it,(Ie.start+Ie.count)*et)),Oe!==null?(qe=Math.max(qe,0),it=Math.min(it,Oe.count)):gt!=null&&(qe=Math.max(qe,0),it=Math.min(it,gt.count));let Nt=it-qe;if(Nt<0||Nt===1/0)return;ue.setup(W,q,Ue,fe,Oe);let Tt,ot=L;if(Oe!==null&&(Tt=_.get(Oe),ot=K,ot.setIndex(Tt)),W.isMesh)q.wireframe===!0?(re.setLineWidth(q.wireframeLinewidth*tt()),ot.setMode(F.LINES)):ot.setMode(F.TRIANGLES);else if(W.isLine){let Ye=q.linewidth;Ye===void 0&&(Ye=1),re.setLineWidth(Ye*tt()),W.isLineSegments?ot.setMode(F.LINES):W.isLineLoop?ot.setMode(F.LINE_LOOP):ot.setMode(F.LINE_STRIP)}else W.isPoints?ot.setMode(F.POINTS):W.isSprite&&ot.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(ke.get("WEBGL_multi_draw"))ot.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ye=W._multiDrawStarts,Ce=W._multiDrawCounts,It=W._multiDrawCount,ct=Oe?_.get(Oe).bytesPerElement:1,xn=Me.get(q).currentProgram.getUniforms();for(let zt=0;zt<It;zt++)xn.setValue(F,"_gl_DrawID",zt),ot.render(Ye[zt]/ct,Ce[zt])}else if(W.isInstancedMesh)ot.renderInstances(qe,Nt,W.count);else if(fe.isInstancedBufferGeometry){let Ye=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,Ce=Math.min(fe.instanceCount,Ye);ot.renderInstances(qe,Nt,Ce)}else ot.render(qe,Nt)};function ve(T,Y,fe,q){D!==null&&T.isNodeMaterial&&D.setObject(q,T),Ae===!0&&ae.setState(T,fe,!1),T.transparent===!0&&T.side===$n&&T.forceSinglePass===!1?(T.side=Wn,T.needsUpdate=!0,Et(T,Y,q),T.side=Us,T.needsUpdate=!0,Et(T,Y,q),T.side=$n):Et(T,Y,q)}this.compile=function(T,Y,fe=null){fe===null&&(fe=T),D!==null&&D.renderStart(T,Y,fe),E=j.get(fe),E.init(Y),A.push(E),fe.traverseVisible(function(W){W.isLight&&W.layers.test(Y.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),T!==fe&&T.traverseVisible(function(W){W.isLight&&W.layers.test(Y.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),E.setupLights(),D!==null&&D.updateLights(E.state.lightsArray),Fe=this.localClippingEnabled,Ae=ae.init(this.clippingPlanes,Fe),Ae===!0&&ae.setGlobalState(this.clippingPlanes,Y),D!==null&&Te.render(E.state.shadowsArray,fe,Y);let q=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Ie=W.material;if(Ie)if(Array.isArray(Ie))for(let We=0;We<Ie.length;We++){let Ue=Ie[We];ve(Ue,fe,Y,W),q.add(Ue)}else ve(Ie,fe,Y,W),q.add(Ie)}),E=A.pop(),D!==null&&D.renderEnd(),q},this.compileAsync=function(T,Y,fe=null){let q=this.compile(T,Y,fe);return new Promise(W=>{function Ie(){if(q.forEach(function(We){let Oe=Me.get(We).currentProgram;(Oe===void 0||Oe.isReady())&&q.delete(We)}),q.size===0){W(T);return}setTimeout(Ie,10)}ke.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let He=null;function Ze(T){He&&He(T)}function ft(){nt.stop()}function bt(){nt.start()}let nt=new sd;nt.setAnimationLoop(Ze),typeof self<"u"&&nt.setContext(self),this.setAnimationLoop=function(T){He=T,be.setAnimationLoop(T),T===null?nt.stop():nt.start()},be.addEventListener("sessionstart",ft),be.addEventListener("sessionend",bt),this.render=function(T,Y){if(Y!==void 0&&Y.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;D!==null&&D.renderStart(T,Y);let fe=be.enabled===!0&&be.isPresenting===!0,q=I!==null&&(ee===null||fe)&&I.begin(P,ee);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(be.cameraAutoUpdate===!0&&be.updateCamera(Y),Y=be.getCamera()),T.isScene===!0&&T.onBeforeRender(P,T,Y,ee),E=j.get(T,A.length),E.init(Y),E.state.textureUnits=Xe.getTextureUnits(),A.push(E),Re.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?Se.setFromArrayCamera(Y):se.setFromProjectionMatrix(Re,gi,Y.reversedDepth),Fe=this.localClippingEnabled,Ae=ae.init(this.clippingPlanes,Fe),C=ie.get(T,x.length),C.init(),x.push(C),this.info.render.frame++,be.enabled===!0&&be.isPresenting===!0){let We=P.xr.getDepthSensingMesh();We!==null&&ht(We,Y,-1/0,P.sortObjects)}ht(T,Y,0,P.sortObjects),C.finish(),D!==null&&D.updateLights(E.state.lightsArray),P.sortObjects===!0&&C.sort(Pe,Ee),Ve=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,Ve&&U.addToRenderList(C,T),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&ae.beginShadows();let W=E.state.shadowsArray;if(Te.render(W,T,Y),Ae===!0&&ae.endShadows(),(q&&I.hasRenderPass())===!1){let We=C.opaque,Ue=C.transmissive;if(E.setupLights(),Y.isArrayCamera){let Oe=Y.cameras;if(Ue.length>0)for(let et=0,lt=Oe.length;et<lt;et++){let gt=Oe[et];Vt(We,Ue,T,gt)}Ve&&U.render(T);for(let et=0,lt=Oe.length;et<lt;et++){let gt=Oe[et];mt(C,T,gt,gt.viewport)}}else Ue.length>0&&Vt(We,Ue,T,Y),Ve&&U.render(T),mt(C,T,Y)}ee!==null&&G===0&&(Xe.updateMultisampleRenderTarget(ee),Xe.updateRenderTargetMipmap(ee)),q&&I.end(P),T.isScene===!0&&T.onAfterRender(P,T,Y),ue.resetDefaultState(),B=-1,$=null,A.pop(),A.length>0?(E=A[A.length-1],Xe.setTextureUnits(E.state.textureUnits),Ae===!0&&ae.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,D!==null&&D.renderEnd()};function ht(T,Y,fe,q){if(T.visible===!1)return;if(T.layers.test(Y.layers)){if(T.isGroup)fe=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(Y);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){let We=Y.isArrayCamera?Se:se;if(!T.frustumCulled||T.intersectsFrustum(We)){q&&ze.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Re);let Ue=O.update(T),Oe=T.material;Oe.visible&&C.push(T,Ue,Oe,fe,ze.z,null,Y)}}else if(T.isMesh||T.isLine||T.isPoints){let We=Y.isArrayCamera?Se:se;if(!T.frustumCulled||T.intersectsFrustum(We)){let Ue=O.update(T),Oe=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ze.copy(T.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),ze.copy(Ue.boundingSphere.center)),ze.applyMatrix4(T.matrixWorld).applyMatrix4(Re)),Array.isArray(Oe)){let et=Ue.groups;for(let lt=0,gt=et.length;lt<gt;lt++){let qe=et[lt],it=Oe[qe.materialIndex];it&&it.visible&&C.push(T,Ue,it,fe,ze.z,qe,Y)}}else Oe.visible&&C.push(T,Ue,Oe,fe,ze.z,null,Y)}}}let Ie=T.children;for(let We=0,Ue=Ie.length;We<Ue;We++)ht(Ie[We],Y,fe,q)}function mt(T,Y,fe,q){let{opaque:W,transmissive:Ie,transparent:We}=T;E.setupLightsView(fe),Ae===!0&&ae.setGlobalState(P.clippingPlanes,fe),q&&re.viewport(te.copy(q)),W.length>0&&Xt(W,Y,fe),Ie.length>0&&Xt(Ie,Y,fe),We.length>0&&Xt(We,Y,fe),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function Vt(T,Y,fe,q){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[q.id]===void 0){let qe=ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[q.id]=new Rn(1,1,{generateMipmaps:!0,type:qe?hi:Kn,minFilter:ci,samples:Math.max(4,Qe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pt.workingColorSpace})}let Ie=E.state.transmissionRenderTarget[q.id],We=q.viewport||te;Ie.setSize(We.z*P.transmissionResolutionScale,We.w*P.transmissionResolutionScale);let Ue=P.getRenderTarget(),Oe=P.getActiveCubeFace(),et=P.getActiveMipmapLevel();P.setRenderTarget(Ie),P.getClearColor(Q),pe=P.getClearAlpha(),pe<1&&P.setClearColor(16777215,.5),P.clear(),Ve&&U.render(fe);let lt=P.toneMapping;P.toneMapping=zi;let gt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),E.setupLightsView(q),Ae===!0&&ae.setGlobalState(P.clippingPlanes,q),Xt(T,fe,q),Xe.updateMultisampleRenderTarget(Ie),Xe.updateRenderTargetMipmap(Ie),ke.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let it=0,Nt=Y.length;it<Nt;it++){let Tt=Y[it],{object:ot,geometry:Ye,material:Ce,group:It}=Tt;if(Ce.side===$n&&ot.layers.test(q.layers)){let ct=Ce.side;Ce.side=Wn,Ce.needsUpdate=!0,Zt(ot,fe,q,Ye,Ce,It),Ce.side=ct,Ce.needsUpdate=!0,qe=!0}}qe===!0&&(Xe.updateMultisampleRenderTarget(Ie),Xe.updateRenderTargetMipmap(Ie))}P.setRenderTarget(Ue,Oe,et),P.setClearColor(Q,pe),gt!==void 0&&(q.viewport=gt),P.toneMapping=lt}function Xt(T,Y,fe){let q=Y.isScene===!0?Y.overrideMaterial:null;for(let W=0,Ie=T.length;W<Ie;W++){let We=T[W],{object:Ue,geometry:Oe,group:et}=We,lt=We.material;lt.allowOverride===!0&&q!==null&&(lt=q),Ue.layers.test(fe.layers)&&Zt(Ue,Y,fe,Oe,lt,et)}}function Zt(T,Y,fe,q,W,Ie){D!==null&&W.isNodeMaterial&&D.setObject(T,W),T.onBeforeRender(P,Y,fe,q,W,Ie),T.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(P,Y,fe,q,T,Ie),W.transparent===!0&&W.side===$n&&W.forceSinglePass===!1?(W.side=Wn,W.needsUpdate=!0,P.renderBufferDirect(fe,Y,q,W,T,Ie),W.side=Us,W.needsUpdate=!0,P.renderBufferDirect(fe,Y,q,W,T,Ie),W.side=$n):P.renderBufferDirect(fe,Y,q,W,T,Ie),T.onAfterRender(P,Y,fe,q,W,Ie)}function en(T){let Y=0;for(let fe of T)fe.texture!==null&&Y++;return Y}function Et(T,Y,fe){Y.isScene!==!0&&(Y=Le);let q=Me.get(T),W=E.state.lights,Ie=E.state.shadowsArray,We=W.state.version,Ue=z.getParameters(T,W.state,Ie,Y,fe,E.state.lightProbeGridArray),Oe=z.getProgramCacheKey(Ue),et=q.programs;q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?Y.environment:null,q.fog=Y.fog;let lt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;q.envMap=w.get(T.envMap||q.environment,lt),q.envMapRotation=q.environment!==null&&T.envMap===null?Y.environmentRotation:T.envMapRotation,et===void 0&&(T.addEventListener("dispose",Ge),et=new Map,q.programs=et,q.programVariants=new Map);let gt=et.get(Oe);if(gt!==void 0){if(q.currentProgram===gt&&q.lightsStateVersion===We)return sn(T,Ue),gt}else Ue.uniforms=z.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,fe,Ue),T.onBeforeCompile(Ue,P),gt=z.acquireProgram(Ue,Oe),et.set(Oe,gt),q.uniforms=Ue.uniforms;let qe=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(qe.clippingPlanes=ae.uniform),sn(T,Ue),q.needsLights=qn(T),q.lightsStateVersion=We,q.needsLights&&(qe.ambientLightColor.value=W.state.ambient,qe.lightProbe.value=W.state.probe,qe.sunLights.value=W.state.sun,qe.sunLightShadows.value=W.state.sunShadow,qe.directionalLights.value=W.state.directional,qe.directionalLightShadows.value=W.state.directionalShadow,qe.spotLights.value=W.state.spot,qe.spotLightShadows.value=W.state.spotShadow,qe.rectAreaLights.value=W.state.rectArea,qe.ltc_1.value=W.state.rectAreaLTC1,qe.ltc_2.value=W.state.rectAreaLTC2,qe.pointLights.value=W.state.point,qe.pointLightShadows.value=W.state.pointShadow,qe.hemisphereLights.value=W.state.hemi,qe.sunShadowMatrix.value=W.state.sunShadowMatrix,qe.sunShadowCascade.value=W.state.sunShadowCascade,qe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,qe.spotLightMatrix.value=W.state.spotLightMatrix,qe.spotLightMap.value=W.state.spotLightMap,qe.pointShadowMatrix.value=W.state.pointShadowMatrix),q.numLightProbeGrids=en(E.state.lightProbeGridArray),q.currentProgram=gt,q.uniformsList=null,gt}function Bn(T,Y,fe,q,W){let Ie=Me.get(T),We=Ie.currentProgram.id+","+q+","+W,Ue=Ie.programVariants.get(We);return Ue===void 0?(Ue=Et(T,Y,fe),Ie.programVariants.set(We,Ue)):(Ie.currentProgram=Ue,Ie.uniformsList=null,Ie.outputColorSpace=q,Ie.toneMapping=W),Ue}function Bt(T){if(T.uniformsList===null){let Y=T.currentProgram.getUniforms();T.uniformsList=$r.seqWithValue(Y.seq,T.uniforms)}return T.uniformsList}function sn(T,Y){let fe=Me.get(T);fe.outputColorSpace=Y.outputColorSpace,fe.batching=Y.batching,fe.batchingColor=Y.batchingColor,fe.instancing=Y.instancing,fe.instancingColor=Y.instancingColor,fe.instancingMorph=Y.instancingMorph,fe.skinning=Y.skinning,fe.morphTargets=Y.morphTargets,fe.morphNormals=Y.morphNormals,fe.morphColors=Y.morphColors,fe.morphTargetsCount=Y.morphTargetsCount,fe.numClippingPlanes=Y.numClippingPlanes,fe.numIntersection=Y.numClipIntersection,fe.vertexAlphas=Y.vertexAlphas,fe.vertexTangents=Y.vertexTangents,fe.toneMapping=Y.toneMapping}function hn(T,Y,fe,q,W){Y.isScene!==!0&&(Y=Le),Xe.resetTextureUnits();let Ie=Y.fog,We=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?Y.environment:null,Ue=ee===null?P.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Pt.workingColorSpace,Oe=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,et=w.get(q.envMap||We,Oe),lt=q.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,gt=!!fe.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),qe=!!fe.morphAttributes.position,it=!!fe.morphAttributes.normal,Nt=!!fe.morphAttributes.color,Tt=zi;q.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Tt=P.toneMapping);let ot=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,Ye=ot!==void 0?ot.length:0,Ce=Me.get(q),It=E.state.lights;if(Ae===!0&&(Fe===!0||T!==$)){let Mt=T===$&&q.id===B;ae.setState(q,T,Mt)}let ct=!1,xn=!1;q.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==It.state.version||W.isBatchedMesh&&Ce.batching===!1||!W.isBatchedMesh&&Ce.batching===!0||W.isBatchedMesh&&Ce.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ce.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ce.instancing===!1||!W.isInstancedMesh&&Ce.instancing===!0||W.isSkinnedMesh&&Ce.skinning===!1||!W.isSkinnedMesh&&Ce.skinning===!0||W.isInstancedMesh&&Ce.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ce.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ce.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ce.instancingMorph===!1&&W.morphTexture!==null||Ce.envMap!==et||q.fog===!0&&Ce.fog!==Ie||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==ae.numPlanes||Ce.numIntersection!==ae.numIntersection)||Ce.vertexAlphas!==lt||Ce.vertexTangents!==gt||Ce.morphTargets!==qe||Ce.morphNormals!==it||Ce.morphColors!==Nt||Ce.morphTargetsCount!==Ye||Ce.numLightProbeGrids!==en(E.state.lightProbeGridArray)?ct=!0:(Ce.outputColorSpace!==Ue||Ce.toneMapping!==Tt)&&(xn=!0):(ct=!0,Ce.__version=q.version);let zt=Ce.currentProgram;(ct===!0||xn===!0)&&(zt=xn===!0?Bn(q,Y,W,Ue,Tt):Et(q,Y,W),D&&q.isNodeMaterial&&D.onUpdateProgram(q,zt,Ce));let un=!1,En=!1,Yn=!1,At=zt.getUniforms(),fn=Ce.uniforms;if(re.useProgram(zt.program)&&(un=!0,En=!0,Yn=!0),q.id!==B&&(B=q.id,En=!0),un||$!==T){re.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),At.setValue(F,"projectionMatrix",T.projectionMatrix),At.setValue(F,"viewMatrix",T.matrixWorldInverse);let Kt=At.map.cameraPosition;Kt!==void 0&&Kt.setValue(F,Ke.setFromMatrixPosition(T.matrixWorld)),Qe.logarithmicDepthBuffer&&At.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&At.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),$!==T&&($=T,En=!0,Yn=!0)}if(Ce.needsLights&&(It.state.sunShadowMap.length>0&&At.setValue(F,"sunShadowMap",It.state.sunShadowMap,Xe),It.state.directionalShadowMap.length>0&&At.setValue(F,"directionalShadowMap",It.state.directionalShadowMap,Xe),It.state.spotShadowMap.length>0&&At.setValue(F,"spotShadowMap",It.state.spotShadowMap,Xe),It.state.pointShadowMap.length>0&&At.setValue(F,"pointShadowMap",It.state.pointShadowMap,Xe)),W.isSkinnedMesh){At.setOptional(F,W,"bindMatrix"),At.setOptional(F,W,"bindMatrixInverse");let Mt=W.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),At.setValue(F,"boneTexture",Mt.boneTexture,Xe))}W.isBatchedMesh&&(At.setOptional(F,W,"batchingTexture"),At.setValue(F,"batchingTexture",W._matricesTexture,Xe),At.setOptional(F,W,"batchingIdTexture"),At.setValue(F,"batchingIdTexture",W._indirectTexture,Xe),At.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&At.setValue(F,"batchingColorTexture",W._colorsTexture,Xe));let Cn=fe.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&oe.update(W,fe,zt),(En||Ce.receiveShadow!==W.receiveShadow)&&(Ce.receiveShadow=W.receiveShadow,At.setValue(F,"receiveShadow",W.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&Y.environment!==null&&(fn.envMapIntensity.value=Y.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=hv()),En){if(At.setValue(F,"toneMappingExposure",P.toneMappingExposure),Ce.needsLights&&pi(fn,Yn),Ie&&q.fog===!0&&ce.refreshFogUniforms(fn,Ie),ce.refreshMaterialUniforms(fn,q,ne,he,E.state.transmissionRenderTarget[T.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let Mt=M,Kt=0;for(let _n of E.state.lightProbeGridArray)_n.texture!==null&&(Mt.textures[Kt]=_n.texture,Mt.min[Kt]=_n.boundingBox.min,Mt.max[Kt]=_n.boundingBox.max,Mt.resolution[Kt]=_n.resolution,Kt++);for(let _n in Mt)Mt[_n].length=Kt;fn.probesSH.value=Mt.textures,fn.probesMin.value=Mt.min,fn.probesMax.value=Mt.max,fn.probesResolution.value=Mt.resolution}$r.upload(F,Bt(Ce),fn,Xe)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&($r.upload(F,Bt(Ce),fn,Xe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&At.setValue(F,"center",W.center),At.setValue(F,"modelViewMatrix",W.modelViewMatrix),At.setValue(F,"normalMatrix",W.normalMatrix),At.setValue(F,"modelMatrix",W.matrixWorld),q.uniformsGroups!==void 0){let Mt=q.uniformsGroups;for(let Kt=0,_n=Mt.length;Kt<_n;Kt++){let Xs=Mt[Kt];ge.update(Xs,zt),ge.bind(Xs,zt)}}return zt}function pi(T,Y){T.ambientLightColor.needsUpdate=Y,T.lightProbe.needsUpdate=Y,T.sunLights.needsUpdate=Y,T.sunLightShadows.needsUpdate=Y,T.directionalLights.needsUpdate=Y,T.directionalLightShadows.needsUpdate=Y,T.pointLights.needsUpdate=Y,T.pointLightShadows.needsUpdate=Y,T.spotLights.needsUpdate=Y,T.spotLightShadows.needsUpdate=Y,T.rectAreaLights.needsUpdate=Y,T.hemisphereLights.needsUpdate=Y}function qn(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(T,Y,fe){let q=Me.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Me.get(T.texture).__webglTexture=Y,Me.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:fe,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,Y){let fe=Me.get(T);fe.__webglFramebuffer=Y,fe.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(T,Y=0,fe=0){ee=T,N=Y,G=fe;let q=null,W=!1,Ie=!1;if(T){let Ue=Me.get(T);if(Ue.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(F.FRAMEBUFFER,Ue.__webglFramebuffer),te.copy(T.viewport),me.copy(T.scissor),we=T.scissorTest,re.viewport(te),re.scissor(me),re.setScissorTest(we),B=-1;return}else if(Ue.__webglFramebuffer===void 0)Xe.setupRenderTarget(T);else if(Ue.__hasExternalTextures)Xe.rebindTextures(T,Me.get(T.texture).__webglTexture,Me.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let lt=T.depthTexture;if(Ue.__boundDepthTexture!==lt){if(lt!==null&&Me.has(lt)&&(T.width!==lt.image.width||T.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(T)}}let Oe=T.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Ie=!0);let et=Me.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(et[Y])?q=et[Y][fe]:q=et[Y],W=!0):T.samples>0&&Xe.useMultisampledRTT(T)===!1?q=Me.get(T).__webglMultisampledFramebuffer:Array.isArray(et)?q=et[fe]:q=et,te.copy(T.viewport),me.copy(T.scissor),we=T.scissorTest}else te.copy(xe).multiplyScalar(ne).floor(),me.copy(de).multiplyScalar(ne).floor(),we=Be;if(fe!==0&&(q=H),re.bindFramebuffer(F.FRAMEBUFFER,q)&&re.drawBuffers(T,q),re.viewport(te),re.scissor(me),re.setScissorTest(we),W){let Ue=Me.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ue.__webglTexture,fe)}else if(Ie){let Ue=Y;for(let Oe=0;Oe<T.textures.length;Oe++){let et=Me.get(T.textures[Oe]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Oe,et.__webglTexture,fe,Ue)}}else if(T!==null&&fe!==0){let Ue=Me.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ue.__webglTexture,fe)}B=-1};function Ln(T){let Y=Me.get(T);return(Y.__readFormat!==T.format||Y.__readType!==T.type)&&(Y.__readFormat=T.format,Y.__readType=T.type,Y.__formatReadable=Qe.textureFormatReadable(T.format),Y.__typeReadable=Qe.textureTypeReadable(T.type)),Y}this.readRenderTargetPixels=function(T,Y,fe,q,W,Ie,We,Ue=0){if(!(T&&T.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Me.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&We!==void 0&&(Oe=Oe[We],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){re.bindFramebuffer(F.FRAMEBUFFER,Oe);try{let et=T.textures[Ue],lt=et.format,gt=et.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ue);let qe=Ln(et);if(qe.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=T.width-q&&fe>=0&&fe<=T.height-W&&F.readPixels(Y,fe,q,W,le.convert(lt),le.convert(gt),Ie)}finally{let et=ee!==null?Me.get(ee).__webglFramebuffer:null;re.bindFramebuffer(F.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(T,Y,fe,q,W,Ie,We,Ue=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Me.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&We!==void 0&&(Oe=Oe[We],Array.isArray(Oe)&&(Oe=Oe[0])),Oe)if(Y>=0&&Y<=T.width-q&&fe>=0&&fe<=T.height-W){re.bindFramebuffer(F.FRAMEBUFFER,Oe);let et=T.textures[Ue],lt=et.format,gt=et.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ue);let qe=Ln(et);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,it),F.bufferData(F.PIXEL_PACK_BUFFER,Ie.byteLength,F.STREAM_READ),F.readPixels(Y,fe,q,W,le.convert(lt),le.convert(gt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Nt=ee!==null?Me.get(ee).__webglFramebuffer:null;re.bindFramebuffer(F.FRAMEBUFFER,Nt);let Tt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Ef(F,Tt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,it),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ie),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(it),F.deleteSync(Tt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,Y=null,fe=0){let q=Math.pow(2,-fe),W=Math.floor(T.image.width*q),Ie=Math.floor(T.image.height*q),We=Y!==null?Y.x:0,Ue=Y!==null?Y.y:0;Xe.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,fe,0,0,We,Ue,W,Ie),re.unbindTexture()},this.copyTextureToTexture=function(T,Y,fe=null,q=null,W=0,Ie=0){let We,Ue,Oe,et,lt,gt,qe,it,Nt,Tt=T.isCompressedTexture?T.mipmaps[Ie]:T.image;if(fe!==null)We=fe.max.x-fe.min.x,Ue=fe.max.y-fe.min.y,Oe=fe.isBox3?fe.max.z-fe.min.z:1,et=fe.min.x,lt=fe.min.y,gt=fe.isBox3?fe.min.z:0;else{let At=Math.pow(2,-W);We=Math.floor(Tt.width*At),Ue=Math.floor(Tt.height*At),T.isDataArrayTexture?Oe=Tt.depth:T.isData3DTexture?Oe=Math.floor(Tt.depth*At):Oe=1,et=0,lt=0,gt=0}q!==null?(qe=q.x,it=q.y,Nt=q.z):(qe=0,it=0,Nt=0);let ot=le.convert(Y.format),Ye=le.convert(Y.type),Ce;Y.isData3DTexture?(Xe.setTexture3D(Y,0),Ce=F.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Xe.setTexture2DArray(Y,0),Ce=F.TEXTURE_2D_ARRAY):(Xe.setTexture2D(Y,0),Ce=F.TEXTURE_2D),re.activeTexture(F.TEXTURE0),re.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,Y.flipY),re.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),re.pixelStorei(F.UNPACK_ALIGNMENT,Y.unpackAlignment);let It=re.getParameter(F.UNPACK_ROW_LENGTH),ct=re.getParameter(F.UNPACK_IMAGE_HEIGHT),xn=re.getParameter(F.UNPACK_SKIP_PIXELS),zt=re.getParameter(F.UNPACK_SKIP_ROWS),un=re.getParameter(F.UNPACK_SKIP_IMAGES);re.pixelStorei(F.UNPACK_ROW_LENGTH,Tt.width),re.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Tt.height),re.pixelStorei(F.UNPACK_SKIP_PIXELS,et),re.pixelStorei(F.UNPACK_SKIP_ROWS,lt),re.pixelStorei(F.UNPACK_SKIP_IMAGES,gt);let En=T.isDataArrayTexture||T.isData3DTexture,Yn=Y.isDataArrayTexture||Y.isData3DTexture;if(T.isDepthTexture){let At=Me.get(T),fn=Me.get(Y),Cn=Me.get(At.__renderTarget),Mt=Me.get(fn.__renderTarget);re.bindFramebuffer(F.READ_FRAMEBUFFER,Cn.__webglFramebuffer),re.bindFramebuffer(F.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Kt=0;Kt<Oe;Kt++)En&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Me.get(T).__webglTexture,W,gt+Kt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Me.get(Y).__webglTexture,Ie,Nt+Kt)),F.blitFramebuffer(et,lt,et+We,lt+Ue,qe,it,qe+We,it+Ue,F.DEPTH_BUFFER_BIT,F.NEAREST);re.bindFramebuffer(F.READ_FRAMEBUFFER,null),re.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||Me.has(T)){let At=Me.get(T),fn=Me.get(Y);re.bindFramebuffer(F.READ_FRAMEBUFFER,S),re.bindFramebuffer(F.DRAW_FRAMEBUFFER,k);for(let Cn=0;Cn<Oe;Cn++)En?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,At.__webglTexture,W,gt+Cn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,At.__webglTexture,W),Yn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,fn.__webglTexture,Ie,Nt+Cn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,fn.__webglTexture,Ie),W!==0?F.blitFramebuffer(et,lt,et+We,lt+Ue,qe,it,qe+We,it+Ue,F.COLOR_BUFFER_BIT,F.NEAREST):Yn?F.copyTexSubImage3D(Ce,Ie,qe,it,Nt+Cn,et,lt,We,Ue):F.copyTexSubImage2D(Ce,Ie,qe,it,et,lt,We,Ue);re.bindFramebuffer(F.READ_FRAMEBUFFER,null),re.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Yn?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Ce,Ie,qe,it,Nt,We,Ue,Oe,ot,Ye,Tt.data):Y.isCompressedArrayTexture?F.compressedTexSubImage3D(Ce,Ie,qe,it,Nt,We,Ue,Oe,ot,Tt.data):F.texSubImage3D(Ce,Ie,qe,it,Nt,We,Ue,Oe,ot,Ye,Tt):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ie,qe,it,We,Ue,ot,Ye,Tt.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ie,qe,it,Tt.width,Tt.height,ot,Tt.data):F.texSubImage2D(F.TEXTURE_2D,Ie,qe,it,We,Ue,ot,Ye,Tt);re.pixelStorei(F.UNPACK_ROW_LENGTH,It),re.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ct),re.pixelStorei(F.UNPACK_SKIP_PIXELS,xn),re.pixelStorei(F.UNPACK_SKIP_ROWS,zt),re.pixelStorei(F.UNPACK_SKIP_IMAGES,un),Ie===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&F.generateMipmap(Ce),re.unbindTexture()},this.initRenderTarget=function(T){Me.get(T).__webglFramebuffer===void 0&&Xe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Xe.setTextureCube(T,0):T.isData3DTexture?Xe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Xe.setTexture2DArray(T,0):Xe.setTexture2D(T,0),re.unbindTexture()},this.resetState=function(){N=0,G=0,ee=null,re.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}};function md({cam:i,api:e,subject:t,enabled:n,canvas:s,surface:r,pickBand:o,wake:a}){let l=new Vo,c=new De,h=new Map,u,p,f,g,v=new WeakMap;function m(I,P){if(!I.scale||typeof matchMedia>"u"||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let R=(v.get(I)||0)+1;v.set(I,R);let D=performance.now(),H=I.scale.x,S=P?1.045:1;function k(N){if(R!==v.get(I))return;let G=Math.min(1,Math.max(0,(N-D)/155));I.scale.setScalar(S+(H-S)*(1-G)**3),a(),G<1&&requestAnimationFrame(k)}requestAnimationFrame(k)}function d(I,P){let R=t();if(!R)return;let[D,H]=R;c.set(I/innerWidth*2-1,1-P/innerHeight*2),l.setFromCamera(c,i);let S=l.intersectObjects(R.filter(N=>N?.visible),!1)[0];if(!S)return;if(S.object===H)return{image:H};let k=D.worldToLocal(S.point).z;return{band:e.frames[e.initial()].levels.filter(N=>N<=k).length}}function y(){g&&(e.setCrop(...g),g=null)}function b(...I){g=I,f||(f=requestAnimationFrame(()=>{f=0,y()}))}let M=I=>[I.clientX,I.clientY],C=([I,P],[R,D])=>Math.hypot(I-R,P-D);function E(I){if(I.button!==0||!n()||!(s===I.target||r.contains(I.target)))return;let P=M(I);if(u){if(!h.size)return}else{let R=d(...P);if(!R)return;if(!R.image){R.band!=null&&o(R.band,I);return}u={start:P,crop:e.crop(),image:R.image},e.hasPhoto()&&(p=setTimeout(()=>{u&&!u.moved&&(u.moved=!0,e.clearPhoto(),a())},850))}I.stopImmediatePropagation(),I.target.setPointerCapture(I.pointerId),h.set(I.pointerId,P),h.size===2&&(clearTimeout(p),y(),e.hasPhoto()&&m(u.image,!0),u.moved=!0,u.scale=e.crop(),u.span=Math.max(8,C(...h.values())))}function x(I){if(!h.has(I.pointerId))return;I.stopImmediatePropagation();let P=M(I),R=u;if(h.set(I.pointerId,P),!(!R.moved&&C(P,R.start)<5)&&(!R.moved&&e.hasPhoto()&&m(R.image,!0),R.moved=!0,clearTimeout(p),!!e.hasPhoto()))if(h.size>=2){let[D,H,S]=R.scale;b(D*C(...h.values())/R.span,H,S)}else{let[D,H,S]=R.crop;b(D,H-(P[0]-R.start[0])/90,S-(P[1]-R.start[1])/90)}}function A(I){if(!h.delete(I.pointerId))return;if(clearTimeout(p),y(),I.stopImmediatePropagation(),h.size){u.start=h.values().next().value,u.crop=e.crop();return}u.moved&&m(u.image,!1);let P=!u.moved&&I.type==="pointerup"&&n();u=null,P&&e.upload()}window.addEventListener("pointerdown",E,!0),window.addEventListener("pointermove",x,!0);for(let I of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(I,A,!0);window.addEventListener("wheel",I=>{if(!n()||!e.hasPhoto()||!(I.target===s||r.contains(I.target))||!d(...M(I))?.image)return;I.preventDefault(),I.stopImmediatePropagation();let[P,R,D]=g||e.crop();b(P*Math.exp(-I.deltaY*.003),R,D)},{capture:!0,passive:!1})}function gd(i,e,t,n){let s=i.domElement,r=()=>document.createElement("canvas"),o=r(),a=r();for(let S of[o,a])S.hidden=!0,S.setAttribute("aria-hidden","true"),S.style.cssText="position:fixed;inset:0;width:100%;height:100dvh;pointer-events:none";s.before(o,a);let l=a.getContext("2d"),c,h,u,p,f,g,v,m,d=new Map,y=new V;function b(S,k=0,N=0,G=0){return y.set(k,N,G).applyMatrix4(S.matrixWorld).project(t),[(1+y.x)*p/2,(1-y.y)*f/2]}function M(S){let k=y.setFromMatrixPosition(S.matrixWorld);return f*t.projectionMatrix.elements[5]*.5/(t.position.z-k.z)}function C(S,k,N,G,ee=0){let[B,$]=b(S,0,ee,0),te=M(S)*G,me=r(),we=Math.ceil(te*k),Q=Math.ceil(te*N);return me.width=2*we,me.height=2*Q,me.getContext("2d").drawImage(s,we-B,Q-$),(pe,ye,he,ne=0)=>{let Pe=he/te;l.save(),l.translate(pe,ye),l.rotate(ne),l.drawImage(me,-we*Pe,-Q*Pe,2*we*Pe,2*Q*Pe),l.restore()}}function E(S){p=s.width,f=s.height;for(let he of[o,a])he.width=p,he.height=f;d.clear(),g=new Path2D;let k=b(S.machine,-1.2,.515,1.03),N=b(S.machine,1.2,.515,1.03);g.moveTo(...k),g.lineTo(...N),g.lineTo(p,f),g.lineTo(0,f),g.closePath();let G=[S.work,S.strand,S.head,S.trolley,S.tube.pipe,S.wire.pipe,S.payload,S.projection,...S.lamps,...S.bank.flatMap(he=>[he.pivot,he.feed.pipe,he.glint])],ee=G.map(he=>he.visible);try{G.forEach(ne=>ne.visible=!1);let he=S.bed.position.z;S.bed.position.z=0;try{n.compose(i,t,e)}finally{S.bed.position.z=he}S.bed.updateWorldMatrix(!1,!0),o.getContext("2d").drawImage(s,0,0)}finally{G.forEach((he,ne)=>he.visible=ee[ne])}let B=S.projection.children[0],$=B.material.uniforms.power,te=S.projection.visible,me=$.value;S.projection.visible=!0,$.value=1;let we=t.layers.mask,Q=[S.head,S.projection,...S.bank.filter(he=>he.pivot.visible).map(he=>he.pivot)],pe=[];for(let he of Q)he.traverse(ne=>pe.push(ne));e.traverse(he=>{he.isLight&&pe.push(he)});let ye=pe.map(he=>he.layers.mask);try{pe.forEach(he=>he.layers.enable(7)),t.layers.set(7),i.setClearColor(0,0),i.clear(),i.render(e,t),v=C(S.dock,S.narrow?.79:1.39,S.narrow?.77:1.26,1),h=C(S.head,.32,.36,1,.23),u=S.bank.filter(he=>he.pivot.visible).map(({pivot:he})=>{let ne=C(he,.636,.685,he.scale.x),Pe=he.rotation.z;return()=>ne(...b(he),M(he)*he.scale.x,Pe-he.rotation.z)})}finally{S.projection.visible=te,$.value=me,t.layers.mask=we,pe.forEach((he,ne)=>he.layers.mask=ye[ne]),i.setClearColor(0,1)}}function x(S,k,N,G){l.fillStyle=G,l.beginPath(),l.arc(S,k,N,0,Math.PI*2),l.fill()}function A(S,k,N,G){l.strokeStyle=G,l.lineWidth=N,l.beginPath(),l.moveTo(...S),l.lineTo(...k),l.stroke()}function I(S){if(i.setClearColor(0,0),i.clear(),S.p>2.045){let k=t.layers.mask;S.payload.traverse(N=>N.layers.enable(6)),e.traverse(N=>{N.isLight&&N.layers.enable(6)}),t.layers.set(6);try{i.render(e,t)}finally{t.layers.mask=k}}i.setClearColor(0,1)}function P(S){let k=S.bed.position.z;if(!k)return;let N=b(S.machine,-1.19,S.bedY,.97),G=b(S.machine,1.19,S.bedY,.97),ee=b(S.machine,1.19,S.bedY,.97+k),B=b(S.machine,-1.19,S.bedY,.97+k);l.beginPath(),l.moveTo(...N),l.lineTo(...G),l.lineTo(...ee),l.lineTo(...B),l.closePath(),l.fillStyle="#473329",l.fill();for(let $=1;$<16;$++){let te=-1.19+$*2.38/16;A(b(S.machine,te,S.bedY,.97),b(S.machine,te,S.bedY,.97+k),1,"#937352")}A(B,ee,M(S.machine)*.059,"#1f1613"),A(B,ee,M(S.machine)*.017,"#fbb465")}function R(S){let{rows:k,layer:N,k:G,center:ee,bedY:B,machine:$,pal:te,f:me,reverse:we}=S;if(!S.printing)return;let Q=(Ee,xe)=>{if(!S.bed.position.z&&d.has(Ee))return d.get(Ee);let de=new Path2D;for(let Be of k[Ee].lines){let se=b($,(Be.x-ee.x)*G,B+xe,.04+S.bed.position.z-(Be.y-ee.y)*G);Be.travel?de.moveTo(...se):de.lineTo(...se)}return S.bed.position.z||d.set(Ee,de),de},pe=N-1,ye=new Set([0,pe]);for(let Ee=pe-1;Ee>0;Ee-=8)ye.add(Ee);if(!we)for(let Ee of me.after)Ee<=pe&&ye.add(Ee),Ee-1<=pe&&ye.add(Ee-1);let he=b($,0,B,0)[1],ne=M($)*.62,Pe=l.createLinearGradient(0,he-ne,0,he+ne);Pe.addColorStop(0,"#ffca7e44"),Pe.addColorStop(.36,"#ffffff06"),Pe.addColorStop(.63,"#ffdfad24"),Pe.addColorStop(1,"#3013094a");for(let Ee of[...ye].sort((xe,de)=>xe-de)){let xe=Q(Ee,(Ee*.08+(we?.2:.18))*G),de=we?0:me.after.filter(Be=>Be<=Ee).length;l.fillStyle=te[de]||te[0],l.fill(xe,"evenodd"),l.fillStyle=Ee===pe?Pe:"#200f0a2a",l.fill(xe,"evenodd"),l.lineWidth=Ee===pe?1.15:.55,l.strokeStyle=Ee===pe?"#fff2d6ba":"#36160838",l.stroke(xe)}if(S.strand.visible){let Ee=S.strand.geometry,xe=Ee.attributes.position.array;l.beginPath();for(let de=0;de<Ee.drawRange.count*3;de+=6)l.moveTo(...b($,xe[de],xe[de+1],xe[de+2])),l.lineTo(...b($,xe[de+3],xe[de+4],xe[de+5]));l.strokeStyle="#fff4bf95",l.lineWidth=1,l.stroke()}}function D(S){S.root.updateMatrixWorld(!0);let k=[s.width,s.height,S.index,S.pal.join(),S.ready,S.narrow,S.lang].join("/");c!==k&&(E(S),c=k),m!==S.rows&&(m=S.rows,d.clear()),o.hidden=a.hidden=!1,l.clearRect(0,0,p,f),l.lineCap="round";let N=M(S.machine);for(let[Q,pe]of u.entries()){let ye=S.bank[Q],he=b(ye.pivot,.28,-.16,.04),ne=b(ye.collar);l.beginPath(),l.moveTo(...he),l.bezierCurveTo(he[0]+.1*N,he[1]+.25*N,ne[0],ne[1]-.17*N,...ne),l.strokeStyle=S.colors[Q],l.lineWidth=Math.max(1.5,.024*N),l.stroke(),ye.glint.visible&&x(...b(ye.glint),.026*N,"#ffdb91"),x(...ne,.05*N,S.slot===Q?"#9effed":"#342021"),pe()}S.projection.visible&&(l.globalAlpha=S.projection.children[0].material.uniforms.power.value,v(...b(S.dock),M(S.dock)),l.globalAlpha=1),S.lamps.forEach((Q,pe)=>x(...b(Q),N*.019,pe>S.p*2?"#281617":pe%3?"#ffdc8a":"#92ffec")),P(S),R(S);let G=S.head,[ee,B]=b(G),$=M(G),te=b(S.trolley,0,.19,-.29);A(te,b(G,0,.21,0),$*.075,"#b69165"),A(te,b(G,0,.21,0),$*.035,"#ffedce"),x(...te,.08*N,"#c84a1b"),l.save(),l.clip(g);let me=b(S.machine,0,.52,-.17),we=b(G,0,.44,0);if(l.beginPath(),l.moveTo(...me),l.bezierCurveTo(me[0],me[1]+.14*N,we[0]+.15*N,we[1]-.23*N,...we),l.lineWidth=.049*N,l.strokeStyle="#291d1a",l.stroke(),l.lineWidth=.017*N,l.strokeStyle=S.colors[S.slot],l.stroke(),h(...b(G,0,.23,0),$),x(ee,B,$*.018,"#ffde93"),l.restore(),S.p>2.76){let Q=tn.smoothstep(S.p,2.76,3.15),pe=l.createLinearGradient(0,0,0,b(S.keys[0][1])[1]);pe.addColorStop(0,"rgba(13,5,2,0)"),pe.addColorStop(.28,"rgba(13,5,2,"+Q*.67+")"),pe.addColorStop(.81,"rgba(13,5,2,"+Q*.7+")"),pe.addColorStop(.99,"rgba(13,5,2,0)"),l.fillStyle=pe,l.fillRect(0,0,p,f)}I(S);for(let[,Q,pe]of S.keys)if(Q.position.z<.105){let[ye,he]=b(Q,0,0,.06);l.fillStyle="#41231269",l.fillRect(ye-pe*N,he-.1*N,pe*2*N,.2*N)}}function H(){o.hidden=a.hidden=!0}return{paint:D,hide:H,clear(){H(),c=null,d.clear(),o.width=a.width=1,h=u=null}}}var uv={left:"M4 12L19 3V21Z",right:"M20 12L5 3V21Z",color:"M12 2C10 5 5 10 5 14A7 7 0 0 0 19 14C19 10 14 5 12 2Z",printer:"M6 3H18V7H6ZM2 9H22V18H19V14H5V18H2ZM7 16H17V21H7Z",download:"M9 2H15V10H21L12 18L3 10H9ZM3 20H21V23H3Z",jukebox:"M3 22V11A9 9 0 0 1 21 11V22ZM8 11A4 4 0 1 0 16 11A4 4 0 1 0 8 11ZM7 17H17V19H7Z"};function Bs(i,e,t="#180c07"){i.userData.value!==e+t&&(i.userData.value=e+t,i.paint((n,s,r)=>{let o=Math.min(s,r)/24;n.translate(s/2,r/2),n.scale(o,o),n.translate(-12,-12),n.fillStyle=t,n.fill(new Path2D(uv[e]),"evenodd")}))}var na=new V;function xi(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;na.copy(e),na[n]=0,na.normalize();let c=.5*o/(o+a),h=1-na.angleTo(i)/l;return Math.sign(na[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Vi=class i extends Ti{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new V,c=new V,h=new V(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,p=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,v=new V,m=.5/o;for(let d=0,y=0;d<u.length;d+=3,y+=2)switch(l.fromArray(u,d),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[d+0]=h.x*Math.sign(l.x)+c.x*r,u[d+1]=h.y*Math.sign(l.y)+c.y*r,u[d+2]=h.z*Math.sign(l.z)+c.z*r,p[d+0]=c.x,p[d+1]=c.y,p[d+2]=c.z,Math.floor(d/g)){case 0:v.set(1,0,0),f[y+0]=xi(v,c,"z","y",r,n),f[y+1]=1-xi(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),f[y+0]=1-xi(v,c,"z","y",r,n),f[y+1]=1-xi(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),f[y+0]=1-xi(v,c,"x","z",r,e),f[y+1]=xi(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),f[y+0]=1-xi(v,c,"x","z",r,e),f[y+1]=1-xi(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),f[y+0]=1-xi(v,c,"x","y",r,e),f[y+1]=1-xi(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),f[y+0]=xi(v,c,"x","y",r,e),f[y+1]=1-xi(v,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Qr(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ut;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],p=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,u=[];for(let p=0;p<i.length;++p){let f=i[p].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[p].attributes.position.count}l.setIndex(u)}for(let h in r){let u=xd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<u;++p){let f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][p]);let g=xd(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function xd(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Yt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let p=0,f=h.count;p<f;p++)for(let g=0;g<t;g++){let v=h.getComponent(p,g);a.setComponent(p+u,g,v)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function _d({housing:i,base:e,body:t,well:n,box:s,circle:r,group:o,ring:a,glow:l,batch:c}){i.clear(),e.clear();let h=(I,P,R)=>new Ft({color:I,metalness:P,roughness:R}),u=h(16774892,.98,.132),p=h(15047239,.94,.18),f=h(8794117,.82,.236),g=h(1574658,.34,.25),v=h(1050116,.35,.36),m=new Rs({color:13642758,metalness:.26,roughness:.21,clearcoat:1,clearcoatRoughness:.1}),d=new Mn({color:16772263}),y=new Rs({color:556417,clearcoat:1,clearcoatRoughness:.12,metalness:.24,roughness:.22}),b=h(16768930,.22,.25);function M(I,P,R){let D=I/2,H=P/2,S=new os;return S.moveTo(-D+R,-H),S.lineTo(D-R,-H),S.absarc(D-R,-H+R,R,-Math.PI/2,0),S.lineTo(D,H-R),S.absarc(D-R,H-R,R,0,Math.PI/2),S.lineTo(-D+R,H),S.absarc(-D+R,H-R,R,Math.PI/2,Math.PI),S.lineTo(-D,-H+R),S.absarc(-D+R,-H+R,R,Math.PI,Math.PI*1.5),S}function C(I,P,R,D,H,S,k){let N=new Oo(M(P-2*k,R-2*k,D-k),{depth:S-H-2*k,bevelSegments:5,bevelSize:k,bevelThickness:k,curveSegments:14}),G=new vt(N,I);G.position.set(0,.038,H+k),i.add(G)}function E(I,P,R,D,H,S){let k=M(P,R,D).getPoints(18).slice(0,-1).map(G=>new V(G.x,G.y+.038,H)),N=new vt(new ir(new Es(k,!0),232,S,12,!0),I);i.add(N)}C(g,2.71,3.18,.51,-1.045,-.43,.139),C(y,2.79,3.26,.52,-.94,.325,.154);for(let I of[-.83,-.77,-.705,-.638,-.573,-.508,-.443,-.378,-.313])E(y,2.78,3.24,.52,I,.025);E(u,2.776,3.242,.51,-.176,.027),E(b,2.78,3.244,.51,-.105,.044),E(u,2.785,3.249,.51,-.038,.024),C(u,2.803,3.282,.525,.043,.387,.145),C(m,2.67,3.19,.465,.184,.463,.116),E(p,2.595,3.11,.417,.417,.037),E(d,2.497,3.032,.376,.47,.031),C(v,2.372,2.941,.29,.33,.517,.069),E(p,2.327,2.865,.266,.497,.019),s(i,g,2.18,2.062,.081,.037,0,.113,.483);for(let I of[-1,1]){let P=l(i,.356,3.64,I*1.248,0,.535,"#ff5703");P.material.blending=li,P.material.opacity=.83;for(let R of[-.823,1.055])r(i,p,.042,.032,I*1.014,R,.521),r(i,u,.029,.025,I*1.014,R,.54),s(i,v,.042,.008,.006,.002,I*1.014,R,.554).rotation.z=I*.7;for(let R=0;R<3;R++)s(i,p,.16,.012,.013,.005,I*.939,1.33+.036*(R-1),.52)}for(let[I,P,R,D,H]of[[g,-1.69,.093,2.66,1.16],[p,-1.646,.067,2.75,1.19],[u,-1.59,.092,2.84,1.27],[f,-1.535,.033,2.77,1.25]])s(e,I,D,R,H,R*.47,0,P,0);s(i,p,2.26,.53,.228,.093,0,-1.19,.422),s(i,g,2.22,.485,.211,.088,0,-1.19,.442);let x=o(n,0,0,-.024);r(x,f,.944,.015,0,0,0),r(x,v,.919,.016,0,0,.01);for(let I=0;I<20;I++)a(x,I%5?g:f,.165+I*.032,.006,0,0,.023);r(x,p,.187,.023,0,0,.028),r(x,g,.164,.022,0,0,.044),r(x,u,.044,.073,0,0,.078);for(let[I,P,R,D]of[[.935,.031,.022,p],[.92,.011,.05,u],[.9,.013,.036,f],[.81,.02,.049,f],[.79,.009,.066,p]])a(x,D,I,P,0,0,R);let A=new Mn({color:16768388});for(let I=0;I<15;I++){let P=I*Math.PI*2/15,R=.85*Math.sin(P),D=.85*Math.cos(P);r(x,A,.017,.014,R,D,.07);let H=l(x,.112,.112,R,D,.084,"#ff8015");H.material.blending=li}return c(e),{tube:d,pin:A}}function vd({well:i,group:e,box:t,circle:n,ring:s,batch:r,glow:o,brass:a,ebony:l,chrome:c,lamp:h,paint:u,flat:p,colors:f}){let g=e(i),v=Math.PI,m=tn.smoothstep,d=[],y=[],b=[],M=[],C=[],E=new Ft({color:14800841,metalness:.94,roughness:.185}),x=new Ft({color:12151860,metalness:.89,roughness:.23}),A=new Ft({color:1248781,roughness:.45});for(let me of[E,x])me.onBeforeCompile=we=>{we.fragmentShader=we.fragmentShader.replace("#include <opaque_fragment>",`
     vec3 ray=reflect(-normalize(vViewPosition),normal);
     float band=ray.y+.32*ray.x;
     float light=pow(max(0.,1.-abs(band-.38)*4.9),3.)+0.52*pow(max(0.,1.-abs(ray.x+.48)*7.),2.);
     float edge=pow(max(0.,1.-abs(band+.45)*5.),3.);
     outgoingLight=outgoingLight*(.26+.52*smoothstep(-.18,.33,band))
        +diffuse*vec3(1.08,.94,.83)*light+vec3(.39,.54,.67)*edge;
     #include <opaque_fragment>`)};function I(me,we,Q){let pe=new Cs(Q.map(([ye,he])=>new De(ye,he)),48);pe.rotateX(v/2),me.add(new vt(pe,we))}let P=[],R=new Ft({color:7545875,roughness:.27,metalness:.45}),D=new Ft({roughness:.38,metalness:.05}),H=p(16759396),S=e(g,0,0,.39);t(S,l,1.65,.112,.032,.015,0,0,0);for(let me of[-1,1])t(S,c,1.64,.014,.024,.006,0,me*.045,.021);for(let me=-3;me<=3;me++)t(S,a,.073,.013,.012,.005,me*.103,0,.025);let k=e(g,0,0,.43),N=e(k);t(N,c,1.7,.022,.024,.009,0,.004,0),t(N,H,1.59,.009,.012,.003,0,-.014,.005);let G=e(k);t(G,l,.225,.085,.055,.019,0,.032,.008),t(G,a,.181,.068,.052,.016,0,.031,.025),t(G,D,.106,.023,.018,.008,0,.032,.05),n(G,h,.016,.016,0,-.012,.046);let ee=o(G,.28,.19,0,-.014,.06,"#fff4bf");ee.material.blending=li;for(let me of[-1,1]){let we=e(g,me*.876,0,.136);t(we,l,.107,1.29,.058,.03,0,0,0);for(let xe of[-1,1])t(we,c,.016,1.26,.03,.007,xe*.046,0,.025);let Q=e(we,0,0,.038);for(let xe=-11;xe<=11;xe++)t(Q,a,.054,.017,.016,.005,0,xe*.05,0);y.push(Q);let pe=e(we,0,-.579,.045),ye=e(we,-me*.049,.611,.062);P.push({wheel:pe,spindle:ye});for(let[xe,de]of[[pe,.121],[ye,.151]]){n(xe,A,de+.006,.067,0,0,.004),I(xe,E,[[de-.005,.006],[de+.003,.032],[de+.001,.05],[de-.004,.057],[de-.011,.061],[de-.019,.057],[de-.024,.047],[de-.024,.022]]),s(xe,x,de-.015,.0035,0,0,.06),n(xe,A,de-.022,.015,0,0,.031);let Be=o(xe,de*3,de*3,0,-.023,-.034,"#090302");Be.material.opacity=.88}let he=e(pe,0,0,.056);for(let xe=0;xe<12;xe++){let de=2*v*xe/12;t(he,x,.022,.027,.029,.005,Math.sin(de)*.082,Math.cos(de)*.082,0).rotation.z=-de}I(he,x,[[.083,-.011],[.082,.01],[.075,.018],[.063,.016],[.056,.009],[.057,-.009]]);for(let xe=0;xe<3;xe++)t(he,x,.129,.016,.019,.005,0,0,0).rotation.z=xe*v/3;C.push(he),n(ye,D,.121,.026,0,0,.051);for(let xe=0;xe<6;xe++)s(ye,D,.053+xe*.0118,.006,0,0,.064);let ne=e(ye,0,0,.085);I(ne,E,[[.127,-.024],[.127,.001],[.124,.009],[.119,.013],[.112,.012],[.107,.006],[.107,-.012]]);for(let xe=0;xe<3;xe++){let de=2*v*xe/3+.24;t(ne,E,.031,.1,.029,.009,.075*Math.sin(de),.075*Math.cos(de),0).rotation.z=-de,n(ne,A,.007,.006,.091*Math.sin(de),.091*Math.cos(de),.015)}for(let xe of[he,ne])I(xe,E,[[.044,-.008],[.043,.017],[.037,.026],[.026,.027],[.021,.019],[.021,.006]]),n(xe,l,.022,.031,0,0,.005),n(xe,x,.015,.016,0,0,.024),t(xe,A,.024,.004,.003,.001,0,0,.033).rotation.z=.66;d.push(ne);let Pe=e(g);t(Pe,D,.017,1,.016,.007,0,0,0),M.push(Pe);let Ee=e(g,me*.857,0,.425);t(Ee,c,.143,.136,.053,.024,0,0,0),t(Ee,R,.121,.096,.026,.012,0,0,.029),n(Ee,a,.034,.017,0,0,.051),n(Ee,H,.016,.01,0,0,.063),b.push(Ee)}r(g);let B=[];for(let me of[-1,1]){let we=e(g,0,.736*me,.391);t(we,l,1.675,.082,.055,.02,0,0,0),t(we,a,1.65,.04,.03,.012,0,-me*.008,.028),t(we,c,1.576,.014,.02,.005,0,-me*.021,.047);for(let Q of[-1,1])n(we,l,.03,.023,Q*.794,0,.044),n(we,a,.016,.022,Q*.794,0,.056);r(we),B.push(we)}let $=1.54;function te(me,we,Q,pe,ye){if(g.visible=me,!g.visible)return;let{id:he,u:ne,dir:Pe,from:Ee,to:xe}=Q||{u:0,dir:1},de=he===2,Be=m(we,.27,.89);g.position.z=-.098*(1-Be);let se=m(we,.41,.9)+.019*Math.sin(v*m(we,.89,.99)),Se=m(ne,.09,.84),Ae=Math.sin(v*m(ne,.82,.98)),Fe=Math.sin(v*m(ne,0,.17)),Re=m(ne,.125,.832)+.013*Ae-.012*Fe,Ke=Pe*$*Re,ze=-.75+1.5*Se,Le=de?ze:Ke-Pe*$/2,Ve=de?1.5*Se:Ke,tt=!!Q&&!ye,$e=m(ne,.01,.13)*(1-m(ne,.84,.98))*m(we,.87,1);for(let Qe of B)Qe.visible=tt&&!de,Qe.scale.y=m(ne,0,.095)*(1-m(ne,.89,1));let ke=D.color.set(f[pe][1]);de&&ke.set(f[Ee][1]).lerp(new st(f[xe][1]),m(ne,.015,.149)),D.emissive.copy(ke).multiplyScalar(.026+.17*$e),H.color.set(16760168).lerp(ke,de?.7:0),S.visible=tt&&!de,S.position.y=Le,S.scale.x=$e,k.visible=de,k.position.y=Le,k.scale.x=$e,G.position.x=.655*Math.sin(Se*5*v),ee.material.opacity=.67+.29*Math.cos(Se*10*v);for(let Qe=0;Qe<2;Qe++){let re=2*Qe-1,{spindle:ut,wheel:Me}=P[Qe];ut.position.z=.035+.027*se,ut.rotation.y=-re*(.085+.07*(1-se)),Me.rotation.y=-re*.075,y[Qe].position.y=(Ve+.1*se)%.05,C[Qe].rotation.z=re*((de?1:Pe)*Re*6*v+se*v/2),d[Qe].rotation.z=re*((de?4*v*Se:Pe*2*v*Re)-se*2*v/3);let Xe=b[Qe];Xe.position.y=Le,Xe.visible=tt,Xe.position.x=re*(.954-.105*$e),Xe.scale.setScalar($e);let w=M[Qe],_=.611-Le,X=.082*re;w.visible=de,w.position.set(re*.89,(.611+Le)/2,.392),w.rotation.z=-Math.atan2(X,_),w.scale.y=Math.hypot(X,_),w.scale.x=$e}return{shift:Ke,scan:ze,progress:Re,engage:$e}}return te}var ln=Math.PI,eo=(i,e=.12,t=.27)=>new Ft({color:i,metalness:e,roughness:t}),jr=i=>new Mn({color:i}),fv=eo(16771518),us=eo(16771783,.92,.17),di=eo(15047504,.78,.22),Hi=eo(2299410,.3),Zh=eo(13318413,.3),zs=jr(16768928),yd=jr(1445133);function Ci(i,e,t=0,n=0,s=0){return i.add(e),e.position.set(t,n,s),e}var an=(i,...e)=>Ci(i,new on,...e);function $t(i,e,t,n,s,r,...o){return Ci(i,new vt(new Vi(t,n,s,r<.04?1:2,r),e),...o)}function Qn(i,e,t,n,...s){let r=Ci(i,new vt(new Hn(t,t,n,72),e),...s);return r.rotation.x=ln/2,r}function ks(i,e,t,n,...s){return Ci(i,new vt(new oi(t,n,5,t>.5?72:24),e),...s)}function fs(i,e,t,n,s,r,o,a=Math.min(1024,Math.ceil(440*e))){let l=document.createElement("canvas");l.width=a,l.height=Math.max(2,Math.round(a*t/e));let c=l.getContext("2d"),h=new ss(l);h.colorSpace=Jt,h.anisotropy=4;let u=Ci(i,new vt(new mn(e,t),new Mn({map:h,transparent:!0,depthWrite:!1})),n,s,r);return u.paint=p=>{c.clearRect(0,0,l.width,l.height),c.save();try{p(c,l.width,l.height)}finally{c.restore()}h.needsUpdate=!0},u.paint(o),u}function ur(i,e,t,n,s,r,o,a="#30160d",l=!1){return fs(i,e,t,n,s,r,(c,h,u)=>{c.textAlign="center",c.textBaseline="middle",c.fillStyle=a,c.font=(l?"italic 1000 ":"bold ")+u*.83+"px Arial",c.fillText(o,h/2,u*.55,h*.98)})}function Gs(i,e,t,n,s,r,o){return fs(i,e,t,n,s,r,(a,l,c)=>{a.scale(l,c);let h=a.createRadialGradient(.5,.5,0,.5,.5,.5);h.addColorStop(0,o),h.addColorStop(.55,o+"99"),h.addColorStop(1,o+"00"),a.fillStyle=h,a.fillRect(0,0,1,1)},96)}function Md(i,e,t,n="en"){let s=n==="ca"?"GALERIA":n==="es"?"GALER\xCDA":"GALLERY",r=n==="en"?"DINER":"CAF\xC9",o=an(i),a=an(o),l=[],c=new Map,h=an(o),u=an(a);Gs(h,4.4,.65,0,-1.72,-.52,"#180900"),Gs(h,3.2,.34,0,-1.71,.08,"#110500"),Gs(h,2.7,1.18,0,-2.08,-.21,"#ff841d").material.opacity=.32,$t(u,Hi,2.47,.24,.94,.115,0,-1.61,0),$t(u,di,2.51,.13,.97,.06,0,-1.53,0),$t(u,Zh,2.62,3.24,.9,.4,0,0,-.09),$t(u,us,2.66,3.28,.68,.32,0,.03,.04),$t(u,fv,2.62,3.24,.68,.32,0,.03,.105),$t(u,Zh,2.39,3.01,.43,.21,0,.045,.25),$t(u,di,2.34,2.96,.39,.19,0,.045,.29),$t(u,Hi,2.26,2.87,.32,.16,0,.045,.345),$t(u,us,2.18,2.17,.2,.095,0,.11,.43),$t(u,yd,2.11,2.1,.21,.104,0,.11,.436);for(let O of[-1,1]){$t(u,us,.092,2.68,.125,.043,O*1.245,0,.334),$t(u,Zh,.065,2.65,.096,.032,O*1.199,0,.408),$t(u,zs,.022,2.54,.021,.01,O*1.197,0,.456);for(let z=0;z<9;z++)$t(u,Hi,.046,.04,.39,.018,O*1.31,-.98+.078*z,-.08)}$t(u,us,2.61,.083,1.11,.041,0,-1.582,0);let p=an(u,0,1.335,.51);ur(p,1.34,.205,0,0,.006,"SPACE AGE","#ffdfa1",!0);for(let O of[-1,1]){for(let z=-1;z<=1;z++)$t(p,di,.19-Math.abs(z)*.05,.014,.014,.006,O*.84,z*.045,0);$t(u,zs,.026,2.43,.038,.012,O*1.146,.04,.458);for(let z=0;z<8;z++)$t(u,di,.049,.017,.02,.008,O*.96,1.25+z*.021,.498)}let f=an(a,0,.24,.55);Gs(f,2.04,1.76,0,0,.003,"#ad3b0b");for(let O=0;O<7;O++)ks(f,jr(O===5?15703113:6829078),.67+.027*O,.004,0,0,.011);let g=_d({housing:u,base:h,body:a,well:f,box:$t,circle:Qn,group:an,ring:ks,glow:Gs,batch:G}),v=an(f,0,0,.02);for(let O=0;O<60;O++){let z=O*ln/30,ce=.887;Ci(v,new vt(new Ti(.009,O%5?.025:.06,.012),O%5?di:zs),ce*Math.sin(z),ce*Math.cos(z),0).rotation.z=-z}let m=an(f,0,0,.105),d=ur(a,1.89,.137,0,-.71,.579,"");function y(O){d.userData.value=null,d.paint((z,ce,ie)=>{z.textAlign="center",z.textBaseline="middle",z.font="bold "+ie*.84+"px monospace",z.fillStyle="#ffe3ae",z.fillText(String(O+1).padStart(2,"0")+"  /  "+e[O].title.toUpperCase(),ce/2,ie*.5,ce*.96)})}let b=an(a,0,-1.195,.413),M=an(b,0,0,.106),C=an(b,0,0,-.106);C.rotation.x=Math.PI,Qn(b,Hi,.221,2.07,0,0,0).rotation.set(0,0,Math.PI/2);for(let O of[-1,1])Qn(b,di,.231,.038,O*1.023,0,0).rotation.set(0,0,Math.PI/2);for(let O=0;O<2;O++){let z=an(b,0,0,0);z.rotation.x=(O?1:-1)*Math.PI/2,$t(z,di,1.99,.265,.064,.03,0,0,.208),$t(z,Hi,1.926,.213,.045,.019,0,0,.234),ur(z,1.41,.108,0,0,.261,"S E L E C T O R    \u2022    1 5","#ffe0a8")}function x(O,z,ce,ie,j,ae=!1){let Te=an(O,z,0,0);$t(Te,us,ce,.421,.16,.075,0,0,.013),$t(Te,Hi,ce-.032,.39,.18,.068,0,0,.028);let U=an(Te,0,0,.106),oe=eo(ae?16734222:16766867,.09,.31);oe.emissive.set(ae?9642752:4860175),oe.roughness=.19,oe.metalness=.14,ae||(oe.color.setHex(16756307),oe.emissive.setHex(10047761));let L=$t(U,oe,ce-.07,.344,.157,.056,0,0,0),K,le;if(j===1||j===3){let ge=new Ut;ge.setAttribute("position",new Ct([-.047,-.053,0,.05,0,0,-.047,.053,0],3));let Ne=Ci(U,new vt(ge,yd),0,0,.081);Ne.rotation.z=j===1?ln:0}else K=ur(U,ce-.124,.142,0,0,.081,ie,ae&&j!==2?"#fff6d4":"#2e1208");j===2&&(le=ur(U,ce-.124,.142,0,0,.081,"COLOR","#fff5da")),j===4&&(le=ur(U,ce-.1,.137,0,0,.081,s,"#2e1208"));let ue=$t(U,jr(16773042),ce-.14,.012,.008,.004,0,.128,.079);return ue.material.transparent=!0,ue.material.opacity=.32,l.push({id:j,legend:K,back:le,cap:U,hit:L,p:O,rim:ue,pressed:-1e5,held:!1}),oe}let A=x(C,0,1.05,s,0,!0);for(let O of[-1,1])Qn(C,us,.177,.13,O*.831,0,.055),Qn(C,di,.133,.14,O*.831,0,.065),ks(C,zs,.107,.008,O*.831,0,.143),Qn(C,Hi,.077,.15,O*.831,0,.074);x(M,-.84,.415,"",1);let I=x(M,-.42,.415,"",2,!0);x(M,0,.415,"",3),x(M,.42,.415,"",4),x(M,.84,.415,"",5),l[5].hit.material.color.setHex(7657924),l[5].hit.material.emissive.setHex(1131833);for(let O of l.slice(1))for(let z of[O.legend,O.back])z&&z.scale.setScalar(1.02);let P=an(a,0,-.855,.56),R=[["PLA",15560732],["Tangerine",15556634],["Glacier",5885652],["Porcelain",16773072],["Cherry",14426420],["Avocado",11124553],["Orchid",12947417]],D=new Rs({roughness:.237,metalness:.04,clearcoat:.52,clearcoatRoughness:.135}),H=ur(P,1.1,.088,0,.036,.02,"");function S(O){he=O,I.color.set(R[O][1]),I.emissive.copy(I.color).multiplyScalar(.17),k(O)}function k(O){H.userData.value=null,H.paint((z,ce,ie)=>{z.textAlign="center",z.fillStyle="#ffd894",z.font="bold "+ie*.92+"px monospace",z.fillText(O===0?"INSTAX MINI":R[O][0].toUpperCase()+" PLA",ce/2,ie*.84)})}let N=an(a,0,.24,.67);for(let O of[-1,1]){let z=an(N,O*.945,0,0);for(let ie of[-1,1]){let j=Qn(z,us,.095,.029,0,ie*.23,0);j.rotation.x=0}let ce=Qn(z,D,.074,.44,0,0,0);ce.rotation.x=0;for(let ie=-8;ie<=8;ie++)ks(z,D,.073,.009,0,ie*.024,0).rotation.x=ln/2}function G(O){let z=new Map;for(let ce of O.children.slice())ce.isGroup&&G(ce),!(!ce.isMesh||ce.material.transparent||l.some(ie=>ie.hit===ce))&&(z.has(ce.material)||z.set(ce.material,[]),z.get(ce.material).push(ce));for(let[ce,ie]of z)if(ie.length>1){let j=ie.map(ae=>{ae.updateMatrix(),O.remove(ae);let Te=ae.geometry;return(Te.index?Te.toNonIndexed():Te).applyMatrix4(ae.matrix)});O.add(new vt(Qr(j),ce))}}G(a),a.traverse(O=>{O.isMesh&&!O.material.transparent&&(O.renderOrder=-Math.round(O.getWorldPosition(new V).z*10))});function ee(O,z){let ce=new Uint32Array(O,0,1)[0],ie=Float32Array.from(new Int16Array(O,4,ce*3),be=>be/100),j=new Ut;j.setAttribute("position",new Yt(ie,3)),j.setIndex(new Yt(new Uint16Array(O,4+6*ce),1)),j.computeVertexNormals(),j.computeBoundingBox();let ae=j.boundingBox.getCenter(new V),Te=j.boundingBox.getSize(new V),U=D.clone(),oe=e[z],L=[0,1,2,3].map(be=>new st(oe.palette[be]||oe.palette.at(-1))),K=L.map(be=>be.clone());pe.set(z,{recipe:L,next:K}),U.onBeforeCompile=be=>{Ke(be,L,K,[...oe.levels,1e3,1e3,1e3].slice(0,3))},U.customProgramCacheKey=()=>"printed";let le=new on;Ci(le,new vt(j,U)).position.copy(ae).multiplyScalar(-1);let ge=e[z].photo[3]>e[z].photo[2],Ne=Ci(le,new vt(new mn(ge?46:62,ge?62:46),new Mn({map:t[+ge]})),-ae.x,-ae.y,oe.photoZ-ae.z-.02);le.traverse(be=>be.renderOrder=-9),le.scale.setScalar(Math.min(1.55/Te.x,1.39/Te.y)),c.set(z,le)}function B(O){$e=O,m.clear(),m.add(c.get(O)),y(O)}let $=an(C);for(let O of[-1,1]){for(let z=0;z<36;z++){let ce=z*ln/18;Ci($,new vt(new Ti(.004,.021,.009),us),O*.831+.145*Math.sin(ce),.145*Math.cos(ce),.125).rotation.z=-ce}Qn($,Hi,.048,.018,O*.831,0,.164),ks($,di,.051,.005,O*.831,0,.174)}G($);let te=an(v);Qn(te,zs,.025,.018,0,.892,.018),ks(te,di,.027,.006,0,.892,.022);let me=new dn({uniforms:{sweep:{value:0},strength:{value:1}},depthWrite:!1,transparent:!0,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float sweep,strength;
  void main(){
   vec2 q=abs(v-.5)-vec2(.43);if(length(max(q,0.))>.064)discard;
   float d=v.x+.26*v.y+.042*pow(abs(2.*v.y-1.),2.)-sweep;
   float broad=exp(-d*d*21.)*.12;
   float line=exp(-d*d*560.)*.14;
   float soft=.042*smoothstep(.1,1.,v.y);
   float shine=exp(-pow(abs(v.y-.975+.045*pow(abs(2.*v.x-1.),2.)),2.)*7700.);
   gl_FragColor=vec4(mix(vec3(.57,.76,1.),vec3(1.,.83,.59),v.y),strength*(broad+line+soft+.16*shine));
   #include <colorspace_fragment>
  }`}),we=Ci(a,new vt(new mn(2.073,2.026),me),0,.112,1.052);we.renderOrder=6;let Q=fs(a,2.06,1.98,0,.115,.95,(O,z,ce)=>{let ie=O.createLinearGradient(0,0,z,ce*.44);for(let[j,ae]of[[0,.09],[.26,.025],[.27,.08],[.34,.02],[.75,0],[.86,.041],[1,.003]])ie.addColorStop(j,"rgba(255,227,193,"+ae+")");O.fillStyle=ie,O.fillRect(0,0,z,ce)},256),pe=new Map,ye=vd({well:f,group:an,box:$t,circle:Qn,ring:ks,batch:G,glow:Gs,brass:di,ebony:Hi,chrome:us,lamp:zs,paint:D,flat:jr,colors:R}),he=0,ne=!0;function Pe(O,z){let ce=ke&&ke.id!==2,ie=0;R[0][1]=pe.get($e)?.recipe.at(-1).getHex()??16763771,!he&&ke?.id!==2&&(I.color.set(R[0][1]),I.emissive.copy(I.color).multiplyScalar(.17)),Ae.value=he?1:0,Fe.value=ke?.id===2&&ke.to?1:0,Re.value.set(R[he][1]);let j=ye(ne,z,ke,he,!1);if(!ne||!j||(N.visible=!1,!ke))return;let{u:ae,id:Te,from:U,to:oe,dir:L}=ke,{scan:K,progress:le,engage:ue}=j,ge=Te===2;ze.material.opacity=.115*ue,ze.material.color.copy(ge?se.value:zs.color),F.material.opacity=.45+.55*ue;let Ne=le*L;if(tt.rotation.z=-($e+(ge?0:Ne))*2*ln/15,v.rotation.z+=ge?0:Ne*ln*2/15,ge){m.rotation.y=O*(1-ue),Be.value=K,Se.value=.48*ue,I.color.set(R[U][1]).lerp(se.value,Me(ae,.035,.25)),I.emissive.copy(I.color).multiplyScalar(.17+.48*ue),H.scale.y=1-.99*Math.sin(ln*Me(ae,.42,.58));return}let be=m.children[0].children[0],je=be.geometry.boundingBox,rt=ae<.5?Me(ae,.04,.5):Me(1-ae,.02,.5);xe.value=1,be.position.y=-.5*(je.min.y+je.max.y)+L*(ae<.5?1:-1)*rt*1.54/m.children[0].scale.x,tt.rotation.z=-(U+ke.jump*le)*2*ln/15,v.rotation.z=1.57+L*(2*ln/15)*le,m.rotation.y=O*(1-Me(ae,0,.33)),ze.material.color.set(6741503),ze.material.opacity=.31*ie,d.rotation.x=L*ln*(Me(ae,.33,.67)-(ae>=.5?1:0))}let Ee={value:999},xe={value:0},de={value:0},Be={value:-2},se={value:new st},Se={value:0},Ae={value:0},Fe={value:0},Re={value:new st};function Ke(O,z,ce,ie){Object.assign(O.uniforms,{heightLimit:Ee,gate:xe,sweep:Be,ink:se,strength:Se,tilt:de,recipe:{value:z},nextBand:{value:ce},levels:{value:ie},blend:Ae,future:Fe,coat:Re}),O.vertexShader=`uniform float heightLimit; varying float layerZ; varying vec3 local;
`+O.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.z=min(position.z,heightLimit);layerZ=transformed.z;local=(modelMatrix*vec4(position,1.)).xyz;`),O.fragmentShader=`uniform vec3 recipe[4],nextBand[4],coat; uniform float heightLimit;uniform float levels[3],blend,future; varying float layerZ; varying vec3 local; uniform float gate,sweep,strength,tilt; uniform vec3 ink;
`+O.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
   totalEmissiveRadiance+=strength*(ink+.22)*(exp(-abs(f)*14.)*.48+exp(-abs(f)*120.)*1.5);`)}let ze=Gs(f,1.95,1.78,0,0,.014,"#ffffff");ze.material.blending=li,ze.material.opacity=0;let Le=an(f,0,0,.034),Ve=jr(16767383);ks(Le,di,.852,.009);for(let O=0;O<15;O++){let z=2*ln*O/15,ce=.85*Math.sin(z),ie=.85*Math.cos(z);Qn(Le,di,.034,.012,ce,ie,0),Qn(Le,Hi,.026,.012,ce,ie,.004)}G(Le);let tt=an(f,0,0,.056);Qn(tt,Ve,.024,.01,0,.85,0);let F=Gs(tt,.24,.24,0,.85,.007,"#ffac46");F.material.blending=li;let $e=0,ke=null;function Qe(O,z,ce,ie){ke={id:O,from:z,to:ce,dir:ie,u:0,jump:ie*((ie*(ce-z)+15)%15)},O===2&&se.value.set(R[ce][1])}function re(O){let{id:z,from:ce,to:ie}=ke;if(ke.u<.5&&O>=.5)if(z===2)k(ie);else{let j=m.children[0].children[0];j.scale.y=1,j.position.y=-j.geometry.boundingBox.getCenter(new V).y,m.clear(),m.add(c.get(ie)),y(ie)}ke.u=O,O===1&&(z===2?S(ie):(_(),B(ie)),ke=null)}function ut(O,z){de.value=ne?0:.22,d.rotation.x=0,H.scale.y=1;let{id:ce,from:ie,to:j,u:ae,dir:Te}=ke||{u:0,dir:1},U=ce===2,oe=Me(ae,.04,.44)*(1-Me(ae,.56,1)),L=Me(ae,.09,.88),K=Math.sin(ln*Me(ae,.81,1)),le=ke&&!U?Te*L:0;tt.rotation.z=-($e+le)*2*ln/15,F.material.opacity=.48+.52*oe,ze.material.opacity=oe*.26,ze.material.color.copy(U?se.value:zs.color),Be.value=U?2.24*Me(ae,.13,.84)-1.12:-2,Se.value=oe,N.rotation.y=.045*oe*Math.sin(ae*ln*2);for(let ue of N.children)ue.rotation.y=L*4*ln,ue.scale.set(1+.14*oe,1+.38*oe,1+.14*oe);Pe(O,z)}let Me=tn.smoothstep;function Xe(O){let z=c.get(O),ce=new on;ce.scale.copy(z.scale);for(let ie of z.children)ie.isMesh&&ce.add(ie.clone());return ce}function w(O,z,ce=!1){let ie=pe.get(O);if(ie)for(let j=0;j<4;j++)ie.next[j].set(z[j]||z.at(-1)),ce||ie.recipe[j].copy(ie.next[j])}function _(){xe.value=0,ke=null,he=0;for(let O of c.values()){let z=O.children[0];z.scale.setScalar(1),z.position.y=-z.geometry.boundingBox.getCenter(new V).y}}function X(){}return{frameColor:O=>pe.get(O)?.next[0]||0,jewels:g,heightLimit:Ee,body:a,well:f,name:d,note:H,glass:Q,stage:P,disc:m,recolor:w,translate:X,stop:_,exhibit:Xe,cue:Qe,advance:re,keys:l,rig:o,parse:ee,show:B,tint:S,colors:R,update(O,z,ce,ie,j=!1,ae,Te=!1){l[4].legend.visible=Te,l[4].back.visible=!Te,Te||(o.rotation.y=0),u.visible=h.visible=!0;let U=Me(O,.19,.85);a.rotation.y=j?0:.37*(1-O)-.17*Math.sin(O*ln),a.rotation.x=j?0:.095*(1-O),$.visible=!0,te.visible=we.visible=!1,me.uniforms.sweep.value=-.34+1.92*Me(O,.07,.71)-.26*Me(O,.71,1),me.uniforms.strength.value=.66+.23*Math.sin(O*ln),we.position.z=.77+.275*O,Q.visible=j,Q.position.z=.61+O*.33,Q.material.opacity=.56+.35*Math.sin(Math.PI*O),v.rotation.z=O*1.57+ce*.3;let oe=Me(O,.21,.8);if(b.rotation.x=ln*(1-oe),b.position.z=.413+.035*oe+.075*Math.sin(ln*oe),C.visible=oe<.72,M.visible=oe>.28,N.position.z=.35+.33*U,N.visible=O>.55,N.scale.y=.24+.76*Me(O,.55,.94),P.visible=O>.52,P.scale.y=Me(O,.52,.82),m.position.z=.108+.18*U,m.rotation.y=ie+(j?-.26:.24)*(1-O)+ce,m.rotation.x=0,m.rotation.z=.064*Math.sin(ln*O),m.scale.setScalar(1),m.position.x=m.position.y=0,d.scale.y=1,ut(ie,O),Te?(I.color.setHex(16763771),I.emissive.setHex(6501894),d.position.y=-.798):d.position.y=-.71,ae){let[L,K,le,ue,ge,Ne]=ae;m.position.x+=.065*L,m.position.y-=.068*K,m.position.z+=.098*le,m.rotation.x+=.135*ue,m.rotation.y+=.185*ge,m.rotation.z-=.095*Ne}l[2].back.visible=I.color.r*.21+I.color.g*.72+I.color.b*.07<.125,l[2].legend.visible=!l[2].back.visible;for(let L of l){let K=z-L.pressed,le=ne&&ke&&ke.id===L.id?1-Me(ke.u,.68,.79):0,ue=ne&&ke&&ke.id===L.id?.12*Math.sin(ln*Me(ke.u,.78,.9)):0,ge=L.held?1:Math.max(le,Me(K,0,68)*(1-Me(K,104,238))-.09*Math.sin(ln*Me(K,225,318)))-ue;L.cap.position.z=.106-.044*ge,L.cap.rotation.x=-ge*.054,L.rim.material.opacity=.31+.67*ge,L.rim.material.color.set(le>.1?16759369:16773042),(L.id!==2||Te)&&(L.hit.material.emissiveIntensity=1+ge*3.6)}}}}var Sd=i=>"paths/"+(i==="back"?"back":String(i+1).padStart(2,"0"))+".bin";function bd(i){let e=new DataView(i),t=[];for(let n=0;n<e.byteLength;){let s=e.getUint8(n++),r=[],o=0,a;for(let l=0;l<s;l++)for(let c=0;c<=(l?32:64);c++){let h=e.getInt16(n,!0)*.01,u=e.getInt16(n+2,!0)*.01;n+=4,a&&(o+=Math.hypot(h-a.x,u-a.y)*(c?1:.6)),a={x:h,y:u,d:o,travel:!c},r.push(a)}t.push({total:o,lines:r})}return t}function hc(i,e){let{lines:t,total:n}=i,s=n*e,r=Math.max(1,t.findIndex(c=>c.d>=s)),o=t[r-1],a=t[r],l=(s-o.d)/(a.d-o.d||1);return{x:o.x+(a.x-o.x)*l,y:o.y+(a.y-o.y)*l,n:r,travel:a.travel}}var Jh=new Map;function $h(i){return Jh.has(i)||Jh.set(i,fetch(Sd(i)).then(e=>e.arrayBuffer()).then(bd)),Jh.get(i)}function uc(i){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");t.fillStyle=i?"#393330":"#3c302a",t.fillRect(0,0,512,512);let n=19;function s(){return n=n*16807%2147483647,n/2147483647}for(let o=0;o<28e3;o++)t.fillStyle=s()>.5?"#ffdbaf30":"#140a0260",t.fillRect(s()*512,s()*512,i?1.8:12,1);if(i){for(let o=16;o<512;o+=24)t.fillStyle=o%120===16?"#fdd49c87":"#ebdfac38",t.fillRect(o,16,1,480),t.fillRect(16,o,480,1);t.strokeStyle="#e7be89",t.lineWidth=4,t.strokeRect(8,8,496,496),t.fillStyle="#f2c478",t.font="900 17px monospace",t.fillText("SA \xB7 01   ///   PEI",26,486)}else{t.fillStyle="#ef6623",t.fillRect(0,0,512,102),t.fillStyle="#ffeca9",t.font="900 67px monospace",t.fillText("SA   0.4",70,77);for(let o=0;o<5;o++)t.fillStyle="#100a07",t.fillRect(65,173+59*o,384,31)}let r=new ss(e);return r.colorSpace=Jt,r.anisotropy=4,new Ft({map:r,metalness:.36,roughness:.52})}function wd({bed:i,head:e,gantry:t,carriage:n,box:s,mesh:r,disk:o,brass:a,silver:l,dark:c,candy:h,group:u,wake:p}){let f=uc(!0),g=uc(!1);r(i,new mn(1.5,1.13),f,0,.001,0).rotation.x=-Math.PI/2;for(let R of[-1,1]){s(n,c,.114,1.19,.09,.012,.807*R,.017,-.136),s(n,h,.14,.115,.13,.018,.807*R,.623,-.106),s(t,a,.111,.133,.152,.01,.805*R,.111,-.082),s(t,c,.109,.065,.158,.01,.805*R,.113,-.075),o(t,l,.019,.012,.805*R,.114,.011);for(let D of[-1,1])s(i,a,.092,.03,.08,.006,.645*R,.008,.536*D),r(i,new Hn(.024,.024,.028,12),l,.645*R,.03,.536*D)}s(t,c,1.6,.087,.04,.005,0,.115,-.117),s(t,a,1.63,.012,.014,.003,0,.067,-.084),r(e,new mn(.186,.146),g,0,.157,.231),o(e,c,.068,.021,0,.147,.244),o(e,a,.056,.024,0,.147,.248);let v=u(e,0,.147,.263);for(let R=0;R<6;R++){let D=Math.PI*R/3;s(v,c,.031,.044,.004,.002,.033*Math.sin(D),.033*Math.cos(D),0).rotation.z=.4-D}o(e,l,.016,.014,0,.147,.267);let m=new Ut,d=new Float32Array(1248),y=new Yt(d,3).setUsage(Ko);m.setAttribute("position",y);let b=new er(m,new As({color:16762214}));b.frustumCulled=!1,i.add(b);let M,C,E=-1,x=0;function A(R){R!==C&&(C=R,M=null,E=-1,b.visible=!1,$h(R).then(D=>{C===R&&(M=D,p())}).catch(console.error))}let I=new V;function P(R,D,H,S,k,N,G,ee){let B=M?.[S-1];k!==E&&(E=k,x=G);let $=G-x,te=ee?tn.smoothstep($,100,2650):0,me=(k*5+te)%1,we=B?hc(B,me):{x:0,y:0,n:0,travel:!0},Q=R.scale.x,pe=(we.x+D.position.x)*Q,ye=-(we.y+D.position.y)*Q,he=(H-D.geometry.boundingBox.min.z)*Q;if(I.set(pe,he+.03+(we.travel?.026:0),ye).applyQuaternion(i.quaternion).add(i.position),e.position.set(I.x,0,I.z-.15),t.position.y=I.y,v.rotation.z=k*180+te*48,b.visible=!!B,!B)return;b.material.color.set(N).multiplyScalar(1.7);let ne=0,Pe=Ee=>y.setXYZ(ne++,(Ee.x+D.position.x)*Q,he+.004,-(Ee.y+D.position.y)*Q);for(let Ee=1;Ee<=we.n;Ee++)B.lines[Ee].travel||(Pe(B.lines[Ee-1]),Pe(Ee===we.n?we:B.lines[Ee]));return y.needsUpdate=!0,m.setDrawRange(0,ne),ee&&$<2650}return{load:A,move:P}}function fc(i,e,t,n){let s=[e,...i.levels,t],r=Math.ceil((Math.round(t*100)-Math.round(e*100)-18)/8)+1,o=s.length-1,a=Math.max(0,Math.min(1,n))*o,l=Math.min(o-1,Math.floor(a)),c=a-l,h=l?i.after[l-1]+1:1,u=i.after[l]??r;return{band:l,elevation:s[l]+(s[l+1]-s[l])*c,layer:Math.min(u,h+Math.floor(c*(u-h+1)))}}function Td(i){let e=[],t=new Map,n=i.map(s=>{let r=s.toUpperCase();return t.has(r)||(e.push(r),t.set(r,e.length)),t.get(r)});return{colors:e,steps:n}}function ds(i){let e=Td(i);return{...e,changes:e.steps.flatMap((t,n)=>t===e.steps[n-1]?[]:[{slot:t,i:n,reused:e.steps.indexOf(t)<n}])}}var{smoothstep:Xn,lerp:Vs,clamp:to}=tn,In=Math.PI,Wi=(i,e=.22,t=.26)=>new Ft({color:i,metalness:e,roughness:t}),Cd=i=>new Mn({color:i}),_i=Wi(14786119,.86),ps=Wi(16773074,.93,.18),vi=Wi(2233881,.38),Ad=Wi(16772547),Kh=Wi(13381899,.32),Qh=Cd(16764535);function Rd(i,e,t=0,n=0,s=0){return i.add(e),e.position.set(t,n,s),e}var cn=(i,...e)=>Rd(i,new on,...e),Ri=(i,e,t,...n)=>Rd(i,new vt(e,t),...n),Wt=(i,e,t,n,s,r,...o)=>Ri(i,new Vi(t,n,s,1,r),e,...o);function Hs(i,e,t,n,...s){let r=Ri(i,new Hn(t,t,n,36),e,...s);return r.rotation.x=In/2,r}function jh(i,e,t="#381c12",n=.78){i.userData.value!==e+t&&(i.userData.value=e+t,i.paint((s,r,o)=>{s.fillStyle=t,s.textAlign="center",s.textBaseline="middle",s.font="900 "+o*n+"px Arial",s.fillText(e,r/2,o*.54,r*.96)}))}function no(i,e,t,n,s,r){return fs(i,e,t,n,s,r,()=>{},512)}function ia(i){let e=cn(i),t=Wi(16738626,.08,.38),n=[];for(let s=0;s<=17;s++)n.push(new De(.38,s*.033-.29),new De(.394,s*.033-.274));Ri(e,new Cs(n,32),t);for(let s of[-1,1]){let r=[[.09,.23],[.43,.26],[.47,.29],[.47,.34],[.445,.36],[.34,.36],[.31,.325],[.18,.325],[.17,.38],[.09,.38],[.09,.23]],o=new Cs(r.map(([a,l])=>new De(a,l*s)),32);Ri(e,o,vi),Ri(e,new oi(.441,.015,5,32),_i,0,.355*s).rotation.x=In/2,Ri(e,new oi(.247,.063,6,32),t,0,.323*s).rotation.x=In/2,Ri(e,new oi(.135,.032,6,24),ps,0,.375*s).rotation.x=In/2}return e.rotation.x=.56,e.rotation.z=-.19,e.thread=t,e}vi.side=$n;async function Ed(i="back.bin"){let e=await fetch(i).then(s=>s.arrayBuffer()),t=new Uint32Array(e,0,1)[0],n=new Ut;return n.setAttribute("position",new Yt(Float32Array.from(new Int16Array(e,4,t*3),s=>s/100),3)),n.setIndex(new Yt(new Uint16Array(e,4+6*t),1)),n.computeVertexNormals(),n}function Pd(i,e,t){let{t:n,colors:s,frames:r,initial:o,inks:a,band:l,fmt:c,name:h,caption:u}=e,p=cn(i.body,0,.24,.86),f=cn(i.body,-.74,-1.59,.68),g=cn(i.body,.36,-1.59,.68),v=cn(i.body,0,1.33,.57);Wt(v,_i,1.72,.266,.05,.025);let m=Wt(v,vi,1.68,.24,.055,.027,0,0,.01),d=no(v,1.56,.196,0,0,.042);v.children.slice(0,2).forEach(Z=>Z.visible=!1),d.paint((Z,Ge,J)=>{Z.fillStyle="#fff1c8",Z.textBaseline="middle",Z.textAlign="center",Z.shadowColor="#ff7014",Z.shadowBlur=J*.18,Z.font="italic 900 "+J*.9+"px Arial",Z.fillText("SPACE AGE",Ge*.5,J*.54,Ge*.94)});for(let Z of[-.794,.794])Hs(v,ps,.021,.018,Z,0,.04);Wt(g,_i,1.28,.24,.105,.05),Wt(g,vi,1.23,.205,.107,.046,0,0,.008);let y=no(g,1.11,.145,0,0,.07),b=cn(g,-.25,0,.066),M=no(b,.69,.138,0,0,.01);Wt(b,_i,.015,.17,.013,.006,.356,0,.007);let C=cn(g,.36,0,.072),E=Wt(C,Wi(16416815,.29),.475,.193,.081,.03),x=no(C,.414,.132,0,0,.046),A=-1e3,I=ia(p),P=-1,R=0;Wt(f,_i,.8,.24,.105,.05),Wt(f,vi,.75,.2,.109,.045,0,0,.008);let D=cn(f,-.24,0,.056);Hs(D,ps,.102,.07),Hs(D,Kh,.082,.12,0,0,.049);let H=no(f,.49,.137,.095,0,.07),S=cn(g,0,-.07,.03),k=Wt(S,Ad,1.13,.38,.012,.006,0,-.19),N=no(S,.98,.17,0,-.165,.009);for(let Z=0;Z<19;Z++)Wt(S,vi,.027,.009,.005,.001,(Z-9)*.056,-.32,.01);let G=cn(p),ee=cn(G,0,-.635,.15),B=cn(p);for(let[Z,Ge]of[[-.635,1.94],[-.22,1.61]])Wt(G,_i,Ge,.37,.105,.05,0,Z,-.044),Wt(G,vi,Ge-.025,.34,.12,.055,0,Z,-.036),Wt(G,ps,Ge-.1,.022,.022,.009,0,Z,.046);let $=Array.from({length:4},()=>ia(B)),te=Array.from({length:8},()=>ia(ee)),me=cn(ee,-.782,0,.135);Hs(me,_i,.17,.052),Hs(me,vi,.148,.067);for(let Z of[0,In/2])Wt(me,Qh,.159,.036,.022,.011,0,0,.044).rotation.z=Z;me.visible=!0;let we=Wt(B,Qh,.24,.017,.012,.005,0,-.38,.23),Q=cn(p),pe=Wi(16777215),ye=Wt(Q,pe,.018,1,.019,.008),he=cn(p);for(let Z of[-.81,.81])Wt(he,_i,.05,1.32,.04,.02,Z,.04,-.086),Wt(he,ps,.025,1.32,.036,.01,Z,.04,-.062);let ne=cn(he);ne.position.y=-.222,ne.rotation.x=In/2-1.12,Wt(ne,_i,1.54,.072,1.16,.03,0,-.062,0),Wt(ne,vi,1.51,.026,1.13,.012,0,-.013,0);let Pe=cn(he);Wt(Pe,ps,1.71,.048,.047,.02,0,.12,-.082);let Ee=cn(Pe);Wt(Ee,vi,.27,.21,.34,.044,0,.14),Wt(Ee,Kh,.235,.17,.125,.036,0,.14,.162);for(let Z=-1;Z<=1;Z++)Wt(Ee,_i,.13,.012,.009,.004,0,.14+.033*Z,.229);Ri(Ee,new Hn(.065,.014,.073,18),_i,0,.02,.15);let xe=Hs(Ee,Qh,.018,.022,0,-.018,.15),de=wd({bed:ne,head:Ee,gantry:Pe,carriage:he,box:Wt,mesh:Ri,disk:Hs,brass:_i,silver:ps,dark:vi,candy:Kh,group:cn,wake:t}),Be=Wt(Pe,ps,.052,.038,1,.006),se=Cd(16495719),Se=cn(p);for(let Z=0;Z<28;Z++){let Ge=(Z-13.5)*.16,J=Wt(Se,se,.077,.024,.022,.009,.853*Math.sin(Ge),.853*Math.cos(Ge),-.12);J.rotation.z=-Ge}let Ae=cn(p),Fe=cn(p),Re=[[36,0],[-36,18],[-36,-18]].map(([Z,Ge])=>Hs(Ae,ps,3,3,Z,Ge,-7)),Ke=Wt(Fe,Ad,86,54,.29,.1),ze=Ed().then(Z=>(Ri(Ae,Z,Wi(12110019,.31,.34),0,0,-8.5),t(),Z)),Le,Ve,tt=0,F=0,$e=0,ke=0,Qe=-1e6,re=0,ut,Me,Xe,w,_,X,O="",z=0,ce=[],ie=-1e3,j=!0,ae=()=>[[7,v,.84,.16]];function Te(Z,Ge){de.load(Z),Le&&p.remove(Le),P=-1,Le=Ge,Ve=Z,X=Ge.scale.x,_=r[Z].loading==="left",[Xe,Me]=Ge.children,ut=Me.position.clone(),w=Xe.geometry.boundingBox,p.add(Le),$e=ke=Math.max(0,a().indexOf(s(Z)[l()])),F=tt=0,O="",Qe=-1e6}function U(Z,Ge,J){let _e=n("Previous","Anterior","Anterior"),ve=n("Next","Siguiente","Seg\xFCent"),He=[e.hasPhoto(),e.lang(),Z,Ge,l(),o(),s(o()),a()].join("/");if(O!==He){O=He;let Ze=!Z&&Ge===1,ft=n("Download kit","Descargar kit","Baixa el kit");ce=Ze?[null,_e,null,ve,n("Jukebox","Rocola","Tocadiscs"),ft]:[null,_e,n("Filaments","Filamentos","Filaments"),ve,n("Printer","Impresora","Impressora"),ft,null,"Space Age"],Bs(i.keys[2].legend,"color"),Bs(i.keys[2].back,"color","#fff3ca"),Bs(i.keys[4].back,"printer"),Bs(i.keys[4].legend,"printer"),Bs(i.keys[5].legend,"download");let bt=document.querySelector("#access");bt.replaceChildren();let nt=(ht,mt)=>{let Vt=document.createElement("button");Vt.textContent=mt,Vt.onclick=()=>e.action(ht),bt.append(Vt)};ce.forEach((ht,mt)=>{ht&&nt(mt,ht)}),nt(9,n("Choose photo","Elige una foto","Tria una foto")),e.hasPhoto()&&nt(90,n("Restore sample photo","Recuperar foto original","Recupera la foto original")),Ze&&ds(s(o())).colors.forEach((ht,mt)=>nt(30+mt,h(ht))),!Z&&Ge===0&&(nt(8,n("Add color","A\xF1adir color","Afegeix un color")),s(Ve).forEach((ht,mt)=>nt(30+mt,n("Band ","Franja ","Franja ")+(mt+1)+" "+h(ht))),a().forEach((ht,mt)=>nt(100+mt,h(ht))))}}function oe(){p.visible=S.visible=!1,f.visible=g.visible=v.visible=!0,H.visible=x.visible=!0,i.heightLimit.value=999,i.name.visible=i.note.visible=!0,U(!0,-1),i.note.visible=f.visible=g.visible=!1,jh(i.note,n("TAP TO MAKE","TOCA PARA CREAR","TOCA PER CREAR"),"#ffda9c")}function L(){let Z=ae();return j&&($.forEach((Ge,J)=>{Ge.visible&&Z.push([10+J,Ge,.18,.17])}),G.visible&&Z.push([8,me,.17,.17]),te.forEach(Ge=>{G.visible&&Ge.visible&&Z.push([100+Ge.userData.ink,Ge,.185,.19])})),Z}function K(Z){let Ge=s(Ve),J=a();if(P=-1,Z>=100){let ve=J[Z-100];if(!ve)return;Ge[l()]!==ve&&e.change(ve),le();return}else{let ve=Z>=30?Z-30:ds(Ge).steps.map((He,Ze)=>(Ze+l()+1)%Ge.length).find(He=>ds(Ge).steps[He]===Z-9);ve!=null&&e.setBand(ve)}le()}function le(){P=-1,ue(),i.recolor(Ve,s(Ve)),ke=$e=a().indexOf(s(Ve)[l()]),t()}function ue(){Qe<0||(i.advance(1),i.recolor(Ve,s(Ve)),i.tint(0),Qe=-1e6)}function ge(Z){z=Z,Qe>=0&&(Z-Qe>=630?ue():i.advance(to((Z-Qe)/630,0,1)))}let Ne=cn(p),be;function je(){return be??=Promise.all([0,1,2,3].map(Z=>Ed("cast"+Z+".bin"))).then(Z=>{Z.forEach((Ge,J)=>Ri(Ne,Ge,Wi([4631203,15971160,14772009,16772294][J])).scale.setScalar(.0114))})}function rt(Z,Ge,J,_e,ve){f.visible=g.visible=!1,Ne.visible=!1,p.visible=!0,i.disc.visible=!1,i.glass.material.opacity=.29;let He=r[Ve],Ze=ve?.inks||s(Ve),ft=ds(Ze),bt=a(),nt=(ft.steps[l()]||1)-1,ht=!1,mt=Z<.57?0:1;if(j=mt===0,ve?.inks){let Ye=bt.indexOf(Ze[l()]);Ye>=0&&($e+=Ye-$e-Math.round((Ye-$e)/bt.length)*bt.length)}U(!1,mt,ve);let Vt=J?1:1-Math.exp(-15*Ge);ke=Math.abs($e-ke)<.002?$e:Vs(ke,$e,Vt),tt=Math.abs(tt-F)<.001?F:Vs(tt,F,Vt);let Xt=J?0:Math.sin(In*to((z-Qe)/630,0,1));if(Z>=1&&(!ve||ve.page==="files")){if(!ve&&Z>=2.92){let Ye=Z<4?Math.min(3,Math.floor((Z-3.43)/.255)+1):3,Ce=Z<4?n("Seat the magnets","Encaja los imanes","Encaixa els imants")+" \xB7 "+Math.max(0,Ye)+" / 3":Z<5?n("Join the halves","Une las piezas","Uneix les peces"):Z<6?n("Slide in the photo","Inserta la foto","Insereix la foto"):n("Ready","Listo","A punt");u(He.title,Ce,e.side(He))}return Qe>=0}let Zt=ht?1:1-_e*(1-Xn(Z,.04,.77)),en=Xn(Z,.38,.97)*(1-Xn(Z,2,2.74)),Et=to(Z-1,0,1),Bn=Xn(Z,2.05,3),Bt=Xn(Z,4,5),sn=Xn(Z,5,6),hn=Xn(Z,6,7)*_e,pi=Bn*(1-Bt),qn=2.89*pi+.34*Math.sin(In*Bt),Ln=1-.23*(Bn-sn)-.06*hn,T=w.getSize(new V),{band:Y,elevation:fe,layer:q}=fc(He,w.min.z,w.max.z,Et),W=ft.steps[Y]-1;i.heightLimit.value=Z<.73||Z>=2?999:Et===0?-999:fe;let Ie=1-Xn(Z,.22,.71),We=Vs(.547,Ln,Zt)-.25*en+.33*pi,Ue=(_?.255:0)*(Bt-sn),Oe=(_?0:.19)*(Bt-sn);if(Le.scale.setScalar(X*We),Le.position.set(Ue,.37*(1-Zt)+Oe+en*(-.21+T.z*X*.34),.26*Bn+.075*hn),Le.rotation.set(-.055-1.065*en-.17*Math.sin(In*Bt),tt*(1-en)+qn,.028*Math.sin(In*sn)),en>.001){let Ye=T.z*X*.375;Le.position.y=Vs(Le.position.y,ne.position.y+Ye*Math.sin(1.12),en),Le.position.z=Vs(Le.position.z,.02+Ye*Math.cos(1.12),en)}Xe.visible=Z<.74||Z>4.01,Xe.scale.setScalar(1),Xe.position.y=-w.getCenter(new V).y+(Z>4?3.3*(1-Xn(Z,4.01,4.41))/X:0),Xe.position.z=-w.getCenter(new V).z+Math.sin(In*Bt)*.22/X,Me.visible=Z<.44||Z>=5,Me.position.copy(ut);let et=(1-sn)*64;Z>=5&&(_?Me.position.x-=et:Me.position.y-=et);let lt=(Ye,Ce)=>{Ye.scale.copy(Le.scale),Ye.quaternion.copy(Le.quaternion),Ye.position.copy(Ce).multiply(Le.scale).applyQuaternion(Le.quaternion).add(Le.position),_||Ye.rotateZ(In/2)};lt(Fe,Me.position),Ke.position.z=-.28,Fe.visible=Z>=5;let gt=.42*Math.sin(In*Bt);Ae.children[3]&&Ae.children[3].material.color.set(Ze[0]),lt(Ae,ut),Ae.translateZ(-gt),Ae.visible=Z>=3.05,Re.forEach((Ye,Ce)=>{let It=Xn(Z,3+Ce*.255,3.43+Ce*.255);Ye.visible=Z>=3;let ct=1-Xn(Z,3,3.16+Ce*.12);Ye.position.z=-7-22*(1-It),Ye.position.y=(Ce===0?0:Ce===1?18:-18)+ct*(Ce===2?-96:96),Ye.rotation.y=.42*(1-It)+ct*1.5}),G.visible=!ht&&Ie>.01&&_e>.025,G.position.y=-.37*Zt,G.scale.y=Math.max(.01,Ie*_e),G.position.z=.04-.24*Zt;let qe=j?nt:W;if(B.visible=!ht&&Z<2.54&&_e>.025,B.position.y=Vs(-.2,.568,Zt),B.scale.setScalar(_e*(1-.32*Zt)*(1-.99*Xn(Z,2,2.54))),$.forEach((Ye,Ce)=>{Ye.visible=Ce<ft.colors.length,Ye.visible&&(Ye.thread.color.set(ft.colors[Ce]),Ye.position.set((Ce-(ft.colors.length-1)/2)*.38,.01+(Ce===qe?.02:0),Ce===qe?.2:.095),Ye.scale.setScalar((Ce===qe?.36:.317)*(1-(Ce===re?.42*Xt:0))),Ye.rotation.y=Et*27+(Ce===qe?Xt*5:0))}),we.position.x=$[qe].position.x,we.position.y=-.163,we.position.z=.38,I.visible=Xt>.001&&j,I.visible){let Ye=Xn(z-Qe,0,630);I.scale.setScalar(.34*Xt),I.position.set(Vs(R,$[nt].position.x,Ye),Vs(-.635,-.18,Ye),.21+Xt*.31),I.rotation.y=In*Ye*2}te.forEach((Ye,Ce)=>{let It=Math.round(ke)+Ce-3,ct=It-ke,xn=(It%bt.length+bt.length)%bt.length;Ye.visible=ct>-.56&&ct<3.57,Ye.userData.ink=xn,Ye.thread.color.set(bt[xn]),Ye.position.set(-.387+ct*.392,0,.093),Ye.scale.setScalar((xn===P?.395:.341)*(Xn(ct,-.56,-.06)*(1-Xn(ct,3.03,3.57)))),Ye.rotation.y=ke*1.35+Ce}),he.visible=!1,he.scale.setScalar(Math.max(.001,en)),he.position.z=.02*en;let it=!1;if(he.visible&&(it=de.move(Le,Xe,fe,q,Et,ft.colors[W],z,!J&&Z>1&&Z<2&&ve?.amount!==1),Be.position.set(Ee.position.x,.12,(Ee.position.z-.08)/2),Be.scale.z=Math.abs(Ee.position.z+.08)+.04,xe.material.color.set(ft.colors[W])),Q.visible=!1,Q.visible){let Ye=new V($[W].position.x*B.scale.x,B.position.y,.09),Ce=new V(Ee.position.x,Pe.position.y+.232,Ee.position.z+.062);ye.position.copy(Ye).lerp(Ce,.5),ye.scale.y=Ye.distanceTo(Ce),ye.quaternion.setFromUnitVectors(new V(0,1,0),Ce.sub(Ye).normalize()),pe.color.set(ft.colors[W])}Se.visible=!j,Se.children.forEach((Ye,Ce)=>Ye.material=Ce<=Z*27/7?se:vi),D.rotation.x=1.27*Math.sin(In*to((z-ie)/320,0,1)),D.position.y=-D.rotation.x*.046;let Nt=J?0:Math.sin(In*to((z-A)/380,0,1));C.position.z=.072-.039*Nt,E.material.emissive.setRGB(.6*Nt,.34*Nt,.06*Nt),S.visible=hn>.02,S.scale.y=Math.max(.001,hn),S.rotation.x=-.17-.25*(1-hn),i.name.visible=i.note.visible=!0;let Tt=n("Ticket ready","Ficha lista","Fitxa a punt"),ot;if(j?ot=[n("Choose your colors","Elige los colores","Tria els colors"),n("Tap a reel, then a color below. Scroll down to print.","Toca una bobina y un color abajo. Desliza para imprimir.","Toca una bobina i un color a baix. Llisca per imprimir."),h(Ze[l()]||Ze[0]),n("BAND","FRANJA","FRANJA")+" "+(l()+1)+" / "+Ze.length]:Z<=1?ot=[n("Load the printer","Prepara la impresora","Prepara la impressora"),n("Scroll to print. Reverse to unwind.","Desliza para imprimir o retroceder.","Llisca per imprimir o retrocedir."),"PLA  \xB7  \xD8 "+c(.4)+" mm",e.dim(He)]:Z<2.35?ot=[n("Print the front","Imprime el frente","Imprimeix el frontal"),n("First layer 0.18 mm, then 0.08 mm.","Primera capa de 0,18 mm, luego 0,08 mm.","Primera capa de 0,18 mm, despr\xE9s 0,08 mm."),n("LAYER ","CAPA ","CAPA ")+q+"  \xB7  "+h(Ze[Y]),e.spools(ft.colors.length)]:Z<3.02?ot=[n("Print the back","Imprime el dorso","Imprimeix el dors"),n("Opaque PLA, no supports. Scroll to fit the magnets.","PLA opaco, sin soportes. Desliza para encajar los imanes.","PLA opac, sense suports. Llisca per encaixar els imants."),n("SHARED BACK","DORSO COM\xDAN","DORS COM\xDA"),"15%  \xB7  GYROID"]:Z<=4?ot=[n("Seat the magnets","Encaja los imanes","Encaixa els imants"),n("Glue three 6 \xD7 3 mm discs into the pockets. Let them cure.","Pega tres discos de 6 \xD7 3 mm. Deja secar.","Enganxa tres discs de 6 \xD7 3 mm. Deixa assecar."),"\xD8 6 \xD7 3 mm",Re.filter(Ye=>Ye.position.z>=-7.01).length+" / 3"]:Z<5?ot=[n("Join the halves","Une las piezas","Uneix les peces"),n("Dry-fit first. Keep glue out of the photo slot and springs.","Prueba primero. Evita poner cola en la ranura y los muelles.","Prova primer. Evita posar cola a la ranura i les molles."),n("DRY FIT","PRUEBA","PROVA"),n("NO PHOTO","SIN FOTO","SENSE FOTO")]:Z<6.48?ot=[n("Slide in your photo","Inserta la foto","Insereix la foto"),n("Once cured, slide the untrimmed print in ","Cuando seque, inserta la foto sin cortar ","Quan sigui sec, insereix la foto sense retallar ")+e.side(He)+".","INSTAX MINI","86 \xD7 54 mm"]:ot=[He.title,n("Press KIT to download.","Pulsa KIT para descargar.","Prem KIT per baixar els fitxers."),Tt,e.spools(ft.colors.length)],!ht&&j&&P>=0&&(ot[2]=h(bt[P]||Ze[l()])),ve){let{page:Ye,stage:Ce,turn:It}=ve;f.visible=g.visible=!1;let ct=Ye==="about";Ye==="palette"&&(G.visible=!1,Le.scale.setScalar(X*.81),Le.position.y=.18,B.position.y=-.52,ot[2]=ve.theme||h(Ze[l()]||Ze[0]),ot[3]=ve.whole?n("ALL 15","LOS 15","TOTS 15"):e.spools(ft.colors.length)),(ct||Ye==="files"&&Z===6)&&(ct&&(Le.position.z-=.46*(1-ve.arrive),Le.rotation.z+=.045*Math.sin(ve.arrive*In)),Le.rotation.y=It,Le.rotation.x=-.09,Ae.visible=Fe.visible=Se.visible=!1,ot[2]=He.title,ot[3]=e.dim(He)),Ye==="casting"?(Ne.visible=!0,Le.visible=Ae.visible=Fe.visible=Se.visible=!1,Ne.rotation.set(-.56,.6*It-.3,.04),Ne.children.forEach((zt,un)=>{zt.visible=un===Ce||un===1&&Ce>=2,zt.rotation.y=un===2?.56*(1-It):0,zt.position.z=un===2?.115+.39*(1-It):un===1&&Ce===3?.14+.28*It:0,zt.scale.z=un===1&&Ce===1?.0114*(.1+.9*It):.0114}),ot[2]=n("CASTING","MOLDEO","MOTLLE"),ot[3]="0"+(Ce+1)+" / 04"):Le.visible=!0}return jh(i.name,ot[2].toUpperCase(),"#ffe6b4",.85),jh(i.note,ot[3].toUpperCase(),"#ffc884",.93),ve||(i.name.visible=i.note.visible=!1),!ve&&Z<.77&&u(He.title,j?ot[2]:ot[0],ot[1]),it||ke!==$e||tt!==F||Qe>=0||z-ie<330||z-A<390}return{get exhibit(){return Le},get backTarget(){return Ae.children[3]},refreshInks:le,dispense(){A=performance.now()},loadCasting:je,endRead(){O="",Ne.visible=!1,Le&&(Le.visible=!0),f.visible=g.visible=!1},set:Te,update:rt,gallery:oe,hitList:L,targets:ae,choose:K,before:ge,finishChange:ue,backing:ze,hover(Z){if(Z!==P&&(P=Z,Ve!==void 0&&j&&p.visible&&Qe<0)){let Ge=[...s(Ve)];Z>=0&&a()[Z]&&(Ge[l()]=a()[Z]),i.recolor(Ve,Ge),t()}},pull(){ie=performance.now(),t()},nudge(Z){tt=Z,F=0,t()},turn(Z){F=to(Z,-1.1,1.1),t()},get angle(){return F},spin(Z){$e=Z,t()},get choice(){return $e},get drawer(){return j}}}var eu;function iu(){return eu||(eu=Promise.all([fetch("housing.bin").then(i=>{if(!i.ok)throw Error(i.status);return i.arrayBuffer()}),...["enamel","polish"].map(i=>new Ds().loadAsync(i+".webp"))]).then(([i,e,t])=>{let n=new DataView(i).getUint32(0,!0),s=new Ut,r=new js(new Int16Array(i,4,n*8),8),o=new js(new Uint16Array(i,4,n*8),8);s.setAttribute("position",new ws(r,3,0)),s.setAttribute("normal",new ws(r,3,3,!0)),s.setAttribute("uv",new ws(o,2,6,!0)),s.setIndex(new Yt(new Uint16Array(i,4+n*16),1)),e.flipY=t.flipY=!1,e.colorSpace=Jt,e.anisotropy=4;let a=new Ft({map:e,roughnessMap:t,metalnessMap:t,metalness:.85,roughness:.86});return new vt(s,a)}).catch(()=>null)),eu}var{smoothstep:Dt,lerp:Xi,clamp:tu}=tn,gn=Math.PI,Gt=(...i)=>new V(...i),nn=(i,...e)=>sa(i,new on,...e);function sa(i,e,t=0,n=0,s=0){return i.add(e),e.position.set(t,n,s),e}var Pi=(i,e,t,...n)=>sa(i,new vt(t,e),...n),kt=(i,e,t,n,s,r,...o)=>Pi(i,e,new Vi(t,n,s,2,r),...o),jn=(i,e,t,n,...s)=>Pi(i,e,new Hn(t,t,n,32),...s),dc=(i,e,t,n,...s)=>Pi(i,e,new oi(t,n,8,48),...s),qi=(i,e=.26,t=.21)=>new Ft({color:i,metalness:e,roughness:t}),pc=i=>new Mn({color:i});function io(i){for(let e of new Set(i.children.map(t=>t.material).filter(Boolean))){let t=i.children.filter(s=>s.material===e&&!s.paint);if(t.length<2)continue;let n=t.map(s=>(s.updateMatrix(),i.remove(s),(s.geometry.index?s.geometry.toNonIndexed():s.geometry).applyMatrix4(s.matrix)));Pi(i,e,Qr(n))}}function nu(i,e,t){let n=new Es(Array.from({length:4},()=>Gt())),s=new ir(new Gr(Gt(),Gt(0,1,0)),24,e,7,!1),r=Pi(i,t,s);r.frustumCulled=!1;let{normal:o,position:a}=s.attributes,l=Gt(),c=(h,u,p,f)=>{n.points=[h,u,p,f],n.updateArcLengths();let g=n.computeFrenetFrames(24,!1);for(let v=0;v<=24;v++){n.getPointAt(v/24,l);for(let m=0;m<=7;m++){let d=m*gn*2/7,y=v*8+m,b=g.normals[v],M=g.binormals[v],C=-b.x*Math.cos(d)+M.x*Math.sin(d),E=-b.y*Math.cos(d)+M.y*Math.sin(d),x=-b.z*Math.cos(d)+M.z*Math.sin(d);o.setXYZ(y,C,E,x),a.setXYZ(y,l.x+C*e,l.y+E*e,l.z+x*e)}}o.needsUpdate=a.needsUpdate=!0};return c.pipe=r,c.curve=n,c}function dv(i,e,t,n,s,r,o,a){return fs(i,e,t,n,s,r,(l,c,h)=>{l.fillStyle=a,l.textBaseline="middle",l.textAlign="center",l.font="italic 900 "+h*.86+"px Arial",l.fillText(o,c/2,h*.54,c*.97)},384)}var mc=new WeakMap;function Id(i,e,t){return mc.has(i)?mc.get(i)||i:(mc.set(i,null),fetch("motion/"+e+".idx").then(n=>{if(!n.ok)throw Error("Missing motion mesh");return n.arrayBuffer()}).then(n=>{let s=new Uint16Array(n);if(!s.length||s.length%3||s.some(o=>o>=i.attributes.position.count))return;let r=new Ut;for(let[o,a]of Object.entries(i.attributes))r.setAttribute(o,a);r.setIndex(new Yt(s,1)),r.boundingBox=i.boundingBox,mc.set(i,r),t()}).catch(()=>{}),i)}function Ld(){let i=Array.from({length:4},()=>new st),e=new V,t=new dn({uniforms:{palette:{value:i},levels:{value:e}},vertexShader:`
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
   }`});return(n,s)=>(i.forEach((r,o)=>r.set(n[o]||n[0])),e.set(s[0]??1e3,s[1]??1e3,s[2]??1e3),t)}function Dd(i,e,t,n,s,r){let{frames:o,t:a}=t,l=qi(16771006,.21),c=qi(15223319,.35),h=qi(15246419,.82),u=qi(16772307,.91,.17),p=qi(2692886,.36),f=qi(1052178,.16,.43),g=pc(16768138),v=pc(9633772),m=nn(i,5.9,0,0),d=nn(m),y=nn(d),b=nn(d),M=nn(b),C=nn(M);m.visible=!1;let E=-.407,x=fs(m,4.2,.58,0,-1.81,-.4,(w,_,X)=>{w.scale(_,X);let O=w.createRadialGradient(.5,.5,.02,.5,.5,.49);O.addColorStop(0,"#080403ec"),O.addColorStop(.53,"#120605c2"),O.addColorStop(1,"#13070100"),w.fillStyle=O,w.fillRect(0,0,1,1)},512);for(let w of[-1,1]){let _=sa(d,x.clone(),w*1.24,-1.58,.85);_.scale.set(.154,.87,1),_.rotation.x=-gn/2}let A=!1,I,P=nn(d);P.visible=!1,iu().then(w=>{w?(w.scale.set(1.72/12e3,2.55/12e3,2.08/12e3),sa(d,w,0,-.32,0)):P.visible=!0,A=!0,s()}),kt(P,f,2.81,.23,2.12,.11,0,-1.42,0),kt(P,u,2.96,.17,2.24,.083,0,-1.31,0),kt(P,c,2.92,.54,2.22,.23,0,-1.12,0),kt(P,h,2.88,.08,2.17,.039,0,-.938,0),kt(P,l,2.83,.15,2.1,.073,0,-.906,0),kt(P,u,2.91,.37,.64,.18,0,.89,-.63),kt(P,c,2.96,.385,.625,.185,0,.92,-.58),kt(P,l,2.84,.26,.43,.128,0,.853,-.432),kt(P,p,2.15,.182,.101,.05,0,.854,-.24),dv(P,1.5,.128,0,.85,-.18,"ORBITAL   /   04","#ffeac3");for(let w of[-.91,.91])for(let _=0;_<3;_++)kt(P,v,.031,.08,.02,.009,w+_*.056-.056,.85,-.18);kt(P,g,2.26,.025,.075,.01,0,.717,-.37),io(P),sa(d,new Go(16766364,1.3,2.4),0,.34,.47),kt(y,g,1.89,.034,.059,.016,0,.53,.4);let R=nn(d);kt(R,p,2.39,.095,1.88,.042,0,E-.06,.04),Pi(R,uc(!0),new mn(2.34,1.84),0,E,.04).rotation.x=-gn/2;for(let w of[-1,1]){let _=w*1.19;kt(y,p,.17,1.14,.14,.055,_,.034,-.43),jn(y,u,.042,1.14,_,.034,-.325),jn(y,h,.021,1.14,_-w*.079,.034,-.325),kt(y,g,.021,1.03,.022,.01,_+w*.08,.044,-.355),kt(b,c,.22,.25,.34,.088,_,.18,-.305),kt(b,h,.19,.12,.19,.027,_,.176,-.169);for(let X of[-.75,.85])jn(R,h,.052,.044,w*1.08,E+.013,X),jn(R,p,.027,.046,w*1.08,E+.016,X)}for(let w of[.102,.253])jn(b,u,.029,2.6,0,w,-.285).rotation.z=gn/2;kt(b,p,2.53,.051,.037,.014,0,.177,-.29);let D=nn(b);kt(D,c,.32,.284,.25,.08,0,.186,-.294);let H=kt(D,u,.114,.071,1,.026,0,.213,0);kt(M,u,.37,.28,.337,.11,0,.262,0),kt(M,c,.357,.255,.22,.09,0,.26,.091),dc(M,h,.104,.017,0,.267,.204),jn(M,p,.095,.018,0,.267,.21).rotation.x=gn/2,C.position.set(0,.267,.227);for(let w=0;w<7;w++){let _=w*2*gn/7;kt(C,u,.028,.061,.012,.005,.051*Math.sin(_),.051*Math.cos(_),0).rotation.z=.38-_}jn(M,h,.029,.023,0,.267,.226).rotation.x=gn/2;for(let w=0;w<4;w++)jn(M,w%2?p:h,.076,.017,0,.077+w*.018,0);Pi(M,h,new Hn(.067,.011,.073,18),0,.039,0);let S=pc(16766849);jn(M,S,.017,.009,0,.005,0),jn(M,h,.061,.085,0,.412,0);let k=nu(d,.027,p),N=nu(d,.012,S),G=Array.from({length:Math.max(...o.map(w=>w.palette.length))},()=>{let w=nn(m),_=ia(w);io(_);let X=nn(m);jn(X,p,.086,.085),jn(X,h,.065,.075,0,.043,0);let O=dc(X,v,.078,.014,0,.035,0);O.rotation.x=gn/2;let z=nu(m,.014,_.thread),ce=Pi(m,pc(16772521),new nr(.026,10,7));return{pivot:w,roll:_,feed:z,collar:X,lamp:O,glint:ce}});kt(y,u,2.09,.43,.143,.07,0,-.952,1.105),kt(y,p,2.02,.376,.105,.05,0,-.951,1.147),io(y),io(M),io(C),io(b);let ee=[];for(let[w,_]of[1,3,4,5].entries()){let X=(w-1.5)*.54,O=.481,z=nn(d,X,-.878,1.216);kt(z,h,O+.055,.313,.112,.05),kt(z,p,O+.023,.29,.125,.044,0,0,.023);let ce=nn(z),ie=qi(_===3?16733975:_===5?8576465:16767895,.16,.19);ie.emissive.set(_===3?7935488:3544580),kt(ce,ie,O,.249,.125,.048);let j=fs(ce,.25,.165,0,0,.066,()=>{},192);Bs(j,["left","right","jukebox","download"][w],_===3?"#fff7de":"#301608"),ee.push([_,ce,.262,.213])}let B=[];for(let w=0;w<15;w++){let _=jn(d,p,.019,.024,(w-7)*.118,-.746,1.182);_.rotation.x=gn/2,B.push(_)}let $=new dn({transparent:!0,depthWrite:!1,blending:li,uniforms:{power:{value:1}},vertexShader:`varying vec3 n;varying vec3 v;
   void main(){n=normalMatrix*normal;v=(modelViewMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*vec4(v,1.);}`,fragmentShader:`varying vec3 n;varying vec3 v;uniform float power;
   void main(){float rim=pow(1.-abs(dot(normalize(n),normalize(v))),2.);
   float line=smoothstep(.52,.97,sin(v.y*220.));
   gl_FragColor=vec4(.32,.94,1.,power*(.13+.38*line+.73*rim));}`}),te=nn(m),me=nn(te),we=Ld(),Q=Ld(),pe=nn(m),ye=nn(pe),he=nn(ye),ne=[];for(let[w,_]of[[36,0],[-36,18],[-36,-18]]){let X=nn(he,w,_,0),O=qi(15134207,.88,.19);jn(X,O,3,3).rotation.x=gn/2,dc(X,u,2.58,.16,0,0,-1.44);let z=dc(he,v,3.7,.24,w,_,-.24);ne.push({x:w,y:_,slug:X,halo:z})}let Pe=nn(pe),Ee=kt(Pe,qi(16774102,.01,.54),86,54,.32,.14),xe=Gt(),de=nn(m),Be,se,Se,Ae=[],Fe=nn(d),Re=nn(Fe),Ke=qi(11127233,.18,.38),ze={value:8};Ke.onBeforeCompile=w=>{w.uniforms.ceiling=ze,w.vertexShader=`uniform float ceiling;
`+w.vertexShader.replace("#include <begin_vertex>","vec3 transformed=vec3(position.xy,min(ceiling,position.z));")};let Le,Ve,tt,F,$e,ke,Qe;n.then(w=>{w.computeBoundingBox(),Le=Pi(Re,Ke,w),Pi(he,Ke,w),s()}),r("back").then(w=>{Qe=w,s()}).catch(console.error);let re=new Ut,ut=new Yt(new Float32Array(1440),3).setUsage(Ko);re.setAttribute("position",ut);let Me=new er(re,new As);Me.frustumCulled=!1,d.add(Me);function Xe(w,_,X,O,z,ce=!1,ie,j=!1,ae=0){let Te=o[w],U=t.colors(w),oe=ds(U);if(w!==tt){Ve&&Re.remove(Ve),tt=w;let _t=e.exhibit(w);Ve=_t.children[0],F=null,Se&&Pe.remove(Se),Se=_t.children[1]||new on,Re.add(Ve),xe.copy(Se.position),Pe.add(Se),me.clear(),Be=Pi(me,$,Ve.geometry),se&&pe.remove(se),se=nn(pe),se.add(Ve.clone()),r(w).then(wt=>{tt===w&&(F=wt,s())}).catch(console.error)}let L=_>=2.17,K=tu(L?(_-2.17)/.54:_-1,0,1),le=L?Le:Ve;if(!le)return I=null,!0;let ue=le.geometry.boundingBox,ge=ue.getSize(Gt()),Ne=ue.getCenter(Gt()),be=L?Qe:F,je=fc(Te,ue.min.z,ue.max.z,K),rt=Qe?.length??99,Z=L?Math.min(rt,1+Math.floor(K*rt)):je.layer,Ge=L?0:je.band,J=oe.steps[Ge]-1,_e=se.children[0];if(_e.geometry=j?Id(Ve.geometry,String(w+1).padStart(2,"0"),s):Ve.geometry,_e.material=j?we(U,Te.levels):Ve.material,Le){let _t=he.children.at(-1);_t.geometry=j?Id(Le.geometry,"back",s):Le.geometry,_t.material=j?Q([U[0]],[]):Ke}let ve=L?-1:Te.after.findIndex((_t,wt)=>wt>=Ge&&oe.steps[wt]!==oe.steps[wt+1]),He=ve<0?null:Te.after[ve],Ze=oe.colors.map(()=>0),ft=K*U.length;for(let _t=0;_t<U.length;_t++){let wt=_t?Dt(ft,_t-.17,_t+.17):1,Lt=_t===U.length-1?0:Dt(ft,_t+.83,_t+1.17);Ze[oe.steps[_t]-1]+=wt-Lt}let bt=Dt(_,2.035,2.17);Ze.forEach((_t,wt)=>Ze[wt]=Xi(_t,wt===oe.steps[0]-1?1:0,bt));let nt=oe.colors[J],ht=Math.min(1.92/ge.x,1.46/ge.y),mt=Math.min(ge.z,(L?.2:.18)+(Z-1)*.08),Vt=L?Math.max(1-Dt(_,2.17,2.2),Dt(_,2.68,2.77)):Math.max(1-Dt(_,1,1.047),Dt(_,1.99,2.045)),Xt=O?0:X*.001,Zt=Xi(Dt(_,.92,1.68)*(1-Dt(_,2.53,2.9)),.84,ae);d.rotation.set(.22+.212*Zt,-.345+.53*Zt,0,"YXZ"),d.position.y=z?-.395:-.005,x.position.y=d.position.y-1.96,d.updateWorldMatrix(!0,!1);let en=d.localToWorld(Gt(0,.92,-.17)).sub(m.position),Et=z?1.17:1.57;Ae.length=0;let Bn=Math.min(.92,3.02/oe.colors.length);G.forEach(({pivot:_t,roll:wt,feed:Lt,collar:Li,lamp:Di,glint:Zi},vn)=>{let zn=vn<oe.colors.length;if(_t.visible=Li.visible=Lt.pipe.visible=zn,Zi.visible=!1,!zn)return;let gs=vn===J,dr=vn-(oe.colors.length-1)/2,la=.039*Math.sin(Xt*1.7+vn*1.92),qs=Ze[vn];_t.position.set(dr*Bn,Et+la+.089*qs,.015+.38*qs),Ae.push([30+vn,_t,.31,.32]),_t.scale.setScalar(Math.min(.79,Bn)*(.8+.2*qs)),_t.rotation.z=(vn%2?-.11:.14)+.06*Math.sin(Xt+vn)+.12*Math.sin(qs*gn);let vc=oe.steps.reduce((Zn,Ni,pr)=>Zn+(Ni===vn+1?tu((L?1:K)*U.length-pr,0,1):0),0);wt.rotation.y=vc*9+(L&&gs?K*9:0)+vn*.71,wt.thread.color.set(oe.colors[vn]),Di.material=gs?v:p,Li.position.copy(en).add(Gt(dr*.215,.047*qs,0));let dt=_t.localToWorld(Gt(.302,-.16,.04)).sub(m.position),yn=Li.position.clone();Lt(dt,dt.clone().add(Gt(.082,-.22,0)),yn.clone().add(Gt(dr*.06,.166,.05)),yn),Zi.visible=gs&&K>0&&K<1&&!O,Zi.visible&&Lt.curve.getPointAt((K*19+Xt*1.5)%1,Zi.position)});let Bt=be?.[Z-1];$e!==_&&($e=_,ke=X);let sn=X-ke,hn=K>0&&K<1,pi=!O&&hn?Dt(sn,80,4100):0,qn=(K*6.78+pi)%1,Ln=Bt?hc(Bt,qn):{x:Ne.x,y:Ne.y,travel:!0,n:0},T=(Ln.x-Ne.x)*ht,Y=-(Ln.y-Ne.y)*ht+.04;M.position.set(Xi(T,-.97,Vt),0,Xi(Y,-.4,Vt)),b.position.y=E+mt*ht+(Ln.travel?.023:.002)+Vt*.32,D.position.x=M.position.x,H.position.z=(M.position.z-.29)/2,H.scale.z=Math.abs(M.position.z+.29)+.036,C.rotation.z=K*183+pi*74,S.color.set(nt);let fe=Gt(0,.595,-.17),q=Gt(M.position.x,b.position.y+.45,M.position.z),W=Gt(.14,.509,.015),Ie=q.clone().add(Gt(.09,.22,.03));(!j||!A||!Bt)&&(k(fe,W,Ie,q),N(fe.clone().add(Gt(0,0,.027)),W.clone().add(Gt(0,0,.027)),Ie.clone().add(Gt(0,0,.027)),q.clone().add(Gt(0,0,.027))));let We=Ve.geometry.boundingBox,Ue=We.getCenter(Gt()),Oe=We.getSize(Gt()),et=z?1.36:2.16;te.position.set(z?0:-3.1,z?2.54:.54,z?0:.12),te.rotation.set(-.12,z?.25:.37+.075*Math.sin(Xt*1.8),-.085),te.scale.setScalar(et/Math.max(Oe.x,Oe.y)),Be.position.copy(Ue).negate(),$.uniforms.power.value=1-Dt(_,2.08,2.155),me.visible=!ce&&$.uniforms.power.value>0;let lt=Dt(_,2.71,2.79)*(1-Dt(_,2.85,3.06)),gt=Dt(_,2.79,3.12),qe=Dt(_,2,2.078)*(1-Dt(_,2.114,2.17));R.position.z=.57*(qe+lt),Fe.position.set(0,E+.002,.04+R.position.z),Re.rotation.x=-gn/2,Re.scale.setScalar(ht),le.position.set(-Ne.x,-Ne.y,-ue.min.z),Ve.visible=!L&&K>0&&_<=2.045,Le&&(Le.visible=L&&K>0&&_<=2.755,Ke.color.set(nt)),e.heightLimit.value=_>=2?999:ue.min.z+mt,ze.value=ue.min.z+mt;let it=Te.loading==="left",Nt=it?0:gn/2,Tt=Dt(_,4,5),ot=Dt(_,4.4,4.98),Ye=Dt(_,5.24,5.94),Ce=Dt(_,6,7),It=Dt(_,3.96,4.86),ct=Dt(_,4.86,5.18)*(1-Dt(_,5.56,6.08)),zt=(z?1.86-(it?.63:.47)*ct:2.02-.23*ct)/Math.max(Oe.x,Oe.y),un=Xi((z?1.7:2.1)/87.4,zt,Tt),En=gn-.31+.24*Dt(_,3,3.93)-2.99*It+.24*Ce,Yn=z?0:-2.15;de.position.set(Xi(z?0:-1.16,Yn,Tt),Xi(z?.14:.08,z?.32:.05,Tt),2.43-.24*ot+.19*Ce),it?de.position.x+=(z?.48:.52)*ct:de.position.y+=.55*ct,de.rotation.set(-.19+.09*Tt+.08*Ce,En,.05*Math.sin(gn*Tt)-.043*Ce,"YXZ"),de.scale.setScalar(un);let At=Gt(-Ue.x,-Ue.y,Te.photoZ-Ue.z-.02).multiplyScalar(Tt),Cn=Gt(0,0,-8.5).add(At).add(Ne.clone().applyAxisAngle(Gt(0,0,1),Nt)).multiplyScalar(un).applyQuaternion(de.quaternion).add(de.position),Mt=.36*Math.sin(gn*Tt),Kt=Gt(0,0,1).applyQuaternion(de.quaternion);if(Cn.addScaledVector(Kt,-Mt),se.visible=_>2.045,se.visible){let _t=Dt(_,2.045,2.17),wt=Dt(_,2.088,2.17);Ve.updateWorldMatrix(!0,!1),se.position.copy(Ve.localToWorld(Ue.clone())).sub(m.position),se.position.z+=1.17*Dt(_,2.045,2.094),se.position.lerp(te.position,wt),se.position.y+=.16*Math.sin(_t*gn),Ve.getWorldQuaternion(se.quaternion).slerp(te.quaternion,wt);let Lt=Dt(_,4.03,4.78);se.position.lerp(de.position,Lt).addScaledVector(Kt,Mt*Lt),se.position.z+=.35*Math.sin(gn*Lt),se.quaternion.slerp(de.quaternion,Lt),se.scale.setScalar(Xi(Xi(Math.min(1.92/Oe.x,1.46/Oe.y),te.scale.x,wt),zt,Lt)),se.children[0].position.copy(Ue).negate()}if(ye.visible=_>2.755&&!!Le,ye.visible&&(Le.visible=!1,Le.updateWorldMatrix(!0,!1),he.position.copy(Ne).negate(),ye.position.copy(Le.localToWorld(Ne.clone())).sub(m.position),ye.position.z+=1.28*Dt(_,2.755,2.82),ye.position.lerp(Cn,gt),ye.position.y+=.34*Math.sin(gn*gt),Le.getWorldQuaternion(ye.quaternion).slerp(de.quaternion.clone().multiply(new Jn().setFromAxisAngle(Gt(0,0,1),Nt)),gt),ye.scale.setScalar(Xi(ht,un,gt)),ne.forEach(({x:_t,y:wt,slug:Lt,halo:Li},Di)=>{let Zi=Dt(_,3.04+Di*.255,3.34+Di*.255),vn=Dt(_,3.34+Di*.255,3.43+Di*.255),zn=1-Zi;Lt.visible=_>3.04+Di*.255,Lt.position.set(_t+(_t>0?1:-1)*zn*110,wt+(Di===2?-1:1)*zn*68,1.5-15*(1-vn)-5*zn),Lt.rotation.set(zn*1.4,zn*2.2,.4*zn),Li.visible=Zi>.08&&vn<1,Li.scale.setScalar(1+zn*.7+.28*Math.sin(gn*vn))})),Pe.visible=_>5,Pe.visible){let _t=Dt(_,5,5.27),wt=1-Ye;Pe.scale.setScalar(zt),Pe.quaternion.copy(de.quaternion);let Lt=it?Gt(-88,0,0):Gt(0,-88,0);Pe.position.copy(xe).addScaledVector(Lt,wt).multiplyScalar(zt).applyQuaternion(de.quaternion).add(de.position),Pe.position.x+=it?-4*(1-_t):0,Pe.position.y+=it?.29*(1-_t):-4*(1-_t),Pe.rotation.z+=.24*(1-_t),Ee.rotation.z=Nt,Ee.position.z=-.21,Se.position.set(0,0,0),Ae.push([9,Se,.53,.44])}if(Me.visible=!!Bt&&hn&&Vt<.1,Me.visible){Me.material.color.set(nt).multiplyScalar(2);let _t=0,wt=Lt=>ut.setXYZ(_t++,(Lt.x-Ne.x)*ht,E+mt*ht+.006,-(Lt.y-Ne.y)*ht+.04);for(let Lt=1;Lt<=Ln.n;Lt++)Bt.lines[Lt].travel||(wt(Bt.lines[Lt-1]),wt(Lt===Ln.n?Ln:Bt.lines[Lt]));ut.needsUpdate=!0,re.setDrawRange(0,_t)}for(let[_t,wt]of ee){let Lt=e.keys[_t]||{pressed:-1e3};wt.position.z=.108-(Lt.held?.042:.038*(1-Dt(X-Lt.pressed,0,180)))}if(B.forEach((_t,wt)=>_t.material=wt<=_*14/7?wt%3===0?v:g:p),I=j&&A&&Bt?{root:m,ready:A,index:tt,keys:ee,machine:d,head:M,trolley:D,work:Fe,strand:Me,tube:k,wire:N,bank:G,narrow:z,lang:t.lang?.(),pal:U,f:Te,reverse:L,rows:be,layer:Z,k:ht,center:Ne,bedY:E,printing:Ve.visible||Le.visible,colors:oe.colors,slot:J,payload:pe,lamps:B,bed:R,projection:me,dock:te,p:_}:null,_>=2.92)return!1;if(ce)return!O&&hn&&sn<4100;if(_<.77||_>2.91)return!O&&(hn&&sn<4100||sn<1250);let _n=_<=1,Xs=_>=2&&_<2.17,yi=_n?a("LOAD","CARGA","C\xC0RREGA")+"   /   "+Te.title:L?a("02   /   BACK","02   /   DORSO","02   /   DORS"):a("01   /   FRONT","01   /   FRENTE","01   /   FRONTAL"),ti=_n?t.spools(oe.colors.length)+"   \xB7   PLA   \xB7   \xD8 "+t.fmt(.4)+" mm":Xs?a("Clear the bed","Retira la pieza","Retira la pe\xE7a"):L?a("Opaque PLA \xB7 No supports","PLA opaco \xB7 Sin soportes","PLA opac \xB7 Sense suports"):He?a("Swap after layer ","Cambia tras la capa ","Canvia despr\xE9s de la capa ")+He:a("Finish this color","Termina este color","Acaba aquest color"),ms=_n?a("Scroll to print","Desliza para imprimir","Llisca per imprimir"):a("LAYER ","CAPA ","CAPA ")+Z+" / "+(be?.length||"\u2026")+"   \xB7   "+t.name(nt);return t.caption(yi,ti,ms),!O&&(hn&&sn<4100||sn<1250)}return{root:m,update:Xe,keys:ee,targets:Ae,get subject(){return Pe.visible?[se.children[0],Se]:null},get shot(){return I},seekSpool(w,_){let X=ds(t.colors(tt)),O=X.steps.flatMap((z,ce)=>z===w-29?[1+(ce+.36)/X.steps.length]:[]);return O.find(z=>z>_+.005)??O[0]??_}}}function so(i){return Math.max(.77,.505/i)}function gc(i,e){return Math.max(.686,.505/i)+.052*e}function ra(i){let e=Math.min(.188,.34/i);return{shift:i<1?.148:e,crop:Math.max(.736,.473/(i*(i<1?.675:.555)))}}var{smoothstep:fr,clamp:Nd}=tn,su=new URLSearchParams(location.search),oa=su.get("shot");function Ud(){let t=new Uint16Array(524288),n=(r,o)=>Math.exp(-r*r/(o*o));for(let r=0;r<256;r++)for(let o=0;o<512;o++){let a=o/512,l=r/256,c=.035+n(l-.255,.12)*.54+n(l-.73,.036)*2.2+(n(a-.522,.009)+n(a-.935,.015)+n(a-.308,.006))*n(l-.54,.17)*13+n(l-.51,.006)*3+n(l-.89,.062)*4,h=n(l-.6,.115)*(n(a-.244,.094)+n(a-.85,.053)),u=n(a-.69,.032)*n(l-.64,.085)*4,p=(r*512+o)*4;[c+h*.2+u,c*.63+h*.72+u,c*.37+h*1.74+u,1].forEach((f,g)=>t[p+g]=So.toHalfFloat(f))}let s=new zr(t,512,256,ui,hi);return s.mapping=Fs,s.needsUpdate=!0,s}async function Fd(){let i=await new Ds().loadAsync("lounge.webp");i.colorSpace=Jt;let e=new Gn(new V(0,-1,0),-1.74),t=new si,n=new rr,s=new Rn(2,2,{colorSpace:Jt,samples:devicePixelRatio<1.45?4:0,generateMipmaps:!0,minFilter:ci}),r=Array.from({length:4},()=>new Ht),o=r.map(()=>new st),a={spots:{value:r},swatches:{value:o}},l=0;function c(S,k,N,G){l>=4||(r[l].set(S,k,N,1),o[l++].set(G))}for(let[S,k]of Object.entries({room:i,objects:s.texture,lens:new Ht,dolly:0,aperture:0,port:new Ht,shot:0,pulse:0,level:0,land:0,focus:0,sparkTime:0,tint:0}))a[S]={value:k};let h=new dn({depthWrite:!1,depthTest:!1,uniforms:a,vertexShader:`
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
 }`}),u=new vt(new mn(2,2),h);u.frustumCulled=!1,t.add(u);let p=matchMedia("(prefers-reduced-motion:reduce)").matches,f=p||!!location.hash&&location.hash!=="#gallery"||oa==="end",g,v,m=0,d=f?1:0,y=0,b=.72,M=0,C=!1,E=!1;try{E=sessionStorage.getItem("haloSeen")==="yes"&&!su.has("replay")}catch{}for(let S of["wheel","pointerdown","keydown"])window.addEventListener(S,()=>{f=!0},{capture:!0,once:!0,passive:!0});let x=new De,A=new V;function I(S,k,N,G,ee=1,B=0,$=.72,te=0){return y=B,b=$,M=te,S.position.set(0,0,6.4),S.lookAt(0,0,0),S.setViewOffset(S.aspect,1,-B*S.aspect,te,S.aspect,1),S.fov=2*Math.atan($/2)*180/Math.PI,S.updateProjectionMatrix(),C=!1,a.tint.value=0,a.aperture.value=0,1}function P(S,k,N){if(f)return d=1,!1;if(g||(g=k),N&&(f=!0),v&&!document.hidden&&(m+=Math.min(k-v,245)),v=k,d=f?1:oa==="mid"?.565:oa==="rise"?.816:Math.min(1,m/(E?1520:4070)),d>=1){try{f||sessionStorage.setItem("haloSeen","yes")}catch{}return f=!0,!1}let G=fr(d,.035,.94),ee=ra(S.aspect);return I(S,1,1,null,1,ee.shift*G,ee.crop*(1.13-.13*G),.046*fr(S.aspect,.86,1.48)*G),C=!0,e.constant=5,!0}let R=null;function D(S,k,N,G=!0,ee=null){ee===null&&!C&&!G&&(a.tint.value=0);let B=C?d:1,$=fr(B,.12,.29)*(1-fr(B,.57,.68)),te=S.getRenderTarget();S.getDrawingBufferSize(x),te&&x.set(te.width,te.height),(s.width!==x.x||s.height!==x.y)&&(R=null,s.setSize(x.x,x.y));let me=k.aspect,we=Nd(y/ra(me).shift,0,1);(ee===null||ee!==R)&&(R=ee,S.setRenderTarget(s),S.setClearColor(0,0),S.clear(),G&&B>.24&&(C||(e.constant=5),S.clippingPlanes=[e],S.render(N,k),S.clippingPlanes=[])),S.setRenderTarget(te),S.setClearColor(0,1),S.clear(),a.lens.value.set(me,b,.5+y,.5+M),a.shot.value=fr(B,.035,.94),a.pulse.value=$,a.level.value=2.37*fr(B,.24,.655),a.land.value=fr(B,.48,.63),a.focus.value=1-Nd(we,0,1),a.sparkTime.value=p?0:m*.00175;for(let Q=l;Q<4;Q++)r[Q].w=0;l=0,S.render(t,n),S.clearDepth()}function H(){!s.samples||su.get("quality")==="ultra"||(s.dispose(),s.samples=0,R=null)}return{reduceSamples:H,traverse(S){a.dolly.value=S},gate(S,k,N,G,ee){a.aperture.value=ee,a.port.value.set(S,k,N,G)},yaw(S){a.tint.value=S},invalidate(){R=null},shadow:c,update:I,arrive:P,clip:e,compose:D,get progress(){return d},get freeze(){return!f&&(oa==="mid"||oa==="rise")},get opening(){return C}}}function Od(i){let e=new si,t=new as(-1,1,1,-1,.1,900);e.environment=i,e.environmentIntensity=1.65,t.position.z=500;let n=new Ns(16772822,2.3);n.position.set(-3,4,4),e.add(n,new sr(16774369,7419666,1.52));let s=new Ft({color:15706965,metalness:.84,roughness:.22}),r=new Ft({color:16771540,metalness:.95,roughness:.21}),o=new Ft({color:2693143,roughness:.46}),a=new Ft({color:11810582,metalness:.32,roughness:.23}),l=new Mn({color:16762229}),c=new on,h=new on;e.add(c),c.add(h);function u(m,d,y,b,M,C=c){let E=new vt(m,d);return E.position.set(y,b,M),C.add(E),E}let p=(m,d,y,b,M,C,E)=>u(new Hn(d,d,y,36).rotateZ(Math.PI/2),m,b,M,C,E),f=(m,d,y,b,M,...C)=>u(new Vi(d,y,b,2,M),m,...C);f(o,482,900,20,10,0,-422,-28),f(r,486,75,32,13,0,-2,-18),f(a,479,67,32,13,0,-2,-11),f(o,451,50,25,10,0,-4,0),p(r,5,440,0,16,13),p(s,3,440,0,-26,16),p(o,15,414,0,-5,12);for(let m of[-1,1]){f(s,15,890,12,5,m*233,-460,-12),f(r,6,900,9,3,m*223,-460,-9),p(s,22,30,m*215,-5,14),p(r,18,12,m*199,-5,14);for(let d=0;d<9;d++)p(o,22.4,1.1,m*(204+d*3),-5,14);f(l,125,2,2,1,m*112,24,9)}h.position.set(0,-5,12);for(let m=0;m<12;m++){let d=m*Math.PI/6;f(s,382,1.2,1.2,.4,0,15*Math.sin(d),15*Math.cos(d),h)}for(let m of[c,h])for(let d of[o,r,s]){let y=m.children.filter(M=>M.material===d);if(y.length<2)continue;let b=y.map(M=>(M.updateMatrix(),m.remove(M),(M.geometry.index?M.geometry.toNonIndexed():M.geometry).applyMatrix4(M.matrix)));u(Qr(b),d,0,0,0,m)}let g=m=>{let d=innerWidth,y=innerHeight;t.left=-d/2,t.right=d/2,t.top=y/2,t.bottom=-y/2,t.updateProjectionMatrix(),m.clearDepth(),m.render(e,t)};function v(m,d,y,b){let M=innerWidth,C=innerHeight;c.scale.setScalar(d.width/440),c.position.set(d.left+d.width/2-M/2,C/2-d.top+24*d.width/440-(1-b)*C*.48,0),c.rotation.x=(1-b)*-.72,h.rotation.x=-y/15,g(m)}return v}var Yi=(i,e=15)=>(i%e+e)%e,aa=(i,e)=>Math.round(i+Yi(e-i+7.5)-7.5);function Bd(i,e){return Math.round(i+Math.max(-3.4,Math.min(3.4,e*.145)))}function xc(i,e,t,n,s=15){let r=i-t,o=e+s*r,a=Math.exp(-s*n);return[t+(r+o*n)*a,(e-s*o*n)*a]}var Ii=(i,e,t)=>i+(e-i)*t,_c=i=>Math.min(1,Math.max(0,i));function ei(i,e,t){let n=_c((i-e)/(t-e));return n*n*(3-2*n)}function zd(i,e){let t=ei(i/e,.75,1.58);return{wide:t,cut:Ii(.744,.81,t)*e,gate:Ii(.169,.348,t)*i,span:Math.min(e*.305,i*.265),center:Ii(.16,.309,t)*i}}function pv(i,e,t,n,s,r){let{wide:o,gate:a,span:l,center:c}=r,h=Yi(2+e-i+7.5)-7.5,u=Math.max(-2.65,Math.min(2.7,h+t*Ii(-4,.7,ei(h,1,2)))),p=u*2*Math.PI/15,f=Math.cos(p),g=Math.sin(p),v=ei(u,1,1.31),m=i*2.39996,d=1-v,y=Ii(c+l*(1.84*(1-f)-.13*g+.081*Math.sin(m+.8)),a,v),b=s*(Ii(.383,.408,o)+g*.568+Math.sign(u)*.16*Math.max(0,Math.abs(u)-1))+l*.043*Math.cos(m)*d,M=.21+1.86*f-.58*g+.24*Math.sin(m+.35),C=l*Math.max(.74,(.82+.06*f+.034*Math.sin(m))*4.38/(6.4-M));return{x:y,y:b,z:M,diameter:C,slot:h,q:u,turn:.61*Math.cos(p*5.9)+.19*g+.19*Math.sin(m),tilt:.78*g-.08+.27*Math.cos(m+.4),roll:.24*Math.cos(p*7)+g*.22+.19*Math.sin(m-.9)}}function kd(i,e,t,n){let s=Math.max(0,e),r=i*2.39996,o=1-ei(s,2.55,3.55),a=ei(s,0,.2)*o*Math.exp(-.71*s),l=o*t*Math.sin(8.6*s)*Math.exp(-3.4*s);return{bob:a*.038*Math.sin(3.7*s+r)+l*.056,yaw:a*.132*Math.sin(3.12*s+r)+l*.11,tilt:a*.098*Math.cos(3.85*s+r*.7)-l*.135,roll:a*.072*Math.sin(3.47*s+r+.35)+l*.09+n*.056}}function Gd(i){return{seat:1-ei(i,0,.34),feed:ei(i,.34,.76),pop:_c((i-.78)/.22),wide:1-ei(i,.56,1)}}function ru(i,e,t,n,s,r){let o=pv(i,i-Math.min(e,4),t,n,s,r);if(e<=4)return o;let{span:a,crown:l,behind:c}=r,h=2.39996*i,u=e-5,p=ei(e,4,5),f=u+t*2.6,g=ei(f,1,2),v=Math.sin(Math.PI*_c(f)),m=Math.sin(Math.PI*.5*_c(f)),d=c+a*(.025*Math.sin(h)+.065*v-.09*g),y=Math.max(.06*s,l-.14*a),b=Ii(y,.515*s,f)+.27*s*g+a*.018*Math.sin(h+.5),M=-1.48-1.06*m-.55*v+.32*Math.cos(h),C={x:d,y:b,z:M,diameter:a*4.44/(6.4-M),turn:Ii(.54,-.61,ei(u,0,1))+.16*Math.cos(h),tilt:Ii(-.48,.39,ei(u,0,1))+.16*Math.sin(h),roll:Ii(.31,-.28,ei(u,0,1))+.11*Math.sin(h+.3)};for(let E of["x","y","z","diameter","turn","tilt","roll"]){let x=E==="x"?ei(e,4,4.72):p;o[E]=Ii(o[E],C[E],x)}return o}function Vd(i,e,t){let n=new on,s=new vt(new nr(1,32,20),new Ft({color:2308428,metalness:.84,roughness:.18})),r=new vt(new oi(1.42,.106,8,56),new Ft({color:16764812,roughness:.19,metalness:.66,emissive:9521688}));r.rotation.set(1.08,-.28,-.26),n.add(s,r),i.add(n),n.visible=!1;let o=new vt(new mn(2,2),new dn({transparent:!0,depthWrite:!1,uniforms:{opacity:{value:0}},vertexShader:"varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;uniform float opacity;void main(){gl_FragColor=vec4(.043,.009,.004,opacity*(1.-smoothstep(.25,1.,length(q))));}"}));o.rotation.x=-Math.PI/2,o.visible=!1,i.add(o);let a=document.createElement("style");a.textContent=`.stack.eclipse,.stack.eclipse *{cursor:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='8' height='8'%3E%3Ccircle cx='4' cy='4' r='2' stroke='%23261710' fill='%23fff9d4'/%3E%3C/svg%3E") 4 4,crosshair!important}`,document.head.append(a);let l;function c(){l=null,e.classList.remove("eclipse"),t()}function h(u){u.pointerType==="touch"&&!u.buttons||(l=[u.clientX,u.clientY],t())}return e.addEventListener("pointermove",h),e.addEventListener("pointerdown",h),e.addEventListener("pointerup",u=>{u.pointerType==="touch"&&c()}),e.addEventListener("pointerleave",c),e.addEventListener("pointercancel",c),(u,p)=>{if(n.visible=!!l&&p,e.classList.toggle("eclipse",n.visible),o.visible=!1,!n.visible)return;let f=.725,g=u.position.z-f,v=n.position.set(l[0]/innerWidth*2-1,1-l[1]/innerHeight*2,0).unproject(u);v.sub(u.position).multiplyScalar(g/-v.z).add(u.position);let m=Math.min(.126,22*g*Math.tan(u.fov*Math.PI/360)/innerHeight);if(n.scale.setScalar(m),n.rotation.z=-.24+v.x*.21,v.y<.1&&v.y>-1.73){let d=1.912/(.18-v.y),y=-3.05+(v.x+3.05)*d,b=-.36+(v.z+.36)*d;Math.hypot(y,b+.85)<5.9&&Math.abs(y)>1.42&&(o.visible=!0,o.position.set(y,-1.732,b),o.scale.setScalar(d*(m+.065)),o.material.uniforms.opacity.value=.52/d)}}}function Hd(i,e,t){let n=i>=e?5:3,s=15/n,r=Math.max(9,e*.025),o=e-r-t-6,a=Math.min(i*.965/n,o/s*1.38),l=Math.min(o/s,a*1.36),c=Math.max(10,Math.min(16,a/10.45,l*.122)),h=Math.min(a*.77,(l-c-13)*.86),u=Array.from({length:15},(p,f)=>{let g=f%n,v=Math.floor(f/n);return{x:i*.5+(g-(n-1)*.5)*a,y:r+o*.5+(v-(s-1)*.5)*l-(c+4)*.5,diameter:h,delay:.14*(v+g)/(n+s-2)}});return{cols:n,width:a,height:l,font:c,cells:u}}var{lerp:Ws,clamp:Wd,smoothstep:ou}=tn;function Xd(i){let e=new si,t=new as(-1,1,1,-1,0,2),n={plate:{value:null},amount:{value:0},radius:{value:0}},s=new dn({uniforms:n,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 st;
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
   }`});e.add(new vt(new mn(2,2),s));let r;function o(){r?.dispose(),r=null,n.plate.value=null}function a(l,c){if(!l){r&&o(),c();return}if(!r){let h=i.getDrawingBufferSize(new De),u=Math.min(1,1250/Math.max(h.x,h.y));r=new Rn(Math.floor(h.x*u),Math.floor(h.y*u),{colorSpace:Jt,generateMipmaps:!0,minFilter:ci}),i.setRenderTarget(r),c(),i.setRenderTarget(null),n.plate.value=r.texture}n.amount.value=l,n.radius.value=l*Math.min(r.width,r.height)*.029,i.clear(),i.render(e,t)}return{reset:o,draw:a}}function qd(i,e){let t,n=0,s=0,r=0,o=0,a=-1,l=0,c=0,h=0,u=i.map(()=>0),p=document.querySelector("#gridbar");for(let d of i){let y=document.createElement("span");y.textContent=d.ariaLabel,d.append(y)}function f(d,y){let b=document.querySelector("#view-tools"),M=b?Math.max(52,b.getBoundingClientRect().bottom+3):0;if(t=Hd(d,y,M||p.offsetHeight||56),M)for(let C of t.cells)C.y+=M;document.documentElement.style.setProperty("--grid-font",t.font+"px")}function g(d,y=!1){!d&&!n&&!s||(s||(h=performance.now()),o=n,r=performance.now(),s=d?1:-1,(y||e.matches)&&(n=+d,s=c=0),a=-1,d&&(p.hidden=!1,f(innerWidth,innerHeight)),document.body.classList.toggle("in-grid",d||n>0),p.inert=!d)}function v(d,y){if(s){{let C=+(s>0),E=Wd((d-h)/1e3,0,.05);h=d,[n,c]=xc(n,c,C,E,11.8),n=Wd(n,0,1),Math.abs(C-n)<.003&&Math.abs(c)<.04&&(n=C,c=0)}n===(s===1?1:0)&&(s=0,l=d)}!n&&!s&&!p.hidden&&(p.hidden=!0,document.body.classList.remove("in-grid"));let b=ou(n,0,1),M=!1;for(let C=0;C<15;C++){let E=+(a===C&&n===1);u[C]=e.matches||Math.abs(u[C]-E)<.006?E:Ws(u[C],E,1-Math.exp(-y*16)),u[C]!==E&&(M=!0)}return{amount:b,active:s!==0||M||n===1&&!e.matches&&d-l<440}}function m(d,y,b,M,C,E,x,A,I=x*.5,P=1){let{cells:R,width:D,height:H}=t,{x:S,y:k,delay:N,diameter:G}=R[d],ee=ou(n,N,.86+N)*P,B=Math.sin(Math.PI*ee),$=d%2?1:-1,te=(b-l)/1e3,me=0,we=1.47+.08*Math.sin(d*1.9)+.16*u[d],Q=M*(6.4-we),pe=(S-E*(.5+C))*Q,ye=(I-k)*Q;y.position.set(Ws(y.position.x,pe,ee)+B*.15*$,Ws(y.position.y,ye,ee)+B*.22,Ws(y.position.z,we,ee)+B*.32);let he=G*Q/1.55*(1+.084*u[d]+.025*me);y.scale.setScalar(Ws(y.scale.x,he,ee)),y.rotation.set(Ws(y.rotation.x,Math.atan2(ye,6.4-we)-.044,ee)+.18*B,Ws(y.rotation.y,Math.atan2(-pe,6.4-we)+$*(.055+.11*u[d]),ee)+$*(.36*B+.12*me),Ws(y.rotation.z,0,ee)+$*(.085*B+.04*me));let ne=i[d];ne.style.width=D+"px",ne.style.height=H+"px",ne.style.transform="translate3d("+S+"px,"+k+"px,0) translate(-50%,-50%)",ne.style.pointerEvents=n>.97&&s>=0&&P===1?"auto":"none",ne.style.zIndex="3",ne.firstChild.style.opacity=ou(n,.68,1),ne.tabIndex=s>=0||A?0:-1}return{size:f,move:g,tick:v,place:m,get phase(){return n},get open(){return s===1||n===1&&s===0},get cols(){return t?.cols||3},highlight(d){return a===d?!1:(a=d,!0)}}}var mv=Math.PI*2,An=tn.clamp,jt=tn.lerp,Rt=tn.smoothstep;function Yd({gpu:i,env:e,fetchModel:t,cam:n,scene:s,film:r,m:o,getPosition:a,game:l,extraHit:c},h,u,p,f,g){let v=qd(u,f),m=Xd(i),d=new si;d.environment=e,d.environmentIntensity=.79;for(let L of s.children)L.isLight&&d.add(L.clone());let y=u.map(()=>new on);d.add(...y);let b=null,M=Vd(d,h,ie),C=new V,E=new os;E.moveTo(-1.31,-1.56),E.lineTo(-1.31,1.25),E.quadraticCurveTo(-1.31,1.6,-1.01,1.6),E.lineTo(1.01,1.6),E.quadraticCurveTo(1.31,1.6,1.31,1.25),E.lineTo(1.31,-1.56),E.lineTo(1.37,-1.56),E.lineTo(1.37,-1.73),E.lineTo(-1.37,-1.73),E.lineTo(-1.37,-1.56),E.closePath();let x=new vt(new Bo(E),new Mn({colorWrite:!1,side:$n}));x.position.z=.56,x.renderOrder=-100,d.add(x);let A;async function I(){let L=await fetch("outer.bin"+window.rev);if(!L.ok)throw Error("Gallery detail unavailable");let K=await L.arrayBuffer(),le=0;return y.map(()=>{let ue=new DataView(K).getUint32(le,!0);le+=4;let ge=new Yt(new Uint16Array(K,le,ue),1);return le+=ue*2,ge})}let P=!1,R=0,D=0,H=0,S=0,k=0,N=null,G=0,ee=0,B=null,$,te,me,we,Q,pe,ye,he,ne,Pe,Ee,xe,de=0,Be=0,se=0,Se=0,Ae=0,Fe=0,Re=new Gn,Ke=y.map(()=>-1e4),ze=y.map(()=>!1),Le=y.map(()=>-1e5),Ve=!1,tt=!1,F=null,$e=0,ke=0,Qe=!1,re=null,ut=null,Me=null,Xe={x:0,y:0,r:1};function w(L){let K=Math.max(8,L.timeStamp-re.time);re.vx=An((L.clientX-re.x)/K,-1.5,1.5),re.vy=An((L.clientY-re.y)/K,-1.5,1.5),re.x=L.clientX,re.y=L.clientY,re.time=L.timeStamp,re.distance=Math.hypot(L.clientX-Xe.x,L.clientY-Xe.y)/re.radius}let _=y.map(()=>[0,0]);function X(){$=innerWidth,te=innerHeight,v.size($,te),m.reset();let L=$/te;Pe=so(L),{shift:he,crop:ne}=ra(L),Ee=ne/te;let K=$*(.5+he),le=Math.max(.164*$,K-.405/Ee);Q=(K-le)*.56,me=le+Q,we=te/2-.24/(Ee*5.562),pe=Math.max(te*.55,Q*1.03),xe=pe*mv/15*.64,ye=Math.min(xe*.98,$*.293)}function O(L,K=!1){L!==D&&(D=L,p(L,K))}function z(L){if(B||!P||N?.scrub||re)return;Se=0;let K=aa(Be,L);o.keys[K>de?3:1].pressed=performance.now(),Be=K,se=0,O(L),ie()}function ce(L){if(R=0,!P||document.querySelector("#notes").open)return;let K=An((L-ee)/1e3,0,.1);ee=L;let le=v.tick(L,K),ue=ut?1-Rt(L-ut.at,0,360):0;ue||(ut=null);let ge=f.matches?1:An((L-G)/1550,0,1),Ne=B?f.matches?1:An((L-B.start)/1160,0,1):0,be=B?Gd(Ne):null,je=Rt(ge,0,1)*(1-Rt(Ne,0,1));x.visible=!0;let rt=N?.scrub||L<Se||N&&!N.moved&&de!==Be;if(re?.released&&(re.age+=Math.min(50,K*1e3),(f.matches||re.age>=(re.accept?430:320))&&(re.accept&&H!==re.i&&(H=re.i,o.show(H)),Ke[re.i]=L,re=null)),v.phase||f.matches||B)F=null;else if(!re&&!F&&H!==D&&y[D].children.length){let q=aa(H,D)>H;F={a:q?H:D,b:q?D:H,t:q?0:600,last:L,down:q}}if(F){(D===F.a||D===F.b)&&(F.down=D===F.b);let q=An(L-F.last,0,50);F.last=L,F.t=An(F.t+(F.down?q:-q),0,600);let W=F.t>400?F.b:F.t<260?F.a:H;W!==H&&(H=W,o.show(H)),F.t===(F.down?600:0)&&(F=null)}Ve=!!re||!!F||D!==H&&!v.phase,!rt&&!Ve&&(f.matches||Math.abs(Be-de)<.001&&Math.abs(se)<.02?(de=Be,se=0):[de,se]=xc(de,se,Be,K)),N||(S*=Math.exp(-8*K),k*=Math.exp(-8*K));let Z=jt(a(),1,Rt(ge,0,.46)),Ge=be?be.wide:B?Rt(je,0,.56):r.arrive?tt?Rt(ge,.445,.69):1:Rt(ge,.42,.73),J=.046*Rt($/te,.86,1.48)*Ge*(1-le.amount),_e=r.update(n,Z,Pe*5.87,ie,1,he*Ge,Z===1?jt(Pe,ne,Ge):0,J),ve=r.arrive?.(n,L,!!B||!!N||v.phase>0||f.matches||Be!==de);ve&&(G=L-1550*Rt(r.progress,.65,1),r.freeze||ie()),n.updateMatrixWorld(),(v.phase||f.matches)&&D!==H&&y[D].children.length&&(o.show(D),H=D),Me&&(Me.i!==D||F||re||B||v.open)&&(Me=null);let He=1;Me&&y[H].children.length?(Me.ready||(o.show(H),r.invalidate?.(),Me.ready=!0,(f.matches||ve&&r.progress<=.24||!ve&&!Me.waited)&&(Me=null)),Me&&((!ve||r.progress>.62)&&(Me.at??=L),He=Me.at==null?0:An((L-Me.at)/310,0,1),He===1?Me=null:r.freeze||ie())):Me&&(Me.waited=!0),o.update(_e,L,0,0,!0,null,!0),l.gallery();let Ze=-(jt(.29,.385,Rt($/te,.83,1.65))+.36*(1-Rt(r.progress,.48,.948)))*Ge;o.rig.rotation.y=Ze,o.disc.position.x=-.33*Math.tan(Ze),x.rotation.y=Ze,x.position.set(.56*Math.sin(Ze),0,.56*Math.cos(Ze)),r.yaw(Ze);let ft=B?Rt(je,.42,.72):Rt(ge,.56,.73);o.disc.visible=ft<.015||!y[D].children.length;{let q=r.progress,W=Rt(q,.726,.868);if(o.jewels.tube.color.setHex(7676932).lerp(new st(16772517),W),o.jewels.pin.color.setHex(6827528).lerp(new st(16768901),W),o.name.visible=Me?Me.ready&&He>.24:ve?q>.24:be?be.pop>0||Ne<.06:!F||F.t<260||F.t>400,o.disc.visible=!!B&&Ne>=1||!!ve&&q<=.62&&!Me&&!!y[H].children.length,He<1){let Ie=Math.sin(Math.PI*He);o.jewels.tube.color.lerp(new st(16775124),Ie),o.jewels.pin.color.lerp(new st(16777215),Ie)}o.body.position.y=q<.74?0:.047*Math.sin((q-.74)*62)*Math.exp(-22*(q-.74))*(1-Rt(q,.87,.96));for(let Ie of o.keys)Ie.id&&(Ie.hit.material.emissiveIntensity*=W)}let bt=B?Rt(Ne,.04,.57):1-Rt(ge,.66,1),nt=Math.min(te-Math.min(48,te*.065),te*.5+.34/Ee),ht=(nt-we)/.72,mt=.72,Vt=me-Q*Math.sqrt(Math.max(0,1-mt**2))-Q*.12*mt,Xt=Math.min(ye*.79,$*.19),Zt=0,en=le.active||!!ut,Et=zd($,te),Bn=ve?1-Rt(r.progress,.65,1):be?be.feed:1-Rt(ge,.36,1),Bt=2*Math.tan(n.fov*Math.PI/360)/te,sn=(1-n.projectionMatrix.elements[8])*$/2,hn=(1+n.projectionMatrix.elements[9])*te/2,pi=-.33*Math.tan(Ze),qn=pi*Math.cos(Ze)+.838*Math.sin(Ze),Ln=.838*Math.cos(Ze)-pi*Math.sin(Ze),T=Bt*(6.4-Ln);Xe.x=sn+qn/T,Xe.y=hn-.24/T,Xe.r=1.1/T,Et.behind=sn,Et.crown=hn-1.6/(Bt*(6.4-.56/Math.cos(Ze)));let Y=re?.accept,fe=re?.released?Rt(re.age,0,Y?280:300):0;if(re){let q=re.released?Number(Y):1-Rt(re.distance,.52,1.48);re.pull=f.matches?q:jt(re.pull,q,1-Math.exp(-K*23)),re.vx*=Math.exp(-K*9),re.vy*=Math.exp(-K*9),re.pull>.7&&(o.name.visible=!1),Y&&re.age>=195&&(H!==re.i&&(H=re.i,o.show(H)),o.name.visible=!0),o.jewels.pin.color.lerp(new st(16777215),re.pull)}{let q=(jt(Et.cut,1.45*te,le.amount)-hn)*Bt;Re.setComponents(0,1,-q,6.4*q).normalize();let W=de-ke;ke=de,$e=f.matches?0:jt($e,An(W/(K+.001)*.16,-1,1),1-Math.exp(-7*K));let Ie=!!rt||Math.abs(W)>.006||Bn>0;Qe&&!Ie&&Ke.fill(L),Qe=Ie}for(let q=0;q<15;q++){let W=y[q],Ie=q===D,We=u[q],Ue=Ie&&(!rt&&Math.abs(Be-de)<.32||B)?1:0,[Oe,et]=_[q];Oe=+(q===H),et=0,_[q]=[Oe,et];let lt=!1;{let Ye=f.matches?0:1-Rt(L-Le[q],0,615),Ce=F?.t??0,It=re?.from??F?.a??H,ct=Y?re.i:F?.b??H,xn=Yi(q-It),zt=Yi(q-ct),un=q===ct,En=q===It&&(!!F||!!re),Yn=dt=>dt>=1&&dt<=6?dt:7,At=Y?Rt(re.age,0,425):Rt(Ce,0,385),fn=jt(Yn(xn),Yn(zt),At),Cn=ve?1-Rt(r.progress,.64+.016*xn,.9+.016*xn):Bn,Mt=ru(q,fn,Math.max(Ye,Cn),$,te,Et);Ye>0&&!ve&&(en=!0);let Kt=f.matches?10:(L-Ke[q])/1e3,_n=kd(q,Kt,1,$e),Xs=be?.seat??0,yi=ve?1:be?be.pop:En&&re?1-Math.max(re.pull,Y?Rt(re.age,0,155):0):En?1-An(Ce/260,0,1):F?An((Ce-400)/200,0,1):1,ti=un&&be&&!yi,ms=En||un&&yi>0,_t=un&&!ms&&!ti,wt=ms?1:ti?Xs:0,Lt=Math.sin(Math.PI*wt);if(_t){let dt=Rt(Ce,0,340),yn=ru(q,Yn(xn),0,$,te,Et),Zn=Rt(dt,0,.27);Mt.x=jt(yn.x,Et.gate,Zn),Mt.y=jt(yn.y,Et.cut+Et.span*.72,dt),Mt.z=jt(yn.z,1.55,Zn)+.68*Math.sin(dt*Math.PI),Mt.diameter=jt(yn.diameter,Et.span*.76,Zn);for(let Ni of["turn","tilt","roll"])Mt[Ni]=yn[Ni]*(1-Zn)}let Li=ti?Et.span*.76:Mt.diameter,Di=ti?Et.gate:Mt.x,Zi=ti?Et.cut+Li*.94:Mt.y,vn=ti?1.42:Mt.z,zn=Bt*(6.4-vn),gs=(1-.66*wt)*(1-le.amount)*(1-bt*+(B!==null)),dr=(Di-sn)*zn,la=Rt(wt,.24,1),qs=wt*(1.39-.39*wt);W.position.set(jt(dr,qn,la),jt((hn-Zi)*zn,.24,qs)+Lt*.059+_n.bob*Li*zn*gs,jt(vn,Ln,wt)+Lt*1.02),W.scale.setScalar(jt(Li*zn/1.55,1,la));let vc=Math.atan2(-dr,6.4-vn)+(ti?.36:Mt.turn);if(W.rotation.set(jt(ti?.22:Mt.tilt,k,wt)+_n.tilt*gs,jt(vc,Ze+S,wt)+Lt*.21+_n.yaw*gs,(ti?-.14:Mt.roll)*(1-wt)+_n.roll*gs),ms&&yi<1){let dt=Math.sin(Math.PI*yi)*(1-yi);W.scale.multiplyScalar(En?Rt(yi,0,1):Rt(yi,0,.64)+.25*dt),W.position.z+=.36*dt,W.rotation.z-=.15*dt}if(un&&He<1){let dt=Math.sin(Math.PI*He);W.scale.setScalar(Rt(He,0,.67)+.075*dt*(1-He)),W.position.z+=.12*dt,W.rotation.z-=.045*dt}if(re?.i===q){let dt=re,yn=.36*dt.pull,Zn=jt(dt.x+dt.ox,Xe.x,yn),Ni=jt(dt.y+dt.oy,Xe.y,yn),pr=f.matches?1:Rt(L-dt.start,0,145),ca=jt(dt.z,2.54,pr),ro=Bt*(6.4-ca),Zd=jt(dt.width*(1+.13*pr),1.36/T,dt.pull)*ro/1.55,au=f.matches?0:Math.sin(fe*Math.PI),yc=Y&&!f.matches?Math.sin(An((dt.age-165)/265,0,1)*Math.PI*2)*(1-Rt(dt.age,180,430)):0;W.position.lerpVectors(dt.point.set((Zn-sn)*ro,(hn-Ni)*ro,ca),W.position,fe),W.position.z+=au*.15+.105*yc,W.position.y+=au*.095+.025*yc,W.scale.setScalar(jt(Zd,W.scale.x,fe));let Jd=f.matches?0:Math.sin((L-dt.start)*.006)*.045;dt.pose.setFromEuler(dt.euler.set(.08+dt.vy*.18,jt(.12,Ze,dt.pull)-dt.vx*.21,Jd-dt.vx*.11)),dt.pose.slerp(dt.initial,1-pr),W.quaternion.slerp(dt.pose,1-fe),W.rotation.z+=.048*yc}if(ut){let dt=ut.poses[q];W.position.lerp(dt.at,ue),W.scale.lerp(dt.scale,ue),W.quaternion.slerp(dt.orientation,ue)}if(!v.phase){We.tabIndex=Ie?0:-1,C.copy(W.position).project(n);let dt=(C.x+1)*$/2,yn=(1-C.y)*te/2,Zn=1.55*W.scale.x/(Bt*(6.4-W.position.z)),Ni=(yn-Et.cut)/Math.max(.001,Zn);if(W.visible=(!En||yi>0)&&Ni<1.05&&yn>-Zn&&(!Ie||!o.disc.visible),W.visible&&!W.children.length&&(ze[q]=!0),W.visible&&W.children.length){!ms&&dt<$*.51&&r.shadow(dt/$,yn/te,Zn/te,o.frameColor(q)),!ve&&Kt<3.55&&(en=!0);let ro=1-Rt(Math.abs(Ni),.18,.69);(_t||ti)&&(Zt=Math.max(Zt,ro))}let ca=!(W.position.z<0&&yn>=Et.crown)&&!F&&W.visible&&W.children.length>0&&!ve&&!B&&Ni<.14&&yn>=0;We.style.pointerEvents=ca?"auto":"none",We.style.width=We.style.height=Math.max(44,Zn)+"px",We.style.transform="translate3d("+dt+"px,"+yn+"px,0) translate(-50%,-50%)",We.style.clipPath=W.position.z<0?"inset(0 0 "+Math.max(0,yn+Math.max(44,Zn)/2-Et.crown)+"px 0)":"",We.style.zIndex=ms?"3":W.position.z>0?"2":"1";continue}}if(v.phase>0){{let Ce=f.matches?1:Rt(L-Le[q],0,615);W.children.length||(ze[q]=!0),Ce<1&&(en=!0),We.style.clipPath="",v.place(q,W,L,Bt,sn/$-.5,$,te,Ie,hn,Ce)}W.visible=W.scale.x>1e-4;let Ye=W.children[0]?.children[0];Ye?.userData.outer&&(Ye.geometry=le.amount>.94||Oe>.12?Ye.userData.full:Ye.userData.outer);continue}We.tabIndex=Ie?0:-1,C.copy(W.position).project(n);let gt=(C.x+1)*$/2,qe=(1-C.y)*te/2,it=1.55*W.scale.x/(Ee*(6.4-W.position.z)),Nt=lt&&qe-it*.65>nt||qe+it*.62<0||qe-it*.62>te||gt+it*.62<0||gt-it*.62>$,Tt=W.position.z<0&&Math.abs(gt-$*(.5+he))+it*.55<.21/Ee&&Math.abs(qe-te/2)+it*.55<.25/Ee;W.visible=ft>=.015&&it>1&&!Nt&&!Tt&&(!o.disc.visible||!Ie);let ot=W.children[0]?.children[0];ot?.userData.outer&&(ot.geometry=Oe>.12?ot.userData.full:ot.userData.outer),We.style.pointerEvents=W.visible&&(!lt||qe<nt)&&(W.position.z>0||Math.abs(qe-te/2)>.29/Ee)&&it>18?"auto":"none",We.style.width=We.style.height=Math.max(44,it)+"px",We.style.transform="translate3d("+gt+"px,"+qe+"px,0) translate(-50%,-50%)",We.style.zIndex=Oe>.5?"2":"1"}if(r.gate(Et.gate/$,1-Et.cut/te,Et.span*jt(.88,1,Et.wide)/te,Zt,Ge*(1-le.amount)*Rt(r.progress,.44,.61)),m.draw(le.amount,()=>{{let q=!Me&&!re&&!F&&!ve&&!B&&ge>=1&&!o.disc.visible&&!le.amount&&!o.keys.some(W=>W.held||L-W.pressed<340);return r.compose(i,n,s,!0,q?H:null)}r.draw(i,n),ve&&(i.clippingPlanes=[r.clip]),(!ve||r.clip.constant>-1.72)&&i.render(s,n),ve&&(i.clippingPlanes=[])}),M?.(n,!ve&&!B&&!v.phase),ve&&r.progress<=.62){window.landCabinet();return}if(i.clearDepth(),i.clippingPlanes=[Re],i.render(d,n),i.clippingPlanes=[],ve){window.landCabinet();return}if(window.landCabinet(),Ne===1){let q=B.done;B=null,P=!1,q();return}(ge<1||B||Ve||en||L<Se||!rt&&de!==Be||!N&&Math.abs(S)+Math.abs(k)>.002)&&ie()}function ie(){P&&!R&&(R=requestAnimationFrame(ce))}function j(){P&&(X(),ie())}window.addEventListener("resize",j),new ResizeObserver(j).observe(h);function ae(L,K){let le=Math.min(46,Math.max(21,.24/Ee/5.55)),ue=0;for(let ge of o.keys.slice(1)){ge.hit.getWorldPosition(C).project(n);let Ne=Math.hypot(L-(C.x+1)*$/2,K-(1-C.y)*te/2);Ne<le&&(ue=ge.id,le=Ne)}return ue||c(l.targets(),L,K)}function Te(){Be=Math.round(de),O(Yi(Be),!0)}h.onpointerdown=L=>{if(re||v.phase||v.open||B||N||L.button!==0||!P)return;let K=u.indexOf(L.target.closest("button"));de=Be,se=0,N={id:L.pointerId,i:K,x:L.clientX,y:L.clientY,turn:S,moved:!1,origin:de,speed:0,time:L.timeStamp},h.setPointerCapture(L.pointerId)},h.onpointermove=L=>{if(!N||L.pointerId!==N.id)return;let K=L.clientX-N.x,le=L.clientY-N.y;if(!N.moved){if(Math.hypot(K,le)<5)return;if(!F&&N.i>=0&&N.i!==H&&y[N.i].visible){if(K>0&&K>Math.abs(le)*.29||y[N.i].position.z<0&&le>0){let ue=y[N.i],ge=ue.position.z;C.copy(ue.position).project(n),re={i:N.i,from:H,radius:Math.min(Xe.r,.74*Math.hypot(N.x-Xe.x,N.y-Xe.y)),start:performance.now(),time:N.time,x:N.x,y:N.y,ox:(C.x+1)*$/2-N.x,oy:(1-C.y)*te/2-N.y,z:ge,width:1.55*ue.scale.x*te/((6.4-ge)*2*Math.tan(n.fov*Math.PI/360)),initial:ue.quaternion.clone(),pose:new Jn,point:new V,euler:new wi,pull:0,age:0,accept:!1,released:!1}}else if(Math.hypot(K,le)<13)return}N.moved=!0,N.rotate=N.i===D&&Math.abs(K)>Math.abs(le),N.horizontal=Math.abs(K)>1.25*Math.abs(le),N.origin=de}if(re){w(L),ie();return}if(N.rotate)S=An(N.turn+K*.011,-1.21,1.21),k=An(le*.004,-.38,.38);else{N.scrub=!0,Se=0;let ue=(N.horizontal?-K:le)/xe,ge=N.origin+An(ue,-1,1),Ne=Math.max(4,L.timeStamp-N.time);N.speed=jt(N.speed,An((ge-de)*1e3/Ne,-21,21),1-Math.exp(-Ne/38)),N.time=L.timeStamp,de=ge,se=0,Te()}ie()};function U(L,K){let{scrub:le,time:ue,origin:ge}=N;re?(K||w(L),re.released=!0,re.accept=!K&&re.distance<=1,re.accept&&(de=Be=aa(Be,re.i),se=0,O(re.i))):le&&(se=K||f.matches||L.timeStamp-ue>85?0:N.speed,Be=K?Math.round(ge):Bd(de,se),Be=An(Be,ge-1,ge+1),de=Be,se=0,O(Yi(Be))),N=null,ie()}h.onpointercancel=L=>{N&&U(L,!0)},h.onlostpointercapture=h.onpointercancel,h.onpointerup=L=>{if(L.pointerId!==N?.id)return;let{moved:K,i:le}=N;if(U(L,!1),!K){let ue=ae(L.clientX,L.clientY);ue?(o.keys[ue]&&(o.keys[ue].pressed=performance.now()),ie(),g(ue)):h.dataset?.band!=null?u[D].click():le>=0&&u[le].click()}},h.addEventListener("wheel",L=>{if(!P||re||N||B||L.ctrlKey||h.inert||(L.preventDefault(),v.open||v.phase))return;let le=(Math.abs(L.deltaX)>Math.abs(L.deltaY)?L.deltaX:L.deltaY)*(L.deltaMode===1?20:L.deltaMode===2?te:1);if(le){{let ue=performance.now(),ge=Math.sign(le);(ue>=Se||ge!==Ae)&&(Fe=0,Ae=ge);let Ne=Fe;Fe+=Math.abs(le),Ne<8&&Fe>=8&&z(Yi(Be+ge)),Se=ue+110;return}if(f.matches){z(Yi(Be+Math.sign(le)));return}de+=An(le/Math.min(120,xe),-2,2),se=0,Se=performance.now()+85,Te(),ie()}},{passive:!1}),u.forEach((L,K)=>{let le=ue=>{v.open&&v.highlight(ue)&&ie(),ue>=0&&!v.phase&&!f.matches&&!N&&(Ke[ue]=performance.now(),ie())};L.onpointerenter=L.onfocus=()=>le(K),L.onpointerleave=L.onblur=()=>le(-1)});function oe(L,K=D,le=!1){L&&!v.phase&&(re||F||r.opening)&&!le&&!f.matches&&(ut={at:performance.now(),poses:y.map(ue=>({at:ue.position.clone(),scale:ue.scale.clone(),orientation:ue.quaternion.clone()}))}),re=null,F=null,N=null,Se=se=S=k=0,!L&&K!==D&&(O(K,!0),_.forEach((ue,ge)=>_[ge]=[ge===D?1:0,0])),de=Be=aa(de,D),v.move(L,le),ie()}return{get exhibit(){return!v.phase&&!F&&!re&&y[H].visible&&H===D?y[H].children[0]:null},arrange:oe,get columns(){return v.cols},exchange:z,wake:ie,resize:j,stop(){re=null,P=!1,v.move(!1,!0),m.reset(),document.querySelector("#gridbar").hidden=!0,N=null,B&&B.done(),B=null,cancelAnimationFrame(R),R=0},async load(L){if(!y[L].children.length){let K=await t(L),le=L===D?null:await A;if(le){let ue=K.children[0],ge=ue.geometry,Ne=new Ut;Ne.setAttribute("position",ge.attributes.position),Ne.setAttribute("normal",ge.attributes.normal),Ne.setIndex(le[L]),Ne.boundingSphere=ge.boundingSphere,ue.userData={outer:Ne,full:ge}}y[L].children.length||(ze[L]&&P&&(Le[L]=performance.now()),ze[L]=!1,y[L].add(K),l.backing.then(ue=>{let ge=new vt(ue,new Ft({color:3483680,roughness:.31}));ge.position.copy(K.children[1].position),K.children[1].geometry.parameters.width<50&&(ge.rotation.z=Math.PI/2),ge.position.z=K.children[0].position.z+K.children[0].geometry.boundingBox.min.z-8.5,K.add(ge),ie()}))}ie()},start(L,K,le=!1){r.invalidate?.(),P=!0,H=D=L,ee=performance.now(),G=ee-(le?1550:K?1020:710*a()),B=N=null,Me=y[L].children.length?null:{i:L,ready:!1,waited:!1},ut=re=null,Ve=!1,tt=!K,F=null,$e=0,ke=L,Ke.fill(ee),Qe=!1,Le.fill(-1e5),de=Be=L,S=k=se=Se=0,y.forEach((ue,ge)=>_[ge]=[L===ge?1:0,0]),X(),ie()},leave(){return new Promise(L=>{re=null,N=null,Se=0,B={start:performance.now(),done:L},ie()})}}}window.startDiner=async function(i,e){let{frames:t,select:n,sound:s,colors:r,initial:o,getPage:a,getBase:l}=i,c=J=>document.querySelector(J),h=c("#scene"),u=c("#notes"),p=matchMedia("(prefers-reduced-motion:reduce)"),f=new ac({canvas:h,alpha:!0,antialias:!1});f.autoClear=!1,f.localClippingEnabled=!0;let g=f.getContext(),v=g.getExtension("WEBGL_debug_renderer_info"),m=v&&/swiftshader|llvmpipe|software/i.test(g.getParameter(v.UNMASKED_RENDERER_WEBGL)),d=new Un(42,1,.1,80),y=new si,[b,M]=[await Fd(),Ud()];M.mapping=Fs,y.environment=M,y.environmentIntensity=.75,y.add(new sr(16771534,15508600,.72));for(let[J,_e,ve,He,Ze]of[[-4,5,4,16770759,2.1],[4,1,3,16763286,1.2],[1,4,-3,16773839,3]]){let ft=new Ns(He,Ze);ft.position.set(J,_e,ve),ft.intensity*=.44,y.add(ft)}let C=new Ns(16749908,.31);C.position.set(-3,-1,1),y.add(C);let E=e.map(J=>{let _e=new ss(J);return _e.colorSpace=Jt,_e}),x=Md(y,t,E,i.lang()),A=[],I=0,P="",R=o(),D,H=0;async function S(J){return A[J]||(A[J]=fetch(String(J+1).padStart(2,"0")+".bin").then(_e=>{if(!_e.ok)throw Error("mesh");return _e.arrayBuffer()}).then(_e=>{x.parse(_e,J),x.recolor(J,r(J))}).catch(_e=>{throw A[J]=null,_e})),await A[J],x.exhibit(J)}let k=c(".stack"),N=t.map((J,_e)=>{let ve=document.createElement("button");return ve.ariaLabel=J.title,ve.tabIndex=_e===o()?0:-1,ve.onclick=He=>{if(i.overview()){s.click(),i.arrange(!1,_e);return}_e===o()?(k.dataset.band!=null&&i.setBand(+k.dataset.band),i.openFrame()):ue(_e)},k.append(ve),ve});function G(){f.setPixelRatio(devicePixelRatio),f.setSize(innerWidth,innerHeight,!1),d.aspect=innerWidth/innerHeight}let ee=0,B=0,$=0,te=0,me=!1,we=0,Q=!1,{clamp:pe,lerp:ye,smoothstep:he}=tn,ne=Pd(x,i,K);iu();let Pe=new URLSearchParams(location.search).get("quality"),Ee=0,xe,de=0,Be=0,se=0,Se,Ae=!1,Fe=!1,Re=Pe==="cached"||m&&Pe!=="ultra";Re&&b.reduceSamples();function Ke(){Se?.clear(),Ae=!1,se=0}function ze(J,_e,ve,He,Ze,ft){let bt=d.aspect,nt=ft??(!Ze||Ze.page==="files"?he(J,.54,1):0);Ae=Re&&!Ze&&nt===1&&J>=1,de=nt;let ht=ne.update(ft==null?J:Math.min(J,ft*.59),ve,p.matches,He,Ze);if(xe&&(xe.root.visible=nt>0),b.traverse(nt),x.rig.visible=nt<.999,!nt)return ht;xe||(xe=Dd(y,x,i,ne.backing,K,$h)),xe.root.visible=!0;let mt=bt<1.25||!!Ze,Vt=Re?.72*nt:p.matches?0:he(J,1.04,1.47)*(1-he(J,1.85,2))+.8*he(J,2.18,2.38)*(1-he(J,2.59,2.71)),Xt=mt?Math.max(.97,.674/bt)-.035*Vt:Math.max(.765,1.16/bt)-.043*Vt,Zt=mt?0:Math.min(.217,.36/bt);if(Ze)d.fov=2*Math.atan(Math.tan(d.fov*Math.PI/360)*(1+.22*nt))*180/Math.PI,d.updateProjectionMatrix();else{let Et=ye(so(bt),gc(bt,0),He);b.update(d,1,1,K,1,Zt*nt,ye(Et,Xt,nt)+.051*Math.sin(Math.PI*nt),ye(.012*He,mt?-.045:0,nt))}d.position.x=5.9*nt,d.updateMatrixWorld();let en=xe.update(R,J,_e,p.matches,mt,!!Ze,ne.backTarget,Ae,Re&&!Ze?nt:0);return ht||en}function Le(){de=0,b.traverse(0),x.rig.visible=!0,xe&&(xe.root.visible=!1)}let Ve=new V;function tt(J,_e,ve){de>.5&&xe&&(J=X?xe.keys:[...xe.keys,...xe.targets.filter(([ft])=>ft!==9)]);let He=1/0,Ze=0;for(let[ft,bt,nt,ht]of J){bt.getWorldPosition(Ve);let mt=innerHeight/((6.4-Ve.z)*2*Math.tan(d.fov*Math.PI/360));Ve.project(d);let Vt=Math.abs((Ve.x+1)*innerWidth*.5-_e),Xt=Math.abs((1-Ve.y)*innerHeight*.5-ve),Zt=Vt*Vt+Xt*Xt;Vt<Math.max(21,nt*mt)&&Xt<Math.max(21,ht*mt)&&Zt<He&&(He=Zt,Ze=ft)}return Ze}let F=Od(M),$e=Yd({gpu:f,env:M,cam:d,scene:y,m:x,film:b,fetchModel:S,getPosition:()=>1,game:ne,extraHit:tt},k,N,(J,_e)=>{_e||s.click(),n(J)},p,Ne),ke=new Map,Qe=null,re=-1,ut=0;window.addEventListener("pointerdown",()=>{Qe=null,delete k.dataset.band},!0),md({cam:d,canvas:h,surface:k,api:i,wake:K,enabled:()=>Q&&!me&&!X&&!a()&&!i.overview()&&!D,subject(){return P==="gallery"?$e.exhibit?.children.slice(0,2):de>.5?xe?.subject:ee<.44?ne.exhibit?.children.slice(0,2):null},pickBand(J,_e){de>.5||(Qe={id:_e.pointerId,n:J},P==="gallery"&&(k.dataset.band=String(J)))}});let Me=null,Xe=-1e3,w=0,_=0,X=!1,O=0,z,ce=-1;function ie(){X&&!_&&(_=requestAnimationFrame(j))}function j(J){if(_=0,!X||!a())return;let _e=i.paperState(),ve={top:u.offsetTop,left:u.offsetLeft,width:u.offsetWidth},{page:He,progress:Ze,model:ft,inks:bt}=_e,nt=Me?Me.start*(1-he(J-Me.time,0,285)):p.matches?1:he(J-O,0,465);if(Me&&nt<=0){let qn=Me.done;Me=null,qn();return}_e.arrive=p.matches?1:he(J-Xe,0,300);let ht=innerWidth,mt=innerHeight,Vt=ht/mt,{side:Xt,amount:Zt}=i.feed.view,en=Xt?Math.max(.32*ht,ve.left-20):ht,Et=Xt?mt:Math.max(.29*mt,ve.top-ve.width*.15);_e.amount=Zt;let Bn=he(Zt,.65,.94),Bt=Xt?(en/ht-1)/2*(1-Bn):0,sn=(1-Et/mt)/2*(1-Bn),hn=ye(Math.max(.69,.639*mt/Et,.52*mt/en),.84,Bn);b.update(d,1,1,ie,1,ye(z.x,Bt,nt),ye(z.crop,hn,nt),ye(z.y,sn,nt)),ne.before(J),x.update(1,J,0,0,!0),bt&&x.recolor(R,bt);let pi=ze(Ze,J,.025,1,_e);if(ft!==ce&&He==="about"){ce=ft;let qn=w;S(ft).then(Ln=>{qn!==w||ft!==ce||(ne.set(ft,Ln),Xe=performance.now(),ie())}).catch(console.error)}if(b.compose(f,d,y,Zt<.94),Zt>.025){let qn=Xt?Math.min(ve.width,ht-ve.left):ve.width;F(f,{...ve,width:qn},u.scrollTop,nt)}u.style.setProperty("--feed",nt),u.style.setProperty("--advance",-u.scrollTop%22+"px"),window.landCabinet(),(Me||nt<1||_e.arrive<1||pi||J<te)&&ie()}function ae(J){if(!X||p.matches)return J();Me||(Me={done:J,time:performance.now(),start:Number(u.style.getPropertyValue("--feed"))}),ie()}async function Te(){if(re=-1,++ut,clearTimeout(Ge),Me=null,Xe=-1e3,!a()||!Q||me)return;let J=++w;X||(O=performance.now()-(P==="detail"&&a()==="files"?500:0),z={crop:2*Math.tan(d.fov*Math.PI/360),x:d.view?.enabled?-d.view.offsetX/d.aspect:0,y:d.view?.enabled?d.view.offsetY:0}),Se?.hide(),X=!0,D=null,$e.stop(),ne.finishChange(),x.stop(),cancelAnimationFrame(H),H=0;let _e=await S(o());J!==w||!a()||(R=o(),ce=R,x.recolor(R,r(R)),x.show(R),ne.set(R,_e),a()==="casting"&&ne.loadCasting().then(ie).catch(console.error),ie())}function U(){X&&(Me=null,L=null,++w,X=!1,cancelAnimationFrame(_),_=0,ne.endRead(),x.heightLimit.value=999)}function oe(J){if(J===5)return i.download();if(J===4)return i.navigate(de>.5?"gallery":"front");if(J===2)return i.navigate("color");if(J===1||J===3)if(a()==="files"){let _e=[0,1,2,2.71,3.43,3.69,4,5,6,7],ve=i.feed.step;i.feed.seek(J===1?_e.findLast(He=>He<ve-.02)??0:_e.find(He=>He>ve+.02)??7)}else u.scrollBy({top:(J===1?-1:1)*u.clientHeight*.65,behavior:p.matches?"instant":"smooth"})}h.addEventListener("wheel",J=>{!X||J.ctrlKey||(J.preventDefault(),u.scrollTop+=J.deltaY*(J.deltaMode===1?18:1))},{passive:!1});let L;h.addEventListener("pointerdown",J=>{if(!X||J.button!==0)return;let _e=x.keys.slice(1).map(He=>[He.id,He.hit,He.id===2?.31:.22,.2]),ve=i.feed.view.amount>=.82?0:tt(_e,J.clientX,J.clientY);L={id:ve,y:J.clientY,top:u.scrollTop},h.setPointerCapture(J.pointerId),ve&&x.keys[ve]&&(x.keys[ve].pressed=performance.now(),te=performance.now()+350,ie())}),h.addEventListener("pointermove",J=>{if(!X||!L)return;let _e=L.y-J.clientY;Math.abs(_e)>5&&(L.id=0,u.scrollTop=L.top+_e)}),h.addEventListener("pointerup",()=>{let J=L?.id;L=null,X&&J&&(s.click(),oe(J))}),h.addEventListener("pointercancel",()=>L=null);function K(){if(X)return ie();if(!(me||a())){if(P==="gallery"){$e.wake();return}Q&&!H&&(H=requestAnimationFrame(le))}}function le(J){if(H=0,P!=="detail"||a()||me||X)return;!Re&&!Fe&&se&&de===1&&!document.hidden?(Be=J-se>38?Be+1:0,(Be>=4||Be>=2&&J-se>110)&&Pe!=="ultra"&&(b.reduceSamples(),Re=!0)):Be=0;let _e=pe((J-$)/1e3,.001,.14);$=J;let ve=p.matches?1:he(J-we,0,460),He=ee<1&&B>=1||ee>2&&B<=2||ee>=.54&&ee<1&&B<.54||ee<=3.05&&ee>2.73&&B>3.05,Ze=D?38:He?5.6:ee>1.92&&ee<3.1?5:ee>=3?6.4:11,ft=ee;ee=p.matches||Math.abs(B-ee)<.001?B:ye(ee,B,1-Math.exp(-Ze*_e)),(Math.floor(ft)!==Math.floor(ee)||[3.43,3.685,3.94].some(Vt=>ft<Vt!=ee<Vt))&&s.click(),Ee&&ee>=1&&(ee=B=Ee,Ee=0),i.report(ee);let bt=d.aspect,nt=he(ee,6.1,7);b.update(d,1,1,K,1,0,ye(so(bt),gc(bt,nt),ve),ve*(.012+.046*nt)),ne.before(J),x.update(1,J,0,0,!0);let ht=Ee&&ee<1?ze(Ee,J,_e,ve,null,he(ee,.54,1)):ze(ee,J,_e,ve);if(Ae&&xe.shot)try{Se??=gd(f,y,d,b),Se.paint(xe.shot)}catch(Vt){console.warn("Printer cache unavailable",Vt),Fe=!0,Re=!1,Ke(),ze(ee,J,_e,ve),b.compose(f,d,y)}else Se?.hide(),b.compose(f,d,y);window.landCabinet();let mt=Ae&&xe.shot?"cached":"live";h.dataset.printer!==mt&&(h.dataset.printer=mt),se=de===1&&(ee!==B||ht)?J:0,(ee!==B||ve<1||ht||J<te)&&K()}function ue(J){P==="gallery"&&$e.exchange(J)}function ge(J){B=pe(J,0,7),K()}function Ne(J){if(a()||me||!Q)return;Ee&&(B=ee=Ee,Ee=0);let _e=x.keys[J];if(_e&&(_e.pressed=performance.now(),te=_e.pressed+320,K()),s.click(),J===90)return i.clearPhoto();if(J===9)return i.upload();if(J===5||J===6)return i.download();if(J===7)return i.navigate("about");if(P==="gallery"){if(J===4)return i.navigate("front");if(J===2)return i.openFrame();(J===1||J===3)&&ue((o()+(J===1?-1:1)+15)%15);return}if(de>.5){if(J===4)return ke.set(R,Math.max(1,ee)),i.navigate("gallery");if(J>=30&&J<34)return ge(xe.seekSpool(J,ee));let ve=[1,...t[R].levels.map((He,Ze)=>1+(Ze+1)/r(R).length),2,2.17,2.71,3.06,3.43,3.69,4,5,6,7];return J===1?ge(ve.findLast(He=>He<B-.015)??0):J===3?ge(ve.find(He=>He>B+.015)??7):void 0}if(J===4)return clearTimeout(Ge),ge(1);if(J===2)return i.navigate("gallery");if(J===8)return i.addInk();if(J>=10){ne.finishChange(),ne.choose(J);return}if(J===1||J===3){let ve=((re<0?o():re)+(J===1?-1:1)+15)%15;re=ve;let He=++ut;S(ve).then(Ze=>{He!==ut||P!=="detail"||X||me||(re=-1,i.select(ve),R=ve,x.show(ve),ne.set(ve,Ze),p.matches||ne.nudge(J===1?-.28:.28),Ke(),K())}).catch(()=>{re=-1,i.fail()})}}i.action=Ne;async function be(J){let _e=performance.now();for(;I===J;){let ve=await new Promise(requestAnimationFrame);if(I!==J)return;let He=1-he(ve-_e,0,340),Ze=d.aspect,ft=he(ee,6.1,7);if(b.update(d,1,1,K,1,0,ye(so(Ze),gc(Ze,ft),He),He*(.012+.046*ft)),ne.before(ve),x.update(1,ve,0,0,!0),ze(ee,ve,.016,He,null,he(ee,.54,1)*He),b.compose(f,d,y),!He)break}}async function je(J,_e,ve){Ee=0,re=-1,++ut,clearTimeout(Ge),U(),Ke();let He=++I;cancelAnimationFrame(H),H=0,D=null,me=!0,ne.finishChange(),x.stop(),$e.stop(),x.heightLimit.value=999;try{let Ze=!P&&J==="gallery"&&!a()&&!i.overview(),ft=Ze?null:await S(_e);if(He!==I||P==="detail"&&ve==="detail"&&J==="gallery"&&_e===R&&!p.matches&&(await be(He),He!==I)||(Le(),G(),R=_e,t.forEach((bt,nt)=>x.recolor(nt,r(nt))),Ze||x.show(_e),x.tint(0),x.disc.visible=!Ze,ne.gallery(),J==="detail"&&P==="gallery"&&ve==="gallery"&&($e.start(_e,!0,!0),await $e.leave(),He!==I)))return;if(P=J,Q=!0,me=!1,P==="gallery"){if(!Ze&&(await $e.load(_e),He!==I))return;ne.gallery(),i.restoreCaption(),$e.start(_e,ve!=="detail",!ve||ve==="gallery"),a()&&Te(),i.overview()&&$e.arrange(!0,_e);let bt=t.map((ht,mt)=>(_e+(mt%2?(mt+1)/2:-mt/2)+15)%15);{let ht=[_e,(_e+1)%15,(_e+2)%15,(_e+3)%15,(_e+5)%15,(_e+6)%15];bt.splice(0,15,...new Set([...ht,...bt]))}async function nt(){for(;bt.length&&He===I;){let ht=bt.shift();try{await $e.load(ht)}catch(mt){if(Ze&&ht===_e&&He===I)throw mt}}}await Promise.all([nt(),nt(),nt()]);return}B=i.position(),ve==="gallery"&&B===1&&(Ee=ke.get(_e)||0),ee=ve==="gallery"&&B===1&&!p.matches?0:B,ne.set(_e,ft),$=performance.now(),we=$,await ne.backing,He===I&&(a()?Te():K())}catch(Ze){console.error(Ze),i.fail()}}function rt(){let J=X;if(U(),J&&P==="detail"&&l()==="detail"&&R===o()){t.forEach((_e,ve)=>x.recolor(ve,r(ve))),ee=B=i.position(),$=performance.now(),we=$-500,S(R).then(_e=>{!X&&P==="detail"&&(ne.set(R,_e),K())});return}if(J){je(l(),o(),"");return}t.forEach((_e,ve)=>x.recolor(ve,r(ve))),x.translate(i.lang()),K()}h.onpointerleave=()=>ne.hover(-1),h.onpointerdown=J=>{if(ne.hover(-1),D||J.button!==0||P!=="detail"||a()||me)return;Ee&&(B=ee=Ee,Ee=0);let _e=x.keys.slice(1).map(He=>[He.id,He.hit,.207,.191]),ve=Qe?.id===J.pointerId?30+Qe.n:tt([..._e,...ne.hitList()],J.clientX,J.clientY);D={pointer:J.pointerId,x:J.clientX,y:J.clientY,id:ve,crop:i.crop(),start:ee,spin:ne.choice,angle:ne.angle},h.setPointerCapture(J.pointerId),B=ee,x.keys[ve]&&ve&&(x.keys[ve].held=!0,K())},h.onpointermove=J=>{let _e=D;if(!_e&&J.pointerType==="mouse"&&P==="detail"&&!me&&!X){let Ze=tt(ne.hitList(),J.clientX,J.clientY);h.style.cursor=Ze?"pointer":"grab",ne.hover(Ze>=100?Ze-100:-1)}if(!_e||J.pointerId!==_e.pointer)return;let ve=J.clientX-_e.x,He=_e.y-J.clientY;!_e.axis&&Math.hypot(ve,He)>6&&(_e.axis=Math.abs(ve)>Math.abs(He)?"x":"y"),_e.axis&&(x.keys[_e.id]&&(x.keys[_e.id].held=!1),_e.axis==="y"?ge(_e.start+He/pe(innerHeight*.29,128,270)):ne.drawer&&_e.id>=100?ne.spin(_e.spin-ve/Math.min(102,innerWidth*.14)):ne.turn(_e.angle+ve*.009))};function Z(J){if(!D||J.pointerId!==D.pointer)return;let _e=D;if(D=null,x.keys[_e.id]&&(x.keys[_e.id].held=!1),_e.axis==="y"&&_e.id>=100&&_e.y-J.clientY<-54&&ee<.55){i.navigate("gallery");return}!_e.axis&&J.type==="pointerup"&&(_e.id?Ne(_e.id):ee<.54&&i.navigate("gallery")),_e.axis==="x"&&(ne.spin(Math.round(ne.choice)),ne.turn(0)),_e.axis==="y"&&(B<1||Math.abs(Math.round(B)-B)<.065)&&ge(Math.round(B)),K()}h.onpointerup=h.onpointercancel=h.onlostpointercapture=Z;let Ge;return h.addEventListener("wheel",J=>{if(!(J.ctrlKey||a()||P!=="detail")){if(Ee&&(B=ee=Ee,Ee=0),J.preventDefault(),ne.hover(-1),ne.drawer&&Math.abs(J.deltaX)>Math.abs(J.deltaY)){ne.spin(ne.choice+J.deltaX/92);return}ge(B+pe(J.deltaY*(J.deltaMode===1?17:J.deltaMode===2?innerHeight:1)/pe(innerHeight*.57,320,610),-.32,.32)),clearTimeout(Ge),B<1&&(Ge=setTimeout(()=>{!D&&!X&&P==="detail"&&B<1&&ge(Math.round(B))},155))}},{passive:!1}),window.addEventListener("resize",()=>{Ke(),G(),K()}),h.addEventListener("webglcontextlost",i.fail),l()==="gallery"&&!a()&&!i.overview()?S(R).catch(()=>{}):(await S(R),x.show(R)),G(),{refreshInks:ne.refreshInks,read:Te,retractPaper:ae,refreshPaper:ie,isReading:()=>X,place:je,action:Ne,resume:rt,arrange:$e.arrange,get columns(){return $e.columns},resetView(){B=ee=0,ne.turn(0),K()},translate:x.translate,paint:ie,light(J){b.invalidate?.(),C.color.set(J),K()},photos(J){b.invalidate?.(),E.forEach((_e,ve)=>{_e.image=J[ve],_e.needsUpdate=!0}),K()}}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
