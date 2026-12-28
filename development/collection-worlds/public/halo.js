(()=>{var ju=0,hh=1,Qu=2;var jo=1,ef=2,$r=3,ks=0,jn=1,ti=2,cr=0,Kr=1,gi=2,uh=3,fh=4,tf=5;var hr=100,nf=101,sf=102,rf=103,of=104,af=200,lf=201,cf=202,hf=203,dh=204,ph=205,uf=206,ff=207,df=208,pf=209,mf=210,gf=211,xf=212,_f=213,vf=214,Ya=0,Za=1,Ja=2,Nr=3,$a=4,Ka=5,ja=6,Qa=7,mh=0,yf=1,Mf=2,ji=0,gh=1,xh=2,_h=3,vh=4,yh=5,Mh=6,Sh=7;var bh=300,ur=301,jr=302,Gs=303,Cl=304,el=1e3,Zi=1001,tl=1002,Fn=1003,Sf=1004;var Qo=1005;var $n=1006,Rl=1007;var xi=1008;var ni=1009,wh=1010,Th=1011,Qr=1012,Pl=1013,zi=1014,ki=1015,_i=1016,Il=1017,Ll=1018,fr=1020,Ah=35902,Eh=35899,Ch=1021,Rh=1022,vi=1023,fs=1026,gs=1027,Ph=1028,Dl=1029,Vs=1030,Nl=1031;var Ul=1033,ea=33776,ta=33777,na=33778,ia=33779,Fl=35840,Ol=35841,Bl=35842,zl=35843,kl=36196,Gl=37492,Vl=37496,Hl=37488,Wl=37489,sa=37490,Xl=37491,ql=37808,Yl=37809,Zl=37810,Jl=37811,$l=37812,Kl=37813,jl=37814,Ql=37815,ec=37816,tc=37817,nc=37818,ic=37819,sc=37820,rc=37821,oc=36492,ac=36494,lc=36495,cc=36283,hc=36284,ra=36285,uc=36286;var To=2300,nl=2301,Wa=2302,jc=2303,Qc=2400,eh=2401,th=2402;var bf=3200;var fc=0,wf=1,xs="",Jt="srgb",Ao="srgb-linear",Eo="linear",Vt="srgb";var Xa=7680;var Tf=519,Af=512,Ef=513,Cf=514,Ih=515,Rf=516,Pf=517,Lh=518,Dh=519,Nh=35044,oa=35048;var Uh="300 es",wi=2e3,Ur=2001;function sp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function rp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function If(){let i=Fr("canvas");return i.style.display="block",i}var pu={},Or=null;function Co(...i){let e="THREE."+i.shift();Or?Or("log",e,...i):console.log(e,...i)}function Lf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function lt(...i){i=Lf(i);let e="THREE."+i.shift();if(Or)Or("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function pt(...i){i=Lf(i);let e="THREE."+i.shift();if(Or)Or("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function er(...i){let e=i.join(" ");e in pu||(pu[e]=!0,lt(...i))}function Df(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Nf={[Ya]:Ya,[Ja]:ja,[$a]:$a,[Nr]:Ka,[Za]:Za,[ja]:Ja,[Qa]:Qa,[Ka]:Nr},$i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mu=1234567,Mo=Math.PI/180,Br=180/Math.PI;function _s(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vn[i&255]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[t&63|128]+Vn[t>>8&255]+"-"+Vn[t>>16&255]+Vn[t>>24&255]+Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]).toLowerCase()}function Tt(i,e,t){return Math.max(e,Math.min(t,i))}function Fh(i,e){return(i%e+e)%e}function op(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function ap(i,e,t){return i!==e?(t-i)/(e-i):0}function So(i,e,t){return(1-t)*i+t*e}function lp(i,e,t,n){return So(i,e,1-Math.exp(-t*n))}function cp(i,e=1){return e-Math.abs(Fh(i,e*2)-e)}function hp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function up(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function fp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function dp(i,e){return i+Math.random()*(e-i)}function pp(i){return i*(.5-Math.random())}function mp(i){i!==void 0&&(mu=i);let e=mu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gp(i){return i*Mo}function xp(i){return i*Br}function _p(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function vp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Oh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function yp(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),d=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*f,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*h,a*c);break;default:lt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function dc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bh(i,e){if(e.constructor===Float32Array)return i;let t=dc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function zh(i,e){if(e.constructor===Float32Array)return i;let t=dc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var rn={DEG2RAD:Mo,RAD2DEG:Br,generateUUID:_s,clamp:Tt,euclideanModulo:Fh,mapLinear:op,inverseLerp:ap,lerp:So,damp:lp,pingpong:cp,smoothstep:hp,smootherstep:up,randInt:fp,randFloat:dp,randFloatSpread:pp,seededRandom:mp,degToRad:gp,radToDeg:xp,isPowerOfTwo:_p,ceilPowerOfTwo:vp,floorPowerOfTwo:Oh,setQuaternionFromProperEuler:yp,normalize:zh,denormalize:Bh},Ve=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(f!==_||l!==d||c!==p||h!==g){let m=l*d+c*p+h*g+f*_;m<0&&(d=-d,p=-p,g=-g,_=-_,m=-m);let u=1-a;if(m<.9995){let y=Math.acos(m),S=Math.sin(y);u=Math.sin(u*y)/S,a=Math.sin(a*y)/S,l=l*u+d*a,c=c*u+p*a,h=h*u+g*a,f=f*u+_*a}else{l=l*u+d*a,c=c*u+p*a,h=h*u+g*a,f=f*u+_*a;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*f+l*p-c*d,e[t+1]=l*g+h*d+c*f-a*p,e[t+2]=c*g+h*p+a*d-l*f,e[t+3]=h*g-a*f-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f-d*p*g;break;case"YXZ":this._x=d*h*f+c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f+d*p*g;break;case"ZXY":this._x=d*h*f-c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f-d*p*g;break;case"ZYX":this._x=d*h*f-c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f+d*p*g;break;case"YZX":this._x=d*h*f+c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f-d*p*g;break;case"XZY":this._x=d*h*f-c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f+d*p*g;break;default:lt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=n+a+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cc.copy(this).projectOnVector(e),this.sub(Cc)}reflect(e){return this.sub(Cc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cc=new W,gu=new zn,xt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],p=n[5],g=n[8],_=s[0],m=s[3],u=s[6],y=s[1],S=s[4],v=s[7],C=s[2],A=s[5],x=s[8];return r[0]=o*_+a*y+l*C,r[3]=o*m+a*S+l*A,r[6]=o*u+a*v+l*x,r[1]=c*_+h*y+f*C,r[4]=c*m+h*S+f*A,r[7]=c*u+h*v+f*x,r[2]=d*_+p*y+g*C,r[5]=d*m+p*S+g*A,r[8]=d*u+p*v+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,d=a*l-h*r,p=c*r-o*l,g=t*f+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=f*_,e[1]=(s*c-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return er("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rc.makeScale(e,t)),this}rotate(e){return er("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rc.makeRotation(-e)),this}translate(e,t){return er("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rc=new xt,xu=new xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_u=new xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mp(){let i={enabled:!0,workingColorSpace:Ao,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Vt&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Vt&&(s.r=Dr(s.r),s.g=Dr(s.g),s.b=Dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xs?Eo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ao]:{primaries:e,whitePoint:n,transfer:Eo,toXYZ:xu,fromXYZ:_u,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:n,transfer:Vt,toXYZ:xu,fromXYZ:_u,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),i}var Dt=Mp();function us(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vr,il=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vr===void 0&&(vr=Fr("canvas")),vr.width=e.width,vr.height=e.height;let s=vr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=vr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=us(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(us(t[n]/255)*255):t[n]=us(t[n]);return{data:t,width:e.width,height:e.height}}else return lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sp=0,zr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=_s(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Pc(s[o].image)):r.push(Pc(s[o]))}else r=Pc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Pc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?il.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(lt("Texture: Unable to serialize Texture."),{})}var bp=0,Ic=new W,Wn=class i extends $i{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Zi,s=Zi,r=$n,o=xi,a=vi,l=ni,c=i.DEFAULT_ANISOTROPY,h=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=_s(),this.name="",this.source=new zr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ic).x}get height(){return this.source.getSize(Ic).y}get depth(){return this.source.getSize(Ic).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){lt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){lt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case el:e.x=e.x-Math.floor(e.x);break;case Zi:e.x=e.x<0?0:1;break;case tl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case el:e.y=e.y-Math.floor(e.y);break;case Zi:e.y=e.y<0?0:1;break;case tl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=bh;Wn.DEFAULT_ANISOTROPY=1;var qt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],u=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,v=(p+1)/2,C=(u+1)/2,A=(h+d)/4,x=(f+_)/4,T=(g+m)/4;return S>v&&S>C?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=A/n,r=x/n):v>C?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=A/s,r=T/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=x/r,s=T/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this.w=Tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this.w=Tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sl=class extends $i{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Wn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new zr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends sl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ro=class extends Wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var rl=class extends Wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var jt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,f,d,p,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,f,d,p,g,_,m)}set(e,t,n,s,r,o,a,l,c,h,f,d,p,g,_,m){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=d,u[3]=p,u[7]=g,u[11]=_,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/yr.setFromMatrixColumn(e,0).length(),r=1/yr.setFromMatrixColumn(e,1).length(),o=1/yr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=o*h,p=o*f,g=a*h,_=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=p+g*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,p=l*f,g=c*h,_=c*f;t[0]=d+_*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,p=l*f,g=c*h,_=c*f;t[0]=d-_*a,t[4]=-o*f,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,p=o*f,g=a*h,_=a*f;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+_,t[1]=l*f,t[5]=_*c+d,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-d*f,t[8]=g*f+p,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*f+g,t[10]=d-_*f}else if(e.order==="XZY"){let d=o*l,p=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+_,t[5]=o*h,t[9]=p*f-g,t[2]=g*f-p,t[6]=a*h,t[10]=_*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wp,e,Tp)}lookAt(e,t,n){let s=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),bs.crossVectors(n,hi),bs.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),bs.crossVectors(n,hi)),bs.normalize(),ya.crossVectors(hi,bs),s[0]=bs.x,s[4]=ya.x,s[8]=hi.x,s[1]=bs.y,s[5]=ya.y,s[9]=hi.y,s[2]=bs.z,s[6]=ya.z,s[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],p=n[13],g=n[2],_=n[6],m=n[10],u=n[14],y=n[3],S=n[7],v=n[11],C=n[15],A=s[0],x=s[4],T=s[8],P=s[12],I=s[1],R=s[5],L=s[9],q=s[13],b=s[2],F=s[6],O=s[10],k=s[14],Z=s[3],Q=s[7],X=s[11],J=s[15];return r[0]=o*A+a*I+l*b+c*Z,r[4]=o*x+a*R+l*F+c*Q,r[8]=o*T+a*L+l*O+c*X,r[12]=o*P+a*q+l*k+c*J,r[1]=h*A+f*I+d*b+p*Z,r[5]=h*x+f*R+d*F+p*Q,r[9]=h*T+f*L+d*O+p*X,r[13]=h*P+f*q+d*k+p*J,r[2]=g*A+_*I+m*b+u*Z,r[6]=g*x+_*R+m*F+u*Q,r[10]=g*T+_*L+m*O+u*X,r[14]=g*P+_*q+m*k+u*J,r[3]=y*A+S*I+v*b+C*Z,r[7]=y*x+S*R+v*F+C*Q,r[11]=y*T+S*L+v*O+C*X,r[15]=y*P+S*q+v*k+C*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],p=e[14],g=e[3],_=e[7],m=e[11],u=e[15],y=l*p-c*d,S=a*p-c*f,v=a*d-l*f,C=o*p-c*h,A=o*d-l*h,x=o*f-a*h;return t*(_*y-m*S+u*v)-n*(g*y-m*C+u*A)+s*(g*S-_*C+u*x)-r*(g*v-_*A+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],p=e[11],g=e[12],_=e[13],m=e[14],u=e[15],y=t*a-n*o,S=t*l-s*o,v=t*c-r*o,C=n*l-s*a,A=n*c-r*a,x=s*c-r*l,T=h*_-f*g,P=h*m-d*g,I=h*u-p*g,R=f*m-d*_,L=f*u-p*_,q=d*u-p*m,b=y*q-S*L+v*R+C*I-A*P+x*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/b;return e[0]=(a*q-l*L+c*R)*F,e[1]=(s*L-n*q-r*R)*F,e[2]=(_*x-m*A+u*C)*F,e[3]=(d*A-f*x-p*C)*F,e[4]=(l*I-o*q-c*P)*F,e[5]=(t*q-s*I+r*P)*F,e[6]=(m*v-g*x-u*S)*F,e[7]=(h*x-d*v+p*S)*F,e[8]=(o*L-a*I+c*T)*F,e[9]=(n*I-t*L-r*T)*F,e[10]=(g*A-_*v+u*y)*F,e[11]=(f*v-h*A-p*y)*F,e[12]=(a*P-o*R-l*T)*F,e[13]=(t*R-n*P+s*T)*F,e[14]=(_*S-g*C-m*y)*F,e[15]=(h*C-f*S+d*y)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,d=r*c,p=r*h,g=r*f,_=o*h,m=o*f,u=a*f,y=l*c,S=l*h,v=l*f,C=n.x,A=n.y,x=n.z;return s[0]=(1-(_+u))*C,s[1]=(p+v)*C,s[2]=(g-S)*C,s[3]=0,s[4]=(p-v)*A,s[5]=(1-(d+u))*A,s[6]=(m+y)*A,s[7]=0,s[8]=(g+S)*x,s[9]=(m-y)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=yr.set(s[0],s[1],s[2]).length(),a=yr.set(s[4],s[5],s[6]).length(),l=yr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ni.copy(this);let c=1/o,h=1/a,f=1/l;return Ni.elements[0]*=c,Ni.elements[1]*=c,Ni.elements[2]*=c,Ni.elements[4]*=h,Ni.elements[5]*=h,Ni.elements[6]*=h,Ni.elements[8]*=f,Ni.elements[9]*=f,Ni.elements[10]*=f,t.setFromRotationMatrix(Ni),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=wi,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===wi)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ur)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=wi,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===wi)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Ur)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},yr=new W,Ni=new jt,wp=new W(0,0,0),Tp=new W(1,1,1),bs=new W,ya=new W,hi=new W,vu=new jt,yu=new zn,fi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Tt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yu.setFromEuler(this),this.setFromQuaternion(yu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ap=0,Mu=new W,Mr=new zn,rs=new jt,Ma=new W,mo=new W,Ep=new W,Cp=new zn,Su=new W(1,0,0),bu=new W(0,1,0),wu=new W(0,0,1),Tu={type:"added"},Rp={type:"removed"},Sr={type:"childadded",child:null},Lc={type:"childremoved",child:null},Gn=class i extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new fi,n=new zn,s=new W(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new xt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.premultiply(Mr),this}rotateX(e){return this.rotateOnAxis(Su,e)}rotateY(e){return this.rotateOnAxis(bu,e)}rotateZ(e){return this.rotateOnAxis(wu,e)}translateOnAxis(e,t){return Mu.copy(e).applyQuaternion(this.quaternion),this.position.add(Mu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Su,e)}translateY(e){return this.translateOnAxis(bu,e)}translateZ(e){return this.translateOnAxis(wu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ma.copy(e):Ma.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(mo,Ma,this.up):rs.lookAt(Ma,mo,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),Mr.setFromRotationMatrix(rs),this.quaternion.premultiply(Mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tu),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rp),Lc.child=e,this.dispatchEvent(Lc),Lc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rs.multiply(e.parent.matrixWorld)),e.applyMatrix4(rs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tu),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,e,Ep),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,Cp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Gn.DEFAULT_UP=new W(0,1,0);Gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $t=class extends Gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pp={type:"move"},Gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),u=this._getHandJoint(c,_);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Pp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $t;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ws={h:0,s:0,l:0},Sa={h:0,s:0,l:0};function Dc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ot=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Dt.workingColorSpace){if(e=Fh(e,1),t=Tt(t,0,1),n=Tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Dc(o,r,e+1/3),this.g=Dc(o,r,e),this.b=Dc(o,r,e-1/3)}return Dt.colorSpaceToWorking(this,s),this}setStyle(e,t=Jt){function n(r){r!==void 0&&parseFloat(r)<1&&lt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:lt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);lt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let n=Uf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):lt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=us(e.r),this.g=us(e.g),this.b=us(e.b),this}copyLinearToSRGB(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return Dt.workingToColorSpace(Hn.copy(this),e),Math.round(Tt(Hn.r*255,0,255))*65536+Math.round(Tt(Hn.g*255,0,255))*256+Math.round(Tt(Hn.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace(Hn.copy(this),t);let n=Hn.r,s=Hn.g,r=Hn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace(Hn.copy(this),t),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=Jt){Dt.workingToColorSpace(Hn.copy(this),e);let t=Hn.r,n=Hn.g,s=Hn.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ws),this.setHSL(ws.h+e,ws.s+t,ws.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ws),e.getHSL(Sa);let n=So(ws.h,Sa.h,t),s=So(ws.s,Sa.s,t),r=So(ws.l,Sa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new ot;ot.NAMES=Uf;var di=class extends Gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ui=new W,os=new W,Nc=new W,as=new W,br=new W,wr=new W,Au=new W,Uc=new W,Fc=new W,Oc=new W,Bc=new qt,zc=new qt,kc=new qt,Cs=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ui.subVectors(e,t),s.cross(Ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ui.subVectors(s,t),os.subVectors(n,t),Nc.subVectors(e,t);let o=Ui.dot(Ui),a=Ui.dot(os),l=Ui.dot(Nc),c=os.dot(os),h=os.dot(Nc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,as)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,as.x),l.addScaledVector(o,as.y),l.addScaledVector(a,as.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Bc.setScalar(0),zc.setScalar(0),kc.setScalar(0),Bc.fromBufferAttribute(e,t),zc.fromBufferAttribute(e,n),kc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Bc,r.x),o.addScaledVector(zc,r.y),o.addScaledVector(kc,r.z),o}static isFrontFacing(e,t,n,s){return Ui.subVectors(n,t),os.subVectors(e,t),Ui.cross(os).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ui.subVectors(this.c,this.b),os.subVectors(this.a,this.b),Ui.cross(os).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;br.subVectors(s,n),wr.subVectors(r,n),Uc.subVectors(e,n);let l=br.dot(Uc),c=wr.dot(Uc);if(l<=0&&c<=0)return t.copy(n);Fc.subVectors(e,s);let h=br.dot(Fc),f=wr.dot(Fc);if(h>=0&&f<=h)return t.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(br,o);Oc.subVectors(e,r);let p=br.dot(Oc),g=wr.dot(Oc);if(g>=0&&p<=g)return t.copy(r);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(wr,a);let m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return Au.subVectors(r,s),a=(f-h)/(f-h+(p-g)),t.copy(s).addScaledVector(Au,a);let u=1/(m+_+d);return o=_*u,a=d*u,t.copy(n).addScaledVector(br,o).addScaledVector(wr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rs=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Fi):Fi.fromBufferAttribute(r,o),Fi.applyMatrix4(e.matrixWorld),this.expandByPoint(Fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ba.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ba.copy(n.boundingBox)),ba.applyMatrix4(e.matrixWorld),this.union(ba)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fi),Fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(go),wa.subVectors(this.max,go),Tr.subVectors(e.a,go),Ar.subVectors(e.b,go),Er.subVectors(e.c,go),Ts.subVectors(Ar,Tr),As.subVectors(Er,Ar),$s.subVectors(Tr,Er);let t=[0,-Ts.z,Ts.y,0,-As.z,As.y,0,-$s.z,$s.y,Ts.z,0,-Ts.x,As.z,0,-As.x,$s.z,0,-$s.x,-Ts.y,Ts.x,0,-As.y,As.x,0,-$s.y,$s.x,0];return!Gc(t,Tr,Ar,Er,wa)||(t=[1,0,0,0,1,0,0,0,1],!Gc(t,Tr,Ar,Er,wa))?!1:(Ta.crossVectors(Ts,As),t=[Ta.x,Ta.y,Ta.z],Gc(t,Tr,Ar,Er,wa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ls),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ls=[new W,new W,new W,new W,new W,new W,new W,new W],Fi=new W,ba=new Rs,Tr=new W,Ar=new W,Er=new W,Ts=new W,As=new W,$s=new W,go=new W,wa=new W,Ta=new W,Ks=new W;function Gc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ks.fromArray(i,r);let a=s.x*Math.abs(Ks.x)+s.y*Math.abs(Ks.y)+s.z*Math.abs(Ks.z),l=e.dot(Ks),c=t.dot(Ks),h=n.dot(Ks);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var hs=Ip();function Ip(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Lp(i){Math.abs(i)>65504&&lt("DataUtils.toHalfFloat(): Value out of range."),i=Tt(i,-65504,65504),hs.floatView[0]=i;let e=hs.uint32View[0],t=e>>23&511;return hs.baseTable[t]+((e&8388607)>>hs.shiftTable[t])}function Dp(i){let e=i>>10;return hs.uint32View[0]=hs.mantissaTable[hs.offsetTable[e]+(i&1023)]+hs.exponentTable[e],hs.floatView[0]}var Po=class{static toHalfFloat(e){return Lp(e)}static fromHalfFloat(e){return Dp(e)}},wn=new W,Aa=new Ve,Np=0,Qt=class extends $i{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Np++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Nh,this.updateRanges=[],this.gpuType=ki,this.version=0,this._normalizationScale=e!==void 0?dc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Aa.fromBufferAttribute(this,t),Aa.applyMatrix3(e),this.setXY(t,Aa.x,Aa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix3(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Bh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):zh(e,this.array)}};var Io=class extends Qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Lo=class extends Qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var At=class extends Qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Up=new Rs,xo=new W,Vc=new W,tr=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Up.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xo.subVectors(e,this.center);let t=xo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(xo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xo.copy(e.center).add(Vc)),this.expandByPoint(xo.copy(e.center).sub(Vc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Fp=0,bi=new jt,Hc=new Gn,Cr=new W,ui=new Rs,_o=new Rs,Nn=new W,Ft=class i extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sp(e)?Lo:Io)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,t,n){return bi.makeTranslation(e,t,n),this.applyMatrix4(bi),this}scale(e,t,n){return bi.makeScale(e,t,n),this.applyMatrix4(bi),this}lookAt(e){return Hc.lookAt(e),Hc.updateMatrix(),this.applyMatrix4(Hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new At(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(Nn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(Nn),Nn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(Nn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];_o.setFromBufferAttribute(a),this.morphTargetsRelative?(Nn.addVectors(ui.min,_o.min),ui.expandByPoint(Nn),Nn.addVectors(ui.max,_o.max),ui.expandByPoint(Nn)):(ui.expandByPoint(_o.min),ui.expandByPoint(_o.max))}ui.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Nn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Nn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Nn.fromBufferAttribute(a,c),l&&(Cr.fromBufferAttribute(e,c),Nn.add(Cr)),s=Math.max(s,n.distanceToSquared(Nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Qt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new W,l[P]=new W;let h=new W,f=new W,d=new W,p=new Ve,g=new Ve,_=new Ve,m=new W,u=new W;function y(P,I,R){c[P]=c[I]=c[R]=1,h.fromBufferAttribute(n,P),f.fromBufferAttribute(n,I),d.fromBufferAttribute(n,R),p.fromBufferAttribute(r,P),g.fromBufferAttribute(r,I),_.fromBufferAttribute(r,R),f.sub(h),d.sub(h),g.sub(p),_.sub(p);let L=1/(g.x*_.y-_.x*g.y);isFinite(L)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(L),u.copy(d).multiplyScalar(g.x).addScaledVector(f,-_.x).multiplyScalar(L),a[P].add(m),a[I].add(m),a[R].add(m),l[P].add(u),l[I].add(u),l[R].add(u))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,I=S.length;P<I;++P){let R=S[P],L=R.start,q=R.count;for(let b=L,F=L+q;b<F;b+=3)y(e.getX(b+0),e.getX(b+1),e.getX(b+2))}let v=new W,C=new W,A=new W,x=new W;function T(P){A.fromBufferAttribute(s,P),x.copy(A);let I=a[P];v.copy(I),v.sub(A.multiplyScalar(A.dot(I))).normalize(),C.crossVectors(x,I);let L=C.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,L)}for(let P=0,I=n.count;P<I;++P)c[P]&&T(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new W,r=new W,o=new W,a=new W,l=new W,c=new W,h=new W,f=new W;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nn.fromBufferAttribute(e,t),Nn.normalize(),e.setXYZ(t,Nn.x,Nn.y,Nn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let u=0;u<h;u++)d[g++]=c[p++]}return new Qt(d,h,f)}if(this.index===null)return lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},nr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Nh,this.updateRanges=[],this.version=0,this.uuid=_s()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Eu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Eu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Eu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=_s()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Zn=new W,Ps=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?dc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Zn.fromBufferAttribute(this,t),Zn.applyMatrix4(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zn.fromBufferAttribute(this,t),Zn.applyNormalMatrix(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zn.fromBufferAttribute(this,t),Zn.transformDirection(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Co("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Co("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Bh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):zh(e,this.data.array)}},Wc=new W,Op=new W,Bp=new xt,Jn=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Wc.subVectors(n,t).cross(Op.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Wc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Bp.getNormalMatrix(e),s=this.coplanarPoint(Wc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},zp=0,ds=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=Kr,this.side=ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dh,this.blendDst=ph,this.blendEquation=hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xa,this.stencilZFail=Xa,this.stencilZPass=Xa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){lt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){lt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ot().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Jn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var cs=new W,Xc=new W,Ea=new W,Ca=new W,Vr=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cs.copy(this.origin).addScaledVector(this.direction,t),cs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Xc.copy(e).add(t).multiplyScalar(.5),Ea.copy(t).sub(e).normalize(),Ca.copy(this.origin).sub(Xc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ea),a=Ca.dot(this.direction),l=-Ca.dot(Ea),c=Ca.lengthSq(),h=Math.abs(1-o*o),f,d,p,g;if(h>0)if(f=o*l-a,d=o*a-l,g=r*h,f>=0)if(d>=-g)if(d<=g){let _=1/h;f*=_,d*=_,p=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Xc).addScaledVector(Ea,d),p}intersectSphere(e,t){if(e.radius<0)return null;cs.subVectors(e.center,this.origin);let n=cs.dot(this.direction),s=cs.dot(cs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,cs)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=e.x-o.x,d=e.y-o.y,p=e.z-o.z,g=t.x-o.x,_=t.y-o.y,m=t.z-o.z,u=n.x-o.x,y=n.y-o.y,S=n.z-o.z,v=Math.abs(l),C=Math.abs(c),A=Math.abs(h),x,T,P,I,R,L,q,b,F,O,k,Z;if(v>=C&&v>=A?(P=l,L=f,F=g,Z=u,l>=0?(x=c,T=h,I=d,R=p,q=_,b=m,O=y,k=S):(x=h,T=c,I=p,R=d,q=m,b=_,O=S,k=y)):C>=A?(P=c,L=d,F=_,Z=y,c>=0?(x=h,T=l,I=p,R=f,q=m,b=g,O=S,k=u):(x=l,T=h,I=f,R=p,q=g,b=m,O=u,k=S)):(P=h,L=p,F=m,Z=S,h>=0?(x=l,T=c,I=f,R=d,q=g,b=_,O=u,k=y):(x=c,T=l,I=d,R=f,q=_,b=g,O=y,k=u)),P===0)return null;let Q=x/P,X=T/P,J=1/P,fe=I-Q*L,he=R-X*L,$=q-Q*F,ge=b-X*F,be=O-Q*Z,_e=k-X*Z,ve=be*ge-_e*$,Ne=fe*_e-he*be,we=$*he-ge*fe;if(s){if(ve<0||Ne<0||we<0)return null}else if((ve<0||Ne<0||we<0)&&(ve>0||Ne>0||we>0))return null;let Ce=ve+Ne+we;if(Ce===0)return null;let Re=J*(ve*L+Ne*F+we*Z);return(Ce>0?Re<0:Re>0)?null:this.at(Re/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mn=class extends ds{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cu=new jt,js=new Vr,Ra=new tr,Ru=new W,Pa=new W,Ia=new W,La=new W,qc=new W,Da=new W,Pu=new W,Na=new W,_t=class extends Gn{constructor(e=new Ft,t=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Da.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(qc.fromBufferAttribute(f,e),o?Da.addScaledVector(qc,h):Da.addScaledVector(qc.sub(t),h))}t.add(Da)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(r),js.copy(e.ray).recast(e.near),!(Ra.containsPoint(js.origin)===!1&&(js.intersectSphere(Ra,Ru)===null||js.origin.distanceToSquared(Ru)>(e.far-e.near)**2))&&(Cu.copy(r).invert(),js.copy(e.ray).applyMatrix4(Cu),!(n.boundingBox!==null&&js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,js)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],u=o[m.materialIndex],y=Math.max(m.start,p.start),S=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,C=S;v<C;v+=3){let A=a.getX(v),x=a.getX(v+1),T=a.getX(v+2);s=Ua(this,u,e,n,c,h,f,A,x,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,u=_;m<u;m+=3){let y=a.getX(m),S=a.getX(m+1),v=a.getX(m+2);s=Ua(this,o,e,n,c,h,f,y,S,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],u=o[m.materialIndex],y=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,C=S;v<C;v+=3){let A=v,x=v+1,T=v+2;s=Ua(this,u,e,n,c,h,f,A,x,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,u=_;m<u;m+=3){let y=m,S=m+1,v=m+2;s=Ua(this,o,e,n,c,h,f,y,S,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function kp(i,e,t,n,s,r,o,a){let l;if(e.side===jn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ks,a),l===null)return null;Na.copy(a),Na.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Na);return c<t.near||c>t.far?null:{distance:c,point:Na.clone(),object:i}}function Ua(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Pa),i.getVertexPosition(l,Ia),i.getVertexPosition(c,La);let h=kp(i,e,t,n,Pa,Ia,La,Pu);if(h){let f=new W;Cs.getBarycoord(Pu,Pa,Ia,La,f),s&&(h.uv=Cs.getInterpolatedAttribute(s,a,l,c,f,new Ve)),r&&(h.uv1=Cs.getInterpolatedAttribute(r,a,l,c,f,new Ve)),o&&(h.normal=Cs.getInterpolatedAttribute(o,a,l,c,f,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new W,materialIndex:0};Cs.getNormal(Pa,Ia,La,d.normal),h.face=d,h.barycoord=f}return h}var Hr=class extends Wn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Fn,h=Fn,f,d){super(null,o,a,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qs=new tr,Gp=new Ve(.5,.5),Fa=new W,Is=class{constructor(e=new Jn,t=new Jn,n=new Jn,s=new Jn,r=new Jn,o=new Jn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],p=r[7],g=r[8],_=r[9],m=r[10],u=r[11],y=r[12],S=r[13],v=r[14],C=r[15];if(s[0].setComponents(c-o,p-h,u-g,C-y).normalize(),s[1].setComponents(c+o,p+h,u+g,C+y).normalize(),s[2].setComponents(c+a,p+f,u+_,C+S).normalize(),s[3].setComponents(c-a,p-f,u-_,C-S).normalize(),n)s[4].setComponents(l,d,m,v).normalize(),s[5].setComponents(c-l,p-d,u-m,C-v).normalize();else if(s[4].setComponents(c-l,p-d,u-m,C-v).normalize(),t===wi)s[5].setComponents(c+l,p+d,u+m,C+v).normalize();else if(t===Ur)s[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qs)}intersectsSprite(e){Qs.center.set(0,0,0);let t=Gp.distanceTo(e.center);return Qs.radius=.7071067811865476+t,Qs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Fa.x=s.normal.x>0?e.max.x:e.min.x,Fa.y=s.normal.y>0?e.max.y:e.min.y,Fa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Iu=new jt,ol=class i{constructor(){this.coordinateSystem=wi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Iu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Is),n[s].setFromProjectionMatrix(Iu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Is),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ls=class extends ds{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},al=new W,ll=new W,Lu=new jt,vo=new Vr,Oa=new tr,Yc=new W,Du=new W,cl=class extends Gn{constructor(e=new Ft,t=new Ls){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)al.fromBufferAttribute(t,s-1),ll.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=al.distanceTo(ll);e.setAttribute("lineDistance",new At(n,1))}else lt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(s),Oa.radius+=r,e.ray.intersectsSphere(Oa)===!1)return;Lu.copy(s).invert(),vo.copy(e.ray).applyMatrix4(Lu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){let u=h.getX(_),y=h.getX(_+1),S=Ba(this,e,vo,l,u,y,_);S&&t.push(S)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(p),u=Ba(this,e,vo,l,_,m,g-1);u&&t.push(u)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){let u=Ba(this,e,vo,l,_,_+1,_);u&&t.push(u)}if(this.isLineLoop){let _=Ba(this,e,vo,l,g-1,p,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ba(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(al.fromBufferAttribute(a,s),ll.fromBufferAttribute(a,r),t.distanceSqToSegment(al,ll,Yc,Du)>n)return;Yc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Yc);if(!(c<e.near||c>e.far))return{distance:c,point:Du.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Nu=new W,Uu=new W,ir=class extends cl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Nu.fromBufferAttribute(t,s),Uu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Nu.distanceTo(Uu);e.setAttribute("lineDistance",new At(n,1))}else lt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Do=class extends Wn{constructor(e=[],t=ur,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Oi=class extends Wn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ps=class extends Wn{constructor(e,t,n=zi,s,r,o,a=Fn,l=Fn,c,h=fs,f=1){if(h!==fs&&h!==gs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},No=class extends ps{constructor(e,t=zi,n=ur,s,r,o=Fn,a=Fn,l,c=fs){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Uo=class extends Wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Bi=class i extends Ft{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(f,2));function g(_,m,u,y,S,v,C,A,x,T,P){let I=v/x,R=C/T,L=v/2,q=C/2,b=A/2,F=x+1,O=T+1,k=0,Z=0,Q=new W;for(let X=0;X<O;X++){let J=X*R-q;for(let fe=0;fe<F;fe++){let he=fe*I-L;Q[_]=he*y,Q[m]=J*S,Q[u]=b,c.push(Q.x,Q.y,Q.z),Q[_]=0,Q[m]=0,Q[u]=A>0?1:-1,h.push(Q.x,Q.y,Q.z),f.push(fe/x),f.push(1-X/T),k+=1}}for(let X=0;X<T;X++)for(let J=0;J<x;J++){let fe=d+J+F*X,he=d+J+F*(X+1),$=d+(J+1)+F*(X+1),ge=d+(J+1)+F*X;l.push(fe,he,ge),l.push(he,$,ge),Z+=6}a.addGroup(p,Z,P),p+=Z,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var On=class i extends Ft{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],p=[],g=0,_=[],m=n/2,u=0;y(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new At(f,3)),this.setAttribute("normal",new At(d,3)),this.setAttribute("uv",new At(p,2));function y(){let v=new W,C=new W,A=0,x=(t-e)/n;for(let T=0;T<=r;T++){let P=[],I=T/r,R=I*(t-e)+e;for(let L=0;L<=s;L++){let q=L/s,b=q*l+a,F=Math.sin(b),O=Math.cos(b);C.x=R*F,C.y=-I*n+m,C.z=R*O,f.push(C.x,C.y,C.z),v.set(F,x,O).normalize(),d.push(v.x,v.y,v.z),p.push(q,1-I),P.push(g++)}_.push(P)}for(let T=0;T<s;T++)for(let P=0;P<r;P++){let I=_[P][T],R=_[P+1][T],L=_[P+1][T+1],q=_[P][T+1];(e>0||P!==0)&&(h.push(I,R,q),A+=3),(t>0||P!==r-1)&&(h.push(R,L,q),A+=3)}c.addGroup(u,A,0),u+=A}function S(v){let C=g,A=new Ve,x=new W,T=0,P=v===!0?e:t,I=v===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,m*I,0),d.push(0,I,0),p.push(.5,.5),g++;let R=g;for(let L=0;L<=s;L++){let b=L/s*l+a,F=Math.cos(b),O=Math.sin(b);x.x=P*O,x.y=m*I,x.z=P*F,f.push(x.x,x.y,x.z),d.push(0,I,0),A.x=F*.5+.5,A.y=O*.5*I+.5,p.push(A.x,A.y),g++}for(let L=0;L<s;L++){let q=C+L,b=R+L;v===!0?h.push(b,b+1,q):h.push(b+1,b,q),T+=3}c.addGroup(u,T,v===!0?1:2),u+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){lt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ve:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,s=[],r=[],o=[],a=new W,l=new jt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new W)}r[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Tt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Tt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Wr=class extends pi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ve){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*f+this.aX,c=d*f+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hl=class extends Wr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function kh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Fu=new W,Ou=new W,Zc=new kh,Jc=new kh,$c=new kh,Ds=class extends pi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new W){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ou.subVectors(s[0],s[1]).add(s[0]),c=Ou);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Fu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Fu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Zc.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,g,_,m),Jc.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,g,_,m),$c.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Zc.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Jc.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),$c.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Zc.calc(l),Jc.calc(l),$c.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new W().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Bu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Vp(i,e){let t=1-i;return t*t*e}function Hp(i,e){return 2*(1-i)*i*e}function Wp(i,e){return i*i*e}function bo(i,e,t,n){return Vp(i,e)+Hp(i,t)+Wp(i,n)}function Xp(i,e){let t=1-i;return t*t*t*e}function qp(i,e){let t=1-i;return 3*t*t*i*e}function Yp(i,e){return 3*(1-i)*i*i*e}function Zp(i,e){return i*i*i*e}function wo(i,e,t,n,s){return Xp(i,e)+qp(i,t)+Yp(i,n)+Zp(i,s)}var Fo=class extends pi{constructor(e=new Ve,t=new Ve,n=new Ve,s=new Ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ve){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(wo(e,s.x,r.x,o.x,a.x),wo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ul=class extends pi{constructor(e=new W,t=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new W){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(wo(e,s.x,r.x,o.x,a.x),wo(e,s.y,r.y,o.y,a.y),wo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oo=class extends pi{constructor(e=new Ve,t=new Ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xr=class extends pi{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bo=class extends pi{constructor(e=new Ve,t=new Ve,n=new Ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ve){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(bo(e,s.x,r.x,o.x),bo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zo=class extends pi{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(bo(e,s.x,r.x,o.x),bo(e,s.y,r.y,o.y),bo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends pi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ve){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Bu(a,l.x,c.x,h.x,f.x),Bu(a,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ve().fromArray(s))}return this}},fl=Object.freeze({__proto__:null,ArcCurve:hl,CatmullRomCurve3:Ds,CubicBezierCurve:Fo,CubicBezierCurve3:ul,EllipseCurve:Wr,LineCurve:Oo,LineCurve3:Xr,QuadraticBezierCurve:Bo,QuadraticBezierCurve3:zo,SplineCurve:ko}),dl=class extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new fl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Go=class extends dl{constructor(e){super(),this.type="Path",this.currentPoint=new Ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Oo(this.currentPoint.clone(),new Ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Bo(this.currentPoint.clone(),new Ve(e,t),new Ve(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Fo(this.currentPoint.clone(),new Ve(e,t),new Ve(n,s),new Ve(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ko(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Wr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ms=class extends Go{constructor(e){super(e),this.uuid=_s(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Go().fromJSON(s))}return this}};function Jp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Ff(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=em(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,f=l;for(let d=t;d<s;d+=t){let p=i[d],g=i[d+1];p<a&&(a=p),g<l&&(l=g),p>h&&(h=p),g>f&&(f=g)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Vo(r,o,t,a,l,c,0),o}function Ff(i,e,t,n,s){let r;if(s===um(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=zu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=zu(o/n|0,i[o],i[o+1],r);return r&&qr(r,r.next)&&(Wo(r),r=r.next),r}function sr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(qr(t,t.next)||pn(t.prev,t,t.next)===0)){if(Wo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Vo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&rm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Kp(i,n,s,r):$p(i)){e.push(l.i,i.i,c.i),Wo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=jp(sr(i),e),Vo(i,e,t,n,s,r,2)):o===2&&Qp(i,e,t,n,s,r):Vo(sr(i),e,t,n,s,r,1);break}}}function $p(i){let e=i.prev,t=i,n=i.next;if(pn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),d=Math.max(s,r,o),p=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=f&&g.y<=p&&yo(s,a,r,l,o,c,g.x,g.y)&&pn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Kp(i,e,t,n){let s=i.prev,r=i,o=i.next;if(pn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,d=o.y,p=Math.min(a,l,c),g=Math.min(h,f,d),_=Math.max(a,l,c),m=Math.max(h,f,d),u=nh(p,g,e,t,n),y=nh(_,m,e,t,n),S=i.prevZ,v=i.nextZ;for(;S&&S.z>=u&&v&&v.z<=y;){if(S.x>=p&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&yo(a,h,l,f,c,d,S.x,S.y)&&pn(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&yo(a,h,l,f,c,d,v.x,v.y)&&pn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=u;){if(S.x>=p&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&yo(a,h,l,f,c,d,S.x,S.y)&&pn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=y;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&yo(a,h,l,f,c,d,v.x,v.y)&&pn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function jp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!qr(n,s)&&Bf(n,t,t.next,s)&&Ho(n,s)&&Ho(s,n)&&(e.push(n.i,t.i,s.i),Wo(t),Wo(t.next),t=i=s),t=t.next}while(t!==i);return sr(t)}function Qp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&lm(o,a)){let l=zf(o,a);o=sr(o,o.next),l=sr(l,l.next),Vo(o,e,t,n,s,r,0),Vo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function em(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Ff(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(am(c))}s.sort(tm);for(let r=0;r<s.length;r++)t=nm(s[r],t);return t}function tm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function nm(i,e){let t=im(i,e);if(!t)return e;let n=zf(t,i);return sr(n,n.next),sr(t,t.next)}function im(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(qr(i,t))return t;do{if(qr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Of(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Ho(t,i)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&sm(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function sm(i,e){return pn(i.prev,i,e.prev)<0&&pn(e.next,i,i.next)<0}function rm(i,e,t,n){let s=i;do s.z===0&&(s.z=nh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,om(s)}function om(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function nh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function am(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Of(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function yo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Of(i,e,t,n,s,r,o,a)}function lm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!cm(i,e)&&(Ho(i,e)&&Ho(e,i)&&hm(i,e)&&(pn(i.prev,i,e.prev)||pn(i,e.prev,e))||qr(i,e)&&pn(i.prev,i,i.next)>0&&pn(e.prev,e,e.next)>0)}function pn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function qr(i,e){return i.x===e.x&&i.y===e.y}function Bf(i,e,t,n){let s=ka(pn(i,e,t)),r=ka(pn(i,e,n)),o=ka(pn(t,n,i)),a=ka(pn(t,n,e));return!!(s!==r&&o!==a||s===0&&za(i,t,e)||r===0&&za(i,n,e)||o===0&&za(t,i,n)||a===0&&za(t,e,n))}function za(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ka(i){return i>0?1:i<0?-1:0}function cm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Bf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ho(i,e){return pn(i.prev,i,i.next)<0?pn(i,e,i.next)>=0&&pn(i,i.prev,e)>=0:pn(i,e,i.prev)<0||pn(i,i.next,e)<0}function hm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function zf(i,e){let t=ih(i.i,i.x,i.y),n=ih(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function zu(i,e,t,n){let s=ih(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Wo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ih(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function um(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var sh=class{static triangulate(e,t,n=2){return Jp(e,t,n)}},Ji=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];ku(e),Gu(n,e);let o=e.length;t.forEach(ku);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Gu(n,t[l]);let a=sh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ku(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Gu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Xo=class i extends Ft{constructor(e=new ms([new Ve(.5,.5),new Ve(-.5,.5),new Ve(-.5,-.5),new Ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new At(s,3)),this.setAttribute("uv",new At(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,u=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:fm,S,v=!1,C,A,x,T;if(u){S=u.getSpacedPoints(h),v=!0,d=!1;let ne=u.isCatmullRomCurve3?u.closed:!1;C=u.computeFrenetFrames(h,ne),A=new W,x=new W,T=new W}d||(m=0,p=0,g=0,_=0);let P=a.extractPoints(c),I=P.shape,R=P.holes;if(!Ji.isClockWise(I)){I=I.reverse();for(let ne=0,Te=R.length;ne<Te;ne++){let Me=R[ne];Ji.isClockWise(Me)&&(R[ne]=Me.reverse())}}function q(ne){let Me=10000000000000001e-36,Oe=ne[0];for(let Le=1;Le<=ne.length;Le++){let je=Le%ne.length,qe=ne[je],Qe=qe.x-Oe.x,nt=qe.y-Oe.y,Ke=Qe*Qe+nt*nt,V=Math.max(Math.abs(qe.x),Math.abs(qe.y),Math.abs(Oe.x),Math.abs(Oe.y)),ft=Me*V*V;if(Ke<=ft){ne.splice(je,1),Le--;continue}Oe=qe}}q(I),R.forEach(q);let b=R.length,F=I;for(let ne=0;ne<b;ne++){let Te=R[ne];I=I.concat(Te)}function O(ne,Te,Me){return Te||pt("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(Te,Me)}let k=I.length;function Z(ne,Te,Me){let Oe,Le,je,qe=ne.x-Te.x,Qe=ne.y-Te.y,nt=Me.x-ne.x,Ke=Me.y-ne.y,V=qe*qe+Qe*Qe,ft=qe*Ke-Qe*nt;if(Math.abs(ft)>Number.EPSILON){let me=Math.sqrt(V),Ae=Math.sqrt(nt*nt+Ke*Ke),pe=Te.x-Qe/me,He=Te.y+qe/me,ae=Me.x-Ke/Ae,Ue=Me.y+nt/Ae,E=((ae-pe)*Ke-(Ue-He)*nt)/(qe*Ke-Qe*nt);Oe=pe+qe*E-ne.x,Le=He+Qe*E-ne.y;let M=Oe*Oe+Le*Le;if(M<=2)return new Ve(Oe,Le);je=Math.sqrt(M/2)}else{let me=!1;qe>Number.EPSILON?nt>Number.EPSILON&&(me=!0):qe<-Number.EPSILON?nt<-Number.EPSILON&&(me=!0):Math.sign(Qe)===Math.sign(Ke)&&(me=!0),me?(Oe=-Qe,Le=qe,je=Math.sqrt(V)):(Oe=qe,Le=Qe,je=Math.sqrt(V/2))}return new Ve(Oe/je,Le/je)}let Q=[];for(let ne=0,Te=F.length,Me=Te-1,Oe=ne+1;ne<Te;ne++,Me++,Oe++)Me===Te&&(Me=0),Oe===Te&&(Oe=0),Q[ne]=Z(F[ne],F[Me],F[Oe]);let X=[],J,fe=Q.concat();for(let ne=0,Te=b;ne<Te;ne++){let Me=R[ne];J=[];for(let Oe=0,Le=Me.length,je=Le-1,qe=Oe+1;Oe<Le;Oe++,je++,qe++)je===Le&&(je=0),qe===Le&&(qe=0),J[Oe]=Z(Me[Oe],Me[je],Me[qe]);X.push(J),fe=fe.concat(J)}let he;if(m===0)he=Ji.triangulateShape(F,R);else{let ne=[],Te=[];for(let Me=0;Me<m;Me++){let Oe=Me/m,Le=p*Math.cos(Oe*Math.PI/2),je=g*Math.sin(Oe*Math.PI/2)+_;for(let qe=0,Qe=F.length;qe<Qe;qe++){let nt=O(F[qe],Q[qe],je);Ne(nt.x,nt.y,-Le),Oe===0&&ne.push(nt)}for(let qe=0,Qe=b;qe<Qe;qe++){let nt=R[qe];J=X[qe];let Ke=[];for(let V=0,ft=nt.length;V<ft;V++){let me=O(nt[V],J[V],je);Ne(me.x,me.y,-Le),Oe===0&&Ke.push(me)}Oe===0&&Te.push(Ke)}}he=Ji.triangulateShape(ne,Te)}let $=he.length,ge=g+_;for(let ne=0;ne<k;ne++){let Te=d?O(I[ne],fe[ne],ge):I[ne];v?(x.copy(C.normals[0]).multiplyScalar(Te.x),A.copy(C.binormals[0]).multiplyScalar(Te.y),T.copy(S[0]).add(x).add(A),Ne(T.x,T.y,T.z)):Ne(Te.x,Te.y,0)}for(let ne=1;ne<=h;ne++)for(let Te=0;Te<k;Te++){let Me=d?O(I[Te],fe[Te],ge):I[Te];v?(x.copy(C.normals[ne]).multiplyScalar(Me.x),A.copy(C.binormals[ne]).multiplyScalar(Me.y),T.copy(S[ne]).add(x).add(A),Ne(T.x,T.y,T.z)):Ne(Me.x,Me.y,f/h*ne)}for(let ne=m-1;ne>=0;ne--){let Te=ne/m,Me=p*Math.cos(Te*Math.PI/2),Oe=g*Math.sin(Te*Math.PI/2)+_;for(let Le=0,je=F.length;Le<je;Le++){let qe=O(F[Le],Q[Le],Oe);Ne(qe.x,qe.y,f+Me)}for(let Le=0,je=R.length;Le<je;Le++){let qe=R[Le];J=X[Le];for(let Qe=0,nt=qe.length;Qe<nt;Qe++){let Ke=O(qe[Qe],J[Qe],Oe);v?Ne(Ke.x,Ke.y+S[h-1].y,S[h-1].x+Me):Ne(Ke.x,Ke.y,f+Me)}}}be(),_e();function be(){let ne=s.length/3;if(d){let Te=0,Me=k*Te;for(let Oe=0;Oe<$;Oe++){let Le=he[Oe];we(Le[2]+Me,Le[1]+Me,Le[0]+Me)}Te=h+m*2,Me=k*Te;for(let Oe=0;Oe<$;Oe++){let Le=he[Oe];we(Le[0]+Me,Le[1]+Me,Le[2]+Me)}}else{for(let Te=0;Te<$;Te++){let Me=he[Te];we(Me[2],Me[1],Me[0])}for(let Te=0;Te<$;Te++){let Me=he[Te];we(Me[0]+k*h,Me[1]+k*h,Me[2]+k*h)}}n.addGroup(ne,s.length/3-ne,0)}function _e(){let ne=s.length/3,Te=0;ve(F,Te),Te+=F.length;for(let Me=0,Oe=R.length;Me<Oe;Me++){let Le=R[Me];ve(Le,Te),Te+=Le.length}n.addGroup(ne,s.length/3-ne,1)}function ve(ne,Te){let Me=ne.length;for(;--Me>=0;){let Oe=Me,Le=Me-1;Le<0&&(Le=ne.length-1);for(let je=0,qe=h+m*2;je<qe;je++){let Qe=k*je,nt=k*(je+1),Ke=Te+Oe+Qe,V=Te+Le+Qe,ft=Te+Le+nt,me=Te+Oe+nt;Ce(Ke,V,ft,me)}}}function Ne(ne,Te,Me){l.push(ne),l.push(Te),l.push(Me)}function we(ne,Te,Me){Re(ne),Re(Te),Re(Me);let Oe=s.length/3,Le=y.generateTopUV(n,s,Oe-3,Oe-2,Oe-1);We(Le[0]),We(Le[1]),We(Le[2])}function Ce(ne,Te,Me,Oe){Re(ne),Re(Te),Re(Oe),Re(Te),Re(Me),Re(Oe);let Le=s.length/3,je=y.generateSideWallUV(n,s,Le-6,Le-3,Le-2,Le-1);We(je[0]),We(je[1]),We(je[3]),We(je[1]),We(je[2]),We(je[3])}function Re(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function We(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return dm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new fl[s.type]().fromJSON(s)),new i(n,e.options)}},fm={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ve(r,o),new Ve(a,l),new Ve(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],d=e[s*3],p=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],u=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ve(o,1-l),new Ve(c,1-f),new Ve(d,1-g),new Ve(_,1-u)]:[new Ve(a,1-l),new Ve(h,1-f),new Ve(p,1-g),new Ve(m,1-u)]}};function dm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ki=class i extends Ft{constructor(e=[new Ve(0,-.5),new Ve(.5,0),new Ve(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Tt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,f=new W,d=new Ve,p=new W,g=new W,_=new W,m=0,u=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,u=e[y+1].y-e[y].y,p.x=u*1,p.y=-m,p.z=u*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=e[y+1].x-e[y].x,u=e[y+1].y-e[y].y,p.x=u*1,p.y=-m,p.z=u*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(g)}for(let y=0;y<=t;y++){let S=n+y*h*s,v=Math.sin(S),C=Math.cos(S);for(let A=0;A<=e.length-1;A++){f.x=e[A].x*v,f.y=e[A].y,f.z=e[A].x*C,o.push(f.x,f.y,f.z),d.x=y/t,d.y=A/(e.length-1),a.push(d.x,d.y);let x=l[3*A+0]*v,T=l[3*A+1],P=l[3*A+0]*C;c.push(x,T,P)}}for(let y=0;y<t;y++)for(let S=0;S<e.length-1;S++){let v=S+y*e.length,C=v,A=v+e.length,x=v+e.length+1,T=v+1;r.push(C,A,T),r.push(x,T,A)}this.setIndex(r),this.setAttribute("position",new At(o,3)),this.setAttribute("uv",new At(a,2)),this.setAttribute("normal",new At(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Tn=class i extends Ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=e/a,d=t/l,p=[],g=[],_=[],m=[];for(let u=0;u<h;u++){let y=u*d-o;for(let S=0;S<c;S++){let v=S*f-r;g.push(v,-y,0),_.push(0,0,1),m.push(S/a),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let y=0;y<a;y++){let S=y+c*u,v=y+c*(u+1),C=y+1+c*(u+1),A=y+1+c*u;p.push(S,v,A),p.push(v,C,A)}this.setIndex(p),this.setAttribute("position",new At(g,3)),this.setAttribute("normal",new At(_,3)),this.setAttribute("uv",new At(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var qo=class i extends Ft{constructor(e=new ms([new Ve(0,.5),new Ve(-.5,-.5),new Ve(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new At(s,3)),this.setAttribute("normal",new At(r,3)),this.setAttribute("uv",new At(o,2));function c(h){let f=s.length/3,d=h.extractPoints(t),p=d.shape,g=d.holes;Ji.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,u=g.length;m<u;m++){let y=g[m];Ji.isClockWise(y)===!0&&(g[m]=y.reverse())}let _=Ji.triangulateShape(p,g);for(let m=0,u=g.length;m<u;m++){let y=g[m];p=p.concat(y)}for(let m=0,u=p.length;m<u;m++){let y=p[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,u=_.length;m<u;m++){let y=_[m],S=y[0]+f,v=y[1]+f,C=y[2]+f;n.push(S,v,C),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return pm(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function pm(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Yo=class i extends Ft{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new W,d=new W,p=[],g=[],_=[],m=[];for(let u=0;u<=n;u++){let y=[],S=u/n,v=o+S*a,C=e*Math.cos(v),A=Math.sqrt(e*e-C*C),x=0;u===0&&o===0?x=.5/t:u===n&&l===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let P=T/t,I=s+P*r;f.x=-A*Math.cos(I),f.y=C,f.z=A*Math.sin(I),g.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),m.push(P+x,1-S),y.push(c++)}h.push(y)}for(let u=0;u<n;u++)for(let y=0;y<t;y++){let S=h[u][y+1],v=h[u][y],C=h[u+1][y],A=h[u+1][y+1];(u!==0||o>0)&&p.push(S,v,A),(u!==n-1||l<Math.PI)&&p.push(v,C,A)}this.setIndex(p),this.setAttribute("position",new At(g,3)),this.setAttribute("normal",new At(_,3)),this.setAttribute("uv",new At(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Kn=class i extends Ft{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=new W,p=new W,g=new W;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let u=0;u<=s;u++){let y=u/s*r;p.x=(e+t*Math.cos(m))*Math.cos(y),p.y=(e+t*Math.cos(m))*Math.sin(y),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),g.subVectors(p,d).normalize(),h.push(g.x,g.y,g.z),f.push(u/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let u=(s+1)*_+m-1,y=(s+1)*(_-1)+m-1,S=(s+1)*(_-1)+m,v=(s+1)*_+m;l.push(u,y,v),l.push(y,S,v)}this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var rr=class i extends Ft{constructor(e=new zo(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new W,l=new W,c=new Ve,h=new W,f=[],d=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new At(f,3)),this.setAttribute("normal",new At(d,3)),this.setAttribute("uv",new At(p,2));function _(){for(let S=0;S<t;S++)m(S);m(r===!1?t:0),y(),u()}function m(S){h=e.getPointAt(S/t,h);let v=o.normals[S],C=o.binormals[S];for(let A=0;A<=s;A++){let x=A/s*Math.PI*2,T=Math.sin(x),P=-Math.cos(x);l.x=P*v.x+T*C.x,l.y=P*v.y+T*C.y,l.z=P*v.z+T*C.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function u(){for(let S=1;S<=t;S++)for(let v=1;v<=s;v++){let C=(s+1)*(S-1)+(v-1),A=(s+1)*S+(v-1),x=(s+1)*S+v,T=(s+1)*(S-1)+v;g.push(C,A,T),g.push(A,x,T)}}function y(){for(let S=0;S<=t;S++)for(let v=0;v<=s;v++)c.x=S/t,c.y=v/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new fl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function dr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Vu(s))s.isRenderTargetTexture?(lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Vu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Xn(i){let e={};for(let t=0;t<i.length;t++){let n=dr(i[t]);for(let s in n)e[s]=n[s]}return e}function Vu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function mm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Gh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}var kf={clone:dr,merge:Xn},gm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends ds{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gm,this.fragmentShader=xm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=dr(e.uniforms),this.uniformsGroups=mm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ot().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new qt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new xt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new jt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},pl=class extends mn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},en=class extends ds{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fc,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ns=class extends en{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ve(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return er('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){er('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ml=class extends ds{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gl=class extends ds{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Rr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ga(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Us=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xl=class extends Us{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qc,endingEnd:Qc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case eh:r=e,a=2*t-n;break;case th:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case eh:o=e,l=2*n-t;break;case th:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,u=-d*m+2*d*_-d*g,y=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,S=(-1-p)*m+(1.5+p)*_+.5*g,v=p*m-p*_;for(let C=0;C!==a;++C)r[C]=u*o[h+C]+y*o[c+C]+S*o[l+C]+v*o[f+C];return r}},_l=class extends Us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},vl=class extends Us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},yl=class extends Us{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-t)/(s-t),_=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*g;return r}let d=a*2,p=e-1;for(let g=0;g!==a;++g){let _=o[c+g],m=o[l+g],u=p*d+g*2,y=f[u],S=f[u+1],v=e*d+g*2,C=h[v],A=h[v+1],x=vm(n,t,y,C,s);r[g]=Gf(x,_,S,A,m)}return r}};function Gf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function _m(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function vm(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Gf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=_m(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var mi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Rr(t,this.TimeBufferType),this.values=Rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Rr(e.times,Array),values:Rr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ga(e.settings)&&(n.settings={inTangents:Rr(e.settings.inTangents,Array),outTangents:Rr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case To:t=this.InterpolantFactoryMethodDiscrete;break;case nl:t=this.InterpolantFactoryMethodLinear;break;case Wa:t=this.InterpolantFactoryMethodSmooth;break;case jc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return lt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return To;case this.InterpolantFactoryMethodLinear:return nl;case this.InterpolantFactoryMethodSmooth:return Wa;case this.InterpolantFactoryMethodBezier:return jc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ga(this.settings)&&(Hu(this.settings.inTangents,e),Hu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ga(this.settings)&&(Wu(this.settings.inTangents,e),Wu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(pt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(pt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){pt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){pt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&rp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){pt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,d=f-n,p=f+n;for(let g=0;g!==n;++g){let _=t[f+g];if(_!==t[d+g]||_!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[f+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ga(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Hu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Wu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}mi.prototype.ValueTypeName="";mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=nl;var Fs=class extends mi{constructor(e,t,n){super(e,t,n)}};Fs.prototype.ValueTypeName="bool";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=To;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}};Ml.prototype.ValueTypeName="color";var Sl=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}};Sl.prototype.ValueTypeName="number";var bl=class extends Us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)zn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Zo=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new bl(this.times,this.values,this.getValueSize(),e)}};Zo.prototype.ValueTypeName="quaternion";Zo.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends mi{constructor(e,t,n){super(e,t,n)}};Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=To;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}};wl.prototype.ValueTypeName="vector";var qa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Xu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Xu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Xu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Tl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vf=new Tl,Yr=class{constructor(e){this.manager=e!==void 0?e:Vf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Yr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pr=new WeakMap,Al=class extends Yr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=qa.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=Pr.get(o);f===void 0&&(f=[],Pr.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=Fr("img");function l(){h(),t&&t(this);let f=Pr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onLoad&&p.onLoad(this)}Pr.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),qa.remove(`image:${e}`);let d=Pr.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(f)}Pr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),qa.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Bs=class extends Yr{constructor(e){super(e)}load(e,t,n,s){let r=new Wn,o=new Al(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Zr=class extends Gn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},or=class extends Zr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Kc=new jt,qu=new W,Yu=new W,Jo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Is,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;qu.setFromMatrixPosition(e.matrixWorld),t.position.copy(qu),Yu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Kc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Kc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ur||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Kc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Va=new W,Ha=new zn,Yi=new W,ar=class extends Gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Va,Ha,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Ha,Yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Va,Ha,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Ha,Yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Es=new W,Zu=new Ve,Ju=new Ve,Un=class extends ar{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Br*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Br*2*Math.atan(Math.tan(Mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Es.x,Es.y).multiplyScalar(-e/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Es.x,Es.y).multiplyScalar(-e/Es.z)}getViewSize(e,t){return this.getViewBounds(e,Zu,Ju),t.subVectors(Ju,Zu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var rh=class extends Jo{constructor(){super(new Un(90,1,.5,500)),this.isPointLightShadow=!0}},$o=class extends Zr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new rh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},lr=class extends ar{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},oh=class extends Jo{constructor(){super(new lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zs=class extends Zr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.target=new Gn,this.shadow=new oh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ir=-90,Lr=1,Jr=class extends Gn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Un(Ir,Lr,e,t);s.layers=this.layers,this.add(s);let r=new Un(Ir,Lr,e,t);r.layers=this.layers,this.add(r);let o=new Un(Ir,Lr,e,t);o.layers=this.layers,this.add(o);let a=new Un(Ir,Lr,e,t);a.layers=this.layers,this.add(a);let l=new Un(Ir,Lr,e,t);l.layers=this.layers,this.add(l);let c=new Un(Ir,Lr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===wi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},El=class extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Vh="\\[\\]\\.:\\/",ym=new RegExp("["+Vh+"]","g"),Hh="[^"+Vh+"]",Mm="[^"+Vh.replace("\\.","")+"]",Sm=/((?:WC+[\/:])*)/.source.replace("WC",Hh),bm=/(WCOD+)?/.source.replace("WCOD",Mm),wm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hh),Tm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hh),Am=new RegExp("^"+Sm+bm+wm+Tm+"$"),Em=["material","materials","bones","map"],ah=class{constructor(e,t,n){let s=n||ln.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ln=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ym,"")}static parseTrackName(e){let t=Am.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Em.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;pt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ln.Composite=ah;ln.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ln.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ln.prototype.GetterByBindingType=[ln.prototype._getValue_direct,ln.prototype._getValue_array,ln.prototype._getValue_arrayElement,ln.prototype._getValue_toArray];ln.prototype.SetterByBindingTypeAndVersioning=[[ln.prototype._setValue_direct,ln.prototype._setValue_direct_setNeedsUpdate,ln.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_array,ln.prototype._setValue_array_setNeedsUpdate,ln.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_arrayElement,ln.prototype._setValue_arrayElement_setNeedsUpdate,ln.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_fromArray,ln.prototype._setValue_fromArray_setNeedsUpdate,ln.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wv=new Float32Array(1);var $u=new jt,Ko=class{constructor(e,t,n=0,s=1/0){this.ray=new Vr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):pt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return $u.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($u),this}intersectObject(e,t=!0,n=[]){return lh(e,this,n,t),n.sort(Ku),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)lh(e[s],this,n,t);return n.sort(Ku),n}};function Ku(i,e){return i.distance-e.distance}function lh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)lh(r[o],e,t,!0)}}var ch=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Wh(i,e,t,n){let s=Cm(n);switch(t){case Ch:return i*e;case Ph:return i*e/s.components*s.byteLength;case Dl:return i*e/s.components*s.byteLength;case Vs:return i*e*2/s.components*s.byteLength;case Nl:return i*e*2/s.components*s.byteLength;case Rh:return i*e*3/s.components*s.byteLength;case vi:return i*e*4/s.components*s.byteLength;case Ul:return i*e*4/s.components*s.byteLength;case ea:case ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case na:case ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:case zl:return Math.max(i,16)*Math.max(e,8)/4;case Fl:case Bl:return Math.max(i,8)*Math.max(e,8)/2;case kl:case Gl:case Hl:case Wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vl:case sa:case Xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case oc:case ac:case lc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case cc:case hc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ra:case uc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cm(i){switch(i){case ni:case wh:return{byteLength:1,components:1};case Qr:case Th:case _i:return{byteLength:2,components:1};case Il:case Ll:return{byteLength:2,components:4};case zi:case Pl:case ki:return{byteLength:4,components:1};case Ah:case Eh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function hd(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Nm(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<f.length;p++){let g=f[d],_=f[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,f[d]=_)}f.length=d+1;for(let p=0,g=f.length;p<g;p++){let _=f[p];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fm=`#ifdef USE_ALPHAHASH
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
#endif`,Om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gm=`#ifdef USE_AOMAP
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
#endif`,Vm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hm=`#ifdef USE_BATCHING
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
#endif`,Wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ym=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zm=`#ifdef USE_IRIDESCENCE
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
#endif`,Jm=`#ifdef USE_BUMPMAP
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
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,t0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,s0=`#define PI 3.141592653589793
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
} // validated`,r0=`vec3 transformedNormal = objectNormal;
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
#endif`,o0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,l0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h0="gl_FragColor = linearToOutputTexel( gl_FragColor );",u0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,f0=`#ifdef USE_ENVMAP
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
#endif`,d0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,v0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,M0=`#ifdef USE_GRADIENTMAP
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
}`,S0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,b0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,w0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,T0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,A0=`#ifdef USE_ENVMAP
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
#endif`,E0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I0=`PhysicalMaterial material;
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
#endif`,L0=`uniform sampler2D dfgLUT;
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
}`,D0=`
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
#endif`,N0=`#if defined( RE_IndirectDiffuse )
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
#endif`,U0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,F0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,O0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,G0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,V0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,W0=`#if defined( USE_POINTS_UV )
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
#endif`,X0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Y0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z0=`#if defined( USE_MORPHCOLORS )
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
#endif`,J0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$0=`#ifdef USE_MORPHTARGETS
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
#endif`,K0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Q0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ig=`#ifdef USE_NORMALMAP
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
#endif`,sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,og=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_g=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vg=`float getShadowMask() {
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
}`,yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mg=`#ifdef USE_SKINNING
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
#endif`,Sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bg=`#ifdef USE_SKINNING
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
#endif`,wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ag=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Eg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cg=`#ifdef USE_TRANSMISSION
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
#endif`,Rg=`#ifdef USE_TRANSMISSION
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ug=`uniform sampler2D t2D;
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`uniform float backgroundBlurriness;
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`#include <common>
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
}`,Gg=`#if DEPTH_PACKING == 3200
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
}`,Vg=`#define DISTANCE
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
}`,Hg=`#define DISTANCE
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`uniform float scale;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Zg=`#include <common>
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
}`,Jg=`uniform vec3 diffuse;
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
}`,$g=`#define LAMBERT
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
}`,Kg=`#define LAMBERT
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
}`,jg=`#define MATCAP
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
}`,Qg=`#define MATCAP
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
}`,ex=`#define NORMAL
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
}`,tx=`#define NORMAL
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
}`,nx=`#define PHONG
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
}`,ix=`#define PHONG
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
}`,sx=`#define STANDARD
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
}`,rx=`#define STANDARD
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
}`,ox=`#define TOON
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
}`,ax=`#define TOON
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
}`,lx=`uniform float size;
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
}`,cx=`uniform vec3 diffuse;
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
}`,hx=`#include <common>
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
}`,ux=`uniform vec3 color;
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
}`,fx=`uniform float rotation;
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
}`,dx=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:Um,alphahash_pars_fragment:Fm,alphamap_fragment:Om,alphamap_pars_fragment:Bm,alphatest_fragment:zm,alphatest_pars_fragment:km,aomap_fragment:Gm,aomap_pars_fragment:Vm,batching_pars_vertex:Hm,batching_vertex:Wm,begin_vertex:Xm,beginnormal_vertex:qm,bsdfs:Ym,iridescence_fragment:Zm,bumpmap_pars_fragment:Jm,clipping_planes_fragment:$m,clipping_planes_pars_fragment:Km,clipping_planes_pars_vertex:jm,clipping_planes_vertex:Qm,color_fragment:e0,color_pars_fragment:t0,color_pars_vertex:n0,color_vertex:i0,common:s0,defaultnormal_vertex:r0,displacementmap_pars_vertex:o0,displacementmap_vertex:a0,emissivemap_fragment:l0,emissivemap_pars_fragment:c0,colorspace_fragment:h0,colorspace_pars_fragment:u0,envmap_fragment:f0,envmap_common_pars_fragment:d0,envmap_pars_fragment:p0,envmap_pars_vertex:m0,envmap_physical_pars_fragment:A0,envmap_vertex:g0,fog_vertex:x0,fog_pars_vertex:_0,fog_fragment:v0,fog_pars_fragment:y0,gradientmap_pars_fragment:M0,lightmap_pars_fragment:S0,lights_lambert_fragment:b0,lights_lambert_pars_fragment:w0,lights_pars_begin:T0,lights_toon_fragment:E0,lights_toon_pars_fragment:C0,lights_phong_fragment:R0,lights_phong_pars_fragment:P0,lights_physical_fragment:I0,lights_physical_pars_fragment:L0,lights_fragment_begin:D0,lights_fragment_maps:N0,lights_fragment_end:U0,lightprobes_pars_fragment:F0,logdepthbuf_fragment:O0,logdepthbuf_pars_fragment:B0,logdepthbuf_pars_vertex:z0,logdepthbuf_vertex:k0,map_fragment:G0,map_pars_fragment:V0,map_particle_fragment:H0,map_particle_pars_fragment:W0,metalnessmap_fragment:X0,metalnessmap_pars_fragment:q0,morphinstance_vertex:Y0,morphcolor_vertex:Z0,morphnormal_vertex:J0,morphtarget_pars_vertex:$0,morphtarget_vertex:K0,normal_fragment_begin:j0,normal_fragment_maps:Q0,normal_pars_fragment:eg,normal_pars_vertex:tg,normal_vertex:ng,normalmap_pars_fragment:ig,clearcoat_normal_fragment_begin:sg,clearcoat_normal_fragment_maps:rg,clearcoat_pars_fragment:og,iridescence_pars_fragment:ag,opaque_fragment:lg,packing:cg,premultiplied_alpha_fragment:hg,project_vertex:ug,dithering_fragment:fg,dithering_pars_fragment:dg,roughnessmap_fragment:pg,roughnessmap_pars_fragment:mg,shadowmap_pars_fragment:gg,shadowmap_pars_vertex:xg,shadowmap_vertex:_g,shadowmask_pars_fragment:vg,skinbase_vertex:yg,skinning_pars_vertex:Mg,skinning_vertex:Sg,skinnormal_vertex:bg,specularmap_fragment:wg,specularmap_pars_fragment:Tg,tonemapping_fragment:Ag,tonemapping_pars_fragment:Eg,transmission_fragment:Cg,transmission_pars_fragment:Rg,uv_pars_fragment:Pg,uv_pars_vertex:Ig,uv_vertex:Lg,worldpos_vertex:Dg,background_vert:Ng,background_frag:Ug,backgroundCube_vert:Fg,backgroundCube_frag:Og,cube_vert:Bg,cube_frag:zg,depth_vert:kg,depth_frag:Gg,distance_vert:Vg,distance_frag:Hg,equirect_vert:Wg,equirect_frag:Xg,linedashed_vert:qg,linedashed_frag:Yg,meshbasic_vert:Zg,meshbasic_frag:Jg,meshlambert_vert:$g,meshlambert_frag:Kg,meshmatcap_vert:jg,meshmatcap_frag:Qg,meshnormal_vert:ex,meshnormal_frag:tx,meshphong_vert:nx,meshphong_frag:ix,meshphysical_vert:sx,meshphysical_frag:rx,meshtoon_vert:ox,meshtoon_frag:ax,points_vert:lx,points_frag:cx,shadow_vert:hx,shadow_frag:ux,sprite_vert:fx,sprite_frag:dx},et={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},es={basic:{uniforms:Xn([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:Xn([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new ot(0)},envMapIntensity:{value:1}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:Xn([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:Xn([et.common,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.roughnessmap,et.metalnessmap,et.fog,et.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:Xn([et.common,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.gradientmap,et.fog,et.lights,{emissive:{value:new ot(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:Xn([et.common,et.bumpmap,et.normalmap,et.displacementmap,et.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:Xn([et.points,et.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:Xn([et.common,et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:Xn([et.common,et.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:Xn([et.common,et.bumpmap,et.normalmap,et.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:Xn([et.sprite,et.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distance:{uniforms:Xn([et.common,et.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distance_vert,fragmentShader:Et.distance_frag},shadow:{uniforms:Xn([et.lights,et.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};es.physical={uniforms:Xn([es.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};var pc={r:0,b:0,g:0},px=new jt,ud=new xt;ud.set(-1,0,0,0,1,0,0,0,1);function mx(i,e,t,n,s,r){let o=new ot(0),a=s===!0?0:1,l,c,h=null,f=0,d=null;function p(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){let v=y.backgroundBlurriness>0;S=e.get(S,v)}return S}function g(y){let S=!1,v=p(y);v===null?m(o,a):v&&v.isColor&&(m(v,1),S=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(y,S){let v=p(S);v&&v.isCubeTexture?(c===void 0&&(c=new _t(new Bi(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:dr(es.backgroundCube.uniforms),vertexShader:es.backgroundCube.vertexShader,fragmentShader:es.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(px.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ud),c.material.toneMapped=Dt.getTransfer(v.colorSpace)!==Vt,(h!==v||f!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new _t(new Tn(2,2),new mn({name:"BackgroundMaterial",uniforms:dr(es.background.uniforms),vertexShader:es.background.vertexShader,fragmentShader:es.background.fragmentShader,side:ks,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Dt.getTransfer(v.colorSpace)!==Vt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,S){y.getRGB(pc,Gh(i)),t.buffers.color.setClear(pc.r,pc.g,pc.b,S,r)}function u(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,S=1){o.set(y),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:g,addToRenderList:_,dispose:u}}function gx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(R,L,q,b,F){let O=!1,k=f(R,b,q,L);r!==k&&(r=k,c(r.object)),O=p(R,b,q,F),O&&g(R,b,q,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,v(R,L,q,b),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function f(R,L,q,b){let F=b.wireframe===!0,O=n[L.id];O===void 0&&(O={},n[L.id]=O);let k=R.isInstancedMesh===!0?R.id:0,Z=O[k];Z===void 0&&(Z={},O[k]=Z);let Q=Z[q.id];Q===void 0&&(Q={},Z[q.id]=Q);let X=Q[F];return X===void 0&&(X=d(l()),Q[F]=X),X}function d(R){let L=[],q=[],b=[];for(let F=0;F<t;F++)L[F]=0,q[F]=0,b[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:q,attributeDivisors:b,object:R,attributes:{},index:null}}function p(R,L,q,b){let F=r.attributes,O=L.attributes,k=0,Z=q.getAttributes();for(let Q in Z)if(Z[Q].location>=0){let J=F[Q],fe=O[Q];if(fe===void 0&&(Q==="instanceMatrix"&&R.instanceMatrix&&(fe=R.instanceMatrix),Q==="instanceColor"&&R.instanceColor&&(fe=R.instanceColor)),J===void 0||J.attribute!==fe||fe&&J.data!==fe.data)return!0;k++}return r.attributesNum!==k||r.index!==b}function g(R,L,q,b){let F={},O=L.attributes,k=0,Z=q.getAttributes();for(let Q in Z)if(Z[Q].location>=0){let J=O[Q];J===void 0&&(Q==="instanceMatrix"&&R.instanceMatrix&&(J=R.instanceMatrix),Q==="instanceColor"&&R.instanceColor&&(J=R.instanceColor));let fe={};fe.attribute=J,J&&J.data&&(fe.data=J.data),F[Q]=fe,k++}r.attributes=F,r.attributesNum=k,r.index=b}function _(){let R=r.newAttributes;for(let L=0,q=R.length;L<q;L++)R[L]=0}function m(R){u(R,0)}function u(R,L){let q=r.newAttributes,b=r.enabledAttributes,F=r.attributeDivisors;q[R]=1,b[R]===0&&(i.enableVertexAttribArray(R),b[R]=1),F[R]!==L&&(i.vertexAttribDivisor(R,L),F[R]=L)}function y(){let R=r.newAttributes,L=r.enabledAttributes;for(let q=0,b=L.length;q<b;q++)L[q]!==R[q]&&(i.disableVertexAttribArray(q),L[q]=0)}function S(R,L,q,b,F,O,k){k===!0?i.vertexAttribIPointer(R,L,q,F,O):i.vertexAttribPointer(R,L,q,b,F,O)}function v(R,L,q,b){_();let F=b.attributes,O=q.getAttributes(),k=L.defaultAttributeValues;for(let Z in O){let Q=O[Z];if(Q.location>=0){let X=F[Z];if(X===void 0&&(Z==="instanceMatrix"&&R.instanceMatrix&&(X=R.instanceMatrix),Z==="instanceColor"&&R.instanceColor&&(X=R.instanceColor)),X!==void 0){let J=X.normalized,fe=X.itemSize,he=e.get(X);if(he===void 0)continue;let $=he.buffer,ge=he.type,be=he.bytesPerElement,_e=ge===i.INT||ge===i.UNSIGNED_INT||X.gpuType===Pl;if(X.isInterleavedBufferAttribute){let ve=X.data,Ne=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,we=X.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Ce=0;Ce<Q.locationSize;Ce++)u(Q.location+Ce,ve.meshPerAttribute);R.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ce=0;Ce<Q.locationSize;Ce++)m(Q.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Ce=0;Ce<Q.locationSize;Ce++)S(Q.location+Ce,fe/Q.locationSize,ge,J,Ne*be,(we+fe/Q.locationSize*Ce)*be,_e)}else{if(X.isInstancedBufferAttribute){for(let ve=0;ve<Q.locationSize;ve++)u(Q.location+ve,X.meshPerAttribute);R.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ve=0;ve<Q.locationSize;ve++)m(Q.location+ve);i.bindBuffer(i.ARRAY_BUFFER,$);for(let ve=0;ve<Q.locationSize;ve++)S(Q.location+ve,fe/Q.locationSize,ge,J,fe*be,fe/Q.locationSize*ve*be,_e)}}else if(k!==void 0){let J=k[Z];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(Q.location,J);break;case 3:i.vertexAttrib3fv(Q.location,J);break;case 4:i.vertexAttrib4fv(Q.location,J);break;default:i.vertexAttrib1fv(Q.location,J)}}}}y()}function C(){P();for(let R in n){let L=n[R];for(let q in L){let b=L[q];for(let F in b){let O=b[F];for(let k in O)h(O[k].object),delete O[k];delete b[F]}}delete n[R]}}function A(R){if(n[R.id]===void 0)return;let L=n[R.id];for(let q in L){let b=L[q];for(let F in b){let O=b[F];for(let k in O)h(O[k].object),delete O[k];delete b[F]}}delete n[R.id]}function x(R){for(let L in n){let q=n[L];for(let b in q){let F=q[b];if(F[R.id]===void 0)continue;let O=F[R.id];for(let k in O)h(O[k].object),delete O[k];delete F[R.id]}}}function T(R){for(let L in n){let q=n[L],b=R.isInstancedMesh===!0?R.id:0,F=q[b];if(F!==void 0){for(let O in F){let k=F[O];for(let Z in k)h(k[Z].object),delete k[Z];delete F[O]}delete q[b],Object.keys(q).length===0&&delete n[L]}}}function P(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:I,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function xx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function _x(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==vi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let T=x===_i&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ni&&x!==ki&&!T&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(lt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:v,maxSamples:C,samples:A}}function vx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Jn,a=new xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,p){let g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,u=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,S=y*4,v=u.clippingState||null;l.value=v,v=h(g,d,S,p);for(let C=0;C!==S;++C)v[C]=t[C];u.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,p,g){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let u=p+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<u)&&(m=new Float32Array(u));for(let S=0,v=p;S!==_;++S,v+=4)o.copy(f[S]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var ca=class extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Do(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bi(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jn,blending:cr});r.uniforms.tEquirect.value=t;let o=new _t(s,r),a=t.minFilter;return t.minFilter===xi&&(t.minFilter=$n),new Jr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Hf=256,yx=3,Mx=20,fd=256,dd=16,Sx=3,bx=new W,wx=new ot,gc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Jr(1,10,null),this._boxMesh=new _t(new Bi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=bx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(wx));let m=new Jr(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=g,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Hf,Oh(e))}_fromTexture(e,t){e.mapping===ur||e.mapping===jr?this._setSize(e.image.length===0?Hf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Wf(e,!1,!1),n=Math.log2(e)-yx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Wf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ur||e.mapping===jr?(this._cubemapMaterial===null&&(this._cubemapMaterial=qf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Tx(),this._integrationMaterial=Ax());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/dd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Sx)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(fd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ex());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Wf(i,e,t){return new ca(i,{minFilter:xi,generateMipmaps:e,type:_i,colorSpace:Ao,depthBuffer:t})}function ha(i,e,t){return new mn({name:i,uniforms:e,vertexShader:Et.cube_vert,fragmentShader:t,side:jn,blending:cr,depthTest:!1,depthWrite:!1})}function Tx(){return ha("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fd}u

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
	`)}function Ax(){return ha("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dd}},`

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
	`)}function Ex(){return ha("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Mx}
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
	`)}function Xf(){return ha("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qf(){return ha("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Cx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Gs||p===Cl)if(e.has(d)){let g=e.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new ca(g.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,g=p===Gs||p===Cl,_=p===ur||p===jr;if(g||_){let m=t.get(d),u=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==u)return n===null&&(n=new gc(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return g&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new gc(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,p){return p===Gs?d.mapping=ur:p===Cl&&(d.mapping=jr),d}function l(d){let p=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&p++;return p===g}function c(d){let p=d.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Rx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&er("WebGLRenderer: "+n+" extension not supported."),s}}}function Px(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function h(g){let _=g.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function f(g){let _=g.index,m=g.attributes.position,u=0;if(m===void 0)return;let y=_!==null?_.array.length:m.array.length/3-1,S=m.count>=65535?Lo:Io,v=new S(Math.ceil(y/3)*6,1),C=v.array;if(_!==null){let x=_.array;u=_.version;for(let T=0,P=0;T<y;T+=3){let I=x[T+0],R=x[T+1],L=x[T+2];C[P++]=I,C[P++]=R,C[P++]=R,C[P++]=L,C[P++]=L,C[P++]=I}}else{u=m.version;for(let x=0,T=0;x<y;x+=3){let P=x+0,I=x+1,R=x+2;C[T++]=P,C[T++]=I,C[T++]=I,C[T++]=R,C[T++]=R,C[T++]=P}}v.version=u;let A=r.get(g);A&&e.remove(A),r.set(g,v)}function d(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&f(g)}else f(g);return r.get(g)}function p(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function Ix(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),t.update(d,n,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let _=0;for(let m=0;m<p;m++)_+=d[m];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Lx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:pt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Dx(i,e,t){let n=new WeakMap,s=new qt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let P=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let v=a.attributes.position.count*S,C=1;v>e.maxTextureSize&&(C=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let A=new Float32Array(v*C*4*f),x=new Ro(A,v,C,f);x.type=ki,x.needsUpdate=!0;let T=S*4;for(let I=0;I<f;I++){let R=m[I],L=u[I],q=y[I],b=v*C*4*I;for(let F=0;F<R.count;F++){let O=F*T;p===!0&&(s.fromBufferAttribute(R,F),A[b+O+0]=s.x,A[b+O+1]=s.y,A[b+O+2]=s.z,A[b+O+3]=0),g===!0&&(s.fromBufferAttribute(L,F),A[b+O+4]=s.x,A[b+O+5]=s.y,A[b+O+6]=s.z,A[b+O+7]=0),_===!0&&(s.fromBufferAttribute(q,F),A[b+O+8]=s.x,A[b+O+9]=s.y,A[b+O+10]=s.z,A[b+O+11]=q.itemSize===4?s.w:1)}}d={count:f,texture:x,size:new Ve(v,C)},n.set(a,d),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Nx(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Ux={[gh]:"LINEAR_TONE_MAPPING",[xh]:"REINHARD_TONE_MAPPING",[_h]:"CINEON_TONE_MAPPING",[vh]:"ACES_FILMIC_TONE_MAPPING",[Mh]:"AGX_TONE_MAPPING",[Sh]:"NEUTRAL_TONE_MAPPING",[yh]:"CUSTOM_TONE_MAPPING"};function Fx(i,e,t,n,s,r){let o=new kn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ft;h.setAttribute("position",new At([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new At([0,2,0,0,2,0],2));let f=new pl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new _t(h,f),p=new lr(-1,1,1,-1,0,1),g=null,_=null,m=!1,u,y=null,S=[],v=!1;this.setSize=function(C,A){o.setSize(C,A),a!==null&&a.setSize(C,A),l!==null&&l.setSize(C,A);for(let x=0;x<S.length;x++){let T=S[x];T.setSize&&T.setSize(C,A)}},this.setEffects=function(C){S=C,v=S.length>0&&S[0].isRenderPass===!0;let A=o.width,x=o.height;S.length>0&&a===null&&(a=new kn(A,x,{type:_i,depthBuffer:!1,stencilBuffer:!1}),l=new kn(A,x,{type:_i,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&S.some(P=>P.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new ps(A,x),r===!0&&(c.format=gs,c.type=fr)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let P=0;P<S.length;P++){let I=S[P];I.setSize&&I.setSize(A,x),T&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(C,A){if(m||C.toneMapping===ji&&S.length===0)return!1;if(y=A,A!==null){let x=A.width,T=A.height;(o.width!==x||o.height!==T)&&this.setSize(x,T)}return v===!1&&C.setRenderTarget(o),u=C.toneMapping,C.toneMapping=ji,!0},this.hasRenderPass=function(){return v},this.end=function(C,A){C.toneMapping=u,m=!0;let x=o,T=a;for(let P=0;P<S.length;P++){let I=S[P];I.enabled!==!1&&(I.render(C,T,x,A),I.needsSwap!==!1&&(x=T,T=T===a?l:a))}if(g!==C.outputColorSpace||_!==C.toneMapping){g=C.outputColorSpace,_=C.toneMapping,f.defines={},Dt.getTransfer(g)===Vt&&(f.defines.SRGB_TRANSFER="");let P=Ux[_];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,C.setRenderTarget(y),C.render(d,p),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var pd=new Wn,md=new ps(1,1),gd=new No(1),xd=new Ro,_d=new rl,vd=new Do,Yf=[],Zf=[],Jf=new Float32Array(16),$f=new Float32Array(9),Kf=new Float32Array(4);function no(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Yf[s];if(r===void 0&&(r=new Float32Array(s),Yf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function En(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xc(i,e){let t=Zf[e];t===void 0&&(t=new Int32Array(e),Zf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ox(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;i.uniform2fv(this.addr,e),Cn(t,e)}}function zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(En(t,e))return;i.uniform3fv(this.addr,e),Cn(t,e)}}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;i.uniform4fv(this.addr,e),Cn(t,e)}}function Gx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(En(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Cn(t,e)}else{if(En(t,n))return;Kf.set(n),i.uniformMatrix2fv(this.addr,!1,Kf),Cn(t,n)}}function Vx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(En(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Cn(t,e)}else{if(En(t,n))return;$f.set(n),i.uniformMatrix3fv(this.addr,!1,$f),Cn(t,n)}}function Hx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(En(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Cn(t,e)}else{if(En(t,n))return;Jf.set(n),i.uniformMatrix4fv(this.addr,!1,Jf),Cn(t,n)}}function Wx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;i.uniform2iv(this.addr,e),Cn(t,e)}}function qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;i.uniform3iv(this.addr,e),Cn(t,e)}}function Yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;i.uniform4iv(this.addr,e),Cn(t,e)}}function Zx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;i.uniform2uiv(this.addr,e),Cn(t,e)}}function $x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;i.uniform3uiv(this.addr,e),Cn(t,e)}}function Kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;i.uniform4uiv(this.addr,e),Cn(t,e)}}function _c(i){return i.version===0&&(i.compareFunction=Dh,i.needsUpdate=!0),i}function jx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=_c(md):r=pd,t.setTexture2D(e||r,s)}function Qx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||_d,s)}function e_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=_c(gd):r=vd,t.setTextureCube(e||r,s)}function t_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||xd,s)}function n_(i){switch(i){case 5126:return Ox;case 35664:return Bx;case 35665:return zx;case 35666:return kx;case 35674:return Gx;case 35675:return Vx;case 35676:return Hx;case 5124:case 35670:return Wx;case 35667:case 35671:return Xx;case 35668:case 35672:return qx;case 35669:case 35673:return Yx;case 5125:return Zx;case 36294:return Jx;case 36295:return $x;case 36296:return Kx;case 35678:case 36198:case 36298:case 36306:case 35682:return jx;case 35679:case 36299:case 36307:return Qx;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return t_}}function i_(i,e){i.uniform1fv(this.addr,e)}function s_(i,e){let t=no(e,this.size,2);i.uniform2fv(this.addr,t)}function r_(i,e){let t=no(e,this.size,3);i.uniform3fv(this.addr,t)}function o_(i,e){let t=no(e,this.size,4);i.uniform4fv(this.addr,t)}function a_(i,e){let t=no(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function l_(i,e){let t=no(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function c_(i,e){let t=no(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function h_(i,e){i.uniform1iv(this.addr,e)}function u_(i,e){i.uniform2iv(this.addr,e)}function f_(i,e){i.uniform3iv(this.addr,e)}function d_(i,e){i.uniform4iv(this.addr,e)}function p_(i,e){i.uniform1uiv(this.addr,e)}function m_(i,e){i.uniform2uiv(this.addr,e)}function g_(i,e){i.uniform3uiv(this.addr,e)}function x_(i,e){i.uniform4uiv(this.addr,e)}function __(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);En(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=_c(md):o=pd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function v_(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);En(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||_d,r[o])}function y_(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);En(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=_c(gd):o=vd;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function M_(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);En(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||xd,r[o])}function S_(i){switch(i){case 5126:return i_;case 35664:return s_;case 35665:return r_;case 35666:return o_;case 35674:return a_;case 35675:return l_;case 35676:return c_;case 5124:case 35670:return h_;case 35667:case 35671:return u_;case 35668:case 35672:return f_;case 35669:case 35673:return d_;case 5125:return p_;case 36294:return m_;case 36295:return g_;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return M_}}var Yh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=n_(t.type)}},Zh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=S_(t.type)}},Jh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Xh=/(\w+)(\])?(\[|\.)?/g;function jf(i,e){i.seq.push(e),i.map[e.id]=e}function b_(i,e,t){let n=i.name,s=n.length;for(Xh.lastIndex=0;;){let r=Xh.exec(n),o=Xh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){jf(t,c===void 0?new Yh(a,i,e):new Zh(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Jh(a),jf(t,f)),t=f}}}var eo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);b_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Qf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var w_=37297,T_=0;function A_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ed=new xt;function E_(i){Dt._getMatrix(ed,Dt.workingColorSpace,i);let e=`mat3( ${ed.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(i)){case Eo:return[e,"LinearTransferOETF"];case Vt:return[e,"sRGBTransferOETF"];default:return lt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function td(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+A_(i.getShaderSource(e),a)}else return r}function C_(i,e){let t=E_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var R_={[gh]:"Linear",[xh]:"Reinhard",[_h]:"Cineon",[vh]:"ACESFilmic",[Mh]:"AgX",[Sh]:"Neutral",[yh]:"Custom"};function P_(i,e){let t=R_[e];return t===void 0?(lt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var mc=new W;function I_(){Dt.getLuminanceCoefficients(mc);let i=mc.x.toFixed(4),e=mc.y.toFixed(4),t=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function D_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function N_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function la(i){return i!==""}function nd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function id(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var U_=/^[ \t]*#include +<([\w\d./]+)>/gm;function $h(i){return i.replace(U_,F_)}function F_(i,e){let t=Et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return $h(t)}var O_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sd(i){return i.replace(O_,B_)}function B_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var z_={[jo]:"SHADOWMAP_TYPE_PCF",[$r]:"SHADOWMAP_TYPE_VSM"};function k_(i){return z_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var G_={[jr]:"ENVMAP_MODE_REFRACTION"};function V_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":G_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var H_={[mh]:"ENVMAP_BLENDING_MULTIPLY",[yf]:"ENVMAP_BLENDING_MIX",[Mf]:"ENVMAP_BLENDING_ADD"};function W_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":H_[i.combine]||"ENVMAP_BLENDING_NONE"}function X_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=k_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=V_(t),f=W_(t),d=L_(t),p=D_(r),g=s.createProgram(),_,m,u=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(la).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(la).join(`
`),m.length>0&&(m+=`
`)):(_=[rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),m=[rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ji?"#define TONE_MAPPING":"",t.toneMapping!==ji?Et.tonemapping_pars_fragment:"",t.toneMapping!==ji?P_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,C_("linearToOutputTexel",t.outputColorSpace),I_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(la).join(`
`)),o=$h(o),o=nd(o,t),o=id(o,t),a=$h(a),a=nd(a,t),a=id(a,t),o=sd(o),a=sd(a),t.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=u+_+o,S=u+m+a,v=Qf(s,s.VERTEX_SHADER,y),C=Qf(s,s.FRAGMENT_SHADER,S);s.attachShader(g,v),s.attachShader(g,C),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(I){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(v)||"",q=s.getShaderInfoLog(C)||"",b=R.trim(),F=L.trim(),O=q.trim(),k=!0,Z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,C);else{let Q=td(s,v,"vertex"),X=td(s,C,"fragment");pt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+b+`
`+Q+`
`+X)}else b!==""?lt("WebGLProgram: Program Info Log:",b):(F===""||O==="")&&(Z=!1);Z&&(I.diagnostics={runnable:k,programLog:b,vertexShader:{log:F,prefix:_},fragmentShader:{log:O,prefix:m}})}s.deleteShader(v),s.deleteShader(C),x=new eo(s,g),T=N_(s,g)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,w_)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=T_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=C,this}var q_=0,Kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new jh(e),t.set(e,n)),n}},jh=class{constructor(e){this.id=q_++,this.code=e,this.usedTimes=0}};function Y_(i){return i===Vs||i===sa||i===ra}function Z_(i,e,t,n,s,r){let o=new kr,a=new Kh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,T,P,I,R,L){let q=I.fog,b=R.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=e.get(x.envMap||F,O),Z=d[x.type],Q=n.precision;x.precision!==null&&(Q=n.getMaxPrecision(x.precision),Q!==x.precision&&lt("WebGLProgram.getParameters:",x.precision,"not supported, using",Q,"instead."));let X=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,J=X!==void 0?X.length:0,fe=0;b.morphAttributes.position!==void 0&&(fe=1),b.morphAttributes.normal!==void 0&&(fe=2),b.morphAttributes.color!==void 0&&(fe=3);let he,$,ge,be;if(Z){let Fe=es[Z];he=Fe.vertexShader,$=Fe.fragmentShader}else{he=x.vertexShader,$=x.fragmentShader;let Fe=a.getVertexShaderStage(x),st=a.getFragmentShaderStage(x);a.update(x,Fe,st),ge=Fe.id,be=st.id}let _e=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),Ne=R.isInstancedMesh===!0,we=R.isBatchedMesh===!0,Ce=!!x.map,Re=!!x.matcap,We=!!k,ne=We&&k.isPMREMTexture===!0,Te=!!x.aoMap,Me=!!x.lightMap,Oe=!!x.bumpMap&&x.wireframe===!1,Le=!!x.normalMap,je=!!x.displacementMap,qe=!!x.emissiveMap,Qe=!!x.metalnessMap,nt=!!x.roughnessMap,Ke=x.anisotropy>0,V=x.clearcoat>0,ft=x.diffuseRoughness>0,me=x.dispersion>0,Ae=x.retroreflectivity>0,pe=x.iridescence>0,He=x.sheen>0,ae=x.transmission>0,Ue=Ke&&!!x.anisotropyMap,E=V&&!!x.clearcoatMap,M=V&&!!x.clearcoatNormalMap,z=V&&!!x.clearcoatRoughnessMap,Y=ft&&!!x.diffuseRoughnessMap,ue=pe&&!!x.iridescenceMap,ye=pe&&!!x.iridescenceThicknessMap,D=He&&!!x.sheenColorMap,U=He&&!!x.sheenRoughnessMap,H=!!x.specularMap,oe=!!x.specularColorMap,N=!!x.specularIntensityMap,le=ae&&!!x.transmissionMap,ee=ae&&!!x.thicknessMap,Ee=!!x.gradientMap,B=!!x.alphaMap,j=x.alphaTest>0,re=!!x.alphaHash,Ie=!!x.extensions,de=ji;x.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(de=i.toneMapping);let Be=ne?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ke={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:he,fragmentShader:$,defines:x.defines,customVertexShaderID:ge,customFragmentShaderID:be,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Q,batching:we,batchingColor:we&&R._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&R.instanceColor!==null,instancingMorph:Ne&&R.morphTexture!==null,outputColorSpace:_e===null?i.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Dt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ce,matcap:Re,envMap:We,envMapMode:We&&k.mapping,envMapPMREM:ne,envMapMaxLod:ne?Be.length-1:null,envMapSize:ne?Be[0].width:null,aoMap:Te,lightMap:Me,bumpMap:Oe,normalMap:Le,displacementMap:je,emissiveMap:qe,normalMapObjectSpace:Le&&x.normalMapType===wf,normalMapTangentSpace:Le&&x.normalMapType===fc,packedNormalMap:Le&&x.normalMapType===fc&&Y_(x.normalMap.format),metalnessMap:Qe,roughnessMap:nt,anisotropy:Ke,anisotropyMap:Ue,clearcoat:V,clearcoatMap:E,clearcoatNormalMap:M,clearcoatRoughnessMap:z,diffuseRoughness:ft,diffuseRoughnessMap:Y,dispersion:me,retroreflection:Ae,iridescence:pe,iridescenceMap:ue,iridescenceThicknessMap:ye,sheen:He,sheenColorMap:D,sheenRoughnessMap:U,specularMap:H,specularColorMap:oe,specularIntensityMap:N,transmission:ae,transmissionMap:le,thicknessMap:ee,gradientMap:Ee,opaque:x.transparent===!1&&x.blending===Kr&&x.alphaToCoverage===!1,alphaMap:B,alphaTest:j,alphaHash:re,combine:x.combine,mapUv:Ce&&p(x.map.channel),aoMapUv:Te&&p(x.aoMap.channel),lightMapUv:Me&&p(x.lightMap.channel),bumpMapUv:Oe&&p(x.bumpMap.channel),normalMapUv:Le&&p(x.normalMap.channel),displacementMapUv:je&&p(x.displacementMap.channel),emissiveMapUv:qe&&p(x.emissiveMap.channel),metalnessMapUv:Qe&&p(x.metalnessMap.channel),roughnessMapUv:nt&&p(x.roughnessMap.channel),anisotropyMapUv:Ue&&p(x.anisotropyMap.channel),clearcoatMapUv:E&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Y&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:D&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:U&&p(x.sheenRoughnessMap.channel),specularMapUv:H&&p(x.specularMap.channel),specularColorMapUv:oe&&p(x.specularColorMap.channel),specularIntensityMapUv:N&&p(x.specularIntensityMap.channel),transmissionMapUv:le&&p(x.transmissionMap.channel),thicknessMapUv:ee&&p(x.thicknessMap.channel),alphaMapUv:B&&p(x.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(Le||Ke),vertexNormals:!!b.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!b.attributes.uv&&(Ce||B),fog:!!q,useFog:x.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||b.attributes.normal===void 0&&Le===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ve,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:b.attributes.position!==void 0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:fe,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:L.filter(Fe=>Fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:Ce&&x.map.isVideoTexture===!0&&Dt.getTransfer(x.map.colorSpace)===Vt,decodeVideoTextureEmissive:qe&&x.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(x.emissiveMap.colorSpace)===Vt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ti,flipSided:x.side===jn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ie&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&x.extensions.multiDraw===!0||we)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function _(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)T.push(P),T.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(T,x),u(T,x),T.push(i.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function m(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function u(x,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let T=d[x.type],P;if(T){let I=es[T];P=kf.clone(I.uniforms)}else P=x.uniforms;return P}function S(x,T){let P=h.get(T);return P!==void 0?++P.usedTimes:(P=new X_(i,T,x,s),c.push(P),h.set(T,P)),P}function v(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function C(x){a.remove(x)}function A(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:S,releaseProgram:v,releaseShaderCache:C,programs:c,dispose:A}}function J_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function $_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function od(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ad(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,g,_,m,u){let y=i[e];return y===void 0?(y={id:d.id,object:d,geometry:p,material:g,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:u},i[e]=y):(y.id=d.id,y.object=d,y.geometry=p,y.material=g,y.materialVariant=o(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=m,y.group=u),e++,y}function l(d,p,g,_,m,u,y){y.reversedDepth===!0&&(m=-m);let S=a(d,p,g,_,m,u);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):t.push(S)}function c(d,p,g,_,m,u){let y=a(d,p,g,_,m,u);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function h(d,p){t.length>1&&t.sort(d||$_),n.length>1&&n.sort(p||od),s.length>1&&s.sort(p||od)}function f(){for(let d=e,p=i.length;d<p;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function K_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ad,i.set(n,[o])):s>=r.length?(o=new ad,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function j_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new ot};break;case"SpotLight":t={position:new W,direction:new W,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function Q_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ev=0;function tv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function nv(i){let e=new j_,t=Q_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);let s=new W,r=new jt,o=new jt;function a(c){let h=0,f=0,d=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let p=0,g=0,_=0,m=0,u=0,y=0,S=0,v=0,C=0,A=0,x=0,T=0,P=0,I=0;c.sort(tv);for(let L=0,q=c.length;L<q;L++){let b=c[L],F=b.color,O=b.intensity,k=b.distance,Z=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===Vs?Z=b.shadow.map.texture:Z=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)h+=F.r*O,f+=F.g*O,d+=F.b*O;else if(b.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(b.sh.coefficients[Q],O);I++}else if(b.isSunLight){let Q=e.get(b);if(Q.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let X=b.shadow,J=t.get(b);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[g]=J,n.sunShadowMap[g]=Z;let fe=X.getViewportCount();for(let he=0;he<fe;he++)n.sunShadowMatrix[_+he]=X.getMatrix(he),n.sunShadowCascade[_+he]=X._cascadeData[he];_+=fe,g++}n.sun[p]=Q,p++}else if(b.isDirectionalLight){let Q=e.get(b);if(Q.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let X=b.shadow,J=t.get(b);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=Z,n.directionalShadowMatrix[m]=b.shadow.matrix,C++}n.directional[m]=Q,m++}else if(b.isSpotLight){let Q=e.get(b);Q.position.setFromMatrixPosition(b.matrixWorld),Q.color.copy(F).multiplyScalar(O),Q.distance=k,Q.coneCos=Math.cos(b.angle),Q.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),Q.decay=b.decay,n.spot[y]=Q;let X=b.shadow;if(b.map&&(n.spotLightMap[T]=b.map,T++,X.updateMatrices(b),b.castShadow&&P++),n.spotLightMatrix[y]=X.matrix,b.castShadow){let J=t.get(b);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,n.spotShadow[y]=J,n.spotShadowMap[y]=Z,x++}y++}else if(b.isRectAreaLight){let Q=e.get(b);Q.color.copy(F).multiplyScalar(O),Q.halfWidth.set(b.width*.5,0,0),Q.halfHeight.set(0,b.height*.5,0),n.rectArea[S]=Q,S++}else if(b.isPointLight){let Q=e.get(b);if(Q.color.copy(b.color).multiplyScalar(b.intensity),Q.distance=b.distance,Q.decay=b.decay,b.castShadow){let X=b.shadow,J=t.get(b);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,J.shadowCameraNear=X.camera.near,J.shadowCameraFar=X.camera.far,n.pointShadow[u]=J,n.pointShadowMap[u]=Z,n.pointShadowMatrix[u]=b.shadow.matrix,A++}n.point[u]=Q,u++}else if(b.isHemisphereLight){let Q=e.get(b);Q.skyColor.copy(b.color).multiplyScalar(O),Q.groundColor.copy(b.groundColor).multiplyScalar(O),n.hemi[v]=Q,v++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=et.LTC_FLOAT_1,n.rectAreaLTC2=et.LTC_FLOAT_2):(n.rectAreaLTC1=et.LTC_HALF_1,n.rectAreaLTC2=et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let R=n.hash;(R.sunLength!==p||R.directionalLength!==m||R.pointLength!==u||R.spotLength!==y||R.rectAreaLength!==S||R.hemiLength!==v||R.numSunShadows!==g||R.numDirectionalShadows!==C||R.numPointShadows!==A||R.numSpotShadows!==x||R.numSpotMaps!==T||R.numLightProbes!==I)&&(n.sun.length=p,n.directional.length=m,n.spot.length=y,n.rectArea.length=S,n.point.length=u,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+T-P,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=I,R.sunLength=p,R.directionalLength=m,R.pointLength=u,R.spotLength=y,R.rectAreaLength=S,R.hemiLength=v,R.numSunShadows=g,R.numDirectionalShadows=C,R.numPointShadows=A,R.numSpotShadows=x,R.numSpotMaps=T,R.numLightProbes=I,n.version=ev++)}function l(c,h){let f=0,d=0,p=0,g=0,_=0,m=0,u=h.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let v=c[y];if(v.isSunLight){let C=n.sun[f];C.direction.setFromMatrixPosition(v.matrixWorld),C.direction.transformDirection(u),f++}else if(v.isDirectionalLight){let C=n.directional[d];C.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(u),d++}else if(v.isSpotLight){let C=n.spot[g];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(u),C.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(u),g++}else if(v.isRectAreaLight){let C=n.rectArea[_];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(u),o.identity(),r.copy(v.matrixWorld),r.premultiply(u),o.extractRotation(r),C.halfWidth.set(v.width*.5,0,0),C.halfHeight.set(0,v.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let C=n.point[p];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(u),p++}else if(v.isHemisphereLight){let C=n.hemi[m];C.direction.setFromMatrixPosition(v.matrixWorld),C.direction.transformDirection(u),m++}}}return{setup:a,setupView:l,state:n}}function ld(i){let e=new nv(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function iv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new ld(i),e.set(s,[a])):r>=o.length?(a=new ld(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rv=`uniform sampler2D shadow_pass;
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
}`,ov=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],av=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],cd=new jt,aa=new W,qh=new W;function lv(i,e,t){let n=new Is,s=new Ve,r=new Ve,o=new qt,a=new ml,l=new gl,c={},h=t.maxTextureSize,f={[ks]:jn,[jn]:ks,[ti]:ti},d=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:sv,fragmentShader:rv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ft;g.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new _t(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jo;let u=this.type;this.render=function(A,x,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===ef&&(lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=jo);let P=i.getRenderTarget(),I=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),L=i.state;L.setBlending(cr),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let q=u!==this.type;q&&x.traverse(function(b){b.material&&(Array.isArray(b.material)?b.material.forEach(F=>F.needsUpdate=!0):b.material.needsUpdate=!0)});for(let b=0,F=A.length;b<F;b++){let O=A[b],k=O.shadow;if(k===void 0){lt("WebGLShadowMap:",O,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Z=k.getFrameExtents();s.multiply(Z),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,k.mapSize.y=r.y));let Q=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=Q,k.map===null||q===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===$r){if(O.isPointLight){lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new kn(s.x,s.y,{format:Vs,type:_i,minFilter:$n,magFilter:$n,generateMipmaps:!1}),k.map.texture.name=O.name+".shadowMap",k.map.depthTexture=new ps(s.x,s.y,ki),k.map.depthTexture.name=O.name+".shadowMapDepth",k.map.depthTexture.format=fs,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Fn,k.map.depthTexture.magFilter=Fn}else O.isPointLight?(k.map=new ca(s.x),k.map.depthTexture=new No(s.x,zi)):(k.map=new kn(s.x,s.y),k.map.depthTexture=new ps(s.x,s.y,zi)),k.map.depthTexture.name=O.name+".shadowMap",k.map.depthTexture.format=fs,this.type===jo?(k.map.depthTexture.compareFunction=Q?Lh:Ih,k.map.depthTexture.minFilter=$n,k.map.depthTexture.magFilter=$n):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Fn,k.map.depthTexture.magFilter=Fn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let X=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();O.isPointLight!==!0&&k.updateMatrices(O,T);let J=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:T.layers;for(let fe=0;fe<X;fe++){let he=k.getCamera(fe);if(O.isPointLight){let $=k.camera,ge=k.matrix,be=O.distance||$.far;be!==$.far&&($.far=be,$.updateProjectionMatrix()),aa.setFromMatrixPosition(O.matrixWorld),$.position.copy(aa),qh.copy($.position),qh.add(ov[fe]),$.up.copy(av[fe]),$.lookAt(qh),$.updateMatrixWorld(),ge.makeTranslation(-aa.x,-aa.y,-aa.z),cd.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),k._frustum.setFromProjectionMatrix(cd,$.coordinateSystem,$.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,fe),i.clear();else{fe===0&&(i.setRenderTarget(k.map),i.clear());let $=k.getViewport(fe);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),L.viewport(o)}n=k.getFrustum(fe),v(x,T,he,O,J,this.type)}k.isPointLightShadow!==!0&&this.type===$r&&y(k,T),k.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(P,I,R)};function y(A,x){let T=e.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new kn(s.x,s.y,{format:Vs,type:_i}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(x,null,T,d,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(x,null,T,p,_,null)}function S(A,x,T,P){let I=null,R=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)I=R;else if(I=T.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=I.uuid,q=x.uuid,b=c[L];b===void 0&&(b={},c[L]=b);let F=b[q];F===void 0&&(F=I.clone(),b[q]=F,x.addEventListener("dispose",C)),I=F}if(I.visible=x.visible,I.wireframe=x.wireframe,P===$r?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:f[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,T.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let L=i.properties.get(I);L.light=T}return I}function v(A,x,T,P,I,R){if(A.visible===!1)return;if(A.layers.test(I)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&R===$r)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let b=e.update(A),F=A.material;if(Array.isArray(F)){let O=b.groups;for(let k=0,Z=O.length;k<Z;k++){let Q=O[k],X=F[Q.materialIndex];if(X&&X.visible){let J=S(A,X,P,R);A.onBeforeShadow(i,A,x,T,b,J,Q),i.renderBufferDirect(T,null,b,J,A,Q),A.onAfterShadow(i,A,x,T,b,J,Q)}}}else if(F.visible){let O=S(A,F,P,R);A.onBeforeShadow(i,A,x,T,b,O,null),i.renderBufferDirect(T,null,b,O,A,null),A.onAfterShadow(i,A,x,T,b,O,null)}}let q=A.children;for(let b=0,F=q.length;b<F;b++)v(q[b],x,T,P,I,R)}function C(A){A.target.removeEventListener("dispose",C);for(let T in c){let P=c[T],I=A.target.uuid;I in P&&(P[I].dispose(),delete P[I])}}}function cv(i,e){function t(){let N=!1,le=new qt,ee=null,Ee=new qt(0,0,0,0);return{setMask:function(B){ee!==B&&!N&&(i.colorMask(B,B,B,B),ee=B)},setLocked:function(B){N=B},setClear:function(B,j,re,Ie,de){de===!0&&(B*=Ie,j*=Ie,re*=Ie),le.set(B,j,re,Ie),Ee.equals(le)===!1&&(i.clearColor(B,j,re,Ie),Ee.copy(le))},reset:function(){N=!1,ee=null,Ee.set(-1,0,0,0)}}}function n(){let N=!1,le=!1,ee=null,Ee=null,B=null;return{setReversed:function(j){if(le!==j){let re=e.get("EXT_clip_control");j?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT),le=j;let Ie=B;B=null,this.setClear(Ie)}},getReversed:function(){return le},setTest:function(j){j?ve(i.DEPTH_TEST):Ne(i.DEPTH_TEST)},setMask:function(j){ee!==j&&!N&&(i.depthMask(j),ee=j)},setFunc:function(j){if(le&&(j=Nf[j]),Ee!==j){switch(j){case Ya:i.depthFunc(i.NEVER);break;case Za:i.depthFunc(i.ALWAYS);break;case Ja:i.depthFunc(i.LESS);break;case Nr:i.depthFunc(i.LEQUAL);break;case $a:i.depthFunc(i.EQUAL);break;case Ka:i.depthFunc(i.GEQUAL);break;case ja:i.depthFunc(i.GREATER);break;case Qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=j}},setLocked:function(j){N=j},setClear:function(j){B!==j&&(B=j,le&&(j=1-j),i.clearDepth(j))},reset:function(){N=!1,ee=null,Ee=null,B=null,le=!1}}}function s(){let N=!1,le=null,ee=null,Ee=null,B=null,j=null,re=null,Ie=null,de=null;return{setTest:function(Be){N||(Be?ve(i.STENCIL_TEST):Ne(i.STENCIL_TEST))},setMask:function(Be){le!==Be&&!N&&(i.stencilMask(Be),le=Be)},setFunc:function(Be,ke,Fe){(ee!==Be||Ee!==ke||B!==Fe)&&(i.stencilFunc(Be,ke,Fe),ee=Be,Ee=ke,B=Fe)},setOp:function(Be,ke,Fe){(j!==Be||re!==ke||Ie!==Fe)&&(i.stencilOp(Be,ke,Fe),j=Be,re=ke,Ie=Fe)},setLocked:function(Be){N=Be},setClear:function(Be){de!==Be&&(i.clearStencil(Be),de=Be)},reset:function(){N=!1,le=null,ee=null,Ee=null,B=null,j=null,re=null,Ie=null,de=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},f={},d={},p=new WeakMap,g=[],_=null,m=!1,u=null,y=null,S=null,v=null,C=null,A=null,x=null,T=new ot(0,0,0),P=0,I=!1,R=null,L=null,q=null,b=null,F=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Z=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(Q)[1]),k=Z>=1):Q.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),k=Z>=2);let X=null,J={},fe=i.getParameter(i.SCISSOR_BOX),he=i.getParameter(i.VIEWPORT),$=new qt().fromArray(fe),ge=new qt().fromArray(he);function be(N,le,ee,Ee){let B=new Uint8Array(4),j=i.createTexture();i.bindTexture(N,j),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let re=0;re<ee;re++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,B):i.texImage2D(le+re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,B);return j}let _e={};_e[i.TEXTURE_2D]=be(i.TEXTURE_2D,i.TEXTURE_2D,1),_e[i.TEXTURE_CUBE_MAP]=be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[i.TEXTURE_2D_ARRAY]=be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_e[i.TEXTURE_3D]=be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(i.DEPTH_TEST),o.setFunc(Nr),Oe(!1),Le(hh),ve(i.CULL_FACE),Te(cr);function ve(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Ne(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function we(N,le){return d[N]!==le?(i.bindFramebuffer(N,le),d[N]=le,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=le),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=le),!0):!1}function Ce(N,le){let ee=g,Ee=!1;if(N){ee=p.get(le),ee===void 0&&(ee=[],p.set(le,ee));let B=N.textures;if(ee.length!==B.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let j=0,re=B.length;j<re;j++)ee[j]=i.COLOR_ATTACHMENT0+j;ee.length=B.length,Ee=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(ee)}function Re(N){return _!==N?(i.useProgram(N),_=N,!0):!1}let We={[hr]:i.FUNC_ADD,[nf]:i.FUNC_SUBTRACT,[sf]:i.FUNC_REVERSE_SUBTRACT};We[rf]=i.MIN,We[of]=i.MAX;let ne={[af]:i.ZERO,[lf]:i.ONE,[cf]:i.SRC_COLOR,[dh]:i.SRC_ALPHA,[mf]:i.SRC_ALPHA_SATURATE,[df]:i.DST_COLOR,[uf]:i.DST_ALPHA,[hf]:i.ONE_MINUS_SRC_COLOR,[ph]:i.ONE_MINUS_SRC_ALPHA,[pf]:i.ONE_MINUS_DST_COLOR,[ff]:i.ONE_MINUS_DST_ALPHA,[gf]:i.CONSTANT_COLOR,[xf]:i.ONE_MINUS_CONSTANT_COLOR,[_f]:i.CONSTANT_ALPHA,[vf]:i.ONE_MINUS_CONSTANT_ALPHA};function Te(N,le,ee,Ee,B,j,re,Ie,de,Be){if(N===cr){m===!0&&(Ne(i.BLEND),m=!1);return}if(m===!1&&(ve(i.BLEND),m=!0),N!==tf){if(N!==u||Be!==I){if((y!==hr||C!==hr)&&(i.blendEquation(i.FUNC_ADD),y=hr,C=hr),Be)switch(N){case Kr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gi:i.blendFunc(i.ONE,i.ONE);break;case uh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:pt("WebGLState: Invalid blending: ",N);break}else switch(N){case Kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uh:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fh:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",N);break}S=null,v=null,A=null,x=null,T.set(0,0,0),P=0,u=N,I=Be}return}B=B||le,j=j||ee,re=re||Ee,(le!==y||B!==C)&&(i.blendEquationSeparate(We[le],We[B]),y=le,C=B),(ee!==S||Ee!==v||j!==A||re!==x)&&(i.blendFuncSeparate(ne[ee],ne[Ee],ne[j],ne[re]),S=ee,v=Ee,A=j,x=re),(Ie.equals(T)===!1||de!==P)&&(i.blendColor(Ie.r,Ie.g,Ie.b,de),T.copy(Ie),P=de),u=N,I=!1}function Me(N,le){N.side===ti?Ne(i.CULL_FACE):ve(i.CULL_FACE);let ee=N.side===jn;le&&(ee=!ee),Oe(ee),N.blending===Kr&&N.transparent===!1?Te(cr):Te(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let Ee=N.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),qe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):Ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(N){R!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),R=N)}function Le(N){N!==ju?(ve(i.CULL_FACE),N!==L&&(N===hh?i.cullFace(i.BACK):N===Qu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ne(i.CULL_FACE),L=N}function je(N){N!==q&&(k&&i.lineWidth(N),q=N)}function qe(N,le,ee){N?(ve(i.POLYGON_OFFSET_FILL),(b!==le||F!==ee)&&(b=le,F=ee,o.getReversed()&&(le=-le,ee=-ee),i.polygonOffset(le,ee))):Ne(i.POLYGON_OFFSET_FILL)}function Qe(N){N?ve(i.SCISSOR_TEST):Ne(i.SCISSOR_TEST)}function nt(N){N===void 0&&(N=i.TEXTURE0+O-1),X!==N&&(i.activeTexture(N),X=N)}function Ke(N,le,ee){ee===void 0&&(X===null?ee=i.TEXTURE0+O-1:ee=X);let Ee=J[ee];Ee===void 0&&(Ee={type:void 0,texture:void 0},J[ee]=Ee),(Ee.type!==N||Ee.texture!==le)&&(X!==ee&&(i.activeTexture(ee),X=ee),i.bindTexture(N,le||_e[N]),Ee.type=N,Ee.texture=le)}function V(){let N=J[X];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ft(){try{i.compressedTexImage2D(...arguments)}catch(N){pt("WebGLState:",N)}}function me(){try{i.compressedTexImage3D(...arguments)}catch(N){pt("WebGLState:",N)}}function Ae(){try{i.texSubImage2D(...arguments)}catch(N){pt("WebGLState:",N)}}function pe(){try{i.texSubImage3D(...arguments)}catch(N){pt("WebGLState:",N)}}function He(){try{i.compressedTexSubImage2D(...arguments)}catch(N){pt("WebGLState:",N)}}function ae(){try{i.compressedTexSubImage3D(...arguments)}catch(N){pt("WebGLState:",N)}}function Ue(){try{i.texStorage2D(...arguments)}catch(N){pt("WebGLState:",N)}}function E(){try{i.texStorage3D(...arguments)}catch(N){pt("WebGLState:",N)}}function M(){try{i.texImage2D(...arguments)}catch(N){pt("WebGLState:",N)}}function z(){try{i.texImage3D(...arguments)}catch(N){pt("WebGLState:",N)}}function Y(N){return f[N]!==void 0?f[N]:i.getParameter(N)}function ue(N,le){f[N]!==le&&(i.pixelStorei(N,le),f[N]=le)}function ye(N){$.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),$.copy(N))}function D(N){ge.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ge.copy(N))}function U(N,le){let ee=c.get(le);ee===void 0&&(ee=new WeakMap,c.set(le,ee));let Ee=ee.get(N);Ee===void 0&&(Ee=i.getUniformBlockIndex(le,N.name),i.uniformBlockBinding(le,Ee,Ee),ee.set(N,Ee))}function H(N,le,ee){let B=c.get(le).get(N);l[B]!==ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,B,ee),l[B]=ee)}function oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},X=null,J={},d={},l={},p=new WeakMap,g=[],_=null,m=!1,u=null,y=null,S=null,v=null,C=null,A=null,x=null,T=new ot(0,0,0),P=0,I=!1,R=null,L=null,q=null,b=null,F=null,$.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ve,disable:Ne,bindFramebuffer:we,drawBuffers:Ce,useProgram:Re,setBlending:Te,setMaterial:Me,setFlipSided:Oe,setCullFace:Le,setLineWidth:je,setPolygonOffset:qe,setScissorTest:Qe,activeTexture:nt,bindTexture:Ke,unbindTexture:V,compressedTexImage2D:ft,compressedTexImage3D:me,texImage2D:M,texImage3D:z,pixelStorei:ue,getParameter:Y,updateUBOMapping:U,uniformBlockBinding:H,texStorage2D:Ue,texStorage3D:E,texSubImage2D:Ae,texSubImage3D:pe,compressedTexSubImage2D:He,compressedTexSubImage3D:ae,scissor:ye,viewport:D,reset:oe}}function hv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ve,h=new WeakMap,f=new Set,d,p=new WeakMap,g=new Set,_=new FinalizationRegistry(E=>g.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(E,M){return m?new OffscreenCanvas(E,M):Fr("canvas")}function y(E,M,z){let Y=1,ue=Ue(E);if((ue.width>z||ue.height>z)&&(Y=z/Math.max(ue.width,ue.height)),Y<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ye=Math.floor(Y*ue.width),D=Math.floor(Y*ue.height);d===void 0&&(d=u(ye,D));let U=M?u(ye,D):d;return U.width=ye,U.height=D,U.getContext("2d").drawImage(E,0,0,ye,D),lt("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ye+"x"+D+")."),U}else return"data"in E&&lt("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),E;return E}function S(E){return E.generateMipmaps}function v(E){i.generateMipmap(E)}function C(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(E,M,z,Y,ue,ye=!1){if(E!==null){if(i[E]!==void 0)return i[E];lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let D;Y&&(D=e.get("EXT_texture_norm16"),D||lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let U=M;if(M===i.RED&&(z===i.FLOAT&&(U=i.R32F),z===i.HALF_FLOAT&&(U=i.R16F),z===i.UNSIGNED_BYTE&&(U=i.R8),z===i.UNSIGNED_SHORT&&D&&(U=D.R16_EXT),z===i.SHORT&&D&&(U=D.R16_SNORM_EXT)),M===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(U=i.R8UI),z===i.UNSIGNED_SHORT&&(U=i.R16UI),z===i.UNSIGNED_INT&&(U=i.R32UI),z===i.BYTE&&(U=i.R8I),z===i.SHORT&&(U=i.R16I),z===i.INT&&(U=i.R32I)),M===i.RG&&(z===i.FLOAT&&(U=i.RG32F),z===i.HALF_FLOAT&&(U=i.RG16F),z===i.UNSIGNED_BYTE&&(U=i.RG8),z===i.UNSIGNED_SHORT&&D&&(U=D.RG16_EXT),z===i.SHORT&&D&&(U=D.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(U=i.RG8UI),z===i.UNSIGNED_SHORT&&(U=i.RG16UI),z===i.UNSIGNED_INT&&(U=i.RG32UI),z===i.BYTE&&(U=i.RG8I),z===i.SHORT&&(U=i.RG16I),z===i.INT&&(U=i.RG32I)),M===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(U=i.RGB8UI),z===i.UNSIGNED_SHORT&&(U=i.RGB16UI),z===i.UNSIGNED_INT&&(U=i.RGB32UI),z===i.BYTE&&(U=i.RGB8I),z===i.SHORT&&(U=i.RGB16I),z===i.INT&&(U=i.RGB32I)),M===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(U=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(U=i.RGBA16UI),z===i.UNSIGNED_INT&&(U=i.RGBA32UI),z===i.BYTE&&(U=i.RGBA8I),z===i.SHORT&&(U=i.RGBA16I),z===i.INT&&(U=i.RGBA32I)),M===i.RGB&&(z===i.UNSIGNED_SHORT&&D&&(U=D.RGB16_EXT),z===i.SHORT&&D&&(U=D.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(U=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(U=i.R11F_G11F_B10F)),M===i.RGBA){let H=ye?Eo:Dt.getTransfer(ue);z===i.FLOAT&&(U=i.RGBA32F),z===i.HALF_FLOAT&&(U=i.RGBA16F),z===i.UNSIGNED_BYTE&&(U=H===Vt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&D&&(U=D.RGBA16_EXT),z===i.SHORT&&D&&(U=D.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(U=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(U=i.RGB5_A1)}return(U===i.R16F||U===i.R32F||U===i.RG16F||U===i.RG32F||U===i.RGBA16F||U===i.RGBA32F)&&e.get("EXT_color_buffer_float"),U}function x(E,M){let z;return E?M===null||M===zi||M===fr?z=i.DEPTH24_STENCIL8:M===ki?z=i.DEPTH32F_STENCIL8:M===Qr&&(z=i.DEPTH24_STENCIL8,lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===zi||M===fr?z=i.DEPTH_COMPONENT24:M===ki?z=i.DEPTH_COMPONENT32F:M===Qr&&(z=i.DEPTH_COMPONENT16),z}function T(E,M){return S(E)===!0||E.isFramebufferTexture&&E.minFilter!==Fn&&E.minFilter!==$n?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function P(E){let M=new WeakRef(E);n.get(E).__ref=M,g.add(M),_.register(E,M,M)}function I(E){let M=n.get(E).__ref;M!==void 0&&(g.delete(M),_.unregister(M))}function R(E){q(E.target)}function L(E){b(E.target)}function q(E){E.removeEventListener("dispose",R),I(E),O(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&f.delete(E)}function b(E){E.removeEventListener("dispose",L),I(E),Z(E)}function F(){for(let E of g){let M=E.deref();M!==void 0&&(M.isRenderTarget===!0?b(M):q(M))}g.clear(),f.clear()}function O(E){let M=n.get(E);if(M.__webglInit===void 0)return;let z=E.source,Y=p.get(z);if(Y){let ue=Y[M.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&k(E),Object.keys(Y).length===0&&p.delete(z)}n.remove(E)}function k(E){let M=n.get(E);i.deleteTexture(M.__webglTexture);let z=E.source,Y=p.get(z);delete Y[M.__cacheKey],o.memory.textures--}function Z(E){let M=n.get(E);M.__depthDisposeCallback&&M.__depthDisposeCallback();let z=E.depthTexture;if(z&&z.renderTarget===E&&q(z),E.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(M.__webglFramebuffer[ue]))for(let ye=0;ye<M.__webglFramebuffer[ue].length;ye++)i.deleteFramebuffer(M.__webglFramebuffer[ue][ye]);else i.deleteFramebuffer(M.__webglFramebuffer[ue]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ue])}else{if(Array.isArray(M.__webglFramebuffer))for(let ue=0;ue<M.__webglFramebuffer.length;ue++)i.deleteFramebuffer(M.__webglFramebuffer[ue]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ue=0;ue<M.__webglColorRenderbuffer.length;ue++)M.__webglColorRenderbuffer[ue]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ue]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Y=E.textures;for(let ue=0,ye=Y.length;ue<ye;ue++){let D=n.get(Y[ue]);D.__webglTexture&&(i.deleteTexture(D.__webglTexture),o.memory.textures--),n.remove(Y[ue])}n.remove(E)}let Q=0;function X(){Q=0}function J(){return Q}function fe(E){Q=E}function he(){let E=Q;return E>=s.maxTextures&&lt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,E}function $(E){let M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.mipmapsAutoUpdate),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function ge(E,M){let z=n.get(E);if(E.isVideoTexture&&He(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&z.__version!==E.version){let Y=E.image;if(Y===null)lt("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)lt("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(z,E,M);return}}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+M)}function be(E,M){let z=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){Me(z,E,M);return}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+M)}function _e(E,M){let z=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){Me(z,E,M);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+M)}function ve(E,M){let z=n.get(E);if(E.version>0&&z.__version!==E.version){Oe(z,E,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+M)}let Ne={[el]:i.REPEAT,[Zi]:i.CLAMP_TO_EDGE,[tl]:i.MIRRORED_REPEAT},we={[Fn]:i.NEAREST,[Sf]:i.NEAREST_MIPMAP_NEAREST,[Qo]:i.NEAREST_MIPMAP_LINEAR,[$n]:i.LINEAR,[Rl]:i.LINEAR_MIPMAP_NEAREST,[xi]:i.LINEAR_MIPMAP_LINEAR},Ce={[Af]:i.NEVER,[Dh]:i.ALWAYS,[Ef]:i.LESS,[Ih]:i.LEQUAL,[Cf]:i.EQUAL,[Lh]:i.GEQUAL,[Rf]:i.GREATER,[Pf]:i.NOTEQUAL};function Re(E,M){if(M.type===ki&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===$n||M.magFilter===Rl||M.magFilter===Qo||M.magFilter===xi||M.minFilter===$n||M.minFilter===Rl||M.minFilter===Qo||M.minFilter===xi)&&lt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,Ne[M.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Ne[M.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Ne[M.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,we[M.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,we[M.minFilter]),M.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ce[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Fn||M.minFilter!==Qo&&M.minFilter!==xi||M.type===ki&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function We(E,M){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",R),P(M));let Y=M.source,ue=p.get(Y);ue===void 0&&(ue={},p.set(Y,ue));let ye=$(M);if(ye!==E.__cacheKey){ue[ye]===void 0&&(ue[ye]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),ue[ye].usedTimes++;let D=ue[E.__cacheKey];D!==void 0&&(ue[E.__cacheKey].usedTimes--,D.usedTimes===0&&k(M)),E.__cacheKey=ye,E.__webglTexture=ue[ye].texture}return z}function ne(E,M,z){return Math.floor(Math.floor(E/z)/M)}function Te(E,M,z,Y){let ye=E.updateRanges;if(ye.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,z,Y,M.data);else{ye.sort((N,le)=>N.start-le.start);let D=0;for(let N=1;N<ye.length;N++){let le=ye[D],ee=ye[N],Ee=le.start+le.count,B=ne(ee.start,M.width,4),j=ne(le.start,M.width,4);ee.start<=Ee+1&&B===j&&ne(ee.start+ee.count-1,M.width,4)===B?le.count=Math.max(le.count,ee.start+ee.count-le.start):(++D,ye[D]=ee)}ye.length=D+1;let U=t.getParameter(i.UNPACK_ROW_LENGTH),H=t.getParameter(i.UNPACK_SKIP_PIXELS),oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let N=0,le=ye.length;N<le;N++){let ee=ye[N],Ee=Math.floor(ee.start/4),B=Math.ceil(ee.count/4),j=Ee%M.width,re=Math.floor(Ee/M.width),Ie=B,de=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,re),t.texSubImage2D(i.TEXTURE_2D,0,j,re,Ie,de,z,Y,M.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,U),t.pixelStorei(i.UNPACK_SKIP_PIXELS,H),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function Me(E,M,z){let Y=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Y=i.TEXTURE_3D);let ue=We(E,M),ye=M.source;t.bindTexture(Y,E.__webglTexture,i.TEXTURE0+z);let D=n.get(ye);if(ye.version!==D.__version||ue===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let de=Dt.getPrimaries(Dt.workingColorSpace),Be=M.colorSpace===xs?null:Dt.getPrimaries(M.colorSpace),ke=M.colorSpace===xs||de===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let H=y(M.image,!1,s.maxTextureSize);H=ae(M,H);let oe=r.convert(M.format,M.colorSpace),N=r.convert(M.type),le=A(M.internalFormat,oe,N,M.normalized,M.colorSpace,M.isVideoTexture);Re(Y,M);let ee,Ee=M.mipmaps,B=M.isVideoTexture!==!0,j=D.__version===void 0||ue===!0,re=ye.dataReady,Ie=T(M,H);if(M.isDepthTexture)le=x(M.format===gs,M.type),j&&(B?t.texStorage2D(i.TEXTURE_2D,1,le,H.width,H.height):t.texImage2D(i.TEXTURE_2D,0,le,H.width,H.height,0,oe,N,null));else if(M.isDataTexture)if(Ee.length>0){B&&j&&t.texStorage2D(i.TEXTURE_2D,Ie,le,Ee[0].width,Ee[0].height);for(let de=0,Be=Ee.length;de<Be;de++)ee=Ee[de],B?re&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ee.width,ee.height,oe,N,ee.data):t.texImage2D(i.TEXTURE_2D,de,le,ee.width,ee.height,0,oe,N,ee.data);M.generateMipmaps=!1}else B?(j&&t.texStorage2D(i.TEXTURE_2D,Ie,le,H.width,H.height),re&&Te(M,H,oe,N)):t.texImage2D(i.TEXTURE_2D,0,le,H.width,H.height,0,oe,N,H.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){B&&j&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,le,Ee[0].width,Ee[0].height,H.depth);for(let de=0,Be=Ee.length;de<Be;de++)if(ee=Ee[de],M.format!==vi)if(oe!==null)if(B){if(re)if(M.layerUpdates.size>0){let ke=Wh(ee.width,ee.height,M.format,M.type);for(let Fe of M.layerUpdates){let st=ee.data.subarray(Fe*ke/ee.data.BYTES_PER_ELEMENT,(Fe+1)*ke/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,Fe,ee.width,ee.height,1,oe,st)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,ee.width,ee.height,H.depth,oe,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,le,ee.width,ee.height,H.depth,0,ee.data,0,0);else lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,ee.width,ee.height,H.depth,oe,N,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,le,ee.width,ee.height,H.depth,0,oe,N,ee.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{B&&j&&t.texStorage2D(i.TEXTURE_2D,Ie,le,Ee[0].width,Ee[0].height);for(let de=0,Be=Ee.length;de<Be;de++)ee=Ee[de],M.format!==vi?oe!==null?B?re&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,ee.width,ee.height,oe,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,de,le,ee.width,ee.height,0,ee.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?re&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ee.width,ee.height,oe,N,ee.data):t.texImage2D(i.TEXTURE_2D,de,le,ee.width,ee.height,0,oe,N,ee.data)}else if(M.isDataArrayTexture)if(B){if(j&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,le,H.width,H.height,H.depth),re)if(M.layerUpdates.size>0){let de=Wh(H.width,H.height,M.format,M.type);for(let Be of M.layerUpdates){let ke=H.data.subarray(Be*de/H.data.BYTES_PER_ELEMENT,(Be+1)*de/H.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Be,H.width,H.height,1,oe,N,ke)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,oe,N,H.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,le,H.width,H.height,H.depth,0,oe,N,H.data);else if(M.isData3DTexture)B?(j&&t.texStorage3D(i.TEXTURE_3D,Ie,le,H.width,H.height,H.depth),re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,oe,N,H.data)):t.texImage3D(i.TEXTURE_3D,0,le,H.width,H.height,H.depth,0,oe,N,H.data);else if(M.isFramebufferTexture){if(j)if(B)t.texStorage2D(i.TEXTURE_2D,Ie,le,H.width,H.height);else{let de=H.width,Be=H.height;for(let ke=0;ke<Ie;ke++)t.texImage2D(i.TEXTURE_2D,ke,le,de,Be,0,oe,N,null),de>>=1,Be>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let de=i.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),H.parentNode!==de){de.appendChild(H),f.add(M),de.onpaint=Be=>{let ke=Be.changedElements;for(let Fe of f)ke.includes(Fe.image)&&(Fe.needsUpdate=!0)},de.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,H);else{let ke=i.RGBA,Fe=i.RGBA,st=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ke,Fe,st,H)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(B&&j){let de=Ue(Ee[0]);t.texStorage2D(i.TEXTURE_2D,Ie,le,de.width,de.height)}for(let de=0,Be=Ee.length;de<Be;de++)ee=Ee[de],B?re&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,oe,N,ee):t.texImage2D(i.TEXTURE_2D,de,le,oe,N,ee);M.generateMipmaps=!1}else if(B){if(j){let de=Ue(H);t.texStorage2D(i.TEXTURE_2D,Ie,le,de.width,de.height)}re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,N,H)}else t.texImage2D(i.TEXTURE_2D,0,le,oe,N,H);S(M)&&M.mipmapsAutoUpdate===!0&&v(Y),D.__version=ye.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function Oe(E,M,z){if(M.image.length!==6)return;let Y=We(E,M),ue=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+z);let ye=n.get(ue);if(ue.version!==ye.__version||Y===!0){t.activeTexture(i.TEXTURE0+z);let D=Dt.getPrimaries(Dt.workingColorSpace),U=M.colorSpace===xs?null:Dt.getPrimaries(M.colorSpace),H=M.colorSpace===xs||D===U?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let oe=M.isCompressedTexture||M.image[0].isCompressedTexture,N=M.image[0]&&M.image[0].isDataTexture,le=[];for(let Fe=0;Fe<6;Fe++)!oe&&!N?le[Fe]=y(M.image[Fe],!0,s.maxCubemapSize):le[Fe]=N?M.image[Fe].image:M.image[Fe],le[Fe]=ae(M,le[Fe]);let ee=le[0],Ee=r.convert(M.format,M.colorSpace),B=r.convert(M.type),j=A(M.internalFormat,Ee,B,M.normalized,M.colorSpace),re=M.isVideoTexture!==!0,Ie=ye.__version===void 0||Y===!0,de=ue.dataReady,Be=T(M,ee);Re(i.TEXTURE_CUBE_MAP,M);let ke;if(M.isDepthTexture){if(j=x(M.format===gs,M.type),Ie)if(re)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,j,ee.width,ee.height);else for(let Fe=0;Fe<6;Fe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,j,ee.width,ee.height,0,Ee,B,null)}else if(oe){re&&Ie&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,j,ee.width,ee.height);for(let Fe=0;Fe<6;Fe++){ke=le[Fe].mipmaps;for(let st=0;st<ke.length;st++){let Pt=ke[st];M.format!==vi?Ee!==null?re?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,st,0,0,Pt.width,Pt.height,Ee,Pt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,st,j,Pt.width,Pt.height,0,Pt.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,st,0,0,Pt.width,Pt.height,Ee,B,Pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,st,j,Pt.width,Pt.height,0,Ee,B,Pt.data)}}}else{if(ke=M.mipmaps,re&&Ie){ke.length>0&&Be++;let Fe=Ue(le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,j,Fe.width,Fe.height)}for(let Fe=0;Fe<6;Fe++)if(N){re?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,le[Fe].width,le[Fe].height,Ee,B,le[Fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,j,le[Fe].width,le[Fe].height,0,Ee,B,le[Fe].data);for(let st=0;st<ke.length;st++){let Zt=ke[st].image[Fe].image;re?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,st+1,0,0,Zt.width,Zt.height,Ee,B,Zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,st+1,j,Zt.width,Zt.height,0,Ee,B,Zt.data)}}else{re?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,Ee,B,le[Fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,j,Ee,B,le[Fe]);for(let st=0;st<ke.length;st++){let Pt=ke[st];re?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,st+1,0,0,Ee,B,Pt.image[Fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,st+1,j,Ee,B,Pt.image[Fe])}}}S(M)&&M.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),ye.__version=ue.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function Le(E,M,z,Y,ue,ye){let D=r.convert(z.format,z.colorSpace),U=r.convert(z.type),H=A(z.internalFormat,D,U,z.normalized,z.colorSpace),oe=n.get(M),N=n.get(z);if(N.__renderTarget=M,!oe.__hasExternalTextures){let le=Math.max(1,M.width>>ye),ee=Math.max(1,M.height>>ye);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,ye,H,le,ee,M.depth,0,D,U,null):t.texImage2D(ue,ye,H,le,ee,0,D,U,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),pe(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,ue,N.__webglTexture,0,Ae(M)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,ue,N.__webglTexture,ye),t.bindFramebuffer(i.FRAMEBUFFER,null)}function je(E,M,z){if(i.bindRenderbuffer(i.RENDERBUFFER,E),M.depthBuffer){let Y=M.depthTexture,ue=Y&&Y.isDepthTexture?Y.type:null,ye=x(M.stencilBuffer,ue),D=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pe(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(M),ye,M.width,M.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(M),ye,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ye,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,E)}else{let Y=M.textures;for(let ue=0;ue<Y.length;ue++){let ye=Y[ue],D=r.convert(ye.format,ye.colorSpace),U=r.convert(ye.type),H=A(ye.internalFormat,D,U,ye.normalized,ye.colorSpace);pe(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(M),H,M.width,M.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(M),H,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,H,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qe(E,M,z){let Y=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ue=n.get(M.depthTexture);ue.__renderTarget=M;let ye=Y?M.depthTexture.image[0]:M.depthTexture.image;(!ue.__webglTexture||ye.width!==M.width||ye.height!==M.height)&&(ye.width=M.width,ye.height=M.height,M.depthTexture.needsUpdate=!0),Y?ve(M.depthTexture,0):ge(M.depthTexture,0);let D=ue.__webglTexture,U=Ae(M),H=Y?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,oe=M.depthTexture.format===gs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===fs)pe(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,H,D,0,U):i.framebufferTexture2D(i.FRAMEBUFFER,oe,H,D,0);else if(M.depthTexture.format===gs)pe(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,H,D,0,U):i.framebufferTexture2D(i.FRAMEBUFFER,oe,H,D,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(E){let M=n.get(E),z=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){let Y=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Y){let ue=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Y.removeEventListener("dispose",ue)};Y.addEventListener("dispose",ue),M.__depthDisposeCallback=ue}M.__boundDepthTexture=Y}if(E.depthTexture&&!M.__autoAllocateDepthBuffer)if(z)for(let Y=0;Y<6;Y++)qe(M.__webglFramebuffer[Y],E,Y);else E.texture.mipmaps.length>0?qe(M.__webglFramebuffer[0],E,0):qe(M.__webglFramebuffer,E,0);else if(z){M.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Y]),M.__webglDepthbuffer[Y]===void 0)M.__webglDepthbuffer[Y]=i.createRenderbuffer(),je(M.__webglDepthbuffer[Y],E,!1);else{let ue=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=M.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ye)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),je(M.__webglDepthbuffer,E,!1);else{let ue=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ye)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(E,M,z){let Y=n.get(E);M!==void 0&&Le(Y.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Qe(E)}function Ke(E){let M=E.texture,z=n.get(E),Y=n.get(M);E.addEventListener("dispose",L),P(E);let ue=E.textures,ye=E.isWebGLCubeRenderTarget===!0,D=ue.length>1;if(D||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=M.version,o.memory.textures++),ye){z.__webglFramebuffer=[];for(let U=0;U<6;U++)if(M.mipmaps.length>0){z.__webglFramebuffer[U]=[];for(let H=0;H<M.mipmaps.length;H++)z.__webglFramebuffer[U][H]=i.createFramebuffer()}else z.__webglFramebuffer[U]=i.createFramebuffer()}else{if(M.mipmaps.length>0){z.__webglFramebuffer=[];for(let U=0;U<M.mipmaps.length;U++)z.__webglFramebuffer[U]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(D)for(let U=0,H=ue.length;U<H;U++){let oe=n.get(ue[U]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&pe(E)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let U=0;U<ue.length;U++){let H=ue[U];z.__webglColorRenderbuffer[U]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[U]);let oe=r.convert(H.format,H.colorSpace),N=r.convert(H.type),le=A(H.internalFormat,oe,N,H.normalized,H.colorSpace,E.isXRRenderTarget===!0),ee=Ae(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,le,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+U,i.RENDERBUFFER,z.__webglColorRenderbuffer[U])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),je(z.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ye){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Re(i.TEXTURE_CUBE_MAP,M);for(let U=0;U<6;U++)if(M.mipmaps.length>0)for(let H=0;H<M.mipmaps.length;H++)Le(z.__webglFramebuffer[U][H],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+U,H);else Le(z.__webglFramebuffer[U],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);S(M)?v(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(D){for(let U=0,H=ue.length;U<H;U++){let oe=ue[U],N=n.get(oe),le=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(le=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,N.__webglTexture),Re(le,oe),Le(z.__webglFramebuffer,E,oe,i.COLOR_ATTACHMENT0+U,le,0),S(oe)&&v(le)}t.unbindTexture()}else{let U=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(U=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,Y.__webglTexture),Re(U,M),M.mipmaps.length>0)for(let H=0;H<M.mipmaps.length;H++)Le(z.__webglFramebuffer[H],E,M,i.COLOR_ATTACHMENT0,U,H);else Le(z.__webglFramebuffer,E,M,i.COLOR_ATTACHMENT0,U,0);S(M)?v(U):M.mipmaps.length>0&&i.texParameteri(U,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&Qe(E)}function V(E){let M=E.textures;for(let z=0,Y=M.length;z<Y;z++){let ue=M[z];if(S(ue)&&ue.mipmapsAutoUpdate===!0){let ye=C(E),D=n.get(ue).__webglTexture;t.bindTexture(ye,D),v(ye),t.unbindTexture()}}}let ft=[];function me(E){if(E.samples>0){if(pe(E)===!1){let M=E.textures,z=E.width,Y=E.height,ue=i.COLOR_BUFFER_BIT,ye=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,D=n.get(E),U=M.length>1;if(U)for(let oe=0;oe<M.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,D.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,D.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,D.__webglFramebuffer);for(let oe=0;oe<M.length;oe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),U){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,D.__webglColorRenderbuffer[oe]);let N=n.get(M[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,z,Y,0,0,z,Y,ue,i.NEAREST),l===!0&&(ft.length=0,ft.push(i.COLOR_ATTACHMENT0+oe),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&ft.push(ye),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ft))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),U)for(let oe=0;oe<M.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,D.__webglColorRenderbuffer[oe]);let N=n.get(M[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,N,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,D.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let M=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ae(E){return Math.min(s.maxSamples,E.samples)}function pe(E){let M=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function He(E){let M=o.render.frame;h.get(E)!==M&&(h.set(E,M),E.update())}function ae(E,M){let z=E.colorSpace,Y=E.format,ue=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==Ao&&z!==xs&&(Dt.getTransfer(z)===Vt?(Y!==vi||ue!==ni)&&lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",z)),M}function Ue(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=he,this.resetTextureUnits=X,this.getTextureUnits=J,this.setTextureUnits=fe,this.setTexture2D=ge,this.setTexture2DArray=be,this.setTexture3D=_e,this.setTextureCube=ve,this.rebindTextures=nt,this.setupRenderTarget=Ke,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=pe,this.dispose=F}function uv(i,e){function t(n,s=xs){let r,o=Dt.getTransfer(s);if(n===ni)return i.UNSIGNED_BYTE;if(n===Il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ah)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Eh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wh)return i.BYTE;if(n===Th)return i.SHORT;if(n===Qr)return i.UNSIGNED_SHORT;if(n===Pl)return i.INT;if(n===zi)return i.UNSIGNED_INT;if(n===ki)return i.FLOAT;if(n===_i)return i.HALF_FLOAT;if(n===Ch)return i.ALPHA;if(n===Rh)return i.RGB;if(n===vi)return i.RGBA;if(n===fs)return i.DEPTH_COMPONENT;if(n===gs)return i.DEPTH_STENCIL;if(n===Ph)return i.RED;if(n===Dl)return i.RED_INTEGER;if(n===Vs)return i.RG;if(n===Nl)return i.RG_INTEGER;if(n===Ul)return i.RGBA_INTEGER;if(n===ea||n===ta||n===na||n===ia)if(o===Vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fl||n===Ol||n===Bl||n===zl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kl||n===Gl||n===Vl||n===Hl||n===Wl||n===sa||n===Xl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kl||n===Gl)return o===Vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vl)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Hl)return r.COMPRESSED_R11_EAC;if(n===Wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===sa)return r.COMPRESSED_RG11_EAC;if(n===Xl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===jl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ql)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yl)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zl)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jl)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$l)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kl)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jl)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ql)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ec)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ic)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oc||n===ac||n===lc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===oc)return o===Vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cc||n===hc||n===ra||n===uc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var fv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dv=`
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

}`,Qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Uo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mn({vertexShader:fv,fragmentShader:dv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eu=class extends $i{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,p=null,g=null,_=typeof XRWebGLBinding<"u",m=new Qh,u={},y=t.getContextAttributes(),S=null,v=null,C=[],A=[],x=new Ve,T=null,P=null,I=new Un;I.viewport=new qt;let R=new Un;R.viewport=new qt;let L=[I,R],q=new El,b=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ge=C[$];return ge===void 0&&(ge=new Gr,C[$]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function($){let ge=C[$];return ge===void 0&&(ge=new Gr,C[$]=ge),ge.getGripSpace()},this.getHand=function($){let ge=C[$];return ge===void 0&&(ge=new Gr,C[$]=ge),ge.getHandSpace()};function O($){let ge=A.indexOf($.inputSource);if(ge===-1)return;let be=C[ge];be!==void 0&&(be.update($.inputSource,$.frame,c||o),be.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Z);for(let $=0;$<C.length;$++){let ge=A[$];ge!==null&&(A[$]=null,C[$].disconnect(ge))}b=null,F=null,m.reset();for(let $ in u)delete u[$];if(e.setRenderTarget(S),p=null,d=null,f=null,s=null,v=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(x.width,x.height,!1),P!==null){let $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Z),y.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,_e=null,ve=null;y.depth&&(ve=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=y.stencil?gs:fs,_e=y.stencil?fr:zi);let Ne={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Ne),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new kn(d.textureWidth,d.textureHeight,{format:vi,type:ni,depthTexture:new ps(d.textureWidth,d.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let be={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new kn(p.framebufferWidth,p.framebufferHeight,{format:vi,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),he.setContext(s),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z($){for(let ge=0;ge<$.removed.length;ge++){let be=$.removed[ge],_e=A.indexOf(be);_e>=0&&(A[_e]=null,C[_e].disconnect(be))}for(let ge=0;ge<$.added.length;ge++){let be=$.added[ge],_e=A.indexOf(be);if(_e===-1){for(let Ne=0;Ne<C.length;Ne++)if(Ne>=A.length){A.push(be),_e=Ne;break}else if(A[Ne]===null){A[Ne]=be,_e=Ne;break}if(_e===-1)break}let ve=C[_e];ve&&ve.connect(be)}}function Q($,ge){ge===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ge.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ge=$.near,be=$.far;m.texture!==null&&(m.depthNear>0&&(ge=m.depthNear),m.depthFar>0&&(be=m.depthFar)),q.near=R.near=I.near=ge,q.far=R.far=I.far=be,(b!==q.near||F!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),b=q.near,F=q.far),q.layers.mask=$.layers.mask|6,I.layers.mask=q.layers.mask&-5,R.layers.mask=q.layers.mask&-3;let _e=$.parent,ve=q.cameras;Q(q,_e);for(let Ne=0;Ne<ve.length;Ne++)Q(ve[Ne],_e);q.projectionMatrix.copy(I.projectionMatrix),q.projectionMatrixInverse.copy(I.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),X($,q,_e)};function X($,ge,be){be===null?$.matrix.copy(ge.matrixWorld):($.matrix.copy(be.matrixWorld),$.matrix.invert(),$.matrix.multiply(ge.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ge.projectionMatrix),$.projectionMatrixInverse.copy(ge.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Br*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(q)},this.getCameraTexture=function($){return u[$]};let J=null;function fe($,ge){if(h=ge.getViewerPose(c||o),g=ge,h!==null){let be=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let _e=!1;be.length!==q.cameras.length&&(q.cameras.length=0,_e=!0);for(let Ce=0;Ce<be.length;Ce++){let Re=be[Ce],We=null;if(p!==null)We=p.getViewport(Re);else{let Te=f.getViewSubImage(d,Re);We=Te.viewport,Ce===0&&(e.setRenderTargetTextures(v,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(v))}let ne=L[Ce];ne===void 0&&(ne=new Un,ne.layers.enable(Ce),ne.viewport=new qt,L[Ce]=ne),ne.matrix.fromArray(Re.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Re.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(We.x,We.y,We.width,We.height),Ce===0&&(q.matrix.copy(ne.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),_e===!0&&q.cameras.push(ne)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Ce=f.getDepthInformation(be[0]);Ce&&Ce.isValid&&Ce.texture&&m.init(Ce,s.renderState)}if(ve&&ve.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let Ce=0;Ce<be.length;Ce++){let Re=be[Ce].camera;if(Re){let We=u[Re];We||(We=new Uo,u[Re]=We);let ne=f.getCameraImage(Re);We.sourceTexture=ne}}}}for(let be=0;be<C.length;be++){let _e=A[be],ve=C[be];_e!==null&&ve!==void 0&&ve.update(_e,ge,c||o)}J&&J($,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),g=null}let he=new hd;he.setAnimationLoop(fe),this.setAnimationLoop=function($){J=$},this.dispose=function(){}}},pv=new jt,yd=new xt;yd.set(-1,0,0,0,1,0,0,0,1);function mv(i,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Gh(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,y,S,v){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(m,u):u.isMeshLambertMaterial?(r(m,u),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(m,u),f(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(m,u),d(m,u),u.isMeshPhysicalMaterial&&p(m,u,v)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),_(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?l(m,u,y,S):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===jn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===jn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let y=e.get(u),S=y.envMap,v=y.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(pv.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(yd),m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,y,S){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*y,m.scale.value=S*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function f(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function d(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,y){m.ior.value=u.ior,u.diffuseRoughness>0&&(m.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===jn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.retroreflectivity>0&&(m.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function _(m,u){let y=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gv(i,e,t,n){let s={},r={};function o(y,S){let v=S.program;n.uniformBlockBinding(y,v,s[y.id])}function a(y,S){let v=s[y.id];v===void 0&&(g(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",m));let C=S.program;n.updateUBOMapping(y,C);let A=e.render.frame;r[y.id]!==A&&(c(y),r[y.id]=A)}function l(y){let S=i.createBuffer(),v=y.__size,C=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,v,C),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(y){let S=s[y.id],v=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let A=0,x=v.length;A<x;A++){let T=v[A];if(Array.isArray(T))for(let P=0,I=T.length;P<I;P++)h(T[P],A,P,C);else h(T,A,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,S,v,C){if(d(y,S,v,C)===!0){let A=y.__offset,x=y.value;if(Array.isArray(x)){let T=0;for(let P=0;P<x.length;P++){let I=x[P],R=_(I,!0);f(I,y.__data,T),T+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,y.__data)}}function f(y,S,v){typeof y=="number"||typeof y=="boolean"?S[v]=y:y.isMatrix3?(S[v]=y.elements[0],S[v+1]=y.elements[1],S[v+2]=y.elements[2],S[v+3]=0,S[v+4]=y.elements[3],S[v+5]=y.elements[4],S[v+6]=y.elements[5],S[v+7]=0,S[v+8]=y.elements[6],S[v+9]=y.elements[7],S[v+10]=y.elements[8],S[v+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-v),v):y.toArray(S,v)}function d(y,S,v,C){let A=y.value,x=S+"_"+v;if(Array.isArray(A)){C[x]===void 0&&(C[x]=[]);let T=C[x],P=!1;for(let I=0;I<A.length;I++)p(A[I],T,I)===!0&&(P=!0);return P}return p(A,C,x)}function p(y,S,v){if(S[v]===void 0)return typeof y=="number"||typeof y=="boolean"?S[v]=y:ArrayBuffer.isView(y)?S[v]=y.slice():S[v]=y.clone(),!0;{let C=S[v];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return S[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function g(y){let S=y.uniforms,v=0,C=16;for(let x=0,T=S.length;x<T;x++){let P=Array.isArray(S[x])?S[x]:[S[x]];for(let I=0,R=P.length;I<R;I++){let L=P[I],q=Array.isArray(L.value)?L.value:[L.value],b=Array.isArray(S[x])||Array.isArray(L.value),F=v;for(let k=0,Z=q.length;k<Z;k++){let Q=q[k],X=_(Q,b),J=v%C,fe=J%X.boundary,he=J+fe;v+=fe,he!==0&&C-he<X.storage&&(v+=C-he),k===0&&(F=v),v+=X.storage}let O=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new O((v-F)/Float32Array.BYTES_PER_ELEMENT),L.__offset=F}}let A=v%C;return A>0&&(v+=C-A),y.__size=v,y.__cache={},this}function _(y,S){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):lt("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let S=y.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function u(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:u}}var xv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qi=null;function _v(){return Qi===null&&(Qi=new Hr(xv,16,16,Vs,_i),Qi.name="DFG_LUT",Qi.minFilter=$n,Qi.magFilter=$n,Qi.wrapS=Zi,Qi.wrapT=Zi,Qi.generateMipmaps=!1,Qi.needsUpdate=!0),Qi}var to=class{constructor(e={}){let{canvas:t=If(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=ni}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let _=p,m=new Set([Ul,Nl,Dl]),u=new Set([ni,zi,Qr,fr,Il,Ll]),y=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},C=null,A=null,x=[],T=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,R=!1,L=null,q=null,b=null,F=null;this._outputColorSpace=Jt;let O=0,k=0,Z=null,Q=-1,X=null,J=new qt,fe=new qt,he=null,$=new ot(0),ge=0,be=t.width,_e=t.height,ve=1,Ne=null,we=null,Ce=new qt(0,0,be,_e),Re=new qt(0,0,be,_e),We=!1,ne=new Is,Te=new ol,Me=!1,Oe=!1,Le=new jt,je=new W,qe=new qt,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function Ke(){return Z===null?ve:1}let V=n;function ft(w,G){return t.getContext(w,G)}let me,Ae,pe,He,ae,Ue,E,M,z,Y,ue,ye,D,U,H,oe,N,le,ee,Ee,B,j,re;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),V===null){let G="webgl2";if(V=ft(G,w),V===null)throw ft(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ie()}catch(w){throw t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),pt("WebGLRenderer: "+w.message),w}function Ie(){me=new Rx(V),me.init(),B=new uv(V,me),Ae=new _x(V,me,e,B),pe=new cv(V,me),Ae.reversedDepthBuffer&&d&&pe.buffers.depth.setReversed(!0),q=V.createFramebuffer(),b=V.createFramebuffer(),F=V.createFramebuffer(),He=new Lx(V),ae=new J_,Ue=new hv(V,me,pe,ae,Ae,B,He),E=new Cx(I),M=new Nm(V),j=new gx(V,M),z=new Px(V,M,He,j),Y=new Nx(V,z,M,j,He),le=new Dx(V,Ae,Ue),H=new vx(ae),ue=new Z_(I,E,me,Ae,j,H),ye=new mv(I,ae),D=new K_,U=new iv(me),N=new mx(I,E,pe,Y,g,l),oe=new lv(I,Y,Ae),re=new gv(V,He,Ae,pe),ee=new xx(V,me,He),Ee=new Ix(V,me,He),He.programs=ue.programs,I.capabilities=Ae,I.extensions=me,I.properties=ae,I.renderLists=D,I.shadowMap=oe,I.state=pe,I.info=He}_!==ni&&(P=new Fx(_,t.width,t.height,a,s,r));let de=new eu(I,V);this.xr=de,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let w=me.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=me.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(w){w!==void 0&&(ve=w,this.setSize(be,_e,!1))},this.getSize=function(w){return w.set(be,_e)},this.setSize=function(w,G,se=!0){if(de.isPresenting){lt("WebGLRenderer: Can't change size while VR device is presenting.");return}be=w,_e=G,t.width=Math.floor(w*ve),t.height=Math.floor(G*ve),se===!0&&(t.style.width=w+"px",t.style.height=G+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,w,G)},this.getDrawingBufferSize=function(w){return w.set(be*ve,_e*ve).floor()},this.setDrawingBufferSize=function(w,G,se){be=w,_e=G,ve=se,t.width=Math.floor(w*se),t.height=Math.floor(G*se),this.setViewport(0,0,w,G)},this.setEffects=function(w){if(_===ni){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let G=0;G<w.length;G++)if(w[G].isOutputPass===!0){lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(J)},this.getViewport=function(w){return w.copy(Ce)},this.setViewport=function(w,G,se,te){w.isVector4?Ce.set(w.x,w.y,w.z,w.w):Ce.set(w,G,se,te),pe.viewport(J.copy(Ce).multiplyScalar(Ke()).round())},this.getScissor=function(w){return w.copy(Re)},this.setScissor=function(w,G,se,te){w.isVector4?Re.set(w.x,w.y,w.z,w.w):Re.set(w,G,se,te),pe.scissor(fe.copy(Re).multiplyScalar(Ke()).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(w){pe.setScissorTest(We=w)},this.setOpaqueSort=function(w){Ne=w},this.setTransparentSort=function(w){we=w},this.getClearColor=function(w){return w.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(w=!0,G=!0,se=!0){let te=0;if(w){let ie=!1;if(Z!==null){let ze=Z.texture.format;ie=m.has(ze)}if(ie){let ze=Z.texture.type,Pe=u.has(ze),ce=N.getClearColor(),Ge=N.getClearAlpha(),Ze=ce.r,ht=ce.g,ct=ce.b;Pe?(y[0]=Ze,y[1]=ht,y[2]=ct,y[3]=Ge,V.clearBufferuiv(V.COLOR,0,y)):(S[0]=Ze,S[1]=ht,S[2]=ct,S[3]=Ge,V.clearBufferiv(V.COLOR,0,S))}else te|=V.COLOR_BUFFER_BIT}G&&(te|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(te|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&V.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),L=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),N.dispose(),D.dispose(),U.dispose(),Ue.dispose(),ae.dispose(),E.dispose(),Y.dispose(),z.dispose(),j.dispose(),re.dispose(),ue.dispose(),de.dispose(),de.removeEventListener("sessionstart",Wt),de.removeEventListener("sessionend",Se),Je.stop()};function Be(w){w.preventDefault(),Co("WebGLRenderer: Context Lost."),R=!0}function ke(){Co("WebGLRenderer: Context Restored."),R=!1;let w=He.autoReset,G=oe.enabled,se=oe.autoUpdate,te=oe.needsUpdate,ie=oe.type;Ie(),He.autoReset=w,oe.enabled=G,oe.autoUpdate=se,oe.needsUpdate=te,oe.type=ie}function Fe(w){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function st(w){let G=w.target;G.removeEventListener("dispose",st),Pt(G)}function Pt(w){Zt(w),ae.remove(w)}function Zt(w){let G=ae.get(w).programs;G!==void 0&&(G.forEach(function(se){ue.releaseProgram(se)}),w.isShaderMaterial&&ue.releaseShaderCache(w))}this.renderBufferDirect=function(w,G,se,te,ie,ze){G===null&&(G=Qe);let Pe=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,ce=K(w,G,se,te,ie);pe.setMaterial(te,Pe);let Ge=se.index,Ze=1;if(te.wireframe===!0){if(Ge=z.getWireframeAttribute(se),Ge===void 0)return;Ze=2}let ht=se.drawRange,ct=se.attributes.position,$e=ht.start*Ze,St=(ht.start+ht.count)*Ze;ze!==null&&($e=Math.max($e,ze.start*Ze),St=Math.min(St,(ze.start+ze.count)*Ze)),Ge!==null?($e=Math.max($e,0),St=Math.min(St,Ge.count)):ct!=null&&($e=Math.max($e,0),St=Math.min(St,ct.count));let Bt=St-$e;if(Bt<0||Bt===1/0)return;j.setup(ie,te,ce,se,Ge);let dt,wt=ee;if(Ge!==null&&(dt=M.get(Ge),wt=Ee,wt.setIndex(dt)),ie.isMesh)te.wireframe===!0?(pe.setLineWidth(te.wireframeLinewidth*Ke()),wt.setMode(V.LINES)):wt.setMode(V.TRIANGLES);else if(ie.isLine){let kt=te.linewidth;kt===void 0&&(kt=1),pe.setLineWidth(kt*Ke()),ie.isLineSegments?wt.setMode(V.LINES):ie.isLineLoop?wt.setMode(V.LINE_LOOP):wt.setMode(V.LINE_STRIP)}else ie.isPoints?wt.setMode(V.POINTS):ie.isSprite&&wt.setMode(V.TRIANGLES);if(ie.isBatchedMesh)if(me.get("WEBGL_multi_draw"))wt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let kt=ie._multiDrawStarts,tt=ie._multiDrawCounts,zt=ie._multiDrawCount,yt=Ge?M.get(Ge).bytesPerElement:1,yn=ae.get(te).currentProgram.getUniforms();for(let Xt=0;Xt<zt;Xt++)yn.setValue(V,"_gl_DrawID",Xt),wt.render(kt[Xt]/yt,tt[Xt])}else if(ie.isInstancedMesh)wt.renderInstances($e,Bt,ie.count);else if(se.isInstancedBufferGeometry){let kt=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,tt=Math.min(se.instanceCount,kt);wt.renderInstances($e,Bt,tt)}else wt.render($e,Bt)};function qn(w,G,se,te){L!==null&&w.isNodeMaterial&&L.setObject(te,w),Me===!0&&H.setState(w,se,!1),w.transparent===!0&&w.side===ti&&w.forceSinglePass===!1?(w.side=jn,w.needsUpdate=!0,un(w,G,te),w.side=ks,w.needsUpdate=!0,un(w,G,te),w.side=ti):un(w,G,te)}this.compile=function(w,G,se=null){se===null&&(se=w),L!==null&&L.renderStart(w,G,se),A=U.get(se),A.init(G),T.push(A),se.traverseVisible(function(ie){ie.isLight&&ie.layers.test(G.layers)&&(A.pushLight(ie),ie.castShadow&&A.pushShadow(ie))}),w!==se&&w.traverseVisible(function(ie){ie.isLight&&ie.layers.test(G.layers)&&(A.pushLight(ie),ie.castShadow&&A.pushShadow(ie))}),A.setupLights(),L!==null&&L.updateLights(A.state.lightsArray),Oe=this.localClippingEnabled,Me=H.init(this.clippingPlanes,Oe),Me===!0&&H.setGlobalState(this.clippingPlanes,G),L!==null&&oe.render(A.state.shadowsArray,se,G);let te=new Set;return w.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let ze=ie.material;if(ze)if(Array.isArray(ze))for(let Pe=0;Pe<ze.length;Pe++){let ce=ze[Pe];qn(ce,se,G,ie),te.add(ce)}else qn(ze,se,G,ie),te.add(ze)}),A=T.pop(),L!==null&&L.renderEnd(),te},this.compileAsync=function(w,G,se=null){let te=this.compile(w,G,se);return new Promise(ie=>{function ze(){if(te.forEach(function(Pe){let Ge=ae.get(Pe).currentProgram;(Ge===void 0||Ge.isReady())&&te.delete(Pe)}),te.size===0){ie(w);return}setTimeout(ze,10)}me.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let hn=null;function Nt(w){hn&&hn(w)}function Wt(){Je.stop()}function Se(){Je.start()}let Je=new hd;Je.setAnimationLoop(Nt),typeof self<"u"&&Je.setContext(self),this.setAnimationLoop=function(w){hn=w,de.setAnimationLoop(w),w===null?Je.stop():Je.start()},de.addEventListener("sessionstart",Wt),de.addEventListener("sessionend",Se),this.render=function(w,G){if(G!==void 0&&G.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;L!==null&&L.renderStart(w,G);let se=de.enabled===!0&&de.isPresenting===!0,te=P!==null&&(Z===null||se)&&P.begin(I,Z);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(G),G=de.getCamera()),w.isScene===!0&&w.onBeforeRender(I,w,G,Z),A=U.get(w,T.length),A.init(G),A.state.textureUnits=Ue.getTextureUnits(),T.push(A),Le.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Te.setFromArrayCamera(G):ne.setFromProjectionMatrix(Le,wi,G.reversedDepth),Oe=this.localClippingEnabled,Me=H.init(this.clippingPlanes,Oe),C=D.get(w,x.length),C.init(),x.push(C),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Pe=I.xr.getDepthSensingMesh();Pe!==null&&vt(Pe,G,-1/0,I.sortObjects)}vt(w,G,0,I.sortObjects),C.finish(),L!==null&&L.updateLights(A.state.lightsArray),I.sortObjects===!0&&C.sort(Ne,we),nt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,nt&&N.addToRenderList(C,w),this.info.autoReset===!0&&this.info.reset(),Me===!0&&H.beginShadows();let ie=A.state.shadowsArray;if(oe.render(ie,w,G),Me===!0&&H.endShadows(),(te&&P.hasRenderPass())===!1){let Pe=C.opaque,ce=C.transmissive;if(A.setupLights(),G.isArrayCamera){let Ge=G.cameras;if(ce.length>0)for(let Ze=0,ht=Ge.length;Ze<ht;Ze++){let ct=Ge[Ze];Mt(Pe,ce,w,ct)}nt&&N.render(w);for(let Ze=0,ht=Ge.length;Ze<ht;Ze++){let ct=Ge[Ze];nn(C,w,ct,ct.viewport)}}else ce.length>0&&Mt(Pe,ce,w,G),nt&&N.render(w),nn(C,w,G)}Z!==null&&k===0&&(Ue.updateMultisampleRenderTarget(Z),Ue.updateRenderTargetMipmap(Z)),te&&P.end(I),w.isScene===!0&&w.onAfterRender(I,w,G),j.resetDefaultState(),Q=-1,X=null,T.pop(),T.length>0?(A=T[T.length-1],Ue.setTextureUnits(A.state.textureUnits),Me===!0&&H.setGlobalState(I.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,L!==null&&L.renderEnd()};function vt(w,G,se,te){if(w.visible===!1)return;if(w.layers.test(G.layers)){if(w.isGroup)se=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(G);else if(w.isLight)A.pushLight(w),w.castShadow&&A.pushShadow(w);else if(w.isSprite){let Pe=G.isArrayCamera?Te:ne;if(!w.frustumCulled||w.intersectsFrustum(Pe)){te&&qe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Le);let ce=Y.update(w),Ge=w.material;Ge.visible&&C.push(w,ce,Ge,se,qe.z,null,G)}}else if(w.isMesh||w.isLine||w.isPoints){let Pe=G.isArrayCamera?Te:ne;if(!w.frustumCulled||w.intersectsFrustum(Pe)){let ce=Y.update(w),Ge=w.material;if(te&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),qe.copy(w.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),qe.copy(ce.boundingSphere.center)),qe.applyMatrix4(w.matrixWorld).applyMatrix4(Le)),Array.isArray(Ge)){let Ze=ce.groups;for(let ht=0,ct=Ze.length;ht<ct;ht++){let $e=Ze[ht],St=Ge[$e.materialIndex];St&&St.visible&&C.push(w,ce,St,se,qe.z,$e,G)}}else Ge.visible&&C.push(w,ce,Ge,se,qe.z,null,G)}}}let ze=w.children;for(let Pe=0,ce=ze.length;Pe<ce;Pe++)vt(ze[Pe],G,se,te)}function nn(w,G,se,te){let{opaque:ie,transmissive:ze,transparent:Pe}=w;A.setupLightsView(se),Me===!0&&H.setGlobalState(I.clippingPlanes,se),te&&pe.viewport(J.copy(te)),ie.length>0&&Ot(ie,G,se),ze.length>0&&Ot(ze,G,se),Pe.length>0&&Ot(Pe,G,se),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Mt(w,G,se,te){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[te.id]===void 0){let $e=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[te.id]=new kn(1,1,{generateMipmaps:!0,type:$e?_i:ni,minFilter:xi,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Dt.workingColorSpace})}let ze=A.state.transmissionRenderTarget[te.id],Pe=te.viewport||J;ze.setSize(Pe.z*I.transmissionResolutionScale,Pe.w*I.transmissionResolutionScale);let ce=I.getRenderTarget(),Ge=I.getActiveCubeFace(),Ze=I.getActiveMipmapLevel();I.setRenderTarget(ze),I.getClearColor($),ge=I.getClearAlpha(),ge<1&&I.setClearColor(16777215,.5),I.clear(),nt&&N.render(se);let ht=I.toneMapping;I.toneMapping=ji;let ct=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),A.setupLightsView(te),Me===!0&&H.setGlobalState(I.clippingPlanes,te),Ot(w,se,te),Ue.updateMultisampleRenderTarget(ze),Ue.updateRenderTargetMipmap(ze),me.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let St=0,Bt=G.length;St<Bt;St++){let dt=G[St],{object:wt,geometry:kt,material:tt,group:zt}=dt;if(tt.side===ti&&wt.layers.test(te.layers)){let yt=tt.side;tt.side=jn,tt.needsUpdate=!0,Kt(wt,se,te,kt,tt,zt),tt.side=yt,tt.needsUpdate=!0,$e=!0}}$e===!0&&(Ue.updateMultisampleRenderTarget(ze),Ue.updateRenderTargetMipmap(ze))}I.setRenderTarget(ce,Ge,Ze),I.setClearColor($,ge),ct!==void 0&&(te.viewport=ct),I.toneMapping=ht}function Ot(w,G,se){let te=G.isScene===!0?G.overrideMaterial:null;for(let ie=0,ze=w.length;ie<ze;ie++){let Pe=w[ie],{object:ce,geometry:Ge,group:Ze}=Pe,ht=Pe.material;ht.allowOverride===!0&&te!==null&&(ht=te),ce.layers.test(se.layers)&&Kt(ce,G,se,Ge,ht,Ze)}}function Kt(w,G,se,te,ie,ze){L!==null&&ie.isNodeMaterial&&L.setObject(w,ie),w.onBeforeRender(I,G,se,te,ie,ze),w.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),ie.onBeforeRender(I,G,se,te,w,ze),ie.transparent===!0&&ie.side===ti&&ie.forceSinglePass===!1?(ie.side=jn,ie.needsUpdate=!0,I.renderBufferDirect(se,G,te,ie,w,ze),ie.side=ks,ie.needsUpdate=!0,I.renderBufferDirect(se,G,te,ie,w,ze),ie.side=ti):I.renderBufferDirect(se,G,te,ie,w,ze),w.onAfterRender(I,G,se,te,ie,ze)}function sn(w){let G=0;for(let se of w)se.texture!==null&&G++;return G}function un(w,G,se){G.isScene!==!0&&(G=Qe);let te=ae.get(w),ie=A.state.lights,ze=A.state.shadowsArray,Pe=ie.state.version,ce=ue.getParameters(w,ie.state,ze,G,se,A.state.lightProbeGridArray),Ge=ue.getProgramCacheKey(ce),Ze=te.programs;te.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?G.environment:null,te.fog=G.fog;let ht=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;te.envMap=E.get(w.envMap||te.environment,ht),te.envMapRotation=te.environment!==null&&w.envMap===null?G.environmentRotation:w.envMapRotation,Ze===void 0&&(w.addEventListener("dispose",st),Ze=new Map,te.programs=Ze,te.programVariants=new Map);let ct=Ze.get(Ge);if(ct!==void 0){if(te.currentProgram===ct&&te.lightsStateVersion===Pe)return mt(w,ce),ct}else ce.uniforms=ue.getUniforms(w),L!==null&&w.isNodeMaterial&&L.build(w,se,ce),w.onBeforeCompile(ce,I),ct=ue.acquireProgram(ce,Ge),Ze.set(Ge,ct),te.uniforms=ce.uniforms;let $e=te.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&($e.clippingPlanes=H.uniform),mt(w,ce),te.needsLights=De(w),te.lightsStateVersion=Pe,te.needsLights&&($e.ambientLightColor.value=ie.state.ambient,$e.lightProbe.value=ie.state.probe,$e.sunLights.value=ie.state.sun,$e.sunLightShadows.value=ie.state.sunShadow,$e.directionalLights.value=ie.state.directional,$e.directionalLightShadows.value=ie.state.directionalShadow,$e.spotLights.value=ie.state.spot,$e.spotLightShadows.value=ie.state.spotShadow,$e.rectAreaLights.value=ie.state.rectArea,$e.ltc_1.value=ie.state.rectAreaLTC1,$e.ltc_2.value=ie.state.rectAreaLTC2,$e.pointLights.value=ie.state.point,$e.pointLightShadows.value=ie.state.pointShadow,$e.hemisphereLights.value=ie.state.hemi,$e.sunShadowMatrix.value=ie.state.sunShadowMatrix,$e.sunShadowCascade.value=ie.state.sunShadowCascade,$e.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,$e.spotLightMatrix.value=ie.state.spotLightMatrix,$e.spotLightMap.value=ie.state.spotLightMap,$e.pointShadowMatrix.value=ie.state.pointShadowMatrix),te.numLightProbeGrids=sn(A.state.lightProbeGridArray),te.currentProgram=ct,te.uniformsList=null,ct}function _n(w,G,se,te,ie){let ze=ae.get(w),Pe=ze.currentProgram.id+","+te+","+ie,ce=ze.programVariants.get(Pe);return ce===void 0?(ce=un(w,G,se),ze.programVariants.set(Pe,ce)):(ze.currentProgram=ce,ze.uniformsList=null,ze.outputColorSpace=te,ze.toneMapping=ie),ce}function Ut(w){if(w.uniformsList===null){let G=w.currentProgram.getUniforms();w.uniformsList=eo.seqWithValue(G.seq,w.uniforms)}return w.uniformsList}function mt(w,G){let se=ae.get(w);se.outputColorSpace=G.outputColorSpace,se.batching=G.batching,se.batchingColor=G.batchingColor,se.instancing=G.instancing,se.instancingColor=G.instancingColor,se.instancingMorph=G.instancingMorph,se.skinning=G.skinning,se.morphTargets=G.morphTargets,se.morphNormals=G.morphNormals,se.morphColors=G.morphColors,se.morphTargetsCount=G.morphTargetsCount,se.numClippingPlanes=G.numClippingPlanes,se.numIntersection=G.numClipIntersection,se.vertexAlphas=G.vertexAlphas,se.vertexTangents=G.vertexTangents,se.toneMapping=G.toneMapping}function K(w,G,se,te,ie){G.isScene!==!0&&(G=Qe),Ue.resetTextureUnits();let ze=G.fog,Pe=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?G.environment:null,ce=Z===null?I.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Dt.workingColorSpace,Ge=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,Ze=E.get(te.envMap||Pe,Ge),ht=te.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,ct=!!se.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),$e=!!se.morphAttributes.position,St=!!se.morphAttributes.normal,Bt=!!se.morphAttributes.color,dt=ji;te.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(dt=I.toneMapping);let wt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,kt=wt!==void 0?wt.length:0,tt=ae.get(te),zt=A.state.lights;if(Me===!0&&(Oe===!0||w!==X)){let gt=w===X&&te.id===Q;H.setState(te,w,gt)}let yt=!1,yn=!1;te.version===tt.__version?tt.needsLights&&tt.lightsStateVersion!==zt.state.version||ie.isBatchedMesh&&tt.batching===!1||!ie.isBatchedMesh&&tt.batching===!0||ie.isBatchedMesh&&tt.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&tt.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&tt.instancing===!1||!ie.isInstancedMesh&&tt.instancing===!0||ie.isSkinnedMesh&&tt.skinning===!1||!ie.isSkinnedMesh&&tt.skinning===!0||ie.isInstancedMesh&&tt.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&tt.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&tt.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&tt.instancingMorph===!1&&ie.morphTexture!==null||tt.envMap!==Ze||te.fog===!0&&tt.fog!==ze||tt.numClippingPlanes!==void 0&&(tt.numClippingPlanes!==H.numPlanes||tt.numIntersection!==H.numIntersection)||tt.vertexAlphas!==ht||tt.vertexTangents!==ct||tt.morphTargets!==$e||tt.morphNormals!==St||tt.morphColors!==Bt||tt.morphTargetsCount!==kt||tt.numLightProbeGrids!==sn(A.state.lightProbeGridArray)?yt=!0:(tt.outputColorSpace!==ce||tt.toneMapping!==dt)&&(yn=!0):(yt=!0,tt.__version=te.version);let Xt=tt.currentProgram;(yt===!0||yn===!0)&&(Xt=yn===!0?_n(te,G,ie,ce,dt):un(te,G,ie),L&&te.isNodeMaterial&&L.onUpdateProgram(te,Xt,tt));let oi=!1,fn=!1,ai=!1,rt=Xt.getUniforms(),Ye=tt.uniforms;if(pe.useProgram(Xt.program)&&(oi=!0,fn=!0,ai=!0),te.id!==Q&&(Q=te.id,fn=!0),oi||X!==w){pe.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),rt.setValue(V,"projectionMatrix",w.projectionMatrix),rt.setValue(V,"viewMatrix",w.matrixWorldInverse);let bt=rt.map.cameraPosition;bt!==void 0&&bt.setValue(V,je.setFromMatrixPosition(w.matrixWorld)),Ae.logarithmicDepthBuffer&&rt.setValue(V,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&rt.setValue(V,"isOrthographic",w.isOrthographicCamera===!0),X!==w&&(X=w,fn=!0,ai=!0)}if(tt.needsLights&&(zt.state.sunShadowMap.length>0&&rt.setValue(V,"sunShadowMap",zt.state.sunShadowMap,Ue),zt.state.directionalShadowMap.length>0&&rt.setValue(V,"directionalShadowMap",zt.state.directionalShadowMap,Ue),zt.state.spotShadowMap.length>0&&rt.setValue(V,"spotShadowMap",zt.state.spotShadowMap,Ue),zt.state.pointShadowMap.length>0&&rt.setValue(V,"pointShadowMap",zt.state.pointShadowMap,Ue)),ie.isSkinnedMesh){rt.setOptional(V,ie,"bindMatrix"),rt.setOptional(V,ie,"bindMatrixInverse");let gt=ie.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),rt.setValue(V,"boneTexture",gt.boneTexture,Ue))}ie.isBatchedMesh&&(rt.setOptional(V,ie,"batchingTexture"),rt.setValue(V,"batchingTexture",ie._matricesTexture,Ue),rt.setOptional(V,ie,"batchingIdTexture"),rt.setValue(V,"batchingIdTexture",ie._indirectTexture,Ue),rt.setOptional(V,ie,"batchingColorTexture"),ie._colorsTexture!==null&&rt.setValue(V,"batchingColorTexture",ie._colorsTexture,Ue));let it=se.morphAttributes;if((it.position!==void 0||it.normal!==void 0||it.color!==void 0)&&le.update(ie,se,Xt),(fn||tt.receiveShadow!==ie.receiveShadow)&&(tt.receiveShadow=ie.receiveShadow,rt.setValue(V,"receiveShadow",ie.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&G.environment!==null&&(Ye.envMapIntensity.value=G.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=_v()),fn){if(rt.setValue(V,"toneMappingExposure",I.toneMappingExposure),tt.needsLights&&xe(Ye,ai),ze&&te.fog===!0&&ye.refreshFogUniforms(Ye,ze),ye.refreshMaterialUniforms(Ye,te,ve,_e,A.state.transmissionRenderTarget[w.id]),tt.needsLights&&tt.numLightProbeGrids>0){let gt=v,bt=0;for(let An of A.state.lightProbeGridArray)An.texture!==null&&(gt.textures[bt]=An.texture,gt.min[bt]=An.boundingBox.min,gt.max[bt]=An.boundingBox.max,gt.resolution[bt]=An.resolution,bt++);for(let An in gt)gt[An].length=bt;Ye.probesSH.value=gt.textures,Ye.probesMin.value=gt.min,Ye.probesMax.value=gt.max,Ye.probesResolution.value=gt.resolution}eo.upload(V,Ut(tt),Ye,Ue)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(eo.upload(V,Ut(tt),Ye,Ue),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&rt.setValue(V,"center",ie.center),rt.setValue(V,"modelViewMatrix",ie.modelViewMatrix),rt.setValue(V,"normalMatrix",ie.normalMatrix),rt.setValue(V,"modelMatrix",ie.matrixWorld),te.uniformsGroups!==void 0){let gt=te.uniformsGroups;for(let bt=0,An=gt.length;bt<An;bt++){let vn=gt[bt];re.update(vn,Xt),re.bind(vn,Xt)}}return Xt}function xe(w,G){w.ambientLightColor.needsUpdate=G,w.lightProbe.needsUpdate=G,w.sunLights.needsUpdate=G,w.sunLightShadows.needsUpdate=G,w.directionalLights.needsUpdate=G,w.directionalLightShadows.needsUpdate=G,w.pointLights.needsUpdate=G,w.pointLightShadows.needsUpdate=G,w.spotLights.needsUpdate=G,w.spotLightShadows.needsUpdate=G,w.rectAreaLights.needsUpdate=G,w.hemisphereLights.needsUpdate=G}function De(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(w,G,se){let te=ae.get(w);te.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),ae.get(w.texture).__webglTexture=G,ae.get(w.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:se,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,G){let se=ae.get(w);se.__webglFramebuffer=G,se.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(w,G=0,se=0){Z=w,O=G,k=se;let te=null,ie=!1,ze=!1;if(w){let ce=ae.get(w);if(ce.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(V.FRAMEBUFFER,ce.__webglFramebuffer),J.copy(w.viewport),fe.copy(w.scissor),he=w.scissorTest,pe.viewport(J),pe.scissor(fe),pe.setScissorTest(he),Q=-1;return}else if(ce.__webglFramebuffer===void 0)Ue.setupRenderTarget(w);else if(ce.__hasExternalTextures)Ue.rebindTextures(w,ae.get(w.texture).__webglTexture,ae.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ht=w.depthTexture;if(ce.__boundDepthTexture!==ht){if(ht!==null&&ae.has(ht)&&(w.width!==ht.image.width||w.height!==ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(w)}}let Ge=w.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(ze=!0);let Ze=ae.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ze[G])?te=Ze[G][se]:te=Ze[G],ie=!0):w.samples>0&&Ue.useMultisampledRTT(w)===!1?te=ae.get(w).__webglMultisampledFramebuffer:Array.isArray(Ze)?te=Ze[se]:te=Ze,J.copy(w.viewport),fe.copy(w.scissor),he=w.scissorTest}else J.copy(Ce).multiplyScalar(ve).floor(),fe.copy(Re).multiplyScalar(ve).floor(),he=We;if(se!==0&&(te=q),pe.bindFramebuffer(V.FRAMEBUFFER,te)&&pe.drawBuffers(w,te),pe.viewport(J),pe.scissor(fe),pe.setScissorTest(he),ie){let ce=ae.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+G,ce.__webglTexture,se)}else if(ze){let ce=G;for(let Ge=0;Ge<w.textures.length;Ge++){let Ze=ae.get(w.textures[Ge]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ge,Ze.__webglTexture,se,ce)}}else if(w!==null&&se!==0){let ce=ae.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ce.__webglTexture,se)}Q=-1};function Xe(w){let G=ae.get(w);return(G.__readFormat!==w.format||G.__readType!==w.type)&&(G.__readFormat=w.format,G.__readType=w.type,G.__formatReadable=Ae.textureFormatReadable(w.format),G.__typeReadable=Ae.textureTypeReadable(w.type)),G}this.readRenderTargetPixels=function(w,G,se,te,ie,ze,Pe,ce=0){if(!(w&&w.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=ae.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ge=Ge[Pe],Array.isArray(Ge)&&(Ge=Ge[0])),Ge){pe.bindFramebuffer(V.FRAMEBUFFER,Ge);try{let Ze=w.textures[ce],ht=Ze.format,ct=Ze.type;w.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ce);let $e=Xe(Ze);if($e.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($e.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=w.width-te&&se>=0&&se<=w.height-ie&&V.readPixels(G,se,te,ie,B.convert(ht),B.convert(ct),ze)}finally{let Ze=Z!==null?ae.get(Z).__webglFramebuffer:null;pe.bindFramebuffer(V.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(w,G,se,te,ie,ze,Pe,ce=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=ae.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ge=Ge[Pe],Array.isArray(Ge)&&(Ge=Ge[0])),Ge)if(G>=0&&G<=w.width-te&&se>=0&&se<=w.height-ie){pe.bindFramebuffer(V.FRAMEBUFFER,Ge);let Ze=w.textures[ce],ht=Ze.format,ct=Ze.type;w.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ce);let $e=Xe(Ze);if($e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let St=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,St),V.bufferData(V.PIXEL_PACK_BUFFER,ze.byteLength,V.STREAM_READ),V.readPixels(G,se,te,ie,B.convert(ht),B.convert(ct),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let Bt=Z!==null?ae.get(Z).__webglFramebuffer:null;pe.bindFramebuffer(V.FRAMEBUFFER,Bt);let dt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Df(V,dt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,St),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,ze),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(St),V.deleteSync(dt),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,G=null,se=0){let te=Math.pow(2,-se),ie=Math.floor(w.image.width*te),ze=Math.floor(w.image.height*te),Pe=G!==null?G.x:0,ce=G!==null?G.y:0;Ue.setTexture2D(w,0),V.copyTexSubImage2D(V.TEXTURE_2D,se,0,0,Pe,ce,ie,ze),pe.unbindTexture()},this.copyTextureToTexture=function(w,G,se=null,te=null,ie=0,ze=0){let Pe,ce,Ge,Ze,ht,ct,$e,St,Bt,dt=w.isCompressedTexture?w.mipmaps[ze]:w.image;if(se!==null)Pe=se.max.x-se.min.x,ce=se.max.y-se.min.y,Ge=se.isBox3?se.max.z-se.min.z:1,Ze=se.min.x,ht=se.min.y,ct=se.isBox3?se.min.z:0;else{let rt=Math.pow(2,-ie);Pe=Math.floor(dt.width*rt),ce=Math.floor(dt.height*rt),w.isDataArrayTexture?Ge=dt.depth:w.isData3DTexture?Ge=Math.floor(dt.depth*rt):Ge=1,Ze=0,ht=0,ct=0}te!==null?($e=te.x,St=te.y,Bt=te.z):($e=0,St=0,Bt=0);let wt=B.convert(G.format),kt=B.convert(G.type),tt;G.isData3DTexture?(Ue.setTexture3D(G,0),tt=V.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ue.setTexture2DArray(G,0),tt=V.TEXTURE_2D_ARRAY):(Ue.setTexture2D(G,0),tt=V.TEXTURE_2D),pe.activeTexture(V.TEXTURE0),pe.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,G.flipY),pe.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),pe.pixelStorei(V.UNPACK_ALIGNMENT,G.unpackAlignment);let zt=pe.getParameter(V.UNPACK_ROW_LENGTH),yt=pe.getParameter(V.UNPACK_IMAGE_HEIGHT),yn=pe.getParameter(V.UNPACK_SKIP_PIXELS),Xt=pe.getParameter(V.UNPACK_SKIP_ROWS),oi=pe.getParameter(V.UNPACK_SKIP_IMAGES);pe.pixelStorei(V.UNPACK_ROW_LENGTH,dt.width),pe.pixelStorei(V.UNPACK_IMAGE_HEIGHT,dt.height),pe.pixelStorei(V.UNPACK_SKIP_PIXELS,Ze),pe.pixelStorei(V.UNPACK_SKIP_ROWS,ht),pe.pixelStorei(V.UNPACK_SKIP_IMAGES,ct);let fn=w.isDataArrayTexture||w.isData3DTexture,ai=G.isDataArrayTexture||G.isData3DTexture;if(w.isDepthTexture){let rt=ae.get(w),Ye=ae.get(G),it=ae.get(rt.__renderTarget),gt=ae.get(Ye.__renderTarget);pe.bindFramebuffer(V.READ_FRAMEBUFFER,it.__webglFramebuffer),pe.bindFramebuffer(V.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let bt=0;bt<Ge;bt++)fn&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ae.get(w).__webglTexture,ie,ct+bt),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ae.get(G).__webglTexture,ze,Bt+bt)),V.blitFramebuffer(Ze,ht,Ze+Pe,ht+ce,$e,St,$e+Pe,St+ce,V.DEPTH_BUFFER_BIT,V.NEAREST);pe.bindFramebuffer(V.READ_FRAMEBUFFER,null),pe.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(ie!==0||w.isRenderTargetTexture||ae.has(w)){let rt=ae.get(w),Ye=ae.get(G);pe.bindFramebuffer(V.READ_FRAMEBUFFER,b),pe.bindFramebuffer(V.DRAW_FRAMEBUFFER,F);for(let it=0;it<Ge;it++)fn?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,rt.__webglTexture,ie,ct+it):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,rt.__webglTexture,ie),ai?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ye.__webglTexture,ze,Bt+it):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ye.__webglTexture,ze),ie!==0?V.blitFramebuffer(Ze,ht,Ze+Pe,ht+ce,$e,St,$e+Pe,St+ce,V.COLOR_BUFFER_BIT,V.NEAREST):ai?V.copyTexSubImage3D(tt,ze,$e,St,Bt+it,Ze,ht,Pe,ce):V.copyTexSubImage2D(tt,ze,$e,St,Ze,ht,Pe,ce);pe.bindFramebuffer(V.READ_FRAMEBUFFER,null),pe.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ai?w.isDataTexture||w.isData3DTexture?V.texSubImage3D(tt,ze,$e,St,Bt,Pe,ce,Ge,wt,kt,dt.data):G.isCompressedArrayTexture?V.compressedTexSubImage3D(tt,ze,$e,St,Bt,Pe,ce,Ge,wt,dt.data):V.texSubImage3D(tt,ze,$e,St,Bt,Pe,ce,Ge,wt,kt,dt):w.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,ze,$e,St,Pe,ce,wt,kt,dt.data):w.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,ze,$e,St,dt.width,dt.height,wt,dt.data):V.texSubImage2D(V.TEXTURE_2D,ze,$e,St,Pe,ce,wt,kt,dt);pe.pixelStorei(V.UNPACK_ROW_LENGTH,zt),pe.pixelStorei(V.UNPACK_IMAGE_HEIGHT,yt),pe.pixelStorei(V.UNPACK_SKIP_PIXELS,yn),pe.pixelStorei(V.UNPACK_SKIP_ROWS,Xt),pe.pixelStorei(V.UNPACK_SKIP_IMAGES,oi),ze===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&V.generateMipmap(tt),pe.unbindTexture()},this.initRenderTarget=function(w){ae.get(w).__webglFramebuffer===void 0&&Ue.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ue.setTextureCube(w,0):w.isData3DTexture?Ue.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ue.setTexture2DArray(w,0):Ue.setTexture2D(w,0),pe.unbindTexture()},this.resetState=function(){O=0,k=0,Z=null,pe.reset(),j.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}};function Md({housing:i,base:e,body:t,well:n,box:s,circle:r,group:o,ring:a,glow:l,batch:c}){i.clear(),e.clear();let h=(P,I,R)=>new en({color:P,metalness:I,roughness:R}),f=h(16774892,.98,.132),d=h(15047239,.94,.18),p=h(8794117,.82,.236),g=h(1574658,.34,.25),_=h(1050116,.35,.36),m=new Ns({color:13642758,metalness:.26,roughness:.21,clearcoat:1,clearcoatRoughness:.1}),u=new Mn({color:16772263}),y=new Ns({color:556417,clearcoat:1,clearcoatRoughness:.12,metalness:.24,roughness:.22}),S=h(16768930,.22,.25);function v(P,I,R){let L=P/2,q=I/2,b=new ms;return b.moveTo(-L+R,-q),b.lineTo(L-R,-q),b.absarc(L-R,-q+R,R,-Math.PI/2,0),b.lineTo(L,q-R),b.absarc(L-R,q-R,R,0,Math.PI/2),b.lineTo(-L+R,q),b.absarc(-L+R,q-R,R,Math.PI/2,Math.PI),b.lineTo(-L,-q+R),b.absarc(-L+R,-q+R,R,Math.PI,Math.PI*1.5),b}function C(P,I,R,L,q,b,F){let O=new Xo(v(I-2*F,R-2*F,L-F),{depth:b-q-2*F,bevelSegments:5,bevelSize:F,bevelThickness:F,curveSegments:14}),k=new _t(O,P);k.position.set(0,.038,q+F),i.add(k)}function A(P,I,R,L,q,b){let F=v(I,R,L).getPoints(18).slice(0,-1).map(k=>new W(k.x,k.y+.038,q)),O=new _t(new rr(new Ds(F,!0),232,b,12,!0),P);i.add(O)}C(g,2.71,3.18,.51,-1.045,-.43,.139),C(y,2.79,3.26,.52,-.94,.325,.154);for(let P of[-.83,-.77,-.705,-.638,-.573,-.508,-.443,-.378,-.313])A(y,2.78,3.24,.52,P,.025);A(f,2.776,3.242,.51,-.176,.027),A(S,2.78,3.244,.51,-.105,.044),A(f,2.785,3.249,.51,-.038,.024),C(f,2.803,3.282,.525,.043,.387,.145),C(m,2.67,3.19,.465,.184,.463,.116),A(d,2.595,3.11,.417,.417,.037),A(u,2.497,3.032,.376,.47,.031),C(_,2.372,2.941,.29,.33,.517,.069),A(d,2.327,2.865,.266,.497,.019),s(i,g,2.18,2.062,.081,.037,0,.113,.483);for(let P of[-1,1]){let I=l(i,.356,3.64,P*1.248,0,.535,"#ff5703");I.material.blending=gi,I.material.opacity=.83;for(let R of[-.823,1.055])r(i,d,.042,.032,P*1.014,R,.521),r(i,f,.029,.025,P*1.014,R,.54),s(i,_,.042,.008,.006,.002,P*1.014,R,.554).rotation.z=P*.7;for(let R=0;R<3;R++)s(i,d,.16,.012,.013,.005,P*.939,1.33+.036*(R-1),.52)}for(let[P,I,R,L,q]of[[g,-1.69,.093,2.66,1.16],[d,-1.646,.067,2.75,1.19],[f,-1.59,.092,2.84,1.27],[p,-1.535,.033,2.77,1.25]])s(e,P,L,R,q,R*.47,0,I,0);s(i,d,2.26,.53,.228,.093,0,-1.19,.422),s(i,g,2.22,.485,.211,.088,0,-1.19,.442);let x=o(n,0,0,-.024);r(x,p,.944,.015,0,0,0),r(x,_,.919,.016,0,0,.01);for(let P=0;P<20;P++)a(x,P%5?g:p,.165+P*.032,.006,0,0,.023);r(x,d,.187,.023,0,0,.028),r(x,g,.164,.022,0,0,.044),r(x,f,.044,.073,0,0,.078);for(let[P,I,R,L]of[[.935,.031,.022,d],[.92,.011,.05,f],[.9,.013,.036,p],[.81,.02,.049,p],[.79,.009,.066,d]])a(x,L,P,I,0,0,R);let T=new Mn({color:16768388});for(let P=0;P<15;P++){let I=P*Math.PI*2/15,R=.85*Math.sin(I),L=.85*Math.cos(I);r(x,T,.017,.014,R,L,.07);let q=l(x,.112,.112,R,L,.084,"#ff8015");q.material.blending=gi}return c(e),{tube:u,pin:T}}function Sd({well:i,group:e,box:t,circle:n,ring:s,batch:r,glow:o,brass:a,ebony:l,chrome:c,lamp:h,paint:f,flat:d,colors:p}){let g=e(i),_=Math.PI,m=rn.smoothstep,u=[],y=[],S=[],v=[],C=[],A=new en({color:14800841,metalness:.94,roughness:.185}),x=new en({color:12151860,metalness:.89,roughness:.23}),T=new en({color:1248781,roughness:.45});for(let fe of[A,x])fe.onBeforeCompile=he=>{he.fragmentShader=he.fragmentShader.replace("#include <opaque_fragment>",`
     vec3 ray=reflect(-normalize(vViewPosition),normal);
     float band=ray.y+.32*ray.x;
     float light=pow(max(0.,1.-abs(band-.38)*4.9),3.)+0.52*pow(max(0.,1.-abs(ray.x+.48)*7.),2.);
     float edge=pow(max(0.,1.-abs(band+.45)*5.),3.);
     outgoingLight=outgoingLight*(.26+.52*smoothstep(-.18,.33,band))
        +diffuse*vec3(1.08,.94,.83)*light+vec3(.39,.54,.67)*edge;
     #include <opaque_fragment>`)};function P(fe,he,$){let ge=new Ki($.map(([be,_e])=>new Ve(be,_e)),48);ge.rotateX(_/2),fe.add(new _t(ge,he))}let I=[],R=new en({color:7545875,roughness:.27,metalness:.45}),L=new en({roughness:.38,metalness:.05}),q=d(16759396),b=e(g,0,0,.39);t(b,l,1.65,.112,.032,.015,0,0,0);for(let fe of[-1,1])t(b,c,1.64,.014,.024,.006,0,fe*.045,.021);for(let fe=-3;fe<=3;fe++)t(b,a,.073,.013,.012,.005,fe*.103,0,.025);let F=e(g,0,0,.43),O=e(F);t(O,c,1.7,.022,.024,.009,0,.004,0),t(O,q,1.59,.009,.012,.003,0,-.014,.005);let k=e(F);t(k,l,.225,.085,.055,.019,0,.032,.008),t(k,a,.181,.068,.052,.016,0,.031,.025),t(k,L,.106,.023,.018,.008,0,.032,.05),n(k,h,.016,.016,0,-.012,.046);let Z=o(k,.28,.19,0,-.014,.06,"#fff4bf");Z.material.blending=gi;for(let fe of[-1,1]){let he=e(g,fe*.876,0,.136);t(he,l,.107,1.29,.058,.03,0,0,0);for(let Ce of[-1,1])t(he,c,.016,1.26,.03,.007,Ce*.046,0,.025);let $=e(he,0,0,.038);for(let Ce=-11;Ce<=11;Ce++)t($,a,.054,.017,.016,.005,0,Ce*.05,0);y.push($);let ge=e(he,0,-.579,.045),be=e(he,-fe*.049,.611,.062);I.push({wheel:ge,spindle:be});for(let[Ce,Re]of[[ge,.121],[be,.151]]){n(Ce,T,Re+.006,.067,0,0,.004),P(Ce,A,[[Re-.005,.006],[Re+.003,.032],[Re+.001,.05],[Re-.004,.057],[Re-.011,.061],[Re-.019,.057],[Re-.024,.047],[Re-.024,.022]]),s(Ce,x,Re-.015,.0035,0,0,.06),n(Ce,T,Re-.022,.015,0,0,.031);let We=o(Ce,Re*3,Re*3,0,-.023,-.034,"#090302");We.material.opacity=.88}let _e=e(ge,0,0,.056);for(let Ce=0;Ce<12;Ce++){let Re=2*_*Ce/12;t(_e,x,.022,.027,.029,.005,Math.sin(Re)*.082,Math.cos(Re)*.082,0).rotation.z=-Re}P(_e,x,[[.083,-.011],[.082,.01],[.075,.018],[.063,.016],[.056,.009],[.057,-.009]]);for(let Ce=0;Ce<3;Ce++)t(_e,x,.129,.016,.019,.005,0,0,0).rotation.z=Ce*_/3;C.push(_e),n(be,L,.121,.026,0,0,.051);for(let Ce=0;Ce<6;Ce++)s(be,L,.053+Ce*.0118,.006,0,0,.064);let ve=e(be,0,0,.085);P(ve,A,[[.127,-.024],[.127,.001],[.124,.009],[.119,.013],[.112,.012],[.107,.006],[.107,-.012]]);for(let Ce=0;Ce<3;Ce++){let Re=2*_*Ce/3+.24;t(ve,A,.031,.1,.029,.009,.075*Math.sin(Re),.075*Math.cos(Re),0).rotation.z=-Re,n(ve,T,.007,.006,.091*Math.sin(Re),.091*Math.cos(Re),.015)}for(let Ce of[_e,ve])P(Ce,A,[[.044,-.008],[.043,.017],[.037,.026],[.026,.027],[.021,.019],[.021,.006]]),n(Ce,l,.022,.031,0,0,.005),n(Ce,x,.015,.016,0,0,.024),t(Ce,T,.024,.004,.003,.001,0,0,.033).rotation.z=.66;u.push(ve);let Ne=e(g);t(Ne,L,.017,1,.016,.007,0,0,0),v.push(Ne);let we=e(g,fe*.857,0,.425);t(we,c,.143,.136,.053,.024,0,0,0),t(we,R,.121,.096,.026,.012,0,0,.029),n(we,a,.034,.017,0,0,.051),n(we,q,.016,.01,0,0,.063),S.push(we)}r(g);let Q=[];for(let fe of[-1,1]){let he=e(g,0,.736*fe,.391);t(he,l,1.675,.082,.055,.02,0,0,0),t(he,a,1.65,.04,.03,.012,0,-fe*.008,.028),t(he,c,1.576,.014,.02,.005,0,-fe*.021,.047);for(let $ of[-1,1])n(he,l,.03,.023,$*.794,0,.044),n(he,a,.016,.022,$*.794,0,.056);r(he),Q.push(he)}let X=1.54;function J(fe,he,$,ge,be){if(g.visible=fe,!g.visible)return;let{id:_e,u:ve,dir:Ne,from:we,to:Ce}=$||{u:0,dir:1},Re=_e===2,We=m(he,.27,.89);g.position.z=-.098*(1-We);let ne=m(he,.41,.9)+.019*Math.sin(_*m(he,.89,.99)),Te=m(ve,.09,.84),Me=Math.sin(_*m(ve,.82,.98)),Oe=Math.sin(_*m(ve,0,.17)),Le=m(ve,.125,.832)+.013*Me-.012*Oe,je=Ne*X*Le,qe=-.75+1.5*Te,Qe=Re?qe:je-Ne*X/2,nt=Re?1.5*Te:je,Ke=!!$&&!be,ft=m(ve,.01,.13)*(1-m(ve,.84,.98))*m(he,.87,1);for(let Ae of Q)Ae.visible=Ke&&!Re,Ae.scale.y=m(ve,0,.095)*(1-m(ve,.89,1));let me=L.color.set(p[ge][1]);Re&&me.set(p[we][1]).lerp(new ot(p[Ce][1]),m(ve,.015,.149)),L.emissive.copy(me).multiplyScalar(.026+.17*ft),q.color.set(16760168).lerp(me,Re?.7:0),b.visible=Ke&&!Re,b.position.y=Qe,b.scale.x=ft,F.visible=Re,F.position.y=Qe,F.scale.x=ft,k.position.x=.655*Math.sin(Te*5*_),Z.material.opacity=.67+.29*Math.cos(Te*10*_);for(let Ae=0;Ae<2;Ae++){let pe=2*Ae-1,{spindle:He,wheel:ae}=I[Ae];He.position.z=.035+.027*ne,He.rotation.y=-pe*(.085+.07*(1-ne)),ae.rotation.y=-pe*.075,y[Ae].position.y=(nt+.1*ne)%.05,C[Ae].rotation.z=pe*((Re?1:Ne)*Le*6*_+ne*_/2),u[Ae].rotation.z=pe*((Re?4*_*Te:Ne*2*_*Le)-ne*2*_/3);let Ue=S[Ae];Ue.position.y=Qe,Ue.visible=Ke,Ue.position.x=pe*(.954-.105*ft),Ue.scale.setScalar(ft);let E=v[Ae],M=.611-Qe,z=.082*pe;E.visible=Re,E.position.set(pe*.89,(.611+Qe)/2,.392),E.rotation.z=-Math.atan2(z,M),E.scale.y=Math.hypot(z,M),E.scale.x=ft}return{shift:je,scan:qe,progress:Le,engage:ft}}return J}function vc(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ft;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let f=i[h],d=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in f.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(f.morphAttributes[g]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,f=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let g=0;g<p.count;++g)f.push(p.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(f)}for(let h in r){let f=bd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){let p=[];for(let _=0;_<o[h].length;++_)p.push(o[h][_][d]);let g=bd(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function bd(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Qt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let d=0,p=h.count;d<p;d++)for(let g=0;g<t;g++){let _=h.getComponent(d,g);a.setComponent(d+f,g,_)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var ua=new W;function Ti(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ua.copy(e),ua[n]=0,ua.normalize();let c=.5*o/(o+a),h=1-ua.angleTo(i)/l;return Math.sign(ua[t])===1?h*c:a/(o+a)+c+c*(1-h)}var ts=class i extends Bi{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new W,c=new W,h=new W(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,g=f.length/6,_=new W,m=.5/o;for(let u=0,y=0;u<f.length;u+=3,y+=2)switch(l.fromArray(f,u),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[u+0]=h.x*Math.sign(l.x)+c.x*r,f[u+1]=h.y*Math.sign(l.y)+c.y*r,f[u+2]=h.z*Math.sign(l.z)+c.z*r,d[u+0]=c.x,d[u+1]=c.y,d[u+2]=c.z,Math.floor(u/g)){case 0:_.set(1,0,0),p[y+0]=Ti(_,c,"z","y",r,n),p[y+1]=1-Ti(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),p[y+0]=1-Ti(_,c,"z","y",r,n),p[y+1]=1-Ti(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),p[y+0]=1-Ti(_,c,"x","z",r,e),p[y+1]=Ti(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),p[y+0]=1-Ti(_,c,"x","z",r,e),p[y+1]=1-Ti(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),p[y+0]=1-Ti(_,c,"x","y",r,e),p[y+1]=1-Ti(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),p[y+0]=Ti(_,c,"x","y",r,e),p[y+1]=1-Ti(_,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var xn=Math.PI,so=(i,e=.12,t=.27)=>new en({color:i,metalness:e,roughness:t}),io=i=>new Mn({color:i}),vv=so(16771518),ns=so(16771783,.92,.17),si=so(15047504,.78,.22),Ai=so(2299410,.3),tu=so(13318413,.3),Hs=io(16768928),wd=io(1445133);function Gi(i,e,t=0,n=0,s=0){return i.add(e),e.position.set(t,n,s),e}var gn=(i,...e)=>Gi(i,new $t,...e);function Gt(i,e,t,n,s,r,...o){return Gi(i,new _t(new ts(t,n,s,r<.04?1:2,r),e),...o)}function ri(i,e,t,n,...s){let r=Gi(i,new _t(new On(t,t,n,72),e),...s);return r.rotation.x=xn/2,r}function Ws(i,e,t,n,...s){return Gi(i,new _t(new Kn(t,n,5,t>.5?72:24),e),...s)}function Ei(i,e,t,n,s,r,o,a=Math.min(1024,Math.ceil(440*e))){let l=document.createElement("canvas");l.width=a,l.height=Math.max(2,Math.round(a*t/e));let c=l.getContext("2d"),h=new Oi(l);h.colorSpace=Jt,h.anisotropy=4;let f=Gi(i,new _t(new Tn(e,t),new Mn({map:h,transparent:!0,depthWrite:!1})),n,s,r);return f.paint=d=>{c.clearRect(0,0,l.width,l.height),c.save();try{d(c,l.width,l.height)}finally{c.restore()}h.needsUpdate=!0},f.paint(o),f}function pr(i,e,t,n,s,r,o,a="#30160d",l=!1){return Ei(i,e,t,n,s,r,(c,h,f)=>{c.textAlign="center",c.textBaseline="middle",c.fillStyle=a,c.font=(l?"italic 1000 ":"bold ")+f*.83+"px Arial",c.fillText(o,h/2,f*.55,h*.98)})}function Xs(i,e,t,n,s,r,o){return Ei(i,e,t,n,s,r,(a,l,c)=>{a.scale(l,c);let h=a.createRadialGradient(.5,.5,0,.5,.5,.5);h.addColorStop(0,o),h.addColorStop(.55,o+"99"),h.addColorStop(1,o+"00"),a.fillStyle=h,a.fillRect(0,0,1,1)},96)}function Td(i,e,t,n="en"){let s=n==="ca"?"GALERIA":n==="es"?"GALER\xCDA":"GALLERY",r=n==="en"?"DINER":"CAF\xC9",o=gn(i),a=gn(o),l=[],c=new Map,h=gn(o),f=gn(a);Xs(h,4.4,.65,0,-1.72,-.52,"#180900"),Xs(h,3.2,.34,0,-1.71,.08,"#110500"),Xs(h,2.7,1.18,0,-2.08,-.21,"#ff841d").material.opacity=.32,Gt(f,Ai,2.47,.24,.94,.115,0,-1.61,0),Gt(f,si,2.51,.13,.97,.06,0,-1.53,0),Gt(f,tu,2.62,3.24,.9,.4,0,0,-.09),Gt(f,ns,2.66,3.28,.68,.32,0,.03,.04),Gt(f,vv,2.62,3.24,.68,.32,0,.03,.105),Gt(f,tu,2.39,3.01,.43,.21,0,.045,.25),Gt(f,si,2.34,2.96,.39,.19,0,.045,.29),Gt(f,Ai,2.26,2.87,.32,.16,0,.045,.345),Gt(f,ns,2.18,2.17,.2,.095,0,.11,.43),Gt(f,wd,2.11,2.1,.21,.104,0,.11,.436);for(let D of[-1,1]){Gt(f,ns,.092,2.68,.125,.043,D*1.245,0,.334),Gt(f,tu,.065,2.65,.096,.032,D*1.199,0,.408),Gt(f,Hs,.022,2.54,.021,.01,D*1.197,0,.456);for(let U=0;U<9;U++)Gt(f,Ai,.046,.04,.39,.018,D*1.31,-.98+.078*U,-.08)}Gt(f,ns,2.61,.083,1.11,.041,0,-1.582,0);let d=gn(f,0,1.335,.51);pr(d,1.34,.205,0,0,.006,"SPACE AGE","#ffdfa1",!0);for(let D of[-1,1]){for(let U=-1;U<=1;U++)Gt(d,si,.19-Math.abs(U)*.05,.014,.014,.006,D*.84,U*.045,0);Gt(f,Hs,.026,2.43,.038,.012,D*1.146,.04,.458);for(let U=0;U<8;U++)Gt(f,si,.049,.017,.02,.008,D*.96,1.25+U*.021,.498)}let p=gn(a,0,.24,.55);Xs(p,2.04,1.76,0,0,.003,"#ad3b0b");for(let D=0;D<7;D++)Ws(p,io(D===5?15703113:6829078),.67+.027*D,.004,0,0,.011);let g=Md({housing:f,base:h,body:a,well:p,box:Gt,circle:ri,group:gn,ring:Ws,glow:Xs,batch:k}),_=gn(p,0,0,.02);for(let D=0;D<60;D++){let U=D*xn/30,H=.887;Gi(_,new _t(new Bi(.009,D%5?.025:.06,.012),D%5?si:Hs),H*Math.sin(U),H*Math.cos(U),0).rotation.z=-U}let m=gn(p,0,0,.105),u=pr(a,1.89,.137,0,-.71,.579,"");function y(D){u.userData.value=null,u.paint((U,H,oe)=>{U.textAlign="center",U.textBaseline="middle",U.font="bold "+oe*.84+"px monospace",U.fillStyle="#ffe3ae",U.fillText(String(D+1).padStart(2,"0")+"  /  "+e[D].title.toUpperCase(),H/2,oe*.5,H*.96)})}let S=gn(a,0,-1.195,.413),v=gn(S,0,0,.106),C=gn(S,0,0,-.106);C.rotation.x=Math.PI,ri(S,Ai,.221,2.07,0,0,0).rotation.set(0,0,Math.PI/2);for(let D of[-1,1])ri(S,si,.231,.038,D*1.023,0,0).rotation.set(0,0,Math.PI/2);for(let D=0;D<2;D++){let U=gn(S,0,0,0);U.rotation.x=(D?1:-1)*Math.PI/2,Gt(U,si,1.99,.265,.064,.03,0,0,.208),Gt(U,Ai,1.926,.213,.045,.019,0,0,.234),pr(U,1.41,.108,0,0,.261,"S E L E C T O R    \u2022    1 5","#ffe0a8")}function x(D,U,H,oe,N,le=!1){let ee=gn(D,U,0,0),Ee=N>0;Ee?(Gt(ee,si,H,.304,.104,.049,0,0,.06),Gt(ee,Ai,H-.024,.276,.109,.043,0,0,.078)):(Gt(ee,ns,H,.421,.16,.075,0,0,.013),Gt(ee,Ai,H-.032,.39,.18,.068,0,0,.028));let B=gn(ee,0,0,.106),j=so(le?16734222:16766867,.09,.31);j.emissive.set(le?9642752:4860175),j.roughness=.19,j.metalness=.14,le||(j.color.setHex(16756307),j.emissive.setHex(10047761)),Ee&&(j.color.setHex(16767895),j.emissive.setHex(3544580),j.roughness=.19,j.metalness=.16);let re=Ee?Gt(B,j,H-.049,.231,.125,.043,0,0,0):Gt(B,j,H-.07,.344,.157,.056,0,0,0),Ie=Ee?.064:.081,de,Be;if(N===1||N===3){let Fe=new Ft;Fe.setAttribute("position",new At([-.047,-.053,0,.05,0,0,-.047,.053,0],3));let st=Gi(B,new _t(Fe,wd),0,0,Ie);st.rotation.z=N===1?xn:0}else de=pr(B,H-.124,.142,0,0,Ie,oe,le&&N!==2?"#fff6d4":"#2e1208");N===2&&(Be=pr(B,H-.124,.142,0,0,Ie,"COLOR","#fff5da")),N===4&&(Be=pr(B,H-.1,.137,0,0,Ie,s,"#2e1208"));let ke=Gt(B,io(16773042),H-.14,.012,.008,.004,0,.128,.079);return Ee&&(ke.visible=!1),ke.material.transparent=!0,ke.material.opacity=.32,l.push({compact:Ee,id:N,legend:de,back:Be,cap:B,hit:re,p:D,rim:ke,pressed:-1e5,held:!1}),j}let T=x(C,0,1.05,s,0,!0);for(let D of[-1,1])ri(C,ns,.177,.13,D*.831,0,.055),ri(C,si,.133,.14,D*.831,0,.065),Ws(C,Hs,.107,.008,D*.831,0,.143),ri(C,Ai,.077,.15,D*.831,0,.074);Gt(v,ns,2.155,.374,.112,.05,0,0,.003),Gt(v,Ai,2.12,.335,.106,.04,0,0,.035),x(v,-.84,.415,"",1);let P=x(v,-.42,.415,"",2,!0);x(v,0,.415,"",3),x(v,.42,.415,"",4),x(v,.84,.415,"",5),l[5].hit.material.color.setHex(7657924),l[5].hit.material.emissive.setHex(1131833);for(let D of l.slice(1))for(let U of[D.legend,D.back])U&&U.scale.setScalar(1.02);let I=gn(a,0,-.855,.56),R=[["PLA",15560732],["Tangerine",15556634],["Glacier",5885652],["Porcelain",16773072],["Cherry",14426420],["Avocado",11124553],["Orchid",12947417]],L=new Ns({roughness:.237,metalness:.04,clearcoat:.52,clearcoatRoughness:.135}),q=pr(I,1.1,.088,0,.036,.02,"");function b(D){we=D,P.color.set(R[D][1]),P.emissive.copy(P.color).multiplyScalar(.17),F(D)}function F(D){q.userData.value=null,q.paint((U,H,oe)=>{U.textAlign="center",U.fillStyle="#ffd894",U.font="bold "+oe*.92+"px monospace",U.fillText(D===0?"INSTAX MINI":R[D][0].toUpperCase()+" PLA",H/2,oe*.84)})}let O=gn(a,0,.24,.67);for(let D of[-1,1]){let U=gn(O,D*.945,0,0);for(let oe of[-1,1]){let N=ri(U,ns,.095,.029,0,oe*.23,0);N.rotation.x=0}let H=ri(U,L,.074,.44,0,0,0);H.rotation.x=0;for(let oe=-8;oe<=8;oe++)Ws(U,L,.073,.009,0,oe*.024,0).rotation.x=xn/2}function k(D){let U=new Map;for(let H of D.children.slice())H.isGroup&&k(H),!(!H.isMesh||H.material.transparent||l.some(oe=>oe.hit===H))&&(U.has(H.material)||U.set(H.material,[]),U.get(H.material).push(H));for(let[H,oe]of U)if(oe.length>1){let N=oe.map(le=>{le.updateMatrix(),D.remove(le);let ee=le.geometry;return(ee.index?ee.toNonIndexed():ee).applyMatrix4(le.matrix)});D.add(new _t(vc(N),H))}}k(a),a.traverse(D=>{D.isMesh&&!D.material.transparent&&(D.renderOrder=-Math.round(D.getWorldPosition(new W).z*10))});let Z=new Map;function Q(D,U){let H=Z.get(D);H&&(H.value.x=U)}function X(D,U){D.uniforms.transportCut=U,D.vertexShader=`varying vec2 filmXY;
`+D.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
filmXY=position.xy;`),D.fragmentShader=`varying vec2 filmXY; uniform vec3 transportCut;
`+D.fragmentShader.replace("#include <opaque_fragment>",`
   if(transportCut.x<1.){
    float gap=mix(transportCut.y-4.,transportCut.z+7.,transportCut.x)-filmXY.y;
    if(gap<0.)discard;
    float halo=1.-smoothstep(0.,6.,gap);
    outgoingLight+=vec3(.29,1.35,1.65)*halo*halo+vec3(3.,2.2,1.3)*(1.-smoothstep(.2,1.15,gap));
   }
   #include <opaque_fragment>`)}function J(D,U){let H=new Uint32Array(D,0,1)[0],oe=Float32Array.from(new Int16Array(D,4,H*3),st=>st/100),N=new Ft;N.setAttribute("position",new Qt(oe,3)),N.setIndex(new Qt(new Uint16Array(D,4+6*H),1)),N.computeVertexNormals(),N.computeBoundingBox();let le=N.boundingBox.getCenter(new W),ee=N.boundingBox.getSize(new W),Ee=L.clone(),B=e[U],j=[0,1,2,3].map(st=>new ot(B.palette[st]||B.palette.at(-1))),re=j.map(st=>st.clone());ve.set(U,{recipe:j,next:re});let Ie={value:new W(1,N.boundingBox.min.y,N.boundingBox.max.y)};Z.set(U,Ie),Ee.onBeforeCompile=st=>{X(st,Ie),nt(st,j,re,[...B.levels,1e3,1e3,1e3].slice(0,3))},Ee.customProgramCacheKey=()=>"printed";let de=new $t;Gi(de,new _t(N,Ee)).position.copy(le).multiplyScalar(-1);let ke=e[U].photo[3]>e[U].photo[2],Fe=Gi(de,new _t(new Tn(ke?46:62,ke?62:46),new Mn({map:typeof t=="function"?t(U):t[+ke]})),-le.x,-le.y,B.photoZ-le.z-.02);Fe.material.onBeforeCompile=st=>X(st,Ie),de.traverse(st=>st.renderOrder=-9),de.scale.setScalar(Math.min(1.55/ee.x,1.39/ee.y)),c.set(U,de)}function fe(D){pe=D,m.clear(),m.add(c.get(D)),y(D)}let he=gn(C);for(let D of[-1,1]){for(let U=0;U<36;U++){let H=U*xn/18;Gi(he,new _t(new Bi(.004,.021,.009),ns),D*.831+.145*Math.sin(H),.145*Math.cos(H),.125).rotation.z=-H}ri(he,Ai,.048,.018,D*.831,0,.164),Ws(he,si,.051,.005,D*.831,0,.174)}k(he);let $=gn(_);ri($,Hs,.025,.018,0,.892,.018),Ws($,si,.027,.006,0,.892,.022);let ge=new mn({uniforms:{sweep:{value:0},strength:{value:1}},depthWrite:!1,transparent:!0,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float sweep,strength;
  void main(){
   vec2 q=abs(v-.5)-vec2(.43);if(length(max(q,0.))>.064)discard;
   float d=v.x+.26*v.y+.042*pow(abs(2.*v.y-1.),2.)-sweep;
   float broad=exp(-d*d*21.)*.12;
   float line=exp(-d*d*560.)*.14;
   float soft=.042*smoothstep(.1,1.,v.y);
   float shine=exp(-pow(abs(v.y-.975+.045*pow(abs(2.*v.x-1.),2.)),2.)*7700.);
   gl_FragColor=vec4(mix(vec3(.57,.76,1.),vec3(1.,.83,.59),v.y),strength*(broad+line+soft+.16*shine));
   #include <colorspace_fragment>
  }`}),be=Gi(a,new _t(new Tn(2.073,2.026),ge),0,.112,1.052);be.renderOrder=6;let _e=Ei(a,2.06,1.98,0,.115,.95,(D,U,H)=>{let oe=D.createLinearGradient(0,0,U,H*.44);for(let[N,le]of[[0,.09],[.26,.025],[.27,.08],[.34,.02],[.75,0],[.86,.041],[1,.003]])oe.addColorStop(N,"rgba(255,227,193,"+le+")");D.fillStyle=oe,D.fillRect(0,0,U,H)},256),ve=new Map,Ne=Sd({well:p,group:gn,box:Gt,circle:ri,ring:Ws,batch:k,glow:Xs,brass:si,ebony:Ai,chrome:ns,lamp:Hs,paint:L,flat:io,colors:R}),we=0,Ce=!0;function Re(D,U,H){let oe=He&&He.id!==2,N=0;R[0][1]=ve.get(pe)?.recipe.at(H??-1).getHex()??16763771,!we&&He?.id!==2&&(P.color.set(R[0][1]),P.emissive.copy(P.color).multiplyScalar(.17)),je.value=we?1:0,qe.value=He?.id===2&&He.to?1:0,Qe.value.set(R[we][1]);let le=Ne(Ce,U,He,we,!1);if(!Ce||!le||(O.visible=!1,!He))return;let{u:ee,id:Ee,from:B,to:j,dir:re}=He,{scan:Ie,progress:de,engage:Be}=le,ke=Ee===2;Ke.material.opacity=.115*Be,Ke.material.color.copy(ke?Oe.value:Hs.color),Ae.material.opacity=.45+.55*Be;let Fe=de*re;if(me.rotation.z=-(pe+(ke?0:Fe))*2*xn/15,_.rotation.z+=ke?0:Fe*xn*2/15,ke){m.rotation.y=D*(1-Be),Me.value=Ie,Le.value=.48*Be,P.color.set(R[B][1]).lerp(Oe.value,M(ee,.035,.25)),P.emissive.copy(P.color).multiplyScalar(.17+.48*Be),q.scale.y=1-.99*Math.sin(xn*M(ee,.42,.58));return}let st=m.children[0].children[0],Pt=st.geometry.boundingBox,Zt=ee<.5?M(ee,.04,.5):M(1-ee,.02,.5);ne.value=1,st.position.y=-.5*(Pt.min.y+Pt.max.y)+re*(ee<.5?1:-1)*Zt*1.54/m.children[0].scale.x,me.rotation.z=-(B+He.jump*de)*2*xn/15,_.rotation.z=1.57+re*(2*xn/15)*de,m.rotation.y=D*(1-M(ee,0,.33)),Ke.material.color.set(6741503),Ke.material.opacity=.31*N,u.rotation.x=re*xn*(M(ee,.33,.67)-(ee>=.5?1:0))}let We={value:999},ne={value:0},Te={value:0},Me={value:-2},Oe={value:new ot},Le={value:0},je={value:0},qe={value:0},Qe={value:new ot};function nt(D,U,H,oe){Object.assign(D.uniforms,{heightLimit:We,gate:ne,sweep:Me,ink:Oe,strength:Le,tilt:Te,recipe:{value:U},nextBand:{value:H},levels:{value:oe},blend:je,future:qe,coat:Qe}),D.vertexShader=`uniform float heightLimit; varying float layerZ; varying vec3 local;
`+D.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.z=min(position.z,heightLimit);layerZ=transformed.z;local=(modelMatrix*vec4(position,1.)).xyz;`),D.fragmentShader=`uniform vec3 recipe[4],nextBand[4],coat; uniform float heightLimit;uniform float levels[3],blend,future; varying float layerZ; varying vec3 local; uniform float gate,sweep,strength,tilt; uniform vec3 ink;
`+D.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
   totalEmissiveRadiance+=strength*(ink+.22)*(exp(-abs(f)*14.)*.48+exp(-abs(f)*120.)*1.5);`)}let Ke=Xs(p,1.95,1.78,0,0,.014,"#ffffff");Ke.material.blending=gi,Ke.material.opacity=0;let V=gn(p,0,0,.034),ft=io(16767383);Ws(V,si,.852,.009);for(let D=0;D<15;D++){let U=2*xn*D/15,H=.85*Math.sin(U),oe=.85*Math.cos(U);ri(V,si,.034,.012,H,oe,0),ri(V,Ai,.026,.012,H,oe,.004)}k(V);let me=gn(p,0,0,.056);ri(me,ft,.024,.01,0,.85,0);let Ae=Xs(me,.24,.24,0,.85,.007,"#ffac46");Ae.material.blending=gi;let pe=0,He=null;function ae(D,U,H,oe){He={id:D,from:U,to:H,dir:oe,u:0,jump:oe*((oe*(H-U)+15)%15)},D===2&&Oe.value.set(R[H][1])}function Ue(D){let{id:U,from:H,to:oe}=He;if(He.u<.5&&D>=.5)if(U===2)F(oe);else{let N=m.children[0].children[0];N.scale.y=1,N.position.y=-N.geometry.boundingBox.getCenter(new W).y,m.clear(),m.add(c.get(oe)),y(oe)}He.u=D,D===1&&(U===2?b(oe):(ue(),fe(oe)),He=null)}function E(D,U,H){Te.value=Ce?0:.22,u.rotation.x=0,q.scale.y=1;let{id:oe,from:N,to:le,u:ee,dir:Ee}=He||{u:0,dir:1},B=oe===2,j=M(ee,.04,.44)*(1-M(ee,.56,1)),re=M(ee,.09,.88),Ie=Math.sin(xn*M(ee,.81,1)),de=He&&!B?Ee*re:0;me.rotation.z=-(pe+de)*2*xn/15,Ae.material.opacity=.48+.52*j,Ke.material.opacity=j*.26,Ke.material.color.copy(B?Oe.value:Hs.color),Me.value=B?2.24*M(ee,.13,.84)-1.12:-2,Le.value=j,O.rotation.y=.045*j*Math.sin(ee*xn*2);for(let Be of O.children)Be.rotation.y=re*4*xn,Be.scale.set(1+.14*j,1+.38*j,1+.14*j);Re(D,U,H)}let M=rn.smoothstep;function z(D){let U=c.get(D),H=new $t;H.scale.copy(U.scale);for(let oe of U.children)oe.isMesh&&H.add(oe.clone());return H}function Y(D,U,H=!1){let oe=ve.get(D);if(oe)for(let N=0;N<4;N++)oe.next[N].set(U[N]||U.at(-1)),H||oe.recipe[N].copy(oe.next[N])}function ue(){ne.value=0,He=null,we=0;for(let D of c.values()){let U=D.children[0];U.scale.setScalar(1),U.position.y=-U.geometry.boundingBox.getCenter(new W).y}}function ye(){}return{models:c,scan:Q,frameColor:D=>ve.get(D)?.next[0]||0,jewels:g,heightLimit:We,body:a,well:p,name:u,note:q,glass:_e,stage:I,disc:m,recolor:Y,translate:ye,stop:ue,exhibit:z,cue:ae,advance:Ue,keys:l,rig:o,parse:J,show:fe,tint:b,colors:R,update(D,U,H,oe,N=!1,le,ee=!1,Ee){l[4].legend.visible=ee,l[4].back.visible=!ee,ee||(o.rotation.y=0),f.visible=h.visible=!0;let B=M(D,.19,.85);a.rotation.y=N?0:.37*(1-D)-.17*Math.sin(D*xn),a.rotation.x=N?0:.095*(1-D),he.visible=!0,$.visible=be.visible=!1,ge.uniforms.sweep.value=-.34+1.92*M(D,.07,.71)-.26*M(D,.71,1),ge.uniforms.strength.value=.66+.23*Math.sin(D*xn),be.position.z=.77+.275*D,_e.visible=N,_e.position.z=.61+D*.33,_e.material.opacity=.56+.35*Math.sin(Math.PI*D),_.rotation.z=D*1.57+H*.3;let j=M(D,.21,.8);if(S.rotation.x=xn*(1-j),S.position.z=.413+.035*j+.075*Math.sin(xn*j),C.visible=j<.72,v.visible=j>.28,O.position.z=.35+.33*B,O.visible=D>.55,O.scale.y=.24+.76*M(D,.55,.94),I.visible=D>.52,I.scale.y=M(D,.52,.82),m.position.z=.108+.18*B,m.rotation.y=oe+(N?-.26:.24)*(1-D)+H,m.rotation.x=0,m.rotation.z=.064*Math.sin(xn*D),m.scale.setScalar(1),m.position.x=m.position.y=0,u.scale.y=1,E(oe,D,Ee),ee?(P.color.setHex(16767895),P.emissive.setHex(3544580),u.position.y=-.798):u.position.y=-.71,le){let[re,Ie,de,Be,ke,Fe]=le;m.position.x+=.065*re,m.position.y-=.068*Ie,m.position.z+=.098*de,m.rotation.x+=.135*Be,m.rotation.y+=.185*ke,m.rotation.z-=.095*Fe}l[2].back.visible=P.color.r*.21+P.color.g*.72+P.color.b*.07<.125,l[2].legend.visible=!l[2].back.visible;for(let re of l){let Ie=U-re.pressed,de=Ce&&He&&He.id===re.id?1-M(He.u,.68,.79):0,Be=Ce&&He&&He.id===re.id?.12*Math.sin(xn*M(He.u,.78,.9)):0,ke=re.held?1:Math.max(de,M(Ie,0,68)*(1-M(Ie,104,238))-.09*Math.sin(xn*M(Ie,225,318)))-Be;re.cap.position.z=re.compact?.139-.039*ke:.106-.044*ke,re.cap.rotation.x=-ke*.054,re.rim.material.opacity=.31+.67*ke,re.rim.material.color.set(de>.1?16759369:16773042),(re.id!==2||ee)&&(re.hit.material.emissiveIntensity=1+ke*3.6)}}}}var yv="M2 6H6L8 3H16L18 6H22V21H2ZM7 13a5 5 0 1 0 10 0a5 5 0 1 0-10 0M9 13a3 3 0 1 1 6 0a3 3 0 1 1-6 0",Mv={camera:yv,left:"M4 12L19 3V21Z",right:"M20 12L5 3V21Z",color:"M12 2C10 5 5 10 5 14A7 7 0 0 0 19 14C19 10 14 5 12 2Z",printer:"M6 3H18V7H6ZM2 9H22V18H19V14H5V18H2ZM7 16H17V21H7Z",download:"M9 2H15V10H21L12 18L3 10H9ZM3 20H21V23H3Z",jukebox:"M1 10L11 1V7H14Q23 7 23 16V22H18V16Q18 12 14 12H11V19Z"};function is(i,e,t="#180c07"){i.userData.value!==e+t&&(i.userData.value=e+t,i.paint((n,s,r)=>{let o=Math.min(s,r)/24;n.translate(s/2,r/2),n.scale(o,o),n.translate(-12,-12),n.fillStyle=t,n.fill(new Path2D(Mv[e]),"evenodd")}))}function Ad(i,e,t){let n=document.createElement("button");n.id="photo-key",n.type="button",n.hidden=!0,n.onclick=e.upload,n.setAttribute("aria-haspopup","dialog"),document.body.append(n);let s=new $t,r=new $t,o=new W,a=new en({color:16763520,metalness:.78,roughness:.22}),l=new en({color:4661526,metalness:.46,roughness:.34}),c=new en({color:4136985,metalness:.15,roughness:.25,emissive:1312515});function h(g,_,m){let u=new _t(new Ki(m.map(([y,S])=>new Ve(y,S)),56),_);u.rotation.x=Math.PI/2,g.add(u)}h(s,a,[[.92,-.22],[.995,-.14],[1,-.04],[.972,.016],[.91,.042],[.83,.042],[.8,0]]),h(s,l,[[.85,-.06],[.85,.055],[.76,.055],[0,.055]]),s.add(r),h(r,c,[[.764,0],[.767,.087],[.742,.135],[.675,.169],[.55,.18],[0,.19]]);let f=Ei(r,1.08,1.08,0,0,.196,()=>{},128);is(f,"camera","#fff1ce");let d=Ei(s,2.95,2.95,.035,-.145,-.24,(g,_,m)=>{let u=g.createRadialGradient(_/2,m/2,_*.23,_/2,m/2,_*.5);u.addColorStop(0,"#1c0804d9"),u.addColorStop(1,"#1c080400"),g.fillStyle=u,g.fillRect(0,0,_,m)},96);d.renderOrder=-2;function p(g){r.position.z=g?.035:.105,r.position.y=g?0:.043,c.emissive.setHex(g?7876883:1312515),t()}return n.onpointerdown=()=>p(!0),n.onpointerleave=n.onpointerup=n.onpointercancel=()=>p(!1),r.position.set(0,.043,.105),(g,_)=>{if(n.hidden=!g,s.visible=!!g,!g)return;s.parent||_.add(s),g.updateWorldMatrix(!0,!1);let{width:m,height:u}=g.geometry.parameters;o.set(m*.47,-u*.45,0).applyMatrix4(g.matrixWorld).project(i),n.style.transform="translate("+((1+o.x)*innerWidth/2-23)+"px,"+((1-o.y)*innerHeight/2-23)+"px)",n.ariaLabel!==e.t("Change photo","Cambiar foto","Canvia la foto")&&(n.title=n.ariaLabel=e.t("Change photo","Cambiar foto","Canvia la foto"));let y=2.8;o.unproject(i).sub(i.position),s.position.copy(i.position).addScaledVector(o,-y/o.z),s.scale.setScalar(2*y*Math.min(21,Math.max(16,innerHeight*.024))/(innerHeight*i.projectionMatrix.elements[5])),s.quaternion.copy(i.quaternion)}}var{smoothstep:Ed,smootherstep:Vi,lerp:Cd}=rn;function Rd(i,e){let t,n=new W,s=new W,r=new zn,o=new W,a=new W,l=new zn,c=new fi,h=new W,f=new W;function d(){if(!t)return;let{image:_,material:m,film:u,stock:y,cover:S,empty:v,flash:C}=t;t.home&&_.parent.position.copy(t.home),t.rest&&_.parent.quaternion.copy(t.rest),t=null,_.remove(u),_.material=m,y.geometry.dispose(),y.material.dispose(),S.material.dispose(),v.dispose(),C?.remove(),e()}function p(_,m,u,y=!1,S=m,v=!1,C=v){d();let A=new $t,x=_.material,T=new Mn({colorWrite:!1,depthWrite:!1});_.material=T,_.add(A);let P=new _t(new ts(m?86:54,m?54:86,.46,2,.21),new en({color:15397115,roughness:.52,metalness:0,emissive:2631722}));P.position.set(m?v?8:-8:0,m?0:-8,-.26);let I=new _t(_.geometry,x),R=new _t(_.geometry,new mn({transparent:!0,depthWrite:!1,uniforms:{time:{value:0}},vertexShader:`varying vec2 v;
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
    }`}));R.position.z=.025,A.add(P,I,R);let L=document.createElement("div");L.setAttribute("aria-hidden","true"),L.style.cssText="position:fixed;inset:0;z-index:9999;pointer-events:none;background:white",y||document.body.append(L),y||L.animate?.([{opacity:1},{opacity:0}],{delay:60,duration:288,easing:"ease-in-out",fill:"both"});let q=u==="printer"?null:_.parent.position.clone(),b=_.parent.children[0].geometry?.boundingBox,F=q&&b?(v?54:42)-(m?b.min.x:b.min.y):90;t={image:_,film:A,stock:P,material:x,cover:R,empty:T,flash:y?null:L,left:m,right:v,sourceRight:C,mode:u,home:q,distance:F,eject:y,wide:S,rest:y&&q?_.parent.quaternion.clone():null},e()}function g(_){if(!t)return;let{image:m,film:u,cover:y,flash:S,left:v,right:C}=t;t.start==null&&(t.start=_);let A=_-t.start,x=t.eject?2120-1850*Vi(A,-1,970):A;if(t.eject&&t.rest){let Te=m.parent;Te.quaternion.copy(t.rest),Te.rotateY(-.46*Vi(A,0,340)-2.68*Vi(A,420,975))}if(!t.eject&&x>=2120){d();return}S&&(S.animate||(S.style.opacity=1-Ed(x,60,348)),x>=348&&(S.remove(),t.flash=null)),y.material.uniforms.time.value=x*.001,y.visible=x<1200;let{home:T,distance:P,mode:I}=t;if(T){let Te=m.parent;Te.position.copy(T);let Me=Vi(x,680,1300)*(1-Vi(x,1660,2120));Te.position.z+=Me*(I==="gallery"?.11:.49),m.updateWorldMatrix(!0,!1),h.set(v?-P-(C?35:51):0,v?0:-P-51,0).applyMatrix4(m.matrixWorld);let Oe=i.position.z-h.z;h.project(i);let Le=v?Math.max(0,-.92-h.x):Math.max(0,(I==="gallery"?-.435:-.87)-h.y),je=v?0:5,qe=Me*(.08+Le*Oe/i.projectionMatrix.elements[je]);f.set(v?qe:0,v?0:qe,0),Te.parent.getWorldQuaternion(r),Te.position.add(f.applyQuaternion(r.invert()))}m.updateWorldMatrix(!0,!1),m.matrixWorld.decompose(a,l,s);let R=s.x,L=Ed(x,0,1100),q=Vi(x,734,1595),b=Vi(x,1460,2050),F=Math.max(0,x-1860)/260,O=P*(1-b)+Math.sin(F*Math.PI*2)*Math.sin(Math.PI*F)**2*.84;o.set(v?-O:0,v?0:-O,0).applyMatrix4(m.matrixWorld);let k=2.45+.15*L,Z=i.projectionMatrix.elements,Q=2*k/Z[0],X=2*k/Z[5],fe=(t.wide?v?t.sourceRight===C?0:2:t.sourceRight?1:-1:v?C?-1:1:0)*Math.PI/2*(1-Vi(x,480,1080)),he=Math.abs(Math.cos(fe)),$=Math.abs(Math.sin(fe)),ge=Math.min(.73*Q/(v?86*he+54*$:54*he+86*$),.515*X/(v?54*he+86*$:86*he+54*$)),be=(v?-.04:.035)*(1-L),_e=.27-.155*L;n.set((Z[8]+be)*Q/2,(Z[9]+_e)*X/2,-k).applyMatrix4(i.matrixWorld);let ve=Vi(x,750,1480),Ne=Vi(x,910,1595),we=i.position.z-o.z,Ce=Cd(k,we,Ne),Re=Math.sin(q*Math.PI),We=v?-1:1;n.sub(i.position).multiplyScalar(1/k),o.sub(i.position).multiplyScalar(1/we),n.lerp(o,ve),n.x+=v?0:.085*Re/Z[0],n.y+=(v?.12:.095)*Re/Z[5],n.multiplyScalar(Ce).add(i.position),r.setFromEuler(c.set(-.3+.36*L+.3*Re,We*(.28-.34*L+.42*Re),fe+We*(.21-.25*L+.25*Re))),r.slerp(l,q);let ne=Cd(ge*(.92+.08*L)/k,R/we,Vi(x,710,1430))*Ce;u.position.copy(m.worldToLocal(n)),u.quaternion.copy(l.invert()).multiply(r),u.scale.setScalar(ne/R),(!t.eject||A<980)&&e()}return{start:p,tick:g,finish:d,get active(){return!!t}}}function Pd({cam:i,api:e,subject:t,enabled:n,canvas:s,surface:r,pickBand:o,wake:a}){let l=new Ko,c=new Ve,h=new Map,f,d,p,g,_=new WeakMap;function m(P,I){if(!P.scale||typeof matchMedia>"u"||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let R=(_.get(P)||0)+1;_.set(P,R);let L=performance.now(),q=P.scale.x,b=I?1.045:1;function F(O){if(R!==_.get(P))return;let k=Math.min(1,Math.max(0,(O-L)/155));P.scale.setScalar(b+(q-b)*(1-k)**3),a(),k<1&&requestAnimationFrame(F)}requestAnimationFrame(F)}function u(P,I){let R=t();if(!R)return;let[L,q]=R;c.set(P/innerWidth*2-1,1-I/innerHeight*2),l.setFromCamera(c,i);let b=l.intersectObjects(R.filter(O=>O?.visible),!1)[0];if(!b)return;if(b.object===q)return{image:q};let F=L.worldToLocal(b.point).z;return{band:e.frames[e.initial()].levels.filter(O=>O<=F).length}}function y(){g&&(e.setCrop(...g),g=null)}function S(...P){g=P,p||(p=requestAnimationFrame(()=>{p=0,y()}))}let v=P=>[P.clientX,P.clientY],C=([P,I],[R,L])=>Math.hypot(P-R,I-L);function A(P){if(P.button!==0||!n()||!(s===P.target||r.contains(P.target)))return;let I=v(P);if(f){if(!h.size)return}else{let R=u(...I);if(!R)return;if(!R.image){R.band!=null&&o(R.band,P);return}if(e.routePhotoTap?.())return;f={start:I,crop:e.crop(),image:R.image},e.hasPhoto()&&(d=setTimeout(()=>{f&&!f.moved&&(f.moved=!0,e.clearPhoto(),a())},850))}P.stopImmediatePropagation(),P.target.setPointerCapture(P.pointerId),h.set(P.pointerId,I),h.size===2&&(clearTimeout(d),y(),e.hasPhoto()&&m(f.image,!0),f.moved=!0,f.scale=e.crop(),f.span=Math.max(8,C(...h.values())))}function x(P){if(!h.has(P.pointerId))return;P.stopImmediatePropagation();let I=v(P),R=f;if(h.set(P.pointerId,I),!(!R.moved&&C(I,R.start)<5)&&(!R.moved&&e.hasPhoto()&&m(R.image,!0),R.moved=!0,clearTimeout(d),!!e.hasPhoto()))if(h.size>=2){let[L,q,b]=R.scale;S(L*C(...h.values())/R.span,q,b)}else{let[L,q,b]=R.crop;S(L,q-(I[0]-R.start[0])/90,b-(I[1]-R.start[1])/90)}}function T(P){if(!h.delete(P.pointerId))return;if(clearTimeout(d),y(),P.stopImmediatePropagation(),h.size){f.start=h.values().next().value,f.crop=e.crop();return}f.moved&&m(f.image,!1);let I=!f.moved&&P.type==="pointerup"&&n();f=null,I&&e.upload()}window.addEventListener("pointerdown",A,!0),window.addEventListener("pointermove",x,!0);for(let P of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(P,T,!0);window.addEventListener("wheel",P=>{if(!n()||!e.hasPhoto()||!(P.target===s||r.contains(P.target))||!u(...v(P))?.image)return;P.preventDefault(),P.stopImmediatePropagation();let[I,R,L]=g||e.crop();S(I*Math.exp(-P.deltaY*.003),R,L)},{capture:!0,passive:!1})}function Id(i,e,t,n){let s=i.domElement,r=()=>document.createElement("canvas"),o=r(),a=r();for(let b of[o,a])b.hidden=!0,b.setAttribute("aria-hidden","true"),b.style.cssText="position:fixed;inset:0;width:100%;height:100dvh;pointer-events:none";s.before(o,a);let l=a.getContext("2d"),c,h,f,d,p,g,_,m,u=new Map,y=new W;function S(b,F=0,O=0,k=0){return y.set(F,O,k).applyMatrix4(b.matrixWorld).project(t),[(1+y.x)*d/2,(1-y.y)*p/2]}function v(b){let F=y.setFromMatrixPosition(b.matrixWorld);return p*t.projectionMatrix.elements[5]*.5/(t.position.z-F.z)}function C(b,F,O,k,Z=0){let[Q,X]=S(b,0,Z,0),J=v(b)*k,fe=r(),he=Math.ceil(J*F),$=Math.ceil(J*O);return fe.width=2*he,fe.height=2*$,fe.getContext("2d").drawImage(s,he-Q,$-X),(ge,be,_e,ve=0)=>{let Ne=_e/J;l.save(),l.translate(ge,be),l.rotate(ve),l.drawImage(fe,-he*Ne,-$*Ne,2*he*Ne,2*$*Ne),l.restore()}}function A(b){d=s.width,p=s.height;for(let _e of[o,a])_e.width=d,_e.height=p;u.clear(),g=new Path2D;let F=S(b.machine,-1.2,.515,1.03),O=S(b.machine,1.2,.515,1.03);g.moveTo(...F),g.lineTo(...O),g.lineTo(d,p),g.lineTo(0,p),g.closePath();let k=[b.work,b.strand,b.head,b.trolley,b.tube.pipe,b.wire.pipe,b.payload,b.projection,...b.lamps,...b.bank.flatMap(_e=>[_e.pivot,_e.feed.pipe,_e.glint])],Z=k.map(_e=>_e.visible);try{k.forEach(ve=>ve.visible=!1);let _e=b.bed.position.z;b.bed.position.z=0;try{n.compose(i,t,e)}finally{b.bed.position.z=_e}b.bed.updateWorldMatrix(!1,!0),o.getContext("2d").drawImage(s,0,0)}finally{k.forEach((_e,ve)=>_e.visible=Z[ve])}let Q=b.projection.children[0],X=Q.material.uniforms.power,J=b.projection.visible,fe=X.value;b.projection.visible=!0,X.value=1;let he=t.layers.mask,$=[b.head,b.projection,...b.bank.filter(_e=>_e.pivot.visible).map(_e=>_e.pivot)],ge=[];for(let _e of $)_e.traverse(ve=>ge.push(ve));e.traverse(_e=>{_e.isLight&&ge.push(_e)});let be=ge.map(_e=>_e.layers.mask);try{ge.forEach(_e=>_e.layers.enable(7)),t.layers.set(7),i.setClearColor(0,0),i.clear(),i.render(e,t),_=C(b.dock,b.narrow?.79:1.39,b.narrow?.77:1.26,1),h=C(b.head,.32,.36,1,.23),f=b.bank.filter(_e=>_e.pivot.visible).map(({pivot:_e})=>{let ve=C(_e,.636,.685,_e.scale.x),Ne=_e.rotation.z;return()=>ve(...S(_e),v(_e)*_e.scale.x,Ne-_e.rotation.z)})}finally{b.projection.visible=J,X.value=fe,t.layers.mask=he,ge.forEach((_e,ve)=>_e.layers.mask=be[ve]),i.setClearColor(0,1)}}function x(b,F,O,k){l.fillStyle=k,l.beginPath(),l.arc(b,F,O,0,Math.PI*2),l.fill()}function T(b,F,O,k){l.strokeStyle=k,l.lineWidth=O,l.beginPath(),l.moveTo(...b),l.lineTo(...F),l.stroke()}function P(b){if(i.setClearColor(0,0),i.clear(),b.p>2.045){let F=t.layers.mask;b.payload.traverse(O=>O.layers.enable(6)),e.traverse(O=>{O.isLight&&O.layers.enable(6)}),t.layers.set(6);try{i.render(e,t)}finally{t.layers.mask=F}}i.setClearColor(0,1)}function I(b){let F=b.bed.position.z;if(!F)return;let O=S(b.machine,-1.19,b.bedY,.97),k=S(b.machine,1.19,b.bedY,.97),Z=S(b.machine,1.19,b.bedY,.97+F),Q=S(b.machine,-1.19,b.bedY,.97+F);l.beginPath(),l.moveTo(...O),l.lineTo(...k),l.lineTo(...Z),l.lineTo(...Q),l.closePath(),l.fillStyle="#473329",l.fill();for(let X=1;X<16;X++){let J=-1.19+X*2.38/16;T(S(b.machine,J,b.bedY,.97),S(b.machine,J,b.bedY,.97+F),1,"#937352")}T(Q,Z,v(b.machine)*.059,"#1f1613"),T(Q,Z,v(b.machine)*.017,"#fbb465")}function R(b){let{rows:F,layer:O,k,center:Z,bedY:Q,machine:X,pal:J,f:fe,reverse:he}=b;if(!b.printing)return;let $=(we,Ce)=>{if(!b.bed.position.z&&u.has(we))return u.get(we);let Re=new Path2D;for(let We of F[we].lines){let ne=S(X,(We.x-Z.x)*k,Q+Ce,.04+b.bed.position.z-(We.y-Z.y)*k);We.travel?Re.moveTo(...ne):Re.lineTo(...ne)}return b.bed.position.z||u.set(we,Re),Re},ge=O-1,be=new Set([0,ge]);for(let we=ge-1;we>0;we-=8)be.add(we);if(!he)for(let we of fe.after)we<=ge&&be.add(we),we-1<=ge&&be.add(we-1);let _e=S(X,0,Q,0)[1],ve=v(X)*.62,Ne=l.createLinearGradient(0,_e-ve,0,_e+ve);Ne.addColorStop(0,"#ffca7e44"),Ne.addColorStop(.36,"#ffffff06"),Ne.addColorStop(.63,"#ffdfad24"),Ne.addColorStop(1,"#3013094a");for(let we of[...be].sort((Ce,Re)=>Ce-Re)){let Ce=$(we,(we*.08+(he?.2:.18))*k),Re=he?0:fe.after.filter(We=>We<=we).length;l.fillStyle=J[Re]||J[0],l.fill(Ce,"evenodd"),l.fillStyle=we===ge?Ne:"#200f0a2a",l.fill(Ce,"evenodd"),l.lineWidth=we===ge?1.15:.55,l.strokeStyle=we===ge?"#fff2d6ba":"#36160838",l.stroke(Ce)}if(b.strand.visible){let we=b.strand.geometry,Ce=we.attributes.position.array;l.beginPath();for(let Re=0;Re<we.drawRange.count*3;Re+=6)l.moveTo(...S(X,Ce[Re],Ce[Re+1],Ce[Re+2])),l.lineTo(...S(X,Ce[Re+3],Ce[Re+4],Ce[Re+5]));l.strokeStyle="#fff4bf95",l.lineWidth=1,l.stroke()}}function L(b){b.root.updateMatrixWorld(!0);let F=[s.width,s.height,b.index,b.pal.join(),b.ready,b.narrow,b.lang,b.keys[1][1].userData.disabled,b.keys[2][1].userData.disabled].join("/");c!==F&&(A(b),c=F),m!==b.rows&&(m=b.rows,u.clear()),o.hidden=a.hidden=!1,l.clearRect(0,0,d,p),l.lineCap="round";let O=v(b.machine);for(let[$,ge]of f.entries()){let be=b.bank[$],_e=S(be.pivot,$<(f.length-1)/2?.302:-.302,-.16,.04),ve=S(be.collar);l.beginPath(),l.moveTo(..._e),l.bezierCurveTo(_e[0]+Math.sign(ve[0]-_e[0])*.1*O,_e[1]+.25*O,ve[0],ve[1]-.17*O,...ve),l.strokeStyle=b.colors[$],l.lineWidth=Math.max(1.5,.024*O),l.stroke(),be.glint.visible&&x(...S(be.glint),.026*O,"#ffdb91"),x(...ve,.05*O,b.slot===$?"#9effed":"#342021"),ge()}b.projection.visible&&(l.globalAlpha=b.projection.children[0].material.uniforms.power.value,_(...S(b.dock),v(b.dock)),l.globalAlpha=1),b.lamps.forEach(($,ge)=>x(...S($),O*.019,ge>b.p*2?"#281617":ge%3?"#ffdc8a":"#92ffec")),I(b),R(b);let k=b.head,[Z,Q]=S(k),X=v(k),J=S(b.trolley,0,.19,-.29);T(J,S(k,0,.21,0),X*.075,"#b69165"),T(J,S(k,0,.21,0),X*.035,"#ffedce"),x(...J,.08*O,"#c84a1b"),l.save(),l.clip(g);let fe=S(b.machine,0,.52,-.17),he=S(k,0,.44,0);if(l.beginPath(),l.moveTo(...fe),l.bezierCurveTo(fe[0],fe[1]+.14*O,he[0]+.15*O,he[1]-.23*O,...he),l.lineWidth=.049*O,l.strokeStyle="#291d1a",l.stroke(),l.lineWidth=.017*O,l.strokeStyle=b.colors[b.slot],l.stroke(),h(...S(k,0,.23,0),X),x(Z,Q,X*.018,"#ffde93"),l.restore(),b.p>2.76){let $=rn.smoothstep(b.p,2.76,3.15),ge=l.createLinearGradient(0,0,0,S(b.keys[0][1])[1]);ge.addColorStop(0,"rgba(13,5,2,0)"),ge.addColorStop(.28,"rgba(13,5,2,"+$*.67+")"),ge.addColorStop(.81,"rgba(13,5,2,"+$*.7+")"),ge.addColorStop(.99,"rgba(13,5,2,0)"),l.fillStyle=ge,l.fillRect(0,0,d,p)}P(b);for(let[,$,ge]of b.keys)if(!$.userData.disabled&&$.position.z<.105){let[be,_e]=S($,0,0,.06);l.fillStyle="#41231269",l.fillRect(be-ge*O,_e-.1*O,ge*2*O,.2*O)}}function q(){o.hidden=a.hidden=!0}return{paint:L,hide:q,clear(){q(),c=null,u.clear(),o.width=a.width=1,h=f=null}}}var Ld=i=>"paths/"+(i==="back"?"back":String(i+1).padStart(2,"0"))+".bin";function Dd(i){let e=new DataView(i),t=[];for(let n=0;n<e.byteLength;){let s=e.getUint8(n++),r=[],o=0,a;for(let l=0;l<s;l++)for(let c=0;c<=(l?32:64);c++){let h=e.getInt16(n,!0)*.01,f=e.getInt16(n+2,!0)*.01;n+=4,a&&(o+=Math.hypot(h-a.x,f-a.y)*(c?1:.6)),a={x:h,y:f,d:o,travel:!c},r.push(a)}t.push({total:o,lines:r})}return t}function yc(i,e){let{lines:t,total:n}=i,s=n*e,r=Math.max(1,t.findIndex(c=>c.d>=s)),o=t[r-1],a=t[r],l=(s-o.d)/(a.d-o.d||1);return{x:o.x+(a.x-o.x)*l,y:o.y+(a.y-o.y)*l,n:r,travel:a.travel}}var nu=new Map;function ro(i){return nu.has(i)||nu.set(i,fetch(Ld(i)).then(e=>e.arrayBuffer()).then(Dd)),nu.get(i)}function Mc(i){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");t.fillStyle=i?"#393330":"#3c302a",t.fillRect(0,0,512,512);let n=19;function s(){return n=n*16807%2147483647,n/2147483647}for(let o=0;o<28e3;o++)t.fillStyle=s()>.5?"#ffdbaf30":"#140a0260",t.fillRect(s()*512,s()*512,i?1.8:12,1);if(i){for(let o=16;o<512;o+=24)t.fillStyle=o%120===16?"#fdd49c87":"#ebdfac38",t.fillRect(o,16,1,480),t.fillRect(16,o,480,1);t.strokeStyle="#e7be89",t.lineWidth=4,t.strokeRect(8,8,496,496),t.fillStyle="#f2c478",t.font="900 17px monospace",t.fillText("SA \xB7 01   ///   PEI",26,486)}else{t.fillStyle="#ef6623",t.fillRect(0,0,512,102),t.fillStyle="#ffeca9",t.font="900 67px monospace",t.fillText("SA   0.4",70,77);for(let o=0;o<5;o++)t.fillStyle="#100a07",t.fillRect(65,173+59*o,384,31)}let r=new Oi(e);return r.colorSpace=Jt,r.anisotropy=4,new en({map:r,metalness:.36,roughness:.52})}function Nd({bed:i,head:e,gantry:t,carriage:n,box:s,mesh:r,disk:o,brass:a,silver:l,dark:c,candy:h,group:f,wake:d}){let p=Mc(!0),g=Mc(!1);r(i,new Tn(1.5,1.13),p,0,.001,0).rotation.x=-Math.PI/2;for(let R of[-1,1]){s(n,c,.114,1.19,.09,.012,.807*R,.017,-.136),s(n,h,.14,.115,.13,.018,.807*R,.623,-.106),s(t,a,.111,.133,.152,.01,.805*R,.111,-.082),s(t,c,.109,.065,.158,.01,.805*R,.113,-.075),o(t,l,.019,.012,.805*R,.114,.011);for(let L of[-1,1])s(i,a,.092,.03,.08,.006,.645*R,.008,.536*L),r(i,new On(.024,.024,.028,12),l,.645*R,.03,.536*L)}s(t,c,1.6,.087,.04,.005,0,.115,-.117),s(t,a,1.63,.012,.014,.003,0,.067,-.084),r(e,new Tn(.186,.146),g,0,.157,.231),o(e,c,.068,.021,0,.147,.244),o(e,a,.056,.024,0,.147,.248);let _=f(e,0,.147,.263);for(let R=0;R<6;R++){let L=Math.PI*R/3;s(_,c,.031,.044,.004,.002,.033*Math.sin(L),.033*Math.cos(L),0).rotation.z=.4-L}o(e,l,.016,.014,0,.147,.267);let m=new Ft,u=new Float32Array(1248),y=new Qt(u,3).setUsage(oa);m.setAttribute("position",y);let S=new ir(m,new Ls({color:16762214}));S.frustumCulled=!1,i.add(S);let v,C,A=-1,x=0;function T(R){R!==C&&(C=R,v=null,A=-1,S.visible=!1,ro(R).then(L=>{C===R&&(v=L,d())}).catch(console.error))}let P=new W;function I(R,L,q,b,F,O,k,Z){let Q=v?.[b-1];F!==A&&(A=F,x=k);let X=k-x,J=Z?rn.smoothstep(X,100,2650):0,fe=(F*5+J)%1,he=Q?yc(Q,fe):{x:0,y:0,n:0,travel:!0},$=R.scale.x,ge=(he.x+L.position.x)*$,be=-(he.y+L.position.y)*$,_e=(q-L.geometry.boundingBox.min.z)*$;if(P.set(ge,_e+.03+(he.travel?.026:0),be).applyQuaternion(i.quaternion).add(i.position),e.position.set(P.x,0,P.z-.15),t.position.y=P.y,_.rotation.z=F*180+J*48,S.visible=!!Q,!Q)return;S.material.color.set(O).multiplyScalar(1.7);let ve=0,Ne=we=>y.setXYZ(ve++,(we.x+L.position.x)*$,_e+.004,-(we.y+L.position.y)*$);for(let we=1;we<=he.n;we++)Q.lines[we].travel||(Ne(Q.lines[we-1]),Ne(we===he.n?he:Q.lines[we]));return y.needsUpdate=!0,m.setDrawRange(0,ve),Z&&X<2650}return{load:T,move:I}}function Sc(i,e,t,n){let s=[e,...i.levels,t],r=Math.ceil((Math.round(t*100)-Math.round(e*100)-18)/8)+1,o=s.length-1,a=Math.max(0,Math.min(1,n))*o,l=Math.min(o-1,Math.floor(a)),c=a-l,h=l?i.after[l-1]+1:1,f=i.after[l]??r;return{band:l,elevation:s[l]+(s[l+1]-s[l])*c,layer:Math.min(f,h+Math.floor(c*(f-h+1)))}}function Ud(i){let e=[],t=new Map,n=i.map(s=>{let r=s.toUpperCase();return t.has(r)||(e.push(r),t.set(r,e.length)),t.get(r)});return{colors:e,steps:n}}function vs(i){let e=Ud(i);return{...e,changes:e.steps.flatMap((t,n)=>t===e.steps[n-1]?[]:[{slot:t,i:n,reused:e.steps.indexOf(t)<n}])}}var{smoothstep:Rn,lerp:Hi,clamp:oo}=rn,Pn=Math.PI,ss=(i,e=.22,t=.26)=>new en({color:i,metalness:e,roughness:t}),ru=i=>new Mn({color:i}),Ci=ss(14786119,.86),ys=ss(16773074,.93,.18),Ri=ss(2233881,.38),Fd=ss(16772547),iu=ss(13381899,.32),Od=ru(16764535);function zd(i,e,t=0,n=0,s=0){return i.add(e),e.position.set(t,n,s),e}var on=(i,...e)=>zd(i,new $t,...e),yi=(i,e,t,...n)=>zd(i,new _t(e,t),...n),tn=(i,e,t,n,s,r,...o)=>yi(i,new ts(t,n,s,1,r),e,...o);function qs(i,e,t,n,...s){let r=yi(i,new On(t,t,n,36),e,...s);return r.rotation.x=Pn/2,r}function su(i,e,t="#381c12",n=.78){i.userData.value!==e+t&&(i.userData.value=e+t,i.paint((s,r,o)=>{s.fillStyle=t,s.textAlign="center",s.textBaseline="middle",s.font="900 "+o*n+"px Arial",s.fillText(e,r/2,o*.54,r*.96)}))}function ao(i,e,t,n,s,r){return Ei(i,e,t,n,s,r,()=>{},512)}function lo(i){let e=on(i),t=ss(16738626,.08,.38),n=[];for(let s=0;s<=17;s++)n.push(new Ve(.38,s*.033-.29),new Ve(.394,s*.033-.274));yi(e,new Ki(n,32),t);for(let s of[-1,1]){let r=[[.09,.23],[.43,.26],[.47,.29],[.47,.34],[.445,.36],[.34,.36],[.31,.325],[.18,.325],[.17,.38],[.09,.38],[.09,.23]],o=new Ki(r.map(([a,l])=>new Ve(a,l*s)),32);yi(e,o,Ri),yi(e,new Kn(.441,.015,5,32),Ci,0,.355*s).rotation.x=Pn/2,yi(e,new Kn(.247,.063,6,32),t,0,.323*s).rotation.x=Pn/2,yi(e,new Kn(.135,.032,6,24),ys,0,.375*s).rotation.x=Pn/2}return e.rotation.x=.56,e.rotation.z=-.19,e.thread=t,e}Ri.side=ti;async function Bd(i="back.bin"){let e=await fetch(i).then(s=>s.arrayBuffer()),t=new Uint32Array(e,0,1)[0],n=new Ft;return n.setAttribute("position",new Qt(Float32Array.from(new Int16Array(e,4,t*3),s=>s/100),3)),n.setIndex(new Qt(new Uint16Array(e,4+6*t),1)),n.computeVertexNormals(),n}function kd(i,e,t){let{t:n,colors:s,frames:r,initial:o,inks:a,band:l,fmt:c,name:h,caption:f}=e,d=on(i.body,0,.24,.86),p=on(i.body,-.74,-1.59,.68),g=on(i.body,.36,-1.59,.68),_=on(i.body,0,1.33,.57);tn(_,Ci,1.72,.266,.05,.025);let m=tn(_,Ri,1.68,.24,.055,.027,0,0,.01),u=ao(_,1.56,.196,0,0,.042);_.children.slice(0,2).forEach(Se=>Se.visible=!1),u.paint((Se,Je,vt)=>{Se.fillStyle="#fff1c8",Se.textBaseline="middle",Se.textAlign="center",Se.shadowColor="#ff7014",Se.shadowBlur=vt*.18,Se.font="italic 900 "+vt*.9+"px Arial",Se.fillText("SPACE AGE",Je*.5,vt*.54,Je*.94)});for(let Se of[-.794,.794])qs(_,ys,.021,.018,Se,0,.04);tn(g,Ci,1.28,.24,.105,.05),tn(g,Ri,1.23,.205,.107,.046,0,0,.008);let y=ao(g,1.11,.145,0,0,.07),S=on(g,-.25,0,.066),v=ao(S,.69,.138,0,0,.01);tn(S,Ci,.015,.17,.013,.006,.356,0,.007);let C=on(g,.36,0,.072),A=tn(C,ss(16416815,.29),.475,.193,.081,.03),x=ao(C,.414,.132,0,0,.046),T=-1e3,P=lo(d),I=-1,R=0,L=null;tn(p,Ci,.8,.24,.105,.05),tn(p,Ri,.75,.2,.109,.045,0,0,.008);let q=on(p,-.24,0,.056);qs(q,ys,.102,.07),qs(q,iu,.082,.12,0,0,.049);let b=ao(p,.49,.137,.095,0,.07),F=on(g,0,-.07,.03),O=tn(F,Fd,1.13,.38,.012,.006,0,-.19),k=ao(F,.98,.17,0,-.165,.009);for(let Se=0;Se<19;Se++)tn(F,Ri,.027,.009,.005,.001,(Se-9)*.056,-.32,.01);let Z=on(d),Q=on(Z,0,-.635,.15),X=on(d),J=on(Z,0,-.354,.15),fe=Array.from({length:4},()=>lo(J)),he=[];for(let[Se,Je]of[[-.635,1.94],[-.22,1.61],[-.354,1.61]]){let vt=on(Z);he.push(vt),tn(vt,Ci,Je,.37,.105,.05,0,Se,-.044),tn(vt,Ri,Je-.025,.34,.12,.055,0,Se,-.036),tn(vt,ys,Je-.1,.022,.022,.009,0,Se,.046)}he[2].visible=!1;let $=Array.from({length:4},()=>lo(X)),ge=Array.from({length:8},()=>lo(Q)),be=on(Q,-.782,0,.135);qs(be,Ci,.17,.052),qs(be,Ri,.148,.067);for(let Se of[0,Pn/2])tn(be,Od,.159,.036,.022,.011,0,0,.044).rotation.z=Se;be.visible=!0;let _e=ru(16774077),ve=$.map(Se=>{let Je=on(Se,0,.39,0);return yi(Je,new Kn(.144,.023,8,36),_e).rotation.x=Pn/2,yi(Je,new Kn(.425,.012,6,40),_e,0,-.032,0).rotation.x=Pn/2,Je}),Ne=[0,0,0,0],we=on(d),Ce=ss(16777215),Re=tn(we,Ce,.018,1,.019,.008),We=on(d);for(let Se of[-.81,.81])tn(We,Ci,.05,1.32,.04,.02,Se,.04,-.086),tn(We,ys,.025,1.32,.036,.01,Se,.04,-.062);let ne=on(We);ne.position.y=-.222,ne.rotation.x=Pn/2-1.12,tn(ne,Ci,1.54,.072,1.16,.03,0,-.062,0),tn(ne,Ri,1.51,.026,1.13,.012,0,-.013,0);let Te=on(We);tn(Te,ys,1.71,.048,.047,.02,0,.12,-.082);let Me=on(Te);tn(Me,Ri,.27,.21,.34,.044,0,.14),tn(Me,iu,.235,.17,.125,.036,0,.14,.162);for(let Se=-1;Se<=1;Se++)tn(Me,Ci,.13,.012,.009,.004,0,.14+.033*Se,.229);yi(Me,new On(.065,.014,.073,18),Ci,0,.02,.15);let Oe=qs(Me,Od,.018,.022,0,-.018,.15),Le=Nd({bed:ne,head:Me,gantry:Te,carriage:We,box:tn,mesh:yi,disk:qs,brass:Ci,silver:ys,dark:Ri,candy:iu,group:on,wake:t}),je=tn(Te,ys,.052,.038,1,.006),qe=ru(16495719),Qe=on(d);for(let Se=0;Se<28;Se++){let Je=(Se-13.5)*.16,vt=tn(Qe,qe,.077,.024,.022,.009,.853*Math.sin(Je),.853*Math.cos(Je),-.12);vt.rotation.z=-Je}let nt=on(d),Ke=on(d),V=[[36,0],[-36,18],[-36,-18]].map(([Se,Je])=>qs(nt,ys,3,3,Se,Je,-7)),ft=tn(Ke,Fd,86,54,.29,.1),me=Bd().then(Se=>(yi(nt,Se,ss(12110019,.31,.34),0,0,-8.5),t(),Se)),Ae,pe,He=0,ae=0,Ue=0,E=0,M=-1e6,z=0,Y,ue,ye,D,U,H,oe="",N=0,le=[],ee=-1e3,Ee=!0,B=()=>[];function j(Se,Je){Le.load(Se),Ae&&d.remove(Ae),L=null,I=-1,Ae=Je,pe=Se,H=Je.scale.x,U=r[Se].loading==="left",[ye,ue]=Je.children,Y=ue.position.clone(),D=ye.geometry.boundingBox,Ae.visible=!0,d.add(Ae),Ue=E=Math.max(0,a().indexOf(s(Se)[l()])),ae=He=0,oe="",M=-1e6}function re(Se,Je,vt){let nn=n("Previous","Anterior","Anterior"),Mt=n("Next","Siguiente","Seg\xFCent"),Ot=[e.hasPhoto(),e.lang(),Se,Je,l(),o(),s(o()),a(),e.personal()].join("/");if(oe!==Ot){oe=Ot;let Kt=!Se&&Je===1,sn=n("Download","Descargar","Baixa");le=Kt?[null,nn,null,Mt,n("Jukebox","Rocola","Tocadiscs"),sn]:[null,nn,n("Filaments","Filamentos","Filaments"),Mt,n("Print","Imprimir","Imprimeix"),sn],is(i.keys[2].legend,"color"),is(i.keys[2].back,"color","#fff3ca"),is(i.keys[4].back,"printer"),is(i.keys[4].legend,"printer"),is(i.keys[5].legend,"download");let un=document.querySelector("#access");un.replaceChildren();let _n=(Ut,mt)=>{let K=document.createElement("button");K.textContent=mt,K.onclick=()=>e.action(Ut),un.append(K)};le.forEach((Ut,mt)=>{Ut&&_n(mt,Ut)}),_n(9,n("Choose photo","Elige una foto","Tria una foto")),e.hasPhoto()&&_n(90,n("Restore sample photo","Recuperar foto original","Recupera la foto original")),Kt&&vs(s(o())).colors.forEach((Ut,mt)=>_n(30+mt,h(Ut))),!Se&&Je===0&&(vs(s(pe)).colors.forEach((Ut,mt)=>_n(10+mt,n("Spool ","Bobina ","Bobina ")+(mt+1)+" "+h(Ut))),s(pe).forEach((Ut,mt)=>_n(30+mt,n("Band ","Franja ","Franja ")+(mt+1)+" "+h(Ut))),e.personal().slice(0,4).forEach((Ut,mt)=>_n(130+mt,h(Ut))),a().forEach((Ut,mt)=>_n(100+mt,h(Ut))))}}function Ie(){d.visible=F.visible=!1,p.visible=g.visible=_.visible=!0,b.visible=x.visible=!0,i.heightLimit.value=999,i.name.visible=i.note.visible=!0,re(!0,-1),i.note.visible=p.visible=g.visible=!1,su(i.note,n("TAP TO MAKE","TOCA PARA CREAR","TOCA PER CREAR"),"#ffda9c")}function de(){let Se=B();return Ee&&($.forEach((Je,vt)=>{Je.visible&&Se.push([10+vt,Je,.18,.17])}),fe.forEach((Je,vt)=>{Z.visible&&Je.visible&&Se.push([130+vt,Je,.158,.15])}),ge.forEach(Je=>{Z.visible&&Je.visible&&Se.push([100+Je.userData.ink,Je,.185,.19])})),Se}function Be(Se){let Je=s(pe),vt=a();if(I=-1,Se>=100){let Mt=Se>=130?e.personal()[Se-130]:vt[Se-100];if(!Mt)return;Je[l()]!==Mt?e.change(Mt):Fe();return}else{let Mt=Se>=30?Se-30:vs(Je).steps.indexOf(Se-9);Mt>=0&&e.setBand(Mt,Se<30)}Fe()}function ke(Se){L=Se,i.recolor(pe,L),t()}function Fe(){L=null,I=-1,st(),i.recolor(pe,s(pe)),E=Ue=Math.max(0,a().indexOf(s(pe)[l()])),t()}function st(){M<0||(i.advance(1),i.recolor(pe,s(pe)),i.tint(0),M=-1e6)}function Pt(Se){N=Se,M>=0&&(Se-M>=630?st():i.advance(oo((Se-M)/630,0,1)))}let Zt=on(d),qn;function hn(){return qn??=Promise.all([0,1,2,3].map(Se=>Bd("cast"+Se+".bin"))).then(Se=>{Se.forEach((Je,vt)=>yi(Zt,Je,ss([4631203,15971160,14772009,16772294][vt])).scale.setScalar(.0114))})}function Nt(Se,Je,vt,nn,Mt){p.visible=g.visible=!1,Zt.visible=!1,d.visible=!0,i.disc.visible=!1,i.glass.material.opacity=.29;let Ot=r[pe],Kt=Mt?.inks||s(pe),sn=vs(Kt),un=a(),_n=(sn.steps[l()]||1)-1,Ut=!1,mt=Se<.57?0:1;if(Ee=mt===0,Mt?.inks){let Ye=un.indexOf(Kt[l()]);Ye>=0&&(Ue+=Ye-Ue-Math.round((Ye-Ue)/un.length)*un.length)}re(!1,mt,Mt);let K=vt?1:1-Math.exp(-15*Je);E=Math.abs(Ue-E)<.002?Ue:Hi(E,Ue,K),He=Math.abs(He-ae)<.001?ae:Hi(He,ae,K);let xe=vt?0:Math.sin(Pn*oo((N-M)/630,0,1));if(Se>=1&&(!Mt||Mt.page==="files")){if(!Mt&&Se>=2.92){let Ye=Se<4?Math.min(3,Math.floor((Se-3.43)/.255)+1):3,it=Se<4?n("Seat the magnets","Encaja los imanes","Encaixa els imants")+" \xB7 "+Math.max(0,Ye)+" / 3":Se<5?n("Join the halves","Une las piezas","Uneix les peces"):Se<6?n("Slide in the photo","Inserta la foto","Insereix la foto"):n("Ready","Listo","A punt");f(Ot.title,it,e.side(Ot))}return M>=0}let De=Ut?1:1-nn*(1-Rn(Se,.04,.77)),Xe=Rn(Se,.38,.97)*(1-Rn(Se,2,2.74)),w=oo(Se-1,0,1),G=Rn(Se,2.05,3),se=Rn(Se,4,5),te=Rn(Se,5,6),ie=Rn(Se,6,7)*nn,ze=G*(1-se),Pe=2.89*ze+.34*Math.sin(Pn*se),ce=1-.23*(G-te)-.06*ie,Ge=D.getSize(new W),{band:Ze,elevation:ht,layer:ct}=Sc(Ot,D.min.z,D.max.z,w),$e=sn.steps[Ze]-1;i.heightLimit.value=Se<.73||Se>=2?999:w===0?-999:ht;let St=1-Rn(Se,.22,.71),Bt=e.personal(),dt=!!Bt?.length&&Ee&&!Ut;he[2].visible=dt,he[0].position.y=dt?-.065:0,he[1].position.y=dt?.245:0,Q.position.y=dt?-.7:-.635,fe.forEach((Ye,it)=>{Ye.visible=dt&&it<Bt.length,Ye.visible&&(Ye.position.x=(it-(Math.min(4,Bt.length)-1)/2)*.38,Ye.thread.color.set(Bt[it]),Ye.scale.setScalar(I===30+it?.332:.292),Ye.rotation.x=.43)});let wt=Hi(dt?.432:.547,ce,De)-.25*Xe+.33*ze,kt=(U?.255:0)*(se-te),tt=(U?0:.19)*(se-te);if(Ae.scale.setScalar(H*wt),Ae.position.set(kt,(dt?.545:.37)*(1-De)+tt+Xe*(-.21+Ge.z*H*.34),.26*G+.075*ie),Ae.rotation.set(-.055-1.065*Xe-.17*Math.sin(Pn*se),He*(1-Xe)+Pe,.028*Math.sin(Pn*te)),Xe>.001){let Ye=Ge.z*H*.375;Ae.position.y=Hi(Ae.position.y,ne.position.y+Ye*Math.sin(1.12),Xe),Ae.position.z=Hi(Ae.position.z,.02+Ye*Math.cos(1.12),Xe)}ye.visible=Se<.74||Se>4.01,ye.scale.setScalar(1),ye.position.y=-D.getCenter(new W).y+(Se>4?3.3*(1-Rn(Se,4.01,4.41))/H:0),ye.position.z=-D.getCenter(new W).z+Math.sin(Pn*se)*.22/H,ue.visible=Se<.44||Se>=5,ue.position.copy(Y);let zt=(1-te)*64;Se>=5&&(U?ue.position.x-=zt:ue.position.y-=zt);let yt=(Ye,it)=>{Ye.scale.copy(Ae.scale),Ye.quaternion.copy(Ae.quaternion),Ye.position.copy(it).multiply(Ae.scale).applyQuaternion(Ae.quaternion).add(Ae.position),U||Ye.rotateZ(Pn/2)};yt(Ke,ue.position),ft.position.x=r[pe].wideRight?8:-8,ft.position.z=-.28,Ke.visible=Se>=5;let yn=.42*Math.sin(Pn*se);nt.children[3]&&nt.children[3].material.color.set(Kt[0]),yt(nt,Y),nt.translateX((r[pe].wideRight?8:-8)*Ae.scale.x),nt.translateZ(-yn),nt.visible=Se>=3.05,V.forEach((Ye,it)=>{let gt=Rn(Se,3+it*.255,3.43+it*.255);Ye.visible=Se>=3;let bt=1-Rn(Se,3,3.16+it*.12);Ye.position.z=-7-22*(1-gt),Ye.position.y=(it===0?0:it===1?18:-18)+bt*(it===2?-96:96),Ye.rotation.y=.42*(1-gt)+bt*1.5}),Z.visible=!Ut&&St>.01&&nn>.025,Z.position.y=-.37*De,Z.scale.y=Math.max(.01,St*nn),Z.position.z=.04-.24*De;let Xt=Ee?_n:$e;if(X.visible=!Ut&&Se<2.54&&nn>.025,X.position.y=Hi(dt?.035:-.2,.568,De),X.scale.setScalar((dt?.86:1)*nn*(1-.32*De)*(1-.99*Rn(Se,2,2.54))),$.forEach((Ye,it)=>{if(Ye.visible=it<sn.colors.length,!Ye.visible)return;Ye.thread.color.set(L&&it===_n?L[l()]:sn.colors[it]);let gt=+(it===Xt);Ne[it]=vt||Math.abs(Ne[it]-gt)<.003?gt:Hi(Ne[it],gt,1-Math.exp(-20*Je));let bt=Ne[it];ve[it].visible=!!gt,Ye.rotation.z=Hi(-.21,-.035,bt),Ye.rotation.x=Hi(.49,.69,bt),Ye.position.set((it-(sn.colors.length-1)/2)*.38,-.018+.093*bt,.075+.164*bt),Ye.scale.setScalar((.299+.074*bt)*(1-(it===z?.42*xe:0))),Ye.rotation.y=w*27+(it===Xt?xe*5:0)}),P.visible=xe>.001&&Ee,P.visible){let Ye=Rn(N-M,0,630);P.scale.setScalar(.34*xe),P.position.set(Hi(R,$[_n].position.x,Ye),Hi(-.635,-.18,Ye),.21+xe*.31),P.rotation.y=Pn*Ye*2}ge.forEach((Ye,it)=>{let gt=Math.round(E)+it-3,bt=gt-E,An=(gt%un.length+un.length)%un.length;Ye.visible=bt>-.56&&bt<3.57,Ye.userData.ink=An,Ye.thread.color.set(un[An]),Ye.position.set(-.387+bt*.392,0,.093),Ye.scale.setScalar((dt?.88:1)*(An===I?.395:.341)*(Rn(bt,-.56,-.06)*(1-Rn(bt,3.03,3.57)))),Ye.rotation.y=E*1.35+it}),We.visible=!1,We.scale.setScalar(Math.max(.001,Xe)),We.position.z=.02*Xe;let oi=!1;if(We.visible&&(oi=Le.move(Ae,ye,ht,ct,w,sn.colors[$e],N,!vt&&Se>1&&Se<2&&Mt?.amount!==1),je.position.set(Me.position.x,.12,(Me.position.z-.08)/2),je.scale.z=Math.abs(Me.position.z+.08)+.04,Oe.material.color.set(sn.colors[$e])),we.visible=!1,we.visible){let Ye=new W($[$e].position.x*X.scale.x,X.position.y,.09),it=new W(Me.position.x,Te.position.y+.232,Me.position.z+.062);Re.position.copy(Ye).lerp(it,.5),Re.scale.y=Ye.distanceTo(it),Re.quaternion.setFromUnitVectors(new W(0,1,0),it.sub(Ye).normalize()),Ce.color.set(sn.colors[$e])}Qe.visible=!Ee,Qe.children.forEach((Ye,it)=>Ye.material=it<=Se*27/7?qe:Ri),q.rotation.x=1.27*Math.sin(Pn*oo((N-ee)/320,0,1)),q.position.y=-q.rotation.x*.046;let fn=vt?0:Math.sin(Pn*oo((N-T)/380,0,1));C.position.z=.072-.039*fn,A.material.emissive.setRGB(.6*fn,.34*fn,.06*fn),F.visible=ie>.02,F.scale.y=Math.max(.001,ie),F.rotation.x=-.17-.25*(1-ie),i.name.visible=i.note.visible=!0;let ai=n("Ticket ready","Ficha lista","Fitxa a punt"),rt;if(Ee?rt=[n("Choose your colors","Elige los colores","Tria els colors"),n("Tap a reel, then a color below. Press the printer to print.","Toca una bobina y un color abajo. Pulsa la impresora para imprimir.","Toca una bobina i un color a baix. Prem la impressora per imprimir."),h(Kt[l()]||Kt[0]),n("BAND","FRANJA","FRANJA")+" "+(l()+1)+" / "+Kt.length]:Se<=1?rt=[n("Load the printer","Prepara la impresora","Prepara la impressora"),n("Scroll to print. Reverse to unwind.","Desliza para imprimir o retroceder.","Llisca per imprimir o retrocedir."),"PLA  \xB7  \xD8 "+c(.4)+" mm",e.dim(Ot)]:Se<2.35?rt=[n("Print the front","Imprime el frente","Imprimeix el frontal"),n("First layer 0.18 mm, then 0.08 mm.","Primera capa de 0,18 mm, luego 0,08 mm.","Primera capa de 0,18 mm, despr\xE9s 0,08 mm."),n("LAYER ","CAPA ","CAPA ")+ct+"  \xB7  "+h(Kt[Ze]),e.spools(sn.colors.length)]:Se<3.02?rt=[n("Print the back","Imprime el dorso","Imprimeix el dors"),n("Opaque PLA, no supports. Scroll to fit the magnets.","PLA opaco, sin soportes. Desliza para encajar los imanes.","PLA opac, sense suports. Llisca per encaixar els imants."),n("SHARED BACK","DORSO COM\xDAN","DORS COM\xDA"),"15%  \xB7  GYROID"]:Se<=4?rt=[n("Seat the magnets","Encaja los imanes","Encaixa els imants"),n("Glue three 6 \xD7 3 mm discs into the pockets. Let them cure.","Pega tres discos de 6 \xD7 3 mm. Deja secar.","Enganxa tres discs de 6 \xD7 3 mm. Deixa assecar."),"\xD8 6 \xD7 3 mm",V.filter(Ye=>Ye.position.z>=-7.01).length+" / 3"]:Se<5?rt=[n("Join the halves","Une las piezas","Uneix les peces"),n("Dry-fit first. Keep glue out of the photo slot and springs.","Prueba primero. Evita poner cola en la ranura y los muelles.","Prova primer. Evita posar cola a la ranura i les molles."),n("DRY FIT","PRUEBA","PROVA"),n("NO PHOTO","SIN FOTO","SENSE FOTO")]:Se<6.48?rt=[n("Slide in your photo","Inserta la foto","Insereix la foto"),n("Once cured, slide the untrimmed print in ","Cuando seque, inserta la foto sin cortar ","Quan sigui sec, insereix la foto sense retallar ")+e.side(Ot)+".","INSTAX MINI","86 \xD7 54 mm"]:rt=[Ot.title,n("Press Download.","Pulsa Descargar.","Prem Baixa."),ai,e.spools(sn.colors.length)],Mt){let{page:Ye,stage:it,turn:gt}=Mt;p.visible=g.visible=!1;let bt=Ye==="about";Ye==="palette"&&(Z.visible=!1,Ae.scale.setScalar(H*.81),Ae.position.y=.18,X.position.y=-.52,rt[2]=Mt.theme||h(Kt[l()]||Kt[0]),rt[3]=Mt.whole?n("ALL 15","LOS 15","TOTS 15"):e.spools(sn.colors.length)),(bt||Ye==="files"&&Se===6)&&(bt&&(Ae.position.z-=.46*(1-Mt.arrive),Ae.rotation.z+=.045*Math.sin(Mt.arrive*Pn)),Ae.rotation.y=gt,Ae.rotation.x=-.09,nt.visible=Ke.visible=Qe.visible=!1,rt[2]=Ot.title,rt[3]=e.dim(Ot)),Ye==="casting"?(Zt.visible=!0,Ae.visible=nt.visible=Ke.visible=Qe.visible=!1,Zt.rotation.set(-.56,.6*gt-.3,.04),Zt.children.forEach((vn,li)=>{vn.visible=li===it||li===1&&it>=2,vn.rotation.y=li===2?.56*(1-gt):0,vn.position.z=li===2?.115+.39*(1-gt):li===1&&it===3?.14+.28*gt:0,vn.scale.z=li===1&&it===1?.0114*(.1+.9*gt):.0114}),rt[2]=n("CASTING","MOLDEO","MOTLLE"),rt[3]="0"+(it+1)+" / 04"):Ae.visible=!0}return su(i.name,rt[2].toUpperCase(),"#ffe6b4",.85),su(i.note,rt[3].toUpperCase(),"#ffc884",.93),Mt||(i.name.visible=i.note.visible=!1),!Mt&&Se<.77&&f(Ot.title,Ee?rt[2]:rt[0],rt[1]),$.some((Ye,it)=>Ye.visible&&Ne[it]!==+(it===Xt))||oi||E!==Ue||He!==ae||M>=0||N-ee<330||N-T<390}function Wt(Se){let Je=Rn(Se,0,.76);Ae.scale.multiplyScalar(1-Je),Ae.position.z+=.09*Math.sin(Math.PI*Je),Ae.rotation.z-=.055*Math.sin(Math.PI*Je),Ae.visible=Je<1,Z.position.y-=Rn(Se,.15,1)*.52,Z.scale.y=1-Rn(Se,.15,1),X.scale.multiplyScalar(1-Rn(Se,.15,1)),Se===1&&(d.visible=!1)}return{get addKey(){return Ee&&d.visible&&Z.visible?be:null},releaseFrame:Wt,get exhibit(){return Ae},get backTarget(){return nt.children[3]},previewInk:ke,refreshInks:Fe,dispense(){T=performance.now()},loadCasting:hn,endRead(){oe="",Zt.visible=!1,Ae&&(Ae.visible=!0),p.visible=g.visible=!1},set:j,update:Nt,gallery:Ie,hitList:de,targets:B,choose:Be,before:Pt,finishChange:st,backing:me,hover(Se){Se!==I&&(I=Se,t())},pull(){ee=performance.now(),t()},nudge(Se){He=Se,ae=0,t()},turn(Se){ae=oo(Se,-1.1,1.1),t()},get angle(){return ae},spin(Se){Ue=Se,t()},get choice(){return Ue},get drawer(){return Ee}}}var ou=new Map;function pa(i=""){let e=i?"?v=74":"";return ou.has(i)||ou.set(i,Promise.all([fetch(i+"housing.bin"+e).then(t=>{if(!t.ok)throw Error(t.status);return t.arrayBuffer()}),...["enamel","polish"].map(t=>new Bs().loadAsync(i+t+".webp"+e))]).then(([t,n,s])=>{let r=new DataView(t).getUint32(0,!0),o=new Ft,a=new nr(new Int16Array(t,4,r*8),8),l=new nr(new Uint16Array(t,4,r*8),8);o.setAttribute("position",new Ps(a,3,0)),o.setAttribute("normal",new Ps(a,3,3,!0)),o.setAttribute("uv",new Ps(l,2,6,!0)),o.setIndex(new Qt(new Uint16Array(t,4+r*16),1)),n.flipY=s.flipY=!1,n.colorSpace=Jt,n.anisotropy=4;let c=new en({map:n,roughnessMap:s,metalnessMap:s,metalness:.85,roughness:.86});return new _t(o,c)}).catch(()=>null)),ou.get(i)}var{smoothstep:Rt,lerp:Pi,clamp:au}=rn,dn=Math.PI,Yt=(...i)=>new W(...i),an=(i,...e)=>da(i,new $t,...e);function da(i,e,t=0,n=0,s=0){return i.add(e),e.position.set(t,n,s),e}var Ii=(i,e,t,...n)=>da(i,new _t(t,e),...n),Ht=(i,e,t,n,s,r,...o)=>Ii(i,e,new ts(t,n,s,2,r),...o),Qn=(i,e,t,n,...s)=>Ii(i,e,new On(t,t,n,32),...s),fa=(i,e,t,n,...s)=>Ii(i,e,new Kn(t,n,8,48),...s),Wi=(i,e=.26,t=.21)=>new en({color:i,metalness:e,roughness:t}),bc=i=>new Mn({color:i});function co(i){for(let e of new Set(i.children.map(t=>t.material).filter(Boolean))){let t=i.children.filter(s=>s.material===e&&!s.paint);if(t.length<2)continue;let n=t.map(s=>(s.updateMatrix(),i.remove(s),(s.geometry.index?s.geometry.toNonIndexed():s.geometry).applyMatrix4(s.matrix)));Ii(i,e,vc(n))}}function lu(i,e,t){let n=new Ds(Array.from({length:4},()=>Yt())),s=new rr(new Xr(Yt(),Yt(0,1,0)),24,e,7,!1),r=Ii(i,t,s);r.frustumCulled=!1;let{normal:o,position:a}=s.attributes,l=Yt(),c=(h,f,d,p)=>{n.points=[h,f,d,p],n.updateArcLengths();let g=n.computeFrenetFrames(24,!1);for(let _=0;_<=24;_++){n.getPointAt(_/24,l);for(let m=0;m<=7;m++){let u=m*dn*2/7,y=_*8+m,S=g.normals[_],v=g.binormals[_],C=-S.x*Math.cos(u)+v.x*Math.sin(u),A=-S.y*Math.cos(u)+v.y*Math.sin(u),x=-S.z*Math.cos(u)+v.z*Math.sin(u);o.setXYZ(y,C,A,x),a.setXYZ(y,l.x+C*e,l.y+A*e,l.z+x*e)}}o.needsUpdate=a.needsUpdate=!0};return c.pipe=r,c.curve=n,c}function Sv(i,e,t,n,s,r,o,a){return Ei(i,e,t,n,s,r,(l,c,h)=>{l.fillStyle=a,l.textBaseline="middle",l.textAlign="center",l.font="italic 900 "+h*.86+"px Arial",l.fillText(o,c/2,h*.54,c*.97)},384)}var wc=new WeakMap;function Gd(i,e,t){return wc.has(i)?wc.get(i)||i:(wc.set(i,null),fetch("motion/"+e+".idx").then(n=>{if(!n.ok)throw Error("Missing motion mesh");return n.arrayBuffer()}).then(n=>{let s=new Uint16Array(n);if(!s.length||s.length%3||s.some(o=>o>=i.attributes.position.count))return;let r=new Ft;for(let[o,a]of Object.entries(i.attributes))r.setAttribute(o,a);r.setIndex(new Qt(s,1)),r.boundingBox=i.boundingBox,wc.set(i,r),t()}).catch(()=>{}),i)}function Vd(){let i=Array.from({length:4},()=>new ot),e=new W,t=new mn({uniforms:{palette:{value:i},levels:{value:e}},vertexShader:`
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
   }`});return(n,s)=>(i.forEach((r,o)=>r.set(n[o]||n[0])),e.set(s[0]??1e3,s[1]??1e3,s[2]??1e3),t)}function cu(i,e,t,n,s,r){let{frames:o,t:a}=t,l=Wi(16771006,.21),c=Wi(15223319,.35),h=Wi(15246419,.82),f=Wi(16772307,.91,.17),d=Wi(2692886,.36),p=Wi(1052178,.16,.43),g=bc(16768138),_=bc(9633772),m=an(i,5.9,0,0),u=an(m),y=an(u),S=an(u),v=an(S),C=an(v);m.visible=!1;let A=-.407,x=Ei(u,4.4,3.8,0,-1.586,0,(z,Y,ue)=>{z.scale(Y,ue);let ye=z.createRadialGradient(.5,.5,.02,.5,.5,.49);ye.addColorStop(0,"#080403ec"),ye.addColorStop(.53,"#120605c2"),ye.addColorStop(1,"#13070100"),z.fillStyle=ye,z.fillRect(0,0,1,1)},512);x.rotation.x=-dn/2;for(let z of[-1,1]){let Y=da(u,x.clone(),z*1.24,-1.58,.85);Y.scale.set(.17,.18,1),Y.rotation.x=-dn/2}let T=!1,P,I=an(u);I.visible=!1,pa().then(z=>{z?(z.scale.set(1.72/12e3,2.55/12e3,2.08/12e3),da(u,z,0,-.32,0)):I.visible=!0,T=!0,s()}),Ht(I,p,2.81,.23,2.12,.11,0,-1.42,0),Ht(I,f,2.96,.17,2.24,.083,0,-1.31,0),Ht(I,c,2.92,.54,2.22,.23,0,-1.12,0),Ht(I,h,2.88,.08,2.17,.039,0,-.938,0),Ht(I,l,2.83,.15,2.1,.073,0,-.906,0),Ht(I,f,2.91,.37,.64,.18,0,.89,-.63),Ht(I,c,2.96,.385,.625,.185,0,.92,-.58),Ht(I,l,2.84,.26,.43,.128,0,.853,-.432),Ht(I,d,2.15,.182,.101,.05,0,.854,-.24),Sv(I,1.5,.128,0,.85,-.18,"ORBITAL   /   04","#ffeac3");for(let z of[-.91,.91])for(let Y=0;Y<3;Y++)Ht(I,_,.031,.08,.02,.009,z+Y*.056-.056,.85,-.18);Ht(I,g,2.26,.025,.075,.01,0,.717,-.37),co(I),da(u,new $o(16766364,1.3,2.4),0,.34,.47),Ht(y,g,1.89,.034,.059,.016,0,.53,.4);let R=an(u);Ht(R,d,2.39,.095,1.88,.042,0,A-.06,.04),Ii(R,Mc(!0),new Tn(2.34,1.84),0,A,.04).rotation.x=-dn/2;for(let z of[-1,1]){let Y=z*1.19;Ht(y,d,.17,1.14,.14,.055,Y,.034,-.43),Qn(y,f,.042,1.14,Y,.034,-.325),Qn(y,h,.021,1.14,Y-z*.079,.034,-.325),Ht(y,g,.021,1.03,.022,.01,Y+z*.08,.044,-.355),Ht(S,c,.22,.25,.34,.088,Y,.18,-.305),Ht(S,h,.19,.12,.19,.027,Y,.176,-.169);for(let ue of[-.75,.85])Qn(R,h,.052,.044,z*1.08,A+.013,ue),Qn(R,d,.027,.046,z*1.08,A+.016,ue)}for(let z of[.102,.253])Qn(S,f,.029,2.6,0,z,-.285).rotation.z=dn/2;Ht(S,d,2.53,.051,.037,.014,0,.177,-.29);let L=an(S);Ht(L,c,.32,.284,.25,.08,0,.186,-.294);let q=Ht(L,f,.114,.071,1,.026,0,.213,0);Ht(v,f,.37,.28,.337,.11,0,.262,0),Ht(v,c,.357,.255,.22,.09,0,.26,.091),fa(v,h,.104,.017,0,.267,.204),Qn(v,d,.095,.018,0,.267,.21).rotation.x=dn/2,C.position.set(0,.267,.227);for(let z=0;z<7;z++){let Y=z*2*dn/7;Ht(C,f,.028,.061,.012,.005,.051*Math.sin(Y),.051*Math.cos(Y),0).rotation.z=.38-Y}Qn(v,h,.029,.023,0,.267,.226).rotation.x=dn/2;for(let z=0;z<4;z++)Qn(v,z%2?d:h,.076,.017,0,.077+z*.018,0);Ii(v,h,new On(.067,.011,.073,18),0,.039,0);let b=bc(16766849);Qn(v,b,.017,.009,0,.005,0),Qn(v,h,.061,.085,0,.412,0);let F=lu(u,.027,d),O=lu(u,.012,b),k=Array.from({length:Math.max(...o.map(z=>z.palette.length))},()=>{let z=an(m),Y=lo(z);co(Y);let ue=an(m);Qn(ue,d,.086,.085),Qn(ue,h,.065,.075,0,.043,0);let ye=fa(ue,_,.078,.014,0,.035,0);ye.rotation.x=dn/2;let D=lu(m,.014,Y.thread),U=Ii(m,bc(16772521),new Yo(.026,10,7));return{pivot:z,roll:Y,feed:D,collar:ue,lamp:ye,glint:U}});Ht(y,f,2.09,.43,.143,.07,0,-.952,1.105),Ht(y,d,2.02,.376,.105,.05,0,-.951,1.147),co(y),co(v),co(C),co(S);let Z=[];for(let[z,Y]of[4,1,3,5].entries()){let ue=(z-1.5)*.54,ye=.481,D=an(u,ue,-.878,1.216);Ht(D,h,ye+.055,.313,.112,.05),Ht(D,d,ye+.023,.29,.125,.044,0,0,.023);let U=an(D),H=Wi(Y===4?16733975:Y===5?8576465:16767895,.16,.19);H.emissive.set(Y===4?7935488:3544580),Ht(U,H,ye,.249,.125,.048);let oe=Ei(U,.25,.165,0,0,.066,()=>{},192);is(oe,["jukebox","left","right","download"][z],Y===4?"#fff7de":"#301608"),Z.push([Y,U,.262,.213])}let Q=[];for(let z=0;z<15;z++){let Y=Qn(u,d,.019,.024,(z-7)*.118,-.746,1.182);Y.rotation.x=dn/2,Q.push(Y)}let X=new mn({transparent:!0,depthWrite:!1,blending:gi,uniforms:{power:{value:1}},vertexShader:`varying vec3 n;varying vec3 v;
   void main(){n=normalMatrix*normal;v=(modelViewMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*vec4(v,1.);}`,fragmentShader:`varying vec3 n;varying vec3 v;uniform float power;
   void main(){float rim=pow(1.-abs(dot(normalize(n),normalize(v))),2.);
   float line=smoothstep(.52,.97,sin(v.y*220.));
   gl_FragColor=vec4(.32,.94,1.,power*(.13+.38*line+.73*rim));}`}),J=an(m),fe=an(J),he=Vd(),$=Vd(),ge=an(m),be=an(ge),_e=an(be),ve=[];for(let[z,Y]of[[36,0],[-36,18],[-36,-18]]){let ue=an(_e,z,Y,0),ye=Wi(15134207,.88,.19);Qn(ue,ye,3,3).rotation.x=dn/2,fa(ue,f,2.58,.16,0,0,-1.44);let D=fa(_e,_,3.7,.24,z,Y,-.24);ve.push({x:z,y:Y,slug:ue,halo:D})}let Ne=Wi(16764520,.16,.17);Ne.emissive.set(10110475);let we=[];for(let z of[-29.78,29.78])for(let Y of[-18,18]){let ue=an(_e,Y-5,z,6.4);Ht(ue,Ne,10,1.05,.73,.32,5,0,.24);let ye=an(_e,Y-5,z,6.4);fa(ye,_,2.05,.19,0,0,.6);let D=Qn(ye,f,.6,3,0,0,2);D.rotation.x=dn/2;let U=Ii(ye,l,new On(2.2,.57,6,16),0,0,6.5);U.rotation.x=dn/2,we.push({trail:ue,tip:ye,x:Y})}let Ce=an(ge),Re=Ht(Ce,Wi(16774102,.01,.54),86,54,.32,.14),We=Yt(),ne=an(m),Te,Me,Oe,Le=[],je=an(u),qe=an(je),Qe=Wi(11127233,.18,.38),nt={value:8};Qe.onBeforeCompile=z=>{z.uniforms.ceiling=nt,z.vertexShader=`uniform float ceiling;
`+z.vertexShader.replace("#include <begin_vertex>","vec3 transformed=vec3(position.xy,min(ceiling,position.z));")};let Ke,V,ft,me,Ae,pe,He;n.then(z=>{z.computeBoundingBox(),Ke=Ii(qe,Qe,z),Ii(_e,Qe,z),s()}),r("back").then(z=>{He=z,s()}).catch(console.error);let ae=new Ft,Ue=new Qt(new Float32Array(1440),3).setUsage(oa);ae.setAttribute("position",Ue);let E=new ir(ae,new Ls);E.frustumCulled=!1,u.add(E);function M(z,Y,ue,ye,D,U=!1,H,oe=!1,N=0,le=Y){let ee=o[z],Ee=t.colors(z),B=vs(Ee);if(z!==ft){V&&qe.remove(V),ft=z;let ut=e.exhibit(z);V=ut.children[0],me=null,Oe&&Ce.remove(Oe),Oe=ut.children[1]||new $t,qe.add(V),We.copy(Oe.position),Ce.add(Oe),fe.clear(),Te=Ii(fe,X,V.geometry),Me&&ge.remove(Me),Me=an(ge),Me.add(V.clone()),r(z).then(It=>{ft===z&&(me=It,s())}).catch(console.error)}let j=Y>=2.17,re=au(j?(Y-2.17)/.54:Y-1,0,1),Ie=j?Ke:V;if(!Ie)return P=null,!0;let de=Ie.geometry.boundingBox,Be=de.getSize(Yt()),ke=de.getCenter(Yt()),Fe=j?He:me,st=Sc(ee,de.min.z,de.max.z,re),Pt=He?.length??99,Zt=j?Math.min(Pt,1+Math.floor(re*Pt)):st.layer,qn=j?0:st.band,hn=B.steps[qn]-1,Nt=Me.children[0];if(Nt.geometry=oe?Gd(V.geometry,String(z+1).padStart(2,"0"),s):V.geometry,Nt.material=oe?he(Ee,ee.levels):V.material,Ke){let ut=_e.children.at(-1);ut.geometry=oe?Gd(Ke.geometry,"back",s):Ke.geometry,ut.material=oe?$([Ee[0]],[]):Qe}let Wt=j?-1:ee.after.findIndex((ut,It)=>It>=qn&&B.steps[It]!==B.steps[It+1]),Se=Wt<0?null:ee.after[Wt],Je=B.colors.map(()=>0),vt=re*Ee.length;for(let ut=0;ut<Ee.length;ut++){let It=ut?Rt(vt,ut-.17,ut+.17):1,Lt=ut===Ee.length-1?0:Rt(vt,ut+.83,ut+1.17);Je[B.steps[ut]-1]+=It-Lt}let nn=Rt(Y,2.035,2.17);Je.forEach((ut,It)=>Je[It]=Pi(ut,It===B.steps[0]-1?1:0,nn));let Mt=B.colors[hn],Ot=Math.min(1.92/Be.x,1.46/Be.y),Kt=Math.min(Be.z,(j?.2:.18)+(Zt-1)*.08),sn=j?Math.max(1-Rt(Y,2.17,2.2),Rt(Y,2.68,2.77)):Math.max(1-Rt(Y,1,1.047),Rt(Y,1.99,2.045)),un=ye?0:ue*.001,_n=Pi(Rt(Y,.92,1.68)*(1-Rt(Y,2.53,2.9)),.84,N);u.rotation.set(.294,-.146+.155*_n,0,"XYZ"),u.position.y=D?-.395:-.005,u.updateWorldMatrix(!0,!1);let Ut=u.localToWorld(Yt(0,.92,-.17)).sub(m.position),mt=D?Rt(Y,1.86,2.04):0,K=D?1.17:1.57;Le.length=0;let xe=Math.min(.92,3.02/B.colors.length);k.forEach(({pivot:ut,roll:It,feed:Lt,collar:Sn,lamp:Bn,glint:qi},bn)=>{let Si=bn<B.colors.length;if(ut.visible=Sn.visible=Lt.pipe.visible=Si,qi.visible=!1,!Si)return;let fo=bn===hn,at=bn-(B.colors.length-1)/2,Ln=.039*Math.sin(un*1.7+bn*1.92),Dn=Je[bn],ci=at<0?-1:1,Zs=ci<0?bn:B.colors.length-1-bn,xr=Rt(mt,0,.68),Js=Zs?Rt(mt,.28,1):mt;ut.position.set(Pi(at*xe,ci*1.41,Js),K+Ln+.089*Dn+mt*.06+xr*Zs*.87,Pi(.015+.38*Dn,-.16,mt)),Le.push([30+bn,ut,.31,.32]),ut.scale.setScalar(Math.min(.79,xe)*(.8+.2*Dn)*(1-.14*mt)),ut.rotation.z=(bn%2?-.11:.14)+.06*Math.sin(un+bn)+.12*Math.sin(Dn*dn);let Ac=B.steps.reduce((Ec,np,ip)=>Ec+(np===bn+1?au((j?1:re)*Ee.length-ip,0,1):0),0);It.rotation.y=Ac*9+(j&&fo?re*9:0)+bn*.71,It.thread.color.set(B.colors[bn]),Bn.material=fo?_:d,Sn.position.copy(Ut).add(Yt(at*.215,.047*Dn,0));let po=ut.localToWorld(Yt(-ci*.302,-.16,.04)).sub(m.position),_r=Sn.position.clone();Lt(po,po.clone().add(Yt(-ci*.082,-.22,0)),_r.clone().add(Yt(at*.06,.166,.05)),_r),qi.visible=fo&&re>0&&re<1&&!ye,qi.visible&&Lt.curve.getPointAt((re*19+un*1.5)%1,qi.position)});let De=Fe?.[Zt-1];Ae!==Y&&(Ae=Y,pe=ue);let Xe=ue-pe,w=re>0&&re<1,G=!ye&&w?Rt(Xe,80,4100):0,se=(re*6.78+G)%1,te=De?yc(De,se):{x:ke.x,y:ke.y,travel:!0,n:0},ie=(te.x-ke.x)*Ot,ze=-(te.y-ke.y)*Ot+.04;v.position.set(Pi(ie,-.97,sn),0,Pi(ze,-.4,sn)),S.position.y=A+Kt*Ot+(te.travel?.023:.002)+sn*.32,L.position.x=v.position.x,q.position.z=(v.position.z-.29)/2,q.scale.z=Math.abs(v.position.z+.29)+.036,C.rotation.z=re*183+G*74,b.color.set(Mt);let Pe=Yt(0,.595,-.17),ce=Yt(v.position.x,S.position.y+.45,v.position.z),Ge=Yt(.14,.509,.015),Ze=ce.clone().add(Yt(.09,.22,.03));(!oe||!T||!De)&&(F(Pe,Ge,Ze,ce),O(Pe.clone().add(Yt(0,0,.027)),Ge.clone().add(Yt(0,0,.027)),Ze.clone().add(Yt(0,0,.027)),ce.clone().add(Yt(0,0,.027))));let ht=V.geometry.boundingBox,ct=ht.getCenter(Yt()),$e=ht.getSize(Yt()),St=D?1.36:2.16;J.position.set(D?0:-3.1,D?2.54:.54,D?0:.12),J.rotation.set(-.12,D?.25:.37+.075*Math.sin(un*1.8),-.085),J.scale.setScalar(St/Math.max($e.x,$e.y)),Te.position.copy(ct).negate(),X.uniforms.power.value=1-Rt(Y,1.94,2.045),fe.visible=!U&&X.uniforms.power.value>0;let Bt=Rt(Y,2.71,2.79)*(1-Rt(Y,2.85,3.06)),dt=Rt(Y,2.79,3.12),wt=Rt(Y,2,2.078)*(1-Rt(Y,2.114,2.17));R.position.z=.57*(wt+Bt),je.position.set(0,A+.002,.04+R.position.z),qe.rotation.x=-dn/2,qe.scale.setScalar(Ot),Ie.position.set(-ke.x,-ke.y,-de.min.z),V.visible=!j&&re>0&&Y<=2.045,Ke&&(Ke.visible=j&&re>0&&Y<=2.755,Qe.color.set(Mt)),e.heightLimit.value=Y>=2?999:de.min.z+Kt,nt.value=de.min.z+Kt;let kt=ee.loading==="left",tt=kt?0:dn/2,zt=Rt(Y,4.56,5),yt=Rt(Y,4.76,5),yn=Rt(Y,5.48,6.36),Xt=Rt(Y,6.45,7),oi=Rt(Y,3.76,4.17),fn=Rt(Y,5,5.36)*(1-Rt(Y,6.42,7)),rt=(D?1.86-(kt?.63:.47)*fn:2.02-.23*fn)/Math.max($e.x,$e.y),Ye=Pi((D?1.7:2.1)/87.4,rt,zt),it=dn-.31+.24*Rt(Y,3,3.66)-3.26*oi-.69*Math.sin(dn*zt)+.39*Rt(Y,4.93,5.46)+.24*Xt,gt=D?0:-2.15;ne.position.set(Pi(D?0:-1.16,gt,zt),Pi(D?.14:.08,D?.32:.05,zt),2.43-.24*yt+.19*Xt),kt?ne.position.x+=(D?.48:.52)*fn:ne.position.y+=.55*fn,ne.rotation.set(-.19+.09*zt+.08*Xt,it,.05*Math.sin(dn*zt)-.043*Xt,"YXZ"),ne.scale.setScalar(Ye);let bt=ee.wideRight?8:-8,An=Yt(-ct.x+(kt?bt:0),-ct.y+(kt?0:bt),ee.photoZ-ct.z-.02).multiplyScalar(zt),li=Yt(0,0,-8.5).add(An).add(ke.clone().applyAxisAngle(Yt(0,0,1),tt)).multiplyScalar(Ye).applyQuaternion(ne.quaternion).add(ne.position),Ss=.41*Math.sin(dn*zt),Yn=Yt(0,0,1).applyQuaternion(ne.quaternion);if(li.addScaledVector(Yn,-Ss),Me.visible=Y>2.045,Me.visible){let ut=Rt(Y,2.045,2.17),It=Rt(Y,2.088,2.17);V.updateWorldMatrix(!0,!1),Me.position.copy(V.localToWorld(ct.clone())).sub(m.position),Me.position.z+=1.17*Rt(Y,2.045,2.094),Me.position.lerp(J.position,It),Me.position.y+=.16*Math.sin(ut*dn),V.getWorldQuaternion(Me.quaternion).slerp(J.quaternion,It);let Lt=Rt(Y,4.55,4.82);Me.position.lerp(ne.position,Lt).addScaledVector(Yn,Ss*Lt),Me.position.z+=.35*Math.sin(dn*Lt),Me.quaternion.slerp(ne.quaternion,Lt),Me.scale.setScalar(Pi(Pi(Math.min(1.92/$e.x,1.46/$e.y),J.scale.x,It),rt,Lt)),Me.children[0].position.copy(ct).negate()}if(be.visible=Y>2.755&&!!Ke,be.visible&&(Ke.visible=!1,Ke.updateWorldMatrix(!0,!1),_e.position.copy(ke).negate(),be.position.copy(Ke.localToWorld(ke.clone())).sub(m.position),be.position.z+=1.28*Rt(Y,2.755,2.82),be.position.lerp(li,dt),be.position.y+=.34*Math.sin(dn*dt),Ke.getWorldQuaternion(be.quaternion).slerp(ne.quaternion.clone().multiply(new zn().setFromAxisAngle(Yt(0,0,1),tt)),dt),be.scale.setScalar(Pi(Ot,Ye,dt)),ve.forEach(({x:ut,y:It,slug:Lt,halo:Sn},Bn)=>{let qi=Rt(Y,3.12,3.49),bn=Rt(Y,3.49,3.64),Si=1-qi;Lt.visible=Y>3.12,Lt.position.set(ut+(ut>0?1:-1)*Si*38,It+(Bn===2?-1:1)*Si*29,1.5-15*(1-bn)-5*Si),Lt.rotation.set(Si*1.4,Si*2.2,.4*Si),Sn.visible=qi>.08&&bn<1,Sn.scale.setScalar(1+Si*.7+.28*Math.sin(dn*bn))})),we.forEach(({trail:ut,tip:It,x:Lt},Sn)=>{let Bn=Rt(Y,4.18+Sn*.075,4.3+Sn*.075);ut.visible=Bn>0&&Y<4.96,ut.scale.x=Math.max(.001,Bn),It.visible=Bn>0&&Bn<1,It.position.x=Lt-5+10*Bn}),Ce.visible=Y>5,Ce.visible){let ut=Rt(Y,5.03,5.36),It=1-yn;Ce.scale.setScalar(rt),Ce.quaternion.copy(ne.quaternion);let Lt=kt?Yt(ee.wideRight?-104:-88,0,0):Yt(0,-88,0);Ce.position.copy(We).addScaledVector(Lt,It).multiplyScalar(rt).applyQuaternion(ne.quaternion).add(ne.position),Ce.position.x+=kt?-4*(1-ut):0,Ce.position.y+=kt?.29*(1-ut):-4*(1-ut),Ce.rotation.z+=.24*(1-ut),Re.rotation.z=tt,Re.position.set(kt?bt:0,kt?0:bt,-.21),Oe.position.set(0,0,0),Le.push([9,Oe,.53,.44])}if(E.visible=!!De&&w&&sn<.1,E.visible){E.material.color.set(Mt).multiplyScalar(2);let ut=0,It=Lt=>Ue.setXYZ(ut++,(Lt.x-ke.x)*Ot,A+Kt*Ot+.006,-(Lt.y-ke.y)*Ot+.04);for(let Lt=1;Lt<=te.n;Lt++)De.lines[Lt].travel||(It(De.lines[Lt-1]),It(Lt===te.n?te:De.lines[Lt]));Ue.needsUpdate=!0,ae.setDrawRange(0,ut)}for(let[ut,It]of Z){let Lt=e.keys[ut]||{pressed:-1e3},Sn=ut===1&&le<=(U?.02:1.015)||ut===3&&le>=(U?6.98:6.985);if(It.userData.disabled=Sn,ut===1||ut===3){let Bn=It.children[0].material;Bn.color.set(Sn?9596754:16767895),Bn.emissiveIntensity=Sn?.05:1,It.children[1].material.opacity=Sn?.43:1}It.position.z=Sn?.086:.108-(Lt.held?.042:.038*(1-Rt(ue-Lt.pressed,0,180)))}if(Q.forEach((ut,It)=>ut.material=It<=Y*14/7?It%3===0?_:g:d),P=oe&&T&&De?{root:m,ready:T,index:ft,keys:Z,machine:u,head:v,trolley:L,work:je,strand:E,tube:F,wire:O,bank:k,narrow:D,lang:t.lang?.(),pal:Ee,f:ee,reverse:j,rows:Fe,layer:Zt,k:Ot,center:ke,bedY:A,printing:V.visible||Ke.visible,colors:B.colors,slot:hn,payload:ge,lamps:Q,bed:R,projection:fe,dock:J,p:Y}:null,Y>=2.92)return!1;if(U)return!ye&&w&&Xe<4100;if(Y<.77||Y>2.91)return!ye&&(w&&Xe<4100||Xe<1250);let Di=Y<=1,ho=Y>=2&&Y<2.17,Mi=Di?a("LOAD","CARGA","C\xC0RREGA")+"   /   "+ee.title:j?a("02   /   BACK","02   /   DORSO","02   /   DORS"):a("01   /   FRONT","01   /   FRENTE","01   /   FRONTAL"),uo=Di?t.spools(B.colors.length)+"   \xB7   PLA   \xB7   \xD8 "+t.fmt(.4)+" mm":ho?a("Clear the bed","Retira la pieza","Retira la pe\xE7a"):j?a("Opaque PLA \xB7 No supports","PLA opaco \xB7 Sin soportes","PLA opac \xB7 Sense suports"):Se?a("Swap after layer ","Cambia tras la capa ","Canvia despr\xE9s de la capa ")+Se:a("Finish this color","Termina este color","Acaba aquest color"),va=Di?a("Scroll to print","Desliza para imprimir","Llisca per imprimir"):a("LAYER ","CAPA ","CAPA ")+Zt+" / "+(Fe?.length||"\u2026")+"   \xB7   "+t.name(Mt);return t.caption(Mi,uo,va),!ye&&(w&&Xe<4100||Xe<1250)}return{root:m,update:M,keys:Z,targets:Le,get subject(){return Ce.visible?[Me.children[0],Oe]:null},get shot(){return P},seekSpool(z,Y){let ue=vs(t.colors(ft)),ye=ue.steps.flatMap((D,U)=>D===z-29?[1+(U+.36)/ue.steps.length]:[]);return ye.find(D=>D>Y+.005)??ye[0]??Y}}}function mr(i){return Math.max(.77,.505/i)}function Tc(i,e){return Math.max(.686,.505/i)+.052*e}function ma(i){let e=Math.min(.188,.34/i);return{shift:i<1?.148:e,crop:Math.max(.736,.473/(i*(i<1?.675:.555)))}}var{smoothstep:gr,clamp:Hd}=rn,hu=new URLSearchParams(location.search),ga=hu.get("shot");function Wd(){let t=new Uint16Array(524288),n=(r,o)=>Math.exp(-r*r/(o*o));for(let r=0;r<256;r++)for(let o=0;o<512;o++){let a=o/512,l=r/256,c=.035+n(l-.255,.12)*.54+n(l-.73,.036)*2.2+(n(a-.522,.009)+n(a-.935,.015)+n(a-.308,.006))*n(l-.54,.17)*13+n(l-.51,.006)*3+n(l-.89,.062)*4,h=n(l-.6,.115)*(n(a-.244,.094)+n(a-.85,.053)),f=n(a-.69,.032)*n(l-.64,.085)*4,d=(r*512+o)*4;[c+h*.2+f,c*.63+h*.72+f,c*.37+h*1.74+f,1].forEach((p,g)=>t[d+g]=Po.toHalfFloat(p))}let s=new Hr(t,512,256,vi,_i);return s.mapping=Gs,s.needsUpdate=!0,s}async function Xd(){let i=await new Bs().loadAsync("lounge.webp");i.colorSpace=Jt;let e=new Jn(new W(0,-1,0),-1.74),t=new di,n=new ar,s=new kn(2,2,{colorSpace:Jt,samples:devicePixelRatio<1.45?4:0,generateMipmaps:!0,minFilter:xi}),r=Array.from({length:4},()=>new qt),o=r.map(()=>new ot),a={spots:{value:r},swatches:{value:o}},l=0;function c(O,k,Z,Q){l>=4||(r[l].set(O,k,Z,1),o[l++].set(Q))}for(let[O,k]of Object.entries({room:i,objects:s.texture,outgoing:s.texture,slide:-1,span:1,lens:new qt,dolly:0,aperture:0,port:new qt,shot:0,pulse:0,level:0,land:0,focus:0,sparkTime:0,tint:0}))a[O]={value:k};let h=new mn({depthWrite:!1,depthTest:!1,uniforms:a,vertexShader:`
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
 uniform float dolly,aperture,shot,pulse,level,land,focus,sparkTime,tint;
 float sq(float k){return k*k;}
 float bell(float x){return exp(-x*x);}
 float hash(vec2 a){return fract(52.982*fract(dot(a,vec2(.06711,.005837))));}
 void main(){
  float a=lens.x,z=lens.y;vec2 center=lens.zw;
  vec2 xy=(v-center)*vec2(a,1.)*z;
  vec2 bgUv=(v-.5)*min(vec2(1.),vec2(a/1.777,1.777/a))/(1.+.083*shot+.07*focus)+.5;
  bgUv.x+=dolly*mix(.23,.075,smoothstep(.69,1.77,a))-.017*shot;
  // Follow the printer feet when the reading lens pulls back.
  float feet=center.y-.302/z;
  float desk=clamp(feet+.068,.085,.77);
  float horizon=.225;
  float vertical=min(1.,1.777/a);
  float anchored=v.y<desk?horizon*v.y/desk:horizon+(v.y-desk)*min(vertical,(1.-horizon)/(1.-desk));
  bgUv.y=mix(bgUv.y,anchored,dolly)+.022*shot;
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
  if(slide>=0.)w=min(abs(xy.x+span*slide*a*z),abs(xy.x-span*(1.-slide)*a*z))*5.84;
  col*=1.-land*metal*.84*exp(-pow(abs(table.x/1.7),6.)-sq((table.y-.27)/1.39));
  col*=1.-land*.87*bell(dist*z*91.)*(1.-smoothstep(1.28,1.54,w));
  if(dist>0.&&w<2.25){
   vec2 q=vec2(v.x+(grain-.5)*(.005+.047*dist)/a,base+dist*.79);
   vec4 r=plate(q,3.7+dist*9.);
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
  vec4 fg=plate(v,0.);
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
 }`}),f=new _t(new Tn(2,2),h);f.frustumCulled=!1,t.add(f);let d=matchMedia("(prefers-reduced-motion:reduce)").matches,p=d||!!location.hash&&location.hash!=="#gallery"||ga==="end",g,_,m=0,u=p?1:0,y=0,S=.72,v=0,C=!1,A=!1;try{A=sessionStorage.getItem("haloSeen")==="yes"&&!hu.has("replay")}catch{}for(let O of["wheel","pointerdown","keydown"])window.addEventListener(O,()=>{p=!0},{capture:!0,once:!0,passive:!0});let x=new Ve,T=new W;function P(O,k,Z,Q,X=1,J=0,fe=.72,he=0){return y=J,S=fe,v=he,O.position.set(0,0,6.4),O.lookAt(0,0,0),O.setViewOffset(O.aspect,1,-J*O.aspect,he,O.aspect,1),O.fov=2*Math.atan(fe/2)*180/Math.PI,O.updateProjectionMatrix(),C=!1,a.tint.value=0,a.aperture.value=0,1}function I(O,k,Z=!1){if(!k)return;let Q=O.aspect,X=Q>=1.2,J=X?Math.min(.87,(Z?.5:.54)*Q):Z?Math.min(.91,.45/Q):Math.min(.68,.42/Q),fe=1-k*(1-J),he=X?(Z?.176:.092)*k:0,$=X?0:.235*k,ge=ve=>.5+(ve-.5)*fe+he,be=ve=>.5+(ve-.5)*fe+$;y=y*fe+he,v=v*fe+$,S/=fe,O.setViewOffset(Q,1,-y*Q,v,Q,1),O.fov=2*Math.atan(S/2)*180/Math.PI,O.updateProjectionMatrix();let _e=a.port.value;_e.set(ge(_e.x),be(_e.y),_e.z*fe,_e.w);for(let ve=0;ve<l;ve++){let Ne=r[ve];Ne.set(ge(Ne.x),be(Ne.y),Ne.z*fe,Ne.w)}}function R(O,k,Z){if(p)return u=1,!1;if(g||(g=k),Z&&(p=!0),_&&!document.hidden&&(m+=Math.min(k-_,245)),_=k,u=p?1:ga==="mid"?.565:ga==="rise"?.816:Math.min(1,m/(A?1520:4070)),u>=1){try{p||sessionStorage.setItem("haloSeen","yes")}catch{}return p=!0,!1}let Q=gr(u,.035,.94),X=ma(O.aspect);return P(O,1,1,null,1,X.shift*Q,X.crop*(1.13-.13*Q),.046*gr(O.aspect,.86,1.48)*Q),C=!0,e.constant=5,!0}let L=null;function q(O,k,Z,Q=!0,X=null){X===null&&!C&&!Q&&(a.tint.value=0);let J=C?u:1,fe=gr(J,.12,.29)*(1-gr(J,.57,.68)),he=O.getRenderTarget();O.getDrawingBufferSize(x),he&&x.set(he.width,he.height),(s.width!==x.x||s.height!==x.y)&&(L=null,s.setSize(x.x,x.y));let $=k.aspect,ge=Hd(y/ma($).shift,0,1);(X===null||X!==L)&&(L=X,O.setRenderTarget(s),O.setClearColor(0,0),O.clear(),Q&&J>.24&&(C||(e.constant=5),O.clippingPlanes=[e],O.render(Z,k),O.clippingPlanes=[])),O.setRenderTarget(he),O.setClearColor(0,1),O.clear(),a.lens.value.set($,S,.5+y,.5+v),a.shot.value=gr(J,.035,.94),a.pulse.value=fe,a.level.value=2.37*gr(J,.24,.655),a.land.value=gr(J,.48,.63),a.focus.value=1-Hd(ge,0,1),a.sparkTime.value=d?0:m*.00175;for(let be=l;be<4;be++)r[be].w=0;l=0,O.render(t,n),O.clearDepth()}function b(){!s.samples||hu.get("quality")==="ultra"||(s.dispose(),s.samples=0,L=null)}function F(O=!1){let k=s,Z=a.lens.value.clone(),Q=a.tint.value;s=k.clone(),s.samples=0,L=null,a.objects.value=s.texture,a.outgoing.value=k.texture;let X={};return{paint(J,fe,he,$){let ge=new qt(fe.aspect,S,.5+y,.5+v),be=[y,S,v];ge.lerpVectors(Z,ge,$),y=ge.z-.5,S=ge.y,v=ge.w-.5,a.span.value=O?-1.02:1.02,a.slide.value=$,a.dolly.value=O?1-$:$,a.tint.value=Q*(1-$),q(J,fe,he,!0,X),[y,S,v]=be},end(){a.slide.value=-1,a.dolly.value=O?0:1,a.tint.value=0,L=null,s.dispose(),s=k,a.objects.value=a.outgoing.value=k.texture}}}return{reframe:I,beginPan:F,reduceSamples:b,traverse(O){a.dolly.value=O},gate(O,k,Z,Q,X){a.aperture.value=X,a.port.value.set(O,k,Z,Q)},yaw(O){a.tint.value=O},invalidate(){L=null},shadow:c,update:P,arrive:R,clip:e,compose:q,get progress(){return u},get freeze(){return!p&&(ga==="mid"||ga==="rise")},get opening(){return C}}}var Li=(i,e=15)=>(i%e+e)%e,Ms=(i,e)=>Math.round(i+Li(e-i+7.5)-7.5);function qd(i,e){return Math.round(i+Math.max(-.85,Math.min(.85,e*.048)))}function xa(i,e,t,n,s=15){let r=i-t,o=e+s*r,a=Math.exp(-s*n);return[t+(r+o*n)*a,(e-s*o*n)*a]}var Xi=(i,e,t)=>i+(e-i)*t,uu=i=>Math.min(1,Math.max(0,i));function ei(i,e,t){let n=uu((i-e)/(t-e));return n*n*(3-2*n)}function Yd(i,e){let t=ei(i/e,.75,1.58);return{wide:t,cut:Xi(.744,.81,t)*e,gate:Xi(.169,.348,t)*i,span:Math.min(e*.221,i*.265),center:Xi(.16,.309,t)*i}}function bv(i,e,t,n,s,r){let{wide:o,gate:a,span:l,center:c}=r,h=Li(2+e-i+7.5)-7.5,f=Math.max(-2.65,Math.min(2.7,h+t*Xi(-4,.7,ei(h,1,2)))),d=f*2*Math.PI/15,p=Math.cos(d),g=Math.sin(d),_=ei(f,1,1.31),m=i*2.39996,u=1-_,y=Xi(c+l*(1.84*(1-p)-.13*g+.081*Math.sin(m+.8)),a,_),S=s*(Xi(.383,.408,o)+g*.604+Math.sign(f)*.16*Math.max(0,Math.abs(f)-1))+l*.022*Math.cos(m)*u,v=.21+1.86*p-.58*g+.24*Math.sin(m+.35),C=l*(1+.135*(1-_))*Math.max(.74,(.82+.06*p+.034*Math.sin(m))*4.38/(6.4-v));return{x:y,y:S,z:v,diameter:C,slot:h,q:f,turn:.61*Math.cos(d*5.9)+.19*g+.19*Math.sin(m),tilt:.78*g-.08+.27*Math.cos(m+.4),roll:.24*Math.cos(d*7)+g*.22+.19*Math.sin(m-.9)}}function Zd(i,e,t,n){let s=Math.max(0,e),r=i*2.39996,o=1-ei(s,2.55,3.55),a=ei(s,0,.2)*o*Math.exp(-.71*s),l=o*t*Math.sin(8.6*s)*Math.exp(-3.4*s);return{bob:a*.038*Math.sin(3.7*s+r)+l*.056,yaw:a*.132*Math.sin(3.12*s+r)+l*.11,tilt:a*.098*Math.cos(3.85*s+r*.7)-l*.135,roll:a*.072*Math.sin(3.47*s+r+.35)+l*.09+n*.056}}function Jd(i){return{feed:ei(i,.34,.76),pop:1-ei(i,0,.26)+ei(i,.78,1),wide:1-ei(i,.56,1)}}function fu(i,e,t,n,s,r){let o=bv(i,i-Math.min(e,4),t,n,s,r);if(e<=4)return o;let{span:a,crown:l,behind:c}=r,h=2.39996*i,f=e-5,d=ei(e,4,5),p=f+t*2.6,g=ei(p,1,2),_=Math.sin(Math.PI*uu(p)),m=Math.sin(Math.PI*.5*uu(p)),u=c+a*(.025*Math.sin(h)+.065*_-.09*g),y=Math.max(.06*s,l-.14*a),S=Xi(y,.515*s,p)+.27*s*g+a*.018*Math.sin(h+.5),v=-1.48-1.06*m-.55*_+.32*Math.cos(h),C={x:u,y:S,z:v,diameter:a*4.8/(6.4-v),turn:Xi(.54,-.61,ei(f,0,1))+.16*Math.cos(h),tilt:Xi(-.48,.39,ei(f,0,1))+.16*Math.sin(h),roll:Xi(.31,-.28,ei(f,0,1))+.11*Math.sin(h+.3)};for(let A of["x","y","z","diameter","turn","tilt","roll"]){let x=A==="x"?ei(e,4,4.72):d;o[A]=Xi(o[A],C[A],x)}return o}function $d(i,e,t){let n=i>=e?5:3,s=15/n,r=Math.max(9,e*.025),o=e-r-t-6,a=Math.min(i*.965/n,o/s*1.38),l=Math.min(o/s,a*1.36),c=Math.max(10,Math.min(16,a/10.45,l*.122)),h=Math.min(a*.77,(l-c-13)*.86),f=Array.from({length:15},(d,p)=>{let g=p%n,_=Math.floor(p/n);return{x:i*.5+(g-(n-1)*.5)*a,y:r+o*.5+(_-(s-1)*.5)*l-(c+4)*.5,diameter:h,delay:.14*(_+g)/(n+s-2)}});return{cols:n,width:a,height:l,font:c,cells:f}}var{lerp:Ys,clamp:Kd,smoothstep:du}=rn;function jd(i){let e=new di,t=new lr(-1,1,1,-1,0,2),n={plate:{value:null},amount:{value:0},radius:{value:0}},s=new mn({uniforms:n,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 st;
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
   }`});e.add(new _t(new Tn(2,2),s));let r;function o(){r?.dispose(),r=null,n.plate.value=null}function a(l,c){if(!l){r&&o(),c();return}if(!r){let h=i.getDrawingBufferSize(new Ve),f=Math.min(1,1250/Math.max(h.x,h.y));r=new kn(Math.floor(h.x*f),Math.floor(h.y*f),{colorSpace:Jt,generateMipmaps:!0,minFilter:xi}),i.setRenderTarget(r),c(),i.setRenderTarget(null),n.plate.value=r.texture}n.amount.value=l,n.radius.value=l*Math.min(r.width,r.height)*.029,i.clear(),i.render(e,t)}return{reset:o,draw:a}}function Qd(i,e){let t,n=0,s=0,r=0,o=0,a=-1,l=0,c=0,h=0,f=i.map(()=>0),d=document.querySelector("#gridbar");for(let u of i){let y=document.createElement("span");y.textContent=u.ariaLabel,u.append(y)}function p(u,y){let S=document.querySelector("#view-tools"),v=S?Math.max(52,S.getBoundingClientRect().bottom+3):0;if(t=$d(u,y,v||d.offsetHeight||56),v)for(let C of t.cells)C.y+=v;document.documentElement.style.setProperty("--grid-font",t.font+"px")}function g(u,y=!1){!u&&!n&&!s||(s||(h=performance.now()),o=n,r=performance.now(),s=u?1:-1,(y||e.matches)&&(n=+u,s=c=0),a=-1,u&&(d.hidden=!1,p(innerWidth,innerHeight)),document.body.classList.toggle("in-grid",u||n>0),d.inert=!u)}function _(u,y){if(s){{let C=+(s>0),A=Kd((u-h)/1e3,0,.05);h=u,[n,c]=xa(n,c,C,A,11.8),n=Kd(n,0,1),Math.abs(C-n)<.003&&Math.abs(c)<.04&&(n=C,c=0)}n===(s===1?1:0)&&(s=0,l=u)}!n&&!s&&!d.hidden&&(d.hidden=!0,document.body.classList.remove("in-grid"));let S=du(n,0,1),v=!1;for(let C=0;C<15;C++){let A=+(a===C&&n===1);f[C]=e.matches||Math.abs(f[C]-A)<.006?A:Ys(f[C],A,1-Math.exp(-y*16)),f[C]!==A&&(v=!0)}return{amount:S,active:s!==0||v||n===1&&!e.matches&&u-l<440}}function m(u,y,S,v,C,A,x,T,P=x*.5,I=1){let{cells:R,width:L,height:q}=t,{x:b,y:F,delay:O,diameter:k}=R[u],Z=du(n,O,.86+O)*I,Q=Math.sin(Math.PI*Z),X=u%2?1:-1,J=(S-l)/1e3,fe=0,he=1.47+.08*Math.sin(u*1.9)+.16*f[u],$=v*(6.4-he),ge=(b-A*(.5+C))*$,be=(P-F)*$;y.position.set(Ys(y.position.x,ge,Z)+Q*.15*X,Ys(y.position.y,be,Z)+Q*.22,Ys(y.position.z,he,Z)+Q*.32);let _e=k*$/1.55*(1+.084*f[u]+.025*fe);y.scale.setScalar(Ys(y.scale.x,_e,Z)),y.rotation.set(Ys(y.rotation.x,Math.atan2(be,6.4-he)-.044,Z)+.18*Q,Ys(y.rotation.y,Math.atan2(-ge,6.4-he)+X*(.055+.11*f[u]),Z)+X*(.36*Q+.12*fe),Ys(y.rotation.z,0,Z)+X*(.085*Q+.04*fe));let ve=i[u];ve.style.width=L+"px",ve.style.height=q+"px",ve.style.transform="translate3d("+b+"px,"+F+"px,0) translate(-50%,-50%)",ve.style.pointerEvents=n>.97&&s>=0&&I===1?"auto":"none",ve.style.zIndex="3",ve.firstChild.style.opacity=du(n,.68,1),ve.tabIndex=s>=0||T?0:-1}return{size:p,move:g,tick:_,place:m,get phase(){return n},get open(){return s===1||n===1&&s===0},get cols(){return t?.cols||3},highlight(u){return a===u?!1:(a=u,!0)}}}var US=Math.PI*2,In=rn.clamp,cn=rn.lerp,Ct=rn.smoothstep;function ep({gpu:i,env:e,instant:t,badge:n,fetchModel:s,cam:r,scene:o,film:a,m:l,getPosition:c,game:h,extraHit:f},d,p,g,_,m){let u=Qd(p,_),y=jd(i),S=new di;S.environment=e,S.environmentIntensity=.79;for(let B of o.children)B.isLight&&S.add(B.clone());let v=p.map(()=>new $t);S.add(...v);let C=null,A=new W,x=new ms;x.moveTo(-1.31,-1.56),x.lineTo(-1.31,1.25),x.quadraticCurveTo(-1.31,1.6,-1.01,1.6),x.lineTo(1.01,1.6),x.quadraticCurveTo(1.31,1.6,1.31,1.25),x.lineTo(1.31,-1.56),x.lineTo(1.37,-1.56),x.lineTo(1.37,-1.73),x.lineTo(-1.37,-1.73),x.lineTo(-1.37,-1.56),x.closePath();let T=new _t(new qo(x),new Mn({colorWrite:!1,side:ti}));T.position.z=.56,T.renderOrder=-100,S.add(T);let P;async function I(){let B=await fetch("outer.bin"+window.rev);if(!B.ok)throw Error("Gallery detail unavailable");let j=await B.arrayBuffer(),re=0;return v.map(()=>{let Ie=new DataView(j).getUint32(re,!0);re+=4;let de=new Qt(new Uint16Array(j,re,Ie),1);return re+=Ie*2,de})}let R=null,L=!1,q=0,b=0,F=0,O=0,k=0,Z=null,Q=0,X=0,J=null,fe,he,$,ge,be,_e,ve,Ne,we,Ce,Re,We,ne=0,Te=0,Me=0,Oe=0,Le=!1,je=0,qe=new Jn,Qe=v.map(()=>-1e4),nt=v.map(()=>!1),Ke=v.map(()=>-1e5),V=!1,ft=!1,me=null,Ae=0,pe=0,He=!1,ae=null,Ue=null,E=null,M={x:0,y:0,r:1};function z(B){let j=Math.max(8,B.timeStamp-ae.time);ae.vx=In((B.clientX-ae.x)/j,-1.5,1.5),ae.vy=In((B.clientY-ae.y)/j,-1.5,1.5),ae.x=B.clientX,ae.y=B.clientY,ae.time=B.timeStamp,ae.distance=Math.hypot(B.clientX-M.x,B.clientY-M.y)/ae.radius}let Y=v.map(()=>[0,0]);function ue(){fe=innerWidth,he=innerHeight,u.size(fe,he),y.reset();let B=fe/he;Ce=mr(B),{shift:Ne,crop:we}=ma(B),Re=we/he;let j=fe*(.5+Ne),re=Math.max(.164*fe,j-.405/Re);be=(j-re)*.56,$=re+be,ge=he/2-.24/(Re*5.562),_e=Math.max(he*.55,be*1.03),We=he*.226,ve=Math.min(We*.98,fe*.293)}function ye(B,j=!1){B!==b&&(b=B,g(B,j))}function D(B){if(J||!L||Z?.scrub||ae)return;Oe=0,Le&&(Le=!1,me=null,ne=Te=Ms(ne,F));let j=Ms(Te,B);l.keys[j>ne?3:1].pressed=performance.now(),Te=j,Me=0,ye(B),H()}function U(B){if(q=0,!L||document.body.classList.contains("at-downloads")||!R&&document.querySelector("#notes").open)return;let j=In((B-X)/1e3,0,.1);X=B;let re=u.tick(B,j),Ie=Ue?1-Ct(B-Ue.at,0,360):0;Ie||(Ue=null);let de=_.matches?1:In((B-Q)/1550,0,1),Be=!!J?.printing,ke=J?_.matches?1:In((B-J.start)/(Be?575:1160),0,1):0,Fe=Be?{feed:Ct(ke,.07,.95),wide:1,pop:1-Ct(ke,.03,.54)}:J?Jd(ke):null,st=Ct(de,0,1)*(1-Ct(ke,0,1));T.visible=!0;let Pt=Z?.scrub||B<Oe||Z&&!Z.moved&&ne!==Te;if(ae?.released&&(ae.age+=Math.min(50,j*1e3),(_.matches||ae.age>=(ae.accept?430:320))&&(ae.accept&&F!==ae.i&&(F=ae.i,l.show(F)),Qe[ae.i]=B,ae=null)),u.phase||_.matches||J||ae)me=null,Le=!1;else if(Le){if(!Z?.scrub){let Ge=B<Oe?je:Te;[ne,Me]=xa(ne,Me,Ge,j,B<Oe?31:17),!Pt&&Math.abs(ne-Te)<.002&&Math.abs(Me)<.05&&(ne=Te,Me=0,Le=!1)}let Pe=Math.floor(ne);me=Le?{a:Li(Pe),b:Li(Pe+1),t:(ne-Pe)*600,last:B,down:Me>=0}:null;let ce=Li(Math.round(ne));ye(ce,!0),ce!==F&&v[ce].children.length&&(F=ce,l.show(ce))}else if(!ae&&!me&&F!==b&&v[b].children.length){let Pe=Ms(F,b)>F;me={a:Pe?F:b,b:Pe?b:F,t:Pe?0:600,last:B,down:Pe}}if(me&&!Le){(b===me.a||b===me.b)&&(me.down=b===me.b);let Pe=In(B-me.last,0,50);me.last=B,me.t=In(me.t+(me.down?Pe:-Pe),0,600);let ce=me.t>400?me.b:me.t<260?me.a:F;ce!==F&&(F=ce,l.show(F)),me.t===(me.down?600:0)&&(me=null)}V=!!ae||!!me||b!==F&&!u.phase,!Pt&&!V&&(_.matches||Math.abs(Te-ne)<.001&&Math.abs(Me)<.02?(ne=Te,Me=0):[ne,Me]=xa(ne,Me,Te,j)),Z||(O*=Math.exp(-8*j),k*=Math.exp(-8*j));let Zt=cn(c(),1,Ct(de,0,.46)),qn=Fe?Fe.wide:J?Ct(st,0,.56):a.arrive?ft?Ct(de,.445,.69):1:Ct(de,.42,.73),hn=.046*Ct(fe/he,.86,1.48)*qn*(1-re.amount),Nt=a.update(r,Zt,Ce*5.87,H,1,Ne*qn,Zt===1?cn(Ce,we,qn):0,hn),Wt=a.arrive?.(r,B,!!J||!!Z||u.phase>0||_.matches||Te!==ne);Wt&&(Q=B-1550*Ct(a.progress,.65,1),a.freeze||H()),r.updateMatrixWorld(),(u.phase||_.matches)&&b!==F&&v[b].children.length&&(l.show(b),F=b),E&&(E.i!==b||me||ae||J||u.open)&&(E=null);let Se=1;E&&v[F].children.length?(E.ready||(l.show(F),a.invalidate?.(),E.ready=!0,(_.matches||Wt&&a.progress<=.24||!Wt&&!E.waited)&&(E=null)),E&&((!Wt||a.progress>.62)&&(E.at??=B),Se=E.at==null?0:In((B-E.at)/310,0,1),Se===1?E=null:a.freeze||H())):E&&(E.waited=!0),l.update(Nt,B,0,0,!0,null,!0),h.gallery();let Je=-(cn(.29,.385,Ct(fe/he,.83,1.65))+.36*(1-Ct(a.progress,.48,.948)))*qn;l.rig.rotation.y=Je,l.disc.position.x=-.33*Math.tan(Je),T.rotation.y=Je,T.position.set(.56*Math.sin(Je),0,.56*Math.cos(Je)),a.yaw(Je);let vt=J?Ct(st,.42,.72):Ct(de,.56,.73);l.disc.visible=vt<.015||!v[b].children.length;{let Pe=a.progress,ce=Ct(Pe,.726,.868);if(l.jewels.tube.color.setHex(7676932).lerp(new ot(16772517),ce),l.jewels.pin.color.setHex(6827528).lerp(new ot(16768901),ce),l.name.visible=E?E.ready&&Se>.24:Wt?Pe>.24:Fe?Fe.pop>0||ke<.06:!me||me.t<260||me.t>400,l.disc.visible=!Be&&!!J&&ke>=1||!!Wt&&Pe<=.62&&!E&&!!v[F].children.length,Se<1){let Ge=Math.sin(Math.PI*Se);l.jewels.tube.color.lerp(new ot(16775124),Ge),l.jewels.pin.color.lerp(new ot(16777215),Ge)}l.body.position.y=Pe<.74?0:.047*Math.sin((Pe-.74)*62)*Math.exp(-22*(Pe-.74))*(1-Ct(Pe,.87,.96));for(let Ge of l.keys)Ge.id&&(Ge.hit.material.emissiveIntensity*=ce)}let nn=J?Ct(ke,.04,.57):1-Ct(de,.66,1),Mt=Math.min(he-Math.min(48,he*.065),he*.5+.34/Re),Ot=(Mt-ge)/.72,Kt=.72,sn=$-be*Math.sqrt(Math.max(0,1-Kt**2))-be*.12*Kt,un=Math.min(ve*.79,fe*.19),_n=0,Ut=re.active||!!Ue,mt=Yd(fe,he),K=Wt?1-Ct(a.progress,.65,1):Fe?Fe.feed:1-Ct(de,.36,1),xe=2*Math.tan(r.fov*Math.PI/360)/he,De=(1-r.projectionMatrix.elements[8])*fe/2,Xe=(1+r.projectionMatrix.elements[9])*he/2,w=-.33*Math.tan(Je),G=w*Math.cos(Je)+.838*Math.sin(Je),se=.838*Math.cos(Je)-w*Math.sin(Je),te=xe*(6.4-se);M.x=De+G/te,M.y=Xe-.24/te,M.r=1.1/te,mt.behind=De,mt.crown=Xe-1.6/(xe*(6.4-.56/Math.cos(Je)));let ie=ae?.accept,ze=ae?.released?Ct(ae.age,0,ie?280:300):0;if(ae){let Pe=ae.released?Number(ie):1-Ct(ae.distance,.52,1.48);ae.pull=_.matches?Pe:cn(ae.pull,Pe,1-Math.exp(-j*23)),ae.vx*=Math.exp(-j*9),ae.vy*=Math.exp(-j*9),ae.pull>.7&&(l.name.visible=!1),ie&&ae.age>=195&&(F!==ae.i&&(F=ae.i,l.show(F)),l.name.visible=!0),l.jewels.pin.color.lerp(new ot(16777215),ae.pull)}{let Pe=(cn(mt.cut,1.45*he,re.amount)-Xe)*xe;qe.setComponents(0,1,-Pe,6.4*Pe).normalize();let ce=ne-pe;pe=ne,Ae=_.matches?0:cn(Ae,In(ce/(j+.001)*.16,-1,1),1-Math.exp(-7*j));let Ge=!!Pt||Math.abs(ce)>.006||K>0;He&&!Ge&&Qe.fill(B),He=Ge}for(let Pe=0;Pe<15;Pe++){let ce=v[Pe],Ge=Pe===b,Ze=p[Pe],ht=Ge&&(!Pt&&Math.abs(Te-ne)<.32||J)?1:0,[ct,$e]=Y[Pe];ct=+(Pe===F),$e=0,Y[Pe]=[ct,$e];let St=!1;{let yt=_.matches?0:1-Ct(B-Ke[Pe],0,615),yn=me?.t??0,Xt=ae?.from??me?.a??F,oi=ie?ae.i:me?.b??F,fn=Li(Pe-Xt),ai=Li(Pe-oi),rt=Pe===oi,Ye=Pe===Xt&&(!!me||!!ae),it=at=>at>=1&&at<=6?at:7,gt=Le?yn/600:ie?Ct(ae.age,0,425):Ct(yn,0,385),bt=cn(it(fn),it(ai),gt),An=Wt?1-Ct(a.progress,.64+.016*fn,.9+.016*fn):K,vn=fu(Pe,bt,Math.max(yt,An),fe,he,mt);yt>0&&!Wt&&(Ut=!0);let li=_.matches?10:(B-Qe[Pe])/1e3,Ss=Zd(Pe,li,1,Ae),Yn=Wt?1:Fe?Fe.pop:Ye&&ae?1-Math.max(ae.pull,ie?Ct(ae.age,0,155):0):Ye?1-In(yn/260,0,1):me?In((yn-400)/200,0,1):1,Di=Ye||rt&&(Fe||Yn>0),ho=rt&&!Di,Mi=Di?1:0,uo=Math.sin(Math.PI*Mi);if(ho){let at=Ct(yn,0,340),Ln=fu(Pe,it(fn),0,fe,he,mt),Dn=Ct(at,0,.27);vn.x=cn(Ln.x,mt.gate,Dn),vn.y=cn(Ln.y,mt.cut+mt.span*.72,at),vn.z=cn(Ln.z,1.55,Dn)+.68*Math.sin(at*Math.PI),vn.diameter=cn(Ln.diameter,mt.span*.76,Dn);for(let ci of["turn","tilt","roll"])vn[ci]=Ln[ci]*(1-Dn)}let va=vn.diameter,ut=vn.x,It=vn.y,Lt=vn.z,Sn=xe*(6.4-Lt),Bn=(1-.66*Mi)*(1-re.amount)*(1-nn*+(J!==null)),qi=(ut-De)*Sn,bn=Ct(Mi,.24,1),Si=Mi*(1.39-.39*Mi);ce.position.set(cn(qi,G,bn),cn((Xe-It)*Sn,.24,Si)+uo*.059+Ss.bob*va*Sn*Bn,cn(Lt,se,Mi)+uo*1.02),ce.scale.setScalar(cn(va*Sn/1.55,1,bn));let fo=Math.atan2(-qi,6.4-Lt)+vn.turn;if(ce.rotation.set(cn(vn.tilt,k,Mi)+Ss.tilt*Bn,cn(fo,Je+O,Mi)+uo*.21+Ss.yaw*Bn,vn.roll*(1-Mi)+Ss.roll*Bn),me&&Di&&Yn<1){l.scan(Pe,Yn);let at=Math.sin(Math.PI*Yn);l.jewels.tube.color.lerp(new ot(10485759),at),ce.position.z+=.055*at}else if(Di&&Yn<1){let at=Math.sin(Math.PI*Yn)*(1-Yn);ce.scale.multiplyScalar(Ye||Be||Fe&&ke<.5?Ct(Yn,0,1):Ct(Yn,0,.64)+.25*at),ce.position.z+=.36*at,ce.rotation.z-=.15*at}if(rt&&Se<1){let at=Math.sin(Math.PI*Se);ce.scale.setScalar(Ct(Se,0,.67)+.075*at*(1-Se)),ce.position.z+=.12*at,ce.rotation.z-=.045*at}if(ae?.i===Pe){let at=ae,Ln=.36*at.pull,Dn=cn(at.x+at.ox,M.x,Ln),ci=cn(at.y+at.oy,M.y,Ln),Zs=_.matches?1:Ct(B-at.start,0,145),xr=cn(at.z,2.54,Zs),Js=xe*(6.4-xr),Ac=cn(at.width*(1+.13*Zs),1.36/te,at.pull)*Js/1.55,po=_.matches?0:Math.sin(ze*Math.PI),_r=ie&&!_.matches?Math.sin(In((at.age-165)/265,0,1)*Math.PI*2)*(1-Ct(at.age,180,430)):0;ce.position.lerpVectors(at.point.set((Dn-De)*Js,(Xe-ci)*Js,xr),ce.position,ze),ce.position.z+=po*.15+.105*_r,ce.position.y+=po*.095+.025*_r,ce.scale.setScalar(cn(Ac,ce.scale.x,ze));let Ec=_.matches?0:Math.sin((B-at.start)*.006)*.045;at.pose.setFromEuler(at.euler.set(.08+at.vy*.18,cn(.12,Je,at.pull)-at.vx*.21,Ec-at.vx*.11)),at.pose.slerp(at.initial,1-Zs),ce.quaternion.slerp(at.pose,1-ze),ce.rotation.z+=.048*_r}if(Ue){let at=Ue.poses[Pe];ce.position.lerp(at.at,Ie),ce.scale.lerp(at.scale,Ie),ce.quaternion.slerp(at.orientation,Ie)}if(!u.phase){Ze.tabIndex=Ge?0:-1,A.copy(ce.position).project(r);let at=(A.x+1)*fe/2,Ln=(1-A.y)*he/2,Dn=1.55*ce.scale.x/(xe*(6.4-ce.position.z)),ci=(Ln-mt.cut)/Math.max(.001,Dn);if(ce.visible=!(Fe&&rt&&!Yn)&&(!Ye||Yn>0)&&ci<1.05&&Ln>-Dn&&(!Ge||!l.disc.visible),ce.visible&&!ce.children.length&&(nt[Pe]=!0),ce.visible&&ce.children.length){!Di&&at<fe*.51&&a.shadow(at/fe,Ln/he,Dn/he,l.frameColor(Pe)),!Wt&&li<3.55&&(Ut=!0);let Js=1-Ct(Math.abs(ci),.18,.69);ho&&(_n=Math.max(_n,Js))}let xr=!(ce.position.z<0&&Ln>=mt.crown)&&!me&&ce.visible&&ce.children.length>0&&!Wt&&!J&&ci<.14&&Ln>=0;Ze.style.pointerEvents=xr?"auto":"none",Ze.style.width=Ze.style.height=Math.max(44,Dn)+"px",Ze.style.transform="translate3d("+at+"px,"+Ln+"px,0) translate(-50%,-50%)",Ze.style.clipPath=ce.position.z<0?"inset(0 0 "+Math.max(0,Ln+Math.max(44,Dn)/2-mt.crown)+"px 0)":"",Ze.style.zIndex=Di?"3":ce.position.z>0?"2":"1";continue}}if(u.phase>0){{let yn=_.matches?1:Ct(B-Ke[Pe],0,615);ce.children.length||(nt[Pe]=!0),yn<1&&(Ut=!0),Ze.style.clipPath="",u.place(Pe,ce,B,xe,De/fe-.5,fe,he,Ge,Xe,yn)}ce.visible=ce.scale.x>1e-4;let yt=ce.children[0]?.children[0];yt?.userData.outer&&(yt.geometry=re.amount>.94||ct>.12?yt.userData.full:yt.userData.outer);continue}Ze.tabIndex=Ge?0:-1,A.copy(ce.position).project(r);let Bt=(A.x+1)*fe/2,dt=(1-A.y)*he/2,wt=1.55*ce.scale.x/(Re*(6.4-ce.position.z)),kt=St&&dt-wt*.65>Mt||dt+wt*.62<0||dt-wt*.62>he||Bt+wt*.62<0||Bt-wt*.62>fe,tt=ce.position.z<0&&Math.abs(Bt-fe*(.5+Ne))+wt*.55<.21/Re&&Math.abs(dt-he/2)+wt*.55<.25/Re;ce.visible=vt>=.015&&wt>1&&!kt&&!tt&&(!l.disc.visible||!Ge);let zt=ce.children[0]?.children[0];zt?.userData.outer&&(zt.geometry=ct>.12?zt.userData.full:zt.userData.outer),Ze.style.pointerEvents=ce.visible&&(!St||dt<Mt)&&(ce.position.z>0||Math.abs(dt-he/2)>.29/Re)&&wt>18?"auto":"none",Ze.style.width=Ze.style.height=Math.max(44,wt)+"px",Ze.style.transform="translate3d("+Bt+"px,"+dt+"px,0) translate(-50%,-50%)",Ze.style.zIndex=ct>.5?"2":"1"}if(a.gate(mt.gate/fe,1-mt.cut/he,mt.span*cn(.88,1,mt.wide)/he,_n,(Be?1-Ct(ke,.68,1):1)*qn*(1-re.amount)*Ct(a.progress,.44,.61)),R&&a.reframe(r,R.amount,!0),y.draw(re.amount,()=>{{let Pe=!R&&!E&&!ae&&!me&&!Wt&&!J&&de>=1&&!l.disc.visible&&!re.amount&&!l.keys.some(ce=>ce.held||B-ce.pressed<340);return a.compose(i,r,o,!0,Pe?F:null)}a.draw(i,r),Wt&&(i.clippingPlanes=[a.clip]),(!Wt||a.clip.constant>-1.72)&&i.render(o,r),Wt&&(i.clippingPlanes=[])}),Wt&&a.progress<=.62){window.landCabinet();return}if(i.clearDepth(),i.clippingPlanes=[qe],t?.tick(B),n?.(!me&&!Wt&&!J&&!E&&!ae&&!Z&&!u.phase&&de>=1,S),i.render(S,r),me&&(l.scan(me.a,1),l.scan(me.b,1)),i.clippingPlanes=[],Wt){window.landCabinet();return}if(window.landCabinet(),ke===1){let Pe=J.done;J=null,L=!1,Pe();return}(de<1||J||V||Ut||B<Oe||!Pt&&ne!==Te||!Z&&Math.abs(O)+Math.abs(k)>.002)&&H()}function H(){L&&!q&&(q=requestAnimationFrame(U))}function oe(){L&&(ue(),H())}window.addEventListener("resize",oe),new ResizeObserver(oe).observe(d);function N(B,j){let re=Math.min(46,Math.max(21,.24/Re/5.55)),Ie=0;for(let de of l.keys.slice(1)){de.hit.getWorldPosition(A).project(r);let Be=Math.hypot(B-(A.x+1)*fe/2,j-(1-A.y)*he/2);Be<re&&(Ie=de.id,re=Be)}return Ie||f(h.targets(),B,j)}function le(){Te=Math.round(ne),ye(Li(Te),!0)}d.onpointerdown=B=>{if(ae||u.phase||u.open||J||Z||B.button!==0||!L)return;let j=p.indexOf(B.target.closest("button"));Le?le():ne=Te,Me=Oe=0,Z={id:B.pointerId,i:j,x:B.clientX,y:B.clientY,turn:O,moved:!1,origin:ne,speed:0,time:B.timeStamp},d.setPointerCapture(B.pointerId)},d.onpointermove=B=>{if(!Z||B.pointerId!==Z.id)return;let j=B.clientX-Z.x,re=B.clientY-Z.y;if(!Z.moved){if(Math.hypot(j,re)<5)return;if(!me&&Z.i>=0&&Z.i!==F&&v[Z.i].visible){if(j>0&&j>Math.abs(re)*.29||v[Z.i].position.z<0&&re>0){let Ie=v[Z.i],de=Ie.position.z;A.copy(Ie.position).project(r),ae={i:Z.i,from:F,radius:Math.min(M.r,.74*Math.hypot(Z.x-M.x,Z.y-M.y)),start:performance.now(),time:Z.time,x:Z.x,y:Z.y,ox:(A.x+1)*fe/2-Z.x,oy:(1-A.y)*he/2-Z.y,z:de,width:1.55*Ie.scale.x*he/((6.4-de)*2*Math.tan(r.fov*Math.PI/360)),initial:Ie.quaternion.clone(),pose:new zn,point:new W,euler:new fi,pull:0,age:0,accept:!1,released:!1}}else if(Math.hypot(j,re)<13)return}Z.moved=!0,Z.rotate=Z.i===b&&Math.abs(j)>Math.abs(re),Z.horizontal=Math.abs(j)>1.25*Math.abs(re),Z.origin=ne}if(ae){z(B),H();return}if(Z.horizontal){O=In(Z.turn+j*.002,-.23,.23),H();return}if(Z.rotate)O=In(Z.turn+j*.011,-1.21,1.21),k=In(re*.004,-.38,.38);else{Z.scrub=!0,Oe=0;let Ie=(Z.horizontal?-j:re)/We;Le=!_.matches;let de=Z.origin+Ie,Be=Math.max(4,B.timeStamp-Z.time);Z.speed=cn(Z.speed,In((de-ne)*1e3/Be,-15,15),1-Math.exp(-Be/38)),Z.time=B.timeStamp,ne=de,Me=0,le()}H()};function ee(B,j){let{scrub:re,time:Ie,origin:de}=Z;ae?(j||z(B),ae.released=!0,ae.accept=!j&&ae.distance<=1,ae.accept&&(ne=Te=Ms(Te,ae.i),Me=0,ye(ae.i))):re&&(Me=j||_.matches||B.timeStamp-Ie>85?0:Z.speed,Te=j?Math.round(de):qd(ne,Me),Me=In(Me,-6,6),Le||ye(Li(Te))),Z=null,H()}d.onpointercancel=B=>{Z&&ee(B,!0)},d.onlostpointercapture=d.onpointercancel,d.onpointerup=B=>{if(B.pointerId!==Z?.id)return;let{moved:j,i:re,x:Ie}=Z,de=!ae&&Z.horizontal&&Math.abs(B.clientX-Z.x)>Math.min(fe*.2,106);if(ee(B,!1),de){m(B.clientX<Ie?5:4);return}if(!j){let Be=N(B.clientX,B.clientY);Be?(l.keys[Be]&&(l.keys[Be].pressed=performance.now()),H(),m(Be)):d.dataset?.photo!=null?m(9):d.dataset?.band!=null?p[b].click():re>=0&&p[re].click()}},d.addEventListener("wheel",B=>{if(!L||ae||Z||J||B.ctrlKey||d.inert||(B.preventDefault(),u.open||u.phase))return;let re=(Math.abs(B.deltaX)>Math.abs(B.deltaY)?B.deltaX:B.deltaY)*(B.deltaMode===1?20:B.deltaMode===2?he:1);if(re){if(!_.matches){let Ie=performance.now();Le||(ne=me?Ms(ne,me.a)+me.t/600:Ms(ne,F),Me=0),Ie>=Oe&&(je=Le?Te:ne),Le=!0,je+=In(re/182,-4,4),Te=Math.round(je),Oe=Ie+135,H();return}if(_.matches){D(Li(Te+Math.sign(re)));return}ne+=In(re/Math.min(120,We),-2,2),Me=0,Oe=performance.now()+85,le(),H()}},{passive:!1}),p.forEach((B,j)=>{let re=Ie=>{u.open&&u.highlight(Ie)&&H(),Ie>=0&&!u.phase&&!_.matches&&!Z&&(Qe[Ie]=performance.now(),H())};B.onpointerenter=B.onfocus=()=>re(j),B.onpointerleave=B.onblur=()=>re(-1)});function Ee(B,j=b,re=!1){B&&!u.phase&&(ae||me||a.opening)&&!re&&!_.matches&&(Ue={at:performance.now(),poses:v.map(Ie=>({at:Ie.position.clone(),scale:Ie.scale.clone(),orientation:Ie.quaternion.clone()}))}),Le=!1,ae=null,me=null,Z=null,Oe=Me=O=k=0,!B&&j!==b&&(ye(j,!0),Y.forEach((Ie,de)=>Y[de]=[de===b?1:0,0])),ne=Te=Ms(ne,b),u.move(B,re),H()}return{get running(){return L},guide(B,j){R={amount:j},B!==b&&(b=B,Te=Ms(ne,B),Me=0,Oe=0),H()},endGuide(){R=null,a.invalidate?.(),H()},get exhibit(){return!u.phase&&!me&&!ae&&v[F].visible&&F===b?v[F].children[0]:null},arrange:Ee,get columns(){return u.cols},exchange:D,wake:H,resize:oe,stop(){R=null,ae=null,L=!1,u.move(!1,!0),y.reset(),document.querySelector("#gridbar").hidden=!0,Z=null,J&&J.done(),J=null,cancelAnimationFrame(q),q=0},async load(B){if(!v[B].children.length){let j=await s(B),re=B===b?null:await P;if(re){let Ie=j.children[0],de=Ie.geometry,Be=new Ft;Be.setAttribute("position",de.attributes.position),Be.setAttribute("normal",de.attributes.normal),Be.setIndex(re[B]),Be.boundingSphere=de.boundingSphere,Ie.userData={outer:Be,full:de}}v[B].children.length||(nt[B]&&L&&(Ke[B]=performance.now()),nt[B]=!1,v[B].add(j))}H()},start(B,j,re=!1){a.invalidate?.(),L=!0,F=b=B,X=performance.now(),Q=X-(re?1550:j?1020:710*c()),J=Z=null,E=v[B].children.length?null:{i:B,ready:!1,waited:!1},Le=!1,Ue=ae=null,V=!1,ft=!j,me=null,Ae=0,pe=B,Qe.fill(X),He=!1,Ke.fill(-1e5),ne=Te=B,O=k=Me=Oe=0,v.forEach((Ie,de)=>Y[de]=[B===de?1:0,0]),ue(),H()},leave(B=!1){return new Promise(j=>{ae=null,Z=null,Oe=0,J={start:performance.now(),done:j,printing:B},H()})}}}var _a;function tp(i,e){let t=_a?.domElement||document.createElement("canvas");_a??=new to({canvas:t,alpha:!0,antialias:!0});let n=_a.getContext(),s=n.getExtension("WEBGL_debug_renderer_info"),r=s&&/swiftshader|llvmpipe|software/i.test(n.getParameter(s.UNMASKED_RENDERER_WEBGL)),o=new di,a=new $t,l=new Un;o.add(a),l.position.z=1050,t.ariaHidden="true",t.className="receiver";let c=matchMedia("(prefers-reduced-motion:reduce)"),h=matchMedia("(max-height:520px) and (min-aspect-ratio: 5/4)");o.add(new or(16774371,16749659,1.8));let f=new zs(16774625,2.4);f.position.set(-4,6,3),o.add(f);let d=[],p=new Set,g=new $t,_,m=!1;function u(me,Ae){let pe=_.geometry;pe.boundingBox||pe.computeBoundingBox();let He=pe.boundingBox.getSize(new W),ae=pe.boundingBox.getCenter(new W),Ue=186;_.scale.set((me+36)/He.x,(Ae+50)/He.y,Ue/He.z),_.position.copy(ae).multiply(_.scale).negate().add(new W(0,-9,-Ue/2-1)),g.visible=!1,a.add(_)}e.then(me=>{!me||m||(_=me.clone(),u(...ne()),je())});let y=me=>(p.add(me),me),S=(me,Ae,pe,He,ae,Ue)=>{let E=new _t(y(Ae),y(pe));return E.position.set(He,-ae,Ue),me.add(E),E};function v(me,Ae=0,pe=0){return y(new mn({uniforms:{paint:{value:new ot(me).convertLinearToSRGB()},metal:{value:Ae},lit:{value:pe}},vertexShader:`varying vec3 N,V; varying vec2 xy;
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
   }`}))}let C=v(16774121,1),A=v(16755779,.95),x=v(16767908),T=v(2364177),P=v(919302),I=v(12789521),R=v(16749589,0,.8),L=v(16767863,0,1),q=v(10835745,.55),b=new Map;function F(me,Ae,pe,He,ae,Ue,E,M,z,Y){let ue=[Ae,pe,He,ae,Ue].join("/");if(!b.has(ue)){let ye=[],D=[],U=[],H=ae>18?9:5,oe=4*(H+1);for(let le=0;le<=4;le++){let ee=Math.max(0,le-1)*Math.PI/6,Ee=ae-Ue+Ue*Math.cos(ee),B=le===0?-He-Ue:-Ue+Ue*Math.sin(ee);for(let j=0;j<4;j++)for(let re=0;re<=H;re++){let Ie=(j+re/H)*Math.PI/2,de=Math.cos(Ie),Be=Math.sin(Ie);ye.push((j===0||j===3?1:-1)*(Ae/2-ae)+Ee*de,(j<2?1:-1)*(pe/2-ae)+Ee*Be,B),D.push(de*Math.cos(ee),Be*Math.cos(ee),Math.sin(ee));let ke=j*(H+1)+re,Fe=le*oe+ke,st=le*oe+(ke+1)%oe;le>0&&U.push(Fe-oe,st-oe,Fe,Fe,st-oe,st),le===4&&U.push(Fe,st,5*oe)}}ye.push(0,0,0),D.push(0,0,1);let N=new Ft;N.setAttribute("position",new At(ye,3)),N.setAttribute("normal",new At(D,3)),N.setIndex(U),b.set(ue,N)}return S(me,b.get(ue),E,M,z,Y)}function O(me,Ae,pe,He,ae,Ue,E){let M=S(me,new On(Ae,Ae,pe,Ae<1?6:Ae<6?20:48),He,ae,Ue,E-pe/2);return M.rotation.x=Math.PI/2,M}function k(me,Ae,pe,He,ae,Ue,E){return S(me,new Kn(Ae,pe,6,36),He,ae,Ue,E)}function Z(me,Ae,pe,He,ae,Ue,E){let M=document.createElement("canvas");M.width=Ae*4,M.height=pe*4;let z=M.getContext("2d");z.scale(4,4);let Y=y(new Oi(M));Y.colorSpace=Jt;let ue=S(me,new Tn(Ae,pe),new Mn({map:Y,transparent:!0,depthWrite:!1}),He,ae,Ue),ye=()=>{z.clearRect(0,0,Ae,pe),z.save(),E(z,Ae,pe),z.restore(),Y.needsUpdate=!0};return ye(),{obj:ue,update:ye}}function Q(me,Ae,pe,He,ae,Ue,E,M=!1){me.fillStyle=E,me.textAlign="center",me.textBaseline="middle",me.font=(M?"italic ":"")+"900 "+Ue+"px Arial, sans-serif",me.lineWidth=Ue*.033,me.strokeStyle=E,me.lineJoin="round",me.strokeText(Ae,pe,He+Ue*.045,ae),me.fillText(Ae,pe,He+Ue*.045,ae)}function X(){o.remove(a),a.clear(),g.clear(),o.add(a);for(let me of p)me.dispose();p.clear(),b.clear(),d.length=0}let J=i.querySelector("h2"),fe=i.querySelector(".kit-head button"),he=[...i.querySelectorAll("fieldset")],$=[...i.querySelectorAll(".kit-actions button")],ge=$.length===1,be=0,_e=0,ve=0,Ne=0,we=0,Ce=0,Re=0,We;function ne(){return h.matches?[604,272]:[360,ge?329:382]}function Te(){let me=h.matches,[Ae,pe]=ne();a.add(g),_&&u(Ae,pe);let He=-pe/2,ae=pe/2,Ue=Ae/2;We=(Ae+82)/(pe+100),i.style.setProperty("--ratio",String(We)),l.aspect=We,l.fov=2*Math.atan((pe+100)/2100)*180/Math.PI,l.near=50,l.far=1600,l.updateProjectionMatrix();let E=(D,U,H,oe,N,le=4)=>F(a,Ae-D*2,pe-D*2,le,H,oe,N,0,0,U);F(g,Ae,pe,50,46,17,I,0,0,-19),F(g,Ae-8,pe-8,26,45,11,x,0,0,-7),E(13,-.7,40,4,C,28),E(17,-.4,36,2,P),E(19,0,34,2,q),E(21,1,32,1.5,R),E(23,1.7,30,1,L),E(24.6,2,28.5,1,R),E(26,2.5,27,1.5,T);for(let D of[-1,1]){let U=S(g,new On(18,16,16,24),C,D*(Ue-60),ae+4,-35);S(U,new On(16,15,4,24),P,0,9,0)}let M=He+53;for(let D=0;D<3;D++)F(a,24+D*7,2.7,1,1.3,.85,A,-126+D*-4,M+(D-1)*6,5);Z(a,201,47,-2,M,4,(D,U,H)=>{D.shadowColor="#ff6900",D.shadowBlur=22,Q(D,J.textContent.toUpperCase(),U/2,H/2,181,32,"#ffe9a6",!0)});let z=Ue-60;O(a,20,4,P,z,M,6),k(a,17.5,2,C,z,M,7);let Y=new $t;a.add(Y),Y.position.set(z,-M,0),F(Y,32,32,4,16,4,I,0,0,13),Z(Y,24,24,0,0,13.6,D=>{D.fillStyle="#ffefc9",D.fill(new Path2D("M2 10L10 2V7C19 7 22 12 22 21H17C17 14 15 12 10 12V17Z"))}),d.push({el:fe,cap:Y,x:z,y:M,w:44,h:44});function ue(D,U,H,oe,N,le,ee){let Ee=D.querySelector("input");F(a,oe+3,N+4,2,13,2,P,U,H+1,4.8),F(a,oe,N,3,12,2.5,C,U,H,7.5),F(a,oe-5,N-5,2,10,1.3,P,U,H,8);let B=new $t;a.add(B),B.position.set(U,-H,0);let j=v(16757057);F(B,oe-10,N-10,6,8,4.6,j,0,0,18);let re={el:D,cap:B,input:Ee,x:U,y:H,w:oe,h:N,plastic:j,action:ee};if(Ee){let Ie=-oe/2+16;O(B,4.6,1,q,Ie,0,19),re.lamp=O(B,3.25,1,L,Ie,0,19.6)}re.text=Z(B,oe-12,N-12,0,0,18.3,(Ie,de,Be)=>{let ke=Ee&&!Ee.checked?"#fff1d0":"#1e100a";if(Ee)Q(Ie,le,de/2+5,Be/2,de-32,le.length<5?22:18,ke);else{let Fe=D.querySelector("svg path");Ie.save(),Ie.translate(10,Be/2-12),Ie.strokeStyle=ke,Ie.lineJoin="round",Ie.lineWidth=2.4,Ie.stroke(new Path2D(Fe.getAttribute("d"))),Ie.restore(),Q(Ie,le,de/2,Be/2,de-76,22,ke),Ie.translate(de-22,Be/2),Ie.fillStyle=ke,Ie.fill(new Path2D("M-3 -11H3V-4H8L0 4L-8 -4H-3ZM-11 6H11V10H-11Z"))}}),d.push(re)}he.forEach((D,U)=>{let H=me?(U?1:-1)*132:0,oe=me?-18:He+(U?203:129),N=me?124:139,le=D.querySelector("legend").textContent.toUpperCase();Z(a,254,22,H,oe-36,4,(ee,Ee,B)=>{ee.letterSpacing="2px",Q(ee,le,Ee/2,B/2,204,13,"#ffe9c4");let j=Math.max(10,(Ee-Math.min(204,ee.measureText(le).width))/2-10);ee.fillStyle="#f69a39",ee.fillRect(0,11,j,1.4),ee.fillRect(Ee-j,11,j,1.4)}),D.querySelectorAll("label").forEach((ee,Ee)=>ue(ee,H+(Ee?1:-1)*(N/2+3),oe,N,48,ee.textContent))}),F(a,Ae-71,8,2,4,3.5,C,0,me?20:He+239,9),$.forEach((D,U)=>ue(D,me&&!ge?U?132:-132:0,me?65:He+272+53*U,me?ge?521:257:289,51,D.textContent,D.dataset.scope==="collection"?"#ffab32":"#a1e5b2")),a.updateMatrixWorld();let ye=new W;a.traverse(D=>{D.isMesh&&!D.material.transparent&&(D.renderOrder=-D.getWorldPosition(ye).z)}),Me()}function Me(){let me=r?1:Math.min(2.5,Math.max(1.5,devicePixelRatio)),Ae=Math.round(i.clientWidth*me),pe=Math.round(i.clientHeight*me);(t.width!==Ae||t.height!==pe)&&_a.setSize(Ae,pe,!1),qe(performance.now())}let Oe=new W;function Le(me){let{el:Ae,cap:pe,w:He,h:ae}=me;Oe.set(0,0,15).applyMatrix4(pe.matrixWorld).project(l),Ae.style.left=(Oe.x+1)*50+"%",Ae.style.top=(1-Oe.y)*50+"%",Ae.style.width=100*He/(ne()[0]+82)+"%",Ae.style.height=100*ae/(ne()[1]+100)+"%"}function je(){be||(be=requestAnimationFrame(qe))}function qe(me){be&&cancelAnimationFrame(be),be=0;let Ae=c.matches||r?1:Math.min(1,Math.max(0,(me-_e)/430)),pe=c.matches||r?1:1-Math.exp(-Math.min(65,me-ve)/56);ve=me,Ne+=(Ce-Ne)*pe,we+=(Re-we)*pe;let He=Ae<1||Math.abs(Ce-Ne)+Math.abs(Re-we)>.001;a.rotation.set(.103+we,Ne-.137-.32*(1-Ae)**3,0),a.position.set(0,0,-45*(1-Ae)**3);for(let ae of d){let{el:Ue,input:E,cap:M,plastic:z,lamp:Y,text:ue,action:ye}=ae,D=E?.checked;z&&ae.state!==!!D&&(ae.state=!!D,Y&&(Y.material=D?L:P),z.uniforms.paint.value.set(ye||(D?"#ffab36":"#4c2518")).convertLinearToSRGB(),ue.update());let U=Ue.matches(":active")?-4:D?-2.8:Ue.matches(":hover")?1.6:0;M.position.z+=(U-M.position.z)*pe,Math.abs(U-M.position.z)>.05&&(He=!0)}_a.render(o,l);for(let ae of d)Le(ae);He&&je()}function Qe(me){let Ae=i.getBoundingClientRect();Ce=c.matches?0:((me.clientX-Ae.left)/Ae.width-.5)*.095,Re=c.matches?0:((me.clientY-Ae.top)/Ae.height-.5)*.076,je()}function nt(){Ce=Re=0,je()}function Ke(){X(),Te()}let V={pointercancel:nt,pointermove:Qe,pointerleave:nt,pointerdown:je,pointerup:je,change:je};i.prepend(t),i.classList.add("physical"),_e=performance.now(),Te();for(let[me,Ae]of Object.entries(V))i.addEventListener(me,Ae);h.addEventListener("change",Ke);let ft=new ResizeObserver(Me);return ft.observe(i),()=>{m=!0,ft.disconnect(),h.removeEventListener("change",Ke);for(let[me,Ae]of Object.entries(V))i.removeEventListener(me,Ae);cancelAnimationFrame(be),X()}}window.startDiner=async function(i,e){let{frames:t,select:n,sound:s,colors:r,initial:o,getPage:a,getBase:l}=i,c=K=>document.querySelector(K),h=c("#scene"),f=c("#notes"),d=matchMedia("(prefers-reduced-motion:reduce)"),p=new to({canvas:h,alpha:!0,antialias:!1});p.autoClear=!1,p.localClippingEnabled=!0;let g=p.getContext(),_=g.getExtension("WEBGL_debug_renderer_info"),m=_&&/swiftshader|llvmpipe|software/i.test(g.getParameter(_.UNMASKED_RENDERER_WEBGL)),u=new Un(42,1,.1,80),y=new di,[S,v]=[await Xd(),Wd()];v.mapping=Gs,y.environment=v,y.environmentIntensity=.75,y.add(new or(16771534,15508600,.72));for(let[K,xe,De,Xe,w]of[[-4,5,4,16770759,2.1],[4,1,3,16763286,1.2],[1,4,-3,16773839,3]]){let G=new zs(Xe,w);G.position.set(K,xe,De),G.intensity*=.44,y.add(G)}let C=new zs(16749908,.31);C.position.set(-3,-1,1),y.add(C);let A=new Map;function x(K){let xe=e.photo(K);if(!A.has(xe)){let De=new Oi(xe);De.colorSpace=Jt,A.set(xe,De)}return A.get(xe)}let T=Td(y,t,x,i.lang()),P=[];function I(){let K=new Set;t.forEach((xe,De)=>{if(!T.models.has(De))return;let Xe=x(De);K.add(Xe),T.models.get(De).children[1].material.map=Xe});for(let[xe,De]of A)K.has(De)||(De.dispose(),A.delete(xe));S.invalidate?.(),Nt()}let R=0,L="",q=o(),b,F=0;async function O(K){return P[K]||(P[K]=Promise.all([e.develop(K),fetch(String(K+1).padStart(2,"0")+".bin").then(xe=>{if(!xe.ok)throw Error("mesh");return xe.arrayBuffer()})]).then(([,xe])=>{T.parse(xe,K),T.recolor(K,r(K))}).catch(xe=>{throw P[K]=null,xe})),await P[K],T.exhibit(K)}let k=c(".stack"),Z=t.map((K,xe)=>{let De=document.createElement("button");return De.ariaLabel=K.title,De.tabIndex=xe===o()?0:-1,De.onclick=Xe=>{if(!(Xe.detail&&!i.overview())){if(i.overview()){s.click(),i.arrange(!1,xe);return}xe===o()?(k.dataset.band!=null&&i.setBand(+k.dataset.band),i.openFrame()):Je(xe)}},k.append(De),De});function Q(){p.setPixelRatio(devicePixelRatio);let K=innerHeight;p.setSize(innerWidth,K,!1),u.aspect=innerWidth/K}let X=0,J=0,fe=0,he=0,$=!1,ge=0,be=!1,{clamp:_e,lerp:ve,smoothstep:Ne}=rn,we=kd(T,i,Nt);pa();let Ce=new URLSearchParams(location.search).get("quality"),Re=0,We,ne=0,Te=0,Me=0,Oe,Le=!1,je=!1,qe=Ce==="cached"||m&&Ce!=="ultra";qe&&S.reduceSamples();function Qe(){Oe?.clear(),Le=!1,Me=0}function nt(K,xe,De,Xe,w,G){let se=u.aspect,te=G??(w?+(w.page==="files"):Ne(K,.54,1));Le=qe&&te===1&&K>=1,ne=te;let ie=we.update(G==null?K:Math.min(K,G*.59),De,d.matches,Xe,w);if(We&&(We.root.visible=te>0),S.traverse(te),T.rig.visible=te<.999,!te)return ie;We||(We=cu(y,T,i,we.backing,Nt,ro)),We.root.visible=!0;let ze=se<1.25,Pe=ze?Math.max(.94,.674/se):Math.max(.81,1.16/se),ce=ze?0:Math.min(.147,.26/se),Ge=ve(mr(se),Tc(se,0),Xe);S.update(u,1,1,Nt,1,ce*te,ve(Ge,Pe,te)+.051*Math.sin(Math.PI*te),ve(.012*Xe,ze?-.045:0,te)),u.position.x=5.9*te,u.updateMatrixWorld();let Ze=We.update(q,K,xe,d.matches,ze,!!w,we.backTarget,Le,qe?te:0,w?i.feed.step:K);return ie||Ze}function Ke(){ne=0,S.traverse(0),T.rig.visible=!0,We&&(We.root.visible=!1)}let V=document.createElement("button");V.id="add-ink",V.type="button",V.hidden=!0,V.setAttribute("aria-haspopup","dialog"),V.onclick=()=>nn(8),document.body.append(V);let ft=new W,me=new W;function Ae(){let K=we.addKey;if(!K||ne>0||$||re||a()||L!=="detail"){V.hidden=!0;return}ft.set(0,0,.044).applyMatrix4(K.matrixWorld).project(u),me.set(.17,0,.044).applyMatrix4(K.matrixWorld).project(u);let xe=Math.max(24,Math.ceil(Math.abs(me.x-ft.x)*innerWidth/2)+2),De=(1+ft.x)*innerWidth/2,Xe=(1-ft.y)*innerHeight/2,w=[Math.round(De-xe),Math.round(Xe-xe),xe*2].join("/");V.dataset.at!==w&&(V.dataset.at=w,V.style.width=V.style.height=xe*2+"px",V.style.transform="translate("+Math.round(De-xe)+"px,"+Math.round(Xe-xe)+"px)"),V.hidden&&(V.setAttribute("aria-label",i.t("Add color","A\xF1adir color","Afegeix un color")),V.hidden=!1)}let pe=new W;function He(K,xe,De){ne>.5&&We&&(K=re?We.keys:[...We.keys,...We.targets.filter(([G])=>G!==9)]);let Xe=1/0,w=0;for(let[G,se,te,ie]of K){se.getWorldPosition(pe);let ze=innerHeight,Pe=ze/((6.4-pe.z)*2*Math.tan(u.fov*Math.PI/360));pe.project(u);let ce=Math.abs((pe.x+1)*innerWidth*.5-xe),Ge=Math.abs((1-pe.y)*ze*.5-De),Ze=ce*ce+Ge*Ge;ce<Math.max(21,te*Pe)&&Ge<Math.max(21,ie*Pe)&&Ze<Xe&&(Xe=Ze,w=se.userData.disabled?0:G)}return w}let ae=Rd(u,Nt);function Ue(){return L==="gallery"?Y.exhibit?.children.slice(0,2):ne>.5?We?.subject:X<.44?we.exhibit?.children.slice(0,2):null}function E(K=!1,xe,De){let Xe=Ue()?.[1];if(!(!Xe?.visible||re||$||a()||i.overview()||d.matches||!be))return ae.start(Xe,t[o()].loading==="left",L==="gallery"?"gallery":ne>.5?"printer":"drawer",K,xe,t[o()].wideRight,De),!0}for(let K of["pointerdown","wheel","keydown","pagehide"])window.addEventListener(K,()=>{document.getElementById("darkroom")||ae.finish()},{capture:!0,passive:!0});d.addEventListener("change",ae.finish);let M=Ad(u,i,Nt);function z(K,xe){let De=K&&!ae.active&&!$&&L==="gallery"&&Ue()?.[1];M(De,xe)}let Y=ep({gpu:p,env:v,cam:u,instant:ae,badge:z,scene:y,m:T,film:S,fetchModel:O,getPosition:()=>1,game:we,extraHit:He},k,Z,(K,xe)=>{xe||s.click(),n(K)},d,nn),ue=new Map,ye=null,D=null,U=-1,H=0;window.addEventListener("pointerdown",()=>{D=null,delete k.dataset.band,delete k.dataset.photo},!0),Pd({cam:u,canvas:h,surface:k,api:{...i,hasPhoto:()=>!1,routePhotoTap(){return L!=="gallery"?!1:(k.dataset.photo="1",!0)}},wake:Nt,enabled:()=>be&&!$&&!re&&!a()&&!i.overview()&&!b,subject:Ue,pickBand(K,xe){ne>.5||(D={id:xe.pointerId,n:K},L==="gallery"&&(k.dataset.band=String(K)))}});let oe=0,N=0,le=0,ee=null;function Ee(K){N=oe,le=performance.now(),ee=K,f.classList.toggle("leaving",!!K),ke()}let B=0,j=0,re=!1,Ie=null,de=0;function Be(K){return K>=5?.71:K>=3?.82:K>=2.67||K>=1.97&&K<2.2?.48:.93}function ke(){re&&!j&&(j=requestAnimationFrame(Fe))}function Fe(K){if(j=0,!re||!a()||document.body.classList.contains("at-downloads"))return;let xe=i.paperState(),{page:De,progress:Xe}=xe,w=d.matches?1:Ne(K-le,0,ee?350:460);oe=ve(N,ee?0:1,w),w<1&&ke(),xe.arrive=1,xe.amount=.5,we.before(K),T.update(1,K,0,0,!0),S.update(u,1,1,ke,1,0,Math.max(.705,.515/u.aspect),.012);let G=De==="files"?Math.max(1,Xe):Xe,se=G-(Ie??G),te=Be(Ie)*_e((K-de)/1e3,.001,.052);Ie=Ie===null||d.matches||De!=="files"||Math.abs(se)>1.65?G:Ie+_e(se,-te,te),de=K,Math.abs(Ie-G)>1e-4&&ke();let ie=nt(Ie,K,.025,1,xe);if(S.reframe(u,oe),w<1&&(Le=!1),Se(K),window.landCabinet(),(ie||K<he)&&ke(),ee&&w===1){let ze=ee;ee=null,ze()}}function st(K){if(!re||d.matches)return K();ee||Ee(K)}async function Pt(){if(ye=null,U=-1,++H,clearTimeout(Ut),!a()||!be||$)return;let K=++B;V.hidden=!0,Ie=null,Qe(),re=!0,b=null,we.finishChange(),T.stop(),Y.stop(),ee=null,f.classList.remove("leaving"),cancelAnimationFrame(F),F=0;let xe=await O(o());K!==B||!a()||(q=o(),T.recolor(q,r(q)),T.show(q),we.set(q,xe),a()==="casting"&&we.loadCasting().then(ke).catch(console.error),Ee(null))}function Zt(){re&&(ee=null,oe=0,hn=null,++B,re=!1,Qe(),cancelAnimationFrame(j),j=0,we.endRead(),T.heightLimit.value=999)}function qn(K){if(K===5)return i.download();if(K===4)return i.back();if(K===2)return i.navigate("color");if(K===1||K===3)if(a()==="files"){let xe=[0,.5,1,1.3,2.24,3.72,4.55,5.92,6.42,7],De=i.feed.step;i.feed.seek(K===1?xe.findLast(Xe=>Xe<De-.02)??0:xe.find(Xe=>Xe>De+.02)??7)}else f.scrollBy({top:(K===1?-1:1)*f.clientHeight*.65,behavior:d.matches?"instant":"smooth"})}h.addEventListener("wheel",K=>{!re||K.ctrlKey||(K.preventDefault(),f.scrollTop+=K.deltaY*(K.deltaMode===1?18:1))},{passive:!1});let hn;h.addEventListener("pointerdown",K=>{if(!re||K.button!==0)return;let xe=T.keys.slice(1).map(Xe=>[Xe.id,Xe.hit,Xe.id===2?.31:.22,.2]),De=i.feed.view.amount>=.82?0:He(xe,K.clientX,K.clientY);hn={id:De,x:K.clientX,y:K.clientY,top:f.scrollTop},h.setPointerCapture(K.pointerId),De&&T.keys[De]&&(T.keys[De].pressed=performance.now(),he=performance.now()+350,ke())}),h.addEventListener("pointermove",K=>{if(!re||!hn)return;let xe=hn.y-K.clientY;Math.abs(xe)>5&&Math.abs(xe)>Math.abs(K.clientX-hn.x)&&(hn.id=0,f.scrollTop=hn.top+xe)}),h.addEventListener("pointerup",K=>{let xe=K.clientX-hn?.x,De=K.clientY-hn?.y,Xe=Math.abs(xe)>Math.min(110,innerWidth*.22)&&Math.abs(xe)>Math.abs(De)*1.25?xe<0?4:5:hn?.id;hn=null,re&&Xe&&(s.click(),qn(Xe))}),h.addEventListener("pointercancel",()=>hn=null);function Nt(){if(re)return ke();if(!($||a())){if(L==="gallery"){Y.wake();return}be&&!F&&(F=requestAnimationFrame(Wt))}}function Wt(K){if(F=0,L!=="detail"||a()||$||re||document.body.classList.contains("at-downloads"))return;!qe&&!je&&Me&&ne===1&&!document.hidden?(Te=K-Me>38?Te+1:0,(Te>=4||Te>=2&&K-Me>110)&&Ce!=="ultra"&&(S.reduceSamples(),qe=!0)):Te=0;let xe=_e((K-fe)/1e3,.001,.14);fe=K;let De=d.matches?1:Ne(K-ge,0,460),Xe=X<1&&J>=1||X>2&&J<=2||X>=.54&&X<1&&J<.54||X<=3.05&&X>2.73&&J>3.05,w=b?38:Xe?5.6:X>1.92&&X<3.1?5:X>=3?6.4:11,G=X,se=Be(X),te=Math.min(xe,.052)*se*(b?2.2:1);if(X=d.matches||Math.abs(J-X)<.001?J:X+_e((J-X)*(1-Math.exp(-w*xe)),-te,te),(Math.floor(G)!==Math.floor(X)||[3.64,4.55,5.92,6.42].some(ce=>G<ce!=X<ce))&&s.click(),Re&&X>=1&&(X=J=Re,Re=0),ye){let ce=K-ye.start;ce>=190&&ye.obj&&(q=ye.j,i.select(q),T.show(q),we.set(q,ye.obj),ye.obj=null,Qe()),ce>=445&&(ye=null)}i.report(X);let ie=u.aspect,ze=Ne(X,6.1,7);S.update(u,1,1,Nt,1,0,ve(mr(ie),Tc(ie,ze),De),De*(.012+.046*ze)),we.before(K),T.update(1,K,0,0,!0,void 0,!1,X<.54?i.band():void 0);let Pe=Re&&X<1?nt(Re,K,xe,De,null,Ne(X,.54,1)):nt(X,K,xe,De);if(ae.tick(K),ye){let ce=K-ye.start;T.scan(q,ye.obj?1-Ne(ce,0,190):Ne(ce,210,445)),Nt()}Se(K),ye&&T.scan(q,1),Ae(),window.landCabinet(),Me=ne===1&&(X!==J||Pe)?K:0,(X!==J||De<1||Pe||K<he)&&Nt()}function Se(K){if(Le&&We.shot)try{Oe??=Id(p,y,u,S),Oe.paint(We.shot)}catch(De){console.warn("Printer cache unavailable",De),je=!0,qe=!1,Qe(),S.compose(p,u,y)}else Oe?.hide(),S.compose(p,u,y);window.landCabinet();let xe=Le&&We.shot?"cached":"live";h.dataset.printer!==xe&&(h.dataset.printer=xe)}function Je(K){L==="gallery"&&Y.exchange(K)}function vt(K){J=_e(K,ne>.5?1:0,7),Nt()}function nn(K){if(a()||$||!be||(Re&&(J=X=Re,Re=0),ne>.5&&(K===1&&J<=1.015||K===3&&J>=6.985)))return;let xe=T.keys[K];if(xe&&(xe.pressed=performance.now(),he=xe.pressed+320,Nt()),s.click(),K===90)return i.clearPhoto();if(K===9)return i.upload();if(K===5||K===6)return i.download();if(K!==7){if(L==="gallery"){if(K===4)return i.navigate("front");if(K===2)return i.openFrame();(K===1||K===3)&&Je((o()+(K===1?-1:1)+15)%15);return}if(ne>.5){if(K===4)return ue.set(q,Math.max(1,X)),i.navigate("gallery");if(K>=30&&K<34)return vt(We.seekSpool(K,X));let De=[1,...t[q].levels.map((Xe,w)=>1+(w+1)/r(q).length),2,2.17,2.71,3.12,3.72,4.24,4.55,5,5.46,5.92,6.42,7];return K===1?vt(De.findLast(Xe=>Xe<J-.015)??1):K===3?vt(De.find(Xe=>Xe>J+.015)??7):void 0}if(K===4)return i.navigate("front");if(K===2)return i.navigate("gallery");if(K===8)return U>=0&&(U=-1,++H),i.addInk();if(K>=10){we.finishChange(),we.choose(K);return}if(K===1||K===3){let De=((U<0?ye?.j??o():U)+(K===1?-1:1)+15)%15;U=De;let Xe=++H;O(De).then(w=>{Xe!==H||L!=="detail"||re||$||(U=-1,d.matches?(i.select(De),q=De,T.show(De),we.set(De,w)):ye={start:performance.now(),j:De,obj:w},Qe(),Nt())}).catch(()=>{U=-1,i.fail()})}}}i.action=nn;async function Mt(K,xe){let De=S.beginPan(xe),Xe=[innerWidth,innerHeight];try{xe?(Ke(),we.gallery(),T.disc.visible=!1,S.update(u,1,1,Nt,1,0,mr(u.aspect),0),u.updateMatrixWorld(),T.update(1,performance.now(),0,0,!0)):nt(X,performance.now(),.016,1),De.paint(p,u,y,0);let w,G=0;for(;;){let se=await new Promise(requestAnimationFrame);if(R!==K)return;if(innerWidth!==Xe[0]||innerHeight!==Xe[1])break;G+=Math.min(48,se-(w??se)),w=se;let te=_e(G/760,0,1);if(De.paint(p,u,y,te*te*te*(10+te*(6*te-15))),window.landCabinet(),te===1)break}}finally{De.end()}}async function Ot(K){if(ne>.5)return Mt(K,!0);let xe=performance.now();for(;R===K;){let De=await new Promise(requestAnimationFrame);if(R!==K)return;let Xe=1-Ne(De-xe,0,340),w=u.aspect,G=Ne(X,6.1,7);if(S.update(u,1,1,Nt,1,0,ve(mr(w),Tc(w,G),Xe),Xe*(.012+.046*G)),we.before(De),T.update(1,De,0,0,!0),nt(X,De,.016,Xe,null,Ne(X,.54,1)*Xe),S.compose(p,u,y),!Xe)break}}async function Kt(K,xe,De){let Xe=L==="gallery"&&ue.get(K)||1,w=Promise.all([pa(),we.backing,ro(K),ro("back")]).catch(()=>null);if(We||(We=cu(y,T,i,we.backing,Nt,ro)),We.root.visible=!1,!d.matches)if(L==="gallery")await Y.leave(!0);else{let G=performance.now();for(;;){let se=await new Promise(requestAnimationFrame);if(xe!==R)return;let te=_e((se-G)/360,0,1);if(we.before(se),T.update(1,se,0,0,!0),nt(0,se,.016,1),we.releaseFrame(te),S.compose(p,u,y),te===1)break}}await w,xe===R&&(Y.stop(),q=K,L="detail",be=!0,T.show(K),we.set(K,De),T.update(1,performance.now(),0,0,!0),J=X=Xe,d.matches||await Mt(xe,!1),xe===R&&($=!1,fe=performance.now(),ge=fe-500,i.report(X),a()?Pt():i.navigate("files",X===1?0:X)))}async function sn(K,xe,De){ae.finish(),z(!1),V.hidden=!0,ye=null,Re=0,U=-1,++H,clearTimeout(Ut);let Xe=De==="covered",w=!Xe&&!re&&be&&K==="detail"&&i.position()===1&&!!De&&ne<.5;Zt(),Qe();let G=++R;cancelAnimationFrame(F),F=0,b=null,$=!0,we.finishChange(),T.stop(),w||Y.stop(),T.heightLimit.value=999;try{let se=!L&&K==="gallery"&&!a()&&!i.overview(),te=se?null:await O(xe);if(G!==R)return;if(w)return await Kt(xe,G,te);if(!Xe&&L==="detail"&&(De==="detail"||ne>.5)&&K==="gallery"&&xe===q&&!d.matches&&(await Ot(G),G!==R)||(Ke(),Q(),q=xe,t.forEach((ie,ze)=>T.recolor(ze,r(ze))),se||T.show(xe),T.tint(0),T.disc.visible=!se,we.gallery(),K==="detail"&&L==="gallery"&&De==="gallery"&&(Y.start(xe,!0,!0),await Y.leave(),G!==R)))return;if(L=K,be=!0,$=!1,L==="gallery"){if(!se&&(await Y.load(xe),G!==R))return;we.gallery(),i.restoreCaption(),Y.start(xe,De!=="detail",!De||De==="gallery"),a()&&Pt(),i.overview()&&Y.arrange(!0,xe);let ie=t.map((ce,Ge)=>(xe+(Ge%2?(Ge+1)/2:-Ge/2)+15)%15);{let ce=[xe,(xe+1)%15,(xe+2)%15,(xe+3)%15,(xe+5)%15,(xe+6)%15];ie.splice(0,15,...new Set([...ce,...ie]))}async function ze(){for(;ie.length&&G===R;){let ce=ie.shift();try{await Y.load(ce)}catch(Ge){if(se&&ce===xe&&G===R)throw Ge}}}let Pe=Promise.all([ze(),ze(),ze()]);Xe?Pe.catch(console.error):await Pe;return}J=i.position(),Xe&&J===1&&(J=ue.get(xe)||1),De==="gallery"&&J===1&&(Re=ue.get(xe)||0),X=De==="gallery"&&J===1&&!d.matches?0:J,we.set(xe,te),fe=performance.now(),ge=fe,await we.backing,G===R&&(a()?Pt():J>=1?i.navigate("files",J===1?0:J):Nt())}catch(se){console.error(se),i.fail()}}function un(){let K=re;if(Zt(),K&&L==="detail"&&l()==="detail"&&q===o()){t.forEach((xe,De)=>T.recolor(De,r(De))),X=J=i.position(),fe=performance.now(),ge=fe-500,O(q).then(xe=>{!re&&L==="detail"&&(we.set(q,xe),Nt())});return}if(K){sn(l(),o(),"");return}t.forEach((xe,De)=>T.recolor(De,r(De))),T.translate(i.lang()),Nt()}h.onpointerleave=()=>we.hover(-1),h.onpointerdown=K=>{if(we.hover(-1),b||K.button!==0||L!=="detail"||a()||$)return;Re&&(J=X=Re,Re=0);let xe=T.keys.slice(1).map(Xe=>[Xe.id,Xe.hit,.207,.191]),De=D?.id===K.pointerId?30+D.n:He([...xe,...we.hitList()],K.clientX,K.clientY);b={pointer:K.pointerId,x:K.clientX,y:K.clientY,id:De,crop:i.crop(),start:X,spin:we.choice,angle:we.angle},h.setPointerCapture(K.pointerId),J=X,T.keys[De]&&De&&(T.keys[De].held=!0,Nt())},h.onpointermove=K=>{let xe=b;if(!xe&&K.pointerType==="mouse"&&L==="detail"&&!$&&!re){let w=He(we.hitList(),K.clientX,K.clientY);h.style.cursor=w?"pointer":"grab",we.hover(w>=100?w-100:-1)}if(!xe||K.pointerId!==xe.pointer)return;let De=K.clientX-xe.x,Xe=xe.y-K.clientY;!xe.axis&&Math.hypot(De,Xe)>6&&(xe.axis=Math.abs(De)>Math.abs(Xe)?"x":"y"),xe.axis&&(T.keys[xe.id]&&(T.keys[xe.id].held=!1),xe.axis==="y"&&xe.start>=1?vt(xe.start+Xe/_e(innerHeight*.29,128,270)):we.drawer&&xe.id>=100?we.spin(xe.spin-De/Math.min(102,innerWidth*.14)):we.turn(xe.angle+De*.009))};function _n(K){if(!b||K.pointerId!==b.pointer)return;let xe=b;if(b=null,T.keys[xe.id]&&(T.keys[xe.id].held=!1),xe.axis==="y"&&xe.id>=100&&xe.y-K.clientY<-54&&X<.55){i.navigate("gallery");return}if(!xe.axis&&K.type==="pointerup"&&(xe.id?nn(xe.id):X<.54&&i.navigate("gallery")),xe.axis==="x"&&ne>.5&&K.type==="pointerup"&&Math.abs(K.clientX-xe.x)>Math.min(110,innerWidth*.22))return nn(K.clientX<xe.x?4:5);xe.axis==="x"&&(we.spin(Math.round(we.choice)),we.turn(0)),xe.axis==="y"&&(J<1||Math.abs(Math.round(J)-J)<.065)&&vt(Math.round(J)),Nt()}h.onpointerup=h.onpointercancel=h.onlostpointercapture=_n;let Ut;h.addEventListener("wheel",K=>{if(!($||K.ctrlKey||a()||L!=="detail")){if(Re&&(J=X=Re,Re=0),K.preventDefault(),we.hover(-1),J<1){we.drawer&&we.spin(we.choice+(Math.abs(K.deltaX)>Math.abs(K.deltaY)?K.deltaX:K.deltaY)/92);return}vt(J+_e(K.deltaY*(K.deltaMode===1?17:K.deltaMode===2?innerHeight:1)/_e(innerHeight*.57,320,610),-.32,.32)),clearTimeout(Ut),J<1&&(Ut=setTimeout(()=>{!b&&!re&&L==="detail"&&J<1&&vt(Math.round(J))},155))}},{passive:!1}),window.addEventListener("resize",()=>{Qe(),Q(),Nt()}),h.addEventListener("webglcontextlost",i.fail),l()==="gallery"&&!a()&&!i.overview()?O(q).catch(()=>{}):(await O(q),T.show(q)),Q();function mt(K){K&&(t.forEach((xe,De)=>T.recolor(De,r(De))),L==="detail"&&ne<.5&&be&&we.refreshInks(),Qe()),L==="gallery"&&be&&we.gallery(),T.translate(i.lang()),S.invalidate?.(),re?ke():Nt()}return{wake:Nt,bookmark(K){X=J=Math.max(1,K),ue.set(q,X)},preferences:mt,expose:E,stopFilm:ae.finish,previewInk:we.previewInk,refreshInks:we.refreshInks,read:Pt,retractPaper:st,refreshPaper:ke,isReading:()=>re,place:sn,action:nn,resume:un,arrange:Y.arrange,get columns(){return Y.columns},resetView(){J=X=0,we.turn(0),Nt()},translate:T.translate,paint:ke,light(K){S.invalidate?.(),C.color.set(K),Nt()},photos:I}};window.mountSelector=i=>tp(i,pa("receiver-"));window.dispatchEvent(new Event("selector-ready"));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
